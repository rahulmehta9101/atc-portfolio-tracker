// Accounts from the command line (stop the server first, so it doesn't keep the old details in memory):
//   npm run users                            list accounts
//   npm run users -- reset you@mail.com      new random password for that account
//   npm run users -- admin you@mail.com      make that account an admin (can log in to Kite, reset passwords)
//   npm run users -- verify you@mail.com     mark the email as confirmed (when the code email cannot be sent)
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import { loadEnv } from '../env.mjs';
import { createStore } from '../store/index.mjs';
import { ensureSecretKey } from '../secret.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
loadEnv(root);
ensureSecretKey(root);
const store = await createStore({ dataDir: resolve(process.env.DATA_DIR || join(root, 'backend', 'server-data')) });
const [cmd, email] = process.argv.slice(2);
try {
  if (!cmd || cmd === 'list') {
    const list = store.listUsers();
    if (!list.length) console.log('No accounts yet. The first one to sign up becomes the admin.');
    for (const u of list) console.log(`${u.isAdmin ? '[admin] ' : '        '}${u.email}  (${u.name})  since ${u.createdAt.slice(0, 10)}${u.verified ? '' : '  [email not confirmed]'}`);
  } else if (cmd === 'reset' || cmd === 'admin' || cmd === 'verify') {
    const u = store.userByEmail(email || '');
    if (!u) { console.error(`No account with the email "${email || ''}".`); process.exitCode = 1; }
    else if (cmd === 'reset') {
      const pw = randomBytes(6).toString('base64url');
      await store.setPassword(u.id, pw);
      console.log(`New password for ${u.email}: ${pw}`);
    } else if (cmd === 'verify') {
      await store.setVerified(u.id);
      console.log(`${u.email} is now confirmed.`);
    } else {
      u.isAdmin = true; await store.setName(u.id, u.name);   // saves the account
      console.log(`${u.email} is now an admin.`);
    }
  } else { console.error('Use: npm run users | npm run users -- reset EMAIL | admin EMAIL | verify EMAIL'); process.exitCode = 1; }
} finally {
  await store.flush(); await store.close();
}
