import { Suspense, useEffect, useState } from "react";
import DataBar from "./components/DataBar.jsx";
import DemoBar from "./components/DemoBar.jsx";
import StartScreen from "./components/StartScreen.jsx";
import Skeleton from "./components/Skeleton.jsx";
import { useRoute } from "./routes/useRoute.js";
import { navigate, goBack, rememberReturn, peekReturn, takeReturn } from "./routes/router.js";
import { decide, sessionFrom } from "./routes/access.js";
import { href } from "./routes/match.js";
import { PAGES, TrackerPage, VerifyPage, NotFoundPage } from "./routes/pages.js";
import { chosenMode, installPlatform } from "./platform/index.js";
import { createLocal } from "./platform/local.js";
import { createApi, API_URL, getAuth, auth, pickPortfolio, readDemo, useDemoPortfolio } from "./platform/api.js";
import { createMarket, startWatchSync } from "./platform/market.js";

/* An invite link (?invite=…) is remembered for this tab until it has been used, so it still works
   after logging in, creating an account, or switching to the right account. */
const INVITE_KEY = "atc-invite";
function readInvite() {
  let t = new URLSearchParams(location.search).get("invite");
  if (t) {
    try { sessionStorage.setItem(INVITE_KEY, t); } catch (e) {}
    history.replaceState(null, "", location.pathname + location.hash);
  } else {
    try { t = sessionStorage.getItem(INVITE_KEY); } catch (e) {}
  }
  return t || "";
}
const forgetInvite = () => { try { sessionStorage.removeItem(INVITE_KEY); } catch (e) {} };

export default function App() {
  const [demo] = useState(() => !!API_URL && readDemo());   // "View demo": the sample portfolio, no account
  const mode = demo ? "api" : chosenMode(!!API_URL);
  const [invite] = useState(readInvite);
  const [account, setAccount] = useState(null); // server mode: {loggedIn, user, portfolios, …}
  const [backend, setBackend] = useState(null);
  const [notice, setNotice] = useState("");
  const [err, setErr] = useState("");
  const loc = useRoute();

  /* Which page the address asks for, and may this visitor see it? (routes/access.js)
     Known once we know whether someone is logged in. */
  const known = mode !== "api" || demo || account !== null;
  const decision = known ? decide(loc.path, sessionFrom({ mode, demo, account }), peekReturn()) : null;
  const redirectTo = decision && decision.type === "redirect" ? decision.to : null;
  useEffect(() => {   // old addresses, logged-out visitors to the login page, logged-in users away from it
    if (!redirectTo) return;
    if (decision.remember) rememberReturn(decision.remember);   // come back here after logging in
    else if (redirectTo === peekReturn()) takeReturn();
    navigate(redirectTo, { replace: true });
  }, [redirectTo]); // eslint-disable-line react-hooks/exhaustive-deps
  // the profile menu and the Account panel open the admin page
  useEffect(() => {
    const onPf = e => { if (e.detail === "admin") navigate(href("admin")); };
    addEventListener("atc-pf", onPf);
    return () => removeEventListener("atc-pf", onPf);
  }, []);

  // server mode: who is logged in?
  useEffect(() => {
    if (mode !== "api" || demo) return;
    getAuth().then(setAccount).catch((e) => setErr(String((e && e.message) || e)));
  }, [mode]);

  // open the data once logged in (or right away in Local mode)
  useEffect(() => {
    if (mode === "api" && !demo && !(account && account.loggedIn && !account.needVerify)) return;
    let live = true;
    (async () => {
      if (demo) useDemoPortfolio();
      else if (mode === "api") {
        let a = account;
        if (invite) {
          try {
            const r = await auth.acceptInvite(invite);
            forgetInvite();
            a = { loggedIn: true, ...r };
            if (r.ownerId !== r.user.id) {
              try { localStorage.setItem("atc-portfolio", r.ownerId); } catch (e) {}
              const p = r.portfolios.find((x) => x.ownerId === r.ownerId);
              setNotice(`You can now view ${p ? `${p.name || p.email}’s` : "the shared"} portfolio (view only). Switch portfolios from the account button.`);
            }
          } catch (e) {
            if (e.status !== 403) forgetInvite(); // wrong account: kept, so it works after logging in with the right email
            setNotice(e.message || "The invite link could not be used.");
          }
          if (live) setAccount(a);
        }
        pickPortfolio(a);
      }
      const [b, market] = await Promise.all([mode === "api" ? createApi() : createLocal(), createMarket()]);
      if (!live) return;
      installPlatform(b, market);
      if (market && b.mode === "api" && b.canManage) startWatchSync();
      setBackend(b);
    })().catch((e) => live && setErr(String((e && e.message) || e)));
    return () => { live = false; };
  }, [mode, account && account.loggedIn && !account.needVerify]); // eslint-disable-line react-hooks/exhaustive-deps

  const notFound = decision && (decision.type === "notFound" || (loc.miss && loc.miss === loc.path));
  const routed = decision && decision.type === "render" ? decision : null;
  const back = history.state && Object.hasOwn(history.state, "atcFrom") ? () => goBack() : null;
  const loggedOut = mode === "api" && !demo && account && !account.loggedIn && !err;

  if (loggedOut) {
    if (notFound) return <Suspense fallback={null}><NotFoundPage path={loc.path} homeLabel="Go to the login page" onHome={() => navigate(href("login"), { replace: true })} onBack={back} /></Suspense>;
    if (!routed) return null;   // on the way to the login page
    const Page = PAGES[routed.route.page];
    return <Suspense fallback={null}><Page info={account} invite={invite} onDone={(r) => setAccount({ loggedIn: true, ...r })} /></Suspense>;
  }
  if (mode === "api" && account && account.loggedIn && account.needVerify && !err)
    return <Suspense fallback={null}><VerifyPage account={account} onDone={(r) => setAccount({ loggedIn: true, ...r })} /></Suspense>;
  if (backend) {
    // a shell page (admin) is drawn over the tracker, which stays loaded underneath
    const ShellPage = routed && routed.route.owner === "shell" ? PAGES[routed.route.page] : null;
    return (
      <>
        <Suspense fallback={<Skeleton />}><TrackerPage /></Suspense>
        {demo ? <DemoBar /> : <DataBar backend={backend} apiReady={!!API_URL} account={account} notice={notice} onNotice={setNotice} />}
        <Suspense fallback={null}>
          {ShellPage && !notFound && <ShellPage account={account} params={routed.params} onClose={() => goBack()} />}
          {notFound && <NotFoundPage path={loc.path} homeLabel="Go to the dashboard" onHome={() => navigate(href("home"), { replace: true })} onBack={back} />}
        </Suspense>
      </>
    );
  }
  return <StartScreen mode={mode} error={err} />;
}
