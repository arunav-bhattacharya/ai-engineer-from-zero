/* w01d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d8 · Prompts and context in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One straight V line: Your code -(V, 13 cells)-> the window (a Budget tray, 16 cells) -(V, 16)-> the model.
   The customer, the policy docs or the schema form sit 7 cells up the U line from your code (one at a time).
   The tray scale changes per step, and the window pill says what one tray holds (illustrative sizes).
   Each step is a run of beats (content/w01d8.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { side: G.person(-308, 0), docs: G.docs(-308, 0), form: G.form(-308, 0), app: G.app(-210, 49), win: G.budget(-28, -42, 16), llm: G.model(196, -154) };
  var RIGHT = [{ x: 300, y: -46 }, { x: 300, y: -10 }, { x: 300, y: 26 }, { x: 300, y: 62 }];
  var CUST_SAY = { x: -250, y: -150 }, BOT_SAY = { x: 338, y: -104 };
  var STEPS = [
    { t: 'A one-line prompt makes the model guess', short: 'The window', sec: 0 },
    { t: 'The context window is all the model sees', short: 'Under 1%', sec: 1 },
    { t: 'The question is under 1% of the call', short: 'More hurts', sec: 1 },
    { t: 'More context can make the answer worse', short: 'The contract', sec: 2 },
    { t: 'A schema is the contract for the reply', short: 'The values', sec: 3 },
    { t: 'Your code still checks the values', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var part = function (n, label, mat, o) { return Object.assign({ n: n, label: label, mat: mat }, o || {}); };
  var q = part(1, '', 'yellow'), gap = function (n) { return { n: n, empty: true }; };
  var brief = part(4, 'briefing', 'blue'), sys2 = part(2, 'system', 'blue'), sys3 = part(3, 'system', 'blue');
  var schema = part(3, 'schema', 'green'), ticket = part(2, 'ticket', 'purple'), reply = part(2, 'reply', 'green', { empty: true });
  // the parts in the window, per step and beat
  var PARTS = [
    [[part(1, '', 'blue'), q], [part(1, '', 'blue'), q], [part(1, '', 'blue'), q], [brief, q]],
    [[sys3], [sys3, part(6, 'policy', 'purple')], [sys3, part(6, 'policy', 'purple'), part(3, 'history', 'purple')],
      [sys3, part(6, 'policy', 'purple'), part(3, 'history', 'purple'), q]],
    // one cell is about 175 tokens here: 600, 1,500, 600 and 10 (the question is drawn bigger than its share, or it vanishes)
    [[part(3.4, 'system', 'blue')], [part(3.4, 'system', 'blue'), part(8.6, '3 policy sections', 'purple')],
      [part(3.4, 'system', 'blue'), part(8.6, '3 policy sections', 'purple'), part(3.4, 'chat', 'purple')],
      [part(3.4, 'system', 'blue'), part(8.6, '3 policy sections', 'purple'), part(3.4, 'chat', 'purple'), part(0.4, '', 'yellow')]],
    [[sys2, part(10, 'all 40 sections', 'purple'), part(3, 'full chat', 'purple'), q],
      [sys2, part(10, 'all 40 sections', 'purple'), part(3, 'full chat', 'purple'), q],
      [sys2, part(9, 'all 40 sections', 'purple'), part(1, '', 'orange'), part(3, 'full chat', 'purple'), q],
      [sys2, part(3, 'Sec 40', 'purple'), part(2, 'turns', 'purple'), q, gap(8)]],
    [[sys2, ticket, gap(10), reply], [sys2, ticket, gap(10), reply], [sys2, schema, ticket, gap(7), reply], [sys2, schema, ticket, gap(7), reply]],
    [[sys2, schema, ticket, gap(7), reply], [sys2, schema, ticket, gap(7), reply], [sys2, schema, ticket, gap(7), reply], [sys2, schema, ticket, gap(7), reply]]
  ];
  var HOT = [[['ca'], ['aw'], ['wm'], ['aw', 'wm']], [['da'], ['da', 'aw'], ['aw'], ['aw', 'wm']], [['aw'], ['da', 'aw'], ['aw'], ['wm']],
    [['da', 'aw'], ['wm'], ['wm'], ['aw', 'wm']], [['aw'], ['wm'], ['wm'], ['fa', 'wm']], [['fa'], ['fa'], ['fa'], []]];
  var HI = [[['side'], ['win'], ['llm'], ['win']], [['win'], ['docs'], ['win'], ['llm']], [['win'], ['win'], ['win'], ['win']],
    [['win'], ['llm'], ['win'], ['llm']], [['app'], ['llm'], ['form'], ['form']], [['form'], ['form'], ['app'], ['form']]];
  var WIN_NAME = ['Context window', 'Context window', 'One call: about 2,710 tokens', 'Context window', 'Context window', 'Context window'];
  var SIDE = ['side', 'docs', 'docs', 'docs', 'form', 'form'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var side = SIDE[s], so = O[side];
    var L = {
      aw: D.Connect(O.app, O.win, { id: 'aw', variant: v('aw') }),
      wm: D.Connect(O.win, O.llm, { id: 'wm', variant: v('wm'), heads: s >= 4 ? 'both' : 'end' })
    };
    var sid = side === 'side' ? 'ca' : side === 'docs' ? 'da' : 'fa';
    L[sid] = D.Connect(so, O.app, { id: sid, variant: v(sid), heads: side === 'form' ? 'both' : 'end' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = (s === 0 && b === 2) || (s === 3 && (b === 1 || b === 2));
    var shapeOk = s === 4 ? at(2) : true, valueBad = s === 5 && at(1);
    var rows = [{ label: 'label', mark: shapeOk ? 'ok' : null }, { label: 'bill', mark: valueBad ? 'bad' : shapeOk ? 'ok' : null },
      { label: 'amount', mark: shapeOk ? 'ok' : null }, { label: 'human', mark: shapeOk ? 'ok' : null }];
    var ents =
      (side === 'side' ? D.Person({ x: O.side.x, y: O.side.y, role: 'customer', face: 'right', highlight: hi.side }) : '') +
      (side === 'docs' ? D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 3 ? 40 : 3, highlight: hi.docs }) : '') +
      (side === 'form' ? D.Form({ x: O.form.x, y: O.form.y, title: s === 5 && at(1) ? 'values' : 'Triage', rows: rows, highlight: hi.form, enter: s === 4 && now(2) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Budget({ x: O.win.x, y: O.win.y, cap: 16, parts: PARTS[s][b], highlight: hi.win }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var nm = function (o, text, k) { return P({ x: o.x, y: G.under(o), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var sideName = side === 'side' ? 'Customer' : side === 'docs' ? 'Fee policy' : 'Schema: Triage';
    var over = nm(O.app, 'Your code', 'app') + nm(O.llm, 'The model', 'llm') + nm(so, sideName, side) +
      P({ x: -170, y: -84, text: WIN_NAME[s], tone: hi.win ? 'mint' : 'plain' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k, max) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: where === BOT_SAY ? 'tl' : 'bl', max: max || (where === BOT_SAY ? 150 : 220), enter: now(k) }); };
    var pill = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: RIGHT[i].x, y: RIGHT[i].y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'Why was I charged a late fee?', 'ask', 0);
      if (b === 1 || b === 2) over += pill(0, 'system prompt: one line', 'sand', 1);
      if (b === 1) over += pill(1, '"Answer customer questions."', 'plain', 1);
      if (b === 2) over += say(BOT_SAY, 'Sorry! We will refund the fee.', 'bad', 2) + pill(1, 'rules? reader? format? all guessed', 'danger', 2);
      if (at(3)) over += pill(0, 'role: PayRiver support', 'violet', 3) + pill(1, 'task: two sentences, the next step', 'violet', 3) +
        pill(2, 'rules: the policy only, and why', 'violet', 3) + pill(3, 'format: plain text', 'violet', 3);
      if (now(0)) go('ca', 'm', 'msg', { duration: 1000 });
      if (now(1)) go('aw', 'p', 'req');
      if (now(2)) go('wm', 'p', 'req');
      if (now(3)) { go('aw', 'p', 'req', { duration: 1000 }); go('wm', 'p2', 'req', { duration: 1000, delay: 1000 }); }
    }
    if (s === 1) {
      over += pill(0, '1. system prompt', 'violet', 0);
      if (at(1)) over += pill(1, '2. policy sections', 'violet', 1);
      if (at(2)) over += pill(2, '3. chat history, sent again', 'violet', 2);
      if (at(3)) over += pill(3, '4. the question, last', 'mint', 3) + say(BOT_SAY, 'This tray is all that I see.', 'bot', 3);
      if (now(1)) go('da', 'd', 'write', { duration: 1000 });
      if (now(3)) go('wm', 'p', 'req');
    }
    if (s === 2) {
      over += pill(0, 'system rules: 600 tokens', 'sand', 0);
      if (at(1)) over += pill(1, '3 policy sections: 1,500 tokens', 'sand', 1);
      if (at(2)) over += pill(2, 'chat: 200 + 400 tokens', 'sand', 2);
      if (at(3)) over += pill(3, 'question: about 10 tokens, under 1%', 'mint', 3);
      if (now(1)) go('da', 'd', 'write', { duration: 1000 });
    }
    if (s === 3) {
      over += pill(0, 'more tokens: more cost, more time', 'sand', 0);
      if (at(1)) over += pill(1, 'accuracy drops as the input grows', 'danger', 1);
      if (b === 2) over += pill(2, 'Section 40: $25', 'mint', 2) + pill(3, 'an old copy: $35', 'danger', 2) + say(BOT_SAY, 'The late fee is $25, or $35.', 'bad', 2);
      if (at(3)) over += pill(2, 'send what bears on the question', 'mint', 3) + say(BOT_SAY, 'The late fee is $25, charged 5 days after the due date.', 'good', 3);
      if (now(0)) { go('da', 'd', 'write', { duration: 1000 }); go('aw', 'p', 'req', { duration: 1100, delay: 1000 }); }
      if (now(3)) go('wm', 'p', 'req');
    }
    if (s === 4) {
      over += pill(0, 'sort the ticket: label, bill, amount', 'violet', 0);
      if (b === 1) over += say(BOT_SAY, '```json {"label": ...', 'bad', 1) + pill(1, '1 reply in 50 breaks the parser', 'danger', 1);
      if (at(2)) over += pill(1, 'only tokens that fit the schema', 'mint', 2);
      if (at(3)) over += pill(2, 'validate each reply in your code', 'mint', 3) + pill(3, 'no match: ask again, 3 tries at most', 'sand', 3);
      if (now(0)) go('aw', 'p', 'req');
      if (now(1)) go('wm', 'a', 'back', { back: true });
      if (now(2)) { go('fa', 'f', 'write', { duration: 1000 }); go('wm', 'p', 'req', { duration: 1100, delay: 1000 }); }
      if (now(3)) { go('wm', 'a', 'back', { back: true, duration: 1000 }); go('fa', 'c', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 5) {
      over += pill(0, 'shape: every field is right', 'mint', 0);
      if (at(1)) over += pill(1, 'bill_id: B-9999, no such bill', 'danger', 1);
      if (at(2)) over += pill(2, 'check each value before you act', 'violet', 2);
      if (at(3)) over += pill(3, 'the schema: shape · your code: values', 'mint', 3);
      if (now(0)) go('fa', 'c', 'msg', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'One call to a model on an isometric floor. Your code fills a tray, the context window, with a system prompt, documents, chat history and the question, and sends it to the model. In later steps, a schema form checks the shape of the JSON reply, and your code checks its values.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var sees = s === 0 ? (b < 3 ? ['One line and a question', 'warn'] : ['A full briefing', 'good'])
      : s === 1 ? [['The system prompt', 'good'], ['Plus the policy', 'good'], ['Plus the history', 'good'], ['Only this tray', 'good']][b]
      : s === 2 ? ['About 2,710 tokens', 'good'] : s === 3 ? (b < 3 ? ['Everything, noise too', 'warn'] : ['What bears on it', 'good'])
      : s === 4 ? (b < 2 ? ['Rules and the ticket', 'good'] : ['The schema too', 'good']) : ['The schema too', 'good'];
    var picks = s === 0 ? (b < 3 ? ['Almost nothing', 'bad'] : ['Your code', 'good']) : s === 1 ? ['Your code, every part', 'good']
      : s === 2 ? (b < 3 ? ['Your code', 'good'] : ['Your code: 99%', 'good']) : s === 3 ? (b < 3 ? ['Nobody: all of it', 'bad'] : ['Your code', 'good'])
      : ['Your code', 'good'];
    var trust = s === 0 ? (b === 2 ? ['A promise to refund', 'bad'] : b < 2 ? ['Not yet', 'warn'] : ['Better: it is briefed', 'good'])
      : s <= 2 ? ['Plain text for a person', 'warn'] : s === 3 ? (b === 1 ? ['A worse answer', 'bad'] : b === 2 ? ['Two fees', 'bad'] : b === 3 ? ['The right fee', 'good'] : ['Slower and costlier', 'warn'])
      : s === 4 ? (b < 1 ? ['Not yet', 'warn'] : b < 2 ? ['Breaks 1 in 50', 'bad'] : b < 3 ? ['The shape, always', 'good'] : ['Validated, with retries', 'good'])
      : (b < 1 ? ['The shape is right', 'good'] : b < 2 ? ['A value is wrong', 'bad'] : ['Shape and values', 'good']);
    return [['What does the model see?', sees[0], sees[1]], ['Who picks the context?', picks[0], picks[1]], ['Can code trust the reply?', trust[0], trust[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d8', title: 'Prompts and context in one picture', level: 'Beginner',
    legend: [['system prompt', '#a9c5e8', 1], ['documents and history', '#cbbae6', 1], ['question', '#f6cd82', 1], ['schema and reply', '#b3d79f', 1], ['clash', '#f3b47f', 1]],
    viewBox: [-388, -193, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.19, "beats": [{"t": 0.5, "d": 4.876, "text": "A customer asks the support bot of PayRiver: why was I charged a late fee?"}, {"t": 6.126, "d": 3.502, "text": "The system prompt has one line: Answer customer questions."}, {"t": 10.379, "d": 6.819, "text": "So the model guesses the rules, the reader and the format. It promises a refund that PayRiver never gives."}, {"t": 17.948, "d": 4.941, "text": "A briefing fixes it: a role, a task, the rules with their reasons, and a format."}], "rule": ["warn", "The trap", "The model knows only what this call tells it."]}, {"dur": 21.826, "beats": [{"t": 0.5, "d": 4.185, "text": "Your code builds one call. The system prompt goes in first."}, {"t": 5.435, "d": 2.287, "text": "Then the policy sections, from the fee documents."}, {"t": 8.473, "d": 6.632, "text": "Then the chat history. The model is stateless, so your code sends it again every time."}, {"t": 15.855, "d": 4.671, "text": "The question goes last. This tray is all that the model sees."}], "rule": ["insight", "Key idea", "If a part is not in the window, it does not exist for the model."]}, {"dur": 23.489, "beats": [{"t": 0.5, "d": 4.483, "text": "Now count the tokens of one call. The system rules take 600."}, {"t": 5.733, "d": 2.737, "text": "Then three policy sections take 1,500."}, {"t": 9.221, "d": 5.12, "text": "A summary of the older chat takes 200, and the last four turns take 400."}, {"t": 15.091, "d": 7.097, "text": "The question takes about 10 tokens, under 1% of the call. Your code chose the other 99%."}], "rule": ["tip", "Tip", "Stable parts first. The question goes last."]}, {"dur": 30.588, "beats": [{"t": 0.5, "d": 6.134, "text": "The obvious fix is to send more: all 40 sections, and the full chat. Each token costs money and time."}, {"t": 7.384, "d": 7.127, "text": "And the answer can get worse. In tests, accuracy dropped as the input grew, even on simple tasks."}, {"t": 15.261, "d": 6.978, "text": "An old copy of the fee rule says $35. The two parts clash, and the model cannot tell which is current."}, {"t": 22.988, "d": 6.299, "text": "Send the parts that bear on the question: Section 40 and the last turns. Now the answer is right."}], "rule": ["warn", "Watch out", "Four failures: poisoning, distraction, confusion and clash."]}, {"dur": 31.356, "beats": [{"t": 0.5, "d": 7.314, "text": "Now your code reads the reply. The model sorts a ticket: a label, a bill ID and an amount."}, {"t": 8.564, "d": 8.47, "text": "Ask for JSON in words, and one reply in fifty breaks the parser. A field has the wrong name, or the JSON sits in a code fence."}, {"t": 17.785, "d": 4.797, "text": "So send a JSON schema. The provider allows only the tokens that fit it."}, {"t": 23.331, "d": 6.725, "text": "Your code validates each reply. If a reply breaks the contract, your code asks again, three times at most."}], "rule": ["insight", "Key idea", "Validate every reply. Retry a few times, then hand the case to a person."]}, {"dur": 21.217, "beats": [{"t": 0.5, "d": 4.518, "text": "The reply passes the schema. Every field has the right name and type."}, {"t": 5.768, "d": 3.808, "text": "But the bill ID points to a bill that does not exist."}, {"t": 10.326, "d": 5.35, "text": "So your code checks each value before it acts: the bill exists, and the amount is above zero."}, {"t": 16.426, "d": 3.49, "text": "A schema checks the shape. Your code checks the values."}], "rule": ["next", "Rule", "A schema checks the shape. Your code checks the values."]}]} };
  window.LESSON_STAGE = keep;
})();
