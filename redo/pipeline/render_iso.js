#!/usr/bin/env node
/* Render a House 3D video: headless Chrome draws each frame from time alone, ffmpeg encodes it.
   usage: node render_iso.js SCENE_JS TIMELINE_JSON OUT_MP4 [--scenes=a,b] [--stills=DIR] [--jobs=4] [--theme=origin|clean|house] [--nocheck]
   1280 x 720 viewport at deviceScaleFactor 2 = 2560 x 1440, 30 fps, JPEG q92 frames, H.264 CRF 20 veryfast yuv420p +faststart.
   One file per scene, rendered in parallel, then joined with the concat demuxer (-c copy). */
const fs = require('fs'), path = require('path'), os = require('os'), { spawn, execFileSync } = require('child_process');
const puppeteer = require(process.env.PPTR || 'puppeteer-core');
const [sceneJs, timelineJson, outMp4] = process.argv.slice(2);
const opt = Object.fromEntries(process.argv.slice(5).filter(a => a.startsWith('--')).map(a => a.slice(2).split('=')));
const SITE = path.join(__dirname, '..', 'site'), FPS = 30;
const TL = JSON.parse(fs.readFileSync(timelineJson, 'utf8'));
// The video's own setupMeasure names its face: new videos measure and draw in Inter (owner, 2026-12-12); a video
// written for Comfortaa keeps Comfortaa, so its labels still fit the boxes it was laid out for.
const SCENE_FONT = /setupMeasure[^\n]*\bInter\b/.test(fs.readFileSync(sceneJs, 'utf8')) ? 'Inter' : 'Comfortaa';
// --theme=origin (the Origin design system, owner 2026-12-13; every new or re-rendered House 3D video): the frame uses
// the site's Origin tokens, on a slightly warmer paper than the page (VIDEO_PAPER, owner), and draws and measures every
// label in Inter, whatever the scene names: the owner keeps Inter for House 3D videos (Manim keeps its own font).
const ORIGIN = opt.theme === 'origin';
const FONT = ORIGIN ? 'Inter' : SCENE_FONT;
const VIDEO_PAPER = process.env.VIDEO_PAPER || '#FAF5EA';
const SCENE_WEIGHT = (fs.readFileSync(sceneJs, 'utf8').match(/c\.font = '(\d+) /) || [0, '700'])[1];
// Origin frames draw bold labels one step lighter (700 to 600, owner) and measure them at that weight, so pills fit.
const WEIGHT = ORIGIN ? '600' : SCENE_WEIGHT;
const ORIGIN_SLAB = ['#F1EDE3', '#E7E2D6', '#DDD7C9', '#C9C2B1'];
// A new video (Inter) also draws on the Clean theme, the site default: frame-clean.css holds its light tokens and CLEAN_SLAB
// its plain slab (style.js slabOf for Clean). A Comfortaa video keeps frame-ds.css and the house slab. --theme=house|clean
// overrides the choice.
const THEME = opt.theme || (FONT === 'Inter' ? 'clean' : 'house');
const CLEAN_SLAB = ['#eff1f3', '#e8e8e8', '#e4e3e1', '#dcd8d4'];
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function framePage() {
  // The frames take their tokens from frame-ds.css, a frozen copy of the site's ds.css from before the Still Page redesign
  // (6ac0dfd9), not from redo/site/ds.css: a site restyle must not change how new renders look next to the live videos.
  const css = fs.readFileSync(path.join(__dirname, THEME === 'house' ? 'frame-ds.css' : 'frame-clean.css'), 'utf8') +
    (ORIGIN ? '\n' + ['origin.css', 'origin-site.css'].map(f => fs.readFileSync(path.join(SITE, f), 'utf8')).join('\n')  : '');
  return `<!doctype html><html data-theme="light"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${FONT.replace(/ /g, '+')}:wght@400..700&display=swap">
<style>${css}
${ORIGIN ? `:root{--paper:${VIDEO_PAPER}} #f svg text[font-weight="700"]{font-weight:600} #f svg text[font-weight="800"]{font-weight:700} .beat{font-weight:600!important}` : ''}
html,body{margin:0;width:1280px;height:720px;overflow:hidden;background:var(--paper)}
#f{position:relative;width:1280px;height:720px;font-family:'${FONT}',system-ui,sans-serif}
#f .ido-stage-svg, #f .ido-stage-svg text{font-family:'${FONT}',system-ui,sans-serif}
#c{position:absolute;inset:0}
#c svg{width:1280px;height:720px;display:block}
.beat{position:absolute;left:34px;top:28px;display:flex;gap:10px;align-items:center;font-weight:700;font-size:15px;color:var(--ink)}
.beat i{font-style:normal;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1.6px solid var(--ink);background:${ORIGIN ? 'var(--accent)' : 'var(--green)'};font-size:13px}
.big{position:absolute;left:0;right:0;text-align:center;font-weight:700;color:var(--ink);letter-spacing:-.3px}
.brand{position:absolute;right:30px;bottom:22px;font-size:12px;font-weight:700;color:var(--muted)}
.brand .z{font-style:normal;color:var(--ink);padding:0 2px;background:linear-gradient(transparent 56%,color-mix(in srgb,var(--accent,#F5B400) 45%,var(--paper)) 56%,color-mix(in srgb,var(--accent,#F5B400) 45%,var(--paper)) 94%,transparent 94%)}
</style></head><body><div id="f"><div id="c"></div><div class="beat" id="beat"></div><div id="big"></div><div class="brand">AI Engineer, <i class="z">from zero</i></div></div>
<script>${fs.readFileSync(path.join(SITE, 'bundle.js'), 'utf8')}</script>
<script>${fs.readFileSync(path.join(SITE, 'library.js'), 'utf8')}</script>
${THEME === 'clean' ? `<script>IsoDiagram.materialStops.slab = ${JSON.stringify(CLEAN_SLAB)};</script>` : ''}
${ORIGIN ? `<script>IsoDiagram.materialStops.slab = ${JSON.stringify(ORIGIN_SLAB)};</script>` : ''}
<script>window.TL = ${JSON.stringify(TL)};</script>
<script>${fs.readFileSync(sceneJs, 'utf8')}</script>
${ORIGIN ? `<script>window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '${WEIGHT} 10.5px "${FONT}"'; IsoDiagram.measure = function (t) { return c.measureText(t).width; }; };</script>` : ''}
</body></html>`;
}

async function renderScene(browser, html, sc, idx, file) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
  await page.goto('file://' + html, { waitUntil: 'networkidle0' });
  await page.evaluate(async (F) => { for (const w of [400, 500, 600, 700]) await document.fonts.load(w + ' 16px "' + F + '"'); await document.fonts.ready; window.setupMeasure(); }, FONT);
  // round the scene's start and end frame, not its length: per-scene rounding lost up to half a frame per scene, so an
  // 8-scene video came out about 0.08 s shorter than its voice (found on w06d4)
  const n = Math.round(sc.end * FPS) - Math.round(sc.start * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await page.evaluate((t) => window.draw(t), sc.start + i / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await page.close();
  process.stdout.write(`  scene ${idx + 1} ${sc.id}: ${n} frames\n`);
}

// The diagram check (owner rule, as for lesson stages): arrowheads clear of objects, no line under an object, label cards
// spaced and clear. It draws each scene 1.2 s after every narration line starts, and at its busiest moment.
async function checkDiagrams(browser) {
  const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  const html = path.join(os.tmpdir(), `iso-check-${process.pid}.html`); fs.writeFileSync(html, framePage());
  await page.goto('file://' + html, { waitUntil: 'networkidle0' });
  await page.evaluate(async (F) => { for (const w of [400, 500, 600, 700]) await document.fonts.load(w + ' 16px "' + F + '"'); window.setupMeasure(); }, FONT);
  await page.evaluate(require('./diagcheck-lib'));
  const bad = [];
  for (const sc of TL.scenes) {
    const ts = [...new Set([...(sc.lines || []).map(l => +(l.start + 1.2).toFixed(2)).filter(t => t < sc.end), await page.evaluate((id) => window.busiest(id), sc.id)])];
    for (const t of ts) {
      const r = await page.evaluate((t) => { window.draw(t); return window.diagCheck(document.querySelector('#c svg.ido-stage-svg') || document.querySelector('#c svg')); }, t);
      r.forEach(x => bad.push(`${sc.id} @${t.toFixed(1)}s: ${x}`));
    }
  }
  await page.close(); fs.unlinkSync(html);
  const uniq = [...new Set(bad)];
  console.log(uniq.length ? `diagram check: ${uniq.length} problems\n  ` + uniq.join('\n  ') : 'diagram check: clean');
  return uniq.length === 0;
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--hide-scrollbars', '--font-render-hinting=none'] });
  const ok = opt.nocheck != null || await checkDiagrams(browser);   // --nocheck skips it (never for a video that ships)
  if (!ok && !opt.stills) { await browser.close(); console.error('STOP: fix the diagram problems before the render'); process.exit(1); }
  if (opt.stills) {  // check before the full render: the busiest moment of each scene, full size
    fs.mkdirSync(opt.stills, { recursive: true });
    const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
    const html = path.join(os.tmpdir(), `iso-still-${process.pid}.html`); fs.writeFileSync(html, framePage());
    await page.goto('file://' + html, { waitUntil: 'networkidle0' });
    await page.evaluate(async (F) => { for (const w of [400, 500, 600, 700]) await document.fonts.load(w + ' 16px "' + F + '"'); window.setupMeasure(); }, FONT);
    for (const [i, sc] of TL.scenes.entries()) {
      const t = await page.evaluate((id) => window.busiest(id), sc.id);
      await page.evaluate((t) => window.draw(t), t);
      await page.screenshot({ path: path.join(opt.stills, `${String(i + 1).padStart(2, '0')}-${sc.id}.jpg`), type: 'jpeg', quality: 88 });
    }
    await browser.close(); console.log('stills ->', opt.stills); if (!ok) process.exit(1); return;
  }
  const want = opt.scenes ? opt.scenes.split(',') : TL.scenes.map(s => s.id);
  const work = TL.scenes.map((s, i) => [s, i]).filter(([s]) => want.includes(s.id));
  const dir = path.resolve(outMp4.replace(/\.mp4$/, '.parts')); fs.mkdirSync(dir, { recursive: true });
  // write the frame page once, before the jobs start: each job used to rewrite one shared file while another job's
  // page was loading it, so Chrome could read it half-written ("window.setupMeasure is not a function"; Weeks 6 and 9)
  const html = path.join(os.tmpdir(), `iso-frame-${process.pid}.html`); fs.writeFileSync(html, framePage());
  const jobs = +(opt.jobs || 4); let k = 0;
  await Promise.all(Array.from({ length: jobs }, async () => {
    while (k < work.length) { const [sc, i] = work[k++]; await renderScene(browser, html, sc, i, path.join(dir, `${String(i).padStart(2, '0')}.mp4`)); }
  }));
  await browser.close(); fs.unlinkSync(html);
  const list = path.join(dir, 'list.txt');
  fs.writeFileSync(list, TL.scenes.map((s, i) => `file '${path.join(dir, String(i).padStart(2, '0') + '.mp4')}'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-movflags', '+faststart', outMp4]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(TL.scenes[1] ? TL.scenes[1].start + 3 : 2), '-i', outMp4, '-frames:v', '1', '-q:v', '3', outMp4.replace(/\.mp4$/, '.jpg')]);
  console.log('video ->', outMp4);
})();
