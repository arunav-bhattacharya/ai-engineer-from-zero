/* w11d1 · Open vs closed models: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w11d1.tour.json). A star: the hub in the middle, and four places around it: `tl`, `tr`, `bl`, `br`. Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the person at `tr`, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-278, -172, 492, 344], hub: [-28, 0], tl: [-196, -84], tr: [140, -84], bl: [-196, 84], br: [140, 84], ask: [10, -126, 180, 'br'] },
    phone: { viewBox: [-180, -172, 360, 362], hub: [0, 0], tl: [-126, -63], tr: [126, -63], bl: [-126, 63], br: [126, 63], ask: [14, -128, 140, 'br'] }
  };
  // outline, drawing, and how far a note stands over the centre of the object
  var KIND = { app: ['app', 'App', 44], docs: ['docs', 'Docs', 34], form: ['form', 'Form', 38], model: ['model', 'Model', 40], person: ['person', 'Person', 56], vault: ['vault', 'Vault', 34], tool: ['tool', 'Tool', 34], scales: ['scales', 'Scales', 34] };
  var KATE = ['Kate', 'person', { role: 'engineer', cut: 'long', hair: '#D9B98A', shirt: '#3E5573', skin: 'light', glasses: 1 }];
  var M = function (name, mat) { return [name, 'model', { mat: mat || 'blue' }]; }, r = function (label, mark) { return { label: label, mark: mark }; };
  var TOOL = ['Dispute tool', 'app'], CLOSED = M('Closed model', 'purple'), OPEN = M('Open model'), LIST = function (name, rows) { return [name, 'form', { rows: rows }]; };
  var STEP = [
    { t: 'Two ways to get a model', obj: { hub: TOOL, bl: KATE, tl: CLOSED, tr: OPEN, br: ['Notes', 'docs'] },
      links: [['hc', 'hub', 'tl', 'both'], ['ho', 'hub', 'tr', 'both'], ['kh', 'bl', 'hub'], ['nh', 'br', 'hub']],
      label: 'The tool of Kate can send a text to the closed model of a vendor, or ask an open model on her own computer. The replies look the same. The place is different.',
      beats: [
        { hi: 'tl', hot: 'hc', note: { tl: ['at the vendor', 'violet'] }, go: [['hc', 'req'], ['hc', 'back', 1000, 1]] },
        { hi: 'tr', hot: 'ho', note: { tr: ['her computer', 'mint'] }, go: [['ho', 'req'], ['ho', 'back', 1000, 1]] },
        { hi: 'tl tr', hot: 'hc ho', note: { hub: ['the same reply', 'sand'] }, go: [['hc', 'back', 0, 1], ['ho', 'back', 0, 1]] }] },
    { t: 'What you download', obj: { hub: ['Laptop', 'app'], tl: ['Internet', 'docs'], bl: ['Program', 'tool'], tr: LIST('Weights', [{}, {}]), br: KATE },
      links: [['ih', 'tl', 'hub'], ['ph', 'bl', 'hub'], ['wh', 'tr', 'hub'], ['kh', 'br', 'hub', 'both']],
      label: 'The file with the weights comes to the laptop one time. A free program reads it, and the laptop can answer. Without the internet, it still answers.',
      beats: [
        { hi: 'tl tr', hot: 'ih', set: { tr: { rows: [r('4.5 B'), r('numbers')] } }, note: { tr: ['one file', 'violet'] }, go: [['ih', 'mine']] },
        { hi: 'bl hub', hot: 'ph wh', note: { bl: ['free', 'mint'] }, go: [['ph', 'mine'], ['wh', 'mine', 600]] },
        { hi: 'br', hot: 'kh', note: { tl: ['off', 'danger'], br: ['gets a reply', 'mint'] }, go: [['kh', 'req'], ['kh', 'back', 1000, 1]] }] },
    { t: 'Read the license', obj: { hub: LIST('License', [{}, {}]), tl: OPEN, bl: KATE, tr: ['Paid product', 'app'], br: ['Other license', 'docs'] },
      links: [['oh', 'tl', 'hub'], ['kh', 'bl', 'hub'], ['hp', 'hub', 'tr'], ['bh', 'br', 'hub']],
      label: 'The license comes with the file. One license lets Kate sell the tool. Another one stops the sale, although the download was free.',
      beats: [
        { hi: 'tl hub', hot: 'oh', set: { hub: { rows: [r('use'), r('sell')] } }, note: { tl: ['free download', 'mint'] }, go: [['oh', 'mine']] },
        { hi: 'hub tr', hot: 'hp', set: { hub: { rows: [r('use', 'ok'), r('sell', 'ok')] } }, note: { tr: ['on sale', 'mint'], hub: ['Apache 2.0', 'violet'] }, go: [['hp', 'back']] },
        { hi: 'br tr', hot: 'bh hp', set: { hub: { rows: [r('use', 'ok'), r('sell', 'bad')] } }, note: { hub: ['research only', 'danger'], tr: ['no sale', 'danger'] }, go: [['bh', 'poison'], ['hp', 'poison', 900]] }] },
    { t: 'The quality gap', obj: { hub: KATE, tl: CLOSED, tr: OPEN, bl: ['Summaries', 'docs'], br: ['Long file', 'docs'] },
      links: [['ck', 'tl', 'hub'], ['ok', 'tr', 'hub'], ['kb', 'hub', 'bl'], ['kl', 'hub', 'br']],
      label: 'A public list shows the closed model in front. On short summaries, both do well. On a very long file, the open model misses more.',
      beats: [
        { hi: 'tl tr', hot: 'ck ok', note: { tl: ['in front', 'violet'], tr: ['4 months behind', 'sand'] }, go: [['ck', 'mine'], ['ok', 'mine']] },
        { hi: 'bl', hot: 'kb', note: { bl: ['both do well', 'mint'] }, go: [['kb', 'back']] },
        { hi: 'br', hot: 'kl', note: { br: ['open misses more', 'danger'] }, go: [['kl', 'poison']] }] },
    { t: 'Where your texts go', obj: { hub: ['Note', 'docs'], tr: CLOSED, tl: ['Data team', 'person', { role: 'manager', cut: 'short', hair: '#4A4A4A', shirt: '#6A7A90', skin: 'tan' }], bl: OPEN, br: KATE },
      links: [['nc', 'hub', 'tr'], ['no', 'hub', 'bl'], ['dn', 'tl', 'hub'], ['kn', 'br', 'hub']],
      label: 'A note with a name goes to the vendor and stays there for some weeks. The same note goes to the local model and does not leave the company. The data team decides.',
      beats: [
        { hi: 'tr', hot: 'nc', note: { hub: ['a real name', 'sand'], tr: ['kept for weeks', 'danger'] }, go: [['nc', 'poison']] },
        { hi: 'bl', hot: 'no', note: { bl: ['stays inside', 'mint'] }, go: [['no', 'back']] },
        { hi: 'tl', hot: 'dn', note: { tl: ['decides', 'violet'] }, go: [['dn', 'mine']] }] },
    { t: 'Cost and control', obj: { hub: TOOL, tl: CLOSED, tr: ['Rented GPU', 'vault'], bl: LIST('Bill', [{}, {}]), br: ['File on disk', 'docs'] },
      links: [['hc', 'hub', 'tl', 'both'], ['hg', 'hub', 'tr', 'both'], ['bh', 'bl', 'hub'], ['dh', 'br', 'hub']],
      label: 'Each message to the vendor adds to the bill. The rented computer costs the same each month. When the vendor stops a model, the file on the disk stays.',
      beats: [
        { hi: 'tl bl', hot: 'hc', set: { bl: { rows: [r('+ + + +'), {}] } }, note: { tl: ['pay each time', 'sand'] }, go: [['hc', 'req'], ['hc', 'req', 400], ['hc', 'req', 800]] },
        { hi: 'tr bl', hot: 'hg', set: { bl: { rows: [r('+ + + +'), r('$1,460')] } }, note: { tr: ['always the same', 'violet'] }, go: [['hg', 'req'], ['hg', 'back', 900, 1]] },
        { hi: 'tl br', hot: 'dh', note: { tl: ['stopped', 'danger'], br: ['still here', 'mint'] }, go: [['dh', 'back']] }] },
    { t: 'Choose with your own cases', obj: { hub: LIST('30 cases', [{}, {}]), bl: KATE, tl: CLOSED, tr: OPEN, br: ['One setting', 'tool'] },
      links: [['kh', 'bl', 'hub'], ['hc', 'hub', 'tl', 'both'], ['ho', 'hub', 'tr', 'both'], ['hs', 'hub', 'br']],
      label: 'Kate puts thirty old cases into a test. The test sends each case to both models. One setting in the code now points to the open model.',
      beats: [
        { hi: 'bl hub', hot: 'kh', set: { hub: { rows: [r('case 1'), r('case 30')] } }, note: { bl: ['old cases', 'sand'] }, go: [['kh', 'mine']] },
        { hi: 'tl tr', hot: 'hc ho', note: { tl: ['28 of 30', 'mint'], tr: ['26 of 30', 'mint'] }, go: [['hc', 'req'], ['ho', 'req'], ['hc', 'back', 1000, 1], ['ho', 'back', 1000, 1]] },
        { hi: 'br tr', hot: 'hs', note: { br: ['= open model', 'violet'] }, go: [['hs', 'back']] }] },
    { t: 'Which kind, and when', obj: { hub: TOOL, tl: CLOSED, tr: OPEN, bl: ['Hard plan', 'docs'], br: ['Labels', 'docs'] },
      links: [['hc', 'hub', 'tl', 'both'], ['ho', 'hub', 'tr', 'both'], ['ph', 'bl', 'hub'], ['lh', 'br', 'hub']],
      label: 'The hard plan with many steps goes to the closed model. The small labels go to the open model. When the vendor does not answer, the open model gives a simple reply.',
      beats: [
        { hi: 'bl tl', hot: 'ph hc', note: { tl: ['best quality', 'violet'] }, go: [['ph', 'mine'], ['hc', 'req', 900]] },
        { hi: 'br tr', hot: 'lh ho', note: { tr: ['a million times', 'mint'] }, go: [['lh', 'mine'], ['ho', 'req', 900]] },
        { hi: 'tl tr', hot: 'hc ho', note: { tl: ['no reply', 'danger'], tr: ['simple reply', 'mint'] }, go: [['hc', 'poison'], ['ho', 'back', 900, 1]] }] }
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
  window.LESSON_STAGE = { id: 'w11d1', title: 'Open vs closed models', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good', '#9fd28f'], ['file or rule', '#b79ce6'], ['stop or risk', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
