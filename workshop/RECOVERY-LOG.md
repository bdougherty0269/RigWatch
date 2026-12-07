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
