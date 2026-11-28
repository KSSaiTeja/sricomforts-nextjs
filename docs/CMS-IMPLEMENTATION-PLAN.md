# Sri Comforts — Final CMS Plan (ready for go-ahead)

> **Status:** Phases 0–6 complete. Client cutover and acceptance checks are pending.
>
> **Updated:** 2026-11-28
>
> **Full written plan:** this file · Phase notes: [`CMS-PHASE1.md`](./CMS-PHASE1.md)

---

## 1. What we’re building

A clean **`/admin`** inside this same Next.js app so Sri Comforts can edit **section copy + images** (and globals like nav/footer) without deploys.

| In CMS | Not in CMS |
|---|---|
| Headlines, body, CTAs, SEO text | GSAP / Motion / layout |
| Section images (replace + alt) | Hero scroll frames / complex video pipeline |
| Nav, footer, offices, jobs, blog, products… | Calculator formulas |
| Save → live on site | Freeform page builder / reorder engine |

**Editors:** 2–3 people · email + password · eye show/hide · shared account OK (prefer one user each if easy).  
**Language:** English only.  
**URL:** `/admin`.

---

## 2. Final stack (locked)

Client already pays **Render** → keep everything client-owned and Render-native.

```
Client GitHub
  └── Client Render (already paid)
        ├── Web service: Next.js 16.4.5+ + Payload 3   →  /  and  /admin
        └── Render Postgres (private network)         →  CMS database
  └── Cloudflare R2                                   →  CMS images (S3 adapter)
```

| Piece | Choice | Why |
|---|---|---|
| CMS | **Payload 3** at `/admin` | Same app, typed sections, Save + version history |
| Host | **Client Render** | Client ask; already paid |
| Database | **Render Postgres** (paid, ~$19) | Private network to app, PITR, no pause games |
| Media | **Cloudflare R2** (free tier likely enough) | No Render disk; Payload official S3 path |
| Auth | Payload email/password | Simple login + eye toggle |
| Mail | **None for now** (no Resend) | Admin password changes are done by another admin; add any SMTP provider later if wanted |

### Free Supabase / Neon for production? **No.**

| Free option | Why not for live CMS |
|---|---|
| **Supabase Free** | Pauses after ~7 days low activity · **no automatic backups** |
| **Neon Free** | Fine for local spike only · scale-to-zero cold starts on admin/site |
| **Turso** | SQLite path — weak fit for Payload production |

**Use free Neon/Supabase only for local/dev experiments.** Production CMS data lives on **Render Postgres**.

### Cost after Render is already paid (client)

| Extra | ~USD/mo | ~INR @ ₹90 |
|---|---:|---:|
| Render Postgres 1 GB | $19 | ₹1,710 |
| Web compute (if not already sized) | $7–25 | ₹630–2,250 |
| R2 (light use) | $0 | ₹0 |
| **Typical add-on** | **~$19–44** | **~₹1,700–4,000** |

Exact web line depends on the Render instance they already bought — we size during Phase 0 against their dashboard.

**Phase 0 tech note:** bump Next from `16.2.10` → **`16.4.5+` (<17)** and pin with Payload/React together.

---

## 3. Careers + Contact (locked)

### Careers Apply (your call)

1. Job list edited in CMS (title, dept, location, type…).  
2. **Apply** opens an **on-page application form** (not the Contact page).  
3. Fields: name, email, phone, role applied, experience, notice period, portfolio/LinkedIn, message, etc.  
4. Submit → opens the user’s mail client via **`mailto:`** with **subject + body prefilled** from the form (all details).  
5. No CV vault in admin unless you later ask for it.

### Contact form

- Keep a normal contact form on the site.  
- Submit → currently shows the thank-you message only (**no email provider is wired**). Decision needed: connect any SMTP mailbox later, or keep as-is.  
- CMS edits form **copy** only in v1 (no lead CRM unless you ask later).

---

## 4. Admin UX (neat & clean)

Sorry — **Mobbin isn’t available in this T3 Code session** (tools not exposed here), even though Cursor `mcp.json` lists Mobbin.

**What you should do:** In Cursor Settings → MCP, confirm **Mobbin** shows connected/green for the environment T3 uses. If it’s only on Desktop Cursor and not this host, reconnect/sign-in once here: https://docs.mobbin.com/mcp/introduction  
Tell me when it’s live and we’ll pull login / section-editor / media references before UI chrome.

Until then, UX requirements stay:

- Login card · brand · email/password · **eye toggle** · clear errors  
- Sidebar: Website pages · Site settings (Nav/Footer) · Media  
- Section cards in **page order** · image replace · sticky **Save changes** (“Saving publishes to the website”)  
- Media library: choose existing or upload · alt required  

---

## 5. Content coverage (all pages, phased)

| Wave | Scope |
|---|---|
| **0** | Spike: Payload + Render Postgres + R2 + `/admin` login |
| **1** | Foundation: media, seed from `src/data`, Save → revalidate |
| **2** ✅ | Blog + Careers (jobs + apply→mailto form) + Contact copy |
| **3** ✅ | Services ×3 + Solutions ×6 |
| **4** ✅ | About + Homepage simple sections (skip hero frames) |
| **5** ✅ (code) | Nav / Footer / Offices polish + Render cutover prep (Postgres migrations, R2, CI/CD). The actual cutover is client-side setup |
| **6** | Editor guide, owner runbook, and 40-minute editor walkthrough prepared |

Modes: `static` → `shadow` → `cms`. Rollback = `static`.

---

## 6. Security (simple but proper)

- No public registration · rate-limited login · HttpOnly cookies  
- Versions on / drafts off (Save = live, history for rollback)  
- Secrets server-only · `/admin` noindex  
- Image type/size limits · private DB URL on Render network  

---

## 7. Client handover checklist

- [ ] Repo on **client GitHub**  
- [ ] Branch protection on `main` requiring **CI** (see [`CI-CD.md`](./CI-CD.md))  
- [ ] App + Postgres on **client Render** (Blueprint = [`render.yaml`](../render.yaml))  
- [ ] R2 bucket + media domain on **client Cloudflare**  
- [ ] Env runbook + admin password change steps (see [`CMS-PHASE5.md`](./CMS-PHASE5.md))  
- [ ] Vercel removed only after DNS cutover OK  

---

## 8. Success = done when

- Every marketing page/section/sub-item editable in `/admin`  
- Save updates the live site without redeploy  
- Careers Apply = form → mailto with filled details (not Contact page)  
- Animations + hero frames unchanged  
- Client owns GitHub + Render + R2  

---

## 9. Go-ahead

Reply **go** (and optionally “Mobbin connected”) to start **Phase 0**.

No execution until then.

**Phase 6 - done.** The handover documents and pending client acceptance checks are listed in [CMS phase 6 handover](./CMS-PHASE6.md).
