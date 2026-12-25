/* w08d13 · Know when a repair loop is stuck: the flat figures of the lesson page. The kind comes from
   the text (figs/kinds.js) with choose-a-figure.md. The numbers come from w08/loop_progress.py: the scripted fixer, and three
   runs with qwen3.5:4b on the test Mac. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* stuck · chart. Claim: a defect that comes back and a count that stays flat both mean stop. Reason: the reader compares the
     counts of each round (question 1, a trend), in two small copies of the same chart. Runs 2 and 3 of the one-line mode
     with qwen3.5:4b. The accent is the round where the loop stops. */
  function cols(counts, stop, note) {
    return function (cx, top, w, kids) {
      var n = counts.length, gap = 14, cw = Math.min(34, (w - 40 - gap * (n - 1)) / n), x0 = cx - (n * cw + (n - 1) * gap) / 2, base = top + 104;
      counts.forEach(function (v, i) {
        var h = Math.round(v / 5 * 74), x = x0 + i * (cw + gap), on = i === stop;
        kids.push(K.rect(x, base - h, cw, h, on ? 'accent' : 'lilac', 3), K.mid(x + cw / 2, base - h - 6, String(v), { strong: on }), K.mid(x + cw / 2, base + 16, 'r' + i));
      });
      kids.push(K.mid(cx, base + 38, note, { strong: true }));
    };
  }
  function stuck(phone) {
    return K.panels(phone, [
      { cap: 'A DEFECT COMES BACK', h: 146, draw: cols([5, 3, 2, 3], 3, 'R3 is open again: stop') },
      { cap: 'THE COUNT STAYS FLAT', h: 146, draw: cols([5, 3, 3, 3], 3, 'no drop for 2 rounds: stop') }
    ], 'Two runs with one line of feedback, the open defects after each round. Left: 5, 3, 2, then 3, because the pay date rule R3 was fixed in round 2 and open again in round 3, so the loop stops. Right: 5, 3, 3, 3, no drop for 2 rounds, so the loop stops.');
  }

  /* record · anatomy. Claim: a defect record says where, which rule, the proof and the fix, and if only a person can fix it.
     Reason: one piece of data and its parts (question 2). The fields come from Defect in w08/loop_progress.py. The accent is
     the fix hint, the part that a one-line "fix it" does not give. */
  function record(phone) {
    return K.anatomy(phone, [
      { g: 'one defect from the check', t: 'id: R3:pay_date', s: 'the same in each round', m: 'lilac' },
      { t: 'location: pay_date', s: 'the field to change', m: 'lilac' },
      { t: 'rule: R3', s: 'pay 2 days before the due date', m: 'stone' },
      { t: "evidence: '2027-01-03'", s: 'what the check saw', m: 'stone' },
      { t: 'fix hint', s: 'on or before 2027-01-01', m: 'accent' },
      { t: 'blocking: false', s: 'true: only a person can fix it', m: 'butter' },
      { g: 'sent with it', t: 'the last draft', s: 'change only the listed fields', m: 'mint' }
    ], 'One defect record from w08/loop_progress.py. The id R3:pay_date stays the same in each round, so the loop can count it. The location is the field pay_date. The rule R3 says to pay 2 days before the due date. The evidence is the value that the check saw: 2027-01-03. The fix hint says a date on or before 2027-01-01. Blocking is false; true means that only a person can fix it. The last draft goes with the list, with the order to change only the fields in the list.');
  }

  /* modes · chart. Claim: only the defect list reached the human step; the other two stopped with 2 or 3 defects. Reason:
     three numbers on one scale (question 1). Three runs each with qwen3.5:4b. The accent is the defect list. */
  function modes(phone) {
    return K.rows(phone, 'DEFECTS STILL OPEN AT THE END, OF 5', [
      ['one line: "fix it", 3 to 4 calls', '2 to 3', 3 / 5],
      ['fresh start from the task, 3 calls', '3', 3 / 5],
      ['defect list + draft, 1 call', '1: the approval', 1 / 5, true]
    ], 'Three kinds of feedback, three runs each with qwen3.5:4b. One line of feedback: 2 or 3 defects still open after 3 or 4 fix calls, each run stuck. A fresh start from the task: 3 defects open after 3 calls, each run stuck. The defect list with the last draft: 1 defect open after 1 call, the approval that only a person can give, so each run ended blocked.');
  }

  window.LESSON_FIGS = { stuck: stuck, record: record, modes: modes };
})();
