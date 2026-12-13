/* House 3D frames for "Same idea, three wire formats" (w08d1-wire).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Tool calling: your code as an app, each provider as a model, the call as a form and the result as a receipt. One transfer sent through three banks maps to one round trip in three wire formats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; rails sit on that centre line. The notes of a scene form two columns at the
  // same distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: col(k) goes left for
  // k < SPL[scene] (the first line of the scene), right for the rest.
  // CENX: scenes with a hub between a mirror pair keep the hub on the centre line (symfit fits only y there).
  window.CENX = { pickup: -112, banks: -112, claude: -112, openai: -112, ollama: -112, string: -112, details: -112, fails: -112, guard: -112, moral: -112 };
  window.CEN = { pickup: [-112, 79], banks: [-112, 76], claude: [-112, 91], openai: [-112, 106], ollama: [-112, 106], string: [-112, 106], details: [-112, 106], local: [-187, 61], fails: [-112, 91], guard: [-112, 67], moral: [-112, 121] };
  var CX = 0, CY = 11, NS = '';
  var NL = { pickup: [190, 148, -63], banks: [190, 141, -62], claude: [190, 172, -63], openai: [190, 172, -63], ollama: [190, 172, -63], string: [190, 172, -63], details: [190, 172, -63], local: [190, 171, -91], fails: [190, 172, -63], guard: [190, 148, -57], moral: [190, 172, -63] };
  var SPL = {pickup: 3,  banks: 3,  claude: 2,  openai: 3,  ollama: 3,  string: 4,  details: 3,  local: 2,  fails: 2,  guard: 1,  moral: 5};
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Three providers, one idea', banks: 'One transfer, three banks', claude: 'Claude', openai: 'OpenAI', ollama: 'Ollama', string: 'Detail one: a string', details: 'Details two to four', local: 'Local models miss calls', fails: 'Three common failures', guard: 'Keep small models small', moral: 'The moral' };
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
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { var sp = SPL[NS] || 0, m = NL[NS] || [190, 150], R = k >= sp; return { x: CX + (R ? m[0] : -m[0]), y: m[1] + 30 * (R ? k - sp : k) }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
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
  // ax 'U' runs the chart base down-right, for a falling series; the default 'V' runs it up-right.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: true, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your code', hi: true }, { k: 'model', n: 'Ollama: tests' }, { k: 'model', n: 'OpenAI: backup' });
      r.over += col(0, 'so far: only Claude', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'free local model for tests', 'mint', inA(lt, f(0, .65)));
      r.over += col(3, 'same idea everywhere', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'wire format: the JSON shape', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    banks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'Schema, call, result' : 'One transfer', o: { lines: 3 }, hi: true }, { k: 'ledger', n: map ? 'Three wire formats' : 'Three bank forms' }, { k: 'app', n: map ? 'Three providers' : 'Three banks' });
      r.over += col(0, 'amount, account, reference', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'different boxes per bank', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'facts = schema, call, result', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'forms = wire formats', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    claude: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude', hi: true }, { k: 'form', n: 'tool_use block', o: { lines: 2 } }, { k: 'receipt', n: 'tool_result' });
      r.over += col(0, 'schema: input_schema', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'call: a tool_use block', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'result: tool_result', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'key: tool_use_id', 'mint', inA(lt, f(0, .95)));
      return r;
    },

    openai: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'OpenAI', hi: true }, { k: 'form', n: 'function_call item', o: { lines: 2 } }, { k: 'receipt', n: 'function_call_output' });
      r.over += col(0, 'the Responses API', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'schema: parameters', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'call: function_call', 'violet', inA(lt, f(0, .9)));
      r.over += col(3, 'result: function_call_output', 'violet', inA(lt, f(1, .45)));
      r.over += col(4, 'key: call_id', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    ollama: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Ollama', hi: true }, { k: 'form', n: 'message.tool_calls', o: { lines: 2 } }, { k: 'receipt', n: 'role: "tool"' });
      r.over += col(0, 'its own native API', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'schema: function.parameters', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'calls: message.tool_calls', 'violet', inA(lt, f(0, .9)));
      r.over += col(3, 'result: role "tool"', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    string: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ol = lt >= L[1];
      var r = trio(lt, { k: 'model', n: ol ? 'Ollama' : 'OpenAI' }, { k: 'form', n: ol ? 'arguments: an object' : 'arguments: a string', o: { lines: 2 }, tone: ol ? 'mint' : 'sand', hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'four details catch people', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'OpenAI: a JSON string', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'parse it: json.loads', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'Ollama: already an object', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    details: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your code' }, { k: 'form', n: 'Outputs + reasoning', o: { lines: 3 }, hi: true }, { k: 'model', n: 'OpenAI' });
      r.over += col(0, 'GPT-6.1 Terra: the Responses API', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'reasoning items: send back', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'items += resp.output', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'Ollama: one message each', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'tool_name set', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .55) ? 0 : (lt < f(2, .3) ? 1 : 2);
      var B = [{ label: 'better 7B to 8B', p: .85, t: '80 to 90%' }, { label: 'one model', p: .3, t: 'about 30%' }];
      var r = bars(lt, { n: '20 requests per model', rows: 4 }, B.slice(0, n), n ? 'valid calls, approximate' : '', lt < f(1, .5), 'U');
      r.over += col(0, 'ollama show: tools listed?', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'a 16 GB laptop', 'plain', inA(lt, f(1, .35)));
      return r;
    },

    fails: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A small model' }, { k: 'form', n: 'Its output', o: { lines: 3 }, tone: 'danger', hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'three common failures', 'plain', inA(lt, f(0, .1)));
      r.over += col(1, 'JSON inside the text', 'danger', inA(lt, f(0, .35)));
      r.over += col(2, 'keys with new names', 'danger', inA(lt, f(0, .65)));
      r.over += col(3, 'wrong values: wrong city', 'danger', inA(lt, f(0, .9)));
      return r;
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: '3 to 5 tools' }, { k: 'model', n: 'A small model' }, { k: 'lens', n: 'Check every call', hi: true, dx: 30 });
      r.over += col(0, 'small models: 3 to 5 tools', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'check what comes back', 'mint', inA(lt, f(0, .8)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Three providers' }, { k: 'form', n: 'One round trip', o: { lines: 2 }, hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'the same round trip', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'only the wire shape changes', 'violet', inA(lt, f(0, .35)));
      r.over += col(2, 'OpenAI: a string', 'plain', inA(lt, f(0, .6)));
      r.over += col(3, 'Ollama: role "tool"', 'plain', inA(lt, f(0, .85)));
      r.over += col(5, 'next: Writing good tools', 'plain', inA(lt, f(1, .5)));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
