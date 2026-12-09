/* House 3D frames for "Many tasks, where to fine-tune, and vendor claims" (w11d3-platform).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Three narrow tasks', ways: 'Three ways', analogy: 'One training, three queues', merge: 'Make a guess', guard: 'Score every task', break: 'The platform you rent', open: 'Open models and adapters', claim: 'A vendor claim', print: 'The fine print', moral: 'The moral' };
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
  // P: three tasks and a model
  var PL = { trays: G.trays(-238, -35), receipt: G.receipt(-112, 42), bot: G.person(14, 105), model: G.model(182, -7) };
  // W: the model in the middle; three tasks on the axis lines into it; an adapter halfway along each line
  var WL = { model: G.model(0, 0), trays: G.trays(-168, 84), receipt: G.receipt(-168, -84), bot: G.person(168, -84),
    a1: G.brick(-84, 42, 2), a2: G.brick(-84, -42, 2), a3: G.brick(84, -42, 2) };
  // A: three agents along V, each with a short practice (a brick); a shelf: the same basic training
  var AL = { p: [G.person(-182, 49), G.person(-98, 7), G.person(-14, -35)], b: [G.brick(-140, 70, 2), G.brick(-56, 28, 2), G.brick(28, -14, 2)], shelf: G.shelf(154, 77) };
  // M: one weight as a bar chart
  var ML = { chart: G.odds(0, 28, 4, 4) };
  // G: three adapters along V, each -U-> its own eval
  var GL = { b: [G.brick(-182, 7, 2), G.brick(-98, -35, 2), G.brick(-14, -77, 2)], f: [G.form(-42, 77), G.form(42, 35), G.form(126, -7)] };
  // B: you -V-> the gate -V-> the rented platform
  var BL = { you: G.person(-210, 35), gate: G.gate(-70, -35), srv: G.server(70, -105) };
  // O: a GPU for a full fine-tune; your Mac -V-> a small adapter; a rented GPU server
  var OL = { gpu: G.gpu(-182, -21), mac: G.device(14, 35), brick: G.brick(126, -21, 2), srv: G.server(266, 77) };
  // K: the claim as a bar chart, and coins
  var KL = { chart: G.odds(-56, 42, 3, 4, 'U'), coins: G.coins(182, 77, 3) };
  // R: the test set -U-> the training run (a model); a lens over the test set; a balance (the judge)
  var RL = { table: G.table(-126, 49, 3, 4), model: G.model(14, 119), lens: G.lens(-126, -49), scales: G.scales(98, -21) };

  var MAT = ['green', 'orange', 'purple'], TASK = ['intent labels', 'receipt fields', 'house tone'];
  function tasks(at, o) {  // the three task objects at the layout `at`
    return D.Trays({ x: at.trays.x, y: at.trays.y, bins: [{ n: 2 }, { n: 1, hit: true }, { n: 3 }, { n: 1 }, { n: 2 }, { n: 0 }], highlight: o && o.hi === 0 }) +
      D.Receipt({ x: at.receipt.x, y: at.receipt.y, lines: 3, total: '$42.00', highlight: o && o.hi === 1 }) +
      D.Person({ x: at.bot.x, y: at.bot.y, role: 'bot', face: 'left', highlight: o && o.hi === 2 });
  }
  function tnames(at) { return name(at.trays, TASK[0]) + name(at.receipt, TASK[1]) + name(at.bot, TASK[2]); }

  var S = {
    pickup: function (lt, L) {
      var hi = lt < 1.6 ? 0 : (lt < 3 ? 1 : (lt < 4.4 ? 2 : -1));
      var ents = tasks(PL, { hi: hi }) + D.Model({ x: PL.model.x, y: PL.model.y, mat: 'blue', highlight: lt > 4.4 });
      var over = tnames(PL) + name(PL.model, 'one model, or three?', 'file', 'violet');
      over += rail('Three narrow tasks', 'ink', inA(lt, .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    ways: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var mode = on(2) ? 2 : (on(1) ? 1 : 0), ad = mode === 1;
      var Lk = {};
      if (ad) {
        Lk.t1 = D.Connect(WL.trays, WL.a1, { variant: 'solid' }); Lk.t2 = D.Connect(WL.receipt, WL.a2, { variant: 'solid' }); Lk.t3 = D.Connect(WL.bot, WL.a3, { variant: 'solid' });
        Lk.b1 = D.Connect(WL.a1, WL.model, { variant: 'solid' }); Lk.b2 = D.Connect(WL.a2, WL.model, { variant: 'solid' }); Lk.b3 = D.Connect(WL.a3, WL.model, { variant: 'solid' });
      } else {
        Lk.t1 = D.Connect(WL.trays, WL.model, { variant: 'solid' }); Lk.t2 = D.Connect(WL.receipt, WL.model, { variant: 'solid' }); Lk.t3 = D.Connect(WL.bot, WL.model, { variant: 'solid' });
      }
      var bricks = ad ? [WL.a1, WL.a2, WL.a3].map(function (b, i) { return D.Brick({ x: b.x, y: b.y, n: 2, mat: MAT[i], highlight: lt > L[1] + 7 && lt < L[1] + 9 && i === 0 }); }).join('') : '';
      var ents = tasks(WL) + bricks + D.Model({ x: WL.model.x, y: WL.model.y, mat: mode === 0 ? 'orange' : 'blue', highlight: mode !== 1 });
      var over = tnames(WL);
      if (mode === 0) {
        over += name(WL.model, 'one model, all three tasks', 'file', 'sand');
        over += pill(230, 100, 'the tasks can pull against each other', 'danger', inA(lt, 4.6));
        over += pill(230, 134, 'one change: a new run for all three', 'danger', inA(lt, 6.8));
      } else if (mode === 1) {
        over += pill(150, 30, 'a shared base: frozen', 'plain', 1, 'file');
        over += pill(230, 100, 'an adapter: a small file of extra numbers', 'violet', inA(lt, L[1] + 3));
        over += pill(230, 134, 'each one trains, ships and rolls back alone', 'mint', inA(lt, L[1] + 6.6));
      } else {
        over += pill(WL.model.x + 100, WL.model.y + 52, 'three runs, merged into one model', 'violet', 1, 'file');
      }
      over += rail(['1. Multi-task: one model', '2. One adapter per task', '3. Train apart, then merge'][mode], 'ink', 1);
      var pk = links(Lk) ? (ad ? loop(Lk.t1.pts, lt, L[1] + .4, 99, 1.2, 'req') + loop(Lk.b1.pts, lt, L[1] + 1.2, 99, 1.2, 'req') + loop(Lk.t3.pts, lt, L[1] + .8, 99, 1.2, 'req') + loop(Lk.b3.pts, lt, L[1] + 1.6, 99, 1.2, 'req')
        : loop(Lk.t1.pts, lt, .4, 99, 1.2, 'write') + loop(Lk.t2.pts, lt, .8, 99, 1.2, 'write') + loop(Lk.t3.pts, lt, 1.2, 99, 1.2, 'write')) : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Q = ['refunds', 'disputes', 'cards'];
      var ents = AL.p.map(function (p) { return D.Person({ x: p.x, y: p.y, role: 'agent', face: 'right' }); }).join('') +
        D.Shelf({ x: AL.shelf.x, y: AL.shelf.y, kind: 'handbook', highlight: lt < 4 }) +
        AL.b.map(function (b, i) { return fade(D.Brick({ x: b.x, y: b.y, n: 2, mat: MAT[i], highlight: on(1) && lt > L[1] + 4 }), inA(lt, 4.4 + .5 * i)); }).join('');
      var over = name(AL.shelf, 'the same basic training') + AL.b.map(function (b, i) { return fade(name(b, Q[i], null, ['mint', 'sand', 'violet'][i]), inA(lt, 4.6 + .5 * i)); }).join('');
      over += rail('Every agent: the same training. Each queue: its own short practice.', 'ink', inA(lt, .3));
      over += col([['the shared training = the frozen base', 'mint'], ['each short practice = an adapter', 'mint']], 170, -116, lt, L[1] + .6, 2.4);
      return { links: '', ents: ents, packets: '', over: over };
    },
    merge: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var h = function (v) { return (v - .4) / .15; };
      var bars = [{ label: 'base', p: h(.50), t: '0.50' }];
      if (on(1)) bars.push({ label: '1st task', p: h(.53), t: '0.53' }, { label: '2nd task', p: h(.48), t: lt > L[1] + 3 ? '0.48' : '' });
      if (on(1) && lt > L[1] + 5) bars.push({ label: 'merge', p: on(2) ? h(.51) : .05, t: on(2) ? '0.51' : '?' });
      var ents = D.Odds({ x: ML.chart.x, y: ML.chart.y, gap: 4, max: 120, bars: bars, pct: true, pick: on(2) ? 3 : null, highlight: on(2) });
      var over = rail('Task arithmetic: add the change that each task made', 'ink', inA(lt, .3));
      over += pill(-230, 110, 'one weight', 'plain', inA(lt, 4));
      over += pill(-230, 144, '1st task: +0.03 · 2nd task: -0.02', 'violet', inA(lt, L[1] + 3.4));
      over += pill(-220, -140, '0.50 + 0.03 - 0.02 = 0.51', 'mint', inA(lt, L[2] + .6));
      over += pill(-220, -106, 'TIES and DARE: drop small or clashing changes first', 'plain', inA(lt, L[2] + 2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {}; GL.b.forEach(function (b, i) { Lk['e' + i] = D.Connect(b, GL.f[i], { variant: 'solid' }); });
      var marks = [['ok', 'ok', 'bad'], ['ok', 'bad', 'ok'], ['ok', 'ok', 'ok']];
      var ents = GL.b.map(function (b, i) { return D.Brick({ x: b.x, y: b.y, n: 2, mat: MAT[i] }); }).join('') +
        GL.f.map(function (f, i) { return D.Form({ x: f.x, y: f.y, rows: marks[i].map(function (m) { return { label: 'case', mark: lt > 3 ? m : null }; }), highlight: lt > 3 && lt < L[1] }); }).join('');
      var over = GL.b.map(function (b, i) { return pill(b.x - 70, b.y - 50, TASK[i] + (on(1) ? ': v3' : ''), MAT[i] === 'green' ? 'mint' : (MAT[i] === 'orange' ? 'sand' : 'violet'), 1); }).join('');
      over += rail('A merge can do worse at each task. Score every task on its own eval.', 'ink', inA(lt, .3));
      over += pill(200, 110, 'on a payments team: separate adapters', 'mint', inA(lt, L[1] + .3));
      over += pill(200, 144, 'each with a version, its own eval and its own rollback', 'plain', inA(lt, L[1] + 3));
      var pk = Object.keys(Lk).map(function (k, i) { return loop(Lk[k].pts, lt, .6 + .4 * i, 99, 1.4, 'req'); }).join('');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var closed = on(1) || lt > L[0] + 6.4;
      var Lk = { yg: D.Connect(BL.you, BL.gate, { variant: 'solid' }), gs: D.Connect(BL.gate, BL.srv, { variant: closed ? 'cut' : 'solid' }) };
      var ents = D.Person({ x: BL.you.x, y: BL.you.y, role: 'engineer', face: 'right' }) + D.Gate({ x: BL.gate.x, y: BL.gate.y, state: closed ? 'closed' : 'open', highlight: closed }) + D.Server({ x: BL.srv.x, y: BL.srv.y, units: 3, mat: 'blue', dim: on(1) });
      var over = name(BL.you, 'you', 'user') + pill(BL.srv.x + 140, BL.srv.y + 8, 'the platform that you rent', 'plain', 1) + pill(BL.gate.x + 64, G.under(BL.gate), closed ? 'self-serve fine-tuning: closing' : 'self-serve fine-tuning', closed ? 'danger' : 'plain', 1, 'lock');
      over += rail('Where do you train?', 'ink', span(lt, .3, 4));
      over += pill(-200, -130, 'May 2026: OpenAI begins to close it', 'sand', inA(lt, L[0] + 6.4));
      over += pill(-200, -96, 'December 2026: no new jobs for any customer', 'danger', inA(lt, L[1] + .2));
      var pk = loop(Lk.yg.pts, lt, .6, 99, 1.4, 'req') + (closed ? '' : loop(Lk.gs.pts, lt, 1.2, 99, 1.4, 'req'));
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    open: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var mb = D.Connect(OL.mac, OL.brick, { variant: 'solid' });
      var ents = D.Gpu({ x: OL.gpu.x, y: OL.gpu.y, memory: [{ f: 1, mat: 'orange' }], dim: on(1), highlight: lt > 3 && lt < L[1] }) +
        fade(D.Device({ x: OL.mac.x, y: OL.mac.y, screen: 'green', highlight: on(2) && lt < L[2] + 2.4 }) + D.Brick({ x: OL.brick.x, y: OL.brick.y, n: 2, mat: 'green', highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Server({ x: OL.srv.x, y: OL.srv.y, units: 2, mat: 'slab', highlight: lt > L[2] + 2.4 }), inA(lt, L[2] + 2.2));
      var over = rail('Hands-on fine-tuning: mostly open models', 'ink', inA(lt, .3));
      over += name(OL.gpu, 'a full fine-tune of 7B: over 100 GB', null, on(1) ? 'plain' : 'danger');
      over += pill(OL.brick.x + 140, OL.brick.y + 8, 'LoRA: train only a small adapter', 'mint', inA(lt, L[1] + .3));
      over += pill(-200, -110, 'QLoRA: the frozen model in 4 bits', 'violet', inA(lt, L[1] + 3));
      over += fade(name(OL.mac, 'MLX on your Mac', 'user', 'mint'), inA(lt, L[2] + .3));
      over += fade(name(OL.srv, 'the Hugging Face libraries on a rented GPU'), inA(lt, L[2] + 2.4));
      var pk = on(1) ? loop(mb.pts, lt, L[1] + .5, 99, 1.4, 'write') : '';
      return { links: on(1) ? mb.svg : '', ents: ents, packets: pk, over: over };
    },
    claim: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'small Qwen', p: .888, t: '88.8%' }, { label: 'GPT-5.4', p: .825, t: '82.5%' }, { label: 'Opus 4.6', p: .813, t: '81.3%' }];
      var ents = fade(D.Odds({ x: KL.chart.x, y: KL.chart.y, axis: 'U', gap: 4, max: 130, bars: bars, pct: true, pick: 0, highlight: on(1) && lt < L[1] + 3 }), inA(lt, on(1) ? 0 : 99)) +
        fade(D.Coins({ x: KL.coins.x, y: KL.coins.y, stacks: [1, 5, 9] }), inA(lt, L[1] + 3));
      var over = rail('Oumi, a fine-tuning vendor: a small Qwen model', 'ink', inA(lt, .3));
      over += pill(-262, -116, 'public banking questions, 77 intents', 'plain', inA(lt, 3.4));
      over += fade(name(KL.coins, 'about $0.01, $1.08 and $2.13 per 1,000 queries', null, 'sand'), inA(lt, L[1] + 3.2));
      over += rail('Pause and guess: what do you check first?', 'violet', inA(lt, L[1] + 6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    print: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var leak = lt > 3.6;
      var tm = D.Connect(RL.table, RL.model, { variant: 'dashed' });
      var ents = D.Table({ x: RL.table.x, y: RL.table.y, rows: 4, cols: 3, hl: leak ? [0, 1, 2, 3] : null, highlight: leak && lt < L[1] }) + D.Lens({ x: RL.lens.x, y: RL.lens.y, highlight: true }) +
        fade(D.Scales({ x: RL.scales.x, y: RL.scales.y, tilt: 0, left: 'blue', right: 'blue', highlight: lt > 1.4 && lt < 3.6 }), inA(lt, 1.2)) +
        fade(D.Model({ x: RL.model.x, y: RL.model.y, mat: 'orange' }), inA(lt, 3.6));
      var over = rail('The fine print', 'ink', inA(lt, .3)) + name(RL.table, 'the test set') + fade(name(RL.scales, 'a second model graded the answers', null, 'sand'), inA(lt, 1.4));
      over += fade(name(RL.model, 'one prompt: fine-tune on the test set', 'file', 'danger'), inA(lt, 3.8));
      over += pill(220, 110, 'the cost gap: believable', 'mint', inA(lt, L[1] + .3));
      over += pill(220, 144, 'the accuracy gap: your own held-out check', 'violet', inA(lt, L[1] + 2.4));
      var pk = leak ? loop(tm.pts, lt, 4, 99, 1.4, 'poison') : '';
      return { links: leak ? tm.svg : '', ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {}; GL.b.forEach(function (b, i) { Lk['e' + i] = D.Connect(b, GL.f[i], { variant: 'solid' }); });
      var ents = GL.b.map(function (b, i) { return D.Brick({ x: b.x, y: b.y, n: 2, mat: MAT[i], highlight: lt < 3 }); }).join('') +
        GL.f.map(function (f) { return D.Form({ x: f.x, y: f.y, rows: [{ label: 'case', mark: 'ok' }, { label: 'case', mark: 'ok' }, { label: 'case', mark: 'ok' }] }); }).join('');
      var over = GL.b.map(function (b, i) { return pill(b.x - 70, b.y - 50, TASK[i], 'plain', 1); }).join('');
      over += col([['separate adapters, each with its own eval', 'mint'], ['train on what stays yours', 'mint'], ['check how each claim was scored', 'mint']], 200, 90, lt, .6, 2.2);
      over += rail('Next: LoRA (intuition)', 'violet', inA(lt, L[1] + .3));
      return { links: links(Lk), ents: ents, packets: '', over: over };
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
