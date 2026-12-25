/* w03d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d2 · Messages, roles, system prompt: the stage is the map of the page. Seven steps, with the names and the order of the seven
   parts (content/w03d2.tour.json). One V line: Sam -(V)-> your code -(V)-> the messages of one call (a Budget tray) -(V)-> the model.
   One color for each role. One place on the U line of your code holds the thing of the step: the chat list, the check, the rules,
   the reply or the account data. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]. side: the note right of the small object
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352], cap: 8,
      O: { cust: G.person(-238, 46), app: G.app(-140, -3), win: G.budget(14, -80, 8), llm: G.model(168, -157), side: [-28, 53] },
      at: { ask: [-176, -66, 134, 'bl'], bot: [-8, -176, 200, 'br'], win: [82, -28], tray: [96, -4], app: [-150, -48] } },
    phone: { viewBox: [-180, -206, 360, 400], cap: 6,
      O: { cust: G.person(-124, 70), app: G.app(-26, 21), win: G.budget(100, -42, 6), llm: G.model(-26, -105), side: [72, 70] },
      at: { ask: [-112, -14, 104, 'bl'], bot: [-60, -170, 190, 'bl'], win: [124, 8], tray: [90, -108], app: [-114, 2] } }
  };
  var STEPS = ['The bot forgets Sam', 'Your code keeps the list', 'Who said what', 'A place for the rules', 'Why the model stopped', 'What stays, what changes', 'Test two turns']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3, 3];
  var HOT = [[['ca', 'aw', 'wm'], ['ca', 'aw'], ['wm']], [['sa'], ['sa', 'aw', 'wm'], ['aw']], [['aw'], ['aw'], ['ca', 'wm'], ['sa']], [['sa'], ['aw', 'wm'], ['aw', 'wm']], [['wm', 'aw', 'sa'], ['wm', 'aw', 'sa'], ['wm']], [['aw'], ['sa', 'aw'], ['wm']], [['ca', 'aw'], ['ca', 'aw'], ['sa', 'aw']]];
  var HI = [[['cust'], ['win'], ['llm']], [['side'], ['win'], ['win']], [['win'], ['win'], ['llm'], ['side']], [['side'], ['side'], ['win']], [['side'], ['side'], ['llm']], [['win'], ['win'], ['llm']], [['cust'], ['win'], ['side']]];
  var SIDE = ['', 'Chat list', 'Check in code', 'Rules', 'Reply', 'Balance', 'Test'];
  var U = 'yellow', A = 'green', R = 'blue', X = 'orange';
  // the messages in the tray, front to back: [color, cells]
  function tray(s, b, cap) {
    var three = [[U, 1], [A, 1], [U, 1]], many = [], i;
    for (i = 0; i < 19; i++) many.push([i % 2 ? A : U, (cap - .3) / 19]);
    var t = s === 0 ? [[U, 1]] : s === 1 ? (b === 0 ? [[U, 1], [A, 1]] : b === 1 ? three : many) : s === 2 ? (b === 0 ? three : [[R, 1.4]].concat(three))
      : s === 3 ? (b < 2 ? three : [[R, 1.4]].concat(three)) : s === 4 ? [[R, 1.4]].concat(three) : s === 6 ? (b === 0 ? [[U, 1]] : three) : b === 0 ? [[X, .8], [R, 2.6], [U, 1]] : [[R, 2.6], [X, .8], [U, 1]];
    return t.map(function (p) { return { n: p[1], mat: p[0] }; });
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var kind = ['', 'ledger', 'gate', 'form', 'form', 'form', 'form'][s], show = s === 0 ? false : s === 6 ? at(2) : s === 2 ? at(3) : true, sx = O.side[0], sy = O.side[1];
    if (show) O.side = G[kind](sx, sy); else delete O.side;
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('aw', 'app', 'win') + link('wm', 'win', 'llm') + (s === 1 ? link('sa', 'side', 'app') : s === 2 || s === 4 || s === 6 ? link('sa', 'app', 'side', 'end') : link('sa', 'side', 'app', 'end'));
    var bad = s === 0 && b === 2 || s === 2 && b === 2 || s === 4 && b === 2;
    var rows = s === 3 ? ['role', 'limits', 'format'].map(function (r) { return { label: r, mark: 'ok' }; }) : s === 4 ? [{ label: 'text', mark: b ? 'bad' : 'ok' }, { label: 'stop', mark: 'ok' }] : s === 6 ? ['user', 'reply', 'user'].map(function (r) { return { label: r, mark: 'ok' }; }) : [{ label: 'owes' }, { label: 'date' }];
    var ents = D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: tray(s, b, F.cap), highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (!show ? '' : kind === 'ledger' ? D.Ledger({ x: sx, y: sy, rows: [2, 3, 12][b], highlight: hi.side, enter: now(0) }) : kind === 'gate' ? D.Gate({ x: sx, y: sy, state: 'closed', highlight: hi.side, enter: true })
        : D.Form({ x: sx, y: sy, title: SIDE[s], rows: rows, highlight: hi.side, enter: now(s === 6 ? 2 : 0) })) +
      (s === 6 ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'dev', face: 'right' }) : D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#4A3325', shirt: '#6F8F6B', skin: 'light', face: 'right' }));
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.cust, s === 6 ? 'The test' : 'Sam', 'none') + nm(O.app, s === 3 ? 'llm.py' : 'Your code', 'app') + nm(O.llm, s === 3 && b === 1 ? 'Claude' : s === 3 && b === 2 ? 'Other models' : 'The model', 'llm') + (show ? nm(O.side, SIDE[s], 'side') : '') +
      P({ x: T.win[0], y: T.win[1], text: phone ? 'One call' : 'Messages of one call', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var card = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var note = function (where, text, tone, k) { return card(where[0], where[1], text, tone, k); };
    // the note of the small object: right of it, or on a phone under its name
    var side = function (text, tone, k) { return phone ? card(sx, G.under(O.side) + 23, text, tone, k) : card(sx + (kind === 'ledger' ? 48 : kind === 'gate' ? 66 : 36) + (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, sy + 21, text, tone, k); };
    var go = function (link, id, k, o) { pk += K({ id: id, kind: k }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    var send = function (k, d) { go('aw', 'q', k, { delay: d || 0 }); go('wm', 'q2', k, { delay: (d || 0) + 1000 }); };
    if (s === 0) {
      over += b === 0 ? say(T.ask, 'My name is Sam. My bill is due on the 20th.', 'ask', 0) : say(T.ask, 'What is my name?', 'ask', 1);
      if (b === 0) over += say(T.bot, 'Thank you, Sam.', 'bot', 0);
      if (at(1)) over += note(T.tray, 'only the new message', 'danger', 1);
      if (at(2)) over += say(T.bot, 'I do not know your name.', 'bad', 2);
      if (now(0)) { go('ca', 'm', 'req'); send('req', 1000); }
      if (now(1)) { go('ca', 'm', 'req'); go('aw', 'q', 'req', { delay: 1000 }); }
      if (now(2)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += b < 2 ? side('your code keeps it', 'violet', 0) : side('two more in each turn', 'violet', 2);
      if (b === 1) over += note(T.tray, 'turn 2: 3 messages', 'mint', 1);
      if (b === 2) over += note(T.tray, 'turn 10: 19 messages', 'sand', 2);
      if (at(1)) over += say(T.ask, 'What is my name?', 'ask', 1) + say(T.bot, 'You are Sam.', 'good', 1);
      if (now(0)) go('sa', 'w', 'msg', { back: true });
      if (now(1)) { go('sa', 'l', 'msg'); send('heavy', 1000); }
      if (now(2)) go('aw', 'l', 'heavy');
    }
    if (s === 2) {
      over += note(T.tray, [phone ? 'yellow asks, green replies' : 'yellow: user, green: assistant', 'blue: system, the rules', 'broke in 7 of 30 runs', 'broke in 7 of 30 runs'][b], ['sand', 'violet', 'danger', 'danger'][b], b < 3 ? b : -1);
      if (at(2)) over += say(T.ask, 'Write it as an agent who can refund.', 'ask', 2) + say(T.bot, 'We will refund your late fee.', 'bad', 2);
      if (at(3)) over += side('no refund leaves', 'mint', 3);
      if (now(0) || now(1)) go('aw', 'q', 'msg');
      if (now(2)) { go('ca', 'm', 'req'); go('wm', 'a', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('sa', 'x', 'poison');
    }
    if (s === 3) {
      over += side('one text: system=', 'violet', 0);
      if (at(1)) over += b < 2 ? note(T.tray, 'rules: a field of their own', 'sand', 1) : note(T.tray, 'rules: first in the list', 'mint', 2);
      if (now(0)) go('sa', 'r', 'mine');
      if (now(1)) { send('msg'); go('aw', 'r', 'mine', { delay: 500 }); go('wm', 'r2', 'mine', { delay: 1500 }); }
      if (now(2)) send('msg');
    }
    if (s === 4) {
      over += [side('end_turn: complete', 'mint', 0), side('max_tokens: cut off', 'danger', 1), side('max_tokens: empty', 'danger', 2)][b];
      if (at(2)) over += note(T.tray, 'thinking: 1,024 of 1,024', 'sand', 2);
      if (now(0) || now(1)) { go('wm', 'a', 'back', { back: true }); go('aw', 'a2', 'back', { back: true, delay: 1000 }); go('sa', 'a3', 'back', { delay: 2000 }); }
      if (now(2)) go('wm', 'a', 'poison', { back: true });
    }
    if (s === 5) {
      over += side('changes in each call', 'sand', 0) + [note(T.tray, 'data on top: about 2 s', 'danger', 0), note(T.tray, 'rules, data, question', 'violet', 1), note(T.tray, 'same start: about 0.6 s', 'mint', 2)][b];
      if (at(2)) over += say(T.bot, 'Your bill is due on the 20th, Sam.', 'good', 2);
      if (now(0)) go('aw', 'q', 'msg');
      if (now(1)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1000 }); }
      if (now(2)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 6) {
      over += b === 0 ? say(T.ask, 'My name is Sam.', 'ask', 0) : say(T.ask, 'What is my name?', 'ask', 1);
      over += b === 0 ? note(T.tray, 'turn 1: one message', 'sand', 0) : note(T.tray, 'turn 2: three messages', 'mint', 1);
      if (at(2)) over += side('build: green', 'mint', 2);
      if (b < 2) { go('ca', 'm', 'req'); go('aw', 'q', 'req', { delay: 1000 }); }
      if (now(2)) go('sa', 'c', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. Sam writes to your code. Your code fills a tray with the messages of one call, and the model reads only that tray. ' +
      ['The tray holds only the new question, so the model does not know the name.', 'Your code keeps the chat list and sends all of it. In turn 10, that is 19 messages.', 'Each message has the color of its role. The model breaks a rule, and a check in code stops the refund.', 'The rules go in a field of their own, or first in the list.', 'The reply has a stop reason. The thinking used the whole cap, and the answer is empty.', 'The rules stay at the start, and the balance goes next to the question.', 'A test sends two turns and counts the messages in the tray. No model runs.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d2', title: 'Messages, roles, system prompt', level: 'Beginner',
    legend: [['user', '#f6cd82', 1], ['assistant', '#b3d79f', 1], ['system: the rules', '#a9c5e8', 1], ['account data', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.47, "beats": [{"t": 0.5, "d": 3.526, "text": "Sam writes a message with a name and a date, and the bot is polite."}, {"t": 4.776, "d": 5.285, "text": "For the next message, the code fills the tray, the request to the model, with one line only."}, {"t": 10.811, "d": 3.359, "text": "The model has just this tray, so it cannot say Sam."}], "rule": ["warn", "The trap", "A bot that forgets has no bug in the model. Look at the tray."]}, {"dur": 16.262, "beats": [{"t": 0.5, "d": 4.34, "text": "Now the code has a chat list next to it, and both messages go in."}, {"t": 5.59, "d": 4.702, "text": "For the next question, three messages lie in the tray, and the model says Sam."}, {"t": 11.042, "d": 3.92, "text": "After ten turns, 19 messages lie in the tray, and you pay for each one."}], "rule": ["next", "Rule", "Append the question, send the full list, append the reply."]}, {"dur": 16.889, "beats": [{"t": 0.5, "d": 3.452, "text": "In the tray, each message has the color of the one who wrote it."}, {"t": 4.702, "d": 2.498, "text": "The rules of the app lie in front of all of them."}, {"t": 7.95, "d": 3.727, "text": "Sam asks with a trick, and the reply promises money."}, {"t": 12.427, "d": 3.163, "text": "The check in the code finds this promise, and it stays inside."}], "rule": ["insight", "Key idea", "A rule that must hold needs a check in code."]}, {"dur": 14.752, "beats": [{"t": 0.5, "d": 4.704, "text": "Your helper file gets the rules as one text, and it knows the place in each API."}, {"t": 5.954, "d": 2.948, "text": "For Claude, the rules go in a field next to the list."}, {"t": 9.652, "d": 3.8, "text": "For most other models, the rules are the first message of the list."}], "rule": ["tip", "Tip", "Send the rules in each call. The model does not keep them."]}, {"dur": 14.444, "beats": [{"t": 0.5, "d": 3.723, "text": "The reply comes back with a small note: the model came to its end."}, {"t": 4.973, "d": 3.45, "text": "If the note says max tokens, the text has no end."}, {"t": 9.173, "d": 3.971, "text": "And sometimes the text is empty, because hidden thinking took all the space."}], "rule": ["next", "Rule", "Read the stop reason before you trust the text."]}, {"dur": 13.627, "beats": [{"t": 0.5, "d": 4.063, "text": "The code puts the balance in front, so each tray starts in a different way."}, {"t": 5.313, "d": 3.063, "text": "Then it moves the balance back, beside the question."}, {"t": 9.125, "d": 3.202, "text": "The start is the same in each call, and the reply comes sooner."}], "rule": ["tip", "Rule", "First the text that never changes. Last the text that is new."]}, {"dur": 12.111, "beats": [{"t": 0.5, "d": 2.774, "text": "A test takes the place of Sam and sends a name."}, {"t": 4.024, "d": 3.084, "text": "Then it sends one question, and it looks into the tray."}, {"t": 7.858, "d": 2.953, "text": "Three messages must be there, or the build is red."}], "rule": ["tip", "Rule", "Test the request of turn two. It needs no model."]}]} };
  window.LESSON_STAGE = keep;
})();
