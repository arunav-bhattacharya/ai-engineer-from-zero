/* House 3D frames for "Masking, truncation, and the Luhn check by hand" (w10d4-luhn).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The receipt of PII and privacy: last four digits on the receipt, no full number in the records. Luhn by hand on the classic example, and bars for false positives. */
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
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'Two words, mixed up', two: 'Masking and truncation', receipt: 'The receipt and the records', display: 'What a screen may show', store: 'What a store may keep', luhn: 'The Luhn check', hand: 'Luhn by hand', blind: 'The blind spot', job: 'One job: cut false positives', moral: 'Hide, remove, check' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'A card number' }, { k: 'receipt', n: 'Masking' }, { k: 'ledger', n: 'Truncation' });
      r.over += col(0, 'two words, mixed up', 'sand', inA(lt, f(0, .55)));
      r.over += col(1, 'it matters in an audit', 'danger', inA(lt, f(0, .9)));
      return r;
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, t = f(0, .62);
      var r = trio(lt, { k: 'card', n: 'The full number' }, { k: 'receipt', n: 'Masking', hi: lt < t }, { k: 'ledger', n: 'Truncation', hi: lt >= t });
      r.over += col(0, 'masking: hides on screen', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'the full number still exists', 'sand', inA(lt, f(0, .5)));
      r.over += col(2, 'truncation: removes, for good', 'violet', inA(lt, f(0, .85)));
      return r;
    },

    receipt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The shop', o: { role: 'person', face: 'right' } }, { k: 'receipt', n: 'Card ending 1111', hi: lt < L[1] }, { k: 'ledger', n: 'Shop records', hi: lt >= L[1] });
      r.over += col(0, 'receipt: last four only', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'masking = display', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'records: no full number', 'plain', inA(lt, f(1, .5)));
      r.over += col(4, 'truncation = storage', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    display: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: '411111******1111' }, { k: 'app', n: 'Support screen', hi: lt >= L[2] }, { k: 'receipt', n: 'Brand + last four', tone: 'mint' });
      r.over += col(0, 'PCI DSS 3.4.1', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'at most: BIN + last 4', 'plain', inA(lt, f(0, .8)));
      r.over += col(2, 'BIN: first 6 or 8 digits', 'plain', inA(lt, f(1, .35)));
      r.over += col(3, '"first six": not always right', 'danger', inA(lt, f(1, .85)));
      r.over += col(5, 'support: brand, last 4, an id', 'mint', inA(lt, f(2, .6)), 'check');
      return r;
    },

    store: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: '16 digits' }, { k: 'ledger', n: 'Two cut copies', tone: lt >= L[1] && lt < L[2] ? 'danger' : 'plain', hi: lt >= L[1] && lt < L[2] }, { k: 'app', n: 'Prompts, logs, traces', hi: lt >= L[2] });
      r.over += col(0, 'FAQ 1091: remove 4 or more', 'plain', inA(lt, f(0, .55)));
      r.over += col(1, 'keep: first 8 + any 4', 'plain', inA(lt, f(0, .85)));
      r.over += col(2, 'first 8 + last 4', 'sand', inA(lt, f(1, .5)));
      r.over += col(3, 'first 6 + digits 9 to 12', 'sand', inA(lt, f(1, .72)));
      r.over += col(4, 'together: all 16', 'danger', inA(lt, f(1, .92)));
      r.over += col(5, '[CARD ending 1111] only', 'mint', inA(lt, f(2, .7)), 'check');
      return r;
    },

    luhn: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Order 7302 1184 ...' }, { k: 'gate', n: 'Regex + Luhn', o: { state: 'open' }, hi: true }, { k: 'card', n: 'Card numbers' });
      r.over += col(0, 'a checksum in the card', 'violet', inA(lt, f(0, .8)));
      r.over += col(1, '1: start at the right', 'plain', inA(lt, f(1, .12)));
      r.over += col(2, '2: double every second', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, '3: over 9? subtract 9', 'plain', inA(lt, f(1, .5)));
      r.over += col(4, '4: add all the digits', 'plain', inA(lt, f(1, .68)));
      r.over += col(5, '5: a multiple of 10? pass', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    hand: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, typo = lt >= L[2];
      var r = trio(lt, { k: 'card', n: typo ? '79927393713' : '79927398713' }, { k: 'app', n: 'luhn_ok' }, { k: 'receipt', n: typo ? 'False: 69' : 'True: 70', tone: lt >= f(1, .5) ? (typo ? 'danger' : 'mint') : 'plain', hi: lt >= f(1, .5) });
      r.over += col(0, 'from the right: 3 1 7 8 9 3 7 2 9 9 7', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'doubled: 2, 7, 6, 4, 9', 'violet', inA(lt, f(0, .85)));
      r.over += col(2, 'row total: 70, so it passes', 'mint', inA(lt, f(1, .5)), 'check');
      r.over += col(4, 'typo: 8 becomes 3', 'sand', inA(lt, f(2, .3)));
      r.over += col(5, 'total 69: it fails', 'danger', inA(lt, f(2, .8)));
      return r;
    },

    blind: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'card', n: '4111111111009711' }, { k: 'app', n: 'luhn_ok', hi: out }, { k: 'card', n: '4111111111090711' });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'swap 0 and 9: both pass', 'danger', inA(lt, f(1, .4)));
      r.over += col(1, 'for typos, not attacks', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    job: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .35) ? 1 : 2;
      var B = [{ label: 'regex alone', p: 1, t: 'all' }, { label: 'regex + Luhn', p: .1, t: '1 in 10' }];
      var r = bars(lt, { n: 'Order numbers', rows: 3 }, B.slice(0, n), 'masked by mistake', lt >= f(0, .35));
      r.over += col(0, 'one job: cut false positives', 'mint', inA(lt, f(0, .2)));
      r.over += col(1, 'a pass: no proof of a card', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Masking: hides' }, { k: 'ledger', n: 'Truncation: removes' }, { k: 'gate', n: 'Luhn: typos only', o: { state: 'open' }, hi: true });
      r.over += col(0, 'masking hides digits', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'truncation removes them', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'Luhn: not security', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'next: what providers keep', 'plain', inA(lt, f(1, .4)));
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
