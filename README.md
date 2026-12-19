# HAPPEN — Editorial Event Discovery & Planning Platform

**Tagline:** *"Life is full of moments. Let's make them happen."*

HAPPEN is a React + Vite frontend demonstration that separates:
- **Explore Events (`/events` & `/events/:eventId`)** — Discover existing curated events with full editorial detail pages, schedules, food menus, galleries, and ticket selection.
- **Plan an Event (`/plan-event`)** — A completely separate interactive planning workflow to design your own event from scratch, customize preferences, and generate a structured demo event plan with live cost estimates.

---

## Tech Stack
- **React 18** + **Vite 6**
- **React Router DOM v6**
- **Lucide React** (minimal line icons)
- **Custom CSS** (Warm Ivory `#F9F5EF`, Coral `#E96F55`, Charcoal `#282522`, Soft Sand `#DCCBBC`, Sage `#A8B3A0`, Dusty Rose `#E9C5B9`)

---

## Getting Started (Local Setup)

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
npm run preview
```

---

## Collaborative Development with VS Code Live Share

### HOST:
1. Open the `happen` project folder in VS Code.
2. Open the integrated terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Start a Live Share session using the **Live Share** extension.
6. Share the invitation link with teammates.

### GUEST:
1. Open the invitation link.
2. Join the Live Share session.
3. Open the shared project files.
4. Edit the files collaboratively.

### Sharing the Dev Server
In Live Share, use **Shared Servers** and share the port printed by Vite (usually `5173`) so teammates can preview the running app live in their browser.

> **Note:** Live Share does not automatically install `node_modules` for teammates working on their own local clones. Each developer should run `npm install` when setting up a local copy.

---

## Demo Notice
Authentication, bookings, ticket payments, and event plan generation are simulated locally on the frontend using React state and `localStorage`. No real payments or backend API calls are made.
