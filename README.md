# FWAN

A marketplace where farmers list produce and buyers make offers. The site is React and Vite, deployed to [fwan.vercel.app](https://fwan.vercel.app) by Vercel on every push to `main`.

## Run it

```
npm install
npm run dev
```

`npm run lint`, `npm test` and `npm run build` also run on every pull request.

## How data flows

- Pages call `src/services/dataService.js`, which uses the main API at `fwanbackend.onrender.com`.
- The API sleeps when idle and can take up to a minute to start. `src/services/backendManager.js` waits for it.
- Firebase is a backup with **separate data**. It is used only when the API is confirmed down. Payments never use it.
- `backend/` is only a starter. The source of the live API is not in this repository.

## Icons

Icons are bundled in `src/icons.json`. A new Iconify name works without being added there, but loads from Iconify's servers.

## Secrets

Anything named `VITE_*` is visible to every visitor. Keep secret keys on the API server only.
