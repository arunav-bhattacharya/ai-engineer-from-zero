// Figure check of a lesson's flat figures (redo/site/figs/LID.js, the Origin diagram kit; RETROFIT section 12, item 24).
// It draws every figure wide (700) and phone (340), in the light and the dark theme, at the normal label size and at
// 115% (the largest Diagrams size of the Style menu, as ?dsize=115 on a page), and saves eight PNG files in
// .work/LID/figs/ for a person to look at (THEME-WIDTH.png, THEME-WIDTH-115.png). For each drawing it prints "clean" or the problems:
//   CUT   a label, a step mark or an object is outside the sheet
//   NEAR  two of them are closer than 3 px
//   LINE  a link runs over a label or an object
// and the "off centre" warning of Origin.mount (left and right margins differ by more than 16). Exit 1 on a problem.
// The stage scenes (redo/site/scenes/LID.js) are not checked here: their labels have fixed sizes in drawing units, and
// each of about 150 scenes is placed by hand and checked by geocheck at that size, so they follow the label font and
// weight of the Style menu but not the label size.
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/figcheck.js [--dsize=N] LID [LID...]
//        --dsize=N checks only that label size (85 to 115; 100 is normal). With no option: 100 and 115.
const pptr = require(process.env.PPTR), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '../..'), SITE = ROOT + '/redo/site';
const html = (LID, theme, w, ds) => `<!doctype html><html data-theme="${theme}"${ds === 100 ? '' : ` style="--dfs:${ds / 100}"`}><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap">
<style>${fs.readFileSync(SITE + '/origin.css', 'utf8')}
html{--font-text:"Inter",sans-serif;--font-diagram:"Inter",sans-serif;--font-display:"Inter",sans-serif} body{margin:16px;background:var(--paper)} .o-fig{width:${w}px;margin:0 0 18px}</style></head><body>
<div id="figs"></div>
<script>${fs.readFileSync(SITE + '/characters.js', 'utf8')}</script><script>${fs.readFileSync(SITE + '/origin.js', 'utf8')}</script>
<script>${fs.readFileSync(SITE + '/figs/kinds.js', 'utf8')}</script>
<script>${fs.readFileSync(SITE + '/figs/' + LID + '.js', 'utf8')}</script>
<script>document.fonts.ready.then(function(){ Object.keys(LESSON_FIGS).forEach(function(k){ var f=document.createElement('figure'); f.className='o-fig'; f.innerHTML='<h4 class="o-fig__t">'+k+'</h4><div class="o-sheet" data-fig="'+k+'"></div>'; document.getElementById('figs').appendChild(f); Origin.mount(f.querySelector('.o-sheet'), LESSON_FIGS[k]); }); window.DONE=1; });</script></body></html>`;
const CHECK = () => { // boxes of tags, notes, steps and objects must not overlap each other (in drawing units), and stay inside the sheet
  const out = [];
  document.querySelectorAll('.o-sheet').forEach(h => {
    const svg = h.querySelector('svg'), vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), k = vb.width / r.width;
    const items = [...svg.querySelectorAll('.o-tag, .o-note, .o-step, .o-obj')].map(e => { const q = e.getBoundingClientRect(); return { e, c: e.getAttribute('class').split(' ')[0], t: (e.textContent || '').slice(0, 24), x1: (q.left - r.left) * k, x2: (q.right - r.left) * k, y1: (q.top - r.top) * k, y2: (q.bottom - r.top) * k }; });
    items.forEach(a => { if (a.x1 < 2 || a.x2 > vb.width - 2 || a.y1 < 1 || a.y2 > vb.height - 1) out.push(h.dataset.fig + ': CUT ' + a.c + ' "' + a.t + '" ' + [a.x1, a.x2, a.y1, a.y2].map(Math.round)); });
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const a = items[i], b = items[j], G = 3;
      if (a.x1 < b.x2 + G && b.x1 < a.x2 + G && a.y1 < b.y2 + G && b.y1 < a.y2 + G) out.push(h.dataset.fig + ': NEAR ' + a.c + ' "' + a.t + '" and ' + b.c + ' "' + b.t + '"'); }
    // a link line must not cross a tag or an object
    svg.querySelectorAll('path[marker-end], path[stroke-dasharray]').forEach(p => { if (p.closest('.o-obj')) return; const L = p.getTotalLength();
      for (let d = 0; d <= L; d += 3) { const pt = p.getPointAtLength(d); items.forEach(a => { if ((a.c === 'o-tag' || a.c === 'o-obj') && pt.x > a.x1 + 1 && pt.x < a.x2 - 1 && pt.y > a.y1 + 1 && pt.y < a.y2 - 1) out.push(h.dataset.fig + ': LINE over ' + a.c + ' "' + a.t + '"'); }); } });
  });
  return [...new Set(out)];
};
(async () => {
  const b = await pptr.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  let bad = 0;
  const args = process.argv.slice(2), opt = args.find(a => a.startsWith('--dsize='));
  const SIZES = opt ? [Math.min(115, Math.max(85, +opt.slice(8) || 100))] : [100, 115];
  for (const LID of args.filter(a => !a.startsWith('--'))) {
    if (!fs.existsSync(`${SITE}/figs/${LID}.js`)) { console.log(LID, 'no flat figures'); continue; }
    const OUT = path.join(ROOT, '.work', LID, 'figs'); fs.mkdirSync(OUT, { recursive: true });
    for (const ds of SIZES) for (const [theme, w] of [['light', 700], ['dark', 700], ['light', 340], ['dark', 340]]) {
      let p, msgs;
      for (let turn = 1; ; turn++) {   // a busy computer can be slow: 90 s for a page, and one more try
        p = await b.newPage(); p.setDefaultTimeout(90000); p.setDefaultNavigationTimeout(90000); await p.setViewport({ width: w + 40, height: 900, deviceScaleFactor: 2 });
        msgs = []; const m0 = msgs; p.on('console', m => m0.push(m.text()));
        try { await p.setContent(html(LID, theme, w, ds), { waitUntil: 'networkidle0' }); await p.waitForFunction('window.DONE'); break; } catch (e) { if (turn > 1) throw e; await p.close().catch(() => {}); }
      }
      await new Promise(r => setTimeout(r, 300));
      await p.screenshot({ path: path.join(OUT, `${theme}-${w}${ds === 100 ? '' : '-' + ds}.png`), fullPage: true });
      const r = (await p.evaluate(CHECK)).concat(msgs.filter(m => /Origin:|rror/.test(m)));
      bad += r.length;
      console.log(LID, theme, w, ds + '%', r.length ? '\n  ' + r.join('\n  ') : 'clean');
      await p.close();
    }
  }
  await b.close();
  process.exitCode = bad ? 1 : 0;
})();
