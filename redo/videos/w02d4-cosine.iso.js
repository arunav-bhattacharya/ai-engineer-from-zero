/* House 3D frames for "Cosine similarity, worked by hand" (w02d4-cosine).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The numbers are the lesson's worked example: query [0.9, 0.1, 0.0], A [0.8, 0.2, 0.0], B [0.1, 0.9, 0.1], C [0.0, 0.1, 0.9].
   A vector is a group of three bars (payment, login, food) along U. The map of meaning is the one from
   "Where embedding numbers come from", with the same pin spots; its 2D arrows are squashed and only show the angles. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'How close is close?', tiny: 'Three numbers each', point: 'Two people point', dot: 'The dot product', lengths: 'Lengths, then divide',
    rank: 'Make a guess', name: 'Cosine similarity', normal: 'Normalize first', db: 'Let the database do it', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var lerp = function (a, b, f) { return a + (b - a) * f; };
  var COL = function (k) { return { x: 282, y: -100 + 34 * k }; };

  // the map of meaning: payments on the right, passwords at the back, recipes at the front (same spots as the first video)
  var M = G.meaningMap(-112, 42, 104), MAP_NAME = { x: -102, y: 176 };
  var OR = '#f3b47f', BL = '#a9c5e8', GR = '#9fd28f';
  var PQ = { u: 62, v: 52, color: OR, label: 'card payment failed', hi: true }, PA = { u: 70, v: 39, color: OR, label: 'payment declined', ty: 36 };
  var PB = { u: -36, v: 72, color: BL, label: 'reset your password' }, PC = { u: 53, v: -61, color: GR, label: 'banana bread' };
  function map(o) {
    return D.MeaningMap({ x: M.x, y: M.y, s: 104, points: o.points, arrows: o.arrows, angle: o.angle, highlight: o.hi }) +
      (o.circle ? '<ellipse cx="' + M.x + '" cy="' + M.y + '" rx="' + (o.circle * 1.414).toFixed(1) + '" ry="' + (o.circle * .707).toFixed(1) + '" fill="none" stroke="#4f9a3a" stroke-width="1.4" stroke-dasharray="4 3"/>' : '');
  }
  var mapName = function (t, tone) { return P({ x: MAP_NAME.x, y: MAP_NAME.y, text: t || 'Map of meaning (squashed to 2D)', tone: tone || 'plain' }); };

  // a vector as three bars along U: payment (orange), login (blue), food (green); 80 px for 1.0
  var MAT = ['orange', 'blue', 'green'];
  function group(x, y, vals, a, hiK) {
    var s = '';
    for (var k = 0; k < 3; k++) {
      var d = (k - 1) * 20, bx = x + d, by = y + d / 2, h = Math.max(2, vals[k] * 80 * ease(a));
      s += D.prism(bx, by - h, 7, 7, h, MAT[k], { sw: hiK === k ? 2.2 : 1.1 });
    }
    return s;
  }
  var VQ = [.9, .1, 0], VA = [.8, .2, 0], VB3 = [.1, .9, .1], VC = [0, .1, .9];

  // the analogy: two people on one spot, two parallel arms along V toward a tower
  var PP = { p1: G.person(-252, 70), p2: G.person(-196, 98), tower: { x: -14, y: -35 } };
  function arm(x, y, len, col) {
    var ex = x + len, ey = y - len / 2, ux = .894, uy = -.447, bx = ex - ux * 9, by = ey - uy * 9;
    return '<path d="M' + x + ' ' + y + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" stroke="#211e1b" stroke-width="4.4" stroke-linecap="round"/>' +
      '<path d="M' + x + ' ' + y + ' L' + bx.toFixed(1) + ' ' + by.toFixed(1) + '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ' L' + (bx - uy * 5).toFixed(1) + ' ' + (by + ux * 5).toFixed(1) + ' L' + (bx + uy * 5).toFixed(1) + ' ' + (by - ux * 5).toFixed(1) + ' Z" fill="' + col + '" stroke="#211e1b" stroke-width="1"/>';
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var pts = [PQ, PA, PB, PC].map(function (p, i) { return lt >= f(0, i === 0 ? .1 : .3 + .2 * i) ? p : Object.assign({}, p, { dim: true, label: '' }); });
      var ents = map({ points: pts, arrows: lt >= L[1] ? [0, 1, 2, 3] : [] });
      var over = mapName() + rail('Close belongs together. But how close?', 'ink', inA(lt, L[1] + .2));
      over += pill(COL(0).x, COL(0).y + 40, 'the query', 'sand', inA(lt, f(0, .1)));
      over += pill(COL(1).x, COL(1).y + 40, '3 help snippets in your store', 'plain', inA(lt, f(0, .4)));
      over += rail('Which comes back first, and by how much? Pause, and make a guess.', 'violet', inA(lt, f(1, .5)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    tiny: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var GS = [[-252, 112, VQ, 'query', f(2, .05)], [-140, 56, VA, 'doc A: payment declined', f(2, .6)], [-28, 0, VB3, 'doc B: reset your password', f(3, .05)], [84, -56, VC, 'doc C: banana bread', f(3, .55)]];
      var ents = '', over = rail('Shrink it: three made-up numbers each', 'ink', inA(lt, L[0] + .3));
      GS.forEach(function (g) { var a = inA(lt, g[4]); ents += a > 0 ? group(g[0], g[1], g[2], a) : ''; over += pill(g[0], g[1] + 34, g[3], 'plain', a); });
      over += pill(COL(0).x, COL(0).y, 'orange: payment', 'sand', inA(lt, f(1, .1)));
      over += pill(COL(1).x, COL(1).y, 'blue: login', 'plain', inA(lt, f(1, .2)));
      over += pill(COL(2).x, COL(2).y, 'green: food', 'mint', inA(lt, f(1, .3)));
      over += pill(COL(3).x, COL(3).y, 'real dimensions: no labels', 'violet', inA(lt, f(1, .6)));
      over += pill(COL(4).x, COL(4).y + 16, 'query [0.9, 0.1, 0.0]', 'plain', inA(lt, f(2, .05)));
      over += pill(COL(5).x, COL(5).y + 16, 'A [0.8, 0.2, 0.0]', 'plain', inA(lt, f(2, .6)));
      over += pill(COL(6).x, COL(6).y + 16, 'B [0.1, 0.9, 0.1]', 'plain', inA(lt, f(3, .05)));
      over += pill(COL(7).x, COL(7).y + 16, 'C [0.0, 0.1, 0.9]', 'plain', inA(lt, f(3, .55)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    point: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var T = PP.tower, TH = 96, aOn = lt >= f(0, .45);
      var ents = '<ellipse cx="-224" cy="' + (PP.p2.y + 26) + '" rx="62" ry="31" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6"/>';
      ents += D.prism(T.x, T.y - TH, 16, 16, TH, 'slab', { sw: 1.5 }) + D.prism(T.x, T.y - TH - 10, 9, 9, 10, 'orange', { sw: 1.2 });
      ents += D.Person({ x: PP.p1.x, y: PP.p1.y, role: 'person', face: 'right' }) + D.Person({ x: PP.p2.x, y: PP.p2.y, role: 'engineer', face: 'right', hold: 'none' });
      if (aOn) {
        var g = ease((lt - f(0, .45)) / 1.2);
        ents += arm(PP.p1.x + 6, PP.p1.y + 14, 150 * g, OR) + arm(PP.p2.x + 6, PP.p2.y + 14, 64 * g, OR);
      }
      var over = P({ x: T.x + 70, y: T.y + 4, text: 'The tower', tone: 'plain' }) + pill(-224, PP.p2.y + 70, 'One spot', 'mint', 1);
      over += pill(-110, -30, 'a long arm', 'sand', inA(lt, f(0, .75)) * (lt < L[2] ? 1 : 0));
      over += pill(-170, 30, 'a short arm', 'sand', inA(lt, f(0, .85)) * (lt < L[2] ? 1 : 0));
      over += rail('Same way, same answer. Arm length changes nothing.', 'ink', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      var MAP = [['the spot = zero, where vectors start', f(2, .1)], ['an arm = a vector', f(2, .3)], ['the way it points = the meaning', f(2, .45)], ['arm length = vector length: ignored', f(2, .7)]];
      MAP.forEach(function (m, i) { over += pill(COL(i).x - 10, COL(i).y + 30, m[0], 'violet', inA(lt, m[1])); });
      over += rail('The picture breaks: 3 directions for people', 'sand', inA(lt, L[3]));
      over += pill(COL(5).x - 10, COL(5).y + 30, 'the local model: 768 directions', 'sand', inA(lt, f(3, .55)));
      over += pill(COL(6).x - 10, COL(6).y + 30, 'the same math', 'mint', inA(lt, f(3, .85)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    dot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var step = lt < L[1] ? -1 : lt < f(1, .3) ? 0 : lt < f(1, .55) ? 1 : lt < f(1, .8) ? 2 : 3;
      var Q1 = { x: -252, y: 56 }, A1 = { x: -140, y: 0 }, R = { x: -28, y: -56 };
      var ents = group(Q1.x, Q1.y, VQ, 1, step >= 0 && step < 3 ? step : null) + group(A1.x, A1.y, VA, 1, step >= 0 && step < 3 ? step : null);
      var h1 = .72 * 80 * (step >= 0 ? ease((lt - L[1]) / .8) : 0), h2 = .02 * 80 * (step >= 1 ? 1 : 0);
      if (h1 > 0) ents += D.prism(R.x, R.y - h1, 10, 10, h1, 'orange', { sw: 1.2 }) + (h2 ? D.prism(R.x, R.y - h1 - h2, 10, 10, h2, 'blue', { sw: 1 }) : '');
      var over = pill(Q1.x, Q1.y + 34, 'query', 'plain', 1) + pill(A1.x, A1.y + 34, 'doc A', 'plain', 1) + fade(pill(R.x + 64, R.y + 26, 'the dot product', step >= 3 ? 'mint' : 'plain', 1), inA(lt, L[1]));
      over += rail('Multiply matching numbers, then add them', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, '0.9 x 0.8 = 0.72', 'sand', inA(lt, L[1] + .1));
      over += pill(COL(2).x, COL(2).y, '0.1 x 0.2 = 0.02', 'plain', inA(lt, f(1, .3)));
      over += pill(COL(3).x, COL(3).y, '0.0 x 0.0 = 0', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y + 10, 'dot(q, A) = 0.74', 'mint', inA(lt, f(1, .8)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    lengths: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = map({ points: [PQ, PA], arrows: [0, 1], angle: lt >= L[2] ? [0, 1] : null, hi: lt >= f(2, .7) });
      var over = mapName() + rail('Length: the square root of a vector dotted with itself', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += rail('Then divide', 'ink', inA(lt, L[2] + .1));
      over += pill(COL(1).x, COL(1).y, '|q| = sqrt(0.81 + 0.01) = 0.906', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, '|A| = sqrt(0.64 + 0.04) = 0.825', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(3).x, COL(3).y + 16, '0.74 / (0.906 x 0.825)', 'plain', inA(lt, f(2, .15)));
      over += pill(COL(4).x, COL(4).y + 16, '= 0.991', 'mint', inA(lt, f(2, .55)), 'check');
      over += pill(COL(5).x, COL(5).y + 16, 'almost the same direction', 'mint', inA(lt, f(2, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    rank: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ang = lt >= L[2] ? [0, 2] : lt >= L[1] ? [0, 3] : [0, 1];
      var pts = [PQ, PA, PB, PC].map(function (p, i) { return Object.assign({}, p, { hi: i === 0 || (i === 3 && lt >= L[1] && lt < L[2]) || (i === 2 && lt >= L[2] && lt < L[3]) }); });
      var ents = map({ points: pts, arrows: [0, 1, 2, 3], angle: ang });
      var over = mapName() + rail('Which one scores near zero? Pause, and make a guess.', 'violet', inA(lt, f(0, .4)) * (lt < L[1] ? 1 : 0), 1);
      over += pill(COL(1).x, COL(1).y, 'A: 0.991', 'mint', 1);
      over += pill(COL(2).x, COL(2).y, 'C: 0.012, a right angle: unrelated', 'plain', inA(lt, f(1, .45)));
      over += pill(COL(3).x, COL(3).y, 'B: 0.218, a little payment', 'plain', inA(lt, f(2, .6)));
      over += pill(COL(5).x, COL(5).y, 'ranking: A, then B, then C', 'violet', inA(lt, L[3] + .2), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    name: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var long = lt >= L[2] + 2.4, PA2 = { u: 94, v: 52, color: OR, label: 'a longer arrow, same way', ty: 36 };
      var ents = map({ points: [PQ, long ? PA2 : PA], arrows: [0, 1], angle: [0, 1] });
      var over = mapName() + rail('Cosine similarity = dot product / (product of lengths)', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, '1: the same direction', 'mint', inA(lt, L[1] + .1));
      over += pill(COL(2).x, COL(2).y, 'near 0: unrelated', 'plain', inA(lt, f(1, .55)));
      over += pill(COL(4).x, COL(4).y, 'meaning lives in the direction', 'violet', inA(lt, f(2, .3)));
      over += pill(COL(5).x, COL(5).y, 'a longer arrow: the same score', 'mint', inA(lt, f(2, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    normal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = ease((lt - f(0, .4)) / 1.4), R = 62;
      var nq = { u: lerp(PQ.u, PQ.u * R / 80.9, g), v: lerp(PQ.v, PQ.v * R / 80.9, g), label: '' }, na = { u: lerp(PA.u, PA.u * R / 80.2, g), v: lerp(PA.v, PA.v * R / 80.2, g), label: '' };
      var ents = map({ points: [Object.assign({}, PQ, nq), Object.assign({}, PA, na)], arrows: [0, 1], angle: [0, 1], circle: g > 0 ? R : 0, hi: lt >= L[1] && lt < L[2] });
      var over = mapName(g > .5 ? 'Every vector: length 1' : null, g > .5 ? 'mint' : 'plain') + rail('Normalize: divide each vector by its length', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, 'q / 0.906 = [0.994, 0.110, 0.000]', 'plain', inA(lt, f(0, .6)));
      over += pill(COL(1).x, COL(1).y, 'A / 0.825 = [0.970, 0.243, 0.000]', 'plain', inA(lt, f(0, .8)));
      over += pill(COL(2).x, COL(2).y, 'dot = 0.964 + 0.027 = 0.991', 'mint', inA(lt, f(1, .5)), 'check');
      over += pill(COL(4).x, COL(4).y, 'many models: already length 1', 'plain', inA(lt, L[2] + .2));
      over += pill(COL(5).x, COL(5).y, 'plain dot product: less work', 'mint', inA(lt, f(2, .7)));
      over += pill(COL(6).x, COL(6).y + 10, 'shortened vectors? normalize again', 'sand', inA(lt, L[3] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },

    db: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var DB = G.vdb(-252, 42), CS = [[-84, 84, .009, 'A 0.009', 'mint'], [-28, 56, .782, 'B 0.782', 'plain'], [28, 28, .988, 'C 0.988', 'plain']];   // columns along V
      var ents = D.VectorDB({ x: DB.x, y: DB.y, hit: lt >= L[2] ? ['#f3b47f'] : [] });
      var over = name(DB, 'Postgres + pgvector, or Oracle 26ai') + rail('The database does the math', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += rail('A distance: 1 minus the similarity. Smaller is closer.', 'sand', inA(lt, L[1] + .2));
      var g = ease((lt - L[2]) / 1.2);
      if (g > 0) CS.forEach(function (c, i) { var h = Math.max(2, c[2] * 100 * g); ents += D.prism(c[0], c[1] - h, 10, 10, h, i === 0 ? 'green' : 'slab', { sw: 1.2 }); over += pill(c[0], c[1] - h - 30, c[3], c[4], inA(lt, L[2] + .4 + .5 * i)); });
      over += pill(-28, 128, 'sort the smallest first', 'mint', inA(lt, f(2, .7)), 'check');
      over += pill(COL(1).x, COL(1).y, 'default metric: cosine', 'plain', inA(lt, f(0, .75)));
      over += pill(COL(3).x, COL(3).y + 20, 'scores: only within one model', 'violet', inA(lt, f(3, .3)));
      over += pill(COL(4).x, COL(4).y + 20, 'rank first, then test any cut-off', 'mint', inA(lt, f(3, .75)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = map({ points: [PQ, Object.assign({}, PA, { hi: true }), PB, PC], arrows: [0, 1], angle: [0, 1], hi: true });
      var over = mapName() + rail('Card payment failed: payment declined comes back first', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(1).x, COL(1).y, 'payment declined: 0.991', 'mint', inA(lt, f(0, .6)), 'check');
      over += rail('Cosine: the dot product over the lengths', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(COL(3).x, COL(3).y, 'the angle, not the size', 'mint', inA(lt, f(1, .6)));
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
