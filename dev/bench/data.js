window.BENCHMARK_DATA = {
  "lastUpdate": 1798850550635,
  "repoUrl": "https://github.com/Empyrean-Dynamics/nolan",
  "entries": {
    "Nolan Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "0cbb1980d4d376fb942a91e0892d78f1b60b46b6",
          "message": "Split Jet<O, N> into separate Jet1<N> and Jet2<N, H> structs\n\nReplace the unified Jet<ORDER, N> with two separate structs to eliminate\nwasted hessian storage. Jet1<N> stores only value + gradient (no hessian),\nreducing Jet1<6> from 2,104 bytes to 56 bytes (37.5x). Jet2<N, H> stores\nthe exact hessian size needed via a const generic H = N*(N+1)/2.\n\nEach type gets its own operator impls, math functions (via macro helpers\nfor unary ops), and trait impls. The trait hierarchy (Differentiable,\nFirstOrder, SecondOrder, DifferentiableMath, AutoDiff) is unchanged.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-05T12:00:57-08:00",
          "tree_id": "385e96649f8b96bb53bfca54662106228fa91c0d",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/0cbb1980d4d376fb942a91e0892d78f1b60b46b6"
        },
        "date": 1772741191364,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 101,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 92,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "3d4d7e333a5cc4ed8d4ae5bdca22491e4aec2607",
          "message": "Fix clippy approx_constant error in variable() tests\n\nReplace test values 3.14 and 2.71 (which clippy flags as approximate\nPI and E constants) with 1.23 and 4.56.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-07T00:15:17-08:00",
          "tree_id": "309393c79fdc06a1841951bec469eac95e19ddfb",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/3d4d7e333a5cc4ed8d4ae5bdca22491e4aec2607"
        },
        "date": 1772871579369,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 95,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 92,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "03c51fb9c0fa9df5b62cdcdfbac0fc048f2b785a",
          "message": "Remove unused parameters and state modules\n\nBoth modules (Parameter/ParameterConfig and CartesianState/Vec3) are not\nused by any downstream crate in the workspace (villeneuve, scott, kubrick).\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-16T09:27:27-07:00",
          "tree_id": "a341e15b307d371361a264634aa809b0d366c572",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/03c51fb9c0fa9df5b62cdcdfbac0fc048f2b785a"
        },
        "date": 1773678786485,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 94,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 87,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "f1d08be01d6e445bd09d771b42d1e752b9fc8128",
          "message": "Add git-based versioning, README, docs CI, and release workflow\n\n- build.rs: derive version from git tags (tag → 1.0.0, post-tag →\n  1.0.1-dev+hash, dirty → +hash-dirty)\n- lib.rs: add version() function exposing the build-time version string\n- README: project overview with badges (version, CI, docs, Claude Code)\n- CI: add docs job that builds cargo doc and deploys to gh-pages\n- CI: add release workflow that creates GitHub Releases on v* tags\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-16T09:52:39-07:00",
          "tree_id": "ed9577274673ca8ed6ef23fe0b10ccd95ff78941",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/f1d08be01d6e445bd09d771b42d1e752b9fc8128"
        },
        "date": 1773680256772,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "97ca52c9fde12f2a36a1a7896516446a90bf4bc0",
          "message": "Add version bump check to CI\n\nPRs now fail if Cargo.toml version has not been bumped relative to main.\nSkips the check when no version tags exist yet (pre-first-release).\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-16T10:25:55-07:00",
          "tree_id": "33c9f887a43b3e7508ba9e606dd7cdccd98b0622",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/97ca52c9fde12f2a36a1a7896516446a90bf4bc0"
        },
        "date": 1773682242314,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 89,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "ce14e0d5ac64354b04c019d4cd0917277ebc847b",
          "message": "Remove public docs deployment\n\nGitHub Pages on the free plan publishes publicly. Remove the docs CI\njob and badge until private Pages is available.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-16T11:01:51-07:00",
          "tree_id": "7d1476cb0928f923512c97aaff54a023f0de7f6a",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/ce14e0d5ac64354b04c019d4cd0917277ebc847b"
        },
        "date": 1773684373575,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 81,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "0e0d96906bdf03ab649d4dd2cb9d2281d158e31b",
          "message": "Remove version bump check from CI\n\nKeep CI simple: build, lint, test, benchmark on PRs and main pushes.\nReleases are manual: tag vX.Y.Z and push to trigger the release workflow.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-16T13:25:05-07:00",
          "tree_id": "b332c9a74cf02e6893565404a58ffbc77c897ec8",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/0e0d96906bdf03ab649d4dd2cb9d2281d158e31b"
        },
        "date": 1773692987681,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 95,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "9b42ef16354aba9e47bfaaad0ffa456b56da21b5",
          "message": "Add extract_grad/extract_hess to traits, Copy supertrait on Differentiable\n\nAdd provided methods extract_grad<M> and extract_hess<M> to FirstOrder\nand SecondOrder traits for convenient gradient/Hessian extraction into\nfixed-size arrays. Move Copy into Differentiable supertraits since all\nconsumers already require it. Redefine AutoDiff as DifferentiableMath +\nFirstOrder.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-21T00:14:41-07:00",
          "tree_id": "9538b532baea264cea98ff5026a475de86d4a28d",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/9b42ef16354aba9e47bfaaad0ffa456b56da21b5"
        },
        "date": 1774077608758,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 99,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 92,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 197,
            "range": "± 3",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "a4a20347a52364fbcdbdab23b6970f459afc2678",
          "message": "Add extract_grad/extract_hess to traits, Copy supertrait on Differentiable\n\nAdd provided methods extract_grad<M> and extract_hess<M> to FirstOrder\nand SecondOrder traits for convenient gradient/Hessian extraction into\nfixed-size arrays. Move Copy into Differentiable supertraits since all\nconsumers already require it. Redefine AutoDiff as DifferentiableMath +\nFirstOrder.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-22T18:12:30-07:00",
          "tree_id": "d39429d907d1ad118c46eaed24c98d4d2051fef0",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/a4a20347a52364fbcdbdab23b6970f459afc2678"
        },
        "date": 1774228693035,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 129,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 200,
            "range": "± 11",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "92db3907e0d14a5d6d27c4f56b3857062a457475",
          "message": "Bump version to 1.1.1\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-26T20:53:23-07:00",
          "tree_id": "1d13ed18a10b535180635dd07092f9c3fdcbc7fa",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/92db3907e0d14a5d6d27c4f56b3857062a457475"
        },
        "date": 1774583986739,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 101,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 90,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 179,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "9abdff092a8a30ae9b3d890b477dd472142b661f",
          "message": "Add linalg module with generic linear algebra primitives\n\nAdd linalg module and bump version to 1.2.0.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-26T22:50:55-07:00",
          "tree_id": "0b7e1fd26b17ac04b199ad1f481511d82646d5ae",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/9abdff092a8a30ae9b3d890b477dd472142b661f"
        },
        "date": 1774591181583,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 96,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 90,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 182,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 896,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1303,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 246,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3212,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5562,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 409,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 978,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "c7c6a9cc0f0c626980a55ccc83f5b67b1944f2d9",
          "message": "Add generic NLLS solver and bump to v1.3.0\n\nNew nolan::optimization module with a nonlinear least-squares solver\ngeneric over const N (parameter count). The caller implements\nNLLSProblem<N> to provide residuals + Jacobians; the solver handles\niteration, normal equations, LM damping, convergence, and covariance.\n\nFeatures:\n- Gauss-Newton and Levenberg-Marquardt with adaptive damping\n- Optional Bayesian prior augmentation\n- Second-order solver (solve2) with Hessian correction: J^T J + Σ r_i H_i\n- Closure-based convenience API (solve_nlls)\n- Pre-weighting convention: caller pre-multiplies by weight Cholesky\n- Stack-allocated normal equations via const generics\n- Zero external dependencies\n\nDesigned for:\n- scott: orbit determination (N=6 state, N=9 state+nongrav)\n- villeneuve: maneuver targeting (N=3 Δv, N=6 state match)\n\n9 tests: linear system, overdetermined, Rosenbrock, circle fit,\nprior augmentation, singular detection, covariance, LM vs GN, error.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-04-12T17:56:17-07:00",
          "tree_id": "38440f8e275d0bd307985248673400f00c3785a4",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/c7c6a9cc0f0c626980a55ccc83f5b67b1944f2d9"
        },
        "date": 1776042363527,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 96,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 90,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 182,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 891,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1340,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 246,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 431,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3245,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5629,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 407,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 994,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "13591af3a514d0dd0c1dd8dfb72122b8e86a83e9",
          "message": "Add generic NLLS solver and linalg utilities, bump to v1.3.0\n\nNew nolan::optimization module with a nonlinear least-squares solver\ngeneric over const N. The caller implements NLLSProblem<N> to provide\nresiduals + Jacobians; the solver handles iteration, normal equations,\nLM damping, convergence, and covariance extraction.\n\nNLLS features:\n- Gauss-Newton and Levenberg-Marquardt with adaptive damping\n- Optional Bayesian prior augmentation\n- Second-order solver (solve2) with Hessian correction\n- Closure-based convenience API (solve_nlls)\n- Pre-weighting convention, stack-allocated normal equations\n\nNew generic linalg functions (ported from villeneuve):\n- mat_cholesky<N>: Cholesky decomposition for SPD matrices\n- mat_log_det<N>: log-determinant via LU\n- mat_trace<N>, mat_trace_product<N>: trace operations\n- mat_vec_mul<N>: matrix-vector product\n- vec_norm<N>: Euclidean norm\n- mahalanobis_distance_squared<N>: statistical distance\n- mat_eigenvector_max<N>: power iteration for largest eigenvalue\n\n17 new tests (9 NLLS + 8 linalg). Zero external dependencies.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-04-12T18:15:54-07:00",
          "tree_id": "b11ce53d884b0755444f08dead0b07b169af3e76",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/13591af3a514d0dd0c1dd8dfb72122b8e86a83e9"
        },
        "date": 1776043462260,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 97,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 184,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 889,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1308,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 246,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 429,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3229,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5625,
            "range": "± 189",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 409,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 999,
            "range": "± 38",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "d8a22664553b06b0e518d4fd82d7ead48ca07c05",
          "message": "Update README with linalg and optimization docs\n\nAdd sections for the generic linalg functions (Cholesky, Mahalanobis,\neigenvector, log-det, trace) and the NLLS optimization module\n(solve_nlls, NLLSProblem trait, LM/GN, Bayesian prior, solve2).\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-04-12T18:20:08-07:00",
          "tree_id": "1ffe0af9d78926a167a669e0cf2978e19b8b5f17",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/d8a22664553b06b0e518d4fd82d7ead48ca07c05"
        },
        "date": 1776043713217,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 107,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 94,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 79,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 180,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 104,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 150,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 938,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1411,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 241,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 457,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3493,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5924,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 414,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 998,
            "range": "± 21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "9abdff092a8a30ae9b3d890b477dd472142b661f",
          "message": "Add linalg module with generic linear algebra primitives\n\nAdd linalg module and bump version to 1.2.0.\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-03-26T22:50:55-07:00",
          "tree_id": "0b7e1fd26b17ac04b199ad1f481511d82646d5ae",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/9abdff092a8a30ae9b3d890b477dd472142b661f"
        },
        "date": 1776057529669,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 97,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 91,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 73,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 182,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 924,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1311,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 429,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3270,
            "range": "± 156",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5569,
            "range": "± 323",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 410,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 984,
            "range": "± 41",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "21a563d5ad0ed04646412c10629add32192e12f7",
          "message": "Update README with linalg and optimization docs\n\nAdd sections for the generic linalg functions (Cholesky, Mahalanobis,\neigenvector, log-det, trace) and the NLLS optimization module\n(solve_nlls, NLLSProblem trait, LM/GN, Bayesian prior, solve2).\n\nCo-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>",
          "timestamp": "2026-04-13T21:40:45-07:00",
          "tree_id": "1ffe0af9d78926a167a669e0cf2978e19b8b5f17",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/21a563d5ad0ed04646412c10629add32192e12f7"
        },
        "date": 1776142155241,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 96,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 89,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 71,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 182,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 889,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1338,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 246,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 429,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3253,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5621,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 409,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 979,
            "range": "± 28",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "2eae9749dcd6ea179a9a411c488aa7866557bcb2",
          "message": "Remove Cargo.lock from version control\n\nLibrary crates should not commit Cargo.lock per Cargo convention.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-16T21:58:22-07:00",
          "tree_id": "06a867b1d486a0f7776bb46a98c68e3eb50b4e72",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/2eae9749dcd6ea179a9a411c488aa7866557bcb2"
        },
        "date": 1776402563515,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 12,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 89,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 573,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 536,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 4126,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 160,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 350,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 873,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1222,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 186,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 373,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3259,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5609,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 472,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1110,
            "range": "± 47",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "4650d28d8b30017481b1cb38a46018365d5eb752",
          "message": "Jet performance optimizations: inline indexing, shared transcendentals, assign ops\n\n- Add #[inline(always)] to hess_index, tens_index, hess_size, tens_size.\n  Add branchless hess_idx and tens_idx for canonical-ordered hot loops,\n  eliminating Option<usize> unwrap and sort branches per hess/tens element.\n- Rewrite all Jet2 unary math (sin, cos, tan, asin, acos, atan, sinh,\n  cosh, tanh, exp, ln, sqrt) to compute shared intermediates once instead\n  of redundantly calling transcendentals in phi/phi_p/phi_pp expressions.\n  Same for Jet1 exp and sqrt.\n- Replace all hess_index(i,j).unwrap() with hess_idx(i,j) and\n  tens_index(i,j,k).unwrap() with tens_idx(i,j,k) in jet_ops.rs and\n  jet_math.rs hot loops.\n- Add AddAssign, SubAssign, MulAssign, DivAssign for Jet1, Jet2, Jet3\n  (both Self and f64 operands). Add corresponding bounds to Differentiable\n  trait.\n- Add norm_squared3 helper (plain dot product, no sqrt). Rewrite norm3 to\n  use it.\n\nBenchmark impact (Jet2<6,21>):\n  jet2_6_mul:           53.7ns -> 45.9ns  (-14.5%)\n  jet2_6_sin:           51.7ns -> 47.9ns  (-7.3%)\n  jet3_6_mul:           399ns  -> 239ns   (-40.3%)\n  jet3_6_sin:           362ns  -> 184ns   (-49.3%)\n  jet3_6_gravity_accel: 2.68µs -> 1.31µs  (-51.2%)\n  jet2_6_extract_hess:  39.6ns -> 21.4ns  (-45.9%)\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-16T22:04:18-07:00",
          "tree_id": "0a4ae77435d6603edf5a4122061c816e496eb376",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/4650d28d8b30017481b1cb38a46018365d5eb752"
        },
        "date": 1776402907271,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 186,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 376,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 259,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2222,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 515,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 139,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 923,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1313,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 435,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3227,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5705,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 407,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 983,
            "range": "± 7",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "43e50051fffb26aa716fbfec820a8d307b6c573d",
          "message": "Runtime-dispatched differentiate_dyn for order escalation\n\nAdds a single-entry differentiate_dyn(order, x, f) that picks Jet1/2/3\nat runtime based on an Order enum — mirrors villeneuve's propagate(config)\ndispatch pattern. Motivating use case: propagate with Jet2 covariance by\ndefault and escalate to Jet3 at close approaches when a nonlinearity\ndiagnostic trips.\n\nThe caller passes a function as an AutoDiffFn<N, M> trait impl (typically\na zero-sized struct), so the same function body works with any Jet type.\nReturns a Derivatives<N, M> enum with First/Second/Third variants plus\nuniform accessors (values, jacobian, hessians, tensors). Hessian and\ntensor fields are boxed, keeping the enum small (~200 B) regardless of\nvariant so First dispatch stays cheap.\n\nSpecialized differentiate_dyn_6 and differentiate_dyn_9 inline the\nhessian/tensor widths for the common 6- and 9-parameter state cases.\n\n5 new tests cover all three orders matching the flat API bit-for-bit,\nthe escalation scenario pattern, plus a scalar N=9 example. 3 new benches\n(differentiate_dyn_6_3_{first,second,third}_gravity) show dispatch\noverhead is ~7 ns over the flat API for First; Second/Third pay one and\ntwo Box allocs respectively.\n\nREADME gains a Runtime-dispatched section with the escalation example;\nlang/tribal/performance-baselines.md records the dispatcher timings.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-18T13:39:45-07:00",
          "tree_id": "3c3d3de170b2c7f4b28923f7b083a4e385f60c29",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/43e50051fffb26aa716fbfec820a8d307b6c573d"
        },
        "date": 1776545835016,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 185,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 401,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 412,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 122,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 262,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 264,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 48,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 242,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 295,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 693,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 277,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2119,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 856,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1319,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 957,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 824,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5728,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 511,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1783,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 229,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1720,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 281,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2677,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 139,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 896,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1283,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 434,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3238,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5619,
            "range": "± 150",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 408,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 979,
            "range": "± 21",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "f262546d44d383a3dd5bf446cf3f043717faa293",
          "message": "Add NLLSProblem::constrain_step for problem-driven step bounds\n\nExtends the NLLS solver so implementations can clamp Gauss-Newton /\nLevenberg-Marquardt updates before they are applied. LM's lambda damping\nlimits steps in proportion to J^T J; when J itself is near-zero (orbit\ndetermination with rough seeds, close-approach geometries), that\nadaptation cannot recover. constrain_step gives the problem a hook to\nenforce subvector-norm or parameter-wise bounds orthogonal to lambda.\n\nDefault impl is a no-op. Called in both solve() and solve2() after\nmat_solve and before the convergence check, so step_tolerance reflects\nthe clamped step. Wires nolan up for scott's r/v fractional bounds on\nOD iterates (bd empyrean-my3x).\n\nBump nolan 1.5.0 -> 1.5.1.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-04-20T22:05:08-07:00",
          "tree_id": "5dca664af235379d218bf9446f71b71edbba5a76",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/f262546d44d383a3dd5bf446cf3f043717faa293"
        },
        "date": 1776748958766,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 62,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 352,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 413,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 303,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 252,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 243,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 249,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 121,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 721,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 275,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2112,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 864,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1316,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 114,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 961,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 67,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 865,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5666,
            "range": "± 176",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 47,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 506,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1790,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 234,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1729,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 60,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 280,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2653,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 896,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1326,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 435,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3236,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5581,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 409,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 977,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "c1f605cf84abe5060ac8c8d8fca53aa4e679dee3",
          "message": "Add BSD-3-Clause license\n\nLicense the crate as BSD 3-Clause in Joachim Moeyens's name; required\nmetadata for `cargo publish` and a prerequisite for any public\nrelease. Pairs the LICENSE file with `license = \"BSD-3-Clause\"` in\nthe package manifest and extends the `include` list so cargo\npackaging picks up `LICENSE` and `README.md` alongside the source\ntree.\n\nBSD 3-Clause is permissive (no copyleft, no patent grant beyond\nimplicit) and a clean ecosystem citizen — compatible with Apache-2.0\n/ MIT consumers, which keeps villeneuve / scott / empyrean-core (and\nany future closed-source siblings) flexible about their own\nredistribution choices.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T14:30:05-07:00",
          "tree_id": "cf84a3f07335362c55e22919aa9a98632e190acb",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/c1f605cf84abe5060ac8c8d8fca53aa4e679dee3"
        },
        "date": 1778190530916,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 401,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 398,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 266,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 251,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 249,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 247,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 724,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 274,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2116,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 866,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1330,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 114,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 980,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 862,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5729,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 459,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1780,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 235,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1718,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 291,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2604,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 890,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1330,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 435,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3259,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5757,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 409,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 976,
            "range": "± 10",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "1d57780c81bb6703cf8e3e673c22214726ca5c27",
          "message": "ci(release): dispatch sibling-tag-push to empyrean-validation on tag\n\nAdds a final step to the Release workflow that fires the validation\nworkflow in empyrean-validation via repository_dispatch whenever\na `v*` tag is pushed.\n\nWiring matches the validation receiver's \"Cross-repo dispatch\"\ndoc block: villeneuve / scott / nolan tag pushes fire\n`sibling-tag-push` because the tag is the moment this repo commits\nto \"this is the version downstream consumers (empyrean-core's pin,\nthen the four distribution channels) will adopt.\" Validation gates\nthat transition. Pre-tag main pushes do not dispatch.\n\nStep runs after the existing release-job steps so a failing\nrelease-build does not waste a validation-suite slot.\n\nRequires `VALIDATION_DISPATCH_TOKEN` — a fine-grained PAT scoped\nto the empyrean-validation repo only with `actions: write`. Per\nthe release runbook, mint via Settings → Personal access tokens\n→ fine-grained → resource owner Empyrean-Dynamics → repository\naccess \"Only select repositories\" → check `empyrean-validation`\n→ permissions: Actions = Read and write. Store as the\n`VALIDATION_DISPATCH_TOKEN` repo secret on this repo.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-08T23:43:18-07:00",
          "tree_id": "b174f03deab2942c6fbb24388dd4f46623699ee4",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/1d57780c81bb6703cf8e3e673c22214726ca5c27"
        },
        "date": 1778310056215,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 401,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 398,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 127,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 268,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 250,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 249,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 246,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 724,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 273,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2129,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 866,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1331,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 125,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 980,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 63,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 906,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5716,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 457,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1772,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 227,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1732,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 291,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2614,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 933,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1341,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 435,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3249,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5712,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 461,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 974,
            "range": "± 9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "c1f605cf84abe5060ac8c8d8fca53aa4e679dee3",
          "message": "Add BSD-3-Clause license\n\nLicense the crate as BSD 3-Clause in Joachim Moeyens's name; required\nmetadata for `cargo publish` and a prerequisite for any public\nrelease. Pairs the LICENSE file with `license = \"BSD-3-Clause\"` in\nthe package manifest and extends the `include` list so cargo\npackaging picks up `LICENSE` and `README.md` alongside the source\ntree.\n\nBSD 3-Clause is permissive (no copyleft, no patent grant beyond\nimplicit) and a clean ecosystem citizen — compatible with Apache-2.0\n/ MIT consumers, which keeps villeneuve / scott / empyrean-core (and\nany future closed-source siblings) flexible about their own\nredistribution choices.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-07T14:30:05-07:00",
          "tree_id": "cf84a3f07335362c55e22919aa9a98632e190acb",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/c1f605cf84abe5060ac8c8d8fca53aa4e679dee3"
        },
        "date": 1778310426763,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 183,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 400,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 397,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 121,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 57,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 265,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 250,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 249,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 245,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 724,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 273,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2131,
            "range": "± 82",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 80,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 866,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1330,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 115,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 980,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 872,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5718,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 123,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 462,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1793,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 227,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1721,
            "range": "± 75",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 292,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2645,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 95,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 146,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 906,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1325,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 248,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 435,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3197,
            "range": "± 186",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5715,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 412,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 976,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "09c78229e0b96b266d2d4d70670cbccf911236f1",
          "message": "Dispatch sibling-tag-push to empyrean-validation on tag\n\nAdds a final step to the Release workflow that fires the\nvalidation workflow in empyrean-validation via repository_dispatch\nwhenever a `v*` tag is pushed.\n\nWiring matches the validation receiver's \"Cross-repo dispatch\"\ndoc block: villeneuve / scott / nolan tag pushes fire\n`sibling-tag-push` because the tag is the moment nolan commits\nto \"this is the version downstream consumers (empyrean-core's\npin, then the four distribution channels) will adopt.\"\nValidation gates that transition. Pre-tag main pushes do not\ndispatch.\n\nThe step runs after the existing release-job steps, so a failing\nrelease-build does not waste a validation-suite slot.\n\nRequires `VALIDATION_DISPATCH_TOKEN` — a fine-grained PAT scoped\nto the empyrean-validation repo only with `actions: write` (plus\nthe auto-required `metadata: read`). Mint via Settings → Personal\naccess tokens → fine-grained → resource owner Empyrean-Dynamics\n→ repository access \"Only select repositories\" → check\nempyrean-validation → permissions: Actions = Read and write.\nStore as the `VALIDATION_DISPATCH_TOKEN` repo secret.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-09T11:08:25-07:00",
          "tree_id": "b174f03deab2942c6fbb24388dd4f46623699ee4",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/09c78229e0b96b266d2d4d70670cbccf911236f1"
        },
        "date": 1778351168352,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 203,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 75,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 372,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 93,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 403,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 279,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 269,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 260,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 56,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 262,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 119,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 609,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 293,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1957,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 570,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 159,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1035,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 123,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 763,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 711,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5367,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 385,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1307,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 243,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1610,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 295,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2722,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 104,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 150,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 966,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1376,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 241,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 456,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3404,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5919,
            "range": "± 100",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 414,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1004,
            "range": "± 24",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "df946fd4c6533512be8ba7d7047d2e8de193eecc",
          "message": "Add Criterion benches for v1.6.0 linalg / statistics / grids / angles primitives\n\nExtends benchmark_linalg.rs and adds a new benchmark_statistics.rs to\ncover the new APIs landed in this PR. The bench shapes mirror the\nhot-path call sites in villeneuve / scott so future regressions on\nper-observation cost are caught by `cargo bench`:\n\nbenchmark_linalg.rs (4 new groups):\n\n- rectangular: mat_transpose<2,6>, mat_mul<2,2,6>, mat_mul<6,2,6>,\n  mat_ata<2,6>, mat_vec_mul<2> — the exact shapes the OD per-obs\n  H^T W H accumulator hits inside iod/refinement, od::accumulate_obs,\n  systematic_ranging, planning::project_along_cross.\n- scalar_summaries: mat_det<6>, mat_trace_cube<6>, mat_frobenius<6,6>,\n  mat_largest_singular_value<6>, condition_number<6>.\n- eigen: sym_eigenvalues_3 (sky-plane / position-only cov projection)\n  and mat_symmetric_eigen<6> (full Cartesian state cov).\n- regularize: nearest_psd<6> and tikhonov_with_report<6> on a\n  near-singular covariance (the realistic input for these helpers).\n\nbenchmark_statistics.rs (new, 5 groups):\n\n- sample_statistics<6> on a 50-point cloud.\n- sigma_points<6>.\n- split_gaussian<6> at k=3 and k=5.\n- linspace_64, logspace_64, linear_clamped on a 64-knot table.\n- wrap_pi / wrap_2pi / wrap_180 / wrap_360 — batched over 64 inputs\n  per iter to amortize criterion's measurement overhead.\n\nSmoke-checked locally: mat_mul_2x2x6 ~ 4.3 ns, sigma_points_6 ~ 106 ns\non the development machine.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-13T06:47:04-07:00",
          "tree_id": "6c25ec535bd318b30ccadec34f6ed60c2f56f70d",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/df946fd4c6533512be8ba7d7047d2e8de193eecc"
        },
        "date": 1778681412472,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 182,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 358,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 409,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 122,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 257,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 251,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 250,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 245,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 725,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 275,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2182,
            "range": "± 80",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 870,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1306,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 115,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 972,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 858,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5762,
            "range": "± 763",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 506,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1783,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 226,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1767,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 280,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2627,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 127,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 176,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 903,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1320,
            "range": "± 62",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 314,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 502,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3338,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5666,
            "range": "± 123",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 438,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1030,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3177,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13482,
            "range": "± 321",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1972,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2053,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 11986,
            "range": "± 333",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 399,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 168,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 147,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 229,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 491,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 412,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 389,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 235,
            "range": "± 9",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "e0484bbf18d03ac8bac87145712bd80e9b32d11c",
          "message": "Run Rust CI tests in both debug and release profiles\n\nMatrix the Test job over [debug, release] so PRs and main-branch\npushes exercise the same test set that the Release workflow runs\non tag push. Without this, a test that's gated\n`#[cfg_attr(debug_assertions, ignore)]` (or platform-specific in\nrelease) silently passes Rust CI but fails Release CI — surfacing\na regression only when a release artifact is being cut.\n\nMirrors the scott Empyrean-Dynamics/scott#57 rollout. The same\nparity gap is being closed across all empyrean Rust repos so a\nrelease-mode-only failure cannot reach a tag push without being\ncaught in PR / main CI first.\n\nfail-fast: false so a debug-only failure doesn't mask a\nrelease-only one and vice versa; both legs run in parallel so\nthe critical-path wall-clock impact is bounded by the slower\nprofile rather than additive.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-13T08:01:46-07:00",
          "tree_id": "0ac9472f37fdbc0016d1f87d98e0fe209d0d6b2f",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/e0484bbf18d03ac8bac87145712bd80e9b32d11c"
        },
        "date": 1778685866860,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 39,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 121,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 305,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 319,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 51,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 229,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 229,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 216,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 232,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 96,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 573,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 250,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1878,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 486,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 928,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 700,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 699,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5431,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 79,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 345,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1159,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 210,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1563,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 265,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2512,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 108,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 838,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1222,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 255,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 442,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3264,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5655,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 486,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1173,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 28,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 282,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2824,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13741,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1773,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1845,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 11511,
            "range": "± 96",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 430,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 189,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 99,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 605,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 367,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 361,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 223,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "26feeb0d54e38b27dfd1cf9301c44213bf4644f7",
          "message": "Rename package and lib to hyperjet for crates.io publication\n\nRenames the published artifact: package name becomes `hyperjet` (a\ndescriptive, available crates.io name in the math/AD niche where both\nhalves of the name — *hyperdual* + *Taylor jet* — are canonical AD\nterminology). The repo, the icon, the prose, and the project codename\nall stay nolan — only the on-crates.io identifier changes.\n\nBumps version to 1.7.0 to mark the rename. No public API changes;\nthe only thing breaking for downstream callers is the dep entry in\ntheir Cargo.toml — one line per repo. Rust source files are not\ntouched anywhere downstream because Cargo's `package =` dep alias\nmechanism is at the manifest layer, not the source layer.\n\nCargo.toml\n\n- `name = \"hyperjet\"` (package, on crates.io)\n- `[lib] name = \"hyperjet\"` (Rust source identifier)\n- description expanded for crates.io / docs.rs SEO: now mentions\n  forward-mode, Jet1/Jet2/Jet3, gradients/Hessians/tensors explicitly.\n- `keywords` and `categories` added so the crate surfaces in\n  crates.io's mathematics / science / algorithms category browses and\n  matches the relevant search keywords (autodiff, dual-numbers,\n  hyperdual, jets, forward-mode).\n\nREADME\n\n- Title becomes `# nolan (hyperjet)`. The repo and internal codename\n  stay nolan; the prose / icon / module names continue to refer to the\n  library as nolan.\n- New badge row groups the published-crate signals (CI, crates.io,\n  docs.rs, License) above the existing project/credit badges.\n- New `## Installation` section explains the rename: external callers\n  `cargo add hyperjet` and `use hyperjet::...`; internal Empyrean\n  callers alias the dep back to `nolan` via `nolan = { package =\n  \"hyperjet\", ... }` so existing `use nolan::...` source keeps\n  working unchanged.\n- Intro paragraph rewritten for crates.io / docs.rs SEO — leads with\n  \"forward-mode automatic differentiation\", \"const-generic\n  stack-allocated hyperdual numbers\", mentions the use cases beyond\n  astrodynamics.\n- README is now exercised by `cargo test --doc` via `#![doc =\n  include_str!(\"../README.md\")]` in lib.rs: 7 runnable doctests from\n  the README compile and pass alongside the 20 in-source doctests;\n  the 11 API-illustration snippets that reference placeholder\n  identifiers are marked `,ignore`.\n\nsrc/lib.rs\n\n- New module-level `//!` doc so docs.rs has a substantive landing\n  page describing the type hierarchy, the trait set, the layered\n  primitives (linalg / statistics / grids / angles), and the\n  beyond-astrodynamics use cases. Includes a working doctest at the\n  top so cargo test --doc exercises the basic Jet1 example.\n- `version()` now falls back from `option_env!(\"GIT_VERSION\")` to\n  `env!(\"CARGO_PKG_VERSION\")` so the published crates.io tarball —\n  which intentionally does not ship `build.rs` (and therefore has no\n  build-script-supplied `GIT_VERSION`) — still compiles and reports\n  a clean release identifier (e.g. `\"1.7.0\"`) to downstream callers.\n  Dev builds inside the repo continue to get the git-described\n  version from `build.rs`. This bug was surfaced by the new\n  `cargo publish --dry-run` step in rust.yml.\n\nsrc/**/*.rs and benches/*.rs\n\n- All `use nolan::...` references in `///` doc comments and bench\n  code updated to `use hyperjet::...` so they compile against the\n  renamed crate and so external readers on docs.rs see imports that\n  match what they would actually type after `cargo add hyperjet`.\n  Module-level prose (`//!`) and the `NOLAN_REL_TOL` /\n  `NOLAN_MIN_SCALE` public constants are unchanged — these are\n  nolan-codenamed by design and stay that way.\n\ntests/\n\n- Integration tests (`test_linalg.rs`, `test_polynomials.rs`,\n  `test_trigonometry.rs`) updated from `use nolan::...` /\n  `nolan::jets::tens_index(...)` to the renamed `hyperjet::...`.\n  Without these, the lib + doctests compile but `cargo test` fails\n  with unresolved-crate errors against two of the three integration\n  test binaries.\n\nrelease.yml\n\n- New `Publish to crates.io` step between Test and Create GitHub\n  Release. Uses the org-scoped `CARGO_REGISTRY_TOKEN` secret (already\n  in use by the empyrean workspace's release pipeline). Tag pushes\n  now publish to crates.io automatically. `cargo publish` is\n  idempotent (rejects duplicate versions), so re-running after a\n  transient failure is safe.\n- Existing tag-vs-Cargo.toml version check extended to also verify\n  the tag matches `CITATION.cff`'s `version:` field, so a release\n  cannot proceed with the three identifiers (tag, Cargo.toml,\n  CITATION.cff) out of sync.\n\nrust.yml\n\n- New PR-time check verifies `Cargo.toml` and `CITATION.cff` versions\n  agree, catching the mismatch on the PR that introduces it rather\n  than at tag time.\n- New `cargo publish --dry-run` step exercises the same\n  tarball-then-build path the release workflow's `cargo publish`\n  uses, but without uploading. Catches packaging errors (missing\n  files in `include = `, broken manifest, unpublishable path deps)\n  on PRs rather than at tag time, when the cost of a bad tag is\n  much higher. This step caught the missing-`build.rs`-in-tarball\n  bug fixed in src/lib.rs above.\n\nCITATION.cff\n\n- New file at the repo root so GitHub renders a \"Cite this repository\"\n  widget on the repo page. Zenodo will read this on the first GitHub\n  Release and mint a DOI; a small follow-up PR will paste the\n  resulting DOI back into the file and add a DOI badge to the README.\n\nCONTRIBUTING.md\n\n- New file at the repo root explaining the contribution policy ahead\n  of crates.io publication. Pull requests are welcome; the file lays\n  out where to file issues / features / discussion, the pre-submit\n  check list (`cargo fmt`, `cargo clippy --all-targets`, `cargo test`),\n  and a mandatory AI-disclosure policy: any commit to which an AI\n  model contributed materially must include a `Co-Authored-By:`\n  trailer naming each model and its version (e.g. `Claude Opus 4.7\n  (1M context)`). The trailer is the existing Git convention rendered\n  by GitHub on the commit page, so provenance is visible to reviewers\n  and downstream consumers.\n\nLICENSE\n\n- Copyright year extended from `2026` to `2024-2026` to cover the\n  full development history ahead of public distribution.\n\nInternal-reference cleanup\n\n- Three doc comments in src/optimization/nlls.rs and\n  src/statistics/distributions.rs that referenced \"scott\" (an\n  internal sibling tool) are rewritten to be generic. Substantive\n  comment content preserved — the comments still explain the *why*\n  behind each tolerance / step-bound pattern.\n\nClippy cleanup\n\n- src/linalg/generic.rs: dead `let mut lambda = 0.0_f64;` initializer\n  in `mat_eigenvector_max` dropped; the inner `lambda` is now scoped\n  to the loop body and the post-loop Rayleigh-quotient value writes\n  directly into a fresh local.\n- src/linalg/generic.rs, src/linalg/mat3.rs: `-1.0 * alpha` →\n  `-alpha` in two `mat_solve` round-trip tests (neg_multiply),\n  with the array typed via `: [f64; 3]` to keep the type pinned.\n- src/statistics/distributions.rs: two `normal_cdf` reference values\n  truncated to their f64-representable bits (excessive_precision).\n\nMigration for internal Empyrean repos (separate follow-up PRs)\n\nIn each of villeneuve / scott / kubrick / empyrean-core's Cargo.toml,\nchange the nolan dep entry:\n\n  - nolan = { git = \"ssh://...nolan.git\", tag = \"v1.6.0\" }\n  + nolan = { package = \"hyperjet\", git = \"ssh://...nolan.git\", tag = \"v1.7.0\" }\n\nThat's the only change required per repo. No Rust source files are\ntouched anywhere downstream — every `use nolan::jets::Jet1;` keeps\nworking because Cargo's `package =` field is a dep-level alias, not\na source-level one.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-15T08:53:33-07:00",
          "tree_id": "54a767f902493c10490359420174abd2ed16039d",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/26feeb0d54e38b27dfd1cf9301c44213bf4644f7"
        },
        "date": 1778861612917,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 409,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 83,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 437,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 121,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 286,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 59,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 250,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 249,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 262,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 691,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 271,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2120,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 871,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1341,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 983,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 836,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5691,
            "range": "± 153",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 511,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1792,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 227,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1721,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 280,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2657,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 176,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 871,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1332,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 314,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 498,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3316,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5783,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 438,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1042,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3089,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13521,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 73,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1958,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2023,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12032,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 401,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 165,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 215,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 115,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 491,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 411,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 402,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 284,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 270,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@gmail.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "distinct": true,
          "id": "6468c5428657176c2372fe65fdfa3a4965db677e",
          "message": "Add homepage and documentation fields to Cargo.toml\n\nPopulate the homepage and documentation [package] fields so crates.io\nrenders Homepage and Documentation links in the crate listing, matching\nthe Repository link already shown.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-20T20:48:06-07:00",
          "tree_id": "9f7ec130d6d6e18241c75d9c5d2e69efea7888d8",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/6468c5428657176c2372fe65fdfa3a4965db677e"
        },
        "date": 1779336468011,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 203,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 372,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 395,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 278,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 269,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 260,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 261,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 608,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 290,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1999,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 570,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 160,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1020,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 122,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 757,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 723,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5381,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 384,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1308,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1631,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 295,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2735,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 137,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 185,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 933,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1402,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 312,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 525,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3540,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5915,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 444,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1082,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 268,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3298,
            "range": "± 145",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 14013,
            "range": "± 226",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 2174,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2235,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 13100,
            "range": "± 728",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 397,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 173,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 150,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 197,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 119,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 440,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 393,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 376,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 258,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 271,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ca05b5d17ac132bb21b6e7b41a08be7b2c4874d",
          "message": "Add Merwe scaled unscented sigma points (#24)\n\nAdds sigma_points_scaled<N> with SigmaPointScaling{alpha,beta,kappa} (Merwe defaults α=1e-3,β=2,κ=0), ScaledSigmaPoints<N>{points,weights_mean,weights_cov}, and weighted_sample_statistics<N>, alongside the existing unweighted sigma_points. Generates the 2N+1 set at μ ± √(N+λ)·L_col with λ=α²(N+κ)−N and the Merwe mean/covariance weights; reconstruction recovers (μ,Σ) exactly for affine maps and is second-order accurate (β) for nonlinear ones. New SigmaPointsError::InvalidScaling guards N+λ ≤ 0. README Statistics section + install snippets and CITATION.cff updated.\n\nAdditive public API — minor bump 1.7.1 → 1.8.0. Enables a tunable unscented spread for villeneuve SigmaPoint (empyrean-xkf9.4) and a future unscented OD path in scott; placed here for cohesion with the existing sigma_points sibling. empyrean-xkf9.7.\n\nCo-authored-by: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-05-29T19:40:52-07:00",
          "tree_id": "394e32b11aeb84f5c02f2eed187d2241db9e7205",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/7ca05b5d17ac132bb21b6e7b41a08be7b2c4874d"
        },
        "date": 1780110069341,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 65,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 204,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 373,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 397,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 278,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 64,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 269,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 259,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 261,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 119,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 610,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 292,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1992,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 569,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 160,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1019,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 123,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 758,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 719,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5417,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 383,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1307,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 255,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1626,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 294,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2698,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 137,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 185,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 922,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1396,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 319,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 535,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3463,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5903,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 442,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1082,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 268,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3305,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13701,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 2170,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2233,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12340,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 385,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 172,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 150,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 218,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 119,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 440,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 393,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 377,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 258,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 260,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f700d89d5fa9d9fa604fb9319316995ada6d1be",
          "message": "Replace the always-accept NLLS solver with a gain-ratio Levenberg-Marquardt driver (#25)\n\n* Add gain-ratio Levenberg-Marquardt driver (optimization::lm)\n\nNew accept/reject LM solver: Nielsen damping (nu0 = 2, mu reseeded on\nrejection so no absorbing state exists), More running-max diagonal\nscaling with honest scales (the relative floor applies only at division\nsites, only to exactly-zero columns), equilibrated Cholesky solve,\npredicted reduction computed on the actual (possibly clamped) step with\npred <= 0 as forced rejection, driver-owned prior entering both compared\ncosts, state committed only on acceptance with rollback and a\nmonotonicity guard, an explicit per-axis error taxonomy (covariance\nfailure is carried in the solution, never fabricated zeros), and\nMINPACK-style termination: cosine gradient test on current column norms,\nqtol/xtol step tests on unclamped steps only, ftol with the rho <= 2\nmodel-consistency guard. Costs are validated non-negative on both paths\nso a Schur profiled objective rounding negative can never NaN-poison the\ngradient test into false convergence.\n\nTwo entry points share one driver core: solve (residual level,\nResidualProblem) and solve_system (normal-equations level,\nSystemProblem) for Schur-reduced consumers. The legacy nlls module is\nuntouched; consumers migrate to lm:: before nlls is removed in a later\nmajor release.\n\n48 unit tests: a tau-insensitivity property sweep, golden-trace\nbit-determinism pins (mu, cost, x, and the full accepted/rejected\niterate sequences as f64 bits), per-variant error coverage, INF/NaN\ntrial recovery, clamp false-convergence guards, prior MAP regressions,\nand an unclamped convergence test on the overshoot problem that the\nalways-accept solver provably diverges on.\n\nDerived from Madsen, Nielsen & Tingleff (2004), Nielsen (1999),\nMore (1978), and the MINPACK lmder structure.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Judge step and cost convergence against the undamped Gauss-Newton step\n\nA step that is tiny only because mu crushed it says nothing about\nstationarity: on stiff valleys the rejections inflate mu by orders of\nmagnitude, and any mu-shrunken accepted step read as converged at an\narbitrarily bad iterate (observed on the 2020 CD3 capture-spanning\norbit fit at chi-squared ~ 1e12 during validation of the scott\nmigration). Step-based convergence is now measured on the undamped\nGauss-Newton step at the accepted point (one extra Cholesky per outer\niteration; a singular undamped system skips the test), the ftol\nplateau exit additionally requires the undamped step's own predicted\ngain to be below ftol times the cost, and the accepted-step shortcut\n(AcceptedStepTolerance) is removed as a false-convergence vector.\nThis also matches the legacy solver's effective semantics, whose step\ntest ran at lambda ~ 1e-6.\n\nReplaces the accepted-step unit test with a mu-starvation regression\n(micro-basin adversary: rejected macro trials inflate mu, accepted\nmicro-steps must never declare convergence) and rebuilds the\nCostTolerance test around a genuine constant-residual plateau. The\ngolden bit-determinism trace is unchanged.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Add geodesic acceleration to the gain-ratio LM driver\n\nTranstrum-Sethna second-order steps (GSL lmaccel): the trial step\nbecomes h = v + a/2, where the acceleration solves\n(A + mu D^2) a = -J^T r_vv'' against the problem-supplied directional\nsecond derivative of the residuals along the velocity step, reusing the\nvelocity solve's Cholesky factorization. Guarded by the GSL avmax test\n(default 0.75, here in the More-scaled D-norm to stay coherent with\nmixed-unit parameter vectors); a violation rejects the trial through\nthe normal mu escalation with no cost evaluation spent.\n\nThe gain-ratio denominator for unclamped steps is the VELOCITY step's\nmodel decrease: the acceleration is an on-manifold re-tracing that the\nquadratic model cannot see, and judging the combined step against that\nmodel force-rejects exactly the accelerated steps that work (from\nRosenbrock's standard start the combined step lands at the minimum\nwhile the model predicts an increase along it). Clamped steps keep the\ngeneral quadratic model on the actual step.\n\nOff by default (LMConfig::geodesic_acceleration) and inert unless the\nproblem implements CostProblem::second_directional_derivative — in\nproduction a single one-parameter second-order jet evaluation along v,\nan AD capability finite-difference codes lack. The normal-equations\npath carries no Jacobian rows and never accelerates. The golden\nbit-determinism trace is unchanged with the feature off.\n\nTests: Rosenbrock with the exact directional second derivative\nconverges in fewer cost evaluations than the unaccelerated run; avmax\nguard rejects untrustworthy curvature without spending evaluations;\nwrong-length hook output is a loud DimensionMismatch; the system path\nnever calls the hook; flag-off runs never call the hook.\n\nDerived from Transtrum & Sethna (2012), arXiv:1201.5885, and the GSL\nmultifit_nlinear lmaccel formulation.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Document the gain-ratio LM driver in the README\n\nThe Optimization section now presents optimization::lm as the primary\nnonlinear least-squares interface — the closure and trait examples,\nthe two-phase accept/reject lifecycle, the system-level entry point\nfor assembled normal-equation problems, and the feature set (Nielsen\ndamping, More scaling with equilibrated solves, undamped-step\nconvergence, geodesic acceleration, driver-owned priors, per-axis\nerrors, bit determinism) — and notes the legacy always-accept solver\nas migration-only, scheduled for removal in the next major release.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Remove the legacy always-accept NLLS solver\n\nDelete optimization::nlls entirely: solve, solve2, solve_nlls (legacy\nform), NLLSConfig, NLLSMethod, NLLSError, NLLSSolution, NLLSProblem,\nNLLSProblem2, NLLSEvaluation2, and ConvergenceReason are gone. The\ngain-ratio driver in optimization::lm is now the only solver.\n\n- Move the NLLSEvaluation and NLLSPrior definitions (still part of the\n  lm API) from nlls.rs into lm.rs, replacing the re-export.\n- Rewrite the optimization module docs around lm; the module-level\n  example now uses lm::solve_nlls.\n- Convert the legacy cross-check test into a known-answer test against\n  the exact analytic solution of the linear fit.\n- Drop the README paragraph describing the legacy solver as available\n  for migration.\n\nThe version deliberately stays 1.9.0: the crate has no external\nconsumers of the removed API, so the maintainer chose not to take a\nmajor bump for this removal.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Deduplicate the LM driver's internal rejection and error paths\n\n- Extract the Nielsen rejection escalation (μ ← max(μ, μ_seed)·ν,\n  ν ← 2ν, budget check) into escalate_mu, replacing four copies in the\n  inner trial loop.\n- Extract the PersistentInvalidTrials construction shared by the\n  trial-cost and rollback paths into persistent_invalid_trials.\n- Symmetrize the Bayesian prior precision via linalg's mat_symmetrize\n  instead of an inline loop, matching the rest of the file.\n\nAll bit-neutral: the golden-trace determinism test pins the driver\nunchanged.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Deduplicate linalg implementations across generic, mat3, mat6, and mat9\n\n- Move the elementwise matrix-op bodies (mul, transpose, vec-mul, add)\n  into T-generic pub(crate) implementations in generic.rs; the f64\n  rectangular publics and the mat6/mat9 Jet-capable wrappers all\n  delegate to them. Public signatures are unchanged (downstream\n  call sites use const-only turbofish, which a leading type parameter\n  would break).\n- mat6_symmetrize / mat9_symmetrize delegate to mat_symmetrize.\n- Share row_inf_norms across the scaled-pivoting solvers: mat6/mat9\n  solve and inv drop their four inlined copies.\n- mat3_inv / mat3_solve compute determinants through mat3_det (the\n  column-replaced Cramer determinants expand to the identical cofactor\n  expressions) and share one scaled-relative singularity guard.\n- Replace the three 1e-14 literals in mat_symmetric_eigen and\n  condition_number with NOLAN_REL_TOL (same value, now one knob).\n\nAll bodies are token-identical rewrites; every result is bit-for-bit\nunchanged.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Deduplicate shared skeletons in angles, grids, differentiate, and statistics\n\n- angles: wrap_pi / wrap_180 share a period-parameterized wrap_centered\n  body, wrap_2pi / wrap_360 share wrap_positive. The full period is\n  reconstructed as 2 * half_period, which is exact in f64, so all four\n  functions are bit-identical to their previous inlined forms.\n- grids: linspace / logspace share the endpoint_grid skeleton; the\n  literal min/max endpoint pushes are preserved in the helper.\n- differentiate: differentiate_dyn delegates its three order arms to\n  differentiate1_vec / differentiate2_vec / differentiate3_vec instead\n  of re-implementing their seed-eval-extract bodies.\n- distributions: hoist the incomplete-gamma convergence parameters\n  (GAMMA_MAX_ITER, GAMMA_EPS) and the e^(-x + a ln x - ln Γ(a))\n  prefactor shared by the series and continued-fraction halves, which\n  must stay in sync for Q(a, x) to be continuous at x = a + 1.\n- multivariate: the unscaled and Merwe scaled sigma-point constructions\n  share symmetric_cholesky_points, differing only in the spread.\n\nAll bit-neutral refactors; no public API changes.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Delegate the permuting jet index functions to their canonical forms\n\nhess_index and tens_index inlined the lower-triangular storage-layout\nformulas that hess_idx and tens_idx already define. The layout contract\nnow has exactly one spelling of each formula.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Correct the AutoDiff trait description in the README\n\nAutoDiff was described as combining all of the listed traits, but it is\nDifferentiableMath + FirstOrder only (Differentiable via supertrait) —\nJet1 implements it, so SecondOrder/ThirdOrder cannot be part of the\nbound. Describe it as the order-agnostic shared surface.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-06-10T21:30:35-07:00",
          "tree_id": "0fe59c0f403b0754c684630e133dd96334b76a43",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/6f700d89d5fa9d9fa604fb9319316995ada6d1be"
        },
        "date": 1781153425802,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 182,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 380,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 408,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 121,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 294,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 309,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 244,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 268,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 682,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 289,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2154,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 862,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1337,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 966,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 886,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5671,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 506,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1781,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 227,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1707,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 282,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2627,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 173,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 872,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1297,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 309,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 489,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3325,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5792,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 443,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1036,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3091,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13571,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1956,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2020,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12063,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 401,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 155,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 193,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 150,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 497,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 427,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 389,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 284,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 240,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "24076dab16139e98979dc429195d48365a0b2b86",
          "message": "Add a per-iteration model-refresh hook and release 1.10.0 (#26)\n\n* Add a per-iteration model-refresh hook and report the tested step norm\n\nThe LM driver assumed a fixed objective, but a caller whose cost function\nswitches between an exact model and a cheaper surrogate has no way to tell\nthe driver when that switch happens. Evaluating Phi(x) and Phi(x+h) under\ndifferent models makes the gain ratio meaningless: improving steps read as\ncost increases, every trial is rejected, and mu ratchets to its ceiling.\n\nThree additive items, all inert for existing implementors:\n\n- CostProblem::refresh_model(&mut self, x) -> bool, defaulting to false. It\n  is called once per outer iteration at the accepted point, after that\n  iteration's convergence tests and before its first trial. Returning true\n  makes the driver re-assemble at x, re-commit, and clear last_accepted,\n  whose actred/pred were measured on the model just replaced. A hook is\n  unavoidable here: the driver assembles the next iteration's system inside\n  the current one, so by the time on_step_accepted runs the model is already\n  fixed, and only the driver can replace the system.\n\n- The convergence battery is re-run on the freshly assembled system before\n  entering the trial loop, so a refresh that lands on a stationary point is\n  recognized as convergence instead of running out of damping there. The\n  battery is now one function called from both sites, so the two cannot\n  drift. The ftol test is deliberately excluded: it consumes actred/pred\n  from a step measured on the old model.\n\n- LMSolution::final_gn_qnorm carries the undamped Gauss-Newton step norm at\n  the returned point, the quantity qtol is actually tested on, so callers\n  can report the number their convergence decision was made from rather than\n  the damped step. accepted_step_qnorm now survives a refresh: it was being\n  cleared alongside last_accepted, so a solve that accepted many steps and\n  then refreshed reported None, which reads downstream as \"the start point\n  was already stationary\".\n\nLMError::ModelRefreshFailed is added for a refresh that fails; the enum is\nnon_exhaustive. Convergence on the accepted damped step is not reintroduced.\n\nNo version bump.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Release 1.10.0: the per-iteration model-refresh hook\n\nMinor bump. Every addition in this release is source-compatible:\nrefresh_model carries a default implementation, so existing CostProblem\nimplementors are unaffected; LMError is non_exhaustive, so the new\nModelRefreshFailed variant does not break exhaustive matches; and the\nAcceptedStep field that was removed is private. LMSolution gains a public\nfinal_gn_qnorm field, which strict semver treats as breaking for struct\nliterals and exhaustive destructuring, but it is solver output that nothing\nconstructs downstream.\n\n1.10.0 rather than 2.0.0 deliberately: villeneuve requires ^1.8 and scott\nrequires ^1.9, both of which a minor bump satisfies with no other change.\nA major would satisfy neither and force a bump through both.\n\nWorth doing at the next major: mark LMSolution non_exhaustive, so adding an\noutput field stops being a semver question at all.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-25T18:21:50-07:00",
          "tree_id": "5bf6081de1998107fc4d329c3fa399563562c5bc",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/24076dab16139e98979dc429195d48365a0b2b86"
        },
        "date": 1785030126889,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 377,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 432,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 127,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 283,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 253,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 250,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 244,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 697,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 272,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2090,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 820,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1272,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 959,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 882,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5654,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 509,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1793,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 227,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1701,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 279,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2574,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 868,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1303,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 311,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 497,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3306,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5683,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 443,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1046,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3173,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13563,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1958,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2025,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12025,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 391,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 166,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 147,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 266,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 413,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 391,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 240,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44aef843af97a36e508579747c3f89b511fda5b4",
          "message": "Reject non-finite matrices in mat_cholesky instead of factoring them (#27)\n\nThe pivot guard `diag <= 0.0` is false for NaN, so a NaN anywhere past a\nhealthy leading pivot tunneled through and mat_cholesky returned\nSome(L) with NaN (or inf) contents - silent corruption of whatever\nsolve consumed the factor. Measured in the wild: an invalid upstream\nweight matrix ([[0.0, NaN], [NaN, NaN]], from an unvalidated inf sigma)\nreached a downstream assert as a panic across an FFI boundary; the\nlibrary-side half of that failure is the factorization handing back\npoisoned Some values for inputs it should refuse.\n\nThe guard is now written NaN-safely and finitely: !(diag > 0.0 &&\ndiag.is_finite()). This is complete for any NaN placement - an\noff-diagonal NaN in row i poisons row i's own pivot, which is computed\nafter it - and rejects inf entries that previously produced inf\nfactors. Well-conditioned SPD inputs are untouched (the guard rejects\nexactly what sqrt would have turned into junk).\n\nPre-fix, the new test's second case returned Some([[1, 0], [NaN, NaN]]);\nall six degenerate shapes now return None. Full suite 410 passed / 0\nfailed; clippy at exact parity with main.\n\nNo version bump.\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-07-27T21:30:07-07:00",
          "tree_id": "11b7ea067b0eb2e787c38e5a9ea32126a24bc92a",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/44aef843af97a36e508579747c3f89b511fda5b4"
        },
        "date": 1785214168066,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 99,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 238,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 238,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 194,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 42,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 187,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 189,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 452,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 188,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1458,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 271,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 103,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 606,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 474,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 576,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4301,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 207,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1165,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 154,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1169,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 197,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1919,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 689,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 991,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 203,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 340,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2531,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 4293,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 557,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 903,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 85,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 151,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2184,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 11243,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 56,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1413,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1456,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9107,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 290,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 124,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 387,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 264,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 262,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 170,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 162,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7007bfdd7607744f2b1b79713b4be0de75faf045",
          "message": "Report model refreshes in LMSolution and document the true evaluation budget (#28)\n\n* Count the model-refresh assembly in the LM evaluation budget\n\n`LMConfig::max_iterations` documented full evaluations as \"1 initial +\naccepted steps + rolled-back acceptances\". The `refresh_model` hook\nadded in 1.10.0 spends one more: the re-assembly at the current point\nafter a problem swaps its model is a full residuals-plus-Jacobian\nevaluation, counted nowhere. For scott, whose assembly is an n-body\npropagation over the observation arc, that is the dominant per-refresh\ncost, so a caller sizing `max_iterations` against wall clock undershot\nby the refresh count.\n\nRefreshes are declared OUTSIDE the iteration budget (a refresh does not\nconsume an outer iteration), so charging them against `max_iterations`\nwould change the solver's semantics for a bookkeeping problem. Report\nthem instead: `LMSolution::n_model_refreshes` counts the declarations,\nand the `max_iterations` doc now states the full budget line including\nthat term and its bound (one refresh per outer iteration at most).\n\nPinned by a no-op-refresh differential: the same surrogate re-anchored\nat the value it already holds refreshes at iteration 1, where\n`last_accepted` is already `None`, so the objective and the whole\ntrajectory are bit-identical to the non-refreshing baseline. Measured\n4 assemblies (baseline) vs 5 (one refresh) at identical x, cost,\niterations, and trial counts — exactly one extra full evaluation per\ndeclaration, which the old doc line did not account for.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Mark LMSolution non-exhaustive so solver diagnostics stay additive\n\nLMSolution was the one public type in lm.rs without the attribute —\nLMConfig, LMTrace and the rest around it already carry it — and this\nrelease is the cheapest moment it will ever have: n_model_refreshes\nalready makes 1.11 technically breaking for anyone exhaustively\ndestructuring a solver output, so the same narrow class of user breaks\nonce and then never again for this reason. Every future diagnostic\nfield becomes genuinely additive.\n\nConstruction is reserved to the solver by consequence, which is\ncorrect: an LMSolution built outside the crate would be a fabricated\nsolver output.\n\nZero-break claim proven rather than asserted: scott (the only in-tree\nconsumer) was compiled against this exact tree via a throwaway\npath-dependency worktree — cargo tree confirms hyperjet resolved to\nthe path, and cargo check --all-targets passes with no edits. scott\nonly field-accesses solution.x, .iterations and .reason. Full nolan\nsuite 410 passed / 0 failed; clippy at the main baseline.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n* Bump to 1.11.0 with the surface changes that require it\n\nThe version rides the PR that motivates it: n_model_refreshes and the\nLMSolution non-exhaustive marking are the changes that make this 1.11.0,\nand merging them under a Cargo.toml still reading 1.10.0 would be the\nexact unversioned-API-drift failure the scott review just spent a cycle\nrooting out (two trees claiming one version with incompatible surfaces).\n\nMinor rather than patch because the release is technically breaking for\none narrow class of downstream use - exhaustive destructuring or\nconstruction of LMSolution - closed permanently by the same release.\n1.11.0 also carries the mat_cholesky non-finite guard already merged on\nmain and unreleased.\n\nCITATION.cff version and date-released synced (CI verifies agreement\nwith Cargo.toml), plus the two README dependency snippets.\n\nCo-Authored-By: Claude Fable 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-28T08:28:35-07:00",
          "tree_id": "6655469742d72ced922199cded42b3737a1024ce",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/7007bfdd7607744f2b1b79713b4be0de75faf045"
        },
        "date": 1785253716836,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 182,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 379,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 417,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 121,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 331,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 249,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 243,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 271,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 107,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 729,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 289,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2094,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 809,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1259,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 938,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 62,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 859,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5638,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 44,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 460,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1799,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 226,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1678,
            "range": "± 136",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 280,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2554,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 870,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1336,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 313,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 502,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3324,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5690,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 444,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1036,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3094,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13560,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1956,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2019,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12030,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 401,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 186,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 192,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 497,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 412,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 390,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 234,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "404102084c1d481925aedda041a8aca65291c748",
          "message": "Stop dispatching the validation suite on release tags (#29)\n\nempyrean-validation no longer accepts sibling-tag-push. The event type\nthere and this sender are removed in the same change, so nothing\ndispatches into a type that is gone.\n\nNo coverage is lost. A tag by itself has not moved the stack the\nvalidation suite measures -- that ~55-job cross-channel run answers\nwhether the stack users actually get still agrees with the external\nreferences, and a tag nobody has adopted has not changed it. The\ntransition that does is empyrean-core bumping its pin to this tag,\nwhich is a push to core's main and therefore already a\nsibling-main-push. This tag is still validated, one hop later, at\nadoption rather than at creation.\n\nVALIDATION_DISPATCH_TOKEN is consequently unused in this repo and can\nbe removed from its secrets.\n\n\nClaude-Session: https://claude.ai/code/session_01QQUNZ7D2tV3B9Bq7HnJFVN\n\nCo-authored-by: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-31T08:07:06-07:00",
          "tree_id": "4bca4631707dae2a5da26e4b877436ea49fe596f",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/404102084c1d481925aedda041a8aca65291c748"
        },
        "date": 1785511595324,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 181,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 379,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 417,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 335,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 252,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 243,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 269,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 729,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 289,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2101,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 811,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1308,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 939,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 62,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 858,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5630,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 461,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1828,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 225,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1675,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 279,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2541,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 870,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1304,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 313,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 502,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3322,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5675,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 447,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1035,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3095,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13598,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1957,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2020,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12044,
            "range": "± 281",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 400,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 186,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 195,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 499,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 417,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 234,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea1f42b07deb1dc0cd1c9f78b7cb295e91b27cbf",
          "message": "Square-root LM: factor the system, never form JtJ; exact second-order model; acceleration on the factored path (#30)\n\n* Add a square-root least-squares solver that never forms JtJ\n\nnolan's LM assembles the normal equations (A = JtJ, g = -Jtr) and factors\nA + mu*D^2 with Cholesky. Forming them squares the condition number,\nkappa(A^T A) = kappa(A)^2, which is fatal when row weights span orders of\nmagnitude.\n\nThat is not hypothetical. A joint optical + radar orbit fit mixes radar\ndelay at microsecond sigma with optical astrometry at arcsecond sigma;\nmeasured on the real Apophis arc the pre-weighted rows differ by five\norders in |J|/sigma (3.7e10 against 1e5). The Cholesky path terminates\nwith DampingExhausted at mu ~ 1e35, having overflowed the damped step to\ninfinity, while sitting a factor of five from converged on the UNDAMPED\nGauss-Newton step norm.\n\nThe literature is unambiguous and, importantly, encouraging: Van Loan 1985\nshows the weighted problem's sensitivity is bounded independently of the\nweight spread. High dynamic range is not intrinsically ill-conditioned —\nsquaring is what destroys it. So the fix belongs in the solver and NOT in\nthe weights, which matters here because radar out-weighing optical by four\nto five orders is exactly why radar collapses an uncertainty ellipsoid.\nDown-weighting it to help the solver would discard the signal.\n\nQrAccumulator triangularizes by Givens rotations, absorbing rows one at a\ntime into an N x N R and an N-vector Q^T b. The full M x N matrix is never\nstored and M never enters the working set. Two consequences beyond\nconditioning: R^T R = A^T A, so R is a square root of the normal matrix —\nwhat a square-root information filter carries in place of a covariance\n(Bierman 1977) — and appending rows is free, so LM damping enters as\nsqrt(mu) I extra rows rather than mu*D^2 added to a squared matrix, which\nis More's own formulation of the subproblem.\n\nGated on the failure mode rather than on agreement alone: a system whose\nrows differ by 1e8, which squares to kappa ~ 1e16, is solved to 1e-6; mu\nis swept to 1e60 and the step stays finite and monotonically shrinking\nwhere the squared form would have overflowed; R^T R is checked against\nA^T A; a rank-deficient system is refused rather than silently\npseudo-inverted.\n\nNot yet wired into the LM driver — that needs the prior term expressed as\nappended rows too (P0^-1 = L L^T contributes L^T rows), and is a behaviour\nchange to every fit, so it lands separately behind its own gate\n(empyrean-lgsp).\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Offer a square-root step and gain ratio that never touch JtJ\n\nWires the QR accumulator into the LM driver behind\nLMConfig::square_root_solve (default off, so every existing fit is\nbit-identical).\n\nTwo things move onto the factored form, and both had to:\n\n  - THE STEP. [J D^-1 ; sqrt(mu) I] is factored directly instead of\n    Cholesky-factoring D^-1 A D^-1 + mu I. Same equilibration, same\n    system, one squared and one not.\n  - THE GAIN RATIO. predicted_reduction_rows computes\n    2h'g - h'Ah as -2 r'(Jh) - ||Jh||^2 from the rows. Algebraically\n    identical, numerically not: it never touches the squared matrix.\n\nThe second is not optional, and measuring taught me that. With only the\nstep moved, the Apophis joint fit stopped overflowing — the damped step\nwent from inf to 1.88e-4 — but still exhausted damping, because a stably\ncomputed step was being judged by a predicted reduction evaluated through\na matrix with condition number ~1e16. A step computed well and scored on\nnoise is rejected, and mu escalates until it is exhausted.\n\nThe prior travels as rows too: P0^-1 = L L^T makes the penalty\n(x-m)' P0^-1 (x-m) equal ||L^T(x-m)||^2, so L^T rows with residual\nL^T(x-m) reproduce it exactly. If that Cholesky fails the square-root\nsystem is withheld entirely rather than silently solving a\nprior-free problem.\n\nGeodesic acceleration is unavailable on this path — it needs the Cholesky\nfactor of the damped normal matrix, which is never formed — and declines\nrather than mixing solvers to manufacture one.\n\nGated on a linear problem whose rows differ by 1e7, exactly solvable, so\nthe answer is known independently: the square-root path lands within 1e-6\nand the control is asserted not to beat it, which would mean the fixture\nhad stopped exercising the conditioning difference.\n\nHONEST LIMIT: this does not by itself fix the joint optical+radar fit it\nwas built for. That fit no longer produces an infinite step, but still\nterminates DampingExhausted at an undamped GN step norm ~1e-4 against a\n1e-5 tolerance. Conditioning was a real contributor and is now removed;\nit was not the whole cause.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Judge convergence on the same square-root quantity the step is solved on\n\nThe CostTolerance test evaluated the undamped Gauss-Newton step's\npredicted gain through predicted_reduction(h_gn, A, g) — the squared\nmatrix — even with square_root_solve on. Two of the three call sites had\nmoved to the rows; this one had not, so a fit could compute its step and\nits gain ratio stably and then have convergence decided on a quantity with\nno significant digits left.\n\nFound by tracing the joint optical+radar fit rather than by reading: the\ndescent is textbook, rho = 1.0000 for fourteen consecutive iterations\nwhile the cost falls 1.84e12 -> 1.12e4, which is what exact AD Jacobians\nbuy — the quadratic model is essentially exact. Convergence is then denied\nat the floor.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Correct the predicted reduction with the exact second-order term\n\nGauss-Newton approximates the least-squares Hessian J'J + S by J'J,\ndropping S = sum_i r_i grad^2 r_i. That is harmless only when the residuals\nbecome small at the solution.\n\nOn a large-residual fit it is not, and the failure has a specific shape:\nnear the floor J'r -> 0, so the LINEARIZED problem reports itself\nstationary and the predicted reduction collapses, while the true objective\n— whose curvature includes S — still has descent available. The gain ratio\nthen runs to hundreds and the rho <= 2 consistency guard refuses\nconvergence. Measured on a joint optical + radar orbit fit at\nchi2/nu ~ 13: rho went 0.99, 65, 297, 1061 over four iterations after\nfourteen at exactly 1.0000.\n\nNL2SOL (Dennis, Gay & Welsch 1981) carries a SECANT approximation to S.\nThis does not approximate it. h'Sh = sum_i r_i (h' grad^2 r_i h) is a\nresidual-weighted second directional derivative along h — exactly what the\nexisting second_directional_derivative hook returns — so the correction is\nONE second-order evaluation per trial and S is never formed. Second-order\nderivatives were already in the engine; the model just was not using them.\n\nThis corrects the MODEL, not the step: the step still comes from the\nGauss-Newton system. What it fixes is the gain ratio measuring what it is\ndefined to measure, which every acceptance and convergence decision in LM\ndepends on.\n\nDeclines to the Gauss-Newton model when the problem has no second-derivative\nhook, and refuses a PARTIAL correction on a length mismatch — curvature from\nsome residuals and not others would be a quietly wrong model, worse than the\none it replaces.\n\nGated against closed-form arithmetic rather than another implementation: for\nr_i = c_i - x^2 the Hessian is exactly -2, so S is known by hand. The\nfixture also asserts S is a significant fraction of the Gauss-Newton term\nrather than merely nonzero, so it cannot silently stop exercising the\nlarge-residual regime.\n\nLMConfig::exact_second_order_model, default off.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Keep geodesic acceleration alive on the square-root path via R-transpose\n\nThe square-root path returned no Cholesky factor, so geodesic acceleration\nsilently declined there — and the joint optical + radar fit turned out to be\nexactly the regime that correction exists for.\n\nThe stall, finally characterized from iterate traces rather than endpoints:\nradar delay at 0.25 us sigma against |J| ~ 3.7e4 s/AU makes the feasible\nvalley ~1 METER wide in the range direction, curving over a 16-year arc. A\nmoderately damped step overshoots the wall and is rejected; an extremely\ndamped step is too small to change the cost at f64 resolution, actred is\nexactly zero, and it is rejected too. mu escalates to exhaustion between\nthose two regimes. That is the narrow curved canyon of Transtrum & Sethna,\nand their remedy is the acceleration term this path had turned off.\n\nThe fix costs nothing: the QR's R satisfies R^T R = the SCALED damped\nnormal matrix — the Givens diagonal is non-negative by construction — so\nR^T IS the lower Cholesky factor solve_with_factor expects. Hand it back\nand the acceleration solve reuses it unchanged, still with no squared\nmatrix formed anywhere.\n\nMEASURED on the joint Apophis fit (scott, use_unified_observables): the fit\nconverges for the first time on the exact path — sigma_pos 1.666 km against\nthe surrogate's 1.657 km, with 76 directional propagations spent. Optical\nfits are untouched (identical traces, acceleration still pre-gated behind\ntwo consecutive rejections).\n\nNot parity yet, stated plainly: the exact arm converges to a DIFFERENT\nselection (173 vs 440 observations kept), lands at chi2/dof 1.044 vs 0.845,\ntakes the outward ladder where the surrogate does not, and spends 15x the\nwall clock. Convergence is established; route and selection parity are the\nopen questions now.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Gate geodesic acceleration on the square-root path\n\nThe acceleration solve reuses the damped system's Cholesky factor, which\nthe square-root path supplies as R^T from the QR rather than by squaring.\nA regression there is silent — acceleration quietly declining on every\ntrial — so the gate asserts the applied-trial count, not convergence\nalone.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n* Keep CITATION.cff in step with the 1.12.0 bump\n\nCI enforces Cargo.toml/CITATION.cff version agreement; the bump to 1.12.0\ntouched only the manifest.\n\nCo-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-08-02T16:23:18-07:00",
          "tree_id": "10415470967f2312fdccd211cc82e338de006890",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/ea1f42b07deb1dc0cd1c9f78b7cb295e91b27cbf"
        },
        "date": 1785714177204,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 204,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 373,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 397,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 66,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 278,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 269,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 260,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 261,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 121,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 610,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 291,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1961,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 573,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1050,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 757,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 736,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5390,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 388,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1307,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 243,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1613,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 293,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2633,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 186,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 933,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1401,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 321,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 538,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3553,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5905,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 442,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1082,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 97,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 268,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3295,
            "range": "± 187",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13803,
            "range": "± 143",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 2169,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2234,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12384,
            "range": "± 278",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 397,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 201,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 151,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 199,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 120,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 442,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 393,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 381,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 260,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 260,
            "range": "± 13",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "778ed7e127528983905493a31baeabfc68d72b32",
          "message": "Factor semi-definite priors into square-root rows instead of withholding the system (#31)\n\n* Factor a semi-definite prior into square-root rows instead of withholding the system\n\nThe square-root path built the prior's rows from a Cholesky of P0^-1. A\npartial prior — precision on some components and none on the others — is\npositive semi-definite and has no Cholesky factor, so the construction\nwithheld the entire square-root system. Every step solve then returned\nNone, the driver read each one as a trial rejection, and the solve ended\nat DampingExhausted with mu = 1.33e33 sitting on its own start point,\nhaving never evaluated the objective once. validate_prior admits a zero\nprecision diagonal, so this is a supported prior shape, and the\nnormal-equations path solves it without complaint.\n\nprior_rows now falls back from the Cholesky to the symmetric\neigendecomposition: sqrt(lambda_k) v_k^T over the positive eigenvalues\nreproduces the penalty exactly and contributes nothing along the\nunconstrained directions. Positive-definite priors keep the Cholesky and\nstay bit-for-bit on the rows they already produced. Only a genuinely\nnegative eigenvalue still withholds, and the driver no longer absorbs\nthat: on the residual path it is LMError::SquareRootSystemUnavailable.\nOn the normal-equations entry point, where there are no least-squares\nrows by construction, the flag is now genuinely inert as documented\nrather than fatal.\n\nGated at production scale. Streaming 19,040 rows through the Givens QR at\nkappa(D^-1 A D^-1) = 4.0e12 recovers the exact solution to 1.1e-10 where\nthe Cholesky path reaches only 4.3e-3, and R^T R stays a factorization of\nthe scaled damped normal matrix through mu = 1e35. Two earlier drafts of\nthat fixture were vacuous — neither column-scale nor row-weight spread\nsurvives the More equilibration both paths already apply — so the gate\nasserts its own post-equilibration conditioning.\n\nThis is NOT the Apophis full-arc divergence the bead was filed for. That\none is not square-root-specific: instrumented side by side, the two\nsolves agree to 1e-13 at every trial and reach the same stall, and the\nreal system there has kappa(J) = 5.8.\n\nbead: empyrean-wv13f\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Make the square-root path's two factor orientations mutation-provable\n\nNeither orientation was wrong, but only one of the two was actually\npinned, and the gate that appeared to cover the other could not fail.\n\nThe prior's eigen factor. `prior_rows` stacks sqrt(lambda_k) v_k^T so\nthat S^T S = P0^-1, which is the orientation the rows assembly needs;\nbuild it from V's rows instead of its columns and S^T S becomes\nV^T Lambda V, which agrees on any prior whose eigenvector matrix is\nsymmetric and produces wrong cross-terms on every other one — finite,\nplausible, and wrong. `test_prior_rows_reproduce_the_precision_matrix`\nalready caught that, but the END-TO-END test carried an axis-aligned\nprior [[1,0],[0,0]], and an axis-aligned prior is exactly the shape that\ncannot tell the two apart. Its precision is now w w^T for a unit w at\n30 degrees: same rank deficiency, no longer blind.\n\nThe damped factor handed to the acceleration solve. `solve_with_factor`\nreads its argument as LOWER triangular, so handing it R rather than R^T\nsends every below-diagonal read to a structural zero and the triangular\nsolve quietly degenerates into a diagonal one. Nothing catches that\nend to end, because Levenberg-Marquardt is robust to a poor\nacceleration: the velocity step dominates, the gain ratio rejects the\ntrials the correction spoils, and the fit still converges with\nn_accelerated_trials still positive. Verified — the existing\nacceleration gate passes with the orientation flipped. The new test\ncompares the two routes to the same damped solve directly, across mu\nfrom 0 to 1e6, on a system with coupled columns so a diagonal solve\ncannot coincidentally agree.\n\nBoth are mutation-verified. Flipping the prior factor now fails two\ngates instead of one; flipping the acceleration factor fails one where\nit previously failed none.\n\nbead: empyrean-wv13f\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n* Bump to 1.12.1\n\nPatch release: the square-root path's semi-definite-prior fix and its\nmutation-provable orientation gates, no API change. CITATION.cff kept in\nstep per the release workflow's version-agreement check.\n\nbead: empyrean-wv13f\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-03T21:24:16-07:00",
          "tree_id": "cc31902c5961a816ce43caeb3b6252a880648621",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/778ed7e127528983905493a31baeabfc68d72b32"
        },
        "date": 1785818589357,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 33,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 159,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 60,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 290,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 316,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 106,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 217,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 211,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 202,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 204,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 89,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 490,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 230,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1571,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 445,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 125,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 818,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 590,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 543,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4244,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 102,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 300,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1010,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 193,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1314,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 231,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2057,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 728,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1137,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 263,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 436,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2814,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 4622,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 343,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 837,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 210,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2615,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 10734,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1687,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1733,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9719,
            "range": "± 126",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 308,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 157,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 125,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 156,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 92,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 341,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 305,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 292,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 200,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 201,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a7fc14f750bf264753518f4f8375678b5f77386",
          "message": "Refuse to end a solve on a system the problem did not vouch for (#32)\n\nThe driver has supported inexact-model problems since 1.10 — a surrogate\nor cached linearization may move its anchor inside `refresh_model` — but\nonly for the TRIAL loop. Every verdict was still latched on whatever\nsystem the last assembly returned, and for a problem serving a frozen\nlinearization at accepted points that system is the linearization. The\nconvergence battery then measures the STAND-IN's stationarity, which a\nmodel anchored a step away satisfies by construction, and the driver\ncertifies the linearization's minimizer as the objective's.\n\n`CostProblem::assembly_is_exact` (default `true`, so every existing\nconsumer keeps the driver it had — the golden bit-trace is unmoved) lets\na problem say which one it just handed over. An inexact system may not\nend the solve:\n\n* A convergence criterion firing on one is not a verdict. It ends the\n  walk across that stand-in — the re-assembly is forced by it — and only\n  the re-test on what comes back may latch.\n* An exhaustion (damping cap, inner trials) on one is not a stall. It is\n  the expected end of a walk across a frozen model, so the verdict is\n  deferred to the top of the next iteration, where the same forced\n  re-assembly turns it into a question the objective can answer. The\n  damping escalated against the stand-in is discarded with it: mu returns\n  to its value at the last committed acceptance.\n* The iteration budget is the one stop the driver does not choose, so a\n  final re-assembly after the loop keeps the covariance, the gradient\n  norm and the returned q-norm on an exact system on every exit path.\n\nTermination is preserved rather than assumed: a system goes inexact only\nthrough an assembly at an accepted point, so an exhaustion carrying a\nstand-in has at least one acceptance behind it, and the re-assembly the\ndeferral forces is exact — an iteration that then exhausts without\naccepting anything stops immediately. `InexactAssemblyPersisted` surfaces\nthe one way a problem can break the contract, by serving a second\nlinearization where the driver asked for its objective.\n\nMEASURED on the test problem that makes the failure concrete: r(x) = x^2\n- 4 from x0 = 5, with full evaluations served from the linearization\nfrozen at each anchor. The frozen model's root is 2.9, the objective's is\n2.0. The honest arm converges at 2.0; the same problem reporting its\nassemblies as exact converges at 2.9 and calls it a fit. On every\ncriterion the served system offers, that second answer is genuinely\nconverged — which is why the question has to be asked of the problem and\ncannot be inferred from the system.\n\nempyrean-ns2o, empyrean-1jft\n\nBump to 1.13.0 rides this commit (CITATION.cff in step): the new\nCostProblem::assembly_is_exact trait surface is additive — a default\nimplementation preserves every existing consumer — so the change is a\nminor, and scott's linear-cache assembly serving is its first consumer.\n\nCo-authored-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-05T08:11:52-07:00",
          "tree_id": "e196078a204d1a38ebcfc915eb0d03f7ab55528f",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/8a7fc14f750bf264753518f4f8375678b5f77386"
        },
        "date": 1785943906536,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 203,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 407,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 83,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 425,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 129,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 257,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 253,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 243,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 252,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 106,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 724,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 271,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2175,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 847,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1342,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 908,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 923,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5688,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 117,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 512,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1793,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 235,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1710,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 279,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2600,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 869,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1324,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 311,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 497,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3294,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5681,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 446,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1039,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3169,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13570,
            "range": "± 161",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1958,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2029,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12014,
            "range": "± 146",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 390,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 189,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 154,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 219,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 501,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 412,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 234,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18d97095b57db8ef67b8dbf8ecd41a25689fa0dd",
          "message": "Sync the README dependency snippets to the released version and gate the drift (#33)\n\nBoth README dependency examples still said 1.11.0, two releases\nstale — and the README is the crates.io landing page, so the\npublished crate was instructing users to install an old version. CI\nverified Cargo.toml, CITATION.cff, and the release tag against each\nother but never the README — the one version surface with no\ncompiler and no gate. The snippets move to the current release and a\ntest now reads the README and asserts every crate version reference\nis a major.minor match for the crate version, so the ordinary test\nleg catches the next drift. Output-format illustrations and\nhistorical provenance notes are deliberately outside the gate's\npatterns.\n\nVersion bumped to 1.13.1 so the corrected README reaches crates.io.\n\n\nClaude-Session: https://claude.ai/code/session_01UpmwZPaoFaEmYxwnnQjpTe\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-08T13:22:39-07:00",
          "tree_id": "bd3459a11de0edcf3cad0c5701c39d1ebd20bb1e",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/18d97095b57db8ef67b8dbf8ecd41a25689fa0dd"
        },
        "date": 1786221757572,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 182,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 378,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 379,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 33,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 122,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 287,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 58,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 251,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 243,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 285,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 110,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 712,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 280,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2117,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 843,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1329,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 111,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 855,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 62,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 899,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5691,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 116,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 503,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1781,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 233,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1683,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 280,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2672,
            "range": "± 32",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 176,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 867,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1302,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 313,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 502,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3256,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5657,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 446,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1034,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 94,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3180,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13563,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1966,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2023,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12034,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 401,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 184,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 191,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 118,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 506,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 412,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 234,
            "range": "± 0",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2bce7a0c7951bcb3b1084d73a82c8bc69f56440b",
          "message": "Deflate Gaussian splits along Sigma*e so every component stays PSD (#34)\n\nsplit_gaussian deflated the shared sub-covariance by the marginal\nvariance along the split direction, c = ((K-1)/K) e'Sigma e, but a\nrank-1 downdate c*e*e' preserves positive-semidefiniteness only for\nc <= 1/(e'Sigma^-1 e) — the conditional variance, which the marginal\nexceeds unless e is an eigenvector of Sigma (Kantorovich). On\nill-conditioned joints the components were routinely indefinite.\n\nDeflate along w = Sigma*e instead: Sigma_k = Sigma - alpha*w*w' with\nalpha = ((K-1)/K)/sigma_v^2, and shift the component means along\nw/sigma_v. Moment matching stays exact for any direction, every\ncomponent satisfies Sigma_k >= Sigma/K (Cauchy-Schwarz in the\nSigma-inner product), and eigenvector-aligned splits reduce exactly to\nthe previous construction. A zero-variance direction now returns K\nidentical components instead of dividing by zero.\n\nTests cover the PSD floor on rotated ill-conditioned fixtures, exact\nmoment reconstruction off-eigenvector, the eigenvector reduction, the\nmarginal spacing invariant, and the zero-variance early return.\n\n\nClaude-Session: https://claude.ai/code/session_01D2xmLaa7wqnVd26Kjv2KqL\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-01T16:38:21+02:00",
          "tree_id": "524cb3682a9d7f56c6bd0b08812a8547f3e8963a",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/2bce7a0c7951bcb3b1084d73a82c8bc69f56440b"
        },
        "date": 1788274702469,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 38,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 39,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 110,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 45,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 255,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 67,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 262,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 74,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 213,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 43,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 203,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 209,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 33,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 205,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 78,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 491,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 27,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 191,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1465,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 49,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 324,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 112,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 673,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 83,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 516,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 587,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4734,
            "range": "± 242",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 81,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 212,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1215,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 173,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1224,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 38,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 215,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2009,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 100,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 131,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 723,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1031,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 215,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 357,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2630,
            "range": "± 139",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 4578,
            "range": "± 209",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 412,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 929,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 81,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 156,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2245,
            "range": "± 78",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 12107,
            "range": "± 605",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 59,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1516,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1508,
            "range": "± 68",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9686,
            "range": "± 381",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 316,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 124,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 95,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 146,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 116,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 401,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 277,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 281,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 176,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 178,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ecf90840971b29ae2db8653b00ebcaab52ec8ab0",
          "message": "Bump the version to 1.14.0 for the changed split geometry (#35)\n\nThe corrected split_gaussian deflation is an observable behavior\nchange (component means move along Sigma*e) and adds a public\nGaussianSplitError variant, which is minor-sized, not patch-sized.\nREADME dependency snippets and the citation metadata move in lockstep\nwith the crate version, as the readme_version_sync gate requires.\n\n\nClaude-Session: https://claude.ai/code/session_01D2xmLaa7wqnVd26Kjv2KqL\n\nCo-authored-by: Claude Fable 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-02T12:31:28+02:00",
          "tree_id": "d05c7cddbae82678b92b63d718f3af07c290b77f",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/ecf90840971b29ae2db8653b00ebcaab52ec8ab0"
        },
        "date": 1788346261568,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 89,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 7,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 277,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 63,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 469,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 80,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 511,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 174,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 322,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 53,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 316,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 295,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 305,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 754,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 313,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1999,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 852,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 245,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1269,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 131,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 915,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 783,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5780,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 160,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 510,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1699,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 229,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1611,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 277,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2568,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 867,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1314,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 314,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 509,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3330,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5758,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 446,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1035,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 94,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3181,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13607,
            "range": "± 110",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1956,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1988,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 11836,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 398,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 152,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 209,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 149,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 411,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 386,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 240,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8eb4f781e34aadc93a42eb419d5e8cd4f0c08f7",
          "message": "Set the citation release date for 1.14.0 (#36)\n\nCITATION.cff carried the 1.13.0 release date through the version bump:\nCI gates the citation version against Cargo.toml and the tag, but not\nthe date, so it moved by hand here alongside the version it describes.\n\n\nClaude-Session: https://claude.ai/code/session_01D2xmLaa7wqnVd26Kjv2KqL\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-03T13:18:09+02:00",
          "tree_id": "a5f5bae5079ad5d4c76037639d665323a8182472",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/d8eb4f781e34aadc93a42eb419d5e8cd4f0c08f7"
        },
        "date": 1788435499767,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 89,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 84,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 7,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 277,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 469,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 82,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 512,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 174,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 322,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 316,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 295,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 305,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 754,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 313,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1994,
            "range": "± 25",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 851,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 244,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1269,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 131,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 915,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 56,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 768,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5784,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 160,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 510,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1699,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 221,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1604,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 276,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2557,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 175,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 877,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1316,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 314,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 500,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3338,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5774,
            "range": "± 74",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 445,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1051,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3093,
            "range": "± 101",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13611,
            "range": "± 333",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1956,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1985,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12056,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 401,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 154,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 208,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 149,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 497,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 411,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 387,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 240,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3a52e006364a9b20f61a276be4f8a3bd2db71f3",
          "message": "Split Gaussians from an optimized library instead of uniform spacing (#37)\n\n`split_gaussian` placed its components at uniformly spaced multiples of\nthe split-direction standard deviation and gave each an equal weight.\nThat matched the parent's first two moments and nothing beyond them, and\nwhat it gave up was the tail. Along the split direction, as a fraction of\nthe parent's mass beyond a given distance:\n\n               3 sigma    4 sigma    5 sigma\n  k = 3        0.066      1.1e-3     2.5e-6\n  k = 9        1.6e-4     4.5e-11    4.8e-21\n  k = 15       6.8e-7     4.3e-18    2.6e-35\n\nRecursion made it worse rather than better. Splitting a three-component\nmixture again along the same direction reproduces 8.1e-4 of the parent's\nmass beyond 3 sigma and 6.4e-10 of it beyond 4 sigma, and a third level\nreaches 2.1e-7 and 1.1e-24. Raising k made it worse too, because every\nadded component narrowed the shared width while the outermost mean barely\nmoved. A mixture built this way cannot carry a tail probability.\n\nReplace it with the univariate splitting library of Vittaldev & Russell\n2016: for each k, the weights and means that minimize the L2 distance\nbetween the standard normal and a symmetric mixture of equally wide\nGaussians, at a width fixed by a rule in k. The same measurement\nafterwards:\n\n               3 sigma    4 sigma    5 sigma\n  k = 3        0.46       0.079      4.4e-3\n  k = 9        1.01       0.25       1.6e-3\n  k = 15       1.00       0.91       0.033\n\nAt k = 3 that is 7.0x, 74x and 1800x more of the parent's tail, and the\ndirection of the trend in k is reversed.\n\nThe deep tail is still not reproduced at any k, and the docs say so.\nEvery component is narrower than the parent, so every such mixture has a\ntail that decays faster than the parent's; the library moves the\ncrossover out, it does not remove it. Recursion along one direction still\ndegrades the tail, only far more slowly: three levels of the library at\nk = 3 hold 0.22 of the parent's mass beyond 3 sigma and 2.7e-12 beyond\n5 sigma, where three levels of the uniform split held 2.1e-7 and 3.5e-53.\n\nTwo departures from the paper are deliberate and documented. The\ncomponent width is not optimized: with it free the problem has the\ntrivial solution of a single unit-variance component equal to the parent,\nat zero distance and no split at all, so the width comes from the paper's\nsecond rule. And the mixture is constrained to unit variance, which the\npaper does not require, because `split_gaussian` must reproduce the\ncovariance it was handed and a split that sheds a fixed fraction of the\nvariance at every level compounds that loss under recursion. The\nconstraint also fixes the width, in two stages: a mixture cannot carry\nunit variance at the rule's width without moving its means outward, so\nstage one solves the unconstrained problem to measure that outward move\nand stage two solves for the optimum at the corrected width. Solving at\nthe width rather than dilating a solution from a narrower one is worth\nbetween 1.0 and 1.8 times the parent's mass beyond 5 sigma.\n\nThe table is generated, not transcribed. `examples/generate_split_library`\nsolves the optimization with the crate's own Levenberg-Marquardt driver,\nover an exact closed-form Gauss-Newton system in function space, and\nemits `src/statistics/split_library.rs`. `tests/split_library.rs` compiles\nthe same fitter, re-solves, and checks what is committed; it also\nreproduces Table 1 of the CMES paper to six digits under that paper's own\nwidth rule, which is what says the cost function and constraint set are\nthe published ones. The closed-form gradient the driver is handed carries\na chain rule through the mean the variance constraint eliminates, and is\nconfronted with Jet1 differentiation at deliberately non-stationary\npoints, since at a solution both gradients vanish whatever the derivation\nsays.\n\nThe entries and the width they sit at are both outputs of an iterative\nsolve rather than closed forms, so the suite compares them against a\nfresh solve at tolerances taken from the measured spread of that solve:\n1.1e-8 on the width, 5.2e-6 on the weights and 8.1e-5 on the means over\neleven variants of the starting point and the driver's stopping\ntolerances. The bounds asserted sit 60 to 100 times above those and\nstill an order or more below any drift that would matter.\n\nBehaviour changes for callers. Weights are no longer 1/k. At k = 3 they\nare 0.211/0.577/0.211, the means move to +-1.1284 sigma from +-1 sigma,\nand the shared width rises to 0.6793 sigma from 0.5774. The mixture mean\nand covariance still round-trip exactly, and the component PSD bracket\nimproves from Sigma_k >= Sigma/k to Sigma_k >= s^2 Sigma, which is a\nhigher floor at every k. `k` above the library's 15 is refused through a\nnew `KAboveLibrary` variant rather than approximated.\n\nMeasured on this machine, k = 3 costs 81.2 ns against 94.0 ns before and\nk = 5 costs 91.5 ns against 107.7 ns: reading a static table is cheaper\nthan the per-call allocation and square root it replaces.\n\nThe version moves to 1.15.0 here, so the release can be tagged once\nthe rest of its batch lands: the split geometry changes every mixture a\ncaller builds, which is a minor bump under this crate's convention.\n\n\nClaude-Session: https://claude.ai/code/session_01VGMgAEvfuaGGbNEBwenbNo\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T16:11:18-07:00",
          "tree_id": "f05532a32c316eff77b6cc9bad6f2289d65377fa",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/f3a52e006364a9b20f61a276be4f8a3bd2db71f3"
        },
        "date": 1788823864805,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 90,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 206,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 211,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 34,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 165,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 34,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 171,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 163,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 155,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 63,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 397,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 156,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1220,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 256,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 105,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 609,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 69,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 420,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 36,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 480,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 3846,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 61,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 175,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 576,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 136,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1004,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 30,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 41,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 166,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1629,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 82,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 108,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 581,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 831,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 184,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 298,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2196,
            "range": "± 93",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3735,
            "range": "± 111",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 333,
            "range": "± 26",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 755,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 129,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 1836,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 9683,
            "range": "± 221",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1183,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1227,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 7590,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 255,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 100,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 68,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 99,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 108,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 150,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 73,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 310,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 221,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 219,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 149,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 151,
            "range": "± 4",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5546b176b51ced599aa8b8dfb37ea90586d782e2",
          "message": "Compute the normal tails to a relative accuracy instead of an absolute one (#38)\n\n* Compute the normal tails to a relative accuracy instead of an absolute one\n\n`normal_cdf` was the Abramowitz & Stegun 26.2.17 rational approximation,\nwhose error is 7.5e-8 ABSOLUTE, with a hard clamp to exactly 0.0 below\n-8 and exactly 1.0 above +8. An absolute error bound says nothing about\na tail: measured against correctly rounded references, that form is off\nby a relative 4.7e-4 at 4σ, 3.6e-3 at 6σ and 7.1e-2 at 8σ, and past 8σ\nit returns exactly zero for a quantity a double still holds with fifteen\nsignificant figures. The clamp is also a jump discontinuity — it drops\n1.07 times the whole 6.2e-16 tail across an interval of 2e-9 — which\ndestroys the convergence of any quadrature built over it.\n\nIt is replaced by the all-positive error-function series of A&S 26.2.11\nbelow 1.75σ and the Laplace continued fraction of 26.2.14 beyond it, at\na truncation depth that follows the argument. Only the small side is\never formed, so nothing anywhere subtracts two numbers near one.\n\nThe Gaussian factor both branches share now splits its exponent as\nt²/2 = h²/2 + (t-h)(t+h)/2 with h = ⌊64t⌋/64, after Cody (1969), so that\nh²/2 is exact and the remainder never exceeds 0.61. Without that split,\nrounding t²/2 misplaces the exponent by ε t²/2 and the exponential turns\nit into the same relative error in the result: 1.4e-14 at 30σ and\n1.8e-14 at 37σ, which no choice of series or fraction above it recovers.\n`normal_pdf` takes the split for |x| > 2 and is bit-identical to 1.14.0\nbelow that, where the direct form is already good to a unit in the last\nplace.\n\nMeasured relative error, against arbitrary-precision references:\n\n  before   4.7e-4 at 4σ, 3.6e-3 at 6σ, 7.1e-2 at 8σ, exactly 0 past 8σ\n  after    6.3e-15 worst, at ±1.7466; under 1e-15 beyond the handover,\n           the largest seen being 6.1e-16\n\nThe worst argument is inside the series, just under the handover, where\nthe magnification of forming 1/2 - u reaches 11.4. The stated 1e-14\ntherefore carries a factor of 1.6 and no more. `SERIES_SWITCH` is the\nonly dial that moves it and the trade is documented at the constant.\n\nThe density holds a relative 1e-15, worst measured 4.9e-16, against an\nerror budget of two exponentials, a multiply, a divide and the split\nremainder that comes to 7.6e-16. Sixty-fourths rather than sixteenths:\nh*h stays exact — a test walks all 2496 reachable heads and checks it —\nand the worst case falls from 7.2e-16 to 4.9e-16 at identical cost.\n\nThere is no cutoff in either direction: Φ(-20) = 2.7536e-89 and\nΦ(-37) = 5.7256e-300 are returned, and the tail runs to the smallest\npositive subnormal, 4.94e-324, at 38.4853 against a true edge of\n38.4854. φ(30) improves from a relative 1.4e-14 to 1.5e-16 and φ(37)\nfrom 1.8e-14 to 4.3e-18.\n\nΦ(0) is exactly 1/2 and Φ(-x) is exactly `normal_sf(x)`. Monotonicity\nhas two answers and both are stated: over consecutive doubles the\ncontinued-fraction branch is monotone bit for bit, and the series branch\nis not, stepping backward 5611 times in 20000 consecutive doubles from\n-1.75, by at most 5.5e-15 relative. That is the noise floor of 1/2 - u\nexceeding the true increment, and anything bisecting on this function\nmust tolerate it.\n\n`normal_sf` is new and is how an upper tail should be asked for.\n`1.0 - normal_cdf(x)` is exact arithmetic on an inexact premise: Φ(x)\nis a double near one whose spacing is 2.2e-16, so the complement has no\nsignificant figures beyond 8σ and none at all beyond 8.3σ, where Φ\nrounds to exactly one. `normal_sf(9.0)` is 1.1286e-19; `1.0 -\nnormal_cdf(9.0)` is zero.\n\n`normal_cdf_difference` is new and gives the probability of a bracket.\nThe naive difference of CDF values loses figures on every same-side\nbracket however wide and all of them past 8σ: Φ(37) - Φ(30) is zero,\nagainst a true 4.9067e-198. Brackets strictly on one side difference the\ntwo small tails; every other bracket, including any with an endpoint AT\nthe origin, adds the two masses between the origin and each end, both\npositive, so nothing is subtracted. That second arm matters more than it\nlooks: the tail at zero is exactly one half, so a same-side arm would\nlose a narrow bracket from the origin entirely — 3.1e-8 relative at a\nwidth of 1e-9, against 1.4e-17 from the arm that is taken.\n\nWhat it does not fix is stated at the function and measured in the\nsuite. A narrow same-side bracket cancels, and by how much follows its\nwidth rather than its depth: 4.3e-14 at (6.001, 6), 2.1e-13 at\n(1.001, 1), 9.6e-8 at (1 + 1e-9, 1). The series band is no better than\nthe tail, which is the sign that the loss is the geometry. Past a\nmagnification of about a hundred neither this nor the naive difference\nis reliably closer — at (1.5 + 1e-9, 1.5) the naive form lands at\n9.7e-8 and this one at 3.3e-7 — so the guarantee is that nothing is lost\nwhich the bracket had not already lost, not an ordering.\n\nReferences come from `tools/normal_reference_table.py`, which evaluates\nΦ and φ at 60 decimal digits with mpmath, brackets at 400, and rounds\neach once to the nearest double, emitting 531 points and 18 brackets to\n`tests/data/normal_reference_table.rs`. The extra digits for brackets\nare not decoration: at 60, Φ(37) is exactly 1 and the reference for\nΦ(37) - Φ(30) cancels to zero.\n\nArbitrary precision is the only admissible reference here, and the\nin-crate checks say which of them establish accuracy and which do not.\nTwo double-precision routines that share a density share an error floor\nand their errors partly cancel, so the branch-agreement sweep and the\ntruncation-depth sweep establish agreement and convergence, not\naccuracy. Accuracy rests on the mpmath table alone, which now carries\nthe function's worst argument and pins it by name.\n\nCost, per call, on 64-argument sweeps, against the replaced form's 5.9 ns:\n\n  |x| < 1.75      21.0 ns   the series\n  1.75 to 8σ      95.5 ns   the fraction at its deepest\n  8 to 37σ        25.0 ns   the fraction where it converges fast\n  φ, |x| ≤ 2       4.1 ns   unchanged\n  φ, |x| > 2       6.0 ns   the split exponent\n  bracket, straddling   51 ns   two central masses\n  bracket, same side   175 ns   two tails at the fraction's depth\n\nThe 1.75σ to 8σ band is the expensive one, at sixteen times the price of\nan answer that was wrong there in its third digit.\n\nThe private tail in `tools/split_library_fit.rs` is deleted; the fitter\nand its suite call `normal_sf`. Its accuracy pin is superseded by\n`tests/normal_accuracy.rs`, which covers the same arguments at 1e-14\nrelative rather than 1e-13.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VGMgAEvfuaGGbNEBwenbNo\n\n* Refuse what the statistics surface used to accept in silence\n\nAn audit of the module around the normal CDF found the same defect class\nin four more places: a value computed from a bad input without complaint,\nor a claim resting on a reference that could not witness it.\n\n`ln_gamma` returned infinity below x = 5.551115123125784e-17. The Lanczos\nform needs x - 1, which rounds to exactly -1 below 2^-54, putting a zero\nin the first denominator of the sum. The true ln Γ(1e-300) is an ordinary\n690.78. It is now reached through Γ(x) = Γ(x+1)/x below x = 1/2, which\nalso removes the accuracy loss well above the cliff: ln Γ(1e-8) was wrong\nby a relative 2.7e-10 and is now exact to a unit in the last place. The\nthreshold is 1/2 and not lower on purpose, because every argument this\ncrate supplies is k/2 >= 0.5, so no value it computes for itself moves.\nInfinity and negative arguments are now named rather than arrived at:\n+inf and NaN respectively.\n\nThe documented \"~1e-15 relative for x > 0.5\" was not true beside the two\nzeros of ln Γ, at x = 1 and x = 2, where nothing of that form can be:\nthe absolute error stays near 1e-15 while the function passes through\nnothing. Measured 1.7e-12 relative at x = 1.00068 and 1.0e-12 at\nx = 1.99768, against absolute errors of 6.7e-16 and 1.0e-15. Both the\nclaim and the exception are now stated and both are pinned.\n\n`upper_inc_gamma_reg` was silently 11% wrong at a = 1e-16 — inside its\ndocumented domain, returning a plausible number. Half of that was\nln_gamma, and fixing ln_gamma fixes the continued-fraction arm:\n2.1938393439551823e-17 against a true 2.193839343955203e-17, a relative\n9.4e-15. The other arm is not fixed by it. Below the seam the routine\nforms Q = 1 - P, and for small a the true Q is itself of order a, so the\nsubtraction returns nothing: 6.1e-11 relative at a = 1e-4 and a factor\nof 282 at a = 1e-16.\n\nGetting that arm right needs Q formed directly, as\n-expm1(u) - exp(u)*a*T with u = a ln x - lnΓ(1+a), whose terms are both\nO(a) and neither subtracts from one. It needs lnΓ(1+a) to RELATIVE\naccuracy at small a, which is a different routine from ln_gamma — that\none passes through a zero at 1 and is accurate there only in absolute\nterms. Rather than carry an approximation nothing calls, the domain\nnarrows to a >= 0.5 and everything below it returns NaN by name. That\nthreshold is exactly the smallest a chi2_sf can supply, at k = 1, so the\nwhole chi-squared surface stays inside it, and it is exported so a\ncaller can test its own argument first.\n\nA NaN refusal rather than a Result is a deliberate choice and is\ndefensible only while the refused regimes stay unreachable: this\nmodule's scalar surface is uniformly f64 in and f64 out, NaN is already\nhow every function in it reports an argument it will not answer for, and\nit is what the C library does for the same reason. The cost is that a\nNaN propagates silently until something checks it, which is why the\nthreshold is a public constant. If a caller ever does need a < 1/2, that\nargument is void and the signature should change rather than the\nthreshold move.\n\nThe domain was incomplete at the other end too. From about a = 1e10 the\nroutine is silently wrong — 0.590 at a = 1e14 where the truth is 0.5 —\nand at a = 1e15 the series returns -18.23, which is not a probability at\nall. It now checks its own result and returns NaN for anything outside\nthe unit interval, which also carries through the NaN either half\nreturns on exhaustion. That check is a backstop and not a guarantee: a\nvalue that is merely wrong stays inside the interval and is returned,\nand the documentation says so rather than letting the guard imply\notherwise.\n\nIts accuracy is now stated with the range it holds over: under 1e-12 for\na <= 100, worst measured 1.8e-13 at a = 100. Above that there is no flat\nbound to give and the mechanism IS the contract, since a caller can\nevaluate it: the error is at most eps * max(x, a ln x), which measures\n2.6e-7 against a bound of 4.1e-7 at a = 1e8, and 1.8e-1 against 7.2e-1\nat a = 1e14. The error is set by the largest intermediate in the\nexponent -x + a ln x - lnΓ(a), not by the exponent itself, so the result\ncarries fewer than six significant figures above roughly a = 1e8 and\nnone by 1e14. The step across the\ninternal seam at x = a + 1 grows for the same reason and at the same\nrate, 2.3e-13 at a = 100 and 7.1e-12 at a = 5000, and the test that\nchecks the seam now bounds it by that mechanism instead of by a constant\nthat only held where it was measured.\n\nBoth incomplete-gamma halves stopped at a fixed 200 iterations and\nreturned the truncated value with no word. That ceiling is reachable:\nthe series needs about 9*sqrt(a) terms at x = a, which is a chi-squared\nat a reduced statistic of one, so 200 first binds at a = 576.5 and by\na = 25000 the truncated answer was 21% wrong. The claim that it could\nnot be reached was false, and the sweep that \"proved\" it ran only to\na = 100. The ceiling now follows a as 200 + 12*sqrt(a), whose margin is never\nwithin 40 percent of binding — 1.65 at a = 1e6, its tightest point, and\n1.74 at 1e9 — and which the mechanism agrees with, the series needing\nabout 8.31*sqrt(a) terms so the ratio tends to 1.44 rather than closing.\nExhausting it returns NaN rather than a truncated sum, because a rule\nfitted to a sweep is not a proof. The sweep now runs to a = 60000.\n\n`chi2_sf(f64::INFINITY, k)` returned NaN where 0 is the limit; the\nprefactor forms -inf + inf. It returns 0, as `normal_sf` does at its own\ninfinity.\n\n`chi2_sf`'s documented bound did not hold either: 1e-13 claimed, 1.1e-13\nreached at k = 12 near x = 1167, and the quoted worst of 2.7e-14 was the\nx <= 300 row of a table transcribed as though it were the whole range.\nThe bound is 5e-13 over k <= 15 and x <= 2000, the generated grid now\nreaches x = 2000 and k = 100000 so the test can see the bad region, and\nthe large-k rows are held to the mechanism rather than to a flat\nconstant.\n\n`chi2_sf`'s reference test asserted three wrong constants under a\ntolerance of 1e-4 written around them, with a comment blaming the\nseries/continued-fraction transition for a shortfall that was the\nreference's. The routine is right to about one unit in the last place at\nall six cases. The entry labelled \"erfc(sqrt 1.92)\" was 0.05004410659551184\nagainst a true 0.050043521248705106, wrong in its fifth significant\nfigure. At 1e-4 relative, a regression that destroyed the routine — from\n1e-15 to 1e-5 — would have passed, on a function with sixteen engine call\nsites. The constants are replaced by twenty generated references and the\ntolerance is 1e-13, against a measured worst of 1.6e-14.\n\n`sigma_points` and `sigma_points_scaled` accepted an asymmetric\ncovariance and built from its lower triangle, because that is all the\nCholesky reads. A transposition, a half-filled matrix or an interface\nthat populated one triangle produced a confident answer with the other\nhalf discarded. They now refuse with `SigmaPointsError::NotSymmetric`,\nnaming the worst offending pair, at a tolerance of 1e-12 relative to the\nlargest entry — loose enough for a propagated covariance, which is a\ntriple product and symmetric only to the last unit in the last place,\nand orders tighter than any real asymmetry.\n\n`sample_statistics` returned `Some` with a NaN mean and a NaN covariance\nwhen handed a non-finite ensemble. A NaN there means the thing that\nproduced it diverged, and a result shaped like an answer is the wrong\nway to say so. It returns `None`, which is the channel its signature\nhas. Its single-sample fallback — a zero covariance for an undefined\nquantity — is left as it was and documented as the declared fallback it\nis, with the note that zero reads downstream as \"known exactly\".\n\nThe shipped Merwe default costs six digits on the reconstructed mean and\nnothing said so. At N = 6 it gives N + lambda = 6e-6, so the weights are\n-9.999990e5 and 8.333333e4 and sum to 1.00000000029103830; forming the\nmean as their weighted sum reaches an O(1) answer through terms of size\n1e6, and 2.8e-10 of it is gone. This is textbook scaled-unscented\nbehaviour rather than a defect in the formulation, and the mean is NOT\nreformed here. It is written down, at the constructor and at the weights,\nbecause a caller choosing between alpha = 1e-3 and alpha = 1e-2 is\ntrading two orders of linearization fidelity against two orders of\narithmetic and cannot see that from the name.\n\nReferences for all of it come from the same generator, extended to emit\nchi-squared, incomplete-gamma and log-gamma tables beside the normal\nones, at 60 decimal digits with mpmath and rounded once.\n\nWhat moves for callers:\n\n  chi2_sf(inf, k)         NaN -> 0\n  ln_gamma(x < 0.5)       inf or low accuracy -> correct\n  ln_gamma(inf)           NaN -> +inf\n  upper_inc_gamma_reg     a < 0.5 -> NaN, having returned a wrong\n                          number there; a >= 576.5 no longer truncates;\n                          a result outside [0, 1] -> NaN, which starts\n                          at about a = 3.7e15\n  sample_statistics       Some(NaN, NaN) -> None on non-finite input\n  sigma_points            Ok(silently half-read) -> Err(NotSymmetric)\n  SigmaPointsError        gained a variant, so an exhaustive match\n                          downstream fails to compile rather than\n                          falling through\n\nNothing the crate computes for itself changes: every internal ln_gamma\nargument is at or above 1/2, and every chi2_sf call in the engine passes\nk in {1, 2, 6}, so a is at most 3 — below the ceiling that used to bind\nand above the domain that is now refused. Both incomplete-gamma defects\nwere unreachable from any caller. No shipped test moved except the one\nwhose constants were wrong.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VGMgAEvfuaGGbNEBwenbNo\n\n* Cite the QR module's references in full\n\nThe references section listed five works by author and year and then\npointed at a file outside this repository for the rest. A published\ncrate cannot cite a document its readers do not have, and the pointer\nnamed a private path.\n\nEach work now carries author, title, publisher or journal, volume, year,\npages and a DOI where one exists, together with a line saying which part\nof this module it accounts for: why the normal equations square the\ncondition number, where the weighted least-squares treatment comes from,\nwhat the row-wise update is the measurement form of, and where the\ndamping term as extra rows is from.\n\nCo-Authored-By: Claude Fable 5.1 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01VGMgAEvfuaGGbNEBwenbNo\n\n---------\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-08T05:59:09-07:00",
          "tree_id": "fbc32925dd1adb4dbc51349da82e0474028efa0c",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/5546b176b51ced599aa8b8dfb37ea90586d782e2"
        },
        "date": 1788873669689,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 100,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 95,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 39,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 315,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 73,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 523,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 548,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 199,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 355,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 61,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 348,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 336,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 336,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 791,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 337,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2173,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 963,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 275,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1404,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 145,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 1036,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 837,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 6343,
            "range": "± 44",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 50,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 181,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 562,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1876,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 249,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1706,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 57,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 289,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2636,
            "range": "± 77",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 186,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 982,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1419,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 319,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 541,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3566,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5916,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 445,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1080,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 268,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3288,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13697,
            "range": "± 301",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 2169,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2196,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12467,
            "range": "± 442",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 473,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 274,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 186,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 205,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 284,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 443,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 405,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 384,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 293,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 271,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 3310,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 17103,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 5263,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 16910,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 518,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 1115,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 6422,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 28986,
            "range": "± 55",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 830,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 804,
            "range": "± 16",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03e0139d22e07007ff3da4e9cc3c6e6dda702014",
          "message": "Set the citation release date for 1.15.0 (#39)\n\nCITATION.cff still carried date-released 2026-09-02, the 1.14.0 release\ndate, after the 1.15.0 version bump; CI checks the citation version\nagainst Cargo.toml and the tag, not the date. One line, merged before the\n1.15.0 tag so the citation metadata the release ships is right.\n\n\nClaude-Session: https://claude.ai/code/session_01VGMgAEvfuaGGbNEBwenbNo\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-13T11:50:33-07:00",
          "tree_id": "e0dc84d2ec623ad96db51df1b0de979fcda872f2",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/03e0139d22e07007ff3da4e9cc3c6e6dda702014"
        },
        "date": 1789326770895,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 89,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 10,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 277,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 470,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 81,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 511,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 174,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 325,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 313,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 293,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 307,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 736,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 315,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2008,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 847,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 247,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1254,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 132,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 911,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 785,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5747,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 158,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 506,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1683,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 222,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1633,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 277,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2515,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 126,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 174,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 868,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1343,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 314,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 509,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3313,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5665,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 436,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1041,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 93,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 242,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3190,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13498,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1958,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1989,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 11745,
            "range": "± 48",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 468,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 240,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 140,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 191,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 219,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 301,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 133,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 498,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 413,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 245,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 260,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 3091,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 17046,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 6479,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 16760,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 557,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 1113,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 6481,
            "range": "± 37",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 29439,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 841,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 835,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b1b0e460b0eee58e694631317114c72f9d5a5b9",
          "message": "Lighten the pre-commit hook to format and lint checks (#40)\n\nThe hook ran the whole test suite and a check build on every commit,\nabout twenty minutes, and echoed all of it into the session. Now\n`cargo fmt --check` and the CI clippy invocation run on commit, and\nclippy runs again on push (a no-op on a warm target directory). The\ngates and CI own the tests; logging is quiet.\n\nCo-authored-by: Claude Fable 5.1 <noreply@anthropic.com>",
          "timestamp": "2026-09-17T17:19:39-07:00",
          "tree_id": "3a245de45ba8386a7023df6c2c5e0ea8335ca9ae",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/7b1b0e460b0eee58e694631317114c72f9d5a5b9"
        },
        "date": 1789692152060,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 101,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 96,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 316,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 73,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 524,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 549,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 29,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 199,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 354,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 61,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 346,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 322,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 335,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 791,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 337,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 2169,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 960,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 281,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1404,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 1035,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 803,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 6304,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 180,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 562,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1871,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 239,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1712,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 57,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 288,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2689,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 138,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 187,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 935,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1406,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 319,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 538,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3543,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5925,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 442,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1087,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 97,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 268,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3311,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13714,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 2170,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2197,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 12379,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 467,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 270,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 143,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 200,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 205,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 278,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 119,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 462,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 395,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 258,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 259,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 3308,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 17112,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 5265,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 16892,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 563,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 1113,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 6424,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 28989,
            "range": "± 76",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 805,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 802,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eb7bba124f0fb8762cf9b9673db232ccb1cddf5",
          "message": "Run benchmarks on ready pull requests and main, not on every push (#41)\n\nThe 114 benchmark functions take about twenty minutes and were 91% of\nthis workflow's runner time, on every push to every pull request. They\nnow run on pull requests that are ready for review, on pushes to main\n(which publish the baseline) and on manual dispatch. Lint and tests,\nabout two minutes together, still run on every push.\n\nA newer push to a pull request cancels the run it replaces, the test\nand benchmark jobs no longer wait for lint, each test leg has its own\nbuild cache entry, and every job has a timeout.\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-11-27T16:41:48-08:00",
          "tree_id": "6bfdaf05bc67bf7b70381351684d95031a55faa8",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/4eb7bba124f0fb8762cf9b9673db232ccb1cddf5"
        },
        "date": 1795827800048,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 88,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 84,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 8,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 314,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 445,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 69,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 493,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 26,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 173,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 285,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 17,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 52,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 306,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 288,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 285,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 86,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 643,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 43,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 282,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1818,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 76,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 851,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 226,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1421,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 119,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 932,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 622,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 6485,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 144,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 399,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1521,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1383,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 373,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2243,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 17,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 128,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 177,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 858,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1288,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 316,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 511,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3203,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5442,
            "range": "± 84",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 358,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1012,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 98,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 243,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 4524,
            "range": "± 38",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13889,
            "range": "± 204",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 64,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1957,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 2004,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 14939,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 358,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 215,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 134,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 196,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 215,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 368,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 358,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 417,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 388,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 265,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 279,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 2920,
            "range": "± 58",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 15653,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 5524,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 15359,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 439,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 928,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 6115,
            "range": "± 50",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 26720,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 716,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 716,
            "range": "± 1",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "741c2a3259e47786e17e3bd3a5c081d46f852b7a",
          "message": "Give jets exact values, recover digits in the weighted mean, and bump to 1.16.0 (#42)\n\n* Give every jet the value a plain f64 evaluation gives\n\nDividing a jet by a constant multiplied by the reciprocal, and log10 went\nthrough natural logarithms, so the value could differ from the f64 result in\nits last bit. A function evaluated with derivatives then followed a slightly\ndifferent path from the same function without them: one differing bit is\nenough to send an adaptive integrator down another sequence of steps.\n\nJet / f64, /=, log and log10 now return the f64 value bit for bit, at all\nthree orders, and the derivatives are divided rather than scaled by a\nreciprocal, which also overflowed for very small divisors. A new test holds\nevery operator and every function of DifferentiableMath to the f64 value over\n20,000 inputs, and checks the derivatives of the operations that changed.\n\nLast bits of results that divide by a constant or take these logarithms\nmove. Bump to 1.16.0.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Recover the digits a weighted mean's weights cancel\n\nThe scaled sigma points' default weights are as large as -1e6 and cancel to\n1, so the weighted sum that forms the mean loses digits. When the weights sum\nto 1, to within the rounding of their own sum, weighted_sample_statistics now\ncorrects the mean in a second pass over the points' deviations from it. Other\nweights give the same one-pass sum as before, bit for bit.\n\nBefore any map the largest error over 2000 random six-dimensional sets falls\nfrom 3.2e-10 to 1.2e-11 of the mean. After a map that rounds every component\nit falls from 2.9e-10 to 6.9e-11: the points have then lost digits of their\nown, which no sum can recover. The documentation says so, and what it means\nfor a covariance that is small beside the mean.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-13T12:49:20-08:00",
          "tree_id": "16178fb12a304deb2533d9ebacc292fbb5ae49c3",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/741c2a3259e47786e17e3bd3a5c081d46f852b7a"
        },
        "date": 1797196173406,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 64,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 20,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 243,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 306,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 316,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 154,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 29,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 210,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 33,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 215,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 196,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 207,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 412,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 21,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 196,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1194,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 663,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 192,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1016,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 646,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 456,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4295,
            "range": "± 219",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 22,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 112,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 290,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1099,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 101,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 840,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 33,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 222,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1212,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 85,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 109,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 556,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 770,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 182,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 296,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 1911,
            "range": "± 79",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3719,
            "range": "± 337",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 187,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 523,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 61,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 120,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2886,
            "range": "± 61",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 8174,
            "range": "± 244",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1268,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1289,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9263,
            "range": "± 127",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 238,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 144,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 68,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 100,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 109,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 156,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 70,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 196,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 236,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 228,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 170,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 170,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 1583,
            "range": "± 33",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 8607,
            "range": "± 595",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 2815,
            "range": "± 70",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 8310,
            "range": "± 164",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 292,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 473,
            "range": "± 69",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 2998,
            "range": "± 49",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 13932,
            "range": "± 230",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 371,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 372,
            "range": "± 5",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90b4aaa1ba814471815b9787db097fc30cec2aaa",
          "message": "Multiply second-order jets row by row (#43)\n\nThe Hessian of a Jet2 product computed a packed index for every entry and\npaid a bounds check on each access, which kept the inner loop from being\nvectorized. Each row of the lower triangle is contiguous, so the loop now\nruns over row slices. The operations and their order are unchanged, and so is\nevery bit of the result; a new test holds the product to the formula written\nout entry by entry, for 1 to 17 parameters.\n\nA 90-day second-order propagation with Solar System force models takes 14 to\n16% less time in villeneuve's benchmark, built with fat LTO and one codegen\nunit (Apple M3 Max, one thread, three interleaved rounds). In a plain\nrelease build nine small test functions take a median of 22% less, the worst\n4% more. The inline hint matters there: without it the product stays a call\nand several of them get slower.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-13T15:07:38-08:00",
          "tree_id": "6ff4a2d713cb50fc8d9840580cf1e6ef68892550",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/90b4aaa1ba814471815b9787db097fc30cec2aaa"
        },
        "date": 1797204470159,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 28,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 105,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 185,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 46,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 194,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 15,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 60,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 32,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 146,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 142,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 338,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1044,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 43,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 266,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 647,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 451,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 37,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 250,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4245,
            "range": "± 272",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 141,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 599,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 106,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 817,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 25,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 257,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1478,
            "range": "± 118",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 106,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 568,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 832,
            "range": "± 54",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 311,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2174,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3749,
            "range": "± 239",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 206,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 638,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 129,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2936,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 8534,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 42,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1187,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1203,
            "range": "± 97",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 10245,
            "range": "± 771",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 288,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 130,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 72,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 100,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 111,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 161,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 70,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 239,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 225,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 224,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 145,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 161,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 1418,
            "range": "± 60",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 10164,
            "range": "± 685",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 2752,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 8740,
            "range": "± 676",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 214,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 560,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 2765,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 14954,
            "range": "± 194",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 450,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 387,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8191716753bf5270362ca6df8a0a54b8522dbf48",
          "message": "Take the version from the manifest and name the commit of a development build (#44)\n\n* Report the manifest version and name the commit of a development build\n\nhyperjet::version() computed its number from the nearest git tag when it\nwas built in the repository, so one commit reported different versions\ndepending on what its checkout could see: three commits past v1.15.0, a\nclone with tags reported 1.15.1-dev+741c2a3 and a checkout without tags\n1.16.0-dev+741c2a3. The number now comes from the manifest in every build,\nand the manifest says which state the tree is in: X.Y.Z-dev for untagged\nwork, X.Y.Z-rc.N for a release candidate, X.Y.Z for a release.\n\nA build of untagged work appends the commit it was built from as build\nmetadata (Semantic Versioning 2.0.0, item 10): the first 12 characters of\nthe full hash, a fixed length so that one commit gives one string in every\ncheckout, and .dirty when a file git knows of under src, Cargo.toml or the\nbuild script differs from that commit. A candidate or a release is the\nmanifest verbatim, and its build runs no git command.\n\nFor a -dev manifest the build script\n- clears the variables git exports to hooks, so a build started from\n  another repository's hook is not stamped with that repository's commit;\n- takes the commit only from a tree that is the root of its own working\n  tree;\n- stops the build when the tree holds a .git entry that git cannot answer\n  for: git missing or refusing the repository, a link that leads nowhere,\n  a HEAD that names something other than a commit. A repository that has\n  no commit yet is not an error; it is watched for its first;\n- reruns when HEAD or its log changes, or a file git knows of under the\n  inputs, and not when a tag or another branch moves. A repository\n  without a log of HEAD (reference logs off, or the reftable format) is\n  watched through where its references are stored;\n- reads HYPERJET_BUILD_COMMIT when the tree is not a checkout. A value\n  that is not a commit hash, or that contradicts the checkout, stops the\n  build. A value that is set but empty names nothing.\n\nThe package published to crates.io ships no build script, as before. A\npublished version is a candidate or a release, whose stamp is the manifest\nversion, so version() reports the manifest there. It read the stamp with\noption_env!, which a variable of the same name in a user's environment\ncould set; it now reads the stamp only under a cfg the build script sets,\nand reads nothing from the environment in the package. cargo package\nbuilds the packaged crate without the script.\n\nThe manifest version is unchanged by this commit. The README's version\nsection shows the forms a build reports and says that a development build\nruns git.\n\nTests: 36 of the stamp and of what a tree says, in throwaway repositories\npinned to the files reference format so that a later git default does not\nchange them; 1 of the inherited hook variables, each alone and all\ntogether, in its own binary because it sets them for the process; 3 that\nrun cargo on a generated crate: the stamp following commits and edits and\nno git command for a candidate, counted by a git wrapper; a repository's\nfirst commit refreshing the stamp; and the library's own version()\nwithout a build script reporting the manifest with HYPERJET_VERSION set\nin the environment. tempfile joins the development dependencies for them.\n\n40 mutations of the build script and the library, run on a copy of this\ntree, are all caught: 39 fail at least one test and one (the hash left\nuntrimmed) makes the build script stop the build. They are: the commit\nadded to a release or a candidate; the modified flag dropped or inverted;\nany -dev substring taken for the marker; the hash not lowercased, accepted\nshort, accepted when not hexadecimal; a named value taken as given, or\nwith its non-text bytes dropped, or ignored, or allowed to contradict the\ncheckout, or refused when empty; a candidate consulting git; an unreadable\ncheckout reported as the bare version; a link that leads nowhere taken for\nno entry; a HEAD that names no commit passed off as a repository without\none, or that repository made an error, or not watched; the checkout's\npaths not handed to cargo; the inherited variables kept, or only two of\nthem cleared; optional locks left on; a working tree placed elsewhere\naccepted; paths compared without resolving links; untracked files not\ncounted; the whole tree compared in place of the inputs; the build script\nleft out of the inputs; untracked, ignored or missing files mishandled in\nthe rerun list; the log of HEAD, the stored references, the reftable list\nor the packed references not watched; the script printing no rerun list,\nnot passing the named commit, or not marking its stamp; the library\nignoring the stamp, or reading it from the environment in the package.\n\nNot covered: a candidate or a release does not say when its sources are\nmodified. A new file that no tracked file names, a file removed from the\nindex only, and a file that becomes ignored change no watched path, so the\nmodified flag follows at the next rerun. A tree with no .git entry that\nlater becomes a repository keeps its bare stamp until the manifest\nchanges. git gc rewrites the log of HEAD and rebuilds the crate once.\nWindows is not tested.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n* Mark main as untagged work toward 1.16.0 and check the tagged versions\n\nThe manifest read 1.16.0 on three commits that are not tagged, the\ncitation file cited 1.16.0 with the release date of 1.15.0, and the\nREADME's install lines named 1.16.0, which is not published. A commit\ncarries a tagged version only when it is the tagged commit, so:\n\n- Cargo.toml reads 1.16.0-dev. The commit that is tagged sets 1.16.0, or\n  1.16.0-rc.N for a candidate.\n- CITATION.cff cites the last tag again: 1.15.0, released 2026-09-13, as\n  it reads at v1.15.0.\n- The README's install lines name 1.15.0, the version a reader can\n  install. The commit that is tagged sets the citation's version and date\n  and the install lines.\n\nThe lint job gains three checks:\n\n- check-version-untagged.sh asks the remote for the tag of the manifest's\n  version and fails when that tag is on another commit, which is what\n  makes the commit after a tag move the manifest on to -dev. Its test runs\n  it against a throwaway remote: an annotated and a lightweight tag on\n  this commit pass, one commit later fails, the manifest moved on passes,\n  a remote that cannot be asked exits 2.\n- check-citation-version.sh replaces the step that required the citation\n  to equal the manifest. At a candidate or a release they must be equal;\n  at untagged work the citation must not cite a development version, a\n  version above the one in progress, nor the release that is not out. It\n  reads a quoted value and a line that ends in a carriage return. Its 5\n  tests cover 18 pairs, 9 ways of writing the line, a manifest with\n  carriage returns, the two unreadable cases and this repository's own\n  files. It cannot see whether the cited version was in fact tagged, nor\n  check the release date.\n- rustfmt checks version_stamp.rs, which is reached only through include!\n  and which cargo fmt does not see.\n\ntests/readme_version_sync.rs held the README's install lines to the\nmanifest. It holds them to the citation, so they follow the last tag.\n\nThe release workflow\n- accepts a tag only when it is a release (vX.Y.Z) or a candidate\n  (vX.Y.Z-rc.N), and publishes a candidate as a GitHub pre-release;\n- reads the citation with the script the lint job runs. Its own reader\n  kept the quotes of a quoted value, so a citation that passed lint could\n  fail on the tag;\n- asks the crates.io index before publishing and does not publish a\n  version that is already there. A tag is never pushed twice, so the\n  workflow is what is run again when a later step fails, and a refused\n  second publish stopped it before the release was created;\n- publishes a candidate tag to crates.io as X.Y.Z-rc.N: that is how the\n  crates that depend on hyperjet take it, and a version requirement\n  admits a pre-release only when it names one.\n\n12 mutations of the two scripts and the README test each fail a test:\npassing a tag on another commit, ignoring the commit an annotated tag\npoints at, passing when the remote cannot be asked, reading a version line\noutside the package table; letting untagged work cite the release that is\nnot out, a development version or a version above the one in progress,\nletting a cut cite another version, passing when a version cannot be\nread, keeping the quotes of the cited version or the carriage returns of\nthe manifest; and holding the README to the manifest.\n\nNot covered: no workflow edit has run hosted beyond the lint steps on\nthis pull request. The release workflow's additions are exercised only by\nlocal runs of the tag shape test and of the index lookup against\ncrates.io (1.15.0 found; 1.16.0, 1.16.0-rc.0 and 1.15 not found).\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2026-12-13T20:45:43-08:00",
          "tree_id": "d443704f8871db9dc6ef670995f49b51e58d94e6",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/8191716753bf5270362ca6df8a0a54b8522dbf48"
        },
        "date": 1797224760663,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 90,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 35,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 185,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 206,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 60,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 147,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 32,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 142,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 146,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 48,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 338,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 136,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1041,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 253,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 646,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 53,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 445,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 252,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4347,
            "range": "± 91",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 54,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 140,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 601,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 104,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 822,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 25,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 45,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 259,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1485,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 85,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 106,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 569,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 825,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 294,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2183,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3744,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 206,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 641,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 129,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2936,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 8487,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 44,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1187,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1201,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9408,
            "range": "± 64",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 289,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 131,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 72,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 103,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 112,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 158,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 70,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 233,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 225,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 223,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 159,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 1418,
            "range": "± 23",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 8768,
            "range": "± 43",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 2754,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 8740,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 214,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 559,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 2765,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 14927,
            "range": "± 42",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 386,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 386,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db85ed8cf5fb9f2ba97eeb51fb7990acc6d248bc",
          "message": "Give powers and atan2 their third derivatives at zero (#45)\n\nTwo third derivatives were wrong at ordinary inputs.\n\npowi and powf multiplied a coefficient n (n-1) ... by a power of x. Once\nthe order of the derivative passes a whole exponent the coefficient is zero\nand the power is infinite at x = 0, so the product was NaN: the third\nderivative of x.powi(2) at zero, the second of x.powi(1) and the first of\nx.powi(0). One zero component was enough to make the whole third-order\ntensor of a distance NaN. A zero coefficient now gives zero, at all three\norders.\n\nJet3::atan2 took its third order from atan(y / x), which is singular where x\nis zero and loses digits on the way there. Over 200,000 random points the\nlargest error was 12 times the size of the derivative. The third order now\ncarries the quotient rule one step past the first and second order, which\ndivide by x^2 + y^2 only, and the largest error is 1.4e-15.\n\nValues, gradients and Hessians of atan2 and every power away from zero are\nunchanged bit for bit, except for the sign of zeros.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-14T07:32:19-08:00",
          "tree_id": "5e9569a486c74182d5cbc3a7f7ee974fe101606e",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/db85ed8cf5fb9f2ba97eeb51fb7990acc6d248bc"
        },
        "date": 1797263605968,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 30,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 276,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 354,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 59,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 424,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 160,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 258,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 45,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 254,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 39,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 236,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 245,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 18,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 78,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 582,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 240,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1527,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 746,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 201,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1189,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 101,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 785,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 51,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 505,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 5308,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 113,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 351,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1336,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 140,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1167,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 28,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 49,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 356,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2012,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 145,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 724,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1107,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 263,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 438,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 2794,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 4644,
            "range": "± 71",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 274,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 756,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 77,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 211,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 4380,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 12225,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 56,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1693,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1714,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 13785,
            "range": "± 66",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 311,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 190,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 109,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 149,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 165,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 240,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 162,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 253,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 305,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 292,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 201,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 210,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 2491,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 12041,
            "range": "± 181",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 3762,
            "range": "± 47",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 11928,
            "range": "± 108",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 361,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 684,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 4833,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 20096,
            "range": "± 151",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 604,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 604,
            "range": "± 2",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4863b0c4fd6865d0a52dd7113cdea11890020432",
          "message": "Add measurements and a coding-agent skill, and set version 1.16.0 (#46)\n\n* Measure hyperjet against other crates and tell coding agents how to use it\n\nCoding agents that need derivatives in Rust never saw hyperjet, and\nthose that chose a crate learned it from the downloaded package. This\ngives that reader a README and crate documentation written for choosing\nand using the crate, a skill, and measurements.\n\n- evidence/ is a program of its own that compares the derivatives of\n  hyperjet, num-dual 0.16.0, hyperdual 1.5.0 and central finite\n  differences with symbolic ones at 60 digits, and measures time and\n  peak stack, for three functions at 6, 9 and 15 inputs. Times come from\n  an Apple M3 Max, whose clock moves about once a millisecond, so every\n  short repeat is kept only when the processor ran at its full clock\n  before and after it. The tables are rendered into the README and the\n  skill, and a test holds both to the results file. CI runs the accuracy\n  half; times are measured once per release.\n- plugins/hyperjet is a skill for coding agents: when the crate fits,\n  when it does not, the calls, and recipes. Every example is compiled\n  and run as a documentation test. plugins/hyperjet-evals is the suite\n  that measures whether it helps. context7.json and the marketplace\n  entry serve the same text.\n- The release workflow becomes three jobs: publish, GitHub Release, and\n  moving the release branch, from which the skill is served. A tagged\n  version is refused unless its evidence was measured on the same\n  sources.\n- The README named AutoDiff as the bound for a function that also runs\n  on f64, which f64 does not implement. It is DifferentiableMath.\n- The package's include list is anchored, so that README files below the\n  root stay out of it.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Measure hyperjet 1.16.0 on the Apple M3 Max\n\nTimes and stack of every route in all four build profiles, taken from the\nprevious commit with nothing uncommitted, and the tables of the README and\nthe skill rendered from them. The file names that commit and the tree of\nthe measuring code.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n* Set version 1.16.0\n\nThe manifest, the plugin, the citation and its release date, the\nREADME's install line and the evidence lock file all take the number of\nthe release. The published measurements were made on these sources: src/\nis unchanged since.\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-15T07:34:30-08:00",
          "tree_id": "b24e60e0bd19f4932f42e4e6b9fc43da334d3ec8",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/4863b0c4fd6865d0a52dd7113cdea11890020432"
        },
        "date": 1797350087603,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 63,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 62,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 220,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 32,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 310,
            "range": "± 13",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 42,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 329,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 152,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 30,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 210,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 214,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 192,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 23,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 203,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 387,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 22,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 180,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1142,
            "range": "± 35",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 44,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 665,
            "range": "± 72",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 186,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1010,
            "range": "± 29",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 59,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 640,
            "range": "± 30",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 37,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 429,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4206,
            "range": "± 122",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 109,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 287,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1081,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 100,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 873,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 15,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 32,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 223,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1227,
            "range": "± 22",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 82,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 106,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 541,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 753,
            "range": "± 41",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 177,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 297,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 1911,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3696,
            "range": "± 99",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 187,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 501,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 62,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 115,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 2797,
            "range": "± 52",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 8071,
            "range": "± 279",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 37,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1271,
            "range": "± 19",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1232,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9198,
            "range": "± 149",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 232,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 143,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 65,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 98,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 115,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 156,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 69,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 195,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 235,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 227,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 168,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 165,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 1582,
            "range": "± 36",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 8604,
            "range": "± 200",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 2703,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 8503,
            "range": "± 168",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 307,
            "range": "± 24",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 500,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 3133,
            "range": "± 28",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 14594,
            "range": "± 456",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 377,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 383,
            "range": "± 6",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02cb1159288c808d3d3fc750fb71120a21d1a7c7",
          "message": "Add the portable plugin manifest, drop a debugging print and fix doc links (#47)\n\nplugins/hyperjet/plugin.json describes the plugin in the Agent Plugins 1.0\nformat, which GitHub Copilot's marketplace requires and Antigravity loads;\nboth reject the folder without it. Claude Code keeps reading\n.claude-plugin/plugin.json and reports the same with and without the new\nfile. The format's schema admits no other fields, so the file holds the\nfields the two formats share, and a test keeps each equal to Claude's.\n\nThe Levenberg-Marquardt solver wrote a line to stderr on every accelerated\ntrial when HYPERJET_ACCEL_PROBE was set, a leftover from its development.\nIt is gone; nothing it computes changes. A new test holds library code,\noutside its unit tests, to printing nothing and reading nothing from\nstd::env.\n\nFive rustdoc links that did not resolve now do, or are plain text where they\nnamed a private item.\n\nMoves the version to 1.17.0-dev for the next minor release line.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>\nCo-authored-by: Gemini 4 Carbon <gemini-code-assist@google.com>",
          "timestamp": "2027-01-01T12:35:10-08:00",
          "tree_id": "c18c2c28d30cbac70fa962b663f09d75f61f5500",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/02cb1159288c808d3d3fc750fb71120a21d1a7c7"
        },
        "date": 1798836944531,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 65,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 8,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 67,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 230,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 34,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 313,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 356,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 165,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 239,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 226,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 28,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 220,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 24,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 209,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 13,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 50,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 392,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 22,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 202,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1201,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 677,
            "range": "± 27",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 190,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1023,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 55,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 667,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 38,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 457,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 4379,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 22,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 114,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 303,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1115,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 103,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 871,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 15,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 34,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 255,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 1311,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 87,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 111,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 581,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 795,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 187,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 307,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 1946,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 3780,
            "range": "± 65",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 215,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 533,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 0,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 61,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 123,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 3033,
            "range": "± 103",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 8344,
            "range": "± 182",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 39,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1297,
            "range": "± 20",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1300,
            "range": "± 56",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 9559,
            "range": "± 148",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 239,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 145,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 68,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 100,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 111,
            "range": "± 5",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 163,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 68,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 195,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 9,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 240,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 232,
            "range": "± 11",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 172,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 173,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 1621,
            "range": "± 104",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 8940,
            "range": "± 130",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 2829,
            "range": "± 138",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 8748,
            "range": "± 285",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 310,
            "range": "± 17",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 494,
            "range": "± 18",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 3177,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 14863,
            "range": "± 132",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 392,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 396,
            "range": "± 8",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "moeyensj@users.noreply.github.com",
            "name": "Joachim Moeyens",
            "username": "moeyensj"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "989e154b1cb7df1a66252ef879932ec122ca23a7",
          "message": "Add line-based cost-resolution stop to the LM driver (#48)\n\n* Add Built with Gemini badge to README on dedicated AI badge row\n\nPlace the Built with Claude Code and Built with Gemini badges together on their own badge row matching the workspace README convention.\n\nCo-Authored-By: Gemini 4 Neon <gemini-code-assist@google.com>\n\n* Add cost-resolution verdict types and decision rule to LM\n\nIntroduce CostResolution, ResolutionVerdict, ResolutionInputError, and the pure resolution_verdict decision rule with unit tests covering verdict ordering, exact 2*epsilon boundaries, and typed input refusals.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nCo-Authored-By: Gemini 4 Neon <gemini-code-assist@google.com>\n\n* Add line-based cost-resolution estimator module\n\nAdd nolan::optimization::resolution::measure_resolution to estimate objective noise, curvature ratio, and gradient mismatches from symmetric probe ensembles along the undamped Gauss-Newton step, with ULP noise floors, overflow/underflow refusals (ScaleUnderflow, FitOverflow), and scaled-norm significance checks.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nCo-Authored-By: Gemini 4 Neon <gemini-code-assist@google.com>\n\n* Integrate CostProblem::cost_resolution hook into the LM driver\n\nAdd CostProblem::cost_resolution, ResolutionBase, ResolutionRecord, TerminationReason::CostNoiseFloor, and LMError::{ResolutionMeasurementFailed, InvalidResolution} to the Levenberg-Marquardt driver, with rank-guarded QR and Cholesky ask_resolution, per-trial TrialSkipped handling, and clamped StepDefect suppression.\n\nCo-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nCo-Authored-By: Gemini 4 Neon <gemini-code-assist@google.com>\n\n* Update license copyright year to 2027\n\nUpdate the BSD 3-Clause copyright notice in LICENSE from 2024-2026 to\n2024-2027.\n\nCo-Authored-By: Gemini 4 Neon <gemini-code-assist@google.com>\n\n---------\n\nCo-authored-by: Gemini 4 Neon <gemini-code-assist@google.com>\nCo-authored-by: Claude Fable 5.2 <noreply@anthropic.com>",
          "timestamp": "2027-01-01T16:21:22-08:00",
          "tree_id": "ba5e33c15e298b0c80308d68e0c1d7d5c7794680",
          "url": "https://github.com/Empyrean-Dynamics/nolan/commit/989e154b1cb7df1a66252ef879932ec122ca23a7"
        },
        "date": 1798850549463,
        "tool": "cargo",
        "benches": [
          {
            "name": "jet1_6_constant",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_constant",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_constant",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_variable",
            "value": 2,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_variable",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_variable",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_add",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_add",
            "value": 27,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_add",
            "value": 167,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul",
            "value": 331,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_div",
            "value": 7,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_div",
            "value": 58,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_div",
            "value": 329,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_mul_scalar",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_mul_scalar",
            "value": 21,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_mul_scalar",
            "value": 84,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sin",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sin",
            "value": 47,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sin",
            "value": 219,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_cos",
            "value": 12,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_cos",
            "value": 46,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_cos",
            "value": 212,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_sqrt",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_sqrt",
            "value": 40,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_sqrt",
            "value": 201,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_powi_3",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_powi_3",
            "value": 36,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_powi_3",
            "value": 214,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_atan2",
            "value": 20,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_atan2",
            "value": 75,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_atan2",
            "value": 563,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_gravity_accel",
            "value": 41,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_gravity_accel",
            "value": 199,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_gravity_accel",
            "value": 1724,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_add",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_add",
            "value": 61,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_add",
            "value": 530,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_mul",
            "value": 11,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_mul",
            "value": 102,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_mul",
            "value": 1145,
            "range": "± 15",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_sin",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_sin",
            "value": 76,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_sin",
            "value": 711,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_gravity_accel",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_gravity_accel",
            "value": 435,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_gravity_accel",
            "value": 6378,
            "range": "± 105",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_6_extract_grad",
            "value": 3,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet1_9_extract_grad",
            "value": 5,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_6_extract_hess",
            "value": 31,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet2_9_extract_hess",
            "value": 74,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_6_extract_tens",
            "value": 225,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "jet3_9_extract_tens",
            "value": 1088,
            "range": "± 8",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_gravity_magnitude",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate2_6_gravity_magnitude",
            "value": 150,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate3_6_gravity_magnitude",
            "value": 1261,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate1_6_3_gravity_accel",
            "value": 34,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_first_gravity",
            "value": 55,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_second_gravity",
            "value": 304,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "differentiate_dyn_6_3_third_gravity",
            "value": 2089,
            "range": "± 16",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_f64",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "dot3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "cross3_jet1_6",
            "value": 15,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "norm3_jet1_6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_f64",
            "value": 110,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_f64",
            "value": 148,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_solve_jet1_6",
            "value": 844,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "mat6_inv_jet1_6",
            "value": 1242,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_f64",
            "value": 255,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_f64",
            "value": 453,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_solve_jet1_9",
            "value": 3354,
            "range": "± 14",
            "unit": "ns/iter"
          },
          {
            "name": "mat9_inv_jet1_9",
            "value": 5672,
            "range": "± 34",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_6_f64",
            "value": 361,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "mat_solve_9_f64",
            "value": 1029,
            "range": "± 10",
            "unit": "ns/iter"
          },
          {
            "name": "mat_transpose_2x6",
            "value": 4,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_2x2x6",
            "value": 6,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_mul_6x2x6",
            "value": 16,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_ata_2x6",
            "value": 14,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_vec_mul_2",
            "value": 1,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_det_6",
            "value": 91,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_trace_cube_6",
            "value": 283,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_frobenius_6x6",
            "value": 19,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_largest_singular_value_6",
            "value": 4118,
            "range": "± 9",
            "unit": "ns/iter"
          },
          {
            "name": "condition_number_6",
            "value": 13004,
            "range": "± 45",
            "unit": "ns/iter"
          },
          {
            "name": "sym_eigenvalues_3",
            "value": 71,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "mat_symmetric_eigen_6",
            "value": 1762,
            "range": "± 7",
            "unit": "ns/iter"
          },
          {
            "name": "nearest_psd_6",
            "value": 1804,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "tikhonov_with_report_6",
            "value": 13734,
            "range": "± 59",
            "unit": "ns/iter"
          },
          {
            "name": "sample_statistics_6_n50",
            "value": 366,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "sigma_points_6",
            "value": 190,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k3",
            "value": 133,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k5",
            "value": 178,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k7",
            "value": 194,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "split_gaussian_6_k15",
            "value": 268,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "linspace_64",
            "value": 98,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "logspace_64",
            "value": 371,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "linear_clamped_64",
            "value": 10,
            "range": "± 0",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_pi_x64",
            "value": 367,
            "range": "± 3",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_2pi_x64",
            "value": 362,
            "range": "± 4",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_180_x64",
            "value": 212,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "wrap_360_x64",
            "value": 224,
            "range": "± 1",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_bulk_x64",
            "value": 3353,
            "range": "± 12",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_near_tail_x64",
            "value": 12942,
            "range": "± 39",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_deep_tail_x64",
            "value": 4141,
            "range": "± 21",
            "unit": "ns/iter"
          },
          {
            "name": "normal_sf_near_tail_x64",
            "value": 12743,
            "range": "± 53",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_bulk_x64",
            "value": 340,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_pdf_tail_x64",
            "value": 853,
            "range": "± 6",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_straddling_x64",
            "value": 6512,
            "range": "± 31",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_difference_same_side_x64",
            "value": 21553,
            "range": "± 40",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_bulk_x64",
            "value": 626,
            "range": "± 2",
            "unit": "ns/iter"
          },
          {
            "name": "normal_cdf_abramowitz_stegun_near_tail_x64",
            "value": 627,
            "range": "± 4",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}