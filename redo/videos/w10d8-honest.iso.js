/* House 3D frames for "Four rules for an honest AI page" (w10d8-honest).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The parcel of A chat UI: an honest tracking page says late, back to the sender, shows a photo and lets you cancel. Four rules, the notice, and the check that comes after the words. */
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Week 10: backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], mic: [G.mic, D.Mic], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'What makes a page honest?', parcel: 'An honest tracking page', uncertain: 'Rule 1: uncertainty in words', stop: 'Rule 2: let users stop', refuse: 'Rule 3: show refusals', sources: 'Rule 4: clickable sources', footer: 'A notice and a look for each end', catch: 'Words before the check', moral: 'Four rules' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'Your API', o: { units: 2 } }, { k: 'app', n: 'Chat page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'trust too much?', 'sand', inA(lt, f(0, .45)));
      r.over += col(1, 'too little?', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'or about right', 'mint', inA(lt, f(0, .68)));
      return r;
    },

    parcel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'container', n: 'Your parcel', o: { label: 'parcel' } }, { k: 'app', n: 'Tracking page', hi: true }, { k: 'person', n: 'You', o: { role: 'person', face: 'left' } });
      r.over += col(0, 'late, in plain words', 'plain', win(lt, f(0, .3), L[1]));
      r.over += col(1, 'back to the sender, calmly', 'plain', win(lt, f(0, .5), L[1]));
      r.over += col(2, 'a photo at your door', 'plain', win(lt, f(0, .75), L[1]));
      r.over += col(3, 'cancel', 'plain', win(lt, f(0, .92), L[1]));
      r.over += col(0, 'late = a weak answer', 'violet', inA(lt, f(1, .25)));
      r.over += col(1, 'back to sender = a refusal', 'violet', inA(lt, f(1, .5)));
      r.over += col(2, 'the photo = a source', 'violet', inA(lt, f(1, .72)));
      r.over += col(3, 'cancel = the stop button', 'violet', inA(lt, f(1, .92)));
      return r;
    },

    uncertain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Weak sources', tone: 'sand' }, { k: 'app', n: 'Chat page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'numeric confidence: risky', 'danger', inA(lt, f(0, .7)));
      r.over += col(1, '82% reads as a promise', 'danger', inA(lt, f(1, .35)));
      r.over += col(2, 'a plain warning, in words', 'mint', inA(lt, f(1, .75)), 'check');
      r.over += col(3, 'no raw score', 'mint', inA(lt, f(1, .92)));
      return r;
    },

    stop: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'right' } }, { k: 'app', n: 'Stop button', hi: true }, { k: 'model', n: 'The model', tone: lt >= L[1] ? 'mint' : 'plain' });
      r.over += col(0, 'a long wrong answer', 'danger', inA(lt, f(0, .5)));
      r.over += col(1, 'wastes time and money', 'danger', inA(lt, f(0, .85)));
      r.over += col(2, 'stop closes the connection', 'plain', inA(lt, f(1, .4)));
      r.over += col(3, 'the model stops, the bill too', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    refuse: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Not in the docs' }, { k: 'app', n: 'Chat page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .7), L[1]));
      r.over += col(0, '"The docs do not cover this."', 'mint', inA(lt, f(1, .2)));
      r.over += col(1, 'never an error', 'plain', inA(lt, f(1, .5)));
      r.over += col(2, 'never an empty bubble', 'plain', inA(lt, f(1, .7)));
      r.over += col(3, 'a refusal: a good answer', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    sources: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Cited chunks' }, { k: 'app', n: 'Chat page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'each source: an expander', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'it opens the exact text', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, 'only the cited chunks', 'mint', inA(lt, f(1, .4)), 'check');
      r.over += col(3, 'chip numbers match the text', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    footer: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Article 50' }, { k: 'app', n: 'Chat page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'notice: you chat with an AI', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'each ending: its own look', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'refusal: a calm note', 'mint', inA(lt, f(1, .45)));
      r.over += col(4, 'weak answer: a warning', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    catch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, end = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'The stream' }, { k: 'app', n: 'Chat page', hi: !end }, { k: 'form', n: end ? 'Done: weak = true' : 'The check', tone: end ? 'sand' : 'plain', hi: end });
      r.over += col(0, 'photo: after the drop-off', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'words: before any check', 'danger', inA(lt, f(0, .9)));
      r.over += col(2, 'citations: checked at the end', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'the page adds a warning', 'mint', inA(lt, f(1, .85)), 'check');
      r.over += col(5, 'must be checked? JSON endpoint', 'violet', inA(lt, f(2, .5)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Sources' }, { k: 'app', n: 'An honest page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'uncertainty, in words', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'users can stop', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'refusals, calmly', 'mint', inA(lt, f(0, .62)), 'check');
      r.over += col(3, 'sources one click away', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: feedback and traces', 'plain', inA(lt, f(1, .4)));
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
