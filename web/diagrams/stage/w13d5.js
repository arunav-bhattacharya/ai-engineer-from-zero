/* w13d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d5 · Demo notes: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w13d5.tour.json).
   The thing that Zoe makes in the step is the hub: the video, the shot list, the README, the recording. In step 5 it is the live helper;
   hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`; `who` and `in` stand at the right of the hub. The places are the same as in
   w12d2 to w13d2. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { app: G.app, container: G.container, dice: G.dice, form: G.form, gate: G.gate, gauge: G.gauge, globe: G.globe, key: G.key, ledger: G.ledger, mic: G.mic, person: G.person, photo: G.photo, receipt: G.receipt, stopwatch: G.stopwatch, table: function (x, y, o) { return G.table(x, y, o.rows, o.cols); }, tool: G.tool };
  var DRAW = { app: D.App, container: D.Container, dice: D.Dice, form: D.Form, gate: D.Gate, gauge: D.Gauge, globe: D.Globe, key: D.Key, ledger: D.Ledger, mic: D.Mic, person: D.Person, photo: D.Photo, receipt: D.Receipt, stopwatch: D.Stopwatch, table: D.Table, tool: D.Tool };
  var TOP = { app: 44, container: 44, dice: 36, form: 34, gate: 40, gauge: 42, globe: 46, key: 34, ledger: 40, mic: 50, person: 62, photo: 40, receipt: 34, stopwatch: 42, table: 44, tool: 34 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var KATE = ['Kate', 'person', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'], IP = ['pi', 'in', 'hub', 'end'];
  var STEP = [
    { t: 'A demo is a trailer', obj: { who: KATE, in: ZOE, hub: ['Demo video', 'photo'], near: ['A payment', 'receipt', { lines: 2, total: '$235' }], far: ['The guard', 'gate', { state: 'closed' }], low: ['Scorecard', 'table', { rows: 3, cols: 3 }] },
      links: [MW, IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'none', 'U'], ['nl', 'low', 'near', 'none', 'U']], label: 'Kate opens the demo video and gives it two minutes. The video shows three scenes: a payment that a person approves, an attack that is blocked, and the scorecard.',
      beats: [
        { hi: 'who', hot: 'mw', note: { hub: ['two minutes', 'sand'] }, go: [['mw', 'req']] },
        { hi: 'near', hot: 'pn', note: { near: ['with a yes', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'far', hot: 'nf', note: { far: ['attack blocked', 'mint'] }, go: [['nf', 'poison']] },
        { hi: 'low', hot: 'nl', set: { low: { status: ['ok', 'ok', 'bad'] } }, note: { low: ['the numbers', 'violet'] }, go: [['nl', 'msg']] }] },
    { t: 'Write the shots first', obj: { who: ZOE, in: ['Demo video', 'photo'], hub: ['Shot list', 'form', { rows: [r('0:00'), r('0:10'), r('0:30'), r('1:00')] }], near: ['Two minutes', 'stopwatch', { value: .3 }], far: ['Blocked attack', 'gate', { state: 'closed' }], low: ['Late-fee answer', 'dice', { value: 1 }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'none', 'V'], ['nl', 'near', 'low', 'none', 'V']], label: 'Zoe writes a shot list with a time on each line. Seven shots fit into two minutes. The blocked attack fails the same way each time. The late-fee answer fails one time in three.',
      beats: [
        { hi: 'who hub', hot: 'mw', note: { hub: ['one line, one screen', 'violet'] }, go: [['mw', 'msg']] },
        { hi: 'near', hot: 'pn', set: { near: { value: .99 } }, note: { near: ['seven shots', 'violet'] }, go: [['pn', 'msg']] },
        { hi: 'far', hot: 'nf', note: { far: ['the same each time', 'mint'] }, go: [['nf', 'back', 0, 1]] },
        { hi: 'low', hot: '', note: { low: ['1 time in 3', 'danger'] } }] },
    { t: 'Pick the recorder', obj: { who: ZOE, hub: ['README', 'form', { rows: [r('GIF'), r('video')] }], near: ['VHS', 'app', { mat: 'green' }], far: ['The tape', 'ledger', { rows: 6 }], low: ['New code', 'tool'], in: ['Screen + voice', 'mic'] },
      links: [MW, IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { in: [[-84, 36], [-78, 30]] }, label: 'Zoe writes each key press into a tape. The tool VHS plays the tape and writes a GIF for the README. After a code change the tape runs again. A recording of the screen with the voice is linked below the GIF.',
      beats: [
        { hi: 'far near', hot: 'nf', note: { far: ['each key press', 'violet'] }, go: [['nf', 'msg']] },
        { hi: 'hub', hot: 'pn', set: { hub: { rows: [r('GIF', 'ok'), r('video')] } }, note: { hub: ['a short GIF', 'mint'] }, go: [['pn', 'back']] },
        { hi: 'low near', hot: 'nl pn', note: { low: ['play it again', 'violet'] }, go: [['nl', 'msg'], ['pn', 'back', 1000]] },
        { hi: 'in', hot: 'pi', set: { hub: { rows: [r('GIF', 'ok'), r('video', 'ok')] } }, note: { hub: null, in: ['a linked video', 'mint'] }, go: [['pi', 'msg']] }] },
    { t: 'Check before you upload', obj: { who: ZOE, in: ['GitHub', 'globe'], hub: ['Recording', 'photo'], near: ['Check script', 'app', { mat: 'green' }], far: ['File size', 'gauge', { value: .2 }], low: ['A key', 'key'] },
      links: [MW, PI, ['pn', 'hub', 'near', 'both', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'none', 'V', '', 'cut']], label: 'A recording keeps everything that was on the screen. A script checks the file size, but it cannot see a key in the picture. So Zoe watches the video before it goes to GitHub.',
      beats: [
        { hi: 'who hub', hot: 'mw', note: { hub: ['keeps everything', 'danger'] }, go: [['mw', 'msg']] },
        { hi: 'near far', hot: 'pn nf', set: { far: { value: .6 } }, note: { far: ['at most 10 MB', 'violet'] }, go: [['pn', 'req'], ['nf', 'req', 1000]] },
        { hi: 'low', hot: '', note: { low: ['not seen', 'danger'] } },
        { hi: 'who in', hot: 'mw pi', note: { hub: ['watched once', 'mint'] }, go: [['mw', 'back', 0, 1], ['pi', 'back', 1000]] }] },
    { t: 'Plan the live demo', obj: { who: KATE, in: ZOE, hub: ['Live helper', 'container'], near: ['Demo notes', 'form', { rows: [r('reset'), r('wake up'), r('plan B')] }], far: ['Its trace', 'ledger', { rows: 8 }], low: ['Demo video', 'photo'] },
      links: [MW, IP, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], move: { phone: { ask: [-101, 8, 104, 'bl'] } }, label: 'Kate asks for a live demo. The notes of Zoe say to reset the data and to wake the host first. If the helper stops, Zoe opens its trace, and the video waits as plan B.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'Can you show it live?', go: [['mw', 'req']] },
        { hi: 'near in', hot: 'pn', set: { near: { rows: [r('reset', 'ok'), r('wake up', 'ok'), r('plan B')] } }, note: { near: ['before the call', 'violet'], hub: ['clean and awake', 'mint'] }, go: [['pn', 'msg']] },
        { hi: 'far hub', hot: 'nf', note: { hub: ['it stops', 'danger'], far: ['says why', 'mint'] }, go: [['nf', 'req']] },
        { hi: 'low', hot: 'nl', set: { near: { rows: [r('reset', 'ok'), r('wake up', 'ok'), r('plan B', 'ok')] } }, note: { low: ['in the next tab', 'mint'] }, go: [['nl', 'req']] }] }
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
      if (kind === 'signpost') o.arms = ['-U', phone ? 'V' : '-V', phone ? 'U' : 'V'].map(function (d, i) { return { dir: d, on: o.on === i }; });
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
  window.LESSON_STAGE = { id: 'w13d5', title: 'Demo notes', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 19.066, "beats": [{"t": 0.5, "d": 3.434, "text": "Kate opens the demo video, and she gives it two minutes."}, {"t": 4.684, "d": 4.135, "text": "Scene one is a payment that goes right, because a person says yes."}, {"t": 9.569, "d": 4.274, "text": "Scene two is an attack that the helper blocks, and that builds trust."}, {"t": 14.593, "d": 3.173, "text": "Scene three shows the numbers of the last eval run."}], "rule": ["insight", "Key idea", "A demo has one job: the reviewer believes the README."]}, {"dur": 19.951, "beats": [{"t": 0.5, "d": 3.706, "text": "Zoe writes a shot list first, with one line for each screen."}, {"t": 4.956, "d": 3.785, "text": "Seven shots fit into two minutes, and each one gets a sentence or two."}, {"t": 9.491, "d": 4.072, "text": "The blocked attack looks the same each time, so it is a good scene."}, {"t": 14.313, "d": 4.339, "text": "The late-fee question fails one time in three, so it costs many takes."}], "rule": ["warn", "Rule", "Show a failure that fails the same way every time."]}, {"dur": 19.699, "beats": [{"t": 0.5, "d": 4.824, "text": "Zoe writes each key press into a tape, and a tool plays it in a terminal."}, {"t": 6.074, "d": 2.997, "text": "The tool writes a short GIF for the top of the README."}, {"t": 9.821, "d": 4.503, "text": "After a code change, she plays the tape again, and the demo is true again."}, {"t": 15.073, "d": 3.326, "text": "For the full tour, she records the screen with her voice, and links it."}], "rule": ["tip", "Rule", "Put the short GIF on top, and link the full video under it."]}, {"dur": 21.309, "beats": [{"t": 0.5, "d": 4.393, "text": "A recording keeps everything on the screen, also a key or a real name."}, {"t": 5.643, "d": 4.221, "text": "A script checks the size of the file, because GitHub has a limit."}, {"t": 10.614, "d": 4.26, "text": "But the script cannot see pixels, so it misses a key in the picture."}, {"t": 15.624, "d": 4.385, "text": "So Zoe watches the whole video one time, and only then uploads it."}], "rule": ["warn", "Rule", "Watch every recording once yourself before you upload it."]}, {"dur": 17.252, "beats": [{"t": 0.5, "d": 2.777, "text": "Later, Kate asks to see the helper live."}, {"t": 4.027, "d": 4.484, "text": "Zoe has her notes: she resets the data, and wakes the host before the call."}, {"t": 9.261, "d": 3.719, "text": "If the helper stops, she opens its trace and explains what happened."}, {"t": 13.73, "d": 2.222, "text": "And the recorded video waits in the next tab."}], "rule": ["insight", "Key idea", "A failure with a plan shows that you can find a fault."]}]} };
  window.LESSON_STAGE = keep;
})();
