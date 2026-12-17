/* w11d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d6 · Images and audio as input: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One scene for all five steps. The model stands on the centre line. Mia (the customer) and Leo (the engineer) stand above it as
   a mirror pair. The bill photo and the call audio stand below it as a mirror pair: images on the left, audio on the right. The
   record of the biller stands off the photo, and the log off the audio, as a mirror pair. The stopwatch is on the centre line
   under the photo and the audio. Notes stand in a column top left (x -300) and its mirror top right (x 300).
   The story, in seven lines:
   1. The place: the intake of a bill-pay app, where customers send photos of paper bills and call about their payments.
   2. The people: Mia, a customer, and Leo, the engineer who runs the intake on a local model.
   3. The stake: the photo of Mia must become the right amount, $84.20, and her card number must not reach a log.
   4. The search: Leo counts the patches of one photo: 4,740 tokens on Claude, 11,846 on the local model, and a full photo that
      failed in 4 of 5 tries.
   5. The first fix: Leo shrinks the bill to 100 px. The model still answers, $84.29 in the right shape, and the check says nothing.
      On the call, the old mask needs 16 digits, and Whisper writes the spoken 4 as "for": 15 digits reach the log.
   6. The turn: a readable size (1000 px) and a comparison with the record of the biller; a mask that counts any run of 12 or
      more digits. One voice turn takes 2.7 s with the models loaded.
   7. The return: the bill of Mia again: the amount matches the record, and the log shows ****1111. Then the learner's own code:
      where does an image or a transcript reach a model or a log before a mask?
   Each step is a run of beats (content/w11d6.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    model: G.model(0, -42), mia: G.person(140, -112), leo: G.person(-140, -112),
    photo: G.photo(-112, 14), mic: G.mic(112, 14), rec: G.table(-224, -42, 2, 3), log: G.ledger(224, -42), watch: G.stopwatch(0, 70)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The photo of Mia costs 4,740 tokens on Claude, 11,846 locally', short: 'The request', sec: 0 },
    { t: 'Leo sends the image first and the question second', short: 'Shrink and check', sec: 1 },
    { t: 'At 100 pixels the bill reads $84.29, and no check fires', short: 'The call', sec: 2 },
    { t: 'Whisper hears the 4 as "for", and the old mask leaks 15 digits', short: 'One voice turn', sec: 3 },
    { t: 'One voice turn takes 2.7 s, and the log shows ****1111', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['mia'], ['photo'], ['model'], ['leo']], [['leo'], ['model'], ['model'], ['mia']], [['watch'], ['photo'], ['model'], ['rec']],
    [['mic'], ['mic'], ['log'], ['log']], [['watch'], ['model'], ['rec', 'log'], ['leo']]];
  var HOT = [[['mm'], ['pm'], ['pm'], ['lm']], [['lm'], ['pm'], ['lm'], ['mm']], [['pw'], ['pm'], ['pm'], ['pr']],
    [['mm'], ['am'], ['al'], ['al']], [['pw', 'aw'], ['mm'], ['pr', 'al'], ['lm']]];

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var leak = s === 3 && b === 2, wrong = s === 2 && (b === 1 || b === 2);
    var NAMES = {
      model: s === 3 ? 'Whisper' : s === 4 ? 'Model' : 'Vision model', mia: 'Mia', leo: 'Leo',
      photo: wrong ? 'Bill: 100 px' : s === 2 && b === 3 ? 'Bill: 1000 px' : 'Bill photo', mic: s >= 3 ? 'Call of Mia' : 'Call audio',
      rec: 'Biller record', log: leak ? 'Log: 15 digits' : s >= 3 && at(3) || s === 4 ? 'Log: ****1111' : 'Log',
      watch: s === 4 ? '2.7 s warm' : s === 2 && b === 0 ? 'Failed 4 of 5' : 'Wait'
    };
    var bad = { photo: wrong, log: leak, watch: s === 2 && b === 0, model: s === 4 && b === 1 };
    var hi = {}, hot = {};
    HI[s][b].forEach(function (k) { hi[k] = true; }); HOT[s][b].forEach(function (k) { hot[k] = true; });
    var v = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var L = {
      mm: D.Connect(O.mia, O.model, { id: 'mm', heads: 'both', variant: v('mm') }),
      lm: D.Connect(O.leo, O.model, { id: 'lm', heads: 'both', variant: v('lm') }),
      pm: D.Connect(O.photo, O.model, { id: 'pm', variant: v('pm') }),
      am: D.Connect(O.mic, O.model, { id: 'am', variant: v('am') }),
      pr: D.Connect(O.photo, O.rec, { id: 'pr', heads: 'both', variant: v('pr') }),
      al: D.Connect(O.mic, O.log, { id: 'al', variant: v('al') }),
      pw: D.Connect(O.photo, O.watch, { id: 'pw', heads: 'none', variant: v('pw') }),
      aw: D.Connect(O.mic, O.watch, { id: 'aw', heads: 'none', variant: v('aw') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var watchV = s === 2 ? [.9, .3, .3, .35][b] : s === 4 ? [.45, .45, .45, .45][b] : .2;
    var ents =
      D.Person({ x: O.leo.x, y: O.leo.y, role: 'engineer', face: 'right', highlight: hi.leo }) +
      D.Person({ x: O.mia.x, y: O.mia.y, role: 'customer', face: 'left', hold: 'phone', highlight: hi.mia }) +
      D.Table({ x: O.rec.x, y: O.rec.y, rows: 2, cols: 3, hl: (s === 2 && b === 3) || (s === 4 && b === 2) ? 0 : null, highlight: hi.rec }) +
      D.Ledger({ x: O.log.x, y: O.log.y, rows: s >= 3 ? 3 : 1, highlight: hi.log }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model }) +
      D.Photo({ x: O.photo.x, y: O.photo.y, highlight: hi.photo }) +
      D.Mic({ x: O.mic.x, y: O.mic.y, highlight: hi.mic, dim: s < 3 }) +
      D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: watchV, highlight: hi.watch });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k];
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: bad[k] ? 'danger' : hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'phone photo: 4032 × 3024', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'one patch, one token', 'violet');
      if (at(2)) over += note(b, 2, ROW[3], 'Claude: 79 × 60 = 4,740 tokens', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'local model: 11,846 tokens', 'sand');
      if (now(0)) go('mm', 'p', 'req');
      if (now(1)) { go('pm', 't1', 'mine'); go('pm', 't2', 'mine', { delay: 450 }); go('pm', 't3', 'mine', { delay: 900 }); }
      if (now(2)) go('pm', 't', 'mine');
      if (now(3)) go('lm', 'q', 'req');
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], '1. image block: base64', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], '2. text block: the question', 'violet');
      if (at(2)) over += note(b, 2, ROW[2], 'local by default · Claude with a key', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'City Power · $84.20', 'mint');
      if (now(0)) go('lm', 'i', 'req');
      if (now(1)) go('pm', 'q', 'msg');
      if (now(2)) go('lm', 'r', 'back', { back: true });
      if (now(3)) go('mm', 'a', 'back', { back: true });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'full size: failed in 4 of 5 tries', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], '100 px: 79 tokens, no null', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'amount right in 1 of 10 · 84.29', 'danger');
      if (at(3)) over += note(b, 3, ROW[3], '1000 px: 765 tokens · check the record', 'mint');
      if (now(0)) go('pw', 'w', 'poison');
      if (now(1)) go('pm', 's', 'mine');
      if (now(2)) go('lm', 'x', 'poison', { back: true });
      if (now(3)) { go('pm', 'g', 'mine'); go('pr', 'c', 'msg', { delay: 1100 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[3], 'Whisper on the Mac: audio stays', 'sand');
      if (at(1)) over += note(b, 1, ROW[4], 'heard: "for 111-1111-1111-1111"', 'danger');
      if (at(2)) over += note(b, 2, ROW[5], 'old mask: 23 of 32 kept digits', 'danger');
      if (at(3)) over += note(b, 3, ROW[0], 'new mask: 12+ digits · 0 of 32', 'mint');
      if (now(0)) go('mm', 'v', 'req');
      if (now(1)) go('am', 'h', 'req');
      if (now(2)) go('al', 'l', 'poison');
      if (now(3)) go('al', 'm', 'write');
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'hear 1.1 · think 0.6 · speak 1.1 s', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'reply: "you have paid" · no tool', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], '$84.20 matches the record', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'your code: where is the mask?', 'violet');
      if (now(0)) { go('am', 'h', 'req'); go('mm', 'r', 'back', { back: true, delay: 1100 }); }
      if (now(1)) go('mm', 'x', 'poison', { back: true });
      if (now(2)) { go('pr', 'c', 'msg'); go('al', 'm', 'write', { delay: 1100 }); }
      if (now(3)) go('lm', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The intake of a bill-pay app on an isometric floor. The model stands in the middle. Mia, the customer, and Leo, the engineer, stand above it. The bill photo and the call audio stand below it, with the record of the biller beside the photo and the log beside the audio. A stopwatch stands between the photo and the audio.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var gets = [
      ['Patches of the photo', 'good'],
      ['Image block, then text', 'good'],
      b === 3 ? ['A 1000 px bill', 'good'] : b === 0 ? ['A full photo', 'warn'] : ['A 100 px bill', 'bad'],
      b < 3 ? ['15 digits of the card', b === 2 ? 'bad' : 'warn'] : ['Text with ****1111', 'good'],
      ['The masked transcript', 'good']
    ][s];
    var cost = [
      ['4,740 tokens on Claude', 'warn'],
      ['47 KB of base64', 'good'],
      [['Failed in 4 of 5', 'bad'], ['79 tokens', 'warn'], ['79 tokens', 'warn'], ['765 tokens, 2 s', 'good']][b],
      ['About 1 s a call', 'good'],
      ['2.7 s warm, 5.3 s fresh', 'warn']
    ][s];
    var risk = [
      ['A slow first reply', 'warn'],
      ['A reply in a code fence', 'warn'],
      ['$84.29 passes the check', b === 1 || b === 2 ? 'bad' : 'warn'],
      ['A spoken 4 as "for"', b === 1 ? 'bad' : 'warn'],
      ['A claim with no tool', b === 1 ? 'bad' : 'warn']
    ][s];
    return [['What does the model get?', gets[0], gets[1]], ['What does it cost?', cost[0], cost[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d6', title: 'Images and audio as input', level: 'Intermediate',
    legend: [['image or audio', '#f3b47f'], ['answer', '#9fd28f'], ['patches', '#b79ce6'], ['question or check', '#efb041', 1], ['masked text', '#5d5466', 1], ['failed or leaked', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 410],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.592, "beats": [{"t": 0.5, "d": 8.077, "text": "Mia pays her power bill in the app. She sends a phone photo of the paper bill, 4032 by 3024 pixels."}, {"t": 8.827, "d": 7.308, "text": "The model reads only tokens. A vision encoder cuts the photo into patches, and each patch becomes one token."}, {"t": 16.385, "d": 8.077, "text": "On a Claude 5.5 model, the photo shrinks to 2212 by 1659 first. Its 79 by 60 patches cost 4,740 tokens."}, {"t": 24.712, "d": 9.231, "text": "Leo runs the intake on a local model. It counts its own patches: 11,846 tokens for the same photo. What does that cost him?"}], "silent": true, "rule": ["insight", "Key idea", "Each model counts its own patches. Count the tokens before you send."]}, {"dur": 29.208, "beats": [{"t": 0.5, "d": 6.154, "text": "Leo builds one user message. The image block comes first, with the photo as base64 text."}, {"t": 6.904, "d": 5.769, "text": "The question comes second: give the biller, the due date and the amount as JSON."}, {"t": 12.923, "d": 6.923, "text": "The same request goes to the local model, or to Claude with a key. Leo keeps it local."}, {"t": 20.096, "d": 8.462, "text": "On the fake bill, the local model answers City Power, the due date and $84.20. But the full photo is another story."}], "silent": true, "rule": ["tip", "Tip", "The same request goes to the local model, and to Claude with your key."]}, {"dur": 32.669, "beats": [{"t": 0.5, "d": 8.077, "text": "Leo sends the full photo, and the wait grows. At full size, the local runner failed in 4 of 5 tries."}, {"t": 8.827, "d": 7.308, "text": "So Leo shrinks the bill hard, to save tokens. At 100 pixels, the model still answers, with no null."}, {"t": 16.385, "d": 8.077, "text": "The amount is right in 1 of 10 runs. It says 84.29 in the right shape, and the check says nothing."}, {"t": 24.712, "d": 7.308, "text": "Leo sends 1000 pixels, 765 tokens, and compares each amount with the record of the biller. Then Mia calls."}], "silent": true, "rule": ["warn", "Rule", "Compare each value from an image with a trusted record before any money moves."]}, {"dur": 28.438, "beats": [{"t": 0.5, "d": 6.538, "text": "Mia calls to stop autopay. Whisper runs on the Mac of Leo, so the audio stays there."}, {"t": 7.288, "d": 4.615, "text": "Mia reads her card number digit by digit. Whisper writes \"for 111-1111-1111-1111\"."}, {"t": 12.154, "d": 7.308, "text": "The old mask needs 16 digits, so 15 digits reach the log. Of 32 card calls, 23 kept digits."}, {"t": 19.712, "d": 8.077, "text": "The new mask counts any run of 12 or more digits, and none kept digits. Now Mia waits for a reply."}], "silent": true, "rule": ["warn", "Watch out", "Mask with a count of digits. A spoken number does not keep its shape."]}, {"dur": 30.746, "beats": [{"t": 0.5, "d": 7.692, "text": "One turn runs three stages in a row: hear, think and speak. With the models loaded, it took 2.7 s."}, {"t": 8.442, "d": 6.923, "text": "One reply said that her bill was paid. The turn has no payment tool, so nothing was paid."}, {"t": 15.615, "d": 6.154, "text": "Back to the bill of Mia: the amount matches the record, and the log shows ****1111."}, {"t": 22.019, "d": 8.077, "text": "Now open your own code. Where does an image or a transcript reach a model or a log before a mask?"}], "silent": true, "rule": ["next", "Next", "A voice agent loop adds tools, a read-back and a spoken yes."]}]} };
  window.LESSON_STAGE = keep;
})();
