/* w08d14 · Harness, loop and graph: the flat figures of the lesson page. The kind comes from the
   text (figs/kinds.js, choose-a-figure.md). The numbers come from the labs of the lesson: w08/run_contract.py and
   w08/verifier_grid.py, with qwen3.5:4b as the judge. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* jobs · anatomy. Claim: the model picks the next step, and three jobs around it decide the rest. Reason: one system and
     its parts (question 2). The accent is the loop, the job whose check decides how a run ends; the lesson measures it. */
  function jobs(phone) {
    return K.anatomy(phone, [
      { g: 'one agent system, three jobs', t: 'graph: between the steps', s: 'which step waits for which result', m: 'butter' },
      { t: 'loop: after each attempt', s: 'check, repair or stop', m: 'accent' },
      { t: 'harness: one attempt', s: 'tools, state, permissions, limits', m: 'sky', 'in': true },
      { t: 'the model', s: 'picks the next step', m: 'mint', 'in': true }
    ], 'One agent system and its three jobs. The graph connects the steps: which step waits for which result. The loop acts after each attempt: it checks, repairs or stops. The harness runs one attempt, with its tools, state, permissions and limits. Inside it is the model, which picks the next step.');
  }

  /* contract · anatomy. Claim: the contract says what done means before the first attempt. Reason: one piece of data and
     its parts (question 2). The fields come from CONTRACT in w08/run_contract.py. The accent is the required checks: they
     decide "accepted". */
  function contract(phone) {
    return K.anatomy(phone, [
      { g: 'CONTRACT in w08/run_contract.py', t: 'task and inputs', s: 'PAY-0042 and PAY-0043', m: 'stone' },
      { t: 'sources', s: 'get_payment_status, get_bill', m: 'sky' },
      { t: 'output schema', s: 'a strict Pydantic model', m: 'lilac' },
      { t: 'required checks', s: 'schema, inputs, status, amount', m: 'accent' },
      { t: 'forbidden and limits', s: 'no payment action, 3 attempts', m: 'butter' },
      { t: 'blocked if', s: 'no record, or a forbidden action', m: 'stone' }
    ], 'The run contract of w08/run_contract.py and its fields. Task and inputs: PAY-0042 and PAY-0043. Sources: get_payment_status and get_bill. Output schema: a strict Pydantic model. Required checks: the schema, each input, the status and the amount. Forbidden and limits: no payment action, 3 attempts. Blocked if: a source has no record, or the answer asks for a forbidden action.');
  }

  /* errors · compare. Claim: the same rule verifier rejects a good answer and accepts a bad one. Reason: one gate in two
     versions of its error (question 3). Both cases are answers of w08/verifier_grid.py. The accent is the false acceptance:
     it reaches the user. */
  function errors(phone) {
    function draw(boxes) {
      return function (cx, top, w, kids) {
        var bw = Math.min(w - 36, 260);
        boxes.forEach(function (b, i) {
          var y = top + 26 + i * 64;
          kids.push(K.cell(cx, y, bw, 40, b[1], b[0], { r: 6, strong: b[1] === 'accent' }));
          if (i) kids.push(O.link([[cx, y - 64 + 25], [cx, y - 28]], 'call', false));
        });
      };
    }
    return K.panels(phone, [
      { cap: 'false rejection', h: 196, draw: draw([['good answer in a json fence', 'mint'], ['rules: invalid JSON', 'stone'], ['rejected: one more attempt', 'butter']]) },
      { cap: 'false acceptance', h: 196, draw: draw([['"Pay $41.75 to City Power"', 'stone'], ['rules: each field passes', 'stone'], ['accepted: the wrong payee', 'accent']]) }
    ], 'Two answers that went through the rule verifier. Left: a good answer inside a json code fence. The rules read invalid JSON and reject it, so the agent spends one more attempt. Right: an answer whose fields are right, and whose summary says to pay $41.75 to City Power. The bill is from Metro Water. The rules pass each field, and the wrong payee reaches the user.');
  }

  /* sweep · chart. Claim: a higher threshold ships fewer bad answers and rejects more good ones. Reason: the reader compares
     two counts at five thresholds (question 1). From one run of w08/verifier_grid.py --ollama (qwen3.5:4b); SWEEP is filled
     from that run. The drawing is a mirror: good answers rejected on the left, bad answers shipped on the right. The accent
     is the default threshold of the lab, 4. */
  var SWEEP = [[1, 0, 20], [2, 0, 20], [3, 1, 18], [4, 2, 10], [5, 7, 4]];
  function sweep(phone) {
    var s = K.size(phone), C = s.C, half = phone ? 100 : 200, gap = phone ? 64 : 84, dy = 40, y0 = 52, kids = [];
    kids.push(K.mid(C - gap / 2 - half / 2, 18, phone ? 'GOOD REJECTED' : 'GOOD ANSWERS REJECTED', { caps: true }),
      K.mid(C + gap / 2 + half / 2, 18, phone ? 'BAD SHIPPED' : 'BAD ANSWERS SHIPPED', { caps: true }));
    SWEEP.forEach(function (r, i) {
      var y = y0 + i * dy, acc = r[0] === 4, wl = Math.max(3, r[1] / 20 * half), wr = Math.max(3, r[2] / 20 * half);
      kids.push(K.mid(C, y + 13, (phone ? '' : 'score ') + r[0] + '+', { strong: acc }));
      kids.push(K.rect(C - gap / 2 - half, y, half, 18, 'stone'), K.rect(C - gap / 2 - wl, y, wl, 18, acc ? 'accent' : 'butter'));
      kids.push(K.rect(C + gap / 2, y, half, 18, 'stone'), K.rect(C + gap / 2, y, wr, 18, acc ? 'accent' : 'lilac'));
      kids.push(O.note(C - gap / 2 - half - 8, y + 13, String(r[1]), { anchor: 'end', strong: acc }),
        O.note(C + gap / 2 + half + 8, y + 13, String(r[2]), { strong: acc }));
    });
    var aria = 'The judge at five thresholds, on 20 good and 20 bad answers. ' + SWEEP.map(function (r) {
      return 'A score of ' + r[0] + ' or more: ' + r[1] + ' good answers rejected, ' + r[2] + ' bad answers shipped.';
    }).join(' ');
    return { svg: O.svg(s.W, y0 + (SWEEP.length - 1) * dy + 30, aria, kids), legend: null };
  }

  window.LESSON_FIGS = { jobs: jobs, contract: contract, errors: errors, sweep: sweep };
})();
