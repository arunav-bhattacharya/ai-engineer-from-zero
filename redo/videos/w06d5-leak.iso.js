/* House 3D frames for "Permission leaks, and the fix" (w06d5-leak).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The customer's question meets a staff-only chunk in the shared index. BM25 ranks it first (real scores from the course docs). The fix filters by user before ranking: a keep() filter (a funnel) sits between the index and the ranked list. The analogy is a hotel key card (a key) that opens only your floors (a gate). The last scene closes the lesson on the chef: find the stage, and fix the data where the fault lives. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The wrong person', page: 'A staff page ranks first', request: 'A request, not a control', copilot: 'It happens to big vendors', fix: 'Permission-aware retrieval', hotel: 'A key card, not a sign', before: 'Filter before ranking', prove: 'Prove it', moral: 'The moral' };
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


  // the customer -(U)-> search -(V)-> the model
  var Mn = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), m: G.model(28, -14), lens: G.lens(-112, 56), tab: G.table(28, -14, 3, 2) };
  // the prompt -(U)-> the model -(V)-> the reply
  var Rq = { rec: G.receipt(-252, -14), m: G.model(-112, 56), app: G.app(28, -14) };
  // the mail folders -(U)-> Copilot -(V)-> the summary
  var Cp = { led: G.ledger(-252, -14), m: G.model(-112, 56), rec: G.receipt(28, -14) };
  // ingest: the docs -(U)-> who may read -(V)-> the index; query: the user -(U)-> the user id -(V)-> the index
  var Fx = { docs: G.docs(-252, -14), tab: G.table(-112, 56, 3, 2), vdb: G.vdb(28, -14), user: G.person(-252, -14), key: G.key(-112, 56) };
  // the guest -(U)-> the key card -(V)-> the lift
  var Ht = { guest: G.person(-252, -14), key: G.key(-112, 56), gate: G.gate(28, -14) };
  // the index -(U)-> keep() -(V)-> the top four
  var Bf = { vdb: G.vdb(-252, -14), keep: G.funnel(-112, 56), docs: G.docs(28, -14) };
  // one question -(V)-> as the customer, -(U)-> as staff; both -> the id log
  var Pv = { q: G.table(-252, 56, 2, 1), cust: G.person(-112, -14), staff: G.person(-112, 126), log: G.ledger(28, 56) };

  function keep(lt, o) {
    var a = D.Connect(Bf.vdb, Bf.keep, {}), b = D.Connect(Bf.keep, Bf.docs, {});
    var ents = D.VectorDB({ x: Bf.vdb.x, y: Bf.vdb.y, highlight: o.hi === 0 }) + D.Funnel({ x: Bf.keep.x, y: Bf.keep.y, in: 7, out: 2, highlight: o.hi === 1 }) +
      D.Docs({ x: Bf.docs.x, y: Bf.docs.y, count: o.n || 4, highlight: o.hi === 2 });
    var over = name(Bf.vdb, 'Hybrid search', 'database') + name(Bf.keep, o.mid || 'keep(): customer only', null, 'plain', -24) + name(Bf.docs, o.out || 'Four allowed chunks');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mn.q, Mn.vdb, {}), b = D.Connect(Mn.vdb, Mn.m, {});
      var ents = D.Person({ x: Mn.q.x, y: Mn.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Mn.vdb.x, y: Mn.vdb.y, highlight: lt >= L[1] }) + D.Model({ x: Mn.m.x, y: Mn.m.y, highlight: lt >= f(1, .5) });
      var over = name(Mn.q, 'A customer', 'user') + name(Mn.vdb, 'Search', 'database') + name(Mn.m, 'Its context');
      over += col(0, 'so far: wrong answers', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'now: the wrong person', 'danger', inA(lt, f(0, .75)));
      over += col(3, 'the model repeats its context', 'sand', inA(lt, f(1, .35)));
      over += col(4, 'context = what search returns', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    page: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ran = lt >= L[1];
      var a = D.Connect(Mn.q, Mn.lens, {}), b = D.Connect(Mn.lens, Mn.tab, {});
      var ents = D.Person({ x: Mn.q.x, y: Mn.q.y, role: 'customer', face: 'right' }) + D.Lens({ x: Mn.lens.x, y: Mn.lens.y, highlight: !ran }) +
        D.Table({ x: Mn.tab.x, y: Mn.tab.y, rows: 3, cols: 2, hl: ran ? [0] : [], highlight: ran });
      var over = name(Mn.q, 'Waive a second late fee?', 'user') + name(Mn.lens, 'BM25, course docs') + name(Mn.tab, 'Real scores');
      over += col(0, 'staff-fee-waivers.md', 'danger', inA(lt, f(0, .25)), 'file');
      over += col(1, 'staff only, same index', 'sand', inA(lt, f(0, .5)));
      over += col(3, '9.13 staff-fee-waivers#0', 'danger', inA(lt, f(1, .3)));
      over += col(4, '6.59 late-fees#2', 'plain', inA(lt, f(1, .45)));
      over += col(5, '5.78 late-fees#1', 'plain', inA(lt, f(1, .55)));
      over += col(6, 'four rare words shared', 'sand', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    request: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Rq.rec, Rq.m, {}), b = D.Connect(Rq.m, Rq.app, {});
      var ents = D.Receipt({ x: Rq.rec.x, y: Rq.rec.y, lines: 4, total: 'staff', highlight: lt < f(0, .6) }) + D.Model({ x: Rq.m.x, y: Rq.m.y }) + D.App({ x: Rq.app.x, y: Rq.app.y, highlight: lt >= f(0, .6) });
      var over = name(Rq.rec, 'The prompt, staff rule inside', 'file') + name(Rq.m, 'The model', null, 'plain', -24) + name(Rq.app, 'The reply', 'user');
      over += col(0, 'the staff rule: in the prompt', 'danger', inA(lt, f(0, .2)));
      over += col(1, '"do not tell customers"', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'the model can repeat it', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'a request, not a control', 'violet', inA(lt, f(1, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    copilot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Cp.led, Cp.m, {}), b = D.Connect(Cp.m, Cp.rec, {});
      var ents = D.Ledger({ x: Cp.led.x, y: Cp.led.y, rows: 6, highlight: lt >= f(1, .5) }) + D.Model({ x: Cp.m.x, y: Cp.m.y, highlight: lt < f(1, .5) }) + D.Receipt({ x: Cp.rec.x, y: Cp.rec.y, lines: 3, highlight: lt >= f(0, .5) && lt < L[1] });
      var over = name(Cp.led, 'Sent Items, Drafts', 'file') + name(Cp.m, 'Copilot Chat', null, 'plain', -24) + name(Cp.rec, 'A summary', 'file');
      over += col(0, 'Microsoft 365 Copilot Chat', 'plain', inA(lt, f(0, .2)), 'file');
      over += col(1, 'labeled confidential emails', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'summarized despite DLP', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'no unauthorized views, it said', 'plain', inA(lt, f(1, .2)));
      over += col(5, 'a fix followed', 'mint', inA(lt, f(1, .4)));
      over += col(6, 'the bug: in retrieval', 'violet', inA(lt, f(1, .7)));
      over += col(7, 'never in the model', 'violet', inA(lt, f(1, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'poison', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[1];
      var a = D.Connect(q ? Fx.user : Fx.docs, q ? Fx.key : Fx.tab, {}), b = D.Connect(q ? Fx.key : Fx.tab, Fx.vdb, {});
      var ents = (q ? D.Person({ x: Fx.user.x, y: Fx.user.y, role: 'customer', face: 'right' }) + D.Key({ x: Fx.key.x, y: Fx.key.y, highlight: true })
                   : D.Docs({ x: Fx.docs.x, y: Fx.docs.y }) + D.Table({ x: Fx.tab.x, y: Fx.tab.y, rows: 3, cols: 2, hl: [0], highlight: true })) + D.VectorDB({ x: Fx.vdb.x, y: Fx.vdb.y, highlight: q && lt >= f(1, .6) });
      var over = name(q ? Fx.user : Fx.docs, q ? 'The customer' : 'Your docs', q ? 'user' : 'file') + name(q ? Fx.key : Fx.tab, q ? 'The user, passed in' : 'Who may read: a column') + name(Fx.vdb, 'The retriever', 'database');
      over += col(0, 'permission-aware retrieval', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'audience: stored at ingest', 'mint', inA(lt, f(0, .7)), 'check');
      over += col(3, 'like a tenant id in a query', 'plain', inA(lt, f(1, .3)));
      over += col(4, 'deny by default', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(5, 'no audience: nobody sees it', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, q ? 'req' : 'msg', false, q ? undefined : 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hotel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var a = D.Connect(Ht.guest, Ht.key, {}), b = D.Connect(Ht.key, Ht.gate, {});
      var ents = D.Person({ x: Ht.guest.x, y: Ht.guest.y, role: 'person', face: 'right' }) + D.Key({ x: Ht.key.x, y: Ht.key.y, highlight: lt < f(0, .6) || (map && lt < f(1, .4)) }) +
        D.Gate({ x: Ht.gate.x, y: Ht.gate.y, state: 'open', highlight: lt >= f(0, .3) && lt < f(0, .6) });
      var over = name(Ht.guest, map ? 'The customer' : 'A guest', 'user') + name(Ht.key, map ? 'The user, passed in' : 'A key card') + name(Ht.gate, map ? 'Allowed chunks only' : 'Your floors only');
      over += col(0, 'the card opens your floors', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'the lift skips the rest', 'mint', inA(lt, f(0, .55)), 'check');
      over += col(2, 'a "staff only" sign: no lock', 'danger', inA(lt, f(0, .9)));
      over += col(4, 'key card: the user', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'floors: chunks + audience', 'violet', inA(lt, f(1, .6)));
      over += col(6, 'the sign: the prompt rule', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    before: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, after = lt >= f(1, .3) && lt < f(1, .7);
      var r = keep(lt, { hi: lt < L[1] ? 1 : 2, n: after ? 3 : 4, mid: after ? 'Top 4, then remove' : 'keep(): customer only', out: after ? 'Three chunks, or fewer' : 'Four allowed chunks' });
      r.over += col(0, 'allowed_for(CUSTOMER)', 'violet', inA(lt, f(0, .2)), 'file');
      r.over += col(1, 'returns keep()', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'skips rejects in both lists', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'filter after: 3 chunks or less', 'danger', inA(lt, f(1, .45)));
      r.over += col(5, 'filter before: all 4 slots', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    prove: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pv.q, Pv.cust, {}), b = D.Connect(Pv.q, Pv.staff, {}), c = D.Connect(Pv.cust, Pv.log, {}), d = D.Connect(Pv.staff, Pv.log, {});
      var ents = D.Table({ x: Pv.q.x, y: Pv.q.y, rows: 2, cols: 1 }) + D.Person({ x: Pv.cust.x, y: Pv.cust.y, role: 'customer', face: 'right', highlight: lt < f(0, .5) }) +
        D.Person({ x: Pv.staff.x, y: Pv.staff.y, role: 'staff', face: 'right', highlight: lt >= f(0, .3) && lt < f(0, .6) }) + D.Ledger({ x: Pv.log.x, y: Pv.log.y, rows: 6, highlight: lt >= f(0, .6) && lt < L[1] });
      var over = name(Pv.q, 'One question') + P({ x: Pv.cust.x, y: Pv.cust.y - 52, text: 'As the customer', tone: 'plain' }) + name(Pv.staff, 'As staff', 'user') + name(Pv.log, 'Retrieved ids, logged');
      over += col(0, 'run it as both users', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'log the retrieved ids', 'violet', inA(lt, f(0, .6)));
      over += col(2, 'customer: never a staff chunk', 'mint', inA(lt, f(0, .9)), 'check');
      over += col(4, '"do not reveal": no control', 'danger', inA(lt, f(1, .3)));
      over += col(5, 'users talk models out of it', 'danger', inA(lt, f(1, .5)));
      over += col(6, 'OWASP: permission-aware', 'mint', inA(lt, f(1, .75)), 'file');
      over += col(7, 'strict separation of groups', 'mint', inA(lt, f(1, .92)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = keep(lt, { hi: lt < L[1] ? 2 : 1 });
      r.over += col(0, 'find the stage first', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'fix the data where it fails', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'filter by user, before ranking', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'deny by default', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'a prompt keeps no secret', 'danger', inA(lt, f(1, .85)));
      r.over += col(7, 'next: Build, improve your bot', 'plain', inA(lt, f(2, .4)));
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
