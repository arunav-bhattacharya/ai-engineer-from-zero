/* w03d4 · Structured JSON output: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the five parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers come from the test Mac of the course (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* hand: 20 replies to "reply in JSON" with no schema. The accent is the replies that json.loads rejected. */
  function hand(phone) {
    return rows(phone, 'REPLIES OF 20, WITH NO SCHEMA', [
      ['Parsed with json.loads', '16', 16 / 20], ['In a code fence · did not parse', '4', 4 / 20, true]
    ], 'On the test Mac, 16 of 20 replies to "reply in JSON" parsed with json.loads. The other 4 had a code fence around the JSON and did not parse.');
  }

  /* shapes: the replies that used the field name of the request, with a schema and with JSON mode. The accent is JSON mode. */
  function shapes(phone) {
    return rows(phone, phone ? 'REPLIES WITH pay_date, OF 20' : 'REPLIES WITH THE FIELD NAME pay_date, OF 20', [
      ['JSON schema', '20', 1], ['JSON mode', '16', 16 / 20, true]
    ], 'On the test Mac, all 20 replies parsed in the two modes. With a JSON schema, 20 of 20 replies had the field pay_date. With JSON mode, 16 of 20 had pay_date, and 4 had payDate.');
  }

  /* enforce: the replies that matched the schema, for the three API shapes of the local server. The accent is the API that ignored the schema. */
  function enforce(phone) {
    return rows(phone, phone ? 'REPLIES THAT MATCHED, OF 10' : 'REPLIES THAT MATCHED THE SCHEMA, OF 10', [
      ['Chat Completions', '10', 1], ['Responses API', '10', 1], ['Messages API', '0', 0, true]
    ], 'On the local server of the test Mac, 10 of 10 replies matched the schema with Chat Completions and with the Responses API. With the Messages API, 0 of 10 matched: each reply was text with no JSON.');
  }

  /* retry: the model calls until the reply was a valid object, with and without the schema in the system prompt. The accent is the prompt with no schema. */
  function retry(phone) {
    return rows(phone, 'MODEL CALLS UNTIL A VALID OBJECT', [
      ['Schema in the prompt', '1', 1 / 3], ['No schema in the prompt', '3', 1, true]
    ], 'On the test Mac, with the schema in the system prompt, the first reply was a valid object. With no schema in the prompt, the third reply was valid, after two rounds with the error text.');
  }

  /* values: 10 schema-forced replies to a question that is not about a payment. The accent is the replies with the correct content. */
  function values(phone) {
    return rows(phone, phone ? 'REPLIES OF 10, QUESTION OFF TOPIC' : 'REPLIES OF 10, FOR A QUESTION ABOUT A CAPITAL CITY', [
      ['Valid shape', '10', 1], [phone ? 'Correct content' : 'Correct content · intent other, no amount, no date', '2', 0.2, true]
    ], 'On the test Mac, the question "What is the capital of Australia?" got 10 replies with a valid shape. Only 2 of the 10 had the correct content: the intent other, with no amount and no date.');
  }

  window.LESSON_FIGS = { hand: hand, shapes: shapes, enforce: enforce, retry: retry, values: values };
})();
