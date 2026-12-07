# RigWatch recovery log

## R001 — Workshop baseline — December 7, 2026

- Audited main `e8643c6e4dbc9bc13a9781a9cd708144b35c156e`. Its `index.html` exactly equals the saved `RigWatch_V0.3.8.zip` entry.
- Source has no Firebase/Supabase backend. GitHub read and branch creation are verified. Existing Pages run `46097615821` succeeded. main is unprotected and rulesets are empty.
- Added isolated development tooling, offline preview, HTML syntax checks, regression test scaffold and a standard-public-runner CI workflow. No application source or phone data changed.
- Remote checks, source restore drill and live-byte comparison remain pending until recorded below.

## R002 — Remote checks, source restoration and live preservation verified — December 7, 2026

- PR #1 merged as `abd0873362da167893b25bec050cf5a1722fbb35`; candidate CI `47797950260` and main CI `47798161881` succeeded.
- Live index.html SHA256 `8cb65e84e826d7c994c1689eb7444519badaff9cd33dd0adc872ecfc686c541e` matches the original and the checkout after merge. No application file changed.
- Source bundle restored as a fresh mirror; `git fsck --full` passed and all refs matched. Bundle SHA256 `1754b695032f2f02263122d85fcf043a686b9fab30ee084abcda8de929a33ee6`. Temporary drill bundle is not a permanent off-provider backup.
- Recovery ref `recovery/pre-workshop-20261207` preserves original main. Full phone-data export/reimport remains unverified.
- Local preview is a separate origin from Stickyfrog. Production Pages paths share bdougherty0269.github.io's origin; do not claim production-browser sandboxing.
- Main remains unprotected: connector lacks settings administration and browser fallback needs separate sign-in. CI is available; enforcing its gate requires owner settings access.

## R003 — Prepare a stable required check — December 7, 2026

- Added the explicit unique check name RigWatch workshop to the existing credential-free workflow. Its test commands, permissions and all application files are unchanged. The check runs for every pull request and main push.
- Shared-browser touch input prevented the owner sign-in step. The owner agreed to apply protection directly in his own phone browser. No protection or successful authentication is claimed.
- Prepared owner procedure: require a PR and RigWatch workshop on main, require up-to-date testing, disallow admin bypass, leave approvals/locking/force-pushes/deletion off. Full instructions are in the shared workshop BRANCH-PROTECTION.md.
- Candidate CI and enforcement verification remain to complete. No new service, broader credentials, backend or phone-data changes.

## R004 — Named check published; owner enforcement pending — December 7, 2026

- PR #2 merged as `63a5c8c17ec54bddd5344942d2cea8e301be629e` after CI `47803551343` passed. The jobs API confirms the visible name RigWatch workshop. The original index.html is unchanged.
- This documentation-only checkpoint PR verifies the renamed check is emitted for unrelated Markdown changes. Its actual run must pass before merging; keep run IDs with the PR verification record.
- Protection is still an owner settings task. Shared-browser touch input failed even after switching to Return control, so Brian will apply actual settings directly from his phone browser. Signing in there does not sign in the agent browser.
- Require PRs and RigWatch workshop on main, current-branch testing and no admin bypass. Keep required human approvals, branch locking, force-pushes and deletion off. No enforcement is claimed until saved settings and main metadata are checked.
- No app, data, backend, permission or paid-service changes.

## R005 — Import template prepared; protection still pending — December 7, 2026

- Stickyfrog main is now protected by owner-created ruleset 28928619. Its saved API policy has been independently validated, including no bypass and both required Actions checks.
- Derived templates/rigwatch-main-protection.json from that exact saved policy. It targets only main, requires a PR with 0 approvals and the RigWatch workshop check from GitHub Actions (integration 15368), requires up-to-date testing, and blocks deletion/force pushes. It contains no bypass actors, credentials or private data.
- The import template starts disabled. Preparing, downloading or importing it is not activation. Brian must review it in RigWatch Settings → Rulesets → New ruleset → Import a ruleset, set Active, and Create. No agent settings write or wider credential is requested.
- Main still reports protected=false at this checkpoint. Saved policy readback and a normal protected PR/merge are required after owner creation. The existing named check has already passed documentation-only PR #3 (run 47804035620; merge 227b623d4a021ec900d9248466388aa8bfe6cbb1).
- Only a reusable policy template and this log are changed. No app asset, phone data, backend or paid service changes.

## R006 — Main protection independently verified — December 7, 2026

- Brian created and activated RigWatch main protection from his own phone browser. The Android file viewer only displayed the import template, so he used the equivalent manual form. No credentials or verification codes were shared.
- Independently retrieved saved ruleset 28930072. It is active on exactly refs/heads/main, with no exclusions or bypass actors; current_user_can_bypass is never. Main reports protected=true.
- Verified a mandatory PR with 0 required approving reviews, blocked deletion/force pushes, and up-to-date testing. The sole required check is RigWatch workshop from GitHub Actions (integration 15368). No additional deployment, code-scanning or paid review gate is enabled.
- Captured the exact saved policy in evidence/rigwatch-main-protection.json. Updated development instructions and README to require task branches, required CI and PRs for all changes, including recovery checkpoints.
- This checkpoint uses the normal protected PR path. Its exact candidate, successful required job and merge result will be recorded in the PR verification record before claiming the protected merge passed. No direct-main write, bypass or destructive protection probe is used.
- No application assets, production backend, phone data, memberships, permissions or paid services changed. Source-only restore drills remain distinct from unverified phone-data recovery and independent durable backups.

## R007 — Phone backup and restore controls verified locally — December 7, 2026

- Added Phone Backup to Home. It downloads a versioned JSON file with the current profile, friends, local messages/reports, preferences, truck settings and saved fuel/parking directories. Only RigWatch's three owned values are portable; other apps' authentication and temporary map caches on the shared production origin are excluded.
- File selection validates the format, types and coordinates before enabling Restore. Restore requires explicit confirmation, checks written values and rolls back the previous snapshot on a partial storage failure. Foreign keys, unsupported versions, malformed data, prototype fields, oversized files and stale reads cannot replace saved data.
- Ten UI/recovery tests passed, including the existing three regressions, cross-instance export/reimport, cross-app isolation, cancellation, partial quota rollback, generated download contents and file-selection races. The project doctor, all four toolkit safety tests, HTML syntax and parser regression also passed. No test contacted a live service or accessed Brian's phone.
- Expanded the existing required RigWatch workshop check to run tests/*.test.cjs. Candidate remote CI, protected PR merge and Pages/live verification remain to be recorded with the PR; a local result alone is not a deployment.
- Brian still needs to download a backup from the browser or installed app that holds his real work, then keep that file privately. This feature does not itself copy data from his phone. No subscription, backend, credentials or payment feature was added.
- Independent source backups from the prior milestone were privately saved to the existing Drive and each downloaded/restored successfully. Those dated backups predate this application change; final receipts are in the private Digital Workshop Backups checkpoint.
