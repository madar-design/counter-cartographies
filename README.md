# Counter-Cartographies

Static website for **Counter-Cartographies**, a project by Madar, supported by the IKEA Foundation.

- **Release 1** (before 23 Dec 2026): a single open call page.
- **Release 2** (end of April 2027): an interactive 3D map of designers, built with Three.js.

Built with [Vite](https://vite.dev) and plain JavaScript. Hosted on GitHub Pages.

> This repository is public. Do not commit real applicant data, personal data or anything confidential.

## Structure

```
index.html                    Page markup: hero, about, map preview, footer
src/main.js                   Entry point: loads styles, wires links, lazy-loads the preview
src/preview.js                Three.js placeholder animation for the map preview
src/config.js                 Constants: FORM_URL, CONTACT_EMAIL, PROJECT_NAME
styles/tokens.css             Design tokens: colours, font, type scale, spacing, grid
styles/main.css               Layout and components
public/                       Copied as-is to the site root (favicon)
.github/workflows/deploy.yml  Builds and deploys to GitHub Pages on every push to main
vite.config.js                Vite settings, including the base path
```

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev        # dev server with live reload, http://localhost:5173/counter-cartographies/
npm run build      # production build into dist/
npm run preview    # serve dist/ locally to check the build
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. You can also run it by hand: **Actions → Deploy to GitHub Pages → Run workflow**.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site is then live at `https://<user-or-org>.github.io/counter-cartographies/`.

## Change the application form link

Edit `FORM_URL` in `src/config.js`:

```js
export const FORM_URL = 'https://forms.gle/your-form-id';
```

Commit and push to `main`; the site redeploys automatically. Every element with `data-apply-link` uses this value. The footer contact address is `CONTACT_EMAIL` in the same file.

## Switch to the custom domain

When the subdomain of madardesign.com is decided (for example `name.madardesign.com`):

1. **Base path.** In `vite.config.js`, change
   ```js
   const BASE = '/counter-cartographies/';
   ```
   to
   ```js
   const BASE = '/';
   ```
2. **CNAME file.** Create `public/CNAME` containing only the domain, e.g.
   ```
   name.madardesign.com
   ```
   (Vite copies it into the build, so it survives every deploy.)
3. **DNS** (done by whoever manages madardesign.com): add a `CNAME` record for the subdomain pointing to `<user-or-org>.github.io`.
4. **GitHub:** Settings → Pages → Custom domain → enter the domain, save, then tick **Enforce HTTPS** once the certificate is issued.
5. Commit and push steps 1–2.

If the repository is transferred to a Madar account, the default URL changes to `https://<madar-org>.github.io/counter-cartographies/`; the base path stays the same until the custom domain is set.

## Edit the visual system

All colours and the font are placeholder values in `styles/tokens.css`. Change the hex values / font name there.

- **Beige** (`--color-beige`): light background.
- **Desert blue** (`--color-desert-blue`): dark background and body text.
- **Lime** (`--color-lime`): Madar accent. Use **only on desert blue**, never on beige.
- **Ink** (`--color-ink`): near-black, only for titles, bold text and small details. Never as a background.

To load a web font, add its `@font-face` (or `<link>`) and put its name first in `--font-family`.

The map preview reads `--color-lime` and `--color-beige` at load, so it follows the palette.

## Accessibility

- Semantic landmarks (`main`, `section`, `footer`), one `h1`, skip link, visible focus styles.
- Colour pairs chosen for contrast; re-check contrast after changing token values (e.g. with the WebAIM contrast checker).
- `prefers-reduced-motion: reduce` stops the map animation (a still frame is shown) and disables CSS transitions.
- The animation also pauses when the canvas is off screen.

## Release 2: the 3D map

`src/preview.js` is self-contained and loaded on demand from `src/main.js` (Three.js ships in its own chunk). To build the real map, replace or extend `initPreview(canvas)` in that file, or add new modules under `src/` and import them from it. Designer data must not be committed if it is personal or confidential.
