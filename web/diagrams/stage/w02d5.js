/* w02d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d5 · Attention: the stage is the map of the page. Eight steps, with the names and the order of the parts (content/w02d5.tour.json).
   Steps 1, 7 and 8: the code of Grace is in the middle, and the customer, the model, Grace and the pages (or the log) stand around it.
   Steps 2 to 4: the token "it" stands in the middle, with the four tokens before it around it. Step 5: three heads and the next layers.
   Step 6: the pairs of a text and of a text with double length. The scores and shares are the output of labs/w02/toy_attention.py. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // it: the middle token, hub: [dx, dy] to a neighbor. heads, next: the tiles of step 5, with their cell size. small, big: the tiles of step 6.
  var FORM = {
    wide: { viewBox: [-266, -188, 492, 360], grace: [-206, -40], it: [32, 0], hub: [138, 69], ask: [-94, -148, 262, 'bl'],
      heads: [[-146, -46], [-46, 4], [54, 54]], next: [94, -102], cell: 11, small: [-152, 58], big: [70, 10], cell6: 14, g6: [-190, -70], bot: [-66, -146, 190, 'bl'] },
    phone: { viewBox: [-180, -190, 360, 400], grace: [-128, -130], it: [0, 44], hub: [126, 63], ask: [18, -150, 190, 'bl'],
      heads: [[-100, -28], [-18, 13], [64, 54]], next: [92, -78], cell: 9, small: [-104, 2], big: [52, 78], cell6: 11, g6: [-128, -128], bot: [16, -150, 180, 'bl'] }
  };
  var STEPS = ['A slow first word', 'One word, two meanings', 'Query, key and value', 'Scores become a mix', 'Mask, heads and layers', 'The cost of long text', 'Send less text', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  // steps 1, 7 and 8. at: free places for notes and bubbles
  var MAP = {
    wide: { O: { app: G.app(-20, -20), llm: G.model(134, -97), cust: G.person(-174, -97), dev: G.person(-174, 57), side: [134, 57] }, at: { app: [-20, -66], llm: [134, -142], cust: [-154, -146, 190, 'bl'] } },
    phone: { O: { app: G.app(0, 6), llm: G.model(119, -53.5), cust: G.person(-119, -53.5), dev: G.person(-119, 65.5), side: [119, 65.5] }, at: { app: [0, -38], llm: [112, -98], cust: [-94, -114, 170, 'bl'] } }
  };
  var NEAR = [['card', -1, -1], ['was', 1, -1], ['declined', 1, 1], ['because', -1, 1]];
  var SCORE = { card: '1.73', was: '0.02', declined: '0.58', because: '0.05', it: '0.87' }, SHARE = { card: '47.6%', was: '8.6%', declined: '15.0%', because: '8.8%', it: '20.0%' };
  var LABEL = ['The code of Grace is in the middle. It gets a question from the customer and nine help pages, and sends all of it to the model.', 'The token it looks at the four tokens before it, and takes most from card.',
    'The token it has a query. The token card has a key and a value.', 'Each token gets a score and then a share. Card gets the largest share, 47.6%.',
    'Three heads side by side, each one a grid of token pairs. The cells of later tokens are empty. The next layers follow.', 'A small grid of pairs for 1,000 tokens, and a grid with four times the area for 2,000 tokens.', 'Two of nine help pages go into the code, and the answer comes back earlier.', 'The code writes a line into the log for each request, and Grace reads it.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var links = '', ents = '', over = '', pk = '', anims = [];
    var name = function (o, text, hot) { over += P({ x: o.x, y: G.under(o), text: text, tone: hot ? 'mint' : 'plain' }); };
    var note = function (o, text, tone, from, row) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: o.x, y: G.under(o) + 23 * (row || 1), text: text, tone: tone }) + '</g>'; };
    var say = function (w, text, tone, from) { over += S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(from) }); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var person = function (w, hot) { var o = G.person(w[0], w[1]); ents += D.Person({ x: o.x, y: o.y, role: 'customer', face: 'right', highlight: hot }); name(o, 'Customer', hot); };
    var out = function () { return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] }; };

    if (s === 0 || s > 5) {
      var M = MAP[phone ? 'phone' : 'wide'], O = M.O, T0 = M.at, log = s === 7, sd = log ? G.form(O.side[0], O.side[1]) : G.docs(O.side[0], O.side[1]);
      var hi = [[['cust'], ['side'], ['llm']], null, null, null, null, null, [['side'], ['llm'], ['cust']], [['side'], ['app'], ['dev']]][s][b], hot = [[['ca'], ['ds', 'al'], ['al']], null, null, null, null, null, [['ds'], ['al'], ['al', 'ca']], [['ds'], ['al'], ['da', 'ds']]][s][b];
      var on = function (k) { return hi.indexOf(k) >= 0; }, v = function (k) { return hot.indexOf(k) >= 0 ? 'solid' : 'dashed'; };
      links += D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }).svg + D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }).svg + D.Connect(O.dev, O.app, { id: 'da', variant: v('da') }).svg + (log ? D.Connect(O.app, sd, { id: 'ds', variant: v('ds') }) : D.Connect(sd, O.app, { id: 'ds', variant: v('ds') })).svg;
      ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: on('cust') }) + D.Model({ x: O.llm.x, y: O.llm.y, highlight: on('llm'), glow: on('llm') }) + D.App({ x: O.app.x, y: O.app.y, highlight: on('app') }) +
        (log ? D.Form({ x: sd.x, y: sd.y, highlight: on('side') }) : D.Docs({ x: sd.x, y: sd.y, highlight: on('side') })) + D.Person({ x: O.dev.x, y: O.dev.y, role: 'person', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: '#8A5F47', hold: 'laptop', face: 'right', highlight: on('dev') });
      name(O.cust, 'Customer', on('cust')); name(O.llm, 'Model', on('llm')); name(O.app, 'Code of Grace', on('app')); name(sd, log ? 'Log' : s ? '2 of 9 pages' : '9 help pages', on('side')); name(O.dev, 'Grace', on('dev'));
      var tip = function (w, text, tone, from) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: w[0], y: w[1], text: text, tone: tone }) + '</g>'; };
      if (s === 0) {
        say(T0.cust, 'What can I do now?', 'ask', 0); if (now(0)) go('ca', 'q', 'req');
        if (now(1)) { go('ds', 'p', 'heavy'); go('al', 'p2', 'heavy', { delay: 1200 }); }
        if (at(2)) tip(T0.llm, 'reads 1,091 tokens', 'danger', 2);
      }
      if (s === 6) {
        if (now(0)) go('ds', 'p', 'msg');
        if (at(1)) tip(T0.app, 'rule, then question', 'sand', 1); if (now(1)) go('al', 'p2', 'msg');
        if (at(2)) { tip(T0.llm, 'reads 297 tokens', 'mint', 2); say(T0.cust, 'Add a new card.', 'good', 2); go('al', 'r', 'back', { back: true }); go('ca', 'r2', 'back', { back: true, delay: 1200 }); }
      }
      if (s === 7) {
        note(sd, 'tokens, time', 'violet', 0); if (now(0)) go('ds', 'l', 'write');
        if (at(1)) tip(T0.app, 'a limit for each part', 'danger', 1); if (now(1)) go('al', 'm', 'msg');
        if (at(2)) note(O.dev, 'old and new', 'mint', 2); if (now(2)) go('da', 'n', 'write');
      }
      return out();
    }
    if (s === 4) {
      var c = F.cell, H = F.heads.map(function (p) { return G.pairGrid(p[0], p[1], 5, c); }), N = G.pairGrid(F.next[0], F.next[1], 5, c);
      links += D.Connect(H[1], G.pairGrid(N.x, N.y + 36, 5, c), { id: 'hn', variant: at(2) ? 'solid' : 'dashed' }).svg;
      [2, 1, 0].forEach(function (i) { ents += D.PairGrid({ x: N.x, y: N.y + i * 18, n: 5, c: c, mask: true, dim: b < 2, highlight: at(2) && i === 2 }); });
      H.forEach(function (o, i) { ents += D.PairGrid({ x: o.x, y: o.y, n: 5, c: c, mask: true, row: i ? null : 4, dim: i > 0 && b < 1, highlight: now(0) && i === 0 }); name(o, 'Head ' + (i + 1), now(0) ? i === 0 : now(1)); });
      over += P({ x: N.x, y: N.y - (phone ? 48 : 54), text: 'Next layers', tone: at(2) ? 'mint' : 'plain' });
      note(H[0], 'looks only back', 'violet', 0);
      if (at(1)) note(H[2], 'many at the same time', 'sand', 1);
      if (now(2)) go('hn', 'v', 'mine');
      return out();
    }
    if (s === 5) {
      var A = G.pairGrid(F.small[0], F.small[1], 4, F.cell6), B = G.pairGrid(F.big[0], F.big[1], 8, F.cell6);
      person(F.g6, now(2));
      ents += D.PairGrid({ x: A.x, y: A.y, n: 4, c: F.cell6, mask: true, highlight: now(0) || now(2) }) + D.PairGrid({ x: B.x, y: B.y, n: 8, c: F.cell6, mask: true, highlight: now(1), dim: b < 1 });
      name(A, '1,000 tokens', now(0) || now(2)); name(B, '2,000 tokens', now(1));
      note(A, 'about 500,000', 'violet', 0);
      if (at(1)) note(B, 'about 2 million', 'danger', 1);
      if (at(2)) over += '<g class="' + (now(2) ? 'ido-enter' : '') + '">' + P({ x: F.g6[0] + (phone ? 46 : 36), y: F.g6[1] - (phone ? 50 : 58), text: 'waits for the first word', tone: 'danger' }) + '</g>';
      return out();
    }
    // steps 1 to 4: the token it, and the tokens before it
    var c0 = [s === 1 || phone ? F.it[0] : -20, F.it[1]], it = G.brick(c0[0], c0[1], 2), T = {}, back = NEAR.slice().sort(function (a, z) { return a[2] - z[2]; });
    NEAR.forEach(function (n) { T[n[0]] = G.brick(c0[0] + n[1] * F.hub[0], c0[1] + n[2] * F.hub[1], 2); });
    var hiCard = s === 1 && now(2) || s === 2 && at(1) || s === 3 && b < 2, hiIt = s === 1 && b < 2 || s === 2 && now(0) || s === 3 && now(2), all = s === 1 && now(1);
    if (s > 1 || at(1)) NEAR.forEach(function (n) { links += D.Connect(it, T[n[0]], { id: 'l' + n[0], heads: 'both', variant: all || n[0] === 'card'  || s === 3 && b === 0 ? 'solid' : 'dashed' }).svg; });
    var brick = function (o, id) { return D.Brick({ x: o.x, y: o.y, n: 2, mat: id === 'it' ? (s === 3 && at(2) ? 'green' : 'orange') : id === 'card' ? 'green' : 'purple', highlight: id === 'it' ? hiIt : id === 'card' ? hiCard : false }); };
    back.slice(0, 2).forEach(function (n) { ents += brick(T[n[0]], n[0]); }); ents += brick(it, 'it'); back.slice(2).forEach(function (n) { ents += brick(T[n[0]], n[0]); });
    if (s === 1) person(F.grace, b === 0);
    Object.keys(T).forEach(function (k) { name(T[k], k, k === 'card' && hiCard); }); name(it, 'it', hiIt);
    if (s === 1) {
      if (b === 0) say(F.ask, 'The card was declined because it had expired.', 'ask', 0);
      if (b === 0) note(it, 'its own numbers', 'violet', 0);
      if (now(1)) NEAR.forEach(function (n, i) { go('l' + n[0], 'q' + i, 'req'); });
      if (at(2)) { NEAR.forEach(function (n) { note(T[n[0]], n[0] === 'card' ? 'most' : 'a little', n[0] === 'card' ? 'mint' : 'sand', 2); }); go('lcard', 'm', 'heavy', { back: true }); }
    }
    if (s === 2) {
      note(it, 'query: which thing?', 'sand', 0);
      if (at(1)) note(T.card, 'key: I am a thing', 'violet', 1);
      if (at(2)) note(T.card, 'value: a thing', 'mint', 2, 2);
      if (now(0)) go('lcard', 'q', 'req');
      if (now(2)) go('lcard', 'v', 'msg', { back: true });
    }
    if (s === 3) {
      Object.keys(SCORE).forEach(function (k) { if (k === 'it' && at(2)) return; note(k === 'it' ? it : T[k], b === 0 ? 'score ' + SCORE[k] : SHARE[k], k === 'card' ? 'mint' : 'sand', b === 0 ? 0 : 1); });
      if (at(2)) note(it, 'mostly the card', 'mint', 2);
      if (now(0)) NEAR.forEach(function (n, i) { go('l' + n[0], 'q' + i, 'req'); });
      if (now(2)) NEAR.forEach(function (n, i) { go('l' + n[0], 'v' + i, n[0] === 'card' ? 'heavy' : 'msg', { back: true }); });
    }
    return out();
  }
  window.LESSON_STAGE = { id: 'w02d5', title: 'Attention (intuition only)', level: 'Beginner',
    legend: [['query', '#f3b47f'], ['value', '#efb041', 1], ['new numbers', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.704, "beats": [{"t": 0.5, "d": 3.118, "text": "A question comes from the customer into the code of Grace."}, {"t": 4.368, "d": 4.548, "text": "The code adds nine help pages, and all of it goes to the model on her laptop."}, {"t": 9.666, "d": 3.738, "text": "The line back to the customer stays empty for almost three seconds."}], "rule": ["warn", "The trap", "A test with one short prompt is fast. The wait comes later, when the prompt grows."]}, {"dur": 15.106, "beats": [{"t": 0.5, "d": 4.792, "text": "Five tokens of the message stand here, and each one brings its own list of numbers."}, {"t": 6.042, "d": 3.043, "text": "From the last one, a line goes to each of the other four."}, {"t": 9.836, "d": 3.97, "text": "Something comes back on each line, and the largest packet starts at card."}], "rule": ["insight", "Key idea", "The distance does not matter. A token far back in the text has the same direct line."]}, {"dur": 11.433, "beats": [{"t": 0.5, "d": 2.975, "text": "The query leaves the word it, and goes to card."}, {"t": 4.225, "d": 1.959, "text": "At card, it meets the key."}, {"t": 6.934, "d": 3.2, "text": "The value goes the other way, from card back to the word it."}], "rule": ["tip", "Hint", "Query and key must have the same length, or the program cannot compare them."]}, {"dur": 13.44, "beats": [{"t": 0.5, "d": 4.01, "text": "The same query goes to all four, and a score comes up at each place."}, {"t": 5.26, "d": 2.172, "text": "Then a percent number takes the place of each score."}, {"t": 8.181, "d": 3.958, "text": "Four values move into the word it, and its color changes."}], "rule": ["next", "Rule", "Scale the scores before softmax. Without it, one token takes almost all the weight."]}, {"dur": 15.284, "beats": [{"t": 0.5, "d": 5.353, "text": "This grid has one row for each token, and the cells after the diagonal stay empty."}, {"t": 6.603, "d": 4.031, "text": "More grids stand next to it, and all of them get the same tokens."}, {"t": 11.384, "d": 2.6, "text": "Their results go into the grids of the next layer."}], "rule": ["insight", "Key idea", "The model runs all rows of a prompt at the same time. This is why training is fast."]}, {"dur": 12.403, "beats": [{"t": 0.5, "d": 2.571, "text": "The small grid is for 1,000 tokens."}, {"t": 3.821, "d": 3.676, "text": "The grid for 2,000 tokens covers four times the area."}, {"t": 8.248, "d": 2.855, "text": "Both must be full before the customer gets a first word."}], "rule": ["warn", "Watch out", "The grid grows with the square, but the KV cache grows in a straight line."]}, {"dur": 13.231, "beats": [{"t": 0.5, "d": 3.278, "text": "Seven pages stay in the folder, and two go into the code."}, {"t": 4.527, "d": 4.051, "text": "The rule and the question go in last, and then the model gets everything."}, {"t": 9.328, "d": 2.603, "text": "The answer comes back earlier, and the customer reads it."}], "rule": ["tip", "Hint", "Select pages with a search, and test which pages it finds for ten real questions."]}, {"dur": 16.117, "beats": [{"t": 0.5, "d": 4.235, "text": "Each request writes a line into the log, with its tokens and its time."}, {"t": 5.485, "d": 4.243, "text": "When a part is over its limit, the code cuts it before it gets to the model."}, {"t": 10.478, "d": 4.339, "text": "After each change, Grace compares the new line in the log with the old one."}], "rule": ["warn", "Watch out", "One measurement is not enough. Run each prompt at least three times."]}]} };
  window.LESSON_STAGE = keep;
})();
