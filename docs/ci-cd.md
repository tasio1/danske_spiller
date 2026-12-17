# Sjovt Dansk release pipeline

**Dev → Staging → Prod.** There is no production deployment on merge.

1. **Dev:** Open a PR into `master`. GitHub Actions `CI / Gate` aggregates the static and browser jobs; a required job that fails, is cancelled, or skips cannot pass it. The PR's test artifact and light/dark screenshots are under its Actions run. PR tests use no deployment credentials. The separate Claude reviewer checks gameplay, Danish correctness, accessibility, and unintended visual changes. Its review is advisory; it cannot bypass CI or the maintainer's release decision.
2. **Staging:** A trusted push to `master` that passes CI stages automatically. Copy that CI Actions run ID. To re-stage a retained release, manually run **Promote tested release** on `master` with its run ID and target `staging`. Playtest [the Pages staging site](https://tasio1.github.io/sjovt-dansk-staging/) and review screenshots. The workflow verifies the live release marker. Use the same ID for production.
3. **Prod:** Run the promotion with `production-dry-run` and inspect the SSH/rsync plan. Run `production` manually with the same run ID and the full release SHA to authorize live publication. The workflow refuses a non-green CI run, a PR build, mismatched checksums, or a release SHA not live on staging. It verifies the release marker and first game on the live site.

## Concurrency

New PR revisions and newer master pushes cancel obsolete CI runs for the same ref. Only the current master SHA stages automatically; older retained releases can be staged manually. Promotions are serialized so staging cannot change while production verifies it. GitHub keeps only one pending promotion: check the Actions run before assuming a queued dry-run or release started; re-dispatch if GitHub cancelled it.

## Initial setup

- Make the `Gate` GitHub Actions check required on `master` only after a green and a deliberately failing PR prove the result. Require the pull-request path; Claude's approval is not a substitute for tests.
- Scope the `staging` and `production` environments to `master`. The staging environment needs a write-enabled SSH deploy key dedicated to the preview repository, stored as `STAGING_DEPLOY_KEY`. The preview target is GitHub Pages on `main`; it is public and should never contain private data or keys.
- Set `SIMPLY_HOST`, `SIMPLY_USER`, `SIMPLY_REMOTE_PATH`, `SIMPLY_SSH_KEY`, and `SIMPLY_KNOWN_HOSTS` in the `production` environment. Optionally add `SIMPLY_PORT`. Verify the host key independently and restrict the SSH account to the deployment target. Never paste secrets into a PR or chat.
- This change makes no visual or gameplay changes. The screenshot artifact is for human review; no golden-image comparison is enforced. The automated accessibility diagnostics are informational.

## Rollback

Keep the previous successful master CI run ID and commit SHA in the release log. Releases use artifacts retained for 30 days; preserve a known-good artifact externally before expiry if needed. To roll back, stage that known-good run, verify the live staging marker, dry-run, then promote the same prior SHA. The release script is manifest-based rsync, not an atomic switch; a failed health check stops the run and requires investigation or a manual rollback.
