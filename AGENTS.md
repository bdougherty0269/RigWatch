# RigWatch development

Read `workshop/RECOVERY-LOG.md` first. Current source is a local/offline prototype with map lookup features. Do not claim connected drivers, live voice, live prices, truck-safe navigation or subscription payments are implemented.

Use a separate task branch. Run `python3 workshop/tools/workshop.py doctor rigwatch`, HTML parsing, workshop tests and `node --test tests/rigwatch-ui.test.cjs` after `npm ci --prefix tests/dom --ignore-scripts --no-audit --no-fund`.

Preview on 127.0.0.1:4312 with the workshop preview command; external traffic is blocked. Never use Stickyfrog's Firebase/Supabase production IDs or credentials here. No additional costs, wider permissions or backend provisioning without checking the user's constraints. Update the recovery log with verified commit/run/restore results. Preserve phone data; never clear localStorage during a repair.

Main is protected by active ruleset 28930072. Every change, including documentation and recovery checkpoints, must use a task branch, the passing RigWatch workshop check and a PR. The connection cannot bypass protection. Do not weaken the policy, add a bypass or directly update main to avoid it.
