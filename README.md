# VANGUARD_SYSTEMS — Developer Portfolio

A cyberpunk-aesthetic developer portfolio built with **Next.js 16**, **Strapi v5**, and **Tailwind CSS v4**. Presents projects, identity, and a live system console behind a terminal-style operator interface.

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.2.2 (App Router, React 19) |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Radix UI |
| CMS | Strapi v5 (self-hosted, REST API) |
| Auth | Cookie-based session + Next.js Middleware |
| Language | TypeScript 5 |

---

## Features

### UI / UX
- Full-viewport terminal shell with fixed navigation and a scrollable content panel
- Dynamic flavor-text system — navigation labels, status indicators, and footer slots are drawn from randomised pools and periodically re-roll with a CSS glitch transition
- Fully responsive — collapses to a mobile layout with bottom navigation

### Multi-Dialog System
- Multiple floating dialogs open simultaneously: System Menu, Avatar Viewer, Login
- Dialogs are draggable (mouse and touch) and stack with desktop-style z-ordering — clicking any dialog brings it to the front
- No backdrop — the rest of the site remains fully interactive while dialogs are open
- Dialog state persists across page navigation

### Avatar Frame
- Camera-GUI overlay with corner brackets, crosshair, and HUD readouts
- Idle animations fire periodically; hovering reveals an INSPECT trigger
- Avatar Dialog provides scan, desaturate, enhance, and glitch actions alongside a direct contact link

### Live System Metrics
- Server-Sent Events stream delivers real-time CPU and RAM readings to the navigation bar
- Colour-coded thresholds indicate load at a glance; a stale indicator appears if the stream is interrupted

### Auth
- Protected routes redirect to a login overlay without leaving the current page
- After authentication the user is returned to the route they originally requested
- Login state is stored in a signed session cookie validated by Next.js Middleware

---

## Environment Variables

Create a `.env.local` file at the project root:

```bash
# Full URL of your Strapi instance — no trailing slash.
# Also used to whitelist the image hostname for next/image.
NEXT_PUBLIC_STRAPI_URL=https://your-strapi-domain.com

# Strapi API token — read-only scope is sufficient.
# If omitted, requests rely on Strapi's public role permissions.
STRAPI_API_TOKEN=your_strapi_token_here

# Password for the operator login dialog.
OPERATOR_PASSWORD=your_secure_password_here
```

> `NEXT_PUBLIC_STRAPI_URL` is read at build time to configure the allowed image hostname. If it changes, the app must be rebuilt.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Requires Node.js 20+. Without a Strapi connection the app falls back to demo project data automatically.

---

## Strapi Setup

### Content Types

#### Portfolio Projects — Collection Type, API ID: `portfolio-project`

| Field | Type | Notes |
|---|---|---|
| `name` | Short text | Project title |
| `slug` | UID (from `name`) | URL-friendly identifier |
| `repository` | Short text | GitHub / GitLab URL |
| `applicationUrl` | Short text | Live deployment URL |
| `author` | Short text | Author name |
| `description` | Blocks (Rich text) | Full project description, rendered as rich text on the detail page |
| `startedAt` | Date | Project start date |
| `finishedAt` | Date | Completion date — leave empty for ongoing work |
| `media` | Media (multiple) | Screenshots or cover images |
| `tags` | JSON | Tech tag array — e.g. `["TypeScript", "React", "PostgreSQL"]` |
| `projectStatus` | Enumeration | `active` \| `archived` \| `wip` |

> **Important:** Do not name this field `status` — it conflicts with a Strapi internal field. Use `projectStatus`.

---

#### Portfolio Profile — Single Type, API ID: `portfolio-profile`

| Field | Type | Notes |
|---|---|---|
| `displayName` | Short text | Your name as displayed across the site |
| `role` | Short text | Job title or role descriptor |
| `bio` | Blocks (Rich text) | Biography, rendered on the Identity page |
| `email` | Email | Contact address |
| `github` | Short text | GitHub profile URL |
| `linkedin` | Short text | LinkedIn URL — leave empty to hide the link |
| `avatar` | Media (single) | Profile photo, powers the Avatar Frame component |
| `metadata` | JSON | Extended profile data — see schema below |

---

### `metadata` JSON Schema

The `metadata` JSON field on the profile drives all dynamic sections of the `/id` (Identity) page. Every key is optional — missing keys are silently skipped and the relevant section is hidden.

```json
{
  "stats": [
    { "label": "Years Active", "value": "5+" },
    { "label": "Projects Shipped", "value": "30+" },
    { "label": "Open Source Contributions", "value": "12" }
  ],
  "skills": [
    { "name": "React / Next.js", "value": 92 },
    { "name": "TypeScript",      "value": 88 },
    { "name": "Node.js",         "value": 80 }
  ],
  "techNodes": [
    { "name": "TypeScript", "icon": "terminal",  "proficiency": 90 },
    { "name": "PostgreSQL", "icon": "database",  "proficiency": 75 },
    { "name": "Docker",     "icon": "deployed_code", "proficiency": 70 }
  ],
  "workedWith": [
    "TypeScript", "PHP 8", "Node.js", "Tailwind CSS", "Docker", "PostgreSQL", "Redis"
  ],
  "softSkills": [
    "Confident", "Team Player", "Detail-oriented", "Fast learner"
  ],
  "careerLog": [
    {
      "timestamp": "2019.10.01 09:00",
      "message": "First professional role — junior developer",
      "variant": "default"
    },
    {
      "timestamp": "2024.01.15 10:30",
      "message": "Promoted to senior engineer",
      "variant": "critical"
    }
  ]
}
```

#### Field reference

| Key | Shape | Purpose |
|---|---|---|
| `stats` | `{ label, value }[]` | Headline stat grid at the top of the Identity page |
| `skills` | `{ name, value }[]` | Skill bars — `value` is 0–100 |
| `techNodes` | `{ name, icon, proficiency? }[]` | Tech matrix grid — `icon` is a Material Symbols identifier |
| `workedWith` | `string[]` | Flat tag list of technologies used professionally |
| `softSkills` | `string[]` | Soft-skill badge list |
| `careerLog` | `{ timestamp, message, variant? }[]` | Chronological career log — `variant` is `"default"` or `"critical"` |

---

### API Permissions

In Strapi Admin → **Settings → Roles → Public**, grant at minimum:

| Content Type | Actions |
|---|---|
| `portfolio-project` | `find`, `findOne` |
| `portfolio-profile` | `find` |

If you use a scoped API token instead of public permissions, a **read-only** token is sufficient.

---

### Strapi v5 Notes

- API responses are flat — fields sit directly on `data`, with no `attributes` wrapper
- All requests include `populate=*` to resolve media and relation fields
- Media URLs are resolved to absolute paths automatically; relative Strapi paths are prefixed with `NEXT_PUBLIC_STRAPI_URL`

---

## Deployment

### Vercel

1. Push to GitHub and import the repository in Vercel
2. Add environment variables: `NEXT_PUBLIC_STRAPI_URL`, `STRAPI_API_TOKEN`, `OPERATOR_PASSWORD`
3. Deploy

### Self-hosted

```bash
npm run build
npm start
```

The live metrics endpoint reads from the host machine's `os` module, so it will reflect the server it runs on.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
