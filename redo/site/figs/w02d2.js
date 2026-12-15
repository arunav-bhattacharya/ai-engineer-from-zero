/* w02d2 · Next-token prediction and temperature: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers of `speed`, `sydney`, `repeat` and `dials` come from the test Mac of the course
   (see redo/RETROFIT.md, section 12, item 22). The numbers of `odds` and `temps` are the toy example of labs/w02/toy_sampler.py. */
(function () {
  var O = window.Origin;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* speed: tokens in one second when the model reads and when it writes. The accent is the slow one: the reply. */
  function speed(phone) {
    return rows(phone, 'TOKENS IN ONE SECOND', [
      ['Read the prompt', '830 tokens', 1], ['Write the reply', '75 tokens', 75 / 830, true]
    ], 'On the test Mac, the local model reads a prompt at about 830 tokens in one second. It writes the reply at about 75 tokens in one second.');
  }

  /* odds: the odds of five next tokens in the toy example. The accent is the top token, which greedy decoding takes. */
  function odds(phone) {
    return rows(phone, 'NEXT TOKEN · PROBABILITY', [
      [phone ? '" due" · the top token' : '" due" · greedy decoding takes this one', '70.9%', 0.709, true], ['" late"', '15.8%', 0.158], ['" scheduled"', '9.6%', 0.096],
      ['" declined"', '3.5%', 0.035], ['" banana"', '0.2%', 0.002]
    ], 'After the text Your credit card payment is, a toy model gives due 70.9 percent, late 15.8 percent, scheduled 9.6 percent, declined 3.5 percent and banana 0.2 percent. Greedy decoding takes due each time. Sampling picks by these odds.');
  }

  /* sydney: the probability of each token of a wrong answer. The accent is the first token, the guess. */
  function sydney(phone) {
    return rows(phone, 'PROBABILITY OF EACH TOKEN', [
      ['"Sy" · the wrong city starts here', '47%', 0.47, true], ['"dney"', '100%', 1], ['","', '32%', 0.32], ['" not"', '19%', 0.19], ['" Canberra"', '100%', 1]
    ], 'The local model answered Sydney, not Canberra. The first token, Sy, had a probability of 47 percent. The token dney had 100 percent, the comma 32 percent, the token not 19 percent and the token Canberra 100 percent.');
  }

  /* temps: the probability of the top token at three temperatures. The accent is the low temperature. */
  function temps(phone) {
    return rows(phone, 'PROBABILITY OF " due"', [
      ['Temperature 0.2', '99.9%', 0.999, true], ['Temperature 1.0', '70.9%', 0.709], ['Temperature 1.5', '56.0%', 0.56]
    ], 'The top token due has a probability of 99.9 percent at temperature 0.2, 70.9 percent at temperature 1.0 and 56.0 percent at temperature 1.5.');
  }

  /* repeat: the number of different replies in 5 calls. The accent is the run at temperature 0 that gave two. */
  function repeat(phone) {
    return rows(phone, 'DIFFERENT REPLIES IN 5 CALLS', [
      [phone ? 'Temperature 0 · four runs' : 'Temperature 0 · four runs of five', '1 reply', 0.2], [phone ? 'Temperature 0 · one run' : 'Temperature 0 · one run of five', '2 replies', 0.4, true], ['Temperature 0.8', '5 replies', 1]
    ], 'At temperature 0, four runs of five gave one reply for all 5 calls, and one run gave two different replies. At temperature 0.8, the 5 calls gave 5 different replies.');
  }

  /* dials: which sampling arguments the two SDKs accept. The accent is the first no of the Claude SDK: temperature. */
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

  window.LESSON_FIGS = { speed: speed, odds: odds, sydney: sydney, temps: temps, repeat: repeat, dials: dials };
})();
