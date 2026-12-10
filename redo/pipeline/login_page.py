"""Build the sign-in page: web/login/index.html, served at /login by the worker.

Same look as the landing page and the lesson pages: ds.css tokens, Instrument Sans, ink outlines, the brand mark in the
header. It takes the learner's saved style from the shared Style menu (style.js: theme, colour palette, text font and
size, kept in localStorage), so it looks like the page they came from; it shows only the theme switch, not the menu.
The sign-in flow is Google Identity Services: the button
sends a Google ID token to POST /api/session, which sets the session cookie if the account is invited.
The worker writes the Google client id over the placeholder "__GOOGLE_CLIENT_ID__" when it serves the page, so the
file itself holds no settings. Public page: no lesson content.
usage: python3 redo/pipeline/login_page.py
"""
import pathlib

REPO = pathlib.Path(__file__).resolve().parents[2]
WEB, SITE = REPO / "web", REPO / "redo/site"

# the brand mark: the same cube as the landing page and the lesson pages (landing.py BRAND, shell.html)
BRAND = ('<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 25 8.5 14 14 3 8.5Z" fill="#cfe3b2" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M3 8.5V19.5L14 25V14Z" fill="#cbbae6" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/>'
         '<path d="M25 8.5V19.5L14 25V14Z" fill="#a9c5e8" stroke="#211e1b" stroke-width="1.4" stroke-linejoin="round"/></svg>')
# the same cube, larger, on the card
CUBE = BRAND.replace('width="26" height="26"', 'width="58" height="58"').replace('stroke-width="1.4"', 'stroke-width="1.1"')

# header: the same rules as landing.py; then one card in the middle of the page
CSS = r"""
html, body { margin: 0; background: var(--paper); color: var(--ink); }
:root { --text-scale: 1.1; --tz: calc(var(--text-scale) / 1.1); }  /* Medium before style.js reads the saved size; --tz is 1 at Medium */
[data-theme="dark"] { color-scheme: dark; }
* { box-sizing: border-box; }
body { font-family: var(--text-font, "Instrument Sans", system-ui, sans-serif); line-height: 1.6; min-height: 100vh; display: flex; flex-direction: column; }
a { color: inherit; }
.top { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 54px; padding: 0 18px; background: var(--paper); box-shadow: 0 1px 0 var(--line), 0 8px 18px -16px #503c2373; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.brand mark { background: var(--green); padding: 0 3px; color: var(--ink); }
.nav { display: flex; align-items: center; gap: 18px; font-size: 13px; }
.nav a { text-decoration: none; color: var(--ink-2); }
.nav a:hover { text-decoration: underline; text-underline-offset: 4px; }
.switch { flex: none; }  /* the switch itself comes from style.css */
.nav a:focus-visible, .back a:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
main { flex: 1; display: grid; place-items: center; padding: 40px 18px 72px; }
.login { width: 100%; max-width: 420px; padding: 34px 30px 26px; text-align: center; display: grid; justify-items: center; }
.cube { display: grid; place-items: center; width: 92px; height: 92px; margin-bottom: 18px; border-radius: 22px; background: var(--stage); border: 1px solid var(--line); box-shadow: var(--shadow-card); }
.cube svg { display: block; filter: drop-shadow(0 5px 4px #503c2338); }
[data-theme="dark"] .cube svg { filter: drop-shadow(0 5px 5px #00000080); }
.login .ido-eyebrow { color: var(--muted); }
.login h1 { font-size: 34px; line-height: 1.15; margin: 6px 0 10px; font-weight: calc(var(--w-head, 600) + 100); letter-spacing: -.4px; }
.lead { font-size: calc(15px * var(--tz)); color: var(--ink-2); margin: 0 0 24px; max-width: 30em; }
#g { min-height: 44px; display: grid; place-items: center; }
.msg { min-height: 1.6em; margin: 12px 0 0; font-size: calc(13px * var(--tz)); color: var(--muted); }
.msg.bad { color: var(--bad-text); }
.back { width: 100%; margin: 20px 0 0; padding-top: 16px; border-top: 1px solid var(--line); font-size: calc(13px * var(--tz)); line-height: 1.7; color: var(--muted); }
.back a { color: var(--ink-2); text-underline-offset: 3px; }
.back a:hover { color: var(--ink); }
@media (max-width: 640px) {
  .top { padding: 0 12px; } .brand { font-size: 13.5px; gap: 8px; }
  main { place-items: start center; padding: 28px 14px 48px; }
  .login { padding: 28px 20px 22px; }
  .login h1 { font-size: 30px; }
}
"""

# The sign-in flow is the one the worker served before (Google Identity Services: initialize, renderButton, prompt).
# Two additions: the button follows the theme switch (style.js runs the switch and tells this script), and "next" must
# resolve to a page on this site.
JS = r"""
var CLIENT_ID = "__GOOGLE_CLIENT_ID__", started = false;
var msg = document.getElementById('msg');
function say(t, bad) { msg.textContent = t; msg.className = 'msg' + (bad ? ' bad' : ''); }
function dark() { return document.documentElement.dataset.theme === 'dark'; }
async function done(r) {
  say('Checking…');
  var x = await fetch('/api/session', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ credential: r.credential }) });
  if (x.ok) {
    var n = new URLSearchParams(location.search).get('next') || '/';
    if (n.charAt(0) !== '/' || n.charAt(1) === '/') n = '/';
    try { var u = new URL(n, location.origin); n = u.origin === location.origin ? u.pathname + u.search + u.hash : '/'; } catch (e) { n = '/'; }
    location.replace(n);
  } else say(x.status === 403 ? 'This Google account is not invited. Ask the course owner to add it.' : 'Sign-in failed. Please try again.', true);
}
function button() {
  var g = document.getElementById('g'); g.innerHTML = '';
  google.accounts.id.renderButton(g, { theme: dark() ? 'filled_black' : 'outline', size: 'large', shape: 'pill', text: 'signin_with', width: 260 });
}
function start() {
  google.accounts.id.initialize({ client_id: CLIENT_ID, callback: done, auto_select: true, itp_support: true });
  button(); started = true;
  google.accounts.id.prompt();
  setTimeout(function () {
    if (document.querySelector('#g iframe, #g div[role=button]')) say('');
    else say('Google sign-in did not load. If this site was set up just now, Google can take up to a few hours to allow it. Please try again later.', true);
  }, 5000);
}
afzStyle.on(function (what) { if (what === 'theme' && started) button(); });
"""

page = f"""<!doctype html>
<html lang="en" data-theme="light" data-dfont="Comfortaa" data-tfont="Instrument Sans">
<head>
<meta charset="utf-8">
<script>try{{if(localStorage.getItem('afz-theme')==='dark')document.documentElement.dataset.theme='dark'}}catch(e){{}}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sign in · AI Engineer, from zero</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Cpath d=%22M16 3 28 10v12L16 29 4 22V10z%22 fill=%22%23cbbae6%22 stroke=%22%23222%22 stroke-width=%222%22/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400..700&family=Instrument+Sans:wght@400..700&display=swap">
<style>{(SITE / "ds.css").read_text()}
{(SITE / "style.css").read_text()}
{CSS}</style>
</head>
<body>
<header class="top" id="top">
  <a class="brand" href="/" title="Home: the course map">{BRAND}<span>AI Engineer, <mark>from zero</mark></span></a>
  <nav class="nav" aria-label="Main">
    <button class="switch" id="theme" role="switch" aria-checked="false" aria-label="Dark theme"></button>
  </nav>
</header>
<script>{(SITE / "style.js").read_text()}</script>
<script>afzStyle.init();</script>
<main>
  <section class="ido-card login" aria-labelledby="login-h">
    <div class="cube" aria-hidden="true">{CUBE}</div>
    <span class="ido-eyebrow">For invited learners</span>
    <h1 id="login-h">Sign in</h1>
    <p class="lead">Sign in with your invited Google account to open every lesson.</p>
    <div id="g"></div>
    <p class="msg" id="msg" role="status" aria-live="polite">Loading Google sign-in…</p>
    <p class="back">Section 1 and the Python appendix are free.<br><a href="/">Go back to the free lessons</a></p>
  </section>
</main>
<script>{JS}</script>
<script src="https://accounts.google.com/gsi/client" async defer onload="start()" onerror="say('Could not reach Google. Check your connection and reload.',true)"></script>
</body>
</html>
"""
out = WEB / "login/index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(f"login: {out.relative_to(REPO)}")
