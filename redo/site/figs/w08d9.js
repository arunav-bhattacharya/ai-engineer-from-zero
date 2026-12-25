/* w08d9 · LangGraph hands-on: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   Part 6 has no figure: it is two short lists, and a list says it.
   The runs come from our test Mac with qwen3.5:9b and langgraph 1.3.3: lg/approve_check.py, a scripted SQLite thread t7, and
   one run of each question of the eval set through the graph (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* restart · compare. Claim: a restart loses a waiting payment in a Python list, and a saved thread keeps it. Reason: question 3,
     the same request in two versions of the agent. The accent is the lost request. */
  function restart(phone) {
    function one(cap, last, m, mid) {
      return { cap: cap, h: 150, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 28, 270);
        kids.push(K.cell(cx, top + 22, bw, 30, 'peach', 'pay my power bill', { r: 6 }));
        kids.push(K.cell(cx, top + 60, bw, 30, 'sky', 'stop: BILL-1001, $84.20', { r: 6 }));
        kids.push(K.mid(cx, top + 98, mid));
        kids.push(K.cell(cx, top + 124, bw, 30, m, last, { r: 6, strong: m === 'accent' }));
      } };
    }
    return K.panels(phone, [
      one('A PYTHON LIST', '0 messages: request lost', 'accent', 'restart'),
      one('A SAVED THREAD', 'next: approve, 6 messages', 'mint', 'restart')
    ], 'The same payment request in two versions of the agent. The user asks to pay the power bill, and the agent stops at the approval for BILL-1001, $84.20. Then the process restarts. With a Python list in memory, the new process has 0 messages, so the request is lost. With a thread saved in SQLite, the new process loads 6 messages, and the next node is approve.');
  }

  /* state · anatomy. Claim: the graph keeps one state, and each node returns only the keys that it changes. Reason: question 2,
     one piece of data and its parts. The accent is the return value of approve: one key. */
  function state(phone) {
    return K.anatomy(phone, [
      { g: 'THE STATE OF ONE THREAD', t: 'messages', s: phone ? 'append; same id replaces' : 'add_messages: append, same id replaces', m: 'lilac' },
      { t: 'route', s: 'account, docs or direct', m: 'lilac' },
      { t: 'hits', s: 'chunks that the model saw this turn', m: 'lilac' },
      { t: 'approved', s: 'the answer at the stop', m: 'lilac' },
      { t: 'remaining_steps', s: 'filled in from the step limit', m: 'sky' },
      { g: 'WHAT THE APPROVE NODE RETURNS', t: '{"approved": True}', s: 'only this key changes', m: 'accent' }
    ], 'The state of one thread and its parts: messages, with the add_messages reducer that appends a message and replaces a message with the same id; route, which is account, docs or direct; hits, the chunks that the model saw this turn; approved, the answer at the stop; and remaining_steps, which LangGraph fills in from the step limit. The approve node returns only one key, approved set to True, and LangGraph merges it into the state.');
  }

  /* checkpoints · chart. Claim: each turn adds checkpoints to the thread, and nothing removes them. Reason: question 1, six
     counts on one scale. The accent is the last count, the size that keeps growing. Thread t7 in a scratch SQLite file. */
  function checkpoints(phone) {
    var R = [['pay my power bill', 7], ['yes, pay it (stops)', 11], ['resume: yes', 15], ['did it work?', 20], ['pay my water bill', 27], ['yes', 30]];
    return K.rows(phone, phone ? 'THREAD T7 CHECKPOINTS' : 'CHECKPOINTS IN THREAD T7, AFTER EACH TURN', R.map(function (r, i) {
      return [r[0], r[1] + '', r[1] / 30, i === R.length - 1];
    }), 'The number of checkpoints in thread t7 after each turn, on our test Mac. Pay my power bill: 7. Yes, pay it, which stops at the approval: 11. The resume with yes: 15. Did it work: 20. Pay my water bill: 27. Yes: 30. A new message adds one checkpoint for each node run, plus two. Nothing removes them.');
  }

  /* resume · sequence. Claim: after a restart the approve node runs again from its first line, and only then does the payment
     run. Reason: question 4, two parties in turns, and the order matters. The accent is the second run of approve. */
  function resume(phone) {
    return K.seq(phone, ['your runner', 'the graph'], [
      { from: 0, t: 'pay my power bill' },
      { from: 1, t: 'stop: BILL-1001, $84.20', kind: 'reply' },
      { from: 0, t: 'restart · resume "yes"' },
      { from: 1, t: 'approve runs again', kind: 'reply', on: true },
      { from: 1, t: 'tools: PAY-E51F4A', kind: 'reply' }
    ], 'Your runner and the graph in turns. The runner sends the request to pay the power bill. The graph stops at the approval for BILL-1001, $84.20, and saves the state. The process restarts, and the runner resumes the thread with yes. The approve node runs again from its first line, and interrupt returns yes. Then the tools node schedules the payment PAY-E51F4A.');
  }

  /* drafts · chart. Claim: some streamed drafts are not the reply that the user gets, and a small checker replaces more of them.
     Reason: question 1, two sets of 22 answered questions to compare. The accent is the replaced drafts. */
  function drafts(phone) {
    return K.split(phone, phone ? 'THE STREAMED DRAFT' : 'WHAT HAPPENED TO THE STREAMED DRAFT', [
      { t: 'router and checker: 9b', v: '22 questions', parts: [[15, 'mint', '15 kept'], [7, 'accent', '7 replaced']] },
      { t: 'router and checker: 4b', v: '22 questions', parts: [[4, 'mint', '4 kept'], [18, 'accent', '18 replaced']] }
    ], 'Two bars for the 22 questions of one run that reached the agent, with qwen3.5:9b in the agent node. With qwen3.5:9b as the router and the checker, 15 streamed drafts were the reply, and the check replaced 7. With qwen3.5:4b as the router and the checker, 4 were kept, and 18 were replaced, most with the refusal.');
  }

  window.LESSON_FIGS = { restart: restart, state: state, checkpoints: checkpoints, resume: resume, drafts: drafts };
})();
