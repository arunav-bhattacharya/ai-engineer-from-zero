/* w11d6 · Images and audio as input: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 1: the bill photo -(U)-> the vision encoder -(V)-> the model <-(U)- the customer (the question).
   Step 2: the phone photo -(U)-> a tall stack of coins; the photo -(V)-> a crop of the amount box -(U)-> a short stack.
   Step 3: the photo -(U)-> the model -(V)-> the JSON (form) -(U)-> the scales <-(V)- the record of the biller (table).
   Step 4: the voice note (mic) -(U)-> the encoder -(V)-> the decoder (model) -(U)-> the transcript (docs).
   Step 5: the caller -(V)-> speech to text (mic) -(U)-> the model -(V)-> text to speech (bot); a stopwatch times the turn,
   on the centre line under the chain.
   Steps 1 to 5 are centred on the stage centre line x = 42; notes stand in two columns at the same distance left and right of it.
   Step 6: the photo -(U)-> your code <-(V)- the call (mic); your code -(V)-> the provider, -(U)-> the log: an X of
   8-cell spokes with your code at the stage centre (42, -7).
   All steps are iso. Notes are pills on free cells. Each step is a run of beats (content/w11d6.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { photo: G.photo(-140, -28), enc: G.embedder(-28, 28), model: G.model(84, -28), cust: G.person(-28, -84) };
  var T2 = { full: G.photo(-70, -7), big: G.coins(42, 49, [8, 10]), crop: G.photo(42, -63), small: G.coins(154, -7, [2]) };
  var T3 = { photo: G.photo(-182, -49), model: G.model(-70, 7), json: G.form(42, -49), sc: G.scales(154, 7), rec: G.table(42, 63, 2, 3) };
  var T4 = { mic: G.mic(-126, -7), enc: G.embedder(-14, 49), dec: G.model(98, -7), txt: G.docs(210, 49) };
  var T5 = { caller: G.person(-126, 7), stt: G.mic(-14, -49), model: G.model(98, 7), tts: G.person(210, -49), sw: G.stopwatch(42, 91) };
  var T6 = { photo: G.photo(-70, -63), mic: G.mic(-70, 49), app: G.app(42, -7), card: G.card(42, -119), prov: G.model(154, -63), log: G.ledger(154, 49) };
  var STEPS = [
    { t: 'An image becomes patches', short: 'Price it', sec: 0 },
    { t: 'Price it before you send', short: 'Check it', sec: 2 },
    { t: 'Check what comes back', short: 'Speech to text', sec: 2 },
    { t: 'Speech becomes text', short: 'A voice turn', sec: 3 },
    { t: 'A voice turn, stage by stage', short: 'Mask the card', sec: 4 },
    { t: 'Mask the card number', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  var CX = 42;  // the stage centre line; notes stand in two columns at the same distance left and right of it
  function lcol(items, on, y0, dx) { return list(CX - (dx || 300), y0 == null ? -150 : y0, items, on); }
  function rcol(items, on, y0, dx) { return list(CX + (dx || 300), y0 == null ? -150 : y0, items, on); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }

  // Step 1: the encoder cuts the photo into 28 by 28 squares; each square becomes one vector, one token
  function patches(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      pe: D.Connect(T1.photo, T1.enc, { id: 'pe', variant: at(1) ? 'solid' : 'dashed' }),
      em: D.Connect(T1.enc, T1.model, { id: 'em', variant: at(2) ? 'solid' : 'dashed' }),
      cm: D.Connect(T1.cust, T1.model, { id: 'cm', variant: 'solid' })
    };
    var ents = D.Person({ x: T1.cust.x, y: T1.cust.y, role: 'customer', face: 'right', hold: 'phone' }) +
      D.Photo({ x: T1.photo.x, y: T1.photo.y, highlight: now(0) }) +
      D.Embedder({ x: T1.enc.x, y: T1.enc.y, highlight: now(1), dim: !at(1) }) +
      D.Model({ x: T1.model.x, y: T1.model.y, highlight: now(2) });
    var over = pill(T1.photo, 'bill photo') + pill(T1.cust, 'customer') + P({ x: T1.model.x + 124, y: T1.model.y + 24, text: 'the model: reads only tokens', tone: now(0) ? 'sand' : 'plain' });
    over += S({ x: -178, y: -136, text: 'What is the amount due?', from: 'person', tail: 'br' });
    if (at(1)) over += enterG(now(1), pill(T1.enc, 'vision encoder', 'plain') + lcol([['cut into 28×28 squares', 'violet'], ['each square: one vector', 'violet']], false, 100));
    if (at(2)) over += rcol([['one vector = one token', 'mint'], ['image tokens, then the question', 'plain']], now(2), 100);
    var m = mover();
    if (now(1)) { m.go('pe', 'p1', 'mine'); m.go('pe', 'p2', 'mine', { delay: 450 }); m.go('pe', 'p3', 'mine', { delay: 900 }); }
    if (now(2)) { m.go('em', 'v1', 'mine'); m.go('em', 'v2', 'mine', { delay: 450 }); m.go('cm', 'q1', 'req', { delay: 900 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A customer asks for the amount due and sends a photo of a bill. The vision encoder cuts the photo into squares of 28 by 28 pixels and turns each square into a vector. Each vector is one token, and the model reads them next to the question.' };
  }

  // Step 2: the full photo costs about 4,740 tokens; a crop of the amount box costs 645
  function price(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      fb: D.Connect(T2.full, T2.big, { id: 'fb', variant: at(1) ? 'solid' : 'dashed' }),
      fc: D.Connect(T2.full, T2.crop, { id: 'fc', variant: at(2) ? 'solid' : 'dashed' }),
      cs: D.Connect(T2.crop, T2.small, { id: 'cs', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Photo({ x: T2.full.x, y: T2.full.y, highlight: now(0) }) +
      D.Coins({ x: T2.big.x, y: T2.big.y, stacks: [8, 10], highlight: now(1), dim: !at(1) }) +
      D.Photo({ x: T2.crop.x, y: T2.crop.y, highlight: now(2), dim: !at(2) }) +
      D.Coins({ x: T2.small.x, y: T2.small.y, stacks: [2], highlight: now(2), dim: !at(2) });
    var over = pill(T2.full, 'phone photo: 4032×3024');
    over += lcol([['tokens = squares across × down', 'violet'], ['1000×1000: 36 × 36 = 1,296', 'plain']], now(0));
    if (at(1)) over += enterG(now(1), pill(T2.big, 'about 4,740 tokens', 'danger') + rcol([['first shrunk to 2212×1659', 'sand']], false));
    if (at(2)) over += enterG(now(2), P({ x: -68, y: -71, text: 'crop: the amount box', tone: 'plain' }) + pill(T2.small, '645 tokens: 86% less', 'mint') +
      rcol([['the card number stays out', 'mint']], false, -120));
    var m = mover();
    if (now(1)) { m.go('fb', 'c1', 'mine'); m.go('fb', 'c2', 'mine', { delay: 450 }); m.go('fb', 'c3', 'mine', { delay: 900 }); }
    if (now(2)) { m.go('fc', 'c4', 'mine'); m.go('cs', 'c5', 'mine', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Claude multiplies the squares across by the squares down. A full phone photo shrinks to 2212 by 1659 pixels and costs about 4,740 tokens, a tall stack of coins. A crop of the amount box costs 645 tokens, a short stack, and the card number stays out.' };
  }

  // Step 3: the model returns JSON; an empty field goes to a person, and the amount must match the record
  function check(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      pm: D.Connect(T3.photo, T3.model, { id: 'pm', variant: 'solid' }),
      mj: D.Connect(T3.model, T3.json, { id: 'mj', variant: 'solid' }),
      js: D.Connect(T3.json, T3.sc, { id: 'js', variant: at(2) ? 'solid' : 'dashed' }),
      rs: D.Connect(T3.rec, T3.sc, { id: 'rs', variant: at(2) ? 'solid' : 'dashed' })
    };
    var rows = b === 0 ? [{ label: 'biller', mark: 'ok' }, { label: 'due', mark: 'ok' }, { label: 'amount', mark: 'ok' }]
      : b === 1 ? [{ label: 'biller', mark: 'ok' }, { label: 'due' }, { label: 'amount', mark: 'bad' }]
      : [{ label: 'biller', mark: 'ok' }, { label: 'due' }, { label: 'amount', mark: 'ok' }];
    var ents = D.Photo({ x: T3.photo.x, y: T3.photo.y }) +
      D.Model({ x: T3.model.x, y: T3.model.y, highlight: now(0) }) +
      D.Form({ x: T3.json.x, y: T3.json.y, title: 'JSON', rows: rows, highlight: now(1) }) +
      D.Table({ x: T3.rec.x, y: T3.rec.y, rows: 2, cols: 3, highlight: now(2), dim: !at(2) }) +
      D.Scales({ x: T3.sc.x, y: T3.sc.y, tilt: 0, left: 'purple', right: 'purple', highlight: now(2), dim: !at(2) });
    var over = pill(T3.photo, b === 1 ? 'shrunk to 150 px' : 'bill photo', b === 1 ? 'danger' : 'plain') + pill(T3.model, 'the model');
    over += P({ x: T3.json.x + 96, y: T3.json.y - 6, text: 'biller, due date, amount', tone: now(0) ? 'mint' : 'plain' });
    if (now(1)) over += lcol([['a field comes back empty', 'danger']], true) + rcol([['or a wrong amount in the right shape', 'danger']], true);
    if (at(2)) over += enterG(now(2), pill(T3.rec, 'record of the biller', 'plain') + P({ x: T3.sc.x + 110, y: T3.sc.y + 34, text: 'amount = record?', tone: 'mint' }) +
      lcol([['empty field: a person checks', 'sand']], false) + rcol([['no match: no money moves', 'mint']], false));
    var m = mover();
    if (now(0)) { m.go('pm', 'i1', 'mine'); m.go('mj', 'j1', 'back', { delay: 1200 }); }
    if (now(1)) m.go('mj', 'j2', 'back');
    if (now(2)) { m.go('js', 'j3', 'back'); m.go('rs', 'r1', 'back', { delay: 300 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The model reads the bill photo and returns three fields as JSON. When the image shrinks too far, a field comes back empty or wrong. An empty field goes to a person, and scales compare the amount with the record of the biller before any money moves.' };
  }

  // Step 4: speech becomes a spectrogram, the encoder makes vectors, the decoder writes the text
  function speech(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      me: D.Connect(T4.mic, T4.enc, { id: 'me', variant: 'solid' }),
      ed: D.Connect(T4.enc, T4.dec, { id: 'ed', variant: at(1) ? 'solid' : 'dashed' }),
      dt: D.Connect(T4.dec, T4.txt, { id: 'dt', variant: at(1) ? 'solid' : 'dashed' })
    };
    var ents = D.Mic({ x: T4.mic.x, y: T4.mic.y, waves: true, highlight: now(0) }) +
      D.Embedder({ x: T4.enc.x, y: T4.enc.y, highlight: now(0) }) +
      D.Model({ x: T4.dec.x, y: T4.dec.y, highlight: now(1), dim: !at(1) }) +
      D.Docs({ x: T4.txt.x, y: T4.txt.y, count: 1, highlight: now(2), dim: !at(1) });
    var over = pill(T4.mic, 'voice note') + pill(T4.enc, 'encoder');
    over += lcol([['spectrogram: pitch at each moment', 'violet']], now(0), -150, 270);
    if (at(1)) over += enterG(now(1), P({ x: T4.dec.x - 70, y: T4.dec.y - 34, text: 'decoder', tone: 'plain' }) + pill(T4.txt, 'transcript', 'plain') +
      lcol([['writes one token at a time', 'plain']], false, -120, 270));
    if (at(2)) over += rcol([['Whisper on your Mac: mlx-whisper', 'mint'], ['cloud: gpt-transcribe', 'violet'], ['whisper-1 shuts down in February 2027', 'danger']], now(2), -150, 270);
    var m = mover();
    if (now(0)) { m.go('me', 's1', 'req'); m.go('me', 's2', 'req', { delay: 500 }); }
    if (now(1)) { m.go('ed', 'v1', 'mine'); m.go('dt', 't1', 'back', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A voice note goes from a microphone to an encoder as a spectrogram, a picture of the pitches at each moment. The encoder makes vectors, and a decoder writes the transcript one token at a time. Whisper can do this on your Mac.' };
  }

  // Step 5: speech to text, the model, text to speech; in a row they add up to seconds, streamed they get under one
  function turn(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var busy = at(2);
    var L = {
      cs: D.Connect(T5.caller, T5.stt, { id: 'cs', variant: 'solid', busy: busy }),
      sm: D.Connect(T5.stt, T5.model, { id: 'sm', variant: 'solid', busy: busy }),
      mt: D.Connect(T5.model, T5.tts, { id: 'mt', variant: 'solid', busy: busy })
    };
    var ents = D.Person({ x: T5.caller.x, y: T5.caller.y, role: 'customer', face: 'right', hold: 'phone' }) +
      D.Mic({ x: T5.stt.x, y: T5.stt.y, waves: true }) +
      D.Model({ x: T5.model.x, y: T5.model.y }) +
      D.Person({ x: T5.tts.x, y: T5.tts.y, role: 'bot', face: 'left' }) +
      D.Stopwatch({ x: T5.sw.x, y: T5.sw.y, value: b === 0 ? .1 : b === 1 ? .8 : .22, highlight: at(1), dim: !at(1) });
    var over = pill(T5.caller, 'caller') + pill(T5.stt, '1. speech to text') + pill(T5.model, '2. the model') + pill(T5.tts, '3. text to speech');
    over += S({ x: 114, y: -121, text: 'Autopay is off.', from: 'bot', tail: 'br' });
    if (now(1)) over += enterG(true, pill(T5.sw, 'one after another: 2 to 4 s', 'danger'));
    if (at(2)) over += enterG(now(2), pill(T5.sw, 'streamed: under 1 s', 'mint') +
      lcol([['each stage feeds the next', 'mint']], false) + rcol([['speech to speech: under 500 ms', 'violet']], false));
    var m = mover();
    if (now(0)) { m.go('cs', 'a1', 'req'); m.go('sm', 'a2', 'back', { delay: 1200 }); m.go('mt', 'a3', 'back', { delay: 2400 }); }
    if (now(1)) { m.go('cs', 'a4', 'req', { duration: 1600 }); m.go('sm', 'a5', 'back', { delay: 1600, duration: 1600 }); m.go('mt', 'a6', 'back', { delay: 3200, duration: 1600 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A caller speaks. Speech to text writes the words, the model decides the reply, and text to speech speaks it. A stopwatch shows the turn: 2 to 4 seconds when the stages run one after another, under 1 second when they stream.' };
  }

  // Step 6: mask the card number in the photo and in the transcript, before it reaches the provider or the log
  function mask(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      pa: D.Connect(T6.photo, T6.app, { id: 'pa', variant: 'solid' }),
      ma: D.Connect(T6.mic, T6.app, { id: 'ma', variant: 'solid' }),
      ap: D.Connect(T6.app, T6.prov, { id: 'ap', variant: at(2) ? 'solid' : 'dashed' }),
      al: D.Connect(T6.app, T6.log, { id: 'al', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Photo({ x: T6.photo.x, y: T6.photo.y, highlight: now(0) }) +
      D.Mic({ x: T6.mic.x, y: T6.mic.y, waves: true, highlight: now(0) }) +
      D.Card({ x: T6.card.x, y: T6.card.y, mask: at(1), last4: '1111', mat: at(1) ? 'blue' : 'orange', highlight: now(1) }) +
      D.App({ x: T6.app.x, y: T6.app.y, highlight: now(1) }) +
      D.Model({ x: T6.prov.x, y: T6.prov.y, highlight: now(2), dim: !at(2) }) +
      D.Ledger({ x: T6.log.x, y: T6.log.y, rows: 5, highlight: now(2), dim: !at(2) });
    var over = pill(T6.photo, 'statement photo') + pill(T6.mic, 'support call') + pill(T6.app, 'your code');
    over += pill(T6.card, at(1) ? 'masked: last 4 only' : 'full card number', at(1) ? 'mint' : 'danger');
    if (at(2)) over += enterG(now(2), pill(T6.prov, 'the provider: ****1111', 'mint') + pill(T6.log, 'the log: ****1111', 'mint'));
    var m = mover();
    if (now(0)) { m.go('pa', 'k1', 'poison'); m.go('ma', 'k2', 'poison', { delay: 400 }); }
    if (now(2)) { m.go('ap', 'k3', 'msg'); m.go('al', 'k4', 'msg', { delay: 400 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A statement photo and a support call both carry a card number to your code. Your code masks the number to its last four digits. Only the masked number goes on to the provider and to the log.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [patches, price, check, speech, turn, mask][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var reads = s === 0 ? [['Only tokens', 'warn'], ['Squares, as vectors', 'good'], ['1 patch = 1 token', 'good']][b]
      : s === 1 ? ['Patches of 28 pixels', 'good']
      : s === 2 ? [['3 fields as JSON', 'good'], ['A field came back empty', 'bad'], ['Fields, checked', 'good']][b]
      : s === 3 ? [['A spectrogram', 'good'], ['Vectors, then text', 'good'], ['Text, on your Mac', 'good']][b]
      : s === 4 ? ['Speech, as text', 'good'] : ['Photos and speech', 'good'];
    var cost = s === 0 ? ['Not counted yet', 'warn']
      : s === 1 ? [['1,296 for 1000×1000', 'good'], ['About 4,740 tokens', 'bad'], ['645 tokens', 'good']][b]
      : s === 2 ? ['645 tokens', 'good']
      : s === 3 ? (b === 2 ? ['No fee on your Mac', 'good'] : ['Depends on the model', 'warn'])
      : s === 4 ? [['Time: 3 stages', 'warn'], ['2 to 4 seconds', 'bad'], ['Under 1 second', 'good']][b]
      : ['Crop saves tokens', 'good'];
    var card = s === 0 ? ['Not checked yet', 'warn']
      : s === 1 ? (b === 2 ? ['Cropped out', 'good'] : ['In the full photo', 'bad'])
      : s === 2 ? ['Cropped out', 'good']
      : s < 5 ? ['In the recording', 'warn']
      : [['Full number: unsafe', 'bad'], ['Masked: last 4', 'good'], ['Masked everywhere', 'good']][b];
    return [['What does the model read?', reads[0], reads[1]], ['What does it cost?', cost[0], cost[1]], ['Is the card number safe?', card[0], card[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d6', title: 'Images and audio as input', level: 'Intermediate',
    legend: [['patch or vector', '#b79ce6'], ['question or sound', '#f3b47f'], ['text back', '#9fd28f'], ['masked card number', '#efb041', 1]],
    viewBox: [-398, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
