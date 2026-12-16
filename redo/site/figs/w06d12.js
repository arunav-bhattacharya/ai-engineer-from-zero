/* w06d12 · Graph search and graph memory in Postgres: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac with Postgres 18, nomic-embed-text and qwen3.5:4b. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* hops · flow. Claim: the second fact does not name the payee. Reason: one path from the question to the answer, in two steps. The accent is the network, which joins the two notes. */
  function hops(phone) {
    return K.flow(phone, [
      { t: 'Metro Water', s: 'in the question', m: 'peach' }, { t: 'RiverPay', s: 'in both notes', m: 'accent' }, { t: 'Harbor Bank', s: 'the answer', m: 'lilac' }
    ], ['note 1', 'note 2'], 'A path with two steps. Note 1 goes from Metro Water, the name in the question, to RiverPay. Note 2 goes from RiverPay to Harbor Bank, the answer. Only RiverPay is in both notes. Note 2 does not name Metro Water.');
  }

  /* link · anatomy. Claim: each link keeps its source and its dates. Reason: one row and its parts. The accent is the source note. */
  function link(phone) {
    return K.anatomy(phone, [
      { g: 'THE FACT', t: 'src: Metro Water', s: 'from this entity', m: 'lilac' }, { t: 'rel: PAID_THROUGH', s: 'the type, from a closed list', m: 'lilac' }, { t: 'dst: RiverPay', s: 'to this entity', m: 'lilac' },
      { g: 'THE PROOF', t: 'note_id: 2', s: 'the text that says it', m: 'accent' },
      { g: 'THE TIME', t: 'from_day: 2026-01-01', s: 'the first day', m: 'butter' }, { t: 'to_day: empty', s: 'it is still true', m: 'butter' }
    ], 'One row of the links table with its parts. The fact: the source entity Metro Water, the type PAID_THROUGH, and the target entity RiverPay. The proof: note 2, the text that says it. The time: the first day, and an empty last day, because the link is still true.');
  }

  /* both · flow. Claim: vector search finds the start, and the links give the rest. Reason: one question moves through four stages. The accent is the start, where the two methods meet. */
  function both(phone) {
    return K.flow(phone, [
      { t: 'Question', s: 'no exact name', m: 'peach' }, { t: 'Vector search', s: 'nearest note', m: 'sky' }, { t: 'Metro Water', s: 'the start', m: 'accent' }, { t: 'Two links', s: 'to the bank', m: 'lilac' }
    ], [], 'One question moves through four stages. The question has no exact name. Vector search finds the nearest note. The name in this note, Metro Water, is the start. From the start, the query follows two links to the bank.');
  }

  /* hub · chart. Claim: one hub turns 35 paths into 14,030. Reason: three numbers on one scale. The accent is the walk with the hub. */
  function hub(phone) {
    return K.rows(phone, 'PATHS IN A WALK WITH 3 HOPS', [['no hub', '35', 35 / 14030], ['one hub', '14,030', 1, true], [phone ? 'one hub, 10 links a step' : 'one hub, at most 10 links for each step', '117', 117 / 14030]],
      'Three bars with the number of paths in a walk with 3 hops. With no hub: 35. With one hub: 14,030. With one hub and at most 10 links for each step: 117.');
  }

  /* dates · a time line. Claim: the old link ends on the day that the new one starts. Reason: one fact in two versions, with a place in time. The accent is the new link. */
  function dates(phone) {
    var s = K.size(phone), C = s.C, half = phone ? 148 : 250, kids = [K.caps(C, 18, phone ? 'METRO WATER IS PAID THROUGH' : 'PAYMENTS TO METRO WATER GO THROUGH')];
    kids.push(K.cell(C - half / 2 - 3, 56, half, 44, 'lilac', 'RiverPay', { r: 7 }), K.cell(C + half / 2 + 3, 56, half, 44, 'accent', 'TrustWire', { r: 7, strong: true }));
    kids.push(O.el('path', { d: 'M' + (C - half - 3) + ' 100H' + (C + half + 3) + 'M' + C + ' 92V108', stroke: 'var(--d-ink)', 'stroke-width': O.SW, fill: 'none' }));
    kids.push(K.mid(C, 128, '15 November', { strong: true }));
    [[-half / 2 - 3, 'October payment'], [half / 2 + 3, 'payment today']].forEach(function (p) {
      kids.push(O.link([[C + p[0], 148], [C + p[0], 110]], 'call', false), K.mid(C + p[0], 168, p[1]));
    });
    return { svg: O.svg(s.W, 184, 'A time line. Until 15 November, payments to Metro Water go through RiverPay. From that day, they go through TrustWire. A question about an October payment gets RiverPay. A question about a payment today gets TrustWire.', kids), legend: null };
  }

  /* callers · flow. Claim: a change reaches functions that a text search does not show. Reason: one change moves through the hops. The accent is hop 2, the first one that a text search misses. */
  function callers(phone) {
    return K.flow(phone, [
      { t: 'llm.chat', s: 'you change it', m: 'peach' }, { t: '83 callers', s: 'hop 1', m: 'sky' }, { t: '58 callers', s: 'hop 2', m: 'accent' }, { t: '40 callers', s: 'hop 3', m: 'sky' }
    ], [], 'A change of the function llm.chat moves through the code. Hop 1 has 83 functions that call it. Hop 2 has 58 that call one of those. Hop 3 has 40 more. A text search for the name shows only hop 1.');
  }

  window.LESSON_FIGS = { hops: hops, link: link, both: both, hub: hub, dates: dates, callers: callers };
})();
