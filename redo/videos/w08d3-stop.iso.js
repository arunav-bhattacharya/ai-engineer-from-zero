/* House 3D frames for "Every way a loop can stop" (w08d3-stop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of The agent loop: your code as an app, the model as a model, tools as a tool. The status field of a payment maps to the stop reason; a signpost shows the branch for each value. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Why did the model stop?', status: 'A payment status field', two: 'end_turn and tool_use', maxtok: 'max_tokens: a cut-off', refusal: 'refusal', pause: 'pause_turn', openai: 'OpenAI: no more calls', ollama: 'Ollama: finish_reason', warn: 'Add a step limit', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'signpost', n: 'stop_reason', hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'why the model stopped', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'a small state machine', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'tool_use: keep going', 'mint', inA(lt, f(1, .6)));
      return r;
    },

    status: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'A reply' : 'A payment' }, { k: 'signpost', n: map ? 'stop_reason' : 'status', hi: true }, { k: 'app', n: map ? 'A branch of the loop' : 'An action' });
      r.over += col(0, 'settled, pending', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'failed, returned', 'plain', inA(lt, f(0, .4)));
      r.over += col(2, 'each value, its own action', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, 'status = stop reason', 'violet', inA(lt, f(1, .35)));
      r.over += col(5, 'action = a branch', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tu = lt >= f(0, .5);
      var r = trio(lt, { k: 'model', n: tu ? 'tool_use' : 'end_turn' }, { k: 'app', n: 'Your loop', hi: true }, tu ? { k: 'tool', n: 'Run the tools' } : { k: 'receipt', n: 'Return the text', tone: 'mint' });
      r.over += col(0, 'end_turn: return the text', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'tool_use: run, then loop', 'violet', inA(lt, f(0, .65)));
      return r;
    },

    maxtok: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'form', n: 'A cut-off reply', o: { lines: 1 }, tone: 'danger', hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'max_tokens: one reply cap', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'stopped in the middle', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'thinking counts toward it', 'sand', inA(lt, f(1, .2)));
      r.over += col(4, 'a cut-off before any text', 'danger', inA(lt, f(1, .5)));
      r.over += col(5, 'a failure, not an answer', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    refusal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'refusal' }, { k: 'gate', n: 'No resend loop', o: { state: 'closed' }, hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'the model declined', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'no same request again', 'danger', inA(lt, f(0, .8)));
      return r;
    },

    pause: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'Server-side tools' }, { k: 'model', n: 'pause_turn', hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'the server loop hit its cap', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'web search, run by Anthropic', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'send it all back', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'with the paused reply', 'mint', inA(lt, f(1, .7)), 'check');
      return r;
    },

    openai: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'OpenAI' }, { k: 'form', n: 'No function_call items', o: { lines: 2 }, hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'a simpler signal', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'no calls: the final one', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'end 1: a final-output tool', 'violet', inA(lt, f(1, .55)));
      r.over += col(4, 'end 2: a reply, no tool calls', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    ollama: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Ollama' }, { k: 'signpost', n: 'finish_reason', hi: true }, { k: 'app', n: 'agent_loop_local.py' });
      r.over += col(0, 'no tool_calls: the end', 'mint', inA(lt, f(0, .2)));
      r.over += col(1, 'stop: an answer', 'mint', inA(lt, f(0, .65)));
      r.over += col(2, 'length: a cut-off', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'length: a failure', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    warn: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'The Ollama example', dx: -30 }, { k: 'app', n: 'Your copy', hi: true }, { k: 'gate', n: 'A step limit', o: { state: 'closed' }, tone: 'mint' });
      r.over += col(0, 'no step limit at all', 'danger', inA(lt, f(0, .4)));
      r.over += col(1, 'add one when you copy it', 'mint', inA(lt, f(0, .85)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'signpost', n: 'stop_reason', hi: true }, { k: 'app', n: 'Your loop' });
      r.over += col(0, 'tool_use: loop', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'end_turn: return', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'max_tokens, refusal: fail', 'danger', inA(lt, f(0, .65)));
      r.over += col(3, 'pause_turn: send it back', 'violet', inA(lt, f(0, .9)));
      r.over += col(5, 'next: guards and cost', 'plain', inA(lt, f(1, .5)));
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
