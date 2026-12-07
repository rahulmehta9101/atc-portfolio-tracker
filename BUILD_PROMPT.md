# Build prompt: ATC Portfolio Tracker as a full-stack app (Vite + React + Node + SQL)

Copy everything below the line into your AI coding tool (Claude Code, Cursor, etc.). Also attach or open this folder, `atc-react`, and put it inside the new project as `reference/`.

---

You are a senior full-stack JavaScript engineer. Build **ATC Portfolio Tracker**, a private portfolio tracker for an Indian family office.

The family has about 19 accounts: family members, plus separate broker accounts such as "Amit Jain · Emkay". Holdings cover stocks, mutual funds, private equity, AIFs, PPF/EPF and fixed deposits, plus MTF (margin trading) positions and F&O. Amounts run to hundreds of crores, so **every number must be exact**.

A working version already exists. Use it as the source of truth for screens, wording, calculations and file formats.

## 0. The reference code (read it first)

The folder `reference/` holds the current tracker:

- `reference/public/legacy/app.js`: all business logic, about 660 KB of plain JavaScript. This covers holdings maths, MProfit import, contract-note PDF parsing, corporate actions, MTF interest, F&O positions, reports, Day trades Excel, Day report HTML, and Indian number formatting.
- `reference/src/legacy/markup.html` and `reference/src/legacy/legacy.css`: the screens and the visual design (colours, fonts, layout, dark mode).
- `reference/src/platform/*`: the small data layer the old page used. Its record paths, such as `trades/{id}`, `mptx/{id}` and `contracts/{id}`, show you the data shapes.
- `reference/API.md`, `reference/README.md`: notes.

**Rules for using it:**

- Port behaviour faithfully. When unsure what a screen or number should do, find the function in `app.js` and copy its logic. Useful entry points include `positions`, `totals`, `mtfData`, `fnoData`, `moverRows`, `dtAll`, `dtDaySheet`, `drHtml`, `renderSummary`, `renderPerf`, `matchStockFor`, `ISIN_FIXED` and `NAME_FIX`.
- Do **not** copy the old structure (one giant file, `innerHTML` strings, `window.claude`). Rewrite it as clean React components plus pure calculation modules.
- Keep the look: same colour tokens, fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono), light and dark theme, and mobile layout with a bottom nav and a "More" sheet.

## 1. Tech stack (use exactly this)

| Part | Choice |
|---|---|
| Language | JavaScript only (ES modules), no TypeScript |
| Frontend | Vite + React 18, React Router, TanStack Query for server data, Axios. Charts: Recharts, plus lightweight-charts for the day candles. Excel: xlsx-js-style. PDF reading: pdfjs-dist |
| Backend | Node.js 20 + Express |
| Database | **PostgreSQL 16** through **Prisma ORM** (JS client). All money in `Decimal(18,4)`, quantities in `Decimal(18,6)`, never floats in the database |
| Auth | **bcrypt** for password hashing (cost 12), **JWT** access tokens, refresh tokens stored **hashed** (SHA-256) in the database |
| Email | **Nodemailer over SMTP** on the backend (see section 5). Not EmailJS |
| Live prices | **Zerodha Kite Connect** (WebSocket ticker) on the backend, pushed to the browser with **Socket.IO** (see section 6) |
| Jobs | node-cron (daily price close, daily Day report email) |
| Validation and security | zod, helmet, cors, express-rate-limit, cookie-parser |
| Shared code | an npm-workspaces package `shared/` with pure calculation and formatting functions, used by both frontend and backend |

## 2. Folder structure

```
atc-portfolio/
├─ package.json              # npm workspaces: frontend, backend, shared; scripts: dev (runs both), build, lint
├─ .env.example              # documents every variable (no real secrets)
├─ README.md                 # setup steps in English and Hinglish
├─ reference/                # the old tracker (read-only, do not import from it)
├─ shared/
│  ├─ package.json
│  └─ src/
│     ├─ format.js           # ₹ en-IN formatting: money, price, pct, signed, qty, dates (port from app.js)
│     ├─ calc/
│     │  ├─ holdings.js      # positions(), totals(), byType(), day P/L, invested, avg price
│     │  ├─ corporateActions.js
│     │  ├─ mtf.js           # mtfData(): funded amount, interest per day, P/L after interest
│     │  ├─ fno.js           # fnoData(): FIFO lots, long/short, expiry settlement, realized/unrealized
│     │  ├─ movers.js        # gainers / losers / unchanged, top 5
│     │  └─ charges.js       # GST 18% on brokerage, STT rules, other levies (Day trades Excel)
│     └─ index.js
├─ frontend/
│  ├─ package.json
│  ├─ vite.config.js         # dev proxy, see section 3
│  ├─ index.html
│  └─ src/
│     ├─ main.jsx, App.jsx, routes.jsx
│     ├─ api/client.js       # axios instance, attaches access token, auto refresh on 401
│     ├─ api/*.js            # one file per resource (auth, portfolios, holdings, imports, reports…)
│     ├─ context/AuthContext.jsx, ThemeContext.jsx
│     ├─ hooks/useLivePrices.js  # Socket.IO subscription
│     ├─ components/
│     │  ├─ layout/ Sidebar, TopNav, MoreMenu (dropdown), MobileNav, MoreSheet, IndexTape
│     │  ├─ summary/ SummaryCards, MtfFnoCard, StickySummary, GainLossSharesTable
│     │  ├─ holdings/ AssetTabs, HoldingsTable, PortfolioBreakdownRow, TotalsRow
│     │  ├─ charts/ DayCandles, BarChartPL
│     │  └─ ui/ Button, Select, DateInput, Dialog, Toast, Table, Spinner
│     ├─ pages/
│     │  ├─ auth/ Login, VerifyCode, ForgotPassword, ResetPassword, AcceptInvite
│     │  ├─ Holdings.jsx (home), Analytics.jsx, Import.jsx, Reports.jsx, Audit.jsx, Tools.jsx
│     │  ├─ DayTrades.jsx, DayReport.jsx, Help.jsx
│     │  └─ settings/ Users.jsx, Profile.jsx, KiteConnect.jsx, EmailSettings.jsx
│     └─ styles/ tokens.css, base.css (ported from reference/src/legacy/legacy.css)
└─ backend/
   ├─ package.json
   ├─ prisma/ schema.prisma, migrations/, seed.js
   ├─ scripts/ import-backup.js     # loads the old tracker's backup JSON into SQL (section 9)
   └─ src/
      ├─ server.js            # http server + Socket.IO
      ├─ app.js               # express app, middleware, routes
      ├─ config/env.js        # reads and validates .env with zod; fails fast if missing
      ├─ db/prisma.js
      ├─ middleware/ auth.js (verify JWT), requireRole.js, validate.js, rateLimit.js, errorHandler.js
      ├─ routes/ auth, users, portfolios, holdings, transactions, imports, contractNotes,
      │          corporateActions, mtf, fno, prices, indices, analytics, reports, dayTrades,
      │          dayReport, audit, valuations, backup, support
      ├─ controllers/ (one per route file)
      ├─ services/
      │  ├─ auth/ passwords.js (bcrypt), tokens.js (JWT + refresh rotation), otp.js
      │  ├─ mail/ mailer.js (Nodemailer), templates/ (login code, reset, invite, day report)
      │  ├─ prices/ provider.js (interface), kite.js, upstox.js (optional), cache.js, snapshot.js
      │  ├─ imports/ mprofit.js, contractNotes/ index.js, emkay.js, hdfc.js, zerodha.js …
      │  ├─ reports/ tradeHistory.js, capitalGains.js, pnl.js, dividends.js
      │  ├─ excel/ dayTradesWorkbook.js, reportWorkbook.js
      │  └─ dayReport/ buildHtml.js (email-safe HTML), send.js
      ├─ jobs/ priceClose.cron.js, dayReport.cron.js
      ├─ sockets/ prices.socket.js
      └─ utils/ crypto.js (AES-256-GCM for stored PDF passwords), logger.js
```

## 3. Ports and proxy

- Backend on `http://localhost:5000`, with every route under `/api` and Socket.IO at `/socket.io`.
- Frontend (Vite) on `http://localhost:5173`. In `frontend/vite.config.js`:

```js
server: {
  port: 5173,
  proxy: {
    '/api':       { target: 'http://localhost:5000', changeOrigin: true },
    '/socket.io': { target: 'http://localhost:5000', ws: true },
  },
}
```

- The frontend always calls relative URLs (`/api/...`), so there are no CORS problems in development. In production, Nginx serves `frontend/dist` and proxies `/api` and `/socket.io` to the backend (including WebSocket upgrade headers). Put a sample `deploy/nginx.conf` in the repo.
- Cookies: `httpOnly`, `secure` in production, `sameSite: 'strict'`, path `/api/auth` for the refresh cookie.

## 4. Login and security (bcrypt + JWT + hashing)

**Users and roles**

- `owner`: everything, including users, Kite login, email settings and deletes.
- `editor`: can import and change data.
- `viewer`: read only.

The first owner is created by `npm run seed` from `.env` (`OWNER_EMAIL`, `OWNER_NAME`); they set a password through an emailed link. Owners invite others by email. The invite link is single-use and expires in 48 h.

**Passwords**

- `bcrypt.hash(password, 12)`.
- At least 10 characters; reject the 1,000 most common passwords.
- Never log or return a password or a hash.

**Login flow (email + password, then a 6-digit email code)**

1. `POST /api/auth/login {email, password}`.
   - Compare with `bcrypt.compare`.
   - If it matches, create a 6-digit code. Store only its SHA-256 hash, expiry 10 min, max 5 attempts.
   - Email the code and return `{ challengeId }`.
2. `POST /api/auth/verify {challengeId, code}`. Returns a **JWT access token** (15 min, in the response body, kept in memory on the client) and sets a **refresh token** cookie (random 64 bytes, 7 days; the database stores only its SHA-256 hash).
3. `POST /api/auth/refresh`:
   - Rotates the refresh token: old one revoked, new one issued.
   - If a revoked token is reused, revoke the whole family and force a new login.
4. `POST /api/auth/logout`: revokes the refresh token.

**Other auth flows**

- "Login with email code only" (passwordless) as an option on the login page: `POST /api/auth/email-code` uses the same OTP table.
- Forgot or reset password: an emailed link with a random token, stored hashed, valid 30 min, single use. After a reset, revoke all refresh tokens.

**Other protections**

- Rate limits: login, verify and forgot-password are limited to 5 requests per 15 min per IP and per email.
- Same error message for "no such user" and "wrong password".
- helmet, strict CORS (the frontend origin only), and zod validation on every body and query.
- Every write records `createdBy` / `updatedBy` and goes into an `AuditLog` table (who, what, when, before/after summary).
- Contract-note PDF passwords are encrypted with AES-256-GCM using `DATA_ENC_KEY` from `.env`; only owners can read them.
- **Secrets live only in `backend/.env`:** JWT secrets, SMTP password, Kite API key and secret, and the encryption key. Nothing secret goes in the frontend or in any `VITE_` variable.

## 5. Email: use Nodemailer + SMTP (not EmailJS)

Decision: **Nodemailer with an SMTP server, sent from the backend.**

Why not EmailJS:
- EmailJS sends from the browser with a public key, so anyone can trigger sends and read the template setup.
- A login code must be created, hashed and checked on the server. EmailJS cannot do that safely.
- It also cannot send the scheduled daily report.

Setup:
- SMTP settings come from `.env`: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`.
- Document three choices in the README:
  1. Gmail / Google Workspace with an **App Password** (`smtp.gmail.com`, port 465). Easiest to start.
  2. Zoho Mail SMTP.
  3. Brevo or Amazon SES for higher volume.
- Emails sent: login code, password reset, user invite, Day report (manual "Send now" plus a scheduled send), and support messages to `SUPPORT_EMAIL`.
- Templates are simple HTML with inline styles, plus a plain-text part.
- Write a `npm run mail:test` script that sends a test email.

## 6. Live share prices: Zerodha Kite Connect on the backend

Decision: **Kite Connect (paid "Connect" plan, ₹500 per month per API key, which includes live WebSocket data and historical candles).** The family already trades through Zerodha and the old tracker used Kite.

Backend `services/prices/kite.js`:
- Uses the official `kiteconnect` npm package (`KiteConnect` + `KiteTicker`).
- **Daily login:** a Kite access token expires every morning, so the owner presses "Connect Kite" in Settings.
  - The backend redirects to the Kite login.
  - The Kite redirect URL is `/api/kite/callback`, which exchanges `request_token` for `access_token` using the API secret.
  - The token is stored encrypted, with its expiry.
  - Show a clear banner "Live prices off: connect Kite" when the token is missing or expired.
- Subscribe the ticker (mode `quote`) to every instrument the family holds, plus the selected indices. Map ISIN/symbol to `instrument_token` using the Kite instruments dump, refreshed daily at 8:30 AM IST and cached in the `Instrument` table.
- Keep the latest `{ltp, prevClose, change, at}` in memory. Broadcast changes to logged-in browsers over Socket.IO, throttled to at most one batch per second. Save a snapshot to `LivePrice` every 60 s.
- At 3:35 PM IST on trading days (`jobs/priceClose.cron.js`), write the day's closing prices to `PriceClose` for history and charts.
- F&O: subscribe to open contracts (NFO/BFO) the same way.
- Historical candles for charts come from Kite historical data, cached in the database.

Fallbacks:
- `provider.js` defines one interface: `connect()`, `subscribe(ids)`, `onTick(cb)` and `quote(ids)`.
- `upstox.js` is an optional second provider. Upstox market data and WebSocket are free with an Upstox account. It is selected by `PRICE_PROVIDER=kite|upstox`.
- With no live provider, the app uses the last saved prices and shows "Prices as of {time}".

Notes:
- Kite data is for the family's own use, behind login. Do not make prices public.
- The Kite API secret stays in `backend/.env` only.

## 7. SQL data model (Prisma, PostgreSQL)

Design these tables. Use `cuid()` ids, `createdAt` / `updatedAt` everywhere, and add indexes on foreign keys and dates.

**Users and login**
- `User` (email unique, name, passwordHash, role, isActive, lastLoginAt)
- `RefreshToken` (userId, tokenHash, familyId, expiresAt, revokedAt, userAgent, ip)
- `EmailOtp` (email, purpose: LOGIN|EMAIL_LOGIN, codeHash, expiresAt, attempts, usedAt)
- `PasswordReset` (userId, tokenHash, expiresAt, usedAt)
- `Invite` (email, role, tokenHash, expiresAt, acceptedAt)

**Accounts and securities**
- `Portfolio`: one per family account (name, owner person, broker, colour, sortOrder)
- `Security` (assetType: STOCK|MF|PE|AIF|PPF_EPF|FD|FNO, isin, nseSymbol, bseCode, name, sector, marketCapBucket, kiteToken)
- `NameAlias` (wrongName → securityId; e.g. "Ptc Industires" → PTC Industries)
- `IsinOverride` (e.g. `INE155A01022` → Tata Motors Passenger Vehicles, `INE1TAE01010` → Tata Motors, `INE596F01018` → PTC Industries)

**Holdings and trades**
- `HoldingSnapshot`: from MProfit Portfolio Summary (portfolioId, securityId, qty, avgPrice, invested, asOf, importId)
- `Transaction` (portfolioId, securityId, date, type BUY|SELL|BONUS|SPLIT|DIVIDEND|DEMERGER_IN|DEMERGER_OUT|…, qty, price (net), tradePrice (wap), grossAmount, brokerage, otherCharges, netAmount, broker, contractNoteId, source MPROFIT|CONTRACT_NOTE|MANUAL|UPLOAD, isMtf, externalId unique for dedupe)
- `ContractNote` (portfolioId, broker, cnNo, tradeDate, fileId, totals JSON, parsedAt)
- `ContractNotePassword` (broker/portfolio, encrypted password)
- `StoredFile` (PDF bytes on disk or S3, sha256, mime, size)
- `FnoTrade` (portfolioId, contractNoteId, contractId, underlying, kind FUT|CE|PE, strike, expiry, side, qty, price, wap, gross, brokerage, charges, amount, kiteSymbol)

**Corporate actions, MTF, prices**
- `CorporateAction` (securityId, type, exDate, ratio/amount, status SUGGESTED|APPLIED|IGNORED, source)
- `MtfSetting` (portfolioId nullable for default, interestRatePct, marginPct)
- `MtfLot` (portfolioId, securityId, date, qty, price, broker, status OPEN|SOLD, sellDate, sellPrice)
- `Instrument` (Kite dump cache), `LivePrice` (securityId, ltp, prevClose, at), `PriceClose` (securityId, date, close)
- `IndexSelection`, `CandleCache`

**Other**
- `Valuation` (manual values for PE/AIF/FD/PPF with date)
- `Audit` (broker statement upload and the comparison result)
- `ImportJob` (type, file, status, counts, errors)
- `AuditLog`, `SupportMessage`, `Setting` (key/value JSON)

Every calculation reads from these tables through `shared/src/calc`. Put the heavy totals on the backend (`GET /api/holdings?portfolio=all|{id}` returns positions and totals). The frontend only formats and draws, and merges in live prices from Socket.IO for the day-change columns.

## 8. Screens and features (match the reference)

**Layout**
- Left sidebar: "Combined" plus the 19 portfolios with value and % gain.
- Top bar: Import, Analytics, a **More ▾** dropdown (Reports, Audit, Tools, Day trades, Day report, Help), the "Prices as of" stamp, Support, Versions (optional) and the Dark/Light toggle.
- Index ticker tape under the top bar: the user chooses which indices to show and can drag it.
- Phone: bottom nav (Holdings, Analytics, Reports, Audit, More) and a More sheet.

**Holdings (home)**
- Summary cards:
  1. Big current value.
  2. Total investment, with Current value underneath.
  3. "MTF & F&O gain / loss": MTF lines Total, Day, Interest; F&O lines Total, Day. Clicking a line opens that tab.
  4. Day's gain/loss with ▲ green / ▼ red counts.
  5. Total gain/loss.
- A compact sticky summary bar appears on scroll.
- Asset tabs: All investments, Stocks, MF, PE, AIF, PPF/EPF, FD, MTF, F&O.
- Stocks table columns, in this order: Stock, Qty, Avg. buy price, Current price, Day's gain / loss, Total gain / loss, Total investment, Current value. Click a row to see the per-portfolio breakdown. There is a sortable total row, and a floating total row while scrolling.
- "Today's gain and loss shares" table (All investments only):
  - Rows: Gain, Loss, Unchanged, each showing count, share of shares, day's gain/loss and value.
  - Clicking Gain or Loss expands the list of those stocks **directly under that row**: price, previous close, change %, qty, day's P/L, value, and how many portfolios hold it.
  - Each stock is counted once across portfolios.

**Analytics**
- Day-wise candles coloured by that day's portfolio profit (green) or loss (red), with no value labels.
- Performance tables by **sector** and by **market cap**, with ranges: month, financial year, custom dates and all time, plus an asset-type filter.

**Import**
- MProfit Excel/CSV (Portfolio Summary and transactions).
- Contract-note PDFs from Emkay, HDFC Securities, Zerodha and others:
  - Password-protected; remember passwords per broker or account.
  - Preview before saving and detect duplicates.
  - Split brokerage and other charges per trade the way `app.js` does.
- ISIN to security matching with `IsinOverride` and `NameAlias`.
- Do not import the same contract note twice: unique on broker + cnNo + portfolio.

**Corporate actions**
- Suggestions (split, bonus, dividend, demerger) with apply or ignore.
- Corporate actions adjust qty and average price in the calculations.

**MTF**
- Settings per portfolio and a default (rate %, margin %).
- Funded amount = invested × (1 − margin).
- Interest accrues daily on the funded amount.
- P/L after interest, open and closed lots, and lot add, edit and sell.

**F&O**
- Built from contract-note F&O trades with FIFO lots.
- Long or short positions, average price and live price.
- Day P/L, unrealized and realized P/L, and settlement at expiry.

**Reports**
- Trade history, capital gains (short and long term), P&L and dividends, each for a period and a portfolio.
- Excel export.

**Audit**
- Upload a broker holdings statement and compare it with the tracker per security: missing, extra and quantity mismatch.

**Tools**
- Kite connection status and "Connect Kite".
- Symbol mapping.
- Manual valuations.
- **Full backup download (JSON)** and restore (owner only).

**Day trades**
- Pick a date with ‹ Previous / Next ›, a date box and "recent trading days" chips with counts.
- Summary tiles: trades, accounts, bought, sold, net.
- One block per account listing every buy and sell: stock or contract, Buy/Sell, qty, price, amount, brokerage and charges, contract note number or source.
- **Combined Excel download** for "This day" or "Choose dates" (one sheet per day). It must use exactly this layout:
  - For each account: the account name in capitals, bold, in a box across columns A–C.
  - Then a bold, wrapped, bordered heading row: Security Description | Quantity Bought for you | Quantity Sold for you | Total gross (Rs.) | Average rate (Rs.) | Brokerage (Total) | Brokerage % | GST on Brokerage (Rs.) | Total Security Transaction Tax (Rs.) | Other Statutory Levies (Rs.) | Net Amount (Rs.) | AVG PRICE.
  - Then one row per security, buys first, then sells.
  - Then the account's net (buys minus sells) in bold under Net Amount, followed by a blank row.
  - At the end of the sheet: TOTAL BUY and TOTAL SELL.
  - GST on brokerage = 18% of brokerage.
  - STT = 0.1% of gross for delivery trades. If the same stock was bought and sold the same day: 0 on the buy and 0.025% on the sell.
  - Other statutory levies = the rest of the charges. Net amount and AVG PRICE = net ÷ qty.

**Day report** (sections in this order; every section heading is a tinted bar with its own colour)
1. Header with the date, scope and "prices as of".
2. Headline sentence.
3. KPI cards: current value, day's gain/loss, total gain/loss, total investment.
4. "With F&O added, today's total is…"
5. Gainers/losers bar.
6. Market today: portfolio vs Nifty 50, Sensex and the other selected indices.
7. Top 5 gainers.
8. Top 5 losers.
9. By asset type.
10. MTF & F&O summary.
11. **MTF report grouped by account**, with a heading per account, its positions, an account total with "after interest", then an all-accounts total.
12. F&O report.
13. Day's gain / loss by account bar chart.
14. Portfolio by account table.

Day report actions:
- Built as email-safe HTML (tables and inline styles only, bars made of table cells), so it can be pasted into Gmail and look the same.
- "Copy for email", "Download .html", **"Send now"** (to a list of recipients saved in Settings), and a **scheduled daily send** (default 4:15 PM IST on trading days, owner can change or turn off).

**Help**
- What each number means.

**Settings**
- Users and roles: invite, change role, deactivate.
- Profile: change password, sign out of all devices.
- Kite.
- Email recipients.
- Theme.

**Formatting everywhere**
- Indian grouping (₹1,23,45,678), with whole rupees for amounts and 2 decimals for prices.
- Signed values with a real minus "−".
- Gains green, losses red, and ▲ / ▼ arrows.
- Dates like "27 Nov 2026".
- Port `money`, `price`, `pct`, `signed`, `fmtDate` and `fmtD` from `app.js` into `shared/src/format.js`.

## 9. Moving the existing data in

The old tracker can download a **full backup JSON** (Tools → Full backup). Its format is `{format:'atc-portfolio-backup', version:1, docs:{'collection/id': data}, blobs:{id:{type,b64}}}`, with collections `portfolios`, `mptx`, `trades`, `contracts`, `corpactions`, `corpsuggest`, `meta`, `live`, `pxclose`, `chartcache`, `valuations` and `audits`.

Write `backend/scripts/import-backup.js`:
- Usage: `npm run import:backup -- path/to/file.json`.
- It maps every record into the SQL tables above in one transaction, writes contract-note PDFs to `StoredFile`, and prints counts.
- It is safe to run twice: upsert on natural keys.
- After the import, the Combined current value, total investment and day's gain/loss must match the old tracker for the same prices. Write a check script that prints both.

## 10. API conventions

- REST under `/api`, JSON only.
- Errors look like `{error:{code, message}}` with correct HTTP status codes.
- Pagination is cursor based on list endpoints.
- Every route has a zod schema.
- Role checks use `requireRole('editor')` and similar.
- Uploads use multer with a 20 MB limit; accept PDF, XLSX and CSV only.
- Socket.IO checks the JWT on connect, and only logged-in users get price events.

## 11. Environment variables (`.env.example`)

```
# backend
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://atc:atc@localhost:5432/atc_portfolio
FRONTEND_ORIGIN=http://localhost:5173
JWT_ACCESS_SECRET=          # 64+ random chars
JWT_ACCESS_TTL=15m
REFRESH_TTL_DAYS=7
DATA_ENC_KEY=               # 32-byte base64, for PDF passwords and the Kite token
OWNER_EMAIL=
OWNER_NAME=
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=                  # Gmail App Password, never your normal password
MAIL_FROM="ATC Portfolio <no-reply@yourdomain>"
SUPPORT_EMAIL=
PRICE_PROVIDER=kite         # kite | upstox | none
KITE_API_KEY=
KITE_API_SECRET=
KITE_REDIRECT_URL=http://localhost:5000/api/kite/callback
UPSTOX_API_KEY=
UPSTOX_API_SECRET=
TZ=Asia/Kolkata
```

The frontend needs no secrets. It only uses relative `/api` URLs.

## 12. How to work

Build in these phases. At the end of each one, run it, show me what works and wait for my OK before continuing:

1. Workspace scaffold, Vite + Express running, proxy working, Prisma schema and migrations, seed owner.
2. Auth: login, email code, refresh, logout, forgot/reset, invites, roles, rate limits. Write tests with Vitest + Supertest.
3. Backup import script, then the Holdings page with summary cards and tables using saved prices. The numbers must match the old tracker.
4. Imports: MProfit, contract notes (with tests using sample PDFs, passwords removed), corporate actions.
5. Kite live prices + Socket.IO + daily close job + index tape.
6. Analytics, MTF, F&O.
7. Reports, Audit, Tools, Day trades (+ Excel), Day report (+ send and schedule).
8. Hardening:
   - Error states and loading states.
   - Mobile layout and dark mode.
   - Lint.
   - README with setup steps in English and Hinglish.
   - Docker Compose (Postgres + backend + Nginx).
   - `deploy/nginx.conf`.

**Quality rules**
- Write unit tests for every function in `shared/src/calc`, comparing results with the old `app.js` on the same inputs.
- Never use floating point for stored money. In calculations, round only for display.
- No secrets in git.
- No `console.log` of personal data.
- Accessible: labels on inputs, keyboard-usable menus, focus states.
