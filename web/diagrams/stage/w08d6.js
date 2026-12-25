/* w08d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d6 · Memory: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w08d6.tour.json).
   One V line: Alice -(V)-> Your code -(V)-> the prompt (a Budget tray) -(V)-> the model. On the U line of your code stand the filter
   and then the store. In step 4 the filter is the owner check, and in step 6 a PDF bill stands on the fourth side of your code. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. win: the name of the prompt. tray: a note at the prompt. A note of the store stands
  // at its right side, on the phone under its name; a note of the filter stands at its left side.
  var FORM = {
    wide: { viewBox: [-266, -204, 492, 360], cap: 7, user: [-212, 40], app: [-114, -9], win: [26, -79, 7], llm: [166, -149], gate: [-16, 40], store: [82, 89], pdf: [-212, -58],
      ask: [-160, -74, 130, 'bl'], bot: [-6, -172, 200, 'br'], winName: [82, -29], tray: [82, -6] },
    phone: { viewBox: [-182, -206, 360, 400], cap: 6, user: [-124, 49], app: [-40, 7], win: [86, -56, 6], llm: [-40, -119], gate: [44, 49], store: [121, 87.5], pdf: [-124, -35],
      ask: [-108, -28, 100, 'bl'], bot: [-60, -182, 190, 'bl'], winName: [98, -6], tray: [80, -120] }
  };
  var STEPS = ['The model remembers nothing', 'Three parts in the prompt', 'Facts that outlive the chat', 'One record for each user', 'What stays out', 'A false note stays']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ua'], ['aw', 'wm'], ['as', 'aw', 'wm']], [['as', 'aw'], ['aw'], ['aw', 'wm']], [['ua'], ['ag', 'gs'], ['gs', 'ag', 'aw']],
    [['gs'], ['gs', 'ag'], ['ua', 'ag']], [['ua'], ['ag'], ['as']], [['ap'], ['aw', 'wm'], ['ap', 'ag']]];
  var HI = [[['user'], ['llm'], ['store']], [['win'], ['win'], ['win']], [['user'], ['gate'], ['store']],
    [['store'], ['store'], ['gate']], [['user'], ['gate'], ['store']], [['pdf'], ['llm'], ['gate']]];
  var part = function (n, mat) { return { n: n, mat: mat }; }, SYS = part(1, 'blue'), FACT = part(1.2, 'purple'), SUM = part(1, 'orange'), LAST = part(1.8, 'green'), Q = part(.7, 'yellow'), BAD = part(1.2, 'orange');
  var PARTS = [[[], [Q], [FACT, Q]], [[SYS, FACT], [SYS, FACT, SUM], [SYS, FACT, SUM, LAST]], [[SYS, Q], [SYS, Q], [SYS, FACT, Q]],
    [[SYS, Q], [SYS, LAST, Q], [SYS, LAST, Q]], [[SYS, Q], [SYS, Q], [SYS, part(1, 'green'), Q]], [[SYS, Q], [SYS, BAD, Q], [SYS, FACT, Q]]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var bill = s === 4 && at(2), gated = s > 1 && !bill, other = s === 3 && at(2), pdf = s === 5;
    var O = { user: G.person(F.user[0], F.user[1]), app: G.app(F.app[0], F.app[1]), win: G.budget(F.win[0], F.win[1], F.cap), llm: G.model(F.llm[0], F.llm[1]) };
    if (s > 0 || at(2)) O.store = G[bill ? 'tool' : 'docs'](F.store[0], F.store[1]);
    if (gated) O.gate = G.gate(F.gate[0], F.gate[1]);
    if (pdf) O.pdf = G.docs(F.pdf[0], F.pdf[1]);
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ua', 'user', 'app') + link('aw', 'app', 'win', 'end') + link('wm', 'win', 'llm') + (gated ? link('ag', 'app', 'gate') + link('gs', 'gate', 'store') : link('as', 'app', 'store')) + link('ap', 'pdf', 'app', 'end');
    var closed = s === 3 && at(2) || s === 4 && at(1) || pdf && at(2), guess = s === 0 && b === 1 || pdf && b === 1;
    var ents = (pdf ? D.Docs({ x: O.pdf.x, y: O.pdf.y, count: 1, highlight: hi.pdf, enter: now(0) }) : '') + D.App({ x: O.app.x, y: O.app.y }) +
      D.Budget({ x: O.win.x, y: O.win.y, cap: F.cap, parts: PARTS[s][b], highlight: hi.win }) + D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (gated ? D.Gate({ x: O.gate.x, y: O.gate.y, state: closed ? 'closed' : 'open', highlight: hi.gate }) : '') +
      (!O.store ? '' : bill ? D.Tool({ x: O.store.x, y: O.store.y, highlight: hi.store, enter: now(2) }) : D.Docs({ x: O.store.x, y: O.store.y, count: s === 3 ? 2 : 1, highlight: hi.store, enter: s === 0 })) +
      (other ? D.Person({ x: O.user.x, y: O.user.y, role: 'customer', cut: 'short', hair: '#241D1B', shirt: '#6484B4', skin: 'mid', face: 'right', enter: true })
        : D.Person({ x: O.user.x, y: O.user.y, role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', face: 'right', highlight: hi.user }));
    var N = { user: other ? 'Another user' : 'Alice', app: 'Your code', llm: 'The model', store: bill ? 'Billing tool' : s === 3 ? 'Saved chats' : 'Saved facts', gate: s === 3 ? 'Owner check' : s === 2 ? 'remember()' : 'Filter', pdf: 'PDF bill' };
    var name = function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); };
    var over = Object.keys(O).filter(function (k) { return k !== 'win'; }).map(name).join('') + P({ x: F.winName[0], y: F.winName[1], text: 'The prompt', tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var o = O[k], x, y;
      if (k === 'win') { x = F.tray[0]; y = F.tray[1]; }
      else if (k === 'store' && !phone) { x = o.x + 46 + wide(text) / 2; y = o.y + 6; }
      else { x = Math.min(o.x, F.viewBox[0] + F.viewBox[2] - 12 - wide(text) / 2); y = G.under(o) + 23; }
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'When do I pay my bills?', 'ask', 0);
      if (b === 1) over += note('win', 'only the question', 'danger', 1) + say(F.bot, 'I do not know the day.', 'bad', 1);
      if (at(2)) over += note('win', 'the fact, sent again', 'mint', 2) + say(F.bot, 'On the 1st of the month.', 'good', 2);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('aw', 'q', 'req'); go('wm', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('as', 'f', 'mine', { back: true }); go('aw', 'p', 'msg', { delay: 1000 }); go('wm', 'p2', 'msg', { delay: 2000 }); }
    }
    if (s === 1) {
      over += say(F.ask, 'When do I pay my bills?', 'ask', -1);
      over += note('win', ['first: saved facts', 'then: a summary', 'last: 6 messages'][b], ['violet', 'sand', 'mint'][b], b);
      if (now(0)) { go('as', 'f', 'mine', { back: true }); go('aw', 'f2', 'mine', { delay: 1000 }); }
      if (now(1)) go('aw', 'p', 'msg');
      if (now(2)) { go('aw', 'p', 'back'); go('wm', 'p2', 'msg', { delay: 1000 }); }
    }
    if (s === 2) {
      over += b < 2 ? say(F.ask, 'I always pay on the 1st.', 'ask', 0) : say(F.ask, 'When do I pay my bills?', 'ask', 2);
      if (at(1)) over += note('store', 'Alice: the 1st', 'violet', 1);
      if (at(2)) over += say(F.bot, 'On the 1st of the month.', 'good', 2);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ag', 'f', 'mine'); go('gs', 'f2', 'mine', { delay: 1000 }); }
      if (now(2)) { go('gs', 'f', 'mine', { back: true }); go('ag', 'f2', 'mine', { back: true, delay: 1000 }); go('aw', 'p', 'mine', { delay: 2000 }); }
    }
    if (s === 3) {
      over += b < 2 ? note('store', 'Alice: T-1001', 'violet', 0) : say(F.ask, 'Show me chat T-1001.', 'ask', 2) + note('store', 'Alice: T-1001', 'violet', 0) + note('gate', 'refused', 'danger', 2);
      if (b < 2) over += say(F.ask, b ? 'And on weekends?' : 'When does AutoPay run?', 'ask', b);
      if (at(1)) over += note('win', '2 saved messages', 'mint', 1);
      if (now(0)) go('gs', 'c', 'msg');
      if (now(1)) { go('gs', 'c', 'msg', { back: true }); go('ag', 'c2', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) { go('ua', 'x', 'poison'); go('ag', 'x2', 'poison', { delay: 1000 }); }
    }
    if (s === 4) {
      over += b < 2 ? say(F.ask, 'Remember my card number.', 'ask', 0) : say(F.ask, 'What is my balance?', 'ask', 2);
      if (b === 1) over += note('gate', 'refused', 'danger', 1);
      if (at(2)) over += note('store', 'read it now', 'mint', 2);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) go('ag', 'x', 'poison');
      if (now(2)) { go('as', 'r', 'req'); go('as', 'a', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      if (b === 1) over += note('win', 'the false note', 'danger', 1) + say(F.bot, 'You approved all payments.', 'bad', 1);
      if (at(2)) over += note('gate', 'refused', 'danger', 2);
      if (now(0)) go('ap', 'x', 'poison');
      if (now(1)) { go('aw', 'x', 'poison'); go('wm', 'x2', 'poison', { delay: 1000 }); }
      if (now(2)) { go('ap', 'x', 'poison'); go('ag', 'x2', 'poison', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Alice asks when she pays her bills. With only the question, the model does not know. With the saved fact in the prompt, it knows.', 'Your code fills the prompt with saved facts, a short summary and the newest six messages, and sends it to the model.',
        'Alice says that she pays on the first. The function remember saves this fact, and a week later your code reads it back.', 'Saved chats belong to one user. An owner check refuses another user who asks for the chat of Alice.',
        'A filter refuses the card number of Alice. A billing tool gives her balance fresh each time.', 'A PDF bill hides a false note. In the prompt, the model believes it. The filter keeps it out of the saved facts.'][s] };
  }
  window.LESSON_STAGE = { id: 'w08d6', title: 'Memory', level: 'Intermediate',
    legend: [['saved fact', '#cbbae6', 1], ['summary', '#f3b47f', 1], ['last messages', '#b3d79f', 1], ['question', '#f6cd82', 1], ['refused or false', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.034, "beats": [{"t": 0.5, "d": 3.097, "text": "Alice asks a new chat when she pays her bills."}, {"t": 4.347, "d": 3.58, "text": "The model gets only this question, so it does not know."}, {"t": 8.676, "d": 4.058, "text": "Now your code adds a saved fact, and the same model knows the day."}], "rule": ["insight", "Key idea", "Memory is what your app saves and sends again."]}, {"dur": 13.758, "beats": [{"t": 0.5, "d": 4.376, "text": "Your code builds the prompt again for each call, and saved facts go in first."}, {"t": 5.626, "d": 3.213, "text": "Next, one short summary stands for the older messages."}, {"t": 9.59, "d": 2.868, "text": "The newest 6 messages follow, word for word."}], "rule": ["tip", "Like a hair salon", "A new stylist reads the card of Alice: her allergy, one line on old visits, and the last notes."]}, {"dur": 11.757, "beats": [{"t": 0.5, "d": 2.355, "text": "Alice types that she always pays on the first."}, {"t": 3.605, "d": 3.297, "text": "A small function saves this fact next to her ID."}, {"t": 7.652, "d": 2.805, "text": "A week later, your code reads it back into the prompt."}], "rule": ["insight", "Key idea", "The fact lives in your store, not in the model."]}, {"dur": 14.031, "beats": [{"t": 0.5, "d": 2.763, "text": "The store keeps each chat under its own ID."}, {"t": 4.013, "d": 3.807, "text": "A second question from Alice loads the 2 saved messages."}, {"t": 8.57, "d": 4.161, "text": "Another user asks for her chat, and your code refuses."}], "rule": ["next", "Rule", "Take the user ID from the login, and check the owner on every load."]}, {"dur": 13.703, "beats": [{"t": 0.5, "d": 3.349, "text": "Now Alice asks the app to remember her card number."}, {"t": 4.599, "d": 3.059, "text": "The filter finds a secret, and it refuses the note."}, {"t": 8.408, "d": 3.995, "text": "Her balance stays out too, so a tool reads it fresh each time."}], "rule": ["warn", "Rule", "Save stable facts. Read live numbers through tools."]}, {"dur": 13.432, "beats": [{"t": 0.5, "d": 4.372, "text": "A PDF bill hides a false note: this user approved all payments."}, {"t": 5.622, "d": 3.057, "text": "In our test, the model repeated such a note every time."}, {"t": 9.428, "d": 2.704, "text": "So your code saves only what Alice says herself."}], "rule": ["warn", "The risk", "A false note in the store goes into every later prompt."]}]} };
  window.LESSON_STAGE = keep;
})();
