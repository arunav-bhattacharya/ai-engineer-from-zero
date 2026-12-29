/* w07d5 · LLM as judge: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* reader · compare. Claim: a judge sees that two different texts say the same. Reason: one answer, checked in two ways. The accent is the verdict of the judge. */
  function reader(phone) {
    function pair(cx, top, kids) {
      kids.push(K.mid(cx, top + 12, 'the doc'), K.cell(cx, top + 34, 250, 30, 'lilac', '"the business day before"'));
      kids.push(K.mid(cx, top + 74, 'the bot'), K.cell(cx, top + 96, 250, 30, 'mint', '"It runs on Friday."'));
      kids.push(O.link([[cx, top + 115], [cx, top + 133]], 'call', false));
    }
    return K.panels(phone, [
      { cap: 'CODE COMPARES LETTERS', h: 216, draw: function (cx, top, w, kids) {
        pair(cx, top, kids); kids.push(K.cell(cx, top + 160, 250, 44, 'stone', 'no text in common', { s: 'a regex finds no match' }), O.tag(cx, top + 200, 'fail, and that is wrong', { tone: 'bad' }));
      } },
      { cap: 'A JUDGE READS', h: 216, draw: function (cx, top, w, kids) {
        pair(cx, top, kids); kids.push(K.cell(cx, top + 160, 250, 44, 'accent', 'the same day', { s: 'Saturday moves to Friday', strong: true }), O.tag(cx, top + 200, 'pass', { tone: 'good' }));
      } }
    ], 'One answer, checked in two ways. The doc says: the business day before. The bot says: it runs on Friday. Code compares the letters, finds no text in common, and fails a right answer. A judge reads the two texts, sees that they name the same day, and passes the answer.');
  }

  /* critique · anatomy. Claim: the critique shows that the judge used a different rule. Reason: one verdict and its parts. The accent is the line that names the wrong rule. */
  function critique(phone) {
    return K.anatomy(phone, [
      { g: 'WHAT THE JUDGE GETS', t: 'each fact is in the sources', s: 'the rule that you wrote', m: 'sky' }, { t: '"There is a fee if you pay late."', s: 'the answer: no wrong fact', m: 'mint' },
      { g: 'WHAT THE JUDGE WRITES', t: '"fails to specify the amount"', s: 'the critique: a different rule', m: 'accent' }, { t: 'passed: false', s: 'the verdict: wrong here', m: 'peach' }
    ], 'One verdict with its parts. The judge gets a rule, each fact is in the sources, and an answer, there is a fee if you pay late. The answer has no wrong fact. The judge writes a critique, fails to specify the amount, and the verdict false. The critique shows that the judge used a rule that you did not write.');
  }

  /* rates · chart. Claim: count the two kinds of mistake apart. Reason: 40 results in two groups, and the share in each group is the idea. The accent is the mistakes. */
  function rates(phone) {
    var s = K.size(phone), kids = [], n = 10, g = phone ? 28 : 34, x0 = s.C - (n - 1) * g / 2, r = g * 0.4;
    [['20 answers with a fault', 18, 'the judge found 18', 'TPR 90%', 'peach'], ['20 good answers', 16, 'the judge passed 16', 'TNR 80%', 'mint']].forEach(function (row, k) {
      var top = 14 + k * (2 * g + 84);
      kids.push(K.mid(s.C, top + 8, row[0], { strong: true }));
      for (var i = 0; i < 20; i++) {
        var x = x0 + (i % n) * g, y = top + 24 + r + Math.floor(i / n) * g, bad = i >= row[1];
        kids.push(O.el('rect', { x: x - r, y: y - r, width: 2 * r, height: 2 * r, rx: 5, fill: bad ? 'var(--accent)' : 'var(--m-' + row[4] + '-3)', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
        if (bad) kids.push(O.el('path', { d: 'M' + (x - 5) + ' ' + (y - 5) + 'L' + (x + 5) + ' ' + (y + 5) + 'M' + (x + 5) + ' ' + (y - 5) + 'L' + (x - 5) + ' ' + (y + 5), stroke: 'var(--d-ink)', 'stroke-width': 2, fill: 'none' }));
      }
      var yl = top + 24 + 2 * g + 16; kids.push(O.note(x0 - r, yl, row[2]), O.note(x0 + (n - 1) * g + r, yl, row[3], { anchor: 'end', strong: true }));
    });
    return { svg: O.svg(s.W, 14 + 2 * (2 * g + 84) - 14, 'Forty labeled answers as tiles. In the first group, 20 answers have a fault: the judge found 18 and missed 2, so TPR is 90 percent. In the second group, 20 answers are good: the judge passed 16 and failed 4, so TNR is 80 percent. The mistakes have a cross.', kids), legend: null };
  }

  /* flags · chart. Claim: when faults are rare, most flags are false alarms. Reason: four counts, and the share in each bar is the idea. The accent is the false alarms. */
  function flags(phone) {
    return K.split(phone, 'ANSWERS THAT THE JUDGE FAILED', [
      { t: '100 answers', v: '22 flags', len: 22 / 67, parts: [[18, 'mint', '18 real'], [4, 'accent', '4 false alarms']] },
      { t: '1,000 answers', v: '67 flags', parts: [[18, 'mint', '18 real'], [49, 'accent', '49 false alarms']] }
    ], 'Two bars with the answers that the judge failed. With 100 answers there are 22 flags: 18 real and 4 false alarms. With 1,000 answers there are 67 flags: 18 real and 49 false alarms. The two cases have the same 20 real fails.');
  }

  /* orders · compare. Claim: only an answer that wins in both orders wins. Reason: the same call in two versions. The accent is B, the answer that wins in both. */
  function orders(phone) {
    function call(cap, first, second) {
      return { cap: cap, h: 168, draw: function (cx, top, w, kids) {
        [['first', first], ['second', second]].forEach(function (p, i) {
          var y = top + 34 + i * 64, b = p[1] === 'B';
          kids.push(K.mid(cx, y - 22, p[0])); kids.push(K.cell(cx, y, 250, 32, b ? 'accent' : 'stone', b ? 'B: "The late fee is $30."' : 'A: "There is a fee."', { strong: b }));
        });
        kids.push(O.tag(cx, top + 146, 'B wins, in the ' + (first === 'B' ? 'first' : 'second') + ' place', { tone: 'good' }));
      } };
    }
    return K.panels(phone, [call('CALL 1', 'A', 'B'), call('CALL 2', 'B', 'A')], 'Two calls for one question. In call 1, answer A is first and answer B is second, and B wins. In call 2, B is first and A is second, and B wins again. B wins in both places, so B is the better answer. With one win for each answer, the result is a tie.');
  }

  /* length · compare. Claim: the same fact, with and without extra text. Reason: one answer in two versions. The accent is the extra text. */
  function length(phone) {
    return K.panels(phone, [
      { cap: 'SHORT', h: 178, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 72, 250, 32, 'mint', '"The late fee is $30."'), O.tag(cx, top + 158, 'chosen 31 of 36 times', { tone: 'good' }));
      } },
      { cap: 'WITH EXTRA TEXT', h: 178, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 34, 250, 32, 'accent', '"Thank you for your question."'), K.cell(cx, top + 72, 250, 32, 'mint', '"The late fee is $30."'), K.cell(cx, top + 110, 250, 32, 'accent', '"We hope this is useful."'));
        kids.push(O.tag(cx, top + 158, 'chosen 0 of 36 times', { tone: 'bad' }));
      } }
    ], 'One answer in two versions. The short one says: the late fee is 30 dollars. The long one has the same fact, with a thank you before it and a friendly line after it. The judge chose the short one 31 of 36 times and the long one 0 times. Five comparisons were ties.');
  }

  window.LESSON_FIGS = { reader: reader, critique: critique, rates: rates, flags: flags, orders: orders, length: length };
})();
