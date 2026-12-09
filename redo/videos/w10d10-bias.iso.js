/* House 3D frames for "Why feedback misleads, and what to do with it" (w10d10-bias).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The restaurant again: a comment card that comes only with dessert. Six traps, the jump on the sixth day of the fake week read through coverage and a UI split, then feedback that picks traces and grows the eval set. */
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


  var BEAT = { ask: 'A better bot overnight?', traps: 'Six traps', evidence: 'Each trap has evidence', scary: 'Happy is not correct', jump: 'Read the other columns', reveal: 'What else changes?', dessert: 'A card only with dessert', fix: 'Fix the measurement', act: 'From signal to test case', moral: 'Coverage before the rate' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Users', o: { role: 'customer', face: 'right' } }, { k: 'app', n: 'Thumbs up: 100%', tone: 'mint', hi: true }, { k: 'ledger', n: 'Feedback log' });
      r.over += col(0, 'from 75% to 100% up', 'mint', inA(lt, f(0, .45)));
      r.over += col(1, 'in one day', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'a better bot overnight?', 'sand', inA(lt, f(0, .9)));
      return r;
    },

    traps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Raters', o: { role: 'customer', face: 'right' } }, { k: 'app', n: 'Thumbs', hi: true }, { k: 'ledger', n: 'Feedback log' });
      r.over += col(0, '1: few users rate', 'sand', inA(lt, f(1, .1)));
      r.over += col(1, '2: raters at the extremes', 'sand', inA(lt, f(1, .45)));
      r.over += col(2, '3: the button steers clicks', 'sand', inA(lt, f(1, .85)));
      r.over += col(3, '4: style beats correct', 'danger', inA(lt, f(2, .25)));
      r.over += col(4, '5: a chase for the rate', 'sand', inA(lt, f(2, .6)));
      r.over += col(5, '6: a rating stores the chat', 'sand', inA(lt, f(2, .88)));
      return r;
    },

    evidence: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Searcher', o: { role: 'person', face: 'right' } }, { k: 'podium', n: 'Top results', hi: lt < L[1] }, { k: 'model', n: lt >= f(1, .6) ? 'Agrees too much' : 'A model', tone: lt >= f(1, .6) ? 'danger' : 'plain', hi: lt >= L[1] });
      r.over += col(0, 'top results: more clicks', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'even when a lower one is better', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'thumbs as a reward signal', 'violet', inA(lt, f(1, .35)));
      r.over += col(3, 'a model that agrees too much', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    scary: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Hopeful user', o: { role: 'customer', face: 'right' } }, { k: 'app', n: 'Answer: no late fee', tone: 'danger', hi: lt < L[1] }, { k: 'form', n: 'Eval set', hi: lt >= L[1] });
      r.over += col(0, 'trap 4, on a bill-pay bot', 'sand', inA(lt, f(0, .25)));
      r.over += col(1, 'a thumbs up anyway', 'sand', inA(lt, f(0, .75)));
      r.over += col(2, 'happy is not correct', 'danger', inA(lt, f(1, .35)));
      r.over += col(3, 'the eval set checks it', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    jump: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Feedback log' }, { k: 'gauge', n: 'Thumbs up: 100%', o: { value: .95 } }, { k: 'gauge', n: 'Rated: 6%, 5%, 4%', o: { value: .05 }, tone: 'sand', hi: true });
      r.over += col(0, 'rated share: falls', 'danger', inA(lt, f(0, .6)));
      r.over += col(1, 'copies: about the same', 'plain', inA(lt, f(1, .2)));
      r.over += col(2, 'rephrases: about the same', 'plain', inA(lt, f(1, .4)));
      r.over += col(3, 'Make a guess', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    reveal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= L[2];
      var B = [{ label: 'before', p: .51, t: '51%' }, { label: 'from that day', p: .96, t: '96%' }];
      var r = bars(lt, { n: 'Ratings', rows: 3 }, two ? B : B.slice(0, lt >= L[1] ? 1 : 0), 'thumbs up', lt >= L[1]);
      r.over += col(0, 'new page: thumbs after a copy', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'before: 115 ratings', 'plain', inA(lt, f(1, .5)));
      r.over += col(2, '18% with a copy', 'plain', inA(lt, f(1, .7)));
      r.over += col(3, 'from that day: 23 ratings', 'plain', inA(lt, f(2, .3)));
      r.over += col(4, 'all with a copy', 'danger', inA(lt, f(2, .55)));
      return r;
    },

    dessert: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'Dessert = a copy' : 'Diner with dessert', o: { role: 'customer', face: 'right' }, tone: map ? 'violet' : 'plain' }, { k: 'form', n: map ? 'Card = thumbs' : 'Comment card', tone: map ? 'violet' : 'plain', hi: true }, { k: 'block', n: map ? 'Same food, same answers' : 'The kitchen', o: { label: 'kitchen' } });
      r.over += col(0, 'cards only with dessert', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'the cards look great', 'sand', inA(lt, f(0, .9)));
      r.over += col(2, 'only the raters change', 'violet', inA(lt, f(1, .9)));
      r.over += col(4, 'selection bias', 'danger', inA(lt, f(2, .35)));
      r.over += col(5, 'raters differ from the rest', 'plain', inA(lt, f(2, .85)));
      return r;
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Thumbs on every answer', dx: -30, hi: lt < f(0, .6) }, { k: 'gauge', n: 'Coverage + rate', o: { value: .6 }, hi: lt >= f(0, .6) && lt < L[1] }, { k: 'ledger', n: 'Span tags', dx: 24, hi: lt >= L[1] });
      r.over += col(0, 'fix the measurement', 'violet', inA(lt, f(0, .15)));
      r.over += col(1, 'thumbs on every answer', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'coverage next to the rate', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'compare within one version', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(4, 'tag spans: app version', 'mint', inA(lt, f(1, .6)), 'check');
      return r;
    },

    act: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Signals + trace ID' }, { k: 'lens', n: 'Error analysis', hi: lt < L[1] }, { k: 'form', n: 'New test case', hi: lt >= L[1] });
      r.over += col(0, 'every signal: a trace ID', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'the worst traces', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'plus a few with no rating', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'a real failure: a test case', 'mint', inA(lt, f(1, .25)), 'check');
      r.over += col(4, 'a user edit: a pair', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'the winner must be correct', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Feedback' }, { k: 'lens', n: 'Traces to read' }, { k: 'form', n: 'The eval set decides', hi: true });
      r.over += col(0, 'coverage before the rate', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'feedback picks the traces', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'the eval set decides', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(4, 'next: Review', 'plain', inA(lt, f(1, .4)));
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
