# Serviol Lite

Service operations for Alpha Enterprises Private Limited, a dealer of AC and kitchen equipment: tickets, machines, PMS, service center, engineers, attendance, and follow-up calls.

Next.js 16 · Turso · NextAuth · Resend · Aakash SMS · installable PWA.

## Setup

```bash
npm install
# Fill in the empty values in .env.local (not committed to Git)
npm run db:migrate              # creates or updates tables; safe to re-run
ADMIN_PASSWORD='...' npm run db:create-admin   # admin@alpha.local by default
npm run dev
```

## Deploy (Netlify)

1. Import the repository and add every key from `.env.local` under Environment variables. Set `AUTH_URL` to the live site address.
2. Scheduled functions in `netlify/functions` run at 9:00 AM NPT (PMS tickets and PMS SMS) and 7:00 PM NPT (daily report email). They call the app with `CRON_SECRET`, so it must be set. Scheduled functions run only on the published production deploy.
3. Email: verify your domain in Resend and set `EMAIL_FROM` to an address on it. The shared `onboarding@resend.dev` sender only delivers to the Resend account owner. Until then, set `EMAIL_TEST_TO` to that owner address: every email goes there, with the intended recipients in the subject.
4. SMS: Aakash only accepts requests from whitelisted IPs. Netlify functions do not have a fixed IP by default, so use a small proxy with a fixed IP and point `AAKASH_SMS_URL` at it.

## Calendar

Settings > Calendar switches every date between English (AD) and Nepali (BS). This covers screens, date pickers,
the planner, PDFs, emails and SMS. Stored dates are always AD, so switching is safe at any time.

## Roles

| Role | Can |
| --- | --- |
| Admin | Everything |
| Viewer | See every page and record, change nothing |
| Engineer | Their own tickets, service center tasks, attendance and leave |

## Scripts

`npm run dev | build | start | lint | typecheck | db:migrate | db:create-admin`
