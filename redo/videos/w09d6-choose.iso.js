/* House 3D frames for "Agent SDKs, the JVM, and how to choose" (w09d6-choose).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The agent SDKs as apps around a model, then the JVM choices, then the furnished flat again: you pick a flat by your own life (the list of what you must control), not by its photos. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two vendor SDKs', openai: 'OpenAI Agents SDK', claude: 'Claude Agent SDK', compare: 'Which suits what', adk: 'Google ADK', jvm: 'Four choices on the JVM', flat: 'Pick by your life', factors: 'Name the factors', reliable: 'Reliability is yours', moral: 'The moral' };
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
      var r = trio(lt, { k: 'app', n: 'OpenAI Agents SDK' }, { k: 'model', n: 'The model', hi: true }, { k: 'app', n: 'Claude Agent SDK' });
      r.over += col(0, 'both big vendors ship one', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(1, 'the names sound alike', 'sand', inA(lt, f(0, 0.95)));
      r.over += col(3, 'which fits which job?', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    openai: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Agent + tools' }, { k: 'app', n: 'OpenAI Agents SDK', hi: true }, { k: 'gate', n: 'Guardrails', o: { state: 'closed' } });
      r.over += col(0, 'a few building blocks', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'tools, handoffs, agents', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(2, 'a handoff: the whole chat', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'guardrails: run in parallel', 'plain', inA(lt, f(1, 0.55)));
      r.over += col(4, 'a check fails: run stops', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    claude: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude Code loop' }, { k: 'app', n: 'Claude Agent SDK', hi: true }, { k: 'tool', n: 'Files, edits, shell' });
      r.over += col(0, 'the loop of Claude Code', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'built-in tools + MCP', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, 'hooks, subagents, skills', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(3, 'a check before each tool', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    compare: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Claude Agent SDK: files' }, { k: 'scales', n: 'Which job?', hi: true }, { k: 'app', n: 'OpenAI SDK: light loop' });
      r.over += col(0, 'files and code: Claude SDK', 'plain', inA(lt, f(0, 0.35)));
      r.over += col(1, 'a light loop: OpenAI SDK', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(3, 'your own loop: client SDKs', 'mint', inA(lt, f(1, 0.7)));
      return r;
    },

    adk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model agents' }, { k: 'app', n: 'Google ADK', hi: true }, { k: 'trays', n: 'Five languages' });
      r.over += col(0, 'covers the most ground', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'sequential, loop, parallel', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, 'MCP tools, confirmations', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(3, 'Java and Kotlin too', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    jvm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Quarkus LangChain4j', hi: true }, { k: 'app', n: 'Koog or Spring AI' }, { k: 'ledger', n: 'Temporal Java workflow' });
      r.over += col(0, 'Quarkus, Kotlin, Temporal', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'interface = an AI service', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(2, 'Koog: Kotlin first', 'plain', inA(lt, f(1, 0.8)));
      r.over += col(3, 'Spring AI: a Spring shop', 'plain', inA(lt, f(2, 0.3)));
      r.over += col(4, 'your own loop in Temporal', 'violet', inA(lt, f(2, 0.85)));
      return r;
    },

    flat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'Photos of the flat', tone: 'sand' }, (lt >= f(1, 0) ? { k: 'signpost', n: 'What you must control', hi: true } : { k: 'signpost', n: 'Your own life', hi: true }), (lt >= f(1, 0) ? { k: 'trays', n: 'Frameworks' } : { k: 'trays', n: 'Flats to rent' }));
      r.over += col(0, 'not by the photos', 'sand', inA(lt, f(0, 0.35)));
      r.over += col(1, 'work, bike, a quiet street', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(3, 'life = what you control', 'violet', inA(lt, f(1, 0.5)));
      r.over += col(4, 'a flat = a framework', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    factors: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'signpost', n: 'Money + audit trail?', hi: true }, { k: 'ledger', n: 'Your loop in Temporal' }, { k: 'trays', n: 'The other cases' });
      r.over += col(0, 'which option fits?', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(1, 'your loop in Temporal', 'mint', inA(lt, f(1, 0.5)), 'check');
      r.over += col(2, 'learning: your own loop', 'plain', inA(lt, f(2, 0.2)));
      r.over += col(3, 'fixed steps: LangGraph', 'plain', inA(lt, f(2, 0.45)));
      r.over += col(4, 'files: Claude Agent SDK', 'plain', inA(lt, f(2, 0.7)));
      r.over += col(5, 'handoffs: OpenAI SDK', 'plain', inA(lt, f(2, 0.92)));
      return r;
    },

    reliable: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Durable execution' }, { k: 'gate', n: 'Approvals in code', hi: true, o: { state: 'closed' } }, { k: 'table', n: 'Evals', o: { rows: 3 } });
      r.over += col(0, 'a framework: reliable?', 'danger', inA(lt, f(0, 0.4)));
      r.over += col(1, 'not by itself', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, 'durability, approvals, evals', 'mint', inA(lt, f(1, 0.45)), 'check');
      r.over += col(3, 'log the exact prompts', 'violet', inA(lt, f(1, 0.9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Quarkus LangChain4j' }, { k: 'model', n: 'Your team', hi: true }, { k: 'ledger', n: 'Temporal' });
      r.over += col(0, 'least new work: Quarkus', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(1, 'durability: Temporal', 'mint', inA(lt, f(0, 0.8)), 'check');
      r.over += col(3, 'next: multi-agent setups', 'plain', inA(lt, f(1, 0.5)));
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
