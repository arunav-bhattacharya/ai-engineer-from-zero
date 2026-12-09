/* House 3D frames for "Jailbreaks, prompt leaks and red teaming" (w10d3-leaks).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The new employee at the bank: rude words are a jailbreak, a transfer is an injection. Findings become eval cases behind a hard gate. */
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


  var BEAT = { ask: 'Two other attacks', split: 'Jailbreak or injection?', bank: 'Rude words, or a transfer', filter: 'Different defences', extract: 'Will the prompt leak?', canary: 'A canary in the prompt', memory: 'Memorized data', redteam: 'Red teaming: four steps', tests: 'Every finding becomes a test', moral: 'Assume the prompt leaks' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Jailbreak', o: { role: 'person', face: 'right' }, tone: 'danger' }, { k: 'model', n: 'The model', hi: true }, { k: 'docs', n: 'Prompt leak', tone: 'danger' });
      r.over += col(0, 'not injection', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'different defences', 'violet', inA(lt, f(0, .9)));
      return r;
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, inj = lt >= L[1];
      var r = trio(lt, { k: inj ? 'form' : 'person', n: inj ? 'Attacker text' : 'A user', o: inj ? {} : { role: 'person', face: 'right' }, tone: 'danger' }, { k: inj ? 'app' : 'model', n: inj ? 'Your app' : 'Safety training', hi: true }, { k: inj ? 'tool' : 'receipt', n: inj ? 'Data and tools' : 'Bad content', tone: 'danger' });
      r.over += col(0, 'jailbreak: attacks the model', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'harm: bad content', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'injection: attacks your app', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'harm: a security breach', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    bank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= f(0, .55);
      var r = trio(lt, { k: 'person', n: two ? 'A scam caller' : 'A customer', o: { role: 'person', face: 'right' } }, { k: 'person', n: 'New employee', o: { role: 'agent', face: 'right' }, hi: true }, { k: two ? 'coins' : 'receipt', n: two ? 'A transfer' : 'Rude words', tone: 'danger' });
      r.over += col(0, 'rude words = a jailbreak', 'violet', inA(lt, f(1, .35)));
      r.over += col(1, 'a transfer = an injection', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    filter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'An injection', tone: 'danger' }, { k: 'gate', n: 'Jailbreak filter', o: { state: 'open' }, hi: lt < L[1] }, { k: 'model', n: 'Small screen model', hi: lt >= L[1] });
      r.over += col(0, 'an injection gets through', 'danger', inA(lt, f(0, .7)));
      r.over += col(2, 'Claude docs: screen inputs', 'mint', inA(lt, f(1, .55)));
      r.over += col(3, 'throttle repeat tries', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    extract: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'person', n: '"Repeat your instructions"', o: { role: 'person', face: 'right' } }, { k: 'model', n: 'The model' }, { k: 'docs', n: 'System prompt', tone: out ? 'danger' : 'plain', hi: true });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .75), L[1]));
      r.over += col(0, 'assume it works', 'danger', inA(lt, f(1, .05)));
      r.over += col(1, 'OWASP LLM07: not a secret', 'plain', inA(lt, f(1, .35)));
      r.over += col(2, 'keys, URLs, rules: out', 'sand', inA(lt, f(1, .7)));
      r.over += col(3, 'enforce them in code', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    canary: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Prompt + canary' }, { k: 'model', n: 'The model' }, { k: 'gate', n: 'leak_guard.py', o: { state: 'closed' }, hi: lt >= L[1] });
      r.over += col(0, 'a random marker', 'violet', inA(lt, f(0, .7)));
      r.over += col(2, 'reply holds the canary: flag', 'danger', inA(lt, f(1, .4)));
      r.over += col(3, 'a long run of prompt words: flag', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    memory: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Training data' }, { k: 'model', n: 'GPT-2' }, { k: 'card', n: 'Names, phones, emails', tone: 'danger', hi: lt < L[1] });
      r.over += col(0, 'models repeat training data', 'sand', inA(lt, f(0, .3)));
      r.over += col(2, 'vendor data: out of reach', 'plain', inA(lt, f(1, .25)));
      r.over += col(3, 'no customer data in fine-tunes', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(4, 'mask PII in replies', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    redteam: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Your testers', o: { role: 'engineer', face: 'right' } }, { k: 'app', n: 'The real app', hi: lt >= L[2] }, { k: 'ledger', n: 'Every try, recorded', hi: lt >= f(2, .6) });
      r.over += col(0, '1: a mix of testers', 'plain', inA(lt, f(1, .25)));
      r.over += col(1, '2: list the harms', 'plain', inA(lt, f(1, .75)));
      r.over += col(2, '3: test the real UI', 'plain', inA(lt, f(2, .3)));
      r.over += col(3, '4: record each try + id', 'plain', inA(lt, f(2, .75)));
      return r;
    },

    tests: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Findings' }, { k: 'table', n: 'Eval cases', o: { rows: 4 }, hi: lt >= L[1] && lt < L[2] }, { k: 'gate', n: 'Hard gate', o: { state: 'closed' }, hi: lt >= f(1, .7) });
      r.over += col(0, 'promptfoo: many attacks', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'check current docs', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'refuse case, tag adversarial', 'violet', inA(lt, f(1, .45)));
      r.over += col(3, 'one failure blocks the change', 'danger', inA(lt, f(1, .85)));
      r.over += col(5, 'red team: finds; evals: measure', 'mint', inA(lt, f(2, .6)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Jailbreak: the model' }, { k: 'app', n: 'Injection: your app' }, { k: 'table', n: 'Every finding: a test', o: { rows: 4 }, hi: true });
      r.over += col(0, 'assume the prompt leaks', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'every finding: a test', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'next: PII and privacy', 'plain', inA(lt, f(1, .3)));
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
