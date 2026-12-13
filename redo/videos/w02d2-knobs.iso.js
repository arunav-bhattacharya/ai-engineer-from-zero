/* House 3D frames for "Where temperature went in 2026" (w02d2-knobs).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a universal remote that always sends one extra code (set the volume): old televisions accept it, a new
   one rejects the whole command. The remote is your shared client, the extra code is temperature. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = { three: -84, cursor: -140 };
  window.CEN = { ask: [-176, -12], three: [-84, 64], sdk: [-51, -6], cursor: [-140, -32], remote: [-55, 45], mistake: [-190, 40], moral: [-156, 3] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 176, -168], three: [190, 175, -105], sdk: [190, 130, -140], cursor: [190, 129, -191], remote: [190, 188, -96], mistake: [190, 176, -168], moral: [190, 176, -168] };
  var SLOT = { ask: { 0: [0, 0] }, three: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1], 4: [0, 2], 5: [0, 3] }, sdk: { 0: [-1, 0], 1: [1, 0], 2: [1, 1] }, cursor: { 0: [-1, 0], 1: [1, 0], 2: [1, 1] }, remote: { 1: [-1, 0], 2: [1, 0], 3: [-1, 1], 4: [1, 1] }, mistake: { 0: [-1, 0], 1: [1, 0], 2: [0, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'One client, two models', three: 'The big three', sdk: 'The client library', cursor: 'A real failure', remote: 'A universal remote', mistake: 'The common mistake', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  // a request that goes out and comes straight back, rejected
  function bounce(pts, lt, t0) { return ride(pts, lt, t0, .9, 'req') + ride(pts, lt, t0 + .9, .7, 'poison', true); }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };

  // layouts (top-face centres on grid nodes)
  var A = { app: G.app(-252, 0), local: G.model(-84, 84), hosted: G.model(-84, -84) };                          // as in "Next-token prediction and temperature"
  var T3 = { app: G.app(-84, 14), cl: G.model(-224, -56), gpt: G.model(56, -56), gem: G.model(56, 84) };       // a star, 10 cells each
  var Sd = { app: G.app(-266, 21), gate: G.gate(-140, -42), llm: G.model(-14, 21), dial: G.gauge(126, -49) };  // old code -V(9)-> SDK -U(9)-> model <-V(10)- effort
  var Cu = { app: G.app(-266, 21), bed: G.server(-140, -42, 34), llm: G.model(-14, 21) };                      // Cursor -V(9)-> Bedrock -U(9)-> Opus 4.7
  var Rm = { you: G.person(-252, 14), old: G.photo(-112, -56), nw: G.photo(-112, 84) };                        // remote -V(10)-> old TV; -U(10)-> new TV

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.app, A.local, {}), b = D.Connect(A.app, A.hosted, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.App({ x: A.app.x, y: A.app.y, highlight: on(0) && !on(1) }) + D.Model({ x: A.local.x, y: A.local.y }) + fade(D.Model({ x: A.hosted.x, y: A.hosted.y, highlight: on(1) }), inA(lt, L[1]));
      var over = name(A.app, 'Your PayRiver client', 'server') + name(A.local, 'Ollama', 'zap') + fade(P({ x: A.hosted.x, y: A.hosted.y - 44, text: 'The newest hosted model', icon: 'zap' }), inA(lt, L[1]));
      over += pill(-252, -70, 'temperature: 0.2, on every request', 'violet', inA(lt, L[0] + 2.4));
      over += col(0, 'works', 'mint', inA(lt, L[0] + 3.4), 'check');
      over += rail('Same client, newest hosted model: what happens?', 'ink', inA(lt, L[1] + .3));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, L[1] + 4), 1);
      var pk = loop(a.pts, lt, L[0] + 1, 99, 1.2, 'req') + (on(1) ? ride(b.pts, lt, L[1] + 1.6, 1.2, 'req') : '');
      return { links: a.svg + (on(1) ? b.svg : ''), ents: ents, packets: pk, over: over };
    },

    three: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T3.app, T3.cl, {}), b = D.Connect(T3.app, T3.gpt, {}), c = D.Connect(T3.app, T3.gem, {});
      var ents = D.App({ x: T3.app.x, y: T3.app.y }) + fade(D.Model({ x: T3.cl.x, y: T3.cl.y, highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Model({ x: T3.gpt.x, y: T3.gpt.y, highlight: on(2) && !on(3) }), inA(lt, L[2])) + fade(D.Model({ x: T3.gem.x, y: T3.gem.y, highlight: on(3) }), inA(lt, L[3]));
      var over = name(T3.app, 'Your client', 'server') + fade(name(T3.cl, 'Claude 5.5', 'zap'), inA(lt, L[1])) + fade(name(T3.gpt, 'GPT-6', 'zap'), inA(lt, L[2])) + fade(name(T3.gem, 'Gemini 3.6 or newer', 'zap'), inA(lt, L[3]));
      over += rail('The vendors fixed sampling. On Claude, nothing takes its place', 'ink', inA(lt, L[0] + .4));
      over += rail('As of October 2026', 'plain', inA(lt, L[1]), 1);
      over += col(0, 'temperature, top_p, top_k: 400', 'danger', inA(lt, L[1] + 3), 'x');
      over += col(1, 'no setting changes randomness', 'mint', inA(lt, L[1] + 7));
      over += col(2, 'steered by reasoning effort', 'sand', inA(lt, L[2] + 2));
      over += col(3, 'check the model page first', 'plain', inA(lt, L[2] + 4.6));
      over += col(4, 'sampling values: ignored', 'sand', inA(lt, L[3] + 1.6));
      over += col(5, 'Google: remove them from requests', 'mint', inA(lt, L[3] + 3.4));
      var pk = (on(1) ? bounce(a.pts, lt, L[1] + 2) : '') + (on(2) ? ride(b.pts, lt, L[2] + .6, 1, 'req') : '') + (on(3) ? ride(c.pts, lt, L[3] + .6, 1, 'req') : '');
      return { links: (on(1) ? a.svg : '') + (on(2) ? b.svg : '') + (on(3) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    sdk: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Sd.app, Sd.gate, {}), b = D.Connect(Sd.gate, Sd.llm, { variant: on(1) ? 'solid' : 'dashed' }), c = D.Connect(Sd.dial, Sd.llm, {});
      var ents = D.App({ x: Sd.app.x, y: Sd.app.y }) + D.Gate({ x: Sd.gate.x, y: Sd.gate.y, state: on(1) ? 'open' : 'closed', highlight: on(0) && !on(1) }) + D.Model({ x: Sd.llm.x, y: Sd.llm.y }) +
        fade(D.Gauge({ x: Sd.dial.x, y: Sd.dial.y, value: .25 + .6 * cl((lt - L[1] - 1) / 3), highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(Sd.app, 'Old code', 'server') + P({ x: Sd.gate.x, y: Sd.gate.y - 50, text: 'anthropic Python SDK 2.x' }) + name(Sd.llm, 'Claude', 'zap') + fade(P({ x: Sd.dial.x, y: Sd.dial.y - 50, text: 'Effort: how hard it works', icon: 'chart', tone: 'mint' }), inA(lt, L[1]));
      over += rail('No temperature argument at all', 'ink', inA(lt, L[0] + 2));
      over += col(0, 'fails before it sends anything', 'danger', inA(lt, L[0] + 5), 'x');
      over += col(1, 'Anthropic: temperature 0 never', 'sand', inA(lt, L[2] + 1.6));
      over += col(2, 'guaranteed identical outputs', 'sand', inA(lt, L[2] + 1.6));
      var pk = (on(1) ? '' : bounce(a.pts, lt, L[0] + 3)) + (on(1) ? ride(a.pts, lt, L[1] + .4, 1, 'req') + ride(b.pts, lt, L[1] + 1.4, 1, 'req') + loop(c.pts, lt, L[1] + 2, 99, 1.2, 'mine') : '');
      return { links: a.svg + b.svg + (on(1) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    cursor: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var fixed = on(2);
      var a = D.Connect(Cu.app, Cu.bed, {}), b = D.Connect(Cu.bed, Cu.llm, {});
      var ents = D.App({ x: Cu.app.x, y: Cu.app.y, highlight: fixed }) + D.Server({ x: Cu.bed.x, y: Cu.bed.y, a: 34 }) + D.Model({ x: Cu.llm.x, y: Cu.llm.y, mat: on(1) && !fixed ? 'orange' : 'blue' });
      var over = name(Cu.app, 'Cursor', 'server') + P({ x: Cu.bed.x, y: Cu.bed.y - 54, text: 'Amazon Bedrock' }) + name(Cu.llm, 'Claude Opus 4.7', 'zap');
      over += rail('April 2026: real code hits the wall', 'ink', inA(lt, L[0] + .4));
      over += pill(Cu.app.x, Cu.app.y - 56, 'sends: temperature', 'violet', inA(lt, L[0] + 3), 'x');
      over += fade(Say({ x: Cu.bed.x, y: Cu.bed.y - 98, text: '400: temperature is deprecated for this model', from: 'bot', verdict: 'wrong', tail: 'br', max: 300 }), inA(lt, L[1] + .4) * (fixed ? .35 : 1));
      over += col(0, 'every request failed', 'danger', inA(lt, L[1] + 2.4), 'x');
      over += col(1, 'fixed the same day', 'mint', inA(lt, L[2] + .3), 'check');
      over += col(2, 'the parameter: removed', 'mint', inA(lt, L[2] + 2));
      var pk = fixed ? loop(a.pts, lt, L[2] + .6, 99, 1, 'req') + loop(b.pts, lt, L[2] + 1.2, 99, 1, 'req') : (on(0) ? bounce(a.pts, lt, L[0] + 1.4) + (on(1) ? bounce(a.pts, lt, L[1] + .6) + bounce(a.pts, lt, L[1] + 2.6) : '') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    remote: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Rm.you, Rm.old, {}), b = D.Connect(Rm.you, Rm.nw, {});
      var ents = D.Person({ x: Rm.you.x, y: Rm.you.y, role: 'person', face: 'right', hold: 'phone', highlight: on(0) && !on(1) }) + D.Photo({ x: Rm.old.x, y: Rm.old.y, highlight: on(1) && lt < L[1] + 2 }) +
        D.Photo({ x: Rm.nw.x, y: Rm.nw.y, mat: 'blue', highlight: on(1) && lt >= L[1] + 2 && !on(2) });
      var over = name(Rm.you, 'A universal remote', 'user') + name(Rm.old, 'Old television') + name(Rm.nw, 'New television');
      over += rail('Every command carries one extra code: set the volume', 'ink', inA(lt, L[0] + .6));
      over += pill(Rm.old.x + 100, Rm.old.y, 'accepted', 'mint', inA(lt, L[1] + .4), 'check');
      over += pill(Rm.nw.x + 100 + 85, Rm.nw.y, 'no volume code: the whole command rejected', 'danger', inA(lt, L[1] + 2.4), 'x');
      var MAP = [['the remote = your shared client', L[2] + .6], ['the extra code = temperature', L[2] + 2.6], ['the new TV = the newest hosted model', L[2] + 4.4], ['the rejection = a 400 error', L[2] + 7]];
      MAP.forEach(function (m, i) { over += col(1 + i, m[0], 'violet', inA(lt, m[1])); });
      var pk = loop(a.pts, lt, L[0] + 1.4, 99, 1.4, 'msg') + (on(1) ? loop(b.pts, lt, L[1] + 2, 99, 1.6, 'poison') : '');
      return { links: a.svg + (on(1) ? b.svg : ''), ents: ents, packets: pk, over: over };
    },

    mistake: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var per = on(2);
      var a = D.Connect(A.app, A.local, {}), b = D.Connect(A.app, A.hosted, {});
      var ents = D.App({ x: A.app.x, y: A.app.y, highlight: !per && on(0) }) + D.Model({ x: A.local.x, y: A.local.y, highlight: per && !on(3) }) + D.Model({ x: A.hosted.x, y: A.hosted.y, highlight: on(3) });
      var over = name(A.app, per ? 'A request per provider' : 'One shared client', 'server', per ? 'mint' : 'plain') + name(A.local, 'Ollama, local', 'zap') + P({ x: A.hosted.x, y: A.hosted.y - 44, text: 'Hosted model', icon: 'zap' });
      over += pill(-252, -70, per ? 'temperature: only where accepted' : 'temperature, even as a default', per ? 'mint' : 'danger', inA(lt, L[0] + 1.4));
      over += col(0, per ? 'sampling dials: local only' : 'works for months', 'mint', inA(lt, L[1] + .3));
      over += col(1, per ? 'the tone in the prompt' : 'an upgrade: every call a 400', per ? 'mint' : 'danger', inA(lt, L[1] + 2.4));
      over += col(2, 'a dial in the SDK is no proof the model accepts it', 'sand', inA(lt, L[3] + 3.6));
      var pk = loop(a.pts, lt, L[0] + 1, 99, 1.2, 'req') + (per ? loop(b.pts, lt, L[2] + 1, 99, 1.2, 'req') : (on(1) ? bounce(b.pts, lt, L[1] + 2.6) : ''));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.app, A.local, {}), b = D.Connect(A.app, A.hosted, {});
      var ents = D.App({ x: A.app.x, y: A.app.y }) + D.Model({ x: A.local.x, y: A.local.y, highlight: on(1) && !on(2) }) + D.Model({ x: A.hosted.x, y: A.hosted.y, highlight: on(2) });
      var over = name(A.app, 'Your code', 'server') + name(A.local, 'Local, open-weight', 'zap') + P({ x: A.hosted.x, y: A.hosted.y - 44, text: 'Hosted', icon: 'zap' });
      over += rail('Old client, newest model: every call fails, until temperature goes', 'ink', inA(lt, L[0] + .4));
      over += col(0, 'temperature: the idea behind varied answers', 'violet', inA(lt, L[1] + .4));
      over += col(1, 'and a working dial, here', 'mint', inA(lt, L[1] + 4), 'check');
      over += col(2, 'clear prompts, structured output', 'mint', inA(lt, L[2] + .6), 'check');
      over += col(3, 'check the result in code', 'mint', inA(lt, L[2] + 3), 'check');
      var pk = loop(a.pts, lt, .6, 99, 1.2, 'req') + loop(b.pts, lt, 1.2, 99, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
