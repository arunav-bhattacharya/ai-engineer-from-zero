/* w08d1 · Tool calling: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* sees · anatomy. Claim: the model sees a description, not your code. Reason: one tool and its parts, in two groups. The accent is the code that only your app runs. */
  function sees(phone) {
    return K.anatomy(phone, [
      { g: 'GOES TO THE MODEL', t: 'get_bill', s: 'the name', m: 'sky' }, { t: '"Look up one bill by its ID."', s: 'the description', m: 'sky' }, { t: 'bill_id: string', s: 'the input schema', m: 'sky' },
      { g: 'STAYS IN YOUR APP', t: 'def get_bill(bill_id)', s: 'the code: only your app runs it', m: 'accent' }, { t: 'BILL-1001: City Power, $84.20', s: 'the data: the model asks for it', m: 'lilac' }
    ], 'One tool with its parts. Three parts go to the model: the name get_bill, the description, look up one bill by its ID, and the input schema, bill ID as a string. Two parts stay in your app: the code of the function, which only your app runs, and the bill data.');
  }

  /* trip · sequence. Claim: the model asks, and your code runs the tool. Reason: two parties talk in turns, and the order matters. The accent is the result with the same id. */
  function trip(phone) {
    return K.seq(phone, ['your app', 'the model'], [
      { from: 0, t: phone ? '1. question + tools' : '1. the question and the list of tools' }, { from: 1, t: phone ? '2. get_bill, id 01' : '2. tool_use: get_bill, BILL-1001, id 01' },
      { from: 0, t: phone ? '3. result, id 01' : '3. tool_result: City Power, $84.20, id 01', on: true }, { from: 1, t: phone ? '4. "It is $84.20."' : '4. end_turn: "Your bill is $84.20."' }
    ], 'Your app and the model talk in four messages. One: your app sends the question and the list of tools. Two: the model asks for get_bill with BILL-1001 and the id 01. Your code runs the tool. Three: your app sends the result, City Power, 84 dollars 20, with the same id 01. Four: the model answers.');
  }

  /* lost · compare. Claim: with no result, the model can invent a bill. Reason: the same two calls in two versions. The accent is the invented amount. */
  function lost(phone) {
    function top2(cx, top, kids) { kids.push(K.mid(cx, top + 10, 'the model asks for'), K.cell(cx - 64, top + 34, 120, 30, 'mint', 'BILL-1001'), K.cell(cx + 64, top + 34, 120, 30, 'mint', 'BILL-1002')); }
    return K.panels(phone, [
      { cap: 'ONE RESULT FOR EACH CALL', h: 218, draw: function (cx, top, w, kids) {
        top2(cx, top, kids); kids.push(K.mid(cx, top + 78, 'your code sends'), K.cell(cx - 64, top + 102, 120, 30, 'lilac', '$84.20'), K.cell(cx + 64, top + 102, 120, 30, 'lilac', '$41.75'));
        kids.push(K.mid(cx, top + 146, 'the model answers'), K.cell(cx, top + 170, 248, 30, 'mint', '"$84.20 and $41.75"'), O.tag(cx, top + 204, 'from your data', { tone: 'good' }));
      } },
      { cap: 'NO RESULT', h: 218, draw: function (cx, top, w, kids) {
        top2(cx, top, kids); kids.push(K.mid(cx, top + 78, 'your code sends'), K.cell(cx, top + 102, 248, 30, 'gone', 'nothing'));
        kids.push(K.mid(cx, top + 146, 'the model answers'), K.cell(cx, top + 170, 248, 30, 'accent', '"$54.29 and $120.00"', { strong: true }), O.tag(cx, top + 204, 'invented, in 8 of 20 runs', { tone: 'bad' }));
      } }
    ], 'The model asks for two bills, BILL-1001 and BILL-1002. In the first version, your code sends one result for each call, 84 dollars 20 and 41 dollars 75, and the model answers with these amounts. In the second version, your code sends no result. The model answers with 54 dollars 29 and 120 dollars, which are not in your data. This occurred in 8 of 20 runs.');
  }

  /* guess · chart. Claim: the shape is correct, but the model guessed the ID. Reason: 20 runs in three groups, and the share is the idea. The accent is the wrong guesses. */
  function guess(phone) {
    var s = K.size(phone), kids = [], n = 10, g = phone ? 29 : 40, r = g * 0.4, x0 = s.C - (n - 1) * g / 2, top = 18;
    for (var i = 0; i < 20; i++) kids.push(O.el('rect', { x: x0 + (i % n) * g - r, y: top + Math.floor(i / n) * g, width: 2 * r, height: 2 * r, rx: 5, fill: i < 9 ? 'var(--m-mint-3)' : i < 12 ? 'var(--m-peach-3)' : 'var(--accent)', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
    var y = top + 2 * g + 22;
    [['9', 'asks for the ID', 'var(--m-mint-3)'], ['3', 'guesses, and it is the water bill', 'var(--m-peach-3)'], ['8', 'guesses, and it is a wrong bill', 'var(--accent)']].forEach(function (k, j) {
      var yy = y + j * 26, xk = s.C - (phone ? 136 : 140);
      kids.push(O.el('rect', { x: xk, y: yy - 11, width: 14, height: 14, rx: 4, fill: k[2], stroke: 'var(--d-ink)', 'stroke-width': O.SW }), O.note(xk + 26, yy, k[0], { strong: true }), O.note(xk + 46, yy, k[1], { strong: j === 2 }));
    });
    return { svg: O.svg(s.W, y + 2 * 26 + 18, 'Twenty runs of the question, how much is my water bill, as tiles. In 9 runs the model asks for the ID. In 3 runs it guesses an ID, and it is the water bill. In 8 runs it guesses an ID, and it is a wrong bill.', kids), legend: null };
  }

  /* formats · compare. Claim: three formats, the same three pieces. Reason: one message in three versions. The accent is the arguments as a text. */
  function formats(phone) {
    function one(cap, schema, call, args, result, on) {
      return { cap: cap, h: 216, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 20, 250);
        [['the schema', schema, 'sky'], ['the call', call, 'mint'], ['the arguments', args, on ? 'accent' : 'stone'], ['the result', result, 'lilac']].forEach(function (p, i) {
          kids.push(K.mid(cx, top + 10 + i * 53, p[0]), K.cell(cx, top + 32 + i * 53, bw, 28, p[2], p[1], { strong: p[2] === 'accent' }));
        });
      } };
    }
    return K.panels(phone, [one('CLAUDE', 'input_schema', 'tool_use', 'an object', 'tool_result'), one('OPENAI', 'parameters', 'function_call', 'a JSON text', 'function_call_output', true), one('OLLAMA', 'function.parameters', 'tool_calls', 'an object', 'role: tool')],
      'The same pieces in three formats. Claude: the schema is in input_schema, the call is a tool_use block, the arguments are an object, and the result is a tool_result. OpenAI: parameters, function_call, the arguments are a JSON text, and the result is a function_call_output. Ollama: function.parameters, tool_calls, an object, and a message with the role tool.');
  }

  window.LESSON_FIGS = { sees: sees, trip: trip, lost: lost, guess: guess, formats: formats };
})();
