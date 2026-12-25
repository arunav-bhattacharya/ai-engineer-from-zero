/* w01d8 · Prompts and context in one picture: the stage is the map of the page. Seven steps, with the names and the order of the
   seven parts (content/w01d8.tour.json). One V line: the customer -(V)-> Your code -(V)-> the context window (a Budget tray) -(V)-> the model.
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
  var STEPS = ['One line is not enough', 'Write the briefing', 'Everything the model sees', 'More can be worse', 'A contract for the reply', 'Check the values', 'What each call needs']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var SIDE = ['Prompt', 'Prompt', 'Fee policy', 'Fee policy', 'Schema', 'Reply', ''];
  var HOT = [[['ca'], ['sa'], ['wm']], [['sa'], ['sa', 'aw'], ['wm']], [['aw'], ['sa', 'aw'], ['wm']], [['sa', 'aw'], ['wm'], ['aw', 'wm']], [['wm', 'aw'], ['sa', 'aw'], ['wm', 'aw']], [['wm', 'aw'], ['sa'], ['sa']], [['sa', 'aw'], ['sa', 'aw'], ['ca', 'aw']]];
  var HI = [[['cust'], ['side'], ['llm']], [['side'], ['side'], ['llm']], [['win'], ['side'], ['win']], [['side'], ['llm'], ['llm']], [['app'], ['side'], ['app']], [['side'], ['side'], ['app']], [['side'], ['side'], ['cust']]];
  var part = function (n, mat) { return { n: n, mat: mat }; }, SYS = 'blue', DOC = 'purple', CHAT = 'green', Q = part(.6, 'yellow');
  // what the window holds, front to back; the question is drawn larger than its share, or nobody sees it
  var PARTS = [
    [[Q], [part(.6, SYS), Q], [part(.6, SYS), Q]],
    [[part(2, SYS), Q], [part(2, SYS), part(1, DOC), Q], [part(2, SYS), part(1, DOC), Q]],
    [[part(1.4, SYS)], [part(1.4, SYS), part(2.6, DOC), part(1, CHAT)], [part(1.4, SYS), part(2.6, DOC), part(1, CHAT), Q]],
    [[part(1, SYS), part(4.2, DOC), Q], [part(1, SYS), part(3.4, DOC), part(.8, 'orange'), Q], [part(1, SYS), part(1, DOC), Q]],
    [[part(1, SYS), part(1, DOC), Q], [part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q]],
    [[part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q], [part(1, SYS), part(1.4, CHAT), Q]],
    [[part(2, SYS), part(1, DOC), part(1, CHAT), Q], [part(1.4, SYS), part(1.4, CHAT), Q], [Q]]
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var docs = s === 2 || s === 3 || s === 1 && at(1), side = docs ? G.docs(O.side[0], O.side[1]) : G.form(O.side[0], O.side[1]);
    var showSide = s === 0 || s === 2 || s === 4 ? at(1) : s === 6 ? b < 2 : true, NAME = s === 6 ? ['Prompt', 'Schema', ''][b] : docs ? 'Fee policy' : SIDE[s];
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    if (phone) T = Object.assign({}, T, { side: [side.x, G.under(side) + 23] });   // under the name of its object
    else if (!docs) T = Object.assign({}, T, { side: [T.side[0] - 14, T.side[1], 'l'] });   // a form is narrower than the papers
    var L = { ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), aw: D.Connect(O.app, O.win, { id: 'aw', heads: 'both', variant: v('aw') }),
      wm: D.Connect(O.win, O.llm, { id: 'wm', heads: 'both', variant: v('wm') }) };
    if (showSide) L.sa = D.Connect(side, O.app, { id: 'sa', heads: s === 5 ? 'both' : 'end', variant: v('sa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 0 && b === 2 || s === 3 && b === 1, bad = s === 5 && at(1);
    var rows = s < 2 || s === 6 && b === 0 ? (s > 0 && s < 7 ? ['role', 'task', 'rules', 'format'].map(function (r) { return { label: r, mark: 'ok' }; }) : [{ label: 'answer' }])
      : ['label', 'bill', 'amount', 'human'].map(function (r) { return { label: r, mark: s === 4 || s === 6 ? null : r === 'bill' && bad ? 'bad' : 'ok' }; });
    var ents = D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: PARTS[s][b], highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (!showSide ? '' : docs ? D.Docs({ x: side.x, y: side.y, count: s === 2 ? 3 : s === 3 && b < 2 ? 40 : 1, highlight: hi.side, enter: (s === 1 || s === 2) && now(1) })
        : D.Form({ x: side.x, y: side.y, title: NAME, rows: rows, highlight: hi.side, enter: (s === 0 || s === 4) && now(1) || s === 1 && now(0) || s === 6 })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', hair: '#3A2C26', shirt: '#B98D5E', skin: 'mid', face: 'right' });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.cust, 'Customer', 'cust') + nm(O.app, 'Your code', 'app') + nm(O.llm, 'The model', 'llm') + (showSide ? nm(side, NAME, 'side') : '') +
      P({ x: T.win[0], y: T.win[1], text: 'Context window', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a third value 'l': x is the left edge of the note, so each note stands at the same distance from its object
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0] + (where[2] ? (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2 : 0), y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(T.ask, 'Why was I charged a late fee?', 'ask', 0);
      if (b === 1 || b === 2) over += note(T.side, 'one line, no rules', 'danger', 1);
      if (b === 2) over += say(T.bot, 'Which company do you mean?', 'bad', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('sa', 'p', 'msg');
      if (now(2)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += say(T.ask, 'Why was I charged a late fee?', 'ask', -1) + (b < 1 ? note(T.side, 'four parts', 'mint', 0) : note(T.side, 'only Section 40', 'violet', 1));
      if (at(2)) over += say(T.bot, 'It is $25, five days after the due date.', 'good', 2);
      if (b < 2) { go('sa', 'p', 'msg', { duration: 900 }); go('aw', 'p2', 'msg', { duration: 900, delay: 900 }); }
      if (now(2)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 2) {
      if (at(1)) over += note(T.side, '3 of 40 sections', 'violet', 1);
      if (at(2)) over += note(T.tray, 'the question: under 1%', 'sand', 2) + say(T.ask, 'Why was I charged a late fee?', 'ask', 2);
      if (now(0)) go('aw', 'p', 'msg');
      if (now(1)) { go('sa', 'd', 'heavy', { duration: 1000 }); go('aw', 'd2', 'heavy', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('wm', 'q', 'req');
    }
    if (s === 3) {
      over += b < 2 ? note(T.side, 'all 40 sections', 'violet', 0) : note(T.side, 'only Section 40', 'mint', 2);
      if (b === 1) over += note(T.tray, 'old copy: $35', 'danger', 1) + say(T.bot, 'The late fee is $35.', 'bad', 1);
      if (at(2)) over += say(T.bot, 'The late fee is $25.', 'good', 2);
      if (now(0)) { go('sa', 'd', 'heavy', { duration: 1000 }); go('aw', 'd2', 'heavy', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('wm', 'a', 'back', { back: true });
      if (now(2)) { go('aw', 'd', 'msg', { duration: 900 }); go('wm', 'a', 'back', { back: true, delay: 900 }); }
    }
    if (s === 4) {
      over += note(T.app, 'code reads the reply', 'sand', 0);
      if (at(1)) over += note(T.side, 'the exact fields', 'violet', 1);
      if (at(2)) over += note(T.tray, '3 tries at most', 'mint', 2);
      if (now(0)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('aw', 'a2', 'back', { back: true, duration: 1000, delay: 1000 }); }
      if (now(1)) { go('sa', 'f', 'msg', { duration: 1000 }); go('aw', 'f2', 'msg', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('wm', 'r', 'req', { duration: 1000, delay: 1000 }); }
    }
    if (s === 5) {
      over += b < 1 ? note(T.side, 'the shape is right', 'mint', 0) : note(T.side, 'no such bill: B-1024', 'danger', 1);
      if (at(2)) over += note(T.app, 'check, then act', 'mint', 2);
      if (now(0)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('aw', 'a2', 'back', { back: true, duration: 1000, delay: 1000 }); }
      if (now(2)) go('sa', 'c', 'msg');
    }
    if (s === 6) {
      if (b < 2) over += note(T.side, ['rules, one section, chat', 'rules, ticket, schema'][b], ['violet', 'mint'][b], b);
      if (at(2)) over += say(T.ask, 'What is the capital of Peru?', 'ask', 2) + note(T.tray, 'one sentence is enough', 'mint', 2);
      if (b < 2) { go('sa', 'd', 'msg', { duration: 1000 }); go('aw', 'd2', 'msg', { duration: 1000, delay: 1000 }); }
      else { go('ca', 'q', 'req', { duration: 1000 }); go('aw', 'q2', 'req', { duration: 1000, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. A customer asks a question. Your code fills a tray, the context window, and the model reads only that tray. ' +
        ['The prompt has only one line, and the model asks which company the customer means.', 'The prompt now has a role, a task, rules and a format, one policy section is in the tray, and the reply names the fee.', 'The tray holds the prompt, three policy sections, the chat and the question.', 'All 40 policy sections give two fees, and one section gives the right fee.', 'A schema goes into the tray, and your code checks each reply.', 'The reply has the right fields, but its bill does not exist.', 'Each job gets only the parts that it needs: a support bot, a ticket bot and a quick question.'][s] };
  }
  window.LESSON_STAGE = { id: 'w01d8', title: 'Prompts and context in one picture', level: 'Beginner',
    legend: [['briefing', '#a9c5e8', 1], ['policy sections', '#cbbae6', 1], ['question', '#f6cd82', 1], ['chat or schema', '#b3d79f', 1], ['old copy', '#f3b47f', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
