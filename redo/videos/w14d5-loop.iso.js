/* House 3D frames for "The tool loop, and an agent that loops" (w14d5-loop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The cast: a user -U-> the bill-pay agent -V-> the status tool; your loop -U-> the model -V-> the tools. A driving test: the navigator -U-> your car -V-> a barrier with no sign (the navigator guesses), then a sign that names the list tool. Guards in code sit between the model and a person. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], mic: [G.mic, D.Mic], block: [function (x, y, o) { return G.box(x, y, o.a || 44, o.t || 30); }, function (a) { a.a = a.a || 44; a.t = a.t || 30; a.icon = false; return D.Block(a); }], car: [function (x, y) { return G.box(x, y, 44, 26); }, function (a) { a.a = 44; a.t = 26; a.icon = false; a.label = a.label || 'car'; return D.Block(a); }], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'Why a false answer?', shape: 'The tool loop', silent: 'Read the tool', obvious: 'A bigger cap', barrier: 'A barrier with no sign', sign: 'Put up a sign', guards: 'Guards in code', why: 'Why three?', moral: 'The moral' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'User', o: { role: 'customer', face: 'right' } }, { k: 'model', n: 'Bill-pay agent', hi: true }, { k: 'tool', n: 'Status tool' });
      r.over += col(0, 'did PAY-0042 go through?', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'the answer: no, it failed', 'danger', inA(lt, f(1, .2)));
      r.over += col(2, 'PAY-0042 does not exist', 'danger', inA(lt, f(1, .5)));
      r.over += col(3, 'why a false answer?', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your loop', hi: true }, { k: 'model', n: 'Model' }, { k: 'tool', n: 'Tools' });
      r.over += col(0, '1. messages + tools', 'plain', inA(lt, f(1, .25)));
      r.over += col(1, '2. stop_reason: tool_use', 'violet', inA(lt, f(1, .55)));
      r.over += col(2, '3. run each tool', 'plain', inA(lt, f(1, .85)));
      r.over += col(3, '4. a tool_result per call, same id', 'plain', inA(lt, f(2, .3)));
      r.over += col(4, '5. repeat until end_turn', 'mint', inA(lt, f(2, .75)));
      return r;
    },

    silent: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model' }, { k: 'tool', n: 'Status tool', hi: true }, { k: 'docs', n: 'Result: None', tone: 'danger', dx: 24 });
      r.over += col(0, 'PAY-0042: no such payment', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'returns the text None', 'danger', inA(lt, f(0, .65)));
      r.over += col(2, 'no error flag', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'looks like an empty success', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'so it guesses: it failed', 'sand', inA(lt, f(1, .7)));
      return r;
    },

    obvious: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Prompt + 1 line' }, { k: 'gauge', n: 'Step cap: 20', o: { value: .9 }, tone: 'sand', hi: true }, { k: 'ledger', n: 'Trace: 1 call' });
      r.over += col(0, 'step cap: from 8 to 20', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'prompt: never repeat a call', 'sand', inA(lt, f(0, .8)));
      r.over += col(2, 'no run reached the cap', 'danger', inA(lt, f(1, .25)));
      r.over += col(3, 'a higher cap changes nothing', 'danger', inA(lt, f(1, .55)));
      r.over += col(4, 'the cause: still in the tool', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    barrier: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[2];
      var r = trio(lt, { k: 'model', n: map ? 'Navigator = model' : 'Navigator', o: { label: 'nav', mat: 'orange' }, tone: map ? 'violet' : 'plain' },
        { k: 'car', n: lt >= f(1, .7) ? 'You: turn back' : 'You', hi: lt >= L[1] && !map },
        { k: 'gate', n: map ? 'Barrier = tool' : 'Barrier, no sign', o: { state: 'closed' }, tone: map ? 'violet' : 'danger', hi: !map, dx: 24 });
      r.over += rail('A driving test, with a navigator', 'ink', inA(lt, .3));
      r.over += col(0, '"The town is closed today."', 'sand', inA(lt, f(1, .35)));
      r.over += col(1, 'a guess, not a fact', 'danger', inA(lt, f(1, .8)));
      r.over += col(2, 'no sign = no error flag', 'violet', inA(lt, f(2, .45)));
      r.over += col(3, 'the guess = the false answer', 'violet', inA(lt, f(2, .85)));
      return r;
    },

    sign: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[2];
      var r = trio(lt, { k: 'model', n: 'Model' }, { k: 'tool', n: 'Status tool', tone: 'mint', hi: !two }, { k: 'signpost', n: 'Next: the list tool', hi: two, dx: 24 });
      r.over += col(0, 'is_error: true', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'no PAY-0042: call the list tool', 'plain', inA(lt, f(0, .75)));
      r.over += col(2, 'Make a guess', 'sand', win(lt, f(1, .2), L[2]));
      r.over += col(2, 'PAY-0007 in 11 and 16 of 20 runs', 'mint', inA(lt, f(2, .1)), 'check');
      r.over += col(3, 'your only payment: settled', 'mint', inA(lt, f(2, .7)));
      return r;
    },

    guards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model' }, { k: 'gate', n: 'Guards in code', o: { state: lt >= f(1, .7) && lt < L[2] ? 'closed' : 'open' }, hi: true }, { k: 'person', n: 'A person', o: { role: 'engineer', face: 'left' } });
      r.over += col(0, 'the fix: this bug', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'the guards: the next one', 'mint', inA(lt, f(0, .75)));
      r.over += col(2, 'step cap: 8 model calls', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'repeat check: the 3rd call stops', 'plain', inA(lt, f(1, .75)));
      r.over += col(4, 'token budget: before each call', 'plain', inA(lt, f(2, .4)));
      r.over += col(5, 'every stop: hand over to a person', 'sand', inA(lt, f(2, .85)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Trace' }, { k: 'dice', n: 'A fair retry?', hi: lt < L[1] }, { k: 'gate', n: 'The 3rd call: stop', o: { state: 'closed' }, tone: 'danger', hi: lt >= L[1], dx: 24 });
      r.over += col(0, '2 identical calls: a retry', 'mint', inA(lt, f(0, .55)));
      r.over += col(1, '3 identical calls: a loop', 'danger', inA(lt, f(0, .85)));
      r.over += col(2, 'a step budget', 'mint', inA(lt, f(1, .55)), 'check');
      r.over += col(3, 'and an identical-call check', 'mint', inA(lt, f(1, .85)), 'check');
      r.over += col(4, 'no error flag = a 200, empty body', 'violet', inA(lt, f(2, .6)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Fix the tool', tone: 'mint', hi: lt < L[2] }, { k: 'gate', n: 'Guards in code', o: { state: 'open' } }, { k: 'person', n: 'A person', o: { role: 'engineer', face: 'left' } });
      r.over += col(0, 'a sign: a clear error', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(1, 'no more guesses', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(2, 'the tool first, a next step', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(3, 'cap, repeat check, budget', 'plain', inA(lt, f(1, .8)));
      r.over += col(4, 'Next: Talking about your project', 'sand', inA(lt, f(2, .2)));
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
