/* w10d4 · PII and privacy: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer and the bill-pay bot (an app) sit at the two side corners of a diamond with 8-cell edges. The message runs
   along the lower edges, through the input mask at the edge; the reply runs back along the upper edges, through the reply
   mask. In step 1 (no masks yet) the message and the reply bend at those corners, where the masks stand from step 2.
   The model is 8 cells along V from the bot, the log 8 cells along U, and the provider's store 8 cells along U from
   the model. Each step is a run of beats (content/w10d4.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the bot (the hub) stands at the stage centre (x 21, so 28 on the grid)
  var O = { user: G.person(-196, 0), inM: G.gate(-84, 56), outM: G.gate(-84, -56), app: G.app(28, 0), model: G.model(140, -56),
    log: G.ledger(140, 56), store: G.server(252, 0) };
  var USER_SAY = { x: -188, y: -84 }, BOT_SAY = { x: 52, y: -128 };   // the two bubbles never show at once
  // notes in two columns 291 px either side of the stage centre (x 21): the first NL[s] above the customer, the rest on
  // the right. An odd note goes to the side with fewer objects: the left in step 1 (no masks yet), else the right.
  var NL = [3, 2, 2, 2, 2, 2, 2];
  var R = function (s, i) { var nl = NL[s]; return i < nl ? { x: -270, y: -160 + 34 * i } : { x: 312, y: -160 + 34 * (i - nl) }; };
  var STEPS = [
    { t: 'One card number, many copies', short: 'Mask at the edge', sec: 0 },
    { t: 'Mask at the edge', short: 'Masking and truncation', sec: 0 },
    { t: 'Masking shows less, truncation stores less', short: 'The Luhn check', sec: 1 },
    { t: 'Luhn spares the order number', short: 'Every store', sec: 2 },
    { t: 'Mask the reply, the log and the trace', short: 'The provider', sec: 3 },
    { t: 'What the provider keeps', short: 'The EU AI Act', sec: 4 },
    { t: 'Tell users that they chat with an AI', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var CARD = 'Was card 4111 1111 1111 1111 charged twice?', MASKED = 'Was card [CARD ending 1111] charged twice?';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], st = { inM: 'open', outM: 'open' }, pn = {};   // pn: pill text and tone per object
    var inM = s >= 1, outM = s >= 4, store = s === 5;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) {
      [function () { on('user'); heat('rq'); }, function () { on('model'); heat('am'); }, function () { on('log'); heat('al'); }, function () { on('user'); heat('rp'); }][b]();
      if (at(2)) pn.log = ['log + trace: 4111 1111 1111 1111', 'danger'];
    }
    if (s === 1) {
      [function () { on('inM'); heat('ci', 'ia'); }, function () { on('inM'); }, function () { on('model', 'log'); heat('am', 'al'); }, function () { on('app'); }][b]();
      pn.inM = ['mask at the edge', 'mint'];
      if (at(2)) pn.log = ['log: [CARD ending 1111]', 'mint'];
    }
    if (s === 2) {
      [function () { on('log'); }, function () { on('log'); }, function () { on('model'); heat('am'); }, function () { on('app'); }][b]();
      pn.log = [['stored: 411111******1111', 'sand'], ['support screen: VISA ending 1111', 'mint'], ['log: [CARD ending 1111]', 'mint'], ['log: [CARD ending 1111]', 'mint']][b];
      if (at(2)) pn.model = ['model: the last four only', 'mint'];
    }
    if (s === 3) {
      on('inM'); heat('ci');
      if (b < 2) pn.inM = ['Luhn fails: order kept', 'mint']; else pn.inM = ['Luhn passes: card masked', 'violet'];
      if (now(0) || now(1)) heat('ia');
    }
    if (s === 4) {
      [function () { on('outM'); heat('am', 'ao', 'oc'); }, function () { on('log'); heat('al'); }, function () { on('log'); }, function () { on('model'); heat('am'); }][b]();
      pn.outM = ['reply mask', 'mint'];
      pn.log = at(2) ? ['log + trace: masked only', 'mint'] : ['log: masked text, a count', 'mint'];
      if (now(3)) pn.model = ['card turn: the local model', 'mint'];
    }
    if (s === 5) {
      [function () { on('store'); heat('am', 'ms'); }, function () { on('store'); heat('ms'); }, function () { on('app'); }, function () { on('app'); }][b]();
      pn.store = ['provider store', b < 2 ? 'sand' : 'plain'];
    }
    if (s === 6) { [function () { on('app'); heat('ao', 'oc'); }, function () { on('user'); }, function () { on('app'); }, function () { on('app'); }][b](); }

    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') }), al: D.Connect(O.app, O.log, { id: 'al', heads: 'end', variant: v('al') }) };
    if (!inM) { L.rq = D.Connect(O.user, O.app, { id: 'rq', heads: 'end', variant: v('rq') }); L.rp = D.Connect(O.app, O.user, { id: 'rp', heads: 'end', variant: v('rp') }); }
    else {
      L.ci = D.Connect(O.user, O.inM, { id: 'ci', heads: 'end', variant: v('ci') });
      L.ia = D.Connect(O.inM, O.app, { id: 'ia', heads: 'end', variant: v('ia') });
      if (outM) { L.ao = D.Connect(O.app, O.outM, { id: 'ao', heads: 'end', variant: v('ao') }); L.oc = D.Connect(O.outM, O.user, { id: 'oc', heads: 'end', variant: v('oc') }); }
      else L.rp = D.Connect(O.app, O.user, { id: 'rp', heads: 'end', variant: v('rp') });
    }
    if (store) L.ms = D.Connect(O.model, O.store, { id: 'ms', heads: 'end', variant: v('ms') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var gate = function (k) { return D.Gate({ x: O[k].x, y: O[k].y, state: st[k], highlight: hi[k] }); };
    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: 4, highlight: hi.log }) +
      (inM ? gate('inM') : '') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + (outM ? gate('outM') : '') +
      (store ? D.Server({ x: O.store.x, y: O.store.y, units: 2, mat: 'purple', highlight: hi.store }) : '') +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var pw = function (t) { return (D.measure ? D.measure(t) : t.length * 6.3) + 18; };   // a pill's width (as D.Pill draws it)
    var name = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return P({ x: O[k].x + (dx || 0), y: G.under(O[k]), text: p[0], tone: p[1] }); };
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) + name('app', 'Bill-pay bot') + name('log', 'log + trace', 30) +
      (pn.model ? P({ x: O.model.x + 64 + pw(pn.model[0]) / 2, y: O.model.y - 4, text: pn.model[0], tone: pn.model[1] }) : P({ x: O.model.x + 76, y: O.model.y - 4, text: 'The model', tone: tone('model') }));
    if (inM) over += name('inM', 'input mask', 34);
    if (outM) over += name('outM', 'reply mask');
    if (store) over += name('store', 'provider store');

    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 170, enter: now(k) }); };
    var note = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, CARD, 'ask', 0);
      if (now(3)) over += say(BOT_SAY, 'Card 4111 1111 1111 1111 has one charge.', 'bad', 3);
      over += note(0, 'a full card number in the chat', 'danger', 0);
      if (at(1)) over += note(1, 'copy 1: the provider', 'sand', 1);
      if (at(2)) { over += note(2, 'copy 2: the log', 'sand', 2); over += note(3, 'copy 3: the trace', 'sand', 2); }
      if (at(3)) over += note(4, 'copy 4: the reply', 'danger', 3);
      if (now(0)) go('rq', 'q', 'poison');
      if (now(1)) { go('am', 'm', 'poison'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'l', 'poison');
      if (now(3)) go('rp', 'r', 'poison');
    }
    if (s === 1) {
      if (now(0)) over += say(USER_SAY, CARD, 'ask', 0);
      if (now(2)) over += say(BOT_SAY, MASKED, 'good', 2);
      over += note(0, 'mask where the text enters your code', 'mint', 0);
      if (at(1)) over += note(1, '4111 1111 1111 1111 → [CARD ending 1111]', 'violet', 1);
      if (at(2)) over += note(2, 'the model and the log: masked text', 'mint', 2);
      if (at(3)) over += note(3, 'no later copy holds the number', 'mint', 3);
      if (now(0)) { go('ci', 'q', 'poison'); go('ia', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('am', 'm', 'req'); go('al', 'l', 'req', { delay: 500 }); }
    }
    if (s === 2) {
      over += note(0, 'truncation: removes stored digits', 'sand', 0);
      over += note(1, '16 digits: keep at most 12', 'sand', 0);
      if (at(1)) over += note(2, 'masking: hides digits on screen', 'violet', 1);
      if (at(2)) over += note(3, 'the model: the last four, no more', 'mint', 2);
      if (at(3)) over += note(4, 'two truncated forms can rebuild it', 'danger', 3);
      if (now(2)) go('am', 'm', 'req');
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, 'Order 1234-5678-9012-3456 is late.', 'ask', 0);
      if (now(2)) over += say(USER_SAY, CARD, 'ask', 2);
      over += note(0, 'an order number: 16 digits too', 'sand', 0);
      if (at(1)) over += note(1, 'Luhn: a checksum in the last digit', 'violet', 1);
      if (at(2)) over += note(2, 'a random number passes 1 time in 10', 'mint', 2);
      if (at(3)) over += note(3, 'a pass proves no real card', 'danger', 3);
      if (now(0)) { go('ci', 'q', 'req'); go('ia', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) go('ci', 'q', 'poison');
    }
    if (s === 4) {
      if (now(0)) over += say(BOT_SAY, 'Card [CARD ending 1111] has one charge.', 'good', 0);
      over += note(0, 'mask the reply: the model can echo', 'violet', 0);
      if (at(1)) over += note(1, 'log: masked text and a count', 'mint', 1);
      if (at(2)) over += note(2, 'trace: capture off, or masked', 'mint', 2);
      if (at(3)) over += note(3, 'a card turn stays on your machine', 'mint', 3);
      if (now(0)) { go('am', 'm', 'poison', { back: true }); go('ao', 'r', 'poison', { delay: 1000 }); go('oc', 'r2', 'back', { delay: 2000 }); }
      if (now(1)) go('al', 'l', 'req');
      if (now(3)) { go('am', 'm', 'req'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += note(0, 'flagged content: up to 2 years', 'sand', 0);
      if (at(1)) over += note(1, 'Batch and Files: no ZDR', 'sand', 1);
      if (at(2)) over += note(2, 'a detokenize tool: in PCI scope', 'danger', 2);
      if (at(3)) { over += note(3, 'card actions: a person approves', 'mint', 3); over += note(4, 'no training on your data', 'violet', 3); }
      if (now(0)) { go('am', 'm', 'req'); go('ms', 's', 'mine', { delay: 1000 }); }
      if (now(1)) go('ms', 's', 'mine');
    }
    if (s === 6) {
      if (now(0)) over += say(BOT_SAY, 'You are chatting with an AI assistant.', 'bot', 0);
      over += note(0, 'EU AI Act: you are the provider', 'violet', 0);
      if (at(1)) over += note(1, 'from August 2026: disclose the AI', 'mint', 1);
      if (at(2)) over += note(2, 'mark generated output, if feasible', 'sand', 2);
      if (at(3)) { over += note(3, 'from December 2027: high-risk rules', 'sand', 3); over += note(4, 'a bill-pay FAQ bot: not high-risk', 'mint', 3); }
      if (now(0)) { go('ao', 'r', 'back'); go('oc', 'r2', 'back', { delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot on an isometric floor. The customer message passes an input mask at the edge before the bot, the bot calls the model and writes a log, and the reply passes a reply mask.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['1 · then 4', 'warn'], ['The full number', 'warn'], ['No one yet', 'warn']],
      [['1: at the edge', 'good'], ['The last four', 'good'], ['Your code', 'good']],
      [['1: at the edge', 'good'], ['The last four', 'good'], ['Your code', 'good']],
      [['1: at the edge', 'good'], b < 2 ? ['The full order number', 'good'] : ['The last four', 'good'], ['Your code, with Luhn', 'good']],
      [['0 after the edge', 'good'], ['The last four', 'good'], ['Your code', 'good']],
      [['0 after the edge', 'good'], ['The last four', 'good'], b < 2 ? ['The provider: read its rules', 'warn'] : ['A person approves', 'good']],
      [['0 after the edge', 'good'], ['The last four', 'good'], ['You, and the law', 'good']]
    ][s];
    return [['Full copies of the card', C[0][0], C[0][1]], ['What the model sees', C[1][0], C[1][1]], ['Who guards the data?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d4', title: 'PII and privacy', level: 'Intermediate',
    legend: [['masked message', '#f3b47f'], ['reply', '#9fd28f'], ['model call', '#efb041', 1], ['stored copy', '#b79ce6'], ['full card number', '#e5534b', 1]],
    viewBox: [-419, -195, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
