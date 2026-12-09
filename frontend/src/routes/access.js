/* Who may open which address, and where to send them otherwise. Plain functions: no browser code, so they can be tested in Node.

   session: {
     authRequired  true when this server has accounts (server mode, not the demo); false in Local mode and the demo,
                   which have no login (everyone using them may see the tracker)
     loggedIn      a user is logged in
     roles         Set of the user's roles (ROLES.ADMIN)
   } */
import { ACCESS, ROLES, HOME, LOGIN } from './routeTable.js';
import { resolve, pathOf } from './match.js';

export function sessionFrom({ mode, demo, account }) {
  const authRequired = mode === 'api' && !demo;
  const user = account && account.loggedIn ? account.user : null;
  const roles = new Set();
  if (user && user.isAdmin) roles.add(ROLES.ADMIN);
  return { authRequired, loggedIn: !!user, roles };
}

const can = (route, session) => (route.roles || []).every(r => session.roles.has(r));

/* What to do with an address:
     { type: 'render', route, params }
     { type: 'redirect', to, remember }   to: path; remember: the address to come back to after logging in
     { type: 'notFound', path } */
export function decide(path, session, returnTo = '') {
  const r = resolve(path);
  if (r.kind === 'redirect') return { type: 'redirect', to: r.to };
  if (r.kind === 'notFound') return { type: 'notFound', path };
  const { route, params } = r;
  const open = !session.authRequired || session.loggedIn;   // may this visitor see the tracker?

  if (route.access === ACCESS.GUEST) {
    // the login page: only for logged-out visitors; everyone else goes on to where they were going
    if (!open) return { type: 'render', route, params };
    const back = returnTo && returnTo !== path && decide(returnTo, session).type === 'render' ? returnTo : pathOf(HOME);
    return { type: 'redirect', to: back };
  }
  if (route.access === ACCESS.AUTH && !open)
    return { type: 'redirect', to: pathOf(LOGIN), remember: path };
  if (!can(route, session)) return { type: 'notFound', path };   // a page the user has no role for "does not exist"
  return { type: 'render', route, params };
}
