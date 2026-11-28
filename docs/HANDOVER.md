# Hand over the Sri Comforts website

Use this runbook to launch the Sri Comforts website on Render and operate it after handover. For everyday content updates, use the [website editor guide](./EDITOR-GUIDE.md).

> **The live site now runs on Vercel, with Neon Postgres and Vercel Blob.** Follow [Deploy on Vercel](./DEPLOY-VERCEL.md) for hosting, environment variables, first launch and rollback. The Render and R2 steps below apply only if you move the site to Render.

## How the website works

One Next.js application serves the public website and the Payload CMS at `/admin`. The client owns the GitHub repository, the Render web service and Postgres database, and the Cloudflare R2 bucket. Postgres holds the content, accounts, and version history. R2 holds uploaded image files.

GitHub Actions checks pull requests and the `main` branch. Render deploys from `main` after checks pass. The build never reads the CMS database. It builds pages from the content in the repository. See [CI and CD](./CI-CD.md).

In CMS mode, the production server applies pending Postgres migrations on start and requests a refresh of the public pages. When that refresh fails, the built-in copy can remain visible for up to five minutes before a visit triggers regeneration. Content saves expire the affected cached content. When CMS content is missing or the database is unavailable, the public website can use built-in content.

## Who does what

| Task | Client | Developer |
| --- | --- | --- |
| Accounts and access | Own GitHub, Render, Cloudflare, and DNS. Choose who can edit. | Configure services with client access and assist with the first admin. |
| Website content | Approve, edit, save, and check changes. Manage editor accounts and password resets. | Maintain content and features that are built into the code. |
| Releases | Approve launch and DNS cutover. | Maintain CI, review deployments, and commit schema migrations. |
| Backups and incidents | Own the backup plan and approve recovery work. | Verify backups, restore data if needed, and diagnose failed deployments. |
| Recruitment and email | Confirm the recruitment mailbox and decide whether to add email delivery. | Configure and test delivery if the client requests it. |

## Environment variables

Set local settings in your local environment. Use Render's web service environment for live settings. Use [the local template](../.env.example) and [the Render Blueprint](../render.yaml) to see which names are supplied by each.

| Name | Purpose | Where to set it | When required |
| --- | --- | --- | --- |
| `NODE_VERSION` | Pins the Node.js runtime | Render Blueprint | Set by the Blueprint |
| `NODE_ENV` | Enables production behavior | Render Blueprint | Set by the Blueprint |
| `PAYLOAD_SECRET` | Signs admin authentication and provides the default seed secret | Render generates it. Set it locally for CMS work. | Required for Payload |
| `DATABASE_URL` | Connects Payload to its database | Render Blueprint takes the private URL from its Postgres service. Set it locally to select the development database. | Required on Render and for local Postgres work |
| `CMS_MODE` | Selects built-in or CMS content on public pages | Render web service or local environment | Set explicitly for the live site. Defaults to static when omitted. |
| `NEXT_PUBLIC_SERVER_URL` | Sets the public origin for trusted admin requests and the seed script's target | Render web service and the local environment when targeting a specific server | Required on Render |
| `SEED_SECRET` | Overrides the secret for the seed and refresh endpoints | Render web service and the operator's environment for a seed request | Optional. Falls back to `PAYLOAD_SECRET`. |
| `R2_BUCKET` | Identifies the media bucket | Render web service | Required for persistent production media |
| `R2_ACCESS_KEY_ID` | Identifies the R2 access key | Render web service | Required for persistent production media |
| `R2_SECRET_ACCESS_KEY` | Authenticates the R2 access key | Render web service | Required for persistent production media |
| `R2_ENDPOINT` | Points to the bucket's S3-compatible endpoint | Render web service | Required for persistent production media |
| `R2_REGION` | Configures the S3 client's region | Render Blueprint or local environment | Optional. The Blueprint sets it. |
| `GROQ_API_KEY` | Authenticates the chatbot | Render web service or local environment | Required for the chatbot |
| `GROQ_MODEL` | Selects the chatbot model | Render Blueprint or local environment | Optional. The app has a default. |

The deployment also recognises these names:

| Name | Purpose | Where to set it | When required |
| --- | --- | --- | --- |
| `PORT` | Port for the web service and its local refresh request | Supplied by Render | Managed by the host |
| `RENDER_EXTERNAL_URL` | Adds Render's service origin to trusted admin origins | Supplied by Render | Managed by the host |
| `NEXT_PHASE`, `NEXT_RUNTIME` | Identify the Next.js build phase and runtime | Supplied by Next.js | Managed by the framework |
| `PAYLOAD_PUBLIC_SERVER_URL` | Supplies a fallback target for the seed and migration scripts | Operator's environment | Optional |
| `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_REGION` | Supply fallback storage settings for the matching R2 variables | Service environment | Optional |
| `NEXT_PUBLIC_HERO_FRAMES_VERSION` | Selects the built-in hero frame set | Build environment | Optional |
| `NEXT_PUBLIC_SUPABASE_ASSETS`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ASSETS_BUCKET`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Configure legacy Supabase asset support and its client | Build environment | Optional. See [Supabase assets](./supabase-assets.md). |

## Deploy for the first time

### Before you begin

Have access to the client's Render, GitHub, Cloudflare, and DNS accounts. Confirm the public hostname and keep the current host available through cutover.

### Set up the services

1. Create the Render services from [`render.yaml`](../render.yaml) in the client's Render account.
2. Check that the web service gets `DATABASE_URL` from the Blueprint's Render Postgres connection.
3. Set `NEXT_PUBLIC_SERVER_URL` to the real HTTPS public origin. Payload uses it to allow admin requests from the site's origin. Render's own service URL can be used for pre-cutover checks.
4. Set `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, and `R2_ENDPOINT` on the web service.
5. Check that the Blueprint sets `R2_REGION`.
6. Set `GROQ_API_KEY` for the chatbot.
7. Set `CMS_MODE` to `static` for the initial rollout. The Blueprint defaults to `cms`.
8. Deploy the web service from `main`.
9. Check that the Render service serves the public pages.

### Create the first admin and load content

> **Warning:** Adding `?force=1` to the seed request can overwrite existing page and settings edits.

1. Open `/admin/create-first-user` on the live Render service. Opening the admin initialises Payload and applies any pending Postgres migrations if startup skipped them in static mode.
2. Create the site owner's first admin account.
3. Set `NEXT_PUBLIC_SERVER_URL` in your terminal to the Render origin you can reach.
4. Load the same `SEED_SECRET` as the web service into your terminal, or use its `PAYLOAD_SECRET` if the service has no separate seed secret.
5. Send one seed request.

   ```sh
   curl --fail-with-body --request POST \
     --header "x-seed-secret: ${SEED_SECRET:-$PAYLOAD_SECRET}" \
     "${NEXT_PUBLIC_SERVER_URL%/}/api/cms/seed"
   ```

6. Check that the response reports a successful seed.
7. Check the starter pages, lists, and images in the website admin.

### Serve CMS content and switch DNS

1. Change `CMS_MODE` on the Render web service from `static` to `cms`.
2. Wait for Render to start the service with the updated environment.
3. Check the startup logs for the post-start CMS page refresh.
4. Save an approved change in the website admin.
5. Check the change on the matching public page on Render.
6. Upload a test image.
7. Assign the test image to an approved page.
8. Check that the public page can load the image.
9. Confirm the file is in the R2 bucket.
10. Point the public DNS records at Render.
11. Verify HTTPS, login, the public pages, and the uploaded image on the public hostname.
12. Remove the Vercel deployment after the client confirms that the DNS cutover works.

## Create a migration for a schema change

A schema change, such as a new field, needs a committed migration. Production applies pending migrations automatically when Payload starts.

1. Start a local Postgres instance.
2. Point the development server's `DATABASE_URL` at that local database.
3. Start the development server with `npm run dev`.
4. Run `npm run migrate:create -- name`, replacing `name` with a short description of the change.
5. Review the generated files under `src/migrations/`.
6. Commit the migration files and index with the schema change.

## Switch back to the built-in content

Use this rollback if CMS content is causing a public site issue.

1. Set `CMS_MODE` to `static` on the Render web service.
2. Restart the service with the updated environment.
3. Check the affected public pages.

The public pages use the built-in copy. Saved CMS content and uploaded files remain in Postgres and R2. After the issue is resolved, set `CMS_MODE` back to `cms` and check the public pages again.

## Back up content and images

The Blueprint selects Render’s `basic-1gb` Postgres plan. Check the client’s live plan before cutover.

| What to back up | Where | What to check |
| --- | --- | --- |
| CMS content, accounts, version history, and image records | Render Postgres | Confirm the backup and point-in-time recovery coverage and retention for the client's selected paid plan. Record who can restore the database. |
| Original images and generated sizes | Cloudflare R2 | Keep a separate copy of the bucket objects. Record the bucket and the process for restoring its files. |

Test a restore in a separate environment. Restore the database and its matching image files together so the CMS image records can find their files.

## Limits and open decisions

- The seeded recruitment address `careers@sricomforts.com` is unconfirmed. The client should confirm it before public use. Applicants send their own email from a prefilled draft. Applications aren't stored in the CMS.
- No email provider is configured and Resend is unused. Payload logs the attempted reset email's recipient and subject. Another admin can set a new password through the website admin. The Contact form displays a thank-you message and sends no email.
- If the client wants email delivery, the developer can add SMTP through `@payloadcms/email-nodemailer` to send Payload password-reset email. Contact emails also need a server-side submission handler that uses that email adapter.
- The product catalog is maintained in code. See [What you can and can't edit](./EDITOR-GUIDE.md#what-you-can-and-cant-edit) for other content boundaries.

## Owner checklist

- [ ] The repository, Render services, and Cloudflare R2 bucket are in the client's accounts.
- [ ] GitHub branch protection requires the CI check on `main`.
- [ ] The first admin and individual editor accounts can log in.
- [ ] The client has confirmed the recruitment mailbox.
- [ ] The Render Postgres backup plan and R2 backup process have owners.
- [ ] DNS and HTTPS work on Render before Vercel is removed.
- [ ] The editor training is complete. [Editor walkthrough](./EDITOR-WALKTHROUGH.md)
