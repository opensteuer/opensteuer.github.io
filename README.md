# opensteuer.github.io

Website and documentation for [OpenSteuer](https://github.com/opensteuer/opensteuer-mcp), built with [Astro Starlight](https://starlight.astro.build). German at `/`, English at `/en/`.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

Pages live in `src/content/docs/` (German) and `src/content/docs/en/` (English). UI strings for the custom components are in `src/i18n.ts`. Every push to `main` deploys to GitHub Pages.