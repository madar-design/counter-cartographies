# Counter-Cartographies

Static website for **Counter-Cartographies**, a project by Madar, supported by the IKEA Foundation.

- **Release 1** (before 23 Dec 2026): a single open call page.
- **Release 2** (from spring 2027): an archive of personal cartographies, organised by city, built with the workshop material.

Built with [Vite](https://vite.dev) and plain HTML, CSS and JavaScript. Hosted on GitHub Pages.

> This repository is public. Do not commit real applicant data, personal data or anything confidential.

## Structure

```
index.html                    The open call page: markup, styles and the small script that starts the map
public/map.js                 The decorative map of Switzerland with the workshop cities (copied as-is)
public/favicon.svg            Favicon
madar.png, ikea.png           Logos in the footer
.github/workflows/deploy.yml  Builds and deploys to GitHub Pages on every push to main
vite.config.js                Vite settings, including the base path
```

The map shows no data. It only shows where the workshops take place: a city turns lime once its workshop is over, and the first upcoming one is marked "Soon" only when every workshop before it has a confirmed date.

## Change the workshop cities and dates

Edit the `WORKSHOPS` list at the top of `public/map.js`. Leave `label`, `from` and `to` empty until a date is confirmed. Dates are written `YYYY-MM-DD`, for example:

```js
{ city: 'Bern', label: '22 Apr', from: '2027-04-22', to: '2027-04-22', ... }
```

Commit and push to `main`; the site redeploys automatically.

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

## Visual system

Colours and fonts are set at the top of the `<style>` block in `index.html`: sand `#ECE6DA`, desert blue `#34495E`, lime `#C8F03C`, Host Grotesk and IBM Plex Mono. Lime is used for buttons and finished workshops.

## Accessibility

- Semantic landmarks (`main`, `section`, `footer`), one `h1`, skip link, visible focus styles.
- Colour pairs chosen for contrast; re-check contrast after changing token values (e.g. with the WebAIM contrast checker).
- `prefers-reduced-motion: reduce` stops the map animation (a still frame is shown) and disables CSS transitions.
- The animation also pauses when the canvas is off screen.
