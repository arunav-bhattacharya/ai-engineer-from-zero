/* House 3D frames for "Bad chunks, tables and stale docs" (w06d5-data).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Where RAG breaks: shopping is a shelf, prep is the chunker, and the index is the vector store. Ingest runs on the usual zigzag: docs to the chunker to the index. The stale-data scene is a diamond: the question reaches an old and a new copy of one fact, and the higher rank wins; the kitchen version swaps them for two copies of one recipe. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The shopping step', cuts: 'Three bad cuts', read: 'Read your chunks', tables: 'Tables lose their headers', pdfs: 'PDFs and scans', missing: 'Missing docs', stale: 'Two copies of one fact', bench: 'A benchmark for mess', hygiene: 'Data hygiene', moral: 'The moral' };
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


  // the docs -(U)-> the chunker -(V)-> the index
  var In = { docs: G.docs(-252, -14), shelf: G.shelf(-252, -14), ck: G.chunker(-112, 56), vdb: G.vdb(28, -14), tab: G.table(28, -14, 3, 1), led: G.ledger(28, -14), gate: G.gate(28, -14), globe: G.globe(28, -14) };
  // the chunks -(U)-> you, reading
  var Rd = { tab: G.table(-252, -14, 4, 1), you: G.person(-112, 56), ok: G.docs(28, -14) };
  // the fee table -(U)-> the chunker -(V)-> the pieces
  var Tb = { t: G.table(-252, -14, 3, 3), ck: G.chunker(-112, 56), out: G.table(28, -14, 3, 3) };
  // the scan -(U)-> OCR -(V)-> what the loader read
  var Pd = { ph: G.photo(-252, -14), lens: G.lens(-112, 56), rec: G.receipt(28, -14) };
  // the question -(V)-> the old copy, -(U)-> the new copy; both -> the winner
  var St = { q: G.person(-252, 56), old: G.docs(-112, -14), now: G.docs(-112, 126), out: G.podium(28, 56), rold: G.receipt(-112, -14), rnow: G.receipt(-112, 126), cake: G.cake(28, 56) };
  // messy docs -(U)-> the benchmark -(V)-> its question types
  var Bn = { docs: G.docs(-252, -14), lens: G.lens(-112, 56), tab: G.table(28, -14, 3, 1) };

  function ingest(lt, o) {
    var right = o.right || 'vdb';
    var a = D.Connect(o.shelf ? In.shelf : In.docs, In.ck, {}), b = D.Connect(In.ck, In[right], { variant: o.shut ? 'dashed' : undefined });
    var R = right === 'tab' ? D.Table({ x: In.tab.x, y: In.tab.y, rows: 3, cols: 1, hl: o.hl || [], highlight: o.hiR }) :
      right === 'led' ? D.Ledger({ x: In.led.x, y: In.led.y, rows: 5, highlight: o.hiR }) :
      right === 'gate' ? D.Gate({ x: In.gate.x, y: In.gate.y, state: 'closed', highlight: o.hiR }) :
      right === 'globe' ? D.Globe({ x: In.globe.x, y: In.globe.y, highlight: o.hiR }) : D.VectorDB({ x: In.vdb.x, y: In.vdb.y, highlight: o.hiR });
    var ents = (o.shelf ? D.Shelf({ x: In.shelf.x, y: In.shelf.y, highlight: o.hiL }) : D.Docs({ x: In.docs.x, y: In.docs.y, highlight: o.hiL })) +
      D.Chunker({ x: In.ck.x, y: In.ck.y, highlight: o.hiC }) + R;
    var over = name(o.shelf ? In.shelf : In.docs, o.left || (o.shelf ? 'Shopping: ingest' : 'Your docs'), o.shelf ? null : 'file') +
      name(In.ck, o.mid || 'Prep: the chunker', null, 'plain', -24) + name(In[right], o.out || 'The index', right === 'vdb' ? 'database' : null);
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (o.shut ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect'));
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function stale(lt, o) {
    var k = o.kitchen;
    var a = D.Connect(St.q, k ? St.rold : St.old, {}), b = D.Connect(St.q, k ? St.rnow : St.now, {}), c = D.Connect(k ? St.rold : St.old, k ? St.cake : St.out, {}), d = D.Connect(k ? St.rnow : St.now, k ? St.cake : St.out, { variant: 'dashed' });
    var ents = D.Person({ x: St.q.x, y: St.q.y, role: k ? 'person' : 'customer', face: 'right' }) +
      (k ? D.Receipt({ x: St.rold.x, y: St.rold.y, lines: 3, total: 'old', highlight: o.hiOld }) + D.Receipt({ x: St.rnow.x, y: St.rnow.y, lines: 3, total: 'new' })
         : D.Docs({ x: St.old.x, y: St.old.y, highlight: o.hiOld }) + D.Docs({ x: St.now.x, y: St.now.y })) +
      (k ? D.Cake({ x: St.cake.x, y: St.cake.y, highlight: o.hiOut }) : D.Podium({ x: St.out.x, y: St.out.y, highlight: o.hiOut }));
    var over = name(St.q, k ? 'The cook' : 'Cutoff time?', 'user') + P({ x: St.old.x, y: St.old.y - 46, text: k ? 'Recipe, old oven time' : 'Cutoff: 8 PM (old)', tone: 'plain' }) +
      name(St.now, k ? 'Recipe, new oven time' : 'Cutoff: 6 PM (new)', 'file') + name(St.out, k ? 'Dinner: first copy grabbed' : 'Higher rank today wins');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = ingest(lt, { shelf: true, hiL: lt < f(0, .4), hiC: lt >= f(0, .4) && lt < L[1], hiR: lt >= L[1], out: 'What search can find' });
      r.over += col(0, 'the chef: shopping first', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'RAG: ingest first', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'chunking decides it', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'answer cut in half', 'danger', inA(lt, f(1, .3)));
      r.over += col(5, 'or buried in a huge chunk', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    cuts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, s = lt < L[1] ? 0 : lt < f(1, .5) ? 1 : 2;
      var r = ingest(lt, { right: 'tab', hiR: true, hl: [[0, 1], [1], [2]][s], out: ['A split thought', 'No subject', 'Five topics'][s] });
      r.over += col(0, 'chunk 1 ends: "...due date"', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'chunk 2: "or the business day"', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'one thought, split in two', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, '"turn it off 3 days before"', 'plain', inA(lt, f(1, .2)));
      r.over += col(5, 'never names AutoPay', 'danger', inA(lt, f(1, .45)));
      r.over += col(6, 'five topics in one chunk', 'plain', inA(lt, f(1, .7)));
      r.over += col(7, 'matches none of them well', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Rd.tab, Rd.you, {}), b = D.Connect(Rd.you, Rd.ok, {});
      var ents = D.Table({ x: Rd.tab.x, y: Rd.tab.y, rows: 4, cols: 1, hl: lt >= L[1] ? [Math.floor(lt / .8) % 4] : [], highlight: lt < L[1] }) +
        D.Person({ x: Rd.you.x, y: Rd.you.y, role: 'engineer', face: 'right', highlight: lt >= L[1] }) + D.Docs({ x: Rd.ok.x, y: Rd.ok.y, highlight: lt >= f(1, .6) });
      var over = name(Rd.tab, 'Title > Heading, chunk') + name(Rd.you, 'You, reading', 'user') + name(Rd.ok, 'Makes sense alone?');
      over += col(0, 'chunker: splits on headings', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'title > heading on each chunk', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'read 20 random chunks', 'violet', inA(lt, f(1, .25)));
      over += col(4, 'no sense alone?', 'sand', inA(lt, f(1, .6)));
      over += col(5, 'the model struggles too', 'danger', inA(lt, f(1, .85)));
      var pk = ride(a.pts, lt % 1.6, 0, .8, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    tables: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fixd = lt >= L[1];
      var a = D.Connect(Tb.t, Tb.ck, {}), b = D.Connect(Tb.ck, Tb.out, {});
      var ents = D.Table({ x: Tb.t.x, y: Tb.t.y, rows: 3, cols: 3, hl: [0] }) + D.Chunker({ x: Tb.ck.x, y: Tb.ck.y, highlight: lt < f(0, .5) }) +
        D.Table({ x: Tb.out.x, y: Tb.out.y, rows: fixd ? 3 : 1, cols: 3, hl: fixd ? [0] : [], highlight: lt >= f(0, .5) });
      var over = name(Tb.t, 'Fees table + header') + name(Tb.ck, 'Split by rows', null, 'plain', -24) + name(Tb.out, fixd ? 'Header kept' : 'Debit card | 3 | Same day');
      over += col(0, 'fees, cutoffs: in tables', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'split by rows: no header', 'danger', inA(lt, f(0, .5)));
      over += col(2, '3 what? dollars? days?', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'keep small tables whole', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(5, 'repeat the headers', 'mint', inA(lt, f(1, .45)), 'check');
      over += col(6, 'row as a sentence', 'mint', inA(lt, f(1, .65)), 'check');
      over += col(7, '"debit card, fee: $3"', 'plain', inA(lt, f(1, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pdfs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pd.ph, Pd.lens, {}), b = D.Connect(Pd.lens, Pd.rec, {});
      var ents = D.Photo({ x: Pd.ph.x, y: Pd.ph.y, highlight: lt < f(0, .5) }) + D.Lens({ x: Pd.lens.x, y: Pd.lens.y, highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Receipt({ x: Pd.rec.x, y: Pd.rec.y, lines: 3, highlight: lt >= L[1] });
      var over = name(Pd.ph, 'A scanned PDF', 'file') + name(Pd.lens, 'OCR: reads the letters') + name(Pd.rec, 'What the loader read', 'file');
      over += col(0, 'PDFs: text, tables, images', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'a scan: no text at all', 'danger', inA(lt, f(0, .6)));
      over += col(2, 'until you run OCR', 'violet', inA(lt, f(0, .9)));
      over += col(4, 'look at what it extracted', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(5, 'then blame search', 'sand', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    missing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, log = lt >= L[1];
      var r = ingest(lt, { right: log ? 'led' : 'gate', hiR: true, left: 'No doc for it', mid: 'Nearby chunks only', out: log ? 'Refusal log' : 'Gate 1: refuse' });
      r.over += col(0, 'only what is in the index', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'a missing doc: refuse', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'or: stitched from neighbors', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'gate 1 catches some', 'mint', inA(lt, f(1, .2)));
      r.over += col(5, 'log every refusal', 'violet', inA(lt, f(1, .5)));
      r.over += col(6, 'your list of docs to write', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    stale: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[1] && lt < f(1, .8);
      var r = stale(lt, { kitchen: k, hiOld: lt >= f(0, .4), hiOut: lt >= f(0, .75) });
      r.over += col(0, 'cutoff: 8 PM moved to 6 PM', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'both versions indexed', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'random answers', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'two copies of one recipe', 'plain', inA(lt, f(1, .25)));
      r.over += col(5, 'first copy grabbed: dinner', 'sand', inA(lt, f(1, .55)));
      r.over += col(6, 'higher rank that day wins', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    bench: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .4) ? 0 : lt < f(0, .6) ? 1 : lt < f(0, .8) ? 2 : 3;
      var a = D.Connect(Bn.docs, Bn.lens, {}), b = D.Connect(Bn.lens, Bn.tab, {});
      var ents = D.Docs({ x: Bn.docs.x, y: Bn.docs.y, count: 40 }) + D.Lens({ x: Bn.lens.x, y: Bn.lens.y, highlight: lt < f(0, .4) }) +
        D.Table({ x: Bn.tab.x, y: Bn.tab.y, rows: 3, cols: 1, hl: n ? [n - 1] : [], highlight: n > 0 });
      var over = name(Bn.docs, 'Messy company docs', 'file') + name(Bn.lens, 'EnterpriseRAG-Bench') + name(Bn.tab, 'Question types');
      over += col(0, 'a benchmark for mess', 'violet', inA(lt, f(0, .2)), 'file');
      over += col(1, 'near-duplicate docs', 'plain', inA(lt, f(0, .45)));
      over += col(2, 'conflicting information', 'plain', inA(lt, f(0, .65)));
      over += col(3, 'the answer is absent', 'plain', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hygiene: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, live = lt >= f(1, .55);
      var r = ingest(lt, { right: live ? 'globe' : 'vdb', hiC: !live, hiR: live, mid: 'Rebuild on change', out: live ? 'A live system' : 'One fresh source' });
      r.over += col(0, 'doc changes: rebuild', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'removed doc: delete chunks', 'violet', inA(lt, f(0, .4)));
      r.over += col(2, 'one source per fact', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'retire the old page', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'version or date on chunks', 'plain', inA(lt, f(1, .25)));
      r.over += col(6, 'balance: from a live system', 'plain', inA(lt, f(1, .6)));
      r.over += col(7, 'tools: a later lesson', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = ingest(lt, { hiR: true, out: 'One fresh source' });
      r.over += col(0, 'read your chunks', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'keep tables whole', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'missing docs: refuse', 'violet', inA(lt, f(0, .55)));
      r.over += col(3, 'one fresh source per fact', 'violet', inA(lt, f(0, .85)));
      r.over += col(5, 'next: two chunks at once', 'plain', inA(lt, f(1, .4)));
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
