/* w09d14: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d14 · Check a plan before it runs: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d14.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var VICTOR = ['Victor', 'person', { role: 'engineer', cut: 'short', hair: '#2F2A2A', shirt: '#7E4F5F', skin: 'tan' }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#E3E1DD', shirt: '#A9793F', skin: 'light' }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var APP = ['Bill app', 'app'], BANK = ['Bank', 'vault'], CHECK = ['Check', 'tool'], AI = M('AI model'), LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'The payment that is gone', obj: { hub: APP, tl: CUST, tr: AI, br: BANK, bl: LIST('Plan', [{}, {}, {}]) },
      links: [['ch', 'tl', 'hub', 'both'], ['hm', 'hub', 'tr', 'both'], ['hb', 'hub', 'br'], ['ph', 'bl', 'hub']],
      label: 'A customer asks the bill app to cancel one payment and to make a new one. The model sends a plan, and the app runs it. The old payment is gone, and no new payment goes out.',
      beats: [
        { hi: 'tl', hot: 'ch', ask: 'Cancel it, pay from my new account', go: [['ch', 'req']] },
        { hi: 'tr bl', hot: 'hm', set: { bl: { rows: [r('1 - 2'), r('3 cancel'), r('4 - 6')] } }, note: { bl: ['runs at once', 'violet'] }, go: [['hm', 'req'], ['hm', 'mine', 1000, 1]] },
        { hi: 'br', hot: 'hb', set: { bl: { rows: [r('1 - 2', 'ok'), r('3 cancel', 'ok'), r('4 - 6')] } }, note: { br: ['old one: gone', 'danger'] }, go: [['hb', 'poison']] },
        { hi: 'hub bl', hot: 'ph', set: { bl: { rows: [r('1 - 2', 'ok'), r('3 cancel', 'ok'), r('4 - 6', 'bad')] } }, note: { hub: ['stops: no number', 'danger'] }, go: [['ph', 'poison']] }] },
    { t: 'Where does each value come from?', obj: { hub: CHECK, tl: LIST('Plan', [{}, {}]), tr: LIST('Earlier steps', [{}, {}]), br: LIST('Input', [{}, {}]), bl: VICTOR },
      links: [['ph', 'tl', 'hub'], ['hs', 'hub', 'tr', 'both'], ['hi', 'hub', 'br', 'both'], ['vh', 'bl', 'hub']],
      label: 'The check looks at each reference of the plan. The payment number comes from an earlier step. The account number points to the input, and the input does not have it.',
      beats: [
        { hi: 'tl', hot: 'ph', set: { tl: { rows: [r('payment'), r('account')] } }, note: { tl: ['2 references', 'violet'] }, go: [['ph', 'mine']] },
        { hi: 'tr', hot: 'hs', set: { tr: { rows: [r('bill'), r('payment', 'ok')] } }, note: { tr: ['here it is', 'mint'] }, go: [['hs', 'req'], ['hs', 'back', 1000, 1]] },
        { hi: 'br', hot: 'hi', set: { br: { rows: [r('user', 'ok'), r('account', 'bad')] } }, note: { br: ['empty', 'danger'] }, go: [['hi', 'req'], ['hi', 'poison', 1000, 1]] }] },
    { t: 'The arrows give the order', obj: { hub: ['Pay', 'tool'], tl: ['Receipt', 'docs'], tr: ['Find bill', 'vault'], br: LIST('New order', [{}, {}, {}]), bl: VICTOR },
      links: [['rp', 'tl', 'hub'], ['pb', 'hub', 'tr'], ['po', 'hub', 'br'], ['vh', 'bl', 'hub']],
      label: 'The receipt is first in the text, but it waits for the payment. The payment waits for the bill. So the bill runs first, then the payment, then the receipt.',
      beats: [
        { hi: 'tl', hot: 'rp', note: { tl: ['first in the text', 'sand'] }, go: [['rp', 'req']] },
        { hi: 'hub tr', hot: 'pb', note: { tr: ['waits for nothing', 'mint'] }, go: [['pb', 'req']] },
        { hi: 'br', hot: 'po', set: { br: { rows: [r('1 bill', 'ok'), r('2 pay', 'ok'), r('3 receipt', 'ok')] } }, note: { br: ['a safe order', 'mint'] }, go: [['po', 'back']] }] },
    { t: 'Four problems, one message', obj: { hub: CHECK, tl: LIST('Bad plan', [{}, {}, {}]), tr: AI, br: LIST('New plan', [{}, {}, {}]), bl: VICTOR },
      links: [['bh', 'tl', 'hub'], ['hm', 'hub', 'tr'], ['nh', 'br', 'hub'], ['vh', 'bl', 'hub']],
      label: 'The check finds a gap, a circle and a high price. All three go to the model in one message. The model sends a new plan, and it passes.',
      beats: [
        { hi: 'tl', hot: 'bh', set: { tl: { rows: [r('gap', 'bad'), r('circle', 'bad'), r('price', 'bad')] } }, note: { tl: ['3 problems', 'danger'] }, go: [['bh', 'poison']] },
        { hi: 'tr', hot: 'hm', note: { tr: ['one message', 'violet'] }, go: [['hm', 'mine']] },
        { hi: 'br', hot: 'nh', set: { br: { rows: [r('gap', 'ok'), r('circle', 'ok'), r('price', 'ok')] } }, note: { br: ['it passes', 'mint'] }, go: [['nh', 'back']] }] },
    { t: 'What the check cannot see', obj: { hub: CHECK, tl: AI, tr: APP, bl: LIST('Rule', [{}]), br: VICTOR },
      links: [['mh', 'tl', 'hub'], ['ha', 'hub', 'tr'], ['rh', 'bl', 'hub'], ['vh', 'br', 'hub']],
      label: 'The model writes an invented name in place of the account number. The check lets the plan pass. A new rule needs a reference there, and the plan stops.',
      beats: [
        { hi: 'tl', hot: 'mh', note: { tl: ['"new_account"', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'tr', hot: 'ha', note: { tr: ['it passes', 'danger'] }, go: [['ha', 'poison']] },
        { hi: 'bl hub', hot: 'rh', set: { bl: { rows: [r('account = $', 'ok')] } }, note: { hub: ['stops here', 'mint'], tr: ['no plan', 'sand'] }, go: [['rh', 'mine']] }] },
    { t: 'The check in your code', obj: { hub: CHECK, tl: AI, bl: CUST, tr: ['Tools', 'tool'], br: LIST('Input', [{}, {}]) },
      links: [['mh', 'tl', 'hub'], ['hc', 'hub', 'bl', 'both'], ['ht', 'hub', 'tr'], ['ih', 'br', 'hub']],
      label: 'The plan goes from the model to the check. A gap goes to the customer as a question. The answer fills the gap, and then the tools get their calls.',
      beats: [
        { hi: 'tl', hot: 'mh', note: { tl: ['the plan', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'bl', hot: 'hc', note: { bl: ['which account?', 'sand'] }, go: [['hc', 'mine'], ['hc', 'req', 1000, 1]] },
        { hi: 'br tr', hot: 'ih ht', set: { br: { rows: [r('user', 'ok'), r('account', 'ok')] } }, note: { tr: ['only now', 'mint'] }, go: [['ih', 'back'], ['ht', 'back', 900]] }] },
    { t: 'Read first, change later', obj: { hub: APP, tr: BANK, tl: LIST('Order', [{}, {}, {}]), br: ['Payment', 'docs'], bl: VICTOR },
      links: [['oh', 'tl', 'hub'], ['hb', 'hub', 'tr', 'both'], ['hp', 'hub', 'br'], ['vh', 'bl', 'hub']],
      label: 'The app asks the bank for the balance first. The bank is silent, and the time limit stops the run. The old payment is still there.',
      beats: [
        { hi: 'tl tr', hot: 'oh hb', set: { tl: { rows: [r('1 read'), r('2 cancel'), r('3 pay')] } }, note: { tr: ['balance?', 'sand'] }, go: [['oh', 'mine'], ['hb', 'req', 900]] },
        { hi: 'tr hub', hot: 'hb', set: { tl: { rows: [r('1 read', 'bad'), r('2 cancel'), r('3 pay')] } }, note: { tr: ['silent', 'danger'], hub: ['stops after 0.5 s', 'violet'] } },
        { hi: 'br', hot: 'hp', note: { br: ['still there', 'mint'] } }] },
    { t: 'When to check, and when to use a plan again', obj: { hub: CHECK, tl: LIST('Saved plan', [{}, {}]), tr: AI, bl: CUST, br: ['Tools', 'tool'] },
      links: [['fh', 'tl', 'hub', 'both'], ['mh', 'tr', 'hub'], ['ch', 'bl', 'hub'], ['ht', 'hub', 'br', 'both']],
      label: 'A good plan goes into a file. For the next customer, the app takes the file, and the model gets no call. The check reads the plan again, because a tool can be gone.',
      beats: [
        { hi: 'tl', hot: 'mh fh', set: { tl: { rows: [r('steps', 'ok'), r('order', 'ok')] } }, note: { tl: ['saved', 'mint'] }, go: [['mh', 'back'], ['fh', 'back', 900, 1]] },
        { hi: 'bl tl', hot: 'ch fh', note: { tr: ['no call', 'mint'] }, go: [['ch', 'req'], ['fh', 'mine', 900]] },
        { hi: 'hub br', hot: 'ht', note: { br: ['still the same?', 'violet'] }, go: [['ht', 'req'], ['ht', 'back', 1000, 1]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['tl', 'tr', 'hub', 'bl', 'br'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var g = KIND[A.obj[k][1]][0]; O[k] = (g.call ? g : G[g])(F[k][0], F[k][1]); });
    var links = A.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k] }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return D[KIND[kind][1]](o);
    }).join('');
    var box = F.viewBox, wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object, inside the frame; in the wide form the note of a low object stands at its inner side,
    // on the phone the note of a high object stands over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var w = wide(q.t) / 2, x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, O[k].x));
      var low = !phone && (k === 'bl' || k === 'br'), y = G.under(O[k]) + 23;
      if (low) { x = O[k].x + (k === 'bl' ? 1 : -1) * ((KIND[A.obj[k][1]][2] > 39 && A.obj[k][1] !== 'person' ? 48 : 38) + w); y = O[k].y + 42; }
      if (phone && k.charAt(0) === 't') y = O[k].y - KIND[A.obj[k][1]][2];
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w09d14', title: 'Check a plan before it runs', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['plan or message', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d14"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.838, "beats": [{"t": 0.5, "d": 4.39, "text": "A customer asks the bill app to cancel one payment and to make a new one."}, {"t": 5.64, "d": 3.451, "text": "The model sends back a plan, and the app runs it at once."}, {"t": 9.841, "d": 3.503, "text": "The cancel order goes to the bank, and the old payment is gone."}, {"t": 14.094, "d": 3.443, "text": "The next step has no account number, so no new payment goes out."}], "rule": ["warn", "The trap", "The fault is between two steps, so a check of one step does not find it."]}, {"dur": 12.978, "beats": [{"t": 0.5, "d": 2.967, "text": "The check takes the plan and looks at each reference."}, {"t": 4.217, "d": 2.533, "text": "The payment number has a source, an earlier step."}, {"t": 7.5, "d": 4.179, "text": "The account number points to the input, and the input does not have it."}], "rule": ["insight", "Key idea", "A reference is a promise. The check looks who keeps it."]}, {"dur": 13.498, "beats": [{"t": 0.5, "d": 3.278, "text": "The receipt stands first in the text, but it waits for the payment."}, {"t": 4.528, "d": 3.525, "text": "The payment waits for the bill, and the bill waits for nothing."}, {"t": 8.802, "d": 3.395, "text": "So the bill runs first, then the payment, then the receipt."}], "rule": ["insight", "Key idea", "The text shows one order. The references show the right one."]}, {"dur": 12.32, "beats": [{"t": 0.5, "d": 4.017, "text": "The check finds a gap, a circle and a price that is too high."}, {"t": 5.267, "d": 2.317, "text": "All three go back to the model in one message."}, {"t": 8.333, "d": 2.687, "text": "The model sends a new plan, and this one passes."}], "rule": ["tip", "Tip", "Name the step and the missing thing in each line of the message."]}, {"dur": 13.628, "beats": [{"t": 0.5, "d": 3.975, "text": "The model writes an invented name where the account number must be."}, {"t": 5.225, "d": 2.854, "text": "The check sees plain text and lets the plan pass."}, {"t": 8.828, "d": 3.5, "text": "A new rule says that this place needs a reference, and the plan stops."}], "rule": ["warn", "The trap", "A source is no proof that the value is right."]}, {"dur": 14.423, "beats": [{"t": 0.5, "d": 3.793, "text": "The plan goes from the model to the check, and to no other place."}, {"t": 5.043, "d": 3.475, "text": "A gap in the input goes to the customer as a question."}, {"t": 9.268, "d": 3.855, "text": "The answer fills the gap, and only then the tools get their calls."}], "rule": ["next", "Rule", "Put the check inside the runner, so that nobody can forget it."]}, {"dur": 12.088, "beats": [{"t": 0.5, "d": 2.723, "text": "The app first asks the bank for the balance."}, {"t": 3.973, "d": 2.872, "text": "The bank is silent, and the time limit stops the run."}, {"t": 7.594, "d": 3.193, "text": "The cancel order did not go out, so the old payment is safe."}], "rule": ["next", "Rule", "A step that only reads can stop at no cost."]}, {"dur": 14.475, "beats": [{"t": 0.5, "d": 1.704, "text": "A good plan goes into a file."}, {"t": 2.954, "d": 6.174, "text": "The next customer asks for the same thing, and the app takes the file. The model gets no call."}, {"t": 9.878, "d": 3.297, "text": "The check reads the plan again, because a tool can be gone."}], "rule": ["next", "Rule", "Check a saved plan each time."]}]} };
  window.LESSON_STAGE = keep;
})();
