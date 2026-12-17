/* House 3D frames for "QLoRA, and the cousins of LoRA" (w11d4-qlora).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Can the base shrink?', name: 'QLoRA', tricks: 'Three tricks', predict: 'Make a guess', break: 'Always QLoRA?', guard: 'When it pays', analogy: 'A card in tiny type', terms: 'Two more terms', cousins: 'The family', why: 'Why LoRA won', moral: 'The moral' };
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
  // M: the 2B model -V-> the GPU share of the Mac (a tray of 27 cells, 1 GB each)
  var ML = { model: G.model(-168, 98), tray: G.budget(70, -21, 27) };
  // T: a bar chart of weight values, a block of weights and its scale (bricks along V), a GPU -V-> CPU memory
  var TL2 = { odds: G.odds(-182, 35, 7, 2), blk: G.brick(126, -91, 4), sc: G.brick(182, -119, 1), gpu: G.gpu(70, 105), cpu: G.server(210, 35) };
  // P: a 65B model -V-> one 48 GB GPU
  var PL = { model: G.model(-210, 91), gpu: G.gpu(-70, 21) };
  // B: two bar charts: memory and time
  var BL = { mem: G.odds(-154, 35, 2, 4, 'U'), time: G.odds(126, 21, 2, 4) };
  // U: your Mac -V-> a 4-bit model
  var UL = { mac: G.device(-98, 21), model: G.model(42, -49) };
  // A: the note -V-> the card
  var AL = { card: G.form(-112, 14), note: G.form(28, -56) };
  // Q: PTQ: a model -V-> its 4-bit copy; QAT: training (an hourglass) -V-> a 4-bit model
  var QL = { m1: G.model(-238, -21), q1: G.model(-98, -91), glass: G.hourglass(-98, 63), q2: G.model(42, -7) };
  // C: a block stack, and a row of tokens along V (virtual tokens first)
  var CS = { x: -140, y: -42 }, TOK = [[70, 77], [98, 63], [126, 49], [154, 35], [182, 21], [210, 7], [238, -7]];
  // W: the stack, and the matrix W
  var WL = { W: G.table(126, 35, 5, 5) };

  function tray(lt, base, o) {  // the memory tray: the base (cells), the adapter (1 cell)
    o = o || {};
    var parts = [{ n: base, label: base >= 3 ? 'base: 16-bit' : '', mat: 'blue' }, { n: 1, mat: 'green' }];
    var mt = D.Connect(ML.model, ML.tray, { variant: 'solid' });
    return { links: mt.svg, pts: mt.pts, ents: D.Model({ x: ML.model.x, y: ML.model.y, mat: 'blue' }) + D.Budget({ x: ML.tray.x, y: ML.tray.y, cap: 27, parts: parts, highlight: o.hi }),
      over: name(ML.model, '2B model', 'file') + P({ x: ML.tray.x, y: G.under(ML.tray), text: 'the GPU share: about 27 GB, 1 GB a cell' }) };
  }
  function cardF(at, o) { return D.Form({ x: at.x, y: at.y, title: 'recipe', mat: 'slab', highlight: o && o.hi }); }
  function noteF(at, o) { return D.Form({ x: at.x, y: at.y, title: 'note', mat: 'yellow', rows: [{ label: '+', mark: 'ok' }, { label: '-' }], highlight: o && o.hi }); }

  var S = {
    pickup: function (lt, L) {
      var t = tray(lt, 4, { hi: lt > 2.6 });
      var over = t.over + pill(-200, -110, 'LoRA: train only the small adapter', 'mint', inA(lt, .6));
      over += pill(-200, -76, 'the frozen base: still 16 bits a weight', 'sand', inA(lt, 2.6));
      over += rail('Can the base shrink too?', 'ink', inA(lt, 5.2));
      return { links: t.links, ents: t.ents, packets: loop(t.pts, lt, .4, 99, 1.6, 'write'), over: over };
    },
    name: function (lt, L) {
      var b = lt < 1.6 ? 4 : (lt < 3.2 ? 2 : 1), t = tray(lt, b, { hi: true });
      var over = t.over + rail('QLoRA: a 4-bit frozen base, and a LoRA adapter on top', 'ink', inA(lt, .3));
      over += pill(-200, -110, 'the base: 4 GB to about 1 GB', 'mint', inA(lt, 3.2));
      over += pill(-200, -76, 'the adapter: higher precision', 'violet', inA(lt, 4.4));
      return { links: t.links, ents: t.ents, packets: loop(t.pts, lt, .4, 99, 1.6, 'write'), over: over };
    },
    tricks: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bell = [.15, .35, .7, 1, .7, .35, .15].map(function (p) { return { label: '', p: p, t: '' }; });
      var gc = D.Connect(TL2.gpu, TL2.cpu, { variant: 'solid' });
      var ents = D.Odds({ x: TL2.odds.x, y: TL2.odds.y, gap: 2, max: 80, bars: bell, pick: 3, highlight: lt < L[1], dim: on(1) && lt < L[2] }) +
        fade(D.Brick({ x: TL2.blk.x, y: TL2.blk.y, n: 4, mat: 'purple', highlight: on(1) && lt < L[2] }) + D.Brick({ x: TL2.sc.x, y: TL2.sc.y, n: 1, mat: 'yellow', highlight: on(1) && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Gpu({ x: TL2.gpu.x, y: TL2.gpu.y, memory: [{ f: .95, mat: 'orange' }], highlight: on(2) }) + D.Server({ x: TL2.cpu.x, y: TL2.cpu.y, units: 2, mat: 'slab' }), inA(lt, L[2]));
      var over = name(TL2.odds, '1. NF4: more of its 16 values near zero', null, lt < L[1] ? 'mint' : 'plain');
      over += pill(-182, -96, 'most weights sit near zero', 'plain', inA(lt, 2.6));
      over += fade(name(TL2.blk, '2. double quantization: the scales get rounded too', null, on(1) && lt < L[2] ? 'mint' : 'plain'), inA(lt, L[1] + .2));
      over += pill(200, 170, '3. paged optimizers: spill to CPU memory in spikes', 'mint', inA(lt, L[2] + .2));
      var pk = on(2) ? loop(gc.pts, lt, L[2] + .6, 99, 1.4, 'write') : '';
      return { links: on(2) ? gc.svg : '', ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var mg = D.Connect(PL.model, PL.gpu, { variant: 'solid' });
      var ents = D.Model({ x: PL.model.x, y: PL.model.y, mat: 'blue' }) + D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: [{ f: .9, mat: 'blue' }, { f: .06, mat: 'green' }], highlight: true });
      var over = name(PL.model, 'a 65B model', 'file') + name(PL.gpu, 'one GPU with 48 GB');
      over += rail('Pause and guess: what did it cost in quality?', 'violet', span(lt, 3.4, L[1]));
      over += rail('No loss found: the task quality of 16-bit fine-tuning', 'ink', inA(lt, L[1]));
      var pk = loop(mg.pts, lt, .6, 99, 1.4, 'write');
      return { links: mg.svg, ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = fade(D.Odds({ x: BL.mem.x, y: BL.mem.y, axis: 'U', gap: 4, max: 120, bars: [{ label: 'LoRA', p: .78, t: '21.33 GB' }, { label: 'QLoRA', p: .52, t: '14.18 GB' }], pct: true, pick: 1, highlight: on(1) && lt < L[1] + 3 }), inA(lt, L[1])) +
        fade(D.Odds({ x: BL.time.x, y: BL.time.y, gap: 4, max: 120, mat: 'orange', bars: [{ label: 'LoRA', p: .5, t: '1.85 h' }, { label: 'QLoRA', p: .75, t: '2.79 h' }], pct: true, highlight: lt > L[1] + 3 }), inA(lt, L[1] + 3));
      var over = rail('Always QLoRA? It saves memory, and it costs time.', 'ink', inA(lt, .3));
      over += pill(0, -140, 'Sebastian Raschka: one 7B model, both ways', 'plain', inA(lt, 3));
      over += fade(P({ x: BL.mem.x - 40, y: G.under(BL.mem) + 10, text: 'memory', tone: 'mint' }), inA(lt, L[1] + .2));
      over += fade(P({ x: BL.time.x - 40, y: G.under(BL.time) + 10, text: 'training time', tone: 'danger' }), inA(lt, L[1] + 3.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var mm = D.Connect(UL.mac, UL.model, { variant: 'solid' });
      var ents = D.Device({ x: UL.mac.x, y: UL.mac.y, screen: 'green', highlight: lt < 4 }) + D.Model({ x: UL.model.x, y: UL.model.y, mat: 'green', highlight: lt > 4.6 });
      var over = name(UL.mac, 'a 32 GB Mac', 'user', 'mint') + pill(UL.model.x + 104, UL.model.y + 8, 'a 4-bit model', 'plain', 1, 'file');
      over += pill(-200, -120, 'a 32 GB Mac or a small free GPU: usually worth it', 'mint', inA(lt, .6));
      over += pill(200, 110, 'MLX: no extra flag, just a 4-bit model', 'violet', inA(lt, 4.6));
      var pk = loop(mm.pts, lt, 4.8, 99, 1.4, 'write');
      return { links: mm.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var nc = D.Connect(AL.note, AL.card, { variant: 'dashed' });
      var ents = cardF(AL.card, { hi: lt < 3 }) + noteF(AL.note, { hi: lt > 3 && lt < L[1] });
      var over = name(AL.card, 'the card in tiny type', 'lock') + name(AL.note, 'the note: full size', null, 'sand');
      over += col([['tiny type = the 4-bit base', 'mint'], ['the full-size note = the adapter, in higher precision', 'mint']], 200, 100, lt, L[1] + .4, 2.4);
      return { links: nc.svg, ents: ents, packets: '', over: over };
    },
    terms: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { p: D.Connect(QL.m1, QL.q1, { variant: 'solid' }), q: on(1) ? D.Connect(QL.glass, QL.q2, { variant: 'solid' }) : null };
      var ents = D.Model({ x: QL.m1.x, y: QL.m1.y, mat: 'blue', highlight: lt < L[1] }) + D.Model({ x: QL.q1.x, y: QL.q1.y, mat: 'green' }) +
        fade(D.Hourglass({ x: QL.glass.x, y: QL.glass.y, highlight: on(1) && lt < L[2] }) + D.Model({ x: QL.q2.x, y: QL.q2.y, mat: 'green', highlight: on(1) }), inA(lt, L[1]));
      var over = name(QL.m1, 'a finished model', 'file') + pill(QL.q1.x + 150, QL.q1.y + 8, 'PTQ: rounded after training', 'sand', 1, 'file');
      over += fade(name(QL.glass, 'QAT: rounding faked during training', null, 'violet'), inA(lt, L[1] + .2));
      over += pill(200, 100, 'PyTorch, Llama 3: 96% of the lost accuracy back', 'mint', inA(lt, L[1] + 6));
      over += pill(200, 134, 'about 34% slower fine-tuning', 'danger', inA(lt, L[2] + .2));
      var pk = loop(Lk.p.pts, lt, .6, 99, 1.4, 'write') + (Lk.q ? loop(Lk.q.pts, lt, L[1] + .6, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    cousins: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var layers = [{ name: 'block', mat: 'blue' }, { name: 'adapter layer: new, small', mat: 'orange', tone: 'sand' }, { name: 'block', mat: 'blue' }];
      var nv = on(1) ? 3 : 0;
      var ents = D.Stack({ x: CS.x, y: CS.y, hu: 34, hv: 34, t: 10, gap: 20, layers: layers, hot: lt > 4 && lt < L[1] ? 1 : null, side: 'right' }) +
        TOK.map(function (p, i) { return fade(D.Brick({ x: p[0], y: p[1], n: 1, mat: i < 3 ? 'green' : 'purple', highlight: i < 3 && on(1) }), i < 3 ? inA(lt, L[1] + .3 * i) : 1); }).reverse().join('');
      var over = rail('PEFT: parameter-efficient fine-tuning', 'ink', inA(lt, .3));
      over += pill(154, 120, 'the input tokens', 'plain', 1);
      over += pill(0, 160, 'prompt tuning: virtual tokens before the input', 'mint', inA(lt, L[1] + .4));
      over += pill(0, 194, 'prefix tuning: such vectors at every layer', 'violet', inA(lt, L[1] + 4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    why: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var layers = [{ name: 'block', mat: 'blue' }, { name: 'adapter layer: extra work per token', mat: 'orange', tone: 'danger' }, { name: 'block', mat: 'blue' }];
      var ents = D.Stack({ x: CS.x, y: CS.y, hu: 34, hv: 34, t: 10, gap: 20, layers: layers, hot: lt < L[1] + 3 ? 1 : null, side: 'right' }) +
        fade(D.Table({ x: WL.W.x, y: WL.W.y, rows: 5, cols: 5, header: false, hl: [0, 1, 2, 3, 4], highlight: lt > L[1] + 4 }), inA(lt, L[1] + 3.6));
      var over = rail('Why did LoRA win?', 'ink', inA(lt, .3));
      over += pill(-150, 160, 'a step that is more than plain multiplication', 'plain', inA(lt, 3));
      over += fade(name(WL.W, 'LoRA: B × A adds into W one time', null, 'mint'), inA(lt, L[1] + 4));
      over += pill(200, -110, 'zero extra cost after the merge', 'mint', inA(lt, L[1] + 6.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var t = tray(lt, 1, { hi: true });
      var over = t.over + pill(-200, -110, 'QLoRA trades time for memory', 'sand', inA(lt, .6));
      over += pill(-200, -76, 'a 4-bit base, a full-precision note on top', 'mint', inA(lt, 3));
      over += rail('Next: the settings that matter', 'violet', inA(lt, L[0] + 6));
      return { links: t.links, ents: t.ents, packets: loop(t.pts, lt, .4, 99, 1.6, 'write'), over: over };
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
