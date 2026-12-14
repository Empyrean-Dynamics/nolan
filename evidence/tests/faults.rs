//! The measurement faults that each once gave a false number, and how each is
//! excluded.

use evidence::cases;
use evidence::kernel::Kernel;
use evidence::kernel::Meta;
use evidence::measure::PROFILE;
use evidence::results::profile_table;
use evidence::sysinfo;
use std::sync::atomic::{AtomicU64, Ordering};

static CALLS: AtomicU64 = AtomicU64::new(0);

evidence::kernel!(counting, [f64; 1], 2, x, {
    CALLS.fetch_add(1, Ordering::Relaxed);
    [x[0] + x[1]]
});

#[test]
fn fault1_every_timed_call_is_a_real_call_of_a_function_that_is_never_inlined() {
    // By construction: the macro that defines every kernel carries the
    // attribute, nothing else defines one, and the timing loop calls through a
    // black-boxed function pointer.
    let k = std::fs::read_to_string(sysinfo::manifest_dir().join("src/kernel.rs")).unwrap();
    let macro_body = &k[k.find("macro_rules! kernel").unwrap()..];
    assert!(macro_body[..macro_body.find("impl Kernel").unwrap()].contains("#[inline(never)]"));
    assert!(k.contains("black_box(fp)(black_box(x))"));
    let c = std::fs::read_to_string(sysinfo::manifest_dir().join("src/cases.rs")).unwrap();
    assert!(
        !c.contains("#[inline"),
        "a kernel in cases.rs bypasses the kernel! macro"
    );
    // Every registered kernel is one defined by the macro.
    assert_eq!(
        c.matches("kernel!(").count(),
        c.matches("Kernel::new(").count()
    );
    // At run time: n timed calls are n executions of the kernel.
    let kernel = Kernel::new(
        Meta {
            workload: "t",
            n: 2,
            m: 1,
            order: 0,
            krate: "t",
            route: "t",
            documented: true,
        },
        counting as fn(&[f64; 2]) -> [f64; 1],
    );
    CALLS.store(0, Ordering::Relaxed);
    (kernel.time)(&[1.0, 2.0], 12345);
    assert_eq!(CALLS.load(Ordering::Relaxed), 12345);
}

#[test]
fn fault2_every_route_returns_the_same_plain_arrays_checked_before_timing() {
    for case in cases::all() {
        for k in &case.kernels {
            let x = vec![1.0; case.n];
            let len = (k.flat)(&x).len();
            let want = [
                case.m,
                case.m * case.n,
                case.m * case.n * case.n,
                case.m * case.n.pow(3),
            ];
            let n = k.meta.order as usize;
            assert_eq!(
                len,
                want[..=n].iter().sum::<usize>(),
                "{} {} order {n}",
                case.label(),
                k.meta.route
            );
        }
    }
    // The run checks every route before timing any: speed() calls check_kernel
    // in a first loop over all cases, then times.
    let m = std::fs::read_to_string(sysinfo::manifest_dir().join("src/measure.rs")).unwrap();
    let check = m.find("check_kernel(case, ci, k, &reference)?").unwrap();
    let timing = m.find("(case.kernels[i].time)").unwrap();
    assert!(check < timing);
}

evidence::kernel!(deep, ([f64; 1], [[f64; 2]; 1]), 2, x, {
    let frame = std::hint::black_box([x[0]; 1 << 19]); // 4 MiB
    ([frame[7]], [[x[1]; 2]])
});

#[test]
fn a_route_that_needs_more_stack_than_a_thread_has_is_checked_all_the_same() {
    // num-dual's nested route needs about 2 MB at fifteen inputs, and how much
    // exactly depends on the compiler.
    let kernel = Kernel::new(
        Meta {
            workload: "t",
            n: 2,
            m: 1,
            order: 1,
            krate: "t",
            route: "t",
            documented: true,
        },
        deep as fn(&[f64; 2]) -> ([f64; 1], [[f64; 2]; 1]),
    );
    assert_eq!((kernel.flat)(&[3.0, 4.0]), [3.0, 4.0, 4.0]);
}

#[test]
fn fault3_every_known_route_of_num_dual_is_kept_and_the_quickest_is_published_by_name() {
    for case in cases::all() {
        let nd3: Vec<_> = case
            .kernels
            .iter()
            .filter(|k| k.meta.krate == "num-dual" && k.meta.order == 3)
            .collect();
        let names: Vec<_> = nd3.iter().map(|k| k.meta.route).collect();
        assert_eq!(nd3.len(), 3, "{names:?}");
        assert!(
            names
                .iter()
                .any(|n| n.contains("third_partial_derivative_vec"))
        );
        assert!(names.iter().any(|n| n.contains("HyperHyperDual64 seeded")));
        assert!(names.iter().any(|n| n.contains("nested in Dual2SVec")));
        // Both a documented and an undocumented route exist at every order.
        for o in 1..=2u8 {
            let r: Vec<_> = case
                .kernels
                .iter()
                .filter(|k| k.meta.krate == "num-dual" && k.meta.order == o)
                .collect();
            assert!(r.iter().any(|k| k.meta.documented) && r.iter().any(|k| !k.meta.documented));
        }
    }
}

#[test]
fn the_binary_knows_the_profile_it_was_built_with() {
    // Read from the path of the build directory, whose layout is cargo's own:
    // `cargo test` builds into debug/, `cargo test --release` into release/.
    let known = profile_table("");
    assert!(
        PROFILE == "debug" || known.iter().any(|p| p.id == PROFILE),
        "{PROFILE:?} is not a profile of Cargo.toml"
    );
    assert_eq!(PROFILE == "debug", cfg!(debug_assertions));
}

#[test]
fn the_profile_table_is_the_cargo_manifest() {
    let t = std::fs::read_to_string(sysinfo::manifest_dir().join("Cargo.toml")).unwrap();
    // Plain release is cargo's own default: no [profile.release] table.
    assert!(!t.contains("[profile.release]"));
    for p in profile_table("") {
        if p.id == "release" {
            continue;
        }
        let head = format!("[profile.{}]", p.id);
        let at = t.find(&head).unwrap_or_else(|| panic!("{head} missing"));
        let body = &t[at + head.len()..];
        let body = &body[..body.find("\n[").unwrap_or(body.len())];
        assert!(body.contains("inherits = \"release\""));
        assert_eq!(
            body.contains("codegen-units = 1"),
            p.codegen_units == 1,
            "{}",
            p.id
        );
        assert_eq!(
            body.contains("lto = \"fat\""),
            p.lto == serde_json::json!("fat"),
            "{}",
            p.id
        );
    }
}
