/* w09d2 · Build an MCP server: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The example is late_fee from part 1. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* parts · anatomy. Claim: three parts of a typed function become the three parts of the tool. Reason: one piece of code and its parts
     (question 2). The accent is the input schema, the part that the SDK builds from the type hints. */
  function parts(phone) {
    var s = K.size(phone), C = s.C, kids = [], w = phone ? 150 : 230, d = phone ? 84 : 160, y0 = 50, gy = phone ? 64 : 56;
    var rows = [['def late_fee', 'name: late_fee', 'stone'], ['"""Late fee for a bill..."""', 'description', 'stone'], ['days_late: int', 'schema: integer', 'accent']];
    kids.push(K.caps(C - d, 18, phone ? 'FUNCTION' : 'THE PYTHON FUNCTION'), K.caps(C + d, 18, phone ? 'MCP TOOL' : 'THE MCP TOOL'));
    rows.forEach(function (r, i) {
      var y = y0 + i * gy;
      kids.push(K.cell(C - d, y, w, phone ? 46 : 34, 'sky', phone ? ['name', 'docstring', 'type hints'][i] : r[0], { s: phone ? r[0].replace('"""Late fee for a bill..."""', '"""Late fee..."""') : null, r: 5, code: true }));
      kids.push(O.link([[C - d + w / 2 + 5, y], [C + d - w / 2 - 8, y]], 'call', false));
      kids.push(K.cell(C + d, y, w, phone ? 46 : 34, r[2], phone ? r[1].split(': ')[0] : r[1], { s: phone ? r[1].split(': ')[1] || 'the docstring' : null, r: 5, strong: r[2] === 'accent' }));
    });
    return { svg: O.svg(s.W, y0 + 2 * gy + (phone ? 36 : 30), 'Three parts of a typed function become three parts of an MCP tool. The function name late_fee becomes the tool name. The docstring becomes the description that the model reads. The type hint days_late: int becomes the input schema, with one required integer field.', kids), legend: null };
  }

  window.LESSON_FIGS = { parts: parts };
})();
