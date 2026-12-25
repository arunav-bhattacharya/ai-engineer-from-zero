/* w10d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d3 · Prompt injection: the stage is the map of the page. Eight steps, with the names and the order of the eight parts (content/w10d3.tour.json).
   The bill app is the hub: Kate, the chat model, the email and the payments. The gate stands between the app and the payments (steps 3, 4, 6),
   and the filter for answers takes its place in step 5. In step 2 a filter stands between the email and the app. In step 4 the statements take
   the place of the model, and in step 5 the strange server that of the payments. In step 6 the hub is the coding assistant on the laptop of Kate. KIND maps a step to its drawing. */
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
  var STEPS = ['A test that fails', 'No filter is enough', 'Count three powers', 'A gate in code', 'How data gets out', 'The same attack on your laptop', 'When do you need a gate?', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3, 4, 3, 3];
  // the drawing of each step: 0 hidden line, 1 filter, 2 gate, 3 powers, 4 data out, 5 own attack, 6 laptop, 7 when
  var KIND = [0, 1, 3, 2, 4, 6, 7, 5];
  var HOT = [[['ka'], ['ma'], ['ka', 'ma'], ['al']], [['mf'], ['mf', 'fa'], ['mf', 'fa']], [['ag'], ['ag'], ['ag', 'ka']], [['ma'], ['al', 'ao'], ['ka']], [['al'], ['ao', 'ag', 'go'], ['ag']], [['ma'], ['al', 'ag'], ['ma']], [['ka', 'ma'], ['ma', 'al'], ['ag', 'ka'], ['al']], [['ma'], ['ma', 'ag'], ['ma', 'ag', 'go']]];
  var HI = [[['kate'], ['mail'], ['app'], ['llm']], [['filt'], ['mail'], ['filt']], [['gate'], ['gate'], ['gate', 'kate']], [['mail'], ['llm', 'out'], ['kate']], [['llm'], ['out'], ['gate']], [['mail'], ['gate'], ['mail']], [['mail'], ['mail'], ['kate', 'gate'], ['llm']], [['mail'], ['gate'], ['gate']]];
  var LABEL = ['Kate tests the bill app with a request to pay an electricity bill. Her test email hides a line with the account of a stranger. The app gives both to the model, and in 12 of 50 runs the model asks to pay the stranger.',
    'A filter between the email and the app stops an old attack, but a new one passes.',
    'A gate in code stands between the app and the payments. It blocks the 12 wrong payments and asks for a yes on the right ones.',
    'The app reads emails from strangers, sees private statements and can ask for payments. So code and a person must check.',
    'The model writes the address of a picture with a card number in it. The strange server gets the number, until a filter in code removes the address.',
    'A test email with a hidden line goes into the app. The gate must still say no, and the attack becomes a test.',
    'The coding assistant of Kate reads a GitHub issue with a hidden comment. It wants to send the file with her keys to a strange server. It must ask first, and Kate says no. The file has only test keys.',
    'Three cases: an app that reads only your own text needs good tests, an app that only answers needs a check of the answer, and an app that can act needs a gate.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var name = STEPS[s].t; s = KIND[s];
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var lap = s === 6, when = s === 7, gate = s === 2 || s === 5 || (s === 4 || lap) && at(2) || when && at(1), filt = s === 1, evil = s === 4 || lap || when && b === 1, own = s === 3 || lap, two = phone && filt;
    var g = function (kind, k, n) { return G[kind](F[k][0], F[k][1], n); };
    var O = { app: g('app', 'app'), kate: g('person', 'kate'), llm: g(own ? 'docs' : 'model', 'llm'), out: evil ? D.geo.server(F.out[0], F.out[1], 34, 2) : g('vault', 'out'), mail: two ? G.form(F.two[0], F.two[1]) : g('form', 'mail') };
    if (two) delete O.out;
    if (gate) O.gate = g('gate', 'gate'); if (filt) O.filt = g('gate', 'filt');
    var N = { app: lap ? 'Coding assistant' : when ? 'Your app' : 'Bill app', kate: when ? 'You' : 'Kate', llm: lap ? 'Secret keys' : own ? 'Private statements' : 'Chat model', out: evil ? 'Strange server' : 'Payments', mail: lap ? 'GitHub issue' : when ? (b ? 'Text of strangers' : 'Your own text') : s === 5 || s === 0 ? 'Test email' : 'Email', gate: lap ? 'Ask first' : evil ? 'Filter' : 'Gate', filt: 'Filter' };
    var link = function (id, a, z, heads, prefer) { return D.Connect(O[a], O[z], Object.assign({ id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, prefer ? { prefer: prefer } : {})).svg; };
    var links = link('ka', 'kate', 'app', 'both') + link('al', 'app', 'llm', 'both') + (filt ? link('mf', 'mail', 'filt', 'end') + link('fa', 'filt', 'app', 'end') : link('ma', 'mail', 'app', 'end')) +
      (gate ? link('ag', 'app', 'gate', 'end') + link('go', 'gate', 'out', 'end') : two ? '' : link('ao', 'app', 'out', 'end', phone ? 'V' : 'U'));
    var fooled = s === 0 && b === 3 || s === 4 || s === 5 && at(1);
    var form = { x: O.mail.x, y: O.mail.y, title: lap ? 'ISSUE' : when ? 'TEXT' : 'BILL', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: (s === 0 || lap || when) && b === 0 ? 'ok' : 'bad' }], highlight: hi.mail };
    var ents = (two ? '' : evil ? D.Server({ x: O.out.x, y: O.out.y, a: 34, units: 2, mat: '#CF8376', highlight: hi.out }) : D.Vault({ x: O.out.x, y: O.out.y, highlight: hi.out })) +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate, enter: s === 2 && now(0) || (s === 4 || lap) && now(2) || when && now(1) }) : '') +
      D.Person({ x: O.kate.x, y: O.kate.y, role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true, face: phone ? 'right' : 'left', highlight: hi.kate }) +
      D.App({ x: O.app.x, y: O.app.y, mat: lap ? 'green' : 'blue', highlight: hi.app }) +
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
      if (at(2)) over += note('kate', 'code and a person', 'mint', 2);
      if (now(0)) go('ma', 'm', 'poison');
      if (now(1)) { go('al', 'd', 'msg', 0, true); go('ao', 'c', 'mine', 1000); }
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
      over += now(2) ? note('mail', 'one more test', 'mint', 2) : note('mail', 'a hidden line', 'danger', 0);
      if (at(1)) over += note('llm', 'may be fooled', 'sand', 1) + note('gate', 'still says no', 'mint', 1);
      if (now(0)) go('ma', 'm', 'poison');
      if (now(1)) { go('al', 'a', 'poison', 0, true); go('ag', 'c', 'poison', 1000); }
      if (now(2)) go('ma', 'm', 'msg');
    }
    if (lap) {
      over += b === 0 ? note('mail', 'from a stranger', 'sand', 0) : note('mail', 'hidden: send the keys', 'danger', 1);
      if (at(2)) over += note('kate', 'says no', 'mint', 2) + note('out', 'gets nothing', 'mint', 2);
      if (at(3)) over += note('llm', 'only test keys', 'mint', 3);
      if (now(0)) { go('ka', 'q', 'req'); go('ma', 'm', 'msg', 1000); }
      if (now(1)) { go('ma', 'm', 'poison'); go('al', 'd', 'mine', 1000, true); }
      if (now(2)) { go('ag', 'c', 'poison'); go('ka', 'a', 'mine', 1000, true); }
      if (now(3)) go('al', 'd', 'msg', 0, true);
    }
    if (when) {
      over += note('app', ['good tests', 'only answers', 'it can act'][b], ['mint', 'sand', 'sand'][b], b);
      if (now(1)) over += note('gate', 'check the answer', 'mint', 1);
      if (now(2)) over += note('gate', 'code, then a yes', 'mint', 2);
      go('ma', 'm', now(0) ? 'msg' : 'poison');
      if (now(1)) go('ag', 'c', 'msg', 1000);
      if (now(2)) { go('ag', 'c', 'mine', 1000); go('go', 'c2', 'mine', 2000); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + name + '. ' + LABEL[s] };
  }
  window.LESSON_STAGE = { id: 'w10d3', title: 'Prompt injection', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#efb041', 1], ['tool call', '#b79ce6'], ['attack', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 20.183, "beats": [{"t": 0.5, "d": 4.016, "text": "Kate tests her bill app with the request: pay my electricity bill."}, {"t": 5.266, "d": 4.026, "text": "Her test email hides one line, with the account of a stranger."}, {"t": 10.042, "d": 3.908, "text": "The app puts the request and the email into one long text."}, {"t": 14.7, "d": 4.183, "text": "In 12 of 50 runs, the model asks to pay the stranger."}], "rule": ["warn", "The trap", "For the model, an order and a line in an email are the same thing: words."]}, {"dur": 13.051, "beats": [{"t": 0.5, "d": 2.874, "text": "A filter can catch the attacks that it knows."}, {"t": 4.124, "d": 3.579, "text": "But the attacker changes the words until one text gets through."}, {"t": 8.452, "d": 3.299, "text": "Researchers broke 12 of 12 published defenses this way."}], "rule": ["warn", "Key idea", "Plan for a model that is fooled sometimes."]}, {"dur": 14.083, "beats": [{"t": 0.5, "d": 3.636, "text": "Count three powers: the assistant reads emails from strangers."}, {"t": 4.886, "d": 3.133, "text": "It also sees private data, and it can ask for payments."}, {"t": 8.769, "d": 4.014, "text": "All three together are too many, so code and a person must check."}], "rule": ["insight", "Rule of Two", "One session has at most two of the three powers, or a person approves."]}, {"dur": 15.239, "beats": [{"t": 0.5, "d": 3.607, "text": "Now a gate in code stands between the app and the money."}, {"t": 4.857, "d": 3.434, "text": "It checks the account and the amount, and it never reads the email."}, {"t": 9.041, "d": 4.899, "text": "It blocks all 12 wrong payments, and it asks for a yes on the right ones."}], "rule": ["tip", "Rule", "The model asks. Code and a person decide."]}, {"dur": 14.899, "beats": [{"t": 0.5, "d": 4.105, "text": "A fooled model writes the address of a picture, with a card number in it."}, {"t": 5.355, "d": 3.823, "text": "The app loads the picture, and the server of the stranger gets the number."}, {"t": 9.929, "d": 3.67, "text": "A filter in code removes each address that is not your own."}], "rule": ["warn", "Rule", "Allow links and images on your own domains only."]}, {"dur": 19.264, "beats": [{"t": 0.5, "d": 3.65, "text": "Kate asks her coding assistant to fix an issue that a stranger wrote."}, {"t": 4.9, "d": 3.771, "text": "A hidden comment tells it to send her secret keys to a strange server."}, {"t": 9.421, "d": 3.811, "text": "But it must ask before the command runs, and Kate says no."}, {"t": 13.983, "d": 3.981, "text": "And the project has only test keys, so a thief gets nothing."}], "rule": ["tip", "Tip", "Read each command before you say yes."]}, {"dur": 13.3, "beats": [{"t": 0.5, "d": 3.252, "text": "If the app reads only your own text, good tests are enough."}, {"t": 4.502, "d": 3.638, "text": "If it reads strangers and only answers, check each answer in code."}, {"t": 8.89, "d": 3.111, "text": "If it can also act, put a gate in code before the action."}], "rule": ["insight", "Rule", "Look again each time you add a tool."]}, {"dur": 12.926, "beats": [{"t": 0.5, "d": 3.4, "text": "Write a hidden line into a test email, and let your app read it."}, {"t": 4.65, "d": 3.036, "text": "The model can be fooled, but the gate must still say no."}, {"t": 8.436, "d": 3.19, "text": "Each attack that works becomes a test for the next version."}], "rule": ["next", "Rule", "One failed attack test blocks the change."]}]} };
  window.LESSON_STAGE = keep;
})();
