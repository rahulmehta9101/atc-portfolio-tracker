# ATC Portfolio Tracker: React version

## Quick start (backend included) / Jaldi shuru karein

```bash
npm install      # first time only / sirf pehli baar
npm run dev      # backend + app  → http://localhost:5173
# or / ya
npm start        # builds once, then one server → http://localhost:8787
```

- **Login:** koi bhi site kholkar apna account (email + password) bana sakta hai. Har user ko sirf apna portfolio dikhta hai. **Pehla account admin** banta hai (Kite login, doosron ka password reset).
- **Share (sirf dekhne ke liye):** neeche left apne naam wala button → **Share my portfolio** → saamne wale ka email → **Share**. Jo invite link milta hai wo unhe bhejein (WhatsApp/email). Wo link kholkar **usi email** se login/sign-up karte hain, aur fir aapka portfolio dekh sakte hain, badal nahi sakte. Kabhi bhi × dabakar share band kar sakte hain.
- **Data kahan save hota hai:** PostgreSQL (`.env` mein `DB_TYPE=postgres` aur `DATABASE_URL`), ya `DB_TYPE=file` par `backend/server-data/db.json`. Contract-note PDFs `backend/server-data/files/<user>/`. Har din poore data ki ek copy `backend/server-data/backups/` mein (last 30 din). Pehli baar PostgreSQL chalane par `db.json` ka data apne aap database mein copy ho jaata hai.
- **Email (Gmail):** `.env` mein `SMTP_*` set karein. Tab naye account ko email par aaya 6-digit code daalna hota hai, login page par **Forgot your password?** se user khud naya password bana sakta hai, aur share karne par invite email apne aap jaata hai.
- Email set nahi hai to: admin apna naam wala button → **Users on this server… → Reset password**. Admin khud bhool jaaye: server band karke `npm run users -- reset email@example.com`.
- **Day report email:** **More → Day report → Email this report automatically**: On karein, samay (India time), din (Mon–Fri ya roz) aur portfolio chunein, **Save**. Server tay samay par report bana kar login wale account ke email par bhej deta hai, browser band ho tab bhi. **Send now** se turant test karein. Iske liye email (SMTP) aur server par Chrome/Edge chahiye.
- **PDF passwords encrypted:** contract-note PDF ke passwords database, `db.json` aur backups mein AES-256 se encrypted rehte hain. Key `.env` ki `ATC_SECRET_KEY` hai (pehli baar apne aap banti hai). Iski ek copy sambhaal kar rakhein.
- **Live prices:** server khud har 15 second (market khula ho to) sabhi stocks, Nifty/Sensex aur USD/INR ke price laata hai. Browser tab khula na ho tab bhi. Naya trade daalte hi uska symbol apne aap dhoondha jaata hai aur 30 second ke andar uska live price aane lagta hai.
- Price source: **Yahoo Finance** (free, kisi account ki zaroorat nahi). **Real-time Kite prices aur F&O** ke liye `.env` mein `KITE_API_KEY` / `KITE_API_SECRET` daalein (Kite Connect app, developers.kite.trade). Fir neeche left **Server** button → **Log in to Kite** (roz ek baar).
- Pehle Local mode mein data daala tha? **Server** button → **Copy this browser's Local data to the server**.
- Settings: `.env` file (dekhein `.env.example`). Internet par chalana ho to HTTPS (Caddy/nginx/Cloudflare) zaroor lagayein aur `ATC_COOKIE_SECURE=on`, `ATC_PUBLIC_URL=https://aapki-site` set karein.

---


This is your ATC Portfolio Tracker as a React + Vite frontend. It doesn't need Claude or Firebase.
Every screen, calculation and import (MProfit, contract notes, corporate actions, reports, the Today's gain and loss shares table) runs on the same code as the Claude version.

There are two ways to keep the data:

| Mode | Where the data is kept | Who can open it |
|---|---|---|
| **Local** (default) | In this computer's browser (IndexedDB) | Only this computer and browser |
| **Server** | On your own server: PostgreSQL or backend/server-data/db.json | Each person logs in and sees their own portfolio, plus any shared with them (view only) |

---

## 1. Run it on your computer (Local mode)

**What you need:** Node.js 20 or newer (https://nodejs.org, the "LTS" version).

```bash
cd atc-react
npm install        # first time only
npm run dev        # opens at http://localhost:5173
```

## 2. Bring your data over from Claude

1. Open the tracker in Claude and go to **Tools**. Under **Full backup**, click **Download full backup**.
   You get one file, `atc-portfolio-backup-YYYY-MM-DD.json`. It holds portfolios, MProfit transactions, trades, contract notes and their PDFs, corporate actions, prices and settings. Contract-note passwords are not included.
2. In the React app, click the **Local** button at the bottom left, then **Import backup…**. Choose the file and click **Import**.

Use **Download backup (JSON)** in the same panel to take a backup at any time. In Local mode, clearing the browser's data deletes everything, so keep backups.

## 3. Use a server (open it from many computers, no Firebase)

The included server (`backend/simple-api.mjs`) is plain Node.js. It keeps the records in PostgreSQL (`DB_TYPE=postgres` and `DATABASE_URL` in `.env`; the tables are created on the first start) or, with `DB_TYPE=file`, in `backend/server-data/db.json`. PDFs go to `backend/server-data/files/<user id>/`.

```bash
cp .env.example .env     # then put your PostgreSQL password in DATABASE_URL
npm start                # builds once, then http://localhost:8787
```

- Open http://localhost:8787 and create an account. The first account is the admin and receives any data the server already had.
- Anyone else can create their own account; each person only sees their own portfolio. Set `ATC_SIGNUP=off` to stop new sign-ups.
- **Sharing:** the account button (bottom left, with your name) → **Share my portfolio** → their email. Send them the invite link. They open it and log in or sign up with that same email; then they can switch to your portfolio, view only. PDF passwords are never shown to viewers.
- Bring your data in with **Server → Import backup…** (it replaces the data of the portfolio you are logged in to).
- Accounts from the command line (stop the server first): `npm run users`, `npm run users -- reset EMAIL`, `npm run users -- admin EMAIL`.
- If the server can be reached from the internet, put HTTPS in front of it (for example Caddy or nginx), set `ATC_COOKIE_SECURE=on` and `ATC_PUBLIC_URL`, and back up the database and the `backend/server-data` folder.

To work on the app: `npm run dev` (server and Vite together, http://localhost:5173).

If your developer builds a different backend (Express, Django, Laravel, …), they only need to follow the calls described in **API.md**. Nothing in the React code changes.

---

## What works and what doesn't outside Claude

| Works | Doesn't work (needs Claude's connectors) |
|---|---|
| All portfolios, holdings, gain/loss, Analytics, Performance, Today's gain and loss shares | **Live prices from Kite**: prices stay at the last saved value |
| MProfit Excel/CSV import, contract-note PDF import, corporate actions | Kite symbol search and fresh chart data (saved chart data still shows) |
| Reports, Audit, Excel/PDF downloads, saved contract-note PDFs | **Ask AI** and web search; the Versions button of the Claude page |

Live Kite prices can be added later on your server, using Kite Connect. Keep the Kite API key and secret only on the server. **Never put the Zerodha API secret in the React code or in `.env`**: anything in the frontend can be read by anyone who opens the site.

---

## Project structure

```
frontend/                     Browser app (React + Vite)
  index.html                  Vite entry (fonts, icon)
  vite.config.js              Vite settings (proxies /api to the backend in dev)
  src/main.jsx, App.jsx       React start-up: picks Local or Server, then shows the tracker
  src/legacy/                 The tracker's screens (markup.html) and styles (legacy.css)
  src/platform/               Data layer: local.js (IndexedDB), api.js (REST, see API.md), cachedb.js, common.js
  src/components/             Start screen and the Data (Local/Server) panel
  public/legacy/app.js        The tracker's own code (calculations, imports, charts, reports)
  public/vendor/              Chart, Excel, PDF libraries (copied on npm install)
  scripts/split-legacy.py     Refreshes the tracker code from a Claude page
  dist/                       Build output (npm run build)
backend/                      Node.js server
  simple-api.mjs              The server (serves frontend/dist/ and /api)
  store/, market/             Database (PostgreSQL / file) and live prices (Yahoo / Kite)
  scripts/users.mjs           npm run users (accounts from the command line)
  server-data/                Data, PDFs and daily backups
scripts/                      dev, start, copy-vendor (run frontend and backend together)
.env, package.json            Shared settings and dependencies (one npm install at the root)
```

Commands:
- `npm run dev`: development
- `npm run build`: builds into `frontend/dist/`
- `npm run preview`: tests the build
- `npm start`: the simple server

To refresh the tracker code from a newer Claude page later, save the page as HTML and run `python3 frontend/scripts/split-legacy.py page.html`.

---

## Hindi summary

1. Node.js install karein. Folder mein `npm install` aur fir `npm run dev` chalayein. App http://localhost:5173 par khulega. Data isi computer ke browser mein rahega.
2. Data laane ke liye Claude wale tracker mein **Tools → Full backup → Download full backup** karein. Fir React app mein neeche left **Local → Import backup…** se wo file chunein.
3. Server mode: `.env` mein PostgreSQL ka password daalein (`DATABASE_URL`), fir `npm start`. App http://localhost:8787 par khulega. Har user apna account banata hai aur sirf apna portfolio dekhta hai; share kiya hua portfolio sirf dekh sakta hai.#   a t c - p o r t f o l i o - t r a c k e r  
 