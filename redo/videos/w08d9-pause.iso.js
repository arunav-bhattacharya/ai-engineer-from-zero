/* House 3D frames for "Threads, checkpoints and interrupt()" (w08d9-pause).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LangGraph hands-on: the agent node as a model, the state as a form, the checkpointer as a ledger, the approval as a gate, the person as a person. The case file that moves between desks comes back: a photocopy after every desk is a checkpoint, filed under the case number. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'From one turn to the next', history: 'History lives in the checkpointer', config: 'Two values in the config', copier: 'A copy after every desk', savers: 'Memory, SQLite, Postgres', warn: 'Two warnings', interrupt: 'interrupt() for approval', resume: 'Resume with the answer', rerun: 'The node runs again', before: 'Nothing before the pause', restart: 'A pause across a restart', moral: 'The moral' };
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
      var r = trio(lt, { k: 'model', n: 'A node' }, { k: 'form', n: 'The state', o: { lines: 3 } }, { k: 'ledger', n: 'Checkpointer', hi: true, dx: 14 });
      r.over += col(0, 'saved after every node', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'under a thread_id', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'next turn: the new message', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'old messages: loaded', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    history: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your runner' }, { k: 'ledger', n: 'Checkpointer: history', hi: true }, { k: 'model', n: 'The graph' });
      r.over += col(0, 'history: in the checkpointer', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'no history list to pass', 'mint', inA(lt, f(0, .85)), 'check');
      return r;
    },

    config: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'lg/run.py' }, { k: 'form', n: 'config', o: { lines: 2 }, hi: true }, { k: 'tool', n: 'The tools node' });
      r.over += col(0, 'a small dict, every call', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'thread_id: the conversation', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'user_id: read by tools', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'the model never sees it', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    copier: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'The state' : 'The case file', o: { lines: 3 } }, { k: 'person', n: map ? 'Checkpointer' : 'A clerk', hi: true }, { k: 'ledger', n: map ? 'Checkpoints by thread_id' : 'Copies by case number', dx: 64 });
      r.over += col(0, 'a copy after every desk', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'filed by case number', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'a copy = a checkpoint', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'case number = thread_id', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    savers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .4) ? 0 : (lt < f(1, .65) ? 1 : 2);
      var nm = ['InMemorySaver', 'SqliteSaver', 'PostgresSaver'][n];
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'ledger', n: nm, hi: true, tone: n ? 'mint' : 'sand' }, { k: n ? 'table' : 'stopwatch', n: n ? 'A database' : 'Gone on stop', dx: n ? 15 : 0, o: { rows: 3 } });
      r.over += col(0, 'in memory: fast', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'forgets when it stops', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'production: a database', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'SQLite, then Postgres', 'mint', inA(lt, f(1, .65)));
      r.over += col(5, 'setup() once', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    warn: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'thread_id' }, { k: 'ledger', n: 'Checkpoints pile up', hi: true, tone: 'sand' }, { k: 'app', n: 'A cleanup job' });
      r.over += col(0, 'Postgres: under 255 chars', 'sand', inA(lt, f(0, .6)));
      r.over += col(2, 'long chats: many checkpoints', 'sand', inA(lt, f(1, .4)));
      r.over += col(3, 'delete_thread(thread_id)', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    interrupt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'signpost', n: 'after_agent' }, { k: 'gate', n: 'approve: interrupt()', o: { state: 'closed' }, hi: true }, { k: 'ledger', n: 'State saved' });
      r.over += col(0, 'the payment waits', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'schedule_payment? approve', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'tool name + arguments', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'the graph stops', 'sand', inA(lt, f(1, .65)));
      r.over += col(5, 'the state is saved', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    resume: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, yes = lt >= f(0, .6);
      var r = trio(lt, { k: 'person', n: 'You: y' }, { k: 'gate', n: yes ? 'approved = true' : 'approve', o: { state: yes ? 'open' : 'closed' }, hi: true }, { k: 'tool', n: 'tools: the payment', dx: 14 });
      r.over += col(0, 'the runner asks y or n', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'Command(resume="yes")', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'interrupt() returns "yes"', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'pays only if approved', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    rerun: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Saved between nodes', dx: -48 }, { k: 'gate', n: 'approve, from line 1', o: { state: 'closed' }, hi: true, tone: 'sand' }, { k: 'person', n: 'Your answer' });
      r.over += col(0, 'resume: the node runs again', 'sand', inA(lt, f(0, .5)));
      r.over += col(2, 'no restart mid-function', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'now interrupt() answers', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    before: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gate', n: 'approve: read only', o: { state: 'closed' }, hi: true }, { k: 'tool', n: 'tools: the payment' }, { k: 'key', n: 'Idempotency key' });
      r.over += col(0, 'change nothing before it', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'approve only reads state', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'payment: another node', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'the key still stops repeats', 'mint', inA(lt, f(1, .6)), 'check');
      return r;
    },

    restart: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Runner: restarted' }, { k: 'table', n: 'SQLite checkpoints', o: { rows: 3 }, hi: true }, { k: 'gate', n: 'approve? asked again', o: { state: 'closed' } });
      r.over += col(0, 'stop the runner mid-wait', 'sand', inA(lt, f(0, .45)));
      r.over += col(1, 'same thread: asked again', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'nothing held in memory', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Checkpointer' }, { k: 'gate', n: 'interrupt()', o: { state: 'closed' }, hi: true }, { k: 'person', n: 'A person' });
      r.over += col(0, 'each thread: checkpointed', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'interrupt() waits for a person', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'resume runs the node again', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'nothing before the pause', 'mint', inA(lt, f(0, .95)), 'check');
      r.over += col(5, 'next: streaming and limits', 'plain', inA(lt, f(1, .5)));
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
