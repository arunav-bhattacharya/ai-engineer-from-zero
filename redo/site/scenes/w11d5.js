/* w11d5 · Build: small fine-tune: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w11d5.tour.json). The small model is the hub: Olivia (`who`) and the test rows (`right`) stand at its right side. At its left side
   the training rows (`src`) go into the adapter (`mid`), and the adapter goes on the model. Below them is the place `low`, which changes. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Olivia, [x, y, wrap width, tail]. move: a wide object stands nearer in that step, so the drawing stays in the middle.
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], hub: [34, 0], who: [146, -56], right: [146, 56], mid: [-78, -56], src: [-190, -112], low: [-78, 56], ask: [92, -150, 190, 'bl'], move: { 3: { low: [-92, 63] } } },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 3], who: [-126, 66], right: [126, 66], mid: [112, -53], src: [0, -109], low: [-112, -53], ask: [-92, 170, 150, 'tl'], move: { 3: { low: [-104, -49] } } }
  };
  var WHO = ['Olivia', { role: 'customer', cut: 'bob', wears: 'cardigan', hair: '#7C3F2A', shirt: '#3F6B7A', legs: '#4A4F5E', skin: 'light' }];
  var STEPS = ['A long prompt, each time', 'Train on your Mac', 'Settings for the run', 'Stop at the right step', 'Score it like training', 'Fuse, serve, score again']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  // a note of `src`, `mid` and `low` stands this far above its object on the phone, and a note of `low` this far left of it on a laptop
  var UP = { table: 38, brick: 34, docs: 38, gpu: 40, form: 32, odds: 66, app: 38 }, LEFT = { gpu: 50, docs: 36, app: 44 };
  var rows = ['table', 'Training rows', { rows: 3, cols: 2 }, [3, 2]], add = ['brick', 'Adapter', { k: 2, mat: 'green' }, [2]], model = ['model', 'Small model', { mat: 'blue' }];
  var test = function (from) { return ['form', '48 test rows', function (b) { return { rows: b >= from ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }] : [{}, {}, {}, {}] }; }]; };
  var chain = [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['oh', 'who', 'hub'], ['rh', 'right', 'hub', 'both'], ['lh', 'low', 'hub']];
  var out = chain.slice(0, 4).concat([['lh', 'low', 'hub', 'both']]);
  var learn = function (d) { return [['sm', 'msg', d], ['mh', 'back', d + 900]]; };
  var MAP = [
    { src: rows, mid: add, hub: model, right: test(9), low: ['docs', 'Long prompt', {}], links: chain, hot: [['lh'], ['sm', 'mh'], []], hi: [['low'], ['src', 'mid'], ['right']],
      notes: [[0, 'low', 'about 100 tokens, each call', 'danger', null, 'about 100 tokens'], [1, 'src', '192 rows', 'violet']], says: [[2, 'These stay out.']], go: [[['lh', 'heavy']], learn(0), []],
      label: 'A long prompt with about 100 tokens of rules goes to the small model with each call. Olivia wants to train an adapter with 192 rows, and 48 test rows stay out.' },
    { src: rows, mid: add, hub: model, right: test(9), low: ['gpu', 'GPU of her Mac', {}], links: chain, hot: [['lh'], [], ['sm', 'mh']], hi: [['low', 'hub'], ['hub'], ['mid']],
      notes: [[0, 'low', 'has room for it', 'mint'], [0, 'hub', '4-bit, 1.7 GB', 'violet', 0], [1, 'hub', 'stays frozen', 'sand'], [2, 'mid', 'less than 1%', 'mint']], go: [[['lh', 'mine']], [], learn(0)],
      label: 'The small model takes 1.7 GB and fits on the Mac. Its weights stay frozen, and only the adapter learns from the training rows.' },
    { src: rows, mid: add, hub: model, right: test(9), low: ['form', 'Settings file', { rows: [{ label: 'rank' }, { label: 'rate' }, { label: 'steps' }] }], links: chain, hot: [['lh', 'oh'], ['sm'], ['sm', 'mh']], hi: [['low', 'who'], ['src'], ['mid']],
      notes: [[0, 'low', 'one YAML file', 'violet'], [1, 'src', 'only the label', 'violet'], [2, 'mid', '100 steps', 'mint']], go: [[['lh', 'mine']], [['sm', 'msg']], learn(0).concat(learn(450))],
      label: 'A settings file holds the rank, the learning rate and the steps. The loss counts only the label of each row, and 100 steps show each row about two times.' },
    { src: rows, mid: add, hub: model, right: test(9), links: chain, hot: [['sm', 'mh'], ['lh'], ['mh', 'oh']], hi: [['src'], ['low'], ['mid', 'who']],
      low: ['odds', 'Error, new wording', function (b) { return { gap: 2, max: 95, pct: true, pick: b ? 0 : -1, bars: [['step 25', .101], ['50', .243], ['100', .158]].map(function (c) { return { label: c[0].replace('step ', ''), p: b ? c[1] : 0, t: b ? String(c[1]) : '' }; }) }; }, [3, 2]],
      notes: [[0, 'src', 'error: 0.000', 'mint'], [1, 'low', 'the lowest', 'mint'], [2, 'mid', 'learns by heart', 'danger']], says: [[2, 'I stop at step 25.']], go: [learn(0), [['lh', 'mine']], learn(0).concat([['oh', 'req', 1500]])],
      label: 'The error on the training rows falls to zero. A chart shows the error on new wording: 0.101 at step 25, 0.243 at step 50 and 0.158 at step 100. So Olivia stops at step 25.' },
    { src: rows, mid: add, hub: model, right: test(1), low: ['form', 'Prompt format', function (b) { return { rows: [{ label: 'system' }, { label: 'text' }, { label: 'think', mark: b === 1 ? 'bad' : 'ok' }] }; }], links: chain, hot: [['rh', 'mh'], ['lh'], ['rh']], hi: [['right'], ['low'], ['right', 'hub']],
      notes: [[1, 'low', 'not as in training', 'danger', 1, 'not the same'], [2, 'low', 'the same as in training', 'mint', null, 'the same'], [2, 'hub', 'three scores', 'violet']], go: [[['rh', 'mine'], ['rh', 'back', 900, true]], [['lh', 'poison']], [['rh', 'mine'], ['rh', 'back', 900, true]]],
      label: 'Olivia scores the model with its adapter on the 48 test rows. The prompt format must be the same as in training, or the label is lost. She compares three scores on the same rows.' },
    { src: rows, mid: add, hub: ['model', 'Fused model', { mat: 'green' }], right: test(2), low: ['app', 'Support bot', {}], links: out, hot: [['mh'], ['lh'], ['rh']], hi: [['mid', 'hub'], ['low'], ['right', 'hub']],
      notes: [[0, 'hub', 'one model folder', 'violet', 1], [1, 'low', 'a prompt of one line', 'mint', null, 'one line'], [2, 'hub', 'the same score', 'mint']], go: [[['mh', 'back']], [['lh', 'req'], ['lh', 'back', 900, true]], [['rh', 'mine'], ['rh', 'back', 900, true]]],
      label: 'The adapter goes into the model, and the result is one fused model. The support bot sends it a prompt of one line. The fused model must get the same score on the 48 test rows.' }
  ];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = Object.assign({}, FORM[phone ? 'phone' : 'wide']), M = MAP[s], hi = {}, O = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    M.hi[b].forEach(function (k) { hi[k] = true; });
    if (F.move && F.move[s]) Object.assign(F, F.move[s]);
    var keys = ['src', 'who', 'mid', 'hub', 'low', 'right'].filter(function (k) { return M[k] || k === 'who'; });
    var spec = function (k) { return M[k] || ['person', WHO[0], {}]; };
    keys.forEach(function (k) { var g = spec(k)[3] || []; O[k] = G[spec(k)[0]].apply(null, [F[k][0], F[k][1]].concat(g)); });
    var links = M.links.map(function (l) { return D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'end', variant: M.hot[b].indexOf(l[0]) >= 0 ? 'solid' : 'dashed' }).svg; }).join('');
    var ents = keys.map(function (k) {
      var c = spec(k), kind = c[0], o = typeof c[2] === 'function' ? c[2](b, phone) : c[2] || {};
      o = Object.assign({ x: F[k][0], y: F[k][1], highlight: hi[k] }, k === 'who' ? Object.assign({ face: phone ? 'right' : 'left' }, WHO[1]) : o);
      if (kind === 'model') o.glow = hi[k];
      return D[kind.charAt(0).toUpperCase() + kind.slice(1)](o);
    }).join('');
    // the place of a name: under the object; a chart is not upright, so its name stands a little off the outline
    var spot = function (k) { var o = O[k]; return spec(k)[0] === 'odds' ? [o.x - 20, o.y + 57] : [o.x, G.under(o)]; };
    var over = keys.map(function (k) { var c = spot(k), t = spec(k)[1]; return P({ x: c[0], y: c[1], text: typeof t === 'string' ? t : t[phone ? 1 : 0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    // a note: [beat, place, text, tone, last beat, text on the phone]
    (M.notes || []).forEach(function (q) {
      if (!at(q[0]) || q[4] != null && b > q[4]) return;
      var k = q[1], o = O[k], kind = spec(k)[0], text = phone && q[5] || q[2], c = spot(k), x = c[0], y = c[1] + 23;
      if (phone && (k === 'src' || k === 'mid' || k === 'low')) { x = o.x; y = o.y - (UP[kind] || 38); }
      if (!phone && k === 'mid') { x = o.x + 28 + wide(text) / 2; y = o.y - 18; }
      if (!phone && k === 'low' && kind !== 'odds') { x = o.x - (LEFT[kind] || 36) - wide(text) / 2; y = o.y + 30; }
      if (!phone && k === 'low' && kind === 'odds') { x = o.x - 54 - wide(text) / 2; y = o.y - 12; }   // beside the first bar
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      over += '<g class="' + (now(q[0]) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: q[3] }) + '</g>';
    });
    // a bubble: [beat, text, last beat]
    (M.says || []).forEach(function (q) {
      if (at(q[0]) && (q[2] == null || b <= q[2])) over += S({ x: F.ask[0], y: F.ask[1], text: q[1], tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(q[0]) });
    });
    // the dots: [link, kind, delay, back]
    (M.go[b] || []).forEach(function (q, i) { pk += K({ id: 'p' + i, kind: q[1] }); anims.push([q[0], 'p' + i, { duration: 900, delay: q[2] || 0, back: !!q[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  window.LESSON_STAGE = { id: 'w11d5', title: 'Build: small fine-tune', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['learned or scored', '#9fd28f'], ['training row', '#efb041', 1], ['wrong format', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
