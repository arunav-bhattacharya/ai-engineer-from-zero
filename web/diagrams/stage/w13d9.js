/* w13d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d9 · Protect the hosted helper: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w13d9.tour.json).
   The engine, the places and Zoe are those of scenes/w12d5.js. Alice stands at `far` and Bob at `low`, and both send their requests through the check at `near` to the helper at `hub`.
   In step 5 the tests stand at `near`: the attacks come in from `far`, and the list of gaps goes out to `low`. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 370], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-112, 85], in: [112, 85], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-100, 4, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var out = function (kind, x, y, o) { return kind === 'vdb' ? { x: x, y: y, a: 32, t: 30 } : kind === 'table' ? G.table(x, y, o.rows, o.cols) : G[kind](x, y, o.k); };
  var draw = function (kind, o) { return kind === 'vdb' ? D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }) : D[kind.charAt(0).toUpperCase() + kind.slice(1)](o); };
  var TOP = { app: 44, person: 54, stopwatch: 40, vdb: 40, receipt: 28, table: 38 };   // how far a note stands over the centre of its object, 34 for the others
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var ALICE = ['Alice', 'person', { role: 'customer', cut: 'long', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light' }], BOB = ['Bob', 'person', { role: 'customer', cut: 'short', hair: '#3B2A20', shirt: '#4F8088', skin: 'light', wears: 'shirt' }];
  var MW = ['mw', 'who', 'hub', 'none'], PI = ['pi', 'hub', 'in'], PN = ['pn', 'near', 'hub', 'end', 'U'], NF = ['nf', 'far', 'near', 'end', 'U'], NL = ['nl', 'low', 'near', 'end', 'U'], LINKS = [MW, PI, PN, NF, NL];
  var PAY = ['Payments', 'vdb'], HELP = ['Hosted helper', 'app'];
  var STEP = [
    { t: 'One passcode, one user', obj: { who: ZOE, hub: HELP, near: ['Passcode', 'key'], far: ALICE, low: BOB, in: PAY }, links: LINKS,
      label: 'Zoe gives Alice and Bob one shared passcode. Alice asks for a payment, and Bob approves it. The money leaves, because the helper sees only one user.',
      beats: [
        { hi: 'who near', hot: 'nf nl', note: { near: ['one for all', 'sand'] }, go: [['nf', 'back', 0, 1], ['nl', 'back', 0, 1]] },
        { hi: 'far', hot: 'nf pn', note: { far: ['asks to pay', 'violet'] }, go: [['nf', 'req'], ['pn', 'req', 1000]] },
        { hi: 'low in', hot: 'nl pn pi', note: { low: ['says yes', 'danger'], in: ['paid', 'danger'] }, go: [['nl', 'poison'], ['pn', 'poison', 1000], ['pi', 'poison', 2000]] },
        { hi: 'hub', hot: '', note: { hub: ['sees one user', 'danger'] } }] },
    { t: 'Check the token', obj: { who: ZOE, hub: HELP, near: ['Token check', 'gate', { state: 'closed' }], far: ALICE, low: BOB, in: PAY }, links: LINKS,
      label: 'Alice and Bob sign in and send signed tokens. A check in the helper reads who made the token, for which app and until when. A false token is refused, and nothing changes.',
      beats: [
        { hi: 'far low', hot: 'nf nl', note: { far: ['her token', 'violet'], low: ['his token', 'violet'] }, go: [['nf', 'req'], ['nl', 'req']] },
        { hi: 'near', hot: 'nf pn', set: { near: { state: 'open' } }, note: { near: ['who, what for, until', 'mint'] }, go: [['nf', 'req'], ['pn', 'back', 1000]] },
        { hi: 'low near', hot: 'nl', set: { near: { state: 'closed' } }, note: { low: ['a false token', 'danger'], near: ['refused', 'mint'], in: ['nothing paid', 'mint'] }, go: [['nl', 'poison']] }] },
    { t: 'From token to user', obj: { who: ZOE, hub: HELP, near: ['Token check', 'gate', { state: 'open' }], far: ALICE, low: BOB, in: ['User list', 'ledger', { rows: 6 }] }, links: LINKS,
      label: 'A good token names a person. The helper finds this person in its own list of users. Bob writes the user number of Alice into his request, and the helper does not read it.',
      beats: [
        { hi: 'far near', hot: 'nf pn', note: { near: ['a good token', 'mint'] }, go: [['nf', 'req'], ['pn', 'req', 1000]] },
        { hi: 'in', hot: 'pi', note: { in: ['u-100', 'mint'] }, go: [['pi', 'req'], ['pi', 'msg', 1000, 1]] },
        { hi: 'low hub', hot: 'nl pn', note: { low: ['"I am u-100"', 'danger'], hub: ['still u-101', 'mint'] }, go: [['nl', 'poison'], ['pn', 'poison', 1000]] }] },
    { t: 'A rule for each action', obj: { who: ZOE, hub: HELP, near: ['Rules', 'form', { rows: [r('token', 'ok'), r('owner'), r('fresh')] }], far: ALICE, low: BOB, in: PAY }, links: LINKS,
      label: 'Bob tries to approve the payment of Alice, and the rule refuses, because the request is not his. Alice signed in 20 minutes ago, so she must sign in again. After a fresh sign-in, the payment goes out.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['approves', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'near', hot: '', set: { near: { rows: [r('token', 'ok'), r('owner', 'bad'), r('fresh')] } }, note: { near: ['not your request', 'mint'] } },
        { hi: 'far near', hot: 'nf', set: { near: { rows: [r('token', 'ok'), r('owner', 'ok'), r('fresh', 'bad')] } }, note: { far: ['20 minutes ago', 'sand'], near: ['sign in again', 'mint'] }, go: [['nf', 'req']] },
        { hi: 'far in', hot: 'nf pn pi', set: { near: { rows: [r('token', 'ok'), r('owner', 'ok'), r('fresh', 'ok')] } }, note: { far: ['fresh sign-in', 'mint'], near: ['all rules hold', 'mint'], in: ['paid', 'mint'] }, go: [['nf', 'back'], ['pn', 'back', 1000], ['pi', 'back', 2000]] }] },
    { t: 'Keep the state, list the gaps', obj: { who: ZOE, hub: HELP, near: ['Tests', 'form', { rows: [r('state'), r('attacks'), r('drill')] }], far: ['Attacks', 'docs'], low: ['Open points', 'receipt', { lines: 3 }], in: ['State file', 'vdb'] },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], NF, ['nl', 'near', 'low', 'end', 'V']],
      label: 'The helper restarts, and the waiting request is still in its state file. A second yes pays nothing. The attack tests hold as before. Zoe writes down what only the real host can prove.',
      beats: [
        { hi: 'hub in', hot: 'pi', set: { near: { rows: [r('state', 'ok'), r('attacks'), r('drill')] } }, note: { hub: ['restarted', 'sand'], in: ['still there', 'mint'] }, go: [['pi', 'msg', 0, 1]] },
        { hi: 'in', hot: 'pi', note: { hub: ['second yes', 'sand'], in: ['one payment', 'mint'] }, go: [['pi', 'poison']] },
        { hi: 'far near', hot: 'nf pn', set: { near: { rows: [r('state', 'ok'), r('attacks', 'ok'), r('drill', 'ok')] } }, note: { hub: null, far: ['8 attacks', 'danger'], near: ['all hold', 'mint'] }, go: [['nf', 'poison'], ['pn', 'back', 1000, 1]] },
        { hi: 'who low', hot: 'nl', note: { low: ['host tests', 'violet'] }, go: [['nl', 'msg']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    // from and until: the beats at which an object comes in, or stands for the last time
    var from = A.from || {}, until = A.until || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b) && !(until[k] < b); });
    IDS.forEach(function (k) { O[k] = out(A.obj[k][1], F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return draw(kind, o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - (TOP[kind] || 34);
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + 8 + w, Math.min(box[0] + box[2] - 8 - w, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w13d9', title: 'Protect the hosted helper', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['wrong request', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.426, "beats": [{"t": 0.5, "d": 3.473, "text": "Zoe gives Alice and Bob the same passcode for her helper."}, {"t": 4.723, "d": 1.487, "text": "Alice asks for a payment."}, {"t": 6.96, "d": 2.461, "text": "Bob approves it, and the money leaves."}, {"t": 10.172, "d": 3.955, "text": "The helper sees only one user, so it cannot tell Bob from Alice."}], "rule": ["warn", "The trap", "A shared passcode keeps strangers out. It cannot tell the people inside apart."]}, {"dur": 14.77, "beats": [{"t": 0.5, "d": 3.997, "text": "Now each tester signs in, and sends a signed token."}, {"t": 5.247, "d": 4.255, "text": "The helper checks who made the token, for which app, and until when."}, {"t": 10.251, "d": 3.219, "text": "A false token fails one check, and nothing changes."}], "rule": ["next", "Rule", "Anybody can write a token. Check it before you read it."]}, {"dur": 13.638, "beats": [{"t": 0.5, "d": 3.083, "text": "A good token names a person, but not a user of the app."}, {"t": 4.333, "d": 2.992, "text": "The helper finds this person in its own list of users."}, {"t": 8.075, "d": 4.263, "text": "Bob writes the user number of Alice into his request, but the helper never reads it."}], "rule": ["next", "Rule", "The user comes from the token and the list, never from the request."]}, {"dur": 18.767, "beats": [{"t": 0.5, "d": 4.12, "text": "Bob is signed in, and he tries to approve the payment of Alice."}, {"t": 5.37, "d": 4.018, "text": "The rule says that the request must be his own, so the helper refuses."}, {"t": 10.138, "d": 3.808, "text": "Alice signed in 20 minutes ago, so she must sign in again."}, {"t": 14.696, "d": 2.772, "text": "After a fresh sign-in, her payment goes out."}], "rule": ["insight", "Key idea", "A login says who you are. A rule says what you can do."]}, {"dur": 17.075, "beats": [{"t": 0.5, "d": 3.843, "text": "The helper restarts, and the waiting request is still in its file."}, {"t": 5.093, "d": 2.728, "text": "A second yes for the same request pays nothing."}, {"t": 8.571, "d": 3.665, "text": "Zoe repeats all the attack tests, and they hold as before."}, {"t": 12.985, "d": 2.79, "text": "Then she writes down what only the real host can prove."}], "rule": ["insight", "Key idea", "A list of untested behaviour is part of the result."]}]} };
  window.LESSON_STAGE = keep;
})();
