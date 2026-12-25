// Diagram check of lesson stages: draws every beat of every step at rest and runs diagcheck-lib.js on it
// (arrowheads clear of objects, no line under an object, label cards spaced and clear). Prints "LID diagrams clean"
// or the problems per step.beat. Run it on every lesson whose diagram was created or changed (golive-checked.sh does).
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/diagcheck.js LID [LID...]
//   CHECK_BASE: the site (default http://localhost:8767). GAP: the least label gap (default 6).
//   SWAP=file,file and SWAP_TEXT=old=>new||...: test this tree's copies of site files on served pages (copies at SWAP_REF).
const pptr = require(process.env.PPTR), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const BASE = process.env.CHECK_BASE || 'http://localhost:8767', GAP = +process.env.GAP || 6, ROOT = path.join(__dirname, '../..');
const LIB = require('./diagcheck-lib');
const PAIRS = (process.env.SWAP || '').split(',').filter(Boolean).map(f => [execSync(`git show ${process.env.SWAP_REF || 'HEAD'}:${f}`, { cwd: ROOT, maxBuffer: 1 << 26 }).toString(), fs.readFileSync(path.join(ROOT, f), 'utf8')]).filter(([a, b]) => a !== b);
if (process.env.SWAP_TEXT) process.env.SWAP_TEXT.split('||').forEach(x => PAIRS.push(x.split('=>')));
const WALK = async (GAP) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
  const steps = [...document.querySelectorAll('button[aria-label^="Step "]')];
  const M = window.AFZ && AFZ.shot ? [].concat(...Array.from({ length: AFZ.steps() }, (_, s) => Array.from({ length: AFZ.beats(s) }, (_, b) => [s, b]))) : steps.map((_, i) => [i, -1]);
  if (!M.length || !document.querySelector('svg.ido-stage-svg')) return { page: ['no lesson diagram on this page'] };   // a 404 page must not count as clean
  for (const [s, b] of M) {
    if (b < 0) { steps[s].click(); await sleep(6500); } else { AFZ.shot(s, b); await sleep(250); }
    const r = window.diagCheck(document.querySelector('svg.ido-stage-svg'), GAP);
    if (r.length) out['step ' + (s + 1) + (b >= 0 ? '.' + (b + 1) : '')] = r;
  }
  return out;
};
(async () => {
  let n = 0;
  await require('./pagepool')(pptr, process.argv.slice(2), async p => {
    await p.setViewport({ width: 1400, height: 900 });
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);   // no pop-in, no auto-play: each beat is at rest at once
    await p.evaluateOnNewDocument(LIB);
    if (PAIRS.length) { await p.setRequestInterception(true); p.on('request', async r => {
      if (r.resourceType() !== 'document') return r.continue();
      try { const res = await fetch(r.url()); let t = await res.text(); PAIRS.forEach(([a, b]) => { t = t.split(a).join(b); });
        r.respond({ status: res.status, contentType: 'text/html; charset=utf-8', body: t }); } catch (e) { r.continue(); } }); }
  }, async (p, l) => {
    await p.goto(`${BASE}/lessons/${l}/?t=${Date.now()}`, { waitUntil: 'networkidle2' });
    const r = await p.evaluate(WALK, GAP), k = Object.keys(r), c = k.reduce((a, s) => a + r[s].length, 0); n += c;
    return l + ' ' + (c ? c + ' diagram problems ' + JSON.stringify(r) : 'diagrams clean');
  });
  process.exitCode = n ? 1 : 0;
})();
