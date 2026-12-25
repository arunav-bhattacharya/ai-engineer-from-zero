/* w11d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d6 · Images and audio as input: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w11d6.tour.json). The model is the hub, and the customer (`who`) stands at its right side. At its left side is the chain `src` -> `mid`:
   the photo and the patches, then the call and the speech model. `low` and `right` hold what helps in the step. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: the bubbles of the customer and of the bot, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], hub: [34, 0], who: [146, -56], right: [146, 56], mid: [-78, -56], src: [-190, -112], low: [-78, 56], ask: [92, -150, 190, 'bl'], bot: [70, -152, 210, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 3], who: [-126, 66], right: [126, 66], mid: [112, -53], src: [0, -109], low: [-112, -53], ask: [-92, 170, 150, 'tl'], bot: [-18, 160, 130, 'none'] }
  };
  var WHO = ['Customer', { role: 'customer', cut: 'crop', hair: '#3A2A22', shirt: '#4F8A8B', skin: '#B98463', wears: 'jumper' }];
  var STEPS = ['A photo becomes tokens', 'First the image, then ask', 'A small photo fails quietly', 'Compare before the money moves', 'A call becomes text', 'One turn of a voice bot', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4, 3];
  // a note of `src`, `mid` and `low` stands this far above its object on the phone, and a note of `low` this far left of it on a laptop
  var UP = { photo: 24, mic: 24, chunker: 36, model: 36, docs: 38, gate: 38, table: 38 }, LEFT = { docs: 36, gate: 34, table: 48, model: 46 };
  var photo = ['photo', 'The photo', {}], cut = ['chunker', 'Patches', {}], model = ['model', 'Model', { mat: 'blue' }], ask = ['docs', 'Question', {}],
    record = ['table', 'Bill record', { rows: 2, cols: 2 }, [2, 2]], mic = ['mic', 'The call', { waves: true }], hear = ['model', 'Speech to text', { mat: 'purple' }];
  var see = [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['lh', 'low', 'hub'], ['eh', 'who', 'hub', 'both'], ['rh', 'hub', 'right', 'both']];
  var MAP = [
    { src: photo, mid: cut, hub: model, low: ask, right: record, links: see, hot: [['eh'], ['sm'], ['mh']], hi: [['who', 'src'], ['mid'], ['hub']],
      notes: [[0, 'src', '4032 by 3024', 'sand'], [1, 'mid', '28 by 28 pixels', 'violet', null, '28 by 28'], [2, 'hub', '4,740 tokens', 'danger']], says: [[0, 'Please read my bill.']],
      go: [[['eh', 'req']], [['sm', 'heavy']], [['mh', 'msg'], ['mh', 'msg', 300], ['mh', 'msg', 600]]],
      label: 'A customer sends a photo of a bill, 4032 by 3024 pixels. It is cut into patches of 28 by 28 pixels, and they reach the model as 4,740 tokens.' },
    { src: photo, mid: cut, hub: model, low: ask, right: record, links: see, hot: [['mh'], ['lh'], ['eh']], hi: [['mid'], ['low'], ['hub']],
      notes: [[0, 'mid', '1. the image', 'violet'], [1, 'low', '2. what to read', 'violet'], [2, 'hub', 'amount: $84.20', 'mint']],
      go: [[['mh', 'msg'], ['mh', 'msg', 300]], [['lh', 'req']], [['eh', 'back', 0, true]]],
      label: 'One message to the model holds the image first and the question second. The model reads the amount of 84 dollars and 20 cents.' },
    { src: photo, mid: cut, hub: model, low: ask, right: record, links: see, hot: [['sm'], ['mh'], ['mh']], hi: [['src'], ['hub'], ['hub']],
      notes: [[0, 'src', '1000 pixels', 'mint', 1], [1, 'hub', 'amount: $84.20', 'mint', 1], [2, 'src', '100 pixels', 'danger'], [2, 'hub', 'amount: $84.29', 'danger']],
      go: [[['sm', 'msg']], [['mh', 'msg']], [['sm', 'msg'], ['mh', 'poison', 900]]],
      label: 'At 1000 pixels the model reads 84.20 dollars from the photo. At 100 pixels it writes 84.29 with no warning.' },
    { src: photo, mid: cut, hub: ['app', 'Your check', {}], low: model, right: record, links: [['sm', 'src', 'mid'], ['ml', 'mid', 'low'], ['lh', 'low', 'hub'], ['eh', 'who', 'hub', 'both'], ['rh', 'hub', 'right', 'both']], hot: [['lh'], ['rh'], ['eh']], hi: [['low'], ['right', 'hub'], ['hub', 'who']],
      notes: [[0, 'low', '$84.29', 'danger'], [1, 'right', '$84.20', 'mint'], [2, 'hub', 'not the same: stop', 'mint', null, 'stop']], says: [[2, 'Your bill says $84.20. Is this right?', null, 'bot', 'bot']],
      go: [[['lh', 'poison']], [['rh', 'mine', 0, true]], [['eh', 'back', 0, true]]],
      label: 'The model says 84.29. The record of the bill says 84.20. The two are different, so the check stops the payment and asks the customer.' },
    { src: mic, mid: hear, hub: ['form', 'Transcript', function (b) { return { rows: [{}, {}, { mark: b < 2 ? '' : b < 3 ? 'bad' : 'ok' }] }; }], low: ['gate', 'Mask', function (b) { return { state: b > 2 ? 'open' : 'closed' }; }], right: ['ledger', 'Log', {}],
      links: [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['lh', 'low', 'hub'], ['rh', 'hub', 'right']], hot: [[], ['sm', 'mh'], ['mh'], ['lh', 'rh']], hi: [['who', 'src'], ['mid', 'hub'], ['hub'], ['low', 'right']],
      notes: [[2, 'hub', 'for 111-1111-…', 'danger', 2], [3, 'low', 'counts the digits', 'violet'], [3, 'hub', '****1111', 'mint']], says: [[0, 'Please stop my autopay.', 1], [2, 'My card is 4 1 1 1 …']],
      go: [[], [['sm', 'req'], ['mh', 'msg', 900]], [['mh', 'poison']], [['lh', 'mine'], ['rh', 'back', 900]]],
      label: 'The customer calls, and a speech model writes a transcript. The first digit of the card number becomes the word for. A mask counts the digits, and the log keeps only the last four.' },
    { src: mic, mid: hear, hub: model, low: record, right: ['stopwatch', 'One turn', function (b) { return { value: b ? .75 : .1 }; }],
      links: [['sm', 'src', 'mid'], ['mh', 'mid', 'hub'], ['lh', 'low', 'hub', 'both'], ['eh', 'hub', 'who']], hot: [['sm', 'mh', 'eh'], [], ['eh'], ['lh']], hi: [['mid', 'hub', 'who'], ['right'], ['hub'], ['low']],
      notes: [[0, 'mid', 'hear: 1.1 s', 'violet'], [0, 'hub', 'think: 0.6 s', 'violet', 2], [0, 'who', 'speak: 1.1 s', 'violet'], [1, 'right', 'about 3 s', 'sand'], [3, 'low', 'not paid', 'danger'], [3, 'hub', 'check first', 'mint']],
      says: [[2, 'You have paid your bill.', null, 'bot', 'bad']],
      go: [[['sm', 'req'], ['mh', 'msg', 900], ['eh', 'back', 1800]], [], [['eh', 'poison']], [['lh', 'mine'], ['lh', 'back', 900, true]]],
      label: 'One turn of the voice bot has three stages: hear, think and speak. It takes about 3 seconds. The bot says that the bill is paid, but the bill record shows that nothing was paid.' },
    { src: photo, mid: cut, hub: model, low: ['gate', 'Mask', { state: 'open' }], right: record, links: see, hot: [['sm', 'mh'], ['lh'], ['rh']], hi: [['src', 'mid'], ['low'], ['right']],
      notes: [[0, 'src', 'only the box', 'mint'], [0, 'mid', '645 tokens', 'mint'], [1, 'low', '12 digits or more', 'violet', null, '12 digits +'], [2, 'right', 'compare here', 'mint']],
      go: [[['sm', 'msg'], ['mh', 'msg', 900]], [['lh', 'mine']], [['rh', 'mine', 0, true]]],
      label: 'Cut the photo to the box with the amount: 645 tokens. Mask each run of 12 or more digits. Compare the amount with the bill record.' }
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
      if (k === 'who') { x = o.x; y = o.y - (phone ? 42 : 48); }   // over the head
      if (phone) x = Math.max(-168 + wide(text) / 2, Math.min(168 - wide(text) / 2, x));
      over += '<g class="' + (now(q[0]) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: q[3] }) + '</g>';
    });
    // a bubble: [beat, text, last beat, 'bot', tone]
    (M.says || []).forEach(function (q) {
      var w = F[q[3] || 'ask'];
      if (at(q[0]) && (q[2] == null || b <= q[2])) over += S({ x: w[0], y: w[1], text: q[1], tone: q[4] || 'ask', tail: w[3], max: w[2], hold: phone, enter: now(q[0]) });
    });
    // the dots: [link, kind, delay, back]
    (M.go[b] || []).forEach(function (q, i) { pk += K({ id: 'p' + i, kind: q[1] }); anims.push([q[0], 'p' + i, { duration: 900, delay: q[2] || 0, back: !!q[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + M.label };
  }
  window.LESSON_STAGE = { id: 'w11d6', title: 'Images and audio as input', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['checked reply', '#9fd28f'], ['patch or text', '#efb041', 1], ['wrong or unsafe', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.796, "beats": [{"t": 0.5, "d": 2.719, "text": "A customer sends a photo of a power bill."}, {"t": 3.969, "d": 4.192, "text": "The model reads only tokens, so the photo is cut into small squares."}, {"t": 8.912, "d": 5.584, "text": "Each square is one token, and on Claude this photo costs 4,740 tokens."}], "rule": ["insight", "Key idea", "Each model counts its own patches. Count the tokens before you send."]}, {"dur": 13.463, "beats": [{"t": 0.5, "d": 2.381, "text": "The app puts the image first in the message."}, {"t": 3.631, "d": 3.075, "text": "The question comes second, and it names the values to read."}, {"t": 7.457, "d": 4.707, "text": "The model on the laptop answers with the right amount, $84.20."}], "rule": ["tip", "Tip", "The same request goes to the local model, and to Claude with your key."]}, {"dur": 13.757, "beats": [{"t": 0.5, "d": 3.189, "text": "A full photo is slow, so the app makes it smaller."}, {"t": 4.439, "d": 3.541, "text": "At 1000 pixels, the model still reads the right amount."}, {"t": 8.73, "d": 3.727, "text": "At 100 pixels, it writes a wrong amount and gives no warning."}], "rule": ["warn", "The trap", "The right form proves nothing. At 100 pixels, the check of the form still says \"nothing\"."]}, {"dur": 17.337, "beats": [{"t": 0.5, "d": 5.416, "text": "The model says $84.29, and the form of this answer is right."}, {"t": 6.666, "d": 4.524, "text": "Your code looks at the record of the biller, and it says $84.20."}, {"t": 11.94, "d": 4.097, "text": "The two are different, so no money moves, and the app asks the customer."}], "rule": ["tip", "Rule", "Compare each value from an image with a trusted record."]}, {"dur": 18.23, "beats": [{"t": 0.5, "d": 2.951, "text": "Then the customer calls, to stop autopay."}, {"t": 4.201, "d": 2.846, "text": "A speech model on the laptop writes down her words."}, {"t": 7.797, "d": 4.319, "text": "The card number comes digit by digit, but the first 4 becomes the word \"for\"."}, {"t": 12.867, "d": 4.063, "text": "So a new mask counts the digits, and it keeps only the last 4."}], "rule": ["warn", "Watch out", "The old mask needed 16 digits, and it left digits in 23 of 32 transcripts. The new one left none."]}, {"dur": 16.87, "beats": [{"t": 0.5, "d": 4.165, "text": "The voice bot must hear, think and speak, one after the other."}, {"t": 5.415, "d": 2.818, "text": "The customer waits about 3 seconds for a reply."}, {"t": 8.983, "d": 3.631, "text": "Then the bot says that her bill is paid, but it has no tool to pay."}, {"t": 13.365, "d": 2.206, "text": "So check a spoken reply like a written one."}], "rule": ["warn", "Watch out", "A spoken reply sounds sure, also when it is wrong."]}, {"dur": 15.723, "beats": [{"t": 0.5, "d": 4.219, "text": "Cut the photo to the box with the amount: it costs 645 tokens."}, {"t": 5.469, "d": 3.949, "text": "Hide each run of 12 or more digits before a model gets the text."}, {"t": 10.168, "d": 4.255, "text": "At the end, your code compares the amount, for a photo and for a call."}], "rule": ["next", "Rule", "Mask card numbers before a model or a log sees them, in a photo and in a call."]}]} };
  window.LESSON_STAGE = keep;
})();
