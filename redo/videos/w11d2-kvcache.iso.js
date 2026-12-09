/* House 3D frames for "Will it fit? Part two: the KV cache" (w11d2-kvcache).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'What grew?', familiar: 'Data files and connections', what: 'Keys and values', break: 'A small cache?', predict: 'Make a guess', grows: 'It keeps growing', name: 'The small default', guard: 'Raise it on purpose', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // M: a long contract -U-> the model -V-> the memory of the laptop (a tray of 16 cells, 1 GB each)
  var ML = { doc: G.docs(-238, 21), model: G.model(-126, 77), tray: G.budget(84, -28, 16), clock: G.stopwatch(266, 63) };
  // D: the data files (a cylinder) and the memory of the database server (a tray of 16 cells); no links
  var DL = { tray: G.budget(98, 7, 16) };
  // W: four tokens as bricks along V -U-> the layers -V-> the KV cache (a ledger)
  var TOK = [[-308, -56], [-280, -70], [-252, -84], [-224, -98]];
  var WL = { stack: { x: -112, y: -42 }, ledger: G.ledger(56, 42) };
  // F: the example shape on a form, and the formula
  var FL = { form: G.form(-196, 14), tray: G.budget(98, -21, 16) };
  // C: a bar chart of memory: the weights and the cache at three context lengths
  var CL = { chart: G.odds(28, 42, 4, 4) };
  // R: three requests -> the memory tray
  var RL = { a: G.person(-238, -21), b: G.person(-238, 91), c: G.person(-14, 91), app: G.app(-126, 35), tray: G.budget(84, -70, 16) };
  // N: a long document -V-> the context window (a tray of 8 cells, 500 tokens each)
  var NL = { doc: G.docs(-224, 56), win: G.budget(-28, -42, 8) };

  function mem(cache, o) {  // the parts of the memory tray: 5 GB of weights, then the cache
    var p = [{ n: 5, label: 'weights', mat: 'blue' }];
    (Array.isArray(cache) ? cache : (cache > 0 ? [cache] : [])).forEach(function (n, i) { if (n > 0) p.push({ n: n, label: n >= 3 ? (o && o.labels ? o.labels[i] : 'cache') : '', mat: 'orange' }); });
    return p;
  }

  var S = {
    pickup: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cache = on(1) ? Math.round(1 + 11 * cl((lt - L[1] - .6) / 3)) : 0;
      var Lk = { dm: on(1) ? D.Connect(ML.doc, ML.model, { variant: 'solid' }) : null, mt: D.Connect(ML.model, ML.tray, { variant: 'solid' }) };
      var ents = D.Model({ x: ML.model.x, y: ML.model.y, mat: 'blue', highlight: lt < L[1] }) + D.Budget({ x: ML.tray.x, y: ML.tray.y, cap: 16, parts: mem(cache), highlight: on(1) }) +
        fade(D.Docs({ x: ML.doc.x, y: ML.doc.y, count: 9, highlight: on(1) && lt < L[1] + 3 }), inA(lt, L[1])) +
        fade(D.Stopwatch({ x: ML.clock.x, y: ML.clock.y, value: .9, highlight: true }), inA(lt, L[1] + 3.6));
      var over = name(ML.model, '5 GB model', 'file') + P({ x: ML.tray.x, y: G.under(ML.tray), text: 'the laptop: 16 GB, 1 GB a cell' });
      over += fade(name(ML.doc, 'a long contract', null, 'sand'), inA(lt, L[1] + .2));
      over += fade(name(ML.clock, 'slows to a crawl', null, 'danger'), inA(lt, L[1] + 3.8));
      over += rail('The weights did not grow. So what grew?', 'ink', inA(lt, L[1] + 4.6));
      var pk = loop(Lk.mt.pts, lt, .4, 99, 1.4, 'write') + (Lk.dm ? loop(Lk.dm.pts, lt, L[1] + .4, 99, 1.2, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var conns = on(1) ? [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1].slice(0, Math.round(3 + 9 * cl((lt - L[1]) / 2.4))) : [1, 1, 1].slice(0, Math.round(3 * cl((lt - 3) / 1.2)));
      var parts = [{ n: 5, label: 'data', mat: 'purple' }].concat(conns.map(function () { return { n: 1, mat: 'orange' }; }));
      var ents = D.Cylinder({ x: -210, y: -42, rx: 34, h: 40, mat: 'purple', icon: 'file' }) + D.Budget({ x: DL.tray.x, y: DL.tray.y, cap: 16, parts: parts, highlight: on(1) && lt < L[1] + 3 });
      var over = P({ x: -210, y: 22, text: 'data files on disk' }) + P({ x: DL.tray.x, y: G.under(DL.tray), text: 'memory of the database server' });
      over += pill(-200, -150, 'each open connection holds some memory', 'sand', inA(lt, 2.6));
      over += pill(200, -150, 'too many busy connections: out of memory', 'danger', inA(lt, L[1] + 1.4));
      over += col([['the weights = the data files', 'mint'], ['the KV cache = the memory of a connection', 'mint']], -150, 110, lt, L[1] + 3.6, 1.6);
      return { links: '', ents: ents, packets: '', over: over };
    },
    what: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var layers = [{ name: 'layer 3', mat: 'blue' }, { name: 'layer 2', mat: 'blue' }, { name: 'layer 1', mat: 'blue' }];
      var toLedger = D.Connect({ x: WL.stack.x, y: WL.stack.y, a: 46, t: 10 }, WL.ledger, { variant: on(1) ? 'solid' : 'dashed' });
      var bricks = TOK.map(function (p, i) { return D.Brick({ x: p[0], y: p[1], n: 1, mat: 'purple', highlight: on(2) && i === 3 && lt < L[2] + 3 }); }).join('');
      var ents = bricks + D.Stack({ x: WL.stack.x, y: WL.stack.y, hu: 32, hv: 32, t: 9, gap: 18, layers: layers, hot: on(0) && lt < L[1] ? 1 : null, side: 'left' }) +
        fade(D.Ledger({ x: WL.ledger.x, y: WL.ledger.y, rows: on(2) ? 8 : 6, highlight: on(1) }), inA(lt, L[1]));
      var over = pill(-266, -140, 'tokens', 'plain', 1);
      over += pill(80, -150, 'each token looks back at the tokens before it: attention', 'plain', span(lt, .6, L[1]));
      over += pill(80, -150, 'a key and a value per token, per layer', 'violet', inA(lt, L[1] + .4));
      over += fade(name(WL.ledger, 'the KV cache', null, 'sand'), inA(lt, L[1] + 3.6));
      over += pill(40, 165, 'without it: token 1,001 redoes 1,000 tokens', 'danger', span(lt, L[2] + .3, L[2] + 4.4));
      over += pill(40, 165, 'with it: one new key and value, a lookup for the rest', 'mint', inA(lt, L[2] + 4.4));
      var pk = on(1) ? loop(toLedger.pts, lt, L[1] + .6, on(2) ? L[2] + 4.4 : 99, 1.2, 'write') : '';
      if (on(2) && lt > L[2] + 4.4) pk += loop(toLedger.pts, lt, L[2] + 4.6, 99, 1.2, 'back', true);
      return { links: on(1) ? toLedger.svg : '', ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var rows = on(2) ? [{ label: 'layers: 32', mark: 'ok' }, { label: 'KV heads: 8', mark: 'ok' }, { label: 'head size: 128', mark: 'ok' }] : [{}, {}, { short: true }];
      var ents = D.Budget({ x: FL.tray.x, y: FL.tray.y, cap: 16, parts: mem(1) }) + fade(D.Form({ x: FL.form.x, y: FL.form.y, rows: rows, highlight: on(2) }), inA(lt, L[1]));
      var over = P({ x: FL.tray.x, y: G.under(FL.tray), text: 'the laptop: 16 GB, 1 GB a cell' });
      over += rail('The obvious guess: a few numbers per token, a small cache', 'ink', span(lt, .3, L[1]));
      over += rail('2 × tokens × layers × heads × head size', 'violet', inA(lt, L[1] + .2));
      over += pill(0, -140, '2 = one key + one value', 'plain', inA(lt, L[1] + 4.2));
      over += fade(name(FL.form, 'an example 8B shape, 16 bits'), inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'weights', p: 5 / 17, t: '5 GB' }, { label: '4K tokens', p: .5 / 17, t: on(0) && lt > 3.4 ? '0.5' : '' },
        { label: '33K tokens', p: 4.3 / 17, t: lt > 6.6 ? '4.3' : '' }, { label: '131K tokens', p: on(2) ? 1 : .02, t: on(2) ? '17 GB' : '?' }];
      var shown = 1 + (lt > 3.4 ? 1 : 0) + (lt > 6.6 ? 1 : 0) + (on(1) ? 1 : 0);
      var ents = D.Odds({ x: CL.chart.x, y: CL.chart.y, gap: 4, max: 170, bars: bars.slice(0, shown), pct: true, mat: 'orange', pick: 0, highlight: on(2) });
      var over = P({ x: CL.chart.x - 60, y: G.under(CL.chart) + 8, text: 'memory in GB: the 4-bit weights and the cache' });
      over += pill(-210, -150, 'per token: about 131 KB', 'violet', inA(lt, .8));
      over += rail('Pause and guess: 131K tokens?', 'ink', span(lt, L[1] + .2, L[2]));
      over += pill(240, -60, 'far more than the weights', 'danger', inA(lt, L[2] + 1.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    grows: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { a: D.Connect(RL.a, RL.app, { variant: 'solid' }), t: D.Connect(RL.app, RL.tray, { variant: 'solid' }) };
      if (on(1)) { Lk.b = D.Connect(RL.b, RL.app, { variant: 'solid' }); Lk.c = D.Connect(RL.c, RL.app, { variant: 'solid' }); }
      var cache = !on(1) ? [Math.round(1 + 3 * cl((lt - 1.4) / 4))] : [4, 4, 4];
      var ents = D.Person({ x: RL.a.x, y: RL.a.y, role: 'customer', face: 'right' }) + D.App({ x: RL.app.x, y: RL.app.y }) + D.Budget({ x: RL.tray.x, y: RL.tray.y, cap: 16, parts: mem(cache, { labels: ['request 1', 'request 2', 'request 3'] }), highlight: on(1) }) +
        fade(D.Person({ x: RL.b.x, y: RL.b.y, role: 'customer', face: 'right' }) + D.Person({ x: RL.c.x, y: RL.c.y, role: 'customer', face: 'left' }), inA(lt, L[1]));
      var over = P({ x: 290, y: -40, text: 'the laptop: 16 GB, 1 GB a cell' }) + name(RL.app, 'Ollama');
      over += pill(-40, -150, 'a connection: fairly flat · a KV cache: grows with every token', 'sand', inA(lt, .8));
      over += pill(220, 130, 'each request keeps its own cache', 'danger', inA(lt, L[1] + .6));
      over += pill(220, 164, 'Ollama FAQ: parallel requests × context length', 'violet', inA(lt, L[1] + 3.4));
      var pk = loop(Lk.a.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.t.pts, lt, 1.2, 99, 1.4, 'write') + (Lk.b ? loop(Lk.b.pts, lt, L[1] + .4, 99, 1.4, 'req') + loop(Lk.c.pts, lt, L[1] + .8, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var dw = D.Connect(NL.doc, NL.win, { variant: 'solid' });
      var parts = on(1) ? [{ n: 8, label: 'read', mat: 'purple' }, { n: 6, label: 'cut, no error', dim: true }] : [{ n: 8, label: 'about 4,000 tokens', mat: 'purple' }];
      var ents = D.Docs({ x: NL.doc.x, y: NL.doc.y, count: 9, highlight: on(1) }) + D.Budget({ x: NL.win.x, y: NL.win.y, cap: 8, parts: parts, highlight: lt < L[1] });
      var over = name(NL.doc, 'a long document') + P({ x: NL.win.x + 30, y: G.under(NL.win) + 4, text: 'the default context window' });
      over += rail('Under 24 GB of GPU memory: a window of about 4,000 tokens', 'ink', inA(lt, 1.4));
      over += pill(220, 60, 'so the cache stays small', 'mint', inA(lt, L[1]));
      over += pill(220, 94, 'half the document is ignored, and nothing tells you', 'danger', inA(lt, L[1] + 2.6));
      var pk = loop(dw.pts, lt, .4, 99, 1.4, 'req');
      return { links: dw.svg, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Budget({ x: FL.tray.x, y: FL.tray.y, cap: 16, parts: mem(on(1) ? 5 : 0, { labels: ['cache'] }), highlight: on(1) });
      var over = P({ x: FL.tray.x, y: G.under(FL.tray), text: 'the laptop: 16 GB, 1 GB a cell' });
      over += rail('Need more context? Raise it on purpose', 'ink', inA(lt, .3));
      over += col([['the context slider in the Ollama settings', 'plain'], ['or the options of one request', 'plain']], -210, -100, lt, 2.4, 2.4);
      over += pill(-150, 140, 'weights + cache, before you pick a model', 'mint', inA(lt, L[1] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mt: D.Connect(ML.model, ML.tray, { variant: 'solid' }) };
      var ents = D.Model({ x: ML.model.x, y: ML.model.y, mat: 'blue' }) + D.Budget({ x: ML.tray.x, y: ML.tray.y, cap: 16, parts: mem(4, { labels: ['cache'] }), highlight: on(1) });
      var over = name(ML.model, '5 GB model', 'file') + P({ x: ML.tray.x, y: G.under(ML.tray), text: 'the laptop: 16 GB, 1 GB a cell' });
      over += pill(-220, -100, 'one key and one value, per token, per layer', 'violet', inA(lt, 2));
      over += pill(-220, -66, 'grows with the context, and with each request', 'sand', inA(lt, 5));
      over += rail('Weights plus cache must fit.', 'ink', inA(lt, L[1]));
      over += rail('Next: how Ollama loads it, and who else can reach it', 'violet', inA(lt, L[1] + 2), 1);
      var pk = loop(Lk.mt.pts, lt, .4, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
