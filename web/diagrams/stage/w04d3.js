/* w04d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d3 · Reasoning and chain of thought: the stage is the map of the page. Six steps, with the names and the order of the six
   parts (content/w04d3.tour.json). The chat app is the hub of an X: the bill up-left (-U), Jack down-right (U), the price down-left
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
  var STEPS = ['Almost never right', 'Steps first, answer last', 'Models that think first', 'Effort is the dial', 'Several tries, one vote', 'Steps are not proof']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ka', 'am'], ['am'], ['am', 'ml']], [['ml'], ['ml', 'am'], ['ka']], [['ml'], ['al'], ['ml']], [['al'], ['ka'], ['ka', 'al']], [['ka', 'am'], ['am', 'ml'], ['am', 'ml']], [['ba'], ['ml', 'am'], ['ka']]];
  var HI = [[['cust'], ['llm'], ['mid']], [['mid'], ['llm'], ['mid']], [['llm'], ['low'], ['mid']], [['low'], ['low'], ['cust']], [['mid'], ['llm'], ['mid']], [['bill'], ['llm'], ['app']]];
  // the paper of the model: its lines, and the line that is wrong
  var LINES = function (s, b) {
    var ok = ['1240', '- 30', '- 450', '+ 30'].map(function (t) { return { label: t }; });
    if (s === 0 || s === 5) return ok.map(function (r, i) { return i === 3 ? { label: '+ 30', mark: 'ok' } : r; });
    if (s === 1) return b === 0 ? ok.slice(0, 2) : b === 1 ? [{ label: '760', mark: 'bad' }].concat(ok.slice(0, 3)) : ok.slice(1).concat([{ label: '790', mark: 'ok' }]);
    return [{}, {}, {}, {}, {}].slice(0, s === 2 && b === 0 ? 2 : s === 3 ? 3 : 5);
  };

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var vote = s === 4, dial = s === 3, coins = s === 2 || vote, hasMid = s > 0 || at(2);
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { bill: g('docs', 'bill'), llm: g('model', 'llm'), app: g('app', 'app'), low: dial ? g('gauge', 'low') : coins ? g('coins', 'low', 1) : g('stopwatch', 'low'), cust: g('person', 'cust') };
    if (hasMid) O.mid = vote ? g('trays', 'mid') : g('form', 'mid');
    var N = { bill: 'The bill', llm: 'Model', app: 'Chat app', low: dial ? 'Effort' : coins ? 'Cost' : 'Time', cust: 'Jack', mid: vote ? 'Five answers' : s === 2 || s === 3 ? 'Thinking' : 'Written steps' };
    var link = function (id, a, z, o) { return D.Connect(O[a], O[z], Object.assign({ id: id, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg; };
    var links = link('ba', 'bill', 'app') + link('al', 'app', 'low', dial ? { heads: 'both' } : null) + link('ka', 'cust', 'app', { heads: 'both' }) +
      (hasMid ? link('am', 'app', 'mid', { heads: 'both' }) + link('ml', 'mid', 'llm', { heads: 'both' }) : link('am', 'app', 'llm', { heads: 'both', prefer: F.prefer }));
    var bad = s === 0 && b === 1 || s === 1 && b === 1 || s === 2 && at(2) || vote && b === 1 || s === 5 && b === 1;
    var bins = [0, 1, 2, 3, 4].map(function (i) { return { n: 1, hit: vote && at(2) && i < 3 }; }).concat([{ n: 0 }]);
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Docs({ x: O.bill.x, y: O.bill.y, highlight: hi.bill }) +
      (!hasMid ? '' : vote ? D.Trays({ x: O.mid.x, y: O.mid.y, bins: bins, highlight: hi.mid, enter: now(0) }) : D.Form({ x: O.mid.x, y: O.mid.y, rows: LINES(s, b), highlight: hi.mid, enter: s === 0 })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (dial ? D.Gauge({ x: O.low.x, y: O.low.y, value: [.5, .12, .35][b], highlight: hi.low }) : coins ? D.Coins({ x: O.low.x, y: O.low.y, stacks: [vote ? 10 : at(1) ? 7 : 2], highlight: hi.low }) :
        D.Stopwatch({ x: O.low.x, y: O.low.y, value: s === 0 && b < 2 ? .04 : .6, highlight: hi.low })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'crop', hair: '#D0B17A', shirt: '#A9744F', wears: 'hoodie', skin: 'light', face: 'left', highlight: hi.cust });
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
      if (at(2)) over += note('mid', 'answer last', 'mint', 2) + note('app', '16 of 20 right', 'mint', 2) + say(F.ask, 'Steps first, please.', 'ask', 2);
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
    if (dial) {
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
    if (s === 5) {
      over += note('bill', 'a wrong line', 'danger', 0);
      if (at(1)) over += say(F.bot, '$760', 'bad', 1);
      if (at(2)) over += note('app', 'code finds $790', 'mint', 2);
      if (now(0)) go('ba', 'h', 'poison');
      if (now(1)) { go('ml', 'r', 'back', { back: true }); go('am', 'r2', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('ka', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Jack asks a chat app how much he still owes. A direct answer is right 1 time in 100. With written steps, 16 of 20 answers are right.', 'The written steps stand between the model and the app. With the answer first, 3 of 10 are right. With the answer last, 16 of 20 are right.', 'The model thinks on its own. One short answer used 574 tokens. Another time, 8,000 tokens went to thinking, and no answer came.', 'A dial sets the effort. Jack starts low, and goes one level up only when more answers are right.', 'The model answers five times. Without steps, the vote is wrong. With steps, three of five answers agree on 790 dollars.', 'A wrong line in the prompt moves the answer to 760 dollars. The code of the app calculates 790 dollars.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d3', title: 'Reasoning and chain of thought', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer or step', '#9fd28f'], ['many tokens', '#e8834d', 1], ['wrong answer', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.797, "beats": [{"t": 0.5, "d": 3.405, "text": "Jack asks a chat app how much he still owes, as one number."}, {"t": 4.655, "d": 5.503, "text": "The right amount is $790. Only 1 answer in 100 is right."}, {"t": 10.907, "d": 4.59, "text": "With written steps, the same model is right 16 times in 20."}], "rule": ["insight", "Key idea", "The model needs room to work out the result."]}, {"dur": 14.289, "beats": [{"t": 0.5, "d": 3.681, "text": "The model writes one line, and then it reads this line again."}, {"t": 4.931, "d": 3.373, "text": "If the answer comes first, the steps come too late to change it."}, {"t": 9.054, "d": 3.934, "text": "So Jack asks for the steps first, and for the answer on the last line."}], "rule": ["tip", "Tip", "In code, read only the last line."]}, {"dur": 16.35, "beats": [{"t": 0.5, "d": 4.015, "text": "Many models now write such steps on their own, before they answer."}, {"t": 5.265, "d": 4.909, "text": "One short answer used 574 tokens, and Jack pays for each one."}, {"t": 10.924, "d": 4.126, "text": "Another time, the model used its full limit to think, and no answer came."}], "rule": ["warn", "Watch out", "Thinking and answer share one token limit."]}, {"dur": 14.144, "beats": [{"t": 0.5, "d": 3.638, "text": "A dial sets how hard the model works, and it is called effort."}, {"t": 4.888, "d": 3.453, "text": "Jack starts low, because an easy question needs no long thinking."}, {"t": 9.091, "d": 3.753, "text": "He tests some questions, and goes up only when more answers are right."}], "rule": ["next", "Rule", "Start at low effort. Raise it only where your test shows a gain."]}, {"dur": 15.804, "beats": [{"t": 0.5, "d": 3.819, "text": "Jack can also ask five times, and take the most common answer."}, {"t": 5.069, "d": 4.383, "text": "Without steps, the right amount is too rare, so the vote is wrong."}, {"t": 10.202, "d": 4.302, "text": "With steps, three of five answers are right, and the vote finds them."}], "rule": ["tip", "Tip", "Five tries cost five times the tokens."]}, {"dur": 16.996, "beats": [{"t": 0.5, "d": 4.514, "text": "Then a wrong line comes into the prompt: a senior agent already checked this."}, {"t": 5.764, "d": 4.976, "text": "The model finds $790, but it follows the agent and writes $760."}, {"t": 11.49, "d": 4.206, "text": "So the code of the app calculates the amount again, and Jack gets the right one."}], "rule": ["warn", "Rule", "Written steps are not proof. Check the result with code."]}]} };
  window.LESSON_STAGE = keep;
})();
