// Puts the editable content (content/*.json) into index.html at build time, so the text is in the HTML.
// In index.html: {{a.b}} prints a text, {{#a}}…{{/a}} repeats a list or shows a part only when it is not empty,
// {{^a}}…{{/a}} shows a part only when it is empty, {{.}} is the current item of a list of texts.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const escape = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Trim every text and drop empty list items, so an empty field never leaves a gap on the page.
function clean(v) {
  if (v == null) return '';
  if (typeof v === 'string') return v.replace(/\s+/g, ' ').trim();
  if (Array.isArray(v)) return v.map(clean).filter(x => typeof x === 'object' ? Object.values(x).some(Boolean) : x);
  if (typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)]));
  return v;
}

export function render(html, data) {
  const get = (path, stack) => {
    if (path === '.') return stack[0];
    for (const scope of stack) {
      let v = scope;
      for (const k of path.split('.')) v = v == null ? undefined : v[k];
      if (v !== undefined) return v;
    }
    return '';
  };
  const run = (text, stack) => text
    .replace(/\{\{([#^])([\w.]+)\}\}([\s\S]*?)\{\{\/\2\}\}/g, (_, kind, path, inner) => {
      const v = get(path, stack), empty = !v || (Array.isArray(v) && !v.length);
      if (kind === '^') return empty ? run(inner, stack) : '';
      if (empty) return '';
      return Array.isArray(v) ? v.map(x => run(inner, [x, ...stack])).join('') : run(inner, stack);
    })
    .replace(/\{\{([\w.]+)\}\}/g, (_, path) => escape(get(path, stack)));
  return run(html, [data]);
}

const isDay = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d));

// "5–8 July", "22 April", "30 June – 2 July"
export function dateLabel(from, to) {
  if (!from) return '';
  const [, m1, d1] = from.split('-').map(Number), [, m2, d2] = to.split('-').map(Number);
  if (from === to) return `${d1} ${MONTHS[m1 - 1]}`;
  return m1 === m2 ? `${d1}–${d2} ${MONTHS[m1 - 1]}` : `${d1} ${MONTHS[m1 - 1]} – ${d2} ${MONTHS[m2 - 1]}`;
}

export function prepare(site, workshopsFile) {
  const s = clean(site);
  for (const k of ['hero', 'about', 'steps', 'apply', 'links', 'search']) s[k] ||= {};
  s.steps.items = (s.steps.items || []).map((x, i) => ({
    ...x, number: String(i + 1).padStart(2, '0'),
    label: [x.name, x.when].filter(Boolean).join('  ·  ').toUpperCase(),
  }));
  for (const [part, key] of [['about', 'heading'], ['about', 'topics_heading'], ['steps', 'heading'], ['apply', 'heading'], ['apply', 'benefits_heading']])
    s[part][key] = (s[part][key] || '').toUpperCase();
  // only real web links and email addresses reach the page
  const web = u => /^https:\/\/\S+$/.test(u || '') ? u : '';
  s.apply.form_link = web(s.apply.form_link);
  s.apply.button ||= 'Apply →';
  s.links.instagram = web(s.links.instagram);
  s.links.email = /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(s.links.email || '') ? s.links.email : '';
  s.search.title ||= 'Counter–Cartographies';

  const workshops = (clean(workshopsFile).workshops || []).filter(w => w.city).map(w => {
    let from = isDay(w.from) ? w.from : '', to = isDay(w.to) ? w.to : '';
    from ||= to; to ||= from;
    if (to < from) [from, to] = [to, from];
    return { city: w.city, from, to, label: w.label || dateLabel(from, to), school: w.summer_school === true };
  });
  const cities = workshops.filter(w => !w.school).map(w => w.city), school = workshops.find(w => w.school);
  s.map = {
    alt: 'Switzerland' + (cities.length ? ' with the cities and dates of the workshops: ' + cities.join(', ') : '')
      + (school ? `${cities.length ? ' and' : ' with'} the summer school in ${school.city}` : ''),
  };
  return { site: s, workshops: workshops.map(({ school, ...w }) => w) };
}

export default function content() {
  let root = process.cwd();
  const read = f => JSON.parse(readFileSync(resolve(root, 'content', f), 'utf8'));
  return {
    name: 'site-content',
    configResolved(c) { root = c.root; },
    configureServer(server) {
      const reload = f => f.startsWith(resolve(root, 'content')) && server.ws.send({ type: 'full-reload' });
      server.watcher.add(resolve(root, 'content')).on('change', reload);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (!ctx.filename.endsWith('index.html')) return html;
        const { site, workshops } = prepare(read('site.json'), read('workshops.json'));
        const data = JSON.stringify(workshops).replace(/</g, '\\u003c');
        return render(html, site).replace('<!-- workshops -->', () => `<script>window.CC_WORKSHOPS = ${data};</script>`);
      },
    },
  };
}
