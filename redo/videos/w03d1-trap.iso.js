/* House 3D frames for "The copy-paste trap: three lines that broke" (w03d1-trap).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is an old city guide book: the rule changed after someone wrote it, and the road now ends at a closed gate.
   The token odds in "myth" are illustrative, made up to show a near tie; they are not measured values. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = { steer: 0 };
  window.CEN = { ask: [-119, 74], guide: [-57, 106], one: [-58, 47], steer: [0, 34], myth: [-63, 42], two: [-71, -21], three: [-108, 25], check: [-37, 120], moral: [-114, 59] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 175, -55], guide: [190, 252, -67], one: [190, 178, -112], steer: [190, 218, -119], myth: [190, 256, -102], two: [190, 180, -152], three: [190, 148, -127], check: [190, 258, -47], moral: [190, 175, -55] };
  var SLOT = { ask: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2] }, guide: { 0: [0, 0], 1: [0, 1], 2: [0, 2] }, one: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1], 5: [1, 2] }, steer: { 0: [0, 0] }, myth: {}, two: {}, three: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0], 5: [1, 1] }, check: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 4: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Three lines from an old tutorial', guide: 'An old guide book', one: 'Number one: temperature', steer: 'How to steer Claude now', myth: 'The temperature 0 myth',
    two: 'Number two: the key', three: 'Number three: content[0]', check: 'Check the result', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape, stop) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var g = back ? 1 - ease(f) : ease(f); if (stop != null) g = Math.min(g, stop);
    var p = G.pathAt(pts, g); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape, stop) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape, stop);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var LINES = ['temperature=0.7', 'api_key="sk-ant-..."', 'resp.content[0].text'];

  // the old call: tutorial -(V, 11)-> your code -(U, 13)-> Claude (ask, moral)
  var A = { tut: G.docs(-280, 70), app: G.app(-126, -7), cl: G.model(56, 84) };
  function chain(lt, o) {
    var a = D.Connect(A.tut, A.app, { variant: 'dashed' }), b = D.Connect(A.app, A.cl, { heads: 'both', variant: o.off ? 'off' : 'solid' });
    var ents = D.Docs({ x: A.tut.x, y: A.tut.y, highlight: o.hiTut }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.cl.x, y: A.cl.y, glow: o.glow });
    var over = name(A.tut, o.tutName || 'A 2025 tutorial', 'file') + name(A.app, 'Your code') + name(A.cl, 'Claude API');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }
  // the guide book: a visitor -(U, 10)-> a closed gate -(U, 10)-> the old town; the break: your code -(V, 6)-> a gate at its door
  var GB = { who: G.person(-308, -14), gate: G.gate(-168, 56), town: G.box(-28, 126, 56, 46), app: G.app(140, 112), door: G.gate(224, 70) };
  // the request: your code -(V, 8)-> the SDK check -(V, 11)-> Claude
  var R = { app: G.app(-196, 70), gate: G.gate(-84, 14), cl: G.model(70, -63) };
  // three providers around your code; the effort dial on the free corner
  var H = { app: G.app(0, 14), cl: G.model(168, -70), oa: G.model(168, 98), ol: G.model(-168, 98), dial: G.gauge(-168, -70) };
  // a shared batch: you and two other people -> one hosted model; the odds of two nearly tied tokens
  var M = { you: G.person(-294, -7), p2: G.person(-294, 147), model: G.model(-126, 77), odds: { x: 126, y: 70 } };
  // the key: your code -(V, 12)-> git history -(U, 12)-> anyone; then the environment variable -(V, 8)-> your code
  var KY = { docs: G.docs(-224, 42), git: G.dot(-56, -42, 34), anyone: G.person(112, 42), env: G.key(-336, 98) };
  // the reply as two blocks, and the model that wrote it
  var RB = { model: G.model(-280, 56), st: { x: -84, y: -63, hu: 34, hv: 34, t: 10, explode: true } };
  // the result card, and the max_tokens budget
  var CK = { form: G.form(-224, -7), bud: G.budget(56, 133, 16) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = chain(lt, { hiTut: lt < L[1], glow: lt >= f(0, .6) });
      var over = b.over + rail('Copy a clear Claude call, and run it today', 'ink', inA(lt, L[0] + .3));
      LINES.forEach(function (t, i) { over += col(i, t, 'sand', inA(lt, f(0, .35 + .15 * i))); });
      ['stops the run?', 'puts money at risk?', 'crashes on some calls?'].forEach(function (t, i) { over += col(4 + i, t, 'violet', inA(lt, f(1, .2 + .15 * i))); });
      over += rail('Which line does which? Pause, and make a guess.', 'violet', inA(lt, f(1, .75)), 1);
      var pk = loop(b.a.pts, lt, f(0, .3), L[1], 1.2, 'write', false, 'rect') + loop(b.b.pts, lt, f(0, .6), 99, 1.3, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    guide: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var shut = lt >= L[1], brk = lt >= L[3];
      var a = D.Connect(GB.who, GB.gate, { variant: 'solid' }), b = D.Connect(GB.gate, GB.town, { variant: shut ? 'off' : 'solid' });
      var dim = brk ? .35 : 1;
      var ents = fade(D.Person({ x: GB.who.x, y: GB.who.y, role: 'person', hold: 'book', face: 'right', highlight: lt < L[1] }) +
        D.Gate({ x: GB.gate.x, y: GB.gate.y, state: shut ? 'closed' : 'open', highlight: shut && lt < L[2] }) +
        D.Block({ x: GB.town.x, y: GB.town.y, a: 56, t: 46, mat: 'yellow', label: 'Old\ntown' }), dim);
      var over = fade(name(GB.who, 'A visitor with a guide book') + name(GB.gate, shut ? 'Closed road' : 'Open road', null, shut ? 'danger' : 'plain'), dim);
      over += rail('Correct on the day that someone wrote it', 'ink', inA(lt, L[0] + .3) * (shut ? 0 : 1));
      over += rail('The city changes a rule: no cars in the old town', 'sand', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (brk ? 0 : 1));
      var MAP = [['guide book = the tutorial', f(2, .2)], ['new rule = a new API version', f(2, .45)], ['closed road = the error you get', f(2, .75)]];
      MAP.forEach(function (m, i) { over += col(i, m[0], 'violet', inA(lt, m[1])); });
      if (brk) {
        var c = D.Connect(GB.app, GB.door, { variant: 'off' });
        ents += fade(D.App({ x: GB.app.x, y: GB.app.y, highlight: true }) + D.Gate({ x: GB.door.x, y: GB.door.y, state: 'closed', highlight: true }), inA(lt, L[3]));
        over += rail('The picture breaks: here the stop comes at your door', 'sand', inA(lt, L[3]));
        over += fade(name(GB.app, 'Your code') + P({ x: GB.app.x, y: G.under(GB.app) + 32, text: 'TypeError before anything is sent', tone: 'danger' }), inA(lt, f(3, .5)));
        return { links: fade(a.svg + b.svg, dim) + fade(c.svg, inA(lt, L[3])), ents: ents, packets: '', over: over };
      }
      var pk = ride(a.pts, lt, L[0] + .4, 1.6, 'req') + loop(a.pts, lt, L[1] + .3, L[2], 1.4, 'req', false, null, .96);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    one: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(R.app, R.gate, { variant: 'solid' }), b = D.Connect(R.gate, R.cl, { variant: 'off' });
      var ents = D.App({ x: R.app.x, y: R.app.y, highlight: lt < L[1] }) + D.Gate({ x: R.gate.x, y: R.gate.y, state: 'closed', highlight: lt < L[1] || (lt >= L[3] && lt < L[4]) }) +
        D.Model({ x: R.cl.x, y: R.cl.y, highlight: lt >= L[1] && lt < L[3] });
      var over = name(R.app, 'Your code') + name(R.gate, 'anthropic 2.x SDK') + name(R.cl, 'Claude API');
      over += pill(R.app.x, R.app.y - 64, 'temperature=0.7', 'sand', 1);
      over += pill(R.gate.x + 10, R.gate.y - 66, 'TypeError: nothing sent', 'danger', inA(lt, f(0, .4)));
      over += rail('A new API version: 2026-10-21', 'ink', inA(lt, L[1] + .2));
      over += col(0, 'a date string the client sends', 'plain', inA(lt, f(1, .45)));
      over += col(1, 'the server picks the rules', 'plain', inA(lt, f(1, .75)));
      over += col(2, 'the 2.x SDK: sent by default', 'violet', inA(lt, L[2] + .2));
      ['temperature: gone', 'top_p: gone', 'top_k: gone'].forEach(function (t, i) { over += col(3 + i, t, 'danger', inA(lt, f(2, .45 + .12 * i))); });
      over += pill(R.cl.x + 6, R.cl.y + 96, 'raw API: error 400', 'danger', inA(lt, f(3, .55)));
      over += rail('every request: temperature 1.0', 'sand', inA(lt, L[4] + .2), 1);
      var pk = loop(a.pts, lt, L[0] + .3, L[1], 1.3, 'req', false, null, .9) + loop(a.pts, lt, L[3] + .2, L[4], 1.3, 'req', false, null, .9);
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    steer: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var three = lt >= L[3];
      var c = D.Connect(H.app, H.cl, { heads: 'both' }), g = D.Connect(H.dial, H.app, { heads: 'end', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var o = D.Connect(H.app, H.oa, { heads: 'both' }), l = D.Connect(H.app, H.ol, { heads: 'both' });
      var v = lt < L[2] ? .5 : .1 + .85 * ease((lt - L[2] - .8) / 2.4);
      var ents = D.App({ x: H.app.x, y: H.app.y, highlight: lt >= L[1] && lt < L[2] }) + D.Model({ x: H.cl.x, y: H.cl.y, glow: true }) +
        fade(D.Gauge({ x: H.dial.x, y: H.dial.y, value: v, highlight: lt >= L[2] && !three }), lt >= L[2] ? 1 : .35);
      if (three) ents += fade(D.Model({ x: H.oa.x, y: H.oa.y, highlight: lt < f(3, .55) }) + D.Model({ x: H.ol.x, y: H.ol.y, mat: 'green', highlight: lt >= f(3, .55) }), inA(lt, L[3]));
      var over = name(H.app, 'Your code') + name(H.cl, 'Claude') + fade(name(H.dial, 'effort: low ... max'), lt >= L[2] ? 1 : .35);
      over += rail('Delete the line. Then how do you steer?', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('Tone and length: say them in the prompt', 'mint', inA(lt, L[1] + .2) * (three ? 0 : 1));
      over += col(0, 'effort: how hard it thinks', 'violet', inA(lt, f(2, .3)) * (three ? 0 : 1));
      var links = c.svg + fade(g.svg, lt >= L[2] ? 1 : .35);
      if (three) {
        links += fade(o.svg + l.svg, inA(lt, L[3]));
        over += fade(name(H.oa, 'OpenAI') + name(H.ol, 'Ollama (local)'), inA(lt, L[3]));
        over += rail('OpenAI: check the model page', 'ink', inA(lt, L[3] + .2));
        over += pill(H.oa.x + 30, H.oa.y + 82, 'GPT-6: steered by reasoning effort', 'sand', inA(lt, f(3, .3)));
        over += pill(H.ol.x - 20, H.ol.y + 82, 'temperature: local model only', 'mint', inA(lt, f(3, .7)), 'check');
      }
      var pk = loop(c.pts, lt, L[1] + .3, L[2], 1.3, 'msg', false, 'rect') + loop(g.pts, lt, L[2] + .6, L[3], 1.2, 'mine') +
        (three ? loop(l.pts, lt, f(3, .7), 99, 1.3, 'req') : '');
      return { links: links, ents: ents, packets: pk, over: over };
    },

    myth: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var batch = lt >= L[2], flip = lt >= f(2, .6);
      var a = D.Connect(M.you, M.model, { heads: 'end' }), b = D.Connect(M.p2, M.model, { heads: 'end' });
      var ents = D.Person({ x: M.you.x, y: M.you.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) + D.Model({ x: M.model.x, y: M.model.y, glow: batch });
      if (batch) ents += fade(D.Person({ x: M.p2.x, y: M.p2.y, role: 'customer', face: 'right' }), inA(lt, L[2]));
      var bars = [{ label: 'Friday', p: .41 }, { label: 'Monday', p: .40 }];
      ents += fade(D.Odds({ x: M.odds.x, y: M.odds.y, bars: bars, pick: flip ? 1 : 0, pct: true }), inA(lt, f(2, .45)));
      var over = name(M.you, 'You') + name(M.model, 'A hosted model');
      over += fade(Say({ x: -140, y: -44, text: 'Temperature 0: the same answer every time.', tone: 'ask', tail: 'bl', max: 240 }), inA(lt, L[0] + .3) * (lt < L[1] + .4 ? 1 : 0));
      over += rail('Never fully repeatable on hosted models', 'ink', inA(lt, L[1] + .2));
      if (batch) over += fade(name(M.p2, 'Other people'), inA(lt, L[2]));
      over += pill(M.model.x + 20, M.model.y - 76, 'one batch: the math changes slightly', 'sand', inA(lt, f(2, .2)));
      over += pill(M.odds.x + 10, M.odds.y + 96, flip ? 'a near tie: the winner flips' : 'a near tie', flip ? 'danger' : 'plain', inA(lt, f(2, .5)));
      over += pill(M.odds.x + 10, M.odds.y + 130, 'illustrative odds', 'plain', inA(lt, f(2, .5)));
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.3, 'req') + (batch ? loop(b.pts, lt, L[2] + .2, 99, 1.3, 'msg') : '');
      return { links: a.svg + (batch ? fade(b.svg, inA(lt, L[2])) : ''), ents: ents, packets: pk, over: over };
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var fix = lt >= L[2];
      var a = D.Connect(KY.docs, KY.git, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(KY.git, KY.anyone, { variant: lt >= f(1, .5) ? 'solid' : 'off' });
      var k = D.Connect(KY.env, KY.docs, { variant: 'solid' });
      var dim = fix ? .35 : 1;
      var ents = D.Docs({ x: KY.docs.x, y: KY.docs.y, highlight: lt < L[1] || fix }) + fade(D.Cylinder({ x: KY.git.x, y: KY.git.y, mat: 'purple', icon: 'database' }) +
        D.Person({ x: KY.anyone.x, y: KY.anyone.y, role: 'person', face: 'left', highlight: lt >= f(1, .5) && !fix }), dim);
      if (fix) ents += fade(D.Key({ x: KY.env.x, y: KY.env.y, highlight: true }), inA(lt, L[2]));
      var over = name(KY.docs, 'Your code', 'file') + fade(P({ x: KY.git.x, y: KY.git.y + 80, text: 'Git history', icon: 'database', tone: 'plain' }) + name(KY.anyone, 'Anyone with the repo', 'user'), dim);
      over += pill(KY.docs.x, KY.docs.y - 58, fix ? 'anthropic.Anthropic()' : LINES[1], fix ? 'mint' : 'danger', 1, fix ? 'check' : null);
      over += rail('This line works. The danger comes later.', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += pill(KY.git.x + 40, KY.git.y - 70, 'one commit: there for good', 'danger', inA(lt, f(1, .4)));
      over += pill(KY.anyone.x + 60, KY.anyone.y + 100, 'can spend your money', 'danger', inA(lt, f(1, .7)) * dim);
      if (fix) {
        over += rail('No argument: the client reads the environment', 'mint', inA(lt, L[2] + .2));
        over += fade(P({ x: KY.env.x + 20, y: KY.env.y + 40, text: 'ANTHROPIC_API_KEY', tone: 'violet' }), inA(lt, f(2, .4)));
      }
      var pk = loop(a.pts, lt, L[1] + .2, f(1, .6), 1.2, 'write', false, 'rect') + loop(b.pts, lt, f(1, .5), L[2], 1.3, 'mine') + (fix ? loop(k.pts, lt, f(2, .4), 99, 1.2, 'mine') : '');
      return { links: fade(a.svg + b.svg, dim) + (fix ? fade(k.svg, inA(lt, L[2])) : ''), ents: ents, packets: pk, over: over };
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var think = lt >= f(1, .5), k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : 1;
      var layers = think ? [{ name: 'thinking block', mat: 'purple' }, { name: 'text block', mat: 'green' }] : [{ name: 'text block', mat: 'green' }];
      var st = Object.assign({}, RB.st, { layers: layers, hot: k === 2 ? 0 : (k === 3 ? layers.length - 1 : null), side: 'right' });
      var ents = D.Model({ x: RB.model.x, y: RB.model.y, glow: lt >= L[1] }) + D.Stack(st);
      var over = name(RB.model, 'Claude');
      over += col(0, LINES[2], 'sand', 1);
      over += rail('Works on some calls, crashes on others. Why?', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(0, .75)) * (lt < L[1] ? 1 : 0), 1);
      over += rail('A model that thinks puts a thinking block first', 'ink', inA(lt, L[1] + .2) * (k === 1 ? 1 : 0));
      over += col(1, 'content[0] = the thinking block', 'danger', inA(lt, L[2] + .2));
      over += col(2, 'no text: the call crashes', 'danger', inA(lt, f(2, .55)));
      over += rail('Pick content blocks by type, never by position', 'mint', inA(lt, L[3] + .2));
      over += col(4, 'keep blocks of type "text"', 'mint', inA(lt, f(3, .35)), 'check');
      over += col(5, 'then join their text', 'mint', inA(lt, f(3, .65)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bud = lt >= L[2], full = lt >= L[3];
      var ents = D.Form({ x: CK.form.x, y: CK.form.y, title: 'result', rows: [{ label: 'stop', mark: lt >= L[1] ? 'ok' : null }, { label: 'tokens', mark: lt >= f(1, .3) ? 'ok' : null }, { label: 'id', mark: lt >= f(1, .6) ? 'ok' : null }], highlight: !bud });
      if (bud) {
        var parts = full ? [{ n: 16, label: 'thinking', mat: 'purple' }] : [{ n: 11, label: 'thinking', mat: 'purple' }, { n: 5, label: 'answer', mat: 'green' }];
        ents += fade(D.Budget({ x: CK.bud.x, y: CK.bud.y, cap: 16, parts: parts, highlight: true }), inA(lt, L[2]));
      }
      var over = name(CK.form, 'Print it first');
      over += rail('Check the result before you trust it', 'ink', inA(lt, L[0] + .3) * (bud ? 0 : 1));
      over += col(0, 'stop_reason: end_turn', 'mint', inA(lt, L[1] + .2));
      over += col(1, 'tokens in, tokens out: the bill', 'plain', inA(lt, f(1, .35)));
      over += col(2, 'request id: quote it in a ticket', 'plain', inA(lt, f(1, .65)));
      if (bud) {
        over += rail('max_tokens: one cap for thinking and answer', 'ink', inA(lt, L[2] + .2));
        over += fade(P({ x: CK.bud.x, y: CK.bud.y + 86, text: 'max_tokens', tone: 'violet' }), inA(lt, f(2, .3)));
      }
      if (full) {
        over += col(4, 'stop_reason: max_tokens', 'danger', inA(lt, L[3] + .2));
        over += col(5, 'and the text is empty', 'danger', inA(lt, f(3, .3)));
        over += col(6, 'raise max_tokens, try again', 'mint', inA(lt, f(3, .7)), 'check');
      }
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = chain(lt, { glow: true, tutName: 'Right once' });
      var over = b.over + rail('Right once. Then the rules changed under it.', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      var FIX = ['no temperature', 'no key in the code', 'text blocks by type'];
      FIX.forEach(function (t, i) { over += col(i, t, 'mint', inA(lt, f(1, .1 + .15 * i)), 'check'); });
      over += col(4, 'the shared helper: llm.py', 'violet', inA(lt, f(1, .65)));
      over += rail('A tutorial carries a date, even when it shows none', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(b.b.pts, lt, L[0] + .4, 99, 1.3, 'req') + loop(b.b.pts, lt, L[0] + 1.1, 99, 1.3, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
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
