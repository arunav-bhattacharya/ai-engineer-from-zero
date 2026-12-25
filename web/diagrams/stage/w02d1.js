/* w02d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d1 · Tokens: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d1.tour.json). Alice -(U)-> Ticket app -(U)-> Tokenizer -(V)-> Model. The app has one more place on its V line: the code,
   the bill or the count. The tokenizer has one on its U line: the old texts, from which it learned its pieces. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // side: the place of the app. docs: the place of the tokenizer (on the phone it takes the place of the model). ask, bot: bubbles, [left edge, y, wrap width, tail]. A note stays between left and right
  var FORM = {
    wide: { viewBox: [-271, -208, 492, 360], cust: [-196, -105], app: [-84, -49], tok: [28, 7], llm: [140, -49], side: [-196, 7], docs: [140, 63],
      left: -236, right: 180, ask: [-214, -175, 190, 'bl'], bot: [-88, -118, 220, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], cust: [-112, -91], app: [0, -35], tok: [112, 21], llm: [0, 77], side: [-112, 21], docs: [0, 77],
      left: -164, right: 154, ask: [-134, -162, 170, 'bl'], bot: [-26, -100, 160, 'bl'] }
  };
  var STEPS = ['A text becomes tokens', 'Letters are for code', 'How the pieces are made', 'One sentence, three languages', 'Count three real tickets', 'From tokens to dollars', 'Which count is good enough?', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3, 3, 3];
  // the thing on the place `side`: [first beat, kind, name]; one entry for each beat where it changes
  var SIDE = [[], [[2, 'tool', 'Your code']], [], [], [[1, 'form', 'Usage']], [[1, 'receipt', 'The bill']], [[0, 'tool', 'Characters / 4'], [1, 'tool', 'Your code'], [2, 'form', 'Usage']], [[1, 'receipt', 'The bill'], [2, 'form', 'The log']]];
  var HOT = [[['ca'], ['at'], ['at'], ['tl']], [['ca'], ['at', 'tl'], ['as']], [['dt'], ['dt'], []], [['ca', 'at'], ['at'], ['dt']], [['ca', 'at', 'tl'], ['as', 'at', 'tl'], ['as', 'at', 'tl']], [['at', 'tl'], ['as'], ['as']], [['as'], ['as'], ['as', 'at', 'tl']], [['at', 'tl'], ['at', 'as'], ['as']]];
  var HI = [[['cust'], ['tok'], ['tok'], ['llm']], [['cust'], ['llm'], ['side']], [['docs'], ['tok'], ['tok']], [['app'], ['tok'], ['docs']], [['cust'], ['side'], ['side']], [['app'], ['side'], ['cust']], [['side'], ['side'], ['side']], [['llm'], ['tok'], ['side']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, docs = s === 2 || s === 3, side = SIDE[s].filter(function (q) { return at(q[0]); }).pop();
    var O = { cust: g('person', 'cust'), app: g('app', 'app'), tok: g('chunker', 'tok') };
    if (docs) O.docs = g('docs', 'docs');
    if (!(phone && docs)) O.llm = g('model', 'llm');
    if (side) O.side = g(side[1], 'side');
    var N = { cust: 'Alice', app: 'Ticket app', tok: 'Tokenizer', llm: 'Model', docs: 'Old texts', side: side && side[2] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('at', 'app', 'tok') + link('tl', 'tok', 'llm') + link('dt', 'docs', 'tok', 'end') + link('as', 'app', 'side', side && side[1] === 'tool' ? 'both' : 'end');
    var wrong = s === 1 && b === 1, fresh = side && now(side[0]);
    var ents = D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', face: 'right', highlight: hi.cust }) +
      (O.llm ? D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (!side ? '' : side[1] === 'tool' ? D.Tool({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: fresh }) : side[1] === 'receipt' ? D.Receipt({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: fresh })
        : D.Form({ x: O.side.x, y: O.side.y, title: 'tokens', rows: [{ label: 'in' }, { label: 'out' }], highlight: hi.side, enter: fresh })) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) +
      (docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 9, highlight: hi.docs, enter: s === 2 && now(0) }) : '');
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0] + (Math.min(where[2], D.measure(text) * 1.04 * 11.5 * .9 / 10.5) + 26) / 2, y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var note = function (k, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + half(text), Math.min(O[k].x, F.right - half(text))), y: G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };   // under the name of its object
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'What do 1 million clicks cost?', 'ask', 0);
      if (now(1)) over += note('tok', 'Please · refund · the', 'violet', 1);
      if (at(2)) over += note('tok', 'charge · back', 'violet', 2);
      if (at(3)) over += note('llm', '8363 · 2205', 'mint', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1) || now(2)) go('at', 'q', 'req');
      if (now(3)) go('tl', 'i', 'mine');
    }
    if (s === 1) {
      over += say(F.ask, 'How many e in idempotency?', 'ask', 0);
      if (at(1)) over += note('tok', 'id · empot · ency', 'violet', 1);
      if (now(1)) over += note('llm', 'sees no letters', 'danger', 1) + say(F.bot, '3', 'bad', 1);
      if (at(2)) over += note('side', '2 letters e', 'mint', 2) + say(F.bot, '2', 'good', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('at', 'q', 'req'); go('tl', 'i', 'mine', { delay: 1000 }); go('at', 'a', 'back', { back: true, delay: 2000 }); }
      if (now(2)) { go('as', 'q', 'req'); go('as', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      if (now(1)) over += note('tok', 'l + a = la', 'violet', 1);
      if (at(2)) over += note('tok', 'late = 1 piece', 'mint', 2);
      if (b < 2) go('dt', 'd', 'write', { duration: 1300 });
    }
    if (s === 3) {
      over += say(F.ask, 'Your bill is due on Friday.', 'ask', 0);
      if (at(1)) over += note('tok', phone ? 'Bengali: 35' : 'English 7, Bengali 35', 'danger', 1);
      if (at(2)) over += note('docs', 'mostly English', 'violet', 2);
      if (now(0)) go('at', 'a', 'back');
      if (now(1)) go('at', 'a', 'back');
      if (now(2)) go('dt', 'd', 'write');
    }
    if (s === 4) {
      over += say(F.ask, 'Summarize this ticket.', 'ask', 0);
      if (now(0)) { over += note('tok', '3 tickets', 'violet', 0); go('ca', 'q', 'req'); go('at', 'q2', 'req', { delay: 1000 }); go('tl', 'i', 'mine', { delay: 2000 }); }
      if (now(1)) over += note('side', '152 in, 42 out', 'violet', 1);
      if (at(2)) over += note('side', 'Bengali: 254 in', 'danger', 2);
      if (at(1)) { go('tl', 'u', 'back', { back: true }); go('at', 'u2', 'back', { back: true, delay: 1000 }); go('as', 'u3', 'back', { delay: 2000 }); }
    }
    if (s === 5) {
      over += note('llm', '219 in, 52 out', 'violet', 0);
      if (at(1)) over += note('side', '$479', 'danger', 1);
      if (at(2)) over += say(F.ask, 'My guess was $100.', 'ask', 2);
      if (now(0)) { go('at', 'q', 'req'); go('tl', 'i', 'mine', { delay: 1000 }); go('tl', 'o', 'back', { back: true, delay: 2000 }); }
      if (now(1)) go('as', 'm', 'msg');
    }
    if (s === 6) {
      over += note('side', ['a rough idea', 'fits the limit', 'for a budget'][b], ['sand', 'violet', 'mint'][b], b);
      if (b < 2) { go('as', 'q', 'req'); go('as', 'a', 'back', { back: true, delay: 1000 }); }
      else { go('at', 'q', 'req'); go('tl', 'i', 'mine', { delay: 800 }); go('tl', 'u', 'back', { back: true, delay: 1600 }); go('at', 'u2', 'back', { back: true, delay: 2400 }); go('as', 'u3', 'back', { delay: 3200 }); }
    }
    if (s === 7) {
      over += note('llm', 'new model', 'sand', 0);
      if (at(1)) over += note('tok', 'more tokens', 'danger', 1);
      if (now(1)) over += note('side', 'goes up', 'danger', 1);
      if (at(2)) over += note('side', 'shows it at once', 'mint', 2) + say(F.ask, 'I count again.', 'ask', 2);
      if (now(0)) go('tl', 'i', 'mine');
      if (now(1)) { go('at', 'q', 'req'); go('as', 'm', 'msg', { delay: 1000 }); }
      if (now(2)) go('as', 'u', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Alice asks what one million clicks cost. The tokenizer cuts a ticket into pieces: refund is one token, and chargeback is two. The model gets only their numbers.',
        'Alice asks for the number of letters e in idempotency. The model gets three numbers, and it says 3. Code counts 2.', 'Old texts go into the tokenizer. It joins frequent neighbors, until late is one piece.',
        'The same sentence is 7 tokens in English and 35 in Bengali, because the old texts were mostly English.', 'Alice sends three tickets to her model. The usage in the reply says 152 tokens in and 42 out for the English ticket, and 254 in for the Bengali one.',
        'An average ticket has 219 tokens in and 52 out. One million clicks cost 479 dollars, and the first guess was 100 dollars.', 'Three ways to count: characters divided by four, a tokenizer library in the code, and the usage of a real reply.',
        'A new model makes more tokens from the same ticket, so the bill goes up. The log of the app shows the usage.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d1', title: 'Tokens', level: 'Beginner',
    legend: [['text', '#f3b47f'], ['token IDs', '#b79ce6'], ['answer', '#9fd28f'], ['old texts', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.121, "beats": [{"t": 0.5, "d": 4.834, "text": "Alice must say what one million clicks cost, and the price is for tokens."}, {"t": 6.084, "d": 4.587, "text": "A tokenizer cuts each ticket into pieces, and each piece gets a number."}, {"t": 11.421, "d": 3.864, "text": "The word refund is one token, and the rare word chargeback is two."}, {"t": 16.035, "d": 1.787, "text": "The model reads only the numbers."}], "rule": ["insight", "Key idea", "A model reads and writes token IDs, never letters or words."]}, {"dur": 17.423, "beats": [{"t": 0.5, "d": 4.476, "text": "Alice asks how many letters e are in the word idempotency."}, {"t": 5.726, "d": 5.309, "text": "The model gets three numbers and no letters, so it says three, and the right answer is two."}, {"t": 11.785, "d": 4.338, "text": "Code sees each letter, so let code count, and let code mask each card number."}], "rule": ["warn", "Rule", "An LLM token protects nothing. Mask card numbers before each model call."]}, {"dur": 16.052, "beats": [{"t": 0.5, "d": 4.019, "text": "The tokenizer learned its pieces from a very large pile of old texts."}, {"t": 5.269, "d": 4.192, "text": "It joins the two neighbors that come together most often, again and again."}, {"t": 10.212, "d": 4.54, "text": "So a common word becomes one piece, and a rare word stays in many."}], "rule": ["insight", "Key idea", "The list is fixed before the model trains. You cannot add your product name to it."]}, {"dur": 16.779, "beats": [{"t": 0.5, "d": 4.674, "text": "Now one sentence goes in, in three languages: your bill is due on Friday."}, {"t": 5.924, "d": 4.72, "text": "On an older tokenizer, English needs 7 tokens, and Bengali needs 35."}, {"t": 11.394, "d": 4.085, "text": "Most of the old texts were English, so other languages got only small pieces."}], "rule": ["warn", "The trap", "The same meaning can cost several times more in another language."]}, {"dur": 18.725, "beats": [{"t": 0.5, "d": 4.952, "text": "Alice takes one real ticket in each language, and she sends them to her own model."}, {"t": 6.202, "d": 6.117, "text": "The reply also has the usage: 152 tokens went in for the English ticket, and 42 came out."}, {"t": 13.069, "d": 4.356, "text": "The Bengali ticket has fewer words, but it needs 254 tokens."}], "rule": ["next", "Rule", "Compare token counts only when they come from the same tool."]}, {"dur": 16.804, "beats": [{"t": 0.5, "d": 5.053, "text": "An average ticket sends 219 tokens in, and gets 52 tokens out."}, {"t": 6.303, "d": 4.896, "text": "At our example prices, one million clicks cost $479."}, {"t": 11.949, "d": 3.555, "text": "Her first guess came from the words, and it was only $100."}], "rule": ["insight", "Key idea", "The tokens out are one fifth of the count, but more than half of the cost."]}, {"dur": 15.194, "beats": [{"t": 0.5, "d": 3.925, "text": "For a rough idea in English, Alice divides the characters by four."}, {"t": 5.175, "d": 4.387, "text": "To fit a limit, her code counts with a tokenizer library, with no call."}, {"t": 10.312, "d": 3.582, "text": "For a budget, she reads the usage in a real reply of her model."}], "rule": ["next", "Rule", "The more money it is, the more real your count must be."]}, {"dur": 16.068, "beats": [{"t": 0.5, "d": 3.378, "text": "Later, the team changes to a new model with the same price."}, {"t": 4.628, "d": 4.406, "text": "But its tokenizer makes more tokens from the same ticket, so the bill goes up."}, {"t": 9.784, "d": 4.984, "text": "Alice sees it at once, because the app writes the usage of each reply into a log."}], "rule": ["tip", "Do this", "Count again after each change of the model, in each language."]}]} };
  window.LESSON_STAGE = keep;
})();
