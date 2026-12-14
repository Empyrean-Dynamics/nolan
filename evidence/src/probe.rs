//! Peak stack use of one call, measured on a thread whose stack is a buffer
//! this module owns. The same function paints the stack below itself, makes
//! the call and looks for the deepest word that changed, so the thread's own
//! start and exit, which use more than a kilobyte on Linux, are not in the
//! reading.
//!
//! The probe cannot see the first [`GUARD`] bytes below the caller, which it
//! leaves unpainted. `Calibration` measures an empty function and functions of
//! known frame sizes in every run; the empty function's reading is the blind
//! floor, a reading at or under it is `None`, never 0, and a calibration that
//! misses the known sizes by more than [`MARGIN`] stops the run.

use std::hint::black_box;

/// Painted stack, bytes. The deepest case (a third-order nested dual number at
/// fifteen inputs) needs a few megabytes.
pub const REGION: usize = 64 << 20;
const PAINT: u64 = 0xA5A5_5A5A_C3C3_3C3C;

/// A calibrated frame of K bytes reads back within `[K, K + MARGIN]`: the
/// frame is the K bytes of array plus the function's saved registers and the
/// alignment of the stack.
pub const MARGIN: usize = 64;

/// Frame sizes used for calibration. Those under the floor cannot be seen;
/// they are reported as null and show where the floor bites.
pub const KNOWN: [usize; 8] = [64, 128, 256, 512, 1024, 4096, 65536, 1 << 20];
/// Calibrated sizes at or above this must be read back within [`MARGIN`].
pub const RESOLVED_FROM: usize = 512;

/// Bytes below the stack pointer that are left unpainted. Both platforms allow
/// a function to use 128 bytes there without moving the pointer.
const GUARD: usize = 128;
/// Repainted beyond the last reading: how far a thread's start and exit may
/// have reached below it.
const SLACK: usize = 64 << 10;

unsafe extern "C" {
    fn pthread_attr_setstack(
        a: *mut libc::pthread_attr_t,
        p: *mut libc::c_void,
        n: usize,
    ) -> libc::c_int;
}

struct Call {
    /// Borrowed, not boxed: a box would be freed between the painting and the
    /// reading, and how deep `free` goes depends on the state of the heap.
    f: *mut (dyn FnMut() + 'static),
    /// Lowest word of the stack.
    low: *mut u64,
    /// Bytes below the caller to repaint.
    repaint: usize,
    /// Result: bytes from the caller to the deepest word that changed.
    depth: usize,
}

#[inline(always)]
fn stack_pointer() -> usize {
    let sp: usize;
    // SAFETY: copies a register.
    unsafe {
        #[cfg(target_arch = "aarch64")]
        std::arch::asm!("mov {}, sp", out(reg) sp, options(nomem, nostack, preserves_flags));
        #[cfg(target_arch = "x86_64")]
        std::arch::asm!("mov {}, rsp", out(reg) sp, options(nomem, nostack, preserves_flags));
    }
    sp
}
#[cfg(not(any(target_arch = "aarch64", target_arch = "x86_64")))]
compile_error!("the stack probe reads the stack pointer on aarch64 and x86_64 only");

/// Paints, calls and reads without another call in between: anything called
/// here would write into the stack that is being painted or read. That needs
/// the optimised build this crate is run with.
#[inline(never)]
fn measure(c: &mut Call, f: &mut dyn FnMut()) {
    let sp = stack_pointer();
    let low = c.low as usize;
    let top = (sp - GUARD) & !7;
    let mut at = sp.saturating_sub(c.repaint).max(low) & !7;
    while at < top {
        // SAFETY: between the lowest word of the stack and the guard.
        unsafe { (at as *mut u64).write_volatile(PAINT) };
        at += 8;
    }
    f();
    let mut at = low;
    // SAFETY: as above.
    while at < top && unsafe { (at as *const u64).read_volatile() } == PAINT {
        at += 8;
    }
    c.depth = sp - at;
}

extern "C" fn trampoline(p: *mut libc::c_void) -> *mut libc::c_void {
    // SAFETY: `p` is the `Call` that `Probe::raw` keeps until the thread ends.
    let c = unsafe { &mut *(p as *mut Call) };
    // SAFETY: `f` points at a local of `Probe::raw`, which outlives the thread.
    let f = unsafe { &mut *c.f };
    measure(c, f);
    std::ptr::null_mut()
}

pub struct Probe {
    buf: *mut u64,
    /// Bytes below the caller that the last reading may have changed.
    dirty: usize,
}

impl Probe {
    pub fn new() -> Probe {
        // SAFETY: an anonymous private mapping, owned until drop.
        let buf = unsafe {
            libc::mmap(
                std::ptr::null_mut(),
                REGION,
                libc::PROT_READ | libc::PROT_WRITE,
                libc::MAP_PRIVATE | libc::MAP_ANON,
                -1,
                0,
            )
        };
        assert!(buf != libc::MAP_FAILED, "mmap of the probe stack failed");
        Probe {
            buf: buf as *mut u64,
            dirty: REGION,
        }
    }

    /// Bytes of stack `f` used, as read: this includes the floor.
    pub fn raw<'a>(&mut self, f: impl FnOnce() + 'a) -> usize {
        let mut once = Some(f);
        let mut f = || {
            if let Some(f) = once.take() {
                f()
            }
        };
        let f: *mut (dyn FnMut() + '_) = &raw mut f;
        // SAFETY: the thread that runs it is joined before this function
        // returns, so nothing the closure borrows is used after its lifetime.
        let f: *mut (dyn FnMut() + 'static) = unsafe { std::mem::transmute(f) };
        let mut call = Call {
            f,
            low: self.buf,
            repaint: self.dirty,
            depth: 0,
        };
        // SAFETY: plain pthread calls on a buffer this struct owns; the thread
        // is joined before `call` is read or dropped.
        unsafe {
            let mut at: libc::pthread_attr_t = std::mem::zeroed();
            assert_eq!(libc::pthread_attr_init(&mut at), 0);
            assert_eq!(
                pthread_attr_setstack(&mut at, self.buf as *mut _, REGION),
                0
            );
            let mut t: libc::pthread_t = std::mem::zeroed();
            let arg = &raw mut call as *mut libc::c_void;
            assert_eq!(libc::pthread_create(&mut t, &at, trampoline, arg), 0);
            assert_eq!(libc::pthread_join(t, std::ptr::null_mut()), 0);
            libc::pthread_attr_destroy(&mut at);
        }
        assert!(
            call.depth < REGION - 2 * SLACK,
            "the probe stack overflowed: enlarge REGION"
        );
        self.dirty = (call.depth + SLACK).min(REGION);
        call.depth
    }
}

impl Drop for Probe {
    fn drop(&mut self) {
        // SAFETY: the mapping made in `new`.
        unsafe { libc::munmap(self.buf as *mut _, REGION) };
    }
}

impl Default for Probe {
    fn default() -> Self {
        Self::new()
    }
}

/// A function with a frame of about `K` bytes that touches every cache line of
/// it, so that the frame cannot be optimised away.
#[inline(never)]
pub fn known_frame<const K: usize>() {
    let mut a = [0u8; K];
    for i in (0..K).step_by(64) {
        // SAFETY: i < K.
        unsafe { a.as_mut_ptr().add(i).write_volatile(1) };
    }
    black_box(&a);
}

fn known_by_size(k: usize) -> fn() {
    match k {
        64 => known_frame::<64>,
        128 => known_frame::<128>,
        256 => known_frame::<256>,
        512 => known_frame::<512>,
        1024 => known_frame::<1024>,
        4096 => known_frame::<4096>,
        65536 => known_frame::<65536>,
        1_048_576 => known_frame::<1048576>,
        _ => panic!("no known frame of {k} bytes"),
    }
}

#[inline(never)]
fn nothing() {
    black_box(1u64);
}

/// What the probe reads for an empty function and for known frames.
///
/// A function that uses less than the `floor` is invisible: its reading is the
/// empty function's. Above the floor the reading is the function's own use
/// plus a constant `base`, the depth at which a called function's frame
/// begins, found here from the known frames.
#[derive(Clone, Debug)]
pub struct Calibration {
    /// Raw reading of an empty function.
    pub floor_raw: usize,
    /// Constant offset between a raw reading and a function's own use.
    pub base: usize,
    /// (requested frame bytes, use read back; `None` under the floor).
    pub known: Vec<(usize, Option<usize>)>,
}

impl Calibration {
    /// Floor and known frames, each the least of three readings. Stack use is
    /// deterministic; the least of three guards against a signal handler's
    /// frame landing in the reading.
    pub fn run(probe: &mut Probe) -> Calibration {
        // Through a pointer, as the known frames and the timed kernels are
        // called: the call itself uses stack, and that belongs to the floor.
        let empty: fn() = black_box(nothing);
        let floor_raw = (0..3).map(|_| probe.raw(empty)).min().unwrap();
        let raws: Vec<(usize, usize)> = KNOWN
            .iter()
            .map(|&k| {
                let f = known_by_size(k);
                (k, (0..3).map(|_| probe.raw(f)).min().unwrap())
            })
            .collect();
        let base = raws
            .iter()
            .filter(|&&(k, r)| k >= RESOLVED_FROM && r > floor_raw)
            .map(|&(k, r)| r - k)
            .min()
            .unwrap_or(0);
        let known = raws
            .iter()
            .map(|&(k, r)| (k, if r > floor_raw { Some(r - base) } else { None }))
            .collect();
        Calibration {
            floor_raw,
            base,
            known,
        }
    }

    /// The floor in the units of a function's own use: what a function must
    /// exceed to be seen.
    pub fn floor(&self) -> usize {
        self.floor_raw - self.base
    }

    /// Whether every resolved size reads back within [`MARGIN`]; the message
    /// names the first that does not.
    pub fn verify(&self) -> Result<(), String> {
        for &(k, got) in &self.known {
            if k >= RESOLVED_FROM && !got.is_some_and(|g| g >= k && g <= k + MARGIN) {
                return Err(format!(
                    "stack probe read {got:?} bytes for a frame of {k}; expected {k} to {}",
                    k + MARGIN
                ));
            }
        }
        Ok(())
    }

    /// A function's own use from a raw reading, or `None` at or under the
    /// floor.
    pub fn net(&self, raw: usize) -> Option<usize> {
        if raw > self.floor_raw {
            Some(raw - self.base)
        } else {
            None
        }
    }
}
