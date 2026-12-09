/* House 3D frames for "One adapter hides the shape of your bot" (w07d7-adapter).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: eval suite: the test set as a table, the adapter as a socket, your bot as an app, the gate, the scorecard as a ledger. The travel plug: a charger (tool) into an adapter (socket) into the wall (app). Margin is two Odds bars. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The suite talks through one file', breaks: 'When the bot changes', shape: 'bot.py: a plain dict', plug: 'A travel plug adapter', changes: 'Change bot.py only', smoke: 'One question to check', flip: 'Two of three', tags: 'Must-pass tags', margin: 'The margin', moral: 'The moral' };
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
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Runner' }, { k: 'socket', n: 'Adapter', o: { ports: 2, plugged: [0] }, hi: true }, { k: 'app', n: 'Your bot' });
      r.over += col(0, 'the gate: every pull request', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'one small file: the adapter', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'the bot changes. then what?', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    breaks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A changed bot', hi: lt < L[1] }, { k: 'tool', n: 'Every check' , tone: 'danger', hi: lt >= L[1] }, { k: 'table', n: 'A broken suite', o: { rows: 3, cols: 2 }, tone: 'danger' });
      r.over += col(0, 'new search settings', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'later: an agent', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'checks know the bot shape', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'every check breaks', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'answer(): (text, hits)' }, { k: 'socket', n: 'bot.py: ask()', icon: 'file', o: { ports: 2, plugged: [0] }, hi: true }, { k: 'form', n: 'A plain dict', hi: lt >= L[1] });
      r.over += col(0, 'only bot.py knows the bot', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'hits: the chunks found', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'keys: question and answer', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'keys: chunks and cited', 'mint', inA(lt, f(1, .45)));
      r.over += col(5, 'everyone reads only the dict', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    plug: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'tool', n: map ? 'Checks, runner' : 'Laptop charger' }, { k: 'socket', n: map ? 'bot.py' : 'Travel adapter', o: { ports: 2, plugged: [0] }, hi: true }, { k: 'app', n: map ? 'Your bot' : 'The wall' });
      r.over += col(0, 'the charger stays the same', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'the adapter fits the wall', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'charger: checks, runner', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'wall: your bot', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'adapter: bot.py', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    changes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A new bot shape' }, { k: 'socket', n: 'bot.py: edited', icon: 'file', o: { ports: 2, plugged: [0] }, hi: true }, { k: 'table', n: 'The suite: as is', o: { rows: 3, cols: 2 } });
      r.over += col(0, 'change bot.py, nothing else', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'new name? change the import', 'plain', inA(lt, f(0, .85)));
      r.over += col(2, 'new hit keys? chunk_id()', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'cited IDs? fill cited', 'plain', inA(lt, f(1, .65)));
      r.over += col(4, 'no [n] parse needed', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    smoke: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: '"When does AutoPay run?"' }, { k: 'socket', n: 'bot.py', icon: 'file', o: { ports: 2, plugged: [0] } }, { k: 'receipt', n: 'chunks, cited', o: { lines: 3 }, hi: lt >= L[1] });
      r.over += col(0, 'after any change: one question', 'violet', inA(lt, f(0, .4)));
      r.over += col(2, 'real chunk names in chunks', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'real chunk names in cited', 'mint', inA(lt, f(1, .5)), 'check');
      r.over += col(4, 'the suite works as before', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    flip: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One case' }, { k: 'tool', n: 'Runner: 3 trials' }, { k: 'dice', n: '2/3: a flip', o: { value: 2 }, tone: 'danger', hi: true });
      r.over += col(0, 'ask() three times a case', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a flip shows as 2/3', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'look, even at a fine rate', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'a flip: a wrong answer later', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    tags: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'pii case', o: { last4: '4410' }, tone: 'danger' }, { k: 'gate', n: 'Blocked', o: { state: 'closed' }, hi: true }, { k: 'tool', n: 'Exit code 1' });
      r.over += col(0, 'two tags block, any rate', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'pii: personal data', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'adversarial: tries a trick', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'one fail: exit code 1', 'danger', inA(lt, f(1, .4)));
      r.over += col(5, 'CI stops the merge', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    margin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .6) ? 0 : 2;
      var B = [{ label: 'low end', p: .63, t: '~63%' }, { label: 'high end', p: .97, t: '~97%' }];
      var r = bars(lt, { n: '21 cases', rows: 4 }, B.slice(0, n), n ? 'example: 80% ± 17 points' : '', false);
      r.over += col(0, 'the margin of error', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, '21 cases at 80%: ±17', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'Quarkus LangChain4j docs', 'plain', inA(lt, f(1, .25)), 'file');
      r.over += col(4, 'overlap: no telling apart', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'The suite' }, { k: 'socket', n: 'bot.py', o: { ports: 2, plugged: [0] }, hi: true }, { k: 'app', n: 'Any bot' });
      r.over += col(0, 'the bot shape: one file', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'the suite: a plain dict', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'read the flips', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'respect the margin', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: read the scorecard', 'plain', inA(lt, f(1, .4)));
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
