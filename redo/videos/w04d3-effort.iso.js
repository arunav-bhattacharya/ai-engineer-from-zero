/* House 3D frames for "Effort is the dial now" (w04d3-effort).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is an analyst: a quick glance for a routine ticket, a full investigation for a disputed charge. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Tokens you never see', think: 'Models that think on their own', pay: 'What it costs', analyst: 'An analyst', levels: 'Five levels',
    signal: 'A signal, not a budget', jobs: 'Three jobs', test: 'Test before you settle', cache: 'One effort per job', moral: 'The moral' };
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };

  // the question -(U)-> the model; the model -(V)-> the visible answer, and -(U)-> the hidden thinking
  var T = { q: G.docs(-252, -14), llm: G.model(-112, 56), ans: G.receipt(28, -14), think: G.ledger(28, 126) };
  function reply(o) {
    var q = D.Connect(T.q, T.llm, {}), a = D.Connect(T.llm, T.ans, {}), h = D.Connect(T.llm, T.think, { variant: 'dashed' });
    var ents = D.Docs({ x: T.q.x, y: T.q.y, highlight: o.hiQ }) + D.Model({ x: T.llm.x, y: T.llm.y, glow: true, mat: o.mat || 'blue', highlight: o.hiLlm }) +
      D.Receipt({ x: T.ans.x, y: T.ans.y, lines: o.ansLines == null ? 1 : o.ansLines, total: o.total || '$790.00', highlight: o.hiAns }) +
      fade(D.Ledger({ x: T.think.x, y: T.think.y, rows: o.rows || 9, highlight: o.hiThink }), o.thinkA == null ? 1 : o.thinkA);
    var over = name(T.q, 'The bill question', 'file') + name(T.llm, 'The model') + name(T.ans, 'Visible answer', 'file') +
      fade(name(T.think, o.thinkName || 'Thinking tokens', 'file'), o.thinkA == null ? 1 : o.thinkA);
    return { q: q, a: a, h: h, links: q.svg + a.svg + fade(h.svg, o.thinkA == null ? 1 : o.thinkA), ents: ents, over: over };
  }
  // the analyst: a routine ticket -(U)-> the analyst <-(V)- a disputed charge; a gauge for the depth of the look
  var An = { routine: G.docs(-252, -14), disputed: G.docs(-252, 126), analyst: G.person(-112, 56), gauge: G.gauge(56, -28) };
  // the request -(U)-> the model; an effort gauge stands apart
  var Rq = { req: G.form(-252, -14), llm: G.model(-112, 56), gauge: G.gauge(56, -28) };
  var LEVELS = ['low', 'medium', 'high', 'xhigh', 'max'], LV = [.1, .3, .55, .78, .97];
  // three jobs, three effort gauges along U
  var J = [G.gauge(-210, -35), G.gauge(-70, 35), G.gauge(70, 105)];
  // a test: low and medium side by side, with their token piles
  var Ts = { low: G.table(-252, -14, 4, 2), med: G.table(-56, -14, 4, 2), lowC: G.coins(-252, 112), medC: G.coins(-56, 112) };
  // the config -(U)-> your code -(V)-> the model
  var Cf = { cfg: G.form(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, show = lt >= L[1];
      var c = reply({ hiQ: lt < f(0, .4), hiLlm: lt >= f(0, .4) && lt < L[1], thinkA: show ? .35 : 0, rows: 9, thinkName: '?', hiAns: show });
      var over = c.over + rail('A newer model, no extra words', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'the reply takes longer', 'sand', inA(lt, f(0, .7)));
      over += pill(COL(2).x, COL(2).y, 'output tokens: far more', 'danger', inA(lt, f(1, .45)));
      over += pill(COL(3).x, COL(3).y, 'than the answer holds', 'danger', inA(lt, f(1, .7)));
      over += rail('Where did those tokens go? Pause, and make a guess.', 'violet', inA(lt, L[2] + .2));
      var pk = loop(c.q.pts, lt, .3, 99, 1.2, 'req') + loop(c.a.pts, lt, 2.2, 99, 1.4, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    think: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = reply({ hiThink: lt < L[1], hiLlm: lt >= L[1], llmName: 'A reasoning model' });
      var over = c.over + rail('A reasoning model: think first, then answer', 'ink', inA(lt, f(0, .45)));
      over += pill(COL(0).x, COL(0).y, 'current Claude models', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(1).x, COL(1).y, 'OpenAI: GPT-6 models', 'violet', inA(lt, f(1, .35)));
      over += pill(COL(2).x, COL(2).y, 'your local Qwen', 'violet', inA(lt, f(1, .7)));
      over += pill(COL(4).x, COL(4).y, 'thinking={"type": "adaptive"}', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(5).x, COL(5).y, 'adaptive: per request', 'plain', inA(lt, f(2, .35)));
      over += pill(COL(6).x, COL(6).y, 'Opus 5.5: always on', 'plain', inA(lt, f(2, .75)));
      var pk = loop(c.q.pts, lt, .2, 99, 1.2, 'req') + loop(c.h.pts, lt, .9, 99, 1.4, 'mine') + loop(c.a.pts, lt, 2.4, 99, 1.4, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    pay: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cap = lt >= f(1, .55) && lt < L[2] + 2.5;
      var c = reply({ hiThink: lt < L[1], ansLines: cap ? 0 : 1, total: cap ? 'none' : '$790.00', hiAns: cap, mat: cap ? 'orange' : 'blue' });
      var over = c.over + pill(COL(0).x, COL(0).y, 'you pay for every one', 'danger', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, 'even when hidden', 'danger', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y, 'max_tokens: thinking + answer', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'small cap: no text at all', 'danger', inA(lt, f(1, .6)));
      over += pill(COL(6).x, COL(6).y, 'stop_reason: "max_tokens"', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(7).x, COL(7).y, 'raise the cap, or lower effort', 'mint', inA(lt, f(2, .55)), 'check');
      var pk = loop(c.q.pts, lt, .2, 99, 1.2, 'req') + loop(c.h.pts, lt, .9, 99, 1.4, 'mine') + (cap ? '' : loop(c.a.pts, lt, 2.4, 99, 1.4, 'msg', false, 'rect'));
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },

    analyst: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, deep = lt >= L[1] && lt < L[3], map = lt >= L[3];
      var r = D.Connect(An.routine, An.analyst, {}), d = D.Connect(An.disputed, An.analyst, {});
      var ents = D.Docs({ x: An.routine.x, y: An.routine.y, count: 1, highlight: lt < L[1] }) + fade(D.Docs({ x: An.disputed.x, y: An.disputed.y, count: 5, highlight: deep }), inA(lt, L[1])) +
        D.Person({ x: An.analyst.x, y: An.analyst.y, role: 'engineer', face: 'right', highlight: map }) +
        D.Gauge({ x: An.gauge.x, y: An.gauge.y, value: deep ? .9 : lt >= L[3] ? .55 : .15, highlight: !map });
      var over = name(An.routine, 'A routine ticket', 'file') + fade(name(An.disputed, 'A disputed charge', 'file'), inA(lt, L[1])) + name(An.analyst, 'The analyst', 'user') +
        name(An.gauge, 'Depth of the look');
      over += pill(COL(1).x, COL(1).y, 'a quick glance', 'plain', inA(lt, f(0, .6)) * (map ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'a full investigation', 'sand', inA(lt, f(1, .6)) * (map ? 0 : 1));
      over += pill(COL(4).x, COL(4).y, 'per type of task, not mood', 'violet', inA(lt, L[2] + .3) * (map ? 0 : 1));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3] + .1));
      over += pill(COL(1).x, COL(1).y, 'the analyst = the model', 'violet', inA(lt, f(3, .25)));
      over += pill(COL(2).x, COL(2).y, 'the depth = effort', 'violet', inA(lt, f(3, .55)));
      over += pill(COL(3).x, COL(3).y, 'effort: how hard to work', 'mint', inA(lt, f(3, .8)), 'check');
      var pk = loop(r.pts, lt, .3, L[1], 1.3, 'req') + (lt >= L[1] ? loop(d.pts, lt, L[1] + .3, 99, 1.3, 'poison') : '');
      return { links: r.svg + fade(d.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    levels: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var at = [L[0] + 1.6, f(0, .6), L[1] + .2, f(1, .35), f(1, .75)], k = 0;
      at.forEach(function (t, i) { if (lt >= t) k = i; });
      if (lt >= L[2]) k = 2; if (lt >= L[3]) k = 1;
      var p = D.Connect(Rq.req, Rq.llm, {});
      var ents = D.Form({ x: Rq.req.x, y: Rq.req.y, title: 'Request', rows: [{ label: 'effort: ' + LEVELS[k] }], mat: 'purple', highlight: true }) +
        D.Model({ x: Rq.llm.x, y: Rq.llm.y, glow: true }) + D.Gauge({ x: Rq.gauge.x, y: Rq.gauge.y, value: LV[k], highlight: true });
      var over = name(Rq.req, 'output_config', 'file') + name(Rq.llm, 'The model') + name(Rq.gauge, 'Effort: ' + LEVELS[k]);
      ['low: labels, high volume', 'medium: balanced, agents', 'high: complex reasoning', 'xhigh: tasks over 30 min', 'max: the deepest'].forEach(function (t, i) {
        over += pill(COL(i).x, COL(i).y, t, 'violet', inA(lt, at[i]));
      });
      over += pill(COL(6).x, COL(6).y, 'default: high, or medium', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(7).x, COL(7).y, 'GPT-6.1 Sol: low to max', 'plain', inA(lt, L[3] + .3), 'file');
      var pk = loop(p.pts, lt, .3, 99, 1.3, 'mine');
      return { links: p.svg, ents: ents, packets: pk, over: over };
    },

    signal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, old = lt >= L[2], low = lt >= f(3, .45);
      var rows = [{ label: 'effort: ' + (low ? 'low' : 'high') }, { label: 'max_tokens' }].concat(old ? [{ label: 'budget', mark: 'bad' }] : []).concat(lt >= L[3] ? [{ label: 'temperature', mark: 'bad' }] : []);
      var p = D.Connect(Rq.req, Rq.llm, {});
      var bad = (lt >= f(2, .5) && lt < L[3] + .3) || (lt >= L[3] && lt < f(3, .45));
      var ents = D.Form({ x: Rq.req.x, y: Rq.req.y, title: 'Request', rows: rows, mat: 'purple', highlight: old }) +
        D.Model({ x: Rq.llm.x, y: Rq.llm.y, glow: true, mat: bad ? 'orange' : 'blue', highlight: lt < L[1] }) + D.Gauge({ x: Rq.gauge.x, y: Rq.gauge.y, value: low ? .1 : .55, highlight: low });
      var over = name(Rq.req, 'Request', 'file') + name(Rq.llm, 'Claude') + name(Rq.gauge, 'Effort');
      over += pill(COL(0).x, COL(0).y, 'shapes text and tool calls', 'plain', inA(lt, f(0, .35)));
      over += pill(COL(1).x, COL(1).y, 'a behavioral signal', 'violet', inA(lt, f(0, .65)));
      over += pill(COL(2).x, COL(2).y, 'max_tokens: the hard cap', 'sand', inA(lt, L[1] + .2));
      over += pill(COL(4).x, COL(4).y, 'budget_tokens: 400 error', 'danger', inA(lt, f(2, .5)));
      over += pill(COL(5).x, COL(5).y, 'temperature: rejected', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(7).x, COL(7).y, 'lower effort first', 'mint', inA(lt, f(3, .5)), 'check');
      var pk = loop(p.pts, lt, .3, 99, 1.3, bad ? 'poison' : 'mine');
      return { links: p.svg, ents: ents, packets: pk, over: over };
    },

    jobs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var on = [lt >= f(0, .4), lt >= L[1], lt >= L[2]], cur = lt >= L[2] ? 2 : lt >= L[1] ? 1 : lt >= f(0, .4) ? 0 : -1;
      var V = [.1, .3, .55], N = ['Labels: low', 'Balance: medium', 'Investigate: high'];
      var ents = J.map(function (g, i) { return fade(D.Gauge({ x: g.x, y: g.y, value: on[i] ? V[i] : 0, highlight: cur === i }), on[i] ? 1 : .35); }).join('');
      var over = J.map(function (g, i) { return fade(name(g, N[i]), on[i] ? 1 : .35); }).join('');
      over += rail('Three jobs, three efforts', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(0).x, COL(0).y, '50,000 labels a day', 'plain', inA(lt, f(0, .45)));
      over += pill(COL(1).x, COL(1).y, 'thinking rarely helps a label', 'sand', inA(lt, f(0, .8)));
      over += pill(COL(3).x, COL(3).y, 'payments and dates', 'plain', inA(lt, L[1] + .3));
      over += pill(COL(4).x, COL(4).y, 'code computes the number', 'mint', inA(lt, f(1, .65)), 'check');
      over += pill(COL(6).x, COL(6).y, 'plans its tool calls', 'plain', inA(lt, L[2] + .3));
      over += pill(COL(7).x, COL(7).y, 'low effort: short of facts', 'danger', inA(lt, f(2, .65)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    test: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, res = lt >= L[1];
      var ents = D.Table({ x: Ts.low.x, y: Ts.low.y, rows: 4, cols: 2, status: res ? ['ok', 'ok', 'ok', 'bad'] : null, highlight: res && lt < f(1, .4) }) +
        D.Table({ x: Ts.med.x, y: Ts.med.y, rows: 4, cols: 2, status: res && lt >= f(1, .3) ? ['ok', 'ok', 'ok', 'ok'] : null, highlight: lt >= f(1, .3) && lt < L[2] }) +
        fade(D.Coins({ x: Ts.lowC.x, y: Ts.lowC.y, stacks: [1] }), inA(lt, f(1, .55))) + fade(D.Coins({ x: Ts.medC.x, y: Ts.medC.y, stacks: [4], highlight: lt >= f(1, .55) && lt < L[2] }), inA(lt, f(1, .55)));
      var over = name(Ts.low, res ? 'Low: 15 of 20' : 'Low', 'file') + name(Ts.med, res && lt >= f(1, .3) ? 'Medium: 19 of 20' : 'Medium', 'file') +
        fade(name(Ts.lowC, 'About 220 tokens') + name(Ts.medC, 'About 900 tokens'), inA(lt, f(1, .55)));
      over += rail('20 labeled balance questions', 'ink', inA(lt, L[0] + .3) * (lt < f(0, .55) ? 1 : 0));
      over += rail('Does medium earn its cost? Pause, and make a guess.', 'violet', inA(lt, f(0, .55)) * (res ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'time: 1.9 s against 4.6 s', 'sand', inA(lt, f(1, .8)));
      over += pill(COL(4).x, COL(4).y, 'medium pays for itself', 'mint', inA(lt, L[2] + .2), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    cache: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var a = D.Connect(Cf.cfg, Cf.app, {}), b = D.Connect(Cf.app, Cf.llm, {});
      var ents = D.Form({ x: Cf.cfg.x, y: Cf.cfg.y, title: 'config', rows: [{ label: 'labels: low' }, { label: 'balance: med' }, { label: 'invest.: high' }], mat: 'yellow', highlight: fix }) +
        D.App({ x: Cf.app.x, y: Cf.app.y }) + D.Model({ x: Cf.llm.x, y: Cf.llm.y, glow: true, mat: fix ? 'blue' : 'orange', highlight: !fix });
      var over = name(Cf.cfg, 'One effort per job', 'file') + name(Cf.app, 'Your code') + name(Cf.llm, 'The model');
      over += pill(COL(1).x, COL(1).y, 'effort changes: cache miss', 'danger', inA(lt, f(0, .5)) * (fix ? .4 : 1));
      over += pill(COL(3).x, COL(3).y, 'one effort per job', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(4).x, COL(4).y, 'fixed within a conversation', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(COL(5).x, COL(5).y, 'new model: test again', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + loop(b.pts, lt, .9, 99, 1.3, fix ? 'msg' : 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var c = reply({ hiThink: lt < L[1], llmName: 'A reasoning model', thinkName: 'Thinking: set by effort' });
      var over = c.over + rail('The hidden tokens are thinking', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('Start low. Raise effort only where your cases gain.', 'mint', inA(lt, L[1] + .2));
      over += rail('Next: when the model does not think on its own', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(c.q.pts, lt, .2, 99, 1.2, 'req') + loop(c.h.pts, lt, .9, 99, 1.4, 'mine') + loop(c.a.pts, lt, 2.4, 99, 1.4, 'msg', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
