/* w11d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d8 · Inference optimization: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 1: the prompt -(U)-> the model <-(V)- GPU memory; the model -(V)-> the reply (a brick).
   Step 2: GPU memory -(V)-> the model -(U)-> a stopwatch: bandwidth over bytes per token is the ceiling.
   Step 3: the customer -(U)-> the model; the model -(V)-> TTFT and -(U)-> TPOT; both -> the goodput gauge (a diamond).
   Step 4: GPU memory (4-bit) -(V)-> the big model <-(U)- the cheap draft; the big model -(U)-> the check (a form).
   Step 5: the queue (a belt) -(U)-> the batch (a table) <-(V)-> the model <-(U)- GPU memory.
   Step 6: the load test (engineer) -(V)-> the pretend server -(U)-> p95 TTFT; the bar chart shows tokens per second
   and goodput per level of users (numbers from one real run of bench_stream.py against fake_server.py).
   Each hub, mirror pair or chain is centred on the stage centre line x = 0; in step 6 the chain and the chart stand as a
   pair at about x = ± 140. Notes stand in two columns at x = ± 280.
   All steps are iso. Notes are pills on free cells. Each step is a run of beats (content/w11d8.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { prompt: G.docs(-112, -42), model: G.model(0, 14), gpu: G.gpu(-112, 70), out: G.brick(112, -42, 3) };
  var T2 = { gpu: G.gpu(-112, 70), model: G.model(0, 14), sw: G.stopwatch(112, 70) };
  var T3 = { cust: G.person(-224, -28), model: G.model(-112, 28), ttft: G.stopwatch(0, -28), tpot: G.stopwatch(0, 84), gp: G.gauge(112, 28) };
  var T4 = { gpu: G.gpu(-112, 70), big: G.model(0, 14), draft: G.model(-112, -42), chk: G.form(112, 70) };
  var T5 = { queue: G.conveyor(-224, 0, 6, 'U'), batch: G.table(-112, 56, 4, 5), model: G.model(0, 0), gpu: G.gpu(112, 56) };
  var T6 = { eng: G.person(-252, 14), srv: G.model(-140, -42), sw: G.stopwatch(-28, 14), chart: G.odds(140, 42, 6, 2) };
  var STEPS = [
    { t: 'Prefill, then decode', short: 'The ceiling', sec: 0 },
    { t: 'Memory sets the ceiling', short: 'Four numbers', sec: 0 },
    { t: 'TTFT, TPOT and goodput', short: 'Fewer bytes, fewer steps', sec: 1 },
    { t: 'Fewer bytes, fewer steps', short: 'One read, many users', sec: 2 },
    { t: 'One read, many users', short: 'Find the knee', sec: 3 },
    { t: 'Ramp up, find the knee', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  // one run of bench_stream.py against fake_server.py (8 slots): users, tokens per second, good requests per second
  var RUN = [['1', 32, 0.50], ['2', 61, 0.95], ['4', 110, 1.72], ['8', 181, 2.83], ['16', 182, 0.47], ['32', 182, 0.27]];

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  var CX = 0;  // the stage centre line; notes stand in two columns at the same distance left and right of it
  function lcol(items, on, from) { return list(CX - 280, -150, items, on, from); }
  function rcol(items, on, from) { return list(CX + 280, -150, items, on, from); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  function mem(kv, w) { return [{ f: w == null ? .5 : w, mat: 'purple' }, { f: kv, mat: 'yellow' }]; }

  // Step 1: prefill reads the whole prompt in one pass; decode writes one token per pass and reads every weight again
  function phases(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      pm: D.Connect(T1.prompt, T1.model, { id: 'pm', variant: 'solid' }),
      gm: D.Connect(T1.gpu, T1.model, { id: 'gm', variant: 'solid' }),
      mo: D.Connect(T1.model, T1.out, { id: 'mo', variant: at(1) ? 'solid' : 'dashed' })
    };
    var ents = D.Docs({ x: T1.prompt.x, y: T1.prompt.y, count: 3, highlight: now(0) }) +
      D.Gpu({ x: T1.gpu.x, y: T1.gpu.y, memory: mem(at(1) ? .25 : .18), highlight: now(1) }) +
      D.Model({ x: T1.model.x, y: T1.model.y, highlight: now(0) || now(2) }) +
      D.Brick({ x: T1.out.x, y: T1.out.y, n: 3, mat: 'green', label: 'reply', highlight: now(1), dim: !at(1) });
    var over = pill(T1.prompt, 'the prompt') + pill(T1.gpu, 'GPU memory: weights + KV cache') + pill(T1.model, 'the model');
    if (at(1)) over += enterG(now(1), P({ x: T1.out.x + 120, y: T1.out.y + 4, text: 'one token per pass', tone: 'mint' }));
    if (b < 2) {
      over += lcol([['prefill: the whole prompt, one pass', 'violet'], ['it fills the KV cache', 'sand']], now(0));
      if (now(1)) over += rcol([['decode: one token per pass', 'plain'], ['each pass reads every weight', 'danger']], true);
    } else {
      over += lcol([['prefill: one read, thousands of tokens', 'mint']], true) + rcol([['decode: one read, one token', 'danger']], true);
    }
    var m = mover();
    if (now(0)) { m.go('pm', 'p1', 'req'); m.go('pm', 'p2', 'req', { delay: 150 }); m.go('pm', 'p3', 'req', { delay: 300 }); m.go('pm', 'p4', 'req', { delay: 450 }); }
    if (now(1)) {
      m.go('gm', 'w1', 'mine'); m.go('mo', 't1', 'back', { delay: 1200 });
      m.go('gm', 'w2', 'mine', { delay: 2400 }); m.go('mo', 't2', 'back', { delay: 3600 });
    }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Prefill sends the whole prompt to the model in one pass and fills the KV cache in GPU memory. Decode then writes the reply one token per pass, and each pass reads every weight from GPU memory again. Prefill shares each read across thousands of tokens; decode spends it on one.' };
  }

  // Step 2: the chip could do 300 operations per byte, decode does about 1, so memory bandwidth sets the ceiling
  function ceiling(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      gm: D.Connect(T2.gpu, T2.model, { id: 'gm', variant: 'solid', busy: at(1) }),
      ms: D.Connect(T2.model, T2.sw, { id: 'ms', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Gpu({ x: T2.gpu.x, y: T2.gpu.y, memory: mem(.05, .45), highlight: now(0) || now(1) }) +
      D.Model({ x: T2.model.x, y: T2.model.y, mat: now(1) ? 'orange' : undefined, highlight: now(0) }) +
      D.Stopwatch({ x: T2.sw.x, y: T2.sw.y, value: .3, highlight: now(2), dim: !at(2) });
    var over = pill(T2.gpu, at(1) ? '8B in bf16: 16 GB per token' : 'memory: 3.35 TB/s', at(1) ? 'sand' : 'plain');
    over += P({ x: T2.model.x + 128, y: T2.model.y - 18, text: now(1) ? 'math units: waiting' : 'math: 1,000 trillion ops/s', tone: now(1) ? 'danger' : 'plain' });
    over += lcol([['the chip: about 300 operations per byte', 'violet']], now(0));
    if (at(1)) over += lcol([['decode: about 1 operation per byte', 'danger']], now(1), 1);
    if (at(2)) over += enterG(now(2), pill(T2.sw, 'one user: at most 210 tokens/s', 'mint') + rcol([['3.35 TB/s ÷ 16 GB ≈ 210', 'plain'], ['your Mac: the same rule', 'mint']], false));
    var m = mover();
    if (now(0)) { m.go('gm', 'w1', 'mine'); m.go('gm', 'w2', 'mine', { delay: 400 }); m.go('gm', 'w3', 'mine', { delay: 800 }); }
    if (now(2)) { m.go('gm', 'w4', 'mine'); m.go('ms', 't1', 'back', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An H100 reads 3.35 TB per second from memory and does about 1,000 trillion operations per second, about 300 per byte. Decode does about 1 operation per byte, so the math units wait. An 8B model in bf16 reads 16 GB per token, so one user gets at most about 210 tokens per second.' };
  }

  // Step 3: TTFT is the queue plus prefill, TPOT the gap between tokens; goodput counts requests that meet both
  function numbers(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      cm: D.Connect(T3.cust, T3.model, { id: 'cm', variant: 'solid' }),
      mf: D.Connect(T3.model, T3.ttft, { id: 'mf', variant: 'solid' }),
      mp: D.Connect(T3.model, T3.tpot, { id: 'mp', variant: at(1) ? 'solid' : 'dashed' }),
      fg: D.Connect(T3.ttft, T3.gp, { id: 'fg', variant: at(2) ? 'solid' : 'dashed' }),
      pg: D.Connect(T3.tpot, T3.gp, { id: 'pg', variant: at(2) ? 'solid' : 'dashed' })
    };
    var ents = D.Person({ x: T3.cust.x, y: T3.cust.y, role: 'customer', face: 'right', hold: 'phone' }) +
      D.Model({ x: T3.model.x, y: T3.model.y }) +
      D.Stopwatch({ x: T3.ttft.x, y: T3.ttft.y, value: .35, highlight: now(0) }) +
      D.Stopwatch({ x: T3.tpot.x, y: T3.tpot.y, value: .08, highlight: now(1), dim: !at(1) }) +
      D.Gauge({ x: T3.gp.x, y: T3.gp.y, value: .4, highlight: now(2), dim: !at(2) });
    var over = pill(T3.cust, 'customer') + pill(T3.model, 'the model');
    over += S({ x: -302, y: -104, text: 'Why was I charged twice?', from: 'person', tail: 'br' });
    over += P({ x: T3.ttft.x, y: T3.ttft.y - 42, text: 'TTFT: queue + prefill', tone: now(0) ? 'violet' : 'plain' });
    if (at(1)) over += enterG(now(1), pill(T3.tpot, 'TPOT: the gap between tokens', now(1) ? 'violet' : 'plain'));
    if (at(2)) over += enterG(now(2), P({ x: T3.gp.x + 92, y: T3.gp.y + 52, text: 'goodput: met both targets', tone: 'mint' }) +
      lcol([['a late answer is wasted work', 'danger']], false) + rcol([['cost: GPU price ÷ good tokens', 'plain']], false));
    var m = mover();
    if (now(0)) { m.go('cm', 'q1', 'req'); m.go('mf', 'f1', 'back', { delay: 1200 }); }
    if (now(1)) { m.go('mp', 'a1', 'back'); m.go('mp', 'a2', 'back', { delay: 600 }); m.go('mp', 'a3', 'back', { delay: 1200 }); }
    if (now(2)) { m.go('fg', 'g1', 'back'); m.go('pg', 'g2', 'back', { delay: 300 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A customer sends a question. One stopwatch times the first token: the wait in the queue plus prefill. A second stopwatch times the gap between later tokens. A gauge counts goodput: only the requests that meet both targets.' };
  }

  // Step 4: a 4-bit model reads a quarter of the bytes; a cheap draft writes five tokens, the big model checks all five
  function cheaper(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      gb: D.Connect(T4.gpu, T4.big, { id: 'gb', variant: 'solid' }),
      db: D.Connect(T4.draft, T4.big, { id: 'db', variant: at(1) ? 'solid' : 'dashed' }),
      bc: D.Connect(T4.big, T4.chk, { id: 'bc', variant: at(1) ? 'solid' : 'dashed' })
    };
    var rows = ['your', 'bill', 'is', 'due', 'Friday'].map(function (w, i) { return { label: w, mark: at(2) ? (i < 4 ? 'ok' : 'bad') : undefined }; });
    var ents = D.Gpu({ x: T4.gpu.x, y: T4.gpu.y, memory: [{ f: .2, mat: 'purple' }, { f: .1, mat: 'yellow' }], highlight: now(0) }) +
      D.Model({ x: T4.draft.x, y: T4.draft.y, mat: 'orange', highlight: now(1), dim: !at(1) }) +
      D.Model({ x: T4.big.x, y: T4.big.y, highlight: now(1) }) +
      D.Form({ x: T4.chk.x, y: T4.chk.y, title: 'check', rows: rows, highlight: now(2), dim: !at(1) });
    var over = pill(T4.gpu, '4-bit weights: about 4 GB', 'mint') + P({ x: T4.big.x + 108, y: T4.big.y - 20, text: 'the big model', tone: 'plain' });
    over += lcol([['bf16: 16 GB read per token', 'danger'], ['4-bit: a quarter of the bytes', 'mint']], now(0)) + rcol([['or distill, or prune', 'plain']], now(0));
    if (at(1)) over += enterG(now(1), P({ x: T4.draft.x - 92, y: T4.draft.y + 6, text: 'cheap draft', tone: 'sand' }) +
      S({ x: -56, y: -110, text: 'your bill is due Friday', from: 'none', tail: 'bl' }));
    if (at(2)) over += enterG(now(2), P({ x: T4.chk.x + 104, y: T4.chk.y + 40, text: 'its own token: Monday', tone: 'mint' }) +
      rcol([['one pass: 5 tokens', 'mint']], false, 1));
    var m = mover();
    if (now(1)) { ['d1', 'd2', 'd3', 'd4', 'd5'].forEach(function (id, i) { m.go('db', id, 'msg', { delay: i * 220 }); }); }
    if (now(2)) { m.go('gb', 'w1', 'mine'); m.go('bc', 'c1', 'back', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Weights in 4 bits read a quarter of the bytes of bf16. A cheap draft model writes five tokens: your bill is due Friday. The big model checks all five in one pass, keeps four and writes its own token, Monday: five tokens for one pass.' };
  }

  // Step 5: static batching waits for the longest reply; continuous batching fills each free slot after every step
  function batching(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      qb: D.Connect(T5.queue, T5.batch, { id: 'qb', variant: 'solid' }),
      bm: D.Connect(T5.batch, T5.model, { id: 'bm', variant: 'solid', heads: 'both' }),
      gm: D.Connect(T5.gpu, T5.model, { id: 'gm', variant: 'solid' })
    };
    var ents = D.Conveyor({ x: T5.queue.x, y: T5.queue.y, cells: 6, axis: 'U', items: b === 0 ? ['orange', 'orange', 'orange'] : ['orange'], highlight: now(1) }) +
      D.Table({ x: T5.batch.x, y: T5.batch.y, rows: 4, cols: 5, header: false, hl: b === 0 ? [0] : [0, 1, 2, 3], status: b === 0 ? ['', 'ok', 'ok', 'ok'] : null, highlight: now(0) || now(1) }) +
      D.Model({ x: T5.model.x, y: T5.model.y, highlight: now(2) }) +
      D.Gpu({ x: T5.gpu.x, y: T5.gpu.y, memory: mem(.25, .45), highlight: now(2) });
    var over = P({ x: T5.queue.x - 28, y: T5.queue.y - 40, text: b === 0 ? 'waiting users' : 'joined at once', tone: b === 0 ? 'danger' : 'mint' }) + pill(T5.batch, 'the batch: 4 slots') +
      P({ x: T5.model.x + 96, y: T5.model.y - 22, text: 'the model', tone: 'plain' }) + pill(T5.gpu, 'weights: one read per step');
    if (now(0)) over += lcol([['static: the group waits for the longest', 'danger']], true) + rcol([['3 finished slots sit idle', 'danger']], true);
    if (now(1)) over += lcol([['continuous: leave and join every step', 'mint']], true) + rcol([['no slot sits idle', 'mint']], true);
    if (now(2)) over += lcol([['one read of the weights', 'violet']], true) + rcol([['serves all 4 users in the step', 'mint'], ['tokens per second grows with the batch', 'mint']], true);
    var m = mover();
    if (now(1)) { m.go('qb', 'q1', 'req'); m.go('qb', 'q2', 'req', { delay: 500 }); }
    if (now(2)) { m.go('gm', 'w1', 'mine'); ['t1', 't2', 't3', 't4'].forEach(function (id, i) { m.go('bm', id, 'back', { delay: 1200 + i * 200, back: true }); }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Users wait on a belt for a slot in the batch. With static batching, three finished slots sit idle until the longest reply ends. With continuous batching, a waiting user takes each free slot at once. One read of the weights from GPU memory serves every user in the step.' };
  }

  // Step 6: ramp from 1 user to 32; tokens per second stops rising at 8 users, p95 TTFT jumps, goodput falls
  function knee(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      es: D.Connect(T6.eng, T6.srv, { id: 'es', variant: 'solid', busy: at(1) }),
      sw: D.Connect(T6.srv, T6.sw, { id: 'sw', variant: 'solid' })
    };
    var good = at(2);
    var bars = RUN.map(function (r) {
      return good ? { label: r[0], p: r[2] / 3, t: r[2].toFixed(2) } : { label: r[0], p: r[1] / 200, t: String(r[1]) };
    });
    var ents = D.Person({ x: T6.eng.x, y: T6.eng.y, role: 'engineer', face: 'right' }) +
      D.Model({ x: T6.srv.x, y: T6.srv.y }) +
      D.Stopwatch({ x: T6.sw.x, y: T6.sw.y, value: at(1) ? .85 : .1, highlight: now(1) }) +
      D.Odds({ x: T6.chart.x, y: T6.chart.y, gap: 2, max: 72, bars: bars, pct: true, kept: at(1) ? 6 : 4, pick: at(1) ? 3 : null, mat: good ? 'purple' : 'blue', highlight: now(0) || now(2) });
    var over = pill(T6.eng, 'load test: 1 to 32 users') + P({ x: T6.srv.x + 120, y: T6.srv.y - 18, text: 'pretend server: 8 slots', tone: 'plain' });
    over += pill(T6.sw, at(1) ? 'p95 TTFT: 3.05 s' : 'p95 TTFT: 0.24 s', at(1) ? 'danger' : 'mint');
    over += P({ x: T6.chart.x + 6, y: T6.chart.y + 76, text: good ? 'goodput: good requests/s, by users' : 'tokens per second, by users', tone: good ? 'violet' : 'plain' });
    if (at(1)) over += enterG(now(1), lcol([['the knee: 8 users, the 8 slots', 'mint']], false));
    if (at(2)) over += rcol([['past the knee, users only wait', 'danger'], ['plan to run below the knee', 'mint']], true);
    var m = mover();
    if (now(0)) { m.go('es', 'u1', 'req'); m.go('es', 'u2', 'req', { delay: 400 }); m.go('sw', 'r1', 'back', { delay: 1200 }); }
    if (now(1)) { ['u3', 'u4', 'u5'].forEach(function (id, i) { m.go('es', id, 'req', { delay: i * 300 }); }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A load test ramps a pretend server with 8 slots from 1 user to 32. Tokens per second climbs from 32 to 181 up to 8 users, then stays flat, and p95 TTFT jumps from 0.24 to 3.05 seconds. The knee is 8 users; past it, goodput falls.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [phases, ceiling, numbers, cheaper, batching, knee][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var gpu = s === 0 ? [['Reading the prompt', 'good'], ['1 token per pass', 'warn'], ['Waiting on memory', 'warn']][b]
      : s === 1 ? [['Streaming weights', 'warn'], ['Math units wait', 'bad'], ['Capped by memory', 'warn']][b]
      : s === 2 ? ['Serving one customer', 'good']
      : s === 3 ? [['Reading 4 GB a step', 'good'], ['Checking 5 drafts', 'good'], ['5 tokens, 1 pass', 'good']][b]
      : s === 4 ? [['1 of 4 slots busy', 'bad'], ['4 of 4 slots busy', 'good'], ['1 read, 4 users', 'good']][b]
      : [['Batch filling up', 'good'], ['Batch full, queue grows', 'bad'], ['Batch full, queue grows', 'bad']][b];
    var speed = s === 0 ? ['Not measured yet', 'warn']
      : s === 1 ? (b === 2 ? ['At most 210 tokens/s', 'good'] : ['Not measured yet', 'warn'])
      : s === 2 ? [['TTFT: queue + prefill', 'good'], ['TPOT: token gaps', 'good'], ['Both targets met', 'good']][b]
      : s === 3 ? ['Fewer bytes, fewer steps', 'good']
      : s === 4 ? ['Each step a bit slower', 'warn']
      : [['p95 TTFT 0.24 s', 'good'], ['p95 TTFT 3.05 s', 'bad'], ['p95 TTFT 3.05 s', 'bad']][b];
    var cost = s < 2 ? ['Set by tokens per hour', 'warn']
      : s === 2 ? (b === 2 ? ['Priced on goodput', 'good'] : ['Not priced yet', 'warn'])
      : s === 3 ? ['Cheaper per token', 'good']
      : s === 4 ? (b === 0 ? ['Idle slots cost money', 'bad'] : ['Cheaper with a batch', 'good'])
      : (b === 2 ? ['Cheapest below the knee', 'good'] : ['Not priced yet', 'warn']);
    return [['What is the GPU doing?', gpu[0], gpu[1]], ['How fast for one user?', speed[0], speed[1]], ['What does a token cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d8', title: 'Inference optimization', level: 'Intermediate',
    legend: [['prompt or user', '#f3b47f'], ['weights read', '#b79ce6'], ['token out', '#9fd28f'], ['draft token', '#efb041', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.838, "beats": [{"t": 0.5, "d": 7.209, "text": "A request runs in two phases. Prefill reads the whole prompt in one pass, and it fills the KV cache."}, {"t": 8.459, "d": 7.131, "text": "Decode writes the reply one token per pass. Each pass reads every weight from GPU memory again."}, {"t": 16.34, "d": 6.198, "text": "Prefill shares each read across thousands of prompt tokens. Decode reads every weight for a single token."}], "rule": ["insight", "Key idea", "Prefill is compute-bound. Decode is bound by memory bandwidth."]}, {"dur": 30.395, "beats": [{"t": 0.5, "d": 10.249, "text": "An H100 does about 1,000 trillion operations per second and reads 3.35 TB per second: about 300 operations per byte."}, {"t": 11.499, "d": 9.196, "text": "Decode does about 1 operation per byte, so the math units wait. An 8B model in bf16 reads 16 GB per token."}, {"t": 21.445, "d": 7.65, "text": "So one user gets at most 3.35 TB/s over 16 GB: about 210 tokens per second. Your Mac follows the same rule."}], "rule": ["tip", "Tip", "Ceiling for one user = bandwidth ÷ bytes read per token."]}, {"dur": 22.971, "beats": [{"t": 0.5, "d": 5.685, "text": "TTFT is the wait in the queue plus prefill. A long prompt raises it."}, {"t": 6.935, "d": 6.394, "text": "TPOT is the gap between later tokens: the decode speed that one user feels."}, {"t": 14.079, "d": 7.592, "text": "Goodput counts only the requests that meet both targets. Price your tokens with goodput, because a late answer is wasted work."}], "rule": ["insight", "Key idea", "Price tokens with goodput: a late answer is wasted work."]}, {"dur": 27.621, "beats": [{"t": 0.5, "d": 10.131, "text": "Quantize, distill or prune: a smaller model reads fewer bytes per step. 4-bit weights read a quarter of the bytes of bf16."}, {"t": 11.381, "d": 6.777, "text": "A cheap draft writes five tokens: your bill is due Friday. The big model checks all five in one pass."}, {"t": 18.909, "d": 7.412, "text": "It keeps four draft tokens and adds its own Monday. One pass gives 5 tokens, because decode waits on memory anyway."}], "rule": ["tip", "Tip", "Decode waits on memory: to make it faster, read fewer bytes per step or take fewer steps."]}, {"dur": 22.726, "beats": [{"t": 0.5, "d": 6.42, "text": "Static batching runs a fixed group until the longest reply ends. Short replies wait in their slots."}, {"t": 7.67, "d": 7.442, "text": "Continuous batching lets finished requests leave after every step. Waiting requests join at once."}, {"t": 15.862, "d": 5.564, "text": "One read of the weights serves every user in the batch, so tokens per second grows with the batch."}], "rule": ["insight", "Key idea", "Continuous batching: requests join and leave after every step."]}, {"dur": 26.347, "beats": [{"t": 0.5, "d": 8.433, "text": "Ramp from 1 user to 32. Up to 8 users, tokens per second climbs from 32 to 181, and p95 TTFT stays near 0.2 s."}, {"t": 9.683, "d": 8.733, "text": "At 16 users, tokens per second stays flat, and p95 TTFT jumps to 3 s. So the knee sits at 8 users, the number of slots."}, {"t": 19.167, "d": 5.88, "text": "Past the knee, goodput falls, because the extra users only wait. Plan to run below the knee."}], "rule": ["next", "Next", "Lesson 101: KV cache blocks and FlashAttention by hand builds a KV cache from blocks, and does FlashAttention by hand."]}]} };
  window.LESSON_STAGE = keep;
})();
