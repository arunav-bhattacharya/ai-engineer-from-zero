/* w04d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d4 · Context engineering in one picture: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w04d4.tour.json). One V line: customer or Grace -(V)-> Bill app -(V)-> the context window (a Budget tray) -(V)-> the model.
   One place on the U line of the app holds what the app uses in that step: the manual, three pages, the log or the notes.
   The customer asks (steps 1, 2 and 4); Grace, the developer, repairs (the other steps). In step 6 the app is her coding assistant. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 362], cap: 8,
      O: { cust: G.person(-238, 46), app: G.app(-140, -3), win: G.budget(14, -80, 8), llm: G.model(168, -157) }, side: [-28, 53],
      at: { ask: [-176, -66, 130, 'bl'], bot: [-8, -176, 200, 'br'], win: [78, -28], tray: [98, -4], llm: [168, -79], side: [10, 74] } },
    phone: { viewBox: [-180, -206, 360, 408], cap: 6,
      O: { cust: G.person(-124, 70), app: G.app(-26, 21), win: G.budget(100, -42, 6), llm: G.model(-26, -105) }, side: [72, 70],
      at: { ask: [-116, -14, 108, 'bl'], bot: [-60, -170, 190, 'bl'], win: [112, 8], tray: [94, -108], llm: [-26, -29] } }
  };
  var STEPS = ['One text for each call', 'More text, worse answers', 'Choose, then shorten', 'The question goes last', 'Too little or too much', 'Your coding assistant', 'When do you need this?', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 4, 3, 3, 4, 3];
  var HOT = [[['ca'], ['aw', 'wm'], ['sa', 'aw', 'wm']], [['sa', 'aw'], ['wm'], ['wm']], [['sa', 'aw'], ['sa', 'aw'], ['aw']], [['sa', 'aw'], ['wm'], ['ca', 'aw'], ['wm']], [['wm'], ['sa'], ['sa', 'aw']], [['ca', 'wm'], ['sa', 'aw'], ['ca', 'aw']], [['aw', 'wm'], ['sa', 'aw'], ['aw'], ['sa']], [['sa', 'aw'], ['aw'], ['sa']]];
  var HI = [[['cust'], ['win'], ['side', 'llm']], [['side'], ['llm'], ['win']], [['app'], ['side'], ['win']], [['side', 'win'], ['win', 'llm'], ['cust', 'win'], ['llm']], [['llm'], ['side'], ['side']], [['cust', 'app'], ['side', 'win'], ['cust', 'win']], [['win'], ['app', 'win'], ['win'], ['side']], [['win'], ['cust', 'win'], ['side']]];
  // what stands on the U line of the app: its kind and its name
  var SIDE = function (s, b) { return s < 2 || s === 7 ? ['shelf', 'Full manual'] : s === 4 && b > 0 ? ['form', 'Log'] : s === 5 ? ['docs', 'Project files'] : s === 6 && b > 1 ? ['docs', 'NOTES.md'] : ['docs', 'Help pages']; };
  var part = function (n, mat) { return { n: n, mat: mat }; }, SYS = part(1, 'blue'), DOC = 'purple', SUM = part(.7, 'slab'), CHAT = 'green', Q = part(.6, 'yellow'), THREE = part(1.4, DOC), LAST = part(.9, CHAT);
  // what the window holds, front to back; the question is drawn larger than its share, or nobody sees it
  // big(n): a part that fills the tray; the tray of the phone is two cells shorter
  var big = function (n, mat) { return { n: n, mat: mat, big: true }; };
  var FULL = [SYS, part(1.6, DOC), part(.5, 'orange'), big(3.4, DOC), part(.7, CHAT), Q], GOOD = [SYS, THREE, SUM, LAST, Q];
  var PARTS = [
    [[], [SYS, THREE, LAST, Q], FULL], [FULL, FULL, FULL],
    [[SYS, THREE, part(2.2, CHAT), Q], [SYS, THREE, part(2.2, CHAT), Q], GOOD],
    [[SYS, THREE, SUM, LAST], [SYS, THREE, SUM, LAST], GOOD, GOOD],
    [[SYS, SUM, LAST, Q], GOOD, [SYS, big(5.2, DOC), LAST, Q]],
    [[SYS, part(1.4, 'orange'), part(1.4, CHAT), Q], [SYS, part(1.4, 'orange'), part(1.4, CHAT), Q], [SYS, THREE, Q]],
    [[SYS, Q], GOOD, [SYS, SUM, LAST], [SYS, SUM, LAST]], [FULL, FULL, GOOD]
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var code = s === 5, agent = s === 6 && at(2), grace = s === 2 || s > 3, kind = SIDE(s, b), side = G[kind[0]](F.side[0], F.side[1]), showSide = s === 0 ? at(2) : s === 6 ? b === 1 || b === 3 : true;
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }), aw: D.Connect(O.app, O.win, { id: 'aw', heads: 'both', variant: v('aw') }),
      wm: D.Connect(O.win, O.llm, { id: 'wm', heads: 'both', variant: v('wm') }) };
    if (showSide) L.sa = D.Connect(side, O.app, { id: 'sa', heads: agent ? 'both' : 'end', variant: v('sa') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var bad = s === 0 && at(2) || s === 1 && at(1) || s === 4 && b === 0 || code && b < 2 || s === 7 && b < 2;
    var rows = ['rules', 'pages', 'chat', 'question'].map(function (r) { return { label: r, mark: r === 'pages' && s === 4 && at(2) ? 'bad' : 'ok' }; });
    var ents = D.App({ x: O.app.x, y: O.app.y, mat: agent || code ? 'green' : 'blue', highlight: hi.app }) + D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: PARTS[s][b].map(function (q) { return q.big ? part(q.n - (8 - F.cap), q.mat) : q; }), highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (!showSide ? '' : kind[0] === 'shelf' ? D.Shelf({ x: side.x, y: side.y, highlight: hi.side, enter: s === 0 }) :
        kind[0] === 'form' ? D.Form({ x: side.x, y: side.y, title: 'Log', rows: rows, highlight: hi.side, enter: now(1) }) :
        D.Docs({ x: side.x, y: side.y, count: agent ? null : s === 4 || code && at(2) ? 2 : 3, highlight: hi.side, enter: agent && now(3) || s === 2 && now(0) })) +
      D.Person(grace ? { x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: '#8A5F47', face: 'right', highlight: hi.cust } :
        { x: O.cust.x, y: O.cust.y, role: 'customer', hair: '#4A3A32', shirt: '#7F9A86', skin: 'light', face: 'right', highlight: hi.cust });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm(O.cust, grace ? 'Grace' : 'Customer', 'cust') + nm(O.app, code ? 'Claude Code' : agent ? 'Agent' : 'Bill app', 'app') + nm(O.llm, 'The model', 'llm') + (showSide ? nm(side, kind[1], 'side') : '') +
      P({ x: T.win[0], y: T.win[1], text: 'Context window', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var pill = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var note = function (where, text, tone, k) { return pill(where[0], where[1], text, tone, k); };
    // the note of the side object: wide at its right, phone under its name
    var by = function (text, tone, k) { return phone ? pill(side.x, G.under(side) + 23, text, tone, k) : pill(T.side[0] - (kind[0] === 'docs' ? -7 : 6) + half(text), T.side[1], text, tone, k); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var ASK = 'How much is my late fee?';
    if (s === 0) {
      over += say(T.ask, ASK, 'ask', 0);
      if (at(1)) over += note(T.tray, 'all that the model reads', 'sand', 1);
      if (at(2)) over += by('an old page is in it', 'danger', 2) + say(T.bot, 'We add a late fee of $35.', 'bad', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('aw', 'p', 'msg'); go('wm', 'p2', 'msg', { delay: 1100 }); }
      if (now(2)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1100 }); go('wm', 'a', 'back', { back: true, delay: 2200 }); }
    }
    if (s === 1) {
      over += by('two fees: $35 and $25', 'danger', 0);
      if (at(1)) over += say(T.bot, 'We add a late fee of $35.', 'bad', 1) + note(T.llm, '6 of 10 wrong', 'danger', 1);
      if (at(2)) over += note(T.tray, '41,000 tokens', 'danger', 2);
      if (now(0)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1100 }); }
      if (now(1)) go('wm', 'a', 'back', { back: true });
      if (now(2)) go('wm', 'c', 'heavy');
    }
    if (s === 2) {
      over += b === 0 ? by('a search picks pages', 'violet', 0) : by('3 of 300 pages', 'mint', 1);
      if (at(2)) over += note(T.tray, 'summary + last 4', 'sand', 2);
      if (now(1)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1100 }); }
      if (now(2)) go('aw', 'c', 'msg');
    }
    if (s === 3) {
      over += b === 0 ? note(T.tray, 'always this order', 'violet', 0) : b === 1 ? note(T.tray, 'the same start', 'violet', 1) : note(T.tray, 'the question: last', 'mint', 2);
      if (at(2) && !(phone && at(3))) over += say(T.ask, ASK, 'ask', 2);   // phone: the result takes this place
      if (at(3)) over += say(T.bot, 'You have a late fee of $25.', 'good', 3) + note(T.llm, '10 of 10 right', 'mint', 3);
      if (now(0)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1100 }); }
      if (now(1)) go('wm', 'p', 'msg');
      if (now(2)) { go('ca', 'q', 'req'); go('aw', 'q2', 'req', { delay: 1100 }); }
      if (now(3)) go('wm', 'a', 'back', { back: true });
    }
    if (s === 4) {
      if (b === 0) over += by('no fee page', 'danger', 0) + say(T.bot, 'The late fee is 5% of the bill.', 'bad', 0);
      if (b === 1) over += by('tokens of each part', 'violet', 1);
      if (at(2)) over += by('alarm: 40,000 tokens', 'danger', 2);
      if (now(0)) go('wm', 'a', 'back', { back: true });
      if (now(1)) go('sa', 'l', 'write', { back: true });
      if (now(2)) go('aw', 'd', 'heavy');
    }
    if (code) {
      over += b < 2 ? by('old guide: another rule', 'danger', 1) : by('old guide: deleted', 'mint', 2);
      if (b === 0) over += say(T.ask, 'Add a page: all late fees', 'ask', 0);
      over += at(2) ? say(T.bot, 'The new page follows your rule.', 'good', 2) : say(T.bot, 'The new page copies the old way.', 'bad', 0);
      if (b === 1) over += note(T.tray, 'two rules disagree', 'danger', 1);
      if (at(2)) over += note(T.tray, 'one rule', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('wm', 'a', 'back', { back: true, delay: 1100 }); }
      if (now(1)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1100 }); }
      if (now(2)) { go('ca', 'q', 'req'); go('aw', 'q2', 'msg', { delay: 1100 }); }
    }
    if (s === 6) {
      over += b === 0 ? note(T.tray, 'short, always the same', 'mint', 0) : b === 1 ? note(T.tray, 'new for each question', 'violet', 1) : note(T.tray, 'a summary, then go on', 'mint', 2);
      if (at(3)) over += by('read again later', 'violet', 3);
      if (now(0)) { go('aw', 'p', 'msg'); go('wm', 'p2', 'msg', { delay: 1100 }); }
      if (now(1)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1100 }); }
      if (now(2)) go('aw', 's', 'msg');
      if (now(3)) { go('sa', 'w', 'write', { back: true }); go('sa', 'r', 'msg', { delay: 1300 }); }
    }
    if (s === 7) {
      over += b === 0 ? note(T.tray, 'the text of that call', 'violet', 0) : b === 1 ? note(T.tray, 'the old page is here', 'danger', 1) : note(T.tray, 'only what it needs', 'mint', 2);
      if (at(2)) over += by('repair it here', 'mint', 2);
      if (now(0)) { go('sa', 'd', 'heavy'); go('aw', 'd2', 'heavy', { delay: 1100 }); }
      if (now(1)) go('aw', 't', 'heavy', { back: true });
      if (now(2)) { go('sa', 'd', 'msg'); go('aw', 'd2', 'msg', { delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. ' + (code ? 'Grace asks Claude Code for a new page. It fills a tray, the context window, and the model reads only that tray. ' : 'A customer asks about a late fee, and Grace is the developer. The bill app fills a tray, the context window, and the model reads only that tray. ') +
        ['The full manual goes in, and the model gives the fee of last year.', 'The manual holds two fees, and six of ten answers are wrong.', 'Three pages, a summary and the last four messages go in.', 'The rules stand first and the question stands last, and ten of ten answers are right.', 'A log counts each part, and an alarm shows that the pages are too large.', 'An old guide disagrees with the project rules, so Grace deletes it and starts a new chat.', 'A short text needs only instructions. A long task needs a summary and notes in a file.', 'Grace reads the full text of the call, and repairs the wrong page in the manual.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d4', title: 'Context engineering', level: 'Beginner',
    legend: [['rules', '#a9c5e8', 1], ['pages', '#cbbae6', 1], ['old page', '#f3b47f', 1], ['chat', '#b3d79f', 1], ['question', '#f6cd82', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.413, "beats": [{"t": 0.5, "d": 3.632, "text": "A customer writes a question in the support chat of the bill app."}, {"t": 4.882, "d": 3.373, "text": "The app puts a new text together, and sends it to the model."}, {"t": 9.005, "d": 4.108, "text": "The full manual is in that text, and the wrong fee comes back."}], "rule": ["warn", "The trap", "The model did not change. The text of the call did."]}, {"dur": 15.155, "beats": [{"t": 0.5, "d": 4.512, "text": "The manual has two fee pages, and nothing says which one is true now."}, {"t": 5.762, "d": 3.149, "text": "In ten tries, six answers give the old fee."}, {"t": 9.661, "d": 4.194, "text": "And in 41,000 tokens, each line gets only a little attention."}], "rule": ["insight", "Key idea", "Each token costs money, and it takes attention from the line that matters."]}, {"dur": 14.268, "beats": [{"t": 0.5, "d": 3.067, "text": "Grace adds a search between the manual and the app."}, {"t": 4.317, "d": 4.254, "text": "Only three pages leave the manual now, and one of them has the new fee."}, {"t": 9.32, "d": 3.648, "text": "The database keeps the full chat, and a short summary goes to the model."}], "rule": ["tip", "Tip", "Tell the summarizer to keep amounts, dates and reference numbers word for word."]}, {"dur": 17.161, "beats": [{"t": 0.5, "d": 2.95, "text": "The app now builds the text in one fixed order."}, {"t": 4.2, "d": 3.754, "text": "The instructions are at the top, so the server can use its work again."}, {"t": 8.704, "d": 3.367, "text": "The part that is new each time, the question, stands at the end."}, {"t": 12.821, "d": 3.04, "text": "Ten tries later, each answer has the right fee."}], "rule": ["next", "Rule", "Stable parts first, the question last."]}, {"dur": 14.634, "beats": [{"t": 0.5, "d": 3.572, "text": "Without the fee page, the model has no amount to read."}, {"t": 4.822, "d": 3.495, "text": "So the code of Grace counts the tokens of each part before the call."}, {"t": 9.067, "d": 4.267, "text": "The numbers go to a log, and an alarm tells her when one part jumps."}], "rule": ["next", "Rule", "Give each part a budget, and log what you send."]}, {"dur": 14.868, "beats": [{"t": 0.5, "d": 4.133, "text": "Grace also has a context on her own laptop, in Claude Code."}, {"t": 5.383, "d": 4.244, "text": "It holds her project rules, and an old guide that says something else."}, {"t": 10.377, "d": 3.191, "text": "She removes the guide, and starts a new chat with two files."}], "rule": ["tip", "Tip", "Keep the project rules short, and delete each old guide."]}, {"dur": 19.075, "beats": [{"t": 0.5, "d": 3.53, "text": "A short text that never changes needs only good instructions."}, {"t": 4.78, "d": 3.937, "text": "When pages and messages change each time, your code must choose them."}, {"t": 9.467, "d": 4.008, "text": "When a task runs for an hour, a summary replaces the old steps."}, {"t": 14.225, "d": 3.55, "text": "The model also writes notes to a file, and reads them again later."}], "rule": ["insight", "Key idea", "Keep in the context only what the next step needs."]}, {"dur": 14.726, "beats": [{"t": 0.5, "d": 4.564, "text": "A customer reports a wrong answer, and Grace opens the log of that call."}, {"t": 5.814, "d": 3.07, "text": "She finds the old page between the instructions and the question."}, {"t": 9.634, "d": 3.792, "text": "So she repairs the manual first, and leaves the instructions alone."}], "rule": ["next", "Rule", "Read the full text first. Change the instructions later."]}]} };
  window.LESSON_STAGE = keep;
})();
