/* w09d9 · Build a multi-agent system: the flat figures of the lesson page. The kind of each figure comes from the text (figs/kinds.js).
   The runs come from our test Mac with qwen3.5:9b on Ollama 0.40.22, langgraph 1.3.3 and langgraph-checkpoint-sqlite 3.2.0:
   mas/team_check.py (10 tries of each case after the prompt fix, 5 tries before it) and the help agent alone on the fee question
   (10 tries). See redo/RETROFIT.md, section 12, item 22. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* run · sequence. Claim: the coordinator gives each worker only its part, and only billing reaches the stop. Reason: question 4,
     two parties in turns, and the order matters. The accent is the approval stop. */
  function run(phone) {
    return K.seq(phone, ['coordinator', 'workers'], [
      { from: 0, t: 'help: find the late fee' },
      { from: 1, t: 'help: $30 [late-fees.md#1]', kind: 'reply' },
      { from: 0, t: 'billing: pay the power bill' },
      { from: 1, t: phone ? 'stop: BILL-1001' : 'billing: stop, BILL-1001, $84.20', kind: 'reply', on: true },
      { from: 1, t: 'billing: scheduled after yes', kind: 'reply' }
    ], 'The coordinator and the workers in turns, from one run of the two-part question. The coordinator sends help a ticket: find the late fee. Help answers with a note: the late fee is $30, with its source. The coordinator sends billing a ticket: pay the power bill on its due date. Billing stops for a yes on BILL-1001, $84.20. After the yes, billing reports that the payment is scheduled, and the coordinator writes the answer.');
  }

  /* state · anatomy. Claim: each key of the shared state has one owner, and the scratchpad of billing stays private. Reason:
     question 2, one piece of data and its parts. The accent is the private scratchpad. */
  function state(phone) {
    return K.anatomy(phone, [
      { g: 'MASSTATE: ONE RUN, KEY BY KEY', t: 'task, answer', s: 'only the coordinator writes them', m: 'sky' },
      { t: 'notes', s: 'each worker adds one note', m: 'mint' },
      { t: 'billing_msgs', s: 'private: only billing and approve', m: 'accent' },
      { t: 'history', s: 'operator.add joins the turns', m: 'lilac' },
      { t: 'hops, model_calls', s: 'counters that the limits read', m: 'butter' },
      { g: 'NOT IN THE STATE', t: 'user_id', s: 'from config: no agent can change it', m: 'stone' }
    ], 'The shared state of mas, key by key. The coordinator alone writes task, the ticket, and answer. Each worker adds one note to notes. billing_msgs is the private scratchpad of billing: only billing and the approve node read it. history uses operator.add, so each turn joins the list. hops and model_calls are the counters that the limits read. user_id is not in the state: it comes from config, so no agent can change it.');
  }

  /* tickets · chart. Claim: a ticket that asks billing for a yes in text skips the stop, and one prompt line brings it back.
     Reason: question 1, two sets of runs to compare, each split into parts. The accent is the runs with no stop. */
  function tickets(phone) {
    return K.split(phone, phone ? 'DID THE PAYMENT STOP?' : 'THE TWO-PART QUESTION: DID THE PAYMENT STOP?', [
      { t: 'ticket asks for a yes', v: '5 runs', parts: [[1, 'mint', '1 stop'], [4, 'accent', '4 no stop']] },
      { t: 'one prompt line added', v: '10 runs', parts: [[8, 'mint', '8 stop'], [2, 'accent', '2 no stop']] }
    ], 'Two bars for the two-part question on our test Mac with qwen3.5:9b. When the ticket of the coordinator asked billing to get a yes, 1 of 5 runs reached the approval stop, and 4 did not. After one line in each prompt said that the app asks for the yes, 8 of 10 runs reached the stop. Of the other 2, one coordinator reply did not fit the schema twice, and one coordinator finished after help.');
  }

  /* gas · chart. Claim: most runs for a bill that does not exist end on their own, and the limits end the rest. Reason: question 1,
     three counts on one scale. The accent is the hop limit, which ended the ping-pong between billing and help. */
  function gas(phone) {
    var R = [['billing says: no gas bill', 8], ['visit guard: 2 tickets', 1], ['hop limit: ping-pong', 1]];
    return K.rows(phone, 'PAY MY GAS BILL: HOW 10 RUNS ENDED', R.map(function (r, i) {
      return [r[0], r[1] + '', r[1] / 10, i === 2];
    }), 'How 10 runs of "Pay my gas bill" ended on our test Mac. This user has no gas bill. In 8 runs billing said so, and the coordinator finished. In 1 run the visit guard stopped a third ticket. In 1 run the coordinator sent the work to billing, help, billing and help, and the hop limit of 4 ended it after 16 model calls.');
  }

  /* resume · flow. Claim: after a restart the run waits at the approve node, and the model calls before the stop do not run again.
     Reason: question 5, one run that goes through stages. The accent is the wait at approve after the restart. */
  function resume(phone) {
    return K.flow(phone, [
      { t: 'stop: BILL-1002', s: '3 model calls', m: 'sky' },
      { t: 'restart', s: 'a new saver', m: 'stone' },
      { t: 'next: approve', s: 'same thread id', m: 'accent' },
      { t: 'one payment', s: '+2 calls, 0 again', m: 'mint' }
    ], ['process ends', 'load thread', 'yes'], 'One try of the restart case. The run stops for a yes on BILL-1002 after 3 model calls. The process ends, and a new saver and a new graph load the thread with the same thread id. The next node is approve. After the yes, one payment runs. Two more model calls follow, the note of billing and the answer, and none of the 3 calls before the stop runs again.');
  }

  /* split · compare. Claim: for one docs question, the team adds two coordinator calls to the work of the help agent. Reason:
     question 3, the same question through two designs. The accent is the extra calls of the team. */
  function split(phone) {
    function one(cap, rows, m) {
      return { cap: cap, h: 112, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 28, 270);
        kids.push(K.cell(cx, top + 22, bw, 30, 'peach', 'How much is the late fee?', { r: 6 }));
        kids.push(K.cell(cx, top + 60, bw, 30, 'mint', rows[0], { r: 6 }));
        kids.push(K.cell(cx, top + 98, bw, 30, m, rows[1], { r: 6, strong: m === 'accent' }));
      } };
    }
    return K.panels(phone, [
      one('THE HELP AGENT ALONE', ['4 model calls', 'router, loop × 2, checker'], 'stone'),
      one('THE TEAM', ['help: the same 4 calls', '+2 coordinator calls'], 'accent')
    ], 'The same question through two designs on our test Mac. In each of 10 runs, the help agent alone made 4 model calls: a router, two loop calls and a checker. In 8 of 10 runs, the team made the same 4 calls in the help agent, plus 2 coordinator calls: one to route and one to write the answer.');
  }

  window.LESSON_FIGS = { run: run, state: state, tickets: tickets, gas: gas, resume: resume, split: split };
})();
