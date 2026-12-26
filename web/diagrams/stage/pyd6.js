/* pyd6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* pyd6 · Drills day: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/pyd6.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34], server: ['server', 'Server', 50] };
  var VIC = ['Victor', 'person', { role: 'engineer', cut: 'afro', hair: '#2F2A2A', shirt: '#7E4F5F', skin: 'tan' }];
  var r = function (label, mark) { return { label: label, mark: mark }; }, LIST = function (name, rows) { return [name, 'form', { rows: rows }]; }, FILE = ['drills.py', 'app'];
  var STEP = [
    { t: 'One drill on the clock', obj: { hub: FILE, tl: VIC, tr: LIST('Drill', [{}, {}, {}]), bl: ['Clock', 'tool'], br: ['Test', 'tool'] },
      links: [['vh', 'tl', 'hub'], ['dh', 'tr', 'hub'], ['ch', 'bl', 'hub'], ['ht', 'hub', 'br', 'both']],
      label: 'Victor takes one drill and reads what it asks for. The clock starts, and he fills the empty body. A press on Return, and the test gives its answer.',
      beats: [
        { hi: 'tl tr', hot: 'dh', set: { tr: { rows: [r('name', 'ok'), r('task', 'ok'), r('body')] } }, go: [['dh', 'mine']] },
        { hi: 'tl bl', hot: 'vh ch', note: { bl: ['1 minute', 'danger'], tl: ['types', 'violet'] }, go: [['ch', 'mine'], ['vh', 'mine', 600]] },
        { hi: 'br', hot: 'ht', set: { tr: { rows: [r('name', 'ok'), r('task', 'ok'), r('body', 'ok')] } }, note: { br: ['PASS in 0:42', 'mint'] }, go: [['ht', 'req'], ['ht', 'back', 900, 1]] }] },
    { t: 'Why memory needs work', obj: { hub: VIC, tl: ['Lesson', 'docs'], tr: ['Memory', 'vault'], br: FILE, bl: ['Closed', 'docs'] },
      links: [['lh', 'tl', 'hub'], ['mh', 'tr', 'hub'], ['hf', 'hub', 'br'], ['ch', 'bl', 'hub']],
      label: 'A page goes into the eyes, and all looks known. The page is closed, and now the line must come from inside. Each time it comes, the way to it gets shorter.',
      beats: [
        { hi: 'tl', hot: 'lh', note: { tl: ['it looks clear', 'sand'] }, go: [['lh', 'mine']] },
        { hi: 'tr bl', hot: 'mh', note: { bl: ['no help', 'danger'], tr: ['hard work', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'tr br', hot: 'mh hf', note: { tr: ['easier', 'mint'], br: ['the line', 'mint'] }, go: [['mh', 'mine'], ['hf', 'back', 700]] }] },
    { t: 'Ten basics', obj: { hub: VIC, tl: ['Ten drills', 'docs'], tr: LIST('Done', [{}, {}, {}]), bl: ['Clock', 'tool'], br: ['For later', 'docs'] },
      links: [['dh', 'tl', 'hub'], ['hd', 'hub', 'tr'], ['ch', 'bl', 'hub'], ['hl', 'hub', 'br']],
      label: 'Ten small tasks lie on the desk, a minute for each: money, blank texts, a loop with a step. Two are slow, and Victor puts them on one side.',
      beats: [
        { hi: 'tl bl', hot: 'dh ch', note: { bl: ['1 minute each', 'violet'] }, go: [['dh', 'mine'], ['ch', 'mine', 600]] },
        { hi: 'tr', hot: 'hd', set: { tr: { rows: [r('money', 'ok'), r('blank', 'ok'), r('range', 'ok')] } }, go: [['hd', 'back'], ['hd', 'back', 400], ['hd', 'back', 800]] },
        { hi: 'br', hot: 'hl', note: { br: ['two are slow', 'sand'] }, go: [['hl', 'back']] }] },
    { t: 'Twelve drills with data', obj: { hub: FILE, tl: LIST('Bills', [{}, {}, {}]), tr: LIST('Sorted', [{}, {}, {}]), bl: ['Bad text', 'docs'], br: VIC },
      links: [['bh', 'tl', 'hub'], ['hs', 'hub', 'tr'], ['xh', 'bl', 'hub'], ['vh', 'br', 'hub']],
      label: 'The list of bills goes in. It comes out sorted, summed up, or in small groups. A broken text goes in too, and the program stays alive.',
      beats: [
        { hi: 'tl', hot: 'bh', set: { tl: { rows: [r('$42'), r('$1,250'), r('$89')] } }, go: [['bh', 'mine']] },
        { hi: 'tr', hot: 'hs', set: { tr: { rows: [r('$1,250', 'ok'), r('$89', 'ok'), r('$42', 'ok')] } }, go: [['hs', 'back']] },
        { hi: 'bl hub', hot: 'xh', note: { bl: ['{oops', 'danger'], hub: ['still runs', 'mint'] }, go: [['xh', 'poison']] }] },
    { t: 'Eight drills that join ideas', obj: { hub: VIC, tl: ['Solution', 'docs'], tr: ['Test', 'tool'], br: FILE, bl: LIST('Results', [{}, {}]) },
      links: [['sh', 'tl', 'hub'], ['th', 'tr', 'hub'], ['hf', 'hub', 'br'], ['rh', 'bl', 'hub']],
      label: 'A drill fails, and the hand goes to the solution. Victor turns to the test, and it shows two results side by side. One sign is wrong, and he corrects it alone.',
      beats: [
        { hi: 'tl', hot: 'sh', note: { tl: ['not yet', 'danger'], tr: ['FAIL', 'danger'] }, go: [['sh', 'poison']] },
        { hi: 'tr bl', hot: 'th rh', set: { bl: { rows: [r('1234', 'ok'), r('4000', 'bad')] } }, go: [['th', 'mine'], ['rh', 'mine', 800]] },
        { hi: 'br', hot: 'hf', note: { br: ['one sign', 'mint'], tr: ['PASS', 'mint'] }, go: [['hf', 'back']] }] },
    { t: 'Your list, and when to repeat it', obj: { hub: VIC, tl: LIST('Log', [{}, {}, {}]), tr: ['List', 'docs'], bl: ['Calendar', 'docs'], br: FILE },
      links: [['lh', 'tl', 'hub'], ['hl', 'hub', 'tr'], ['ch', 'bl', 'hub'], ['hf', 'hub', 'br']],
      label: 'The log says which passes took too long. These few drills wait until tomorrow. Then the body is empty again, and he starts from nothing.',
      beats: [
        { hi: 'tl', hot: 'lh', set: { tl: { rows: [r('d04 38 s', 'ok'), r('d12 240 s', 'bad'), r('d16 95 s', 'ok')] } }, go: [['lh', 'mine']] },
        { hi: 'tr bl', hot: 'hl', note: { tr: ['d12', 'sand'], bl: ['1, 3, 7 days', 'violet'] }, go: [['hl', 'back']] },
        { hi: 'br', hot: 'hf', note: { br: ['empty again', 'mint'] }, go: [['hf', 'back']] }] },
    { t: 'From the drill to the ticket', obj: { hub: ['mask.py', 'app'], tl: ['Ticket', 'docs'], bl: VIC, tr: ['Tests', 'tool'], br: ['Log', 'vault'] },
      links: [['th', 'tl', 'hub'], ['vh', 'bl', 'hub'], ['ht', 'hub', 'tr', 'both'], ['hl', 'hub', 'br']],
      label: 'A ticket needs a function that Victor knows. The line is there in seconds, and the test is green. He uses the saved time for a strange number, and there he finds a hole.',
      beats: [
        { hi: 'tl', hot: 'th', note: { tl: ['hide the card', 'violet'] }, go: [['th', 'mine']] },
        { hi: 'bl tr', hot: 'vh ht', note: { tr: ['green', 'mint'] }, go: [['vh', 'mine'], ['ht', 'back', 900, 1]] },
        { hi: 'tr br', hot: 'ht hl', note: { tr: ['123: red', 'danger'], br: ['123 in full', 'danger'] }, go: [['ht', 'poison'], ['hl', 'poison', 700]] }] }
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
  window.LESSON_STAGE = { id: 'pyd6', title: 'Drills day', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['question or data', '#b79ce6'], ['fault or risk', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["pyd6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.371, "beats": [{"t": 0.5, "d": 3.137, "text": "Victor takes one drill and reads what it asks for."}, {"t": 4.387, "d": 2.719, "text": "The clock starts, and he fills the empty body."}, {"t": 7.856, "d": 3.215, "text": "A press on Return, and the test gives its answer."}], "rule": ["next", "Rule", "Type it. Never paste it."]}, {"dur": 13.193, "beats": [{"t": 0.5, "d": 2.814, "text": "A page goes into the eyes, and all looks known."}, {"t": 4.064, "d": 4.482, "text": "The page is closed, and now the line must come from inside."}, {"t": 9.296, "d": 2.597, "text": "Each time it comes, the way to it gets shorter."}], "rule": ["insight", "Key idea", "To know a line and to recognize it are two things."]}, {"dur": 12.946, "beats": [{"t": 0.5, "d": 3.611, "text": "Ten small tasks lie on the desk, a minute for each."}, {"t": 4.861, "d": 2.734, "text": "Money, blank texts, a loop with a step."}, {"t": 8.345, "d": 3.301, "text": "Two are slow, and Victor puts them on one side."}], "rule": ["tip", "Tip", "Slow today is normal."]}, {"dur": 11.824, "beats": [{"t": 0.5, "d": 1.453, "text": "The list of bills goes in."}, {"t": 2.703, "d": 3.517, "text": "It comes out sorted, summed up, or in small groups."}, {"t": 6.97, "d": 3.554, "text": "A broken text goes in too, and the program stays alive."}], "rule": ["insight", "Key idea", "Most work in an AI app is work with data."]}, {"dur": 12.935, "beats": [{"t": 0.5, "d": 3.203, "text": "A drill fails, and the hand goes to the solution."}, {"t": 4.453, "d": 3.913, "text": "Victor turns to the test, and it shows two results side by side."}, {"t": 9.116, "d": 2.52, "text": "One sign is wrong, and he corrects it alone."}], "rule": ["next", "Rule", "First the test, then the solution."]}, {"dur": 11.01, "beats": [{"t": 0.5, "d": 2.814, "text": "The log says which passes took too long."}, {"t": 4.064, "d": 2.207, "text": "These few drills wait until tomorrow."}, {"t": 7.021, "d": 2.689, "text": "Then the body is empty again, and he starts from nothing."}], "rule": ["next", "Rule", "One day, three days, one week."]}, {"dur": 13.292, "beats": [{"t": 0.5, "d": 2.42, "text": "A ticket needs a function that Victor knows."}, {"t": 3.67, "d": 3.323, "text": "The line is there in seconds, and the test is green."}, {"t": 7.742, "d": 4.25, "text": "He uses the saved time for a strange number, and there he finds a hole."}], "rule": ["warn", "The trap", "A drill has clean data. Your log has not."]}]} };
  window.LESSON_STAGE = keep;
})();
