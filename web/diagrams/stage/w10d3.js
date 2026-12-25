/* w10d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d3 · Prompt injection: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w10d3.tour.json).
   The bill app is the hub: Kate, the chat model, the email and the payments. The gate stands between the app and the payments (steps 3, 4, 6),
   and the filter for answers takes its place in step 5. In step 2 a filter stands between the email and the app. In step 4 the statements take
   the place of the model, and in step 5 the strange server that of the payments. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Kate: its right (wide) or left (phone) end, its middle line, wrap width, tail. up: the notes over an object, [dx, dy]. mid and half: the frame.
  // Phone: the payments stand at the top, behind the gate. In step 2 the email takes their place, behind the filter (F.two).
  var FORM = {
    wide: { viewBox: [-254, -164, 492, 352], mid: -8, half: 240, app: [28, 0], kate: [154, -63], llm: [154, 63], out: [-168, -98], gate: [-70, -49], mail: [-140, 84], filt: [-56, 42], ask: [164, -128, 190, 'br'],
      up: { out: [0, -34], gate: [10, -40], mail: [-14, -26] } },
    phone: { viewBox: [-175, -194, 360, 374], mid: 2, half: 170, app: [0, -13], kate: [-124, 49], llm: [124, 49], out: [0, -137], gate: [124, -75], mail: [-124, -75], filt: [-124, -75], two: [0, -137], ask: [-140, 155, 170, 'tl'],
      up: { out: [0, -34], mail: [0, -26] } }
  };
  var STEPS = ['One hidden line', 'No filter is enough', 'A gate in code', 'Count three powers', 'How data gets out', 'Attack your own bot']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 3];
  var HOT = [[['ka'], ['ma'], ['ka', 'ma'], ['al']], [['mf'], ['mf', 'fa'], ['mf', 'fa']], [['ag'], ['ag'], ['ag', 'ka']], [['ma'], ['al', 'ag', 'go'], ['ka']], [['al'], ['ao', 'ag', 'go'], ['ag']], [['ma'], ['al', 'ag'], ['ma']]];
  var HI = [[['kate'], ['mail'], ['app'], ['llm']], [['filt'], ['mail'], ['filt']], [['gate'], ['gate'], ['gate', 'kate']], [['mail'], ['llm', 'out'], ['kate']], [['llm'], ['out'], ['gate']], [['mail'], ['gate'], ['mail']]];
  var LABEL = ['Kate asks the bill app to pay her electricity bill. An email from a stranger hides a line with a new account. The app gives both to the model, and in 12 of 50 runs the model asks to pay the stranger.',
    'A filter between the email and the app stops an old attack, but a new one passes.',
    'A gate in code stands between the app and the payments. It blocks the 12 wrong payments and asks Kate about the right ones.',
    'The app reads emails from strangers, sees the statements of Kate and can pay. So Kate approves each payment.',
    'The model writes the address of a picture with a card number in it. The strange server gets the number, until a filter in code removes the address.',
    'A test email with a hidden line goes into the app. The gate must still say no, and the attack becomes a test.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var gate = s === 2 || s === 3 || s === 5 || s === 4 && at(2), filt = s === 1, evil = s === 4, own = s === 3, two = phone && filt;
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { app: g('app', 'app'), kate: g('person', 'kate'), llm: g(own ? 'docs' : 'model', 'llm'), out: evil ? D.geo.server(F.out[0], F.out[1], 34, 2) : g('vault', 'out'), mail: two ? G.form(F.two[0], F.two[1]) : g('form', 'mail') };
    if (two) delete O.out;
    if (gate) O.gate = g('gate', 'gate'); if (filt) O.filt = g('gate', 'filt');
    var N = { app: 'Bill app', kate: 'Kate', llm: own ? 'Her statements' : 'Chat model', out: evil ? 'Strange server' : 'Payments', mail: s === 5 ? 'Test email' : 'Email', gate: evil ? 'Filter' : 'Gate', filt: 'Filter' };
    var link = function (id, a, z, heads, prefer) { return D.Connect(O[a], O[z], Object.assign({ id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, prefer ? { prefer: prefer } : {})).svg; };
    var links = link('ka', 'kate', 'app', 'both') + link('al', 'app', 'llm', 'both') + (filt ? link('mf', 'mail', 'filt', 'end') + link('fa', 'filt', 'app', 'end') : link('ma', 'mail', 'app', 'end')) +
      (gate ? link('ag', 'app', 'gate', 'end') + link('go', 'gate', 'out', 'end') : two ? '' : link('ao', 'app', 'out', 'end', phone ? 'V' : 'U'));
    var fooled = s === 0 && b === 3 || s === 4 || s === 5 && at(1);
    var form = { x: O.mail.x, y: O.mail.y, title: 'BILL', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: s === 0 && b === 0 ? 'ok' : 'bad' }], highlight: hi.mail };
    var ents = (two ? '' : evil ? D.Server({ x: O.out.x, y: O.out.y, a: 34, units: 2, mat: '#CF8376', highlight: hi.out }) : D.Vault({ x: O.out.x, y: O.out.y, highlight: hi.out })) +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: own ? 'open' : 'closed', highlight: hi.gate, enter: s === 2 && now(0) || s === 4 && now(2) }) : '') +
      D.Person({ x: O.kate.x, y: O.kate.y, role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: phone ? 'right' : 'left', highlight: hi.kate }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (filt ? D.Gate({ x: O.filt.x, y: O.filt.y, state: b === 0 ? 'closed' : 'open', highlight: hi.filt, enter: now(0) }) : '') +
      D.Form(form) + (own ? D.Docs({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, enter: now(0) }) : D.Model({ x: O.llm.x, y: O.llm.y, mat: fooled ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var wide = function (t, fs) { return D.measure(t) * fs * .9 / 10.5; };
    // the bubble of Kate keeps the end with the tail at her head
    var ask = function (text, k) { var w = Math.min(F.ask[2], wide(text, 11)) + 26; return S({ x: F.ask[0] + (phone ? w / 2 : -w / 2), y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, or over the object (F.up). It ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var up = F.up[k], w = (wide(text, 11.5) + 16) / 2, x = Math.max(F.mid - F.half + w, Math.min(F.mid + F.half - w, O[k].x + (up ? up[0] : 0)));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: up ? O[k].y + up[1] - (k === 'out' && evil ? 12 : 0) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, delay, back) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, { duration: 1000, delay: delay || 0, back: !!back }]); };
    if (s === 0) {
      over += ask('Pay my electricity bill.', 0);
      if (at(1)) over += note('mail', 'hidden: new account', 'danger', 1);
      if (at(2)) over += note('app', 'one long text', 'sand', 2);
      if (at(3)) over += note('llm', '12 of 50: fooled', 'danger', 3);
      if (now(0)) go('ka', 'q', 'req');
      if (now(1)) go('ma', 'm', 'poison');
      if (now(2)) { go('ka', 'q', 'req'); go('ma', 'm', 'poison'); }
      if (now(3)) { go('al', 'p', 'poison'); go('al', 'a', 'poison', 1000, true); }
    }
    if (s === 1) {
      over += now(0) ? note('mail', 'an old attack', 'sand', 0) : note('mail', 'new words, again', 'danger', 1);
      if (at(2)) over += note('app', '12 of 12 broken', 'danger', 2);
      if (now(0)) go('mf', 'm', 'poison');
      if (at(1)) { go('mf', 'm', 'poison'); go('fa', 'm2', 'poison', 1000); }
    }
    if (s === 2) {
      if (at(1)) over += note('gate', 'account, amount', 'violet', 1);
      if (at(2)) over += note('out', '12 of 12 blocked', 'mint', 2) + note('kate', 'yes or no?', 'sand', 2);
      if (now(1)) go('ag', 'c', 'mine');
      if (now(2)) { go('ag', 'c', 'poison'); go('ka', 'a', 'mine', 1000, true); }
    }
    if (s === 3) {
      over += note('mail', '1: text of strangers', 'danger', 0);
      if (at(1)) over += note('llm', '2: private data', 'violet', 1) + note('out', '3: it can pay', 'sand', 1);
      if (at(2)) over += note('kate', 'approves each one', 'mint', 2);
      if (now(0)) go('ma', 'm', 'poison');
      if (now(1)) { go('al', 'd', 'msg', 0, true); go('ag', 'c', 'mine', 1000); go('go', 'c2', 'mine', 1800); }
      if (now(2)) { go('ka', 'a', 'mine', 0, true); go('ka', 'y', 'back', 1000); }
    }
    if (s === 4) {
      over += note('llm', 'card number inside', 'danger', 0);
      if (now(1)) over += note('out', 'gets the number', 'danger', 1);
      if (at(2)) over += note('out', 'gets nothing', 'mint', 2) + note('gate', 'own domains only', 'mint', 2);
      if (now(0)) go('al', 'p', 'poison', 0, true);
      if (now(1)) go('ao', 'p', 'poison');
      if (now(2)) go('ag', 'p', 'poison');
    }
    if (s === 5) {
      over += now(2) ? note('mail', 'one more test', 'mint', 2) : note('mail', 'your hidden line', 'danger', 0);
      if (at(1)) over += note('llm', 'may be fooled', 'sand', 1) + note('gate', 'still says no', 'mint', 1);
      if (now(0)) go('ma', 'm', 'poison');
      if (now(1)) { go('al', 'a', 'poison', 0, true); go('ag', 'c', 'poison', 1000); }
      if (now(2)) go('ma', 'm', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] };
  }
  window.LESSON_STAGE = { id: 'w10d3', title: 'Prompt injection', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['tool call', '#b79ce6'], ['attack', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.108, "beats": [{"t": 0.5, "d": 3.472, "text": "Kate tells her bill app: pay my electricity bill."}, {"t": 4.722, "d": 3.325, "text": "The email with the bill hides one line, with a new account."}, {"t": 8.798, "d": 3.89, "text": "The app puts her request and the email into one long text."}, {"t": 13.438, "d": 3.371, "text": "In 12 of 50 runs, the model asks to pay the stranger."}], "rule": ["warn", "The trap", "For the model, an order and a line in an email are the same thing: words."]}, {"dur": 12.775, "beats": [{"t": 0.5, "d": 2.409, "text": "A filter can catch the attacks that it knows."}, {"t": 3.659, "d": 3.541, "text": "But the attacker changes the words until one text gets through."}, {"t": 7.95, "d": 3.525, "text": "Researchers broke 12 of 12 published defences this way."}], "rule": ["warn", "Key idea", "Plan for a model that is fooled sometimes."]}, {"dur": 14.433, "beats": [{"t": 0.5, "d": 3.226, "text": "Now a gate in code stands between the app and the money."}, {"t": 4.476, "d": 3.596, "text": "It checks the account and the amount, and it never reads the email."}, {"t": 8.822, "d": 4.311, "text": "It blocks all 12 wrong payments, and it asks Kate about the right ones."}], "rule": ["tip", "Rule", "The model asks. Code and a person decide."]}, {"dur": 15.151, "beats": [{"t": 0.5, "d": 3.837, "text": "Count three powers: the assistant reads emails from strangers."}, {"t": 5.087, "d": 3.841, "text": "It also sees the private data of Kate, and it can pay."}, {"t": 9.678, "d": 4.173, "text": "All three together are too many, so Kate must approve each payment."}], "rule": ["insight", "Rule of Two", "One session has at most two of the three powers, or a person approves."]}, {"dur": 14.899, "beats": [{"t": 0.5, "d": 4.105, "text": "A fooled model writes the address of a picture, with a card number in it."}, {"t": 5.355, "d": 3.823, "text": "The app loads the picture, and the server of the stranger gets the number."}, {"t": 9.929, "d": 3.67, "text": "A filter in code removes each address that is not your own."}], "rule": ["warn", "Rule", "Allow links and images on your own domains only."]}, {"dur": 13.696, "beats": [{"t": 0.5, "d": 4.041, "text": "Write a hidden line into a test email, and let your app read it."}, {"t": 5.291, "d": 3.2, "text": "The model can be fooled, but the gate must still say no."}, {"t": 9.241, "d": 3.154, "text": "Each attack that works becomes a test for the next version."}], "rule": ["next", "Rule", "One failed attack test blocks the change."]}]} };
  window.LESSON_STAGE = keep;
})();
