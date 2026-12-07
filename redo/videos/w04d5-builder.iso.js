/* House 3D frames for "Prompts are code: one builder per prompt" (w04d5-builder).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'One word, live', store: 'The obvious fix', sql: 'A statement with bind variables', build: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }  // the rail, left of the chat column
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, run 1 over run 2
  function chat(text, tone, a, row) { return fade(Say({ x: 210, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function col(i, text, tone, a) { return note(-268, -150 + i * 28, text, tone, a); }  // a column on the left

  // layouts (top-face centres on grid nodes)
  var Q = { doc: G.docs(-112, 0), app: G.app(28, 70) };
  var A = { stmt: G.docs(-140, -14), db: { x: 0, y: 56, a: 40, t: 47 } };
  var E = { file: G.docs(-112, 70), store: { x: -112, y: 70, a: 40, t: 47 }, app: G.app(0, 14), llm: G.model(140, 84) };

  var S = {
    ask: function (lt, L) {
      var l = D.Connect(Q.doc, Q.app, {});
      var ents = D.Docs({ x: Q.doc.x, y: Q.doc.y, count: null, highlight: true }) + D.App({ x: Q.app.x, y: Q.app.y });
      var over = name(Q.doc, 'The prompt', 'file') + name(Q.app, 'Your code', 'server');
      over += note(Q.doc.x, Q.doc.y - 40, 'one word: + "briefly"', 'danger', inA(lt, L[0] + .3));
      over += note(Q.app.x, G.under(Q.app) + 30, 'code: no change', 'mint', inA(lt, L[0] + 1.6));
      over += rail('So is that a code change?', 'ink', inA(lt, L[1] + .3));
      return { links: l.svg, ents: ents, packets: ride(l.pts, lt, L[0] + 2.2, 1.1, 'msg', false, 'rect'), over: over };
    },
    why: function (lt, L) { return sys(lt, L, 'why'); },
    store: function (lt, L) { return sys(lt, L, 'store'); },
    sql: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l = D.Connect(A.stmt, A.db, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: A.stmt.x, y: A.stmt.y, count: null, highlight: !on(2) }) + D.Server({ x: A.db.x, y: A.db.y + 34, units: 3, mat: 'blue' });
      var over = name(A.stmt, 'SQL statement', 'file') + name(A.db, 'Database', 'database');
      over += note(A.stmt.x - 60, A.stmt.y + 98, 'WHERE account = :id', 'violet', inA(lt, L[0] + .6));
      over += note(A.db.x + 150, A.db.y + 20, 'values arrive through named slots', 'sand', inA(lt, L[1] + 1));
      var maps = [['the statement = the fixed text of the prompt', 2], ['the bind variables = the typed arguments', 3], ['a migration = a new version, never an edit', 4]];
      maps.forEach(function (m, i) { over += note(0, -150 + i * 28, m[0], 'violet', inA(lt, L[m[1]])); });
      return { links: l.svg, ents: ents, packets: loop(l.pts, lt, L[1], L[2], 1.2, 'msg', false, 'rect'), over: over };
    },
    build: function (lt, L) { return sys(lt, L, 'build'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the system: the prompt file -V-> your code -U-> the model; in "store" a vendor store (a server) takes the place of the file
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var store = k === 'store', gone = store && on(2);
    var src = store ? E.store : E.file;
    var fa = D.Connect(src, E.app, { variant: gone ? 'cut' : 'solid' }), al = D.Connect(E.app, E.llm, { heads: 'both' });
    var bad = k === 'why' && on(3);
    var fileName = k === 'why' ? 'Live prompt' : 'ticket_summary.py';
    var ents = (store ? D.Server({ x: E.store.x, y: E.store.y + 34, units: 3, dim: gone }) : D.Docs({ x: E.file.x, y: E.file.y, count: null, highlight: (k === 'why' && during(2, 3)) || (k === 'build' && during(0, 2)) })) +
      D.App({ x: E.app.x, y: E.app.y, highlight: k === 'build' && during(2, 4) }) +
      D.Model({ x: E.llm.x, y: E.llm.y, mat: bad ? 'orange' : 'blue', highlight: bad, glow: bad });
    var over = name(src, store ? 'Vendor prompt store' : fileName, store ? 'database' : 'file') + name(E.app, 'Your code', 'server') + name(E.llm, 'The model', 'zap');
    var pk = '';
    if (k === 'why') {
      var F = ['Issue: …', 'Amount: …', 'Account: …', 'Next step: …'];
      F.forEach(function (f, i) { over += col(i, f, 'mint', inA(lt, L[0] + .4 + i * .5) * (lt < L[3] ? 1 : .35)); });
      over += note(210, -150, 'the pager shows four lines', 'sand', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += railL('live edit: + "briefly"', 'danger', inA(lt, L[2]));
      over += chat('Electric: $142.50, never arrived.', 'bad', inA(lt, L[3]));
      over += note(210, -122, 'parser: expected 4 lines', 'danger', inA(lt, L[3] + 1.2)) + note(210, -94, 'which prompt ran? nobody knows', 'danger', inA(lt, L[3] + 2.6));
      over += note(210, -56, 'the wish: change a prompt as safely as code', 'violet', inA(lt, L[4]));
      pk = ride(fa.pts, lt, L[1], 1.1, 'msg', false, 'rect') + ride(al.pts, lt, L[1] + .8, 1.1, 'req') + ride(al.pts, lt, L[3], 1.0, 'back', true);
    }
    if (k === 'store') {
      over += note(210, -150, 'your code calls the prompt by ID', 'sand', inA(lt, L[0] + .6));
      over += note(210, -122, 'v1/prompts closes on Nov 30, 2026', 'danger', inA(lt, L[2]));
      over += railL('A store owned by one vendor can close.', 'ink', inA(lt, L[3]));
      pk = loop(fa.pts, lt, L[0] + .6, L[2], 1.2, 'msg', false, 'rect');
    }
    if (k === 'build') {
      over += col(0, 'build_ticket_summary(ticket: str)', 'violet', inA(lt, L[0] + .3));
      over += col(1, '1  the fixed rules', 'sand', inA(lt, L[1])) + col(2, '2  <ticket> … </ticket>', 'mint', inA(lt, L[1] + 1.5));
      over += note(E.app.x, E.app.y - 50, '?', 'ink', inA(lt, L[2] + .4) * (lt < L[3] ? 1 : 0));
      over += col(3, 'empty ticket: ValueError', 'danger', inA(lt, L[3]));
      over += note(210, -122, 'no model call', 'danger', inA(lt, L[3] + 1));
      over += col(4, 'version 3 · hash 6db41d02', 'mint', inA(lt, L[4] + .3));
      pk = ride(fa.pts, lt, L[1] + .3, 1.1, 'msg', false, 'rect') + ride(al.pts, lt, L[1] + 1.5, 1.1, 'req') + ride(fa.pts, lt, L[3] - .4, 1.0, 'poison', false, 'rect');
    }
    if (k === 'name') {
      over += rail('a prompt builder: one named function per prompt', 'ink', inA(lt, L[0]));
      over += col(2, 'typed arguments', 'violet', inA(lt, L[1] + .5)) + col(3, 'light tests', 'violet', inA(lt, L[1] + 1.5)) + col(4, 'versions in git', 'violet', inA(lt, L[1] + 2.5));
      over += note(210, -84, 'no prompts scattered inline', 'sand', inA(lt, L[2]));
      pk = loop(fa.pts, lt, L[0], 99, 1.3, 'msg', false, 'rect');
    }
    if (k === 'limits') {
      over += rail('Where does the picture break?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += col(0, 'SQL: same values, same result', 'mint', inA(lt, L[1]));
      over += chat('Run 1: four lines', 'good', inA(lt, L[2])) + chat('Run 2: one line', 'bad', inA(lt, L[2] + 1.6), 1);
      over += note(210, -84, 'test it with a pass rate', 'violet', inA(lt, L[2] + 3));
      over += col(1, 'str.format: JSON braces = slots', 'danger', inA(lt, L[3] + 1)) + col(2, 'Template: $25 = a slot', 'danger', inA(lt, L[3] + 3));
      pk = ride(al.pts, lt, L[2], 1.0, 'back', true) + ride(al.pts, lt, L[2] + 1.6, 1.0, 'back', true);
    }
    if (k === 'moral') {
      over += railL('Is one changed word a code change?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += col(1, 'yes: it breaks behavior like code', 'sand', inA(lt, L[1]));
      over += railL('A builder, a version, a hash. Review it like code.', 'violet', inA(lt, L[2] + .2));
      over += note(210, -92, 'next: template files and slots', 'sand', inA(lt, L[3]));
      pk = loop(fa.pts, lt, L[2], 99, 1.3, 'msg', false, 'rect');
    }
    return { links: fa.svg + al.svg, ents: ents, packets: pk, over: over };
  }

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
