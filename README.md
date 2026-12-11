# Vilano

This is my personal project for generating service-specific passwords from one master password. Passwords are derived in the browser with the Web Crypto API. Read the checklist below for the frameworks and libraries used.

> **Password derivation migration:** The browser now derives passwords with PBKDF2 and HMAC. This produces different passwords from the previous SHA-512 version, so update each service login before relying on the new output.

## Checklist

- [x] Svelte
- [x] nodejs
- [x] express
- [x] Web Crypto API
- [x] Web Clipboard API
- [x] Vercel

## Local development

The client and API are separate npm projects. In two terminals, run:

```sh
cd server
npm install
npm run dev
```

```sh
cd client
npm install
npm run dev
```

The API listens on `http://localhost:3000`. The client uses the local API automatically on `localhost` and `127.0.0.1`; its dev server uses Sirv's default port unless the environment assigns another one. The API allows the common local client ports 5000 and 8080.

Both Vercel projects should use npm. If a project's Install Command is explicitly set in Vercel, set it to `npm install`; otherwise Vercel can detect npm from the committed `package-lock.json` files.

The API does not need Firebase credentials for normal startup. If Firebase is enabled, provide its service account JSON as `FIREBASE_SERVICE_ACCOUNT_JSON`; use a local ignored `server/.env` file for development and the Vercel project's Environment Variables for deployment. Never add the service-account JSON file to the deployment bundle or Git.

## Svelte Upgrade + UI Overhaul Checklist

### Audit & preparation

- [x] Inspect repository structure and lockfiles
  - client/package.json
  - client/rollup.config.js
  - server/\* (API compatibility)
- [x] Create a branch: `feature/svelte-upgrade-ui`

### Dependencies & build tooling

- [x] Update `svelte` to the latest stable version in `client/package.json` (5.60.2)
- [x] Update Svelte-related plugins to versions compatible with Svelte 5
- [x] Use npm and commit updated npm lockfiles
- [ ] Update build scripts in `client/package.json` if needed

### Rollup / Dev config

- [x] Confirm `client/rollup.config.js` works with Svelte 5
- [x] Confirm local API selection and output paths remain correct
- [ ] Verify dev server and build pipeline run locally

### Code migration (Svelte v3 → v5)

- [ ] Search-and-fix breaking changes: lifecycle hooks, transitions, slot API, compiler warnings
- [ ] Fix components:
  - client/src/App.svelte
  - client/src/pages/Home.svelte
  - client/src/components/PasswordForm.svelte
  - client/src/components/GeneratedPasswords.svelte
  - client/src/components/GeneratedPassword.svelte
- [x] Replace removed `new App(...)` startup with Svelte 5 `mount(...)`; verify the compiled app renders.

### Replace ClipboardJS

- [x] Remove ClipboardJS usage and replace with `navigator.clipboard` where applicable
  - client/src/main.js
  - client/src/components/GeneratedPassword.svelte

### Theming, styles & UI overhaul

- [ ] Audit and consolidate theme variables (client/src/themes.js, ThemeProvider)
- [ ] Evaluate Tailwind CSS and shadcn-svelte for the responsive UI redesign; decide whether to keep Rollup or move to Vite/SvelteKit.
- [ ] Overhaul the full UI with a cleaner visual hierarchy, consistent spacing and typography, polished color and surface styles, and mobile-first responsive layouts.
- [ ] Make the PWA comfortable to install and use on iPhone and Android, including touch-friendly controls, safe-area spacing, and platform-specific install behavior.
- [ ] Redesign the core components as one cohesive experience:
  - Header (Header.svelte)
  - Theme toggle (ThemeToggle.svelte)
  - Password input (PasswordForm.svelte)
  - Results list (GeneratedPasswords.svelte)
  - Result item (GeneratedPassword.svelte)
- [ ] Replace image icons with optimized inline SVGs
- [ ] Update breakpoints and responsive styles

### Accessibility & semantics

- [x] Ensure form controls have accessible names and ARIA where needed
- [x] Use semantic elements and landmarks (`header`, `main`, and labeled sections)
- [x] Add keyboard-operable controls and visible focus states

### Transitions & animations

- [x] Add reduced-motion support and shorter timing to custom transition `superFly.js`.
- [ ] Add reduced-motion support to built-in fades and CSS transitions.
- [ ] Add purposeful, consistent animation to the redesigned UI, with smooth timings and reduced-motion support.

### State, stores & architecture

- [ ] Consider extracting theme and password state into Svelte stores if UI grows

### Network, error handling & environment

- [ ] Harden fetch calls (timeouts, error states) - TanStack query
- [ ] Use environment variable replacement for API URLs in build config
- [ ] Verify server API (server/index.js) works with upgraded client

### PWA & assets

- [x] Update manifest and service worker to reflect current app behavior (client/public/manifest.json, client/public/service-worker.js)
- [ ] Optimize static assets

### Linting, formatting & tests

- [ ] Run and fix ESLint warnings (client/.eslintrc.cjs)
- [ ] Apply Prettier (client/.prettierrc.cjs)
- [ ] Add/update unit or integration tests for critical components
- [ ] Resolve Sass legacy JavaScript API deprecation warnings from the Vercel build.
- [ ] Review npm audit findings and update vulnerable dependencies without unreviewed breaking upgrades.

### TypeScript migration

- [ ] If adopting TS, run setup script and incrementally convert components (client/scripts/setupTypeScript.js)

### Documentation & polish

- [x] Run the app and capture desktop and iPhone-sized screenshots before creating this PR (`docs/screenshots/api-*`).
- [ ] PR reviewer subagent confirms screenshots show a running app and checks desktop/iPhone/Android-sized behavior, touch targets, keyboard focus, and reduced motion.
- [ ] Update this README with final steps/status and screenshots

## Reference files to inspect

- client/package.json
- client/rollup.config.js
- client/src/main.js
- client/src/App.svelte
- client/src/pages/Home.svelte
- client/src/utils/ThemeProvider.svelte
- client/src/utils/ThemeToggle.svelte
- client/src/themes.js
- client/src/components/PasswordForm.svelte
- client/src/components/GeneratedPasswords.svelte
- client/src/components/GeneratedPassword.svelte
- client/src/superFly.js
- client/public/service-worker.js
- client/public/manifest.json
- server/index.js
- server/vercel.json

## Server-side improvement checklist

Use this checklist to harden the server and avoid exposing secrets or sensitive data.

- [x] Move Firebase service-account credentials to an environment variable.
- [x] Use Helmet security headers and an API Content Security Policy in Express.
- [ ] Configure shared rate limiting for serverless deployments (or Vercel platform-level rate limiting); per-instance memory limits do not reliably protect across function instances.
- [x] Enforce a 10 KB JSON request body limit.
- [x] Ignore local environment files and stop tracking the Firebase service-account file.
- [ ] Use the deployment platform's secret manager (Vercel env vars) for production keys.
- [x] Replace the Firebase service-account file import with an environment variable lookup.
- [ ] Add a startup check that fails fast if required env vars are missing.
- [x] Add `.gitignore` entries for local environment files, Vercel links, and service-account files.
- [ ] Scan repository for accidentally committed secrets and remove them from history (git filter-repo / BFG).
- [ ] Add pre-commit secret scanning (git-secrets, truffleHog, or similar) and Husky hooks.
- [ ] Validate and sanitize all incoming data (Joi, zod, express-validator) to prevent injection.
- [ ] Enforce HTTPS in production and redirect HTTP → HTTPS.
- [x] Configure CORS from an explicit allowlist, with environment overrides.
- [x] Centralize API errors and avoid leaking stack traces in production responses.
- [ ] Implement graceful shutdown and proper signal handling for the server.
- [ ] Add structured logging and monitoring (e.g., Winston/ Pino + Sentry) and redact sensitive fields.
- [x] Add health and readiness endpoints for deployment checks.
- [ ] Add CI checks: lint, tests, dependency scan, and secret-scan before merge.
- [ ] Limit filesystem exposure: do not serve repository root or `.git` and verify static file routes.
- [ ] Review file permissions on server artifacts and restrict access to secrets/config files.
- [ ] Add documentation on where secrets live and how to set up local development safely.

### Security findings from the repository review

- [x] Stop tracking `server/serviceAccountKey.json` and ignore local copies.
- [x] Keep the master password on the client; derive service passwords locally with PBKDF2-HMAC-SHA-512 and service-specific HMAC output.
- [x] Document that the new derivation produces different passwords from the previous version.
- [ ] Confirm the Firebase service account credential has been rotated and remove it from any published Git history.
