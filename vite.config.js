import { defineConfig } from 'vite';

// Public path the site is served from.
// - GitHub Pages project site (<user>.github.io/counter-cartographies): '/counter-cartographies/'
// - Custom domain (e.g. <subdomain>.madardesign.com): '/'
// See README → "Switch to the custom domain".
const BASE = '/counter-cartographies/';

export default defineConfig({
  base: BASE,
});
