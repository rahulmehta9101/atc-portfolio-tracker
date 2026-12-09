/* Every address of the app, in one place.

   Addresses live after the "#" (the server serves the app only at "/"; any other path gets 404.html).
   Each route says:
     name    how code refers to it: href('portfolio', { id }) instead of a hand-written "#portfolio/…"
     path    the address after "#"; ":name" is a dynamic part, e.g. "portfolio/:id"
     access  PUBLIC (anyone), GUEST (only when logged out: the login page), AUTH (logged in)
     roles   optional: roles the user needs as well (ROLES.ADMIN). Without them the page "does not exist" (Not Found),
             as the server does for its admin API.
     owner   who draws it: 'tracker' (public/legacy/app.js) or 'shell' (a React page in pages.js)
     view    tracker routes: the tracker page to show (a function of the params for dynamic routes)
     page    shell routes: the React page (pages.js)
     title   for the browser tab

   To add a page: add one line here. A tracker page also needs its drawing code in app.js (renderMisc);
   a shell page needs a component in pages.js. Links use href(name, params), never a typed "#…". */

export const ACCESS = Object.freeze({ PUBLIC: 'public', GUEST: 'guest', AUTH: 'auth' });
export const ROLES = Object.freeze({ ADMIN: 'admin' });

const tracker = (name, path, title, extra = {}) => ({ name, path, title, access: ACCESS.AUTH, owner: 'tracker', view: path, ...extra });

export const ROUTES = [
  /* the login page and its information pages (logged-out visitors) */
  { name: 'login', path: 'login', title: 'Log in', access: ACCESS.GUEST, owner: 'shell', page: 'auth' },
  { name: 'features', path: 'features', title: 'Features', access: ACCESS.GUEST, owner: 'shell', page: 'auth' },
  { name: 'benefits', path: 'benefits', title: 'Benefits', access: ACCESS.GUEST, owner: 'shell', page: 'auth' },

  /* the tracker */
  tracker('home', 'all', 'Combined'),
  tracker('portfolio', 'portfolio/:id', 'Portfolio', { view: p => p.id }),
  tracker('stock', 'stock/:type/:key', 'Holding', { view: null }),   // a holding's details over the current page
  tracker('import', 'import', 'Import'),
  tracker('analytics', 'analytics', 'Analytics'),
  tracker('reports', 'reports', 'Reports'),
  tracker('audit', 'audit', 'Audit'),
  tracker('tools', 'tools', 'Tools'),
  tracker('daytrades', 'daytrades', 'Day trades'),
  tracker('dayreport', 'dayreport', 'Day report'),
  tracker('performance', 'performance', 'Performance'),
  tracker('slbm', 'slbm', 'SLBM list'),
  tracker('help', 'help', 'Help'),

  /* administration (admin only) */
  { name: 'admin', path: 'admin', title: 'Admin', access: ACCESS.AUTH, roles: [ROLES.ADMIN], owner: 'shell', page: 'admin' },
  { name: 'adminUser', path: 'admin/users/:id', title: 'Admin · User', access: ACCESS.AUTH, roles: [ROLES.ADMIN], owner: 'shell', page: 'admin' },
];

/* the page logged-in users start on, and where logged-out visitors are sent */
export const HOME = 'home';
export const LOGIN = 'login';

/* old addresses that still work: they are replaced by the new one, so each page has exactly one address */
export const ALIASES = Object.freeze({
  '': 'all',              // no "#": the start page
  analysis: 'analytics',  // the page's old name
});
/* Before portfolios had "portfolio/…" addresses they were "#<id>": a one-part address that is not a page
   is read as one of those, and replaced by "portfolio/<id>". */
export const LEGACY_PORTFOLIO_ROUTE = 'portfolio';
