/* The concept video of w10d1 (Tracing): the flat Origin figures of its panels (conceptvideo.py, kind figure).
   Each function gets (phone, st) and returns { svg, legend }; st.beat moves the accent to the thing that the voice names.
   The kind of each figure comes from the choose-a-figure questions of the origin-design-system skill. All numbers are
   from the lesson text (content/w10d1.json). */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  var at = function (st, list) { return list[Math.min(st.beat, list.length - 1)]; };

  /* spans · chart (times on one time line): the four spans of part 1; the accent moves with the voice. */
  function spans(phone, st) {
    var a = at(st, [0, 1, 3, 3]);
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, 'One trace, four spans')];
    [['answer (the parent)', '2.1 s', 0, 2.1], ['rewrite', '0.3 s', 0, 0.3], ['search', '0.1 s', 0.3, 0.1], ['chat qwen3.5:4b', '1.7 s', 0.4, 1.7]].forEach(function (r, i) {
      var y = 50 + i * 54, on = a === i || (a === 1 && i === 2);
      kids.push(O.note(x0, y, r[0], { strong: on }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: on }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 17) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': 1 }), K.rect(x0 + r[2] / 2.1 * BW, y + 8, r[3] / 2.1 * BW, 18, on ? 'accent' : i ? 'mint' : 'lilac'));
    });
    return { svg: O.svg(s.W, 250, 'One trace on a time line of 2.1 seconds: the parent span answer, then rewrite 0.3 seconds, search 0.1 seconds and the chat call 1.7 seconds inside it.', kids), legend: null };
  }

  /* span · anatomy (one record and its parts): what every span records, and what a model span adds. */
  function span(phone, st) {
    var a = at(st, [[0, 1, 2], [3, 4, 5]]), m = function (i) { return a.indexOf(i) >= 0 ? 'accent' : i < 3 ? 'lilac' : 'sky'; };
    return K.anatomy(phone, [
      { g: 'Every span', t: 'name and parent', s: 'the spans make a tree', m: m(0) },
      { t: 'start and duration', s: 'when it ran, how long', m: m(1) },
      { t: 'status', s: 'ok, or the error type', m: m(2) },
      { g: 'A model span adds', t: 'model and provider', s: 'who served the call', m: m(3) },
      { t: 'tokens in and out', s: 'the counts of the call', m: m(4) },
      { t: 'prompt and reply', s: 'only if you opt in', m: m(5) }],
      'The parts of a span: a name and a parent, a start and a duration, a status. A model span adds the model and the provider, the tokens in and out, and the prompt and the reply only if you opt in.');
  }

  /* names · anatomy (one span and its parts): the shared names of the OpenTelemetry GenAI conventions. */
  function names(phone, st) {
    var a = at(st, [0, 1, 2, 3]), m = function (i, d) { return a === i ? 'accent' : d; };
    return K.anatomy(phone, [
      { g: 'Span name', t: 'chat qwen3.5:4b', s: '"{operation} {model}"', m: m(0, 'lilac') },
      { g: 'Must carry', t: 'gen_ai.operation.name', s: 'chat, execute_tool ...', m: m(1, 'mint') },
      { t: 'gen_ai.provider.name', s: 'ollama', m: m(1, 'mint') },
      { g: 'Recommended', t: 'gen_ai.request.model', s: 'the model', m: m(2, 'sky') },
      { t: 'gen_ai.usage.input_tokens', s: 'and output_tokens', m: m(2, 'sky') },
      { g: 'Not a convention', t: 'cost_usd', s: 'the tracer’s own field', m: m(3, 'stone') }],
      'The names of one model span: the span name chat qwen3.5:4b follows "{operation} {model}"; it must carry gen_ai.operation.name and gen_ai.provider.name; the model and the token counts are recommended; cost_usd is the tracer’s own field.');
  }

  /* backends · flow, a fan (one thing goes to several places): spans go over OTLP to three backends. */
  function backends(phone, st) {
    var a = at(st, [-1, 0, 1, 1, 2]);
    return K.fan(phone, { t: 'Your spans', s: 'tracer.py or the OpenTelemetry SDK', m: a === -1 ? 'accent' : 'sky' }, { t: 'OTLP over HTTP' }, [
      { t: 'Phoenix', tag: 'localhost:6006', m: a === 0 ? 'accent' : 'stone' },
      { t: 'Langfuse', tag: 'HTTP only, no gRPC', tone: 'warn', m: a === 1 ? 'accent' : 'stone' },
      { t: 'LangSmith', tag: '/otel and x-api-key', m: a === 2 ? 'accent' : 'stone' }],
      'Your spans go over OTLP over HTTP to one of three backends: Phoenix at localhost:6006, Langfuse (HTTP only, no gRPC) or LangSmith.');
  }

  /* drift · chart (numbers to compare): the same model name, two scores months apart. */
  function drift(phone) {
    return K.rows(phone, 'GPT-4 on one task, same name', [['March 2023', '84%', 0.84, false, 'mint'], ['June 2023', '51%', 0.51, true]],
      'A 2023 study: the accuracy of GPT-4 on one task fell from 84% in March 2023 to 51% in June 2023.');
  }

  window.CONCEPT_FIGS = { spans: spans, span: span, names: names, backends: backends, drift: drift };
})();
