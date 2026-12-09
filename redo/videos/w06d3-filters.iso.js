/* House 3D frames for "Filters hidden in the question" (w06d3-filters).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The customer's request goes to the model, and the plan comes back as a small table: the query words plus the filters. The filters run before ranking, so the plan passes a gate before the bills reach the ranked list. The shoe-store analogy is a shopper, a store website (a device) and the shoes on a shelf. The safety rules check the plan at a gate in code; the permission rule is a vault. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A hidden filter', weak: 'Weak at dates and amounts', plan: 'Self-query', before: 'Filter before ranking', store: 'Boxes on the side', rules: 'A date and a schema', values: 'Checks in code', frameworks: 'Frameworks ship it', untrusted: 'Untrusted input', moral: 'The moral' };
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


  // the request -(U)-> the model -(V)-> the plan
  var Sq = { q: G.person(-252, -14), m: G.model(-112, 56), plan: G.table(28, -14, 3, 2) };
  // the request -(U)-> vector search -(V)-> the bills it returns
  var Vw = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), led: G.ledger(28, -14) };
  // the plan -(U)-> the filter -(V)-> the ranked bills
  var Fb = { plan: G.table(-252, -14, 3, 2), gate: G.gate(-112, 56), led: G.ledger(28, -14) };
  // the shopper -(U)-> the store website -(V)-> the shoes
  var Sh = { p: G.person(-252, -14), web: G.device(-112, 56), shelf: G.shelf(28, -14) };
  // the plan -(U)-> the checks in code -(V)-> the data store
  var Ck = { plan: G.receipt(-252, -14), gate: G.gate(-112, 56), out: G.vdb(28, -14), vault: G.vault(28, -14) };
  // the attacker -(U)-> the filter builder -(V)-> the store
  var At = { p: G.person(-252, -14), tool: G.tool(-112, 56), vdb: G.vdb(28, -14), tab: G.table(28, -14, 4, 3) };

  function self(lt, o) {
    var a = D.Connect(Sq.q, Sq.m, {}), b = D.Connect(Sq.m, Sq.plan, {});
    var ents = D.Person({ x: Sq.q.x, y: Sq.q.y, role: 'customer', face: 'right' }) + D.Model({ x: Sq.m.x, y: Sq.m.y, highlight: o.hiM }) +
      D.Table({ x: Sq.plan.x, y: Sq.plan.y, rows: o.rows == null ? 3 : o.rows, cols: 2, hl: o.hl || [], highlight: o.hiP });
    var over = name(Sq.q, 'Bills, last March, over $200', 'user') + name(Sq.m, 'The model', null, 'plain', -24) + name(Sq.plan, o.out || 'The plan');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function check(lt, o) {
    var a = D.Connect(Ck.plan, Ck.gate, {}), b = D.Connect(Ck.gate, o.vault ? Ck.vault : Ck.out, { variant: o.shut ? 'dashed' : undefined });
    var ents = D.Receipt({ x: Ck.plan.x, y: Ck.plan.y, lines: 3, total: o.total || 'plan', highlight: o.hiP }) + D.Gate({ x: Ck.gate.x, y: Ck.gate.y, state: o.shut ? 'closed' : 'open', highlight: o.hiG }) +
      (o.vault ? D.Vault({ x: Ck.vault.x, y: Ck.vault.y, highlight: o.hiV }) : D.VectorDB({ x: Ck.out.x, y: Ck.out.y }));
    var over = name(Ck.plan, o.plan || 'The plan', 'file') + name(Ck.gate, 'Checks in code', null, 'plain', -24) + name(o.vault ? Ck.vault : Ck.out, o.vault ? 'Only this customer' : 'Filter, then rank', o.vault ? null : 'database');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (o.shut ? '' : loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect'));
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = self(lt, { rows: 0, out: 'Not yet' });
      r.over += col(0, 'multi-query, HyDE: words', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'some questions hide a filter', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, '"bills from last March"', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, '"over two hundred dollars"', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    weak: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Vw.q, Vw.vdb, {}), b = D.Connect(Vw.vdb, Vw.led, {});
      var ents = D.Person({ x: Vw.q.x, y: Vw.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Vw.vdb.x, y: Vw.vdb.y, highlight: lt < f(0, .5) }) +
        D.Ledger({ x: Vw.led.x, y: Vw.led.y, rows: 5, highlight: lt >= f(0, .6) });
      var over = name(Vw.q, 'Bills, last March, over $200', 'user') + name(Vw.vdb, 'Vector search only', 'database') + name(Vw.led, 'A March bill, wrong year');
      over += col(0, 'a date range: weak', 'danger', inA(lt, f(0, .25)));
      over += col(1, 'an amount: weak', 'danger', inA(lt, f(0, .45)));
      over += col(2, 'March, but which year?', 'sand', inA(lt, f(0, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    plan: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < L[1] ? 0 : lt < f(1, .4) ? 1 : lt < f(1, .75) ? 2 : 3;
      var r = self(lt, { hiM: lt < L[1], hiP: lt >= L[1], rows: Math.max(1, n), hl: n ? [n - 1] : [], out: 'Words + filters' });
      r.over += col(0, 'self-query', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'search words + filters', 'violet', inA(lt, f(0, .7)));
      r.over += col(3, 'query: bills', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'dates: March 1 to 31', 'mint', inA(lt, f(1, .55)), 'check');
      r.over += col(5, 'min amount: 200', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    before: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Fb.plan, Fb.gate, {}), b = D.Connect(Fb.gate, Fb.led, {});
      var ents = D.Table({ x: Fb.plan.x, y: Fb.plan.y, rows: 3, cols: 2 }) + D.Gate({ x: Fb.gate.x, y: Fb.gate.y, state: 'open', highlight: lt < f(0, .55) }) +
        D.Ledger({ x: Fb.led.x, y: Fb.led.y, rows: 3, highlight: lt >= f(0, .55) });
      var over = name(Fb.plan, 'The plan') + name(Fb.gate, 'Filters first', null, 'plain', -24) + name(Fb.led, 'Then rank');
      over += col(0, 'your code applies filters', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'before ranking', 'violet', inA(lt, f(0, .5)));
      over += col(2, 'only passing bills get ranked', 'mint', inA(lt, f(0, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    store: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .1);
      var a = D.Connect(Sh.p, Sh.web, {}), b = D.Connect(Sh.web, Sh.shelf, {});
      var ents = D.Person({ x: Sh.p.x, y: Sh.p.y, role: 'person', face: 'right' }) + D.Device({ x: Sh.web.x, y: Sh.web.y, highlight: lt < f(1, .7) }) +
        D.Shelf({ x: Sh.shelf.x, y: Sh.shelf.y, highlight: lt >= f(0, .6) && lt < L[1] });
      var over = name(Sh.p, map ? 'The customer' : 'A shopper', 'user') + name(Sh.web, map ? 'The model ticks boxes' : 'A shoe store website') + name(Sh.shelf, map ? 'Filtered, then ranked' : 'Running shoes');
      over += col(0, 'search box: running shoes', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'box: size 10', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'box: under $100', 'plain', inA(lt, f(0, .75)));
      over += col(4, 'search box: the query words', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'the boxes: metadata filters', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'a shopper: boxes on the page', 'plain', inA(lt, f(1, .7)));
      over += col(7, 'a model can invent a box', 'danger', inA(lt, f(1, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = self(lt, { hiM: lt < L[1], hiP: lt >= L[1], out: lt >= L[1] ? 'A fixed schema' : 'The plan' });
      r.over += col(0, 'four rules', 'plain', inA(lt, f(0, .15)));
      r.over += col(1, '1. give it the date of today', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, '"last March" needs it', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, '2. a fixed schema', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, 'Pydantic: extra="forbid"', 'plain', inA(lt, f(1, .5)), 'file');
      r.over += col(6, 'an unknown key: rejected', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    values: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, perm = lt >= L[1], shut = lt >= f(0, .55) && lt < L[1];
      var r = check(lt, { vault: perm, hiG: !perm, hiV: perm && lt >= f(1, .4), shut: shut, plan: shut ? 'No parse' : 'The plan', total: shut ? '?' : 'plan' });
      r.over += col(0, '3. check the values in code', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'payee: from your own list', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'no parse: no filters', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'never no search', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, '4. data access: code decides', 'danger', inA(lt, f(1, .2)));
      r.over += col(6, 'a permission filter, in code', 'mint', inA(lt, f(1, .5)), 'check');
      r.over += col(7, 'built in Where RAG breaks', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    frameworks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = self(lt, { hiM: true, hiP: lt >= L[1] });
      r.over += col(0, 'LangChain: SelfQueryRetriever', 'violet', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'kept in langchain-classic', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'LlamaIndex: auto-retrieval', 'violet', inA(lt, f(0, .85)), 'file');
      r.over += col(4, 'LangChain4j: a SQL WHERE', 'violet', inA(lt, f(1, .3)), 'file');
      r.over += col(5, 'parse fails: no filter', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    untrusted: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sql = lt >= L[1];
      var a = D.Connect(At.p, At.tool, {}), b = D.Connect(At.tool, sql ? At.tab : At.vdb, {});
      var ents = D.Person({ x: At.p.x, y: At.p.y, role: sql ? 'customer' : 'person', face: 'right', highlight: !sql && lt < f(0, .4) }) + D.Tool({ x: At.tool.x, y: At.tool.y, mat: sql ? 'green' : 'orange', highlight: !sql && lt >= f(0, .4) }) +
        (sql ? D.Table({ x: At.tab.x, y: At.tab.y, rows: 4, cols: 3, hl: [3], highlight: true }) : D.VectorDB({ x: At.vdb.x, y: At.vdb.y, highlight: lt >= f(0, .7) }));
      var over = name(At.p, sql ? 'An exact total?' : 'A crafted filter key', 'user') + name(At.tool, sql ? 'SQL' : 'Filter SQL', null, 'plain', -24) + name(sql ? At.tab : At.vdb, sql ? 'Counts every row' : 'pgvector, MariaDB', sql ? null : 'database');
      over += col(0, 'every filter: untrusted', 'danger', inA(lt, f(0, .15)));
      over += col(1, 'a security advisory', 'plain', inA(lt, f(0, .35)), 'file');
      over += col(2, 'LangChain4j stores', 'plain', inA(lt, f(0, .5)));
      over += col(3, 'not enough escaping', 'danger', inA(lt, f(0, .7)));
      over += col(4, 'a crafted key: SQL injection', 'danger', inA(lt, f(0, .9)));
      over += col(6, 'an exact total: use SQL', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(7, 'in RAG beyond text', 'plain', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, sql ? 'req' : 'poison') + loop(b.pts, lt, 1, 99, 1.3, sql ? 'mine' : 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = check(lt, { hiG: true });
      r.over += col(0, 'dates, amounts: filters', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'check them in code', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'filter before ranking', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: Citations and grounding', 'plain', inA(lt, f(1, .4)));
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
