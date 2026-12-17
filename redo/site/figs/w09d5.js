/* w09d5 · Durable agents with Temporal: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   The runs come from our test Mac with qwen3.5:4b and qwen3.5:9b on Ollama, temporalio 1.38.0 and the Temporal CLI 1.10.0
   (Server 1.32.2): w09/crash_check.py (30 tries), temporal workflow show, the worker log with the model port closed, and
   w08/three_designs.py (a scripted model). See redo/RETROFIT.md, section 12, item 22. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* restart · compare. Claim: a kill ends the plain loop, and the Temporal run waits on the server. Reason: question 3, the same
     request in two versions of the agent. The accent is the lost run. */
  function restart(phone) {
    function one(cap, last, m, mid) {
      return { cap: cap, h: 150, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 28, 270);
        kids.push(K.cell(cx, top + 22, bw, 30, 'peach', 'pay my power bill', { r: 6 }));
        kids.push(K.cell(cx, top + 60, bw, 30, 'sky', 'waits for a yes: $84.20', { r: 6 }));
        kids.push(K.mid(cx, top + 98, mid));
        kids.push(K.cell(cx, top + 124, bw, 30, m, last, { r: 6, strong: m === 'accent' }));
      } };
    }
    return K.panels(phone, [
      one('A PLAIN LOOP', 'process gone: run lost', 'accent', 'kill the process'),
      one('A TEMPORAL RUN', 'Running: 3 replies kept', 'mint', 'kill the worker')
    ], 'The same payment request in two versions of the agent. The user asks to pay the power bill, and the agent waits for a yes on $84.20. Then the process stops. In a plain loop the process is gone, and the run is lost. On Temporal the run still shows Running with no worker, and the history keeps its 3 model replies.');
  }

  /* history · anatomy. Claim: the history of one run holds each model reply and each tool result. Reason: question 2, one piece of
     data and its parts. The accent is the three recorded model replies, the part that replay gives back. */
  function history(phone) {
    return K.anatomy(phone, [
      { g: 'THE 42 EVENTS OF ONE RUN', t: 'WorkflowExecutionStarted', s: 'the input: user and question', m: 'lilac' },
      { t: 'call_llm completed × 3', s: 'each model reply, as JSON', m: 'accent' },
      { t: 'run_tool completed × 2', s: 'the bills, then the payment', m: 'lilac' },
      { t: 'TimerStarted, TimerCanceled', s: 'the wait for a yes', m: 'sky' },
      { t: 'UpdateAccepted, UpdateCompleted', s: 'the yes of the user', m: 'sky' },
      { t: 'WorkflowTask × 7, three events each', s: 'the steps of the workflow code', m: 'stone' }
    ], 'The 42 events of one normal run, in groups. One WorkflowExecutionStarted event holds the input. Three completed call_llm activities hold each model reply as JSON. Two completed run_tool activities hold the bills and the payment. TimerStarted and TimerCanceled mark the wait for a yes. UpdateAccepted and UpdateCompleted hold the yes of the user. Seven workflow tasks, with three events each, are the steps of the workflow code.');
  }

  /* retries · chart. Claim: Temporal doubles the wait after each failed try, up to the cap of 30 seconds. Reason: question 1, six
     waits on one scale. The accent is the first wait at the cap. */
  function retries(phone) {
    var R = [['before try 2', 2], ['before try 3', 4], ['before try 4', 8], ['before try 5', 16], ['before try 6', 30], ['before try 7', 30]];
    return K.rows(phone, 'THE WAIT BEFORE EACH TRY OF CALL_LLM', R.map(function (r) {
      return [r[0], r[1] + ' s', r[1] / 30, r[0] === 'before try 6'];
    }), 'The wait before each try of call_llm while the model server is down, on our test Mac. Before try 2: 2 seconds. Try 3: 4 seconds. Try 4: 8 seconds. Try 5: 16 seconds. Try 6: 30 seconds. Try 7: 30 seconds, the cap of LLM_RETRY.');
  }

  /* update · sequence. Claim: the validator refuses an old request id before the history records it. Reason: question 4, two parties
     in turns, and the order matters. The accent is the rejection. */
  function update(phone) {
    return K.seq(phone, ['start.py', phone ? 'workflow' : 'the workflow'], [
      { from: 0, t: 'Query: pending_payment' },
      { from: 1, t: phone ? 'BILL-1001 · $84.20' : 'BILL-1001 · $84.20 · c6763b95', kind: 'reply' },
      { from: 0, t: 'Update decide: old id' },
      { from: 1, t: 'rejected · no event written', kind: 'reply', on: true },
      { from: 0, t: 'Update decide: right id' },
      { from: 1, t: 'approved · then run_tool', kind: 'reply' }
    ], 'start.py and the workflow in turns. start.py sends the Query pending_payment, and the workflow answers with BILL-1001, $84.20 and the request id c6763b95. start.py sends the Update decide with an old id. The validator rejects it, and no event is written. start.py sends decide with the right id. The workflow answers approved, and then run_tool runs the payment.');
  }

  /* crash · flow. Claim: after a kill, the new worker replays the run and asks the model nothing again. Reason: question 5, one run
     that goes through stages. The accent is the replay with 0 model calls. */
  function crash(phone) {
    return K.flow(phone, [
      { t: 'waits for a yes', s: 'worker A', m: 'sky' },
      { t: 'no worker', s: 'status: Running', m: 'stone' },
      { t: 'replay', s: '0 model calls', m: 'accent' },
      { t: 'one payment', s: '0 double', m: 'mint' }
    ], ['kill -9', 'worker B · 10 s', 'yes'], 'One try of crash_check.py. The run waits for a yes on worker A. The worker is killed with SIGKILL, and the run still shows Running with no worker. Worker B starts, and the Update waits 10 seconds for the sticky queue of the dead worker. Worker B replays the run with 0 new model calls. After the yes, one payment runs. In 28 tries, no payment ran twice.');
  }

  /* designs · chart. Claim: with no durable run, a crash repeats the most work in the agent. Reason: question 1, three counts to
     compare. The accent is the agent. The counts come from a scripted model. */
  function designs(phone) {
    var R = [['rules', 0], ['workflow', 8], ['agent', 12]];
    return K.rows(phone, 'MODEL CALLS THAT RUN AGAIN', R.map(function (r) {
      return [r[0], r[1] + '', r[1] / 12, r[0] === 'agent'];
    }), 'Model calls that run again when each of 8 emails crashes halfway, from the scripted model of w08/three_designs.py. Rules: 0. A workflow: 8. An agent: 12.');
  }

  window.LESSON_FIGS = { restart: restart, history: history, retries: retries, update: update, crash: crash, designs: designs };
})();
