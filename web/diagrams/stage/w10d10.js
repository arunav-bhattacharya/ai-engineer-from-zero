/* w10d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d10 · User feedback: signals, design and traps: the stage is the map of the page. Seven steps, with the names and the order of
   the seven parts (content/w10d10.tour.json). The chat page is the hub: Customer -(-V)-> Chat page; `in` (thumbs, signs, turns, votes, a trace) -(-U)->
   Chat page -(-U)-> Logs -(-U)-> `far` (the dashboard, at the end the eval set), and Logs -(-V)-> Review queue. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-108, 8, 100, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  // a laptop at 52% of its size, so that it is as large as the other things
  var laptop = function (o) { return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(.52)">' + D.Device({ x: 0, y: 0, highlight: o.highlight, screen: o.screen }) + '</g>'; };
  var OUT = { page: function (x, y) { return { x: x, y: y, a: 44, t: 8 }; }, person: G.person, form: G.form, ledger: G.ledger, gauge: G.gauge, docs: G.docs, table: function (x, y) { return G.table(x, y, 3, 2); } };
  var DRAW = { page: laptop, person: D.Person, form: D.Form, ledger: D.Ledger, gauge: D.Gauge, docs: D.Docs, table: D.Table };
  var SIDE = { form: [38, 44] }, TOP = { ledger: 40 }, HIGH = { gauge: 34 };   // how far a note stands from the centre: beside `in`, above `near`, above `far`
  var MIA = ['Customer', 'person', { role: 'customer', cut: 'afro', hair: '#1F1B1A', shirt: '#4F7F9B', skin: 'dark' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var PAGE = ['Chat page', 'page'], LOGS = ['Logs', 'ledger', { rows: 6 }], DASH = ['Dashboard', 'gauge', { value: .3 }], QUEUE = ['Review queue', 'docs'];
  var MH = ['mh', 'who', 'hub'], HI = ['hi', 'hub', 'in', 'end'], HN = ['hn', 'hub', 'near', 'end', 'V'], NF = ['nf', 'near', 'far', 'end', 'V'], NL = ['nl', 'near', 'low', 'end', 'V'], L = [MH, HI, HN, NF, NL];
  var STEP = [
    { t: 'Few people vote', obj: { who: MIA, hub: PAGE, near: LOGS, far: DASH, low: QUEUE, in: ['Thumbs', 'form', { rows: [{}, {}] }] }, links: L,
      label: 'A customer gets a wrong answer about AutoPay and does not vote. The dashboard shows only votes, and only 8 percent of the answers get one.',
      beats: [
        { hi: 'who', hot: 'mh', ask: 'When does AutoPay take the money?', bot: ['On the due date.', 'bad'], go: [['mh', 'req'], ['mh', 'poison', 1100, 1]] },
        { hi: 'who in', hot: 'hi', bot: null, set: { in: { rows: [r('up'), r('down')] } }, note: { in: ['no vote', 'danger'] }, go: [['hi', 'msg']] },
        { hi: 'near far', hot: 'nf', note: { near: ['1783 answers', 'sand'], far: ['8% have a vote', 'danger'] }, go: [['nf', 'mine']] }] },
    { t: 'Ask for a vote with care', obj: { who: MIA, hub: PAGE, near: LOGS, far: DASH, low: QUEUE, in: ['Thumbs', 'form', { rows: [{}, {}] }] }, links: L,
      label: 'The page shows two thumbs when the answer is complete. After a payment, it asks one question.',
      beats: [
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('up'), r('down')] } }, note: { in: ['one tap', 'mint'] }, go: [['hi', 'msg']] },
        { hi: 'who hub', hot: 'mh', bot: ['Did this work for you?', 'bot'], note: { in: null }, go: [['mh', 'msg', 0, 1]] }] },
    { t: 'What users do', obj: { who: MIA, hub: PAGE, near: LOGS, far: DASH, low: QUEUE, in: ['Signs', 'form', { rows: [{}, {}, {}] }] }, links: L,
      label: 'A copy is often a good sign. A stop or a second try is often a bad sign. Each sign goes to the logs with a trace id, and the dashboard shows when several signs move together.',
      beats: [
        { hi: 'in', hot: 'mh hi', set: { in: { rows: [r('copy', 'ok'), {}, {}] } }, go: [['mh', 'back'], ['hi', 'back', 1000]] },
        { hi: 'in', hot: 'mh hi', set: { in: { rows: [r('copy', 'ok'), r('stop', 'bad'), r('retry', 'bad')] } }, go: [['mh', 'poison'], ['hi', 'poison', 1000]] },
        { hi: 'near', hot: 'hn', set: { near: { rows: 8 } }, note: { near: ['sign + trace id', 'violet'] }, go: [['hn', 'mine'], ['hn', 'mine', 400]] },
        { hi: 'far', hot: 'nf', set: { far: { value: .85 } }, note: { far: ['several rise', 'danger'] }, go: [['nf', 'mine'], ['nf', 'mine', 300], ['nf', 'mine', 600]] }] },
    { t: 'The next message judges', obj: { who: MIA, hub: PAGE, near: LOGS, far: DASH, low: QUEUE, in: ['The chat', 'form', { rows: [r('turn 2'), r('turn 3')] }] }, links: L,
      label: 'The customer asks the same question again in new words. The logs count a repeat with a score of 0.56. The bad mark goes to turn 2, the answer before.',
      beats: [
        { hi: 'who', hot: 'mh', ask: 'When exactly does AutoPay take money from my account?', go: [['mh', 'req']] },
        { hi: 'near', hot: 'hn', note: { near: ['0.56, over 0.4', 'violet'] }, go: [['hn', 'req']] },
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('turn 2', 'bad'), r('turn 3')] } }, note: { in: ['turn 2 failed', 'danger'] }, go: [['hi', 'poison']] }] },
    { t: 'The votes describe the voters', obj: { who: MIA, hub: PAGE, near: LOGS, far: DASH, low: QUEUE, in: ['Votes', 'form', { rows: [r('up'), r('down', 'bad'), r('down', 'bad')] }] }, links: L,
      label: 'In the logs, 20 percent of all answers are bad, but 45 percent of the answers with a vote. Then the rate of thumbs up jumps to 100 percent, because a new page shows the thumbs only after a copy.',
      beats: [
        { hi: 'near in', hot: 'hn hi', note: { near: ['all: 20% bad', 'sand'], in: ['voted: 45% bad', 'danger'] }, go: [['hn', 'mine'], ['hi', 'poison', 600]] },
        { hi: 'who', hot: 'mh', note: { hub: ['upset: click more', 'danger'] }, go: [['mh', 'poison'], ['mh', 'poison', 350]] },
        { hi: 'far', hot: 'nf', set: { far: { value: 1 } }, note: { far: ['rate: 100%', 'mint'] }, go: [['nf', 'back']] },
        { hi: 'hub in', hot: 'hi', set: { in: { rows: [r('up', 'ok'), r('up', 'ok'), r('up', 'ok')] } }, note: { hub: ['only after a copy', 'danger'], in: ['pleased users', 'mint'] }, go: [['hi', 'back']] }] },
    { t: 'From a signal to a test', obj: { who: MIA, hub: PAGE, near: LOGS, far: ['Eval set', 'table', { rows: 3, cols: 2 }], low: QUEUE, in: ['The trace', 'form', { rows: [r('ask'), r('docs'), r('reply')] }] }, links: L,
      label: 'The worst traces and a few random ones go to a review queue. The trace of one answer shows the right help text and a wrong answer. The question becomes a new test in the eval set.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['worst + random', 'violet'] }, go: [['nl', 'mine'], ['nl', 'mine', 350]] },
        { hi: 'in', hot: 'hi', set: { in: { rows: [r('ask', 'ok'), r('docs', 'ok'), r('reply', 'bad')] } }, note: { in: ['first fault', 'danger'] }, go: [['hi', 'mine']] },
        { hi: 'far', hot: 'nf', set: { far: { hl: 2 } }, note: { far: ['one new test', 'mint'] }, go: [['nf', 'msg']] }] },
    { t: 'When to use which, dos and don’ts', obj: { who: MIA, hub: PAGE, near: LOGS, far: ['Eval set', 'table', { rows: 3, cols: 2 }], low: QUEUE, in: ['Thumbs', 'form', { rows: [r('up'), r('down')] }] }, links: L,
      label: 'The logs show where the bot fails. The eval set shows if a change helped. The thumbs show the opinion of a user.',
      beats: [
        { hi: 'near', hot: 'hn', note: { near: ['find faults', 'violet'] }, go: [['hn', 'mine']] },
        { hi: 'far', hot: 'nf', set: { far: { hl: 2 } }, note: { far: ['judge a change', 'mint'] }, go: [['nf', 'msg']] },
        { hi: 'in who', hot: 'hi mh', note: { in: ['an opinion', 'sand'] }, go: [['mh', 'req'], ['hi', 'msg', 1000]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = FORM[phone ? 'phone' : 'wide']; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    var IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k]; });
    IDS.forEach(function (k) { var p = (F.move && F.move[s] || {})[k] || F[k]; O[k] = OUT[A.obj[k][1]](p[0], p[1]); });
    var links = A.links.map(function (l) {
      return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[5] ? 'cut' : hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone && l[4] || 'U' }).svg;
    }).join('');
    var ents = IDS.map(function (k) {
      var o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], phone: phone }, A.obj[k][2], opt[k]);
      if (A.obj[k][1] === 'model' && hi[k]) o.glow = true;
      if (A.obj[k][1] === 'person') o.face = (o.x < O.hub.x) ? 'right' : 'left';
      return DRAW[A.obj[k][1]](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of `in` at its left side, the note of a high thing at `far` above it; on the phone the note of `near` above it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q) return;
      var o = O[k], kind = A.obj[k][1], x = o.x, y = G.under(o) + 23;
      if (k === 'in' && SIDE[kind]) { x = o.x - SIDE[kind][0] - wide(q.t) / 2; y = o.y + SIDE[kind][1]; }
      if (!phone && k === 'far' && HIGH[kind]) y = o.y - HIGH[kind];
      if (phone && k === 'near') y = o.y - TOP[kind];
      if (phone) x = Math.max(-172 + wide(q.t) / 2, Math.min(172 - wide(q.t) / 2, x));
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w10d10', title: 'User feedback: signals, design and traps', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good sign', '#9fd28f'], ['trace', '#b79ce6'], ['a page part or a test', '#efb041', 1], ['bad sign', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.896, "beats": [{"t": 0.5, "d": 4.327, "text": "A customer asks when AutoPay takes the money, and the bot gives a wrong date."}, {"t": 5.577, "d": 2.911, "text": "The customer reads it, and leaves the page with no vote."}, {"t": 9.238, "d": 6.358, "text": "In a practice week, only 138 of 1783 answers get a vote: about 8%."}], "rule": ["tip", "Rule", "Show how many people voted next to each rate."]}, {"dur": 9.273, "beats": [{"t": 0.5, "d": 3.704, "text": "The page shows two thumbs, but only when the answer is complete."}, {"t": 4.954, "d": 3.019, "text": "After a scheduled payment, it asks one question."}], "rule": ["next", "Rule", "Ask late, and ask for one tap."]}, {"dur": 17.388, "beats": [{"t": 0.5, "d": 3.509, "text": "Every user leaves signs: a copy is often a good one."}, {"t": 4.759, "d": 3.35, "text": "A stop, or a second try, is often a bad one."}, {"t": 8.859, "d": 3.567, "text": "Each sign goes to the logs, with the trace id of its answer."}, {"t": 13.176, "d": 2.912, "text": "On the dashboard, look for several signs that move together."}], "rule": ["warn", "The trap", "Never trust one signal alone."]}, {"dur": 13.799, "beats": [{"t": 0.5, "d": 3.36, "text": "The customer asks the same question again, in new words."}, {"t": 4.61, "d": 4.412, "text": "The two questions share many words, so a small script counts a repeat."}, {"t": 9.772, "d": 2.727, "text": "The bad mark goes to the answer before it, in turn 2."}], "rule": ["tip", "Rule", "Charge the next message to the answer before it."]}, {"dur": 20.936, "beats": [{"t": 0.5, "d": 5.382, "text": "Of all answers, 20% were bad, but of the answers with a vote, 45%."}, {"t": 6.632, "d": 3.568, "text": "Upset users vote more, so the votes describe the voters."}, {"t": 10.951, "d": 3.117, "text": "Then the rate of thumbs up jumps to 100% in one day."}, {"t": 14.818, "d": 4.818, "text": "A new page shows the thumbs only after a copy, so mostly pleased users vote."}], "rule": ["warn", "The trap", "Compare rates only within one version of the page."]}, {"dur": 16.413, "beats": [{"t": 0.5, "d": 4.535, "text": "The worst traces go to a review queue, plus a few random ones with no vote."}, {"t": 5.785, "d": 4.46, "text": "One trace shows the first fault: the answer does not match the help text."}, {"t": 10.996, "d": 4.117, "text": "The question becomes a test, and the tests decide if a change helped."}], "rule": ["next", "Rule", "Feedback picks the traces. The eval set judges."]}, {"dur": 11.907, "beats": [{"t": 0.5, "d": 2.828, "text": "To find faults, read the signals in the logs."}, {"t": 4.078, "d": 2.708, "text": "To judge a change, run the eval set."}, {"t": 7.536, "d": 3.071, "text": "To hear an opinion, ask the user, with one tap."}], "rule": ["insight", "Key idea", "Each question has its own kind of feedback."]}]} };
  window.LESSON_STAGE = keep;
})();
