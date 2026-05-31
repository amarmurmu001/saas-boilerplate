# SaaS Boilerplate

A production-ready boilerplate for building micro SaaS applications with Astro, Convex, Razorpay, and Resend.

## Tech Stack

- **Framework**: [Astro](https://astro.build) - Server-first, zero JS by default
- **Backend**: [Convex](https://convex.dev) - Real-time database with TypeScript
- **Auth**: [Better Auth](https://better-auth.com) - Email/password + OAuth (Google, GitHub)
- **Payments**: [Razorpay](https://razorpay.com) - Subscriptions & invoices
- **Emails**: [Resend](https://resend.com) - Transactional emails
- **Styling**: [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS

## Project Structure

```text
/
├── convex/                    # Backend schema & functions
├── emails/                    # Email templates (Resend)
├── src/
│   ├── components/
│   │   ├── auth/              # Auth components
│   │   ├── billing/           # Billing & pricing components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── landing/           # Landing page components
│   │   └── ui/                # Reusable UI components
│   ├── layouts/               # Page layouts
│   ├── lib/                   # Utility libraries (auth, convex, razorpay, resend)
│   ├── pages/                 # Routes & API endpoints
│   └── styles/                # Global styles
└── package.json
```

## Getting Started

```sh
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```sh
CONVEX_DEPLOYMENT=
CONVEX_URL=
CONVEX_SITE_URL=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_PRO_PLAN_ID=
RAZORPAY_ENTERPRISE_PLAN_ID=
RESEND_API_KEY=
FROM_EMAIL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

### Development

```sh
# Start Astro dev server
npm run dev

# Start Convex dev server (in separate terminal)
npm run convex:dev
```

### Commands

| Command               | Action                                |
| :-------------------- | :------------------------------------ |
| `npm run dev`         | Start Astro dev server                |
| `npm run build`       | Build production site to `./dist/`    |
| `npm run preview`     | Preview production build locally      |
| `npm run convex:dev`  | Start Convex dev server               |
| `npm run convex:deploy` | Deploy Convex functions             |

## Pages

| Route               | Description              |
| :------------------ | :----------------------- |
| `/`                 | Landing page             |
| `/auth/login`       | Login page               |
| `/auth/signup`      | Signup page              |
| `/dashboard`        | Dashboard overview       |
| `/dashboard/projects` | Projects management    |
| `/dashboard/billing`  | Billing & subscriptions |
| `/dashboard/settings` | Account settings       |

## Database Schema

- **users** - User accounts with auth providers and billing info
- **workspaces** - Multi-tenant workspaces
- **projects** - Projects within workspaces
- **subscriptions** - Razorpay subscription tracking
- **invoices** - Payment history
- **emails** - Sent email logs
