/* w08d9 · LangGraph hands-on: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   The film and the diagram show the restart and the drafts, so these have no figure here.
   The runs come from our test Mac with qwen3.5:9b and langgraph 1.3.3: lg/approve_check.py, a scripted SQLite thread t7, and
   one run of each question of the eval set through the graph (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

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

  window.LESSON_FIGS = { state: state, checkpoints: checkpoints, resume: resume };
})();
