/* w05d4 · Vector databases: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from part 4 of the lesson: 40 candidates, 10% of the rows match, LIMIT 10. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* filter · flow. Claim: the filter runs after the scan, so 40 candidates become about 4 rows. Reason: one set of rows goes through stages. The accent is the short result. */
  function filter(phone) {
    var s = K.size(phone), C = s.C, kids = [], hit = { 5: 1, 18: 1, 27: 1, 36: 1 }, i;
    var at = phone ? [[C, 86], [C, 226], [C, 354]] : [[128, 86], [C, 86], [572, 86]];
    for (i = 0; i < 40; i++) kids.push(K.rect(at[0][0] - 78 + (i % 8) * 20, at[0][1] - 48 + Math.floor(i / 8) * 20, 15, 15, hit[i] ? 'mint' : 'stone', 3));
    kids.push(K.caps(at[0][0], at[0][1] - 66, 'THE INDEX SCAN'), K.mid(at[0][0], at[0][1] + 72, '40 candidates'));
    kids.push(K.cell(at[1][0], at[1][1], 150, 56, 'sky', 'WHERE filter', { s: 'AutoPay only', r: 7 }));
    kids.push(phone ? null : K.caps(at[1][0], at[1][1] - 66, 'THEN THE FILTER'), phone ? null : K.mid(at[1][0], at[1][1] + 72, 'about 10% match'));
    for (i = 0; i < 10; i++) kids.push(K.rect(at[2][0] - 68 + (i % 5) * 28, at[2][1] - 25 + Math.floor(i / 5) * 28, 22, 22, i < 4 ? 'mint' : 'gone', 4));
    kids.push(K.caps(at[2][0], at[2][1] - 66 + (phone ? 26 : 0), 'THE RESULT OF LIMIT 10'), O.tag(at[2][0], at[2][1] + (phone ? 52 : 68), 'about 4 rows', { tone: 'accent' }));
    if (phone) kids.push(O.link([[C, 166], [C, 190]], 'call', false), O.link([[C, 260], [C, 296]], 'call', false), O.note(C + 14, 282, 'about 10% match'), O.el('rect', { x: 50, y: 282, width: 2, height: 2, fill: 'none' }));
    else kids.push(O.link([[216, 86], [266, 86]], 'call', false), O.link([[434, 86], [488, 86]], 'call', false));
    return { svg: O.svg(s.W, phone ? 426 : 174, 'A filtered search in order. The index scan returns 40 candidates. Then the WHERE filter keeps only the AutoPay rows, about 10% of them. The query asks for 10 rows, and about 4 rows come back. Six places stay empty.', kids), legend: null };
  }

  /* layers · flow. Claim: the search goes down from a layer with few vectors to the layer with all of them. Reason: one search moves
     forward through stages, one layer at a time (question 5); the layers are levels of a graph, not places, so the drawing stays flat.
     The dots are a sketch of the idea in part 3, not data. The accent is the nearest vector that the walk finds. */
  function layers(phone) {
    var s = K.size(phone), C = s.C, W = phone ? 300 : 480, x0 = phone ? 0 : 211, kids = [], gy = 74;
    var L = [['layer 2: few vectors', [0.05, 0.5, 0.92]], ['layer 1: more', [0.05, 0.22, 0.4, 0.5, 0.66, 0.8, 0.92]], ['layer 0: all vectors', [0.02, 0.1, 0.18, 0.26, 0.34, 0.42, 0.5, 0.58, 0.64, 0.7, 0.76, 0.82, 0.9, 0.97]]];
    var q = 0.72, path = [[0, 0.05], [0, 0.5], [1, 0.5], [1, 0.66], [2, 0.66], [2, 0.7]];
    var Wd = phone ? W : 420;
    function X(f) { return (phone ? C - W / 2 : x0) + f * Wd; } function Y(l) { return 52 + l * gy; }
    L.forEach(function (l, i) {
      kids.push(O.el('path', { d: 'M' + X(0) + ' ' + Y(i) + 'H' + X(1), stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4' }));
      kids.push(phone ? O.note(X(0), Y(i) - 18, l[0]) : O.note(X(0) - 18, Y(i) + 4.5, l[0], { anchor: 'end' }));
      l[1].forEach(function (f) { var end = i === 2 && f === 0.7; kids.push(O.el('circle', { cx: X(f), cy: Y(i), r: end ? 8 : 6, fill: end ? 'var(--accent)' : O.mat('lilac', 1), stroke: O.INK, 'stroke-width': O.SW })); });
    });
    kids.push(O.el('path', { d: 'M' + X(q) + ' ' + (Y(0) - 26) + 'V' + (Y(2) + 22), stroke: 'var(--d-ink)', 'stroke-width': 1, 'stroke-dasharray': '4 3' }), K.mid(X(q), Y(2) + 40, 'the question', { strong: true }));
    for (var i = 1; i < path.length; i++) {
      var a = path[i - 1], b = path[i];
      if (a[0] === b[0]) kids.push(O.link([[X(a[1]) + 9, Y(a[0]) - 8], [X(b[1]) - 10, Y(b[0]) - 8]], 'call', false));
      else kids.push(O.link([[X(a[1]) - 10, Y(a[0]) + 8], [X(b[1]) - 10, Y(b[0]) - 9]], 'reply', false));
    }
    return { svg: O.svg(s.W, Y(2) + 52, 'An HNSW index in three layers. Layer 2 holds a few vectors, layer 1 more, and layer 0 all of them. The search starts at the top, steps to whichever neighbor is closer to the question, and drops a layer when no step helps. In layer 0 it ends at the vector nearest to the question.', kids), legend: null };
  }

  /* net · nodes and links. Claim: only the stool has a link to the best ladder. Reason: who knows whom is a set of links, and a table does not show it.
     The numbers come from labs/w05/graph_steps.py (LINKS and DISTANCE). The accent is the best ladder, which one place misses and two places find. */
  function net(phone) {
    var s = K.size(phone), w = phone ? 140 : 150, h = 56, kids = [];
    var N = phone ? { chair: [170, 40], steel: [84, 152], stool: [256, 152], roof: [84, 264], best: [256, 264] }
      : { chair: [100, 106], steel: [350, 44], stool: [350, 168], roof: [600, 44], best: [600, 168] };
    [['chair', 'Chair', 'start: 9', 'sky'], ['steel', 'Steel ladder', 'distance 4', 'stone'], ['stool', 'Wooden stool', 'distance 5', 'stone'], ['roof', 'Roof ladder', 'distance 6', 'stone'], ['best', 'Best ladder', 'distance 1', 'accent']]
      .forEach(function (n) { kids.push(K.cell(N[n[0]][0], N[n[0]][1], w, h, n[3], n[1], { s: n[2], r: 7 })); });
    var g = 10, e = h / 2 + g;
    if (phone) kids.push(O.link([[130, 40 + e], [100, 152 - e]], 'call', false), O.link([[210, 40 + e], [240, 152 - e]], 'call', false), O.link([[84, 152 + e], [84, 264 - e]], 'call', false), O.link([[256, 152 + e], [256, 264 - e]], 'call', false));
    else kids.push(O.link([[175 + g, 92], [275 - g, 56]], 'call', false), O.link([[175 + g, 120], [275 - g, 156]], 'call', false), O.link([[425 + g, 44], [525 - g, 44]], 'call', false), O.link([[425 + g, 168], [525 - g, 168]], 'call', false));
    return { svg: O.svg(s.W, phone ? 306 : 210, 'A net of five offers with their distances to the question. The search starts at the chair, with the distance 9. The chair has links to a steel ladder with 4 and to a wooden stool with 5. The steel ladder has a link to a roof ladder with 6. Only the stool has a link to the best ladder, with 1.', kids), legend: null };
  }

  window.LESSON_FIGS = { filter: filter, layers: layers, net: net };
})();
