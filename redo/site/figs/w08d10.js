/* w08d10 · Forget for real: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four tables and what each is built from come from the table of part 2 (memory/store.py). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* copies · flow. Claim: the chat is a source, and the summary and the cached answers are built from it. Reason: one value moves from
     a source into derived copies (question 5). Lilac is a source, butter is derived. The accent is the chat, where the copies start. */
  function copies(phone) {
    var s = K.size(phone), C = s.C, kids = [], bw = phone ? 104 : 150, bh = 52, dx = phone ? 112 : 240, yt = 44, yb = 168, ym = (yt + yb) / 2;
    kids.push(K.cell(C - dx, ym, bw, bh, 'accent', 'messages', { s: phone ? 'source' : 'the chat: source', r: 7 }), K.cell(C, yt, bw, bh, 'butter', 'summaries', { s: 'derived', r: 7 }));
    kids.push(K.cell(C, yb, bw, bh, 'lilac', 'facts', { s: 'source', r: 7 }), K.cell(C + dx, ym, bw, bh, 'butter', 'answers', { s: 'derived', r: 7 }));
    kids.push(O.link([[C - dx + 20, ym - bh / 2 - 5], [C - dx + 20, yt], [C - bw / 2 - 8, yt]], 'call', false), O.link([[C - dx + 20, ym + bh / 2 + 5], [C - dx + 20, yb], [C - bw / 2 - 8, yb]], 'call', false));
    kids.push(O.link([[C + bw / 2 + 5, yt], [C + dx - 20, yt], [C + dx - 20, ym - bh / 2 - 8]], 'call', false), O.link([[C + bw / 2 + 5, yb], [C + dx - 20, yb], [C + dx - 20, ym + bh / 2 + 8]], 'call', false));
    if (!phone) kids.push(K.mid(C - dx / 2 - 18, yt - 10, 'fold()'), K.mid(C - dx / 2 - 18, yb - 10, 'saves facts'), K.mid(C + dx / 2 + 18, yt - 10, 'cache key'), K.mid(C + dx / 2 + 18, yb - 10, 'cache key'));
    return { svg: O.svg(s.W, yb + bh / 2 + 12, 'Four tables that hold one fact. The messages hold the raw chat, a source. fold() builds the summaries from the messages, and it also saves each My X is Y line as a fact. Facts are a source too. The cached answers are built from the facts and the summary. So a deletion must reach all four.', kids), legend: null };
  }

  window.LESSON_FIGS = { copies: copies };
})();
