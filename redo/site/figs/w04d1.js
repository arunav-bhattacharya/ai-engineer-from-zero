/* w04d1 · Anatomy of a good prompt: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gaps · chart. Claim: the one-line prompt gave 50 to 106 words, and the structured prompt gave 14 to 33. Reason: question 1, the reader compares the ranges of two prompts. The shortest and the longest of 10 replies. The accent is the range of the one-line prompt. */
  function gaps(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, f = BW / 110, kids = [K.caps(s.C, 18, 'WORDS IN THE REPLY · 10 RUNS')], y = 50;
    [['One-line prompt', 50, 106, 'accent'], ['Structured prompt', 14, 33, 'mint']].forEach(function (r) {
      kids.push(O.note(x0, y, r[0], { strong: r[3] === 'accent' }), O.note(x0 + BW, y, r[1] + ' to ' + r[2] + ' words', { anchor: 'end', strong: r[3] === 'accent' }));
      kids.push(K.rect(x0, y + 8, BW, 18, 'stone'), K.rect(x0 + r[1] * f, y + 8, (r[2] - r[1]) * f, 18, r[3])); y += 60;
    });
    kids.push(O.note(x0, y - 14, '0'), O.note(x0 + BW, y - 14, '110 words', { anchor: 'end' }));
    return { svg: O.svg(s.W, y, 'The length of 10 replies for each prompt. The one-line prompt gave 50 to 106 words, a wide range. The structured prompt gave 14 to 33 words, a narrow range.', kids), legend: null };
  }

  /* parts · anatomy. Claim: two of the seven parts are new in each call. Reason: question 2, one prompt and its seven parts. The accent is the two parts that are new. */
  function parts(phone) {
    return K.anatomy(phone, [
      { g: 'THE SAME IN EACH CALL', t: '1 · Role', s: 'who the model acts as', m: 'lilac' }, { t: '2 · Task', s: 'the one job', m: 'lilac' }, { t: '3 · Rules', s: 'the limits, each with a reason', m: 'lilac' },
      { t: '4 · Output format', s: 'the exact shape of the reply', m: 'lilac' }, { t: '5 · Examples', s: 'solved cases', m: 'lilac' },
      { g: 'NEW IN EACH CALL', t: '6 · Context', s: 'the data for this call', m: 'accent' }, { t: '7 · Input', s: 'the question, at the end', m: 'accent' }
    ], 'One prompt with seven parts. Role, task, rules, output format and examples are the same in each call. Context and input are new in each call.');
  }

  /* where · compare. Claim: with the ticket in tags, each reply kept the amount. Reason: question 3, the same rules and ticket in three places. The place of the rules and of the ticket, in three versions. The accent is the tags. */
  function where(phone) {
    function one(cap, draw, res, tone) { return { cap: cap, h: 168, draw: function (cx, top, w, kids) { draw(cx, top, kids); kids.push(O.tag(cx, top + 146, res, { tone: tone })); } }; }
    function label(cx, y, t, kids) { kids.push(K.mid(cx, y, t)); }
    return K.panels(phone, [
      one('ONE MESSAGE', function (cx, t, k) { label(cx, t + 12, 'user', k); k.push(K.cell(cx, t + 60, 170, 80, 'stone', 'rules and ticket')); }, '0 of 10', 'bad'),
      one('TWO MESSAGES', function (cx, t, k) { label(cx, t + 12, 'system', k); k.push(K.cell(cx, t + 36, 170, 30, 'lilac', 'rules')); label(cx, t + 70, 'user', k); k.push(K.cell(cx, t + 98, 170, 38, 'peach', 'ticket')); }, '7 of 10', 'plain'),
      one('TWO, WITH TAGS', function (cx, t, k) { label(cx, t + 12, 'system', k); k.push(K.cell(cx, t + 36, 170, 30, 'lilac', 'rules')); label(cx, t + 70, 'user', k); k.push(K.cell(cx, t + 98, 170, 38, 'accent', '<ticket> tags', { strong: true })); }, '10 of 10', 'good')
    ], 'Three places for the rules and the ticket. The ticket ends with an order to write a poem. With rules and ticket in one user message, 0 of 10 replies gave the amount. With the rules in the system prompt and the ticket in the user message, 7 of 10. With the ticket in tags too, 10 of 10.');
  }

  /* rules · compare. Claim: a rule with a number gave 3 bullets in 10 of 10 replies. Reason: question 3, the same reply under a vague rule and under an exact one. The layout of the reply for a vague rule and for an exact one. The accent is the exact number. */
  function rules(phone) {
    function one(cap, rule, exact, res) { return { cap: cap, h: 184, draw: function (cx, top, w, kids) {
      kids.push(K.cell(cx, top + 16, 240, 30, exact ? 'accent' : 'stone', rule, { strong: exact }), O.link([[cx, top + 37], [cx, top + 56]], 'call', false), K.rect(cx - 120, top + 64, 240, 76, 'lilac', 6));
      var L = exact ? [[0, 150], [0, 178], [0, 132]] : [[1, 204], [1, 204], [1, 120]];
      L.forEach(function (l, i) { var y = top + 80 + i * 20; if (!l[0]) kids.push(O.el('circle', { cx: cx - 100, cy: y + 2, r: 3.5, fill: '#17233F' })); kids.push(O.el('rect', { x: l[0] ? cx - 104 : cx - 88, y: y, width: l[1], height: 4, rx: 2, fill: '#17233F', opacity: 0.45 })); });
      kids.push(O.tag(cx, top + 164, res, { tone: exact ? 'good' : 'bad' }));
    } }; }
    return K.panels(phone, [one('A VAGUE RULE', '"Keep it short"', false, '3 bullets in 0 of 10'), one('AN EXACT RULE', '"Exactly 3 bullets"', true, '3 bullets in 10 of 10')],
      'Two rules and the layout of the replies. With the rule Keep it short, each reply is one paragraph, and 0 of 10 have 3 bullets. With the rule Exactly 3 bullets, 10 of 10 replies have 3 bullets.');
  }

  /* tricks · compare. Claim: temperature 0 gave the same guess 10 times. Reason: question 3, ten runs of one prompt in two settings. Ten runs of one prompt, in two settings. One letter is one text. The accent is the text that comes ten times. */
  function tricks(phone) {
    var s = K.size(phone), kids = [], y = 12;
    [['Default temperature', 'ABCDEFGHIJ', '10 runs, 10 different guesses'], ['Temperature 0', 'AAAAAAAAAA', '10 runs, the same guess']].forEach(function (r, i) {
      kids.push(K.mid(s.C, y + 12, r[0], { strong: true }));
      kids = kids.concat(K.strip(s.C, y + 22, r[1].split('').map(function (c) { return { t: c, w: phone ? 27 : 40, m: i ? 'accent' : 'lilac' }; }), { h: 28 }).kids);
      kids.push(K.mid(s.C, y + 68, r[2])); y += 92;
    });
    return { svg: O.svg(s.W, y - 6, 'Ten runs of the one-line prompt in two settings. With the default temperature, the ten replies are ten different texts. With temperature 0, the same text comes ten times. It is still a guess, because the prompt still has gaps.', kids), legend: null };
  }

  /* test · flow. Claim: one messy sample found a gap, and one format line closed it. Reason: question 5, one prompt goes through a test, a change and the test again. A messy sample finds a gap, one line changes, and the sample runs again. The accent is the change. */
  function test(phone) {
    return K.flow(phone, [{ t: 'Messy sample', s: '10 runs, 2 amounts', m: 'stone' }, { t: 'Change one line', s: 'one payment only', m: 'accent' }, { t: 'Run it again', s: '10 runs, 1 amount', m: 'mint' }], null,
      'A messy sample runs 10 times and gives two different amounts. One line of the prompt changes: the amount of one payment. The sample runs 10 times again and gives one amount. After each change, all samples run again.', 'do this after each change');
  }

  /* when · decision path. Claim: the size of the prompt follows the cost of a wrong guess. Reason: three questions in one order, and each one has its own way
     out (question 5). The accent is the last box, all the parts. */
  function when(phone) {
    var s = K.size(phone), kids = [], q = [['Can you see at', 'once it is right?', 'yes', 'One line', 'no'], ['Can a bad guess', 'break the app?', 'yes', 'Four parts', 'no'], ['Will a program', 'send it often?', 'no', 'One line', 'yes']];
    var bh = 56, oh = 36;
    if (phone) {
      var x = 96, w = 156, ox = 276, ow = 116, y = 40, dy = 104;
      q.forEach(function (r, i) {
        var cy = y + i * dy;
        kids.push(K.cell(x, cy, w, bh, 'sky', r[0], { s: r[1], r: 7, strong: false }), O.link([[x + w / 2 + 4, cy], [ox - ow / 2 - 7, cy]], 'call', true), K.mid((x + w / 2 + ox - ow / 2) / 2 - 1, cy - 9, r[2]), K.cell(ox, cy, ow, oh, 'stone', r[3], { r: 6 }));
        kids.push(O.link([[x, cy + bh / 2 + 4], [x, cy + dy - (i === 2 ? 22 : bh / 2) - 7]], 'call', i !== 2), O.note(x + 12, cy + dy / 2 + 5, r[4], { strong: i === 2 }));
      });
      kids.push(K.cell(x, y + 3 * dy, w, 44, 'accent', 'All the parts', { r: 7, strong: true }));
      return { svg: O.svg(s.W, y + 3 * dy + 34, WHEN, kids), legend: null };
    }
    var bw = 142, g = 32, x0 = s.C - (4 * bw + 3 * g) / 2 + bw / 2, y1 = 42, y2 = 150;
    q.forEach(function (r, i) {
      var cx = x0 + i * (bw + g);
      kids.push(K.cell(cx, y1, bw, bh, 'sky', r[0], { s: r[1], r: 7, strong: false }), O.link([[cx + bw / 2 + 4, y1], [cx + bw / 2 + g - 7, y1]], 'call', i !== 2), K.mid(cx + bw / 2 + g / 2 - 1, y1 - 10, r[4], { strong: i === 2 }));
      kids.push(O.link([[cx, y1 + bh / 2 + 4], [cx, y2 - oh / 2 - 7]], 'call', true), O.note(cx + 12, (y1 + y2) / 2 + 9, r[2]), K.cell(cx, y2, bw, oh, 'stone', r[3], { r: 6 }));
    });
    kids.push(K.cell(x0 + 3 * (bw + g), y1, bw, bh, 'accent', 'All the parts', { r: 7, strong: true }));
    return { svg: O.svg(s.W, y2 + oh / 2 + 12, WHEN, kids), legend: null };
  }
  var WHEN = 'Three questions in a row. 1: can you see at once that the result is right? Yes: one line. No: go on. 2: can a bad guess break the app? Yes: the four parts. No: go on. 3: will a program send the prompt often? No: one line. Yes: all the parts, tags and samples.';

  window.LESSON_FIGS = { gaps: gaps, parts: parts, where: where, rules: rules, tricks: tricks, test: test, when: when };
})();
