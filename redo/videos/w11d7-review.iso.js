/* House 3D frames for "Fine-tune it, or not?" (w11d7-review).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The support bot: a customer -V-> your app -U-> the model, with a prompt form -U-> the app and a table of rows on U
   from the model. The analogy: a trainer -U-> a new hire -V-> the fee handbook on a shelf, a customer -V-> the hire.
   Numbers: Llama 3.1 8B in bf16 = 16 GB of weights; 2 × 32 × 8 × 128 × 2 = 131,072 bytes of KV cache per token,
   × 131,072 tokens = 16 GiB for one user (w11/kv_calc.py). OpenAI stops all new fine-tuning jobs in December 2026. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Train the fees?', analogy: 'A new hire', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape, gap) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 220 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // B: the support bot: customer -V-> app -U-> model; prompt form -U-> app; a table of rows on U from the model;
  //    the fee handbook on a shelf -V-> app (moral)
  var B = { cust: G.person(-308, 56), app: G.app(-196, 0), model: G.model(-84, 56), form: G.form(-308, -56),
    tbl: G.table(28, 112, 4, 3), shelf: G.shelf(-84, -56) };
  // A: the new hire at the support desk
  var A = { trainer: G.person(-280, -28), hire: G.person(-168, 28), shelf: G.shelf(-56, -28), cust: G.person(-280, 84),
    contractor: G.person(-28, 98), extra: [G.person(-336, 140), G.person(-224, 140)] };
  // R: a user -V-> the model -U-> the GPU; a second user -V-> the GPU
  var R = { user: G.person(-336, 56), model: G.model(-224, 0), gpu: G.gpu(-112, 56), user2: G.person(-224, 112) };
  // N: the handbook -V-> app -U-> model; labeled rows -V-> model; model -U-> GPU
  var N = { shelf: G.shelf(-280, 28), app: G.app(-168, -28), model: G.model(-56, 28), tbl: G.table(-168, 84, 4, 3), gpu: G.gpu(56, 84) };

  function bot(lt, o) {  // the support bot of the ask, familiar, break and moral scenes
    o = o || {};
    var L = {
      ca: D.Connect(B.cust, B.app, { heads: 'both', variant: 'solid' }),
      am: D.Connect(B.app, B.model, { heads: 'both', variant: 'solid' }),
      fa: o.form ? D.Connect(B.form, B.app, { variant: 'solid' }) : null,
      mt: o.tbl === 'score' ? D.Connect(B.model, B.tbl, { variant: 'solid' }) : null,
      tm: o.tbl === 'train' ? D.Connect(B.tbl, B.model, { variant: 'solid' }) : null,
      sa: o.shelf ? D.Connect(B.shelf, B.app, { variant: 'solid' }) : null
    };
    var ents = D.Person({ x: B.cust.x, y: B.cust.y, role: 'customer', face: 'right', hold: 'phone', highlight: o.hiC }) +
      (o.form ? fade(D.Form({ x: B.form.x, y: B.form.y, title: 'prompt', rows: [{ label: 'rules' }, { label: 'ex 1' }, { label: 'ex 2' }], highlight: o.hiF }), o.fa == null ? 1 : o.fa) : '') +
      (o.shelf ? fade(D.Shelf({ x: B.shelf.x, y: B.shelf.y, highlight: o.hiS }), o.sa == null ? 1 : o.sa) : '') +
      D.App({ x: B.app.x, y: B.app.y, highlight: o.hiA }) +
      D.Model({ x: B.model.x, y: B.model.y, mat: o.mat, highlight: o.hiM }) +
      (o.tbl ? fade(D.Table({ x: B.tbl.x, y: B.tbl.y, rows: 4, cols: 3, status: o.status, hl: o.hl, highlight: o.hiT }), o.ta == null ? 1 : o.ta) : '');
    var over = name(B.cust, 'customer') + name(B.app, 'support bot') + name(B.model, o.mname || 'the model');
    if (o.form) over += fade(P({ x: B.form.x, y: B.form.y - 36, text: 'instructions + examples', tone: 'plain' }), o.fa == null ? 1 : o.fa);
    if (o.tbl) over += fade(name(B.tbl, o.tname), o.ta == null ? 1 : o.ta);
    if (o.shelf) over += fade(P({ x: B.shelf.x + 90, y: B.shelf.y + 4, text: 'the fee handbook', tone: 'sand' }), o.sa == null ? 1 : o.sa);
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { hiC: lt < L[1], hiM: on(1) });
      var over = c.over;
      over += chat(-300, -40, 'What is the late fee?', 'person', inA(lt, .6));
      over += chat(40, -10, 'The late fee is 25 dollars.', 'bot', inA(lt, 2.2));
      over += rail('Do we fine-tune a model so that the bot knows our fees?', 'violet', inA(lt, .3));
      over += rail('Many people say yes at once', 'sand', inA(lt, L[1] + .3), 1);
      over += col([['what is the better first answer?', 'mint']], 250, -64, lt, L[2] + .3);
      var pk = loop(c.L.ca.pts, lt, .4, L[1], 1.2, 'req', false, null, .6) + loop(c.L.am.pts, lt, 1.3, L[1] + 1, 1.2, 'req', false, null, .6);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { form: true, fa: inA(lt, .4), hiF: on(1) && lt < L[1] + 2.4, tbl: on(1) ? 'score' : null, ta: inA(lt, L[1] + 2),
        tname: 'held-out cases', status: on(1) ? ['ok', 'ok', 'bad', 'ok'] : null, hiT: on(2) });
      var over = rail('What you know: a prompt', 'ink', inA(lt, .3)) + c.over;
      over += col([['instructions', 'plain'], ['a few examples', 'plain']], 250, -64, lt, L[1] + .3, 1.2);
      over += col([['score on held-out cases', 'violet'], ['the baseline: the score to beat', 'mint']], 250, 4, lt, L[1] + 2.6, 2);
      var pk = loop(c.L.fa && c.L.fa.pts, lt, .8, L[1] + 2, 1.2, 'msg', false, null, .6) + loop(c.L.mt && c.L.mt.pts, lt, L[1] + 2.4, 99, 1.2, 'req', false, null, .8);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { tbl: 'train', tname: 'training rows: the fees', hl: on(1) ? [1] : null, hiT: lt < L[1], hiM: on(0) && lt < L[1], mat: on(3) ? 'orange' : null });
      var over = rail('The obvious fix: train the fees into the weights', 'sand', inA(lt, .3)) + c.over;
      over += chat(40, -10, 'The late fee is 25 dollars.', 'bot', span(lt, L[1] - 1, L[1] + 1.2), { verdict: 'right' });
      over += col([['the fees change every quarter', 'danger']], 250, -64, lt, L[1] + 1.4);
      over += col([['new rows · a new run · a new eval', 'danger'], ['the old fee still sits in the weights', 'danger']], 250, -30, lt, L[2] + .3, 2);
      over += chat(40, -10, 'The late fee is 25 dollars.', 'bot', inA(lt, L[2] + 3), { verdict: 'wrong' });
      over += rail('We own a retrain every quarter', 'ink', inA(lt, L[3] + 1), 1);
      var pk = loop(c.L.tm.pts, lt, .6, L[1], 1.3, 'mine', false, null, .5) + loop(c.L.tm.pts, lt, L[2] + .4, L[3], 1.3, 'mine', false, null, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {
        th: D.Connect(A.trainer, A.hire, { variant: 'solid' }),
        hs: on(1) ? D.Connect(A.hire, A.shelf, { heads: 'both', variant: 'solid' }) : null,
        ch: D.Connect(A.cust, A.hire, { heads: 'both', variant: 'solid' })
      };
      var many = on(5);
      var ents = D.Person({ x: A.trainer.x, y: A.trainer.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: A.hire.x, y: A.hire.y, role: 'agent', face: 'right', highlight: on(2) && lt < L[3] }) +
        fade(D.Shelf({ x: A.shelf.x, y: A.shelf.y, highlight: on(1) && lt < L[2] }), inA(lt, L[1] + .3)) +
        D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', hold: 'phone', highlight: many }) +
        fade(D.Person({ x: A.contractor.x, y: A.contractor.y, role: 'agent', face: 'left', shirt: 'orange', highlight: on(3) && lt < L[4] }), inA(lt, L[3] + .3)) +
        fade(A.extra.map(function (o) { return D.Person({ x: o.x, y: o.y, role: 'customer', face: 'right', hold: 'phone' }); }).join(''), inA(lt, L[5] + 1.2));
      var over = rail('A new hire at the support desk', 'ink', inA(lt, .3));
      over += P({ x: A.trainer.x, y: A.trainer.y - 46, text: 'trainer: greet, label, format', tone: 'plain' }) + name(A.hire, 'the new hire');
      if (!many) over += name(A.cust, 'customer');
      over += fade(P({ x: A.shelf.x + 76, y: A.shelf.y - 30, text: 'the fee handbook', tone: 'sand' }), inA(lt, L[1] + .6));
      over += fade(name(A.contractor, 'a contractor from an agency', 'sand'), inA(lt, L[3] + .6));
      over += col([['the hire = the model', 'plain'], ['habit training = a LoRA adapter', 'violet'], ['the handbook = RAG', 'mint']], 250, -64, lt, L[2] + .3, 1.4);
      over += col([['the contractor = a closed API', 'sand']], 250, 38, lt, L[3] + .3);
      over += col([['training fits one hire, one base', 'plain']], 250, 72, lt, L[4] + .3);
      over += rail('Where it breaks: a model serves many at once', 'danger', inA(lt, L[5] + .3), 1);
      var pk = loop(Lk.th.pts, lt, .6, L[1], 1.3, 'mine', false, null, .5) +
        (Lk.hs ? loop(Lk.hs.pts, lt, L[1] + 1.2, L[2], 1.2, 'req', false, null, .5) : '') +
        loop(Lk.ch.pts, lt, L[1] + .4, L[2], 1.2, 'req', false, null, 1.2) + loop(Lk.ch.pts, lt, L[5] + 1.2, 99, 1, 'req', false, null, .2);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var two = lt >= L[3] + 3;
      var Lk = {
        um: D.Connect(R.user, R.model, { heads: 'both', variant: 'solid' }),
        mg: D.Connect(R.model, R.gpu, { variant: 'solid' }),
        ug: two ? D.Connect(R.user2, R.gpu, { variant: 'dashed' }) : null
      };
      var mem = [{ f: .33, mat: 'purple' }];
      if (on(3)) mem.push({ f: .33 * cl((lt - L[3]) / 1.2), mat: 'yellow' });
      if (two) mem.push({ f: .33 * cl((lt - L[3] - 3) / 1.2), mat: 'yellow' });
      var ents = D.Person({ x: R.user.x, y: R.user.y, role: 'customer', face: 'right', hold: 'phone' }) +
        D.Model({ x: R.model.x, y: R.model.y, highlight: lt < L[1] }) +
        D.Gpu({ x: R.gpu.x, y: R.gpu.y, memory: mem, highlight: on(1) }) +
        fade(D.Person({ x: R.user2.x, y: R.user2.y, role: 'customer', face: 'right', hold: 'phone', highlight: true }), inA(lt, L[3] + 3));
      var over = rail('Llama 3.1 8B in bf16', 'ink', inA(lt, .3));
      over += name(R.user, 'one user') + P({ x: R.model.x, y: R.model.y - 40, text: 'Llama 3.1 8B', tone: 'plain' });
      over += P({ x: R.gpu.x + 112, y: R.gpu.y + 14, text: 'GPU memory', tone: on(1) ? 'mint' : 'plain' });
      over += fade(name(R.user2, 'a second user', 'sand'), inA(lt, L[3] + 3.3));
      over += col([['weights: 16 GB', 'violet']], 250, -64, lt, .8);
      over += col([['KV cache: 131,072 bytes a token', 'sand']], 250, -30, lt, L[1] + .3);
      over += col([['1 user at 128k tokens: ?', 'plain']], 250, 4, lt, L[2] + .3);
      over += fade(P({ x: 250, y: 38, text: '1 user at 128k tokens: 16 GiB', tone: 'danger' }), inA(lt, L[3] + .3));
      over += fade(P({ x: 250, y: 72, text: 'a second user: 16 GiB more', tone: 'danger' }), inA(lt, L[3] + 3.3));
      over += rail('Pause and guess', 'sand', span(lt, L[2] + .3, L[3]), 1);
      over += rail('About as much as the weights', 'danger', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.um.pts, lt, .4, 99, 1.2, 'req', false, null, .8) + loop(Lk.mg.pts, lt, L[1] + .3, 99, 1.2, 'write', false, null, .6) +
        (Lk.ug ? loop(Lk.ug.pts, lt, L[3] + 3.4, 99, 1.2, 'write', false, null, .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {
        sa: D.Connect(N.shelf, N.app, { variant: 'solid' }),
        am: D.Connect(N.app, N.model, { heads: 'both', variant: 'solid' }),
        tm: D.Connect(N.tbl, N.model, { variant: 'solid' }),
        mg: on(2) ? D.Connect(N.model, N.gpu, { variant: 'solid' }) : null
      };
      var ents = D.Shelf({ x: N.shelf.x, y: N.shelf.y, highlight: on(1) && lt < L[1] + 2.6 }) +
        D.App({ x: N.app.x, y: N.app.y }) +
        D.Model({ x: N.model.x, y: N.model.y, highlight: lt >= L[1] + 2.6 && lt < L[2] }) +
        D.Table({ x: N.tbl.x, y: N.tbl.y, rows: 4, cols: 3, highlight: lt >= L[1] + 2.6 && lt < L[2] }) +
        fade(D.Gpu({ x: N.gpu.x, y: N.gpu.y, memory: [{ f: .4, mat: 'purple' }, { f: .45, mat: 'yellow' }], highlight: on(2) }), inA(lt, L[2] + .3));
      var over = rail('Facts on the shelf, habits in the weights', 'ink', inA(lt, .3));
      over += name(N.shelf, 'facts: RAG', 'mint') + name(N.app, 'support bot') + name(N.tbl, 'habits: labeled rows', 'violet');
      over += P({ x: N.model.x + 44, y: N.model.y - 40, text: 'open model + LoRA', tone: 'violet' });
      over += fade(P({ x: N.gpu.x + 112, y: N.gpu.y + 14, text: 'the weights + the cache', tone: 'sand' }), inA(lt, L[2] + .6));
      over += col([['facts change: they go to RAG', 'mint'], ['habits: a LoRA adapter', 'violet'], ['only after the baseline', 'plain']], 250, -64, lt, L[1] + .3, 1.3);
      over += col([['add up memory for every user', 'sand']], 250, 38, lt, L[2] + .6);
      var pk = loop(Lk.sa.pts, lt, L[1] + .3, L[1] + 2.6, 1.2, 'mine', false, null, .5) + loop(Lk.tm.pts, lt, L[1] + 2.6, L[2], 1.2, 'mine', false, null, .5) +
        (Lk.mg ? loop(Lk.mg.pts, lt, L[2] + .6, 99, 1.2, 'write', false, null, .6) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = {
        sa: D.Connect(N.shelf, N.app, { variant: 'solid' }),
        am: D.Connect(N.app, N.model, { heads: 'both', variant: 'solid' }),
        tm: D.Connect(N.tbl, N.model, { variant: 'solid' })
      };
      var ents = D.Shelf({ x: N.shelf.x, y: N.shelf.y }) + D.App({ x: N.app.x, y: N.app.y }) +
        D.Model({ x: N.model.x, y: N.model.y, highlight: on(3) }) +
        D.Table({ x: N.tbl.x, y: N.tbl.y, rows: 4, cols: 3, status: on(1) ? ['ok', 'ok', 'ok', 'bad'] : null, highlight: on(1) && lt < L[2] });
      var over = rail('Do we always fine-tune the habits?', 'sand', inA(lt, .3));
      over += name(N.shelf, 'facts: RAG') + name(N.app, 'support bot') + name(N.tbl, 'habits: labeled rows');
      over += P({ x: N.model.x + 44, y: N.model.y - 40, text: 'open model + LoRA', tone: on(3) ? 'mint' : 'plain' });
      over += col([['1. beat the baseline on held-out rows', 'sand']], 250, -64, lt, L[1] + .3);
      over += col([['2. December 2026: no new OpenAI jobs', 'danger']], 250, -30, lt, L[2] + .3);
      over += col([['3. one adapter, one base model', 'mint']], 250, 4, lt, L[3] + .3);
      var pk = loop(Lk.tm.pts, lt, L[1] + .3, L[2], 1.2, 'mine', false, null, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { shelf: true, sa: inA(lt, L[1] + .3), hiS: on(1) && lt < L[2], mname: 'open model + LoRA' });
      var over = rail('Do we fine-tune a model so that the bot knows our fees?', 'violet', inA(lt, .3)) + c.over;
      over += chat(56, 42, 'The late fee is 30 dollars.', 'bot', inA(lt, L[1] + 1.4), { verdict: 'right' });
      over += col([['fees are facts: on the shelf', 'mint'], ['a habit: only if it beats the baseline', 'violet'], ['size the memory, then serve', 'sand']], 250, -64, lt, L[1] + .3, 2.4);
      over += rail('Measure first, and keep facts on the shelf', 'ink', inA(lt, L[3] + .3), 1);
      var pk = (c.L.sa ? loop(c.L.sa.pts, lt, L[1] + .6, 99, 1.2, 'mine', false, null, .8) : '') + loop(c.L.ca.pts, lt, .4, 99, 1.2, 'req', false, null, .8) +
        loop(c.L.am.pts, lt, 1.2, 99, 1.2, 'req', false, null, .8);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
