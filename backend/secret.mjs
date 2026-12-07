/* Encryption of contract-note PDF passwords (records "cnpass/…") wherever they are saved:
   PostgreSQL, db.json and the daily backups. AES-256-GCM with the key ATC_SECRET_KEY from .env.
   The key is made on the first start and written to .env. Keep a copy of it somewhere safe:
   without it the saved PDF passwords cannot be read (everything else still works; the PDFs just ask again). */
import { randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';

const MARK = '$atcEnc';

export function ensureSecretKey(root) {
  if (process.env.ATC_SECRET_KEY) return;
  const key = randomBytes(32).toString('base64');
  try {
    appendFileSync(join(root, '.env'), `\n# Encrypts the saved PDF passwords. Made automatically; keep a copy somewhere safe and never share it.\nATC_SECRET_KEY=${key}\n`);
    console.log('[secret] made a new encryption key (ATC_SECRET_KEY) and saved it in .env');
  } catch (e) {
    console.error('[secret] could not write ATC_SECRET_KEY to .env:', e.message, '\nPDF passwords will be saved unencrypted until ATC_SECRET_KEY is set.');
    return;
  }
  process.env.ATC_SECRET_KEY = key;
}

/* {seal, unseal, sealPath, on}: seal(data) → {$atcEnc: "v1.iv.tag.ciphertext"}; unseal gives plain data back
   (data that was never sealed passes through unchanged, so older saved records keep working). */
export function createSealer(keyText = process.env.ATC_SECRET_KEY) {
  let key = null;
  if (keyText) {
    key = Buffer.from(String(keyText).trim(), 'base64');
    if (key.length !== 32) throw new Error('ATC_SECRET_KEY in .env is not valid (it must be 32 bytes in base64). Restore the original key.');
  }
  const sealed = d => !!(d && typeof d === 'object' && typeof d[MARK] === 'string');
  function seal(data) {
    if (!key || data == null || sealed(data)) return data;
    const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv);
    const enc = Buffer.concat([c.update(JSON.stringify(data), 'utf8'), c.final()]);
    return { [MARK]: ['v1', iv.toString('base64'), c.getAuthTag().toString('base64'), enc.toString('base64')].join('.') };
  }
  let warned = false;
  function unseal(data) {
    if (!sealed(data)) return data;
    try {
      if (!key) throw new Error('no key');
      const [v, iv, tag, enc] = data[MARK].split('.');
      if (v !== 'v1') throw new Error('unknown version');
      const d = createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64'));
      d.setAuthTag(Buffer.from(tag, 'base64'));
      return JSON.parse(Buffer.concat([d.update(Buffer.from(enc, 'base64')), d.final()]).toString('utf8'));
    } catch (e) {
      if (!warned) { warned = true; console.error('[secret] saved PDF passwords cannot be read: ATC_SECRET_KEY in .env is missing or different from the one used to save them.'); }
      return null;
    }
  }
  const isSecret = path => typeof path === 'string' && path.startsWith('cnpass/');
  return { on: !!key, seal, unseal, sealed, isSecret, sealPath: (path, d) => (isSecret(path) ? seal(d) : d) };
}
