/* House 3D frames for "The SDK stops temperature before a request leaves" (w03d1-trap).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even).
   One layout for the whole video, a mirror image about x = 0:
   - Your code (-168, 0) and the Claude API (168, 0): a mirror pair.
   - The SDK check (0, -84), a gate alone on the centre line at the top, on the road from your code to Claude.
   - The local model in the Ollama app (0, 84), alone on the centre line at the bottom.
   Links run on the grid axes: code -> SDK -> Claude along the top, code -> Ollama along the bottom.
   Highlight (explainer-video rules): the part in speech is at full strength with one accent bar under its name card;
   the other parts stay visible at 0.45. A line with no part in speech keeps every part at full strength.
   Facts (w03d1 part 5): the anthropic 2.x SDK sends API version 2026-10-21, which has no temperature, top_p or top_k;
   with anthropic 2.3.0 each raised a TypeError and no request went out; tone and length go in the prompt, thinking is
   set with effort; Ollama accepts temperature; llm.py sends temperature only to a model that accepts it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450], ACCENT = '#F5B400';
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}; TL.scenes.forEach(function (s, i) { SC[s.id] = s; s.i = i; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= .999 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, upto) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f) * (upto || 1)); return K({ x: p[0], y: p[1], kind: kind });
  }

  // ---- the places ------------------------------------------------------------------------------------------------------
  var CODE = G.app(-168, 0), CLA = G.server(168, 0), SDK = G.gate(0, -84), OLL = G.model(0, 84);
  var NOTE_Y = 150, RAIL_Y = -184;
  var NAMES = { code: 'Your code', cla: 'Claude API', sdk: 'The SDK: version 2026-10-21', oll: 'Ollama: local' };
  var NAMEAT = { code: [-168, 70], cla: [168, 70], sdk: [0, -142], oll: [0, G.under(OLL)] };

  var NOW = { ask: ['code', 'cla'], version: ['sdk', 'sdk', 'sdk'], gone: ['sdk', 'sdk'], stop: ['sdk', 'sdk', 'code'],
    instead: ['code', 'cla'], others: ['oll', 'code', null], moral: ['sdk', 'cla'] };
  var RAIL = { ask: 'An old line: temperature=0.7', version: 'The cause: the API version', gone: 'No sampling settings',
    stop: 'A TypeError, before a request leaves', instead: 'Tone in the prompt, thinking with effort', others: 'Ollama accepts temperature',
    moral: 'The old line stops on your Mac' };

  function card(text, x, y, now) {
    var s = P({ x: x, y: y, text: text, tone: 'plain' });
    if (now) s += '<rect x="' + (x - 17.5) + '" y="' + (y + 14) + '" width="35" height="3.8" rx="1.9" fill="' + ACCENT + '"/>';
    return s;
  }
  function pair(a, b, al) {
    return fade(P({ x: -250, y: NOTE_Y, text: a, tone: 'plain' }) + P({ x: 250, y: NOTE_Y, text: b, tone: 'plain' }), al);
  }

  function frame(sid, lt, L) {
    var k = 0; L.forEach(function (t, i) { if (lt >= t - .15) k = i; });
    var now = NOW[sid][k];
    var dim = function (p) { return now == null || now === p ? 1 : .45; };
    var blocked = sid === 'stop' || sid === 'moral' || sid === 'gone';
    var Lk = { a: D.Connect(CODE, SDK, {}), b: D.Connect(SDK, CLA, blocked ? { variant: 'cut', heads: 'none' } : {}), o: D.Connect(CODE, OLL, {}) };
    var lk = function (p, q) { return Math.max(dim(p), dim(q)) < 1 ? .6 : 1; };
    var links = fade(Lk.a.svg, lk('code', 'sdk')) + fade(Lk.b.svg, lk('sdk', 'cla')) + fade(Lk.o.svg, lk('code', 'oll'));
    var ents = fade(D.App({ x: CODE.x, y: CODE.y }), dim('code')) + fade(D.Server({ x: CLA.x, y: CLA.y, mat: 'orange' }), dim('cla')) +
      fade(D.Gate({ x: SDK.x, y: SDK.y, state: blocked ? 'closed' : 'open' }), dim('sdk')) + fade(D.Model({ x: OLL.x, y: OLL.y, mat: 'purple' }), dim('oll'));
    var over = '';
    ['code', 'cla', 'sdk', 'oll'].forEach(function (p) { over += fade(card(NAMES[p], NAMEAT[p][0], NAMEAT[p][1], now === p), dim(p)); });
    over += P({ x: 0, y: RAIL_Y, text: RAIL[sid], tone: 'ink' });
    // values: mirror pairs on the bottom row
    if (sid === 'version' && k >= 1) over += pair('the client sends a date', 'the server picks the rules', k === 1 ? cl((lt - L[1] - .3) / .4) : 1);
    if (sid === 'gone' && k === 1) over += pair('no temperature', 'no top_p, no top_k', cl((lt - L[1] - .3) / .4));
    if (sid === 'stop' && k === 1) over += pair('anthropic 2.3.0', 'TypeError', cl((lt - L[1] - .3) / .4));
    if (sid === 'stop' && k === 2) over += pair('no request leaves', 'no cost', cl((lt - L[2] - .3) / .4));
    if (sid === 'instead') over += k === 0 ? pair('tone and length:', 'in the prompt', cl((lt - L[0] - .3) / .4))
      : pair('thinking:', 'the effort setting', cl((lt - L[1] - .3) / .4));
    if (sid === 'others' && k >= 1) over += pair('temperature: only where', 'a model accepts it', k === 1 ? cl((lt - L[1] - .3) / .4) : 1);
    // packets: the call with temperature stops at the SDK; the call to Ollama goes through
    var pk = '';
    if (sid === 'ask') pk += ride(Lk.a.pts, lt, L[1] + .3, .8, 'req');
    if (sid === 'stop' && k <= 1) pk += ride(Lk.a.pts, lt, L[0] + .3, .9, 'poison', .82) + (lt > L[0] + 1.2 && lt < L[2] ? K({ x: G.pathAt(Lk.a.pts, .82)[0], y: G.pathAt(Lk.a.pts, .82)[1], kind: 'poison' }) : '');
    if (sid === 'others' && k === 0) pk += ride(Lk.o.pts, lt, L[0] + .2, .8, 'req');
    if (sid === 'moral' && k === 0) pk += ride(Lk.a.pts, lt, L[0] + .3, .9, 'poison', .82);
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = frame(s.id, lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = RAIL[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '';
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
