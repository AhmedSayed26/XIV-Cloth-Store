# XIV Cloth Store

A fashion e-commerce storefront built with React and Vite, based on the
"Cloth Store | Fashion Store | E-commerce UI Kit" design system.

> **Status: Under development.** Features, content, and design may change. The
> checkout is currently a demo and does not process payments.

## Tech stack

- **React 18** — UI
- **Vite 5** — development server and production build
- **React Router** — client-side routing
- **Firebase** — authentication and analytics
- **Cloudinary** — product image hosting and delivery
- **Formik** and **Yup** — form state and validation
- **React Toastify** — toast notifications
- **CSS** — styling, design tokens, and responsive layouts

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Firebase configuration

Create a `.env` file in the project root and add the Firebase web app settings:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

Configure Firebase Authentication in the Firebase console for sign-in and
registration. The measurement ID is optional if Analytics is not configured.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Routes

- `/` — home
- `/products` — product listing
- `/products/:id` — product details
- `/bag` — shopping bag
- `/checkout` — demo checkout
- `/login` and `/register` — authentication

## Project structure

- `src/components/` — reusable UI, layout, and authentication components
- `src/context/` — authentication, cart, and favourites state
- `src/firebase/` — Firebase app and authentication setup
- `src/pages/` — storefront and authentication pages
- `src/services/` — product and authentication services
- `src/styles/` — design tokens and application styles
- `docs/` — design system notes and design tokens

## Current development notes

- Replace generated product image placeholders with final product photography
  hosted on Cloudinary.
- Add the exported grain texture and final SVG icons from the design assets.
- Beatrice Trial fonts are not bundled; confirm licensing before using them in a
  release build.
- The checkout is for demonstration only; no payment is processed.
