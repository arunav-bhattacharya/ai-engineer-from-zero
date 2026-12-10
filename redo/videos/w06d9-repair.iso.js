/* House 3D frames for "Repair loops and execution accuracy" (w06d9-repair).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Repair loops and execution accuracy. One real question from the lesson (largest total of unpaid bills) runs through schema linking (shelf, funnel, form as in the first video), a failed first query (no such column: amount_due), the repair loop (the error rides back on the same link), and a hand check (91 + 77 = 168, real values from the lesson's fake database). Execution accuracy is a diamond of model SQL and gold SQL into scales; the analogy swaps in two students and a teacher. Benchmarks are bars (BIRD 83 and 93). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One question, the whole loop', link: 'Schema linking', fail: 'The first query fails', loop: 'Send the error back', messages: 'Two more messages', hand: 'Check it by hand', wrong: 'Runs, and wrong', grade: 'Compare the rows', bench: 'Public boards', moral: 'The moral' };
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


  // the customer -(U)-> the model -(V)-> the walls
  var Pk = { cust: G.person(-252, -14), m: G.model(-112, 56), gate: G.gate(28, -14) };
  // the views -(U)-> schema linking -(V)-> what the model sees
  var Sl = { all: G.shelf(-252, -14), link: G.funnel(-112, 56), card: G.form(28, -14) };
  // the model -(U)-> the check -(V)-> SQLite
  var Rp = { m: G.model(-252, -14), gate: G.gate(-112, 56), db: G.vdb(28, -14) };
  // the conversation -(U)-> the model -(V)-> SQLite
  var Ms = { led: G.ledger(-252, -14), m: G.model(-112, 56), db: G.vdb(28, -14) };
  // unpaid bills -(U)-> by hand -(V)-> the total; rows -(U)-> answer model -(V)-> the reply
  var Hd = { tab: G.table(-252, -14, 3, 2), tool: G.tool(-112, 56), rec: G.receipt(28, -14), m: G.model(-112, 56), app: G.app(28, -14) };
  // the question -(V)-> model SQL, -(U)-> gold SQL; both -> compare rows
  var Gr = { q: G.table(-252, 56, 2, 1), a: G.form(-112, -14), b: G.form(-112, 126), sc: G.scales(28, 56), s1: G.person(-112, -14), s2: G.person(-112, 126), t: G.person(28, 56) };
  // the boards -(U)-> scores
  var Bn = { tab: G.table(-252, -14, 3, 1), odds: G.odds(-84, 70, 2, 3) };

  function rp(lt, o) {
    var a = D.Connect(Rp.m, Rp.gate, {}), b = D.Connect(Rp.gate, Rp.db, {});
    var ents = D.Model({ x: Rp.m.x, y: Rp.m.y, highlight: o.hiM }) + D.Gate({ x: Rp.gate.x, y: Rp.gate.y, state: 'open', highlight: o.hiG }) + D.VectorDB({ x: Rp.db.x, y: Rp.db.y, highlight: o.hiD });
    var over = name(Rp.m, o.n0 || 'The model writes SQL', null, 'plain', -24) + name(Rp.gate, o.n1 || 'The check', null, 'plain', -24) + name(Rp.db, o.n2 || 'SQLite', 'database', o.bad ? 'danger' : 'plain');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.bad ? 'poison' : 'mine', false, 'rect') +
      (o.back ? loop(b.pts, lt, 2, 99, 1.3, 'poison', true, 'rect') + loop(a.pts, lt, 2.8, 99, 1.3, 'poison', true, 'rect') : '');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pk.cust, Pk.m, {}), b = D.Connect(Pk.m, Pk.gate, {});
      var ents = D.Person({ x: Pk.cust.x, y: Pk.cust.y, role: 'customer', face: 'right', highlight: lt >= f(0, .5) }) + D.Model({ x: Pk.m.x, y: Pk.m.y }) + D.Gate({ x: Pk.gate.x, y: Pk.gate.y, state: 'closed', highlight: lt < f(0, .4) });
      var over = name(Pk.cust, 'Largest unpaid total?', 'user') + name(Pk.m, 'The model writes SQL', null, 'plain', -24) + name(Pk.gate, 'Four walls');
      over += col(0, 'the walls stop a bad query', 'mint', inA(lt, f(0, .2)), 'check');
      over += col(1, 'now: one question, end to end', 'violet', inA(lt, f(0, .5)));
      over += col(2, 'which payee owes the most?', 'plain', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    link: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[1];
      var a = D.Connect(Sl.all, Sl.link, {}), b = D.Connect(Sl.link, Sl.card, {});
      var ents = D.Shelf({ x: Sl.all.x, y: Sl.all.y }) + D.Funnel({ x: Sl.link.x, y: Sl.link.y, in: 3, out: two ? 2 : 1, highlight: lt < f(0, .5) || (two && lt < f(1, .5)) }) +
        D.Form({ x: Sl.card.x, y: Sl.card.y, title: 'slice', rows: two ? [{ label: 'v_bills' }, { label: 'v_payments' }] : [{ label: 'v_bills' }], mat: 'purple', highlight: true });
      var over = name(Sl.all, 'Three views') + name(Sl.link, 'Schema linking', null, 'plain', -24) + name(Sl.card, 'What the model sees', 'file');
      over += col(0, '"bill", "payee": v_bills', 'violet', inA(lt, f(0, .5)));
      over += col(2, '"unpaid" contains "paid"', 'sand', inA(lt, f(1, .2)));
      over += col(3, 'so v_payments comes too', 'sand', inA(lt, f(1, .45)));
      over += col(4, 'harmless here', 'mint', inA(lt, f(1, .65)));
      over += col(5, 'keyword linking is crude', 'violet', inA(lt, f(1, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    fail: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rp(lt, { hiG: lt < f(0, .6), hiD: lt >= f(0, .6), bad: lt >= f(0, .6), n2: lt >= f(0, .6) ? 'No such column' : 'SQLite' });
      r.over += col(0, 'try 1: the check passes', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'sqlglot knows no columns', 'sand', inA(lt, f(0, .5)));
      r.over += col(2, 'SQLite rejects it', 'danger', inA(lt, f(0, .85)));
      r.over += col(4, 'it wrote: amount_due', 'danger', inA(lt, f(1, .35)), 'file');
      r.over += col(5, 'the view: amount_due_usd', 'mint', inA(lt, f(1, .8)), 'file');
      return r;
    },

    loop: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rp(lt, { back: true, hiM: lt >= L[1] && lt < L[2], hiD: lt < L[1], n2: 'The error message', bad: true });
      r.over += col(0, 'small slips: a column, a date', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'the error says what broke', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'keep the error text', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'send failed query + error', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'ask for a corrected query', 'mint', inA(lt, f(1, .85)), 'check');
      r.over += col(7, 'stop after 3 tries, refuse', 'danger', inA(lt, f(2, .25)));
      r.over += col(8, 'payment retries, with a cap', 'violet', inA(lt, f(2, .75)));
      return r;
    },

    messages: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ok = lt >= L[1];
      var a = D.Connect(Ms.led, Ms.m, {}), b = D.Connect(Ms.m, Ms.db, {});
      var ents = D.Ledger({ x: Ms.led.x, y: Ms.led.y, rows: lt < f(0, .3) ? 2 : lt < f(0, .55) ? 3 : 4, highlight: !ok }) + D.Model({ x: Ms.m.x, y: Ms.m.y }) + D.VectorDB({ x: Ms.db.x, y: Ms.db.y, highlight: ok });
      var over = name(Ms.led, 'The conversation', 'file', null, -30) + name(Ms.m, 'Try 2', null, 'plain', -24) + name(Ms.db, ok ? 'It runs' : 'SQLite', 'database', ok ? 'plain' : 'plain');
      over += col(0, 'assistant: the failed SQL', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'user: the error', 'sand', inA(lt, f(0, .55)));
      over += col(2, 'it sees exactly what broke', 'violet', inA(lt, f(0, .9)));
      over += col(4, 'try 2 runs', 'mint', inA(lt, f(1, .2)), 'check');
      over += col(5, 'LIMIT 1 was there: no change', 'plain', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hand: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var c = D.Connect(Hd.tab, Hd.m, {}), d = D.Connect(Hd.m, Hd.app, {});
        var en = D.Table({ x: Hd.tab.x, y: Hd.tab.y, rows: 1, cols: 1, hl: [0], highlight: lt < f(1, .5) }) + D.Model({ x: Hd.m.x, y: Hd.m.y }) + D.App({ x: Hd.app.x, y: Hd.app.y, highlight: lt >= f(1, .5) });
        var ov = name(Hd.tab, "Rows: 'City Power'", null, null, -30) + name(Hd.m, 'The answer step', null, 'plain', -24) + name(Hd.app, 'A name, no amount', 'user');
        ov += col(0, 'City Power: $91 + $77', 'plain', 1);
        ov += col(1, '= $168, the largest', 'mint', 1, 'check');
        ov += col(3, 'it sees: question, SQL, rows', 'plain', inA(lt, f(1, .25)));
        ov += col(4, 'the rows hold no total', 'danger', inA(lt, f(1, .5)));
        ov += col(5, 'want the amount?', 'violet', inA(lt, f(1, .75)));
        ov += col(6, 'the SQL must select it', 'violet', inA(lt, f(1, .9)));
        return { links: c.svg + d.svg, ents: en, packets: loop(c.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, L[1] + 1, 99, 1.3, 'mine', false, 'rect'), over: ov };
      }
      var a = D.Connect(Hd.tab, Hd.tool, {}), b = D.Connect(Hd.tool, Hd.rec, {});
      var ents = D.Table({ x: Hd.tab.x, y: Hd.tab.y, rows: 3, cols: 2, hl: [0, 1] }) + D.Tool({ x: Hd.tool.x, y: Hd.tool.y }) + D.Receipt({ x: Hd.rec.x, y: Hd.rec.y, lines: 2, total: '$168', highlight: lt >= f(0, .5) });
      var over = name(Hd.tab, 'Unpaid bills') + name(Hd.tool, 'By hand', null, 'plain', -24) + name(Hd.rec, 'City Power', 'check');
      over += col(0, 'City Power: $91 + $77', 'plain', inA(lt, f(0, .35)));
      over += col(1, '= $168, the largest', 'mint', inA(lt, f(0, .8)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    wrong: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rp(lt, { hiD: true, n0: 'A total, minus POSTED', n2: 'Runs: no error' });
      r.over += col(0, 'repairs fix SQL that fails', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'bigger risk: runs, but wrong', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, "forgets status = 'POSTED'", 'danger', inA(lt, f(0, .9)), 'file');
      r.over += col(4, 'no error comes back', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'the loop sees nothing', 'sand', inA(lt, f(1, .75)));
      return r;
    },

    grade: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, kids = lt >= L[1] && lt < f(1, .55);
      var a = D.Connect(Gr.q, Gr.a, {}), b = D.Connect(Gr.q, Gr.b, {}), c = D.Connect(Gr.a, Gr.sc, {}), d = D.Connect(Gr.b, Gr.sc, {});
      var ents = D.Table({ x: Gr.q.x, y: Gr.q.y, rows: 2, cols: 1 }) +
        (kids ? D.Person({ x: Gr.s1.x, y: Gr.s1.y, role: 'student', face: 'right' }) + D.Person({ x: Gr.s2.x, y: Gr.s2.y, role: 'student', face: 'right' }) + D.Person({ x: Gr.t.x, y: Gr.t.y, role: 'teacher', face: 'left', highlight: true })
              : D.Form({ x: Gr.a.x, y: Gr.a.y, title: 'model', rows: [{}, { short: true }], highlight: lt < f(0, .5) }) + D.Form({ x: Gr.b.x, y: Gr.b.y, title: 'gold', rows: [{}, {}], mat: 'green', highlight: lt < f(0, .5) }) +
                D.Scales({ x: Gr.sc.x, y: Gr.sc.y, tilt: 0, left: 'blue', right: 'green', highlight: lt >= f(0, .6) }));
      var over = name(Gr.q, kids ? 'One problem' : 'Gold set: questions', null, null, -30) + name(kids ? Gr.s1 : Gr.a, kids ? 'Student 1' : 'Model SQL') + name(kids ? Gr.s2 : Gr.b, kids ? 'Student 2' : 'Gold SQL') +
        name(kids ? Gr.t : Gr.sc, kids ? 'Marks the answer' : 'Compare the rows');
      over += col(0, 'execution accuracy', 'violet', inA(lt, f(0, .1)));
      over += col(1, 'gold set: question + query', 'plain', inA(lt, f(0, .4)));
      over += col(2, 'run both, compare rows', 'mint', inA(lt, f(0, .85)), 'check');
      over += col(4, 'two ways to one answer', 'sand', inA(lt, f(1, .25)));
      over += col(5, 'rows, not SQL text', 'violet', inA(lt, f(1, .7)));
      over += col(6, 'two queries, both right', 'mint', inA(lt, f(1, .92)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    bench: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sp = lt >= L[1];
      var BARS = sp ? [{ label: 'Spider 2.0, at launch', p: .2, t: '~1 in 5' }] : [{ label: 'best systems', p: .83, t: '83%' }, { label: 'human experts', p: .93, t: '93%' }].slice(0, lt < f(0, .65) ? 1 : 2);
      var a = D.Connect(Bn.tab, Bn.odds, {});
      var ents = D.Table({ x: Bn.tab.x, y: Bn.tab.y, rows: 3, cols: 1 }) + D.Odds({ x: Bn.odds.x, y: Bn.odds.y, gap: 4, max: 110, bars: BARS, highlight: true });
      var over = name(Bn.tab, sp ? 'Enterprise schemas' : 'BIRD, test set', null, null, -30) + P({ x: Bn.odds.x + 70, y: Bn.odds.y + 62, text: 'execution accuracy', tone: 'plain' });
      over += col(0, 'boards: the same score', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'BIRD: best about 83%', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'human experts: about 93%', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'Spider 2.0: about 1 in 5', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'the boards change monthly', 'sand', inA(lt, f(1, .6)));
      over += col(6, '30 of your own questions', 'mint', inA(lt, f(1, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rp(lt, { back: lt < L[1], hiG: true, n2: 'Rows' });
      r.over += col(0, 'errors go back', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'a capped number of repairs', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'score: execution accuracy', 'violet', inA(lt, f(0, .7)));
      r.over += col(3, 'rows vs a gold query', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: tables and pictures', 'plain', inA(lt, f(1, .4)));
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
