/* House 3D frames for "Old tricks to drop, and how to test a prompt" (w04d1-drop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is an old family recipe in a new oven: a tip tuned on one model needs a test batch on the next. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; rails sit on that centre line. The notes of a scene form two columns at the
  // same distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side,
  // row] puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  // CENX: scenes with a hub between a mirror pair keep the hub on the centre line (symfit fits only y there).
  window.CENX = { persona: -112, errors: -112, oven: -112, code: -112, samples: -112, runs: -112, limits: -112, moral: -112 };
  window.CEN = { ask: [-187, 46], persona: [-112, 83], errors: [-112, 113], noise: [-179, 76], oven: [-112, 76], code: [-112, 45], samples: [-112, 108], runs: [-112, 85], limits: [-112, 56], moral: [-112, 70] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 148, -54], persona: [190, 148, -54], errors: [190, 157, -63], noise: [190, 148, -54], oven: [190, 183, -59], code: [190, 148, -55], samples: [190, 216, -74], runs: [190, 215, -73], limits: [190, 161, -77], moral: [190, 215, -73] };
  var SLOT = { ask: { 1: [-1, 0], 2: [-1, 1], 3: [1, 0] }, persona: { 1: [-1, 0], 2: [-1, 1], 4: [1, 0], 6: [1, 1] }, errors: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2], 7: [1, 3] }, noise: { 0: [-1, 0], 1: [-1, 1], 3: [-1, 2], 4: [-1, 3], 6: [1, 0], 7: [1, 1] }, oven: { 1: [0, 0], 3: [0, 0], 4: [0, 1], 5: [0, 2] }, code: { 1: [-1, 0], 2: [-1, 1], 4: [1, 0], 5: [1, 1] }, samples: { 0: [-1, 0], 1: [-1, 1], 3: [1, 0], 4: [1, 1] }, runs: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0], 5: [1, 1] }, limits: { 1: [-1, 0], 3: [-1, 1], 4: [-1, 2], 6: [1, 0] }, moral: { 1: [-1, 0], 2: [-1, 1], 3: [1, 0] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'An older tutorial', persona: 'The expert line', errors: 'Two tricks that fail', noise: 'Three tricks that add noise', oven: 'An old recipe, a new oven',
    code: 'A prompt is code', samples: 'A small sample set', runs: 'Run it more than once', limits: 'Where this stops', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }

  // a prompt -(U)-> the model; a gauge or a die stands apart, at the mirror place of the prompt
  var T = { prompt: G.form(-252, -14), llm: G.model(-112, 56), gauge: G.gauge(28, -14), dice: G.dice(28, -14) };
  function tips(o) {
    var p = D.Connect(T.prompt, T.llm, {});
    var ents = D.Form({ x: T.prompt.x, y: T.prompt.y, title: o.title || 'Tips', rows: o.rows, mat: o.mat || 'yellow', highlight: o.hiPrompt }) +
      D.Model({ x: T.llm.x, y: T.llm.y, glow: true, mat: o.bad ? 'orange' : 'blue', highlight: o.hiLlm });
    var over = name(T.prompt, o.promptName || 'Older tutorial', 'file') + name(T.llm, 'The model');
    return { p: p, links: p.svg, ents: ents, over: over };
  }
  var TIPROWS = [{ label: 'expert' }, { label: 'temp: 0' }, { label: '$200 tip' }];
  // your code -(U)-> the API -(V)-> the model
  var A = { app: G.app(-252, -14), gate: G.gate(-112, 56), llm: G.model(28, -14) };
  // the recipe -(U)-> the oven -(V)-> the test batch
  var O = { recipe: G.form(-252, -14), oven: G.box(-112, 56, 56, 40), batch: G.trays(28, -14) };
  // the prompt -(U)-> the model <-(V)- the samples; the model -(V)-> the outputs
  var M = { prompt: G.form(-252, -14), samples: G.docs(-252, 126), llm: G.model(-112, 56), out: G.table(28, -14, 6, 2) };
  function bench(o) {
    var p = D.Connect(M.prompt, M.llm, {}), s = D.Connect(M.samples, M.llm, {}), r = D.Connect(M.llm, M.out, {});
    var ents = D.Form({ x: M.prompt.x, y: M.prompt.y, title: 'Prompt', rows: o.rows || [{ label: 'role' }, { label: 'rules' }, { label: 'format' }], mat: 'purple', highlight: o.hiPrompt }) +
      D.Docs({ x: M.samples.x, y: M.samples.y, count: o.count || 8, highlight: o.hiSamples }) + D.Model({ x: M.llm.x, y: M.llm.y, glow: true }) +
      D.Table({ x: M.out.x, y: M.out.y, rows: 6, cols: 2, status: o.status, highlight: o.hiOut });
    var over = name(M.prompt, 'Prompt', 'file') + name(M.samples, o.samplesName || 'Sample inputs', 'file') + name(M.llm, 'The model') + name(M.out, 'Outputs', 'file');
    return { p: p, s: s, r: r, links: p.svg + s.svg + r.svg, ents: ents, over: over };
  }
  // the samples -(U)-> the golden set -(V)-> the eval suite
  var Lm = { samples: G.docs(-252, -14), vault: G.vault(-112, 56), suite: G.table(28, -14, 6, 3) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = tips({ rows: TIPROWS, hiPrompt: lt < L[2] });
      var over = c.over + rail('Prompt tips: an older tutorial', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += col(1, 'you are a world-class expert', 'sand', inA(lt, f(1, .25)));
      over += col(2, 'temperature: 0', 'sand', inA(lt, f(1, .6)));
      over += col(3, 'I will tip you $200', 'sand', inA(lt, f(1, .85)));
      over += rail('Which tricks still help? Pause, and make a guess.', 'violet', inA(lt, L[2] + .3));
      var pk = loop(c.p.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    persona: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, exp = lt >= L[1];
      var rows = [{ label: 'expert', mark: exp && lt < L[2] ? 'bad' : null }, { label: 'temp: 0' }, { label: '$200 tip' }];
      if (lt >= L[2]) rows[0] = { label: 'role: tone', mark: 'ok' };
      var c = tips({ rows: rows, hiPrompt: exp });
      var ents = c.ents + fade(D.Gauge({ x: T.gauge.x, y: T.gauge.y, value: .5, highlight: exp && lt < L[2] }), inA(lt, L[1]));
      var over = c.over + fade(name(T.gauge, 'Accuracy'), inA(lt, L[1]));
      over += col(1, 'some fail with an error', 'danger', inA(lt, f(0, .3)));
      over += col(2, 'some never worked well', 'danger', inA(lt, f(0, .7)));
      over += col(4, 'Wharton: no reliable gain', 'plain', inA(lt, f(1, .55)), 'file');
      over += col(6, 'a role: for tone and focus', 'mint', inA(lt, L[2] + .2), 'check');
      var pk = loop(c.p.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: ents, packets: pk, over: over };
    },

    errors: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shut = (lt >= L[1] && lt < f(1, .55)) || (lt >= L[2] && lt < L[3]);
      var a = D.Connect(A.app, A.gate, {}), m = D.Connect(A.gate, A.llm, {});
      var ents = D.App({ x: A.app.x, y: A.app.y, highlight: lt < L[1] }) + D.Gate({ x: A.gate.x, y: A.gate.y, state: shut ? 'closed' : 'open', highlight: shut }) +
        D.Model({ x: A.llm.x, y: A.llm.y, glow: true });
      var over = name(A.app, 'Your code') + name(A.gate, 'The API') + name(A.llm, 'The model');
      over += col(0, 'prefill: an assistant "{"', 'sand', inA(lt, L[0] + .3));
      over += col(1, 'Claude 4.6+: 400 error', 'danger', inA(lt, L[1] + .2));
      over += col(2, 'use structured output', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(4, 'temperature: 0', 'sand', inA(lt, L[2] + .2));
      over += col(5, 'Claude: rejected', 'danger', inA(lt, f(2, .45)));
      over += col(6, 'GPT-6 docs: effort, not temperature', 'sand', inA(lt, f(2, .75)));
      over += col(7, 'close the gaps instead', 'mint', inA(lt, L[3] + .2), 'check');
      var bad = shut ? 'poison' : 'req';
      var pk = loop(a.pts, lt, .3, 99, 1.2, lt < L[3] ? bad : 'req') + (shut ? '' : loop(m.pts, lt, .9, 99, 1.2, 'msg', false, 'rect'));
      return { links: a.svg + m.svg, ents: ents, packets: pk, over: over };
    },

    noise: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var rows = [{ label: 'do not ×12', mark: lt >= f(0, .3) ? 'bad' : null }, { label: '$200 tip', mark: lt >= L[1] ? 'bad' : null }, { label: 'double-check', mark: lt >= L[2] ? 'bad' : null }];
      var c = tips({ title: 'Prompt', rows: rows, mat: 'purple', promptName: 'Prompt', hiPrompt: true });
      var over = c.over + rail('Tricks that add noise', 'sand', inA(lt, L[0] + .2));
      over += col(0, 'do not, do not, do not …', 'danger', inA(lt, f(0, .35)));
      over += col(1, 'say what to do', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(3, 'I will tip you $200', 'danger', inA(lt, L[1] + .3));
      over += col(4, 'Eugene Yan: not needed', 'plain', inA(lt, f(1, .6)), 'file');
      over += col(6, 'double-check everything', 'danger', inA(lt, L[2] + .3));
      over += col(7, 'Opus 5 checks its own work', 'plain', inA(lt, f(2, .45)));
      var pk = loop(c.p.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    oven: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, burn = lt >= f(1, .55) && lt < L[2], test = lt >= L[2], map = lt >= L[3];
      var r = D.Connect(O.recipe, O.oven, {}), b = D.Connect(O.oven, O.batch, {});
      var bins = []; for (var i = 0; i < 6; i++) bins.push({ n: test && i === 0 ? 2 : 0, hit: test && i === 0 });
      var ents = fade(D.Form({ x: O.recipe.x, y: O.recipe.y, title: 'Recipe', rows: [{ label: '40 min' }], mat: 'yellow', highlight: lt >= L[1] && lt < f(1, .5) }), inA(lt, L[1])) +
        fade(D.Block({ x: O.oven.x, y: O.oven.y, a: 56, t: 40, mat: burn ? 'orange' : 'slab', icon: false, label: 'oven', highlight: burn }), inA(lt, L[1])) +
        fade(D.Trays({ x: O.batch.x, y: O.batch.y, bins: bins, mat: 'green', highlight: test && !map }), inA(lt, L[2]));
      var over = fade(name(O.recipe, 'Old family recipe', 'file') + name(O.oven, 'New oven, runs hotter'), inA(lt, L[1])) + fade(name(O.batch, 'One small test batch'), inA(lt, L[2]));
      over += rail('But that trick worked for me', 'sand', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += pill(CX, 0, 'It did, on an older model.', 'plain', inA(lt, f(0, .6)) * (lt < L[1] ? 1 : 0));
      over += col(1, 'the cake burns', 'danger', inA(lt, f(1, .7)) * (map ? 0 : 1));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3] + .1));
      ['the recipe = the tip', 'the oven = the model', 'test batch = your samples'].forEach(function (t, i) { over += col(i + 3, t, 'violet', inA(lt, f(3, .2 + .25 * i))); });
      var pk = (lt >= L[1] ? ride(r.pts, lt, L[1] + .4, 1.3, 'mine') : '') + (test ? loop(b.pts, lt, L[2] + .2, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: fade(r.svg + b.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    code: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fuzzy = lt >= L[1];
      var c = tips({ title: 'Prompt', rows: [{ label: 'role' }, { label: 'rules' }, { label: 'format' }], mat: 'purple', promptName: 'Prompt = code', hiPrompt: lt < L[1] });
      var ents = c.ents + fade(D.Dice({ x: T.dice.x, y: T.dice.y, value: 1 + Math.floor(lt * 1.3) % 6, highlight: fuzzy && lt < L[2] }), inA(lt, L[1]));
      var over = c.over + fade(name(T.dice, 'A fuzzy interpreter'), inA(lt, L[1]));
      over += col(1, 'Anthropic: test it again', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(2, 'on every new model', 'mint', inA(lt, f(0, .65)), 'check');
      over += rail('A prompt is code on a fuzzy interpreter', 'ink', inA(lt, L[1] + .2));
      over += col(4, 'run real-looking inputs', 'plain', inA(lt, L[2] + .3));
      over += col(5, 'read the outputs', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(c.p.pts, lt, .4, 99, 1.3, 'mine');
      return { links: c.links, ents: ents, packets: pk, over: over };
    },

    samples: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ch = lt >= L[1];
      var st = ['ok', 'ok', 'bad', 'ok', 'bad', 'ok'].map(function (s, i) { return lt >= .6 + .5 * i ? (ch && lt >= f(1, .55) ? 'ok' : s) : null; });
      var c = bench({ rows: [{ label: 'role' }, { label: 'rules', mark: ch ? 'ok' : null }, { label: 'format' }], hiPrompt: ch && lt < f(1, .5), hiSamples: !ch, status: st, hiOut: lt >= f(1, .55) });
      var over = c.over + col(0, '5 to 10 sample inputs', 'plain', inA(lt, L[0] + .3));
      over += col(1, 'ugly ones: typos, gaps', 'sand', inA(lt, f(0, .6)));
      over += col(3, 'change one part at a time', 'violet', inA(lt, L[1] + .2));
      over += col(4, 'run every sample again', 'mint', inA(lt, f(1, .55)), 'check');
      var pk = loop(c.s.pts, lt, .3, 99, 1.2, 'req') + loop(c.r.pts, lt, .9, 99, 1.2, 'msg', false, 'rect') + (ch ? ride(c.p.pts, lt, L[1] + .2, 1.3, 'mine') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    runs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[2];
      var c = bench({ count: 1, samplesName: 'One input', rows: [{ label: 'role' }, { label: 'rules', mark: lt >= f(2, .5) ? 'ok' : lt >= L[1] ? 'bad' : null }, { label: 'format' }],
        hiPrompt: lt >= L[1], hiSamples: lt < L[1], status: [lt >= .8 ? 'ok' : null, lt >= 1.8 ? 'bad' : null, lt >= 2.8 ? 'bad' : null], hiOut: lt < L[1] });
      var over = c.over + col(0, 'run 1: three bullets', 'plain', inA(lt, .8));
      over += col(1, 'run 2: a long paragraph', 'sand', inA(lt, 1.8));
      over += col(2, 'run 3: no amount', 'sand', inA(lt, 2.8));
      over += rail('Pause, and make a guess', 'violet', inA(lt, f(0, .8)) * (lt < L[1] ? 1 : 0), 1);
      over += rail('Something in the prompt is still unclear', 'danger', inA(lt, L[1] + .2) * (fix ? 0 : 1));
      over += col(4, 'which part prevents it?', 'violet', inA(lt, L[2] + .3));
      over += col(5, 'fix that part', 'mint', inA(lt, f(2, .6)), 'check');
      var pk = loop(c.s.pts, lt, .2, L[1], 1, 'req') + loop(c.r.pts, lt, .6, L[1], 1, 'msg', false, 'rect') + (fix ? ride(c.p.pts, lt, f(2, .5), 1.3, 'mine') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, gold = lt >= L[1], suite = lt >= L[2];
      var a = D.Connect(Lm.samples, Lm.vault, {}), b = D.Connect(Lm.vault, Lm.suite, {});
      var ents = D.Docs({ x: Lm.samples.x, y: Lm.samples.y, count: 8, highlight: lt < L[1] }) +
        fade(D.Vault({ x: Lm.vault.x, y: Lm.vault.y, highlight: gold && !suite }), inA(lt, L[1])) +
        fade(D.Table({ x: Lm.suite.x, y: Lm.suite.y, rows: 6, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'ok', 'ok'], highlight: suite }), inA(lt, L[2]));
      var over = name(Lm.samples, 'Samples', 'file') + fade(name(Lm.vault, 'Golden set'), inA(lt, L[1])) + fade(name(Lm.suite, 'Eval suite', 'file'), inA(lt, L[2]));
      over += rail('Where does this stop?', 'ink', inA(lt, L[0] + .2) * (gold ? 0 : 1));
      over += col(1, 'read by eye: does not scale', 'danger', inA(lt, f(0, .5)));
      over += col(3, 'Prompt templates and versions', 'violet', inA(lt, L[1] + .3), 'file');
      over += col(4, 'inputs + expected outputs', 'plain', inA(lt, f(1, .65)));
      over += col(6, 'eval suite: scores for you', 'mint', inA(lt, f(2, .55)), 'check');
      var pk = (gold ? loop(a.pts, lt, L[1] + .3, 99, 1.3, 'req') : '') + (suite ? loop(b.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: fade(a.svg, inA(lt, L[1])) + fade(b.svg, inA(lt, L[2])), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = bench({ status: ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'], hiPrompt: lt >= L[1] && lt < f(1, .35), hiSamples: lt >= f(1, .35) && lt < f(1, .7), hiOut: lt >= f(1, .7) });
      var over = c.over + rail('Which tricks still help?', 'ink', inA(lt, L[0] + .2) * (lt < f(0, .45) ? 1 : 0));
      over += rail('Trust a trick only after your own tests', 'mint', inA(lt, f(0, .5)));
      over += col(1, 'change one part', 'violet', inA(lt, L[1] + .2));
      over += col(2, 'run every sample again', 'violet', inA(lt, f(1, .35)));
      over += col(3, 'read the outputs', 'mint', inA(lt, f(1, .7)), 'check');
      over += rail('Next: solved examples to copy', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.p.pts, lt, .3, 99, 1.3, 'mine') + loop(c.s.pts, lt, .9, 99, 1.3, 'req') + loop(c.r.pts, lt, 1.5, 99, 1.3, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
