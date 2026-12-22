# Dr. Frank-Valere Yussa — Website

Next.js 14 site for Dr. Frank-Valere Yussa, PhD (corporate lawyer, economist,
investment banker).

## Editing content: the admin page

All texts, photos, the email, phone, social links, experience, research,
books, testimonials, languages and regions are edited at **`/admin`**
(e.g. `https://frankyussa.com/admin`). Changes are live as soon as they are
saved; no code change or redeploy is needed.

- Sign in with the password set in the `ADMIN_PASSWORD` environment variable.
- Each save keeps the previous version (the last 30, plus the original
  content), under **Earlier versions**, so any mistake can be undone.
- Uploaded photos are stored with the content in `DATA_DIR/uploads` and served
  at `/media/...`.
- Saved content lives in `DATA_DIR/content.json`. The built-in defaults (the
  content before any edit) are in `lib/defaults.ts`; the admin forms are
  described in `lib/schema.ts`.
- Colours and typography: design tokens at the top of `app/globals.css`.

Fonts (Libre Caslon and Hanken Grotesk) are installed as npm packages and
served from the site itself.

## Contact form (email delivery)

Messages are sent with [Resend](https://resend.com) (free tier: 3,000 emails
a month). In Coolify → the application → Environment Variables, add:

| Variable | Required | Value |
|---|---|---|
| `RESEND_API_KEY` | yes | API key from resend.com → API Keys |
| `CONTACT_TO_EMAIL` | no | Inbox that receives messages (defaults to the public email set in `/admin`) |
| `CONTACT_FROM_EMAIL` | recommended | e.g. `Frank Yussa Website <contact@frankyussa.com>` — requires verifying the domain in Resend |

Without `CONTACT_FROM_EMAIL`, Resend's test sender is used, which can only
deliver to the email address you signed up to Resend with. Visitors receive
an automatic confirmation email only when `CONTACT_FROM_EMAIL` is set.

Until `RESEND_API_KEY` is set, the form tells visitors to email directly
rather than pretending the message was sent.

## Local development

```bash
export npm_config_legacy_peer_deps=true
npm ci
npm run dev
```

`package-lock.json` is committed on purpose: the Dockerfile uses `npm ci`,
which requires it to match `package.json`.

## Deploying on Coolify

1. Application from this GitHub repo, build pack **Dockerfile**.
2. Exposed port `3000`.
3. Environment variables: `ADMIN_PASSWORD` (at least 8 characters, for
   `/admin`), plus the contact-form variables above.
4. **Persistent storage:** Coolify → the application → Storages → add a volume
   with destination path **`/app/data`**. Without it, every redeploy erases the
   edits made in `/admin` and the uploaded photos.
5. Back up `/app/data` from time to time: it holds all edits and photos.
