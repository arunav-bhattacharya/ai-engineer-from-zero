/* House 3D frames for "Retry at one layer, with a budget" (w03d5-layers).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The retry layers are a stack of slabs; the analogy is a dinner booking passed down a chain of helpers. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Three layers, three tries each', multiply: 'Retries multiply', table: 'A dinner booking', one: 'One layer only', backoff: 'Backoff with full jitter',
    caps: 'Caps, a budget and a fallback', stream: 'The case that slips past', script: 'Reading retry.py', moral: 'The moral' };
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
  function stream(pts, lt, t0, t1, gap, dur, kind, back, shape) {  // a packet every gap seconds from t0 to t1
    if (lt < t0) return ''; var s = '', k0 = Math.max(0, Math.floor((lt - t0 - dur) / gap)), k1 = Math.floor((Math.min(lt, t1) - t0) / gap);
    for (var k = k0; k <= k1; k++) s += ride(pts, lt, t0 + k * gap, dur, kind, back, shape); return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the retry layers: three slabs, top first; the bottom slab -(U, 12)-> the provider
  var ST = { x: -224, y: -56, hu: 36, hv: 36, t: 10, gap: 25 }, BOT = { x: -224, y: 14, a: 72, t: 10 }, PRV = G.model(-56, 98);
  function layers(o) {
    var names = o.names || ['Temporal policy: 3 tries', 'your retry loop: 3 tries', 'the SDK: 3 tries'];
    var mats = ['purple', 'orange', 'blue'].slice(3 - names.length);
    var ls = names.map(function (n, i) { return { name: n, mat: o.off && o.off[i] ? 'slab' : mats[i], tone: o.off && o.off[i] ? 'plain' : null }; });
    var l = D.Connect(BOT, PRV, {});
    var ents = (ls.length ? D.Stack({ x: ST.x, y: ST.y + (3 - ls.length) * 35, hu: ST.hu, hv: ST.hv, t: ST.t, gap: ST.gap, layers: ls, hot: o.hot, side: 'right' }) : '') +
      D.Model({ x: PRV.x, y: PRV.y, mat: o.down ? 'orange' : 'blue', glow: !o.down, highlight: o.hiPrv });
    var over = name(PRV, o.down ? 'The provider: an outage' : 'The provider');
    return { l: l, links: ls.length ? l.svg : '', ents: ents, over: over };
  }
  function count(n, a, tone) { return pill(140, 150, 'calls for one request: ' + n, tone || 'danger', a); }
  // the dinner booking: you -(U)-> the assistant -(V)-> the concierge -(U)-> the restaurant
  var T = { you: G.person(-308, -28), asst: G.person(-196, 28), conc: G.person(-84, -28), rest: G.person(28, 28) };
  function booking(lt, o) {
    var a = D.Connect(T.you, T.asst, { variant: o.off ? 'dashed' : 'solid' }), b = D.Connect(T.asst, T.conc, { variant: o.off ? 'dashed' : 'solid' }), c = D.Connect(T.conc, T.rest, { heads: 'both' });
    var ents = D.Person({ x: T.you.x, y: T.you.y, role: 'customer', face: 'right', highlight: o.hi === 0 }) + D.Person({ x: T.asst.x, y: T.asst.y, role: 'person', face: 'right', highlight: o.hi === 1 }) +
      D.Person({ x: T.conc.x, y: T.conc.y, role: 'agent', face: 'right', hold: 'phone', highlight: o.hi === 2 }) + D.Person({ x: T.rest.x, y: T.rest.y, role: 'agent', face: 'left', hold: 'phone', highlight: o.hi === 3 });
    var over = name(T.you, 'You', 'user') + name(T.asst, 'The assistant', 'user') + name(T.conc, 'The concierge', 'user') + name(T.rest, 'The restaurant', 'user');
    return { a: a, b: b, c: c, links: a.svg + b.svg + c.svg, ents: ents, over: over };
  }
  // one layer at work: your code -(V, 10)-> the model
  var B = { app: G.app(-168, 56), model: G.model(-28, -14), dice: G.dice(-280, -14), watch: G.stopwatch(-308, 98) };
  // caps and fallback: your code -(V)-> the signpost -(V)-> the first model, -(U)-> the fallback
  var F = { app: G.app(-196, 70), post: G.signpost(-84, 14), m1: G.model(28, -42), m2: G.model(28, 70), gauge: G.gauge(-308, -28) };
  // retry.py: your loop -(V)-> Claude; -(-V)-> the fallback; -(-U)-> the stop gate; -(U)-> the wait
  var R = { app: G.app(-140, 28), model: G.model(0, -42), gate: G.gate(-280, -42), glass: G.hourglass(0, 98), local: G.model(-280, 98) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .3) ? 1 : lt < f(0, .65) ? 2 : 3, k = 3 - n;
      var names = ['Temporal policy: 3 tries', 'your retry loop: 3 tries', 'the SDK: 3 tries'].slice(k);
      var s = layers({ names: names, down: lt >= L[1], hot: 0 });
      var over = s.over + rail('One user request', 'ink', inA(lt, L[0] + .2));
      over += rail('An outage: how many calls? Pause, and make a guess.', 'violet', inA(lt, f(1, .45)), 1);
      var pk = lt < L[1] ? loop(s.l.pts, lt, .4, 99, 1.2, 'req') : '';
      return { links: s.links, ents: s.ents, packets: pk, over: over };
    },

    multiply: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, d = Math.max(1.2, (E[0] - L[0] - .4) / 27 * 3);
      var c = lt < L[0] ? 0 : Math.min(27, Math.floor((lt - L[0]) / ((E[0] - L[0]) * .85) * 27) + 1);
      var s = layers({ down: true, hiPrv: true });
      var over = s.over + count(lt >= L[1] ? 27 : c, inA(lt, L[0] + .1));
      over += pill(140, 182, '3 × 3 × 3 = 27', 'ink', inA(lt, f(0, .6)));
      over += rail('Each layer multiplies the one inside it', 'ink', inA(lt, L[0] + .4));
      over += pill(COL(1).x, COL(1).y, '5 layers of 3 tries: 243', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(3).x, COL(3).y, 'OpenAI warns about this overlap', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(4).x, COL(4).y, 'failed calls still count', 'danger', inA(lt, f(2, .55)));
      var pk = stream(s.l.pts, lt, L[0], Math.min(E[0], L[0] + 27 * d / 3), d / 3, .9, 'req') + stream(s.l.pts, lt, L[0] + .9, E[0] + .9, d / 3, .7, 'poison', true, 'rect') +
        (lt >= L[1] ? loop(s.l.pts, lt, L[1], 99, .7, 'req') : '');
      return { links: s.links, ents: s.ents, packets: pk, over: over };
    },

    table: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[3];
      var hi = lt < L[1] ? (lt < f(0, .35) ? 0 : lt < f(0, .65) ? 1 : 2) : lt < L[2] ? 3 : null;
      var w = booking(lt, { hi: hi }), calls = lt < L[1] ? 0 : Math.min(27, Math.floor((lt - L[1]) / Math.max(.2, (E[1] - L[1]) / 27)) + 1);
      var over = w.over + rail('A dinner booking', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += say(-200, -110, 'Book a table, please.', 'person', 'bl', inA(lt, L[0] + .4) * (lt < L[1] ? 1 : 0), 180);
      over += say(60, -60, 'Beep. Beep. The line is busy.', 'none', 'bl', inA(lt, L[1] + .2) * (map ? 0 : 1), 180);
      over += pill(COL(1).x, COL(1).y, 'concierge: 3 tries', 'plain', inA(lt, f(1, .3)) * (map ? 0 : 1));
      over += pill(COL(2).x, COL(2).y, 'assistant: asks 3 times', 'plain', inA(lt, f(1, .55)) * (map ? 0 : 1));
      over += pill(COL(3).x, COL(3).y, 'you: ask 3 times', 'plain', inA(lt, f(1, .8)) * (map ? 0 : 1));
      over += pill(140, 150, 'calls to the restaurant: ' + (lt >= L[2] ? 27 : calls), 'danger', inA(lt, L[1] + .2));
      over += rail('Map it', 'violet', inA(lt, L[3] + .1));
      over += pill(COL(1).x, COL(1).y, 'you = the Temporal policy', 'violet', inA(lt, f(3, .2)));
      over += pill(COL(2).x, COL(2).y, 'the assistant = your loop', 'violet', inA(lt, f(3, .4)));
      over += pill(COL(3).x, COL(3).y, 'the concierge = the SDK', 'violet', inA(lt, f(3, .6)));
      over += pill(COL(4).x, COL(4).y, 'the restaurant = the provider', 'violet', inA(lt, f(3, .8)));
      var pk = ride(w.a.pts, lt, f(0, .3), 1, 'msg', false, 'rect') + ride(w.b.pts, lt, f(0, .6), 1, 'msg', false, 'rect') +
        (lt >= L[1] ? loop(w.c.pts, lt, L[1], 99, .7, 'ping') + loop(w.b.pts, lt, f(1, .5), 99, 1.4, 'msg', false, 'rect') + loop(w.a.pts, lt, f(1, .75), 99, 2, 'msg', false, 'rect') : '');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    one: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, on = lt >= f(0, .4);
      var s = layers({ names: on ? ['Temporal policy: off', 'your retry loop: off', 'the SDK: 3 tries'] : null, off: on ? [true, true, false] : null, hot: on ? 2 : null });
      var over = s.over + rail('Retry at one layer only. Turn the others off.', 'ink', inA(lt, L[0] + .2));
      over += count(3, inA(lt, f(0, .6)), 'mint');
      over += rail('One person makes the calls. Everyone else waits.', 'violet', inA(lt, L[1] + .2), 1);
      var pk = on ? loop(s.l.pts, lt, f(0, .5), 99, 1.6, 'req') : stream(s.l.pts, lt, .3, f(0, .4), .25, .8, 'req');
      return { links: s.links, ents: s.ents, packets: pk, over: over };
    },

    backoff: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, jit = lt >= L[2];
      var l = D.Connect(B.app, B.model, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: true }) + D.Model({ x: B.model.x, y: B.model.y, mat: 'orange' }) +
        D.Stopwatch({ x: B.watch.x, y: B.watch.y, value: cl((lt - L[1]) / Math.max(1, E[2] - L[1])) * .8 + .1 }) + fade(D.Dice({ x: B.dice.x, y: B.dice.y, value: 1 + Math.floor(lt * 2.3) % 6, highlight: jit }), inA(lt, L[2]));
      var over = name(B.app, 'Your one retry layer') + name(B.model, 'The provider') + name(B.watch, 'The backoff', 'clock') + fade(name(B.dice, 'Full jitter'), inA(lt, L[2]));
      over += rail('retry-after: when the server sends it, use it', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('Otherwise: back off exponentially', 'ink', inA(lt, L[1] + .2));
      ['wait × 1', 'wait × 2', 'wait × 4', 'wait × 8'].forEach(function (t, i) { over += pill(COL(i + 1).x, COL(i + 1).y, t, 'sand', inA(lt, f(1, .3 + .15 * i))); });
      over += rail('Full jitter: a random wait from 0 to the backoff', 'violet', inA(lt, L[2] + .3), 1);
      var g = [0, 1, 3, 7], t0 = L[1] + .3, pk = '';
      g.forEach(function (d) { pk += ride(l.pts, lt, t0 + d * .55, .6, 'req') + ride(l.pts, lt, t0 + d * .55 + .6, .5, 'poison', true, 'rect'); });
      if (lt < L[1]) pk = ride(l.pts, lt, L[0] + .3, .7, 'poison', true, 'rect') + ride(l.pts, lt, L[0] + 1.6, .7, 'req');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    caps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fb = lt >= L[2];
      var a = D.Connect(F.app, F.post, {}), b = D.Connect(F.post, F.m1, { variant: fb ? 'dashed' : 'solid' }), c = D.Connect(F.post, F.m2, { variant: fb ? 'solid' : 'dashed' });
      var ents = D.App({ x: F.app.x, y: F.app.y, highlight: lt < L[1] }) + D.Signpost({ x: F.post.x, y: F.post.y, arms: [{ dir: 'V', label: 'first', on: !fb }, { dir: 'U', label: 'fallback', on: fb }], highlight: fb }) +
        D.Model({ x: F.m1.x, y: F.m1.y, mat: 'orange' }) + D.Model({ x: F.m2.x, y: F.m2.y, glow: fb, highlight: fb }) + fade(D.Gauge({ x: F.gauge.x, y: F.gauge.y, value: .3, highlight: lt >= L[1] && !fb }), inA(lt, L[1] + .2));
      var over = name(F.app, 'Your one retry layer') + name(F.m1, 'The first model') + name(F.m2, 'A second model or provider') + fade(name(F.gauge, 'Retry budget'), inA(lt, L[1] + .2));
      over += pill(COL(0).x, COL(0).y, 'cap the attempts', 'ink', inA(lt, L[0] + .2), 'check');
      over += pill(COL(1).x, COL(1).y, 'cap the total wait', 'ink', inA(lt, f(0, .55)), 'check');
      over += pill(COL(2).x, COL(2).y, 'retries: at most about 10% extra', 'sand', inA(lt, f(1, .5)));
      over += pill(COL(4).x, COL(4).y, 'same prompt, same schema', 'mint', inA(lt, f(2, .3)));
      over += pill(COL(5).x, COL(5).y, 'or fail fast: a clear message', 'plain', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'req') + (fb ? loop(c.pts, lt, L[2] + .3, 99, 1.2, 'req') : loop(b.pts, lt, 1, 99, 1.2, 'poison', true, 'rect'));
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    stream: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, br = lt >= f(0, .6);
      var l = D.Connect(B.app, B.model, { heads: 'both', variant: br ? 'cut' : 'solid' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt >= L[1] }) + D.Model({ x: B.model.x, y: B.model.y, glow: !br });
      var over = name(B.app, 'Your code') + name(B.model, 'The provider');
      over += pill(-28, -76, 'HTTP 200', 'mint', inA(lt, L[0] + .3));
      over += say(-250, -110, br ? 'Your late fee is waived if you pa' : 'Your late fee is', 'bot', 'bl', inA(lt, f(0, .3)), 200);
      over += pill(COL(1).x, COL(1).y, 'the stream breaks halfway', 'danger', inA(lt, f(0, .65)));
      over += pill(COL(2).x, COL(2).y, 'the SDK retry never sees it', 'danger', inA(lt, L[1] + .3));
      over += rail('Your code decides, from what the user already saw', 'violet', inA(lt, f(1, .5)), 1);
      var pk = br ? '' : stream(l.pts, lt, L[0] + .3, f(0, .55), .3, .9, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },

    script: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[4] ? 4 : lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var m = D.Connect(R.app, R.model, { heads: 'both' }), g = D.Connect(R.app, R.gate, {}), w = D.Connect(R.app, R.glass, {}), fl = D.Connect(R.app, R.local, { variant: k === 4 ? 'solid' : 'dashed' });
      var ents = D.App({ x: R.app.x, y: R.app.y, highlight: k === 0 || k === 3 }) + D.Model({ x: R.model.x, y: R.model.y, mat: 'orange' }) + D.Gate({ x: R.gate.x, y: R.gate.y, state: 'closed', highlight: k === 1 }) +
        D.Hourglass({ x: R.glass.x, y: R.glass.y, highlight: k === 2 }) + D.Model({ x: R.local.x, y: R.local.y, mat: 'blue', glow: k === 4, highlight: k === 4 });
      var over = name(R.app, 'retry.py: your loop', 'file') + name(R.model, 'Claude') + name(R.gate, 'Spend cap: stop') + name(R.glass, 'Wait, then retry', 'clock') + name(R.local, 'Fallback: local model');
      over += rail('Client(max_retries=0): watch your own loop', 'ink', inA(lt, L[0] + .3) * (k ? 0 : 1));
      over += pill(COL(0).x, COL(0).y, '"enforced_spend_limit_reached"', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(1).x, COL(1).y, 'RETRYABLE: OverloadedError, ...', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(2).x, COL(2).y, 'retry-after, else full jitter', 'sand', inA(lt, f(2, .55)));
      over += pill(COL(4).x, COL(4).y, 'other APIStatusError: 400, 401', 'danger', inA(lt, L[3] + .3));
      over += pill(COL(5).x, COL(5).y, 'print the request id, fail fast', 'plain', inA(lt, f(3, .5)));
      over += pill(COL(7).x, COL(7).y, 'last try: llm.chat()', 'mint', inA(lt, L[4] + .3), 'check');
      var pk = (k === 0 ? loop(m.pts, lt, .4, 99, 1.2, 'poison', true, 'rect') : '') + (k === 1 ? loop(g.pts, lt, L[1] + .3, 99, 1.2, 'kill') : '') +
        (k === 2 ? loop(w.pts, lt, L[2] + .3, 99, 1.4, 'slow') + loop(m.pts, lt, L[2] + 1.6, 99, 1.4, 'req') : '') + (k === 3 ? loop(m.pts, lt, L[3] + .2, 99, 1.1, 'poison', true, 'rect') : '') +
        (k === 4 ? loop(fl.pts, lt, L[4] + .3, 99, 1.3, 'req') : '');
      return { links: m.svg + g.svg + w.svg + fl.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var w = booking(lt, { hi: 2, off: true });
      var over = w.over + rail('One person calls, and waits longer each time', 'sand', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('One retry layer · backoff with jitter', 'ink', inA(lt, L[1] + .2));
      over += rail('A budget, and a fallback', 'violet', inA(lt, f(1, .5)), 1);
      var g = [0, 1, 3, 7], pk = '';
      g.forEach(function (d) { pk += ride(w.c.pts, lt, L[0] + .4 + d * .6, .7, 'ping'); });
      if (lt >= L[1]) pk = loop(w.c.pts, lt, L[1] + .2, 99, 1.6, 'ping');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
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
