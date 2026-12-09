/* House 3D frames for "Letting Claude cite" (w06d4-claude).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The chunks go to Claude as search_result blocks (a table of blocks), and the reply comes back as a receipt whose lines carry citations. Gate 2 moves into the API: a gate inside the chain. The expense report returns once: the receipts arrive stapled, and finance still checks the amounts. The last scene of the lesson closes on the customer from the first video. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Claude cites for you', block: 'Content blocks', source: 'Your chunk id as the source', read: 'Read the citations', run: 'One run', promise: 'Valid pointers, by promise', limits: 'Know the limits', blocks: 'Whole blocks', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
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
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  // the chunks -(U)-> Claude -(V)-> the reply with citations
  var Cc = { docs: G.table(-252, -14, 4, 2), m: G.model(-112, 56), rec: G.receipt(28, -14), ph: G.photo(-252, -14) };
  // a chunk -(U)-> a search_result block -(V)-> source and content
  var Bk = { docs: G.docs(-252, -14), tool: G.tool(-112, 56), tab: G.table(28, -14, 3, 2) };
  // the reply -(U)-> a lookup -(V)-> the chunk
  var Lk = { rec: G.receipt(-252, -14), key: G.key(-112, 56), docs: G.docs(28, -14) };
  // Claude -(U)-> the API check -(V)-> the reply
  var Ap = { m: G.model(-252, -14), gate: G.gate(-112, 56), rec: G.receipt(28, -14) };
  // the receipts -(U)-> finance -(V)-> the payout
  var Ex = { rec: G.receipt(-252, -14), fin: G.person(-112, 56), coins: G.coins(28, -14, 2) };
  // a long chunk -(U)-> the splitter -(V)-> several blocks
  var Sp = { docs: G.docs(-252, -14), ck: G.chunker(-112, 56), tab: G.table(28, -14, 4, 1) };

  function cite(lt, o) {
    var a = D.Connect(o.photo ? Cc.ph : Cc.docs, Cc.m, { variant: o.photo ? 'dashed' : undefined }), b = D.Connect(Cc.m, Cc.rec, { variant: o.bad ? 'dashed' : undefined });
    var ents = (o.photo ? D.Photo({ x: Cc.ph.x, y: Cc.ph.y, highlight: true }) : D.Table({ x: Cc.docs.x, y: Cc.docs.y, rows: 4, cols: 2, highlight: o.hiD })) +
      D.Model({ x: Cc.m.x, y: Cc.m.y, highlight: o.hiM }) + D.Receipt({ x: Cc.rec.x, y: Cc.rec.y, lines: 4, total: o.total || '[ids]', highlight: o.hiR });
    var over = name(o.photo ? Cc.ph : Cc.docs, o.photo ? 'An image' : 'search_result blocks') + name(Cc.m, 'Claude', null, 'plain', -24) + name(Cc.rec, o.out || 'Answer + citations', 'file');
    var pk = loop(a.pts, lt, .3, 99, 1.3, o.photo ? 'poison' : 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.bad ? 'poison' : 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = cite(lt, { hiM: lt >= f(0, .4), hiR: lt >= f(0, .75) });
      r.over += col(0, 'gate 2: in your code', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'Claude can cite for you', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'the API checks the pointers', 'mint', inA(lt, f(0, .85)), 'check');
      return r;
    },

    block: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = cite(lt, { hiD: true, hiR: lt >= f(1, .6) });
      r.over += col(0, 'a message: content blocks', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'typed: text, image, ...', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'each chunk: search_result', 'violet', inA(lt, f(1, .25)), 'file');
      r.over += col(4, 'citations point back to it', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(5, 'rag/claude_cite.py', 'plain', inA(lt, f(1, .85)), 'file');
      return r;
    },

    source: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Bk.docs, Bk.tool, {}), b = D.Connect(Bk.tool, Bk.tab, {});
      var ents = D.Docs({ x: Bk.docs.x, y: Bk.docs.y }) + D.Tool({ x: Bk.tool.x, y: Bk.tool.y, highlight: true }) + D.Table({ x: Bk.tab.x, y: Bk.tab.y, rows: 3, cols: 2, hl: lt < L[1] ? [0] : [1], highlight: true });
      var over = name(Bk.docs, 'autopay.md#2', 'file') + name(Bk.tool, 'One search_result block', null, 'plain', -24) + name(Bk.tab, lt < L[1] ? 'source' : 'content');
      over += col(0, 'source = your chunk id', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'docs: any stable string', 'plain', inA(lt, f(0, .75)), 'file');
      over += col(3, 'content: a text block', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'citations: enabled', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Lk.rec, Lk.key, {}), b = D.Connect(Lk.key, Lk.docs, {});
      var ents = D.Receipt({ x: Lk.rec.x, y: Lk.rec.y, lines: 4, total: '[ids]', highlight: lt < L[1] }) + D.Key({ x: Lk.key.x, y: Lk.key.y, highlight: lt >= L[1] && lt < f(1, .55) }) +
        D.Docs({ x: Lk.docs.x, y: Lk.docs.y, highlight: lt >= f(1, .3) && lt < f(1, .55) });
      var over = name(Lk.rec, 'The reply', 'file') + name(Lk.key, 'The source: your id') + name(Lk.docs, 'The chunk, a link');
      over += col(0, 'citations per text block', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'search_result_location', 'plain', inA(lt, f(0, .5)), 'file');
      over += col(2, 'source + cited_text', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'a link: a simple lookup', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(5, 'cited_text: no output tokens', 'mint', inA(lt, f(1, .8)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    run: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = cite(lt, { hiM: lt < L[1], hiR: lt >= L[1], out: lt >= L[1] ? '[autopay.md#2] "AutoPay..."' : 'Answer + citations' });
      r.over += col(0, '"When does AutoPay run?"', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, '4 short chunks, 1 call', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'example Haiku price: < 1 cent', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, 'the answer, then citations', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, '"AutoPay runs 2 days before"', 'plain', inA(lt, f(1, .55)));
      r.over += col(6, 'compare with the chunk text', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    promise: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1] && lt < L[2]) {
        var a = D.Connect(Ex.rec, Ex.fin, {}), b = D.Connect(Ex.fin, Ex.coins, {});
        var ents = D.Receipt({ x: Ex.rec.x, y: Ex.rec.y, lines: 3, total: '$30', highlight: lt < f(1, .55) }) + D.Person({ x: Ex.fin.x, y: Ex.fin.y, role: 'staff', face: 'right', highlight: lt >= f(1, .55) }) +
          D.Coins({ x: Ex.coins.x, y: Ex.coins.y, stacks: [4, 6] });
        var over = name(Ex.rec, 'Stapled to each line', 'file') + name(Ex.fin, 'Finance', 'user') + name(Ex.coins, 'Check the amount');
        over += col(3, 'every receipt: real', 'mint', inA(lt, f(1, .3)), 'check');
        over += col(4, 'finance checks amounts', 'violet', inA(lt, f(1, .75)));
        var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
        return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
      }
      var a2 = D.Connect(Ap.m, Ap.gate, {}), b2 = D.Connect(Ap.gate, Ap.rec, {});
      var ents2 = D.Model({ x: Ap.m.x, y: Ap.m.y }) + D.Gate({ x: Ap.gate.x, y: Ap.gate.y, state: 'open', highlight: lt < L[1] }) + D.Receipt({ x: Ap.rec.x, y: Ap.rec.y, lines: 4, total: '[ids]', highlight: lt >= L[2] });
      var over2 = name(Ap.m, 'Claude', null, 'plain', -24) + name(Ap.gate, 'Gate 2, in the API', null, 'plain', -24) + name(Ap.rec, 'Valid pointers', 'file');
      over2 += col(0, '"guaranteed to contain', 'plain', inA(lt, f(0, .3)), 'file');
      over2 += col(1, 'valid pointers"', 'plain', inA(lt, f(0, .45)));
      over2 += col(2, 'gate 2, done by the API', 'mint', inA(lt, f(0, .8)), 'check');
      over2 += col(6, 'support: not guaranteed', 'danger', inA(lt, f(2, .3)));
      over2 += col(7, 'evals still apply', 'violet', inA(lt, f(2, .55)));
      over2 += col(8, 'gate 1: still your code', 'violet', inA(lt, f(2, .85)));
      var pk2 = loop(a2.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b2.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a2.svg + b2.svg, ents: ents2, packets: pk2, over: over2 };
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, img = lt < L[1];
      var r = cite(lt, { photo: img && lt >= f(0, .5), bad: !img && lt >= f(1, .55), hiR: !img, total: !img && lt >= f(1, .55) ? '400' : '[ids]', out: !img && lt >= f(1, .55) ? 'A 400 error' : 'Answer + citations' });
      r.over += col(0, 'know the limits', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'text only: no image citations', 'danger', inA(lt, f(0, .7)));
      r.over += col(3, 'all or nothing per request', 'sand', inA(lt, f(1, .25)));
      r.over += col(4, 'structured output: JSON shape', 'plain', inA(lt, f(1, .55)), 'file');
      r.over += col(5, 'both at once: a 400 error', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    blocks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .45) ? 1 : 4;
      var a = D.Connect(Sp.docs, Sp.ck, {}), b = D.Connect(Sp.ck, Sp.tab, {});
      var ents = D.Docs({ x: Sp.docs.x, y: Sp.docs.y, highlight: lt < f(0, .45) }) + D.Chunker({ x: Sp.ck.x, y: Sp.ck.y, highlight: lt >= f(0, .45) && lt < f(0, .75) }) +
        D.Table({ x: Sp.tab.x, y: Sp.tab.y, rows: n, cols: 1, hl: n > 1 ? [2] : [0], highlight: lt >= f(0, .75) });
      var over = name(Sp.docs, 'A long chunk', 'file') + name(Sp.ck, 'Split it', null, 'plain', -24) + name(Sp.tab, n > 1 ? 'Several text blocks' : 'One block');
      over += col(0, 'Claude cites whole blocks', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'finer citations?', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'split into several blocks', 'mint', inA(lt, f(0, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = cite(lt, { hiR: true, out: 'Every sentence, an id' });
      r.over += col(0, '"Where does it say that?"', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'every sentence: a chunk id', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'code checks each id', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'source = your chunk id', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'valid pointer, not support', 'danger', inA(lt, f(1, .75)));
      r.over += col(7, 'next: Where RAG breaks', 'plain', inA(lt, f(2, .4)));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
