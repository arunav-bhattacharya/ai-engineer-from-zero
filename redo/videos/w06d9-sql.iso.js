/* House 3D frames for "When the answer lives in a database" (w06d9-sql).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Documents and data', 'break': 'Top k adds up a sample', clerk: 'A records clerk',
    name: 'Text-to-SQL', slice: 'A slice of the schema', guard: 'Where the clerk picture breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -118 : -152), text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };

  // layouts (top-face centres on grid nodes)
  // Q: your bot (the stage layout). Customer -(U, 8)-> App -(V, 8)-> LLM; App -(-V, 8)-> Vector index <-(U, 8)- Docs.
  //    The SQL path: App -(U, 5)-> Check -(U, 7)-> Read-only views. The vault stands on V from the views, with no link.
  var Q = { cust: G.person(-112, -56), app: G.app(0, 0), llm: G.model(112, -56), vdb: G.vdb(-112, 56), docs: G.docs(-224, 0),
    gate: G.gate(70, 35), db: { x: 168, y: 84, a: 34, t: 30 }, vault: G.vault(266, 35) };
  // B: top k on payment rows. Rows -(U, 8)-> Vector index -(V, 8)-> Top k -(U, 8)-> LLM.
  var B = { rows: G.table(-196, -42, 5, 3), vdb: G.vdb(-84, 14), cut: G.funnel(28, -42), llm: G.model(140, 14) };
  // K: the records clerk. You -(U, 8)-> Clerk -(V, 8)-> Reading room; Clerk -(U, 8)-> Vault, a cut link.
  var CK = { you: G.person(-196, -28), clerk: G.person(-84, 28), room: G.shelf(28, -28), vault: G.vault(28, 84) };
  // S: the schema slice. All tables -(U, 8)-> Schema linking -(V, 8)-> The slice -(U, 8)-> LLM.
  var SL = { all: G.shelf(-252, -42), link: G.funnel(-140, 14), card: G.form(-28, -42), llm: G.model(84, 14) };

  // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it (in ents), over the ring
  function bot(lt, o) {
    o = o || {}; var h = o.hi || {}, sq = o.sql == null ? 0 : o.sql, dv = o.docs == null ? 1 : o.docs;
    var ca = D.Connect(Q.cust, Q.app, { heads: 'both', variant: o.hot === 'ca' ? 'solid' : 'dashed' });
    var al = D.Connect(Q.app, Q.llm, { heads: 'both', variant: o.hot === 'al' ? 'solid' : 'dashed' });
    var av = D.Connect(Q.app, Q.vdb, { heads: 'both', variant: o.vOff ? 'off' : o.hot === 'av' ? 'solid' : 'dashed' });
    var dv2 = D.Connect(Q.docs, Q.vdb, { variant: o.vOff ? 'off' : 'dashed' });
    var ag = D.Connect(Q.app, Q.gate, { heads: 'both', variant: o.hot === 'sql' ? 'solid' : 'dashed' });
    var gd = D.Connect(Q.gate, Q.db, { heads: 'both', variant: o.hot === 'sql' ? 'solid' : 'dashed' });
    var links = ca.svg + al.svg + av.svg + fade(dv2.svg, dv);
    var ents = fade(D.Docs({ x: Q.docs.x, y: Q.docs.y, count: 6, highlight: h.docs, dim: o.vOff }), dv) +
      D.VectorDB({ x: Q.vdb.x, y: Q.vdb.y, highlight: h.vdb, hit: h.vdb ? ['#9fd28f'] : null, dim: o.vOff }) +
      D.App({ x: Q.app.x, y: Q.app.y, highlight: h.app }) +
      fade(D.Gate({ x: Q.gate.x, y: Q.gate.y, state: o.shut ? 'closed' : 'open', highlight: h.gate }) + ag.svg + gd.svg +
        D.Cylinder({ x: Q.db.x, y: Q.db.y, rx: 34, h: 30, icon: 'database', highlight: h.db }) + D.Vault({ x: Q.vault.x, y: Q.vault.y, highlight: h.vault }), sq) +
      D.Model({ x: Q.llm.x, y: Q.llm.y, mat: 'blue', highlight: h.llm, glow: h.llm }) +
      D.Person({ x: Q.cust.x, y: Q.cust.y, role: 'customer', face: 'right', highlight: h.cust });
    var over = name(Q.cust, 'Customer', 'user', h.cust ? 'mint' : 'plain') + name(Q.app, 'Your app', 'server', h.app ? 'mint' : 'plain') +
      name(Q.llm, 'LLM', 'zap', h.llm ? 'mint' : 'plain') + name(Q.vdb, 'Vector index', 'database', h.vdb ? 'mint' : 'plain') +
      fade(name(Q.docs, 'Docs', 'file', h.docs ? 'mint' : 'plain'), dv) +
      fade(name(Q.gate, 'Check', 'shield', h.gate ? 'mint' : 'plain') + name(Q.db, 'Read-only views', 'database', h.db ? 'mint' : 'plain') +
        name(Q.vault, 'Card digits', 'lock', 'danger'), sq);
    return { ca: ca, al: al, av: av, dv: dv2, ag: ag, gd: gd, links: links, ents: ents, over: over };
  }
  function sqlTrip(q, lt, t0, t1) {  // app to check to views, and the rows back
    return loop(q.ag.pts, lt, t0, t1, 3.2, 'req') + loop(q.gd.pts, lt, t0 + .8, t1, 3.2, 'req') +
      loop(q.gd.pts, lt, t0 + 1.6, t1, 3.2, 'back', true) + loop(q.ag.pts, lt, t0 + 2.4, t1, 3.2, 'back', true);
  }

  var S = {
    ask: function (lt, L, E2) {
      var q = bot(lt, { hi: { cust: lt < L[1], vdb: lt >= L[1] && lt < L[2], docs: lt >= L[1] && lt < L[2] }, hot: lt < L[1] ? 'ca' : 'av' });
      var over = q.over + rail('How much did I pay last month?', 'ink', inA(lt, L[0]), 0);
      over += rail('your bot: the closest chunks from your docs', 'violet', inA(lt, L[1]), 1);
      over += rail('Can a search for close chunks add up money?', 'ink', inA(lt, L[2]), 2);
      var pk = loop(q.ca.pts, lt, .4, L[1], 1.3, 'req') + loop(q.av.pts, lt, L[1], L[2] + 1, 1.2, 'req') + loop(q.av.pts, lt, L[1] + .6, L[2] + 1, 1.2, 'heavy', true);
      return { links: q.links, ents: q.ents, packets: pk, over: over };
    },
    familiar: function (lt, L, E2) {
      var tb = lt >= L[1];
      var q = bot(lt, { hi: { docs: !tb, db: tb }, sql: inA(lt, L[1]), hot: tb ? 'sql' : 'av' });
      var over = q.over + rail('late fee: the answer sits in one document', 'mint', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('this answer sits in a table of payments', 'violet', inA(lt, L[1]), 0);
      over += rail('Which of my bills are overdue?', 'sand', inA(lt, L[2]), 1);
      var pk = (tb ? '' : loop(q.dv.pts, lt, .3, L[1], 1.2, 'write', false, 'rect'));
      return { links: q.links, ents: q.ents, packets: pk, over: over };
    },
    'break': function (lt, L, E2) {
      var a = D.Connect(B.rows, B.vdb, { variant: 'solid' }), b = D.Connect(B.vdb, B.cut, { variant: lt >= L[2] ? 'solid' : 'dashed' }),
        c = D.Connect(B.cut, B.llm, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var hot = lt >= L[2] && lt < L[3];
      var ents = D.Table({ x: B.rows.x, y: B.rows.y, rows: 5, cols: 3, hl: hot || lt >= L[3] ? [0, 2, 3] : [], highlight: lt < L[1] }) +
        D.VectorDB({ x: B.vdb.x, y: B.vdb.y, highlight: hot, hit: hot ? ['#e8834d'] : null }) +
        D.Funnel({ x: B.cut.x, y: B.cut.y, in: 5, out: lt >= L[2] ? 3 : 0, highlight: hot }) +
        D.Model({ x: B.llm.x, y: B.llm.y, mat: 'blue', highlight: lt >= L[3], glow: lt >= L[3] });
      var over = name(B.rows, 'Payment rows', 'file') + name(B.vdb, 'Vector index', 'database', hot ? 'mint' : 'plain') +
        name(B.cut, 'Top k', 'eye', hot ? 'mint' : 'plain') + name(B.llm, 'LLM', 'zap', lt >= L[3] ? 'mint' : 'plain');
      over += rail('every payment row, embedded as a chunk', 'violet', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('What comes back?', 'ink', inA(lt, L[1]) * outA(lt, L[2]), 0);
      over += rail('the top 3 rows, out of 5 that match', 'sand', inA(lt, L[2]), 0);
      over += pill(300, -10, 'a total needs all 5 rows', 'mint', inA(lt, L[3]));
      over += pill(300, 24, 'sum of 3 rows: wrong', 'danger', inA(lt, L[3] + 1.4));
      over += rail('a sample, said with confidence', 'danger', inA(lt, L[4]), 2);
      var pk = loop(a.pts, lt, .3, L[2], 1.1, 'write', false, 'rect') + loop(b.pts, lt, L[2], L[4], 1.1, 'heavy') + loop(c.pts, lt, L[2] + .6, L[4], 1.1, 'heavy');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    clerk: function (lt, L, E2) {
      var a = D.Connect(CK.you, CK.clerk, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(CK.clerk, CK.room, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' }),
        c = D.Connect(CK.clerk, CK.vault, { variant: 'cut' });
      var ents = D.Person({ x: CK.you.x, y: CK.you.y, role: 'person', face: 'right' }) +
        D.Person({ x: CK.clerk.x, y: CK.clerk.y, role: 'librarian', face: 'right', highlight: lt < L[1] || (lt >= L[3] && lt < L[4]) }) +
        D.Shelf({ x: CK.room.x, y: CK.room.y, highlight: lt >= L[2] && lt < L[3] }) +
        fade(D.Vault({ x: CK.vault.x, y: CK.vault.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(CK.you, 'You', 'user') + name(CK.clerk, 'Records clerk', 'user', lt < L[1] ? 'mint' : 'plain') +
        P({ x: CK.room.x + 24, y: G.under(CK.room), text: 'Reading room: copies', icon: 'file', tone: 'mint' }) + fade(name(CK.vault, 'Vault: originals', 'lock', 'danger'), inA(lt, L[2]));
      var links = a.svg + b.svg + fade(c.svg, inA(lt, L[2]));
      over += rail('a report, asked in plain words', 'violet', inA(lt, L[1]) * outA(lt, L[3]), 0);
      over += rail('Map it:', 'ink', inA(lt, L[3]), 0);
      var MX = 275;
      over += pill(MX, -40, 'clerk = the model', 'sand', inA(lt, L[3]));
      over += pill(MX, -6, 'request = a SQL query', 'sand', inA(lt, L[3] + 1.6));
      over += pill(MX, 28, 'reading room = read-only views', 'mint', inA(lt, L[4]));
      over += pill(MX, 62, 'folders = rows', 'mint', inA(lt, L[4] + 1.6));
      over += pill(MX, 96, 'vault = card digits', 'danger', inA(lt, L[4] + 3.2));
      var pk = loop(a.pts, lt, L[1], L[3], 1.1, 'req') + loop(b.pts, lt, L[1] + .6, L[3], 1.1, 'req') + loop(b.pts, lt, L[1] + 1.2, L[3], 1.1, 'write', true, 'rect');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var w = lt >= L[2] && lt < L[3], r = lt >= L[3] && lt < L[4], an = lt >= L[4];
      var q = bot(lt, { sql: 1, vOff: true, docs: 0, hot: w || an ? 'al' : r ? 'sql' : null, hi: { llm: w || an, gate: r, db: r, app: lt >= L[1] && lt < L[2] } });
      var over = q.over + rail('a database in place of the vector index', 'violet', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('write · run · answer', 'sand', inA(lt, L[1]), 0);
      over += pill(290, -84, 'write: one query', 'mint', inA(lt, L[2]));
      over += pill(290, -52, 'run: checked, tight limits', 'mint', inA(lt, L[3]));
      over += pill(290, -20, 'answer: from the rows', 'mint', inA(lt, L[4]));
      var pk = '';
      if (w) pk += loop(q.al.pts, lt, L[2], L[3], 1.2, 'msg', false, 'rect') + loop(q.al.pts, lt, L[2] + .7, L[3], 1.2, 'back', true);
      if (r) pk += sqlTrip(q, lt, L[3], L[4]);
      if (an) pk += loop(q.al.pts, lt, L[4], 99, 1.2, 'msg', false, 'rect') + loop(q.ca.pts, lt, L[4] + 1.2, 99, 1.2, 'back', true);
      return { links: q.links, ents: q.ents, packets: pk, over: over };
    },
    slice: function (lt, L, E2) {
      var lk = lt >= L[2];
      var a = D.Connect(SL.all, SL.link, { variant: lk ? 'solid' : 'dashed' }), b = D.Connect(SL.link, SL.card, { variant: lk ? 'solid' : 'dashed' }),
        c = D.Connect(SL.card, SL.llm, { variant: 'solid' });
      var good = lt >= L[1];
      var ents = D.Shelf({ x: SL.all.x, y: SL.all.y, highlight: lk }) + D.Funnel({ x: SL.link.x, y: SL.link.y, in: 7, out: lk ? 2 : 0, highlight: lk }) +
        D.Form({ x: SL.card.x, y: SL.card.y, title: good ? 'v_payments' : 'pmt_txn_v2', rows: good ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }] : [{ mark: 'bad' }, { mark: 'bad' }, {}], highlight: good && !lk }) +
        D.Model({ x: SL.llm.x, y: SL.llm.y, mat: 'blue', highlight: lt < L[1], glow: lt < L[1] });
      var over = name(SL.all, 'Hundreds of tables', 'database') + name(SL.link, 'Schema linking', 'eye', lk ? 'mint' : 'plain') +
        name(SL.card, 'What the model sees', 'file', good && !lk ? 'mint' : 'plain') + name(SL.llm, 'LLM', 'zap');
      over += rail('pmt_txn_v2, status S3: what does it mean?', 'danger', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('clear views, one line per view, real sample values', 'mint', inA(lt, L[1]), 0);
      over += pill(275, -60, 'v_payments: amount_usd', 'sand', inA(lt, L[1] + .8));
      over += pill(275, -26, 'one row per payment attempt', 'sand', inA(lt, L[1] + 1.8));
      over += pill(275, 8, "status: 'POSTED'", 'sand', inA(lt, L[1] + 2.8));
      over += rail('only the views that a question needs', 'violet', inA(lt, L[2]), 1);
      over += rail('at scale: RAG over your schema', 'mint', inA(lt, L[2] + 2.2), 2);
      var pk = loop(c.pts, lt, .3, 99, 1.2, 'msg', false, 'rect') + (lk ? loop(a.pts, lt, L[2], 99, 1.1, 'write', false, 'rect') + loop(b.pts, lt, L[2] + .6, 99, 1.1, 'write', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var walls = lt >= L[3];
      var q = bot(lt, { sql: 1, docs: 0, vOff: true, hot: walls ? 'sql' : lt >= L[2] ? 'al' : null, shut: lt >= L[2] && lt < L[3] + 1.2,
        hi: { llm: lt >= L[2] && lt < L[3], gate: walls, db: walls } });
      var over = q.over + rail('the clerk picture breaks here', 'sand', inA(lt, L[0]), 0);
      over += rail('a clerk: "I am not sure"', 'mint', inA(lt, L[1]) * outA(lt, L[2]), 1);
      over += rail('a model: amount_due, no such column', 'danger', inA(lt, L[2]), 1);
      over += rail('walls around every query', 'mint', inA(lt, L[3]), 2);
      var pk = (lt >= L[2] && lt < L[3] ? loop(q.ag.pts, lt, L[2] + .4, L[3], 1.2, 'poison', false, 'rect') : '') + (walls ? sqlTrip(q, lt, L[3] + 1.2, 99) : '');
      return { links: q.links, ents: q.ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var q = bot(lt, { sql: 1, docs: 0, vOff: lt >= L[1], hot: lt >= L[1] ? 'sql' : 'av', hi: { db: lt >= L[1], vdb: lt < L[1] } });
      var over = q.over + rail('Can a search for close chunks add up money?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('No: a sample. Totals, counts and statuses need SQL.', 'mint', inA(lt, L[1]), 0);
      over += rail('A sample sounds sure. A query counts every row.', 'ink', inA(lt, L[2]), 2);
      over += rail('next: four walls around each query', 'plain', inA(lt, L[3]), 1);
      var pk = lt < L[1] ? loop(q.av.pts, lt, .3, L[1], 1.2, 'heavy', true) : sqlTrip(q, lt, L[1], 99);
      return { links: q.links, ents: q.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E2 = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E2);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Text-to-SQL</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
