/* House 3D frames for "Total and active parameters" (w02d8-moe).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The feed-forward part is a row of 8 expert bricks; the router is a signpost; the analogy is a clinic with specialists.
   The bars for total and active parameters use the lesson's numbers (117B and 5.1B for gpt-oss-120b) to scale. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Two sizes', plain: 'The same transformer', pain: 'Every parameter, every token', clinic: 'A clinic with specialists', name: 'A mixture of experts',
    two: 'Total and active', oss: 'One open-weight model', hybrid: 'Cheaper layer types', guard: 'Where the picture breaks', moral: 'The moral' };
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
  // the feed-forward part as 8 expert bricks in a row along V, 2 cells apart; the router is a signpost in front
  var EX = function (k) { return { x: -140 + 28 * k, y: 84 - 14 * k }; };
  var RT = G.signpost(-238, 63), TKN = G.brick(-322, 21, 2);
  function experts(on, dense) {
    var s = '';
    for (var k = 7; k >= 0; k--) {
      var p = EX(k), a = dense || on.indexOf(k) >= 0;
      s += D.Brick({ x: p.x, y: p.y, n: 1, mat: a ? (dense ? 'blue' : 'green') : 'slab', highlight: a && !dense, dim: !a && on.length > 0 });
    }
    return s;
  }
  function router(lt, word, t0, show) {
    var a = D.Connect(TKN, RT, { heads: 'end' });
    var ents = D.Brick({ x: TKN.x, y: TKN.y, n: 2, label: word, mat: 'purple' }) + (show ? D.Signpost({ x: RT.x, y: RT.y, arms: [{ dir: 'V', label: 'pick', on: true }] }) : '');
    return { links: a.svg, ents: ents, pk: loop(a.pts, lt, t0, 99, 1.1, 'req') };
  }
  var NAMEX = function (t, tone, x, y) { return P({ x: x == null ? 14 : x, y: y == null ? 124 : y, text: t, tone: tone || 'plain' }); };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = D.Odds({ x: -140, y: 63, bars: [{ label: 'model 1', p: 1, t: '117B' }, { label: 'model 2', p: .043, t: '5B' }], gap: 4, max: 150, pct: true, mat: 'blue' });
      ents += fade(D.Stopwatch({ x: 98, y: 28, value: .5 }), inA(lt, L[1] + .2));
      var over = pill(-140, 140, 'parameters stored', 'plain', 1) + fade(P({ x: 98, y: 92, text: 'compute per token?', tone: 'sand' }), inA(lt, L[1] + .2));
      over += rail('117 billion against 5 billion', 'ink', inA(lt, L[0] + .3));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    plain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < L[1] ? 3 : (lt < f(1, .6) ? 2 : (lt < L[2] ? 0 : 1));
      var layers = [{ name: 'scores for every next token', mat: 'yellow' }, { name: 'block: attention + feed-forward', mat: 'blue' }, { name: 'block: attention + feed-forward', mat: 'blue' }, { name: 'tokens become vectors', mat: 'purple' }];
      var ents = D.Stack({ x: -224, y: -77, hu: 36, hv: 36, t: 10, gap: 24, layers: layers, hot: hot, side: 'right' });
      var over = rail('The transformer from the lesson on attention', 'ink', inA(lt, L[0] + .3));
      over += cp(4, 'parameters = learned numbers', 'violet', inA(lt, L[2] + .3));
      over += cp(5, 'also called weights', 'violet', inA(lt, f(2, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    pain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = router(lt, 'pay', .5, false), slow = lt >= L[1];
      var ents = r.ents + experts([], true) + fade(D.Stopwatch({ x: 154, y: 49, value: .85 }) + D.Coins({ x: 238, y: 84, stacks: [8] }), inA(lt, L[1] + .2));
      var over = NAMEX('a plain model: every parameter runs', 'danger') + rail('A bigger model can store more', 'ink', inA(lt, L[0] + .3));
      over += fade(P({ x: 196, y: 150, text: 'slower and costlier per token', tone: 'sand' }), inA(lt, L[1] + .3));
      over += rail('The wish: store a lot, run only a little', 'violet', inA(lt, f(1, .6)), 1);
      var pk = '';
      return { links: '', ents: ents, packets: pk, over: over };
    },

    clinic: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var PT = G.person(-322, 7), FD = G.person(-238, 49), seen = lt >= f(0, .5) ? [1, 4] : [];
      var a = D.Connect(PT, FD, { heads: 'end' });
      var ROLE = ['teacher', 'engineer', 'librarian', 'teacher', 'engineer', 'librarian'], ents = '';
      ents += D.Person({ x: PT.x, y: PT.y, role: 'customer', face: 'right' }) + D.Person({ x: FD.x, y: FD.y, role: 'agent', face: 'right', highlight: lt < f(0, .5) });
      for (var k = 5; k >= 0; k--) {
        var x = -126 + 42 * k, y = 105 - 21 * k, on = seen.indexOf(k) >= 0;
        ents += D.Person({ x: x, y: y, role: ROLE[k], face: 'left', highlight: on, dim: seen.length > 0 && !on });
      }
      var over = name(PT, 'Patient') + name(FD, 'Front desk') + P({ x: 0, y: 168, text: 'Specialists', tone: 'plain' });
      over += rail('A big clinic with many specialists', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'patients = tokens', 'violet', inA(lt, L[1] + .4));
      over += cp(1, 'specialists = experts', 'violet', inA(lt, f(1, .45)));
      over += cp(2, 'front desk = router', 'violet', inA(lt, f(1, .75)));
      over += rail('The building holds them all. A visit pays for two.', 'mint', inA(lt, L[2] + .3), 1);
      var pk = loop(a.pts, lt, .6, 99, 1.2, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    name: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var second = lt >= f(1, .6), on = lt < L[1] ? [] : (second ? [2, 6] : [1, 5]);
      var r = router(lt, second ? 'due' : 'pay', L[1] + .2, true);
      var ents = r.ents + experts(on, false);
      var over = NAMEX('experts: small feed-forward blocks') + name(RT, 'Router', 'zap');
      over += rail('Mixture of experts (MoE)', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'the feed-forward part splits', 'plain', inA(lt, f(0, .5)));
      over += cp(1, 'a router picks a few per token', 'mint', inA(lt, L[1] + .3));
      over += cp(2, 'the rest sit idle', 'plain', inA(lt, f(1, .4)));
      over += cp(3, 'the next token: other experts', 'sand', inA(lt, f(1, .7)));
      return { links: lt >= L[1] ? r.links : '', ents: ents, packets: lt >= L[1] ? r.pk : '', over: over };
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GP = G.gpu(112, 112), SW = G.stopwatch(238, 49), act = lt >= L[1];
      var r = router(lt, 'pay', .4, true);
      var ents = r.ents + experts([1, 5], false) + D.Gpu({ x: GP.x, y: GP.y, memory: [{ f: .9, mat: 'green' }], highlight: !act });
      ents += fade(D.Stopwatch({ x: SW.x, y: SW.y, value: .2 }), inA(lt, L[1] + .2));
      var over = NAMEX('total: all 8 experts. active: 2', null, -42, 128) + name(GP, 'Memory: the total') + fade(P({ x: SW.x, y: SW.y + 64, text: 'Speed: the active', tone: 'mint' }), inA(lt, L[1] + .2));
      over += cp(0, 'total parameters: everything stored', 'plain', inA(lt, L[0] + .3));
      over += cp(1, 'sets the memory you need', 'violet', inA(lt, f(0, .7)));
      over += cp(2, 'active: what runs for one token', 'plain', inA(lt, L[1] + .3));
      over += cp(3, 'sets the speed and compute cost', 'violet', inA(lt, f(1, .6)));
      return { links: r.links, ents: ents, packets: r.pk, over: over };
    },

    oss: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var MD = G.model(-266, 0), GP = G.gpu(140, 105), mem = lt >= L[2];
      var ents = D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] }) + fade(D.Odds({ x: -56, y: 77, bars: [{ label: 'total', p: 1, t: '117B' }, { label: 'active', p: .044, t: '5.1B' }], gap: 4, max: 150, pct: true, pick: 1, mat: 'blue' }), inA(lt, L[1] + .2));
      ents += fade(D.Gpu({ x: GP.x, y: GP.y, memory: [{ f: .8, mat: 'purple' }], highlight: mem }), inA(lt, L[2] + .2));
      var over = name(MD, 'gpt-oss-120b, open weights', 'zap');
      over += rail('An open-weight model from OpenAI', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'each token: 4 of 128 experts', 'mint', inA(lt, f(0, .6)));
      over += fade(P({ x: -56, y: 150, text: 'total and active parameters', tone: 'plain' }), inA(lt, L[1] + .2));
      over += fade(name(GP, 'about 80 GB of memory'), inA(lt, L[2] + .2));
      over += cp(2, 'compute per token: like a 5B model', 'mint', inA(lt, f(2, .55)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    hybrid: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt < L[2]) {
        var n = Math.min(7, 3 + Math.floor(Math.max(0, lt - L[1]) / 1.2));
        var ents = D.PairGrid({ x: -168, y: 56, n: n, c: 12, mask: true }) + fade(D.Form({ x: 70, y: 35, title: 'summary', rows: [{}, {}, { short: true }], highlight: lt >= L[1] }), inA(lt, L[1] + .2));
        var over = P({ x: -168, y: 140, text: 'attention: grows with the input', tone: 'sand' }) + fade(P({ x: 70, y: 113, text: 'state-space: stays flat', tone: 'mint' }), inA(lt, L[1] + .2));
        over += rail('Some models mix in cheaper layer types', 'ink', inA(lt, L[0] + .3));
        over += rail('A running summary of fixed size', 'mint', inA(lt, L[1] + .3), 1);
        return { links: '', ents: ents, packets: '', over: over };
      }
      var gr = [{ name: 'transformer block', mat: 'blue' }, { name: 'Mamba-2 layer', mat: 'green' }, { name: 'Mamba-2 layer', mat: 'green' }];
      var qw = [{ name: 'attention', mat: 'blue' }, { name: 'Gated Delta', mat: 'green' }, { name: 'Gated Delta', mat: 'green' }, { name: 'Gated Delta', mat: 'green' }];
      var qOn = lt >= L[3];
      var ents2 = D.Stack({ x: -266, y: -56, hu: 26, hv: 26, t: 8, gap: 16, layers: gr, hot: qOn ? null : 1, side: 'right' });
      ents2 += fade(D.Stack({ x: 14, y: -56, hu: 26, hv: 26, t: 8, gap: 16, layers: qw, hot: qOn ? 1 : null, side: 'right' }), inA(lt, L[3] + .2));
      var over2 = P({ x: -266, y: 70, text: 'Granite 4 from IBM', tone: 'plain' }) + P({ x: -266, y: 104, text: '9 Mamba-2 layers per block', tone: 'mint' });
      over2 += rail('To save memory on long inputs', 'ink', inA(lt, L[2] + .3));
      over2 += fade(P({ x: 14, y: 90, text: 'Qwen 3.5: 3 of every 4 layers', tone: 'plain' }) + P({ x: 14, y: 124, text: 'larger models: also sparse MoE', tone: 'violet' }), inA(lt, L[3] + .3));
      over2 += fade(P({ x: 14, y: 158, text: 'the small model you run: dense', tone: 'sand' }), inA(lt, f(3, .8)));
      return { links: '', ents: ents2, packets: '', over: over2 };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GP = G.gpu(112, 112);
      var ents = experts([1, 5], false) + D.Gpu({ x: GP.x, y: GP.y, memory: [{ f: .9, mat: 'green' }], highlight: lt < L[1] });
      var over = NAMEX('idle experts stay in memory', 'danger', -42, 128) + name(GP, 'Memory holds all of them');
      over += rail('The clinic picture breaks at one point', 'ink', inA(lt, L[0] + .3));
      over += cp(0, 'a clinic sends idle staff home', 'plain', inA(lt, f(0, .35)));
      over += cp(1, 'a model keeps every expert', 'danger', inA(lt, f(0, .7)));
      over += rail('Do not rank models by parameter count', 'danger', inA(lt, L[1] + .3), 1);
      over += cp(3, 'read total and active', 'mint', inA(lt, f(1, .4)), 'check');
      over += cp(4, 'memory, speed and price', 'violet', inA(lt, f(1, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GP = G.gpu(140, 105), SW = G.stopwatch(-266, 21);
      var ents = D.Odds({ x: -56, y: 77, bars: [{ label: 'total', p: 1, t: '117B' }, { label: 'active', p: .044, t: '5.1B' }], gap: 4, max: 150, pct: true, pick: 1, mat: 'blue' });
      ents += D.Gpu({ x: GP.x, y: GP.y, memory: [{ f: .8, mat: 'purple' }], highlight: lt >= L[1] }) + D.Stopwatch({ x: SW.x, y: SW.y, value: .2 });
      var over = name(GP, 'Memory: the total') + P({ x: SW.x, y: SW.y + 64, text: 'Speed: the active', tone: 'mint' });
      over += rail('More compute per token? About the same.', 'ink', inA(lt, f(0, .5)));
      over += cp(0, 'with 5 billion active', 'mint', inA(lt, f(0, .8)));
      over += cp(2, 'but far more memory', 'sand', inA(lt, L[1] + .3));
      return { links: '', ents: ents, packets: '', over: over };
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
