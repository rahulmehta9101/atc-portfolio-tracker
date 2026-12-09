/* Tests for the route table, address matching and access rules: npm run test:routes */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES } from './routeTable.js';
import { resolve, match, pathOf, href, pathForView, trackerPages, pathFromHash } from './match.js';
import { decide, sessionFrom } from './access.js';

const guest = sessionFrom({ mode: 'api', demo: false, account: { loggedIn: false } });
const user = sessionFrom({ mode: 'api', demo: false, account: { loggedIn: true, user: { id: 'u1', isAdmin: false } } });
const admin = sessionFrom({ mode: 'api', demo: false, account: { loggedIn: true, user: { id: 'u0', isAdmin: true } } });
const local = sessionFrom({ mode: 'local', demo: false, account: null });
const demo = sessionFrom({ mode: 'api', demo: true, account: null });

test('every route has a unique name and address, and builds back to itself', () => {
  for (const r of ROUTES) {
    const params = Object.fromEntries(r.path.split('/').filter(p => p.startsWith(':')).map(p => [p.slice(1), 'x y/z']));
    const p = pathOf(r.name, params);
    const m = match(p);
    assert.equal(m && m.route.name, r.name, `${r.name} → ${p}`);
    assert.deepEqual(m.params, params);
  }
});

test('addresses with "#"', () => {
  assert.equal(pathFromHash('#portfolio/abc/'), 'portfolio/abc');
  assert.equal(pathFromHash('#/analytics'), 'analytics');
  assert.equal(pathFromHash(''), '');
  assert.equal(href('portfolio', { id: 'family office' }), '#portfolio/family%20office');
  assert.equal(href('stock', { type: 'stocks', key: 'M&M' }), '#stock/stocks/M%26M');
});

test('dynamic routes', () => {
  assert.deepEqual(resolve('portfolio/tools').params, { id: 'tools' });   // a portfolio called "Tools" no longer clashes with the Tools page
  assert.equal(resolve('tools').route.name, 'tools');
  assert.deepEqual(resolve('stock/stocks/RELIANCE').params, { type: 'stocks', key: 'RELIANCE' });
  assert.deepEqual(resolve('admin/users/ab12').params, { id: 'ab12' });
});

test('old addresses redirect to the one current address', () => {
  assert.deepEqual(resolve(''), { kind: 'redirect', to: 'all' });
  assert.deepEqual(resolve('analysis'), { kind: 'redirect', to: 'analytics' });
  assert.deepEqual(resolve('demo-portfolio'), { kind: 'redirect', to: 'portfolio/demo-portfolio' });
});

test('unknown addresses are Not Found', () => {
  for (const p of ['no/such/page', 'portfolio', 'portfolio/a/b', 'admin/users', 'stock/stocks', 'Bad Name!', 'portfolio/%E0%A4%A'])
    assert.equal(resolve(p).kind, 'notFound', p);
});

test('tracker page list and addresses of tracker pages', () => {
  assert.deepEqual(trackerPages(), ['all', 'import', 'analytics', 'reports', 'audit', 'tools', 'daytrades', 'dayreport', 'performance', 'slbm', 'help']);
  assert.equal(pathForView('analytics'), 'analytics');
  assert.equal(pathForView('all'), 'all');
  assert.equal(pathForView('family'), 'portfolio/family');
  assert.equal(pathForView('help'), 'help');
});

test('logged-out visitors: private pages go to the login page, remembering where they were going', () => {
  assert.deepEqual(decide('analytics', guest), { type: 'redirect', to: 'login', remember: 'analytics' });
  assert.deepEqual(decide('portfolio/x', guest), { type: 'redirect', to: 'login', remember: 'portfolio/x' });
  assert.deepEqual(decide('admin', guest), { type: 'redirect', to: 'login', remember: 'admin' });
  assert.equal(decide('login', guest).type, 'render');
  assert.equal(decide('features', guest).type, 'render');
  assert.equal(decide('benefits', guest).type, 'render');
  assert.equal(decide('no/such', guest).type, 'notFound');
});

test('logged-in users: away from the login page, back to where they were going', () => {
  assert.deepEqual(decide('login', user), { type: 'redirect', to: 'all' });
  assert.deepEqual(decide('login', user, 'analytics'), { type: 'redirect', to: 'analytics' });
  assert.deepEqual(decide('login', user, 'admin'), { type: 'redirect', to: 'all' });        // not allowed there: home instead
  assert.deepEqual(decide('login', user, 'no/such'), { type: 'redirect', to: 'all' });
  assert.equal(decide('analytics', user).type, 'render');
  assert.equal(decide('stock/stocks/TCS', user).type, 'render');
});

test('roles: the admin pages exist only for the admin', () => {
  assert.equal(decide('admin', user).type, 'notFound');
  assert.equal(decide('admin/users/u1', user).type, 'notFound');
  assert.equal(decide('admin', admin).type, 'render');
  assert.equal(decide('admin/users/u1', admin).route.name, 'adminUser');
});

test('Local mode and the demo have no login', () => {
  for (const s of [local, demo]) {
    assert.equal(decide('analytics', s).type, 'render');
    assert.deepEqual(decide('login', s), { type: 'redirect', to: 'all' });
    assert.equal(decide('admin', s).type, 'notFound');
  }
});
