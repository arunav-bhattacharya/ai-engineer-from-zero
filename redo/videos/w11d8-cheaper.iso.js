/* House 3D frames for "Making each token cheaper" (w11d8-cheaper).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two ways to cheaper tokens', bytes: 'Fewer bytes', break: 'Fewer steps?', predict: 'Make a guess', name: 'Speculative decoding', analogy: 'A helper guesses', guard: 'Good guesses only', tricks: 'Cache tricks', moral: 'The moral' };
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
  // P: the GPU -U-> the model -V-> the tokens
  var PL = { gpu: G.gpu(-224, 0), model: G.model(-84, 70), toks: G.brick(56, 0, 4) };
  // Y: three smaller models
  var YL = [G.model(-224, -28), G.model(-84, 42), G.model(56, -28)];
  // B: the draft -V-> the big model -U-> one token
  var BL = { draft: G.model(-280, 56), big: G.model(-140, -14), tok: G.brick(0, 56, 1) };
  // N: the speed chart
  var NC = { chart: G.odds(14, 35, 2, 5) };
  // K: the kitchen, with a helper -(-U)-> the plates
  var NL = { pantry: G.shelf(-336, -70), hall: G.conveyor(-224, -14, 6, 'U'), cook: G.person(-112, 42), plates: G.table(28, -28, 1, 5), helper: G.person(168, 42) };
  // T: three tricks
  var TT = { blocks: G.table(-252, -42, 4, 4), gpu: G.gpu(-28, 70), docs: G.docs(84, -14) };

  var WORDS = ['your', 'bill', 'is', 'due', 'Friday'], WX = [-40, 40, 110, 180, 270];

  var S = {
    pickup: function (lt, L) {
      var Lk = { gm: D.Connect(PL.gpu, PL.model, { variant: 'solid' }), mt: D.Connect(PL.model, PL.toks, { variant: 'solid' }) };
      var ents = D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: [{ f: .6, mat: 'purple' }] }) + D.Model({ x: PL.model.x, y: PL.model.y }) + D.Brick({ x: PL.toks.x, y: PL.toks.y, n: 4, mat: 'yellow' });
      var over = name(PL.gpu, 'GPU memory') + name(PL.model, 'decode') + pill(PL.toks.x + 40, PL.toks.y - 56, 'one token per pass', 'plain', 1);
      over += pill(-200, -130, '1. read fewer bytes per step', 'mint', inA(lt, 1.6));
      over += pill(-200, -96, '2. take fewer decode steps', 'mint', inA(lt, 3.6));
      over += rail('How does each one work? What does it cost you?', 'ink', inA(lt, 5.4));
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.4, 'req') + loop(Lk.mt.pts, lt, 1.2, 99, 1.2, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    bytes: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = YL.map(function (m, i) { return fade(D.Model({ x: m.x, y: m.y, mat: ['blue', 'green', 'orange'][i], highlight: on(i) && !on(i + 1) }), inA(lt, L[i] + .2)); }).join('');
      var over = rail('Fewer bytes: a smaller model', 'ink', inA(lt, .3));
      over += fade(name(YL[0], 'quantization: 4-bit = 1/4 of bf16', null, 'plain'), inA(lt, 3));
      over += fade(name(YL[1], 'distillation: a student copies a teacher', null, 'plain'), inA(lt, L[1] + .3));
      over += pill(-84, 140, 'DistilBERT: 40% smaller, 60% faster, 97% of the skill', 'mint', inA(lt, L[1] + 4));
      over += fade(pill(YL[2].x + 40, YL[2].y - 62, 'pruning: Minitron, 15B down to 8B and 4B', 'sand', 1), inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { bt: D.Connect(BL.big, BL.tok, { variant: 'solid' }), db: on(1) ? D.Connect(BL.draft, BL.big, { variant: 'dashed' }) : null };
      var k = Math.floor(lt / 1.6) % 5 + 5;
      var ents = D.Model({ x: BL.big.x, y: BL.big.y, highlight: true }) + D.Brick({ x: BL.tok.x, y: BL.tok.y, n: 1, mat: 'yellow' }) + fade(D.Model({ x: BL.draft.x, y: BL.draft.y, mat: 'green' }), inA(lt, L[1]));
      var over = pill(BL.big.x, BL.big.y - 62, 'the big model', 'plain', 1) + name(BL.tok, on(1) ? 'one token per pass' : 'pass ' + k + ': token ' + k, null, 'sand');
      over += rail('Token 6 does not exist until the model writes token 5', 'ink', span(lt, .3, L[1]));
      over += rail('A cheap guesser writes a draft first?', 'violet', inA(lt, L[1] + .2));
      over += fade(name(BL.draft, 'a cheap guesser', null, 'mint'), inA(lt, L[1] + .3));
      var pk = loop(Lk.bt.pts, lt, .4, 99, 1.6, 'write') + (Lk.db ? loop(Lk.db.pts, lt, L[1] + .4, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { db: D.Connect(BL.draft, BL.big, { variant: 'dashed' }) };
      var ents = D.Model({ x: BL.draft.x, y: BL.draft.y, mat: 'green' }) + D.Model({ x: BL.big.x, y: BL.big.y, highlight: lt > 3 });
      var over = name(BL.draft, 'the draft') + pill(BL.big.x, BL.big.y - 62, 'the big model: one pass', 'plain', 1);
      var wrong = lt > 6.4;
      WORDS.forEach(function (w, i) { over += pill(WX[i], -120, w, i === 4 && wrong ? 'danger' : (lt > 3.4 + i * .4 ? 'mint' : 'plain'), inA(lt, .6 + i * .3)); });
      over += pill(WX[4], -84, 'Monday', 'mint', inA(lt, 7.4));
      over += rail('Pause and guess: how many tokens from one pass?', 'violet', span(lt, L[1] + .2, L[1] + 5.85), 1);
      over += pill(160, 60, '4 kept + its own Monday = 5 tokens', 'mint', inA(lt, L[1] + 6.05));
      var pk = loop(Lk.db.pts, lt, .6, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'one token per pass', p: .3, t: '1×' }, { label: 'with a draft', p: lt > 4 ? .8 : .3, t: lt > 4 ? '2 to 3×' : '' }];
      var ents = D.Odds({ x: NC.chart.x, y: NC.chart.y, gap: 5, max: 110, bars: bars, pick: lt > 4 ? 1 : null, highlight: true });
      var over = rail('Speculative decoding', 'ink', inA(lt, .3));
      over += pill(-220, -110, 'the check: like a small prefill', 'plain', inA(lt, 2.4));
      over += pill(-220, -76, 'identical outputs: Leviathan and colleagues', 'mint', inA(lt, 7));
      over += col([['a small draft model, same family', 'violet'], ['an n-gram lookup in the prompt', 'violet']], -220, 110, lt, L[1] + .3, 2.6);
      return { links: '', ents: ents, packets: '', over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ph: D.Connect(NL.pantry, NL.hall, { variant: 'solid' }), hc: D.Connect(NL.hall, NL.cook, { variant: 'solid' }), cp: D.Connect(NL.cook, NL.plates, { variant: 'solid' }), hp: D.Connect(NL.helper, NL.plates, { variant: 'dashed' }) };
      var items = Math.floor(lt * 1.2) % 2 ? ['yellow'] : ['yellow', 'yellow'];
      var ents = D.Shelf({ x: NL.pantry.x, y: NL.pantry.y }) + D.Conveyor({ x: NL.hall.x, y: NL.hall.y, cells: 6, axis: 'U', items: items }) +
        D.Person({ x: NL.cook.x, y: NL.cook.y, role: 'person', face: 'right', highlight: lt > 4 && lt < L[1] }) + D.Person({ x: NL.helper.x, y: NL.helper.y, role: 'person', face: 'left', highlight: lt < 4 }) +
        D.Table({ x: NL.plates.x, y: NL.plates.y, rows: 1, cols: 5, header: false, status: lt > 6 ? ['ok', 'ok', 'ok', 'ok', 'bad'] : null, highlight: true });
      var over = name(NL.pantry, 'the pantry') + name(NL.cook, 'the cook') + name(NL.helper, 'a helper guesses five dishes', null, 'mint');
      over += pill(NL.plates.x, NL.plates.y - 60, 'one trolley trip checks all five', 'sand', inA(lt, 4.4));
      over += col([['the helper = the draft', 'mint'], ['one trip, five dishes = one pass, five tokens', 'mint']], 150, 146, lt, L[1] + .3, 2.2);
      var pk = loop(Lk.hp.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.cp.pts, lt, 4.4, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'summaries', p: lt > 3.4 ? .8 : .02, t: lt > 3.4 ? 'about 2.4×' : '' }, { label: 'poor guesses', p: on(1) ? .25 : .02, t: on(1) ? 'little gain' : '' }];
      var ents = D.Odds({ x: NC.chart.x, y: NC.chart.y, axis: 'U', gap: 5, max: 110, mat: 'orange', bars: bars, pick: on(1) ? 1 : 0, highlight: true });
      var over = rail('Does a draft always help? Only when the guesses are good', 'ink', inA(lt, .3));
      over += pill(-220, -100, 'prompt lookup: the reply copies the prompt', 'mint', inA(lt, 4.4));
      over += pill(-220, 120, 'few tokens kept: the draft is wasted work', 'danger', inA(lt, L[1] + 2.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    tricks: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Table({ x: TT.blocks.x, y: TT.blocks.y, rows: 4, cols: 4, highlight: !on(1) }) + fade(D.Gpu({ x: TT.gpu.x, y: TT.gpu.y, memory: [{ f: .3, mat: 'yellow' }], highlight: on(1) && lt < L[1] + 5 }), inA(lt, L[1])) +
        fade(D.Docs({ x: TT.docs.x, y: TT.docs.y, count: 6, highlight: lt > L[1] + 5 }), inA(lt, L[1] + 5));
      var over = rail('Tricks for attention and the KV cache', 'ink', inA(lt, .3));
      over += name(TT.blocks, 'PagedAttention: the cache in small blocks');
      over += pill(-252, -116, 'memory goes out as each reply grows', 'mint', inA(lt, 5));
      over += fade(name(TT.gpu, 'FlashAttention: tiles in fast on-chip memory', null, 'violet'), inA(lt, L[1] + .3));
      over += fade(pill(TT.docs.x + 50, TT.docs.y - 60, 'prefix caching: skip a shared start', 'sand', 1), inA(lt, L[1] + 5.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = YL.map(function (m, i) { return D.Model({ x: m.x, y: m.y, mat: ['blue', 'green', 'orange'][i] }); }).join('');
      var over = name(YL[0], 'a smaller model: fewer bytes', null, 'mint') + name(YL[1], 'a draft: fewer steps', null, 'mint') + pill(YL[2].x + 40, YL[2].y - 62, 'cache tricks: more users fit', 'mint', 1);
      over += rail('Next: one read for many users', 'violet', inA(lt, L[1] + .3), 1);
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
