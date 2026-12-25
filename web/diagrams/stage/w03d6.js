/* w03d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d6 · Cost, latency, caching: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w03d6.tour.json). The program is the hub of an X: the text up-left (-U), Kate down-right (U), the cost down-left (-V),
   and up-right (V) the cache, with the model behind it. The place of the cache holds the batch in step 6; the place of the cost
   holds the watch in step 5. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the free place for the bubble of Kate, [x, y, wrap width, tail]. A note stands under the name of its object, or over a far one.
  var FORM = {
    wide: { viewBox: [-264, -176, 492, 360], app: [-84, 14], text: [-210, -49], cost: [-210, 77], cust: [42, 77], mid: [42, -49], llm: [168, -112],
      ask: [130, 34, 150, 'bl'], prefer: 'V' },
    phone: { viewBox: [-180, -196, 360, 400], app: [0, 14], text: [-126, -49], cost: [-126, 77], cust: [126, 77], mid: [126, -49], llm: [0, -112],
      ask: [0, 136, 116, 'tr'], prefer: 'V' }
  };
  var STEPS = ['The full chat, each time', 'The price of one chat', 'The cache keeps the work', 'One change at the top', 'The output sets the wait', 'Work that can wait']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['oa'], ['ta', 'am'], ['ta', 'am']], [['am'], ['oa'], ['am']], [['am', 'ml'], ['ta', 'am', 'ml'], ['oa']], [['ta'], ['am', 'ml'], ['ka', 'am']], [['am', 'ml'], ['ml'], ['ka']], [['ta'], ['am', 'ml'], ['am', 'ml']]];
  var HI = [[['cost'], ['llm'], ['text']], [['llm'], ['cost'], ['llm']], [['mid'], ['llm'], ['cost']], [['text'], ['llm'], ['mid']], [['cost'], ['llm'], ['cost']], [['text'], ['mid'], ['text']]];
  var COINS = [[10, 10, 10], [10, 10, 10], [10, 10, 3], [3, 10, 3], [3, 3, 3], [3, 2, 2]], PAGES = [[1, 1, 20], [20, 20, 20], [20, 20, 20], [20, 20, 20], [20, 20, 20], [6, 6, 6]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; }, wait = s === 4, batch = s === 5, hasMid = s > 1;
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { text: g('docs', 'text'), llm: g('model', 'llm'), app: g('app', 'app'), cost: wait ? g('stopwatch', 'cost') : g('coins', 'cost', 1), cust: g('person', 'cust') };
    if (hasMid) O.mid = batch ? g('trays', 'mid') : g('ledger', 'mid');
    var N = { text: batch ? 'Messages' : 'The full chat', llm: s === 1 && at(2) ? 'Small model' : 'Model', app: 'Program', cost: wait ? 'Wait' : 'Cost', cust: 'Kate', mid: batch ? 'Batch' : 'Prompt cache' };
    var link = function (id, a, z, o) { return D.Connect(O[a], O[z], Object.assign({ id: id, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg; };
    var links = link('ta', 'text', 'app') + link('oa', 'app', 'cost') + link('ka', 'cust', 'app') +
      (hasMid ? link('am', 'app', 'mid', { heads: 'both' }) + link('ml', 'mid', 'llm', { heads: 'both' }) : link('am', 'app', 'llm', { heads: 'both', prefer: F.prefer }));
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 1 && at(2) ? 'green' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Docs({ x: O.text.x, y: O.text.y, count: PAGES[s][b], highlight: hi.text }) +
      (!hasMid ? '' : batch ? D.Trays({ x: O.mid.x, y: O.mid.y, bins: at(1) ? [{ n: 1 }, { n: 1 }, { n: 1 }, { n: 1 }, { n: 1 }, { n: 1 }] : [{ n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }, { n: 0 }], highlight: hi.mid, enter: now(0) }) : D.Ledger({ x: O.mid.x, y: O.mid.y, mat: 'purple', rows: s === 3 && b === 1 ? 0 : 10, highlight: hi.mid, enter: s === 2 && now(0) })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (wait ? D.Stopwatch({ x: O.cost.x, y: O.cost.y, value: at(2) ? .2 : .85, highlight: hi.cost }) : D.Coins({ x: O.cost.x, y: O.cost.y, stacks: [COINS[s][b]], highlight: hi.cost })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', glasses: true, skin: 'light', face: 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) { var up = k !== 'cost'; return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x + ((k === 'cost' || k === 'text') && phone ? 6 : 0), y: up ? O[k].y - 36 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Why is it so expensive?', 'ask', 0) + note('cost', '4 times more', 'danger', 0);
      if (at(2)) over += note('text', '12,700 tokens', 'violet', 2);
      if (now(1)) { go('ta', 'c', 'msg'); go('am', 'q', 'heavy', { delay: 1000 }); }
      if (now(2)) { go('ta', 'c', 'heavy'); go('am', 'q', 'heavy', { delay: 1000 }); }
    }
    if (s === 1) {
      over += b < 2 ? note('llm', 'output: 5 times', 'sand', 0) : note('llm', '20 times less', 'mint', 2);
      if (at(1)) over += note('cost', '34 cents', 'danger', 1);
      if (now(0)) { go('am', 'q', 'req'); go('am', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('oa', 'c', 'heavy');
    }
    if (s === 2) {
      over += note('mid', 'the old text', 'violet', 0);
      if (at(1)) over += note('llm', 'only the new text', 'mint', 1);
      if (at(2)) over += note('cost', '10 cents', 'mint', 2);
      if (now(0)) go('ml', 'w', 'write', { back: true });
      if (now(1)) { go('ta', 'c', 'req'); go('am', 'q', 'req', { delay: 1000 }); go('ml', 'q2', 'req', { delay: 2000 }); }
      if (now(2)) go('oa', 'c', 'back');
    }
    if (s === 3) {
      over += b < 2 ? note('text', 'the time is first', 'danger', 0) : note('text', 'the time is last', 'mint', 2);
      if (at(1)) over += b < 2 ? note('mid', 'no match', 'danger', 1) + note('llm', 'reads all again', 'danger', 1) : note('mid', 'a match', 'mint', 2);
      if (now(0)) go('ta', 'c', 'poison');
      if (now(1)) { go('am', 'q', 'poison'); go('ml', 'q2', 'heavy', { delay: 1000 }); }
      if (now(2)) { go('ka', 'k', 'msg'); go('am', 'q', 'req', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note('llm', b < 1 ? 'one after the other' : '1 out = 12 in', 'sand', b < 1 ? 0 : 1);
      if (at(2)) over += say(F.ask, 'Answer in two sentences.', 'ask', 2) + note('cost', 'much shorter', 'mint', 2);
      if (now(0)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('ml', 'r', 'back', { back: true, duration: 1800 });
      if (now(2)) go('ka', 'k', 'req');
    }
    if (batch) {
      if (at(1)) over += note('mid', '1 day or less', 'sand', 1) + note('cost', 'half the price', 'mint', 1);
      if (at(2)) over += note('text', 'with a number', 'violet', 2);
      if (now(0)) go('ta', 'c', 'msg');
      if (now(1)) { go('am', 'q', 'heavy'); go('ml', 'q2', 'heavy', { delay: 1000 }); }
      if (now(2)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The program of Kate sends the full chat to the model with each question. The chat grows to 12,700 tokens, and the cost is four times too high.', 'One long chat costs 34 cents. A small model costs 20 times less.', 'A prompt cache stands before the model and keeps the old text. The model reads only the new question, and the chat costs 10 cents.', 'A time in the first line breaks the match, and the model reads all again. With the time at the end, the cache works.', 'A watch shows the wait. One token out takes as long as 12 tokens in. Kate asks for two sentences.', 'The messages of the day go to the model as one batch, in one day or less, for half the price. Each message has a number.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d6', title: 'Cost, latency, caching', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['the full chat', '#e8834d', 1], ['a break', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.522, "beats": [{"t": 0.5, "d": 4.274, "text": "The support chat of Kate's tea shop costs four times her estimate."}, {"t": 5.524, "d": 3.843, "text": "The model remembers nothing, so each question sends the full chat again."}, {"t": 10.118, "d": 5.105, "text": "Question 1 sends 1,300 tokens, and question 20 sends 12,700."}], "rule": ["warn", "Watch out", "The bill grows faster than the chat."]}, {"dur": 16.986, "beats": [{"t": 0.5, "d": 4.977, "text": "Each token has a price, and a token that the model writes costs five times more."}, {"t": 6.227, "d": 4.922, "text": "The full chat costs 34 cents, and most of it pays for old text."}, {"t": 11.898, "d": 3.788, "text": "For an easy question, a small model costs twenty times less."}], "rule": ["tip", "Tip", "Send easy requests to a small model."]}, {"dur": 12.45, "beats": [{"t": 0.5, "d": 3.539, "text": "But the server can keep the work for text that it read before."}, {"t": 4.789, "d": 2.77, "text": "So it reads only the new question at the full price."}, {"t": 8.309, "d": 2.841, "text": "Now the same chat costs only 10 cents."}], "rule": ["insight", "Key idea", "A cache keeps the start of the prompt. The model writes each answer new."]}, {"dur": 13.614, "beats": [{"t": 0.5, "d": 3.42, "text": "Then the program writes the time into the first line of the prompt."}, {"t": 4.67, "d": 3.879, "text": "The start is different in each call, so the server reads everything again."}, {"t": 9.299, "d": 3.015, "text": "Kate moves the time to the end, and the cache works again."}], "rule": ["next", "Rule", "Stable content first. Content that changes goes last."]}, {"dur": 14.883, "beats": [{"t": 0.5, "d": 4.069, "text": "The customers still wait, because the model writes one token after the other."}, {"t": 5.319, "d": 3.647, "text": "One token that it writes takes as long as twelve that it reads."}, {"t": 9.716, "d": 3.867, "text": "So Kate asks for two sentences, and the answer comes sooner."}], "rule": ["next", "Rule", "Cut the output first. Then look at the input."]}, {"dur": 14.264, "beats": [{"t": 0.5, "d": 3.418, "text": "At night, the program gives a label to each message of the day."}, {"t": 4.668, "d": 4.072, "text": "Nobody waits for the labels, so they go as one batch, for half the price."}, {"t": 9.491, "d": 3.474, "text": "The results come back in a different order, so each one has a number."}], "rule": ["insight", "Key idea", "On Claude, the cache discount and the batch discount add up."]}]} };
  window.LESSON_STAGE = keep;
})();
