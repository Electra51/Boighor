# 📚 Boighor

A modern, responsive book discovery and reading-community app for browsing books, reading reviews, saving favourites, and managing a personal library.

Built with **React 18 + TypeScript + Vite**, **Redux Toolkit / RTK Query**, **Tailwind CSS + Material Tailwind**, and **Firebase Authentication**.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-1.9-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase_Auth-10-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/docs/auth)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](#license)

---

## Preview

### Home
![Boighor home page with hero carousel and recently added books](docs/screenshots/home.webp)

### All Books
![All Books page with live search, genre filter and book cards](docs/screenshots/all-books.webp)

### Book Details
![Book detail page with cover, metadata, description and reviews](docs/screenshots/book-detail.webp)


| Home                                           | All Books                                                |
| ---------------------------------------------- | -------------------------------------------------------- |
| ![Boighor home page with hero carousel and recently added books](docs/screenshots/home.webp) | ![All Books page with live search, genre filter and book cards](docs/screenshots/login.webp) |

| Book detail                                          | Mobile                                                                           |
| ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| ![Book detail page with cover, metadata, description and reviews](docs/screenshots/book-detail.webp) | <img src="docs/screenshots/mobile-navigation.webp" alt="Mobile homepage" width="300" /> |

### Authentication
<p align="center">
  <img
    src="docs/screenshots/login.webp"
    alt="Boighor sign in page with email and Google options"
    width="760"
  />
</p>

### Mobile navigation
<p align="center">
  <img
    src="docs/screenshots/mobile-navigation.webp"
    alt="Boighor mobile navigation drawer"
    width="320"
  />
</p>

---

## Table of Contents

- [Preview](#preview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Firebase Setup](#firebase-setup)
- [Backend API](#backend-api)
- [Routes](#routes)
- [State Management](#state-management)
- [Authentication Flow](#authentication-flow)
- [Performance, Accessibility & SEO](#performance-accessibility--seo)
- [Deployment](#deployment)
- [Scripts](#scripts)
- [Known Limitations](#known-limitations)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Book discovery

- **Hero carousel** with featured quotes and CTAs to browse the library or wishlist.
- **Recently added** shelf driven by the `/getbooks` endpoint.
- **Popular authors** carousel using `react-slick`, loaded lazily when it approaches the viewport.
- **All Books** page with:
  - Live search across title, author, and genre.
  - Genre filter populated from the fetched collection.
  - Result counts, “clear filters”, loading skeletons, error retry, and empty states.

### Book details & management

- Rich **book detail page** with cover, title, author, genre, publication date, rating, and description.
- **Comments/reviews** form and comment list.
- **Add a book** form with a live preview card.
- **Edit a book** form (prefilled from route state) with a live preview.
- **Delete a book** with a confirmation dialog (authenticated users only).
- Reviewer-friendly fallback for missing covers and recently added books.

### Wishlist

- Heart toggle on every book card reflects whether the book is saved.
- Dedicated **Wishlist** page with per-book removal confirmation.
- Uses Redux for immediate client-side state; additions are also posted to `/addwishlist`.

### Authentication & account

- Firebase **email/password** registration and login.
- **Continue with Google** via `signInWithPopup`.
- Friendly Firebase error messages (`wrong-password`, `email-already-in-use`, popup cancelled, rate limits, etc.).
- Session restoration through `onAuthStateChanged`.
- **Protected routes** for adding and editing books, with redirect-back support.
- Responsive account menu on desktop and a slide-in mobile navigation drawer.
- Sign-out flow.

### UX & quality

- Fully responsive layouts for mobile, tablet, and desktop.
- Toast notifications, skeleton loaders, empty states, and error states.
- Accessible controls: labelled icon buttons, semantic headings, skip-to-content link, AA colour contrast, and 24px+ touch targets.
- SEO metadata (description, Open Graph, Twitter, theme colour, robots), project logo favicon, per-route document titles, and a custom 404 page.
- Route-level code splitting, deferred below-the-fold work, lazy images, and a preloaded LCP hero image.

---

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 18, TypeScript 5 |
| Build tool | Vite 4 |
| Styling | Tailwind CSS 3, Material Tailwind 2 |
| Icons | Heroicons, React Icons |
| Carousels | Material Tailwind Carousel, react-slick |
| State | Redux Toolkit, React Redux, RTK Query |
| Auth | Firebase Authentication 10 (email/password + Google) |
| Forms | React Hook Form |
| Notifications | react-hot-toast |
| Routing | React Router 6 |
| Hosting | Firebase Hosting |
| Backend | Separate Express + MongoDB service on Vercel |

---

## Architecture

```text
boighor/
├── docs/screenshots/           # README preview images (WebP)
├── public/
│   ├── favicon.png             # App logo used as favicon
│   ├── robots.txt
│   └── data-for-db.json        # Seed/sample data
├── src/
│   ├── assets/images/          # Hero images and project logo
│   ├── components/ui/          # Banner, cards, forms, reviews, carousels
│   │   ├── Banner.tsx
│   │   ├── BookPreviewCard.tsx
│   │   ├── BookReview.tsx
│   │   ├── LoginForm.tsx
│   │   ├── PopularAutor.tsx
│   │   ├── RegisterForm.tsx
│   │   ├── SingleCard.tsx
│   │   └── popular.css
│   ├── layouts/                # App shell and auth shell
│   │   ├── AuthLayout.tsx
│   │   ├── Footer.tsx
│   │   ├── MainLayout.tsx
│   │   └── Navbar.tsx
│   ├── lib/                    # Firebase, validation, SEO title hook, build shims
│   │   ├── firebase.ts
│   │   ├── validation.ts
│   │   ├── usePageTitle.ts
│   │   ├── material-tailwind.ts
│   │   ├── heroicons-outline-shim.ts
│   │   └── heroicons-solid-shim.ts
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── AllBook.tsx
│   │   ├── BookDetail.tsx
│   │   ├── Wishlist.tsx
│   │   ├── AddNewBook.tsx
│   │   ├── EditBook.tsx
│   │   ├── ResentlyAdded.tsx
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   └── NotFound.tsx
│   ├── redux/
│   │   ├── api/apiSlice.ts     # RTK Query endpoints
│   │   ├── feature/user/       # Firebase auth thunks + user state
│   │   ├── feature/wishList/   # Client-side wishlist
│   │   ├── feature/addBook/    # Add-book slice (see limitations)
│   │   ├── feature/books/      # Legacy book slice
│   │   ├── hook.ts
│   │   └── store.ts
│   ├── routes/
│   │   ├── index.tsx           # Lazy route definitions
│   │   └── PrivateRoute.tsx
│   ├── types/globalTypes.ts
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── firebase.json               # Hosting config (SPA rewrites)
├── index.html                  # SEO meta, favicon, LCP preload
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts              # React plugin + bundle shims/aliases
```

---

## Getting Started

### Prerequisites

- **Node.js 18+** (20 LTS recommended)
- **npm 9+**
- A Firebase project with Authentication enabled

### Installation

```bash
git clone <your-repository-url>
cd boighor
npm install
cp .env.example .env
# Fill in the Firebase values in .env (see below)
npm run dev
```

The dev server runs at **http://localhost:3000** (configured in `vite.config.ts`).

---

## Environment Variables

Create `.env` from `.env.example`:

| Variable | Description |
|---|---|
| `VITE_apiKey` | Firebase Web API key |
| `VITE_authDomain` | Firebase auth domain, e.g. `project.firebaseapp.com` |
| `VITE_projectId` | Firebase project ID |
| `VITE_storageBucket` | Firebase storage bucket |
| `VITE_messagingSenderId` | Firebase messaging sender ID |
| `VITE_appId` | Firebase web app ID |

These values come from **Firebase Console → Project settings → Your apps → Web app**.

> **Security note:** Firebase web config values are public identifiers, but `.env` should still not be committed. If `.env` is already tracked in your clone, remove it from the index with:
>
> ```bash
> git rm --cached .env
> ```
>
> The app validates that all six variables exist and throws a clear error if any are missing.

---

## Firebase Setup

1. Create a project at [console.firebase.google.com](https://console.firebase.google.com/).
2. Go to **Authentication → Sign-in method** and enable:
   - **Email/Password**
   - **Google**
3. Add your domains under **Authentication → Settings → Authorized domains** (`localhost` and your deployed domain).
4. Register a **Web app** and copy its config values into `.env`.
5. Auth is loaded dynamically after first paint to keep it off the critical rendering path.

---

## Backend API

The frontend talks to a separate Express/MongoDB API at:

```text
https://boighor-server-electra51.vercel.app
```

All endpoints are defined in [`src/redux/api/apiSlice.ts`](src/redux/api/apiSlice.ts).

| Method | Endpoint | Purpose | Used by |
|---|---|---|---|
| `GET` | `/books` | Curated book collection | All Books |
| `GET` | `/book/:id` | Single book details | Book Detail |
| `GET` | `/getbooks` | Recently added books | Home + detail fallback |
| `POST` | `/addbooks` | Create a book | Add New Book |
| `POST` | `/addwishlist` | Save a wishlist entry | Book cards |
| `GET` | `/wishlists` | Wishlist collection | Declared, currently unused |
| `DELETE` | `/book/:id` | Delete a book | Book Detail |
| `POST` | `/comment/:id` | Add a comment | Book Reviews |
| `GET` | `/comment/:id` | Read comments | Declared; returns 404 on the server |
| `POST` | `/user` | Backend user insert | Declared; **not used for auth** |

### API notes

- Recently added books exist in `/getbooks` but not in the collection served by `/book/:id`. The detail page falls back to route state and the `/getbooks` list; the server should eventually return the document or a `404` from `/book/:id`.
- Comments are rendered from the book detail payload (`comments`). The standalone comment GET is not implemented by the server.
- Requests do not include Firebase ID tokens; backend endpoints are effectively public and route protection is client-side.
- The API base URL is currently hard-coded in `apiSlice.ts`.

---

## Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/allbook` | All Books | Public |
| `/bookdetail/:id` | Book Detail | Public |
| `/wishlist` | Wishlist | Public |
| `/login` | Sign In | Public (no app chrome) |
| `/signup` | Create Account | Public (no app chrome) |
| `/addnewbook` | Add New Book | Protected |
| `/editbook` | Edit Book | Protected (expects route state) |
| `*` | Not Found | Public |

Non-home routes are lazy-loaded. `Home` is eager to avoid layout shifts on first paint.

---

## State Management

- **`api`** — RTK Query API with `comments` tag invalidation.
- **`user`** — Firebase auth state (`email`, `isLoading`, `isInitializing`, `isError`, `error`) and async thunks for register/login/Google/logout.
- **`wishlist`** — client-side saved books, toggled from book cards.
- **`book`** — legacy slice retained in the store; not used by current pages.

Firebase modules are imported dynamically inside the auth thunks and the auth bootstrap, keeping ~230 KB off the initial bundle.

---

## Authentication Flow

1. App mounts and dynamically loads Firebase after the first paint.
2. `onAuthStateChanged` mirrors the current user’s email into Redux and clears `isInitializing`.
3. Email/password or Google actions dispatch thunks that dynamically import the required Firebase APIs.
4. `PrivateRoute` waits for initialization, then either renders the page or redirects to `/login` with the intended path.
5. After login, the user is returned to the protected page.
6. Logout calls Firebase `signOut` and clears the Redux user.

Errors are mapped to friendly messages; user-cancelled Google popups are ignored.

---

## Performance, Accessibility & SEO

Measured on a production build with Lighthouse (mobile throttling, incognito):

| Category | Score |
|---|---|
| Performance | **83** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

Key metrics: **FCP ≈ 2.4 s**, **LCP ≈ 3.3 s**, **TBT ≈ 280 ms**, **CLS 0**.

Implemented optimizations:

- Route-level code splitting (with Home eager to prevent CLS).
- Firebase auth loaded asynchronously after first paint.
- Popular Authors carousel deferred until near the viewport.
- Hero image preloaded from `index.html` with `fetchpriority="high"`.
- Remote images lazy-loaded (`loading="lazy"`, `decoding="async"`).
- Oversized author avatars replaced with smaller variants.
- Material Tailwind and Heroicons bundle shims to avoid tree-shaking blockers.
- Semantic heading hierarchy, skip link, labelled controls, AA contrast, and 24px+ carousel targets.
- Meta description, Open Graph/Twitter tags, favicon, robots.txt, and per-route `<title>`.

> **Bundle note:** the main chunk is approximately **890 KB (245 KB gzip)**. Most of it is the UI framework baseline (Material Tailwind theme/components, framer-motion, React DOM, router/Redux). Splitting those vendors into separate chunks was tested but caused CJS interop failures (`react.createContext` / `PureComponent` undefined), so the production build keeps them together rather than hiding the warning or shipping a broken split.

---

## Deployment

The project is configured for **Firebase Hosting** (`firebase.json` serves `dist` and rewrites all routes to `index.html`).

```bash
npm run build
npx firebase-tools deploy --only hosting
```

Or with a global CLI:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
npm run build
firebase deploy --only hosting
```

Preview the production build locally:

```bash
npm run build
npm run preview
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run build` | Type-check with `tsc` and build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint with zero-warning tolerance |

---

## Known Limitations

- **Recently added book details:** `/book/:id` returns an empty `200`/`304` for books that only exist in `/getbooks`. The detail page recovers using route state and the recent list, but direct/shared links to those books and their comments/delete actions depend on a backend fix.
- **Editing is frontend-only:** there is no update endpoint in the client; “Save changes” shows a toast but does not persist.
- **Wishlist removal is local:** additions call `/addwishlist`, but there is no remove endpoint in `apiSlice`; removing a book only updates Redux.
- **Comments GET is missing server-side:** comments are read from the book detail payload.
- **Backend `/user` registration is unused:** Firebase owns credentials; using both created inconsistent accounts.
- **No auth tokens on API requests:** backend authorization is not enforced by this client.
- **Lint coverage is partial:** several files are listed in `.eslintignore`; the TypeScript build still checks them.
- **Legacy/unused code:** `bookSlice` is registered but unused; `addBookSlice` is dispatched but not registered in the store; `getWishlist`, `getBookReview`, and `register` endpoints are declared but unused.
- **Unused dependencies:** `flowbite` and `flowbite-react` are installed but not imported.
- **Main chunk warning:** the vendor baseline exceeds Vite’s 500 KB warning threshold; see the bundle note above.
- **No automated tests or CI** yet.
- **`.env` tracking:** if the repository history includes `.env`, remove it from tracking and consider rotating any sensitive values.
- Filename typo: `ResentlyAdded.tsx` is retained to avoid unnecessary churn.

---

## Contributing

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature
   ```

3. Make your changes and verify:

   ```bash
   npm run lint
   npm run build
   ```

4. Open a pull request with a clear description and screenshots for UI changes.

---

## License

ISC — see `package.json`. Add a `LICENSE` file if you plan to distribute the project publicly.

---

## Acknowledgements

- [Material Tailwind](https://www.material-tailwind.com/)
- [Firebase](https://firebase.google.com/)
- [Heroicons](https://heroicons.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Slick](https://react-slick.neostack.com/)
- Book cover and author imagery belongs to the respective publishers/authors.
