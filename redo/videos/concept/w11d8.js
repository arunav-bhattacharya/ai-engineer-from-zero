/* The concept video of w11d8 (Inference optimization): one beat of the story as an isometric scene.
   The same floors as the lesson stage (redo/site/scenes/w11d8.js), chosen by the step key `lay`:
   phases   the prompt -> the model <- GPU memory; the model -> the reply (a brick)
   ceiling  GPU memory -> the model -> a stopwatch
   numbers  the customer -> the model; the model -> TTFT and TPOT; both -> the goodput gauge
   draft    GPU memory -> the big model <- the cheap draft; the big model -> the check (a form)
   batch    the queue (a belt) -> the batch (a table) <-> the model <- GPU memory
   knee     the load test (engineer) -> the pretend server -> p95 TTFT; a bar chart per level of users
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck). Step keys: lay, mem (kv, w), q (4-bit
   memory), draftOn, check (form rows), slots ('static' or 'cont'), queue, sw (stopwatch value), ttft, tpot, good,
   chart ('tok' or 'good'), pick, outOn, swText. A key {by: [...]} has one value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { prompt: G.docs(-112, -42), model: G.model(0, 14), gpu: G.gpu(-112, 70), out: G.brick(112, -42, 3) };
  var T2 = { gpu: G.gpu(-112, 70), model: G.model(0, 14), sw: G.stopwatch(112, 70) };
  var T3 = { cust: G.person(-224, -28), model: G.model(-112, 28), ttft: G.stopwatch(0, -28), tpot: G.stopwatch(0, 84), gp: G.gauge(112, 28) };
  var T4 = { gpu: G.gpu(-112, 70), big: G.model(0, 14), draft: G.model(-112, -42), chk: G.form(112, 70) };
  var T5 = { queue: G.conveyor(-224, 0, 6, 'U'), batch: G.table(-112, 56, 4, 5), model: G.model(0, 0), gpu: G.gpu(112, 56) };
  var T6 = { eng: G.person(-252, 14), srv: G.model(-140, -42), sw: G.stopwatch(-28, 14), chart: G.odds(140, 42, 6, 2) };
  // one run of w11/bench_stream.py against w11/fake_server.py (8 slots) on the test Mac: users, tokens per second, good requests per second
  var RUN = [['1', 37, 0.58], ['2', 69, 1.08], ['4', 123, 1.92], ['8', 196, 3.07], ['16', 198, 0.52], ['32', 197, 0.32]];
  var SLOT = {};
  [1, 2, 3, 4].forEach(function (i) { SLOT['l' + i] = [-280, -150 + (i - 1) * 30]; SLOT['r' + i] = [280, -150 + (i - 1) * 30]; });
  var SAY_AT = { cust: [-302, -104], nina: [-302, -104] };
  window.CONCEPT_VIEWBOX = [-440, -190, 880, 365];
  function mem(kv, w) { return [{ f: w == null ? .5 : w, mat: 'purple' }, { f: kv, mat: 'yellow' }]; }
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var L = {}, ents = '', over = '', lay = v('lay');
    var link = function (id, a, b, on, o) { if (on === false) return; L[id] = D.Connect(a, b, Object.assign({ id: id, variant: hot[id] || on === 'solid' ? 'solid' : 'dashed' }, o || {})); };
    var pill = function (o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); };
    var tn = function (k) { return hi[k] ? 'mint' : 'plain'; };
    if (lay === 'phases') {
      var outOn = v('outOn');
      link('pm', T1.prompt, T1.model, 'solid'); link('gm', T1.gpu, T1.model, 'solid'); link('mo', T1.model, T1.out, outOn ? 'solid' : 'dashed');
      ents = D.Docs({ x: T1.prompt.x, y: T1.prompt.y, count: 3, highlight: hi.prompt }) +
        D.Gpu({ x: T1.gpu.x, y: T1.gpu.y, memory: mem(.18), highlight: hi.gpu }) +
        D.Model({ x: T1.model.x, y: T1.model.y, highlight: hi.model }) +
        D.Brick({ x: T1.out.x, y: T1.out.y, n: 3, mat: 'green', label: 'reply', highlight: hi.out, dim: !outOn });
      over = pill(T1.prompt, 'the prompt', tn('prompt')) + pill(T1.gpu, 'GPU memory: the weights', tn('gpu')) +
        P({ x: T1.model.x + 96, y: T1.model.y + 4, text: v('modelName') || 'support model, 8B', tone: tn('model') }) + pill(T1.out, 'the reply', tn('out'));
    } else if (lay === 'ceiling') {
      link('gm', T2.gpu, T2.model, 'solid', { busy: !!v('busy') }); link('ms', T2.model, T2.sw, 'solid');
      ents = D.Gpu({ x: T2.gpu.x, y: T2.gpu.y, memory: mem(.05, .45), highlight: hi.gpu }) +
        D.Model({ x: T2.model.x, y: T2.model.y, mat: v('busy') ? 'orange' : undefined, highlight: hi.model }) +
        D.Stopwatch({ x: T2.sw.x, y: T2.sw.y, value: .3, highlight: hi.sw });
      over = pill(T2.gpu, 'GPU memory: 16 GB of weights', tn('gpu')) + P({ x: T2.model.x + 96, y: T2.model.y - 20, text: 'math units: mostly idle', tone: hi.model ? 'sand' : 'plain' }) +
        pill(T2.sw, 'one user: tokens per second', tn('sw'));
    } else if (lay === 'numbers') {
      var tp = v('tpot'), gd = v('good');
      link('cm', T3.cust, T3.model, 'solid'); link('mf', T3.model, T3.ttft, 'solid'); link('mp', T3.model, T3.tpot, tp ? 'solid' : 'dashed');
      link('fg', T3.ttft, T3.gp, gd ? 'solid' : 'dashed'); link('pg', T3.tpot, T3.gp, gd ? 'solid' : 'dashed');
      ents = D.Person({ x: T3.cust.x, y: T3.cust.y, role: 'customer', face: 'right', hold: 'phone', highlight: hi.cust }) +
        D.Model({ x: T3.model.x, y: T3.model.y }) +
        D.Stopwatch({ x: T3.ttft.x, y: T3.ttft.y, value: .35, highlight: hi.ttft }) +
        D.Stopwatch({ x: T3.tpot.x, y: T3.tpot.y, value: .08, highlight: hi.tpot, dim: !tp }) +
        D.Gauge({ x: T3.gp.x, y: T3.gp.y, value: .4, highlight: hi.gp, dim: !gd });
      over = pill(T3.cust, 'customer', tn('cust')) + pill(T3.model, 'the model') +
        P({ x: T3.ttft.x, y: T3.ttft.y - 42, text: 'TTFT: queue + prefill', tone: hi.ttft ? 'violet' : 'plain' });
      if (tp) over += pill(T3.tpot, 'TPOT: the gap between tokens', hi.tpot ? 'violet' : 'plain');
      if (gd) over += P({ x: T3.gp.x + 92, y: T3.gp.y + 52, text: 'goodput: met both targets', tone: hi.gp ? 'mint' : 'plain' });
    } else if (lay === 'draft') {
      var dr = v('draftOn'), rows = v('check');
      link('gb', T4.gpu, T4.big, 'solid'); link('db', T4.draft, T4.big, dr ? 'solid' : false); link('bc', T4.big, T4.chk, rows ? 'solid' : false);
      ents = D.Gpu({ x: T4.gpu.x, y: T4.gpu.y, memory: v('q') ? [{ f: .12, mat: 'purple' }, { f: .1, mat: 'yellow' }] : mem(.1, .45), highlight: hi.gpu }) +
        (dr ? D.Model({ x: T4.draft.x, y: T4.draft.y, mat: 'orange', highlight: hi.draft }) : '') +
        D.Model({ x: T4.big.x, y: T4.big.y, highlight: hi.big }) +
        (rows ? D.Form({ x: T4.chk.x, y: T4.chk.y, title: 'check', rows: rows.map(function (r) { return { label: r[0], mark: r[1] }; }), highlight: hi.chk }) : '');
      over = pill(T4.gpu, v('q') ? 'weights in 4-bit: a quarter' : 'weights in bf16', tn('gpu')) + P({ x: T4.big.x + 96, y: T4.big.y + 4, text: 'the big model', tone: tn('big') });
      if (dr) over += P({ x: T4.draft.x - 96, y: T4.draft.y + 4, text: 'cheap draft', tone: hi.draft ? 'sand' : 'plain' });
      if (rows) over += pill(T4.chk, 'one pass checks all', tn('chk'));
    } else if (lay === 'batch') {
      var stc = v('slots') === 'static';
      link('qb', T5.queue, T5.batch, 'solid'); link('bm', T5.batch, T5.model, 'solid', { heads: 'both' }); link('gm', T5.gpu, T5.model, 'solid');
      ents = D.Conveyor({ x: T5.queue.x, y: T5.queue.y, cells: 6, axis: 'U', items: stc ? ['orange', 'orange', 'orange'] : ['orange'], highlight: hi.queue }) +
        D.Table({ x: T5.batch.x, y: T5.batch.y, rows: 4, cols: 5, header: false, hl: stc ? [0] : [0, 1, 2, 3], status: stc ? ['', 'ok', 'ok', 'ok'] : null, highlight: hi.batch }) +
        D.Model({ x: T5.model.x, y: T5.model.y, highlight: hi.model }) +
        D.Gpu({ x: T5.gpu.x, y: T5.gpu.y, memory: mem(.25, .45), highlight: hi.gpu });
      over = P({ x: T5.queue.x - 28, y: T5.queue.y - 40, text: stc ? 'waiting users' : 'joined at once', tone: stc ? 'danger' : 'mint' }) + pill(T5.batch, 'the batch: 4 slots', tn('batch')) +
        P({ x: T5.model.x + 96, y: T5.model.y - 22, text: 'the model', tone: tn('model') }) + pill(T5.gpu, 'weights: one read per step', tn('gpu'));
    } else {
      var good = v('chart') === 'good', pick = v('pick');
      link('es', T6.eng, T6.srv, 'solid', { busy: !!pick }); link('sw', T6.srv, T6.sw, 'solid');
      var bars = RUN.map(function (r) { return good ? { label: r[0], p: r[2] / 3.2, t: r[2].toFixed(2) } : { label: r[0], p: r[1] / 210, t: String(r[1]) }; });
      ents = D.Person({ x: T6.eng.x, y: T6.eng.y, role: 'engineer', face: 'right', highlight: hi.eng }) +
        D.Model({ x: T6.srv.x, y: T6.srv.y }) +
        D.Stopwatch({ x: T6.sw.x, y: T6.sw.y, value: pick ? .85 : .1, highlight: hi.sw }) +
        D.Odds({ x: T6.chart.x, y: T6.chart.y, gap: 2, max: 72, bars: bars, pct: true, kept: pick ? 6 : 4, pick: pick ? 3 : null, mat: good ? 'purple' : 'blue', highlight: hi.chart });
      over = pill(T6.eng, 'Nina: 1 to 32 users', tn('eng')) + P({ x: T6.srv.x + 120, y: T6.srv.y - 18, text: 'pretend server: 8 slots', tone: 'plain' }) +
        pill(T6.sw, v('swText'), pick ? 'danger' : 'mint') +
        P({ x: T6.chart.x + 6, y: T6.chart.y + 76, text: good ? 'goodput: good requests/s, by users' : 'tokens per second, by users', tone: good ? 'violet' : 'plain' });
    }
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, t = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: t }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]];
      over += S({ x: at2[0], y: at2[1], text: bb[2], from: 'person', tail: 'br', max: 150, enter: st.bubbleNew });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Serving a model on an isometric floor: a prompt, GPU memory and the model; stopwatches for the first token and the gap between tokens; a cheap draft model; a belt of waiting users and a batch table; and a load test with a bar chart per level of users.' };
  };
})();
