/* House 3D frames for "How many cases, and an honest set" (w07d3-size).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Building a test set: testset.jsonl as a table, test accounts as cards, and the bill-pay bot. Error bars are Odds bars (the margin as the caption). The holdout is a closed gate on a second table. CORE-Bench is a podium. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How many cases?', bars: 'Error bars', eugene: 'A worked case', formula: 'Why 4x only halves it', twenty: 'Twenty cases', holdout: 'Tuned by accident', howto: 'The holdout', accounts: 'Keep it current', core: 'Test the test set', lint: 'lint_testset.py', moral: 'The moral' };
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' for a falling series (the interval chart); the rising ones keep the default V row.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: true, axis: ax, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .4) ? 0 : lt < L[1] ? 1 : 2;
      var B = [{ label: 'to start', p: .5, t: '20 to 50' }, { label: 'in CI', p: 1, t: '100+' }];
      var r = bars(lt, { n: 'testset.jsonl', rows: 4, icon: 'file' }, B.slice(0, n), n ? 'cases' : '', false);
      r.over += col(0, 'start small, then grow', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'Anthropic: 20 to 50 tasks', 'plain', inA(lt, f(0, .5)), 'file');
      r.over += col(2, 'early changes: big effects', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'CI: a test run on each change', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'grows to 100 cases or more', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    bars: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'A small set', o: { rows: 3, cols: 1 } }, { k: 'dice', n: 'Measured rate', o: { value: 4 } }, { k: 'scales', n: 'True rate: somewhere', o: { tilt: 0 }, hi: true });
      r.over += col(0, 'small sets: wide error bars', 'sand', inA(lt, f(0, .1)));
      r.over += col(1, 'confidence interval', 'violet', inA(lt, f(0, .3)));
      r.over += col(2, 'where the true rate lies', 'plain', inA(lt, f(0, .5)));
      r.over += col(3, '95%: right 95 times in 100', 'plain', inA(lt, f(0, .85)));
      r.over += col(5, 'margin: half its width', 'violet', inA(lt, f(1, .3)));
      r.over += col(6, 'truth, either side of you', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    eugene: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .55) ? 0 : lt < L[1] ? 1 : 2;
      var B = [{ label: 'interval', p: .54, t: '0.6% to 5.4%' }, { label: 'target', p: .5, t: 'under 5%' }];
      var r = bars(lt, { n: '200 samples', rows: 5 }, B.slice(0, n), n ? 'example: 3% defects' : '', lt >= L[1], 'U');
      r.over += col(0, 'Eugene Yan: a worked case', 'plain', inA(lt, f(0, .15)), 'file');
      r.over += col(1, '200 samples, 3% defects', 'violet', inA(lt, f(0, .35)));
      r.over += col(2, '95%: 0.6% to 5.4%', 'violet', inA(lt, f(0, .8)));
      r.over += col(4, 'the range crosses 5%', 'danger', inA(lt, f(1, .3)));
      r.over += col(5, 'no claim: under 5%', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    formula: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Cases x 4', o: { rows: 4, cols: 1 }, hi: lt >= L[1] }, { k: 'tool', n: 'The square root', hi: lt < L[1] }, { k: 'scales', n: 'Margin / 2', o: { tilt: 0 } });
      r.over += col(0, 'margin ≈ 2 × √(r(1−r) ÷ n)', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'r: the rate, n: the cases', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'n sits under a square root', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, '4x the cases: half the margin', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    twenty: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .2) ? 0 : 2;
      var B = [{ label: 'low end', p: .62, t: '~62%' }, { label: 'high end', p: .98, t: '~98%' }];
      var r = bars(lt, { n: '20 cases', rows: 4 }, B.slice(0, n), n ? 'example: 80% ± 18 points' : '', lt < L[1]);
      r.over += col(0, '20 cases, 16 pass: 80%', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'margin: about 0.18', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, '18 points either way', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, '80% vs 90%: no telling', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    holdout: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Prompt tweaks' }, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 }, hi: lt < L[1] }, { k: 'form', n: 'The practice exam', hi: lt >= L[1] });
      r.over += col(0, 'error bars: noise only', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'not a set tuned by accident', 'sand', inA(lt, f(0, .45)));
      r.over += col(2, 'tweak until every case passes', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'the prompt fits those cases', 'danger', inA(lt, f(1, .3)));
      r.over += col(5, 'a memorized practice exam', 'danger', inA(lt, f(1, .6)));
      r.over += col(6, 'a holdout catches this', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    howto: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, gap = lt >= L[1];
      var r = trio(lt, { k: 'table', n: 'Main set: 4/5', o: { rows: 4, cols: 2 } }, { k: 'gate', n: 'Before a release', o: { state: gap ? 'closed' : 'open' }, hi: true }, { k: 'table', n: 'holdout.jsonl: 1/5', icon: 'file', o: { rows: 2, cols: 2 } });
      r.over += col(0, 'a fifth: holdout.jsonl', 'violet', inA(lt, f(0, .2)), 'file');
      r.over += col(1, 'rarely look at it', 'plain', inA(lt, f(0, .4)));
      r.over += col(2, 'run it before a release', 'plain', inA(lt, f(0, .65)));
      r.over += col(3, 'compare the two pass rates', 'plain', inA(lt, f(0, .9)));
      r.over += col(5, 'gap: fixes help studied cases', 'danger', inA(lt, f(1, .4)));
      return r;
    },

    accounts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'receipt', n: map ? 'A user bug report' : 'A new bug', tone: 'danger', o: { lines: 3 } }, { k: 'card', n: map ? 'A new case' : 'A new account', o: { last4: '9087', mat: 'orange' }, hi: true },
        { k: 'docs', n: map ? 'A changed doc' : 'A changed rule' });
      r.over += col(0, 'a new bug: a new account', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'a changed rule: same release', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'each reported bug: a case', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'doc change: update its cases', 'mint', inA(lt, f(1, .65)), 'check');
      r.over += col(5, 'in the same pull request', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    core: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .8) ? 0 : lt < f(1, .6) ? 1 : 2;
      var B = [{ label: 'before', p: .42, t: '42%' }, { label: 'after fixes', p: .95, t: '95%' }];
      var r = bars(lt, { n: 'CORE-Bench', rows: 4 }, B.slice(0, n), n ? 'one model, one test' : '', lt >= L[1] && lt < f(1, .6));
      r.over += col(0, 'test the test set too', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'CORE-Bench: tests AI agents', 'plain', inA(lt, f(0, .55)));
      r.over += col(3, 'grader bugs fixed', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'a less strict setup', 'sand', inA(lt, f(1, .5)));
      r.over += col(5, 'score: 42% to 95%', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    lint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 } }, { k: 'tool', n: 'lint_testset.py', icon: 'file', hi: true }, { k: 'docs', n: 'Acme docs' });
      r.over += col(0, 'runs before the bot runs', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'linter: checks simple mistakes', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'a missing heading', 'danger', inA(lt, f(1, .35)));
      r.over += col(4, 'a fact not in its source', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: '20 to 50 cases', o: { rows: 4, cols: 2 }, hi: true }, { k: 'gate', n: 'A holdout', o: { state: 'closed' } }, { k: 'tool', n: 'lint_testset.py', icon: 'file' });
      r.over += col(0, 'start with 20 to 50', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'read the error bars', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'keep a holdout', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(3, 'keep the set current', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(4, 'test the test set', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(6, 'next: Code checks', 'plain', inA(lt, f(1, .4)));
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
