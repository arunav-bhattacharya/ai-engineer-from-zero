/* House 3D frames for "Controls that hold, and the image that leaks data" (w10d3-image).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The bank of Prompt injection: a course makes scams harder, a limit and a sign-off hold. The image trick as model, app and an orange attacker server. */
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


  var BEAT = { ask: 'Which controls hold?', seven: 'Seven mitigations', predict: 'Code holds when the model is fooled', bank: 'A course, or a limit?', gate: 'The tool gate', cases: 'Real products', image: 'The image trick', allow: 'One outside domain?', slashes: 'Two slashes', moral: 'Trust the layers in code' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Untrusted content', tone: 'danger' }, { k: 'model', n: 'A fooled model' }, { k: 'gate', n: 'Which controls hold?', o: { state: 'closed' }, tone: 'sand', hi: true });
      r.over += col(0, 'no single control holds', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'stack several layers', 'mint', inA(lt, f(0, .9)));
      return r;
    },

    seven: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Your app' }, { k: 'docs', n: 'OWASP: seven mitigations', hi: true }, { k: 'gate', n: 'Layers', o: { state: 'open' } });
      var M = [['1: constrain in the prompt', 0, .35], ['2: check formats in code', 0, .6], ['3: filter in and out', 0, .88], ['4: least privilege', 1, .2], ['5: human approval', 1, .45], ['6: label untrusted content', 1, .7], ['7: adversarial tests', 1, .92]];
      M.forEach(function (m, k) { if (k < 6) r.over += col(k, m[0], 'plain', inA(lt, f(m[1], m[2]))); });
      r.over += col(6, M[6][0], 'plain', inA(lt, f(1, .92)));
      return r;
    },

    predict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'A fooled model' }, { k: 'app', n: 'Plain code', hi: out }, { k: 'gate', n: 'Still holds', o: { state: 'closed' }, tone: out ? 'mint' : 'plain' });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, '2: format checks', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(1, '4: least privilege', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(2, '5: human approval', 'mint', inA(lt, f(1, .4)), 'check');
      r.over += col(4, '1, 3, 6: harder, not safe', 'sand', inA(lt, f(1, .7)));
      return r;
    },

    bank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'System prompt' : 'Training course', o: { role: 'teacher', face: 'right' } }, { k: 'person', n: 'New employee', o: { role: 'agent', face: 'right' } }, { k: 'gate', n: map ? 'Rules in code' : 'Limit + sign-off', o: { state: 'closed' }, hi: true });
      r.over += col(0, 'a course: calls get harder', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'a limit holds anyway', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'course = the system prompt', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'limit, sign-off = code', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    gate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'gate', n: 'tool_gate.py', o: { state: 'closed' }, hi: true }, { k: 'tool', n: 'pay_bill' });
      r.over += col(0, 'each route: only its tools', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'FAQ route: no payments', 'danger', inA(lt, f(0, .85)));
      r.over += col(2, 'a known payee, under a limit', 'plain', inA(lt, f(1, .2)));
      r.over += col(3, 'a person approves each payment', 'mint', inA(lt, f(1, .5)), 'check');
      r.over += col(4, 'links: your help domain only', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    cases: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? 0 : (lt < L[2] ? 1 : 2);
      var A = [['Public web form', 'form'], ['One email', 'form'], ['Attack text', 'docs']][k];
      var r = trio(lt, { k: A[1], n: A[0], tone: 'danger' }, { k: 'person', n: ['Agent builders', 'Superhuman AI', 'A payment agent'][k], o: { role: 'bot', face: 'right' }, hi: true }, { k: k === 2 ? 'coins' : 'globe', n: ['Data gets out', 'Emails to an attacker', '$5,000 payment'][k], tone: 'danger' });
      r.over += col(0, 'label untrusted input', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(1, 'allow only your own domains', 'mint', inA(lt, f(1, .8)), 'check');
      r.over += col(2, 'a person approves, in code', 'mint', inA(lt, f(2, .85)), 'check');
      return r;
    },

    image: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, s2 = lt >= L[1], s3 = lt >= f(1, .45);
      var r = trio(lt, { k: 'model', n: 'Writes an image', hi: !s2 }, { k: 'app', n: 'The chat app loads it', hi: s2 && !s3 }, { k: 'server', n: 'Attacker server', o: { units: 2, mat: 'orange' }, tone: 'danger', hi: s3 });
      r.over += col(0, 'image URL: evil.example/p?d=4242', 'danger', inA(lt, f(0, .55)));
      r.over += col(2, '1: the model writes it', 'plain', inA(lt, f(0, .4)));
      r.over += col(3, '2: the app loads it', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, '3: the server logs it', 'plain', inA(lt, f(1, .6)));
      r.over += col(5, 'nobody clicks', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    allow: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'Writes an image' }, { k: 'gate', n: 'Allowlist: one domain', o: { state: 'open' }, hi: !out }, { k: 'globe', n: out ? 'forms.google.com' : 'One outside domain', tone: out ? 'danger' : 'plain', hi: out });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'not always', 'danger', inA(lt, f(1, .05)));
      r.over += col(1, 'anyone can make a form', 'danger', inA(lt, f(1, .5)));
      r.over += col(2, 'only domains you control', 'mint', inA(lt, f(1, .88)), 'check');
      return r;
    },

    slashes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The reply' }, { k: 'gate', n: 'filter_output', o: { state: 'closed' }, hi: true }, { k: 'app', n: 'The chat app' });
      r.over += col(0, 'outside your help domain: gone', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(1, '//evil.example/p: gone too', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'a browser fills in https', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'a real leak used //', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A fooled model' }, { k: 'gate', n: 'Layers in code', o: { state: 'closed' }, hi: true }, { k: 'tool', n: 'pay_bill' });
      r.over += col(0, 'least privilege', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'limits', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(2, 'human approval', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'own domains only', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: jailbreaks and leaks', 'plain', inA(lt, f(1, .4)));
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
