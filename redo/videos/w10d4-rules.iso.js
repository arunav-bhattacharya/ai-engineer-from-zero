/* House 3D frames for "What providers keep, PCI's AI guidance and the EU AI Act" (w10d4-rules).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The receipt again: your drawer follows your rules, the bank keeps its own records. Provider retention, PCI guidance as reported, and the EU AI Act in order. */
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


  var BEAT = { ask: 'What the provider keeps', claude: 'The Claude API', bank: 'Every provider differs', pci: 'PCI guidance, as reported', trifecta: 'The trifecta again', eu: 'The EU AI Act: two roles', dates: 'Duties, in order', risk: 'High-risk?', moral: 'Know the rules' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'Masked copies' }, { k: 'app', n: 'Your app' }, { k: 'server', n: 'The provider', o: { units: 2 }, hi: true });
      r.over += col(0, 'your copies: masked', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(1, 'the provider: what stays?', 'sand', inA(lt, f(0, .9)));
      return r;
    },

    claude: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your prompts' }, { k: 'server', n: 'Claude API', o: { units: 2 } }, { k: 'vault', n: 'What stays', hi: true });
      r.over += col(0, 'by default: not kept', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(1, 'some models: 30 days', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'flagged: up to 2 years', 'danger', inA(lt, f(1, .35)));
      r.over += col(3, 'even under ZDR', 'danger', inA(lt, f(1, .55)));
      r.over += col(4, 'Batch, Files API: no ZDR', 'sand', inA(lt, f(1, .9)));
      r.over += col(5, 'no training without permission', 'mint', inA(lt, f(2, .6)), 'check');
      return r;
    },

    bank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'receipt', n: 'Your drawer' }, { k: 'person', n: 'You', o: { role: 'person', face: 'right' } }, { k: 'vault', n: lt >= L[1] ? 'Each provider' : 'The bank records', hi: true });
      r.over += col(0, 'your rules, their records', 'violet', inA(lt, f(0, .7)));
      // The guess pill stays through the guess pause; it is gone when "No." starts, 5.4 s into the line
      r.over += col(2, 'Make a guess', 'sand', win(lt, f(1, .1), L[1] + 5.0));
      r.over += col(2, 'OpenAI: its own fine print', 'plain', inA(lt, f(1, .45)));
      r.over += col(3, 'abuse logs: up to 30 days', 'sand', inA(lt, f(1, .75)));
      r.over += col(4, 'read it for every provider', 'mint', inA(lt, f(1, .95)), 'check');
      return r;
    },

    pci: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'An agent', o: { role: 'bot', face: 'right' } }, { k: 'gate', n: 'Controls outside the AI', o: { state: 'closed' }, hi: true }, { k: 'card', n: 'Cleartext card data' });
      r.over += col(0, 'as reported', 'sand', inA(lt, f(0, .85)));
      r.over += col(1, 'cleartext: a human approves', 'plain', inA(lt, f(1, .3)));
      r.over += col(2, 'least agency', 'plain', inA(lt, f(1, .7)));
      r.over += col(3, 'no trifecta in one system', 'plain', inA(lt, f(2, .2)));
      r.over += col(4, 'no credentials, logs too', 'plain', inA(lt, f(2, .55)));
      r.over += col(5, 'contracts: no training', 'plain', inA(lt, f(2, .9)));
      return r;
    },

    trifecta: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, on = lt >= L[1];
      var r = trio(lt, { k: 'vault', n: 'Sensitive data', tone: on ? 'danger' : 'plain' }, { k: 'globe', n: 'Outside communication', tone: on ? 'danger' : 'plain' }, { k: 'form', n: 'Untrusted input', tone: on ? 'danger' : 'plain' });
      r.over += col(0, 'advisory', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'PCI DSS still comes first', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'the lethal trifecta', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    eu: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Provider: builds it', o: { role: 'engineer', face: 'right' }, hi: lt >= f(1, .2) && lt < f(1, .55) }, { k: 'app', n: 'The AI system' }, { k: 'person', n: 'Deployer: uses it', o: { role: 'person', face: 'left' }, hi: lt >= f(1, .55) && lt < f(1, .75) });
      r.over += col(0, 'any AI used in the EU', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'wherever its maker sits', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'your own chatbot: its provider', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    dates: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Feb 2025', hi: lt < L[1] }, { k: 'person', n: 'Aug 2026', o: { role: 'bot', face: 'right' }, hi: lt >= L[1] && lt < L[2] }, { k: 'scales', n: 'Dec 2027', hi: lt >= L[2] });
      r.over += col(0, 'some practices: banned', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'AI literacy for staff', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, 'say: you chat with an AI', 'violet', inA(lt, f(1, .25)));
      r.over += col(3, 'mark AI output, where feasible', 'plain', inA(lt, f(1, .75)));
      r.over += col(4, 'high-risk: strict rules', 'danger', inA(lt, f(2, .45)));
      r.over += col(5, 'such as credit scores', 'plain', inA(lt, f(2, .85)));
      return r;
    },

    risk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'app', n: 'Bill-pay FAQ bot', tone: out ? 'mint' : 'plain' }, { k: 'scales', n: 'High-risk?', hi: true }, { k: 'person', n: 'Who gets credit', o: { role: 'customer', face: 'left' }, tone: out ? 'danger' : 'plain' });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'FAQ bot: not high-risk', 'mint', inA(lt, f(1, .05)), 'check');
      r.over += col(1, 'credit decisions: high-risk', 'danger', inA(lt, f(1, .3)));
      r.over += col(2, 'was Aug 2026: Digital Omnibus', 'sand', inA(lt, f(1, .75)));
      r.over += col(4, 'not legal advice', 'plain', inA(lt, f(2, .45)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'What each keeps', o: { units: 2 } }, { k: 'docs', n: 'PCI: card data' }, { k: 'docs', n: 'EU AI Act', hi: true });
      r.over += col(0, 'know what each provider keeps', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'PCI for card data', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(2, 'EU AI Act for AI in the EU', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(4, 'next: Cost control', 'plain', inA(lt, f(1, .4)));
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
