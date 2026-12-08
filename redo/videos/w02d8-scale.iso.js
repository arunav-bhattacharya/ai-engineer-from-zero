/* House 3D frames for "Parameters, tokens and compute" (w02d8-scale).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A training run is docs (D) into a model (N), wired to a GPU (C). The analogy is a delivery van: built once, fuel per trip.
   Bars are to scale from the lesson's numbers: 200B against 15T tokens, 20 against 1,875 tokens per parameter,
   and 16, 8 and 4 GB of weights. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Fifteen trillion tokens', three: 'Three numbers', rule: 'Six times N times D', check: 'Check it on Llama 3', chin: 'Chinchilla',
    past: 'Far past twenty', car: 'A delivery van', serve: 'The serving numbers', guard: 'What the count tells you', moral: 'The moral' };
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
  // a pill in the right column: left edge at x 170, or moved left so that its right edge stays at 388
  function cp(k, text, tone, a, icon, dy) {
    var w = (D.measure ? D.measure(text) : text.length * 6.3) + 18 + (icon ? 16 : 0), x = Math.min(170 + w / 2, 388 - w / 2);
    return pill(x, -100 + 34 * k + (dy || 0), text, tone, a, icon);
  }
  // the training run: docs (D, tokens) -(V)-> model (N, parameters); the GPU (C, compute) wired to the model along U
  var DC = G.docs(-294, 84), MD = G.model(-154, 14), GP = G.gpu(-14, 84);
  function trio(lt, hi, names) {
    var a = D.Connect(DC, MD, { heads: 'end' }), w = D.Connect(GP, MD, { heads: 'none' });
    var ents = D.Docs({ x: DC.x, y: DC.y, count: 9, highlight: hi === 'D' }) + D.Model({ x: MD.x, y: MD.y, highlight: hi === 'N' }) + D.Gpu({ x: GP.x, y: GP.y, memory: [{ f: .6, mat: 'blue' }], highlight: hi === 'C' });
    var over = name(DC, names[0], null, hi === 'D' ? 'mint' : 'plain') + P({ x: MD.x, y: MD.y - 44, text: names[1], icon: 'zap', tone: hi === 'N' ? 'mint' : 'plain' }) + name(GP, names[2], null, hi === 'C' ? 'mint' : 'plain');
    return { links: a.svg + w.svg, ents: ents, over: over, pts: a.pts };
  }
  function tall(x, y, bars, labelY, text) {
    return { ents: D.Odds({ x: x, y: y, bars: bars, gap: 4, max: 150, pct: true, pick: 1, mat: 'blue' }), over: P({ x: x, y: labelY, text: text, tone: 'plain' }) };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = tall(-98, 77, [{ label: 'the rule', p: .013, t: '200B' }, { label: 'Llama 3 8B', p: 1, t: '15T' }], 150, 'training tokens');
      var over = b.over + rail('A small model, 15 trillion tokens', 'ink', inA(lt, L[0] + .3));
      over += cp(3, 'a waste of compute?', 'sand', inA(lt, L[1] + .2));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      return { links: '', ents: b.ents, packets: '', over: over };
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hi = lt < f(0, .45) ? 'N' : (lt < L[1] ? 'D' : 'C');
      var t = trio(lt, hi, ['D: training tokens', 'N: parameters', 'C: compute, in FLOPs']);
      var over = t.over + rail('Three numbers size a training run', 'ink', inA(lt, L[0] + .3));
      over += cp(4, 'FLOPs: floating point operations', 'violet', inA(lt, L[1] + .5));
      return { links: t.links, ents: t.ents, packets: loop(t.pts, lt, .5, 99, 1.3, 'req'), over: over };
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var back = lt >= f(1, .5);
      var t = trio(lt, null, ['D', 'N', 'C']);
      var over = t.over + rail('C ≈ 6 × N × D', 'ink', inA(lt, L[0] + .5));
      over += cp(0, 'Kaplan and colleagues', 'plain', inA(lt, f(0, .3)));
      over += cp(2, 'forward: about 2 per parameter, per token', 'mint', inA(lt, L[1] + .3));
      over += cp(3, 'backward, to learn: about twice that', 'sand', inA(lt, f(1, .5)));
      over += cp(4, '2 + 4 = 6', 'violet', inA(lt, f(1, .85)));
      var pk = back ? loop(t.pts, lt, f(1, .5), 99, 1.3, 'back', true) : loop(t.pts, lt, L[1] + .2, 99, 1.3, 'req');
      return { links: t.links, ents: t.ents, packets: pk, over: over };
    },

    check: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var t = trio(lt, lt < L[1] ? 'N' : 'C', ['D = 15.6 trillion tokens', 'N = 405 billion', 'C ≈ 3.8 × 10^25 FLOPs']);
      var over = t.over + rail('Check it on Llama 3, its largest model', 'ink', inA(lt, L[0] + .3));
      over += cp(1, '6 × 405B × 15.6T', 'plain', inA(lt, L[1] + .3));
      over += cp(2, '≈ 3.8 × 10^25 FLOPs', 'mint', inA(lt, f(1, .45)));
      over += cp(4, 'the number the paper reports', 'mint', inA(lt, f(1, .75)), 'check');
      return { links: t.links, ents: t.ents, packets: '', over: over };
    },

    chin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var SL = G.scales(-182, 35), PD = G.podium(98, 77), win = lt >= L[2];
      var ents = D.Scales({ x: SL.x, y: SL.y, tilt: 0, left: 'blue', right: 'purple', highlight: lt >= L[1] && lt < L[2] });
      ents += fade(D.Podium({ x: PD.x, y: PD.y, highlight: win }), inA(lt, L[2] + .2));
      var over = name(SL, 'Parameters and tokens, together');
      over += rail('Scaling laws: how the error falls as they grow', 'ink', inA(lt, L[0] + .3));
      over += rail('Error: how wrong the next-token guesses are', 'violet', inA(lt, f(0, .6)), 1);
      over += cp(0, 'Chinchilla: a fixed budget', 'plain', inA(lt, L[1] + .3));
      over += cp(1, 'about 20 tokens per parameter', 'mint', inA(lt, f(1, .6)));
      over += fade(name(PD, 'Same compute'), inA(lt, L[2] + .2));
      over += cp(3, '1st: Chinchilla, 70B, 1.4T tokens', 'mint', inA(lt, f(2, .3)));
      over += cp(4, 'beaten: Gopher, 280B', 'sand', inA(lt, f(2, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    past: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = tall(-98, 77, [{ label: 'Chinchilla', p: .013, t: '200B' }, { label: 'Llama 3 8B', p: lt >= L[1] ? 1 : .013, t: lt >= L[1] ? '15T' : '' }], 150, 'tokens for an 8B model');
      var over = b.over + rail('Today’s models go far past 20', 'ink', inA(lt, L[0] + .3));
      over += cp(1, 'roughly 75 times longer', 'sand', inA(lt, f(1, .5)));
      over += cp(2, 'and the model still got better', 'mint', inA(lt, f(1, .8)), 'check');
      over += cp(4, '1,875 tokens per parameter', 'violet', inA(lt, L[2] + .3));
      over += cp(5, 'C ≈ 6 × 8B × 15T ≈ 7.2 × 10^23', 'plain', inA(lt, f(2, .6)));
      return { links: '', ents: b.ents, packets: '', over: over };
    },

    car: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var VN = G.container(-238, 21), CU = G.person(-98, 91), CO = G.coins(-308, 112, 1);
      var a = D.Connect(VN, CU, { heads: 'end' });
      var ents = D.Container({ x: VN.x, y: VN.y, mat: 'blue', label: 'van', highlight: lt < f(0, .5) }) + D.Person({ x: CU.x, y: CU.y, role: 'customer', face: 'left' }) + D.Coins({ x: CO.x, y: CO.y, stacks: [7] });
      var over = P({ x: CO.x, y: CO.y + 56, text: 'build it once', tone: 'plain' }) + name(CU, 'every trip: fuel');
      over += rail('Why spend extra compute on a small model?', 'ink', inA(lt, L[0] + .2));
      over += cp(0, 'building the van = training', 'violet', inA(lt, L[1] + .4));
      over += cp(1, 'a trip = one request', 'violet', inA(lt, f(1, .45)));
      over += cp(2, 'fuel = the serving cost', 'violet', inA(lt, f(1, .75)));
      over += cp(4, 'millions of trips: the lighter van wins', 'mint', inA(lt, L[2] + .3));
      over += cp(5, 'smaller, trained longer: cheaper to run', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(a.pts, lt, .8, 99, 1.1, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    serve: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GPU = G.gpu(154, 105), kv = lt >= L[2], grow = kv ? Math.min(.3, (lt - L[2]) / 12) : 0;
      var b = tall(-140, 70, [{ label: '16-bit', p: 1, t: '16 GB' }, { label: '8-bit', p: .5, t: '8 GB' }, { label: '4-bit', p: .25, t: '4 GB' }], 150, 'weights of an 8B model');
      var ents = fade(b.ents, inA(lt, L[1] + .2)) + D.Gpu({ x: GPU.x, y: GPU.y, memory: [{ f: .5, mat: 'blue' }].concat(kv ? [{ f: .05 + grow, mat: 'orange' }] : []), highlight: kv });
      var over = fade(b.over, inA(lt, L[1] + .2)) + name(GPU, kv ? 'weights + KV cache' : 'serving memory');
      over += rail('Each token: about 2 × N operations', 'ink', inA(lt, L[0] + .3));
      over += cp(0, '8B parameters: 16 GFLOPs per token', 'mint', inA(lt, f(0, .75)));
      over += cp(2, '2 bytes per parameter at 16-bit', 'plain', inA(lt, L[1] + .3));
      over += cp(3, 'KV cache: on top', 'sand', inA(lt, L[2] + .3));
      over += cp(4, 'grows with the context length', 'sand', inA(lt, f(2, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PD = G.podium(-182, 49), FM = G.form(-42, 119), own = lt >= L[1];
      var a = D.Connect(PD, FM, { heads: 'end', variant: 'dashed' });
      var ents = D.Podium({ x: PD.x, y: PD.y, highlight: !own }) + D.Form({ x: FM.x, y: FM.y, title: 'your test', rows: [{ label: 'test', mark: 'ok' }, { label: 'test', mark: 'ok' }, { label: 'test', mark: 'bad' }, {}], highlight: own });
      var over = name(PD, 'By parameter count') + P({ x: FM.x, y: G.under(FM) - 8, text: 'Your own test', tone: own ? 'mint' : 'plain' });
      over += rail('The parameter count alone ranks very little', 'ink', inA(lt, L[0] + .3));
      over += cp(1, 'small, trained long, can beat big and older', 'sand', inA(lt, f(0, .6)));
      over += rail('The lesson Picking a model', 'violet', inA(lt, L[1] + .3), 1);
      return { links: a.svg, ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = tall(-98, 77, [{ label: 'Chinchilla', p: .0107, t: '20' }, { label: 'Llama 3 8B', p: 1, t: '1,875' }], 150, 'tokens per parameter');
      var over = b.over + rail('A waste? No.', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'train once', 'plain', inA(lt, f(0, .5)));
      over += cp(1, 'serve on every request', 'mint', inA(lt, f(0, .75)));
      over += cp(3, 'C ≈ 6 × N × D', 'violet', inA(lt, L[1] + .3));
      over += cp(4, 'Chinchilla: about 20 per parameter', 'plain', inA(lt, f(1, .4)));
      over += cp(5, 'small models: far longer', 'mint', inA(lt, f(1, .75)), 'check');
      return { links: '', ents: b.ents, packets: '', over: over };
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
