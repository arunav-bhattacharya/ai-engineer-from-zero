/* w13d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d10 · Roll back a bad release: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w13d10.tour.json). The places are the same as in w13d8: who -(-V)-> hub -(-U)-> `near` -(-U)-> `far`, `near` -(-V)-> `low`,
   and hub -(U)-> `in`. Rosa stands at `who`, the router is the hub, the old revision stands at `in` and the new one at `near`.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [92, -170, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-112, 85], in: [112, 85], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [-110, 8, 104, 'bl'] }
  };
  var OUT = { container: G.container, form: G.form, gate: G.gate, person: G.person, signpost: G.signpost, stopwatch: G.stopwatch };
  var DRAW = { container: D.Container, form: D.Form, gate: D.Gate, person: D.Person, signpost: D.Signpost, stopwatch: D.Stopwatch };
  var TOP = { container: 40, form: 34, gate: 40, person: 62, signpost: 34, stopwatch: 40 };   // how far a note stands over the centre of its object
  var ROSA = ['Rosa', 'person', { role: 'customer', cut: 'bob', hair: '#5A3A28', shirt: '#8A5A6B', skin: 'light' }];
  var OLD = ['Old version', 'container', { mat: 'green' }], NEW = ['New version', 'container', { mat: 'orange' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], PN = ['pn', 'hub', 'near', 'end', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'];
  var ROUTER = function (on) { return ['Router', 'signpost', { on: on }]; };
  var STEP = [
    { t: 'A release that passes each rule', obj: { who: ROSA, hub: ROUTER(), in: OLD, near: NEW, far: ['Rules', 'gate', { state: 'closed' }], low: ['Result check', 'form', { rows: [r('amount'), r('day')] }] },
      links: [MW, PI, PN, NF, NL], label: 'Rosa asks when his power bill is due. The old version says July 8, and the new version says August 7. The rules say yes to the wrong day. A check against the bill finds the error.',
      beats: [
        { hi: 'who hub', hot: 'mw', ask: 'When is my power bill due?', go: [['mw', 'req']] },
        { hi: 'in near', hot: 'pi pn', note: { in: ['July 8', 'mint'], near: ['August 7', 'danger'] }, go: [['pi', 'back', 0, 1], ['pn', 'poison', 1000, 1]] },
        { hi: 'far', hot: 'nf', set: { far: { state: 'open' } }, note: { far: ['each rule: yes', 'sand'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', set: { low: { rows: [r('amount', 'ok'), r('day', 'bad')] } }, note: { low: ['the wrong day', 'danger'] }, go: [['nl', 'poison']] }] },
    { t: 'Stop the harm first', obj: { who: ROSA, hub: ROUTER(), in: OLD, near: NEW, low: ['Requests', 'form', { rows: [r('REQ-9', 'bad')] }], far: ['Kill switch', 'gate', { state: 'open' }] },
      links: [MW, PI, PN, NF, NL], label: 'The new version gets one request in four. The way back to the old version takes 30 seconds in the simulation, and three more wrong payment requests come in. The kill switch takes 1 second, and then no new payment starts.',
      beats: [
        { hi: 'near low', hot: 'pn nl', note: { near: ['1 in 4', 'sand'], low: ['1 wrong', 'danger'] }, go: [['pn', 'req'], ['nl', 'poison', 1000]] },
        { hi: 'hub low', hot: 'pn nl', set: { low: { rows: [r('REQ-9', 'bad'), r('REQ-11', 'bad'), r('REQ-13', 'bad'), r('REQ-15', 'bad')] } }, note: { hub: ['30 seconds', 'sand'], low: ['3 more wrong', 'danger'] }, go: [['nl', 'poison'], ['nl', 'poison', 400], ['nl', 'poison', 800]] },
        { hi: 'far', hot: 'nf', set: { low: { rows: [r('REQ-9', 'bad')] }, far: { state: 'closed' } }, note: { far: ['1 second', 'mint'], hub: null, low: ['no more', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'who far', hot: 'mw', bot: ['Payments are paused.', 'bot'], go: [['mw', 'msg', 0, 1]] }] },
    { t: 'Go back to the last good version', obj: { who: ROSA, hub: ROUTER(), in: OLD, near: NEW, low: ['Requests', 'form', { rows: [r('REQ-9', 'bad')] }], far: ['Kill switch', 'gate', { state: 'closed' }] },
      links: [MW, PI, PN, NF, NL], label: 'Each version stays saved as a revision. One command sends all requests to the old version. The new version stays with zero percent. The kill switch is still on.',
      beats: [
        { hi: 'in near', hot: '', note: { in: ['saved', 'violet'], near: ['saved', 'violet'] } },
        { hi: 'hub in', hot: 'mw pi', set: { hub: { on: 1 } }, note: { in: ['100%', 'mint'], near: null }, go: [['mw', 'req'], ['pi', 'req', 1000]] },
        { hi: 'near', hot: '', set: { near: { dim: true } }, note: { near: ['0%', 'sand'] } },
        { hi: 'far', hot: '', note: { far: ['still on', 'mint'] } }] },
    { t: 'Clean up and repair', obj: { who: ROSA, hub: ROUTER(1), in: OLD, near: NEW, low: ['Requests', 'form', { rows: [r('REQ-8'), r('REQ-9')] }], far: ['Two lists', 'form', { rows: [r('tag'), r('job')] }] },
      links: [MW, PI, PN, NF, NL], label: 'Request nine came from the new version and has the wrong day. The team cancels it. Two lists of the service, from before and after, show a test address and a job. The team removes both, and the lists match.',
      beats: [
        { hi: 'low near', hot: 'nl', set: { low: { rows: [r('REQ-8', 'ok'), r('REQ-9', 'bad')] } }, note: { low: ['the wrong day', 'danger'] }, go: [['nl', 'poison']] },
        { hi: 'low', hot: '', set: { low: { rows: [r('REQ-8', 'ok')] } }, note: { low: ['cancelled', 'mint'] } },
        { hi: 'far', hot: 'nf', set: { far: { rows: [r('tag', 'bad'), r('job', 'bad')] } }, note: { far: ['2 left behind', 'danger'] }, go: [['nf', 'poison']] },
        { hi: 'far', hot: '', set: { far: { rows: [r('tag', 'ok'), r('job', 'ok')] } }, note: { far: ['they match', 'mint'] } }] },
    { t: 'Test, open and measure', obj: { who: ROSA, hub: ROUTER(1), in: OLD, near: ['Repeat test', 'form', { rows: [r('day'), r('payment')] }], low: ['Recovery time', 'stopwatch', { value: .3 }], far: ['Kill switch', 'gate', { state: 'closed' }] },
      links: [MW, PI, ['pn', 'near', 'hub', 'both', 'U'], NF, NL], label: 'The repeat test asks for the due day and for a payment, and both answers are right. The kill switch goes off, and payments start again. The recovery time in the simulation is 41 seconds. Rosa gets the right day.',
      beats: [
        { hi: 'near in', hot: 'pn pi', set: { near: { rows: [r('day', 'ok'), r('payment', 'ok')] } }, note: { near: ['both right', 'mint'] }, go: [['pn', 'req'], ['pi', 'req', 1000], ['pi', 'back', 2000, 1], ['pn', 'back', 3000, 1]] },
        { hi: 'far', hot: 'nf', set: { far: { state: 'open' } }, note: { far: ['payments on', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'low', hot: 'nl', set: { low: { value: .68 } }, note: { low: ['41 seconds', 'violet'] }, go: [['nl', 'msg']] },
        { hi: 'who in', hot: 'mw pi', bot: ['Due on July 8.', 'good'], go: [['pi', 'back', 0, 1], ['mw', 'back', 1000, 1]] }] },
    { t: 'Which step do you need?', obj: { who: ROSA, hub: ROUTER(), in: OLD, near: NEW, far: ['Kill switch', 'gate', { state: 'open' }], low: ['Requests', 'form', { rows: [r('payment', 'bad')] }] },
      links: [MW, PI, PN, NF, NL], label: 'If the app writes something wrong, the kill switch comes first. If only the answers are wrong, the way back to the old version is enough. If the old version has the same fault, the way back does not help.',
      beats: [
        { hi: 'low far', hot: 'nl nf', set: { far: { state: 'closed' } }, note: { low: ['writes wrong', 'danger'], far: ['first', 'mint'] }, go: [['nl', 'poison'], ['nf', 'msg', 1000]] },
        { hi: 'hub in', hot: 'pi', set: { hub: { on: 1 }, low: { rows: [{}] }, far: { state: 'open' } }, note: { low: null, far: null, near: ['wrong answers', 'danger'], in: ['go back', 'mint'] }, go: [['pi', 'req']] },
        { hi: 'in near', hot: '', set: { hub: { on: undefined } }, note: { near: ['same fault', 'danger'], in: ['same fault', 'danger'] } }] }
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
      if (kind === 'signpost') o.arms = [phone ? 'V' : '-U', 'U', phone ? '-V' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });   // the arms: to `near`, to `in`, to `who`
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate' || kind === 'container');
      if (side) { x = o.x - 40 - w; y = o.y + 42; }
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
  window.LESSON_STAGE = { id: 'w13d10', title: 'Roll back a bad release', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['right answer', '#9fd28f'], ['data', '#efb041', 1], ['wrong day', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.887, "beats": [{"t": 0.5, "d": 3.222, "text": "Rosa asks her bill app when her power bill is due."}, {"t": 4.472, "d": 4.998, "text": "The old version says July 8, but the new one reads the day first and says August 7."}, {"t": 10.22, "d": 5.009, "text": "Money rules look at the amount and at the latest day, so they say yes to both answers."}, {"t": 15.979, "d": 2.608, "text": "Only a check against the bill itself finds the wrong day."}], "rule": ["warn", "The trap", "A wrong result can pass every rule. Compare the result with the bill itself."]}, {"dur": 20.423, "beats": [{"t": 0.5, "d": 4.866, "text": "A quarter of the requests reaches the new version, and one of its payments is on the list."}, {"t": 6.116, "d": 4.891, "text": "In our simulation, the way back takes thirty seconds, and three more wrong requests come in."}, {"t": 11.757, "d": 3.555, "text": "So the kill switch comes first, and it works after one second."}, {"t": 16.062, "d": 3.06, "text": "The app still answers questions, but no new payment starts."}], "rule": ["next", "Rule", "Stop new actions first. A traffic change takes time, and the harm goes on until it is done."]}, {"dur": 18.33, "beats": [{"t": 0.5, "d": 4.094, "text": "Each version stays saved as a revision, and a revision never changes."}, {"t": 5.344, "d": 3.222, "text": "One command sends all requests back to the old revision."}, {"t": 9.316, "d": 3.662, "text": "You keep the new revision for the search, but no request reaches it."}, {"t": 13.728, "d": 3.302, "text": "The switch is still on, so no payment starts before the test."}], "rule": ["next", "Rule", "Go back to the last good revision. Keep the bad one with no traffic, so that you can debug it."]}, {"dur": 21.564, "beats": [{"t": 0.5, "d": 4.746, "text": "The revision on each request leads you to number nine, with its wrong day."}, {"t": 5.996, "d": 4.333, "text": "Nobody said yes to it, so one cancel is enough, and the money stays."}, {"t": 11.079, "d": 4.818, "text": "A list from before the release shows two more things: a test address and a job."}, {"t": 16.646, "d": 3.618, "text": "The team removes both, and now the two lists match."}], "rule": ["insight", "Key idea", "Save the inventory before each release. After the recovery, every difference needs a reason."]}, {"dur": 17.884, "beats": [{"t": 0.5, "d": 5.216, "text": "The test asks for two known answers, the due day and a payment, and both are right."}, {"t": 6.466, "d": 2.829, "text": "Only now the switch goes off, and payments start again."}, {"t": 10.044, "d": 2.82, "text": "The clock of the drill stops at forty-one seconds."}, {"t": 13.614, "d": 2.97, "text": "And Rosa gets the right day again: July 8."}], "rule": ["insight", "Key idea", "Resume only after the tests pass, and write the recovery time down."]}, {"dur": 14.83, "beats": [{"t": 0.5, "d": 3.9, "text": "If the app writes something wrong, the switch comes first."}, {"t": 5.15, "d": 3.508, "text": "If only the answers are wrong, the way back is enough."}, {"t": 9.408, "d": 4.122, "text": "If the old version has the same fault, look at the provider and the network."}], "rule": ["tip", "Rule", "Write the name of the last good revision down after each release."]}]} };
  window.LESSON_STAGE = keep;
})();
