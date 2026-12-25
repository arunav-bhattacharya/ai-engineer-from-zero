/* w10d3 · Prompt injection: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The three steps and the example URL come from part 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* image · sequence. Claim: the image address carries the data out, with no click. Reason: three parties act in order (question 4).
     The accent is the image load, the step that sends the data to the attacker. */
  function image(phone) {
    var s = K.size(phone), C = s.C - (phone ? 10 : 16), d = phone ? 112 : 220, xs = [C - d, C, C + d], kids = [], y0 = 22;
    var names = ['Model', 'Chat app', phone ? 'Attacker' : 'Attacker server'];
    var yb = y0 + 196;
    names.forEach(function (t, i) { kids.push(O.el('path', { d: 'M' + xs[i] + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(xs[i], y0, t)); });
    var y1 = y0 + 50, y2 = y0 + 100, y3 = y0 + 152;
    kids.push(O.link([[xs[0] + 5, y1 + 4], [xs[1] - 8, y1 + 4]], 'call', true), K.mid((xs[0] + xs[1]) / 2, y1 - 5, phone ? 'image tag' : 'Markdown image'));
    kids.push(O.link([[xs[1] + 5, y2 + 4], [xs[2] - 8, y2 + 4]], 'call', false), K.mid((xs[1] + xs[2]) / 2, y2 - 5, phone ? 'loads it' : 'loads ?d=card-ending-4242', { strong: true }));
    kids.push(K.cell(xs[2], y3, phone ? 118 : 120, 30, 'accent', 'logs the URL', { r: 5, strong: true }));
    kids.push(O.tag(C, yb + 18, 'nobody clicks anything', { tone: 'bad' }));
    return { svg: O.svg(s.W, yb + 36, 'Three steps with no click. 1: the model writes a Markdown image whose URL carries stolen data, such as card-ending-4242. 2: the chat app of the user loads the image. 3: the server of the attacker logs the URL, with the data in it.', kids), legend: null };
  }

  window.LESSON_FIGS = { image: image };
})();
