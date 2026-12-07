/* House 3D frames for "Where embedding numbers come from" (w02d4-training).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The chain: the customer (or the text pairs) -(U, 7)-> the embedding model -(V, 13)-> the map of meaning (a MeaningMap,
   half size 80) -(U, 15)-> a vector store. On the map, a point at local (u, v) sits right by u + v and down by (u - v) / 2.
   The bars in "labels" use the query vector of the worked example, [0.9, 0.1, 0.0]; the 24 bars after it are illustrative. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', model: 'A model that writes numbers', labels: 'Does each number have a job?', cafeteria: 'A cafeteria with no seating plan',
    train: 'Pull pairs close, push the rest apart', token: 'Token embedding, text embedding', limits: 'What close really means', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, dx, tone) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: -120, y: row ? -136 : -170, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function say(x, y, text, from, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: 'bl', max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var lerp = function (a, b, f) { return a + (b - a) * f; };

  var A = { side: G.person(-280, 70), docs: G.docs(-280, 70), emb: G.embedder(-182, 119), map: G.meaningMap(0, 28, 80), llm: G.model(-252, -56), vdb: G.vdb(210, 133) };
  var COL = function (k) { return { x: 282, y: -12 + 34 * k }; };
  var CUST_AT = { x: -250, y: 4 }, MAP_NAME = { x: 10, y: 130 };
  var OR = '#f3b47f', BL = '#a9c5e8', GR = '#9fd28f';
  // the map: payments on the right, passwords at the back, recipes at the front (same spots as the lesson stage)
  var Q0 = { u: 48, v: 40, color: OR, label: 'my card got rejected' }, A1 = { u: 54, v: 30, color: OR, label: 'payment declined', ty: 36 };
  var PAY = [{ u: 60, v: 40, color: OR }, { u: 40, v: 50, color: OR }];
  var B1 = { u: -28, v: 55, color: BL, label: 'reset your password' }, B2 = { u: -40, v: 48, color: BL };
  var C1 = { u: 41, v: -47, color: GR, label: 'banana bread' }, C2 = { u: 28, v: -56, color: GR };
  var T1 = { u: 46, v: 38, color: OR, label: 'payment went through', hi: true }, T2 = { u: 52, v: 36, color: OR, label: 'payment did not go through', ty: 36, hi: true };
  var bare = function (p) { return Object.assign({}, p, { label: '' }); };
  var lab = function (p, x) { return Object.assign({}, p, x || {}); };
  var DOCS = [bare(A1), PAY[0], PAY[1], bare(B1), B2, bare(C1), C2];

  // the chain: o = {src: 'person'|'docs', in, out, store, points, arrows, hiEmb, hiMap}
  function base(lt, o) {
    var l0 = o.src ? D.Connect(o.src === 'person' ? A.side : A.docs, A.emb, { heads: 'end', variant: o.in ? 'solid' : 'dashed' }) : null;
    var l1 = D.Connect(A.emb, A.map, { heads: 'end', variant: o.out ? 'solid' : 'dashed' });
    var l2 = o.store ? D.Connect(A.map, A.vdb, { heads: 'end', variant: 'solid' }) : null;
    var ents = (o.src === 'person' ? D.Person({ x: A.side.x, y: A.side.y, role: 'customer', face: 'right' }) : '') +
      (o.src === 'docs' ? D.Docs({ x: A.docs.x, y: A.docs.y, count: 9 }) : '') +
      D.Embedder({ x: A.emb.x, y: A.emb.y, highlight: o.hiEmb }) +
      D.MeaningMap({ x: A.map.x, y: A.map.y, s: 80, points: o.points || [], arrows: o.arrows, angle: o.angle, highlight: o.hiMap }) +
      (o.store ? D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: ['#f3b47f'] }) : '');
    var over = name(A.emb, 'Embedding model', 16, o.hiEmb ? 'mint' : 'plain') + P({ x: MAP_NAME.x, y: MAP_NAME.y, text: 'Map of meaning (squashed to 2D)', tone: o.hiMap ? 'mint' : 'plain' });
    if (o.src === 'person') over += name(A.side, 'Customer');
    if (o.src === 'docs') over += name(A.docs, 'Text pairs');
    if (o.store) over += name(A.vdb, 'Vector store');
    return { l0: l0, l1: l1, l2: l2, links: (l0 ? l0.svg : '') + l1.svg + (l2 ? l2.svg : ''), ents: ents, over: over };
  }

  // bars of a vector, standing on the floor along V around the map centre
  var BAR0 = { x: A.map.x + 42, y: A.map.y - 21 };
  function barAt(k, n, gap) { var d = (k - (n - 1) / 2) * gap; return { x: BAR0.x + d, y: BAR0.y - d / 2 }; }
  function bars(vals, gap, w, a) {
    var s = '', n = vals.length;
    for (var k = n - 1; k >= 0; k--) {
      var c = barAt(k, n, gap), bx = c.x, by = c.y, h = Math.max(3, vals[k] * ease(a));
      s += D.prism(bx, by - h, w, w * .8, h, 'purple', { sw: 1.1 });
    }
    return s;
  }
  var MANY = [34, 12, 58, 27, 8, 46, 19, 63, 30, 15, 52, 6, 40, 24, 61, 11, 37, 49, 17, 29, 56, 9, 42, 22];

  // the cafeteria: two tables and six students who drift to their seats
  var TB = [{ x: -238, y: 63, name: 'sports table' }, { x: -28, y: 14, name: 'chess table' }];
  var KIDS = [
    { seat: [-294, 35], from: [-42, 98], face: 'right', t: 0 }, { seat: [-182, 35], from: [84, 56], face: 'left', t: 0 }, { seat: [-238, 7], from: [-140, -28], face: 'right', t: 0 },
    { seat: [-84, -14], from: [-322, 105], face: 'right', t: 1 }, { seat: [28, -14], from: [-196, 119], face: 'left', t: 1 }, { seat: [-28, -42], from: [56, 112], face: 'left', t: 1 }];

  // the training loop: each text starts at a random spot and moves to its place
  var START = [[-40, -30], [10, 60], [-60, 10], [50, -20], [-10, -60], [20, 20], [-50, 50]];
  function trained(g, hiPair) {
    return DOCS.map(function (p, k) {
      var q = lab(p, { u: lerp(START[k][0], p.u, g), v: lerp(START[k][1], p.v, g) });
      if (hiPair && (k === 0 || k === 1)) q.hi = true;
      if (k === 1 && g > .2 && g < 1) q.label = 'make a payment';
      return q;
    });
  }

  var S = {
    ask: function (lt, L) {
      var on = lt >= L[1];
      var b = base(lt, { src: 'person', in: lt >= L[0], out: on, points: on ? [lab(Q0, { hi: true }), lab(A1, { hi: true })].concat(DOCS.slice(1)) : [], arrows: on ? [0, 1] : [] });
      var over = b.over + say(CUST_AT.x, CUST_AT.y, 'my card got rejected', 'person', inA(lt, L[0]), 170);
      over += pill(COL(0).x, COL(0).y, 'help page: payment declined', 'plain', inA(lt, L[0] + 1.2));
      over += pill(COL(1).x, COL(1).y, 'no shared words, still side by side', 'mint', inA(lt, L[1] + 1.2));
      over += rail('Nobody wrote this rule', 'ink', inA(lt, L[2]));
      over += rail('So where do the numbers come from?', 'violet', inA(lt, L[3]), 1);
      var pk = ride(b.l0.pts, lt, L[0] + .3, 1.0, 'msg') + ride(b.l1.pts, lt, L[1] - .2, 1.2, 'mine');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    model: function (lt, L) {
      var b = base(lt, { src: 'person', in: lt >= L[2], out: lt >= L[2], hiEmb: lt >= L[1] && lt < L[3], points: lt >= L[2] + 1.8 ? [lab(Q0)] : [], arrows: lt >= L[2] + 1.8 ? [0] : [] });
      var ents = b.ents + D.Model({ x: A.llm.x, y: A.llm.y, glow: lt < L[1], highlight: lt < L[1] });
      var over = b.over + name(A.llm, 'Chat model', 0, lt < L[1] ? 'mint' : 'plain');
      over += pill(A.llm.x + 150, A.llm.y - 2, 'predicts the next token', 'plain', inA(lt, L[0] + .6));
      over += pill(COL(0).x, COL(0).y, 'also a language model, new goal', 'mint', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'returns a vector: numbers only', 'violet', inA(lt, L[2] + .4));
      over += pill(COL(2).x, COL(2).y, 'writes no text', 'plain', inA(lt, L[2] + 1.8));
      over += pill(COL(3).x, COL(3).y, 'nomic-embed-text: 768 numbers', 'sand', inA(lt, L[3]));
      var pk = ride(b.l0.pts, lt, L[2], 1.0, 'msg') + ride(b.l1.pts, lt, L[2] + .9, 1.2, 'mine');
      return { links: b.links + '', ents: ents, packets: pk, over: over };
    },
    labels: function (lt, L) {
      var many = lt >= L[2];
      var ents = D.Embedder({ x: A.emb.x, y: A.emb.y }) + (many ? bars(MANY, 10, 3.8, cl((lt - L[2]) / 1.2)) : bars([99, 11, 0], 80, 10, cl(lt / 1.4)));
      var over = name(A.emb, 'Embedding model', 16);
      var la = many ? 0 : 1;
      [[99, 'number 1: payment?'], [11, 'number 2: login?'], [0, 'number 3: food?']].forEach(function (b, k) {
        var c = barAt(k, 3, 80); over += pill(c.x, c.y - Math.max(3, b[0]) - 24, b[1], 'sand', inA(lt, L[0] + .6 + 1.2 * k) * la);
      });
      over += pill(MAP_NAME.x, MAP_NAME.y - 20, many ? '768 numbers (24 shown)' : 'query: [0.9, 0.1, 0.0]', 'violet', 1);
      over += pill(COL(0).x, COL(0).y, 'worked example: labels for readability', 'plain', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'nobody says what a number means', 'danger', inA(lt, L[2] + .6));
      over += pill(COL(2).x, COL(2).y, 'one number alone: no meaning', 'danger', inA(lt, L[3]));
      over += rail('The labels exist only in our heads', 'ink', inA(lt, L[3] + 2.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    cafeteria: function (lt, L) {
      var g = ease((lt - L[1]) / 3.2), items = [];
      TB.forEach(function (t) { items.push({ y: t.y, svg: D.Block({ x: t.x, y: t.y, a: 56, t: 12, mat: 'slab', icon: false }) }); });
      KIDS.forEach(function (k) {
        var x = lerp(k.from[0], k.seat[0], g), y = lerp(k.from[1], k.seat[1], g);
        items.push({ y: y + 26, svg: D.Person({ x: x, y: y, role: 'student', face: k.face, highlight: lt >= L[4] && k.t === 0 }) });
      });
      items.sort(function (a, b) { return a.y - b.y; });
      var ents = items.map(function (it) { return it.svg; }).join('');
      var over = '';
      TB.forEach(function (t) { over += pill(t.x, t.y + 34, t.name, 'sand', inA(lt, L[2])); });
      over += pill(COL(0).x, COL(0).y, 'a kid: a text', 'mint', inA(lt, L[3]));
      over += pill(COL(1).x, COL(1).y, 'a seat: a vector', 'violet', inA(lt, L[3] + 1.4));
      over += pill(COL(2).x, COL(2).y, 'walk in together: a matching pair', 'mint', inA(lt, L[4]));
      over += pill(COL(3).x, COL(3).y, 'a table: a neighborhood of meaning', 'sand', inA(lt, L[4] + 1.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    train: function (lt, L) {
      // pull (0 to .6) on the second line, push (.6 to 1) on the third
      var g = .6 * ease((lt - L[1]) / 2.6) + .4 * ease((lt - L[2]) / 2.6);
      var pts = trained(g, lt >= L[1] && lt < L[2] + 1);
      if (lt >= L[3]) {
        var f = ease((lt - L[4]) / 1.2);
        pts = [lab(Q0, { u: lerp(-10, Q0.u, f), v: lerp(-20, Q0.v, f), label: f > 0 ? 'my card got rejected' : 'my card got rejected ?', hi: true })].concat(pts.map(function (p, k) { return k === 0 && lt >= L[4] ? lab(A1, { hi: true }) : p; }));
      }
      var b = base(lt, { src: 'docs', in: true, out: true, points: pts, hiMap: lt >= L[4] });
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, '1  collect pairs: question + answer', 'plain', inA(lt, L[0] + .4));
      over += pill(COL(1).x, COL(1).y, '2  pull each pair closer', 'mint', inA(lt, L[1]));
      over += pill(COL(2).x, COL(2).y, '3  push unrelated texts apart', 'danger', inA(lt, L[2]));
      over += pill(COL(3).x, COL(3).y, '4  repeat: millions of pairs', 'violet', inA(lt, L[2] + 2.2));
      over += rail('Pause and guess: where does it land?', 'ink', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += rail('The layout comes only from the pairs', 'violet', inA(lt, L[4] + 1.4));
      var pk = '';
      [L[0] + .2, L[1] + .2, L[2] + .2].forEach(function (t) { pk += ride(b.l0.pts, lt, t, 1.0, 'write') + ride(b.l1.pts, lt, t + .9, 1.2, 'mine'); });
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    token: function (lt, L) {
      var end = lt >= L[3];
      var b = base(lt, { src: 'person', in: end, out: end, hiEmb: end, points: end ? [lab(Q0, { hi: true })] : [], arrows: end ? [0] : [] });
      var hiBank = lt >= L[1] && lt < L[3];
      var row = function (x, y, words) { var s = ''; words.forEach(function (w, i) { s += D.Brick({ x: x + 56 * i, y: y - 28 * i, n: 2, label: w, mat: w === 'bank' ? 'purple' : 'yellow', highlight: w === 'bank' && hiBank }); }); return s; };
      var bricks = fade(row(-294, -7, ['bank', 'account']), inA(lt, L[0] + .4)) + fade(row(-336, -28, ['river', 'bank']), inA(lt, L[0] + .4));
      var ents = fade(bricks, end ? .35 : 1) + b.ents;
      var over = b.over;
      over += pill(COL(0).x, COL(0).y, 'token embedding: one vector per token', 'violet', inA(lt, L[0] + 1.2));
      over += pill(COL(1).x, COL(1).y, 'bank: the same start in both', 'sand', inA(lt, L[1] + 1.6));
      over += pill(COL(2).x, COL(2).y, 'attention (w02d5) adjusts it', 'plain', inA(lt, L[2]));
      over += pill(COL(3).x, COL(3).y, 'embedding model: one vector per text', 'mint', inA(lt, L[3] + .6));
      var pk = ride(b.l0.pts, lt, L[3] + .2, 1.0, 'msg') + ride(b.l1.pts, lt, L[3] + 1.1, 1.2, 'mine');
      return { links: b.links, ents: ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var trap = lt >= L[1], store = lt >= L[3];
      var pts = (trap ? [T1, T2] : []).concat([PAY[1], bare(B1), B2, bare(C1), C2]);
      var b = base(lt, { src: 'docs', points: pts, store: store, hiMap: trap && lt < L[2] });
      var over = b.over + rail('Similar = used in similar ways', 'ink', inA(lt, L[0]));
      over += pill(COL(0).x, COL(0).y, 'negation: scores very close', 'danger', inA(lt, L[1] + 1.2));
      over += pill(COL(1).x, COL(1).y, 'two models: two maps, never compare', 'danger', inA(lt, L[2]));
      over += pill(COL(2).x, COL(2).y, 'same text, same model: same vector', 'mint', inA(lt, L[3] + .2));
      over += pill(COL(3).x - 30, COL(3).y, 'compute it once, store it', 'mint', inA(lt, L[3] + 2.0));
      var pk = store ? ride(b.l2.pts, lt, L[3] + 1.4, 1.2, 'mine') : '';
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var b = base(lt, { src: 'docs', points: [lab(Q0, { hi: true }), lab(A1, { hi: true }), PAY[0], PAY[1], lab(B1), B2, lab(C1), C2], hiMap: lt < L[1] });
      var over = b.over + rail('Who placed them? Millions of pairs', 'ink', inA(lt, L[0]));
      over += pill(COL(0).x, COL(0).y, 'pairs: related texts land close', 'mint', inA(lt, L[1]));
      over += pill(COL(1).x, COL(1).y, 'close = used in similar ways', 'violet', inA(lt, L[1] + 2.0));
      over += rail('next: how do we put a number on close?', 'violet', inA(lt, L[2]), 1);
      return { links: b.links, ents: b.ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = s.id === 'cafeteria' ? '<div class="big" style="top:22px;font-size:30px">A cafeteria with no seating plan</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
