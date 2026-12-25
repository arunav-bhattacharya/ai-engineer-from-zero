/* w01d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d8 · Prompts and context in one picture: the stage is the map of the page. Five steps, with the names and the order of the
   five parts (content/w01d8.tour.json). One V line: Kate -(V)-> Your code -(V)-> the context window (a Budget tray) -(V)-> the model.
   One place on the U line of your code holds what your code uses in that step: the prompt, the fee policy, the schema or the reply. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352], cap: 8,
      O: { cust: G.person(-238, 46), app: G.app(-140, -3), win: G.budget(14, -80, 8), llm: G.model(168, -157), side: [-28, 53] },
      at: { ask: [-176, -66, 130, 'bl'], bot: [-8, -176, 200, 'br'], win: [78, -28], tray: [92, 4], side: [24, 74, 'l'], app: [-150, -48] } },
    phone: { viewBox: [-180, -206, 360, 400], cap: 6,
      O: { cust: G.person(-124, 70), app: G.app(-26, 21), win: G.budget(100, -42, 6), llm: G.model(-26, -105), side: [72, 70] },
      at: { ask: [-116, -14, 108, 'bl'], bot: [-60, -170, 190, 'bl'], win: [112, 8], tray: [94, -108], app: [-114, 2] } }
  };
  var STEPS = ['A prompt is a briefing', 'Everything the model sees', 'More can be worse', 'A contract for the reply', 'Check the values']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3];
  var SIDE = ['Prompt', 'Fee policy', 'Fee policy', 'Schema', 'Reply'];
  var HOT = [[['ca'], ['sa'], ['wm'], ['sa', 'aw']], [['aw'], ['sa', 'aw'], ['wm']], [['sa', 'aw'], ['wm'], ['aw', 'wm']], [['wm', 'aw'], ['sa', 'aw'], ['wm', 'aw']], [['wm', 'aw'], ['sa'], ['sa']]];
  var HI = [[['cust'], ['side'], ['llm'], ['side']], [['win'], ['side'], ['win']], [['side'], ['llm'], ['llm']], [['app'], ['side'], ['app']], [['side'], ['side'], ['app']]];
  var part = function (n, mat) { return { n: n, mat: mat }; }, SYS = 'blue', DOC = 'purple', CHAT = 'green', Q = part(.6, 'yellow');
  // what the window holds, front to back; the question is drawn larger than its share, or nobody sees it
  var PARTS = [
    [[Q], [part(.6, SYS), Q], [part(.6, SYS), Q], [part(2, SYS), Q]],
    [[part(1.4, SYS)], [part(1.4, SYS), part(2.6, DOC), part(1, CHAT)], [part(1.4, SYS), part(2.6, DOC), part(1, CHAT), Q]],
    [[part(1, SYS), part(4.2, DOC), Q], [part(1, SYS), part(3.4, DOC), part(.8, 'orange'), Q], [part(1, SYS), part(1, DOC), Q]],
    [[part(1, SYS), part(1, DOC), Q], [part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q]],
    [[part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q]]
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var docs = s === 1 || s === 2, side = docs ? G.docs(O.side[0], O.side[1]) : G.form(O.side[0], O.side[1]);
    var showSide = s === 0 ? at(1) : s === 1 || s === 3 ? at(1) : true;
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    if (phone) T = Object.assign({}, T, { side: [side.x, G.under(side) + 23] });   // under the name of its object
    else if (!docs) T = Object.assign({}, T, { side: [T.side[0] - 14, T.side[1], 'l'] });   // a form is narrower than the papers
    var L = { ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), aw: D.Connect(O.app, O.win, { id: 'aw', heads: 'both', variant: v('aw') }),
      wm: D.Connect(O.win, O.llm, { id: 'wm', heads: 'both', variant: v('wm') }) };
    if (showSide) L.sa = D.Connect(side, O.app, { id: 'sa', heads: s === 4 ? 'both' : 'end', variant: v('sa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 0 && b === 2 || s === 2 && b === 1, bad = s === 4 && at(1);
    var rows = s === 0 ? (at(3) ? ['role', 'task', 'rules', 'format'].map(function (r) { return { label: r, mark: 'ok' }; }) : [{ label: 'answer' }])
      : ['label', 'bill', 'amount', 'human'].map(function (r) { return { label: r, mark: s === 3 ? null : r === 'bill' && bad ? 'bad' : 'ok' }; });
    var ents = D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: PARTS[s][b], highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (!showSide ? '' : docs ? D.Docs({ x: side.x, y: side.y, count: s === 1 ? 3 : b < 2 ? 40 : 1, highlight: hi.side, enter: s === 1 && now(1) })
        : D.Form({ x: side.x, y: side.y, title: SIDE[s], rows: rows, highlight: hi.side, enter: (s === 0 || s === 3) && now(1) })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', glasses: true, hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', face: 'right' });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.cust, 'Kate', 'cust') + nm(O.app, 'Your code', 'app') + nm(O.llm, 'The model', 'llm') + (showSide ? nm(side, SIDE[s], 'side') : '') +
      P({ x: T.win[0], y: T.win[1], text: 'Context window', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a third value 'l': x is the left edge of the note, so each note stands at the same distance from its object
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0] + (where[2] ? (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2 : 0), y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(T.ask, 'Why was I charged a late fee?', 'ask', 0);
      if (b === 1 || b === 2) over += note(T.side, 'one line, no rules', 'danger', 1);
      if (b === 2) over += say(T.bot, 'Sorry! We will refund the fee.', 'bad', 2);
      if (at(3)) over += note(T.side, 'each rule has a reason', 'mint', 3) + say(T.bot, 'I do not have that rule. A person can help.', 'good', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('sa', 'p', 'msg');
      if (now(2)) go('wm', 'a', 'back', { back: true });
      if (now(3)) { go('sa', 'p', 'msg', { duration: 900 }); go('aw', 'p2', 'msg', { duration: 900, delay: 900 }); }
    }
    if (s === 1) {
      if (at(1)) over += note(T.side, '3 of 40 sections', 'violet', 1);
      if (at(2)) over += note(T.tray, 'the question: under 1%', 'sand', 2) + say(T.ask, 'Why was I charged a late fee?', 'ask', 2);
      if (now(0)) go('aw', 'p', 'msg');
      if (now(1)) { go('sa', 'd', 'heavy', { duration: 1000 }); go('aw', 'd2', 'heavy', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('wm', 'q', 'req');
    }
    if (s === 2) {
      over += b < 2 ? note(T.side, 'all 40 sections', 'violet', 0) : note(T.side, 'only Section 40', 'mint', 2);
      if (b === 1) over += note(T.tray, 'old copy: $35', 'danger', 1) + say(T.bot, 'The late fee is $25, or $35.', 'bad', 1);
      if (at(2)) over += say(T.bot, 'The late fee is $25.', 'good', 2);
      if (now(0)) { go('sa', 'd', 'heavy', { duration: 1000 }); go('aw', 'd2', 'heavy', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('wm', 'a', 'back', { back: true });
      if (now(2)) { go('aw', 'd', 'msg', { duration: 900 }); go('wm', 'a', 'back', { back: true, delay: 900 }); }
    }
    if (s === 3) {
      over += note(T.app, 'code reads the reply', 'sand', 0);
      if (at(1)) over += note(T.side, 'the exact fields', 'violet', 1);
      if (at(2)) over += note(T.tray, '3 tries at most', 'mint', 2);
      if (now(0)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('aw', 'a2', 'back', { back: true, duration: 1000, delay: 1000 }); }
      if (now(1)) { go('sa', 'f', 'msg', { duration: 1000 }); go('aw', 'f2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('wm', 'r', 'req', { duration: 1000, delay: 1000 }); }
    }
    if (s === 4) {
      over += b < 1 ? note(T.side, 'the shape is right', 'mint', 0) : note(T.side, 'no such bill: B-9999', 'danger', 1);
      if (at(2)) over += note(T.app, 'check, then act', 'mint', 2);
      if (now(0)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('aw', 'a2', 'back', { back: true, duration: 1000, delay: 1000 }); }
      if (now(2)) go('sa', 'c', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Kate asks a question. Your code fills a tray, the context window, and the model reads only that tray. ' +
        ['The prompt first has one line, and then a role, a task, rules and a format.', 'The tray holds the prompt, three policy sections, the chat and the question.', 'All 40 policy sections give two fees, and one section gives the right fee.', 'A schema goes into the tray, and your code checks each reply.', 'The reply has the right fields, but its bill does not exist.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d8', title: 'Prompts and context in one picture', level: 'Beginner',
    legend: [['briefing', '#a9c5e8', 1], ['policy sections', '#cbbae6', 1], ['question', '#f6cd82', 1], ['chat or schema', '#b3d79f', 1], ['old copy', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.748, "beats": [{"t": 0.5, "d": 3.572, "text": "Kate asks the support bot why it charged her a late fee."}, {"t": 4.822, "d": 4.007, "text": "The prompt of the bot has one line: answer customer questions."}, {"t": 9.579, "d": 4.039, "text": "So the model guesses, and it promises a refund that does not exist."}, {"t": 14.369, "d": 3.08, "text": "A briefing gives it the task and the rules, each with a reason."}], "rule": ["warn", "The trap", "The model knows only what this call tells it."]}, {"dur": 16.335, "beats": [{"t": 0.5, "d": 4.188, "text": "Your code fills one window for each call, and the briefing goes in first."}, {"t": 5.438, "d": 4.832, "text": "Then it adds three sections of the fee policy, and the chat so far."}, {"t": 11.02, "d": 4.015, "text": "The question of Kate goes last, and it is under 1% of the call."}], "rule": ["insight", "Key idea", "If a part is not in the window, it does not exist for the model."]}, {"dur": 15.986, "beats": [{"t": 0.5, "d": 4.309, "text": "To be safe, your code now sends all 40 sections of the policy."}, {"t": 5.559, "d": 5.554, "text": "An old copy says $35, so the model gives Kate two different fees."}, {"t": 11.863, "d": 2.824, "text": "With only Section 40 in the window, the answer is right."}], "rule": ["warn", "Watch out", "More text costs more, and it can make the answer worse."]}, {"dur": 16.185, "beats": [{"t": 0.5, "d": 5.049, "text": "Next, the bot sorts the ticket of Kate, and your code must read the reply."}, {"t": 6.299, "d": 3.716, "text": "So your code sends a JSON schema, with the exact fields of the reply."}, {"t": 10.765, "d": 4.119, "text": "It checks each reply, and it asks again if a field is wrong."}], "rule": ["insight", "Key idea", "Validate every reply. Retry a few times, then hand the case to a person."]}, {"dur": 13.239, "beats": [{"t": 0.5, "d": 3.42, "text": "Now a reply comes back, and every field has the right shape."}, {"t": 4.67, "d": 3.724, "text": "But its bill ID points to a bill that does not exist."}, {"t": 9.144, "d": 2.794, "text": "So your code checks each value before it acts."}], "rule": ["next", "Rule", "A schema checks the shape. Your code checks the values."]}]} };
  window.LESSON_STAGE = keep;
})();
