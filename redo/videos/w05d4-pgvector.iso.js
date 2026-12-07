/* House 3D frames for "From a numpy array to pgvector" (w05d4-pgvector).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', array: 'One array', guess: 'Make a guess', reveal: 'The answer', wish: 'A month later', pg: 'Name it', guard: 'The limits', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (lt < t1 ? 1 : 0); };
  function chat(x, y, text, tone, a, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  // ask: Chunks -(U)-> vectors; three shop options on one U line
  var A = { docs: G.docs(-266, -49), t: G.table(-126, 21, 4, 3), s1: G.vdb(56, -42), s2: G.vdb(168, 14), s3: G.vdb(280, 70) };
  // array: Chunks -(U)-> matrix <-(V)- Question, matrix -(V)-> podium
  var R = { docs: G.docs(-280, -56), t: G.table(-140, 14, 3, 3), you: G.person(-280, 84), win: G.podium(0, -56) };
  // guess and reveal: Question -(V)-> one big array -(U)-> stopwatch
  var Wt = { you: G.person(-252, 84), t: G.table(-112, 14, 5, 3), sw: G.stopwatch(28, 84) };
  // wish: the array in the middle, four needs on the four axis directions
  var N = { t: G.table(0, 14, 5, 3), gate: G.gate(-140, -56), docs: G.docs(140, -56), app: G.app(-140, 84), vault: G.vault(140, 84) };
  // pg: rows -(U)-> Postgres <-(V)- Question, Postgres -(U)-> the closest chunk
  var PG = { t: G.table(-154, -49, 4, 3), db: G.vdb(-14, 21), you: G.person(-154, 91), doc: G.docs(126, 91) };
  // guard: the column -(U)-> its index; a database user -(U)-> the server
  var GD = { db: G.vdb(-252, -28), idx: G.funnel(-112, 42), user: G.person(112, -42), srv: G.server(224, 14) };
  // moral: Question -(V)-> numpy array, Question -(U)-> the database you already run
  var M = { you: G.person(-210, 7), t: G.table(-70, -63, 4, 3), db: G.vdb(-70, 77) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.docs, A.t, { variant: 'solid' });
      var shop = on(1) && !on(2), dim = on(2);
      var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 5 }) + D.Table({ x: A.t.x, y: A.t.y, rows: 4, cols: 3, highlight: on(3) });
      var over = name(A.docs, 'Chunks', 'file') + name(A.t, on(3) ? 'numpy array' : 'Vectors', 'database', on(3) ? 'mint' : 'plain');
      if (on(1)) {
        [A.s1, A.s2, A.s3].forEach(function (o, i) {
          ents += fade(D.VectorDB({ x: o.x, y: o.y, highlight: shop && i === 1, dim: dim }), inA(lt, L[1] + i * .25));
          over += fade(name(o, 'Vendor ' + 'ABC'[i], 'database', dim ? 'plain' : 'sand'), inA(lt, L[1] + i * .25));
        });
      }
      over += rail('your chunks are vectors now · 768 numbers each', 'violet', win(lt, L[0], L[1]));
      over += chat(-60, -86, 'Which vector database do we buy?', 'ask', win(lt, L[1], L[3]));
      over += rail('before you go shopping: what do you have already?', 'sand', inA(lt, L[2]));
      over += note(A.t.x, A.t.y + 98, 'Python + numpy', 'mint', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[0], 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    array: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(R.docs, R.t, { variant: on(1) ? 'dashed' : 'solid' });
      var q = D.Connect(R.you, R.t, { variant: on(1) ? 'solid' : 'dashed' });
      var w = D.Connect(R.t, R.win, { variant: on(3) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: R.docs.x, y: R.docs.y, count: 3, highlight: !on(1) }) + D.Person({ x: R.you.x, y: R.you.y, highlight: on(1) && !on(2) }) +
        D.Table({ x: R.t.x, y: R.t.y, rows: 3, cols: 3, hl: on(3) && !on(4) ? 0 : null, status: on(4) ? ['ok', 'ok', 'ok'] : null, highlight: on(1) && !on(3) }) +
        D.Podium({ x: R.win.x, y: R.win.y, highlight: on(3) && !on(4), dim: !on(3) });
      var over = name(R.docs, 'Chunks', 'file') + name(R.you, 'Question', 'user') + P({ x: R.t.x + 60, y: R.t.y + 40, text: 'Matrix', icon: 'database', tone: 'plain' }) +
        name(R.win, on(3) ? 'Chunk 1 wins' : 'Best score', 'zap', on(3) ? 'mint' : 'plain');
      over += rail('one chunk = one row', 'violet', win(lt, L[0], L[1]));
      over += rail('one multiply: the matrix times the question', 'violet', win(lt, L[1], L[4]));
      var sc = [['chunk 1 · 0.82', 'mint'], ['chunk 2 · 0.31', 'plain'], ['chunk 3 · 0.47', 'plain']];
      sc.forEach(function (r, i) { over += note(200, -40 + i * 36, r[0], on(3) && i === 0 ? 'mint' : 'plain', inA(lt, L[2] + i * .35)); });
      over += note(200, 76, 'every row got a score · nothing missed', 'mint', inA(lt, L[4]));
      over += rail('That is exact search.', 'ink', inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[0], L[1], 1.2, 'msg', false, 'rect') + loop(q.pts, lt, L[1], 99, 1.2, 'req') + loop(w.pts, lt, L[2] + .3, 99, 1.2, 'back');
      return { links: a.svg + q.svg + w.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L, dur) { return watch(lt, L, dur, false); },
    reveal: function (lt, L, dur) { return watch(lt, L, dur, true); },
    wish: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var none = on(4) && !on(5);
      var vv = function (i) { return none ? 'off' : (on(i) ? 'solid' : 'dashed'); };
      var g = D.Connect(N.gate, N.t, { variant: vv(1) }), d = D.Connect(N.docs, N.t, { variant: vv(2) });
      var r = D.Connect(N.t, N.app, { variant: vv(2) }), b = D.Connect(N.t, N.vault, { variant: vv(3) });
      var ents = D.Table({ x: N.t.x, y: N.t.y, rows: 5, cols: 3, highlight: on(5) }) +
        D.Gate({ x: N.gate.x, y: N.gate.y, state: 'closed', highlight: on(1) && !on(2), dim: none }) +
        D.Docs({ x: N.docs.x, y: N.docs.y, count: 3, highlight: on(2) && !on(3), dim: none }) +
        D.App({ x: N.app.x, y: N.app.y, highlight: on(2) && !on(3) }) + D.Vault({ x: N.vault.x, y: N.vault.y, highlight: on(3) && !on(4), dim: none });
      var t = none ? 'danger' : 'sand';
      var over = P({ x: N.t.x, y: N.t.y - 44, text: 'numpy array', icon: 'database', tone: 'plain' });
      if (on(1)) over += fade(P({ x: N.gate.x - 84, y: N.gate.y + 56, text: 'only AutoPay · only this user', icon: 'lock', tone: t }), inA(lt, L[1]));
      if (on(2)) over += fade(P({ x: N.docs.x + 56, y: N.docs.y + 36, text: 'one doc changes', icon: 'file', tone: t }) + name(N.app, '10 app copies read', 'zap', t), inA(lt, L[2]));
      if (on(3)) over += fade(name(N.vault, 'backups?', 'lock', t), inA(lt, L[3]));
      over += rail('the bot, a month later', 'sand', win(lt, L[0], L[4]));
      over += note(N.t.x, N.t.y - 78, 'millions of rows', 'sand', win(lt, L[3], L[5]));
      over += rail('the array does none of that', 'danger', win(lt, L[4], L[5]));
      over += note(N.t.x, N.t.y - 110, 'in memory · it multiplies', 'ink', win(lt, L[4], L[5]));
      over += rail('want: the vectors next to the rest of your data', 'mint', inA(lt, L[5]));
      var pk = none ? '' : loop(g.pts, lt, L[1], 99, 1.2, 'req') + loop(d.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') +
        loop(r.pts, lt, L[2] + .4, 99, 1.2, 'back') + loop(b.pts, lt, L[3], 99, 1.2, 'mine');
      return { links: g.svg + d.svg + r.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    pg: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(PG.t, PG.db, { variant: on(1) ? 'solid' : 'dashed' });
      var q = D.Connect(PG.you, PG.db, { variant: on(3) ? 'solid' : 'dashed' });
      var c = D.Connect(PG.db, PG.doc, { variant: on(4) ? 'solid' : 'dashed' });
      var ents = D.Table({ x: PG.t.x, y: PG.t.y, rows: 4, cols: 3, highlight: on(1) && !on(3) }) + D.VectorDB({ x: PG.db.x, y: PG.db.y, highlight: !on(1) || on(3) && !on(4) }) +
        D.Person({ x: PG.you.x, y: PG.you.y }) + D.Docs({ x: PG.doc.x, y: PG.doc.y, highlight: on(4) });
      var over = P({ x: PG.t.x, y: PG.t.y - 34, text: 'help_chunks: a normal table', icon: 'database', tone: 'plain' }) + P({ x: PG.db.x + 112, y: PG.db.y - 14, text: 'Postgres + pgvector', icon: 'database', tone: 'mint' }) + name(PG.you, 'Question', 'user') +
        name(PG.doc, 'autopay.md', 'file', on(4) ? 'mint' : 'plain');
      over += rail('an add-on for Postgres', 'violet', win(lt, L[0], L[2]));
      over += note(PG.t.x, PG.t.y - 68, 'id · product · embedding vector(768)', 'violet', inA(lt, L[1]));
      over += rail('joins and filters work as usual', 'mint', win(lt, L[2], L[3]));
      over += rail('the operators return distances · smaller is closer', 'ink', inA(lt, L[3]));
      var ops = [['<=> cosine distance', 'mint'], ['<-> Euclidean distance', 'plain'], ['<#> negative inner product', 'plain'], ['<+> L1 distance', 'plain']];
      ops.forEach(function (r, i) { over += note(292, -84 + i * 32, r[0], i === 2 && on(5) ? 'sand' : r[1], inA(lt, L[3] + i * .3)); });
      over += note(PG.doc.x, PG.doc.y + 62, 'similarity 0.97 · distance 0.03', 'mint', win(lt, L[4], L[5]));
      over += note(276, 60, 'flipped sign: closest = smallest', 'sand', inA(lt, L[5]));
      over += note(276, 94, 'index scans: rising order only', 'sand', inA(lt, L[5] + .3));
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(q.pts, lt, L[3], 99, 1.2, 'req') + loop(c.pts, lt, L[4], 99, 1.2, 'back');
      return { links: a.svg + q.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(GD.db, GD.idx, { variant: on(1) && !on(3) ? 'solid' : 'dashed' });
      var u = on(3) ? D.Connect(GD.user, GD.srv, { variant: on(4) ? 'solid' : 'dashed' }) : null;
      var ents = D.VectorDB({ x: GD.db.x, y: GD.db.y, highlight: on(1) && !on(2) }) + D.Funnel({ x: GD.idx.x, y: GD.idx.y, in: 7, out: 2, highlight: on(1) && !on(3) });
      var over = name(GD.db, 'vector column', 'database') + name(GD.idx, 'index', 'zap');
      if (u) {
        ents += fade(D.Person({ x: GD.user.x, y: GD.user.y, highlight: on(4) }) + D.Server({ x: GD.srv.x, y: GD.srv.y, highlight: !on(4) }), inA(lt, L[3]));
        over += fade(name(GD.user, 'a database user', 'user') + P({ x: GD.srv.x, y: GD.srv.y + 56, text: 'pgvector 0.8.7 or newer', tone: 'mint' }), inA(lt, L[3]));
      }
      over += rail('Now the limits.', 'sand', win(lt, L[0], L[3]));
      over += note(GD.db.x, GD.db.y - 62, 'stores up to 16,000 numbers', 'violet', inA(lt, L[1]));
      over += note(GD.idx.x, GD.idx.y + 110, 'indexes up to 2,000', 'sand', inA(lt, L[1] + .4));
      over += note(GD.idx.x, GD.idx.y + 144, 'halfvec: indexes up to 4,000', 'mint', inA(lt, L[2]));
      over += rail('check the version', 'ink', inA(lt, L[3]));
      over += note(GD.user.x + 50, GD.user.y - 64, 'older: a memory bug lets them run code here', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'mine') + (u ? loop(u.pts, lt, L[4], 99, 1.3, 'poison') : '');
      return { links: a.svg + (u ? u.svg : ''), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.you, M.t, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(M.you, M.db, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: M.you.x, y: M.you.y }) + D.Table({ x: M.t.x, y: M.t.y, rows: 4, cols: 3, highlight: on(1) && !on(2) }) +
        D.VectorDB({ x: M.db.x, y: M.db.y, highlight: on(2) });
      var over = name(M.you, 'Question', 'user') + P({ x: M.t.x, y: M.t.y - 34, text: 'numpy array', icon: 'database', tone: 'plain' }) + name(M.db, on(3) ? 'the one you already run' : 'A database', 'database', on(3) ? 'mint' : 'plain');
      over += rail('So, which vector database do we buy?', 'ink', win(lt, L[0], L[3]));
      over += note(M.t.x + 200, M.t.y, 'a small set · exact search', 'violet', inA(lt, L[1]));
      over += note(M.db.x + 200, M.db.y, 'filters · shared updates · scale', 'sand', inA(lt, L[2]));
      over += rail('maybe none yet · then the database you already run', 'mint', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[1], 99, 1.2, 'req') + loop(b.pts, lt, L[2], 99, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    }
  };

  // guess and reveal: one array of about 32,000 vectors, and a stopwatch
  function watch(lt, L, dur, reveal) {
    var on = function (i) { return lt >= L[i]; };
    var q = D.Connect(Wt.you, Wt.t, { variant: reveal || on(2) ? 'solid' : 'dashed' });
    var s = D.Connect(Wt.t, Wt.sw, { variant: reveal ? 'solid' : 'dashed' });
    var ents = D.Person({ x: Wt.you.x, y: Wt.you.y }) + D.Table({ x: Wt.t.x, y: Wt.t.y, rows: 5, cols: 3, highlight: !reveal && on(0) && !on(2) }) +
      D.Stopwatch({ x: Wt.sw.x, y: Wt.sw.y, value: reveal ? .04 : .3, highlight: reveal ? !on(1) : on(2) });
    var over = name(Wt.you, 'Question', 'user') + P({ x: Wt.t.x, y: Wt.t.y - 34, text: 'one array, on a laptop', icon: 'database', tone: 'plain' });
    var pk = '';
    if (!reveal) {
      over += rail('Max Woolf: about 32,000 vectors in one array', 'violet', win(lt, L[0], L[2]));
      over += note(Wt.t.x, Wt.t.y - 68, '32,254 rows · 768 numbers each', 'violet', inA(lt, L[1]));
      over += P({ x: Wt.sw.x, y: G.under(Wt.sw), text: '?', tone: 'sand' });
      over += rail('How long does one search take?', 'ink', inA(lt, L[2]));
      if (lt >= L[3] + .4) { var left = Math.max(0, Math.ceil(dur - 1.2 - lt)); if (left > 0) over += P({ x: 300, y: -118, text: 'pause and guess · ' + left, tone: 'sand' }); }
      pk = loop(q.pts, lt, L[2], 99, 1.2, 'req');
    } else {
      over += P({ x: Wt.sw.x, y: G.under(Wt.sw), text: 'about 1 millisecond', tone: 'mint' });
      over += note(Wt.t.x, Wt.t.y - 68, '32,254 rows · 768 numbers each', 'violet', 1);
      over += note(230, -40, '10 times the rows · about 10 times as long', 'sand', inA(lt, L[1]));
      over += note(230, -6, 'still fast', 'mint', inA(lt, L[1] + .5));
      over += rail('not too large? You do not need a vector database.', 'mint', win(lt, L[2], L[3]));
      over += rail('So far so good. So why does anybody use one?', 'ink', inA(lt, L[3]));
      pk = loop(q.pts, lt, L[0], 99, 1.2, 'req') + loop(s.pts, lt, L[0] + .5, 99, 1.2, 'back');
    }
    return { links: q.svg + s.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, s.end - s.start);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'pg' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">pgvector</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
