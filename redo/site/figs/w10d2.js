/* w10d2 · Guardrails: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The three points come from the list of part 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* points · flow. Claim: a check sits before the model, after it, and around each tool call. Reason: one message moves through stages
     (question 5). Butter is a check. The accent is the tool check, which matters most for agents. */
  function points(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 40;
    var row = [['message', 'peach'], ['input check', 'butter'], ['model', 'mint'], ['output check', 'butter'], ['reply', 'peach']];
    if (!phone) {
      var bw = 116, g = 140, y = 46, yt = 150;
      row.forEach(function (r, i) {
        var x = C + (i - 2) * g;
        kids.push(K.cell(x, y, bw, bh, r[1], r[0], { r: 6 }));
        if (i < 4) kids.push(O.link([[x + bw / 2 + 4, y], [x + g - bw / 2 - 7, y]], 'call', false));
      });
      kids.push(K.cell(C, yt, bw, bh, 'accent', 'tool check', { r: 6, strong: true }), K.cell(C + g, yt, bw, bh, 'sky', 'tool', { r: 6 }));
      kids.push(O.link([[C - 14, y + bh / 2 + 4], [C - 14, yt - bh / 2 - 7]], 'call', false), O.link([[C + 14, yt - bh / 2 - 4], [C + 14, y + bh / 2 + 7]], 'reply', false));
      kids.push(O.link([[C + bw / 2 + 4, yt - 8], [C + g - bw / 2 - 7, yt - 8]], 'call', false), O.link([[C + g - bw / 2 - 4, yt + 8], [C + bw / 2 + 7, yt + 8]], 'reply', false));
      kids.push(K.mid(C, yt + 40, 'arguments in, result out'));
      return { svg: O.svg(s.W, yt + 56, 'Three places to check. The input check reads the message before the model sees it. The output check reads the reply before the user sees it. The tool check reads the arguments of each tool call before the tool runs, and reads what the tool returns before the model sees it.', kids), legend: null };
    }
    var cx = C - 70, w = 124, dy = 64, y0 = 24;
    row.forEach(function (r, i) {
      var y = y0 + i * dy;
      kids.push(K.cell(cx, y, w, bh, r[1], r[0], { r: 6 }));
      if (i < 4) kids.push(O.link([[cx, y + bh / 2 + 4], [cx, y + dy - bh / 2 - 7]], 'call', false));
    });
    var ym = y0 + 2 * dy, tx = C + 84;
    kids.push(K.cell(tx, ym, 124, bh, 'accent', 'tool check', { r: 6, strong: true }), K.cell(tx, ym + dy, 124, bh, 'sky', 'tool', { r: 6 }));
    kids.push(O.link([[cx + w / 2 + 4, ym - 8], [tx - 62 - 7, ym - 8]], 'call', false), O.link([[tx - 62 - 4, ym + 8], [cx + w / 2 + 7, ym + 8]], 'reply', false));
    kids.push(O.link([[tx - 14, ym + bh / 2 + 4], [tx - 14, ym + dy - bh / 2 - 7]], 'call', false), O.link([[tx + 14, ym + dy - bh / 2 - 4], [tx + 14, ym + bh / 2 + 7]], 'reply', false));
    return { svg: O.svg(s.W, y0 + 4 * dy + 30, 'Three places to check. The input check reads the message before the model. The output check reads the reply before the user. The tool check reads each tool call before it runs, and what it returns.', kids), legend: null };
  }

  window.LESSON_FIGS = { points: points };
})();
