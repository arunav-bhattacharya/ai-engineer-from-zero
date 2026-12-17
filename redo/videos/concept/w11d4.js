/* The concept video of w11d4 (LoRA, intuition): one beat of the story as an isometric scene.
   The same five floors as the lesson stage (redo/site/scenes/w11d4.js), chosen by the step key `lay`:
   tray     the model -(V)-> a memory tray (the share of memory that the GPU gets, one cell = 1 GB, cap 27)
   patch    the input x -> the frozen W -> the output y, and x -> A -> B -> y (A and B appear with `thin`)
   rank     the task card -> the adapter (a brick, one stud per rank) -> a loss gauge
   serve    adapters (bricks) -> one base model; the base -> a merged model; an adapter -> another base (cut)
   settings the settings card -> the LoRA run -> a gauge of the validation loss
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck). Step keys: lay, cells, cap pills,
   modelName, watch, thin, r, dirs, loss, extra (serve: merged, b, c, other), rows, runMat. A key {by: [...]} has one
   value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var T1 = { model: G.model(-238, 63), tray: G.budget(0, -56, 27) };
  var T2 = { x: G.brick(-168, 0, 2), w: G.table(56, -112, 5, 5), a: G.table(0, 84, 1, 5), b: G.table(112, 28, 5, 1), y: G.brick(224, -28, 2) };
  var T3 = { task: G.form(-168, -42), ad: G.brick(0, 42, 4), gauge: G.gauge(196, -56) };
  var T4 = { base: G.model(28, 0), a: G.brick(-112, -70, 3), b: G.brick(-112, 70, 3), c: G.brick(168, -70, 3), merged: G.model(168, 70), other: G.model(308, 0) };
  var T6 = { form: G.form(-112, 28), model: G.model(28, -42), gauge: G.gauge(168, 28) };
  var SLOT = { l1: [-264, -150], l2: [-264, -120], l3: [-264, -90], r1: [300, -150], r2: [300, -120], r3: [300, -90],
    d1: [300, 25], d2: [300, 55], s1: [-264, -122], s2: [-264, -92], s3: [-264, -62], t1: [300, -122], t2: [300, -92], t3: [300, -62] };
  window.CONCEPT_VIEWBOX = [-422, -190, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var L = {}, ents = '', over = '', lay = v('lay');
    var link = function (id, a, b, on) { if (on === false) return; L[id] = D.Connect(a, b, { id: id, variant: on === 'cut' ? 'cut' : (hot[id] || on === 'solid' ? 'solid' : 'dashed') }); };
    var pill = function (o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); };
    if (lay === 'tray') {
      link('mt', T1.model, T1.tray, 'solid');
      ents = D.Model({ x: T1.model.x, y: T1.model.y, mat: 'blue', highlight: hi.model }) +
        D.Budget({ x: T1.tray.x, y: T1.tray.y, cap: 27, parts: v('cells'), highlight: hi.tray }) +
        (v('watch') ? D.Stopwatch({ x: -280, y: -42, highlight: hi.watch }) : '');
      over = pill(T1.model, v('modelName') || '2B model', hi.model ? 'mint' : 'plain') + P({ x: -84, y: -120, text: 'the GPU share: about 27 GB', tone: 'plain' }) +
        (v('watch') ? P({ x: -280, y: 14, text: 'one 7B test', tone: 'plain' }) : '');
    } else if (lay === 'patch') {
      var th = v('thin');
      link('xw', T2.x, T2.w, 'solid'); link('wy', T2.w, T2.y, 'solid');
      link('xa', T2.x, T2.a, th ? 'solid' : 'dashed'); link('ab', T2.a, T2.b, th ? 'solid' : 'dashed'); link('by', T2.b, T2.y, th ? 'solid' : 'dashed');
      ents = D.Brick({ x: T2.x.x, y: T2.x.y, n: 2, mat: 'yellow', label: 'x' }) +
        D.Table({ x: T2.w.x, y: T2.w.y, rows: 5, cols: 5, header: false, highlight: hi.w }) +
        D.Table({ x: T2.a.x, y: T2.a.y, rows: 1, cols: 5, header: false, hl: hi.a ? [0] : null, highlight: th && hi.a, dim: !th }) +
        D.Table({ x: T2.b.x, y: T2.b.y, rows: 5, cols: 1, header: false, hl: hi.b ? [0, 1, 2, 3, 4] : null, highlight: th && hi.b, dim: !th }) +
        D.Brick({ x: T2.y.x, y: T2.y.y, n: 2, mat: 'green', label: 'y', highlight: hi.y });
      over = pill(T2.x, 'input x') + P({ x: T2.w.x, y: -170, text: 'W: frozen, 16.8 million numbers', tone: hi.w ? 'mint' : 'plain' }) +
        pill(T2.y, th ? 'output: W·x + B·A·x' : 'output: W·x', hi.y ? 'mint' : 'plain');
      if (th) over += pill(T2.a, 'A: 8 by 4,096', 'violet') + P({ x: T2.b.x + 70, y: T2.b.y + 52, text: 'B: 4,096 by 8', tone: 'violet' });
    } else if (lay === 'rank') {
      var r = v('r'), fit = v('dirs');
      link('ta', T3.task, T3.ad, 'solid'); link('ag', T3.ad, T3.gauge, 'solid');
      ents = D.Form({ x: T3.task.x, y: T3.task.y, title: 'task', rows: [{ label: 'dir 1', mark: 'ok' }, { label: 'dir 2', mark: fit >= 2 ? 'ok' : 'bad' }], highlight: hi.task }) +
        D.Brick({ x: T3.ad.x, y: T3.ad.y, n: r, mat: fit >= 2 ? 'green' : 'orange', label: 'rank ' + r, highlight: hi.ad }) +
        D.Gauge({ x: T3.gauge.x, y: T3.gauge.y, value: v('loss'), highlight: hi.gauge });
      over = pill(T3.task, 'the task: 2 directions') + pill(T3.ad, 'the adapter: rank ' + r, fit >= 2 ? 'mint' : 'sand') +
        pill(T3.gauge, fit >= 2 ? 'loss: zero' : 'loss: stops near half', fit >= 2 ? 'mint' : 'danger');
    } else if (lay === 'serve') {
      var ex = v('extra') || {};
      link('a', T4.a, T4.base, 'solid');
      link('b', T4.b, T4.base, ex.b ? 'solid' : false); link('c', T4.c, T4.base, ex.c ? 'solid' : false);
      link('m', T4.base, T4.merged, ex.merged ? 'solid' : false); link('o', T4.c, T4.other, ex.other ? 'cut' : false);
      ents = D.Brick({ x: T4.a.x, y: T4.a.y, n: 3, mat: 'green', label: 'intents', highlight: hi.a }) +
        (ex.c ? D.Brick({ x: T4.c.x, y: T4.c.y, n: 3, mat: 'purple', label: 'tone', highlight: hi.c }) : '') +
        D.Model({ x: T4.base.x, y: T4.base.y, mat: 'blue', highlight: hi.base }) +
        (ex.b ? D.Brick({ x: T4.b.x, y: T4.b.y, n: 3, mat: 'purple', label: 'receipts', highlight: hi.b }) : '') +
        (ex.merged ? D.Model({ x: T4.merged.x, y: T4.merged.y, mat: 'green', highlight: hi.merged }) : '') +
        (ex.other ? D.Model({ x: T4.other.x, y: T4.other.y, mat: 'orange', highlight: hi.other }) : '');
      over = pill(T4.base, 'one base model, frozen', hi.base ? 'mint' : 'plain', 14) + pill(T4.a, 'adapter: intents', hi.a ? 'mint' : 'plain');
      if (ex.b) over += pill(T4.b, 'adapter: receipts');
      if (ex.c) over += pill(T4.c, 'adapter: tone');
      if (ex.merged) over += pill(T4.merged, 'merged model', hi.merged ? 'violet' : 'plain');
      if (ex.other) over += pill(T4.other, 'another base', 'danger');
    } else {
      var rows = v('rows');
      link('fm', T6.form, T6.model, 'solid'); link('mg', T6.model, T6.gauge, 'solid');
      ents = D.Form({ x: T6.form.x, y: T6.form.y, title: 'settings', rows: rows.map(function (rw) { return { label: rw[0], mark: rw[1] }; }), highlight: hi.form }) +
        D.Model({ x: T6.model.x, y: T6.model.y, mat: v('runMat') || 'blue', highlight: hi.model }) +
        D.Gauge({ x: T6.gauge.x, y: T6.gauge.y, value: v('loss'), highlight: hi.gauge });
      over = pill(T6.form, 'the settings') + pill(T6.model, 'LoRA run') + pill(T6.gauge, 'validation loss', hi.gauge ? 'mint' : 'plain');
    }
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'LoRA on an isometric floor: a memory tray for training, a frozen weight grid with two thin matrices beside it, an adapter brick whose studs show the rank, adapters on one base model, and a settings card that feeds a training run.' };
  };
})();
