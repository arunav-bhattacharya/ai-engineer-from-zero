/* House 3D frames for "Batching, parallelism, load tests, and engines" (w11d8-service).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One read, many users', styles: 'Three batch styles', analogy: 'Salads and a roast', levers: 'More levers', break: 'Time one request?', predict: 'Make a guess', limits: 'Rate limits', engines: 'Engines', moral: 'The moral' };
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
  // P: users -U-> the model <-V- the GPU
  var PL = { users: G.table(-224, -14, 4, 3), model: G.model(-84, 56), gpu: G.gpu(56, -14) };
  // B: a batch table, one row per user, cells = steps
  var BL = { batch: G.table(-56, 0, 4, 6) };
  // K: the kitchen of the first video
  var NL = { pantry: G.shelf(-336, -70), hall: G.conveyor(-224, -14, 6, 'U'), cook: G.person(-112, 42), table: G.table(28, -28, 4, 3) };
  // V: a load balancer -U-> replicas; one machine split by layer
  var VL = { sign: G.signpost(-252, 28), r1: G.model(-140, 84), r2: G.model(-112, -14), gpu: G.gpu(84, -28), gpu2: G.gpu(168, 14) };
  // R: the server -U-> a stopwatch
  var RL = { users: G.table(-210, -7, 6, 3), model: G.model(-70, 63), sw: G.stopwatch(70, -7) };
  // Q: the ramp chart
  var QL = { chart: G.odds(56, 56, 6, 5) };
  // L: your app -U-> the gate -V-> the provider
  var LL = { app: G.app(-252, 14), gate: G.gate(-112, 84), model: G.model(28, 14), key: G.key(-252, 126) };
  // E: engines
  var EL = { a: G.container(-196, -28), b: G.container(-56, 42), c: G.device(84, -28) };

  var ROWS = function (lt, style) {
    // which rows are still running at this time: 4 users, replies of 2, 6, 3, 5 steps
    var len = [2, 6, 3, 5], st = [];
    var step = Math.floor(lt * 1.2) % 8;
    for (var i = 0; i < 4; i++) st.push(step < len[i] ? 'ok' : (style === 'static' ? 'bad' : 'ok'));
    return st;
  };

  var S = {
    pickup: function (lt, L) {
      var Lk = { um: D.Connect(PL.users, PL.model, { variant: 'solid' }), gm: D.Connect(PL.gpu, PL.model, { variant: 'solid' }) };
      var ents = D.Table({ x: PL.users.x, y: PL.users.y, rows: 4, cols: 3, highlight: lt > 3 }) + D.Model({ x: PL.model.x, y: PL.model.y, highlight: lt < 3 }) + D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: [{ f: .6, mat: 'purple' }] });
      var over = pill(PL.users.x, PL.users.y - 80, 'many users', 'plain', 1) + name(PL.model, 'one read of the weights') + pill(PL.gpu.x + 40, PL.gpu.y - 56, 'GPU memory', 'plain', 1);
      over += rail('How do you group them? How many does it hold?', 'ink', inA(lt, 3.4));
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.um.pts, lt, 1.2, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    styles: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var style = on(1) && lt > L[1] + 3.4 ? 'cont' : 'static';
      var ents = D.Table({ x: BL.batch.x, y: BL.batch.y, rows: 4, cols: 6, status: on(2) ? null : ROWS(lt, style), highlight: !on(2) });
      var over = pill(BL.batch.x, BL.batch.y - 96, 'a batch: one row per user', 'plain', 1);
      over += pill(-250, 110, 'static: run until the longest reply ends', style === 'static' ? 'danger' : 'plain', inA(lt, 1.6));
      over += pill(-250, 144, 'dynamic: wait for a full batch or a time limit', 'plain', inA(lt, L[1] + .2));
      over += pill(-250, 178, 'continuous: leave and join after every step', 'mint', inA(lt, L[1] + 3.4));
      over += rail('Some posts say dynamic and mean continuous', 'violet', inA(lt, L[2] + .2), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ph: D.Connect(NL.pantry, NL.hall, { variant: 'solid' }), hc: D.Connect(NL.hall, NL.cook, { variant: 'solid' }), ct: D.Connect(NL.cook, NL.table, { variant: 'solid' }) };
      var items = Math.floor(lt * 1.2) % 2 ? ['yellow'] : ['yellow', 'yellow'];
      var cont = lt > 6.2;
      var ents = D.Shelf({ x: NL.pantry.x, y: NL.pantry.y }) + D.Conveyor({ x: NL.hall.x, y: NL.hall.y, cells: 6, axis: 'U', items: items }) +
        D.Person({ x: NL.cook.x, y: NL.cook.y, role: 'person', face: 'right' }) +
        D.Table({ x: NL.table.x, y: NL.table.y, rows: 4, cols: 3, header: false, status: cont ? ['ok', 'ok', 'ok', 'ok'] : ['bad', 'bad', 'bad', 'ok'], highlight: true });
      var over = name(NL.pantry, 'the pantry') + name(NL.cook, 'the cook');
      over += pill(NL.table.x + 70, NL.table.y - 78, cont ? 'each plate leaves when ready' : 'salads wait for one slow roast', cont ? 'mint' : 'danger', inA(lt, .8));
      over += col([['the table = the batch', 'plain'], ['the slow roast = the longest reply', 'sand']], 150, 110, lt, L[1] + .3, 1.8);
      var pk = loop(Lk.ct.pts, lt, .6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    levers: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var PD = { pre: G.model(-210, -7), dec: G.model(-70, 63) };
      var Lk = on(1) ? { s1: D.Connect(VL.sign, VL.r1, { variant: 'solid' }), s2: D.Connect(VL.sign, VL.r2, { variant: 'solid' }), g: D.Connect(VL.gpu, VL.gpu2, { variant: 'solid', heads: 'both' }) } : { pd: D.Connect(PD.pre, PD.dec, { variant: 'solid' }) };
      var ents;
      if (!on(1)) {
        ents = D.Model({ x: PD.pre.x, y: PD.pre.y, highlight: true }) + D.Model({ x: PD.dec.x, y: PD.dec.y, mat: 'green', highlight: true });
      } else {
        ents = D.Signpost({ x: VL.sign.x, y: VL.sign.y, arms: [{ dir: 'U', label: 'A', on: true }, { dir: 'V', label: 'B', on: true }] }) + D.Model({ x: VL.r1.x, y: VL.r1.y }) + D.Model({ x: VL.r2.x, y: VL.r2.y }) +
          D.Gpu({ x: VL.gpu.x, y: VL.gpu.y, memory: [{ f: .5, mat: 'purple' }] }) + D.Gpu({ x: VL.gpu2.x, y: VL.gpu2.y, memory: [{ f: .5, mat: 'purple' }] });
      }
      var over = '';
      if (!on(1)) {
        over += pill(PD.pre.x, PD.pre.y - 62, 'prefill machine', 'plain', 1) + name(PD.dec, 'decode machine', null, 'mint');
        over += pill(170, 0, 'helps tail latency, not throughput', 'sand', inA(lt, 5.2));
      } else {
        over += pill(VL.sign.x, VL.sign.y - 70, 'replicas: more users', 'mint', inA(lt, L[1] + 3));
        over += pill(126, -110, 'tensor: split each layer, one machine', 'violet', inA(lt, L[1] + 5.4));
        over += pill(126, 110, 'pipeline: layers on different machines', 'plain', inA(lt, L[1] + 8));
      }
      var pk = on(1) ? loop(Lk.s1.pts, lt, L[1] + .6, 99, 1.4, 'req') + loop(Lk.s2.pts, lt, L[1] + 1.2, 99, 1.4, 'req') : loop(Lk.pd.pts, lt, .6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var Lk = { um: D.Connect(RL.users, RL.model, { variant: 'solid' }), ms: D.Connect(RL.model, RL.sw, { variant: 'solid' }) };
      var ents = D.Table({ x: RL.users.x, y: RL.users.y, rows: 6, cols: 3, hl: 0 }) + D.Model({ x: RL.model.x, y: RL.model.y }) + D.Stopwatch({ x: RL.sw.x, y: RL.sw.y, value: .3, highlight: true });
      var over = pill(RL.users.x, RL.users.y - 84, 'one request', 'plain', 1) + name(RL.sw, 'fast!', null, 'mint');
      over += pill(200, 120, 'no queue: it says nothing about capacity', 'danger', inA(lt, 4.6));
      var pk = loop(Lk.um.pts, lt, .4, 99, 1.6, 'req') + loop(Lk.ms.pts, lt, 1.2, 99, 1.6, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = on(1) && lt > L[1] + 5.45 ? 6 : Math.max(1, Math.min(6, Math.floor(lt / 1.2)));
      var tp = [.15, .3, .5, .7, .74, .76], labels = ['1', '2', '4', '8', '16', '32'];
      var bars = labels.map(function (s, i) { return { label: s + (s === '1' ? ' user' : ' users'), p: i < n ? tp[i] : .02, t: '' }; });
      var ents = D.Odds({ x: QL.chart.x, y: QL.chart.y, gap: 4, max: 88, bars: bars, mat: 'blue', pick: on(1) && lt > L[1] + 5.45 ? 3 : null, highlight: true });
      var over = rail('Record p95 latency, tokens per second, errors', 'ink', inA(lt, 3));
      over += rail('Pause and guess: what happens as users grow?', 'violet', span(lt, L[1] + .2, L[1] + 5.45), 1);
      over += pill(-250, -60, 'tokens per second: climb, then flatten', 'plain', inA(lt, L[1] + 5.65));
      over += pill(-250, -26, 'the knee: p95 first token jumps', 'danger', inA(lt, L[1] + 7.85));
      over += pill(-250, 8, 'plan to run below it', 'mint', inA(lt, L[1] + 10.25));
      return { links: '', ents: ents, packets: '', over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var blocked = lt > 4.4 && !on(1);
      var Lk = { ag: D.Connect(LL.app, LL.gate, { variant: 'solid' }), gm: D.Connect(LL.gate, LL.model, { variant: blocked ? 'cut' : 'solid' }) };
      var ents = D.App({ x: LL.app.x, y: LL.app.y }) + D.Gate({ x: LL.gate.x, y: LL.gate.y, state: blocked ? 'closed' : 'open', highlight: !on(1) }) + D.Model({ x: LL.model.x, y: LL.model.y }) +
        fade(D.Key({ x: LL.key.x, y: LL.key.y, highlight: on(1) }), inA(lt, L[1]));
      var over = name(LL.app, 'your load test') + pill(LL.gate.x, LL.gate.y + 60, 'the rate limit', 'plain', 1) + pill(LL.model.x + 40, LL.model.y - 60, 'the provider', 'plain', 1);
      over += pill(160, 110, 'HTTP 429, often with retry-after', 'danger', inA(lt, 4.6));
      over += fade(pill(LL.key.x, LL.key.y + 50, 'a separate project, its own key', 'mint', 1), inA(lt, L[1] + .3));
      over += pill(160, 144, 'count every 429 as an error', 'sand', inA(lt, L[1] + 4));
      var pk = loop(Lk.ag.pts, lt, .4, 99, 1.2, blocked ? 'poison' : 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    engines: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Container({ x: EL.a.x, y: EL.a.y, highlight: lt < 4 }) + D.Container({ x: EL.b.x, y: EL.b.y, highlight: lt < 4 }) + fade(D.Device({ x: EL.c.x, y: EL.c.y, highlight: lt > 4 && !on(1) }), inA(lt, 4));
      var over = name(EL.a, 'vLLM') + name(EL.b, 'SGLang') + fade(pill(EL.c.x + 150, EL.c.y + 84, 'Ollama, llama.cpp: one machine', 'plain', 1), inA(lt, 4.2));
      over += pill(-126, -112, 'batch, cache and draft for you', 'mint', inA(lt, 2));
      over += rail('All speak the OpenAI API: same client code', 'violet', inA(lt, L[1] + .2), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = ['1', '2', '4', '8', '16', '32'].map(function (s, i) { return { label: s + (s === '1' ? ' user' : ' users'), p: [.15, .3, .5, .7, .74, .76][i], t: '' }; });
      var ents = D.Table({ x: -252, y: -14, rows: 4, cols: 6, status: ['ok', 'ok', 'ok', 'ok'] }) + D.Odds({ x: QL.chart.x, y: QL.chart.y, gap: 4, max: 88, bars: bars, mat: 'blue', pick: 3 });
      var over = pill(-252, -110, '1. batch continuously', 'mint', 1) + pill(-252, 96, '2. ramp users, find the knee', 'mint', 1) + pill(-252, 130, '3. count goodput', 'mint', 1);
      over += rail('Next: KV cache blocks and FlashAttention by hand', 'violet', inA(lt, L[1] + .3), 1);
      return { links: '', ents: ents, packets: '', over: over };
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
