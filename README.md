# Mawada Portfolio

A responsive MEAN Stack developer portfolio built with Angular, Node.js, Express and MongoDB.

## Included

- Professional purple and pink visual identity.
- Dark mode with black, purple and pink.
- Light mode with soft pink-white, purple and pink.
- Responsive portfolio sections for mobile, tablet and desktop.
- Profile photo card in the cover section.
- Protected admin dashboard for editing all portfolio content.
- Direct profile photo upload from the dashboard.
- Optimized scrolling, pointer effects and reveal animations.
- Clear disabled states for project links that have not been added yet.
- Visible backend connection warning inside the dashboard.

## Requirements

Angular 22 requires Node.js `22.22.3+`, `24.15.0+`, or `26+`.

Check your version:

```bash
node -v
npm -v
```

## Frontend

From the main project folder:

```bash
npm install
npm start
```

Open:

```text
http://localhost:4200
```

## Backend

Open a second terminal:

```bash
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`, then run:

```bash
npm run dev
```

The API runs on:

```text
http://localhost:5000
```

## Admin dashboard

Open:

```text
http://localhost:4200/admin/login
```

The login credentials are the values in `backend/.env`.

To add a profile photo:

1. Open the dashboard.
2. Select **Cover**.
3. Choose **Upload Profile Photo**.
4. Press **Save Changes**.
5. Refresh the public portfolio tab.

## Existing local database

This version upgrades the saved portfolio content once so the corrected professional content appears instead of older placeholders. Future dashboard edits remain saved normally.

## Production build

```bash
npm run build
```
