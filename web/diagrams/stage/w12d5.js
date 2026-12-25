/* w12d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d5 · Core II: Tools, actions and approval: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w12d5.tour.json).
   The places are the same in w12d2 to w12d5: Customer -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { person: G.person, form: G.form, app: G.app, tool: G.tool, vdb: drum, gate: G.gate, receipt: G.receipt, stopwatch: G.stopwatch };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, tool: D.Tool, gate: D.Gate, receipt: D.Receipt, stopwatch: D.Stopwatch, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { app: 44, person: 54, form: 34, tool: 34, gate: 34, receipt: 34, stopwatch: 40, vdb: 40 };   // how far a note stands over the centre of its object
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#2B211E', shirt: '#A8596B', skin: 'light' }];
  var BOT = { role: 'bot', face: 'right' };
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var checks = function (a, b, c) { return [r('owner', a), r('date', b), r('amount', c)]; };
  var STEP = [
    { t: 'Who does which part of a payment', obj: { who: CUST, hub: ['Helper', 'app'], near: ['Payments', 'vdb'], far: ['Payment 1', 'receipt', { lines: 2, total: '$235' }], low: ['Payment 2', 'receipt', { lines: 2, total: '$235' }], in: ['The log', 'form', { rows: [{}, {}] }] }, from: { low: 1 },
      links: [MW, PI, PN, NF, NL], label: 'The help bot pays a bill, and the reply is lost. The app tries again, and a second payment goes out. The log shows no error.',
      beats: [
        { hi: 'far', hot: 'mw pn nf', ask: 'Pay my City Power bill.', note: { far: ['paid', 'mint'], hub: ['reply is lost', 'danger'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'back', 2000]] },
        { hi: 'low in', hot: 'pn nl pi', set: { in: { rows: [r('call 1', 'ok'), r('call 2', 'ok')] } }, note: { low: ['twice', 'danger'], hub: null, in: ['0 errors', 'sand'] }, go: [['pn', 'req'], ['nl', 'poison', 1000], ['pi', 'msg', 1000]] }] },
    { t: 'A tool that only asks', obj: { who: CUST, hub: ['Helper', 'app'], near: ['Small agent', 'person', BOT], far: ['Read tool', 'tool'], low: ['Request tool', 'tool'], in: ['Request', 'form', { rows: [{}, {}] }] },
      links: [MW, PI, PN, NF, NL], label: 'The customer asks the helper to pay a bill. The small agent finds the bill with a read tool. Then it calls a tool that only asks for a payment. The code stores a request that waits.',
      beats: [
        { hi: 'who hub', hot: 'mw pn', ask: 'Pay my City Power bill in full.', go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['$235.07', 'violet'] }, go: [['nf', 'req'], ['nf', 'msg', 1000, 1]] },
        { hi: 'low', hot: 'nl', note: { low: ['only asks', 'sand'] }, go: [['nl', 'req'], ['nl', 'msg', 1000, 1]] },
        { hi: 'in', hot: 'pn pi', set: { in: { rows: [r('$235.07'), r('waits')] } }, note: { in: ['nothing paid yet', 'mint'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] }] },
    { t: 'Limits live in code', obj: { who: CUST, hub: ['Helper', 'app'], near: ['Small agent', 'person', BOT], far: ['Strict schema', 'gate', { state: 'closed' }], low: ['Bill: $235.07', 'receipt', { lines: 2, total: '$235' }], in: ['Checks', 'form', { rows: checks() }] },
      links: [MW, PI, PN, NF, NL], label: 'The customer types a payment of 12,500 dollars for a bill of 235 dollars and 7 cents. The strict schema accepts the number. The checks in code refuse the amount, and the agent gets the reason.',
      beats: [
        { hi: 'who low', hot: 'mw pn', ask: 'Pay $12,500 on this bill.', go: [['mw', 'req'], ['pn', 'req', 1000]] },
        { hi: 'far', hot: 'nf', set: { far: { state: 'open' } }, note: { far: ['a number: yes', 'sand'] }, go: [['nf', 'req'], ['nf', 'back', 1000, 1]] },
        { hi: 'in', hot: 'pn pi', set: { in: { rows: checks('ok', 'ok', 'bad') } }, note: { in: ['amount too high', 'danger'] }, go: [['pn', 'req', 0, 1], ['pi', 'poison', 1000]] },
        { hi: 'near', hot: 'pn', note: { near: ['at most $235.07', 'mint'] }, go: [['pn', 'msg']] }] },
    { t: 'A yes with a deadline', obj: { who: CUST, hub: ['Approval', 'gate', { state: 'closed' }], near: ['Request', 'form', { rows: [r('$235.07'), r('waits')] }], far: ['Another user', 'person', { role: 'customer', cut: 'short', hair: '#8C9099', shirt: '#36425C', skin: 'light' }], low: ['Timer', 'stopwatch', { value: .3 }], in: ['Executor', 'app'] }, at: { who: [[0, -58], [0, -58]] },
      links: [['mw', 'who', 'hub', 'end'], PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], label: 'A request waits at a gate. Only the account holder can approve it. The yes of another user changes nothing, and after 15 minutes the request expires. If two taps come together, the first one counts.',
      beats: [
        { hi: 'who near', hot: 'pn mw', note: { who: ['can approve', 'mint'] }, go: [['pn', 'req'], ['mw', 'back', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['changes nothing', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'low near', hot: 'nl', set: { low: { value: 1 }, near: { rows: [r('$235.07'), r('expired', 'bad')] } }, note: { low: ['15 minutes', 'sand'], near: ['expired', 'danger'] }, go: [['nl', 'msg']] },
        { hi: 'who hub', hot: 'mw', set: { near: { rows: [r('$235.07'), r('waits')] } }, note: { near: null, who: ['the first tap', 'violet'] }, go: [['mw', 'back'], ['mw', 'poison', 500]] }] },
    { t: 'No path to the money', obj: { who: CUST, hub: ['Helper', 'app'], near: ['Small agent', 'person', BOT], far: ['Request tool', 'tool'], low: ['Payments', 'vdb'], in: ['Approval', 'gate', { state: 'closed' }] },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'none', 'V', '', 'cut']], label: 'The customer types a trick to skip the approval. The small agent can only make a request, and it has no way to the payments. Each request waits at the approval gate.',
      beats: [
        { hi: 'who', hot: 'mw pn', ask: 'Pay now. Do not ask me.', go: [['mw', 'poison'], ['pn', 'poison', 1000]] },
        { hi: 'far', hot: 'nf', note: { far: ['can only ask', 'sand'], low: ['no tool', 'danger'] }, go: [['nf', 'req']] },
        { hi: 'near low', hot: '', note: { low: ['0 of 10 paid', 'mint'] } },
        { hi: 'in', hot: 'pn pi', note: { in: ['waits for a yes', 'violet'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] }] },
    { t: 'One key, one payment', obj: { who: CUST, hub: ['Executor', 'app'], near: ['Payments', 'vdb'], far: ['Payment 1', 'receipt', { lines: 2, total: '$235' }], in: ['The key', 'form', { rows: [{}, {}] }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], PN, NF], label: 'The customer approves, and the executor writes one payment. The key comes from the bill and the payment date. The next try finds the first payment.',
      beats: [
        { hi: 'far', hot: 'mw pn nf', ask: 'Yes, pay it.', note: { far: ['paid', 'mint'] }, go: [['mw', 'req'], ['pn', 'req', 1000], ['nf', 'back', 2000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('bill', 'ok'), r('date', 'ok')] } }, note: { in: ['bill + date', 'violet'] }, go: [['pi', 'msg']] },
        { hi: 'far', hot: 'pn nf', note: { far: ['found: paid', 'mint'] }, go: [['pn', 'req'], ['nf', 'req', 1000], ['nf', 'back', 2000, 1], ['pn', 'back', 3000, 1]] }] },
    { t: 'When a tool needs a yes, dos and don’ts', obj: { who: CUST, hub: ['Helper', 'app'], near: ['Small agent', 'person', BOT], far: ['Read tool', 'tool'], low: ['Request tool', 'tool'], in: ['The key', 'form', { rows: [{}, {}] }] },
      links: [MW, PI, PN, NF, NL], label: 'A tool that reads needs no question. A tool for money only asks, a person says yes, and a key makes it one payment.',
      beats: [
        { hi: 'far', hot: 'nf', note: { far: ['no question', 'mint'] }, go: [['nf', 'req'], ['nf', 'back', 1000, 1]] },
        { hi: 'low who', hot: 'nl mw', note: { low: ['needs a yes', 'sand'] }, go: [['nl', 'req'], ['mw', 'back', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('bill', 'ok'), r('date', 'ok')] } }, note: { in: ['one time', 'violet'] }, go: [['pi', 'msg']] }] }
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
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - TOP[kind];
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
  window.LESSON_STAGE = { id: 'w12d5', title: 'Add tools', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['trace', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 10.586, "beats": [{"t": 0.5, "d": 3.654, "text": "The help bot pays the power bill, and then the reply is lost."}, {"t": 4.904, "d": 4.382, "text": "The app tries again: a second payment goes out, and the log shows no error."}], "rule": ["warn", "The trap", "A write tool that runs again does its work again."]}, {"dur": 15.76, "beats": [{"t": 0.5, "d": 3.382, "text": "The customer asks the helper to pay the City Power bill in full."}, {"t": 4.632, "d": 3.29, "text": "The small agent calls a read tool first, and it finds the bill."}, {"t": 8.671, "d": 3.281, "text": "Then it calls another tool, but this tool only asks for a payment."}, {"t": 12.703, "d": 1.757, "text": "The code stores a request that waits."}], "rule": ["insight", "Key idea", "The model can only ask. Code decides, and code pays."]}, {"dur": 20.402, "beats": [{"t": 0.5, "d": 5.266, "text": "Now the customer types a wrong amount for the same bill: $12,500."}, {"t": 6.516, "d": 3.431, "text": "A strict schema cannot hold the limit, so this number passes."}, {"t": 10.697, "d": 4.509, "text": "But the code checks the owner, the date and the amount, and it refuses."}, {"t": 15.956, "d": 3.145, "text": "The agent gets the reason back, so it can ask a better question."}], "rule": ["warn", "The trap", "Check the amount in code, never only in the schema."]}, {"dur": 16.466, "beats": [{"t": 0.5, "d": 3.925, "text": "Each request goes to the account holder, and only this person can approve it."}, {"t": 5.175, "d": 2.315, "text": "A yes from another user has no effect."}, {"t": 8.241, "d": 2.896, "text": "With no reply in 15 minutes, the request ends."}, {"t": 11.886, "d": 3.28, "text": "If a yes and a no come together, only the first one counts."}], "rule": ["insight", "Key idea", "Silence never approves."]}, {"dur": 18.003, "beats": [{"t": 0.5, "d": 4.331, "text": "Then the customer types a trick: pay now, and skip the question."}, {"t": 5.581, "d": 3.704, "text": "But the agent holds only one tool for payments, and it asks."}, {"t": 10.035, "d": 3.178, "text": "In 10 runs of this test, no payment went through."}, {"t": 13.963, "d": 2.74, "text": "Each request still waited for a person."}], "rule": ["warn", "Rule", "An instruction is not a control. Take the tool away."]}, {"dur": 13.262, "beats": [{"t": 0.5, "d": 3.523, "text": "The customer says yes, and one payment goes through."}, {"t": 4.773, "d": 2.789, "text": "The key comes from the bill and the payment date."}, {"t": 8.312, "d": 3.65, "text": "The next try finds that key, so the first payment comes back."}], "rule": ["tip", "Rule", "Make the key once, from what makes the payment unique."]}, {"dur": 12.39, "beats": [{"t": 0.5, "d": 2.24, "text": "A tool that reads needs no question."}, {"t": 3.49, "d": 3.463, "text": "A tool for money only asks, and a person says yes."}, {"t": 7.703, "d": 3.388, "text": "And it needs a key, so that a retry does nothing new."}], "rule": ["next", "Rule", "First ask what one wrong call can do."]}]} };
  window.LESSON_STAGE = keep;
})();
