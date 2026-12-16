/* w06d12 · Graph search and graph memory in Postgres: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac with Postgres 18, nomic-embed-text and qwen3.5:4b. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* hops · flow. Claim: the second fact does not name the payee. Reason: the search moves forward from the question to the answer, in two steps (question 5). The accent is the network, which joins the two notes. */
  function hops(phone) {
    return K.flow(phone, [
      { t: 'Metro Water', s: 'in the question', m: 'peach' }, { t: 'RiverPay', s: 'in both notes', m: 'accent' }, { t: 'Harbor Bank', s: 'the answer', m: 'lilac' }
    ], ['note 1', 'note 2'], 'A path with two steps. Note 1 goes from Metro Water, the name in the question, to RiverPay. Note 2 goes from RiverPay to Harbor Bank, the answer. Only RiverPay is in both notes. Note 2 does not name Metro Water.');
  }

  /* link · anatomy. Claim: each link keeps its source and its dates. Reason: one row and its parts (question 2). The accent is the source note. */
  function link(phone) {
    return K.anatomy(phone, [
      { g: 'THE FACT', t: 'src: Metro Water', s: 'from this entity', m: 'lilac' }, { t: 'rel: PAID_THROUGH', s: 'the type, from a closed list', m: 'lilac' }, { t: 'dst: RiverPay', s: 'to this entity', m: 'lilac' },
      { g: 'THE PROOF', t: 'note_id: 2', s: 'the text that says it', m: 'accent' },
      { g: 'THE TIME', t: 'from_day: 2026-01-01', s: 'the first day', m: 'butter' }, { t: 'to_day: empty', s: 'it is still true', m: 'butter' }
    ], 'One row of the links table with its parts. The fact: the source entity Metro Water, the type PAID_THROUGH, and the target entity RiverPay. The proof: note 2, the text that says it. The time: the first day, and an empty last day, because the link is still true.');
  }

  /* both · flow. Claim: vector search finds the start, and the links give the rest. Reason: one question moves forward through four stages (question 5). The table has the numbers. The accent is the start, where the two methods meet. */
  function both(phone) {
    return K.flow(phone, [
      { t: 'Question', s: 'no exact name', m: 'peach' }, { t: 'Vector search', s: 'nearest note', m: 'sky' }, { t: 'Metro Water', s: 'the start', m: 'accent' }, { t: 'Two links', s: 'to the bank', m: 'lilac' }
    ], [], 'One question moves through four stages. The question has no exact name. Vector search finds the nearest note. The name in this note, Metro Water, is the start. From the start, the query follows two links to the bank.');
  }

  /* hub · chart. Claim: one hub turns 35 paths into 14,030. Reason: the reader compares three numbers (question 1), in order of size. The accent is the walk with the hub. */
  function hub(phone) {
    return K.rows(phone, 'PATHS IN A WALK WITH 3 HOPS', [['one hub', '14,030', 1, true], [phone ? 'one hub, 10 links a step' : 'one hub, at most 10 links for each step', '117', 117 / 14030], ['no hub', '35', 35 / 14030]],
      'Three bars with the number of paths in a walk with 3 hops. With one hub: 14,030. With one hub and at most 10 links for each step: 117. With no hub: 35.');
  }

  /* dates · compare. Claim: the old link ends on the day that the new one starts. Reason: the same links before and after one change (question 3). The accent is the new link. */
  function dates(phone) {
    function panel(cap, rows, foot, tone) {
      return { cap: cap, h: 132, draw: function (cx, top, w, kids) {
        rows.forEach(function (r, i) { kids.push(K.cell(cx, top + 18 + i * 44, 258, 36, r[1], r[0], { r: 7, strong: r[1] === 'accent' })); });
        kids.push(O.tag(cx, top + 114, foot, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      panel('BEFORE THE CHANGE', [['RiverPay: no end date', 'lilac']], 'one open link', 'quiet'),
      panel('AFTER THE CHANGE', [['RiverPay: to 15 November', 'lilac'], ['TrustWire: from 15 November', 'accent']], 'one closed, one open', 'good')
    ], 'The links from Metro Water to its network, before and after one change. Before, one link goes to RiverPay and has no end date. After, the link to RiverPay ends on 15 November, and a new link to TrustWire starts on the same day. The old link stays, so a question about October still gets RiverPay.');
  }

  /* callers · chart, one divided bar. Claim: a change reaches 98 more callers than a text search shows. Reason: the reader compares three numbers that make one total (question 1). The accent is the 98 callers behind the first hop. */
  function callers(phone) {
    var s = K.size(phone), BW = phone ? 300 : 560, x0 = s.C - BW / 2, k = BW / 181, kids = [K.caps(s.C, 18, 'CALLERS AT EACH HOP')], x = x0, ends = [];
    [['hop 1: 83', 83, 'sky'], ['hop 2: 58', 58, 'accent'], ['hop 3: 40', 40, 'accent']].forEach(function (p) {
      kids.push(K.cell(x + p[1] * k / 2, 54, p[1] * k - 3, 36, p[2], p[0].replace(phone ? 'hop ' : '\u0000', ''), { strong: p[2] === 'accent', r: 5 })); x += p[1] * k; ends.push(x);
    });
    [[x0, ends[0], phone ? 'text search' : 'a text search shows 83', false], [ends[0], ends[2], phone ? '98 more' : 'the graph shows 98 more', true]].forEach(function (b) {
      kids.push(O.el('path', { d: 'M' + (b[0] + 2) + ' 82V90H' + (b[1] - 2) + 'V82', stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }), K.mid((b[0] + b[1]) / 2, 112, b[2], { strong: b[3] }));
    });
    return { svg: O.svg(s.W, 128, 'One bar with the 181 callers of llm.chat. Hop 1 has 83 callers, and a text search shows only these. Hop 2 has 58 callers and hop 3 has 40, so the graph shows 98 more.', kids), legend: null };
  }

  window.LESSON_FIGS = { hops: hops, link: link, both: both, hub: hub, dates: dates, callers: callers };
})();
