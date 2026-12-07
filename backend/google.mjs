/* "Continue with Google": the OAuth 2.0 / OpenID Connect code flow, done on the server (no library needed).
   1. /api/auth/google/start sends the browser to Google with a random `state` (also kept in a short-lived cookie).
   2. Google sends it back to /api/auth/google/callback?code=…&state=…
   3. The server swaps the code for tokens directly with Google (over HTTPS, with the client secret), reads the
      email from the ID token and logs that account in (or creates it).
   Settings in .env: GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET (Google Cloud console → APIs & Services → Credentials). */
const AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const ISSUERS = new Set(['https://accounts.google.com', 'accounts.google.com']);

export function createGoogle() {
  const id = String(process.env.GOOGLE_CLIENT_ID || '').trim(), secret = String(process.env.GOOGLE_CLIENT_SECRET || '').trim();
  const configured = !!(id && secret);

  const authUrl = (redirectUri, state) => AUTH_URL + '?' + new URLSearchParams({
    client_id: id, redirect_uri: redirectUri, response_type: 'code', scope: 'openid email profile', state, prompt: 'select_account',
  });

  /* code → { email, name }. The ID token comes straight from Google's token endpoint over HTTPS, so its signature
     does not need checking again (OpenID Connect Core 3.1.3.7); its audience, issuer and expiry are still checked. */
  async function profile(code, redirectUri) {
    const r = await fetch(TOKEN_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ code, client_id: id, client_secret: secret, redirect_uri: redirectUri, grant_type: 'authorization_code' }),
      signal: AbortSignal.timeout(15000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.id_token) throw new Error(j.error_description || j.error || `Google answered ${r.status}`);
    let c;
    try { c = JSON.parse(Buffer.from(String(j.id_token).split('.')[1], 'base64url').toString()); }
    catch (e) { throw new Error('Google sent an ID token that could not be read.'); }
    if (c.aud !== id || !ISSUERS.has(c.iss) || !(c.exp * 1000 > Date.now())) throw new Error('Google sent an ID token for another app, or an expired one.');
    if (!c.email || c.email_verified !== true) throw new Error('This Google account has no confirmed email address.');
    return { email: String(c.email), name: String(c.name || c.given_name || '') };
  }

  return { configured, authUrl, profile };
}
