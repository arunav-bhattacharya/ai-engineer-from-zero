/* w05d2 · Loading and chunking docs: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The words of each section in each chunk come from SAMPLE of labs/w05/chunkers.py, with SIZE 25 and OVERLAP 5
   (scratch script w05d2_sections.py). Sections: turning on 20 words, when it runs 26, turning off 27; the title adds 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cuts · compare. Claim: the word cut crosses the headings, and the heading cut does not. Reason: one page cut in two ways (question 3).
     The colours are the three sections. The accent is the name of chunk 2, which starts with the end of the first section. */
  function cuts(phone) {
    var M = { t: 'stone', a: 'peach', b: 'lilac', c: 'sky' };
    function side(cap, rows, tag, tone) {
      return { cap: cap, h: rows.length * 36 + 50, draw: function (cx, top, w, kids) {
        var bw = phone ? 220 : 220, x0 = cx - bw / 2 + 30, u = bw / 28;
        rows.forEach(function (r, i) {
          var y = top + 12 + i * 36, x = x0;
          kids.push(r.on ? O.tag(x0 - 6, y + 10, r.n, { tone: 'accent', anchor: 'end' }) : O.note(x0 - 10, y + 15, r.n, { anchor: 'end' }));
          r.p.forEach(function (p) { kids.push(K.cell(x + p[1] * u / 2, y + 10, p[1] * u, 22, M[p[0]], p[2] || '', { r: 3 })); x += p[1] * u; });
        });
        kids.push(O.tag(cx, top + 12 + rows.length * 36 + 14, tag, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      side('EVERY 25 WORDS', [{ n: 'chunk 1', p: [['t', 2], ['a', 20], ['b', 3]] }, { n: 'chunk 2', on: true, p: [['a', 2], ['b', 23]] }, { n: 'chunk 3', p: [['b', 8], ['c', 17]] }, { n: 'chunk 4', p: [['c', 15]] }], '3 of 4 chunks mix topics', 'bad'),
      side('AT EACH HEADING', [{ n: 'chunk 1', p: [['a', 20, 'turning on']] }, { n: 'chunk 2', p: [['b', 26, 'when it runs']] }, { n: 'chunk 3', p: [['c', 27, 'turning off']] }], 'one topic in each chunk', 'good')
    ], 'One AutoPay page with three sections, cut in two ways. Cut every 25 words with 5 words of overlap, it gives 4 chunks. Chunk 1 holds the first section and the start of the second heading. Chunk 2 starts with the last words of the first section. Chunk 3 mixes the second and third sections. Cut at each heading, it gives 3 chunks, one section each.');
  }

  window.LESSON_FIGS = { cuts: cuts };
})();
