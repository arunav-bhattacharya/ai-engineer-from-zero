// Phone check: opens each given lesson page (web/redo/LID) at 375 px and prints "LID fits" or "LID OVERFLOW".
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/phonecheck.js LID [LID...]  (golive-checked.sh runs it)
const pptr = require(process.env.PPTR);
(async () => {
  const b = await pptr.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage();
  await p.setViewport({ width: 375, height: 812, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  for (const l of process.argv.slice(2)) {
    await p.goto(`${process.env.CHECK_BASE || "http://localhost:8767"}/redo/${l}/`, { waitUntil: 'networkidle2' });
    const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('main *')].filter(e => { const x = e.getBoundingClientRect(); return x.width > 0 && x.right > W + 1 && !e.closest('pre,svg,.ido-stage'); }).slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 30)); return { sw: document.documentElement.scrollWidth, W, bad }; });
    console.log(l, r.sw <= r.W ? 'fits' : 'OVERFLOW', r.sw, r.bad.join(' '));
  }
  await b.close();
})();
