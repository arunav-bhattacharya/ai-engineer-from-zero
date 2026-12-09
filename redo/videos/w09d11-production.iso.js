/* House 3D frames for "A2A in practice: build, run, and when it is worth it" (w09d11-production).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The remote help agent as a service with a model inside: the coordinator, the token check as a gate, the help agent. The contractor comes back: a second visit after a dropped call means two plumbers and two bills, so ask about the job number first. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A remote service, a model inside', auth: 'The card only describes', creds: 'Credentials', timeout: 'A timeout and a retry', repeat: 'A timeout ends your wait', contractor: 'Two plumbers, two bills', quick: 'Three quick rules', cost: 'The hidden model calls', worth: 'When A2A pays', simpler: 'Simpler tools win inside', price: 'The price of the hop', moral: 'The moral' };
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator' }, { k: 'app', n: 'Help agent: a service', hi: true }, { k: 'model', n: 'A model inside' });
      r.over += col(0, 'a remote service', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'with a model inside', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'which rules need care?', 'violet', inA(lt, f(0, 0.95)));
      return r;
    },

    auth: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'Card: bearer token' }, { k: 'gate', n: 'Token check: none', hi: true, o: { state: 'open' }, tone: 'danger' }, { k: 'app', n: 'Help agent' });
      r.over += col(0, 'check every request', 'violet', inA(lt, f(0, 0.7)));
      r.over += col(1, 'the card: only a description', 'sand', inA(lt, f(1, 0.45)));
      r.over += col(2, 'your code checks the token', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    creds: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'key', n: 'One per caller' }, { k: 'gate', n: 'OAuth or mTLS', hi: true, o: { state: 'closed' } }, { k: 'app', n: 'Help agent: HTTPS' });
      r.over += col(0, 'one credential per caller', 'mint', inA(lt, f(0, 0.35)), 'check');
      r.over += col(1, 'OAuth or mutual TLS', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, 'short-lived tokens', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(3, 'HTTPS only', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    timeout: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator: gives up', tone: 'sand' }, { k: 'stopwatch', n: 'A few seconds', hi: true }, { k: 'app', n: 'Help agent: still working' });
      r.over += col(0, 'gives up, then retries', 'sand', inA(lt, f(0, 0.35)));
      r.over += col(1, 'how many runs?', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(2, 'twice', 'danger', inA(lt, f(1, 0.2)));
      r.over += col(3, 'the first one still finished', 'sand', inA(lt, f(1, 0.7)));
      return r;
    },

    repeat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'stopwatch', n: 'Your wait: over' }, { k: 'lens', n: 'GetTask first', hi: true }, { k: 'app', n: 'Help agent' });
      r.over += col(0, 'a timeout ends your wait', 'violet', inA(lt, f(0, 0.3)));
      r.over += col(1, 'messageId: MAY spot repeats', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, 'retry only when safe', 'mint', inA(lt, f(1, 0.4)), 'check');
      r.over += col(3, 'check GetTask first', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    contractor: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You: the line drops' }, (lt >= f(1, 0) ? { k: 'stopwatch', n: 'A blind retry', hi: true, tone: 'sand' } : { k: 'person', n: 'A second visit?', hi: true, tone: 'sand' }), (lt >= f(1, 0) ? { k: 'lens', n: 'GetTask' } : { k: 'lens', n: 'Ask about job 42' }));
      r.over += col(0, 'two plumbers, two bills', 'danger', inA(lt, f(0, 0.6)));
      r.over += col(1, 'ask about the job first', 'mint', inA(lt, f(0, 0.9)));
      r.over += col(2, 'second visit = blind retry', 'violet', inA(lt, f(1, 0.45)));
      r.over += col(3, 'job question = GetTask', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    quick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'Card version' }, { k: 'ledger', n: 'traceparent: one trace', hi: true }, { k: 'form', n: 'The question only', o: { lines: 1 } });
      r.over += col(0, 'raise the card version', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'callers check the major', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'log the trace ID both sides', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(3, 'send the question only', 'mint', inA(lt, f(1, 0.85)));
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator budget' }, { k: 'lens', n: 'model_calls: 0', hi: true, tone: 'sand' }, { k: 'model', n: 'Remote model calls' });
      r.over += col(0, 'not in your step budget', 'sand', inA(lt, f(0, 0.45)));
      r.over += col(1, 'the help step reports 0', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, 'ask for usage numbers', 'mint', inA(lt, f(1, 0.4)));
      r.over += col(3, 'usage in the task metadata', 'mint', inA(lt, f(1, 0.85)));
      return r;
    },

    worth: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Another team owns it' }, { k: 'signpost', n: 'A2A fits', hi: true }, { k: 'stopwatch', n: 'Long work, asks back' });
      r.over += col(0, 'another team or company', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(1, 'another language', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(2, 'long work, asks back', 'mint', inA(lt, f(1, 0.45)), 'check');
      r.over += col(3, 'agents found by cards', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    simpler: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'A function call' }, { k: 'signpost', n: 'One team, one codebase', hi: true }, { k: 'ledger', n: 'A queue or Temporal' });
      r.over += col(0, 'same process: a function', 'plain', inA(lt, f(0, 0.55)));
      r.over += col(1, 'restarts: queue or Temporal', 'plain', inA(lt, f(0, 0.95)));
      return r;
    },

    price: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A direct call' }, { k: 'stopwatch', n: 'About as long', hi: true }, { k: 'model', n: 'The A2A call' });
      r.over += col(0, 'model calls: most of the time', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(1, 'more parts to run', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(2, 'a server, token, card', 'plain', inA(lt, f(1, 0.65)));
      r.over += col(3, 'two logs to read', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'Check every token', o: { state: 'open' } }, { k: 'stopwatch', n: 'Timeout: your wait', hi: true }, { k: 'person', n: 'Another team' });
      r.over += col(0, 'check every token', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'a timeout ends your wait', 'mint', inA(lt, f(0, 0.45)), 'check');
      r.over += col(2, 'count the remote calls', 'mint', inA(lt, f(0, 0.7)), 'check');
      r.over += col(3, 'A2A: another team', 'violet', inA(lt, f(0, 0.95)));
      r.over += col(5, 'next: the review', 'plain', inA(lt, f(1, 0.5)));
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
