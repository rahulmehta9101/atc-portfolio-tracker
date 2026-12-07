/* Sends emails: sign-up verification codes, password reset codes and share invites.
   Settings in .env (Gmail example; use an "App password", not your normal Gmail password):
     SMTP_HOST=smtp.gmail.com  SMTP_PORT=465  SMTP_USER=you@gmail.com  SMTP_PASS=abcdabcdabcdabcd  SMTP_FROM=ATC Portfolio <you@gmail.com>
   SMTP_HOST=console prints the emails in the server window instead (for trying it out on this computer).
   Without SMTP_HOST no email is sent: accounts are not verified, and passwords are reset by the admin. */
import nodemailer from 'nodemailer';

const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));

export function createMailer() {
  const host = String(process.env.SMTP_HOST || '').trim();
  if (!host) { const no = async () => { throw new Error('Email is not set up on this server (SMTP_HOST in .env).'); }; return { configured: false, send: no, sendHtml: no, verify: async () => null }; }
  const consoleMode = host.toLowerCase() === 'console';
  const port = +process.env.SMTP_PORT || 465;
  const user = process.env.SMTP_USER || '', from = process.env.SMTP_FROM || (user ? `ATC Portfolio Tracker <${user}>` : 'ATC Portfolio Tracker <no-reply@localhost>');
  const transport = consoleMode
    ? nodemailer.createTransport({ jsonTransport: true })
    : nodemailer.createTransport({ host, port, secure: port === 465, auth: user ? { user, pass: process.env.SMTP_PASS || '' } : undefined, connectionTimeout: 15000, greetingTimeout: 15000 });

  async function send(to, subject, lines, code) {
    const text = lines.join('\n\n') + (code ? `\n\nCode: ${code}` : '') + '\n\n— ATC Portfolio Tracker';
    const html = `<div style="font:15px/1.5 system-ui,sans-serif;color:#1b2130;max-width:480px">
${lines.map(l => `<p>${esc(l).replace(/(https?:\/\/\S+)/g, '<a href="$1">$1</a>')}</p>`).join('')}
${code ? `<p style="font:600 28px/1.2 ui-monospace,monospace;letter-spacing:6px;background:#f1f3f9;border-radius:10px;padding:14px 18px;display:inline-block">${esc(code)}</p>` : ''}
<p style="color:#6b7385;font-size:13px">ATC Portfolio Tracker</p></div>`;
    if (consoleMode) { console.log(`\n[mail] to ${to}: ${subject}\n${text}\n`); return; }
    await transport.sendMail({ from, to, subject, text, html });
  }
  async function sendHtml(to, subject, html, { cc = [] } = {}) {
    const text = html.replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<(br|\/p|\/tr|\/h\d|\/div)>/gi, '\n').replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#?\w+;/g, '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n\n').trim();
    if (consoleMode) { console.log(`\n[mail] to ${to}${cc.length ? ` (cc ${cc.join(', ')})` : ''}: ${subject}\n(HTML report, ${html.length} characters)\n`); return; }
    await transport.sendMail({ from, to, cc: cc.length ? cc : undefined, subject, text, html });
  }
  return {
    configured: true, consoleMode, send, sendHtml,
    /* checks the SMTP login once at start, so a wrong password shows up in the server window right away */
    async verify() { if (consoleMode) return 'console'; try { await transport.verify(); return 'ok'; } catch (e) { return e.message; } },
  };
}
