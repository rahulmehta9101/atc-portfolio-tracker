/* The app's router: the one place that reads and changes the address.

   - Addresses are the part after "#" (see routeTable.js). Moving between pages never reloads the page.
   - navigate() changes the address through ATCNav (platform/backnav.js), so Back still closes open popups first.
   - Back/Forward and typed addresses arrive as popstate/hashchange and are read here, once.
   - The tracker (public/legacy/app.js) does not listen to the address itself when this router is there: it calls
     attachTracker() with a small API, and this file tells it which page to show. The tracker tells this file
     when the user moves to another page inside it (trackerNavigated). Exposed as window.ATCRouter for it.

   Access rules (who may see what) are in access.js; the routes themselves in routeTable.js. */
import { HOME } from './routeTable.js';
import { resolve, pathFromHash, pathOf, href, pathForView, trackerPages } from './match.js';
import ATCNav from '../platform/backnav.js';

const APP = 'ATC Portfolio Tracker';
const RETURN_KEY = 'atc-return';

/* ---- the current address ---- */
let state = { path: pathFromHash(location.hash), miss: '' };   // miss: an address the tracker has no page for
const listeners = new Set();
function set(path, miss = '') {
  if (path === state.path && miss === state.miss) return;
  state = { path, miss };
  setTitle();
  listeners.forEach(fn => fn());
  syncTracker();
}
export const getRoute = () => state;
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function readAddress() {
  const p = pathFromHash(location.hash);
  if (p !== state.path) set(p);
}
addEventListener('popstate', readAddress);
addEventListener('hashchange', readAddress);

/* Go to an address (a path, "#path", or use href(name, params)). replace: no new Back step. */
export function navigate(to, { replace = false } = {}) {
  const path = pathFromHash(to);
  if (path === state.path && pathFromHash(location.hash) === path) return;
  ATCNav.go('#' + path, replace, replace ? history.state : { atcFrom: state.path });
  set(path);
}
/* Back to where the user came from inside the app, or to `fallback` (a path) when they arrived here directly */
export function goBack(fallback = pathOf(HOME)) {
  if (history.state && Object.hasOwn(history.state, 'atcFrom')) history.back();
  else navigate(fallback, { replace: true });
}

/* the address to return to after logging in */
export function rememberReturn(path) { try { if (path) sessionStorage.setItem(RETURN_KEY, path); } catch (e) {} }
export function takeReturn() { let p = ''; try { p = sessionStorage.getItem(RETURN_KEY) || ''; sessionStorage.removeItem(RETURN_KEY); } catch (e) {} return p; }
export function peekReturn() { try { return sessionStorage.getItem(RETURN_KEY) || ''; } catch (e) { return ''; } }

function setTitle() {
  const r = resolve(state.path);
  let t = r.kind === 'route' ? r.route.title : r.kind === 'notFound' || state.miss ? 'Page not found' : '';
  if (r.kind === 'route' && r.route.name === 'portfolio' && tracker && tracker.viewName) t = tracker.viewName(r.params.id) || t;
  if (r.kind === 'route' && r.route.name === 'stock') t = r.params.key;
  document.title = t && r.route?.name !== 'home' ? `${t} · ${APP}` : APP;
}
setTitle();

/* ---- the tracker ---- */
let tracker = null;      // { view, hasView, viewName, ready, show, stocksReady, hasStock, openStock, closeStock }
let shown = '';          // the last page this router showed in the tracker
let stockOpen = false;   // the holding drawer was opened by an address (closing it changes the address back)

/* Shows the current address in the tracker. Returns true when the tracker has drawn a page because of it. */
export function syncTracker() {
  if (!tracker) return false;
  const r = resolve(state.path);
  const isStock = r.kind === 'route' && r.route.name === 'stock';
  if (!isStock && stockOpen) { stockOpen = false; tracker.closeStock(); }
  if (r.kind !== 'route' || r.route.owner !== 'tracker') return false;   // a shell page or Not Found: the tracker stays as it is

  if (isStock) {
    if (!tracker.stocksReady()) return false;   // checked again when the trades are in
    const { type, key } = r.params;
    if (!tracker.hasStock(type, key)) { if (!state.miss) set(state.path, state.path); return false; }
    if (state.miss) { set(state.path, ''); return false; }   // found after all (its trades came in later): shown by that call
    stockOpen = true;
    tracker.openStock(type, key);
    return false;
  }
  const view = typeof r.route.view === 'function' ? r.route.view(r.params) : r.route.view;
  if (!tracker.hasView(view)) {
    if (!tracker.ready()) return false;   // saved portfolios still loading
    if (shown === view) {                 // the portfolio on screen was removed: back to the start page, as before
      shown = '';
      navigate(pathOf(HOME), { replace: true });
      return true;
    }
    if (!state.miss) set(state.path, state.path);
    return false;
  }
  if (state.miss) { set(state.path, ''); return false; }   // the portfolio has arrived: shown by that call
  shown = view;
  if (tracker.view() === view) return false;
  tracker.show(view);
  setTitle();
  return true;
}

window.ATCRouter = Object.freeze({
  href, navigate,
  /* the tracker's top-bar pages (all but "all"), so its list matches the route table */
  trackerPages: () => trackerPages().filter(v => v !== 'all'),
  /* the tracker starts: from now on this router tells it which page to show. Returns true when a page was drawn. */
  attachTracker(api) { tracker = api; return syncTracker(); },
  /* its portfolios or holdings changed (loaded, added, removed): check the address again */
  syncTracker,
  /* the user moved to another page inside the tracker (a tab, a link) */
  trackerNavigated(view, replace) { shown = view; navigate(pathForView(view), { replace: !!replace }); },
  /* the holding drawer was closed by its own button (or Escape) */
  stockClosed() { if (!stockOpen) return; stockOpen = false; navigate(pathForView(tracker ? tracker.view() : 'all'), { replace: true }); },
});

export { href };
