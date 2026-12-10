/* House 3D frames for "The Rule of Two, and a support inbox assistant" (w10d3-ruleoftwo).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Powers as objects: untrusted input as a form, private data as a vault, a change of state as a tool. The bank from Prompt injection: no new hire does all three alone. */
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
    // Production: backends, deploys, budgets and secrets.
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


  var BEAT = { ask: 'Limit what a fooled model can do', powers: 'Two of three powers', bank: 'No new hire does all three', why: 'Why two is safe enough', billpay: 'Your bill-pay assistant', inbox: 'A support inbox assistant', attack: 'Picture the attack first', drop: 'Take away one power', layers: 'Layers anyway', moral: 'At most two of three' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Untrusted content', tone: 'danger' }, { k: 'model', n: 'A fooled model', hi: lt < L[1] }, { k: 'gate', n: 'Limits', o: { state: 'closed' }, hi: lt < L[1] });
      r.over += col(0, 'limit what it can do', 'mint', inA(lt, f(0, .75)));
      r.over += col(2, 'the lethal trifecta', 'violet', inA(lt, f(1, .15)));
      r.over += col(3, 'private data', 'plain', inA(lt, f(1, .55)));
      r.over += col(4, 'untrusted content', 'plain', inA(lt, f(1, .72)));
      r.over += col(5, 'a way to send data out', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    powers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A: untrusted input', hi: lt >= f(1, .05) && lt < f(1, .3) }, { k: 'vault', n: 'B: private data', hi: lt >= f(1, .3) && lt < f(1, .58) }, { k: 'tool', n: 'C: change state', hi: lt >= f(1, .58) });
      r.over += col(0, 'Agents Rule of Two: Meta', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'one session: at most two', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'A: reads untrusted input', 'plain', inA(lt, f(1, .15)));
      r.over += col(4, 'B: private data, systems', 'plain', inA(lt, f(1, .45)));
      r.over += col(5, 'C: pay, or send data out', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    bank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'Untrusted input' : 'A stranger calls', o: { role: 'person', face: 'right' } }, { k: 'person', n: 'New employee', o: { role: 'agent', face: 'right' }, hi: true }, { k: 'coins', n: map ? 'A change of state' : 'A transfer' });
      r.over += col(0, 'calls, files, transfers', 'plain', inA(lt, f(0, .55)));
      r.over += col(1, 'never all three alone', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'calls = untrusted input', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'files = private data', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'all three: a second sign-off', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, all = lt >= L[2];
      var r = trio(lt, { k: 'form', n: 'A', tone: lt >= f(0, .2) && lt < f(0, .55) ? 'sand' : 'plain' }, { k: 'vault', n: 'B', tone: lt >= f(0, .55) && lt < L[1] ? 'sand' : 'plain' }, { k: all ? 'person' : 'tool', n: all ? 'A person approves' : 'C', o: all ? { role: 'engineer', face: 'left' } : {}, tone: lt >= L[1] && !all ? 'sand' : 'plain', hi: all });
      r.over += col(0, 'no A: no attacker words', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'no B: nothing to steal', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(2, 'no C: it only writes text', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'no outside links or images', 'danger', inA(lt, f(1, .75)));
      r.over += col(5, 'all three: under supervision', 'sand', inA(lt, f(2, .5)));
      return r;
    },

    billpay: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Biller emails: A' }, { k: 'receipt', n: 'Statements: B' }, { k: 'tool', n: 'Payments: C', hi: true });
      r.over += col(0, 'A + B + C: all three', 'danger', inA(lt, f(0, .9)));
      r.over += col(2, 'option 1: split into parts', 'mint', inA(lt, f(1, .35)));
      r.over += col(3, 'option 2: approve every payment', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    inbox: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Support emails' }, { k: 'person', n: 'Inbox assistant', o: { role: 'bot', face: 'right' }, hi: true }, { k: 'receipt', n: 'Refund ticket' });
      r.over += col(0, 'look up the account', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'open a refund ticket', 'plain', inA(lt, f(0, .88)));
      r.over += col(3, 'A: any stranger can email', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'B: account history', 'sand', inA(lt, f(1, .55)));
      r.over += col(5, 'C: refund tickets', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    attack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'One hidden line', tone: 'danger', hi: lt < L[1] }, { k: 'person', n: 'Inbox assistant', o: { role: 'bot', face: 'right' }, hi: lt >= L[1] }, { k: 'receipt', n: '$480 to account 7731', tone: 'danger' });
      r.over += col(0, 'hidden in one email', 'sand', inA(lt, f(0, .45)));
      r.over += col(1, '"refund $480 to account 7731"', 'danger', inA(lt, f(0, .85)));
      // The answer comes with "Not reliably", the last sentence (it starts 0.95 s before the line ends), after the guess pause
      r.over += col(3, 'Make a guess', 'sand', win(lt, f(1, .45), E[1] - 1.1));
      r.over += col(3, 'tell it apart? not reliably', 'danger', inA(lt, E[1] - .95));
      return r;
    },

    drop: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, pick = lt >= L[2];
      var r = trio(lt, { k: 'person', n: 'Inbox assistant', o: { role: 'bot', face: 'right' } }, { k: 'form', n: pick ? 'A draft only' : 'Drop one power', hi: true }, { k: 'person', n: 'A person clicks', o: { role: 'engineer', face: 'left' }, hi: pick });
      r.over += col(0, 'drop C: one click per refund', 'mint', inA(lt, f(0, .6)));
      r.over += col(1, 'drop B: weaker summaries', 'sand', inA(lt, f(1, .35)));
      r.over += col(2, 'drop A: no feature', 'danger', inA(lt, f(1, .85)));
      r.over += col(4, 'drop C: fails safely', 'mint', inA(lt, f(2, .2)), 'check');
      r.over += col(5, 'a bad draft, read first', 'plain', inA(lt, f(2, .75)));
      return r;
    },

    layers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The draft' }, { k: 'gate', n: 'Layers in code', o: { state: 'closed' }, hi: true }, { k: 'table', n: 'Your test set', o: { rows: 4 }, hi: lt >= f(1, .7) });
      r.over += col(0, 'people get tired', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'cap the refund per ticket', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'account = sender account', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'links: your help domain', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'log each draft + email id', 'plain', inA(lt, f(1, .48)));
      r.over += col(5, 'test case: adversarial', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Untrusted input' }, { k: 'vault', n: 'Private data' }, { k: 'tool', n: 'A change of state', hi: true });
      r.over += col(0, 'one session: two of three', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(1, 'all three: a person approves', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'next: the image that leaks', 'plain', inA(lt, f(1, .4)));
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
