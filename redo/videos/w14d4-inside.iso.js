/* House 3D frames for "Two internals answers, one minute each" (w14d4-inside).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The interviewer -U-> you -V-> the four-move card (as in w14d4-answer). A service walk: the edge -U-> the service -V-> the
   database. The paper answer: the paper -V-> an encoder -U-> a decoder (Llama 3 8B has no encoder). The meeting: four
   speakers around one notes file (two along U, two along V). The transformer: a token -V-> a stack of blocks -U-> the next
   token. The KV cache: the model -U-> one GPU (weights and cache share its memory); Llama 3 8B: 2 x 32 x 8 x 128 x 2 bytes =
   128 KiB a token; from the guess on, the model pill says Llama 3.1 8B (the same shape, a 128k context): 16 GiB for 128k tokens. Serving fixes: paged blocks -U-> the GPU, a sliding window -V-> the GPU, tiles
   -(-V)-> the GPU. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'The paper answer', analogy: 'The notes file', name: 'The transformer', predict: 'Make a guess', guard: 'Three fixes', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step, t1) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), span(lt, t0 + (step || .5) * i, t1)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function card(o, lt, marks, hl) {  // the four-move answer card, as in w14d4-answer
    var rows = ['define', 'why', 'number', 'trade'].map(function (l, i) { return { label: l, mark: marks[i] || null }; });
    return D.Form({ x: o.x, y: o.y, rows: rows, highlight: hl });
  }

  // layouts (top-face centres on grid nodes)
  var A = { who: G.person(-252, -28), you: G.person(-140, 28), card: G.form(-28, -28) };
  var F = { edge: G.gate(-280, -28), svc: G.app(-168, 28), db: G.server(-56, -28) };
  var B = { paper: G.docs(-280, 28), enc: G.model(-168, -28), dec: G.model(-56, 28), clock: G.stopwatch(56, -28) };
  var C = { notes: G.ledger(-168, 28), p: [G.person(-280, -28), G.person(-280, 84), G.person(-56, -28), G.person(-56, 84)], other: G.ledger(84, 42) };
  var N = { tok: G.brick(-280, 28, 2), stack: G.model(-168, -28), next: G.brick(-56, 28, 2), card: G.form(70, 28) };
  var Q = { llm: G.model(-280, -28), gpu: G.gpu(-168, 28) };
  var E = { gpu: G.gpu(-168, 28), pages: G.trays(-280, -28), win: G.conveyor(-280, 84, 4, 'V'), tiles: G.table(-56, -28, 4, 4) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(A.who, A.you, { variant: 'solid' }), yc: D.Connect(A.you, A.card, { variant: on(2) ? 'dashed' : 'solid' }) };
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right', highlight: !on(2) }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'student', face: 'left' }) + card(A.card, lt, ['ok', 'ok', 'ok', 'ok'], on(2));
      var over = name(A.who, 'interviewer') + name(A.you, 'you') + above(A.card, 'the four moves', on(2) ? 'sand' : 'plain', 60);
      over += chat(-190, -120, 'Walk me through a transformer.', 'person', inA(lt, .3), { tail: 'bl', max: 220 });
      over += chat(30, 100, 'And how big is the KV cache?', 'person', inA(lt, L[1] + .3), { tail: 'tl', max: 220 });
      over += rail('Can the four moves carry an internals answer?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.wy.pts, lt, .5, L[2], 1.1, 'req', false, .8) + loop(Lk.yc.pts, lt, L[2] + .4, 99, 1, 'mine', false, .7);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { es: D.Connect(F.edge, F.svc, { heads: 'both', variant: 'solid' }), sd: D.Connect(F.svc, F.db, { heads: 'both', variant: 'solid' }) };
      var ents = D.Gate({ x: F.edge.x, y: F.edge.y, state: 'open' }) +
        D.App({ x: F.svc.x, y: F.svc.y, highlight: on(1) && lt >= L[1] + 1.4 && lt < L[1] + 2.8 }) +
        D.Server({ x: F.db.x, y: F.db.y, highlight: on(1) && lt >= L[1] + 2.8 && !on(2) });
      var over = above(F.edge, 'the edge', 'plain', 56) + name(F.svc, 'the service') + above(F.db, 'the database', 'plain', 60);
      over += rail('What you know: explain a service to a new engineer', 'ink', inA(lt, .3));
      over += col([['one path, in order', 'mint'], ['one number from production', 'sand'], ['the part that hurts at scale', 'danger']], 250, -64, lt, L[1] + 2, 3.2);
      var pk = ride(Lk.es.pts, lt, L[1] + .2, 1, 'req') + ride(Lk.sd.pts, lt, L[1] + 1.3, 1, 'req') + ride(Lk.sd.pts, lt, L[1] + 2.5, 1, 'back', true) +
        ride(Lk.es.pts, lt, L[1] + 3.6, 1, 'back', true) + loop(Lk.es.pts, lt, L[2] + .4, 99, 1, 'req', false, 1.2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var no = on(2);
      var Lk = { pe: D.Connect(B.paper, B.enc, { variant: no ? 'dashed' : 'solid' }), ed: D.Connect(B.enc, B.dec, { variant: no ? 'cut' : 'solid' }) };
      var t = on(1) ? .3 + .65 * cl((lt - L[1]) / 3) : .15;
      var ents = D.Docs({ x: B.paper.x, y: B.paper.y }) + D.Model({ x: B.enc.x, y: B.enc.y, label: 'enc', dim: no, highlight: !no && lt > 2 }) +
        D.Model({ x: B.dec.x, y: B.dec.y, label: 'dec', highlight: !no && lt > 3 }) + D.Stopwatch({ x: B.clock.x, y: B.clock.y, value: t, highlight: on(1) && !no });
      var over = name(B.paper, 'the original paper') + above(B.enc, lt >= L[2] + 1.2 ? 'Llama 3 8B: no encoder' : 'encoder', lt >= L[2] + 1.2 ? 'danger' : 'sand', 34) + name(B.dec, 'decoder') +
        name(B.clock, on(1) ? 'two minutes' : 'the clock', on(1) ? 'danger' : 'plain');
      over += rail('The obvious answer: the diagram of the paper', 'sand', inA(lt, .3));
      over += col([['ten boxes', 'plain'], ['not one number', 'danger']], 250, 52, lt, L[1] + 1.4, 1.4);
      over += rail('They wanted the model that you run', 'violet', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.pe.pts, lt, .6, L[2], 1.1, 'req', false, .6) + loop(Lk.ed.pts, lt, 1.4, L[2], 1.1, 'req', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var talk = on(1) && !on(3), k = talk ? Math.floor((lt - L[1]) / 1.4) : -1, who = k >= 0 ? k % 4 : -1;
      var spoken = !on(1) ? 1 : Math.min(8, 1 + Math.max(0, k)), Lk = {};
      C.p.forEach(function (p, i) { Lk['p' + i] = D.Connect(p, C.notes, { heads: 'both', variant: 'solid' }); });
      var ents = D.Ledger({ x: C.notes.x, y: C.notes.y, rows: spoken, highlight: on(3) && lt >= L[3] + 4.4 && lt < L[3] + 7 }) +
        fade(D.Ledger({ x: C.other.x, y: C.other.y, rows: 3, fresh: false }), inA(lt, L[2] + 2.6));
      C.p.forEach(function (p, i) { ents += D.Person({ x: p.x, y: p.y, role: i % 2 ? 'engineer' : 'person', face: p.x < C.notes.x ? 'right' : 'left', highlight: who === i || on(3) && lt >= L[3] + 1.4 && lt < L[3] + 3 }); });
      var over = P({ x: C.notes.x, y: G.under(C.notes) + 2, text: 'the notes file', tone: 'plain' }) +
        fade(name(C.other, 'another meeting'), inA(lt, L[2] + 2.8));
      over += rail('A long meeting with a notes file', 'ink', span(lt, .3, L[4]));
      over += col([['a speaker = a token', 'violet'], ['reading the notes = attention', 'violet'], ['the notes file = the KV cache', 'violet']], 270, -64, lt, L[3] + .3, 2);
      over += rail('Where it breaks: one file for every layer', 'danger', inA(lt, L[4] + .3));
      over += fade(P({ x: C.notes.x, y: C.notes.y - 30, text: '× 32 layers', tone: 'danger' }), inA(lt, L[4] + 2.6));
      var pk = '';
      if (who >= 0) { var f = ((lt - L[1]) % 1.4); pk += f < .65 ? ride(Lk['p' + who].pts, f, 0, .65, 'back', true) : ride(Lk['p' + who].pts, f, .7, .65, 'mine'); }
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ts: D.Connect(N.tok, N.stack, { variant: 'solid' }), sn: D.Connect(N.stack, N.next, { variant: 'solid' }) };
      var marks = [on(1) ? 'ok' : null, on(2) ? 'ok' : null, on(4) ? 'ok' : null, on(5) ? 'ok' : null];
      var ents = D.Brick({ x: N.tok.x, y: N.tok.y, n: 2, highlight: on(1) && !on(2) }) + D.Model({ x: N.stack.x, y: N.stack.y, label: '× 32', highlight: on(2) && !on(4) }) +
        D.Brick({ x: N.next.x, y: N.next.y, n: 2, mat: 'green', highlight: on(1) && !on(2) }) + card(N.card, lt, marks, on(5));
      var over = name(N.tok, 'a token: a vector') + above(N.stack, 'a stack of the same block', on(4) ? 'mint' : 'plain', 34) + name(N.next, 'the next token') +
        above(N.card, 'the four moves', 'plain', 60);
      over += rail('The transformer answer, in four moves', 'ink', inA(lt, .3));
      over += col([['attention: read the earlier tokens', 'mint'], ['MLP: each token alone', 'mint'], ['residual: add to the input', 'plain'], ['RMSNorm: numbers in range', 'plain'], ['RoPE: the order', 'plain']], 270, -64, lt, L[2] + .3, 1.6, L[4]);
      over += fade(P({ x: 270, y: -64, text: '32 blocks × 4,096 numbers', tone: 'sand' }), inA(lt, L[4] + .4));
      over += fade(P({ x: 270, y: -30, text: 'work grows with the square of the context', tone: 'danger' }), inA(lt, L[5] + .4));
      var pk = loop(Lk.ts.pts, lt, L[1] + .2, 99, 1.1, 'req', false, .9) + loop(Lk.sn.pts, lt, L[1] + 1.2, 99, 1.1, 'mine', false, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cache = on(4) ? .22 * cl((lt - L[4]) / 1.2) : on(2) ? .015 : 0;
      var Lk = { lg: D.Connect(Q.llm, Q.gpu, { variant: 'solid' }) };
      var ents = D.Model({ x: Q.llm.x, y: Q.llm.y, label: '8B' }) +
        D.Gpu({ x: Q.gpu.x, y: Q.gpu.y, memory: [{ f: .2, mat: 'purple' }, { f: cache, mat: 'orange' }], highlight: on(4) });
      var over = above(Q.llm, lt >= L[3] + .3 ? 'Llama 3.1 8B, same shape' : 'Llama 3 8B', 'plain', 34) + name(Q.gpu, 'one GPU') +
        fade(P({ x: Q.gpu.x + 110, y: Q.gpu.y - 30, text: 'weights', tone: 'violet' }), inA(lt, .8)) +
        fade(P({ x: Q.gpu.x + 110, y: Q.gpu.y + 2, text: 'KV cache', tone: 'sand' }), inA(lt, L[2] + .3));
      over += rail('That cost is why the KV cache exists', 'ink', span(lt, .3, L[3]));
      over += col([['2 × layers × KV heads × head size × bytes', 'plain'], ['2 × 32 × 8 × 128 × 2', 'plain']], 250, -64, lt, L[1] + .3, 3.4);
      over += fade(P({ x: 250, y: 4, text: '= 128 KiB for each token', tone: 'sand' }), inA(lt, L[2] + .4));
      over += rail('Make a guess: 128k tokens, how much memory?', 'sand', span(lt, L[3] + .3, L[4]), 1);
      over += fade(P({ x: 250, y: 52, text: '16 GiB for one request', tone: 'danger' }), inA(lt, L[4] + .3));
      over += rail('The cache sets how many requests fit', 'violet', inA(lt, L[4] + 2.6));
      var pk = loop(Lk.lg.pts, lt, .6, 99, 1.1, 'req', false, .9);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { pg: on(1) ? D.Connect(E.pages, E.gpu, { variant: 'solid' }) : null, wg: on(2) ? D.Connect(E.win, E.gpu, { variant: 'solid' }) : null,
        tg: on(3) ? D.Connect(E.tiles, E.gpu, { variant: 'solid' }) : null };
      var hl = on(3) ? Math.floor((lt - L[3]) / .8) % 4 : -1;
      var ents = D.Gpu({ x: E.gpu.x, y: E.gpu.y, memory: [{ f: .2, mat: 'purple' }, { f: .44, mat: 'orange' }], highlight: on(4) }) +
        fade(D.Trays({ x: E.pages.x, y: E.pages.y, bins: [{ n: 4 }, { n: 4 }, { n: 4 }, { n: 4 }, { n: 4 }, { n: 1, hit: true }], highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Conveyor({ x: E.win.x, y: E.win.y, cells: 4, axis: 'V', items: ['orange', 'orange'], highlight: on(2) && !on(3) }), inA(lt, L[2])) +
        fade(D.Table({ x: E.tiles.x, y: E.tiles.y, rows: 4, cols: 4, header: false, hl: hl, highlight: on(3) && !on(4) }), inA(lt, L[3]));
      var over = name(E.gpu, 'the GPU') + rail('Serving cuts the cost in three ways', 'ink', inA(lt, .3));
      over += fade(above(E.pages, 'PagedAttention: small blocks', 'plain', 40), inA(lt, L[1] + .3));
      over += fade(name(E.win, 'sliding window: the last tokens'), inA(lt, L[2] + .3));
      over += fade(above(E.tiles, 'FlashAttention: tiles', 'plain', 30), inA(lt, L[3] + .3));
      [['at most one block wasted', 1], ['the cache stays flat', 2], ['the score matrix stays out of memory', 3]].forEach(function (r, i) { over += fade(P({ x: 270, y: 52 + 34 * i, text: r[0], tone: 'mint' }), inA(lt, L[r[1]] + 2.4)); });
      over += rail('One trap: FlashAttention does not shrink the cache', 'danger', inA(lt, L[4] + .3), 1);
      var pk = (Lk.pg ? loop(Lk.pg.pts, lt, L[1] + .3, 99, 1.1, 'mine', false, .9) : '') + (Lk.wg ? loop(Lk.wg.pts, lt, L[2] + .3, 99, 1.1, 'mine', false, .9) : '') +
        (Lk.tg ? loop(Lk.tg.pts, lt, L[3] + .3, 99, 1.1, 'mine', false, .9) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wy: D.Connect(A.who, A.you, { variant: 'solid' }), yc: D.Connect(A.you, A.card, { variant: 'solid' }) };
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right' }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'student', face: 'right', highlight: on(1) }) + card(A.card, lt, on(1) ? ['ok', 'ok', 'ok', 'ok'] : [], on(1));
      var over = name(A.who, 'interviewer') + name(A.you, 'you') + above(A.card, 'the four moves', on(1) ? 'mint' : 'plain', 60);
      over += rail('Can the four moves carry an internals answer?', 'violet', span(lt, .3, L[2]));
      over += rail('One path, one number, one cost', 'ink', inA(lt, L[2] + .3));
      over += col([['Next: Coding drill', 'sand']], 230, 72, lt, L[3] + .3);
      var pk = loop(Lk.wy.pts, lt, .5, 99, 1.1, 'req', false, 1) + loop(Lk.yc.pts, lt, L[1] + .3, 99, 1, 'mine', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
