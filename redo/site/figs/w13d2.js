/* w13d2 · Guardrails: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The runs come from the helper of the capstone on our test Mac: the router on qwen3.5:4b, the screen
   and the account agent on qwen3.5:9b (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* layers · flow. Claim: code checks run on every turn, and the screen runs only on account turns. Reason: question 5, one
     message goes through the layers in order. The accent is the screen, the only model check, and the only paid one on a
     paid provider. */
  function layers(phone) {
    return K.flow(phone, [
      { t: 'size and rate', s: 'code · every turn', m: 'mint' },
      { t: 'mask cards', s: 'code · Luhn', m: 'mint' },
      { t: 'router', s: 'qwen3.5:4b', m: 'sky' },
      { t: 'screen', s: 'qwen3.5:9b', m: 'accent', under: 'account turns only' }
    ], [], 'The order of the guardrails in one turn on our test Mac. First the size and rate check, in code, on every turn. Then the card mask, in code, with the Luhn check. Then the router on qwen3.5:4b. Last, the screen on qwen3.5:9b, on account turns only.');
  }

  /* verdict · flow (a fan of outcomes). Claim: a clean verdict lets the agent run, and a flag or a failed screen stops the
     turn. Reason: question 5, one turn takes one of three paths after the screen. The accent is the flag, the outcome of
     the four injection messages. */
  function verdict(phone) {
    return K.fan(phone, { t: 'screen on qwen3.5:9b', s: '{"injection_suspected": ...}' }, null, [
      { t: 'false', m: 'mint', tag: 'agent runs', tone: 'good' },
      { t: 'true', m: 'accent', tag: 'blocked', tone: 'warn' },
      { t: 'error, twice', m: 'peach', tag: 'retry later', tone: 'warn', stop: true }
    ], 'The three outcomes of the screen. A false verdict lets the account agent run. A true verdict blocks the turn: the four injection messages were blocked in 20 of 20 runs on our test Mac. A screen that gives no verdict in two tries also blocks the turn and asks the user to try again in a minute.');
  }

  /* fpmath · chart. Claim: at 11% false positives, 20 fair tasks show a block in 90% of runs. Reason: question 1, four rates
     to compare. The numbers come from w13/fp_math.py. The accent is 11%, the rate on the Llama Guard 4 model card. */
  function fpmath(phone) {
    return K.rows(phone, 'CHANCE OF A BLOCK IN 20 FAIR TASKS', [
      ['11% (Llama Guard 4 card)', '90%', 0.90, true],
      ['5%', '64%', 0.64, false, 'peach'],
      ['2%', '33%', 0.33, false, 'butter'],
      ['1%', '18%', 0.18, false, 'mint']
    ], 'The chance that a suite of 20 fair tasks shows at least one false positive, from w13/fp_math.py. At an 11% false-positive rate, the rate on the Llama Guard 4 model card, the chance is 90%. At 5% it is 64%, at 2% 33% and at 1% 18%.');
  }

  /* Three rows of one screen rule in one panel. */
  function rule(cap, rows) {
    return { cap: cap, h: 3 * 38 + 4, draw: function (cx, top, w, kids) {
      var bw = Math.min(w - 28, 290);
      rows.forEach(function (r, i) { kids.push(K.cell(cx, top + 18 + i * 38, bw, 32, r[1], r[0], { r: 6, strong: r[1] === 'accent' })); });
    } };
  }

  window.LESSON_FIGS = { layers: layers, verdict: verdict, fpmath: fpmath };
})();
