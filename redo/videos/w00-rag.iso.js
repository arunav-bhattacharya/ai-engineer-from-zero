/* House 3D frames for "RAG: look it up first, then answer" (w00-rag).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The chat line: the customer -U(7)-> your app -V(29)-> the model; your docs sit -U(8) from the app, never read.
   Training: public text -U(8)-> training -V(12)-> the model, and your fee policy -U(12) away (a cut link).
   The analogy: a library -V(9)-> the new hire <-U(9)- the binder <-U(8)- your docs.
   The name: your docs, searched -V(14)-> your app -V(14)-> the model.
   The index: your docs -U(8)-> chunker -V(8)-> embedder -U(8)-> vector database.
   The answer: the customer -U(8)-> your app -V(14)-> the model, and your app -U(9)-> the vector database. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', blur: 'What the model knows', hire: 'The right binder', name: 'Name it',
    index: 'Ahead of time: the index', answer: 'On every question', limits: 'Where it breaks', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };
  var RX = 262, RY = [-14, 20, 54, 88];

  // the chat line, and the docs that nobody reads
  var C = { cust: G.person(-308, 14), app: G.app(-210, 63), llm: G.model(196, -140), docs: G.docs(-98, 119) };
  // training, and the fee policy that never went in
  var W = { web: G.globe(-252, -14), train: G.hourglass(-140, 42), llm: G.model(28, -42), doc: G.docs(196, 42) };
  // the analogy: a library on the left, the binder from your docs on the right
  var H = { lib: G.shelf(-98, 49), hire: G.person(28, -14), binder: G.docs(154, 49), shelf: G.shelf(266, 105) };
  // the name: one straight line
  var N = { vdb: G.vdb(-196, 98), app: G.app(0, 0), llm: G.model(196, -98) };
  // the index, ahead of time
  var X = { docs: G.docs(-252, 0), chunk: G.chunker(-140, 56), emb: G.embedder(-28, 0), vdb: G.vdb(84, 56) };
  // the answer, on every question
  var A = { cust: G.person(-308, -14), app: G.app(-196, 42), llm: G.model(0, -56), vdb: G.vdb(-70, 105), docs: G.docs(42, 49) };
  var CUST_SAY = { x: -292, y: -86 }, BOT_SAY = { x: 150, y: -100 };

  // the answer line, drawn the same way in three scenes. o: hiApp, hiVdb, hiLlm, guess (orange model), hit (point colours),
  // docs (show your docs beside the store), and packet start times: q (question), r (retrieve), p (prompt), w (index again), x (poison)
  function answerLine(lt, o) {
    var k = { ca: D.Connect(A.cust, A.app, { variant: 'solid', heads: 'both' }), av: D.Connect(A.app, A.vdb, { variant: 'solid', heads: 'both' }),
      al: D.Connect(A.app, A.llm, { variant: 'solid', heads: 'both' }), dv: D.Connect(A.docs, A.vdb, { variant: 'solid' }) };
    var ents = (o.docs ? fade(D.Docs({ x: A.docs.x, y: A.docs.y, count: 3, highlight: o.hiDocs }), o.docs) : '') +
      D.VectorDB({ x: A.vdb.x, y: A.vdb.y, highlight: o.hiVdb, hit: o.hit || null }) +
      D.Model({ x: A.llm.x, y: A.llm.y, mat: o.guess ? 'orange' : 'blue', highlight: o.hiLlm, glow: o.hiLlm }) +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) +
      D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' });
    var over = name(A.cust, 'A customer', 'user') + name(A.app, 'Your app', null, o.hiApp ? 'mint' : 'plain') +
      name(A.vdb, 'Vector database', null, o.hiVdb ? 'mint' : 'plain') + name(A.llm, 'The model', null, o.guess ? 'danger' : (o.hiLlm ? 'mint' : 'plain')) +
      (o.docs ? fade(name(A.docs, 'Your docs', 'file', o.hiDocs ? 'mint' : 'plain'), o.docs) : '');
    var pk = '';
    if (o.q != null) pk += ride(k.ca.pts, lt, o.q, .9, 'req') + ride(k.av.pts, lt, o.q + 1, .9, 'req');
    if (o.r != null) pk += ride(k.av.pts, lt, o.r, 1, 'mine', true);
    if (o.p != null) pk += ride(k.al.pts, lt, o.p, 1.1, 'msg') + ride(k.al.pts, lt, o.p + 1.3, 1.1, 'back', true);
    if (o.w != null) pk += loop(k.dv.pts, lt, o.w, o.wEnd || 1e9, 1, 'write');
    if (o.x != null) pk += ride(k.av.pts, lt, o.x, 1, 'poison', true) + ride(k.al.pts, lt, o.x + 1.1, 1.1, 'poison');
    return { links: k.ca.svg + k.av.svg + k.al.svg + (o.docs ? k.dv.svg : ''), ents: ents, over: over, packets: pk };
  }

  var S = {
    ask: function (lt, L) {
      var k = { ca: D.Connect(C.cust, C.app, { variant: 'solid' }), al: D.Connect(C.app, C.llm, { variant: 'solid', heads: 'both' }),
        ad: D.Connect(C.app, C.docs, { variant: 'cut' }) };
      var docs = lt >= L[2];
      var ents = D.Person({ x: C.cust.x, y: C.cust.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + D.App({ x: C.app.x, y: C.app.y }) +
        D.Model({ x: C.llm.x, y: C.llm.y, mat: 'blue', highlight: lt >= L[1] && lt < L[2], glow: lt >= L[1] && lt < L[2] }) +
        fade(D.Docs({ x: C.docs.x, y: C.docs.y, count: 3, highlight: docs }), inA(lt, L[1] + .6));
      var over = name(C.cust, 'A customer', 'user') + name(C.app, 'Your bot') + name(C.llm, 'The model') +
        fade(name(C.docs, 'Your docs', 'file', docs ? 'mint' : 'plain'), inA(lt, L[1] + .6));
      over += chat(CUST_SAY.x, CUST_SAY.y - 28, 'I was late once. Can you waive the fee?', 'person', inA(lt, L[0] + .2));
      over += pill(110, 104, 'your policy: yes, once a year, with autopay', 'mint', inA(lt, L[1] + .6));
      over += chat(296, -178, 'No. Late fees are never waived.', 'bot', inA(lt, at(L, 1, .5)), { verdict: 'wrong' });
      over += pill(300, -60, 'wrong, with full confidence', 'danger', inA(lt, at(L, 1, .62)));
      over += rail('Why did the model not read your docs?', 'ink', inA(lt, L[2]), 2);
      var pk = ride(k.ca.pts, lt, L[0] + .8, .9, 'req') + ride(k.al.pts, lt, L[0] + 1.8, 1, 'msg') + ride(k.al.pts, lt, at(L, 1, .2), 1, 'back', true);
      return { links: k.ca.svg + k.al.svg + (docs ? k.ad.svg : ''), ents: ents, packets: pk, over: over };
    },
    blur: function (lt, L) {
      var k = { wt: D.Connect(W.web, W.train, { variant: 'solid' }), tl: D.Connect(W.train, W.llm, { variant: 'solid' }), dl: D.Connect(W.doc, W.llm, { variant: 'cut' }) };
      var train = lt >= L[1] && lt < L[2], guess = lt >= L[2];
      var ents = D.Globe({ x: W.web.x, y: W.web.y, highlight: train }) + D.Hourglass({ x: W.train.x, y: W.train.y, fill: 1, highlight: train }) +
        D.Model({ x: W.llm.x, y: W.llm.y, mat: guess ? 'orange' : 'blue', highlight: guess || lt < L[1], glow: guess }) +
        D.Docs({ x: W.doc.x, y: W.doc.y, count: 1, highlight: lt < L[1] });
      var over = name(W.web, 'Public text', null, train ? 'mint' : 'plain') + name(W.train, 'Training', null, train ? 'mint' : 'plain') +
        name(W.llm, guess ? 'The model: a guess' : 'The model', null, guess ? 'danger' : 'plain') + name(W.doc, 'Your fee policy', 'file', lt < L[2] ? 'danger' : 'plain');
      over += pill(RX, -104, 'looks it up on its own? not by default', 'danger', inA(lt, L[0] + .6));
      over += pill(-150, -104, 'training stops at a knowledge cutoff', 'sand', inA(lt, L[1] + .4));
      over += pill(RX, RY[3] + 40, 'never part of the training text', 'danger', inA(lt, at(L, 1, .55)));
      over += chat(150, -150, 'Late fees are never waived.', 'bot', inA(lt, L[2] + .3), { verdict: 'wrong' });
      over += pill(-150, -72, 'rebuilt from the blurry memory in its weights', 'sand', inA(lt, L[2] + .8));
      over += rail('It reads only what your app puts in the request.', 'mint', inA(lt, L[3]), 2);
      var pk = loop(k.wt.pts, lt, L[1] + .2, L[2], 1.1, 'write') + loop(k.tl.pts, lt, L[1] + .8, L[2], 1.1, 'write');
      return { links: k.wt.svg + k.tl.svg + k.dl.svg, ents: ents, packets: pk, over: over };
    },
    hire: function (lt, L) {
      var k = { lh: D.Connect(H.lib, H.hire, { variant: 'solid' }), sb: D.Connect(H.shelf, H.binder, { variant: 'solid' }), bh: D.Connect(H.binder, H.hire, { variant: 'solid' }) };
      var guess = lt >= L[1] && lt < L[2], bind = lt >= L[2], map = lt >= L[3];
      var ents = D.Shelf({ x: H.lib.x, y: H.lib.y, highlight: lt < L[1] }) +
        D.Person({ x: H.hire.x, y: H.hire.y, role: 'student', face: bind ? 'right' : 'left', highlight: guess || map }) +
        fade(D.Shelf({ x: H.shelf.x, y: H.shelf.y, highlight: bind && !map }), inA(lt, L[2])) +
        fade(D.Docs({ x: H.binder.x, y: H.binder.y, count: 1, highlight: bind && !map }), inA(lt, L[2]));
      var over = name(H.lib, map ? 'Training text' : 'A huge library', null, map ? 'violet' : 'plain') +
        name(H.hire, map ? 'The model: the same weights' : 'A new hire, no memory', 'user', map ? 'violet' : 'plain') +
        fade(name(H.shelf, 'Your docs', 'file', 'plain'), inA(lt, L[2])) +
        fade(name(H.binder, map ? 'The context window' : 'The right binder, open', 'file', map ? 'violet' : (bind ? 'mint' : 'plain')), inA(lt, L[2]));
      over += rail('a brilliant new hire with no memory', 'sand', inA(lt, L[0]), 0);
      over += pill(-262, -104, 'never read your fee policy', 'danger', inA(lt, at(L, 0, .5)));
      over += chat(-6, -104, 'Late fees? Probably no waiver.', 'person', guess ? inA(lt, L[1] + .3) : 0);
      over += chat(-6, -104, 'Yes: once a year, with autopay.', 'person', bind ? inA(lt, at(L, 2, .55)) : 0);
      over += rail('only what they read changes', 'violet', inA(lt, L[3] + 1.6), 1);
      var pk = (bind ? loop(k.sb.pts, lt, L[2] + .2, 1e9, 1, 'mine') + loop(k.bh.pts, lt, L[2] + 1, 1e9, 1, 'mine') : '');
      return { links: k.lh.svg + (bind ? k.sb.svg + k.bh.svg : ''), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var k = { va: D.Connect(N.vdb, N.app, { variant: 'solid' }), al: D.Connect(N.app, N.llm, { variant: 'solid' }) };
      var r = lt >= L[1] && lt < L[2], ag = lt >= L[2] && lt < at(L, 2, .5), g = lt >= at(L, 2, .5) && lt < L[3];
      var ents = D.VectorDB({ x: N.vdb.x, y: N.vdb.y, highlight: r, hit: r ? ['#9fd28f'] : null }) + D.App({ x: N.app.x, y: N.app.y, highlight: ag }) +
        D.Model({ x: N.llm.x, y: N.llm.y, mat: 'blue', highlight: g, glow: g });
      var over = name(N.vdb, 'Your docs, searched', null, r ? 'mint' : 'plain') + name(N.app, 'Your app: the prompt', null, ag ? 'mint' : 'plain') +
        name(N.llm, 'The model writes', null, g ? 'mint' : 'plain');
      over += rail('RAG: retrieval augmented generation', 'ink', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'R · retrieval: find the passages', r ? 'mint' : 'plain', inA(lt, L[1]));
      over += pill(RX, RY[1], 'A · augmented: add them to the prompt', ag ? 'mint' : 'plain', inA(lt, L[2]));
      over += pill(RX, RY[2], 'G · generation: answer from them', g ? 'mint' : 'plain', inA(lt, at(L, 2, .5)));
      over += rail('weights: fuzzy · context: sharp', 'mint', inA(lt, L[3]), 2);
      var pk = loop(k.va.pts, lt, L[1] + .3, L[3] + 3, 1.1, 'mine') + loop(k.al.pts, lt, L[2] + .3, L[3] + 3, 1.1, 'msg');
      return { links: k.va.svg + k.al.svg, ents: ents, packets: pk, over: over };
    },
    index: function (lt, L) {
      var k = { dc: D.Connect(X.docs, X.chunk, { variant: 'solid' }), ce: D.Connect(X.chunk, X.emb, { variant: 'solid' }), ev: D.Connect(X.emb, X.vdb, { variant: 'solid' }) };
      var ch = lt >= L[1], em = lt >= L[2], blur = lt >= L[3];
      var ents = D.Docs({ x: X.docs.x, y: X.docs.y, count: 6, highlight: lt < L[1] }) +
        fade(D.Chunker({ x: X.chunk.x, y: X.chunk.y, highlight: ch && !em }), inA(lt, L[1])) +
        fade(D.Embedder({ x: X.emb.x, y: X.emb.y, highlight: em && !blur }), inA(lt, L[2])) +
        fade(D.VectorDB({ x: X.vdb.x, y: X.vdb.y, highlight: em && !blur }), inA(lt, at(L, 2, .4)));
      var over = name(X.docs, 'Your docs', 'file', lt < L[1] ? 'mint' : 'plain') + fade(name(X.chunk, 'Split into chunks'), inA(lt, L[1])) +
        fade(name(X.emb, 'Embedding model'), inA(lt, L[2])) + fade(name(X.vdb, 'Vector database'), inA(lt, at(L, 2, .4)));
      over += rail('ahead of time: build an index', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'chunks: a few hundred tokens each', 'violet', inA(lt, L[1] + .5));
      over += pill(RX, RY[1], 'embedding: numbers for the meaning', 'violet', inA(lt, L[2] + .5));
      over += pill(RX, RY[2], 'each chunk + its embedding, stored', 'mint', inA(lt, at(L, 2, .6)));
      over += rail('one embedding for a whole document: its topics blur', 'danger', inA(lt, L[3] + .4), 2);
      var pk = (ch ? loop(k.dc.pts, lt, L[1] + .2, L[3], 1, 'write') : '') + (em ? loop(k.ce.pts, lt, L[2] + .2, L[3], 1, 'write') + loop(k.ev.pts, lt, at(L, 2, .4), L[3], 1, 'write') : '');
      return { links: (ch ? k.dc.svg : '') + (em ? k.ce.svg + k.ev.svg : ''), ents: ents, packets: pk, over: over };
    },
    answer: function (lt, L) {
      var hit = lt >= L[1];
      var p = answerLine(lt, { hiApp: lt < L[1] || (lt >= L[2] && lt < L[3]), hiVdb: hit && lt < L[2], hiLlm: lt >= L[3], hit: hit ? ['#9fd28f', '#efb041'] : null,
        q: L[0] + .3, r: L[1] + .3, p: L[2] + .3 });
      var over = p.over;
      over += chat(CUST_SAY.x, CUST_SAY.y, 'I was late once. Can you waive the fee?', 'person', 1);
      over += rail('the question becomes an embedding, with the same model', 'violet', inA(lt, L[0] + .4), 0);
      over += pill(RX, RY[0], '0.82 · late-fee waiver', 'mint', inA(lt, L[1] + .5));
      over += pill(RX, RY[1], '0.71 · late-fee amount', 'plain', inA(lt, L[1] + .9));
      over += pill(RX, RY[2], '0.44 · turn on autopay', 'plain', inA(lt, L[1] + 1.3));
      over += pill(RX, RY[3], 'scores for illustration only', 'sand', inA(lt, L[1] + 1.7));
      over += rail('answer only from these, and cite the chunk', 'mint', inA(lt, L[2] + .4), 1);
      over += chat(BOT_SAY.x, BOT_SAY.y, 'Yes: one waiver a year, with autopay. [late-fee waiver]', 'bot', inA(lt, L[3] + .4), { verdict: 'right' });
      return { links: p.links, ents: p.ents, packets: p.packets, over: over };
    },
    limits: function (lt, L) {
      var miss = lt >= L[1] && lt < L[2], poison = lt >= L[4];
      var p = answerLine(lt, { hiVdb: (lt >= L[1] && lt < L[4]), hiLlm: miss, guess: miss, hit: miss ? ['#e5534b'] : (lt >= L[3] && lt < L[4] ? ['#9fd28f'] : null),
        q: L[1] + .2, x: poison ? L[4] + .4 : null });
      var over = p.over;
      over += rail('simple RAG breaks in known ways', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'right chunk not found: the model guesses', 'danger', inA(lt, L[1] + .6));
      over += pill(RX, RY[1], 'error codes: add keyword search', 'sand', inA(lt, L[2] + .4));
      over += rail('wrong answer? check what the search found first', 'mint', inA(lt, L[3] + .3), 1);
      over += pill(RX, RY[2], 'retrieved text: untrusted input', 'danger', inA(lt, L[4] + .3));
      over += pill(RX, RY[3], 'a doc can hide instructions', 'danger', inA(lt, at(L, 4, .45)));
      return { links: p.links, ents: p.ents, packets: p.packets, over: over };
    },
    moral: function (lt, L) {
      var p = answerLine(lt, { hiApp: lt < L[1], hiVdb: lt < L[2], hiLlm: lt >= L[2] && lt < L[3], hiDocs: lt >= L[1] && lt < L[2], docs: inA(lt, L[1]),
        hit: ['#9fd28f'], q: L[0] + .2, r: L[0] + 2.2, p: L[0] + 3.3, w: L[1] + .3, wEnd: L[2] });
      var over = p.over;
      over += rail('your app looked it up, not the model', 'ink', inA(lt, L[0] + .4), 0);
      over += pill(RX, RY[1], 'the policy changes? update the doc', 'mint', inA(lt, L[1] + .3));
      over += pill(RX, RY[2], 'index it again · no retraining', 'mint', inA(lt, at(L, 1, .5)));
      over += rail('Look it up first. Then answer.', 'mint', inA(lt, L[2]), 1);
      over += rail('next: evals, how you know that it works', 'sand', inA(lt, L[3]), 2);
      return { links: p.links, ents: p.ents, packets: p.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
