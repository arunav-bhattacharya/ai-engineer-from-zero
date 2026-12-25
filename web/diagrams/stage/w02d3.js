/* w02d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d3 · Context window: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w02d3.tour.json). One V line: a person (the customer, or Grace, the developer) -(V)-> the app -(V)-> the context window (a Budget tray) -(V)-> the model.
   The notes of the case, the saved chat, a build log or a database field stand on the U line of the app. One cell of the tray is 512 tokens on the wide form
   (8 cells = 4,096) and 683 on the phone (6 cells); the question is drawn larger than its share, or nobody sees it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: [left edge, y, wrap width, tail]; bot: [right edge, ...]; win: the name of the tray; its note stands 23 lower
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352], cap: 8, cust: [-224, 39], app: [-140, -3], win: [14, -80], llm: [168, -157], side: [-28, 53],
      ask: [-242, -66, 130, 'bl'], bot: [116, -178, 200, 'br'], name: [92, -20] },
    phone: { viewBox: [-176, -206, 360, 400], cap: 6, cust: [-124, 70], app: [-26, 21], win: [86, -35], llm: [-40, -98], side: [72, 70],
      ask: [-160, -14, 92, 'bl'], bot: [10, -164, 170, 'br'], name: [102, 15] }
  };
  var STEPS = ['A wrong date, no error', 'One window for everything', 'A cut with no error', 'A chat sends everything again', 'The window of your assistant', 'A big window, read poorly', 'Find the cut, plan the call', 'Less text, or a bigger window?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 4, 3];
  var HOT = [[['ca'], ['sa', 'aw'], ['wm', 'aw', 'ca']], [[], ['aw'], ['sa', 'aw']], [['aw'], ['wm'], ['aw']], [['ca'], ['sa', 'aw'], ['aw']], [['ca', 'aw'], ['sa', 'aw'], ['sa', 'aw']], [['sa', 'aw'], ['wm'], ['aw']], [['aw'], ['aw'], ['sa', 'aw'], ['wm', 'aw', 'ca']], [['sa', 'aw'], ['sa', 'aw'], ['sa', 'aw']]];
  var HI = [[['cust'], ['side'], ['llm']], [['win'], ['win'], ['win']], [['win'], ['win'], ['app']], [['cust'], ['side'], ['win']], [['win'], ['side', 'win'], ['win']], [['win'], ['llm'], ['app']], [['app'], ['win'], ['side'], ['cust']], [['side'], ['win'], ['side']]];
  // what the window holds, front to back, in tokens / 512
  var part = function (n, mat, o) { return Object.assign({ n: n, mat: mat }, o || {}); }, sys = part(1.2, 'blue'), Q = part(.5, 'yellow'), reply = part(1, 'green'), gap = function (n) { return { n: n, empty: true }; }, notes = function (n, o) { return part(n * .88, 'purple', o); };
  var CUT = [part(3.4, 'purple', { dim: true }), notes(4), Q];
  var PARTS = [[[Q], CUT, CUT], [[], [sys, Q, gap(5.3), reply], [sys, notes(12), Q, reply]], [CUT, CUT, CUT],
    [[Q], [sys, part(3, 'purple'), Q], [sys, part(10.9, 'purple'), Q]], [[part(.8, 'blue'), part(2.4, 'purple'), Q], [part(.8, 'blue'), part(2.4, 'purple'), part(4, 'orange'), Q], [part(.8, 'blue'), part(2.4, 'purple'), part(.4, 'orange'), Q]],
    [[sys, part(5.6, 'purple'), Q], [sys, part(2.6, 'purple'), part(.8, 'orange'), part(2.2, 'purple'), Q], [sys, notes(1), Q]],
    [CUT, [gap(7), reply], [sys, Q, notes(5), gap(.8), reply], [sys, Q, notes(5), gap(.8), reply]],
    [[sys, Q, notes(5), gap(.8), reply], [part(.6, 'blue'), part(.3, 'yellow'), part(5.3, 'purple'), gap(1.1), part(.5, 'green')], [sys, Q, part(.4, 'purple'), gap(4.8), reply]]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); }, chat = s === 3, dev = s === 4, plan = s === 6, pick = s === 7, field = pick && at(2), cust = s === 0 || chat;
    var O = { cust: g('person', 'cust'), app: g('app', 'app'), llm: g('model', 'llm'), side: field ? G.server(F.side[0], F.side[1], 40) : g(chat ? 'ledger' : 'docs', 'side') }, win = g('budget', 'win', F.cap);
    var N = { cust: cust ? 'Customer' : 'Grace', app: dev ? 'Coding assistant' : 'Support app', llm: 'Model', side: chat ? 'Saved chat' : dev ? 'Build log' : field ? 'Database' : '12 case notes' };
    var link = function (id, a, z, heads) { return D.Connect(a, z, { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ca', O.cust, O.app) + link('aw', O.app, win) + link('wm', win, O.llm) + link('sa', O.side, O.app, chat ? 'both' : 'end');
    var scale = F.cap / 8, parts = PARTS[s][b].map(function (p) { return Object.assign({}, p, { n: p.n * scale }); }), wrong = s === 0 && at(2);
    var ents = D.App({ x: O.app.x, y: O.app.y, mat: dev ? 'green' : 'blue', highlight: hi.app }) + D.Budget({ x: win.x, y: win.y, cap: F.cap, parts: parts, highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: wrong ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (field ? D.Server({ x: O.side.x, y: O.side.y, units: 2, mat: 'blue', highlight: hi.side }) : chat ? D.Ledger({ x: O.side.x, y: O.side.y, rows: [2, 5, 12][b], highlight: hi.side }) : D.Docs({ x: O.side.x, y: O.side.y, count: dev ? 0 : 12, highlight: hi.side })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: cust ? 'short' : 'long', hair: cust ? '#8C9099' : '#241D1B', shirt: cust ? '#5E9698' : '#B0757C', skin: cust ? 'light' : 'dark', face: 'right', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('') +
      P({ x: F.name[0], y: F.name[1], text: s === 5 || pick && b === 1 ? 'Bigger window' : 'Context window', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [], wide = function (text, max) { return Math.min(max, D.measure(text) * 1.04 * 11.5 * .9 / 10.5) + 26; };
    var say = function (where, text, tone, k) { var w = wide(text, where[2]); return S({ x: where[0] + (where[3] === 'br' ? -w / 2 : w / 2), y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) { var o = k === 'win' ? { x: F.name[0], y: F.name[1] } : { x: O[k].x, y: G.under(O[k]) }; return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: o.x, y: o.y + 23, text: text, tone: tone }) + '</g>'; };   // under the name of its object
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'When does my refund come?', 'ask', 0);
      if (at(1)) over += note('side', 'note 3: June 12', 'violet', 1);
      if (at(2)) over += say(F.bot, 'In 7 to 10 business days.', 'bad', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1000 }); }
      if (now(2)) { go('wm', 'a', 'back', { back: true }); go('aw', 'a2', 'back', { back: true, delay: 1000 }); go('ca', 'a3', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 1) {
      over += note('win', ['4,096 tokens', 'room for the answer', '6,580 do not fit'][b], ['sand', 'mint', 'danger'][b], b);
      if (now(1)) go('aw', 'q', 'req');
      if (now(2)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1000 }); }
    }
    if (s === 2) {
      over += note('win', now(0) ? 'cut, no error' : 'only 4 notes stay', 'danger', now(0) ? 0 : 1);
      if (at(1)) over += note('side', 'note 3 is gone', 'danger', 1);
      if (at(2)) over += note('app', 'sent 12, read 4', 'mint', 2);
      if (now(0)) go('aw', 'd', 'heavy');
      if (now(1)) go('wm', 'd', 'msg');
      if (now(2)) go('aw', 'c', 'back', { back: true });
    }
    if (chat) {
      over += say(F.ask, 'And what about the fee?', 'ask', 0);
      if (at(1)) over += note('side', 'sent again', 'violet', 1);
      if (at(2)) over += note('win', 'question 20: 6,450', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'heavy', { delay: 1000 }); }
      if (now(2)) go('aw', 'd', 'heavy');
    }
    if (dev) {
      over += note('win', ['rules, files, chat', 'almost full', 'room again'][b], ['sand', 'danger', 'mint'][b], b);
      if (at(1)) over += note('side', at(2) ? 'only a few lines' : '96,000 tokens', at(2) ? 'mint' : 'danger', at(2) ? 2 : 1);
      if (now(0)) { go('ca', 'q', 'req'); go('aw', 'd2', 'msg', { delay: 1000 }); }
      if (at(1)) { go('sa', 'd', now(1) ? 'heavy' : 'msg'); go('aw', 'd2', now(1) ? 'heavy' : 'msg', { delay: 1000 }); }
    }
    if (pick) {
      over += (phone && field ? '' : note('win', ['only a part', 'all of the text', 'one sure fact'][b], ['mint', 'violet', 'mint'][b], b)) + note('side', ['the best 5', 'all 12', 'date: June 12'][b], 'violet', b);
      go('sa', 'd', now(1) ? 'heavy' : 'msg'); go('aw', 'd2', now(1) ? 'heavy' : 'msg', { delay: 1000 });
    }
    if (s === 5) {
      over += note('win', ['room for all of it', '300 beat 113,000', 'only the right text'][b], ['sand', 'danger', 'mint'][b], b);
      if (now(0)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1000 }); }
      if (now(1)) go('wm', 'd', 'heavy');
      if (now(2)) go('aw', 'd', 'msg');
    }
    if (plan) {
      over += note('win', now(0) ? 'text was cut' : now(1) ? '500 for the answer' : 'all of it fits', now(0) ? 'danger' : 'mint', Math.min(b, 2));
      over += (now(0) ? note('app', 'sent 6,080, read 2,051', 'danger', 0) : '');
      if (at(2)) over += note('side', 'the best 5', 'violet', 2);
      if (at(3)) over += say(F.ask, 'When does the refund come?', 'ask', 3) + say(F.bot, '84 dollars, by June 12.', 'good', 3);
      if (now(0)) go('aw', 'c', 'back', { back: true });
      if (now(2)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1000 }); }
      if (now(3)) { go('wm', 'a', 'back', { back: true }); go('aw', 'a2', 'back', { back: true, delay: 1000 }); go('ca', 'a3', 'back', { back: true, delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The customer asks when the refund comes. Note 3 of 12 says June 12, but the answer says seven to ten business days.',
        'A tray with a hard end is the context window of 4,096 tokens. The instructions, the question, the answer and 12 notes need 6,580 tokens, so a part falls over the end.',
        'The server cuts the first notes with no error. Only four notes stay, and the app sent far more tokens than the model read.',
        'The app sends the saved chat again with each question. Question 20 sends 6,450 tokens, more than the window holds.',
        'Grace works with a coding assistant. A pasted build log fills most of its window. With only a few lines of the log, there is room again.',
        'A bigger window holds everything, but 300 tokens of the right text beat 113,000 tokens of everything.',
        'The log shows 6,080 tokens sent and 2,051 read. Then the app keeps room for the answer, and adds the instructions, the question and the five best notes. The answer has the right date, June 12.',
        'Three choices: the five best notes for one date, a bigger window for a summary of all 12 notes, and a database field for a date that must always be right.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d3', title: 'Context window', level: 'Beginner',
    legend: [['instructions', '#a9c5e8', 1], ['notes or chat', '#cbbae6', 1], ['question', '#f6cd82', 1], ['room for the answer', '#b3d79f', 1], ['text that hurts', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.113, "beats": [{"t": 0.5, "d": 3.377, "text": "A customer asks the support app of Grace when the refund comes."}, {"t": 4.627, "d": 4.502, "text": "The app sends the 12 notes of the case, and note 3 has the date."}, {"t": 9.879, "d": 3.933, "text": "But the answer names another time, and the log shows no error."}], "rule": ["insight", "Key idea", "The model knows only the text that it gets in this call."]}, {"dur": 17.615, "beats": [{"t": 0.5, "d": 5.536, "text": "The model has one window for each call, and this one holds 4,096 tokens."}, {"t": 6.786, "d": 4.099, "text": "The instructions and the question go in, and the answer needs room there too."}, {"t": 11.635, "d": 4.68, "text": "With all 12 notes, the call needs 6,580 tokens, so it does not fit."}], "rule": ["insight", "Key idea", "The context window is one space for the input and the answer together."]}, {"dur": 15.59, "beats": [{"t": 0.5, "d": 3.923, "text": "The server now cuts the text until it fits, and it sends no error."}, {"t": 5.173, "d": 4.009, "text": "Only the last four notes stay, and note three is gone."}, {"t": 9.932, "d": 4.358, "text": "But the app can see the cut: it sent far more tokens than the model read."}], "rule": ["warn", "The trap", "A local model can cut your prompt with no error. Check the token count on every call."]}, {"dur": 19.181, "beats": [{"t": 0.5, "d": 4.604, "text": "Then the customer asks more questions, and the model remembers none of the old ones."}, {"t": 5.854, "d": 4.321, "text": "So the app saves the chat, and it sends all of it again each time."}, {"t": 10.925, "d": 6.956, "text": "In our example, the first question sends 560 tokens, and number 20 sends 6,450."}], "rule": ["warn", "Watch out", "The input grows on every turn, and so do the cost and the wait time."]}, {"dur": 15.203, "beats": [{"t": 0.5, "d": 4.988, "text": "Grace writes code with an assistant, and its window holds files, rules and the chat."}, {"t": 6.238, "d": 3.984, "text": "Then she pastes a full build log, and it takes most of the window."}, {"t": 10.973, "d": 2.93, "text": "With only the lines around the error, the window has room again."}], "rule": ["tip", "Tip", "Start an empty chat for a new task."]}, {"dur": 16.656, "beats": [{"t": 0.5, "d": 3.699, "text": "A bigger window can hold all the notes and the full chat."}, {"t": 4.949, "d": 5.536, "text": "But in one study, 300 tokens of the right text beat 113,000 of everything."}, {"t": 11.235, "d": 4.122, "text": "So the app must send less text, and it must be the right text."}], "rule": ["tip", "Tip", "One wrong text that looks right can hurt the answer. Leave it out."]}, {"dur": 20.434, "beats": [{"t": 0.5, "d": 3.798, "text": "Grace logs two numbers, and they show the cut: sent and read."}, {"t": 5.048, "d": 4.113, "text": "Now the app plans first, and it keeps 500 tokens free for the answer."}, {"t": 9.91, "d": 4.133, "text": "Then it adds the instructions, the question and the five best notes."}, {"t": 14.794, "d": 4.34, "text": "Note 3 is one of them, and the answer has the right date: June 12."}], "rule": ["next", "Rule", "Reserve the reply first, then fill the rest with the best text."]}, {"dur": 14.871, "beats": [{"t": 0.5, "d": 3.291, "text": "One date is enough here, so the app sends only a few notes."}, {"t": 4.541, "d": 4.49, "text": "A summary of the full case needs all 12 notes, so take a bigger window."}, {"t": 9.781, "d": 3.789, "text": "And a date that must always be right gets its own field in the database."}], "rule": ["next", "Rule", "First ask: is a part of the text enough?"]}]} };
  window.LESSON_STAGE = keep;
})();
