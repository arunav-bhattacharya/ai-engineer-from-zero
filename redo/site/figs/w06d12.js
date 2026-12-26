/* w06d12 · Graph search and graph memory in Postgres: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac with Postgres 18, nomic-embed-text and qwen3.5:4b. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* link · anatomy. Claim: each link keeps its source and its dates. Reason: one row and its parts (question 2). The accent is the source note. */
  function link(phone) {
    return K.anatomy(phone, [
      { g: 'THE FACT', t: 'src: Orchard Water', s: 'from this entity', m: 'lilac' }, { t: 'rel: PAID_THROUGH', s: 'the type, from a closed list', m: 'lilac' }, { t: 'dst: ClearPath', s: 'to this entity', m: 'lilac' },
      { g: 'THE PROOF', t: 'note_id: 50', s: 'the text that says it', m: 'accent' },
      { g: 'THE TIME', t: 'from_day: 2026-01-01', s: 'the first day', m: 'butter' }, { t: 'to_day: empty', s: 'it is still true', m: 'butter' }
    ], 'One row of the links table with its parts. The fact: the source entity Orchard Water, the type PAID_THROUGH, and the target entity ClearPath. The proof: note 50, the text that says it. The time: the first day, and an empty last day, because the link is still true.');
  }

  window.LESSON_FIGS = { link: link };
})();
