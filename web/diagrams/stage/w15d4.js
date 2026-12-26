/* w15d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w15d4 · Repair only the failed branch: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w15d4.tour.json). A star, with the engine of w00s: the graph or the store in the middle, and four places around it:
   `tl`, `tr`, `bl`, `br`. Mia, the customer or the letter stands at `tr`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubble of the person at `tr` and of the app, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -152, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'], bot: [10, -126, 180, 'none'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'], bot: [14, -128, 140, 'none'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], shelf: ['shelf', 'Shelf', 66],
    ledger: ['ledger', 'Ledger', 34], tool: ['tool', 'Tool', 38], gpu: ['gpu', 'Gpu', 40], box: ['container', 'Container', 40] };
  var MIA = ['Mia', 'person', { role: 'person', cut: 'bob', hair: '#5A3A28', shirt: '#4F6E9A', skin: 'light' }], CUS = ['Customer', 'person', { role: 'person', cut: 'bob', hair: '#B0703C', shirt: '#7A8F6A', skin: 'light' }];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'One wrong fee, and all of it again', obj: { hub: ['Report', 'form', { rows: [r('10 fields'), r('fee')] }], tr: CUS, tl: ['Checker', 'tool'], bl: ['Model', 'model'], br: ['Cost', 'docs'] },
      links: [['ch', 'tl', 'hub'], ['mh', 'bl', 'hub', 'both'], ['hc', 'hub', 'tr'], ['hp', 'hub', 'br']],
      label: 'The checker finds one red field. Everything goes back to the start. Eleven fields come out again, and ten of them look like before.',
      beats: [
        { hi: 'tl hub', hot: 'ch', set: { hub: { rows: [r('10 fields', 'ok'), r('fee', 'bad')] } }, go: [['ch', 'req']] },
        { hi: 'bl', hot: 'mh', note: { tr: ['waits', 'sand'] }, go: [['mh', 'back', 0, 1]] },
        { hi: 'hub br', hot: 'mh hp', set: { hub: { rows: [r('10 fields', 'ok'), r('fee', 'ok')] } }, note: { br: ['8,000 tokens', 'danger'] }, go: [['mh', 'req'], ['hp', 'write', 900]] }] },
    { t: 'Four parts, and who reads whom', obj: { hub: ['Money', 'form', { rows: [r('fees'), r('total')] }], tr: ['Letter', 'docs'], tl: ['Data', 'ledger', { rows: 5 }], bl: ['Plan', 'form', { rows: [r('action'), r('date')] }], br: ['Facts', 'form', { rows: [r('ids'), r('amount')] }] },
      links: [['dm', 'tl', 'hub'], ['pm', 'bl', 'hub'], ['ml', 'hub', 'tr']],
      label: 'Code puts the data on the table. Each part takes only what it reads. The arrows show who waits for whom.',
      beats: [
        { hi: 'tl', hot: '', note: { tl: ['by code', 'mint'] } },
        { hi: 'bl br', hot: 'dm', set: { bl: { rows: [r('action', 'ok'), r('date', 'ok')] }, br: { rows: [r('ids', 'ok'), r('amount', 'ok')] } }, go: [['dm', 'req']] },
        { hi: 'hub tr', hot: 'pm ml', set: { hub: { rows: [r('fees', 'ok'), r('total', 'ok')] } }, note: { tr: ['the last one', 'violet'] }, go: [['pm', 'req'], ['ml', 'req', 900]] }] },
    { t: 'A key for each part', obj: { hub: ['Graph', 'app'], tr: ['Model', 'model'], tl: ['Money', 'form', { rows: [r('new key')] }], bl: ['Plan', 'form', { rows: [r('old key')] }], br: ['Store', 'shelf'] },
      links: [['mg', 'tl', 'hub'], ['pg', 'bl', 'hub'], ['gm', 'hub', 'tr', 'both'], ['gs', 'hub', 'br', 'both']],
      label: 'Each part carries a key. A fault changes one key, and one door opens. The other results wait in the store.',
      beats: [
        { hi: 'tl bl', hot: 'mg pg', go: [['mg', 'req'], ['pg', 'req', 500]] },
        { hi: 'tl tr', hot: 'gm', set: { tl: { rows: [r('new key', 'bad')] } }, note: { tr: ['1 call', 'sand'] }, go: [['gm', 'req'], ['gm', 'back', 900, 1]] },
        { hi: 'bl br', hot: 'gs', set: { bl: { rows: [r('old key', 'ok')] } }, note: { br: ['no call', 'mint'] }, go: [['gs', 'req'], ['gs', 'back', 800, 1]] }] },
    { t: 'Then the sums go wrong', obj: { hub: ['Money', 'form', { rows: [r('fee 1'), r('fee 2'), r('total')] }], tr: CUS, tl: ['Model', 'model'], bl: ['Prompt', 'docs'], br: ['Checker', 'tool'] },
      links: [['mh', 'tl', 'hub'], ['pm', 'bl', 'hub'], ['hc', 'hub', 'br', 'both'], ['hu', 'hub', 'tr']],
      label: 'The money part writes three numbers. One gets better, and another one breaks. The graph gives up, and the customer waits.',
      beats: [
        { hi: 'tl hub', hot: 'mh', set: { hub: { rows: [r('fee 1', 'bad'), r('fee 2', 'ok'), r('total', 'ok')] } }, go: [['mh', 'req']] },
        { hi: 'hub bl', hot: 'pm mh', set: { hub: { rows: [r('fee 1', 'ok'), r('fee 2', 'bad'), r('total', 'ok')] } }, go: [['pm', 'req'], ['mh', 'poison', 800]] },
        { hi: 'br tr', hot: 'hc', note: { br: ['stop', 'danger'], tr: ['no answer', 'sand'] }, go: [['hc', 'poison']] }] },
    { t: 'Give the sums to code', obj: { hub: ['Report', 'form', { rows: [r('facts'), r('plan'), r('money'), r('letter')] }], tr: CUS, tl: ['Code', 'tool'], bl: ['Model', 'model'], br: ['Checker', 'tool', { mat: 'purple' }] },
      links: [['ch', 'tl', 'hub'], ['mh', 'bl', 'hub'], ['hk', 'hub', 'br', 'both'], ['hu', 'hub', 'tr']],
      label: 'The facts and the money go to a small program. For words, the model is still there. Twenty-nine runs reach the end again.',
      beats: [
        { hi: 'tl', hot: 'ch', set: { hub: { rows: [r('facts', 'ok'), r('plan'), r('money', 'ok'), r('letter')] } }, note: { tl: ['copy, sum', 'mint'] }, go: [['ch', 'write']] },
        { hi: 'bl', hot: 'mh', set: { hub: { rows: [r('facts', 'ok'), r('plan', 'ok'), r('money', 'ok'), r('letter', 'ok')] } }, note: { bl: ['words', 'violet'] }, go: [['mh', 'req']] },
        { hi: 'br tr', hot: 'hk hu', note: { br: ['29 of 36', 'mint'] }, go: [['hk', 'req'], ['hu', 'req', 900]] }] },
    { t: 'What really saved the money', obj: { hub: ['Money', 'form', { rows: [r('sum')] }], tr: ['Letter', 'docs'], tl: ['Facts', 'docs'], bl: ['Plan', 'docs'], br: MIA },
      links: [['pm', 'bl', 'hub'], ['ml', 'hub', 'tr']],
      label: 'A fault in the plan pulls the others with it. A fault in the letter stays alone. In our runs, the plan failed.',
      beats: [
        { hi: 'bl hub tr', hot: 'pm ml', note: { bl: ['3 parts', 'danger'] }, go: [['pm', 'poison'], ['ml', 'poison', 900]] },
        { hi: 'tr', hot: '', note: { tr: ['1 part', 'sand'] } },
        { hi: 'br bl', hot: 'pm', note: { br: ['sees why', 'mint'] }, go: [['pm', 'req']] }] },
    { t: 'When a split is worth it', obj: { hub: ['Your task', 'app'], tr: MIA, tl: ['Short answer', 'docs'], bl: ['Long report', 'shelf'], br: ['Code', 'tool'] },
      links: [['mt', 'tr', 'hub'], ['a', 'hub', 'tl'], ['b', 'hub', 'bl'], ['c', 'hub', 'br']],
      label: 'A short answer goes out as a whole. A long one goes into four boxes. The sums leave the prompt first.',
      beats: [
        { hi: 'tl', hot: 'a', note: { tl: ['as a whole', 'mint'] }, go: [['a', 'req']] },
        { hi: 'bl', hot: 'b', note: { bl: ['4 parts', 'violet'] }, go: [['b', 'write'], ['b', 'write', 250], ['b', 'write', 500]] },
        { hi: 'br tr', hot: 'c mt', note: { br: ['sums first', 'mint'] }, go: [['mt', 'req'], ['c', 'write', 900]] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s]; if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']);
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot, k: k };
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
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: 'bot', tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w15d4', title: 'Repair only the failed branch', level: 'Beginner',
    legend: [['call', '#f3b47f'], ['answer', '#9fd28f'], ['data', '#b79ce6'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w15d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 10.659, "beats": [{"t": 0.5, "d": 2.013, "text": "The checker finds one red field."}, {"t": 3.263, "d": 1.51, "text": "Everything goes back to the start."}, {"t": 5.523, "d": 3.837, "text": "Eleven fields come out again, and ten of them look like before."}], "rule": ["warn", "The trap", "You pay for the fields that were right."]}, {"dur": 9.146, "beats": [{"t": 0.5, "d": 1.934, "text": "Code puts the data on the table."}, {"t": 3.184, "d": 2.066, "text": "Each part takes only what it reads."}, {"t": 6.001, "d": 1.845, "text": "The arrows show who waits for whom."}], "rule": ["insight", "Key idea", "What a part reads decides when it runs again."]}, {"dur": 10.215, "beats": [{"t": 0.5, "d": 1.487, "text": "Each part carries a key."}, {"t": 2.737, "d": 3.41, "text": "A fault changes one key, and one door opens."}, {"t": 6.897, "d": 2.018, "text": "The other results wait in the store."}], "rule": ["next", "Rule", "Same prompt, same key, no call."]}, {"dur": 8.983, "beats": [{"t": 0.5, "d": 1.654, "text": "The money part writes three numbers."}, {"t": 2.904, "d": 2.017, "text": "One gets better, and another one breaks."}, {"t": 5.671, "d": 2.012, "text": "The graph gives up, and the customer waits."}], "rule": ["warn", "Watch for", "A few words in the prompt move the sum."]}, {"dur": 10.125, "beats": [{"t": 0.5, "d": 2.607, "text": "The facts and the money go to a small program."}, {"t": 3.857, "d": 2.253, "text": "For words, the model is still there."}, {"t": 6.859, "d": 1.965, "text": "Twenty-nine runs reach the end again."}], "rule": ["next", "Rule", "Words to the model, sums to code."]}, {"dur": 9.503, "beats": [{"t": 0.5, "d": 2.343, "text": "A fault in the plan pulls the others with it."}, {"t": 3.593, "d": 1.742, "text": "A fault in the letter stays alone."}, {"t": 6.085, "d": 2.118, "text": "In our runs, the plan failed."}], "rule": ["insight", "Key idea", "The place of the fault decides the price."]}, {"dur": 8.603, "beats": [{"t": 0.5, "d": 1.707, "text": "A short answer goes out as a whole."}, {"t": 2.957, "d": 1.975, "text": "A long one goes into four boxes."}, {"t": 5.682, "d": 1.621, "text": "The sums leave the prompt first."}], "rule": ["tip", "Tip", "Take the sums out, also without a split."]}]} };
  window.LESSON_STAGE = keep;
})();
