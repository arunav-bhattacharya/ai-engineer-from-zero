/* pyd2 · Data every day: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The card is the fake test number of part 1, "4000123412341234". The line is the comprehension of part 3. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* slice · anatomy. Claim: start is in, stop is out, and negative indexes count from the end. Reason: one string and its parts
     (question 2). The accent is card[-4:], the four digits that a card mask keeps. */
  function slice(phone) {
    var s = K.size(phone), C = s.C, D = '4000123412341234', p = phone ? 20 : 38, w = phone ? 18 : p - 3, x0 = C - 7.5 * p, y = 92, kids = [];
    for (var i = 0; i < 16; i++) {
      var x = x0 + i * p, m = i < 4 ? 'lilac' : i > 11 ? 'accent' : 'stone';
      kids.push(K.cell(x, y, w, phone ? 26 : 32, m, D[i], { r: 3, code: true, strong: i > 11 }));
      if (!phone || i % 4 === 0 || i === 15) kids.push(K.mid(x, y - 28, String(i)));
      if (!phone || i % 4 === 0 || i === 12 || i === 15) kids.push(K.mid(x, y + 38, String(i - 16)));
    }
    kids.push(O.el('path', { d: 'M' + (x0 - w / 2) + ' ' + (y - 50) + 'V' + (y - 58) + 'H' + (x0 + 3 * p + w / 2) + 'V' + (y - 50), stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }), K.mid(x0 + 1.5 * p, y - 66, 'card[:4]', { code: true }));
    kids.push(O.el('path', { d: 'M' + (x0 + 12 * p - w / 2) + ' ' + (y + 52) + 'V' + (y + 60) + 'H' + (x0 + 15 * p + w / 2) + 'V' + (y + 52), stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }), K.mid(x0 + 13.5 * p, y + 78, 'card[-4:]', { code: true, strong: true }));
    kids.push(K.mid(C, y + 104, 'card[:4] stops before index 4'));
    return { svg: O.svg(s.W, y + 118, 'The fake card number 4000123412341234, with its indexes. The top row counts 0 to 15 from the start. The bottom row counts -16 to -1 from the end. card[:4] takes indexes 0 to 3, 4000, and stops before index 4. card[-4:] takes the last four, 1234.', kids), legend: null };
  }

  /* middle · anatomy. Claim: read a comprehension from the middle: the loop, then the filter, then the result. Reason: one line of code and
     its parts (question 2). The accent is the loop, where the reading starts. The Kotlin twin comes from part 3. */
  function middle(phone) {
    var s = K.size(phone), C = s.C, kids = [], parts = [['b["id"]', 3, 'what each item becomes', 'lilac'], ['for b in bills', 1, 'the loop', 'accent'], ['if b["status"] == "due"', 2, 'the filter', 'stone']];
    if (!phone) {
      var ws = [110, 150, 230], gap = 8, tot = ws[0] + ws[1] + ws[2] + 2 * gap, x = C - tot / 2, y = 70;
      kids.push(O.note(x - 8, y + 5, '[', { anchor: 'end', code: true }), O.note(x + tot + 8, y + 5, ']', { code: true }));
      parts.forEach(function (p, i) {
        var cx = x + ws[i] / 2;
        kids.push(K.cell(cx, y, ws[i], 36, p[3], p[0], { r: 5, code: true, strong: p[3] === 'accent' }), O.step(cx, y - 40, p[1], p[3] !== 'accent'), K.mid(cx, y + 38, p[2]));
        x += ws[i] + gap;
      });
      kids.push(K.mid(C, y + 82, 'Kotlin: bills.filter { it.status == "due" }.map { it.id }', { code: true }));
      return { svg: O.svg(s.W, y + 96, 'The comprehension [b["id"] for b in bills if b["status"] == "due"] in three parts. Read it from the middle. 1: for b in bills is the loop. 2: if b["status"] == "due" is the filter. 3: b["id"] at the front is what each item becomes. The Kotlin twin is bills.filter { it.status == "due" }.map { it.id }.', kids), legend: null };
    }
    var order = [1, 2, 0];
    order.forEach(function (k, j) {
      var p = parts[k], y = 34 + j * 66;
      kids.push(O.step(C - 128, y, p[1], p[3] !== 'accent'), K.cell(C + 12, y, 236, 34, p[3], p[0], { r: 5, code: true, strong: p[3] === 'accent' }), K.mid(C + 12, y + 32, p[2]));
    });
    return { svg: O.svg(s.W, 34 + 2 * 66 + 46, 'The comprehension in reading order. 1: for b in bills, the loop. 2: if b["status"] == "due", the filter. 3: b["id"], what each item becomes. It is the same as bills.filter { it.status == "due" }.map { it.id } in Kotlin.', kids), legend: null };
  }

  /* sorts · compare. Claim: sorted() returns a new list, and sort() changes the list and returns None. Reason: the same list sorted
     in two ways (question 3). The amounts are the REPL session of part 5: [91.1, 41.75, 84.2]. The accent is None. */
  function sorts(phone) {
    function side(inPlace) {
      return function (cx, top, w, kids) {
        var y = top + 8, nums = ['91.1', '41.75', '84.2'], srt = ['41.75', '84.2', '91.1'];
        function row(label, items, m, yy, strong) {
          kids.push(K.mid(cx, yy, label, { strong: !!strong }));
          return K.strip(cx, yy + 10, items.map(function (t) { return { t: t, w: 62, m: m }; }), { gap: 4 }).kids;
        }
        kids.push.apply(kids, row('amounts before', nums, 'lilac', y + 6));
        kids.push.apply(kids, row('amounts after', inPlace ? srt : nums, inPlace ? 'mint' : 'lilac', y + 66));
        kids.push(K.mid(cx, y + 126, 'returns'));
        if (inPlace) kids.push(K.cell(cx, y + 150, 90, 28, 'accent', 'None', { r: 4, strong: true, code: true }));
        else kids.push.apply(kids, K.strip(cx, y + 136, srt.map(function (t) { return { t: t, w: 62, m: 'mint' }; }), { gap: 4 }).kids);
      };
    }
    return K.panels(phone, [{ cap: 'NEW LIST: SORTED()', h: 172, draw: side(false) }, { cap: 'IN PLACE: SORT()', h: 172, draw: side(true) }],
      'The list [91.1, 41.75, 84.2], sorted in two ways. sorted(amounts) leaves amounts as it was, and returns a new sorted list: [41.75, 84.2, 91.1]. amounts.sort() sorts amounts in place, and returns None. So bills = bills.sort() keeps only None.');
  }

  window.LESSON_FIGS = { slice: slice, middle: middle, sorts: sorts };
})();
