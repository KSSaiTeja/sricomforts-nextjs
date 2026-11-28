# CMS phase 6 handover

Phase 6 delivered the editor documentation, the training script, and the owner runbook. Use the checklist below to record acceptance on the client environment.

## Documents

| Document | Use |
| --- | --- |
| [Website editor guide](./EDITOR-GUIDE.md) | Look up everyday editing tasks, account access, and version history. |
| [Editor walkthrough](./EDITOR-WALKTHROUGH.md) | Run a 40-minute training session with hands-on exercises. |
| [Owner and developer handover](./HANDOVER.md) | Set up Render and R2, seed the CMS, and operate the live website. |
| [Phase 6 handover](./CMS-PHASE6.md) | Track the handover scope and remaining acceptance checks. |

## Page titles and search text

The **Page titles & search text** global (`page-seo`) is in the **Site settings** group. Editors can set **Page title** and **Search description** for the Home, About, Blog, Careers, and Contact pages. Services, Solutions, and individual blog articles keep their search fields on their own edit screens.

The starter seed fills the global with the built-in titles and descriptions. A committed Postgres migration adds the global and its version history. Saving refreshes the affected public metadata.

## Acceptance checklist

| Check | Result |
| --- | --- |
| The client owns GitHub, the Render web service and Postgres, and Cloudflare R2. | To verify |
| Branch protection requires the CI check on `main`. | To verify |
| Render applies pending migrations and the seed loads starter content. | To verify |
| Editors can log in, manage accounts, and reset another editor's password. | To verify |
| Saving content updates the public site without a code deploy. | To verify |
| Editors can upload and replace an image, and the file persists in R2. | To verify |
| Saved browser titles and search descriptions appear on the five public pages. | To verify |
| An editor can restore an earlier version and see it on the public site. | To verify |
| The Careers form opens a prefilled draft addressed to the confirmed mailbox. | To verify |
| The Contact form displays its thank-you message. | To verify |
| Home page animations and hero frames work after cutover. | To verify |
| The client has reviewed backup coverage and the rollback procedure. | To verify |
| The editors have completed the walkthrough and sign-off. | To verify |
| DNS and HTTPS work on Render before Vercel is removed. | To verify |
