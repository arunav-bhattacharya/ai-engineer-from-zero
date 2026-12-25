// Check of a page in the new form (partsform.py): the diagram is the map of the page, large, clean, in the middle and with its voice.
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/formcheck.js [--shot=FOLDER] LID [LID...]
//   It opens .work/preview/lessons/LID/index.html (preview.py builds it), or CHECK_BASE/lessons/LID/ of a server.
//   --shot saves FOLDER/LID.png: the last beat of each step, wide and phone. Look at it: the check does not see a poor picture.
//   --all with --shot shows every beat: FOLDER/LID-wide.png and FOLDER/LID-phone.png, one row for each step.
// It prints "LID form clean", or each fault with its step.beat. "no voice yet" is a note, and NEEDVOICE=1 makes it a fault.
const pptr = require(process.env.PPTR), path = require('path'), fs = require('fs'), LIB = require('./diagcheck-lib');
const SHOT = (process.argv.find(a => a.startsWith('--shot=')) || '').slice(7), ALL = process.argv.includes('--all'), IDS = process.argv.slice(2).filter(a => !a.startsWith('--')), ROOT = path.join(__dirname, '../..');
const URL_OF = l => process.env.CHECK_BASE ? `${process.env.CHECK_BASE}/lessons/${l}/` : 'file://' + path.join(ROOT, '.work/preview/lessons', l, 'index.html');
const PAGE = () => {
  const L = window.LESSON_STAGE, T = (window.LESSON_MEDIA || {}).tour || { steps: [] }, bad = [], parts = [...document.querySelectorAll('.sec .part__h span:last-child')].map(e => e.textContent.trim());
  if (!window.LESSON_FORM) return { bad: ['the page is not in the new form ("form": "one-video" in the record)'], note: [] };
  if (!L.phone) bad.push('the scene has no phone form (phone: a view box)'); if (L.labels !== .9) bad.push('the scene needs labels: .9');
  if (L.steps.length !== parts.length) bad.push(`${L.steps.length} steps, but ${parts.length} parts`);
  L.steps.forEach((s, i) => { if (s.t !== parts[i]) bad.push(`step ${i + 1} "${s.t}" and part "${parts[i]}" have different names`); if (s.sec !== i) bad.push(`step ${i + 1} has sec ${s.sec}, not ${i}`); if (T.steps[i] && T.steps[i].beats.length !== L.beats[i]) bad.push(`step ${i + 1}: ${L.beats[i]} beats in the scene, ${T.steps[i].beats.length} in the tour`); });
  if (T.steps.length !== L.steps.length) bad.push(`${T.steps.length} steps in the tour`);
  document.querySelectorAll('.nextq b').forEach((e, i) => { if (!e.textContent.trim() || e.textContent === 'undefined') bad.push(`part ${i + 1} has no next question`); });
  if (document.documentElement.scrollWidth > innerWidth) bad.push('the page scrolls sideways');
  const silent = T.steps.filter(s => s.silent).length; return { bad, note: silent ? [`no voice yet in ${silent} steps`] : [] };
};
const WALK = (size) => {   // every beat at one label size
  const D = IsoDiagram, L = LESSON_STAGE, ph = !!L.phone && matchMedia('(max-width: 600px)').matches, el = document.querySelector('#canvas'), bad = [], pill = [], W = ph ? 'phone' : 'wide';
  D.labelScale = size / 100; const fr = document.querySelector('.ido-stage').getBoundingClientRect(), mid = (fr.left + fr.right) / 2;
  for (let s = 0; s < L.steps.length; s++) for (let q = 0; q < L.beats[s]; q++) {
    const sc = L.scene(s, q, ph), at = `${W} ${size}% ${s + 1}.${q + 1}`; sc.viewBox = ph ? L.phone : L.viewBox; sc.grid = sc.grid !== false && L.grid !== false; D.labelBase = L.labels || 1; D.Stage(el, sc);
    const svg = el.querySelector('svg'), F = svg.getBoundingClientRect(), box = []; svg.querySelectorAll('.ido-enter').forEach(e => { e.style.animation = 'none'; }); let a = 1e9, z = -1e9, y0 = 1e9, y1 = -1e9;
    if (sc.hud) bad.push(at + ' has chips over the drawing (hud)');
    svg.querySelectorAll('.layer-ents > *, .layer-over > *, .layer-links > *').forEach(g => { const r = g.getBoundingClientRect(); if (r.width || r.height) { a = Math.min(a, r.left); z = Math.max(z, r.right); y0 = Math.min(y0, r.top); y1 = Math.max(y1, r.bottom); } });
    const off = Math.round((a + z) / 2 - mid), use = (z - a) / F.width;
    if (size === 100 && Math.abs(off) > (ph ? 10 : 12)) bad.push(`${at} stands ${Math.abs(off)} px too far ${off < 0 ? 'left' : 'right'} (free ${Math.round(a - F.left)} left, ${Math.round(F.right - z)} right)`);
    if (size === 100 && q === L.beats[s] - 1 && use < .6) bad.push(`${at} uses only ${Math.round(100 * use)}% of the width`);
    if (y0 < F.top - 1 || y1 > F.bottom + 1) bad.push(`${at} passes the ${y0 < F.top - 1 ? 'top' : 'bottom'} edge of the frame`);
    svg.querySelectorAll('.ido-pill, .ido-say').forEach(g => {
      const say = g.classList.contains('ido-say'), c = (say ? g.querySelector(':scope > path') : g.querySelector('rect')), C = (c || g).getBoundingClientRect(), all = g.getBoundingClientRect(), name = g.textContent.slice(0, 30);
      for (const t of g.querySelectorAll('text')) { const r = t.getBoundingClientRect(), m = t.getScreenCTM(); if (!say || t.classList.contains('ido-t-say')) { if (c && (r.left < C.left + 2 || r.right > C.right - 2)) bad.push(`${at} text wider than its card: ${name}`); } if (!say) pill.push(parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b)); }
      if (all.left < F.left - 1 || all.right > F.right + 1 || all.top < F.top - 1 || all.bottom > F.bottom + 1) bad.push(`${at} outside the frame: ${name}`); box.push([C, name]);
    });
    box.forEach(([m, x], i) => box.slice(i + 1).forEach(([c, y]) => { if (m.left < c.right - 1 && c.left < m.right - 1 && m.top < c.bottom - 1 && c.top < m.bottom - 1) bad.push(`${at} on each other: ${x} / ${y}`); }));
    if (size === 100 && window.diagCheck) window.diagCheck(svg, 6).forEach(x => bad.push(`${at} ${typeof x === 'string' ? x : JSON.stringify(x)}`));
  }
  const m = pill.sort((x, y) => x - y)[pill.length >> 1] || 0; if (size === 100 && m && m < (ph ? 9.4 : 13)) bad.push(`${W}: the labels are ${m.toFixed(1)} px, and ${ph ? 'about 10' : '13.7'} px is the size of the sample. Take a smaller view box (492 units wide, 360 on a phone)`);
  D.labelScale = 1; return { bad: [...new Set(bad)], label: m.toFixed(1) };
};
(async () => {
  let n = 0; if (SHOT) fs.mkdirSync(SHOT, { recursive: true });
  await require('./pagepool')(pptr, IDS, async p => { await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]); await p.evaluateOnNewDocument(LIB); p.__err = []; p.on('pageerror', e => p.__err.push(String(e.message || e).split('\n')[0])); }, async (p, l) => {
    const bad = [], note = [], lab = [], im = []; p.__err.length = 0;
    for (const w of [1280, 390]) {
      await p.setViewport({ width: w, height: 900, deviceScaleFactor: SHOT ? (w > 600 ? 1.2 : 2) : 1 }); await p.goto(URL_OF(l), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready); await new Promise(r => setTimeout(r, 700));
      if (!await p.evaluate(() => !!window.LESSON_STAGE)) return l + ' ERROR no lesson diagram on this page';
      const r = await p.evaluate(PAGE); bad.push(...r.bad); if (w > 600) note.push(...r.note); if (!await p.evaluate(() => !!window.LESSON_FORM)) break;
      for (const v of [115, 85, 100]) { const x = await p.evaluate(WALK, v); bad.push(...x.bad); if (v === 100) lab.push(x.label); }
      if (SHOT) for (const [s, q] of await p.evaluate(all => LESSON_STAGE.beats.flatMap((n, s) => all ? Array.from({ length: n }, (_, q) => [s, q]) : [[s, n - 1]]), ALL)) { await p.evaluate(([s, q]) => { IsoDiagram.labelScale = 1; AFZ.shot(s, q); }, [s, q]); await new Promise(r => setTimeout(r, 200)); await p.evaluate(() => document.querySelectorAll('#canvas .ido-enter').forEach(e => { e.style.animation = 'none'; })); im.push([w, await (await p.$('#canvas')).screenshot({ encoding: 'base64' }), s]); }
    }
    if (process.env.NEEDVOICE === '1') bad.push(...note.splice(0)); bad.push(...p.__err.map(e => 'script error: ' + e));
    if (SHOT && im.length) for (const [name, set] of ALL ? [['-wide', im.filter(x => x[0] > 600)], ['-phone', im.filter(x => x[0] < 600)]] : [['', im]]) {
      const q = await p.browser().newPage(), W = w => ALL ? (w > 600 ? 480 : 290) : (w > 600 ? 735 : 290), row = x => x.map(([w, d]) => `<img src="data:image/png;base64,${d}" style="width:${W(w)}px">`).join('');
      await q.setViewport({ width: ALL ? (name === '-wide' ? 1980 : 1220) : 1500, height: 800 });
      await q.setContent('<body style="margin:8px;background:#ccc">' + (ALL ? [...new Set(set.map(x => x[2]))].map(s => set.filter(x => x[2] === s)) : [set]).map(r => '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;margin-bottom:10px">' + row(r) + '</div>').join('')); await q.screenshot({ path: path.join(SHOT, l + name + '.png'), fullPage: true }); await q.close();
    }
    const u = [...new Set(bad)]; n += u.length;
    return l + (u.length ? ` ${u.length} form faults\n   ` + u.slice(0, 24).join('\n   ') + (u.length > 24 ? `\n   and ${u.length - 24} more` : '') : ' form clean') + `   (labels ${lab.join(' and ')} px${note.length ? '; ' + note.join('; ') : ''})`;
  });
  process.exitCode = n ? 1 : 0;
})();
