/* House 3D frames for "Planning a context budget by hand" (w02d3-budget).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The window is a Budget tray of 16 cells, one cell for 256 tokens (4,096 in all), as in "What happens when the window overflows".
   Parts from the lesson's worked example: system prompt 600, question 80, 12 notes of 450, reply 500.
   The analogy is the suitcase at the gate from that video: this time you pack it yourself. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Which notes go in?', buffer: 'A fixed-size buffer', list: 'List every part', pack: 'Pack it yourself', order: 'Plan in order', choose: 'Choose the best five',
    check: 'Check after the call', habits: 'Two habits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // parts, in cells of 256 tokens
  var REPLY = { n: 500 / 256, mat: 'green' }, SYS = { n: 600 / 256, label: 'system', mat: 'blue' }, QN = { n: 80 / 256, mat: 'yellow' };
  var NOTE = 450 / 256;
  function notes(k, o) { var a = []; for (var i = 0; i < k; i++) a.push({ n: NOTE, mat: 'purple', dim: o && o.dimFrom != null && i >= o.dimFrom }); return a; }

  // the chain (top-face centres): docs -(U, 7)-> your app -(V, 13)-> the window -(V, 16)-> the model
  var A = { docs: G.docs(-336, 56), app: G.app(-238, 105), win: G.budget(-56, 14, 16), llm: G.model(168, -98) };
  var WIN_AT = { x: -24, y: 90 }, CC = function (k) { return { x: 282, y: -6 + 34 * k }; };
  function base(o) {
    var l0 = D.Connect(A.docs, A.app, { heads: 'end' }), l1 = D.Connect(A.app, A.win, { heads: 'end' }), l2 = D.Connect(A.win, A.llm, { heads: 'end' });
    var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 12 }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) +
      D.Budget({ x: A.win.x, y: A.win.y, cap: 16, parts: o.parts || [], highlight: o.hiWin }) + D.Model({ x: A.llm.x, y: A.llm.y, glow: o.glow, highlight: o.glow });
    var over = name(A.docs, '12 case notes') + name(A.app, o.appName || 'Your app', 'server') + name(A.llm, 'Local model (Ollama)', 'zap') +
      P({ x: WIN_AT.x, y: WIN_AT.y, text: o.winName || 'Context window: 4,096 tokens', tone: o.hiWin ? 'mint' : 'plain' });
    return { l0: l0, l1: l1, l2: l2, links: l0.svg + l1.svg + l2.svg, ents: ents, over: over };
  }

  // the suitcase layout: you -(V, 14)-> the suitcase (a tray) -(V, 13)-> the scale at the gate
  var B = { you: G.person(-308, 112), tray: G.budget(-112, 14, 16), scale: G.scales(70, -77) };
  var TRAY_AT = { x: -120, y: 104 }, RC = function (k) { return { x: 272, y: -20 + 34 * k }; };
  // the planning layout: the tray alone, pills down the right
  var OC = function (k) { return { x: 272, y: -100 + 34 * k }; };
  var PLAN = [REPLY, SYS, QN].concat(notes(5));

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = base({ hiApp: lt < L[1] });
      var over = b.over + rail('A support tool: summarize a card dispute', 'ink', inA(lt, L[0] + .3));
      over += pill(CC(0).x, CC(0).y, 'Ollama default window: 4,096', 'plain', inA(lt, f(0, .55)));
      over += pill(CC(1).x, CC(1).y, '12 case notes', 'plain', inA(lt, L[1] + .3));
      over += rail('Which notes go in? And who decides?', 'violet', inA(lt, f(1, .45)), 1);
      var pk = ride(b.l0.pts, lt, L[1] + .3, 1.0, 'write');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    buffer: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var cut = lt >= f(1, .55);
      var parts = cut ? [SYS, { n: 2 * NOTE, label: 'start', mat: 'purple' }, { n: 6, label: 'cut', mat: 'purple', dim: true }, { n: 2 * NOTE, label: 'end', mat: 'purple' }, QN]
        : lt >= f(0, .6) ? PLAN : [];
      var b = base({ parts: parts, hiWin: lt >= f(0, .3) && lt < L[1] });
      var over = b.over + rail('A fixed-size buffer: you plan it on purpose', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('No plan? The server trims for you', 'sand', inA(lt, L[1] + .2));
      over += pill(CC(0).x, CC(0).y, 'it keeps the start and the end', 'plain', inA(lt, f(1, .6)));
      over += pill(CC(1).x, CC(1).y, 'it trims blindly', 'danger', inA(lt, f(1, .8)));
      var pk = ride(b.l1.pts, lt, L[1] + .3, 1.0, 'req') + ride(b.l2.pts, lt, f(1, .6), 1.0, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    list: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var parts = [];
      if (lt >= f(1, .05)) parts.push(SYS);
      if (lt >= f(1, .28)) parts.push(QN);
      if (lt >= f(1, .42)) parts = parts.concat(notes(12));
      if (lt >= f(1, .78)) parts.push(REPLY);
      var b = base({ parts: parts });
      var over = b.over + rail('List each part, in tokens', 'ink', inA(lt, L[0] + .3));
      over += pill(CC(0).x, CC(0).y, 'system prompt: 600', 'plain', inA(lt, f(1, .05)));
      over += pill(CC(1).x, CC(1).y, 'question: 80', 'plain', inA(lt, f(1, .28)));
      over += pill(CC(2).x, CC(2).y, '12 notes x 450: 5,400', 'plain', inA(lt, f(1, .42)));
      over += pill(CC(3).x, CC(3).y, 'reply: 500', 'plain', inA(lt, f(1, .78)));
      over += pill(CC(4).x, CC(4).y, 'total: 6,580 for a 4,096 window', 'danger', inA(lt, L[2] + .3));
      over += rail('It does not fit', 'danger', inA(lt, f(2, .8)), 1);
      return { links: b.links, ents: b.ents, packets: '', over: over };
    },

    pack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var parts = [];
      if (lt >= f(1, .08)) parts = [REPLY, SYS, QN];
      if (lt >= f(1, .36)) parts = PLAN;
      var a = D.Connect(B.you, B.tray, { heads: 'end' }), s = D.Connect(B.tray, B.scale, { heads: 'end', variant: lt >= f(1, .6) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'person', face: 'right', highlight: lt >= L[0] && lt < L[1] }) +
        D.Budget({ x: B.tray.x, y: B.tray.y, cap: 16, parts: parts, highlight: lt >= f(1, .5) && lt < L[2] }) + fade(D.Scales({ x: B.scale.x, y: B.scale.y, tilt: .3 }), inA(lt, f(1, .6)));
      var over = name(B.you, 'You, packing') + P({ x: TRAY_AT.x, y: TRAY_AT.y, text: 'The suitcase', tone: 'plain' }) + fade(pill(B.scale.x + 110, B.scale.y + 10, 'The scale at the gate', 'plain', 1), inA(lt, f(1, .6)));
      over += rail('The suitcase at the gate: this time, you pack it', 'ink', inA(lt, L[0] + .3));
      over += pill(-300, -40, 'must-haves first', 'mint', inA(lt, f(1, .08)) * (lt < L[2] ? 1 : 0));
      over += pill(-300, -6, 'then the best of the rest', 'mint', inA(lt, f(1, .36)) * (lt < L[2] ? 1 : 0));
      over += pill(-300, 28, 'a little room', 'sand', inA(lt, f(1, .5)) * (lt < L[2] ? 1 : 0));
      var MAP = [['must-haves = reply, system prompt, question', f(2, .08)], ['the best of the rest = the best notes', f(2, .5)], ['the scale at the gate = the server count', f(2, .75)]];
      MAP.forEach(function (m, i) { over += pill(RC(i).x - 20, RC(i).y, m[0], 'violet', inA(lt, m[1])); });
      var pk = ride(a.pts, lt, f(1, .08), 1.0, 'write') + ride(a.pts, lt, f(1, .36), 1.0, 'write') + ride(s.pts, lt, f(2, .8), 1.1, 'req');
      return { links: a.svg + s.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var parts = [];
      if (lt >= f(0, .2)) parts = [REPLY];
      if (lt >= f(2, .15)) parts = [REPLY, SYS, QN];
      if (lt >= f(3, .3)) parts = [REPLY, SYS, QN].concat(notes(6, { dimFrom: 0 }));
      if (lt >= L[4]) parts = PLAN;
      var T = B.tray;
      var ents = D.Budget({ x: T.x, y: T.y, cap: 16, parts: parts, highlight: lt >= L[4] });
      var over = P({ x: TRAY_AT.x, y: TRAY_AT.y, text: 'The window: 4,096 tokens', tone: lt >= L[4] ? 'mint' : 'plain' });
      over += rail('Plan in order: reserve the reply first', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += rail('Then subtract what you always need', 'ink', inA(lt, L[2] + .2) * (lt < L[3] ? 1 : 0));
      over += rail('Then divide by one note', 'ink', inA(lt, L[3] + .2) * (lt < L[4] ? 1 : 0));
      over += rail('Plan on five, and keep a margin', 'ink', inA(lt, L[4] + .2));
      over += pill(OC(0).x, OC(0).y, 'about 300 words: about 400 tokens', 'plain', inA(lt, f(0, .45)));
      over += pill(OC(1).x, OC(1).y, 'reserve 500 for the reply', 'mint', inA(lt, f(0, .8)));
      over += pill(OC(2).x, OC(2).y, 'thinks first? reserve more', 'sand', inA(lt, L[1] + .2));
      over += pill(OC(3).x, OC(3).y, '4,096 - 500 - 600 - 80', 'plain', inA(lt, f(2, .45)));
      over += pill(OC(4).x, OC(4).y, '2,916 tokens left for notes', 'mint', inA(lt, f(2, .8)));
      over += pill(OC(5).x, OC(5).y, '2,916 / 450 = 6.5: six fit, on paper', 'plain', inA(lt, f(3, .1)));
      over += rail('How many do you plan on? Pause, and make a guess.', 'violet', inA(lt, f(3, .62)) * (lt < L[4] ? 1 : 0), 1);
      over += pill(OC(6).x, OC(6).y, 'your count and the server count differ', 'sand', inA(lt, f(4, .2)));
      over += pill(OC(7).x, OC(7).y, 'plan on 5: a margin of about 670', 'mint', inA(lt, f(4, .75)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    choose: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var C = { docs: G.docs(-294, 77), emb: G.embedder(-154, 7), pod: G.podium(-14, 77) };   // docs -(V, 10)-> embeddings -(U, 10)-> the best five
      var a = D.Connect(C.docs, C.emb, { heads: 'end' }), b = D.Connect(C.emb, C.pod, { heads: 'end' });
      var named = lt >= L[1];
      var ents = D.Docs({ x: C.docs.x, y: C.docs.y, count: 12 }) + D.Embedder({ x: C.emb.x, y: C.emb.y, highlight: named }) + D.Podium({ x: C.pod.x, y: C.pod.y, highlight: lt >= f(0, .6) && !named });
      var over = name(C.docs, '12 case notes') + P({ x: C.emb.x, y: C.emb.y - 48, text: named ? 'Embeddings: rank text by meaning' : 'Score each note', icon: named ? 'zap' : null, tone: named ? 'violet' : 'plain' }) + name(C.pod, 'The best five go in', null, 'mint');
      over += rail('Choose which five: score each note against the question', 'ink', inA(lt, L[0] + .3));
      over += pill(CC(1).x, CC(1).y, 'the lesson called Embeddings', 'violet', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, L[0] + .4, 99, 1.0, 'msg') + loop(b.pts, lt, f(0, .5), 99, 1.0, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var big = lt >= f(2, .3), s = 256 / 1024;
      var parts = big ? [{ n: REPLY.n * s, mat: 'green' }, { n: SYS.n * s, mat: 'blue' }, { n: QN.n * s, mat: 'yellow' }].concat(notes(12).map(function (p) { return { n: NOTE * s, mat: 'purple' }; })) : PLAN;
      var b = base({ parts: parts, hiWin: big, winName: big ? 'Context window: 16,384 tokens' : null, glow: lt >= L[0] + 1.6 && lt < L[1] + 1 });
      var over = b.over + rail('Check prompt_tokens after the call', 'ink', inA(lt, L[0] + .3));
      over += pill(CC(0).x, CC(0).y, 'planned input: 2,930 tokens', 'plain', inA(lt, f(0, .5)));
      over += pill(CC(1).x, CC(1).y, 'about 2,950: it all fit', 'mint', inA(lt, f(1, .45)), 'check');
      over += pill(CC(2).x, CC(2).y, 'much lower: the server cut text', 'danger', inA(lt, f(1, .78)));
      over += pill(CC(3).x, CC(3).y + 16, 'all 12 notes? raise it to 16,384', 'mint', inA(lt, f(2, .3)));
      over += pill(CC(4).x, CC(4).y + 16, 'or summarize in two rounds', 'plain', inA(lt, f(2, .82)));
      var pk = ride(b.l1.pts, lt, L[0] + .2, 1.0, 'req') + ride(b.l2.pts, lt, L[0] + 1.1, 1.0, 'req') + ride(b.l2.pts, lt, L[1] + .1, 1.0, 'back', true) + ride(b.l1.pts, lt, L[1] + 1.0, 1.0, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var H = { app: G.app(-238, 35), led: G.ledger(-98, -35), form: G.form(-98, 105), gauge: G.gauge(70, 35), watch: G.stopwatch(140, 0) };   // app -(V, 10)-> history; app -(U, 10)-> fields
      var a = D.Connect(H.app, H.led, { heads: 'end' }), b = D.Connect(H.app, H.form, { heads: 'end', variant: lt >= f(0, .5) ? 'solid' : 'dashed' });
      var g = lt >= L[2] ? .3 + .55 * cl((lt - f(2, .3)) / 4) : .3;
      var ents = D.App({ x: H.app.x, y: H.app.y }) + D.Ledger({ x: H.led.x, y: H.led.y, highlight: lt < f(0, .4) }) + D.Form({ x: H.form.x, y: H.form.y, highlight: lt >= f(0, .5) && lt < L[2] }) +
        fade(D.Gauge({ x: H.gauge.x, y: H.gauge.y, value: g, highlight: lt >= f(2, .7) }) + D.Stopwatch({ x: H.watch.x, y: H.watch.y }), inA(lt, L[2]));
      var over = name(H.app, 'Your app', 'server') + P({ x: H.led.x + 20, y: H.led.y - 36, text: 'History summary: loses detail', tone: 'sand' }) + name(H.form, 'Confirmed: amount, date', 'check', 'mint');
      over += fade(name(H.gauge, 'Tokens, every call') + pill(H.watch.x + 20, H.watch.y + 44, 'like latency', 'plain', 1, 'clock'), inA(lt, L[2] + .3));
      over += rail('Never summarize away what the user confirmed', 'ink', inA(lt, f(0, .3)) * (lt < L[1] ? 1 : 0));
      over += rail('Keep those as fields, next to the history', 'mint', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += rail('Log prompt and reply tokens on every call', 'ink', inA(lt, L[2] + .2));
      over += pill(H.gauge.x + 20, H.gauge.y - 66, 'alert near the limit', 'danger', inA(lt, f(2, .7)));
      var pk = ride(b.pts, lt, f(0, .5), 1.0, 'write') + ride(b.pts, lt, L[1] + .3, 1.0, 'write') + loop(a.pts, lt, L[0] + .3, f(0, .4), 1.0, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(B.you, B.tray, { heads: 'end' }), s = D.Connect(B.tray, B.scale, { heads: 'end' });
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'person', face: 'right', highlight: lt >= f(0, .5) }) + D.Budget({ x: B.tray.x, y: B.tray.y, cap: 16, parts: PLAN }) + D.Scales({ x: B.scale.x, y: B.scale.y, tilt: .3 });
      var over = name(B.you, 'You decide') + P({ x: TRAY_AT.x, y: TRAY_AT.y, text: 'The window, planned', tone: 'mint' }) + pill(B.scale.x + 110, B.scale.y + 10, 'The scale at the gate', 'plain', 1);
      over += rail('Who decides? You do. Or the server does it, blindly.', 'ink', inA(lt, L[0] + .3));
      var R = [['reserve the reply', f(1, .05)], ['add the essentials', f(1, .3)], ['fill with the best text', f(1, .55)], ['always leave a margin', f(1, .8)]];
      R.forEach(function (r, i) { over += pill(RC(i).x, RC(i).y, r[0], 'mint', inA(lt, r[1]), 'check'); });
      return { links: a.svg + s.svg, ents: ents, packets: '', over: over };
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
