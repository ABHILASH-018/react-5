# Task 27 – React Router DOM Practice

This is a practice project for learning **React Router DOM**. The goal was to set up client-side routing in a React app so pages switch without a full browser reload.

---

## What I Built

A small multi-page app with 4 routes:

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with nav buttons |
| `/dashboard` | Dashboard | Shows some placeholder stats |
| `/login` | Login | Form with email + password |
| `/signup` | Signup | Form with name, email, password |

There's also a `*` catch-all route that shows a 404 message for unknown URLs.

---

## How to Run

Make sure you have **Node.js** installed first (v18 or higher).

```bash
# 1. go into the project folder
cd "react -5"

# 2. install dependencies
npm install

# 3. start the dev server
npm run dev
```

Then open your browser and go to: **http://localhost:5173**

---

## What I Learned

**React Router DOM** is a library that lets you build single-page apps (SPAs) with multiple "pages" — but the browser never actually navigates away. Everything happens client-side.

### Key things I used:

- **`BrowserRouter`** — wraps the whole app in `main.jsx`, enables routing everywhere
- **`Routes` + `Route`** — inside `App.jsx`, maps URL paths to components
- **`Link`** — like `<a>` tags but don't cause page reloads
- **`NavLink`** — same as Link but gives an `isActive` boolean so you can style the active nav item differently
- **`end` prop** — had to add this to the Home NavLink because `/` is a prefix of every route, which was causing it to always be highlighted

### Tricky parts:
- Forgetting `end` on the Home NavLink — it was always "active"
- Understanding that `children` in Layout is just whatever is inside the component tags
- Keeping `BrowserRouter` at the top level — if you put `Routes` outside of it, nothing works

---

## Project Structure

```
src/
├── main.jsx          ← entry point, sets up BrowserRouter
├── App.jsx           ← defines all the routes
├── components/
│   ├── Navbar.jsx    ← navigation bar with NavLink
│   └── Layout.jsx    ← wrapper with Navbar + footer
└── pages/
    ├── Home.jsx
    ├── Dashboard.jsx
    ├── Login.jsx
    └── Signup.jsx
```

---

## Tech Used

- React 19
- React Router DOM v7
- Vite (dev server / build tool)
- Plain inline CSS styles (no framework)
