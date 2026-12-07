/* House 3D frames for "What an embedding model does" (w05d3-contract).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', what: 'Text in, one vector out', guess: 'Make a guess', noise: 'It runs', shelves: 'Two libraries', labels: 'The second half', name: 'Name it', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', RED = '#f2a7a0';
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (lt < t1 ? 1 : 0); };
  function chat(x, y, text, tone, a, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  // ask: Docs -(U)-> Embedder -(U)-> Vector DB -(V)-> Bot, and Question -(V)-> Embedder
  var A = { docs: G.docs(-140, -56), emb: G.embedder(-28, 0), you: G.person(-140, 56), vdb: G.vdb(84, 56), bot: G.model(196, 0) };
  // what: Docs -(U)-> Embedder -(V)-> meaning map, Embedder -(U)-> Vector DB
  var W = { docs: G.docs(-252, -14), emb: G.embedder(-140, 42), map: G.meaningMap(42, -49, 52), vdb: G.vdb(-28, 98) };
  // guess and noise: Docs -(U)-> model A -(U)-> M <-(V)- model B <-(V)- Question
  var Q = { docs: G.docs(-224, -112), ea: G.embedder(-140, -70), you: G.person(-224, 140), eb: G.embedder(-140, 98), m: { x: 28, y: 14 } };
  var Q_VDB = G.vdb(28, 14), Q_MAP = G.meaningMap(28, 14, 56);
  // shelves: one book -(-U)-> library A, -(V)-> library B
  var B = { book: G.docs(-14, 49), a: G.shelf(-154, -21), b: G.shelf(126, -21) };
  // labels, name and moral: Docs -(U)-> Embedder <-(V)- Question, Embedder -(U)-> map; a config form -(-V)-> Embedder
  var L3 = { docs: G.docs(-210, -63), you: G.person(-210, 49), emb: G.embedder(-98, -7), map: G.meaningMap(84, 84, 56), vdb: G.vdb(84, 84), form: G.form(0, -56) };

  var S = {
    ask: function (lt, L) {
      var swap = lt >= L[1];
      var a = D.Connect(A.docs, A.emb, { variant: swap ? 'off' : 'solid' });
      var q = D.Connect(A.you, A.emb, { variant: 'solid' });
      var c = D.Connect(A.emb, A.vdb, { variant: 'solid' });
      var d = D.Connect(A.vdb, A.bot, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: A.docs.x, y: A.docs.y, count: 5, dim: swap }) + D.Person({ x: A.you.x, y: A.you.y }) +
        D.Embedder({ x: A.emb.x, y: A.emb.y, mat: swap ? 'orange' : null, highlight: lt >= L[1] && lt < L[2] }) +
        D.VectorDB({ x: A.vdb.x, y: A.vdb.y }) + D.Model({ x: A.bot.x, y: A.bot.y, highlight: lt >= L[2] && lt < L[3] });
      var over = name(A.docs, 'Help docs', 'file') + name(A.you, 'Question', 'user') + name(A.emb, swap ? 'Newer model' : 'Embedding model', 'zap', swap ? 'sand' : 'plain') +
        name(A.vdb, 'Vector DB', 'database') + name(A.bot, 'The bot', 'zap');
      over += rail('Friday: a newer embedding model, for better search', 'sand', win(lt, L[0], L[2]));
      over += note(A.emb.x + 10, A.emb.y - 52, 'one line changed · query side', 'sand', win(lt, L[1], L[3]));
      over += note(260, -60, 'all tests pass', 'mint', win(lt, L[1], L[2]));
      over += rail('Monday: the wrong pages, more often', 'danger', inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += chat(200, -80, 'AutoPay runs on the due date.', 'bot', inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += note(260, 120, 'no error anywhere', 'ink', inA(lt, L[3]));
      over += rail('So what broke?', 'ink', inA(lt, L[4]));
      var pk = loop(q.pts, lt, L[0] + .3, 99, 1.2, 'req') + loop(c.pts, lt, L[0] + .9, 99, 1.2, swap ? 'poison' : 'mine') +
        (lt < L[1] ? loop(a.pts, lt, L[0], L[1], 1.2, 'msg', false, 'rect') : '') + loop(d.pts, lt, L[2], 99, 1.2, 'back');
      return { links: a.svg + q.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    what: function (lt, L) {
      var a = D.Connect(W.docs, W.emb, { variant: lt < L[3] || lt >= L[5] ? 'solid' : 'dashed' });
      var m = D.Connect(W.emb, W.map, { variant: lt >= L[1] && lt < L[6] ? 'solid' : 'dashed' });
      var v = lt >= L[6] ? D.Connect(W.emb, W.vdb, { variant: 'solid' }) : null;
      var pts = [];
      if (lt >= L[1]) pts.push({ u: -24, v: 8, color: ORANGE, label: 'skip the late fee?', tx: -34, hi: lt >= L[3] && lt < L[4] });
      if (lt >= L[3]) pts.push({ u: -14, v: 24, color: ORANGE, label: 'waive the late fee?', tx: 40, hi: lt < L[4] });
      if (lt >= L[3]) pts.push({ u: 34, v: -26, color: BLUE, label: 'AutoPay?', tx: 44 });
      var ents = D.Docs({ x: W.docs.x, y: W.docs.y, highlight: lt < L[1] }) + D.Embedder({ x: W.emb.x, y: W.emb.y, highlight: lt >= L[1] && lt < L[3] || lt >= L[4] && lt < L[5] }) +
        D.MeaningMap({ x: W.map.x, y: W.map.y, s: 52, points: pts, arrows: pts.map(function (p, i) { return i; }), angle: lt >= L[3] && lt < L[4] ? [0, 1] : null }) +
        (v ? fade(D.VectorDB({ x: W.vdb.x, y: W.vdb.y, highlight: true }), inA(lt, L[6])) : '');
      var over = name(W.docs, 'A string', 'file') + name(W.emb, 'nomic-embed-text', 'zap') + P({ x: W.map.x + 74, y: W.map.y + 72, text: 'Meaning map', tone: 'plain' });
      if (v) over += fade(name(W.vdb, 'Stored once', 'database', 'mint'), inA(lt, L[6]));
      over += rail('text in · one vector out', 'violet', inA(lt, L[1]));
      over += note(-250, 140, '768 numbers · 3 words or 3 paragraphs', 'sand', inA(lt, L[2]));
      over += note(250, 4, 'close meaning · close direction', 'mint', inA(lt, L[3]));
      over += note(-250, 176, 'it never writes text', 'ink', inA(lt, L[4]));
      over += note(250, 76, 'same text → same vector', 'violet', inA(lt, L[5]));
      over += note(250, 112, 'so: embed each chunk once, store it', 'mint', inA(lt, L[6]));
      var pk = loop(a.pts, lt, L[0], L[3], 1.1, 'msg', false, 'rect') + loop(m.pts, lt, L[1] + .5, L[6], 1.1, 'mine') +
        loop(a.pts, lt, L[5], L[6], 1.1, 'msg', false, 'rect') + (v ? loop(v.pts, lt, L[6], 99, 1.1, 'mine') : '');
      return { links: a.svg + m.svg + (v ? v.svg : ''), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L, dur) { return pair(lt, L, dur, false); },
    noise: function (lt, L, dur) { return pair(lt, L, dur, true); },
    shelves: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(B.book, B.a, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(B.book, B.b, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Shelf({ x: B.a.x, y: B.a.y, highlight: on(4) && !on(6) }) + D.Shelf({ x: B.b.x, y: B.b.y, highlight: on(2) && !on(4) }) +
        D.Docs({ x: B.book.x, y: B.book.y, highlight: on(3) && !on(4) });
      var over = name(B.a, 'Library A', 'database') + name(B.b, 'Library B', 'database') + name(B.book, 'One book', 'file');
      over += rail('two libraries, two shelf systems', 'sand', win(lt, L[0], L[6]));
      over += note(B.a.x, B.a.y - 34, 'shelf place: next to the fee books', 'mint', inA(lt, L[2]));
      over += note(B.b.x, B.b.y - 34, 'shelf place: next to AutoPay', 'sand', inA(lt, L[2]));
      over += note(-14, 140, 'book = text · shelf place = vector · system = model', 'violet', inA(lt, L[3]));
      over += chat(-330, 90, 'Where are the late fee books?', 'ask', win(lt, L[5], L[6]), 'bl');
      over += note(B.a.x, B.a.y + 116, 'a place from B, a search in A', 'danger', win(lt, L[4], L[6]));
      over += rail('comparable only if the same model made them', 'ink', inA(lt, L[6]));
      over += rail('the picture stops: nobody can explain the 768 numbers', 'sand', inA(lt, L[7]), 1);
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .3, L[3], 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    labels: function (lt, L) { return trio(lt, L, 'labels'); },
    name: function (lt, L) { return trio(lt, L, 'name'); },
    moral: function (lt, L) { return trio(lt, L, 'moral'); }
  };

  // guess and noise: chunks went in with model A; the question now goes through model B
  function pair(lt, L, dur, noise) {
    var on = function (i) { return lt >= L[i]; };
    var tgt = noise ? Q_MAP : Q_VDB;
    var a = D.Connect(Q.docs, Q.ea, { variant: noise ? 'dashed' : (on(1) ? 'solid' : 'dashed') });
    var b = D.Connect(Q.ea, tgt, { variant: noise ? 'dashed' : (on(1) ? 'solid' : 'dashed') });
    var c = D.Connect(Q.you, Q.eb, { variant: noise || on(2) ? 'solid' : 'dashed' });
    var d = D.Connect(Q.eb, tgt, { variant: noise || on(2) ? 'solid' : 'dashed' });
    var ents = D.Docs({ x: Q.docs.x, y: Q.docs.y, count: 5, highlight: !noise && on(1) && !on(2) }) + D.Embedder({ x: Q.ea.x, y: Q.ea.y, highlight: !noise && on(1) && !on(2) }) +
      D.Person({ x: Q.you.x, y: Q.you.y }) + D.Embedder({ x: Q.eb.x, y: Q.eb.y, mat: 'orange', highlight: !noise && on(2) && !on(3) });
    var over = name(Q.docs, 'Chunks', 'file') + name(Q.ea, 'Model A', 'zap', 'mint') + name(Q.you, 'Question', 'user') + name(Q.eb, 'Model B', 'zap', 'sand');
    var pk = '';
    if (!noise) {
      ents += D.VectorDB({ x: Q_VDB.x, y: Q_VDB.y });
      over += name(Q_VDB, 'Vector DB', 'database');
      over += rail('replay the Friday swap', 'sand', win(lt, L[0], L[4]));
      over += note(Q.ea.x + 80, Q.ea.y - 48, '768 numbers', 'violet', inA(lt, L[3]));
      over += note(Q.eb.x + 120, Q.eb.y + 50, '768 numbers', 'violet', inA(lt, L[3]));
      over += rail('Does the search fail, or does it run?', 'ink', inA(lt, L[4]));
      if (lt >= L[4] + .4) { var left = Math.max(0, Math.ceil(dur - 1.2 - lt)); if (left > 0) over += P({ x: 300, y: -118, text: 'pause and guess · ' + left, tone: 'sand' }); }
      pk = loop(a.pts, lt, L[1], L[2], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .6, L[2], 1.1, 'mine') +
        loop(c.pts, lt, L[2], L[4], 1.1, 'req') + loop(d.pts, lt, L[2] + .6, L[4], 1.1, 'mine');
    } else {
      // where the vectors land: the chunks from model A, the question from model B
      var pts = [{ u: -30, v: 10, color: GREEN, label: 'late fee page', tx: -36, hi: on(2) && !on(4) }, { u: 34, v: -30, color: BLUE, label: 'AutoPay page', tx: -52, hi: on(2) }];
      if (on(1)) pts.push({ u: 44, v: -12, color: RED, label: 'question (B)', tx: 40, hi: true });
      ents += D.MeaningMap({ x: Q_MAP.x, y: Q_MAP.y, s: 56, points: pts, arrows: on(2) ? [1, 2] : [], angle: on(2) && !on(4) ? [1, 2] : null });
      over += P({ x: Q_MAP.x + 84, y: Q_MAP.y + 74, text: 'Meaning map', tone: 'plain' });
      over += rail('it runs · the sizes match, so nothing complains', 'mint', win(lt, L[0], L[4]));
      over += note(270, -60, 'nearest: AutoPay · late fees: far away', 'danger', inA(lt, L[2]));
      over += note(270, -24, 'scores: still numbers, no meaning', 'sand', inA(lt, L[3]));
      over += rail('Well. That is not the search we paid for.', 'ink', win(lt, L[4], L[5]));
      over += rail('nothing crashed · quietly worse', 'danger', inA(lt, L[5]));
      pk = loop(c.pts, lt, L[0], 99, 1.1, 'req') + loop(d.pts, lt, L[0] + .6, 99, 1.1, 'poison');
    }
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  // labels, name and moral: one model, two labels, on both sides
  function trio(lt, L, k) {
    var on = function (i) { return lt >= L[i]; };
    var labels = k === 'labels', nm = k === 'name', moral = k === 'moral';
    var drop = labels && on(5);
    var tgt = nm ? L3.vdb : L3.map;
    var a = D.Connect(L3.docs, L3.emb, { variant: 'solid' }), q = D.Connect(L3.you, L3.emb, { variant: 'solid' }), m = D.Connect(L3.emb, tgt, { variant: 'solid' });
    var f = nm && on(1) ? D.Connect(L3.form, L3.emb, { variant: on(3) ? 'solid' : 'dashed' }) : null;
    var ents = D.Docs({ x: L3.docs.x, y: L3.docs.y, highlight: labels && on(2) && !on(3) }) + D.Person({ x: L3.you.x, y: L3.you.y, highlight: drop }) +
      D.Embedder({ x: L3.emb.x, y: L3.emb.y, highlight: labels && on(1) && !on(2) || nm && on(3) && !on(4) || moral && on(2) }) +
      (f ? fade(D.Form({ x: L3.form.x, y: L3.form.y, title: 'contract', rows: [{ label: 'model', mark: 'ok' }, { label: 'labels', mark: 'ok' }], highlight: on(2) && !on(3) }), inA(lt, L[1])) : '');
    var over = name(L3.docs, 'Chunks', 'file') + name(L3.you, 'Question', 'user') + name(L3.emb, 'nomic-embed-text', 'zap');
    if (!nm) {
      var pts = [{ u: -30, v: 6, color: GREEN, label: 'late fee chunk', tx: -36 }];
      pts.push(drop ? { u: 38, v: -30, color: RED, label: 'question, no label', tx: 20, hi: true } : { u: -16, v: 22, color: ORANGE, label: 'question', tx: 30, hi: labels && on(4) && !on(5) || moral && on(3) });
      ents += D.MeaningMap({ x: L3.map.x, y: L3.map.y, s: 56, points: pts, arrows: [0, 1], angle: drop ? null : [0, 1] });
      over += P({ x: L3.map.x + 84, y: L3.map.y + 74, text: 'Meaning map', tone: 'plain' });
    } else {
      ents += D.VectorDB({ x: L3.vdb.x, y: L3.vdb.y, highlight: on(2) && !on(3) });
      over += name(L3.vdb, 'Vector DB', 'database');
    }
    var lab1 = P({ x: L3.docs.x - 92, y: L3.docs.y + 4, text: 'search_document: ', tone: 'violet' });
    var lab2 = P({ x: L3.you.x - 70, y: L3.you.y + 4, text: drop ? 'no label' : 'search_query: ', tone: drop ? 'danger' : 'violet' });
    var pk = loop(a.pts, lt, L[0], 99, 1.2, 'msg', false, 'rect') + loop(q.pts, lt, L[0] + .5, 99, 1.2, 'req') + loop(m.pts, lt, L[0] + 1.1, 99, 1.2, drop ? 'poison' : 'mine');
    if (labels) {
      over += rail('the second half of the contract', 'sand', win(lt, L[0], L[3]));
      over += rail('nomic-embed-text wants a label in front of each text', 'violet', win(lt, L[1], L[3]), 1);
      over += fade(lab1, inA(lt, L[2])) + fade(lab2, inA(lt, L[2]));
      over += note(240, -60, 'a question: short, it asks', 'sand', inA(lt, L[3]));
      over += note(240, -24, 'an answer: longer, it tells', 'sand', inA(lt, L[3]));
      over += rail('the labels put a question next to its answer', 'mint', win(lt, L[4], L[5]));
      over += rail('no label: no error · the scores drop', 'danger', inA(lt, L[5]));
    }
    if (nm) {
      over += lab1 + lab2;
      if (f) over += fade(P({ x: L3.form.x + 66, y: L3.form.y + 4, text: 'model + labels', tone: 'mint' }), inA(lt, L[1]));
      over += rail('a contract between ingest and query', 'ink', win(lt, L[0], L[2]));
      over += rail('store the model name and the labels next to the vectors', 'violet', win(lt, L[2], L[4]));
      over += note(250, 10, 'read them back at query time, from one place', 'mint', inA(lt, L[3]));
      over += rail('a new model: embed every chunk again', 'danger', inA(lt, L[4]));
      over += rail('a migration · one line of code cannot do it', 'sand', inA(lt, L[5]), 1);
      if (f) pk += loop(f.pts, lt, L[3], 99, 1.2, 'msg', false, 'rect');
    }
    if (moral) {
      over += lab1 + lab2;
      over += rail('what broke: the two sides spoke different models', 'danger', win(lt, L[0], L[1]));
      over += rail('text in · one vector out · the same every time', 'violet', inA(lt, L[1]));
      over += rail('one model and the same labels, on both sides', 'ink', inA(lt, L[2]), 1);
      over += note(L3.map.x + 10, L3.map.y - 92, 'the vectors line up', 'mint', inA(lt, L[3]));
    }
    return { links: a.svg + q.svg + m.svg + (f ? f.svg : ''), ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, s.end - s.start);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">the contract</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
