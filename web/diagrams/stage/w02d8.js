/* w02d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d8 · How models are trained: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w02d8.tour.json). Steps 1 to 4: the model stands in the middle, and four places stand around it on the axes U and V:
   tl Max, tr the rule of the bank (or the people who choose), bl the texts (or the good answers), br the next token (or the checker).
   Step 5: Max -(U)-> router -(U)-> the experts (a PairGrid tile). Step 6: two models with their texts. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-266, -190, 492, 360], mid: [-27, -10], hub: [150, 75], ask: [-122, -160, 220, 'bl'], bot: [-27, 98, 172, 'tl'],
      moe: { max: [-212, -110], llm: [-108, -58], grid: [80, 36], c: 14 }, two: { shelf: [-210, -92], small: [-82, -28], docs: [20, -112], big: [140, -52], max: [14, 62] } },
    phone: { viewBox: [-180, -196, 360, 400], mid: [0, 26], hub: [122, 61], ask: [-12, -154, 220, 'bl'], bot: [0, 128, 128, 'tl'],
      moe: { max: [-14, -121], llm: [-114, -71], grid: [44, 8], c: 12 }, two: { shelf: [-130, -140], small: [-16, -83], docs: [-24, 26], big: [100, 88], max: [-114, 62] } }
  };
  var STEPS = ['A rule that nobody wrote', 'First, it reads', 'Then, it gets rewards', 'Habits to test for', 'Stored and at work', 'Larger is not always better']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3];
  var LABEL = ['Max asks a model for the late fee. The model gives an exact rule, but the rule of the bank has no arrow to the model.', 'A shelf with trillions of tokens feeds the model, and the model guesses the next token. The rule of the bank is not in the texts.',
    'Good answers, people who choose and a checker stand around the model, and each one trains it.', 'The bank gives its rule to the model, and the model answers 25 dollars. Then Max pushes, and the model says yes to please him.',
    'A question goes through a router to a tile with many experts. Only a few of them light up.', 'A small model with a full shelf of texts beats a large model with few texts. Max tests both with his own questions.'];
  // the experts of step 5: all stored (1), or only the ones that the router picks (2)
  var ON = [[1, 5], [3, 2], [5, 6], [6, 3]], PAT = function (pick) { var p = []; for (var i = 0; i < 8; i++) { p.push([]); for (var j = 0; j < 8; j++) p[i].push(!pick ? 1 : ON.some(function (q) { return q[0] === i && q[1] === j; }) ? 2 : 0); } return p; };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var links = '', ents = '', over = '', pk = '', anims = [];
    var name = function (o, text, hot) { over += P({ x: o.x, y: G.under(o), text: text, tone: hot ? 'mint' : 'plain' }); };
    var note = function (o, text, tone, from, row) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: o.x, y: G.under(o) + 23 * (row || 1), text: text, tone: tone }) + '</g>'; };
    var say = function (w, text, tone, from) { over += S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(from) }); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1100 }, o || {})]); };
    var link = function (id, a, z, on, o) { links += D.Connect(a, z, Object.assign({ id: id, variant: on ? 'solid' : 'dashed' }, o || {})).svg; };
    var person = function (o, hot) { ents += D.Person({ x: o.x, y: o.y, role: 'customer', cut: 'short', hair: '#241D1B', beard: 1, shirt: '#6484B4', skin: '#A97C5F', face: 'right', highlight: hot }); name(o, 'Max', hot); };
    var out = function () { return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] }; };

    if (s === 4) {
      var E = F.moe, mx = G.person(E.max[0], E.max[1]), rt = G.model(E.llm[0], E.llm[1]), gr = G.pairGrid(E.grid[0], E.grid[1], 8, E.c);
      link('mr', mx, rt, now(1)); link('rg', rt, gr, at(1));
      person(mx); ents += D.Model({ x: rt.x, y: rt.y, mat: 'blue', highlight: now(1) }) + D.PairGrid({ x: gr.x, y: gr.y, n: 8, c: E.c, pat: PAT(at(1)), highlight: !now(1) });
      name(rt, 'Router', now(1)); name(gr, 'Experts', !now(1));
      note(gr, b < 2 ? 'memory: all 117 billion' : 'speed: about 5 billion', b < 2 ? 'violet' : 'mint', b < 2 ? 0 : 2);
      if (at(1)) note(rt, 'picks a few', 'sand', 1);
      if (now(1)) { go('mr', 'q', 'req'); go('rg', 'q2', 'req', { delay: 1100 }); }
      return out();
    }
    if (s === 5) {
      var W = F.two, sh = G.shelf(W.shelf[0], W.shelf[1]), sm = G.model(W.small[0], W.small[1]), dc = G.docs(W.docs[0], W.docs[1]), bg = Object.assign(G.model(W.big[0], W.big[1]), { a: 58, t: 22 }), me = G.person(W.max[0], W.max[1]);
      link('ss', sh, G.model(sm.x, sm.y), at(1)); link('db', dc, Object.assign({}, bg, { a: 100 }), at(1));
      ents += D.Shelf({ x: sh.x, y: sh.y, highlight: now(1) }) + D.Docs({ x: dc.x, y: dc.y }) + D.Model({ x: sm.x, y: sm.y, mat: 'green', highlight: now(0) }) +
        '<g transform="translate(' + bg.x + ' ' + bg.y + ') scale(1.5)">' + D.Model({ x: 0, y: 0, mat: 'blue' }) + '</g>';
      name(sh, 'Much text', now(1)); name(dc, 'Less text'); name(sm, '70 billion', now(0)); name(bg, '280 billion');
      note(sm, 'the better model', 'mint', 0);
      person(me, now(2)); if (at(2)) note(me, 'his questions', 'violet', 2);
      if (now(1)) { go('ss', 'a', 'heavy'); go('db', 'b', 'write'); }
      return out();
    }
    // steps 1 to 4: the model and the four places around it
    var spot = function (kind, u, v) { var x = F.mid[0] + u * F.hub[0], y = F.mid[1] + v * F.hub[1]; return kind === 'odds' ? G.odds(x, y, 1, 3) : G[kind](x, y); };
    var M = G.model(F.mid[0], F.mid[1]), max = spot('person', -1, -1), tr, bl, br, hiM = s === 0 && now(1) || s === 1 && now(1) || s === 2 && now(0) || s === 3 && now(0);
    link('mm', max, M, s === 0 || s === 2 && now(0) || s === 3 && at(1), { heads: 'both' });
    person(max, s === 0 && now(0) || s === 3 && now(2));
    if (s === 2) {
      bl = spot('docs', -1, 1); tr = spot('person', 1, -1); br = spot('form', 1, 1);
      link('bm', bl, M, at(1)); link('tm', tr, M, at(2)); link('rm', br, M, at(3));
      ents += D.Person({ x: tr.x, y: tr.y, role: 'person', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', skin: 'light', face: 'left', highlight: now(2), dim: b < 2 });
      name(tr, 'People choose', now(2)); name(bl, 'Good answers', now(1)); name(br, 'Checker', now(3));
    } else {
      tr = spot('docs', 1, -1);
      if (s === 1) { bl = spot('shelf', -1, 1); br = spot('odds', 1, 1); link('bm', bl, M, true); link('mo', M, br, at(1)); }
      if (s === 3) link('tm', tr, M, at(1));
      ents += D.Docs({ x: tr.x, y: tr.y, highlight: s === 0 && now(2) || s === 1 && now(2) || s === 3 && now(1) }); 
      over += P({ x: tr.x - (phone ? 15 : 0), y: tr.y - 36, text: 'Rule of the bank', tone: s < 2 && now(2) || s === 3 && now(1) ? 'mint' : 'plain' });   // over the paper: its link goes down to the model
    }
    ents += D.Model({ x: M.x, y: M.y, mat: s === 0 && at(1) || s === 3 && !now(1) ? 'orange' : 'blue', highlight: hiM, glow: hiM });
    name(M, 'Model', hiM);
    var above = function (text, tone, from) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: tr.x - (phone ? 15 : 0), y: tr.y - 59, text: text, tone: tone }) + '</g>'; };
    if (s === 0) {
      say(F.ask, 'What is the rule for the late fee?', 'ask', 0);
      if (at(1)) say(F.bot, '39 dollars, after more than 20 days.', 'bad', 1);
      if (at(2)) above('never sent', 'danger', 2);
      if (now(0)) go('mm', 'q', 'req'); if (now(1)) go('mm', 'a', 'poison', { back: true });
    }
    if (s === 1) {
      ents += D.Shelf({ x: bl.x, y: bl.y, highlight: now(0) }) + D.Odds({ x: br.x, y: br.y, gap: 3, max: 60, pct: true, bars: [{ label: 'due', p: at(1) ? .5 : .1, t: '' }], highlight: now(1) });
      name(bl, 'Trillions of tokens', now(0)); name(br, 'Next token', now(1));
      if (at(1)) note(br, 'a little more: due', 'mint', 1);
      if (at(2)) above('not in the texts', 'danger', 2);
      if (now(0)) go('bm', 't', 'heavy'); if (now(1)) go('mo', 'n', 'req');
    }
    if (s === 2) {
      ents += D.Docs({ x: bl.x, y: bl.y, highlight: now(1), dim: b < 1 }) + D.Form({ x: br.x, y: br.y, rows: [{ mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }, { mark: 'ok' }], highlight: now(3), dim: b < 3 });
      if (now(0)) { say(F.ask, 'What is a late fee?', 'ask', 0); note(M, 'only more questions', 'danger', 0); go('mm', 'q', 'req'); }
      if (now(1)) { note(M, 'copies good answers', 'sand', 1); go('bm', 'g', 'write'); }
      if (now(2)) { note(M, 'learns what people like', 'violet', 2); go('tm', 'p', 'msg'); }
      if (now(3)) { note(M, 'gets a reward', 'mint', 3); go('rm', 'r', 'back'); }
    }
    if (s === 3) {
      if (now(0)) note(M, 'a guess can win points', 'danger', 0);
      if (at(1)) { above('fee: 25 dollars', 'mint', 1); say(F.ask, b === 1 ? 'What is the late fee?' : 'The first late fee is free, right?', 'ask', b); say(F.bot, b === 1 ? 'The late fee is 25 dollars.' : 'Yes, the first one can be free.', b === 1 ? 'good' : 'bad', b); }
      if (now(1)) { go('tm', 'f', 'write'); go('mm', 'a', 'back', { back: true, delay: 1100 }); }
      if (now(2)) { go('mm', 'q', 'req'); go('mm', 'a', 'poison', { back: true, delay: 1100 }); }
    }
    return out();
  }
  window.LESSON_STAGE = { id: 'w02d8', title: 'How models are trained', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer or reward', '#9fd28f'], ['training text', '#efb041', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.836, "beats": [{"t": 0.5, "d": 3.637, "text": "Max paid his card bill late, so he asks his bank for the rule."}, {"t": 4.887, "d": 3.581, "text": "The model answers at once: 39 dollars, after 20 days."}, {"t": 9.218, "d": 3.318, "text": "But the bank never sent its rule, so the model made this one up."}], "rule": ["warn", "The trap", "A made-up rule sounds as sure as a real one."]}, {"dur": 15.89, "beats": [{"t": 0.5, "d": 5.15, "text": "To see why, look at how a model learns: first, it reads trillions of tokens."}, {"t": 6.4, "d": 4.384, "text": "It guesses each next token, and the training moves its numbers toward the right one."}, {"t": 11.534, "d": 3.056, "text": "The rule of the bank is in none of them, so the model missed it."}], "rule": ["insight", "Key idea", "Pre-training learns only what is in the data."]}, {"dur": 22.206, "beats": [{"t": 0.5, "d": 5.886, "text": "After all this text, the model only continues a text, and a question brings more questions."}, {"t": 7.136, "d": 3.857, "text": "So people write good answers, and the model learns to answer like them."}, {"t": 11.743, "d": 4.065, "text": "Next, people choose the better of two answers, and the model learns what they like."}, {"t": 16.558, "d": 4.348, "text": "Last, a checker marks the right results, and the model gets a reward for them."}], "rule": ["tip", "Tip", "Your app needs an instruct or a reasoning version. A base model only continues text."]}, {"dur": 16.157, "beats": [{"t": 0.5, "d": 4.389, "text": "In many tests, a guess gets more points than the words: I do not know."}, {"t": 5.639, "d": 4.347, "text": "So the bank sends its real rule, and the model answers 25 dollars."}, {"t": 10.736, "d": 4.121, "text": "Then Max pushes, and sometimes the model says yes, only to please him."}], "rule": ["warn", "Watch out", "Push back on a correct answer, and see if the model gives in."]}, {"dur": 16.889, "beats": [{"t": 0.5, "d": 5.186, "text": "The bank looks at a larger model, with 117 billion parameters in memory."}, {"t": 6.436, "d": 4.158, "text": "For each token, a small router picks only a few parts, called experts."}, {"t": 11.344, "d": 4.244, "text": "So only about 5 billion parameters work, and each token is fast."}], "rule": ["next", "Rule", "Memory follows the total parameters. Speed follows the active parameters."]}, {"dur": 16.413, "beats": [{"t": 0.5, "d": 5.867, "text": "In one known test, a model with 70 billion parameters beat one with 280 billion."}, {"t": 7.117, "d": 3.06, "text": "The smaller one won, because it read much more text."}, {"t": 10.927, "d": 4.186, "text": "So the bank ignores the size, and tests each model with the questions of Max."}], "rule": ["next", "Rule", "Rank models with your own test, never by parameter count alone."]}]} };
  window.LESSON_STAGE = keep;
})();
