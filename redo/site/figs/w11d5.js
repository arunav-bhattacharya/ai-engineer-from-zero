/* w11d5 · Build: small fine-tune: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two prompt ends come from part 4 and from the comment in labs/w11/eval_adapter.py. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* ends · compare. Claim: the eval prompt must end the same way as each training row. Reason: one prompt in two versions (question 3).
     The accent is the open think tag, the shape that the model never trained on. */
  function ends(phone) {
    var w = phone ? 220 : 250;
    function side(open) {
      return function (cx, top, w0, kids) {
        kids.push(K.cell(cx, top + 20, w, 30, 'stone', 'system line + message', { r: 5 }), K.cell(cx, top + 58, w, 30, 'stone', 'assistant', { r: 5, code: true }));
        kids.push(K.cell(cx, top + 96, w, 30, open ? 'accent' : 'mint', open ? '<think>' : '<think></think>', { r: 5, code: true, strong: open }));
        kids.push(K.cell(cx, top + 134, w, 30, open ? 'gone' : 'lilac', open ? 'reasoning, not a label' : 'label', { r: 5 }));
        kids.push(O.tag(cx, top + 176, open ? 'a shape it never saw' : 'the same as training', { tone: open ? 'bad' : 'good' }));
      };
    }
    return K.panels(phone, [{ cap: 'TRAINING ROW, THINKING OFF', h: 192, draw: side(false) }, { cap: 'THINKING ON', h: 192, draw: side(true) }],
      'Two prompt ends. Each training row and the eval prompt with enable_thinking=False end with an empty, closed think block, and then the label comes. With thinking on, the prompt ends with an open think tag, a shape that the model never trained on, and it can write reasoning instead of a label.');
  }

  window.LESSON_FIGS = { ends: ends };
})();
