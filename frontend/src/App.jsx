import { useEffect, useState } from "react";
import LegacyApp from "./legacy/LegacyApp.jsx";
import DataBar from "./components/DataBar.jsx";
import DemoBar from "./components/DemoBar.jsx";
import StartScreen from "./components/StartScreen.jsx";
import AuthScreen from "./components/AuthScreen.jsx";
import VerifyScreen from "./components/VerifyScreen.jsx";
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

  if (backend)
    return (
      <>
        <LegacyApp />
        {demo ? <DemoBar /> : <DataBar backend={backend} apiReady={!!API_URL} account={account} notice={notice} onNotice={setNotice} />}
      </>
    );
  if (mode === "api" && account && account.loggedIn && account.needVerify && !err)
    return <VerifyScreen account={account} onDone={(r) => setAccount({ loggedIn: true, ...r })} />;
  if (mode === "api" && account && !account.loggedIn && !err)
    return <AuthScreen info={account} invite={invite} onDone={(r) => setAccount({ loggedIn: true, ...r })} />;
  return <StartScreen mode={mode} error={err} />;
}
