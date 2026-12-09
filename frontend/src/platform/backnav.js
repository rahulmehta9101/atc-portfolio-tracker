/* Browser Back button support.
   - go(hash, replace, state): moving to another page adds a history entry, so Back returns to the previous page
     instead of leaving the site.
   - open(close) / close(close): a popup (drawer, side panel, menu) adds a history entry while it is open,
     so Back closes the popup first. When the popup is closed by its own button, that entry is taken
     back out again, so the next Back still goes to the previous page.
   Exposed as window.ATCNav so the tracker's own script (public/legacy/app.js) can use it too. */

const layers = [];      // close functions of the popups that are open, oldest first
let skipping = 0;       // our own history.back() calls still to arrive as popstate
const waiting = [];     // history changes held back until those have arrived

function whenSettled(fn) { if (skipping) waiting.push(fn); else fn(); }

/* state: kept with the history entry (the router notes where the user came from, to know whether Back stays in the app) */
function go(hash, replace, state = null) {
  whenSettled(() => {
    if (location.hash === hash) return;
    const url = location.pathname + location.search + hash;
    try { replace ? history.replaceState(state, '', url) : history.pushState(state, '', url); }
    catch (e) { location.hash = hash; }
  });
}

function open(close) {
  if (layers.includes(close)) return;
  layers.push(close);
  whenSettled(() => { try { history.pushState({ atcLayer: true }, '', location.href); } catch (e) {} });
}

function close(close) {
  const i = layers.indexOf(close);
  if (i < 0) return;                 // already closed by the Back button
  layers.splice(i, 1);
  skipping++;
  history.back();                    // take this popup's history entry out again
}

addEventListener('popstate', e => {
  if (skipping) {                    // our own history.back(): nothing to do
    skipping--;
    e.stopImmediatePropagation();
    if (!skipping) waiting.splice(0).forEach(f => f());
    return;
  }
  if (layers.length) {               // Back while a popup is open: close it, stay on the page
    e.stopImmediatePropagation();
    const fn = layers.pop();
    try { fn(); } catch (err) { console.error(err); }
  }
}, true);

const ATCNav = { go, open, close };
window.ATCNav = ATCNav;
export default ATCNav;
