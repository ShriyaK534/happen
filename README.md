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

---

## Admin Dashboard (HAPPEN Admin Studio)

The admin area is a full event-management system backed by **Firebase Authentication** and **Cloud Firestore** (no dummy data).

### Routes

| Route | Page |
| --- | --- |
| `/admin` | Overview — analytics cards, charts, recent requests |
| `/admin/requests` | Request management (search, status/category filters, sorting) |
| `/admin/requests/:planId` | Full request detail, budget review, conversation, decisions |
| `/admin/calendar` | Month/week calendar of events + upcoming accepted events |
| `/admin/customers` | Customer list with search |
| `/admin/customers/:uid` | Customer profile + their request history |
| `/admin/reports` | Reports, date-range filter, CSV export |
| `/admin/notifications` | Persistent admin notifications |

All routes are wrapped in `ProtectedAdminRoute`.

### Firestore data model

| Collection / field | Purpose |
| --- | --- |
| `eventPlans` | Existing event requests (unchanged) — plus new admin fields: `adminQuote`, `adminQuoteAt`, `modificationRequest` |
| `eventPlans/{id}/messages` | Request conversation history (admin ↔ customer) |
| `adminNotifications` | New-request, customer-reply and modification notifications |
| `users` | Customer profiles (read-only for admins; never exposes credentials) |

The customer's original `estimate` is **never modified** — admin revisions are stored separately in `adminQuote`.

### Security

`firestore.rules` (project root) implements:

- Admin access via **Firebase custom claim** `admin == true` (production) or the trusted `users/{uid}.role` field (users can never change their own role — it is frozen at `customer` on creation).
- Customers can only read their own requests; only admins can approve/reject, revise quotations or request modifications.
- Messages are append-only and restricted to the request's participants.
- Notifications have a fixed, validated shape and are admin-read only.
- No rule uses `allow read, write: if true`.

Deploy the rules:

```bash
firebase deploy --only firestore:rules
```

> Test the rules in the Firebase Console **Rules Playground** before deploying to production, so existing customer registration keeps working.

### Granting admin rights (custom claim)

```bash
npm install firebase-admin --save-dev
# save the service account key as scripts/serviceAccount.json (keep out of git)
node scripts/set-admin-claim.mjs admin@example.com
node scripts/set-admin-claim.mjs admin@example.com --revoke   # remove
```

The user must log out and log in again to receive the claim.
