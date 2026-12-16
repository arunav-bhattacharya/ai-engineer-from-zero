/* w14d5 · Coding drill: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   Part 1 has no figure: the four formats have the same properties, so the text gives them as a table.
   The runs come from our test Mac: the drill kit, w14/agent_fix_tries.py on qwen3.5:4b and qwen3.5:9b, and
   w14/stale_import.py (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* method · flow. Claim: each pass of the loop adds one test and the smallest code that passes it. Reason: question 5, one
     piece of work goes through five stages, and the last one leads back to the next test. The accent is the one test,
     the step that candidates skip when they type first. */
  function method(phone) {
    return K.flow(phone, [
      { t: 'read', s: 'task, tests', m: 'stone' },
      { t: 'say it back', s: 'two lines', m: 'stone' },
      { t: 'one test', s: 'pytest -x', m: 'accent' },
      { t: 'build small', s: 'pass it', m: 'mint' },
      { t: 'verify', s: 'real output', m: 'mint' }
    ], [], 'The method for any round, as a loop. Read the task and the tests, say the task back in two sentences, run one test with pytest -x, build the smallest code that passes it, and verify with the real output. Then go back to the next test.', 'the next test');
  }

  /* One import in a panel: three rows. */
  function imp(cap, rows) {
    return { cap: cap, h: 3 * 38 + 4, draw: function (cx, top, w, kids) {
      var bw = Math.min(w - 28, 290);
      rows.forEach(function (r, i) { kids.push(K.cell(cx, top + 18 + i * 38, bw, 32, r[1], r[0], { r: 6, strong: r[1] === 'accent', code: !!r[2] })); });
    } };
  }

  /* imports · compare. Claim: the import that a model learned from older code fails on version 2 of the MCP Python SDK.
     Reason: question 3, the same server in two versions of one SDK. The accent is the old module, the line to catch.
     The rename and the error text come from the migration guide of the SDK; the count comes from w14/stale_import.py. */
  function imports(phone) {
    return K.panels(phone, [
      imp('WHAT THE MODEL WROTE', [['mcp.server.fastmcp', 'accent', 1], ['FastMCP', 'peach', 1], ['ModuleNotFoundError on 2.x', 'stone']]),
      imp('VERSION 2 OF THE SDK', [['mcp.server.mcpserver', 'mint', 1], ['MCPServer', 'mint', 1], ['imports on 2.x', 'stone']])
    ], 'Two imports for one MCP server. Left, the import that qwen3.5:9b wrote in 3 of 10 runs on our test Mac: the module mcp.server.fastmcp and the class FastMCP. On version 2 of the SDK, it fails with ModuleNotFoundError. Right, the version 2 import from the migration guide: the module mcp.server.mcpserver and the class MCPServer.');
  }

  /* answers · split. Claim: with the text None the small model said that the payment failed, and with a structured error
     both models named the real payment. Reason: question 1, four sets of 20 runs to compare. The accent is "says it
     failed", the wrong answer: PAY-0042 does not exist. The numbers come from w14/agent_fix_tries.py. */
  function answers(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = Math.round(s.C - BW / 2), kids = [], y;
    var KEY = [{ t: 'real payment', m: 'mint' }, { t: 'not found', m: 'sky' }, { t: 'says it failed', m: 'accent' }, { t: 'vague', m: 'stone' }];
    kids.push(K.caps(s.C, 18, 'HOW 20 RUNS ENDED'));
    y = 32;
    (phone ? [KEY.slice(0, 2), KEY.slice(2)] : [KEY]).forEach(function (row) { kids.push.apply(kids, K.strip(s.C, y, row, { h: 24, gap: 6 }).kids); y += 30; });
    y += 22;
    [['4b · None', 'failed: 7', [0, 3, 7, 10]], ['4b · structured error', 'real: 16', [16, 3, 0, 1]],
     ['9b · None', 'failed: 2', [1, 12, 2, 5]], ['9b · structured error', 'real: 11', [11, 9, 0, 0]]].forEach(function (r) {
      var x = x0;
      kids.push(O.note(x0, y, r[0], { strong: true }), O.note(x0 + BW, y, r[1], { anchor: 'end' }));
      r[2].forEach(function (n, i) { if (!n) return; var w = BW * n / 20; kids.push(K.rect(x, y + 8, w, 18, KEY[i].m)); x += w; });
      y += 58;
    });
    return { svg: O.svg(s.W, y - 22, 'How 20 runs of the agent ended on our test Mac, for each model and each version of the status tool. qwen3.5:4b with the text None: 7 runs said that the payment failed, 3 said not found, 10 were vague, and none named the real payment. qwen3.5:4b with the structured error: 16 named the real payment PAY-0007, 3 said not found, 1 was vague. qwen3.5:9b with None: 1 named the real payment, 12 said not found, 2 said it failed, 5 were vague. qwen3.5:9b with the structured error: 11 named the real payment, and 9 said not found.', kids), legend: null };
  }

  /* drill · flow. Claim: one drill prints the task, speaks twice, runs only its own tests and logs one line. Reason:
     question 5, one try goes through stages in time. The accent is the log line: the task is done when each drill has a
     line inside its time box. */
  function drill(phone) {
    return K.flow(phone, [
      { t: 'the task', s: 'rules, box', m: 'stone' },
      { t: 'the clock', s: 'speaks twice', m: 'butter' },
      { t: 'Return', s: 'stops clock', m: 'stone' },
      { t: 'its tests', s: 'pytest -k', m: 'mint' },
      { t: 'one log line', s: 'time, pass', m: 'accent' }
    ], [], 'One timed drill with w14/coding_drill.py. It prints the rules and the time box, and the clock speaks at half time and with one minute left. You press Return, pytest runs only the tests of that drill, and the drill log gets one line with the minutes and pass or FAIL.');
  }

  window.LESSON_FIGS = { method: method, imports: imports, answers: answers, drill: drill };
})();
