/* House 3D frames for "The cheapest fix first" (w01d9-fix).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The main floor: the docs -U(10)-> the ticket bot -V(12)-> the model; the ticket bot -(-V, 10)-> the eval (a Gate),
   the eval -(-U, 6)-> a readout (a Gauge, or the Scales in the limits), and the ticket bot -U(8)-> a signpost of fixes.
   The analogy scene has its own floor: You -U(12)-> the new colleague <-(-V, 10)- the handbook, and the course -(-U, 8)-> the colleague. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'A bug you know', again: 'Fine-tune it?', analogy: 'A new colleague', predict: 'Make a guess', name: 'Name it', limits: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function chat(x, y, text, tone, a, max, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: max || 170 }), a); }
  var BOT_SAY = { x: 220, y: -112 };
  function bot(text, tone, a) { return chat(BOT_SAY.x, BOT_SAY.y, text, tone, a, 150, 'bl'); }
  var RX = 262, RY = [-60, -28, 4, 36];
  function right(i, text, tone, a) { return pill(RX, RY[i], text, tone, a); }

  // the main floor (top-face centres on grid nodes)
  var M = { docs: G.docs(-224, -42), app: G.app(-84, 28), llm: G.model(84, -56), gate: G.gate(-224, 98), sp: G.signpost(28, 84),
    dial: G.gauge(-308, 56), scales: G.scales(-308, 56) };
  // the analogy floor
  var B = { you: G.person(-224, 0), mate: G.person(-56, 84), book: G.docs(84, 14), coach: G.person(56, 140) };

  // the signpost of fixes: one board per tool; the board of the fix that you try is green
  function arms(on) { return [{ dir: 'V', label: 'prompt', on: on === 'prompt' }, { dir: 'U', label: 'RAG', on: on === 'rag' }, { dir: '-V', label: 'tune', on: on === 'tune' }]; }

  // o: docs (bool), count, docsName, gate (bool), gateOpen, gateDim, sp (arms or null), dial (0 to 1, or null),
  //    scales ({tilt, left, right} or null), hot {da, ao, ag, as, gd}, hi {docs, app, llm, gate, sp, side}, tuned, llmName
  function floor(o) {
    var hot = o.hot || {}, hi = o.hi || {}, L = {};
    var side = o.dial != null ? M.dial : o.scales ? M.scales : null;
    if (o.docs) L.da = D.Connect(M.docs, M.app, { variant: hot.da ? 'solid' : 'dashed' });
    L.ao = D.Connect(M.app, M.llm, { heads: 'both', variant: hot.ao ? 'solid' : 'dashed' });
    if (o.gate) L.ag = D.Connect(M.app, M.gate, { variant: hot.ag ? 'solid' : 'dashed' });
    if (o.sp) L.as = D.Connect(M.app, M.sp, { heads: 'none', variant: hot.as ? 'solid' : 'dashed' });
    if (o.gate && side) L.gd = D.Connect(M.gate, side, { variant: hot.gd ? 'solid' : 'dashed' });
    var ents = D.Model({ x: M.llm.x, y: M.llm.y, mat: o.tuned ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (o.docs ? D.Docs({ x: M.docs.x, y: M.docs.y, count: o.count || 3, highlight: hi.docs }) : '') +
      D.App({ x: M.app.x, y: M.app.y, highlight: hi.app }) +
      (o.dial != null ? D.Gauge({ x: M.dial.x, y: M.dial.y, value: o.dial, highlight: hi.side }) : '') +
      (o.scales ? D.Scales(Object.assign({ x: M.scales.x, y: M.scales.y, highlight: hi.side }, o.scales)) : '') +
      (o.sp ? D.Signpost({ x: M.sp.x, y: M.sp.y, arms: o.sp, highlight: hi.sp }) : '') +
      (o.gate ? D.Gate({ x: M.gate.x, y: M.gate.y, state: o.gateOpen ? 'open' : 'closed', highlight: hi.gate, dim: o.gateDim }) : '');
    var t = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = name(M.app, 'Support assistant', null, t('app')) + name(M.llm, o.llmName || (o.tuned ? 'Tuned model' : 'The model'), null, t('llm')) +
      (o.docs ? name(M.docs, o.docsName || 'Fee policy', 'file', t('docs')) : '') +
      (o.gate ? name(M.gate, 'Eval', null, t('gate')) : '') +
      (o.sp ? name(M.sp, 'Which fix?', null, t('sp')) : '') +
      (o.dial != null ? name(M.dial, 'Wrong labels', null, t('side')) : '') +
      (o.scales ? name(M.scales, 'Both models', null, t('side')) : '');
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    return { L: L, links: links, ents: ents, over: over };
  }
  var mix = function (a, b, f) { return a + (b - a) * ease(f); };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var e = floor({ sp: on(2) ? arms(null) : null, hot: { ao: on(1), as: on(2) }, hi: { app: during(1, 2), sp: on(2) } });
      var over = e.over;
      over += bot('Refund ticket → label: late_fee', 'bad', inA(lt, L[1] + 2.2));
      over += right(0, 'refund tickets: 1 in 5 mislabeled', 'danger', inA(lt, L[1] + 3));
      over += right(1, 'change the prompt?', 'violet', inA(lt, L[2] + .6));
      over += right(2, 'add RAG?', 'violet', inA(lt, L[2] + 1.4));
      over += right(3, 'fine-tune the model?', 'violet', inA(lt, L[2] + 2.2));
      over += rail('Which fix do you try first?', 'ink', inA(lt, L[2] + 3), 0);
      over += rail('Make a guess: the biggest? the cheapest?', 'violet', inA(lt, L[3]), 1);
      var pk = ride(e.L.ao.pts, lt, L[1] + .2, 1.0, 'req') + ride(e.L.ao.pts, lt, L[1] + 1.2, 1.0, 'back', true);
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var e = floor({ gate: on(2), gateOpen: lt >= L[2] + 1.2, hot: { ag: during(2, 3) }, hi: { app: during(0, 2), gate: during(2, 3), llm: on(3) } });
      var over = e.over, keep = outA(lt, L[3]);
      over += rail('A bug in your own code', 'ink', inA(lt, L[0]) * keep, 0);
      over += right(0, 'one wrong branch', 'danger', inA(lt, L[0] + 1) * keep);
      over += right(1, 'no rewrite of the service', 'plain', inA(lt, L[1]) * keep);
      over += right(2, 'fix the smallest thing', 'mint', inA(lt, L[1] + 2.4) * keep);
      over += right(3, 'a test says: fixed', 'mint', inA(lt, L[2] + 1.2) * keep);
      over += rail('With a model, the urge is different', 'violet', inA(lt, L[3]), 0);
      over += right(0, 'fine-tuning: sounds serious', 'sand', inA(lt, L[3] + 2));
      over += right(1, 'a prompt edit: sounds too simple', 'plain', inA(lt, L[3] + 4));
      var pk = ride(e.L.ag ? e.L.ag.pts : [], lt, L[2] + .2, 1.0, 'msg');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    again: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var tuned = lt >= L[1] + 4;
      var e = floor({ docs: on(1), count: 1000, docsName: 'Labeled tickets', gate: on(2), gateDim: true, tuned: tuned,
        hot: { da: during(1, 2), ao: during(1, 2) }, hi: { docs: during(1, 2), llm: during(0, 1) || during(3, 4) } });
      var over = e.over;
      over += rail('The obvious fix: fine-tune it', 'ink', inA(lt, L[0]), 0);
      over += right(0, '1,000 labeled tickets', 'sand', inA(lt, L[1] + .5));
      over += right(1, 'a training run: a week', 'sand', inA(lt, L[1] + 2.5));
      over += right(2, 'no eval: no score', 'danger', inA(lt, L[2] + 1));
      over += rail('Is it better? Nobody knows.', 'violet', inA(lt, L[2]) * outA(lt, L[4]), 1);
      over += right(3, 'next month: the fee is $25', 'mint', inA(lt, L[3] + 1));
      over += bot('The late fee is $35.', 'bad', inA(lt, L[3] + 4));
      over += rail('Well. A lot of work for a guess.', 'ink', inA(lt, L[4]), 1);
      var pk = e.L.da ? loop(e.L.da.pts, lt, L[1] + .3, L[1] + 4, 1.0, 'write') : '';
      pk += loop(e.L.ao.pts, lt, L[1] + .9, L[1] + 4, 1.0, 'write');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var book = lt >= L[1] + 2.4;
      var a = D.Connect(B.you, B.mate, { variant: on(1) ? 'solid' : 'dashed' });
      var b = book ? D.Connect(B.book, B.mate, {}) : null, c = on(2) ? D.Connect(B.coach, B.mate, {}) : null;
      var ents = D.Person({ x: B.you.x, y: B.you.y, role: 'engineer', face: 'right', highlight: during(1, 2) && !book }) +
        (book ? D.Docs({ x: B.book.x, y: B.book.y, count: 3, highlight: (book && !on(2)) || during(5, 6) }) : '') +
        D.Person({ x: B.mate.x, y: B.mate.y, role: 'person', face: 'right', shirt: on(4) ? 'green' : 'blue', highlight: during(0, 1) || during(4, 5) }) +
        (on(2) ? D.Person({ x: B.coach.x, y: B.coach.y, role: 'teacher', face: 'left', highlight: during(2, 3) }) : '');
      var over = name(B.you, 'You', 'user') + name(B.mate, 'New colleague', 'user', during(4, 5) ? 'mint' : 'plain') +
        (book ? name(B.book, 'Handbook', 'file') : '') + (on(2) ? name(B.coach, 'Course', null) : '');
      over += rail('A new colleague, a job done the wrong way', 'ink', inA(lt, L[0]), 0);
      over += chat(30, -40, 'Refund? I label it late_fee.', 'ask', inA(lt, L[0] + 1.5) * outA(lt, L[1]), 170, 'bl');
      over += chat(-250, -84, 'A clearer briefing', 'note', inA(lt, L[1] + .2), 160, 'bl');
      over += right(0, 'briefing = the prompt', 'violet', inA(lt, L[3] + 1.5));
      over += right(1, 'handbook = what RAG fills', 'violet', inA(lt, L[3] + 3.5));
      over += right(2, 'course = fine-tuning', 'sand', inA(lt, L[4]));
      over += right(3, 'a course misses a new fee', 'danger', inA(lt, L[5] + 1.5));
      over += rail('So facts stay in the handbook', 'mint', inA(lt, L[5] + 4), 1);
      var pk = ride(a.pts, lt, L[1] + .3, 1.1, 'msg') + (b ? ride(b.pts, lt, L[1] + 2.6, 1.1, 'write') : '') + (c ? ride(c.pts, lt, L[2] + .4, 1.1, 'msg') : '');
      return { links: a.svg + (b ? b.svg : '') + (c ? c.svg : ''), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var dial = on(1) ? (on(4) ? mix(.88, .32, (lt - L[4]) / 1.2) : .88) : null;
      var e = floor({ gate: true, gateOpen: on(1), dial: dial, sp: on(2) ? arms('prompt') : null,
        hot: { ag: during(1, 2) || during(4, 5), gd: on(1), ao: during(2, 3), as: on(2) },
        hi: { gate: during(1, 2), side: during(1, 2) || on(4), sp: during(2, 3) } });
      var over = e.over;
      over += rail('Try the cheap fix first, and score it', 'ink', inA(lt, L[0]), 0);
      over += right(3, 'the numbers are an example', 'plain', inA(lt, L[0] + 3));
      over += right(0, 'eval: 100 refund tickets', 'sand', inA(lt, L[1]));
      over += right(1, '20 wrong', 'danger', inA(lt, L[1] + 2.4) * outA(lt, L[4] + 1));
      over += right(2, 'a rule per label, 2 examples', 'violet', inA(lt, L[2] + 1));
      over += rail('Pause, and guess the new score', 'violet', inA(lt, L[3]) * outA(lt, L[4]), 1);
      over += right(1, '5 wrong', 'mint', inA(lt, L[4] + 1));
      over += rail('Minutes of work, proved by the eval', 'mint', inA(lt, L[4] + 3), 1);
      var pk = (e.L.ag ? loop(e.L.ag.pts, lt, L[1], L[2], 1.0, 'msg') + loop(e.L.ag.pts, lt, L[4], L[4] + 1.6, 1.0, 'msg') : '') +
        ride(e.L.ao.pts, lt, L[2] + .6, 1.0, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var rag = lt >= L[1] + 2.2;
      var e = floor({ sp: arms(on(2) ? 'tune' : rag ? 'rag' : 'prompt'), docs: rag, tuned: on(2), hot: { as: true, ao: during(1, 2), da: rag && !on(2) },
        hi: { sp: during(0, 1), docs: rag && !on(2), llm: during(2, 3) } });
      var over = e.over;
      over += rail('Fix it in the cheapest place first', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'prompt: what you send', 'violet', inA(lt, L[1]));
      over += right(1, 'RAG: what the model can read', 'violet', inA(lt, L[1] + 2.2));
      over += right(2, 'fine-tuning: the weights', 'sand', inA(lt, L[2]));
      over += rail('RAG: what it knows · fine-tuning: how it behaves', 'violet', inA(lt, L[3] + 1.5), 1);
      var pk = ride(e.L.ao.pts, lt, L[1] + .3, 1.0, 'req') + (e.L.da ? ride(e.L.da.pts, lt, L[1] + 2.4, 1.0, 'write') : '');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var scales = on(4), tuned = lt >= L[2] + 1;
      var e = floor({ gate: on(1), gateOpen: on(1), dial: on(1) && !scales ? .32 : null, tuned: tuned,
        scales: scales ? { left: 'blue', right: 'orange', tilt: lt >= L[4] + 2.5 ? 1 : 0 } : null,
        hot: { ag: during(1, 2) || on(4), gd: on(1) }, hi: { side: during(1, 2) || on(4), llm: during(2, 4) } });
      var over = e.over;
      over += rail('Now the limits', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'goal: 1 wrong in 100', 'ink', inA(lt, L[1] + 1));
      over += right(1, 'prompt: 5 in 100, a measured gap', 'danger', inA(lt, L[1] + 3.5));
      over += right(2, 'a habit in every call: tune it', 'violet', inA(lt, L[2] + 1));
      over += right(3, 'a new base model: train again', 'sand', inA(lt, L[3]));
      over += rail('Same eval: ship the tuned one only if it wins', 'mint', inA(lt, L[4] + 2.5), 1);
      var pk = e.L.ag ? loop(e.L.ag.pts, lt, L[4], L[4] + 2.4, 1.0, 'msg') : '';
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var e = floor({ gate: on(1), gateOpen: on(1), dial: on(1) ? .32 : null, sp: on(2) ? arms('prompt') : null, docs: on(3),
        hot: { ag: on(1), gd: on(1), as: on(2), da: on(3), ao: on(3) }, hi: { gate: on(1) && !on(2), sp: on(2) && !on(3), docs: on(3) } });
      var over = e.over;
      over += rail('The moral', 'ink', inA(lt, L[0]), 0);
      over += right(0, 'one eval scores every fix', 'mint', inA(lt, L[1]));
      over += right(1, 'prompt, then RAG, then fine-tuning', 'violet', inA(lt, L[2]));
      over += right(2, 'RAG: facts · fine-tuning: habits', 'mint', inA(lt, L[3]));
      over += rail('The most powerful fix is rarely the first', 'violet', inA(lt, L[4]), 1);
      over += right(3, 'next: the Production lesson', 'sand', inA(lt, L[4] + 3.6));
      var pk = (e.L.da ? loop(e.L.da.pts, lt, L[3], 99, 1.2, 'write') : '') + loop(e.L.ao.pts, lt, L[3] + .6, 99, 1.2, 'req');
      return { links: e.links, ents: e.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
