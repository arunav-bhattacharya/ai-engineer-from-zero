// Phone check: opens each given lesson page (web/lessons/LID) at 375 px and prints "LID fits" or "LID OVERFLOW".
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/phonecheck.js LID [LID...]  (golive-checked.sh runs it)
const pptr = require(process.env.PPTR);
(async () => {
  await require('./pagepool')(pptr, process.argv.slice(2), p => p.setViewport({ width: 375, height: 812, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), async (p, l) => {
    await p.goto(`${process.env.CHECK_BASE || "http://localhost:8767"}/lessons/${l}/`, { waitUntil: 'networkidle2' });
    const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const bad = [...document.querySelectorAll('main *')].filter(e => { const x = e.getBoundingClientRect(); return x.width > 0 && x.right > W + 1 && !e.closest('pre,svg,.ido-stage'); }).slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 30)); return { sw: document.documentElement.scrollWidth, W, bad }; });
    return [l, r.sw <= r.W ? 'fits' : 'OVERFLOW', r.sw, r.bad.join(' ')].join(' ');
  });
})();
