/* w02d2 · Next-token prediction and temperature: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* loop · flow. Claim: one turn of the loop adds one token. Reason: question 5, the text goes through three stages, and then the loop starts again. The one job of a model, again and again. The accent is the pick. */
  function loop(phone) {
    return K.flow(phone, [{ t: 'Read all tokens', s: '"… payment is"', m: 'lilac' }, { t: 'Score each token', s: '" due" 70.9%', m: 'mint' }, { t: 'Pick one token', s: '" due"', m: 'accent' }], null,
      'The model reads all the tokens so far, scores each possible next token, and picks one. The token goes to the end of the text, and the loop starts again.', 'add the token to the end, then start again');
  }

  /* odds · chart. Claim: greedy decoding takes the top token, and sampling rolls a weighted die. Reason: question 1, the reader compares five probabilities. The odds of five next tokens in the toy example. The accent is the top token, which greedy decoding takes. */
  function odds(phone) {
    return K.rows(phone, 'NEXT TOKEN · PROBABILITY', [
      [phone ? '" due" · the top token' : '" due" · greedy decoding takes this one', '70.9%', 0.709, true], ['" late"', '15.8%', 0.158], ['" scheduled"', '9.6%', 0.096],
      ['" declined"', '3.5%', 0.035], ['" banana"', '0.2%', 0.002]
    ], 'After the text Your credit card payment is, a toy model gives due 70.9 percent, late 15.8 percent, scheduled 9.6 percent, declined 3.5 percent and banana 0.2 percent. Greedy decoding takes due each time. Sampling picks by these odds.');
  }

  /* sydney · chart. Claim: the wrong city won the first token with 47%, and the correct city had 25%. Reason: question 1, the reader compares three probabilities. The choices for the first token of a wrong answer. The accent is the token that the model took. */
  function sydney(phone) {
    return K.rows(phone, 'FIRST TOKEN · PROBABILITY', [
      [phone ? '"Sy" · the wrong city' : '"Sy" · the model took this one, the wrong city', '47%', 0.47, true], [phone ? '"Can" · the correct city' : '"Can" · the start of the correct city', '25%', 0.25], ['All other tokens', '28%', 0.28]
    ], 'The local model answered Sydney, not Canberra. For the first token, Sy had a probability of 47 percent, and the model took it. Can, the start of the correct city, had 25 percent. All other tokens together had 28 percent.');
  }

  /* temps · chart. Claim: a low temperature gives almost all the odds to the top token. Reason: question 1, the reader compares five probabilities at three temperatures. The odds of the five tokens at three temperatures. The accent is the top token. */
  function temps(phone) {
    var s = K.size(phone), names = ['" due"', '" late"', '" scheduled"', '" declined"', '" banana"'], p = [0.709, 0.158, 0.096, 0.035, 0.002], T = [0.2, 1, 1.5];
    var lab = phone ? 92 : 112, col = phone ? 66 : 146, gap = phone ? 9 : 26, x0 = s.C - (lab + 3 * col + 2 * gap) / 2, kids = [];
    names.forEach(function (n, i) { kids.push(O.note(x0, 64 + i * 30, n, { strong: !i })); });
    T.forEach(function (t, j) {
      var x = x0 + lab + j * (col + gap), q = p.map(function (v) { return Math.pow(v, 1 / t); }), sum = q.reduce(function (a, b) { return a + b; }, 0);
      kids.push(K.mid(x + col / 2, 16, (phone ? '' : 'Temperature ') + t.toFixed(1), { strong: true }));
      kids.push(K.mid(x + col / 2, 38, (100 * q[0] / sum).toFixed(1) + '%'));
      q.forEach(function (v, i) { kids.push(K.rect(x, 52 + i * 30, col, 16, 'stone'), K.rect(x, 52 + i * 30, Math.max(3, col * v / sum), 16, i ? 'mint' : 'accent')); });
    });
    return { svg: O.svg(s.W, 210, 'The odds of five tokens at three temperatures. At 0.2, the token due has 99.9 percent and the others have almost nothing. At 1.0, due has 70.9 percent. At 1.5, due has 56.0 percent, and the four other tokens have more than before.', kids), legend: null };
  }

  /* repeat · chart. Claim: at temperature 0, one run of five gave two different replies. Reason: question 1, the reader compares the counts of different replies in three settings. The number of different replies in 5 calls. The accent is the run at temperature 0 that gave two. */
  function repeat(phone) {
    return K.rows(phone, 'DIFFERENT REPLIES IN 5 CALLS', [
      [phone ? 'Temperature 0 · four runs' : 'Temperature 0 · four runs of five', '1 reply', 0.2], [phone ? 'Temperature 0 · one run' : 'Temperature 0 · one run of five', '2 replies', 0.4, true], ['Temperature 0.8', '5 replies', 1]
    ], 'At temperature 0, four runs of five gave one reply for all 5 calls, and one run gave two different replies. At temperature 0.8, the 5 calls gave 5 different replies.');
  }

  /* dials · compare. Claim: the Claude SDK accepts no sampling dial, and the OpenAI SDK accepts two. Reason: question 3, the same three arguments on two SDKs, and the difference is yes or no. Which sampling arguments the two SDKs accept. The accent is the first no of the Claude SDK: temperature. */
  function dials(phone) {
    var W = phone ? 340 : 700, C = W / 2, dx = phone ? 84 : 120, lab = phone ? 78 : 110, kids = [];
    var cols = ['temperature', 'top_p', 'top_k'], gx = C + lab / 2, xs = [gx - dx, gx, gx + dx], xl = xs[0] - dx / 2 - lab + 8;
    var rws = [['anthropic', ['no', 'no', 'no']], ['openai', ['yes', 'yes', 'no']]], y0 = 22, dy = 44;
    cols.forEach(function (c, j) { kids.push(O.note(xs[j], y0, c, { anchor: 'middle', code: true })); });
    rws.forEach(function (r, i) {
      var y = y0 + 34 + i * dy;
      kids.push(O.note(xl, y + 4.5, r[0], { strong: true }));
      r[1].forEach(function (v, j) { kids.push(O.tag(xs[j], y, v, { tone: i === 0 && j === 0 ? 'accent' : (v === 'no' ? 'quiet' : 'plain') })); });
    });
    // the same space at the right as the label column takes at the left
    kids.push(O.el('rect', { x: W - xl - 2, y: y0, width: 2, height: 2, fill: 'none' }));
    return { svg: O.svg(W, y0 + 34 + dy + 26, 'The anthropic SDK accepts no temperature, no top_p and no top_k. The openai SDK accepts temperature and top_p, and no top_k.', kids), legend: null };
  }

  window.LESSON_FIGS = { loop: loop, odds: odds, sydney: sydney, temps: temps, repeat: repeat, dials: dials };
})();
