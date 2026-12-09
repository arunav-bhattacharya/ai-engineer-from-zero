/* House 3D frames for "Latency, goodput, and pricing a GPU" (w11d8-goodput).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How fast, and at what cost?', four: 'Four numbers', break: 'More throughput?', analogy: 'Hot plates only', name: 'Goodput', util: 'How much of the chip?', predict: 'Make a guess', guard: 'Busy or idle', moral: 'The moral' };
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
  // P: your GPU -V-> the model -U-> a stopwatch -V-> the cost
  var PL = { gpu: G.gpu(-252, 28), model: G.model(-140, -28), sw: G.stopwatch(-28, 28), coins: G.coins(84, -28, 2) };
  // F: the queue -U-> prefill -V-> the tokens
  var FL = { queue: G.hourglass(-252, -28), model: G.model(-112, 42), toks: G.brick(28, -28, 6) };
  // B: users, and a chart of throughput against the wait
  var BL = { users: G.table(-196, 14, 4, 3), chart: G.odds(84, 0, 2, 5) };
  // K: the kitchen of the first video
  var NL = { pantry: G.shelf(-336, -70), hall: G.conveyor(-224, -14, 6, 'U'), cook: G.person(-112, 42), plates: G.table(28, -28, 4, 5) };
  // N: requests -U-> goodput
  var GL = { reqs: G.table(-168, 0, 6, 3), gauge: G.gauge(-28, 70) };
  // U: two gauges
  var UL = { mfu: G.gauge(-140, 0), mbu: G.gauge(84, 0) };
  // C: the GPU -U-> the cost
  var CL = { gpu: G.gpu(-224, 0), coins: G.coins(-84, 70, 2) };
  // I: a busy GPU and an idle one, the same price
  var IL = { busy: G.gpu(-182, -21), idle: G.gpu(-182, 91), ca: G.coins(-42, 49, 1), cb: G.coins(-42, 161, 1) };

  function kitchen(lt, status, hot) {
    var Lk = { ph: D.Connect(NL.pantry, NL.hall, { variant: 'solid' }), hc: D.Connect(NL.hall, NL.cook, { variant: 'solid' }), cp: D.Connect(NL.cook, NL.plates, { variant: 'solid' }) };
    var items = Math.floor(lt * 1.2) % 2 ? ['yellow'] : ['yellow', 'yellow'];
    var ents = D.Shelf({ x: NL.pantry.x, y: NL.pantry.y }) + D.Conveyor({ x: NL.hall.x, y: NL.hall.y, cells: 6, axis: 'U', items: items }) +
      D.Person({ x: NL.cook.x, y: NL.cook.y, role: 'person', face: 'right', highlight: hot === 'cook' }) +
      D.Table({ x: NL.plates.x, y: NL.plates.y, rows: 4, cols: 5, header: false, status: status, highlight: hot === 'plates' });
    var pk = loop(Lk.cp.pts, lt, .6, 99, 1.4, 'write');
    return { links: links(Lk), ents: ents, packets: pk, over: name(NL.pantry, 'the pantry') + name(NL.cook, 'the cook') };
  }

  var S = {
    pickup: function (lt, L) {
      var Lk = { gm: D.Connect(PL.gpu, PL.model, { variant: 'solid' }), ms: D.Connect(PL.model, PL.sw, { variant: 'solid' }), sc: D.Connect(PL.sw, PL.coins, { variant: 'dashed' }) };
      var ents = D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: [{ f: .4, mat: 'purple' }] }) + D.Model({ x: PL.model.x, y: PL.model.y }) +
        D.Stopwatch({ x: PL.sw.x, y: PL.sw.y, value: .4, highlight: lt < 4 }) + D.Coins({ x: PL.coins.x, y: PL.coins.y, stacks: [2, 4], highlight: lt > 4 });
      var over = name(PL.gpu, 'your own GPU') + pill(PL.model.x, PL.model.y - 62, 'count the bytes', 'plain', 1) + name(PL.sw, 'speed?', null, 'violet') + name(PL.coins, 'cost per token?', null, 'sand');
      over += rail('How do you measure speed? What does a token cost?', 'ink', inA(lt, 3.6));
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.ms.pts, lt, 1.2, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    four: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { qm: D.Connect(FL.queue, FL.model, { variant: 'solid' }), mt: lt > 3 ? D.Connect(FL.model, FL.toks, { variant: 'solid' }) : null };
      var n = Math.max(1, Math.min(6, Math.floor((lt - 3) * 1.2)));
      var ents = D.Hourglass({ x: FL.queue.x, y: FL.queue.y, highlight: on(1) && lt < L[1] + 4 }) + D.Model({ x: FL.model.x, y: FL.model.y, highlight: on(1) && lt < L[1] + 4 }) +
        fade(D.Brick({ x: FL.toks.x, y: FL.toks.y, n: n, mat: 'yellow', highlight: lt > L[1] + 4 && lt < L[2] }), inA(lt, 3));
      var over = name(FL.queue, 'the queue') + name(FL.model, 'prefill') + fade(name(FL.toks, 'tokens, one by one'), inA(lt, 3.2));
      over += pill(220, 70, 'time to first token: queue + prefill', 'violet', inA(lt, L[1] + .3));
      over += pill(220, 104, 'time per output token: the gap', 'violet', inA(lt, L[1] + 4.6));
      over += pill(220, 138, 'total latency: both, added up', 'plain', inA(lt, L[2] + .2));
      over += pill(220, 172, 'throughput: tokens per second, all users', 'sand', inA(lt, L[2] + 2));
      var pk = loop(Lk.qm.pts, lt, .6, 99, 1.4, 'req') + (Lk.mt ? loop(Lk.mt.pts, lt, 3.2, 99, 1.2, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var rows = on(1) ? 10 : 4;
      var bars = [{ label: 'throughput', p: on(1) ? .62 : .5, t: on(1) ? 'a little up' : '' }, { label: 'each user waits', p: on(1) && lt > L[1] + 2 ? .95 : .2, t: on(1) && lt > L[1] + 2 ? 'much longer' : '' }];
      var ents = D.Table({ x: BL.users.x, y: BL.users.y, rows: rows, cols: 3, highlight: true }) + D.Odds({ x: BL.chart.x, y: BL.chart.y, gap: 5, max: 110, bars: bars, mat: 'orange', highlight: on(1) });
      var over = pill(-196, -90, 'users on the server', 'plain', 1);
      over += rail('The obvious goal: more throughput', 'ink', span(lt, .3, L[1] + 5));
      over += rail('Some replies arrive too late to use', 'danger', inA(lt, L[1] + 5));
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var st = on(1) && lt > L[1] + 2.4 ? ['ok', 'bad', 'ok', 'bad'] : null;
      var k = kitchen(lt, st, on(1) ? 'plates' : 'cook');
      k.over += pill(NL.plates.x + 60, NL.plates.y - 70, 'a packed kitchen', 'sand', inA(lt, 3));
      k.over += col([['a plate = a request', 'plain'], ['a cold plate counts for nothing', 'danger'], ['hot, on time: these count', 'mint']], 240, 70, lt, L[1] + .3, 2.2);
      return k;
    },
    name: function (lt, L) {
      var Lk = { rg: D.Connect(GL.reqs, GL.gauge, { variant: 'solid' }) };
      var ents = D.Table({ x: GL.reqs.x, y: GL.reqs.y, rows: 6, cols: 3, status: lt > 2 ? ['ok', 'ok', 'bad', 'ok', 'bad', 'ok'] : null, highlight: lt < 4 }) + D.Gauge({ x: GL.gauge.x, y: GL.gauge.y, value: .66, highlight: lt > 4 });
      var over = pill(GL.reqs.x, GL.reqs.y - 80, 'requests per second', 'plain', 1) + name(GL.gauge, 'goodput: only the hits count', null, 'mint');
      over += rail('Goodput: the DistServe paper', 'ink', inA(lt, .3));
      over += col([['target 1: time to first token', 'violet'], ['target 2: time per output token', 'violet']], 220, -60, lt, 3.4, 1.6);
      var pk = loop(Lk.rg.pts, lt, 4, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    util: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Gauge({ x: UL.mfu.x, y: UL.mfu.y, value: lt > 6 ? .76 : .3, highlight: !on(1) }) + fade(D.Gauge({ x: UL.mbu.x, y: UL.mbu.y, value: .5, highlight: on(1) }), inA(lt, L[1]));
      var over = name(UL.mfu, 'MFU: math done / peak math', null, 'plain') + fade(name(UL.mbu, 'MBU: bytes read / peak bandwidth'), inA(lt, L[1] + .2));
      over += pill(-140, -100, 'prefill: near 76% in one study', 'mint', inA(lt, 6.4));
      over += pill(84, -100, 'a 7B model: about 1 TB/s, half the peak', 'sand', inA(lt, L[1] + 4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gc: on(1) ? D.Connect(CL.gpu, CL.coins, { variant: 'solid' }) : null };
      var ents = D.Gpu({ x: CL.gpu.x, y: CL.gpu.y, memory: [{ f: .7, mat: 'purple' }] }) + fade(D.Coins({ x: CL.coins.x, y: CL.coins.y, stacks: [1, 2], highlight: on(2) }), inA(lt, L[1]));
      var over = rail('Cost per million = $ per hour / millions of good tokens per hour', 'ink', inA(lt, .3));
      over += fade(name(CL.gpu, '$3 an hour', null, 'sand') + pill(180, 0, '9 million good tokens an hour', 'plain', 1), inA(lt, L[1] + .2));
      over += rail('Pause and guess: what does a million cost?', 'violet', span(lt, L[1] + 4, L[2]), 1);
      over += fade(name(CL.coins, '$3 / 9: about 33 cents per million', null, 'mint'), inA(lt, L[2] + .2));
      var pk = Lk.gc ? loop(Lk.gc.pts, lt, L[1] + .4, 99, 1.4, 'write') : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { a: D.Connect(IL.busy, IL.ca, { variant: 'solid' }), b: D.Connect(IL.idle, IL.cb, { variant: 'solid' }) };
      var ents = D.Gpu({ x: IL.busy.x, y: IL.busy.y, memory: [{ f: .85, mat: 'purple' }], highlight: lt < 4 }) + D.Gpu({ x: IL.idle.x, y: IL.idle.y, memory: [{ f: .05, mat: 'purple' }], highlight: lt > 4 && lt < L[1] }) +
        D.Coins({ x: IL.ca.x, y: IL.ca.y, stacks: [3] }) + D.Coins({ x: IL.cb.x, y: IL.cb.y, stacks: [3] });
      var over = pill(IL.busy.x, IL.busy.y - 60, 'busy', 'mint', 1) + pill(-182, 44, 'idle', 'danger', 1);
      over += pill(160, -60, 'the same $3 every hour', 'sand', inA(lt, 4.4));
      over += pill(160, 40, 'a late answer: wasted work', 'danger', inA(lt, L[1] + .4));
      over += pill(160, 74, 'price with goodput, not throughput', 'mint', inA(lt, L[1] + 3));
      return { links: links(Lk), ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gm: D.Connect(PL.gpu, PL.model, { variant: 'solid' }), ms: D.Connect(PL.model, PL.sw, { variant: 'solid' }), sc: D.Connect(PL.sw, PL.coins, { variant: 'solid' }) };
      var ents = D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: [{ f: .8, mat: 'purple' }] }) + D.Model({ x: PL.model.x, y: PL.model.y }) + D.Stopwatch({ x: PL.sw.x, y: PL.sw.y, value: .4 }) + D.Coins({ x: PL.coins.x, y: PL.coins.y, stacks: [1, 2] });
      var over = name(PL.gpu, 'your own GPU') + name(PL.sw, '1. four numbers', null, 'mint') + pill(PL.coins.x + 30, PL.coins.y - 56, '3. $ per hour / good tokens', 'mint', 1);
      over += pill(PL.model.x, PL.model.y - 62, '2. goodput against your targets', 'mint', 1);
      over += rail('Next: two ways to make each token cheaper', 'violet', inA(lt, L[1] + .3), 1);
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.ms.pts, lt, 1.2, 99, 1.4, 'req') + loop(Lk.sc.pts, lt, 2, 99, 1.4, 'req');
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
