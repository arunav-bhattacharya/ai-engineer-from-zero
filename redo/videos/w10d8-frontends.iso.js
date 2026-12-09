/* House 3D frames for "Streamlit, plain HTML, Gradio or Chainlit" (w10d8-frontends).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The parcel again: one courier, three screens. Four front ends over the same SSE API, picked by who reads the page. */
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


  var BEAT = { ask: 'The right page?', parcel: 'One courier, three screens', html: 'Plain HTML and JavaScript', gradio: 'Gradio', chainlit: 'Chainlit', streamlit: 'Streamlit', pick: 'Pick by the reader', contract: 'The event contract', moral: 'One stream, many pages' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'Your API', o: { units: 2 } }, { k: 'app', n: 'Streamlit page', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'Python, about 100 lines', 'mint', inA(lt, f(0, .6)));
      r.over += col(1, 'right for customers?', 'sand', inA(lt, f(0, .92)));
      return r;
    },

    parcel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: 'The courier', o: { role: 'agent', face: 'right' } }, { k: 'container', n: map ? 'Updates = events' : 'Same updates', o: { label: 'parcel' }, tone: map ? 'violet' : 'plain', hi: true }, { k: 'app', n: map ? 'Screen = a front end' : 'Web, app or text', tone: map ? 'violet' : 'plain' });
      r.over += col(0, 'a web page', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'a phone app', 'plain', inA(lt, f(0, .38)));
      r.over += col(2, 'a text message', 'plain', inA(lt, f(0, .5)));
      r.over += col(4, 'swap a screen, same courier', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    html: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'SSE API', o: { units: 2 } }, { k: 'app', n: 'Plain HTML + JS', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'full control, no extra server', 'mint', inA(lt, f(0, .6)));
      r.over += col(1, 'EventSource: no POST body', 'danger', inA(lt, f(1, .35)));
      r.over += col(2, 'fetch + AbortController', 'plain', inA(lt, f(1, .85)));
      r.over += col(3, 'stop, sources, feedback: yours', 'sand', inA(lt, f(2, .6)));
      return r;
    },

    gradio: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'SSE API', o: { units: 2 } }, { k: 'app', n: 'Gradio chat', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'a stop button by default', 'mint', inA(lt, f(0, .55)));
      r.over += col(1, 'manual flagging: thumbs', 'mint', inA(lt, f(0, .9)));
      r.over += col(2, 'a tool step as a thought', 'plain', inA(lt, f(1, .4)));
      r.over += col(3, 'suits quick demos', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    chainlit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'server', n: 'SSE API', o: { units: 2 } }, { k: 'app', n: 'Chainlit', tone: out ? 'danger' : 'plain', hi: true }, { k: 'docs', n: out ? 'Archived repository' : 'Its repository', tone: out ? 'danger' : 'plain' });
      r.over += col(0, 'chat, with tool steps', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'Make a guess', 'sand', win(lt, f(0, .75), L[1]));
      r.over += col(1, 'the team: no longer runs it', 'danger', inA(lt, f(1, .3)));
      r.over += col(2, 'the repository: archived', 'danger', inA(lt, f(1, .6)));
      r.over += col(3, 'no new work on it', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    streamlit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'One Python file' }, { k: 'app', n: 'Streamlit', hi: true }, { k: 'table', n: 'AppTest' });
      r.over += col(0, 'chat elements, a stop mode', 'mint', inA(lt, f(0, .5)));
      r.over += col(1, 'AppTest: no browser', 'mint', inA(lt, f(0, .9)));
      r.over += col(2, 'every click: a full rerun', 'sand', inA(lt, f(1, .45)));
      r.over += col(3, 'care with state', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'SSE API', o: { units: 2 } }, { k: 'app', n: 'Which front end?' }, { k: 'signpost', n: 'Demo or customers', hi: true });
      r.over += col(0, 'internal or demo: Streamlit, Gradio', 'mint', inA(lt, f(0, .7)));
      r.over += col(1, 'customers: a plain web page', 'mint', inA(lt, f(1, .5)));
      r.over += col(2, 'full control: design, access', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    contract: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'SSE API', o: { units: 2 } }, { k: 'form', n: 'The event contract', hi: true }, { k: 'app', n: 'Any page' });
      r.over += col(0, 'start, status, sources', 'plain', inA(lt, f(0, .65)));
      r.over += col(1, 'token, done or error', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, 'the contract: the interface', 'violet', inA(lt, f(1, .4)));
      r.over += col(3, 'the page: replaceable', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'One event stream', o: { units: 2 }, hi: true }, { k: 'app', n: 'Demo: Streamlit, Gradio' }, { k: 'app', n: 'Customers: plain web' });
      r.over += col(0, 'demo: Streamlit or Gradio', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'customers: a plain web page', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'one event stream under all', 'mint', inA(lt, f(0, .92)), 'check');
      r.over += col(4, 'next: CI/CD', 'plain', inA(lt, f(1, .4)));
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
