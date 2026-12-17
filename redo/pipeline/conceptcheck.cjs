// Check a concept video deck (conceptvideo.py deck) beat by beat, before and after the voice.
// For each beat of each step, at rest: the diagram check (diagcheck-lib.js: arrowheads, lines under objects, label
// cards spaced and clear), nothing drawn in the bottom 118 px (the place of the captions), nothing outside the frame,
// and a real panel inside the frame. It saves one PNG for each beat in .work/SLUG/beats/ and a contact sheet
// .work/SLUG/beats.png (needs ffmpeg). Exit 1 on a problem.
// usage: NODE_PATH=~/.cache/explainer-video/node_modules node redo/pipeline/conceptcheck.cjs w02d3-concept
const { chromium } = require('playwright-core'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SLUG = process.argv[2], ROOT = path.join(__dirname, '../..'), W = path.join(ROOT, '.work', SLUG), OUT = path.join(W, 'beats');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto('file://' + path.join(W, 'deck.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  await p.evaluate(require('./diagcheck-lib'));
  fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
  const n = await p.evaluate(() => CONCEPT.steps), bad = [];
  for (let s = 0; s < n; s++) {
    const nb = await p.evaluate((s) => CONCEPT.beats(s), s);
    for (let k = 0; k < nb; k++) {
      const r = await p.evaluate(([s, k]) => {
        CONCEPT.draw(s, k, false);
        const out = [], svg = document.querySelector('#c svg'), panel = document.getElementById('panel').classList.contains('is-on');
        if (!panel) window.diagCheck(svg).forEach(x => out.push(x));
        // the bottom 118 px and the frame edges: every drawn part of the scene, the header and the panel
        const parts = [...document.querySelectorAll('#c svg .layer-ents > *, #c svg .layer-over > *, #top, #brand')].concat(panel ? [document.getElementById('panel')] : []);
        parts.forEach(e => { const q = e.getBoundingClientRect(); if (!q.width) return;
          const name = (e.getAttribute('class') || e.id || e.tagName).slice(0, 30) + ' "' + (e.textContent || '').trim().slice(0, 24) + '"';
          if (q.bottom > 602.5) out.push('BOTTOM ' + name + ' reaches y ' + Math.round(q.bottom));
          if (q.left < 0 || q.right > 1280 || q.top < 0) out.push('FRAME ' + name + ' outside the frame'); });
        if (panel) { const pre = document.getElementById('pre'); if (pre.scrollWidth > pre.clientWidth + 1) out.push('PANEL lines wider than the panel'); }
        return out;
      }, [s, k]);
      r.forEach(x => bad.push(`step ${s + 1}.${k + 1}: ${x}`));
      await p.screenshot({ path: path.join(OUT, `s${String(s + 1).padStart(2, '0')}-b${k + 1}.png`) });
    }
  }
  // the poster: step 1 at its last beat
  const nb0 = await p.evaluate(() => CONCEPT.beats(0));
  await p.evaluate((k) => CONCEPT.draw(0, k, false), nb0 - 1);
  await p.screenshot({ path: path.join(W, 'poster.png') });
  await b.close();
  const files = fs.readdirSync(OUT).filter(f => f.endsWith('.png')).sort();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-pattern_type', 'glob', '-i', path.join(OUT, '*.png'), '-vf', `scale=426:-1,tile=6x${Math.ceil(files.length / 6)}:padding=4:color=white`, '-frames:v', '1', path.join(W, 'beats.png')]);
  errs.forEach(e => bad.push('PAGE ERROR ' + e));
  console.log(bad.length ? `${SLUG}: ${bad.length} problems\n  ` + bad.join('\n  ') : `${SLUG}: ${files.length} beats clean`);
  console.log('contact sheet:', path.join(W, 'beats.png'));
  process.exitCode = bad.length ? 1 : 0;
})();
