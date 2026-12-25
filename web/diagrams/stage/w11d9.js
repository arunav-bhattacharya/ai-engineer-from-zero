/* w11d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d9 · Dataset engineering for fine-tuning: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d9.tour.json). The training set is the hub: Olivia and the small model stand at its right side. At its left side is a chain of
   two places, `src` (where the rows come from) -> `mid` (what they pass) -> the set, and below it the place `low`, which helps in the step. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Olivia, [x, y, wrap width, tail]. A note stands under the name of its object; the note of `mid` stands at its right
  // side, and the note of `low` at its left side. On the phone the notes of `src`, `mid` and `low` stand above them.
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], set: [34, 0], olivia: [146, -56], model: [146, 56], mid: [-78, -56], src: [-190, -112], low: [-78, 56], ask: [92, -150, 190, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], set: [0, 3], olivia: [-126, 66], model: [126, 66], mid: [112, -53], src: [0, -109], low: [-112, -53], ask: [-92, 170, 150, 'tl'] }
  };
  // the page order of the six drawings below (their numbers stay: 1 is the curve, 5 is the pipeline)
  var ORDER = [0, 2, 5, 1, 3, 4];
  var STEPS = ['Clean, but thin', 'Labels people agree on', 'Clean in a fixed order', 'Let a curve decide', 'Rows an LLM writes', 'Copy a larger model']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 4];
  var HOT = [[['sm', 'mh'], ['sm', 'mh'], ['lh']], [['hm'], ['th'], ['th', 'ts']], [['sm', 'mh'], ['oh', 'lh'], ['oh', 'lh']], [['sm'], ['sm', 'mh'], ['lh']],
    [['sm'], ['sm', 'mh', 'hm'], ['lh']], [['sm', 'mh'], ['sm', 'mh'], ['lh'], ['hm']]];
  var HI = [[['olivia', 'set'], ['mid'], ['low']], [['set', 'model'], ['mid'], ['src']], [['mid'], ['olivia', 'low'], ['set']], [['src'], ['mid'], ['low']],
    [['src'], ['mid', 'model'], ['low']], [['src'], ['mid'], ['low'], ['set']]];
  // the names of src, mid, low and the set in each step
  var N = [{ src: 'Script', mid: 'Six labels', low: 'A close look', set: 'Training set' }, { src: 'Scores', mid: 'Same test', set: 'Training set' },
    { src: 'Real logs', mid: 'Mask', low: 'Colleague', set: 'Tickets' }, { src: 'An LLM', mid: 'Check', low: 'Real logs', set: 'Training set' },
    { src: 'Larger model', mid: 'Check', low: 'Its terms', set: 'Training set' }, { src: 'All rows', mid: 'Pipeline', low: 'Frozen eval set', set: 'Training set' }];

  function scene(step, b, phone) {
    var s = ORDER[step];
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (s === 1 && !phone) F = Object.assign({}, F, { src: [-176, -105] });   // the chart is wide: it stands nearer, so the drawing stays in the middle
    var g = function (kind, k, p, q, r) { return G[kind](F[k][0], F[k][1], p, q, r); };
    var O = { set: g('table', 'set', 5, 3), olivia: g('person', 'olivia'), model: g('model', 'model'),
      mid: [g('trays', 'mid'), g('form', 'mid'), g('gate', 'mid'), g('gate', 'mid'), g('gate', 'mid'), g('funnel', 'mid')][s],
      src: [g('app', 'src'), g('odds', 'src', 3, 2), g('docs', 'src'), g('model', 'src'), g('model', 'src'), g('docs', 'src')][s] };
    var low = [g('lens', 'low'), null, g('person', 'low'), g('docs', 'low'), g('form', 'low'), g('vault', 'low')][s];
    if (low) O.low = low;
    var name = { olivia: 'Olivia', model: 'Small model', set: N[s].set, src: N[s].src, mid: N[s].mid, low: phone && s === 5 ? 'Frozen set' : N[s].low };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('oh', 'olivia', 'set') + link('hm', 'set', 'model') + (s === 1 ? link('th', 'set', 'mid') + link('ts', 'mid', 'src') : link('sm', 'src', 'mid') + link('mh', 'mid', 'set')) + link('lh', 'low', 'set');
    var XY = function (k, o) { return Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k] }, o || {}); }, open = s === 2 || at(1);
    var bin = [0, 1, 2, 3, 4, 5].map(function () { return { n: 3 }; });
    var curve = [['25%', .826, '96%'], ['50%', .86, '100%'], ['100%', .86, '100%']].map(function (c, i) { return { label: c[0], p: at(1) ? c[1] : 0, t: at(1) ? c[2] : '' }; });
    var ents = [function () { return D.App(XY('src')); }, function () { return D.Odds(XY('src', { gap: 2, max: 62, bars: curve, pct: true, pick: at(2) ? 2 : -1 })); }, function () { return D.Docs(XY('src')); },
      function () { return D.Model(XY('src', { mat: 'orange', glow: hi.src })); }, function () { return D.Model(XY('src', { mat: 'purple', glow: hi.src })); }, function () { return D.Docs(XY('src')); }][s]() +
      (s === 0 ? D.Trays(XY('mid', { bins: bin })) : s === 1 ? D.Form(XY('mid', { rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }] })) : s === 5 ? D.Funnel(XY('mid', { in: 9, out: 3 })) : D.Gate(XY('mid', { state: open ? 'open' : 'closed' }))) +
      D.Person(XY('olivia', { role: 'customer', cut: 'bob', wears: 'cardigan', hair: '#7C3F2A', shirt: '#3F6B7A', legs: '#4A4F5E', skin: 'light', face: phone ? 'right' : 'left' })) +
      D.Table(XY('set', { rows: 5, cols: 3, hl: s === 1 && now(0) ? [0, 1] : null, status: s === 5 && at(3) ? ['ok', 'ok', 'ok', 'ok', 'ok'] : null })) +
      (!low ? '' : s === 0 ? D.Lens(XY('low')) : s === 2 ? D.Person(XY('low', { role: 'engineer', face: 'right' })) : s === 3 ? D.Docs(XY('low')) :
        s === 4 ? D.Form(XY('low', { title: 'terms', rows: [{}, {}, { short: true }] })) : D.Vault(XY('low'))) +
      D.Model(XY('model', { mat: 'blue', glow: hi.model }));
    // the place of a name: the chart and the lens are not upright, so their names stand a little off the outline
    var spot = function (k) { var o = O[k]; return s === 1 && k === 'src' ? [o.x - 20, o.y + 57] : s === 0 && k === 'low' ? [o.x, phone ? o.y - 18 : G.under(o) + 13] : [o.x, G.under(o)]; };
    var over = Object.keys(O).map(function (k) { var c = spot(k); return P({ x: c[0], y: c[1], text: name[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    var say = function (text, k) { return S({ x: F.ask[0], y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var UP = { gate: 38, form: 32, trays: 32, funnel: 30, docs: 38, model: 36, app: 38, lens: 41, person: 46, vault: 34 };
    var KIND = { mid: ['trays', 'form', 'gate', 'gate', 'gate', 'funnel'][s], src: ['app', 'odds', 'docs', 'model', 'model', 'docs'][s], low: ['lens', '', 'person', 'docs', 'form', 'vault'][s] };
    var note = function (k, text, tone, from) {
      var o = O[k], x = o.x, up = k === 'mid' || phone && (k === 'src' || k === 'low'), y = up ? o.y - UP[KIND[k]] : G.under(o) + 23;
      if (!phone && k === 'low') { x = o.x - 36 - wide(text) / 2; y = o.y + 30; }
      if (!phone && k === 'mid') { x = o.x + 28 + wide(text) / 2; y = o.y - 18; }
      if (s === 1 && k === 'src') { x = phone ? -112 : spot(k)[0]; y = spot(k)[1] + (phone ? 0 : 23); }
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var three = function (id, kind) { [0, 1, 2].forEach(function (i) { go(id, id + i, kind, { duration: 800, delay: 300 * i }); }); };
    if (s === 0) {
      over += say('My 192 rows are all correct.', 0);
      if (at(1)) over += note('mid', '32 rows for each', 'mint', 1);
      if (at(2)) over += note('low', 'about 24 wordings', 'danger', 2);
      if (now(1)) three('mh', 'msg');
      if (now(2)) go('lh', 'l', 'mine');
    }
    if (s === 1) {
      over += note('set', '25%, 50%, 100%', 'violet', 0);
      if (at(2)) over += note('src', phone ? 'new words: 15 of 36' : 'new: 15 of 36', 'danger', 2);
      if (now(0)) three('hm', 'msg');
      if (now(1)) go('th', 'q', 'mine');
      if (now(2)) go('ts', 'r', 'back');
    }
    if (s === 2) {
      over += note('mid', phone ? 'now: [CARD]' : 'card number: [CARD]', 'mint', 0);
      if (at(1)) over += note('low', phone ? 'no talk' : 'no talk between them', 'violet', 1);
      if (at(2)) over += note('set', 'kappa 0.19: weak', 'danger', 2) + say('But we agree on 85%.', 2);
      if (now(0)) { go('sm', 'c', 'poison'); go('mh', 'm', 'back', { delay: 1000 }); }
      if (now(1)) { go('oh', 'a', 'mine'); go('lh', 'b', 'mine'); }
    }
    if (s === 3) {
      over += note('src', 'short, angry, typos', 'violet', 0);
      if (at(1)) over += note('mid', '51 of 149 out', 'mint', 1);
      if (at(2)) over += note('low', 'the core', 'mint', 2);
      if (now(0)) three('sm', 'msg');
      if (now(1)) { go('sm', 'n', 'msg'); go('mh', 'k', 'back', { delay: 1000 }); }
      if (now(2)) three('lh', 'back');
    }
    if (s === 4) {
      over += note('src', 'answers tickets', 'violet', 0);
      if (at(1)) over += note('mid', 'only right answers', 'mint', 1);
      if (at(2)) over += note('low', 'some forbid it', 'danger', 2);
      if (now(0)) three('sm', 'msg');
      if (now(1)) { go('sm', 'n', 'msg', { duration: 700 }); go('mh', 'k', 'back', { duration: 700, delay: 700 }); go('hm', 't', 'back', { duration: 700, delay: 1400 }); }
      if (now(2)) go('lh', 'r', 'poison');
    }
    if (s === 5) {
      over += note('src', 'scrubbed first', 'violet', 0);
      if (at(1)) over += note('mid', '305 near copies out', 'mint', 1);
      if (at(2)) over += note('low', 'no copies of it', 'danger', 2);
      if (at(3)) over += note('set', '419 clean rows', 'mint', 3) + say('Now I can train.', 3);
      if (now(0)) three('sm', 'msg');
      if (now(1)) { go('sm', 'n', 'msg'); go('mh', 'k', 'back', { delay: 1000 }); }
      if (now(2)) go('lh', 'e', 'poison');
      if (now(3)) three('hm', 'back');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['A script sorts 192 rows into six labels with 32 rows each. A close look at the training set finds only about 24 wordings.',
        'The small model trains on 25, 50 and 100 percent of the rows. The test gives 96, 100 and 100 percent, but only 15 of 36 messages with new words are right.',
        'A mask hides the card numbers of the real logs. Olivia and a colleague label the same tickets, and kappa is only 0.19.',
        'An LLM writes 149 new rows. A person drops 51 of them, and the real logs stay the core of the training set.',
        'A larger model answers real tickets. Only the answers that pass a check train the small model, and the terms of the larger model can forbid it.',
        'All rows go through one pipeline that removes 305 near copies and the rows close to a frozen eval set. 419 clean rows are left.'][s] };
  }
  window.LESSON_STAGE = { id: 'w11d9', title: 'Dataset engineering for fine-tuning', level: 'Intermediate',
    legend: [['clean row', '#9fd28f'], ['row or score', '#efb041', 1], ['label', '#b79ce6'], ['card number or copy', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: ORDER.map(function (s) { return NB[s]; }), scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.42, "beats": [{"t": 0.5, "d": 3.998, "text": "Olivia has 192 training rows, and all of them are correct."}, {"t": 5.248, "d": 5.462, "text": "Each of the six labels has 32 rows, so the set is balanced."}, {"t": 11.46, "d": 2.66, "text": "But a close look finds only about 24 wordings."}], "rule": ["insight", "Key idea", "Quality first, then coverage, then quantity."]}, {"dur": 16.599, "beats": [{"t": 0.5, "d": 3.869, "text": "The real logs hold card numbers, so a mask hides them first."}, {"t": 5.119, "d": 4.261, "text": "Then Olivia and a colleague label the same tickets, without a talk."}, {"t": 10.13, "d": 5.17, "text": "They agree on 85% of the tickets, but kappa is only 0.19."}], "rule": ["warn", "Watch out", "Agreement can come from chance. Kappa takes that part away."]}, {"dur": 16.247, "beats": [{"t": 0.5, "d": 2.563, "text": "Now all the rows go through one pipeline."}, {"t": 3.813, "d": 2.989, "text": "It removes 305 near copies before the split."}, {"t": 7.552, "d": 3.614, "text": "Each row that is close to the frozen eval set also leaves."}, {"t": 11.916, "d": 3.031, "text": "Olivia now has 419 clean rows to train on."}], "rule": ["next", "Rule", "Dedupe before you split, and split by customer or by time."]}, {"dur": 15.656, "beats": [{"t": 0.5, "d": 4.158, "text": "She trains on 25 percent of the rows, then on 50, then on 100."}, {"t": 5.408, "d": 4.169, "text": "The test gives 96 percent, then 100, and 100 again."}, {"t": 10.327, "d": 4.029, "text": "But only 15 of 36 messages with new words are right."}], "rule": ["tip", "Tip", "Flat curve: more of the same does not help. Fix coverage or labels."]}, {"dur": 15.667, "beats": [{"t": 0.5, "d": 3.873, "text": "The set needs new words, so a language model writes new rows."}, {"t": 5.123, "d": 4.368, "text": "A person reads all 149 rows, and drops 51 of them."}, {"t": 10.241, "d": 4.126, "text": "Real logs stay the core, because a model seldom writes the rare cases."}], "rule": ["warn", "Watch out", "Tag the synthetic rows, so that you can find them later."]}, {"dur": 12.831, "beats": [{"t": 0.5, "d": 3.263, "text": "A larger model can also answer real tickets."}, {"t": 4.513, "d": 3.049, "text": "Only the answers that pass the checks train the small model."}, {"t": 8.312, "d": 3.219, "text": "Read the terms first, because some of them forbid this."}], "rule": ["warn", "Two checks", "Read the terms of the teacher, and the license of the student. Both must pass."]}]} };
  window.LESSON_STAGE = keep;
})();
