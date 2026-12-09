/* House 3D frames for "Four walls around generated SQL" (w06d9-walls).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Four walls around generated SQL. Cast from the first video of RAG beyond text: the records clerk is a librarian, the check is a gate, the read-only views are a database, the originals are in a vault. Each wall scene is one zigzag: the model -> the wall (a gate) -> what that wall protects. The holes scene puts four gates on one U line, and a bad query stops at the second gate. The Postgres scene shows a role (a key) on a read replica. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Input from a stranger', rule: 'Rules in code', wall1: 'Wall one: check', wall2: 'Wall two: read-only', wall3: 'Wall three: narrow grants', wall4: 'Wall four: cap the cost', holes: 'Holes in different places', why: 'Why parsing is not enough', postgres: 'The same walls on Postgres', moral: 'The moral' };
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


  // the clerk -(U)-> a confident query -(V)-> the database
  var Pk = { clerk: G.person(-252, -14), form: G.form(-112, 56), db: G.vdb(28, -14) };
  // the prompt rule -(U)-> the model -(V)-> the guard
  var Ru = { form: G.form(-252, -14), m: G.model(-112, 56), gate: G.gate(28, -14) };
  // the model -(U)-> the wall -(V)-> what it protects
  var W = { m: G.model(-252, -14), gate: G.gate(-112, 56), out: G.form(28, -14) };
  // the model, then four walls on one U line, then the views
  var Ln = { m: G.model(-252, -42), g1: G.gate(-196, -14), g2: G.gate(-140, 14), g3: G.gate(-84, 42), g4: G.gate(-28, 70), db: G.vdb(28, 98) };
  // sqlglot -(U)-> the check -(V)-> the database
  var Wy = { tool: G.tool(-252, -14), gate: G.gate(-112, 56), db: G.vdb(28, -14) };
  // a role (key) -(U)-> Postgres -(V)-> a timeout; main -(U)-> replica <-(V)- role
  var Pg = { key: G.key(-252, -14), db: G.vdb(-112, 56), sw: G.stopwatch(28, -14), main: G.vdb(-252, -14), rep: G.vdb(-112, 56), role: G.key(28, -14) };
  var Mo = { db: G.vdb(28, -14) };
  var WALLS = ['1. check before you run', '2. a read-only connection', '3. narrow grants', '4. cap the cost'];

  function list(k, a) { var s = ''; for (var i = 0; i < 4; i++) s += col(i, WALLS[i], i === k ? 'violet' : 'plain', i <= k ? a : 0); return s; }
  function wall(lt, k, o) {
    var a = D.Connect(W.m, W.gate, {}), b = D.Connect(W.gate, W.out, {});
    var outE = k === 0 ? D.Form({ x: W.out.x, y: W.out.y, title: 'tree', rows: [{ label: 'SELECT' }, { label: 'view' }, { label: 'LIMIT' }], mat: 'purple', highlight: o.hiO })
      : k === 1 ? D.VectorDB({ x: W.out.x, y: W.out.y, highlight: o.hiO }) : k === 2 ? D.Vault({ x: W.out.x, y: W.out.y, highlight: o.hiO }) : D.Stopwatch({ x: W.out.x, y: W.out.y, value: .3, highlight: o.hiO });
    var ents = D.Model({ x: W.m.x, y: W.m.y }) + D.Gate({ x: W.gate.x, y: W.gate.y, state: o.shut ? 'closed' : 'open', highlight: o.hiG }) + outE;
    var over = name(W.m, 'Model-written SQL') + name(W.gate, 'Wall ' + (k + 1), null, 'violet', -24) + name(W.out, o.out);
    var pk = loop(a.pts, lt, .3, 99, 1.3, o.bad ? 'poison' : 'msg', false, 'rect') + (o.shut ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect'));
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over + list(k, 1) };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pk.clerk, Pk.form, {}), b = D.Connect(Pk.form, Pk.db, {});
      var ents = D.Person({ x: Pk.clerk.x, y: Pk.clerk.y, role: 'librarian', face: 'right' }) + D.Form({ x: Pk.form.x, y: Pk.form.y, title: 'SQL', rows: [{}, { short: true }], highlight: lt < f(0, .6) }) +
        D.VectorDB({ x: Pk.db.x, y: Pk.db.y, highlight: lt >= f(0, .4) && lt < L[1] });
      var over = name(Pk.clerk, 'The clerk, the model', 'user') + name(Pk.form, 'A confident query', 'file', 'plain', -24) + name(Pk.db, 'No such column', 'database', 'danger');
      over += col(0, 'sure, and wrong', 'danger', inA(lt, f(0, .35)));
      over += col(1, 'SQL from a stranger', 'violet', inA(lt, f(0, .8)));
      over += col(3, 'it can be wrong', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'injected text can steer it', 'danger', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, lt >= L[1] ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ru.form, Ru.m, {}), b = D.Connect(Ru.m, Ru.gate, {});
      var ents = D.Form({ x: Ru.form.x, y: Ru.form.y, title: 'prompt', rows: [{ label: 'no DELETE' }, {}], mat: 'purple', highlight: lt < L[1] }) + D.Model({ x: Ru.m.x, y: Ru.m.y }) +
        D.Gate({ x: Ru.gate.x, y: Ru.gate.y, state: 'closed', highlight: lt >= L[1] });
      var over = name(Ru.form, 'A prompt rule', 'file') + name(Ru.m, 'The model', null, 'plain', -24) + name(Ru.gate, 'guard.py', 'file');
      over += col(0, '"never write DELETE"', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'it helps', 'mint', inA(lt, f(0, .45)));
      over += col(2, 'the model can break it', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'rules in code', 'violet', inA(lt, f(1, .3)), 'check');
      over += col(5, 'and in the database', 'violet', inA(lt, f(1, .5)), 'check');
      over += col(6, 'four walls, every query', 'mint', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, lt < L[1] ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    wall1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = wall(lt, 0, { hiG: lt < f(0, .5) || lt >= L[1], hiO: lt >= f(0, .5) && lt < L[1], out: 'A tree of its parts' });
      r.over += col(5, 'sqlglot: a SQL parser', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(6, 'sees a DELETE inside WITH', 'danger', inA(lt, f(0, .85)));
      r.over += col(7, 'one SELECT, three views only', 'mint', inA(lt, f(1, .4)), 'check');
      r.over += col(8, 'no LIMIT? it adds one', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    wall2: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = wall(lt, 1, { hiO: true, bad: lt >= f(0, .6), out: 'SQLite, mode=ro' });
      r.over += col(5, 'the file opens read-only', 'plain', inA(lt, f(0, .45)), 'file');
      r.over += col(6, 'a write fails anyway', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(7, 'even if the check missed it', 'violet', inA(lt, f(0, .9)));
      return r;
    },

    wall3: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = wall(lt, 2, { hiG: lt < L[1], hiO: lt >= L[1], shut: lt >= L[1], out: 'Base tables' });
      r.over += col(5, 'authorizer: a function', 'plain', inA(lt, f(0, .45)), 'file');
      r.over += col(6, 'allow or deny each action', 'violet', inA(lt, f(0, .85)));
      r.over += col(7, 'reads only', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(8, 'base tables: via a view', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    wall4: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = wall(lt, 3, { hiO: true, out: '2 seconds, 50 rows' });
      r.over += col(5, 'the query stops after 2 s', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(6, 'the code reads 50 rows, max', 'mint', inA(lt, f(0, .9)), 'check');
      return r;
    },

    holes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var c0 = D.Connect(Ln.m, Ln.g1, {}), c1 = D.Connect(Ln.g1, Ln.g2, {}), c2 = D.Connect(Ln.g2, Ln.g3, {}), c3 = D.Connect(Ln.g3, Ln.g4, {}), c4 = D.Connect(Ln.g4, Ln.db, {});
      var ents = D.Model({ x: Ln.m.x, y: Ln.m.y }) + D.Gate({ x: Ln.g1.x, y: Ln.g1.y, state: 'open' }) + D.Gate({ x: Ln.g2.x, y: Ln.g2.y, state: 'closed', highlight: true }) +
        D.Gate({ x: Ln.g3.x, y: Ln.g3.y, state: 'closed' }) + D.Gate({ x: Ln.g4.x, y: Ln.g4.y, state: 'closed' }) + D.VectorDB({ x: Ln.db.x, y: Ln.db.y });
      var over = name(Ln.m, 'A bad query') + name(Ln.db, map ? 'The views, safe' : 'The far side', 'database') + P({ x: Ln.g2.x + 84, y: Ln.g2.y - 34, text: map ? 'Wall 2 stops it' : 'No hole lines up', tone: 'violet' });
      over += col(0, 'slices of cheese', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'each slice has holes', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'a path through all: rare', 'mint', inA(lt, f(0, .85)), 'check');
      over += col(4, 'slices: the walls', 'violet', inA(lt, f(1, .15)));
      over += col(5, 'holes in different places', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'one hole? the next wall', 'mint', inA(lt, f(1, .85)), 'check');
      var pk = loop(c0.pts, lt, .3, 99, 1.3, 'poison', false, 'rect') + loop(c1.pts, lt, 1, 99, 1.3, 'poison', false, 'rect');
      return { links: c0.svg + c1.svg + c2.svg + c3.svg + c4.svg, ents: ents, packets: pk, over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, perm = lt >= L[1];
      var a = D.Connect(Wy.tool, Wy.gate, {}), b = D.Connect(Wy.gate, Wy.db, {});
      var ents = D.Tool({ x: Wy.tool.x, y: Wy.tool.y, highlight: !perm && lt < f(0, .5) }) + D.Gate({ x: Wy.gate.x, y: Wy.gate.y, state: 'open' }) +
        (perm ? D.Vault({ x: Wy.db.x, y: Wy.db.y, highlight: true }) : D.VectorDB({ x: Wy.db.x, y: Wy.db.y, highlight: lt >= f(0, .75) }));
      var over = name(Wy.tool, 'sqlglot') + name(Wy.gate, 'The SQL parses', null, 'plain', -24) + name(Wy.db, perm ? 'Database permissions' : 'It can still fail', 'database', perm ? 'plain' : 'danger');
      over += col(0, 'a transpiler, not a validator', 'plain', inA(lt, f(0, .2)), 'file');
      over += col(1, 'it translates dialects', 'plain', inA(lt, f(0, .45)));
      over += col(2, 'it never sees your tables', 'sand', inA(lt, f(0, .65)));
      over += col(3, 'parses, then fails', 'danger', inA(lt, f(0, .9)));
      over += col(5, 'text checks can be fooled', 'sand', inA(lt, f(1, .35)));
      over += col(6, 'the database permissions hold', 'mint', inA(lt, f(1, .8)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, perm ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    postgres: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= f(1, .55)) {
        var c = D.Connect(Pg.main, Pg.rep, {}), d = D.Connect(Pg.role, Pg.rep, {});
        var en = D.VectorDB({ x: Pg.main.x, y: Pg.main.y }) + D.VectorDB({ x: Pg.rep.x, y: Pg.rep.y, highlight: true }) + D.Key({ x: Pg.role.x, y: Pg.role.y });
        var ov = name(Pg.main, 'Main database: payments', 'database') + name(Pg.rep, 'A read replica', 'database', 'plain', -24) + name(Pg.role, 'The SQL role');
        ov += col(0, 'role: SELECT on views', 'violet', 1);
        ov += col(1, 'statement_timeout on it', 'mint', 1, 'check');
        ov += col(3, 'read-only default: helps', 'plain', 1);
        ov += col(4, 'a session can switch it off', 'danger', 1);
        ov += col(6, 'the role reads a replica', 'mint', inA(lt, f(1, .65)), 'check');
        ov += col(7, 'slow query, payments fine', 'violet', inA(lt, f(1, .9)));
        var p2 = loop(c.pts, lt, f(1, .55), 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, f(1, .6), 99, 1.3, 'req', false);
        return { links: c.svg + d.svg, ents: en, packets: p2, over: ov };
      }
      var a = D.Connect(Pg.key, Pg.db, {}), b = D.Connect(Pg.db, Pg.sw, {});
      var ents = D.Key({ x: Pg.key.x, y: Pg.key.y, highlight: lt < f(0, .5) }) + D.VectorDB({ x: Pg.db.x, y: Pg.db.y }) + D.Stopwatch({ x: Pg.sw.x, y: Pg.sw.y, value: .4, highlight: lt >= f(0, .6) && lt < L[1] });
      var over = name(Pg.key, 'A role', null) + name(Pg.db, 'Postgres', 'database', 'plain', -24) + name(Pg.sw, 'statement_timeout', 'file');
      over += col(0, 'role: SELECT on views', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'statement_timeout on it', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(3, 'read-only default: helps', 'plain', inA(lt, f(1, .15)));
      over += col(4, 'a session can switch it off', 'danger', inA(lt, f(1, .35)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(W.m, W.gate, {}), b = D.Connect(W.gate, Mo.db, {});
      var ents = D.Model({ x: W.m.x, y: W.m.y }) + D.Gate({ x: W.gate.x, y: W.gate.y, state: 'open', highlight: lt < L[1] }) + D.VectorDB({ x: Mo.db.x, y: Mo.db.y, highlight: lt >= f(0, .5) && lt < L[1] });
      var over = name(W.m, 'Model-written SQL') + name(W.gate, 'Four walls', null, 'violet', -24) + name(Mo.db, 'Rows, within limits', 'database');
      over += col(0, 'rules the model cannot change', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'parse and check the SQL', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'read-only, narrow grants', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'time and row limits', 'mint', inA(lt, f(0, .92)), 'check');
      over += col(5, 'next: the repair loop', 'plain', inA(lt, f(1, .3)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
