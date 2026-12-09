/* Accounts, sessions, shares and every user's records, kept in memory and saved through an adapter
   (file.mjs: server-data/db.json, or postgres.mjs: a PostgreSQL database).
   - Each user has their own portfolio data ("owner" = the user's id). Records are { "collection/id": data }.
   - log: the last change of each record, [seq, clientId], for GET /changes. seq counts per owner.
   - A user can let other people see (not change) their data: a share is an email address plus an invite link.
     The share works once someone signed in with that same email opens the link. */
import {
  randomBytes,
  randomInt,
  scrypt as scryptCb,
  createHash,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCb);
const SESSION_DAYS = 30;
/* How long an emailed one-time code (OTP) works. Only its hash is kept on the server, and it is never sent
   back in any API answer: the server checks the code the user types. */
export const CODE_MINUTES = 5;
export const LEGACY = "_legacy"; // data from before accounts existed: given to the first account

export const normEmail = (e) =>
  String(e || "")
    .trim()
    .toLowerCase();
export const validEmail = (e) =>
  /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const sha = (t) => createHash("sha256").update(t).digest("hex");
const newId = () => randomBytes(9).toString("hex");

/* Passwords: scrypt with a random 16-byte salt. "scrypt-p5" = N=2^14, r=8, p=5, the OWASP minimum that keeps memory
   low (16 MB per check). Older "scrypt" hashes (p=1) still work and are upgraded at the next login (needsRehash). */
const SCRYPT = {
  scrypt: { N: 16384, r: 8, p: 1 },
  "scrypt-p5": { N: 16384, r: 8, p: 5 },
};
const HASH_KIND = "scrypt-p5";
export async function hashPassword(pw) {
  const salt = randomBytes(16);
  const h = await scrypt(String(pw), salt, 64, SCRYPT[HASH_KIND]);
  return `${HASH_KIND}$${salt.toString("base64")}$${h.toString("base64")}`;
}
export async function checkPassword(pw, stored) {
  const [kind, s, h] = String(stored || "").split("$");
  if (!Object.hasOwn(SCRYPT, kind) || !s || !h) return false;
  const want = Buffer.from(h, "base64");
  const got = await scrypt(
    String(pw),
    Buffer.from(s, "base64"),
    want.length,
    SCRYPT[kind],
  );
  return got.length === want.length && timingSafeEqual(got, want);
}
export const needsRehash = (stored) =>
  String(stored || "").split("$")[0] !== HASH_KIND;
/* a name shown to others and put in emails: no HTML, no control characters */
export const cleanName = (n) =>
  String(n || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);

/* loaded: { users: [], sessions: [], shares: [], owners: { id: { seq, resetAt, docs: {path: data}, log: {path: [seq, client]} } } }
   sealer (secret.mjs): PDF passwords are kept plain in memory, and encrypted whenever they are saved. */
const NO_SEAL = {
  on: false,
  seal: (d) => d,
  unseal: (d) => d,
  sealed: () => false,
  isSecret: () => false,
  sealPath: (p, d) => d,
};
export function createCore(adapter, loaded, sealer = NO_SEAL) {
  const users = new Map(),
    byEmail = new Map(),
    sessions = new Map(),
    shares = new Map(),
    owners = new Map();
  for (const u of loaded.users || []) {
    users.set(u.id, u);
    byEmail.set(u.email, u.id);
  }
  const now = Date.now();
  for (const s of loaded.sessions || [])
    if (s.exp > now && users.has(s.userId)) sessions.set(s.hash, s);
  for (const s of loaded.shares || []) shares.set(s.ownerId + "|" + s.email, s);
  const resave = []; // PDF passwords saved before encryption was on: encrypted now
  for (const [id, o] of Object.entries(loaded.owners || {})) {
    const docs = new Map(),
      locked = new Map();
    for (const [p, d] of Object.entries(o.docs || {})) {
      if (!sealer.isSecret(p)) {
        docs.set(p, d);
        continue;
      }
      const plain = sealer.unseal(d);
      if (plain == null) {
        locked.set(p, d);
        continue;
      } // cannot be read with this key: kept as it is, not shown
      docs.set(p, plain);
      if (sealer.on && !sealer.sealed(d)) resave.push([id, p]);
    }
    owners.set(id, {
      seq: +o.seq || 0,
      resetAt: +o.resetAt || 0,
      docs,
      locked,
      log: new Map(Object.entries(o.log || {})),
    });
  }
  for (const [id, p] of resave) {
    const o = owners.get(id),
      [seq, client] = o.log.get(p) || [o.seq, ""];
    adapter
      .saveDoc(id, p, sealer.seal(o.docs.get(p)), seq, client)
      .catch((e) =>
        console.error(
          "[secret] could not encrypt a saved PDF password:",
          e.message,
        ),
      );
  }
  if (resave.length)
    console.log(
      `[secret] encrypted ${resave.length} saved PDF password record(s)`,
    );

  const owner = (id) => {
    let o = owners.get(id);
    if (!o) {
      o = {
        seq: 0,
        resetAt: 0,
        docs: new Map(),
        locked: new Map(),
        log: new Map(),
      };
      owners.set(id, o);
    }
    return o;
  };
  const pub = (u) =>
    u && {
      id: u.id,
      email: u.email,
      name: u.name,
      isAdmin: !!u.isAdmin,
      verified: u.verified !== false,
      createdAt: u.createdAt,
    };

  /* ---- accounts ---- */
  /* passHash: a hash made earlier with hashPassword (sign-up keeps only the hash while it waits for the email code) */
  async function createUser({
    email,
    name,
    password,
    passHash,
    verified = true,
  }) {
    email = normEmail(email);
    if (byEmail.has(email))
      throw Object.assign(
        new Error("An account with this email already exists. Log in instead."),
        { status: 409 },
      );
    const first = users.size === 0;
    const u = {
      id: newId(),
      email,
      name: cleanName(name) || cleanName(email.split("@")[0]),
      pass: passHash || (await hashPassword(password)),
      isAdmin: first,
      verified: !!verified,
      createdAt: new Date().toISOString(),
    };
    await adapter.saveUser(u);
    users.set(u.id, u);
    byEmail.set(email, u.id);
    let claimed = false;
    if (first && owners.has(LEGACY)) {
      // the data saved before accounts existed belongs to the first account
      owners.set(u.id, owners.get(LEGACY));
      owners.delete(LEGACY);
      await adapter.moveOwner(LEGACY, u.id);
      claimed = true;
    }
    return { user: u, claimed };
  }
  async function setPassword(userId, password) {
    const u = users.get(userId);
    if (!u) return false;
    u.pass = await hashPassword(password);
    await adapter.saveUser(u);
    for (const [h, s] of sessions)
      if (s.userId === userId) {
        sessions.delete(h);
        await adapter.deleteSession(h);
      }
    return true;
  }
  /* stronger hash for the same password (after a login with an older hash); sessions are kept */
  async function rehash(userId, password) {
    const u = users.get(userId);
    if (!u) return;
    u.pass = await hashPassword(password);
    await adapter.saveUser(u);
  }
  async function setVerified(userId) {
    const u = users.get(userId);
    if (!u || u.verified !== false) return;
    u.verified = true;
    await adapter.saveUser(u);
  }

  /* one-time 6-digit codes sent by email (purpose: "verify" or "reset"); CODE_MINUTES (5 minutes), 5 tries.
     A new code replaces the old one. */
  const codes = new Map();
  function newCode(purpose, userId) {
    const code = String(randomInt(0, 1e6)).padStart(6, "0");
    codes.set(purpose + ":" + userId, {
      hash: sha(code),
      exp: Date.now() + CODE_MINUTES * 60e3,
      tries: 0,
    });
    return code;
  }
  /* seconds the current code still works (0: none, or expired). Only the time is shared, never the code. */
  function codeLeft(purpose, userId) {
    const c = codes.get(purpose + ":" + userId);
    return c && c.tries < 5
      ? Math.max(0, Math.ceil((c.exp - Date.now()) / 1000))
      : 0;
  }
  function checkCode(purpose, userId, code) {
    const k = purpose + ":" + userId,
      c = codes.get(k);
    if (!c || c.exp < Date.now()) {
      codes.delete(k);
      return "expired";
    }
    if (++c.tries > 5) {
      codes.delete(k);
      return "expired";
    }
    const typed = Buffer.from(sha(String(code || "").replace(/\s+/g, ""))),
      want = Buffer.from(c.hash);
    if (typed.length !== want.length || !timingSafeEqual(typed, want))
      return "wrong";
    codes.delete(k);
    return "ok";
  }

  /* settings kept with the account, e.g. "dayReport" */
  const getSetting = (userId, key) => {
    const u = users.get(userId);
    return u && u.settings ? u.settings[key] : undefined;
  };
  async function setSetting(userId, key, value) {
    const u = users.get(userId);
    if (!u) return;
    u.settings = { ...(u.settings || {}), [key]: value };
    await adapter.saveUser(u);
  }

  async function setName(userId, name) {
    const u = users.get(userId);
    if (!u) return;
    u.name = cleanName(name) || u.name;
    await adapter.saveUser(u);
  }

  /* Removes an account for good (admin): the user, their sessions, their portfolio records, the shares they made,
     and the access others gave them. The admin account itself cannot be removed. Returns the removed user, or null. */
  async function removeUser(userId) {
    const u = users.get(userId);
    if (!u) return null;
    if (u.isAdmin)
      throw Object.assign(new Error("The admin account cannot be removed."), {
        status: 400,
      });
    await adapter.deleteUser(userId);
    users.delete(userId);
    byEmail.delete(u.email);
    for (const [h, s] of sessions) if (s.userId === userId) sessions.delete(h);
    for (const [k, s] of shares)
      if (s.ownerId === userId || s.userId === userId) shares.delete(k);
    owners.delete(userId);
    for (const k of codes.keys()) if (k.endsWith(":" + userId)) codes.delete(k);
    return u;
  }
  /* records per owner, for the admin's list of users */
  const recordCount = (id) => (owners.has(id) ? owners.get(id).docs.size : 0);

  /* ---- sessions (the browser keeps a random token in a cookie; only its hash is stored) ---- */
  async function newSession(userId, days = SESSION_DAYS) {
    const token = randomBytes(32).toString("base64url"),
      s = { hash: sha(token), userId, exp: Date.now() + days * 864e5 };
    sessions.set(s.hash, s);
    await adapter.saveSession(s);
    return { token, maxAge: days * 86400 };
  }
  function sessionUser(token) {
    if (!token) return null;
    const s = sessions.get(sha(token));
    if (!s) return null;
    if (s.exp < Date.now()) {
      sessions.delete(s.hash);
      adapter.deleteSession(s.hash).catch(() => {});
      return null;
    }
    return users.get(s.userId) || null;
  }
  async function endSession(token) {
    const h = sha(token || "");
    if (sessions.delete(h)) await adapter.deleteSession(h);
  }

  /* ---- sharing ---- */
  const sharesOf = (ownerId) =>
    [...shares.values()]
      .filter((s) => s.ownerId === ownerId)
      .sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
  async function addShare(ownerId, email) {
    email = normEmail(email);
    const k = ownerId + "|" + email;
    let s = shares.get(k);
    if (!s) {
      s = {
        ownerId,
        email,
        token: randomBytes(18).toString("base64url"),
        userId: null,
        createdAt: new Date().toISOString(),
        acceptedAt: null,
      };
      shares.set(k, s);
      await adapter.saveShare(s);
    }
    return s;
  }
  async function removeShare(ownerId, email) {
    if (shares.delete(ownerId + "|" + normEmail(email)))
      await adapter.deleteShare(ownerId, normEmail(email));
  }
  /* The invite link was opened by a signed-in user: it works only for the email it was sent to */
  async function acceptShare(token, user) {
    const s = [...shares.values()].find((x) => x.token === token);
    if (!s)
      throw Object.assign(
        new Error("This invite link is not valid any more. Ask for a new one."),
        { status: 404 },
      );
    if (s.ownerId === user.id) return s;
    if (s.email !== user.email)
      throw Object.assign(
        new Error(
          `This invite is for ${s.email}. Log in with that email to open it.`,
        ),
        { status: 403, inviteEmail: s.email },
      );
    if (s.userId !== user.id) {
      s.userId = user.id;
      s.acceptedAt = new Date().toISOString();
      await adapter.saveShare(s);
    }
    return s;
  }
  /* What a user can do with an owner's data: "edit" (their own), "view" (shared with them), or null */
  function access(user, ownerId) {
    if (!user) return null;
    if (ownerId === user.id) return "edit";
    const s = shares.get(ownerId + "|" + user.email);
    return s && s.userId === user.id && users.has(ownerId) ? "view" : null;
  }
  function portfolios(user) {
    const list = [
      { ownerId: user.id, name: user.name, email: user.email, role: "edit" },
    ];
    for (const s of shares.values()) {
      if (
        s.userId !== user.id ||
        s.email !== user.email ||
        s.ownerId === user.id
      )
        continue;
      const o = users.get(s.ownerId);
      if (o)
        list.push({
          ownerId: o.id,
          name: o.name,
          email: o.email,
          role: "view",
        });
    }
    return list;
  }

  /* ---- records ---- */
  const hidden = (path, role) => role !== "edit" && path.startsWith("cnpass/"); // PDF passwords: owner only
  function snapshot(ownerId, role) {
    const o = owner(ownerId),
      docs = {};
    for (const [p, d] of o.docs) if (!hidden(p, role)) docs[p] = d;
    return { seq: o.seq, docs };
  }
  function changes(ownerId, since, client, role) {
    const o = owner(ownerId);
    if (o.resetAt && since < o.resetAt) return { seq: o.seq, reset: true };
    const out = [];
    for (const [path, [seq, by]] of o.log) {
      if (seq <= since || (client && by === client) || hidden(path, role))
        continue;
      out.push({ path, data: o.docs.has(path) ? o.docs.get(path) : null });
    }
    return { seq: o.seq, changes: out };
  }
  /* data null deletes. Resolves once the change is saved (live prices are saved in batches, see the adapter). */
  function put(ownerId, path, data, client) {
    const o = owner(ownerId);
    o.seq++;
    if (data == null) o.docs.delete(path);
    else o.docs.set(path, data);
    o.log.set(path, [o.seq, client || ""]);
    o.locked.delete(path);
    return {
      seq: o.seq,
      saved: adapter.saveDoc(
        ownerId,
        path,
        data == null ? null : sealer.sealPath(path, data),
        o.seq,
        client || "",
      ),
    };
  }
  async function replaceAll(ownerId, docs) {
    const o = owner(ownerId);
    o.docs = new Map(Object.entries(docs));
    o.seq++;
    o.resetAt = o.seq;
    o.log = new Map();
    o.locked = new Map();
    await adapter.replaceOwner(ownerId, {
      seq: o.seq,
      resetAt: o.resetAt,
      docs: new Map([...o.docs].map(([p, d]) => [p, sealer.sealPath(p, d)])),
    });
    return o.docs.size;
  }

  /* everything, for the daily backup file */
  function dump() {
    const ow = {};
    for (const [id, o] of owners) {
      const docs = {};
      for (const [p, d] of o.docs) docs[p] = sealer.sealPath(p, d);
      for (const [p, d] of o.locked) if (!(p in docs)) docs[p] = d;
      ow[id] = {
        seq: o.seq,
        resetAt: o.resetAt,
        docs,
        log: Object.fromEntries(o.log),
      };
    }
    return {
      version: 2,
      users: [...users.values()],
      sessions: [...sessions.values()],
      shares: [...shares.values()],
      owners: ow,
    };
  }

  return {
    kind: adapter.kind,
    user: (id) => users.get(id) || null,
    userByEmail: (e) => users.get(byEmail.get(normEmail(e))) || null,
    listUsers: () => [...users.values()].map(pub),
    /* for the admin page: also how many records, shares and open sessions each account has */
    adminUsers: () => {
      const live = new Map(), shared = new Map();
      const now = Date.now();
      for (const s of sessions.values())
        if (s.exp > now) live.set(s.userId, (live.get(s.userId) || 0) + 1);
      for (const s of shares.values())
        shared.set(s.ownerId, (shared.get(s.ownerId) || 0) + 1);
      return [...users.values()].map((u) => ({
        ...pub(u),
        records: recordCount(u.id),
        shares: shared.get(u.id) || 0,
        sessions: live.get(u.id) || 0,
      }));
    },
    removeUser,
    pub,
    userCount: () => users.size,
    createUser,
    setPassword,
    rehash,
    setName,
    setVerified,
    getSetting,
    setSetting,
    newCode,
    codeLeft,
    checkCode,
    newSession,
    sessionUser,
    endSession,
    sharesOf,
    addShare,
    removeShare,
    acceptShare,
    access,
    portfolios,
    ownerIds: () =>
      [...owners.keys()].filter((id) => users.has(id) || id === "demo"), // 'demo': the demo portfolio visitors can view (demo-data.mjs)
    docsOf: (id) => owner(id).docs,
    snapshot,
    changes,
    put,
    replaceAll,
    dump,
    stats: () => ({
      users: users.size,
      records: [...owners.values()].reduce((n, o) => n + o.docs.size, 0),
    }),
    flush: () => adapter.flush(),
    close: () => adapter.close(),
    flushSync: () => adapter.flushSync && adapter.flushSync(),
  };
}
