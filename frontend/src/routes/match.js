/* Reading and writing addresses with the route table. No browser code here, so it can be tested with plain Node. */
import { ROUTES, ALIASES, LEGACY_PORTFOLIO_ROUTE } from './routeTable.js';

const byName = new Map();
const compiled = ROUTES.map(r => {
  if (byName.has(r.name)) throw new Error(`Route name "${r.name}" is used twice.`);
  byName.set(r.name, r);
  const parts = r.path.split('/');
  return { route: r, parts, keys: parts.filter(p => p.startsWith(':')).map(p => p.slice(1)) };
});
/* two routes with the same address would fight over it: refuse at start-up */
{
  const seen = new Map();
  for (const c of compiled) {
    const shape = c.parts.map(p => (p.startsWith(':') ? ':' : p)).join('/');
    if (seen.has(shape)) throw new Error(`Routes "${seen.get(shape)}" and "${c.route.name}" have the same address (${c.route.path}).`);
    seen.set(shape, c.route.name);
  }
}
const STATIC_FIRST = new Set(compiled.map(c => c.parts[0]).filter(p => !p.startsWith(':')));

export const routeByName = name => byName.get(name) || null;

const decode = s => { try { return decodeURIComponent(s); } catch (e) { return null; } };

/* "#portfolio/abc" (or "#/portfolio/abc/") → "portfolio/abc": the path, still encoded */
export const pathFromHash = hash => String(hash || '').replace(/^#\/?/, '').replace(/\/+$/, '');

/* the route for a path: { route, params } or null */
export function match(path) {
  const parts = path === '' ? [''] : path.split('/');
  for (const c of compiled) {
    if (c.parts.length !== parts.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < parts.length && ok; i++) {
      const want = c.parts[i];
      if (want.startsWith(':')) {
        const v = decode(parts[i]);
        if (!v) ok = false; else params[want.slice(1)] = v;
      } else if (want !== parts[i]) ok = false;
    }
    if (ok) return { route: c.route, params };
  }
  return null;
}

/* What an address means:
     { kind: 'route', route, params, path }
     { kind: 'redirect', to }      an old address; "to" is the new path
     { kind: 'notFound', path } */
export function resolve(path) {
  if (Object.hasOwn(ALIASES, path)) return { kind: 'redirect', to: ALIASES[path] };
  const m = match(path);
  if (m) return { kind: 'route', ...m, path };
  // "#<portfolio id>" from before portfolios had their own address
  if (path && !path.includes('/') && !STATIC_FIRST.has(path) && /^[a-z0-9][a-z0-9-]{0,79}$/.test(path))
    return { kind: 'redirect', to: pathOf(LEGACY_PORTFOLIO_ROUTE, { id: path }) };
  return { kind: 'notFound', path };
}

/* the path of a route: pathOf('portfolio', { id: 'family' }) → "portfolio/family" */
export function pathOf(name, params = {}) {
  const r = byName.get(name);
  if (!r) throw new Error(`There is no route called "${name}".`);
  return r.path.split('/').map(p => {
    if (!p.startsWith(':')) return p;
    const v = params[p.slice(1)];
    if (v == null || v === '') throw new Error(`Route "${name}" needs "${p.slice(1)}".`);
    return encodeURIComponent(String(v));
  }).join('/');
}
/* the link of a route, for href attributes: "#portfolio/family" */
export const href = (name, params) => '#' + pathOf(name, params);

/* tracker pages (fixed addresses): the tracker's list of top-bar pages comes from here */
export const trackerPages = () => ROUTES.filter(r => r.owner === 'tracker' && typeof r.view === 'string' && !r.path.includes(':')).map(r => r.view);

/* the address of a tracker page (the tracker knows only its page id: "all", "analytics", or a portfolio id) */
export function pathForView(view) {
  const r = ROUTES.find(x => x.owner === 'tracker' && x.view === view && !x.path.includes(':'));
  return r ? r.path : pathOf(LEGACY_PORTFOLIO_ROUTE, { id: view });
}
