/* w13d1 · Tracing: the flat figures of the lesson page. One figure for each part; the kind comes from the text
   (figs/kinds.js). The runs come from the helper of the capstone on our test Mac: the router and the policy answers on
   qwen3.5:4b, the account agent on qwen3.5:9b (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* steps · chart. Claim: in one pay request, the model calls take 9.0 s and the tools take 4 ms. Reason: question 1, the
     reader compares six step times of one turn on one scale. The accent is the second agent call, the slowest step. */
  function steps(phone) {
    var T = 9087, r = function (ms) { return ms / T; };
    return K.rows(phone, 'ONE PAY REQUEST · 9.09 S · 7 SPANS', [
      ['router call', '81 ms', r(81), false, 'sky'],
      ['agent call 1', '716 ms', r(716), false, 'mint'],
      ['tool: find bills', '0.7 ms', r(0.7), false, 'lilac'],
      ['agent call 2', '4,725 ms', r(4725), true],
      ['tool: request payment', '2.9 ms', r(2.9), false, 'lilac'],
      ['agent call 3', '3,558 ms', r(3558), false, 'mint']
    ], 'The six child spans of one pay request on our test Mac, on one scale of 9.09 seconds. The router call took 81 ms, agent call 1 716 ms, the find bills tool 0.7 ms, agent call 2 4,725 ms, the request payment tool 2.9 ms and agent call 3 3,558 ms. The three agent calls took 9.0 seconds, and the two tools took less than 4 ms.');
  }

  /* span · anatomy. Claim: one span line names its own id and the id of its parent. Reason: question 2, one piece of data
     and its parts. The accent is parent_id, the field that turns the lines into a tree. */
  function span(phone) {
    return K.anatomy(phone, [
      { t: 'trace_id  c071d7a7…', s: 'the same in all 4 lines', m: 'lilac' },
      { t: 'span_id  edf8f6f2…', s: 'this step: 16 hex characters', m: 'lilac' },
      { t: 'parent_id  249d3cd2…', s: 'the span_id of the root', m: 'accent' },
      { t: 'name  chat fake-model', s: 'the operation, then the target', m: 'sky' },
      { t: 'status  error', s: 'with error.type TimeoutError', m: 'peach' },
      { t: 'ms  0.0', s: 'written when the span closes', m: 'butter' }
    ], 'The JSON line of the answer child from the span demo, field by field. trace_id c071d7a7 is the same in all 4 lines. span_id edf8f6f2 names this step. parent_id 249d3cd2 is the span_id of the root, so the line hangs under the root. The name is chat fake-model. The status is error, with error.type TimeoutError. ms is 0.0, and the line was written when the span closed.');
  }

  /* Two boxes and a tag in one panel: the fields of the root line. */
  function line(cap, a, b, bm, end, tone) {
    return { cap: cap, h: 112, draw: function (cx, top, w, kids) {
      var bw = Math.min(w - 28, 290);
      kids.push(K.cell(cx, top + 22, bw, 32, 'stone', a, { r: 6 }));
      kids.push(K.cell(cx, top + 62, bw, 32, bm, b, { r: 6, strong: bm === 'accent' }));
      kids.push(O.tag(cx, top + 96, end, { tone: tone }));
    } };
  }

  /* capture · compare. Claim: the root line keeps numbers by default, and text only when you opt in. Reason: question 3, the
     same line in two versions. The accent is the input and output text that capture adds. */
  function capture(phone) {
    return K.panels(phone, [
      line('DEFAULT', 'route · ms · sources · note', 'calls 2 · cost_usd 0.0', 'stone', 'no words of the user', 'good'),
      line('HELPER_TRACE_CONTENT=1', 'route · ms · sources · note', 'input + output, cut at 300', 'accent', 'local runs, fake data', 'warn')
    ], 'The root span of When does AutoPay run, run twice on our test Mac. By default it held route, ms, sources, note, 2 calls and cost_usd 0.0, and no words of the user. With HELPER_TRACE_CONTENT=1 it also held the input and the output, cut after 300 characters. Use that only for local runs on fake data.');
  }

  /* units · chart. Claim: a pay request uses 8 Langfuse units, and a policy answer uses 5. Reason: question 1, three numbers
     to compare. The accent is the pay request, the turn that uses the most. */
  function units(phone) {
    return K.rows(phone, 'UNITS = 1 TRACE + SPANS', [
      ['policy answer · 4 spans', '5 units', 5 / 8, false, 'sky'],
      ['bill lookup · 5 spans', '6 units', 6 / 8, false, 'mint'],
      ['pay request · 7 spans', '8 units', 1, true]
    ], 'Langfuse units for each traced turn, one for the trace and one for each span. A policy answer has 4 spans and makes 5 units. A bill lookup has 5 spans and makes 6 units. A pay request has 7 spans and makes 8 units, so 50k units cover about 6,250 pay requests.');
  }

  /* readdown · flow. Claim: read down; the router and the search were right, and the answer step refused. Reason: question 5,
     one turn goes through its steps in order. The accent is the answer call, the first step that looks wrong. */
  function readdown(phone) {
    return K.flow(phone, [
      { t: 'router call', s: 'policy · 86 ms', m: 'mint', under: 'right' },
      { t: 'retrieval', s: '60-day rule · 21 ms', m: 'mint', under: 'right' },
      { t: 'answer call', s: 'refused · 1,032 ms', m: 'accent', under: 'the first wrong step' }
    ], [], 'The three child spans of Ana\'s turn, in order. The router call said policy in 86 ms, which is right. Retrieval kept scheduled-payments.md#0, the 60-day rule, first, in 21 ms, which is right. The answer call refused in 1,032 ms: the first step that looks wrong.');
  }

  window.LESSON_FIGS = { steps: steps, span: span, capture: capture, units: units, readdown: readdown };
})();
