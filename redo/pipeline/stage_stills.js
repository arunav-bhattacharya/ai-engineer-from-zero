// Render the lesson stage (the step-through diagram) at 2x, one PNG per step and beat, to check the layout.
// usage: PPTR=.tools/node_modules/puppeteer-core node stage_stills.js PAGE_HTML OUT_DIR THEME "s:b,s:b,..."
// PAGE_HTML is a built page (redo/sample/LID/index.html). THEME is light or dark. s and b count from 0.
const path = require('path');
const pptr = require(process.env.PPTR);
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const [page, outDir, theme, list] = process.argv.slice(2);
(async () => {
  const b = await pptr.launch({ executablePath: CHROME, headless: 'new', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(page) + '#x-0', { waitUntil: 'networkidle0' });
  await p.evaluate(t => {
    try { localStorage.setItem('afz-theme', t); } catch (e) {}
    document.documentElement.dataset.theme = t;
    const pa = document.querySelector('[aria-label="Pause"]'); if (pa) pa.click();
  }, theme);
  await p.evaluate(() => document.fonts.ready);
  for (const sb of list.split(',')) {
    const [s, bb] = sb.split(':').map(Number);
    await p.evaluate((s, bb) => {
      const L = window.LESSON_STAGE, sc = L.scene(s, bb); sc.viewBox = L.viewBox; sc.grid = sc.grid !== false;
      IsoDiagram.Stage(document.getElementById('canvas'), sc);
      document.querySelectorAll('.ido-enter').forEach(e => { e.style.animation = 'none'; });
    }, s, bb);
    await new Promise(r => setTimeout(r, 400));
    const el = await p.$('#canvas');
    await el.screenshot({ path: path.join(outDir, `${theme}-${s}-${bb}.png`) });
  }
  await b.close();
  console.log('stage stills ->', outDir);
})();
