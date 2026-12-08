/* House 3D frames for "What embeddings are for, and where they fool you" (w02d4-traps).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The chain and the map of meaning are the ones from "Where embedding numbers come from" (same pin spots).
   The analogy is a library: a shelf by topic is the neighborhood of a vector; pass or fail is the logic that it misses.
   The scores in "threshold" are illustrative, made up to show the spread; they are not measured values. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Opposite facts, close vectors?', uses: 'The good news', five: 'Five uses, one question', traps: 'Where the score fools you', shelf: 'A library shelf',
    hint: 'A hint, not proof', habits: 'Three habits', threshold: 'The common mistake', moral: 'The moral' };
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
  var COL = function (k) { return { x: 282, y: -100 + 34 * k }; };
  var OR = '#f3b47f', BL = '#a9c5e8', GR = '#9fd28f', GREY = '#d9d4cc', RED = '#ef8a80';

  // the big map (ask, traps, moral): pin spots of the first video, 1.3 times larger
  var BM = G.meaningMap(-112, 42, 104), BM_NAME = { x: -102, y: 176 };
  var T1 = { u: 60, v: 49, color: OR, label: 'payment went through', hi: true }, T2 = { u: 68, v: 47, color: OR, label: 'payment did not go through', ty: 36, hi: true };
  var GOOD = { u: -46, v: 66, color: BL, label: 'good', hi: true }, BAD = { u: -38, v: 76, color: BL, label: 'bad', ty: 34, hi: true };
  var R50 = { u: 74, v: 6, color: GR, label: 'a $50 refund', hi: true }, R5K = { u: 80, v: 0, color: GR, label: 'a $5,000 refund', ty: 34, hi: true };
  var LONG = { u: -60, v: -58, color: '#cbbae6', label: 'a long text: one vector', hi: true };
  var plain = function (p) { return Object.assign({}, p, { label: '', hi: false, dim: true }); };
  function bigMap(points, arrows, angle, hi) { return D.MeaningMap({ x: BM.x, y: BM.y, s: 104, points: points, arrows: arrows, angle: angle, highlight: hi }); }
  var bmName = function () { return P({ x: BM_NAME.x, y: BM_NAME.y, text: 'Map of meaning (squashed to 2D)', tone: 'plain' }); };

  // the chain (uses, five): docs -(U, 7)-> the embedding model -(V, 13)-> the map (half size 80) -(U, 15)-> a vector store
  var A = { docs: G.docs(-280, 70), emb: G.embedder(-182, 119), map: G.meaningMap(0, 28, 80), vdb: G.vdb(210, 133) };
  var PAY = [{ u: 54, v: 30, color: OR }, { u: 60, v: 40, color: OR }, { u: 40, v: 50, color: OR }], PW = [{ u: -28, v: 55, color: BL }, { u: -40, v: 48, color: BL }], FD = [{ u: 41, v: -47, color: GR }, { u: 28, v: -56, color: GR }];
  function chain(lt, o) {
    var l0 = D.Connect(A.docs, A.emb, { heads: 'end' }), l1 = D.Connect(A.emb, A.map, { heads: 'end' }), l2 = D.Connect(A.map, A.vdb, { heads: 'end' });
    var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 9 }) + D.Embedder({ x: A.emb.x, y: A.emb.y, highlight: o.hiEmb }) +
      D.MeaningMap({ x: A.map.x, y: A.map.y, s: 80, points: o.points, arrows: o.arrows, highlight: o.hiMap }) + D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: o.hit || [] });
    var over = name(A.docs, 'Your docs') + P({ x: A.emb.x + 16, y: G.under(A.emb), text: 'Embedding model', tone: 'plain' }) + P({ x: 10, y: 130, text: 'Map of meaning', tone: o.hiMap ? 'mint' : 'plain' }) + name(A.vdb, 'Vector store');
    return { l0: l0, l1: l1, l2: l2, links: l0.svg + l1.svg + l2.svg, ents: ents, over: over };
  }

  // the library: a librarian -(V, 9)-> the shelf; a small unlabeled map for the break
  var LB = { who: G.person(-294, 91), shelf: G.shelf(-168, 28), map: G.meaningMap(28, 84, 48) };

  // score bars for two models along V, 120 px for a score of 1.0; the dashed line is a threshold of 0.8
  var M1 = { x: -224, y: 70, s: [.92, .88, .85, .83] }, M2 = { x: -28, y: 70, s: [.62, .55, .48, .41] };
  function scoreBars(m, a, mat) {
    var s = '';
    for (var k = 3; k >= 0; k--) { var d = (k - 1.5) * 24, h = Math.max(2, m.s[k] * 120 * ease(a)); s += D.prism(m.x + d, m.y - d / 2 - h, 8, 8, h, mat, { sw: 1.1 }); }
    return s;
  }
  function cutLine(m, a) {
    var d0 = -1.5 * 24 - 16, d1 = 1.5 * 24 + 16, h = .8 * 120;
    return fade('<path d="M' + (m.x + d0) + ' ' + (m.y - d0 / 2 - h) + ' L' + (m.x + d1) + ' ' + (m.y - d1 / 2 - h) + '" stroke="#c0392b" stroke-width="2" stroke-dasharray="6 4" fill="none"/>', a);
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var p1 = lt >= f(0, .25) ? T1 : plain(T1), p2 = lt >= f(0, .55) ? T2 : plain(T2);
      var ents = bigMap(lt >= f(0, .25) ? [p1, p2] : [], lt >= L[1] ? [0, 1] : []);
      var over = bmName() + rail('Opposite facts. Far apart on the map?', 'ink', inA(lt, L[1] + .2));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    uses: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var q = { u: 48, v: 40, color: OR, label: 'a question', hi: true };
      var pts = PAY.concat(PW, FD), near = lt >= L[1];
      var b = chain(lt, { points: near ? pts.concat([q]) : pts, arrows: near ? [7, 0] : [], hiMap: near, hit: near ? ['#f3b47f'] : [] });
      var over = b.over + rail('Fuzzy questions about meaning become plain math', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, 'at scale', 'mint', inA(lt, f(0, .7)));
      over += rail('Which stored vectors are closest to this one?', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(b.l0.pts, lt, L[0] + .4, 99, 1.1, 'msg') + loop(b.l1.pts, lt, L[0] + 1.2, 99, 1.1, 'mine');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    five: function (lt, L, E) {
      var k = lt >= L[4] ? 4 : lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var pts = PAY.concat(PW, FD).map(function (p) { return Object.assign({}, p, { dim: k === 4 }); }), arrows = [], hiMap = false;
      if (k === 0) { pts.push({ u: 48, v: 40, color: OR, label: 'a question', hi: true }); arrows = [7, 0]; }
      if (k === 1) { pts[1] = Object.assign({}, pts[1], { label: 'ticket 1', hi: true }); pts[2] = Object.assign({}, pts[2], { label: 'ticket 2', hi: true, ty: 34 }); }
      if (k === 2) hiMap = true;
      if (k === 3) { var g = lt >= L[3] + 2.4; pts.push({ u: -34, v: 30, color: g ? BL : GREY, label: g ? 'new text: login' : 'new text', hi: true }); }
      if (k === 4) pts.push({ u: -70, v: -66, color: RED, label: 'far from everything', hi: true });
      var b = chain(lt, { points: pts, arrows: arrows, hiMap: hiMap, hit: k === 0 ? ['#f3b47f'] : [] });
      var USE = ['search by meaning: the heart of RAG', 'duplicate tickets', 'group feedback into topics', 'label by the nearest examples', 'the odd one out'];
      var over = b.over;
      USE.forEach(function (u, i) { over += pill(COL(i).x, COL(i).y, u, i === k ? 'violet' : 'plain', inA(lt, L[i] + .2)); });
      var pk = k === 0 ? loop(b.l2.pts, lt, L[0] + .6, 99, 1.2, 'mine') : '';
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    traps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[4] ? 4 : lt >= L[3] ? 3 : lt >= L[2] ? 2 : 0;
      var pairs = [[T1, T2], [GOOD, BAD], [R50, R5K]], pts = [], arrows = [], angle = null;
      pairs.forEach(function (pr, i) {
        var show = i === 0 || (i === 1 && k >= 2) || (i === 2 && k >= 3), cur = (i === 0 && k < 2) || (i === 1 && k === 2) || (i === 2 && k === 3);
        if (!show) return;
        var n = pts.length; pts.push(cur ? pr[0] : plain(pr[0]), cur ? pr[1] : plain(pr[1]));
        if (cur) { arrows = [n, n + 1]; angle = [n, n + 1]; }
      });
      if (k === 4) pts.push(LONG);
      var ents = bigMap(pts, arrows, angle);
      var over = bmName() + rail('They can score very close: negation is the classic trap', 'ink', inA(lt, L[0] + .2) * (lt < L[2] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'topic and tone: strong', 'mint', inA(lt, L[1] + .2), 'check');
      over += pill(COL(1).x, COL(1).y, 'logic and exact details: weak', 'danger', inA(lt, f(1, .55)));
      over += pill(COL(3).x, COL(3).y, 'opposites: similar places', 'sand', inA(lt, L[2] + .3));
      over += pill(COL(4).x, COL(4).y, 'exact values blur', 'sand', inA(lt, L[3] + .3));
      over += pill(COL(5).x, COL(5).y, 'a long text: one vector', 'sand', inA(lt, L[4] + .3));
      over += pill(COL(6).x, COL(6).y, 'one detail: little weight', 'danger', inA(lt, f(4, .6)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    shelf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var brk = lt >= L[3];
      var ents = D.Person({ x: LB.who.x, y: LB.who.y, role: 'librarian', face: 'right', highlight: brk && lt < f(3, .5) }) + D.Shelf({ x: LB.shelf.x, y: LB.shelf.y, highlight: lt >= L[1] && lt < L[2] });
      if (brk) {
        var pts = [{ u: 22, v: 18, color: OR }, { u: 28, v: 24, color: OR }, { u: -16, v: 30, color: BL }, { u: -22, v: 24, color: BL }, { u: 20, v: -24, color: GR }, { u: 12, v: -30, color: GR }];
        ents += fade(D.MeaningMap({ x: LB.map.x, y: LB.map.y, s: 48, points: pts, highlight: lt >= f(3, .5) }), inA(lt, f(3, .45)));
      }
      var over = name(LB.who, 'The librarian') + name(LB.shelf, 'Shelf: exams');
      over += pill(LB.shelf.x, LB.shelf.y - 64, 'How to pass an exam', 'mint', inA(lt, f(0, .45)));
      over += pill(LB.shelf.x, LB.shelf.y - 30, 'Why people fail exams', 'sand', inA(lt, f(0, .7)));
      over += rail('The shelf knows the topic, not the answer', 'ink', inA(lt, L[1] + .2) * (lt < L[2] ? 1 : 0));
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (brk ? 0 : 1));
      var MAP = [['a book = a text', f(2, .12)], ['the shelf = its neighborhood', f(2, .3)], ['the topic = what embeddings capture', f(2, .55)], ['pass or fail = the logic it misses', f(2, .8)]];
      MAP.forEach(function (m, i) { over += pill(COL(i).x - 10, COL(i).y, m[0], 'violet', inA(lt, m[1])); });
      if (brk) {
        over += rail('The picture breaks at the labels', 'sand', inA(lt, L[3]));
        over += pill(LB.shelf.x + 100, LB.shelf.y + 40, 'a librarian wrote the labels', 'mint', inA(lt, f(3, .15)) * (lt < f(3, .5) ? 1 : 0));
        over += fade(P({ x: LB.map.x, y: LB.map.y + 82, text: 'Nobody labels these', tone: 'sand' }), inA(lt, f(3, .5)));
        over += pill(COL(5).x - 10, COL(5).y + 10, 'close = used in similar ways', 'mint', inA(lt, f(3, .8)));
      }
      return { links: '', ents: ents, packets: '', over: over };
    },

    hint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var H = { pod: G.podium(-182, 63), form: G.form(-42, -7) };   // podium -(V, 10)-> the form
      var ents = D.Podium({ x: H.pod.x, y: H.pod.y, highlight: lt < L[1] }) + D.Form({ x: H.form.x, y: H.form.y, title: 'proof?', rows: [{ label: 'topic', mark: 'ok' }, { label: 'logic', mark: 'bad' }, { label: 'values', mark: 'bad' }], highlight: lt < L[1] });
      var over = name(H.pod, 'A ranking hint', 'check', 'mint') + name(H.form, 'Not proof', null, 'danger');
      over += rail('A high score: a ranking hint, not proof', 'ink', inA(lt, L[0] + .2));
      over += pill(COL(1).x, COL(1).y, 'a paper from 2024:', 'plain', inA(lt, L[1] + .2));
      over += pill(COL(2).x, COL(2).y, 'cosine on some learned embeddings', 'plain', inA(lt, f(1, .25)));
      over += pill(COL(3).x, COL(3).y, 'can be arbitrary', 'danger', inA(lt, f(1, .45)));
      over += pill(COL(4).x, COL(4).y + 10, 'not a blind default', 'sand', inA(lt, f(1, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    habits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var H = { who: G.person(-336, 28), docs: G.docs(-336, 154), emb: G.embedder(-210, 91), vdb: G.vdb(-28, 0) };   // person -(U, 9)-> model <-(V, 9)- docs; model -(V, 13)-> store
      var a = D.Connect(H.who, H.emb, { heads: 'end' }), b = D.Connect(H.docs, H.emb, { heads: 'end' }), c = D.Connect(H.emb, H.vdb, { heads: 'end' });
      var ents = D.Person({ x: H.who.x, y: H.who.y, role: 'customer', face: 'right' }) + D.Docs({ x: H.docs.x, y: H.docs.y, count: 9 }) +
        D.Embedder({ x: H.emb.x, y: H.emb.y, highlight: lt < L[2] }) + D.VectorDB({ x: H.vdb.x, y: H.vdb.y, hit: lt >= L[3] ? ['#cbbae6'] : [] });
      var over = name(H.who, 'A question') + name(H.docs, 'Your docs') + P({ x: H.emb.x + 118, y: H.emb.y + 12, text: 'One model, one version', tone: lt >= L[2] && lt < L[3] ? 'mint' : 'plain' }) + name(H.vdb, 'Vector store');
      var ma = G.pathMid(a.pts), mb = G.pathMid(b.pts);
      over += pill(ma[0] + 24, ma[1] - 28, 'search_query: ', 'violet', inA(lt, f(1, .1)));
      over += pill(mb[0] + 52, mb[1] + 30, 'search_document: ', 'violet', inA(lt, f(1, .25)));
      over += rail('Embed the way the model expects', 'ink', inA(lt, L[0] + .3) * (lt < L[2] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'Voyage: an input type for each', 'plain', inA(lt, f(1, .45)));
      over += pill(COL(1).x, COL(1).y, 'a short question, a long answer', 'plain', inA(lt, f(1, .75)));
      over += rail('One model and one version for all vectors', 'ink', inA(lt, L[2] + .2) * (lt < L[3] ? 1 : 0));
      over += pill(COL(3).x, COL(3).y, 'new model: embed everything again', 'sand', inA(lt, f(2, .5)));
      over += pill(COL(4).x, COL(4).y, 'like a data migration', 'plain', inA(lt, f(2, .8)));
      over += rail('Store the model name next to each vector', 'ink', inA(lt, L[3] + .2));
      over += pill(H.vdb.x + 10, H.vdb.y - 66, 'model name on every vector', 'mint', inA(lt, f(3, .4)), 'check');
      var pk = loop(a.pts, lt, f(1, .1), L[2], 1.2, 'msg') + loop(b.pts, lt, f(1, .25), L[2], 1.2, 'write') + loop(c.pts, lt, L[2] + .3, 99, 1.2, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    threshold: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var g = ease((lt - L[0] - .6) / 1.2), cut = inA(lt, f(0, .5));
      var ents = scoreBars(M1, g, 'blue') + scoreBars(M2, g, 'purple') + cutLine(M1, cut) + cutLine(M2, cut);
      var TB = G.table(182, 49, 5, 3), tOn = lt >= L[2];
      if (tOn) ents += fade(D.Table({ x: TB.x, y: TB.y, rows: 5, cols: 3, status: ['ok', 'ok', 'bad', 'ok', 'bad'], highlight: lt >= f(2, .5) }), inA(lt, f(2, .35)));
      var over = rail('A fixed threshold of 0.8, from a blog post', 'ink', inA(lt, L[0] + .3) * (tOn ? 0 : 1));
      over += pill(M1.x, M1.y + 34, 'model 1', 'plain', g) + pill(M2.x, M2.y + 34, 'model 2', 'plain', g);
      over += pill(M1.x - 40, M1.y - 152, 'cut-off 0.8', 'danger', cut) + pill(-126, 168, 'illustrative scores', 'plain', g);
      over += pill(M1.x, M1.y + 70, 'all above: matches everything', 'danger', inA(lt, f(1, .55)));
      over += pill(M2.x + 20, M2.y + 70, 'all below: matches nothing', 'danger', inA(lt, f(1, .8)));
      over += rail('Rank by score. Test any cut-off on your own pairs.', 'mint', inA(lt, L[2] + .2));
      if (tOn) over += fade(name(TB, '20 or 30 labeled pairs', 'check', 'mint'), inA(lt, f(2, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = bigMap([T1, T2], [0, 1], [0, 1], true);
      var over = bmName() + rail('Opposite facts, very close scores', 'ink', inA(lt, L[0] + .3));
      over += rail('Close means used in similar ways', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(COL(1).x, COL(1).y, 'a high score: a hint', 'mint', inA(lt, f(1, .55)), 'check');
      over += pill(COL(2).x, COL(2).y, 'test your own cut-off', 'mint', inA(lt, f(1, .8)), 'check');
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
