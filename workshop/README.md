# RigWatch workshop

This checkout owns RigWatch only. Its tooling is a versioned copy of the initial shared toolkit at https://github.com/bdougherty0269/Stickyfrog-/tree/main/workshop — no runtime dependency or production access is shared.

- Check: `python3 workshop/tools/workshop.py doctor rigwatch`
- Offline preview: `python3 workshop/tools/workshop.py preview rigwatch` on 127.0.0.1:4312. External map/network features are blocked in this preview.
- Test: `python3 workshop/tools/test-workshop.py`, `node workshop/tools/check-html.mjs index.html`, `npm ci --prefix tests/dom --ignore-scripts --no-audit --no-fund`, `node --test tests/rigwatch-ui.test.cjs`.
- Restore drill: commit first, then `python3 workshop/tools/workshop.py backup rigwatch --output /absolute/path/to/NEW-directory`. This verifies Git source, not phone data.
- Verify deployment: `python3 workshop/tools/workshop.py verify-live rigwatch` compares registered public bytes.

Pages already publishes main. main has no enforced protection; use a PR and confirm exact-SHA checks before merging. No Firebase or Supabase backend exists in audited source, and no backend is provisioned by this toolkit. Browser-local profiles, messages, fuel imports and preferences need a separate tested export/reimport before device cleanup. No data export or subscription feature is added by this workshop change.
