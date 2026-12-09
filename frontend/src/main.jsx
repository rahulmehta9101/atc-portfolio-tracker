import { createRoot } from "react-dom/client";
import "./legacy/legacy.css";
import "./shell.css";
import "./platform/backnav.js";   // browser Back button: previous page / closes popups (before the tracker script loads)
import "./routes/router.js";        // the app's addresses (routes/routeTable.js); the tracker script uses it as window.ATCRouter
import App from "./App.jsx";

// the saved light/dark choice, before anything is drawn (the skeleton screen uses it too; the tracker script sets it again)
try { const t = localStorage.getItem("rdv-theme"); if (t === "dark" || t === "light") document.documentElement.dataset.theme = t; } catch (e) {}

// No <StrictMode>: the tracker script must run exactly once per page load.
createRoot(document.getElementById("root")).render(<App />);

// Offline page: the browser keeps a copy of the "Page not found" page and shows it when there is no internet (public/sw.js).
// Built site only (npm start); browsers allow it on https:// and on localhost.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  addEventListener("load", () => { navigator.serviceWorker.register("/sw.js").catch(() => {}); });
}
