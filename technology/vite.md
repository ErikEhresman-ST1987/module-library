# Vite — Build, Deployment, and Offline Guide
**Version:** 1.0 | **Role:** Conditional specialist reference | **Scope:** Vite-based static browser apps/games, especially GitHub Pages and installed PWAs.


CANONICAL_CONTEXT: [Development Principles](../principles/app-development-principles.md) and approved project Foundation. Offline support is conditional; verify only promised connectivity behavior.

## When to use
Consult when a project's Foundation selects Vite. **Vite is a build/development tool, not itself an offline-update solution.** A Vite project does not automatically need a service worker; select offline behavior according to the Goal Box.

## Verified project pattern and ownership
Pop Squadron's inspected `package.json` uses Vite 6.3.5 and scripts `vite build && node scripts/prepare-offline.mjs`. Its inspected `vite.config.js` sets `base: '/pop-squadron/'` and defines a build identifier from `GITHUB_SHA` / `POP_BUILD_ID` / a local fallback. The production script writes `release.json`, walks `dist`, checks expected output, hashes production files and creates a release-specific offline cache. These are observed source facts, not proof of future universal compatibility.

## Basic build/deploy contract
1. Choose and record the project's Vite version and target hosting path. Configure `base` for the real deployment subpath; do not copy `/pop-squadron/` into another project.
2. Keep build-time identifiers consistent across page, generated worker, and release metadata if implementing version-aware updates.
3. Build all required HTML, CSS, JavaScript, assets, manifest and release metadata before publishing the production bundle. Check actual output paths and case-sensitive filenames.
4. Treat repository update, successful CI/build, successful deployment, hosted activation, and installed-device activation as **different facts**.
5. Keep durable local user data and its schema/storage namespace independent of application release IDs and service-worker cache IDs.
6. Verify GitHub Pages workflow status and published commit before diagnosing a stale installed app.

## Two distinct offline patterns
Apply only if the approved connectivity model warrants them. Read the actual [simple shell contract](../modules/offline-app-shell/) or [version-aware build contract](../modules/versioned-offline-build/) and [release verification](../verification/local-first-pwa-release.md).
**Simple static app shell:** The Module Library's `modules/offline-app-shell/` is a small network-first service-worker approach used in several local-first productivity projects. Consult its contract and the `verification/local-first-pwa-release.md` recipe; do not force the more complex Vite game pattern on every app.

**Version-aware compiled game:** The Module Library's `modules/versioned-offline-build/` is a specialized **copy-and-adapt** Vite/GitHub Pages pattern from Pop Squadron. It includes a coherent build cache, network-only release probe, worker build-ID comparison, release-specific navigation, manual Check for Updates, and retained old hashed assets. Its worker and registration helper are coupled and must be adapted together.

## Version-aware PWA integration and risks
- Preserve the same release identifier in Vite and postbuild script. Ensure `release.json` is fetched from network, not silently answered from an obsolete cache.
- Cache a coherent same-release HTML/JS/CSS bundle. Preserve older hashed assets long enough for existing clients to finish; the current Pop Squadron implementation does **not** prune old caches automatically, a known storage-growth limitation.
- An explicit release navigation may need network `no-store` HTML, with a coherent cached fallback when offline. Do not let a stale cached HTML page masquerade as a completed update.
- Provide a manual retry route; a prior attempted automatic refresh must not permanently block another attempt.
- Avoid forced navigation in the middle of active gameplay; defer appropriately.
- Never clear user storage as a routine cache-update fix.
- Safari may retain an older worker. A successful deploy is not proof that the installed app is current.

## Release verification — do not stop at one success
1. Verify tests, build, and deployment status; match the expected commit/build ID.
2. Install release **A** on the actual target device. Confirm launch, gameplay/UI and saved data.
3. Deploy **B**; reopen the existing installed app online. Confirm displayed release, new behavior, data continuity, and offline launch.
4. Deploy **C** without reinstalling or clearing storage; repeat. This catches update mechanisms that work once but fail on a later release.
5. Test interrupted/failed update fallback, manual retry, and preservation of the previous complete offline build.
6. Test actual offline startup and persistence separately from online update behavior.

## Proven incident and limits
Pop Squadron's installed iPhone PWA repeatedly remained stale after apparently successful deployments. The Module Library records successful recovery using explicit release navigation, worker build identity, and retryable updates; subsequent device evidence supported successful updates. The Module Library explicitly does **not** claim that every future automatic update is guaranteed. Do not replace its canonical implementation with this summary: **the code, integration contract, tests and detailed incident history remain in the library**.

## Source trace
- Live `ErikEhresman-ST1987/pop-squadron`: `package.json`, `vite.config.js`, `scripts/prepare-offline.mjs` (read-only inspected October 23, 2026).
- Module Library `modules/versioned-offline-build/README.md` and canonical code, `modules/offline-app-shell/`, `verification/local-first-pwa-release.md`, `verification/github-actions-deployment-verification.md`, `lessons/pwa-stale-asset-recovery.md`, `lessons/pwa-release-order.md`, `lessons/storage-key-is-not-release-version.md`.
- `PixiJS, Animation, and Audio — Reusable Lessons v1.1.md` §4 (binary transfer and deploy sequencing).