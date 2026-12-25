/* w03d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d4 · Structured JSON output: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w03d4.tour.json). The service is the hub of an X: model up-right (V), Helen down-right (U), the schema, the class, the emails
   or the log down-left (-V), and up-left (-U) the check, with the table of the database behind it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // at: a free place for a bubble, [x, y, wrap width, tail]. A note stands under the name of its object, or over a far one.
  var FORM = {
    wide: { viewBox: [-266, -176, 492, 360], app: [34, 0], llm: [146, -56], cust: [146, 56], form: [-78, 56], gate: [-64, -49], list: [-176, -105],
      bot: [100, -130, 200, 'br'], ask: [34, 118, 150, 'br'], prefer: 'U' },
    phone: { viewBox: [-180, -196, 360, 400], app: [0, 14], llm: [126, -49], cust: [126, 77], form: [-126, 77], gate: [-126, -49], list: [0, -112],
      bot: [101, -140, 112, 'br'], ask: [0, 142, 116, 'tr'], prefer: 'U' }
  };
  var STEPS = ['Right data, wrong wrapping', 'The schema holds the shape', 'One class, three providers', 'A valid shape, a guess', 'Rules check the values', 'Validate and retry', 'When to use a schema', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['fa', 'al'], ['al'], []], [['fa', 'al'], ['al'], ['al', 'ag']], [['ca', 'fa'], ['fa', 'al'], ['al', 'ag']], [['ca'], ['al'], ['ag']], [['ag'], ['ag'], ['ag', 'gl']], [['al'], ['al', 'ag'], ['al', 'ag', 'gl']],
    [['fa', 'al', 'ca'], ['fa', 'ag'], ['fa', 'al', 'ag']], [['ca', 'al'], ['al', 'fa'], ['ag', 'gl', 'ca']]];
  var HI = [[['app'], ['llm'], ['list']], [['form'], ['llm'], ['list']], [['form', 'cust'], ['form', 'app'], ['list']], [['cust'], ['llm'], ['list']], [['gate'], ['gate'], ['list', 'cust']], [['llm'], ['gate'], ['list']], [['cust', 'llm'], ['form', 'app'], ['form', 'llm']], [['cust'], ['form'], ['gate', 'cust']]];
  var ROWS = [[0, 0, 0], [0, 0, 1], [1, 1, 2], [1, 1, 2], [1, 1, 1], [1, 1, 2], [1, 2, 2], [2, 2, 2]];   // the rows in the table

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { list: g('ledger', 'list'), llm: g('model', 'llm'), app: g('app', 'app'), cust: g('person', 'cust') };
    var paper = s === 0 || s === 6 || s === 7, review = s === 4 && at(2);
    O.form = g(paper ? 'docs' : 'form', 'form');   // emails, a schema, a class, a log
    if (s === 4 || s === 5 || s === 7) O.gate = g('gate', 'gate');
    var N = { list: review ? 'Review' : 'Payments', llm: s === 5 ? 'Local server' : 'Model', app: 'Service', cust: 'Helen', form: s === 0 ? 'Emails' : s === 6 ? ['Long text', 'File of a bank', 'Email'][b] : s === 7 ? 'Log' : s === 2 ? 'Python class' : 'Schema', gate: s === 5 ? 'Pydantic' : 'Rules in code' };
    var link = function (id, a, z, o) { return D.Connect(O[a], O[z], Object.assign({ id: id, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm', { heads: 'both' }) + link('fa', 'form', 'app') +
      (O.gate ? link('ag', 'app', 'gate') + link('gl', 'gate', 'list') : link('ag', 'app', 'list', { prefer: F.prefer }));
    var bad = s === 0 && at(1) || s === 3 && at(1) || s === 4 || s === 5 && b < 2;
    var ents = D.Ledger({ x: O.list.x, y: O.list.y, mat: 'purple', rows: ROWS[s][b], highlight: hi.list }) +
      (O.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 5 && at(2) ? 'open' : 'closed', highlight: hi.gate, enter: s === 4 && now(0) }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (paper ? D.Docs({ x: O.form.x, y: O.form.y, highlight: hi.form, enter: s === 6 }) : D.Form({ x: O.form.x, y: O.form.y, title: 'bill', rows: [{ label: 'amount' }, { label: 'date' }], highlight: hi.form, enter: s === 1 && now(0) })) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', hair: '#C3C6CB', shirt: '#7C93A3', wears: 'cardigan', glasses: true, skin: 'light', face: 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) { return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: O[k].x + (k === 'gate' && !phone ? 20 : k === 'list' && phone ? -30 : k === 'llm' && !phone ? -14 : 0), y: k === 'gate' && !phone ? O[k].y - (s === 5 && at(2) ? 46 : 32) : k === 'list' || k === 'llm' ? O[k].y - 38 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (at(1)) over += say(F.bot, '```json {"amount": 120.5}', 'bad', 1);
      if (at(2)) over += note('app', 'stops with an error', 'danger', 2) + note('list', 'still empty', 'danger', 2);
      if (now(0)) { go('fa', 'm', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(1)) go('al', 'r', 'back', { back: true });
    }
    if (s === 1) {
      over += note('form', 'amount: a number', 'violet', 0);
      if (now(1)) over += note('llm', 'words are blocked', 'sand', 1);
      if (at(2)) over += say(F.bot, '{"amount": 120.5}', 'good', 2) + note('list', 'one good row', 'mint', 2);
      if (now(0)) { go('fa', 's', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(2)) { go('al', 'r', 'back', { back: true }); go('ag', 'w', 'write', { delay: 1000 }); }
    }
    if (s === 2) {
      over += note('form', 'four fields', 'violet', 0);
      if (at(2)) over += say(F.bot, 'amount=120.5', 'good', 2) + note('list', 'one row', 'mint', 2);
      if (now(1)) { go('fa', 's', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(2)) { go('al', 'r', 'back', { back: true }); go('ag', 'w', 'write', { delay: 1000 }); }
    }
    if (s === 3) {
      over += say(F.ask, 'What is the capital of Australia?', 'ask', 0);
      if (at(1)) over += say(F.bot, '{"amount": 400}', 'bad', 1);
      if (at(2)) over += note('list', 'an invented amount', 'danger', 2);
      if (now(0)) go('ca', 'm', 'msg');
      if (now(1)) { go('al', 'q', 'req'); go('al', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('ag', 'w', 'poison');
    }
    if (s === 4) {
      over += say(F.bot, '{"amount": 400}', 'bad', 0);
      if (at(1)) over += note('gate', 'not in the message', 'danger', 1);
      if (at(2)) over += note('cust', 'looks at it', 'mint', 2);
      if (now(1)) go('ag', 'x', 'poison');
      if (now(2)) go('gl', 'x', 'poison');
    }
    if (s === 5) {
      if (b < 2) over += say(F.bot, 'Helen wants to pay a bill.', 'bad', 0);
      if (now(1)) over += note('gate', 'the shape is wrong', 'danger', 1);
      if (at(2)) over += say(F.bot, '{"amount": 120.5}', 'good', 2) + note('gate', 'reply 3: right', 'mint', 2) + note('list', 'a good row', 'mint', 2);
      if (now(0)) { go('al', 'q', 'req'); go('al', 'r', 'poison', { back: true, delay: 1000 }); }
      if (now(1)) { go('ag', 'e', 'poison', { back: true }); go('al', 'q', 'poison', { delay: 1000 }); }
      if (now(2)) { go('al', 'r', 'back', { back: true }); go('ag', 'w', 'write', { delay: 1000 }); go('gl', 'w2', 'write', { delay: 2000 }); }
    }
    if (s === 6) {
      if (now(0)) over += note('llm', 'normal text', 'mint', 0) + note('cust', 'reads it', 'mint', 0);
      if (now(1)) over += note('app', 'normal code', 'mint', 1) + note('llm', 'not necessary', 'sand', 1);
      if (now(2)) over += note('form', 'free text', 'violet', 2) + note('llm', 'gets a schema', 'mint', 2);
      if (now(0)) { go('fa', 'm', 'msg'); go('al', 'q', 'req', { delay: 1000 }); go('al', 'r', 'back', { back: true, delay: 2000 }); }
      if (now(1)) { go('fa', 'm', 'msg'); go('ag', 'w', 'write', { delay: 1000 }); }
      if (now(2)) { go('fa', 'm', 'msg'); go('al', 'q', 'req', { delay: 1000 }); go('ag', 'w', 'write', { delay: 2000 }); }
    }
    if (s === 7) {
      if (b < 2) over += say(F.ask, 'What is the capital of Australia?', 'ask', 0);
      if (at(1)) over += note('form', 'raw replies', 'violet', 1);
      if (at(2)) over += say(F.ask, 'Yes, pay it.', 'ask', 2) + note('gate', 'checks each value', 'mint', 2);
      if (now(0)) { go('ca', 'm', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(1)) { go('al', 'r', 'back', { back: true }); go('fa', 'l', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('ca', 'y', 'req'); go('ag', 'w', 'write', { delay: 1000 }); go('gl', 'w2', 'write', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The service of Helen sends emails to a model. The reply has marks before the data, so the service stops and the table payments stays empty.', 'A schema goes with the request. The reply has the right shape, and the table gets a row.', 'A Python class holds the shape. The email and the class go to the model, and the reply comes back as an object.', 'Helen sends a question that is no bill. The model invents an amount, and it goes into the table.', 'Rules in the code stand before the table. They stop the invented amount, and it goes into the table review, where a person looks at it.', 'A local server ignores the schema. Pydantic finds the error, the service sends the error text back, and the third reply is right.', 'Three cases: normal text for a person, normal code for a file with fixed columns, and a schema for an email that code must act on.', 'Helen tests a message that does not fit, saves the raw replies in a log, and says yes before money moves.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d4', title: 'Structured JSON output', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['email or schema', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.371, "beats": [{"t": 0.5, "d": 3.124, "text": "The service of Helen sends the emails of customers to a model."}, {"t": 4.374, "d": 3.64, "text": "The model finds the right amount, but it puts three marks before the data."}, {"t": 8.764, "d": 4.307, "text": "So the service stops with an error, and the table for payments stays empty."}], "rule": ["warn", "The trap", "Code reads JSON and nothing else. One extra mark is an error."]}, {"dur": 15.73, "beats": [{"t": 0.5, "d": 4.277, "text": "Now the service sends a schema: the name and the type of each field."}, {"t": 5.527, "d": 3.794, "text": "At each step, the server blocks each word that breaks the schema."}, {"t": 10.071, "d": 4.359, "text": "So each reply has the same shape, and the first payment goes into the table."}], "rule": ["next", "Rule", "When code reads the reply, send a schema."]}, {"dur": 15.437, "beats": [{"t": 0.5, "d": 4.004, "text": "Helen writes the shape one time, as a class in Python."}, {"t": 5.254, "d": 4.435, "text": "One call sends the email and the class, and each provider can take it."}, {"t": 10.439, "d": 3.698, "text": "The reply comes back as an object, and the code adds one row."}], "rule": ["tip", "Key idea", "One class makes the schema and checks the reply."]}, {"dur": 14.704, "beats": [{"t": 0.5, "d": 3.438, "text": "Then Helen tests the service with a question that has no bill in it."}, {"t": 4.688, "d": 3.552, "text": "The schema still asks for an amount, so the model invents one."}, {"t": 8.991, "d": 4.414, "text": "The shape is right, so no error comes, and the table gets a wrong row."}], "rule": ["insight", "Key idea", "The schema controls the form. The model still controls the content."]}, {"dur": 15.799, "beats": [{"t": 0.5, "d": 4.506, "text": "So Helen adds rules: code checks each value before it goes into the table."}, {"t": 5.756, "d": 4.48, "text": "The amount of 400 is not in the message, so a rule stops the reply."}, {"t": 10.986, "d": 3.513, "text": "The reply goes into a table for review, and a person looks at it."}], "rule": ["next", "Rule", "A schema checks the shape. Your code checks the values."]}, {"dur": 16.184, "beats": [{"t": 0.5, "d": 4.005, "text": "One server ignored the schema ten times, and it gave no error."}, {"t": 5.255, "d": 5.103, "text": "But Pydantic checks each reply, and the service sends the error text back to the model."}, {"t": 11.108, "d": 3.776, "text": "The third reply is right, and the table gets a good row."}], "rule": ["tip", "Tip", "Stop after three tries, and log each retry."]}, {"dur": 17.516, "beats": [{"t": 0.5, "d": 4.303, "text": "Helen reads a summary herself, so the model can write normal text."}, {"t": 5.553, "d": 5.293, "text": "A file from a bank has fixed columns, so normal code reads it with no model."}, {"t": 11.596, "d": 4.62, "text": "An email is free text, and code must act on it, so she sends a schema."}], "rule": ["next", "Rule", "First ask: does code read the reply?"]}, {"dur": 14.048, "beats": [{"t": 0.5, "d": 3.037, "text": "Helen tests the service with a message that does not fit."}, {"t": 4.287, "d": 3.623, "text": "She saves each raw reply in the log, so she can find a mistake."}, {"t": 8.659, "d": 4.089, "text": "No reply moves money before the rules and a person say yes."}], "rule": ["warn", "The trap", "A right shape is not a true value."]}]} };
  window.LESSON_STAGE = keep;
})();
