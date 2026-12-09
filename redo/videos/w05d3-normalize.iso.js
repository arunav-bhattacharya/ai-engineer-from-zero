/* House 3D frames for "Normalize, and normalize again after a cut" (w05d3-normalize).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a recipe written for one serving: cross out an ingredient, and you scale the list back up. A dashed ring on the meaning map marks length one. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Keep the first 256', length: 'Length, and a divide', why: 'Why bother?', recipe: 'One serving', cut: 'The cut, in numbers', recipe2: 'The full recipe', guard: 'Normalize anyway', moral: 'The moral' };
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


  // the embedder -(V)-> one vector as a strip -(V)-> a meaning map
  var Ak = { emb: G.embedder(-280, 98), vec: { x: -112, y: 14 }, map: { x: 56, y: -70, s: 40 } };
  // one meaning map in the middle
  var Mp = { x: -84, y: 14, s: 56 };
  // recipe one -(U)-> the scales; recipe two -(V)-> the scales
  var Rp = { a: G.form(-252, -14), b: G.form(-252, 126), sc: G.scales(-112, 56) };
  // three numbers as a strip -(V)-> a meaning map
  var Ct = { vec: { x: -224, y: 84 }, map: { x: -56, y: 0, s: 56 } };
  // the docs -(U)-> your code -(V)-> the index; a question -(V)-> your code
  var Gd = { docs: G.docs(-252, -14), app: G.app(-112, 56), vdb: G.vdb(28, -14), q: G.person(-252, 126) };
  // a dashed ring of radius r (map units) on a meaning map: right = u + v, down = (u - v) / 2
  function ring(m, r, a, tone) {
    var rx = r * Math.SQRT2, ry = rx / 2;
    return fade('<ellipse cx="' + m.x + '" cy="' + m.y + '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="none" stroke="' + (tone || '#4f9a3a') + '" stroke-width="1.8" stroke-dasharray="5 4"/>', a);
  }
  function map(m, pts, arrows, hl, angle) { return D.MeaningMap({ x: m.x, y: m.y, s: m.s, points: pts, arrows: arrows, angle: angle, highlight: hl }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cut = lt >= f(0, .6);
      var bv = G.budget(Ak.vec.x, Ak.vec.y, 12), mo = G.meaningMap(Ak.map.x, Ak.map.y, Ak.map.s);
      var a = D.Connect(Ak.emb, bv, {}), b = D.Connect(bv, mo, {});
      var parts = [{ n: 4, label: 'first 256', mat: 'green' }, { n: 8, label: cut ? 'cut off' : 'the rest', mat: 'purple', dim: cut }];
      var pts = [{ u: 22, v: 16, color: cut ? RED : GREEN, label: cut ? 'length ?' : 'length 1', hi: true }];
      var ents = D.Embedder({ x: Ak.emb.x, y: Ak.emb.y }) + D.Budget({ x: Ak.vec.x, y: Ak.vec.y, cap: 12, parts: parts, highlight: cut && lt < L[1] }) +
        map(Ak.map, pts, [0], lt >= L[1]) + ring(Ak.map, 27, 1);
      var over = name(Ak.emb, 'Your model') + P({ x: bv.x - 70, y: bv.y - 42, text: '768 numbers', tone: 'plain' }) + name(mo, 'Length 1, on the ring');
      over += col(0, 'vectors of length 1', 'mint', inA(lt, f(0, .55)), 'check');
      over += col(1, 'keep the first 256', 'sand', inA(lt, f(0, .85)));
      over += col(3, 'still length 1?', 'violet', inA(lt, f(1, .4)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'mine') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    length: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, nrm = lt >= L[2];
      var pts = [{ u: 36, v: 48, color: ORANGE, label: '(1.2, 1.6)', dim: nrm }];
      if (nrm) pts.push({ u: 18, v: 24, color: GREEN, label: '(0.6, 0.8)', hi: true, tx: 4, ty: 30 });
      var ents = map(Mp, pts, nrm ? [0, 1] : [0], lt >= L[3]) + ring(Mp, 30, inA(lt, L[2]));
      var over = name(G.meaningMap(Mp.x, Mp.y, Mp.s), nrm ? 'Same direction, length 1' : 'A vector of two numbers');
      over += col(0, 'length: √(sum of the squares)', 'plain', inA(lt, f(0, .6)));
      over += col(2, '1.2² = 1.44', 'violet', inA(lt, f(1, .15)));
      over += col(3, '1.6² = 2.56', 'violet', inA(lt, f(1, .4)));
      over += col(4, 'sum 4, and √4 = 2', 'violet', inA(lt, f(1, .75)));
      over += col(6, 'divide each by 2', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(7, '0.6 and 0.8', 'mint', inA(lt, f(2, .7)), 'check');
      over += col(9, 'same direction, length 1', 'mint', inA(lt, f(3, .3)), 'check');
      return { links: '', ents: ents, packets: '', over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var pts = [{ u: 24, v: 32, color: GREEN, label: 'chunk' }, { u: 38, v: 11, color: ORANGE, label: 'question', tx: 18, ty: 28 }];
      var ents = map(Mp, pts, [0, 1], lt >= L[2] && lt < L[3], lt >= L[1] ? [0, 1] : null) + ring(Mp, 40, 1);
      var over = name(G.meaningMap(Mp.x, Mp.y, Mp.s), 'Two vectors of length 1');
      over += col(0, 'dot: multiply, then add', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'cosine: dot ÷ both lengths', 'violet', inA(lt, f(1, .3)));
      over += col(3, 'length 1: no division needed', 'mint', inA(lt, f(1, .75)), 'check');
      over += col(5, 'dot = cosine, and cheaper', 'mint', inA(lt, f(2, .4)), 'check');
      over += col(7, 'Ollama embed: length 1', 'plain', inA(lt, f(3, .3)), 'file');
      over += col(8, 'OpenAI: normalized too', 'plain', inA(lt, f(3, .75)), 'file');
      return { links: '', ents: ents, packets: '', over: over };
    },

    recipe: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, x1 = lt >= f(1, .2), up = lt >= f(1, .6);
      var a = D.Connect(Rp.a, Rp.sc, {}), b = D.Connect(Rp.b, Rp.sc, {});
      var ents = D.Form({ x: Rp.a.x, y: Rp.a.y, title: up ? 'Scaled up' : 'One serving', rows: [{ label: 'item one' }, { label: 'item two', mark: x1 ? 'bad' : null }, { label: 'item three' }], mat: x1 && !up ? 'orange' : 'green', highlight: lt >= L[1] && lt < L[2] }) +
        D.Form({ x: Rp.b.x, y: Rp.b.y, title: 'One serving', rows: [{ label: 'item one' }, { label: 'item two' }, { label: 'item three' }], mat: 'green' }) +
        D.Scales({ x: Rp.sc.x, y: Rp.sc.y, tilt: x1 && !up ? 1 : 0, left: 'green', right: 'green', highlight: lt < L[1] });
      var over = name(Rp.a, 'Dish A', 'file') + name(Rp.b, 'Dish B', 'file') + name(Rp.sc, 'Compare the lists');
      over += col(0, 'each recipe: one serving', 'plain', win(lt, f(0, .3), L[2]));
      over += col(1, 'cross out one item', 'danger', win(lt, f(1, .2), L[2]));
      over += col(2, 'scale the rest back up', 'mint', win(lt, f(1, .6), L[2]), 'check');
      over += rail('Map it, part by part', 'violet', inA(lt, L[2]));
      over += col(0, 'the recipe = the vector', 'violet', inA(lt, f(2, .3)));
      over += col(1, 'one serving = length 1', 'violet', inA(lt, f(2, .7)));
      over += col(2, 'cross out = the cut', 'violet', inA(lt, f(3, .3)));
      over += col(3, 'scale up = normalize again', 'violet', inA(lt, f(3, .7)));
      over += col(5, 'a length adds the squares', 'danger', inA(lt, f(4, .5)));
      over += col(6, 'and then takes a square root', 'danger', inA(lt, f(4, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .7, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cut: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cut = lt >= f(1, .5), nrm = lt >= L[4];
      var bv = G.budget(Ct.vec.x, Ct.vec.y, 3), mo = G.meaningMap(Ct.map.x, Ct.map.y, Ct.map.s);
      var a = D.Connect(bv, mo, { variant: cut ? 'solid' : 'dashed' });
      var parts = [{ n: 1, label: '0.48', mat: 'green' }, { n: 1, label: '0.36', mat: 'green' }, { n: 1, label: '0.8', mat: 'purple', dim: cut }];
      var pts = cut ? [{ u: 19, v: 14, color: RED, label: '(0.48, 0.36)', dim: nrm, ty: 30, tx: -6 }] : [];
      if (nrm) pts.push({ u: 32, v: 24, color: GREEN, label: '(0.8, 0.6)', hi: true });
      var ents = D.Budget({ x: Ct.vec.x, y: Ct.vec.y, cap: 3, parts: parts, highlight: lt < f(1, .5) }) + map(Ct.map, pts, nrm ? [0, 1] : (cut ? [0] : []), lt >= L[2]) + ring(Ct.map, 40, 1);
      var over = P({ x: bv.x - 42, y: bv.y + 40, text: 'A unit vector', tone: 'plain' }) + name(mo, nrm ? 'Back on the ring' : (cut ? 'Shorter than 1' : 'The ring: length 1'), null, nrm ? 'mint' : (cut ? 'danger' : 'plain'));
      over += col(0, '0.48² + 0.36² + 0.8² = 1', 'plain', inA(lt, f(1, .2)));
      over += col(1, 'keep the first two', 'sand', inA(lt, f(1, .6)));
      over += col(3, 'squares: 0.36, so √ = 0.6', 'danger', inA(lt, f(2, .4)));
      over += col(4, 'not a unit vector', 'danger', inA(lt, f(3, .2)));
      over += col(5, 'the scores drift', 'danger', inA(lt, f(3, .6)));
      over += col(7, '÷ 0.6: 0.8 and 0.6', 'mint', inA(lt, f(4, .4)), 'check');
      var pk = cut ? loop(a.pts, lt, f(1, .6), 99, 1.3, nrm ? 'mine' : 'poison') : '';
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    recipe2: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var act = lt < L[1] ? Math.min(2, Math.floor(cl((lt - L[0]) / (E[0] - L[0])) * 3)) : (lt < L[2] ? 0 : (lt < L[3] ? 2 : 3));
      var steps = [{ title: 'Layer norm', text: 'Average 0, spread 1', mat: 'blue' }, { title: 'Cut', text: 'Keep the first part', mat: 'yellow' }, { title: 'Normalize', text: 'Divide by the length', mat: 'green' }];
      var ents = D.Tiles({ x: 0, y: -118, w: 172, h: 88, gap: 46, cols: 3, steps: steps, active: act, fade: false });
      var over = rail('Nomic: the full recipe to shorten a vector', 'violet', inA(lt, f(0, .2)));
      over += pill(-218, 30, 'shift and scale the numbers', 'plain', inA(lt, f(1, .3)));
      over += pill(218, 30, 'EmbeddingGemma 2: same rule', 'plain', inA(lt, f(2, .4)), 'file');
      over += pill(0, 96, 'numpy: v / np.linalg.norm(v)', 'mint', inA(lt, f(3, .3)));
      over += pill(0, 136, 'matrix: axis=1, keepdims=True', 'mint', inA(lt, f(3, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Gd.docs, Gd.app, {}), c = D.Connect(Gd.q, Gd.app, {}), b = D.Connect(Gd.app, Gd.vdb, {});
      var ents = D.Docs({ x: Gd.docs.x, y: Gd.docs.y, count: 7 }) + D.Person({ x: Gd.q.x, y: Gd.q.y, role: 'customer', face: 'right' }) +
        D.App({ x: Gd.app.x, y: Gd.app.y, highlight: lt < L[2] }) + D.VectorDB({ x: Gd.vdb.x, y: Gd.vdb.y, highlight: lt >= L[2] });
      var over = name(Gd.docs, 'At ingest', 'file') + name(Gd.q, 'Each question', 'user') + name(Gd.app, 'Normalize') + name(Gd.vdb, 'The index', 'database');
      over += col(0, 'every vector, every time', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(1, 'it costs almost nothing', 'plain', inA(lt, f(0, .8)));
      over += col(3, 'safe when you switch models', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(4, 'safe when you shorten them', 'mint', inA(lt, f(1, .7)), 'check');
      over += col(6, 'the same angle, the same match', 'violet', inA(lt, f(2, .35)));
      over += col(7, 'only the scores line up', 'violet', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, .8, 99, 1.3, 'req') + loop(b.pts, lt, 1.4, 99, 1.3, 'mine');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, nrm = lt >= f(0, .55);
      var pts = [{ u: 19, v: 14, color: RED, label: 'after the cut', dim: nrm, ty: 30, tx: -6 }];
      if (nrm) pts.push({ u: 32, v: 24, color: GREEN, label: 'normalized', hi: true });
      var ents = map(Mp, pts, nrm ? [0, 1] : [0], lt >= L[1] && lt < L[2]) + ring(Mp, 40, 1);
      var over = name(G.meaningMap(Mp.x, Mp.y, Mp.s), 'Back to length 1', null, 'mint');
      over += col(0, 'a cut: shorter than 1', 'danger', inA(lt, f(0, .3)));
      over += col(1, 'so normalize again', 'mint', inA(lt, f(0, .7)), 'check');
      over += col(3, 'divide by the length', 'violet', inA(lt, f(1, .2)));
      over += col(4, 'after any cut: divide again', 'violet', inA(lt, f(1, .6)));
      over += rail('Next: store the vectors', 'violet', inA(lt, L[2] + .2), 1);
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
