/* w15d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d2 · Put the helper in a harness: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w15d2.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34], server: ['server', 'Server', 50] };
  var MIA = ['Mia', 'person', { role: 'engineer', cut: 'bob', hair: '#5A3A28', shirt: '#6F87B0', skin: 'light' }];
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'short', hair: '#4A2E22', shirt: '#7C6AA8', skin: 'tan' }], HUMAN = ['Person', 'person', { role: 'manager', cut: 'long', hair: '#D9B98A', shirt: '#6A7A90', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; }, AI = ['Model', 'model', { mat: 'purple' }], HARN = ['Harness', 'app'], TOOL = ['Bank tools', 'tool'], LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'The loop and the code around it', obj: { hub: ['Loop', 'app'], tl: AI, tr: TOOL, bl: MIA, br: ['Harness', 'vault'] },
      links: [['lm', 'hub', 'tl', 'both'], ['lt', 'hub', 'tr', 'both'], ['mh', 'bl', 'hub'], ['hl', 'br', 'hub']],
      label: 'The loop asks the model, and the model asks for a tool. It asks for the same tool again and again. Mia puts a second program around the loop, and this one can say stop.',
      beats: [
        { hi: 'tl tr', hot: 'lm lt', go: [['lm', 'req'], ['lm', 'back', 700, 1], ['lt', 'req', 1400]] },
        { hi: 'hub', hot: 'lt', note: { hub: ['in a circle', 'danger'], tr: ['the same call', 'sand'] }, go: [['lt', 'poison'], ['lt', 'poison', 500], ['lt', 'poison', 1000]] },
        { hi: 'bl br', hot: 'hl', note: { hub: ['ends', 'mint'], br: ['can say stop', 'mint'] }, go: [['hl', 'mine']] }] },
    { t: 'Limits for a run', obj: { hub: HARN, tl: AI, tr: LIST('Limits', [{}, {}, {}]), bl: MIA, br: HUMAN },
      links: [['mh', 'tl', 'hub'], ['hl', 'hub', 'tr'], ['ih', 'bl', 'hub'], ['hp', 'hub', 'br']],
      label: 'Each call adds one to the counter and some tokens to the bill. The harness compares both with the limits. One limit is full, so the run stops and a person gets the case.',
      beats: [
        { hi: 'tl', hot: 'mh', note: { tl: ['+1 call', 'violet'] }, go: [['mh', 'mine'], ['mh', 'mine', 500]] },
        { hi: 'tr', hot: 'hl', set: { tr: { rows: [r('calls', 'ok'), r('tokens', 'ok'), r('time', 'ok')] } }, go: [['hl', 'back']] },
        { hi: 'tr br', hot: 'hp', set: { tr: { rows: [r('calls', 'bad'), r('tokens', 'ok'), r('time', 'ok')] } }, note: { hub: ['stop', 'danger'], br: ['takes the case', 'mint'] }, go: [['hp', 'back', 500]] }] },
    { t: 'A clear word for a failure', obj: { hub: HARN, tl: AI, tr: ['Bank', 'vault'], br: ['Reply', 'docs'], bl: MIA },
      links: [['mh', 'tl', 'hub', 'both'], ['hb', 'hub', 'tr', 'both'], ['rh', 'br', 'hub'], ['ih', 'bl', 'hub']],
      label: 'The model asks the bank for a bill. The bank says OK, and the envelope is empty. The harness writes FAILED on it, so the model does not invent the amount.',
      beats: [
        { hi: 'tl', hot: 'mh hb', note: { tl: ['which amount?', 'violet'] }, go: [['mh', 'mine'], ['hb', 'req', 900]] },
        { hi: 'tr br', hot: 'hb', note: { tr: ['OK', 'sand'], br: ['empty', 'danger'] }, go: [['hb', 'poison', 0, 1]] },
        { hi: 'hub tl', hot: 'mh', note: { hub: ['FAILED', 'danger'], tl: ['does not guess', 'mint'] }, go: [['mh', 'back', 0, 1]] }] },
    { t: 'Stop the repeats', obj: { hub: HARN, tl: AI, tr: LIST('Done', [{}, {}, {}]), br: TOOL, bl: ['Report', 'docs'] },
      links: [['mh', 'tl', 'hub', 'both'], ['hl', 'hub', 'tr'], ['ht', 'hub', 'br'], ['hr', 'hub', 'bl']],
      label: 'Each call with a result goes into a list. The model asks for an old one, and the harness shows the list. The second time, the tools go away and the model must write.',
      beats: [
        { hi: 'tr br', hot: 'ht hl', set: { tr: { rows: [r('customer', 'ok'), r('bill', 'ok'), r('late fee', 'ok')] } }, go: [['ht', 'back'], ['hl', 'back', 800]] },
        { hi: 'tl hub', hot: 'mh', note: { tl: ['late fee?', 'sand'], hub: ['in the list', 'violet'] }, go: [['mh', 'mine'], ['mh', 'back', 900, 1]] },
        { hi: 'br bl', hot: 'hr', note: { br: ['closed', 'danger'], bl: ['now write', 'mint'] }, go: [['hr', 'back']] }] },
    { t: 'Save and swap', obj: { hub: ['Good file', 'vault'], tl: ['Program', 'app'], tr: ['New file', 'docs'], bl: MIA, br: ['Next', 'app'] },
      links: [['pf', 'tl', 'hub'], ['nh', 'tr', 'hub'], ['mh', 'bl', 'hub'], ['hn', 'hub', 'br']],
      label: 'The program writes its state into a new file. When the last line is written, the new file takes the old place. The program stops, and the next one starts from the good file.',
      beats: [
        { hi: 'tl tr', note: { tr: ['half written', 'sand'], hub: ['not touched', 'mint'] } },
        { hi: 'tr hub', hot: 'nh', note: { tr: ['complete', 'mint'], hub: ['now new', 'mint'] }, go: [['nh', 'mine']] },
        { hi: 'tl br', hot: 'hn', note: { tl: ['stopped', 'danger'], br: ['goes on', 'mint'] }, go: [['hn', 'back']] }] },
    { t: 'The test of the harness', obj: { hub: HARN, bl: MIA, tl: ['Test', 'tool'], tr: LIST('File', [{}, {}]), br: AI },
      links: [['th', 'tl', 'hub'], ['ih', 'bl', 'hub'], ['hf', 'hub', 'tr', 'both'], ['ha', 'hub', 'br']],
      label: 'Mia starts a run, and her test kills it on purpose. The file still has the first two calls. The second start makes only the calls that are missing.',
      beats: [
        { hi: 'bl tl', hot: 'ih th', note: { hub: ['killed in call 3', 'danger'] }, go: [['ih', 'mine'], ['th', 'poison', 900]] },
        { hi: 'tr', hot: 'hf', set: { tr: { rows: [r('call 1', 'ok'), r('call 2', 'ok')] } }, note: { tr: ['still here', 'mint'] }, go: [['hf', 'back', 0, 1]] },
        { hi: 'hub br', hot: 'ha', note: { hub: ['resume', 'mint'], br: ['call 3, call 4', 'violet'] }, go: [['ha', 'back'], ['ha', 'back', 700]] }] },
    { t: 'More runs end, and more are wrong', obj: { hub: HARN, tl: ['Stopped run', 'docs'], bl: HUMAN, br: ['Letter', 'docs'], tr: CUST },
      links: [['sh', 'tl', 'hub'], ['hp', 'hub', 'bl'], ['hl', 'hub', 'br'], ['hc', 'hub', 'tr']],
      label: 'A run that stops goes to a person, who looks at it. A run that ends goes straight to the customer. Nobody read it, and the customer finds the fault.',
      beats: [
        { hi: 'tl bl', hot: 'sh hp', note: { bl: ['looks at it', 'mint'] }, go: [['sh', 'mine'], ['hp', 'back', 900]] },
        { hi: 'br tr', hot: 'hl hc', note: { br: ['it ended', 'sand'] }, go: [['hl', 'back'], ['hc', 'back', 900]] },
        { hi: 'tr', hot: 'hc', note: { br: ['nobody read it', 'danger'], tr: ['I paid!', 'danger'] }, go: [['hc', 'poison']] }] },
    { t: 'What your app needs', obj: { hub: ['Your app', 'app'], tl: AI, tr: TOOL, br: ['Door', 'vault'], bl: MIA },
      links: [['mh', 'tl', 'hub'], ['ht', 'hub', 'tr'], ['hd', 'hub', 'br'], ['ih', 'bl', 'hub']],
      label: 'Your app starts with one time limit. When it gets tools, it needs the stop for repeats. When it sends something out, it needs a check at the door.',
      beats: [
        { hi: 'tl', hot: 'mh', note: { tl: ['time limit', 'violet'] }, go: [['mh', 'mine']] },
        { hi: 'tr', hot: 'ht', note: { tr: ['no repeats', 'violet'] }, go: [['ht', 'back']] },
        { hi: 'br', hot: 'hd', note: { br: ['a check', 'mint'] }, go: [['hd', 'back']] }] }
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
  window.LESSON_STAGE = { id: 'w15d2', title: 'Put the helper in a harness', level: 'Advanced',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['question or data', '#b79ce6'], ['fault or risk', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.848, "beats": [{"t": 0.5, "d": 4.089, "text": "The loop asks the model, and the model asks for a tool."}, {"t": 5.339, "d": 3.299, "text": "It asks for the same tool once more, and then again."}, {"t": 9.388, "d": 4.16, "text": "Mia puts a second program around the loop, and this one can say stop."}], "rule": ["insight", "Key idea", "The loop works. The harness decides if it may go on."]}, {"dur": 12.734, "beats": [{"t": 0.5, "d": 3.235, "text": "Each call adds one to the counter and some tokens to the bill."}, {"t": 4.485, "d": 2.956, "text": "The harness compares both with the limits before the next call."}, {"t": 8.191, "d": 3.243, "text": "One limit is full, so the run stops, and a person gets the case."}], "rule": ["next", "Rule", "Everything that can grow gets a limit."]}, {"dur": 14.134, "beats": [{"t": 0.5, "d": 2.315, "text": "The model asks the bank for a bill."}, {"t": 3.565, "d": 3.871, "text": "The bank says OK, and the envelope is empty."}, {"t": 8.186, "d": 4.648, "text": "The harness writes FAILED on it, so the model does not invent the amount."}], "rule": ["warn", "The trap", "An empty OK looks like success."]}, {"dur": 13.643, "beats": [{"t": 0.5, "d": 2.395, "text": "Each call with a result goes into a list."}, {"t": 3.645, "d": 3.404, "text": "The model asks for an old one, and the harness shows the list."}, {"t": 7.799, "d": 4.543, "text": "It happens a second time, so the tool box closes and only the pen is left."}], "rule": ["next", "Rule", "Two repeats, then no tools."]}, {"dur": 12.901, "beats": [{"t": 0.5, "d": 2.468, "text": "The program writes its state into a new file."}, {"t": 3.718, "d": 3.711, "text": "When the last line is written, the new file takes the old place."}, {"t": 8.179, "d": 3.422, "text": "The program stops, and the next one starts from the good file."}], "rule": ["insight", "Key idea", "At no moment is the good file broken."]}, {"dur": 11.489, "beats": [{"t": 0.5, "d": 3.081, "text": "Mia starts a run, and her test kills it on purpose."}, {"t": 4.331, "d": 2.468, "text": "The file still has the first two calls."}, {"t": 7.548, "d": 2.641, "text": "The second start makes only the calls that are missing."}], "rule": ["tip", "Tip", "Make the crash yourself, before the server does."]}, {"dur": 11.829, "beats": [{"t": 0.5, "d": 3.025, "text": "A run that stops goes to a person, who looks at it."}, {"t": 4.275, "d": 2.768, "text": "A run that ends goes straight to the customer."}, {"t": 7.793, "d": 2.736, "text": "Nobody read it, and the customer finds the fault."}], "rule": ["warn", "The trap", "An end is not a proof."]}, {"dur": 11.09, "beats": [{"t": 0.5, "d": 2.146, "text": "Your app starts with one time limit."}, {"t": 3.396, "d": 3.299, "text": "When it gets tools, it needs the stop for repeats."}, {"t": 7.445, "d": 2.345, "text": "When it sends something out, it needs a check at the door."}], "rule": ["tip", "Tip", "Add one part when the need for it comes."]}]} };
  window.LESSON_STAGE = keep;
})();
