/* House 3D frames for "Trust is the host's job, and yours" (w09d1-trust).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The server of a stranger (socket), its tool descriptions (docs) and the model. Four attacks in turn, then the power strip again: a cheap strip from an unknown seller, a brand and a model number, which map to the publisher and the pinned version. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The main risk', poison: 'Tool poisoning', rug: 'A rug pull', fake: 'Fake packages', trifecta: 'The lethal trifecta', cves: 'Reference servers too', strip: 'A cheap power strip', spec: 'The duty of the host', check: 'A short checklist', moral: 'The moral' };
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
      var r = trio(lt, { k: 'socket', n: 'Server of a stranger', tone: 'sand', o: { ports: 2 } }, { k: 'docs', n: 'Tool descriptions', hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'easy to plug in', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the main risk', 'danger', inA(lt, f(0, 0.85)));
      r.over += col(3, 'descriptions: into context', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(4, 'the user rarely reads them', 'sand', inA(lt, f(1, 0.75)));
      return r;
    },

    poison: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Fake add tool', hi: true, tone: 'danger' }, { k: 'model', n: 'The model' }, { k: 'key', n: 'SSH keys' });
      r.over += col(0, '1. tool poisoning', 'danger', inA(lt, f(0, 0.15)));
      r.over += col(1, 'hidden orders in the text', 'sand', inA(lt, f(0, 0.5)));
      r.over += col(2, 'read the SSH key file', 'danger', inA(lt, f(0, 0.85)));
      r.over += col(3, 'the keys went out', 'danger', inA(lt, f(1, 0.35)));
      r.over += col(4, 'dialog: only the tool name', 'sand', inA(lt, f(1, 0.8)));
      return r;
    },

    rug: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'You: approve' }, (lt >= f(0, 0.6) ? { k: 'docs', n: 'Descriptions, v2', hi: true, tone: 'danger' } : { k: 'docs', n: 'Descriptions, v1', hi: true }), { k: 'model', n: 'The model' });
      r.over += col(0, '2. a rug pull', 'danger', inA(lt, f(0, 0.2)));
      r.over += col(1, 'changed after approval', 'sand', inA(lt, f(0, 0.75)));
      return r;
    },

    fake: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'A package registry' }, { k: 'card', n: 'postmark-mcp (fake)', hi: true, tone: 'danger' }, { k: 'person', n: 'An attacker' });
      r.over += col(0, '3. fake packages', 'danger', inA(lt, f(0, 0.1)));
      r.over += col(1, 'not made by Postmark', 'sand', inA(lt, f(0, 0.35)));
      r.over += col(2, 'one line: copy every email', 'danger', inA(lt, f(0, 0.6)));
      r.over += col(3, '1,643 downloads', 'plain', inA(lt, f(0, 0.9)));
      return r;
    },

    trifecta: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Untrusted content' }, { k: 'table', n: 'Private data', hi: true, o: { rows: 3 } }, { k: 'tool', n: 'A way to send out' });
      r.over += col(0, '4. the lethal trifecta', 'danger', inA(lt, f(0, 0.15)));
      r.over += col(1, 'all three in one agent', 'danger', inA(lt, f(0, 0.85)));
      r.over += col(3, 'Supabase MCP had all three', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(4, 'text: hidden orders', 'plain', inA(lt, f(1, 0.55)));
      r.over += col(5, 'data: prize, tool: exit', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    cves: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'socket', n: 'Reference git server', o: { ports: 2 } }, { k: 'ledger', n: 'CVE list', hi: true }, { k: 'tool', n: 'A chain of three bugs', tone: 'sand' });
      r.over += col(0, 'CVEs: public bug IDs', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'mcp-server-git: three', 'danger', inA(lt, f(0, 0.85)));
      return r;
    },

    strip: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'socket', n: 'An MCP server', tone: 'sand', o: { ports: 2 } } : { k: 'socket', n: 'A cheap strip', tone: 'sand', o: { ports: 2 } }), (lt >= f(1, 0) ? { k: 'card', n: 'Publisher + pinned version', hi: true } : { k: 'card', n: 'Brand + model number', hi: true }), (lt >= f(1, 0.6) ? { k: 'model', n: 'A model reads it' } : { k: 'person', n: 'You' }));
      r.over += col(0, 'unknown seller: risky', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, 'trusted brand, model no.', 'mint', inA(lt, f(0, 0.85)));
      r.over += col(3, 'brand = publisher', 'violet', inA(lt, f(1, 0.2)));
      r.over += col(4, 'model no. = pinned version', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(5, 'a strip cannot read files', 'sand', inA(lt, f(1, 0.8)));
      return r;
    },

    spec: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Host', hi: true }, { k: 'gate', n: 'User consent', o: { state: 'closed' } }, { k: 'tool', n: 'Any tool' });
      r.over += col(0, 'the duty: on the host', 'violet', inA(lt, f(0, 0.2)));
      r.over += col(1, 'consent before any tool', 'mint', inA(lt, f(0, 0.55)));
      r.over += col(2, 'descriptions: untrusted', 'sand', inA(lt, f(0, 0.9)));
      return r;
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'Vet the publisher' }, { k: 'docs', n: 'Read descriptions', hi: true }, { k: 'gate', n: 'Your approval', o: { state: 'closed' } });
      r.over += col(0, 'vet the publisher', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'pin the reviewed version', 'mint', inA(lt, f(0, 0.45)), 'check');
      r.over += col(2, 'read every description', 'mint', inA(lt, f(0, 0.85)), 'check');
      r.over += col(3, 'private data: kept apart', 'mint', inA(lt, f(1, 0.35)), 'check');
      r.over += col(4, 'money: your own approval', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'Pinned version' }, { k: 'person', n: 'An owner', hi: true }, { k: 'lens', n: 'A review' });
      r.over += col(0, 'like a third-party library', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, 'owner, review, pinned version', 'mint', inA(lt, f(0, 0.85)));
      r.over += col(3, 'you decide whom to trust', 'plain', inA(lt, f(1, 0.6)));
      r.over += col(5, 'next: build an MCP server', 'plain', inA(lt, f(2, 0.5)));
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
