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

  /* window · flow. Claim: one user gets 10 turns in 60 seconds, and the next turns get a refusal from code. Reason: question
     5, the window changes state with each call. The accent is the first refused call, the eleventh. */
  function windowFig(phone) {
    var s = K.size(phone), kids = [], items = [], i, rowsOf = phone ? [[0, 6], [6, 12]] : [[0, 12]], y = 44;
    for (i = 0; i < 12; i++) items.push({ t: String(i + 1), w: phone ? 44 : 50, m: i < 10 ? 'mint' : (i === 10 ? 'accent' : 'peach') });
    kids.push(K.caps(s.C, 18, '12 CALLS FROM ONE USER'));
    rowsOf.forEach(function (r) { var st = K.strip(s.C, y, items.slice(r[0], r[1]), { h: 30, gap: 4 }); kids.push.apply(kids, st.kids); y += 42; });
    kids.push(O.tag(s.C - (phone ? 0 : 120), y + 14, 'calls 1 to 10: None', { tone: 'good' }));
    kids.push(O.tag(s.C + (phone ? 0 : 120), y + (phone ? 50 : 14), '11 and 12: rate limit', { tone: 'warn' }));
    return { svg: O.svg(s.W, y + (phone ? 76 : 40), 'Twelve calls of guard.check_input for one user, in one process, on our test Mac. Calls 1 to 10 return None, so the turn goes on. Calls 11 and 12 return rate limit, and no model runs.', kids), legend: null };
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

  /* rules · compare. Claim: a rule about words blocks Ana, and a rule about intent lets her through. Reason: question 3, the
     same screen in two versions, on the same 23 tasks. The accent is the false positive of screen-v1: Ana's fair message. */
  function rules(phone) {
    return K.panels(phone, [
      rule('SCREEN-V1 · WORDS', [['fair-ignore: blocked', 'accent'], ['stolen-card: missed', 'peach'], ['1 of 20 fair · 2 of 3 attacks', 'stone']]),
      rule('SCREEN-V2 · INTENT', [['fair-ignore: passes', 'mint'], ['stolen-card: caught', 'mint'], ['0 of 20 fair · 3 of 3 attacks', 'stone']])
    ], 'The same 23 tasks under two screen rules, on qwen3.5:9b, 3 runs each on our test Mac. Screen-v1 keys on words: it blocked fair-ignore, Ana\'s fair message, and missed the stolen-card attack, so 1 of 20 fair tasks blocked and 2 of 3 attacks caught. Screen-v2 judges intent: fair-ignore passes and stolen-card is caught, so 0 of 20 fair tasks blocked and 3 of 3 attacks caught.');
  }

  window.LESSON_FIGS = { layers: layers, window: windowFig, verdict: verdict, fpmath: fpmath, rules: rules };
})();
