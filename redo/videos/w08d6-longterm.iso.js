/* House 3D frames for "Long-term memory, and what to keep out" (w08d6-longterm).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Memory: the model as a model, the memory tool as a tool, notes as docs, your storage as a shelf, secrets in a vault-like gate. A balance saved on Monday shows why live state stays out of memory. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Memory that outlives the chat', tool: 'The memory tool', yourside: 'It runs on your side', example: 'Save a note, read it back', prompt: 'Two added instructions', products: 'Products choose differently', keepout: 'What to keep out', monday: 'Stale on Tuesday', filter: 'A filter, the last line', habits: 'Three more habits', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'tool', n: 'Memory tools', hi: true }, { k: 'docs', n: 'Saved notes' });
      r.over += col(0, 'survives after the chat', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'an extra set of tools', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'save and read notes', 'plain', inA(lt, f(1, .4)));
      r.over += col(4, 'the way it reads bills', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    tool: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude 4 and later' }, { k: 'tool', n: 'memory_20250818', hi: true }, { k: 'docs', n: 'Files' });
      r.over += col(0, 'it works on files', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'view, create', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'str_replace, insert', 'violet', inA(lt, f(1, .6)));
      r.over += col(4, 'delete, rename', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    yourside: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'app', n: 'Your handler', hi: true }, { k: 'shelf', n: 'A folder per user' });
      r.over += col(0, 'runs on your side', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, '"lives in your application"', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'paths: /memories/...', 'plain', inA(lt, f(1, .35)));
      r.over += col(4, 'mapped to real storage', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    example: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, later = lt >= f(1, .45);
      var r = trio(lt, { k: 'model', n: later ? 'A later chat: view' : 'Claude: create' }, { k: 'app', n: 'Your handler' }, { k: 'docs', n: 'preferences.md', hi: true });
      r.over += col(0, '"Prefers to pay on the 1st."', 'plain', inA(lt, f(0, .75)));
      r.over += col(2, 'written to this user only', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'later: view first', 'violet', inA(lt, f(1, .65)));
      r.over += col(4, 'the note comes back', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    prompt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'The API' }, { k: 'form', n: 'The prompt', o: { lines: 3 }, hi: true }, { k: 'model', n: 'Claude' });
      r.over += col(0, 'two lines added for you', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'view memory before all else', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'expect a context reset', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    products: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cl = lt >= f(0, .45);
      var r = trio(lt, { k: 'docs', n: 'Past chats' }, { k: cl ? 'tool' : 'form', n: cl ? 'Search through tools' : 'Added automatically', o: { lines: 2 }, hi: true }, { k: 'model', n: cl ? 'Claude chat' : 'ChatGPT' });
      r.over += col(0, 'ChatGPT: added to the prompt', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'Claude: blank, then search', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'Willison: visible tools', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'know what enters the context', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    keepout: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A user' }, { k: 'gate', n: 'Never in memory', o: { state: 'closed' }, tone: 'danger', hi: true }, { k: 'docs', n: 'Saved notes' });
      r.over += col(0, 'card numbers, CVVs, PINs', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'passwords, keys, tokens', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'bank and routing numbers', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'balances, payment status', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    monday: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tue = lt >= f(0, .6);
      var r = trio(lt, { k: 'docs', n: tue ? 'Saved note: stale' : 'Saved Monday: $84.20', tone: tue ? 'danger' : null, hi: true }, { k: 'model', n: 'The agent' }, { k: 'tool', n: lt >= L[1] ? 'get_balance: live' : 'The real balance' });
      r.over += col(0, 'easy to miss', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'saved Monday, wrong Tuesday', 'danger', inA(lt, f(0, .75)));
      r.over += col(3, 'save stable facts', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(4, 'read live state by tool', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    filter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'funnel', n: 'remember()', hi: true }, { k: 'docs', n: 'Saved notes' });
      r.over += col(0, 'the model: usually refuses', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'add validation that strips', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'card-number shapes: refused', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, '"password": refused', 'mint', inA(lt, f(1, .5)));
      r.over += col(5, 'a crude regex: last line', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'One user' }, { k: 'shelf', n: 'Their notes only', hi: true }, { k: 'model', n: 'The prompt' });
      r.over += col(0, 'scope per user', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'cap each file or fact', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(2, 'expire unused facts', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'memory.py: 180 days', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'tool', n: 'Memory tools', hi: true }, { k: 'shelf', n: 'Your storage' });
      r.over += col(0, 'memory as tools, your side', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'stable facts only', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'live state through tools', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'no secrets', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(5, 'next: an attack surface', 'plain', inA(lt, f(1, .5)));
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
