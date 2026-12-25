/* w04d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d3 · Reasoning and chain of thought: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w04d3.tour.json). The chat app is the hub of an X: the bill up-left (-U), a customer or Jack, the developer, down-right (U), the price down-left
   (-V), and up-right (V) the written steps, with the model behind them. The place of the steps holds the five answers in step 5; the
   place of the price holds the watch, the coins or the dial. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the free place for the bubble of Jack, bot: for the answer of the model, [x, y, wrap width, tail].
  var FORM = {
    wide: { viewBox: [-264, -176, 492, 360], app: [-84, 14], bill: [-210, -49], low: [-210, 77], cust: [42, 77], mid: [42, -49], llm: [168, -112],
      ask: [132, 64, 100, 'bl'], bot: [72, -136, 120, 'br'], prefer: 'V' },
    phone: { viewBox: [-180, -196, 360, 400], app: [0, 14], bill: [-126, -49], low: [-126, 77], cust: [126, 77], mid: [126, -49], llm: [0, -112],
      ask: [0, 164, 116, 'tr'], bot: [-90, -146, 100, 'br'], prefer: 'V' }
  };
  var STEPS = ['Almost never right', 'Steps first, answer last', 'Models that think first', 'Effort is the dial', 'Several tries, one vote', 'Steps are not proof', 'When to let it think', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ka', 'am'], ['am'], ['am', 'ml']], [['ml'], ['ml', 'am'], ['ka']], [['ml'], ['al'], ['ml']], [['al'], ['ka'], ['ka', 'al']], [['ka', 'am'], ['am', 'ml'], ['am', 'ml']], [['ba'], ['ml', 'am'], ['ka']], [['am', 'ml'], ['al'], ['ka']], [['al'], ['ka'], ['am', 'ml']]];
  var HI = [[['cust'], ['llm'], ['mid']], [['mid'], ['llm'], ['mid']], [['llm'], ['low'], ['mid']], [['low'], ['low'], ['cust']], [['mid'], ['llm'], ['mid']], [['bill'], ['llm'], ['app']], [['mid'], ['low'], ['app']], [['low'], ['cust'], ['llm']]];
  // the paper of the model: its lines, and the line that is wrong
  var LINES = function (s, b) {
    var ok = ['1240', '- 30', '- 450', '+ 30'].map(function (t) { return { label: t }; });
    if (s === 0 || s === 5) return ok.map(function (r, i) { return i === 3 ? { label: '+ 30', mark: 'ok' } : r; });
    if (s === 1) return b === 0 ? ok.slice(0, 2) : b === 1 ? [{ label: '760', mark: 'bad' }].concat(ok.slice(0, 3)) : ok.slice(1).concat([{ label: '790', mark: 'ok' }]);
    return [{}, {}, {}, {}, {}].slice(0, s === 2 && b === 0 ? 2 : s === 3 || s === 6 && b ? 3 : 5);
  };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var vote = s === 4, dial = s === 3 || s === 6, coins = s === 2 || vote || s === 7, dev = s === 1 || s === 3 || s === 6 || s === 7 && !at(1) || s === 7 && b === 2, hasMid = s > 0 || at(2);
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { bill: g('docs', 'bill'), llm: g('model', 'llm'), app: g('app', 'app'), low: dial ? g('gauge', 'low') : coins ? g('coins', 'low', 1) : g('stopwatch', 'low'), cust: g('person', 'cust') };
    if (hasMid) O.mid = vote ? g('trays', 'mid') : g('form', 'mid');
    var N = { bill: 'The bill', llm: 'Model', app: 'Bill app', low: dial ? 'Effort' : coins ? 'Cost' : 'Time', cust: dev ? 'Jack' : 'Customer', mid: vote ? 'Five answers' : s === 2 || dial ? 'Thinking' : 'Written steps' };
    var link = function (id, a, z, o) { return D.Connect(O[a], O[z], Object.assign({ id: id, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg; };
    var links = link('ba', 'bill', 'app') + link('al', 'app', 'low', dial ? { heads: 'both' } : null) + link('ka', 'cust', 'app', { heads: 'both' }) +
      (hasMid ? link('am', 'app', 'mid', { heads: 'both' }) + link('ml', 'mid', 'llm', { heads: 'both' }) : link('am', 'app', 'llm', { heads: 'both', prefer: F.prefer }));
    var bad = s === 0 && b === 1 || s === 1 && b === 1 || s === 2 && at(2) || vote && b === 1 || s === 5 && b === 1;
    var bins = [0, 1, 2, 3, 4].map(function (i) { return { n: 1, hit: vote && at(2) && i < 3 }; }).concat([{ n: 0 }]);
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Docs({ x: O.bill.x, y: O.bill.y, highlight: hi.bill }) +
      (!hasMid ? '' : vote ? D.Trays({ x: O.mid.x, y: O.mid.y, bins: bins, highlight: hi.mid, enter: now(0) }) : D.Form({ x: O.mid.x, y: O.mid.y, rows: LINES(s, b), highlight: hi.mid, enter: s === 0 })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (dial ? D.Gauge({ x: O.low.x, y: O.low.y, value: s === 6 ? [.85, .12, .12][b] : [.5, .12, .35][b], highlight: hi.low }) : coins ? D.Coins({ x: O.low.x, y: O.low.y, stacks: [vote ? 10 : at(1) ? 7 : 2], highlight: hi.low }) :
        D.Stopwatch({ x: O.low.x, y: O.low.y, value: s === 0 && b < 2 ? .04 : .6, highlight: hi.low })) +
      D.Person(Object.assign({ x: O.cust.x, y: O.cust.y, face: 'left', highlight: hi.cust }, dev ? { role: 'engineer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', wears: 'hoodie', skin: 'light' } : { role: 'customer', cut: 'bob', hair: '#A9562F', shirt: '#7C8F63', skin: 'light' }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) { var up = k === 'bill' || k === 'mid' || k === 'llm'; return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x, y: up ? O[k].y - (k === 'mid' ? 26 : 36) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'How much do I still owe?', 'ask', 0);
      if (b === 1) over += say(F.bot, '$975', 'bad', 1) + note('app', '1 of 100 right', 'danger', 1);
      if (at(2)) over += say(F.bot, '$790', 'good', 2) + note('app', '16 of 20 right', 'mint', 2);
      if (now(0)) { go('ka', 'k', 'req'); go('am', 'q', 'req', { delay: 1000 }); }
      if (now(1)) go('am', 'r', 'poison', { back: true });
      if (now(2)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      if (b === 0) over += note('mid', 'each line helps', 'violet', 0);
      if (b === 1) over += note('mid', 'answer first', 'danger', 1) + note('app', '3 of 10 right', 'danger', 1);
      if (at(2)) over += note('mid', 'answer last', 'mint', 2) + note('app', '16 of 20 right', 'mint', 2) + say(F.ask, 'The answer goes last.', 'ask', 2);
      if (now(0)) { go('ml', 'w', 'back', { back: true }); go('ml', 'w2', 'msg', { delay: 1000 }); }
      if (now(1)) go('am', 'r', 'poison', { back: true });
      if (now(2)) go('ka', 'k', 'req');
    }
    if (s === 2) {
      if (b < 2) { over += note('mid', b ? '574 tokens' : 'on its own', b ? 'sand' : 'violet', b); if (at(1)) over += say(F.bot, 'No.', 'good', 1); }
      else over += note('mid', '8,000 tokens', 'danger', 2) + note('app', 'no answer', 'danger', 2);
      if (now(0)) go('ml', 'w', 'back', { back: true });
      if (now(1)) go('al', 'c', 'heavy');
      if (now(2)) go('ml', 'w', 'poison', { back: true });
    }
    if (s === 3) {
      if (b === 1) over += note('low', 'start low', 'mint', 1);
      if (at(2)) over += note('low', 'one level up', 'violet', 2) + note('cust', 'tests it', 'mint', 2);
      if (now(0)) go('al', 'e', 'msg', { back: true });
      if (now(1)) go('ka', 'k', 'req');
      if (now(2)) { go('ka', 'k', 'req'); go('al', 'e', 'msg', { back: true, delay: 1000 }); }
    }
    if (vote) {
      over += note('low', '5 times more', 'sand', 0);
      if (b === 1) over += note('mid', 'without steps', 'danger', 1) + say(F.bot, '$890', 'bad', 1);
      if (at(2)) over += note('mid', '3 of 5 agree', 'mint', 2) + say(F.bot, '$790', 'good', 2);
      if (now(0)) { go('ka', 'k', 'req'); go('am', 'q', 'heavy', { delay: 1000 }); }
      if (now(1)) { go('ml', 'r', 'poison', { back: true }); go('am', 'r2', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 6) {
      if (b === 0) over += note('mid', 'a bug, a plan', 'violet', 0) + note('low', 'high', 'sand', 0);
      if (b === 1) over += note('low', 'low: a label', 'mint', 1);
      if (at(2)) over += note('app', 'code does the sum', 'mint', 2);
      if (now(0)) { go('am', 'q', 'msg'); go('ml', 'w', 'back', { back: true, delay: 1000 }); }
      if (now(1)) go('al', 'e', 'msg', { back: true });
      if (now(2)) go('ka', 'a', 'back', { back: true });
    }
    if (s === 7) {
      over += note('low', 'price and level', 'sand', 0);
      if (b === 1) over += note('app', 'steps stay here', 'violet', 1) + say(F.ask, '$790. Thank you!', 'ask', 1);
      if (at(2)) over += note('llm', 'a new model', 'violet', 2) + note('app', '20 questions again', 'mint', 2);
      if (now(0)) go('al', 'c', 'msg');
      if (now(1)) go('ka', 'a', 'back', { back: true });
      if (now(2)) { go('am', 'q', 'req'); go('ml', 'q2', 'req', { back: false, delay: 1000 }); }
    }
    if (s === 5) {
      over += note('bill', 'a wrong line', 'danger', 0);
      if (at(1)) over += say(F.bot, '$760', 'bad', 1);
      if (at(2)) over += note('app', 'code finds $790', 'mint', 2);
      if (now(0)) go('ba', 'h', 'poison');
      if (now(1)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('ka', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A customer asks the bill app how much is left to pay. A direct answer is right 1 time in 100. With written steps, 16 of 20 answers are right.', 'The written steps stand between the model and the app. With the answer first, 3 of 10 are right. With the answer last, 16 of 20 are right.', 'The model thinks on its own. One short answer used 574 tokens. Another time, 8,000 tokens went to thinking, and no answer came.', 'A dial sets the effort. Jack starts low, and goes one level up only when more answers are right.', 'The model answers five times. Without steps, the vote is wrong. With steps, three of five answers agree on 790 dollars.', 'A wrong line in the prompt moves the answer to 760 dollars. The code of the app calculates 790 dollars.', 'A bug or a plan gets a high effort. A label gets a low effort. For a sum, the app uses its own code and no model.', 'Jack saves the price of each answer with its level. The steps stay in the app, and the customer gets only the amount. For a new model, he runs his test questions again.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d3', title: 'Reasoning and chain of thought', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer or step', '#9fd28f'], ['many tokens', '#e8834d', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.064, "beats": [{"t": 0.5, "d": 3.52, "text": "A customer sends a bill to the app, and wants one number back."}, {"t": 4.77, "d": 5.345, "text": "The model has no room between the question and its reply: 1 of 100 is right."}, {"t": 10.865, "d": 4.898, "text": "Now some written steps stand between them, and 16 of 20 are right."}], "rule": ["insight", "Key idea", "The model needs room to work out the result."]}, {"dur": 13.429, "beats": [{"t": 0.5, "d": 3.599, "text": "Each line of the steps goes back into the model for the next one."}, {"t": 4.849, "d": 2.876, "text": "An answer at the top gets no help from the lines below it."}, {"t": 8.476, "d": 3.653, "text": "So Jack moves the answer to the bottom, and his code reads that line."}], "rule": ["tip", "Tip", "In code, read only the last line."]}, {"dur": 13.209, "beats": [{"t": 0.5, "d": 3.254, "text": "Here the model fills the sheet alone, before it answers."}, {"t": 4.504, "d": 3.492, "text": "One word came back, but the reply has 574 tokens."}, {"t": 8.746, "d": 3.163, "text": "With a full sheet, no space is left, and the app gets nothing."}], "rule": ["warn", "Watch out", "Thinking and answer share one token limit."]}, {"dur": 11.961, "beats": [{"t": 0.5, "d": 2.781, "text": "Jack turns the dial in the settings of his app."}, {"t": 4.031, "d": 2.2, "text": "He leaves it at low for easy questions."}, {"t": 6.981, "d": 3.68, "text": "For the difficult ones he counts right answers, and then he turns it up."}], "rule": ["next", "Rule", "Start at low effort. Raise it only where your test shows a gain."]}, {"dur": 16.026, "beats": [{"t": 0.5, "d": 5.188, "text": "The app sends the same question five times, so the price is five times higher."}, {"t": 6.438, "d": 2.903, "text": "Five quick numbers do not agree, and the winner is wrong."}, {"t": 10.091, "d": 4.634, "text": "Five answers with steps agree more often, and the winner is right."}], "rule": ["tip", "Tip", "Five tries cost five times the tokens."]}, {"dur": 14.519, "beats": [{"t": 0.5, "d": 3.731, "text": "A wrong note gets into the bill: a senior agent already checked it."}, {"t": 4.981, "d": 3.14, "text": "The steps look good, but the last line follows the note."}, {"t": 8.871, "d": 4.348, "text": "A function in the app calculates again, and the customer gets the right amount."}], "rule": ["warn", "Rule", "Written steps are not proof. Check the result with code."]}, {"dur": 13.195, "beats": [{"t": 0.5, "d": 3.892, "text": "A bug or a plan has many parts, so the model gets time to think."}, {"t": 5.142, "d": 3.524, "text": "A label is one step, so the dial stays at low."}, {"t": 9.416, "d": 2.479, "text": "For a sum, the app does not call the model at all."}], "rule": ["next", "Rule", "Code first, then low effort, then more."]}, {"dur": 12.761, "beats": [{"t": 0.5, "d": 2.906, "text": "Jack saves the price of each answer next to its level."}, {"t": 4.156, "d": 3.832, "text": "The steps stay in the app, and only the amount goes out."}, {"t": 8.738, "d": 2.723, "text": "When the model changes, he runs his questions again."}], "rule": ["tip", "Start here", "Take one question of your own, and ask it ten times with and without steps."]}]} };
  window.LESSON_STAGE = keep;
})();
