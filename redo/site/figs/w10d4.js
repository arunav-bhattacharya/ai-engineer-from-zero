/* w10d4 · PII and privacy: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two formats are the example of part 2. The digits are the public test number of the lesson, 4111111111111111. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* copies · anatomy. Claim: two truncated copies together give back all 16 digits. Reason: one number and its parts. The accent is the four digits that copy 1 removed and copy 2 kept. */
  function copies(phone) {
    var s = K.size(phone), p = phone ? 19.5 : 36, w = phone ? 18 : 31, x0 = s.C - (15 * p + w) / 2, kids = [], D = '4111111111111111';
    [['copy 1: first 8, last 4', '12 digits', function (i) { return i < 8 || i > 11 ? 'lilac' : 'gone'; }],
     ['copy 2: first 6, digits 9 to 12', '10 digits', function (i) { return i < 6 ? 'peach' : i > 7 && i < 12 ? 'accent' : 'gone'; }],
     ['both copies together', '16 digits', function (i) { return i > 7 && i < 12 ? 'accent' : 'lilac'; }]].forEach(function (r, j) {
      var y = 22 + j * 72;
      kids.push(O.note(x0, y, r[0], { strong: j === 2 }), O.note(x0 + 15 * p + w, y, r[1], { anchor: 'end', strong: j === 2 }));
      for (var i = 0; i < 16; i++) { var m = r[2](i); kids.push(K.cell(x0 + i * p + w / 2, y + 26, w, phone ? 26 : 30, m, m === 'gone' ? '' : D[i], { r: 4 })); }
    });
    return { svg: O.svg(s.W, 22 + 2 * 72 + 52, 'A card number of 16 digits in three rows. Copy 1 keeps the first 8 and the last 4 digits, so digits 9 to 12 are gone. Copy 2 keeps the first 6 digits and digits 9 to 12. Both copies together hold all 16 digits.', kids), legend: null };
  }

  /* edge · compare. Claim: one mask at the edge keeps the number out of all later copies. Reason: one message in two versions, with and
     without the mask (question 3). The accent is the mask. The five places come from the list of part 1. */
  function edge(phone) {
    var places = ['provider', 'app log', 'traces', 'eval set', 'reply'];
    function side(masked) {
      return function (cx, top, w, kids) {
        var y = top + 18;
        kids.push(K.cell(cx, y, phone ? 220 : 240, 30, masked ? 'accent' : 'peach', masked ? 'mask at the edge' : 'card 4111 ... 1111', { r: 5, strong: masked }));
        places.forEach(function (p, i) {
          var yy = y + 50 + i * 32;
          kids.push(K.cell(cx - (phone ? 50 : 62), yy, phone ? 92 : 106, 26, 'stone', p, { r: 4 }), O.note(cx + 8, yy + 4.5, masked ? 'ending 1111' : 'full number', { strong: !masked }));
        });
        kids.push(O.tag(cx, top + 238, masked ? 'no copy holds the number' : '5 copies to clean', { tone: masked ? 'good' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'NO MASK', h: 254, draw: side(false) }, { cap: 'MASK AT THE EDGE', h: 254, draw: side(true) }],
      'One card number in a chat message, without and with a mask. Without a mask, the full number reaches the model provider, the app log, the traces, the eval set and the reply: five copies to clean. With a mask at the edge, where the text first enters your code, every later copy holds only CARD ending 1111.');
  }

  window.LESSON_FIGS = { edge: edge, copies: copies };
})();
