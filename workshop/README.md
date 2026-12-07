# RigWatch workshop

This checkout owns RigWatch only. Its tooling is a versioned copy of the initial shared toolkit at https://github.com/bdougherty0269/Stickyfrog-/tree/main/workshop — no runtime dependency or production access is shared.

- Check: `python3 workshop/tools/workshop.py doctor rigwatch`
- Offline preview: `python3 workshop/tools/workshop.py preview rigwatch` on 127.0.0.1:4312. External map/network features are blocked in this preview.
- Test: `python3 workshop/tools/test-workshop.py`, `node workshop/tools/check-html.mjs index.html`, `npm ci --prefix tests/dom --ignore-scripts --no-audit --no-fund`, `node --test tests/*.test.cjs`.
- Restore drill: commit first, then `python3 workshop/tools/workshop.py backup rigwatch --output /absolute/path/to/NEW-directory`. This verifies Git source, not phone data.
- Verify deployment: `python3 workshop/tools/workshop.py verify-live rigwatch` compares registered public bytes.

Pages publishes main. Active ruleset [28930072](https://github.com/bdougherty0269/RigWatch/rules/28930072) requires a PR and the RigWatch workshop check from GitHub Actions, with up-to-date testing. Deletion and force pushes are blocked, required approvals are 0, and there are no bypass actors. Use this path for documentation and checkpoints as well as code. The verified saved policy is in evidence/rigwatch-main-protection.json. No Firebase or Supabase backend exists in audited source, and no backend is provisioned by this toolkit.

Home → Phone Backup downloads a versioned JSON file containing the current profile, friends, local messages/reports, settings and saved fuel/parking directories. It can restore a checked backup after confirmation. Download it from the browser or installed app holding the actual work, and keep it private. The recovery tests use synthetic data; Brian still needs to save his own phone's backup. Temporary map caches and other apps' saved data are excluded. No subscription feature is enabled.
