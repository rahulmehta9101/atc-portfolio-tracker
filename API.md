# Server API (for a backend developer)

Server mode is used when `VITE_API_URL` is set at build time, for example `/api` or `https://api.example.com/atc`.
Every request is sent with `credentials: 'include'` and an `X-Client-Id` header, which is random per open tab.
Records are JSON objects. A record's **path** is `collection/id`, for example `trades/abc123` or `meta/indices`.
`backend/simple-api.mjs` is a complete reference implementation.

| Call | Request | Response |
|---|---|---|
| `GET /me` | none | `{ id, name, canEdit, isOwner }`. Optional: a 404 means full access. Return 401/403 when not signed in. |
| `GET /snapshot` | none | `{ seq, docs: { "coll/id": data, … } }`, all records |
| `GET /changes?since=SEQ` | none | `{ seq, changes: [{ path, data }] }`, where `data: null` means deleted. Leave out changes made by the same `X-Client-Id`. Return `{ seq, reset: true }` if the app must reload. Polled every 5 s. |
| `GET /docs/{coll}/{id}` | none | `{ id, data }` or 404 |
| `PUT /docs/{coll}/{id}` | `{ data }` | `{ ok: true }`, replaces the whole record |
| `DELETE /docs/{coll}/{id}` | none | `{ ok: true }` |
| `POST /import` | `{ docs: { path: data } }` | Replaces **all** records (used by Import backup) |
| `GET /files` | none | `{ files: [id, …] }` |
| `POST /files` | raw bytes, with `Content-Type` | `{ id }` |
| `PUT /files/{id}` | raw bytes, with `Content-Type` | `{ ok: true }` (used by Import backup) |
| `GET /files/{id}` | none | The bytes, with the saved `Content-Type` |
| `DELETE /files/{id}` | none | `{ ok: true }` |

Errors are a non-2xx status with `{ error: "message" }`. A view-only user should get 403 on every PUT, POST or DELETE.

Collections the app uses: `portfolios`, `mptx`, `trades`, `contracts`, `corpactions`, `corpsuggest`, `meta`, `audits`, `live`, `valuations`, `support`, `pxclose`, `chartcache`, `cnpass` (contract-note PDF passwords: keep this owner-only).
The largest single records, MProfit transactions in `mptx`, are about 400 KB.

## Live prices (added)

| Call | Request | Response |
|---|---|---|
| `POST /market` | Kite "market" input: `{mode:"ltp"\|"ohlc"\|"quote", instruments:[…]}`, `{mode:"search", query, filter_on, limit}`, `{mode:"historical", instrument_token, interval, from_date, to_date}` | Kite-shaped `{status, data}`. Allowed for view-only users. |
| `GET /market/status` | none | `{source, yahoo, kite:{configured, loggedIn, user}, feed:{…}, canLogin}` |
| `POST /market/watch` | `{names, suggest, extra}` | Stocks/indices/F&O the server feed should price (sent by the tracker every 30 s). Edit only. |
| `GET /kite/login`, `GET /kite/callback` | browser redirect | Kite Connect daily login. Edit only. |
| `POST /kite/logout` | none | `{ok:true}` |
| `GET /health` | none | `{ok, seq, records}` |

`GET /changes` now returns the latest data of each changed record (one entry per record), so the change log never overflows.

## Accounts and sharing (backend/simple-api.mjs)

Every call below except `/health` and `/auth/*` needs the login cookie (`atc_sid`, HttpOnly, set by signup/login).
Record and file calls act on the logged-in user's own portfolio, or on the portfolio named in the `X-Portfolio: <owner id>` header when it has been shared with them (then read only, and `cnpass/*` is hidden).

| Call | Body | Answer |
|---|---|---|
| `GET /auth/me` | | `{user, portfolios: [{ownerId, name, email, role: "edit"\|"view"}], signup, storage}` or 401 `{signup, firstUser}` |
| `POST /auth/signup` | `{name, email, password}` (8+ characters) | same as `/auth/me`; sets the cookie. The first account is the admin |
| `POST /auth/login` | `{email, password}` | same; 10 wrong passwords per email in 15 min → 429 |
| `POST /auth/logout` | | `{ok}` |
| `POST /auth/password` | `{current, next}` | logs out the user's other devices |
| `POST /auth/verify` | `{code}` | confirms the email (when SMTP is set up, new accounts get `needVerify: true` and other calls answer 403 until then) |
| `POST /auth/verify/resend` | | emails a new code |
| `POST /auth/forgot` | `{email}` | emails a reset code; the same answer whether the account exists or not |
| `POST /auth/reset` | `{email, code, password}` | sets the new password, logs out every device, logs in |
| `GET /shares` | | `{shares: [{email, accepted, link}]}` (people who can view my portfolio) |
| `POST /shares` | `{email}` | `{email, accepted, link}`: the invite link to send them |
| `DELETE /shares/<email>` | | stops sharing |
| `POST /invite/accept` | `{token}` | works only when the logged-in user's email is the invited one; answers `{ownerId, …/auth/me}` |
| `GET /admin/users` | | admin only: all accounts |
| `POST /admin/users/<id>/password` | | admin only: `{password}`, a new random password |

Requests that change something must come from the site's own pages (the `Origin` header is checked).
