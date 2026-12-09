/* House 3D frames for "Fine-tuning: the last thing to try" (w00-ragtune).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The chat line: the customer -U(7)-> your app -V(29)-> the model; a teammate stands below it.
   The map: your app -U(9)-> the model, with RAG -U(8), tools +V(6) and evals -V(6) round your app; fine-tuning from the
   lower left, examples -V(8)-> training -V(9)-> the model. The analogy and the moral use the same two paths.
   Which first: a signpost with three arms, along V, -U and U, 9 cells each.
   The price: a diamond loop, examples -V-> compute -U-> the tuned model -V-> evals -U-> examples, 10 cells a side.
   LoRA: one model and four GPUs along U, 4 cells apart; then the frozen weights with an adapter on top. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', name: 'Name it', hire: 'A binder or a course', change: 'The policy changes again',
    pays: 'When fine-tuning pays off', cost: 'Fine-tuning has a price', lora: 'A cheaper way: LoRA', order: 'Which comes first', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };
  var RX = 262, RY = [-14, 20, 54, 88], LX = -262, TOPY = [-104, -72];

  // the chat line, and a teammate
  var C = { cust: G.person(-308, 42), app: G.app(-210, 91), llm: G.model(196, -112), mate: G.person(140, 84) };
  var CUST_SAY = { x: -292, y: -30 }, BOT1 = { x: -20, y: -138 }, BOT2 = { x: -20, y: -84 }, MATE_SAY = { x: 156, y: 14 };
  // the two paths into one model, and the other boxes of the map round your app
  var Y = { llm: G.model(28, -14), train: G.hourglass(-98, 49), ex: G.docs(-210, 105), app: G.app(154, 49), vdb: G.vdb(266, 105),
    tool: G.tool(238, 7), gate: G.gate(70, 91) };
  // the analogy on the same two paths
  var H = { hire: G.person(28, -14), teach: G.person(-98, 49), binder: G.docs(154, 49), shelf: G.shelf(266, 105) };
  // which first: a signpost
  var S2 = { post: G.signpost(0, 14), vdb: G.vdb(126, -49), docs: G.docs(-126, -49), tune: G.hourglass(126, 77) };
  // the price: a loop
  var Q = { ex: G.docs(-196, 0), gpu: G.gpu(-56, -70), llm: G.model(84, 0), evals: G.gate(-56, 70) };
  // LoRA: one model, and the GPUs that full fine-tuning needs
  var LO = { llm: G.model(-168, 14), gpus: [G.gpu(140, -14), G.gpu(196, 14), G.gpu(252, 42), G.gpu(308, 70)] };

  // the two paths. o: ft, rag (light a path), ftPk, ragPk (packets from these times), tuned (the model was tuned), names
  function paths(lt, o) {
    var k = { et: D.Connect(Y.ex, Y.train, { variant: 'solid' }), tm: D.Connect(Y.train, Y.llm, { variant: 'solid' }),
      va: D.Connect(Y.vdb, Y.app, { variant: 'solid' }), am: D.Connect(Y.app, Y.llm, { variant: 'solid', heads: 'both' }) };
    var ents = D.Docs({ x: Y.ex.x, y: Y.ex.y, count: 6, highlight: o.ft }) + D.Hourglass({ x: Y.train.x, y: Y.train.y, fill: o.fill == null ? 1 : o.fill, highlight: o.ft }) +
      D.VectorDB({ x: Y.vdb.x, y: Y.vdb.y, highlight: o.rag }) + D.App({ x: Y.app.x, y: Y.app.y, highlight: o.rag }) +
      D.Model({ x: Y.llm.x, y: Y.llm.y, mat: o.tuned ? 'orange' : 'blue', highlight: o.hiModel, glow: o.hiModel });
    var t = function (on) { return on ? 'mint' : 'plain'; };
    var over = name(Y.ex, 'Your examples', null, t(o.ft)) + name(Y.train, 'More training', null, t(o.ft)) + name(Y.vdb, 'Your docs', null, t(o.rag)) +
      name(Y.app, 'Your app', null, t(o.rag)) + name(Y.llm, o.tuned ? 'Tuned: new weights' : 'The model', null, o.tuned ? 'sand' : 'plain');
    var pk = '';
    if (o.ftPk != null) pk += loop(k.et.pts, lt, o.ftPk, o.ftEnd || 1e9, 1, 'write') + loop(k.tm.pts, lt, o.ftPk + .8, o.ftEnd || 1e9, 1, 'write');
    if (o.ragPk != null) pk += loop(k.va.pts, lt, o.ragPk, o.ragEnd || 1e9, 1, 'mine') + loop(k.am.pts, lt, o.ragPk + .8, o.ragEnd || 1e9, 1, 'mine');
    return { links: k.et.svg + k.tm.svg + k.va.svg + k.am.svg, ents: ents, over: over, packets: pk, am: k.am.pts };
  }

  var S = {
    ask: function (lt, L) {
      var k = { ca: D.Connect(C.cust, C.app, { variant: 'solid' }), al: D.Connect(C.app, C.llm, { variant: 'solid', heads: 'both' }) };
      var mate = lt >= L[2];
      var ents = D.Person({ x: C.cust.x, y: C.cust.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + D.App({ x: C.app.x, y: C.app.y }) +
        D.Model({ x: C.llm.x, y: C.llm.y, mat: 'blue', highlight: lt >= L[1] && lt < L[2], glow: lt >= L[1] && lt < L[2] }) +
        fade(D.Person({ x: C.mate.x, y: C.mate.y, role: 'engineer', face: 'left', highlight: mate }), inA(lt, L[2]));
      var over = name(C.cust, 'A customer', 'user') + name(C.app, 'Your bot, with RAG') + name(C.llm, 'The model') +
        fade(name(C.mate, 'A teammate', 'user'), inA(lt, L[2]));
      over += chat(CUST_SAY.x, CUST_SAY.y, 'What is the late fee?', 'person', inA(lt, L[0] + .3));
      over += chat(BOT1.x, BOT1.y, 'Per section 4.2, the applicable fee amount is 25 dollars.', 'bot', inA(lt, L[0] + 2.4), { verdict: 'right', max: 210 });
      over += chat(BOT2.x, BOT2.y, 'LATE FEE = $25 (see doc)', 'bot', inA(lt, at(L, 1, .45)), { verdict: 'right', max: 210 });
      over += rail('the facts: right', 'mint', span(lt, L[0] + 3, L[1]), 0);
      over += rail('the tone: stiff · the format: changes', 'danger', inA(lt, L[1] + .3), 0);
      over += chat(MATE_SAY.x, MATE_SAY.y, 'Time to fine-tune.', 'person', inA(lt, L[2] + .2));
      over += rail('Is fine-tuning the first thing to try?', 'ink', inA(lt, at(L, 2, .4)), 2);
      var pk = ride(k.ca.pts, lt, L[0] + .6, .9, 'req') + ride(k.al.pts, lt, L[0] + 1.3, 1, 'msg') + ride(k.al.pts, lt, L[0] + 2.4, 1, 'back', true) +
        ride(k.al.pts, lt, L[1] + .2, 1, 'msg') + ride(k.al.pts, lt, L[1] + 1.3, 1, 'back', true);
      return { links: k.ca.svg + k.al.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var map = lt < L[1], ft = lt >= L[1] && lt < L[2];
      var p = paths(lt, { ft: ft, rag: map, tuned: lt >= L[1] + 1.6, ftPk: L[1] + .2, ftEnd: L[2] });
      var k = { at: D.Connect(Y.app, Y.tool, { variant: 'solid', heads: 'both' }), ag: D.Connect(Y.app, Y.gate, { variant: 'solid' }) };
      var t = function (on) { return on ? 'mint' : 'plain'; };
      var ents = p.ents + D.Tool({ x: Y.tool.x, y: Y.tool.y, highlight: map }) + D.Gate({ x: Y.gate.x, y: Y.gate.y, state: 'open', highlight: map });
      var over = p.over + name(Y.tool, 'Tools', null, t(map)) + name(Y.gate, 'Evals', null, t(map));
      over += rail('the other boxes change the request or the reply', 'violet', inA(lt, L[0] + .4), 0);
      over += pill(LX, TOPY[0], 'fine-tuning: more training on your examples', 'sand', inA(lt, L[1] + .3));
      over += pill(LX, TOPY[1], 'its weights change', 'danger', inA(lt, L[1] + 1.6));
      over += rail('It sounds obvious. Teams usually try it last.', 'sand', inA(lt, L[2] + .3), 1);
      over += rail('8.5% of AI engineer job postings named it', 'ink', inA(lt, L[3] + .3), 2);
      var pk = p.packets + (map ? loop(k.at.pts, lt, L[0] + 1, L[1], 1, 'msg') + loop(p.am, lt, L[0] + .4, L[1], 1, 'msg') + loop(k.ag.pts, lt, L[0] + 1.6, L[1], 1, 'back') : '');
      return { links: p.links + k.at.svg + k.ag.svg, ents: ents, packets: pk, over: over };
    },
    hire: function (lt, L) {
      var k = { sb: D.Connect(H.shelf, H.binder, { variant: 'solid' }), bh: D.Connect(H.binder, H.hire, { variant: 'solid' }), th: D.Connect(H.teach, H.hire, { variant: 'solid' }) };
      var bind = lt >= L[1], course = lt >= at(L, 1, .45), map = lt >= L[2];
      var ents = D.Person({ x: H.hire.x, y: H.hire.y, role: 'student', face: 'left', highlight: lt < L[1] || map }) +
        fade(D.Shelf({ x: H.shelf.x, y: H.shelf.y, highlight: bind && !course }), inA(lt, L[1])) + fade(D.Docs({ x: H.binder.x, y: H.binder.y, count: 1, highlight: bind && !course }), inA(lt, L[1])) +
        fade(D.Person({ x: H.teach.x, y: H.teach.y, role: 'teacher', face: 'right', highlight: course && !map }), inA(lt, at(L, 1, .45)));
      var over = name(H.hire, map ? 'The model' : 'A new hire, no memory', 'user', map ? 'violet' : 'plain') +
        fade(name(H.shelf, 'Your docs', null, 'plain'), inA(lt, L[1])) +
        fade(name(H.binder, map ? 'RAG: the context window' : 'The right binder, open', 'file', map ? 'violet' : (bind && !course ? 'mint' : 'plain')), inA(lt, L[1])) +
        fade(name(H.teach, map ? 'Fine-tuning: the weights' : 'A training course', 'user', map ? 'violet' : (course ? 'mint' : 'plain')), inA(lt, at(L, 1, .45)));
      over += rail('a brilliant new hire with no memory', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, TOPY[0], 'the binder = the text it reads', 'violet', inA(lt, at(L, 2, .3)));
      over += pill(LX, TOPY[0], 'the course = new weights', 'violet', inA(lt, at(L, 2, .7)));
      over += pill(RX, TOPY[1], 'a new binder: minutes', 'mint', inA(lt, L[3] + .3));
      over += pill(LX, TOPY[1], 'a course: time, money, good examples', 'sand', inA(lt, at(L, 3, .4)));
      var pk = (bind ? loop(k.sb.pts, lt, L[1] + .2, 1e9, 1, 'mine') + loop(k.bh.pts, lt, L[1] + 1, 1e9, 1, 'mine') : '') + (course ? loop(k.th.pts, lt, at(L, 1, .45) + .2, 1e9, 1.1, 'write') : '');
      return { links: (bind ? k.sb.svg + k.bh.svg : '') + (course ? k.th.svg : ''), ents: ents, packets: pk, over: over };
    },
    change: function (lt, L) {
      var rag = lt >= L[1] && lt < L[2], ft = lt >= L[2] && lt < L[3];
      var p = paths(lt, { rag: rag, ft: ft || lt >= L[3], tuned: lt >= L[2], hiModel: lt >= L[1] && lt < L[3], ragPk: L[1] + .3, ragEnd: L[2], ftPk: null });
      var over = p.over;
      over += rail('Can a course teach a fact? The policy changes again.', 'ink', inA(lt, L[0]), 0);
      over += pill(RX, TOPY[0], 'update the doc, index it again', 'mint', inA(lt, L[1]));
      over += pill(RX, TOPY[1], 'RAG: the new rule, no retraining', 'mint', inA(lt, at(L, 1, .5)));
      over += pill(LX, TOPY[0], 'fine-tuning: the old rule sits in the weights', 'danger', inA(lt, L[2]));
      over += pill(LX, TOPY[1], 'a tuned model still has a cutoff', 'sand', inA(lt, at(L, 2, .5)));
      over += rail('tuning does not fully stop prompt injection', 'danger', inA(lt, L[3] + .2), 1);
      over += rail('a better model ships: your tuned one can fall behind', 'sand', inA(lt, at(L, 3, .5)), 2);
      return { links: p.links, ents: p.ents, packets: p.packets, over: over };
    },
    pays: function (lt, L) {
      var on = [lt >= L[0], lt >= L[1], lt >= L[2]];
      var k = { v: D.Connect(S2.post, S2.vdb, { variant: 'solid' }), d: D.Connect(S2.post, S2.docs, { variant: 'solid' }), t: D.Connect(S2.post, S2.tune, { variant: 'solid' }) };
      var ents = D.Signpost({ x: S2.post.x, y: S2.post.y, highlight: true, arms: [{ dir: 'V', label: 'RAG', on: on[0] && lt < L[1] }, { dir: '-U', label: 'Prompt', on: on[1] && lt < L[2] }, { dir: 'U', label: 'Tune', on: on[2] && lt < L[3] }] }) +
        D.VectorDB({ x: S2.vdb.x, y: S2.vdb.y, highlight: on[0] && lt < L[1] }) + D.Docs({ x: S2.docs.x, y: S2.docs.y, count: 2, highlight: on[1] && lt < L[2] }) +
        D.Hourglass({ x: S2.tune.x, y: S2.tune.y, fill: 1, highlight: on[2] && lt < L[3] });
      var over = name(S2.vdb, 'Facts: RAG', null, on[0] && lt < L[1] ? 'mint' : 'plain') + pill(S2.docs.x, S2.docs.y - 46, 'Tone, format: prompts + examples', on[1] && lt < L[2] ? 'mint' : 'plain', 1) +
        name(S2.tune, 'A style that will not hold: fine-tune', null, on[2] && lt < L[3] ? 'sand' : 'plain');
      over += rail('when does fine-tuning pay off?', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, TOPY[0], 'not for facts', 'danger', inA(lt, at(L, 0, .5)));
      over += pill(-280, -36, 'fast to change, easy to test', 'mint', inA(lt, at(L, 1, .5)));
      over += rail('A small tuned model can replace a big one for one narrow task.', 'mint', inA(lt, L[3]), 2);
      var pk = loop([k.v, k.d, k.t][lt < L[1] ? 0 : lt < L[2] ? 1 : 2].pts, lt, L[0] + .4, L[3], 1, 'msg');
      return { links: k.v.svg + k.d.svg + k.t.svg, ents: ents, packets: pk, over: over };
    },
    cost: function (lt, L) {
      var run = lt >= L[1], blind = lt >= L[2];
      var k = { eg: D.Connect(Q.ex, Q.gpu, { variant: 'solid' }), gm: D.Connect(Q.gpu, Q.llm, { variant: 'solid' }),
        me: D.Connect(Q.llm, Q.evals, { variant: blind ? 'dashed' : 'solid' }), ee: D.Connect(Q.evals, Q.ex, { variant: blind ? 'dashed' : 'solid' }) };
      var ents = D.Docs({ x: Q.ex.x, y: Q.ex.y, count: 6, highlight: lt < L[1] }) + fade(D.Gpu({ x: Q.gpu.x, y: Q.gpu.y, memory: [{ f: .8, mat: 'purple' }], highlight: run && !blind }), inA(lt, L[1])) +
        fade(D.Model({ x: Q.llm.x, y: Q.llm.y, mat: 'orange', highlight: run && !blind }), inA(lt, L[1] + .4)) +
        fade(D.Gate({ x: Q.evals.x, y: Q.evals.y, state: blind ? 'closed' : 'open', highlight: run && !blind, dim: blind }), inA(lt, L[1] + .8));
      var over = name(Q.ex, 'Good examples', 'file', lt < L[1] ? 'mint' : 'plain') + fade(name(Q.gpu, 'Compute: train', null, 'plain'), inA(lt, L[1])) +
        fade(name(Q.llm, 'The tuned model', null, 'plain'), inA(lt, L[1] + .4)) + fade(name(Q.evals, blind ? 'No eval set?' : 'Evals: compare with the original', null, blind ? 'danger' : 'plain'), inA(lt, L[1] + .8));
      over += rail('fine-tuning has a price', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, RY[0], 'each one: an input + the ideal output', 'violet', inA(lt, L[0] + 1.6));
      over += pill(RX, RY[1], 'train, compare, repeat', 'mint', inA(lt, L[1] + 1.2));
      over += rail('No eval set: no way to tell whether tuning helped.', 'ink', inA(lt, L[2]), 2);
      var pk = run && !blind ? loop(k.eg.pts, lt, L[1] + .6, L[2], 1, 'write') + loop(k.gm.pts, lt, L[1] + 1.4, L[2], 1, 'write') +
        loop(k.me.pts, lt, L[1] + 2.2, L[2], 1, 'msg') + loop(k.ee.pts, lt, L[1] + 3, L[2], 1, 'msg') : '';
      return { links: lt >= L[1] ? k.eg.svg + k.gm.svg + k.me.svg + k.ee.svg : '', ents: ents, packets: pk, over: over };
    },
    lora: function (lt, L) {
      var lo = lt >= L[1], one = lt >= L[2];
      var ents = fade(D.Model({ x: LO.llm.x, y: LO.llm.y, mat: 'orange', highlight: true, glow: true }), lo ? 1 - inA(lt, L[1]) : 1);
      if (lo) ents += fade(D.Stack({ x: LO.llm.x, y: LO.llm.y - 42, hu: 40, hv: 40, gap: 16, hot: lt < at(L, 1, .6) ? 0 : 1, layers: [
        { name: 'LoRA adapter: trained', mat: 'orange' }, { name: 'Original weights: frozen', mat: 'blue' }] }), inA(lt, L[1] + .2));
      LO.gpus.forEach(function (g, i) {
        var a = i === 0 ? 1 : (one ? 1 - inA(lt, L[2] + .2) : 1);
        ents += fade(D.Gpu({ x: g.x, y: g.y, memory: [{ f: one && i === 0 ? .6 : .95, mat: 'purple' }], highlight: (i === 0 && one) || (!lo && lt >= L[0] + .8) }), a * inA(lt, L[0] + .6 + i * .25));
      });
      var over = lo ? '' : name(LO.llm, 'Full fine-tuning: every weight', null, 'danger');
      over += pill(224, 128, 'large, costly GPUs', 'danger', lo ? (one ? 0 : 1) : inA(lt, at(L, 0, .55)));
      over += pill(140, 52, 'a single GPU', 'mint', one ? inA(lt, L[2] + .6) : 0);
      over += rail('billions of weights, all trained', 'sand', inA(lt, L[0] + .3), 0);
      over += rail('LoRA: low-rank adaptation', 'ink', inA(lt, at(L, 1, .2)), 1);
      over += rail('a small open model, tuned on a single GPU', 'mint', inA(lt, L[2] + .3), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    order: function (lt, L) {
      var hot = lt < L[1] ? null : lt < at(L, 1, .33) ? 3 : lt < at(L, 1, .66) ? 2 : lt < L[2] ? 1 : lt < L[3] ? 0 : null;
      var ents = D.Stack({ x: -150, y: -110, hot: hot, layers: [
        { name: '4 · Fine-tune: behavior nothing else fixes', mat: 'orange' },
        { name: '3 · Tools: for actions', mat: 'green' },
        { name: '2 · RAG: for facts', mat: 'purple' },
        { name: '1 · Start with a prompt', mat: 'blue' }] });
      var over = rail('so use this order, from the bottom', 'sand', inA(lt, L[0]), 0);
      over += pill(60, 152, 'run evals at every step', 'mint', inA(lt, L[3]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var p = paths(lt, { rag: lt >= L[2] && lt < L[3], ft: lt >= L[1] && lt < L[3] && !(lt >= L[2] && lt < at(L, 2, .5)), hiModel: lt < L[1],
        tuned: lt >= L[1] + 1.2, ftPk: L[1] + .3, ftEnd: L[2], ragPk: L[2] + .2, ragEnd: L[3] });
      var over = p.over;
      over += rail('back to the stiff replies: fix the prompt first', 'ink', inA(lt, L[0] + .2), 0);
      over += pill(LX, TOPY[0], 'tone rules + 2 example replies', 'mint', inA(lt, at(L, 0, .5)));
      over += pill(LX, TOPY[1], 'still stiff? fine-tune, then run evals', 'sand', inA(lt, L[1] + .3));
      over += pill(RX, TOPY[0], 'RAG: changes what the model reads', 'mint', inA(lt, L[2]));
      over += pill(RX, TOPY[1], 'fine-tuning: changes the model itself', 'sand', inA(lt, at(L, 2, .5)));
      over += rail('Facts go in the context. Behavior goes in the weights.', 'mint', inA(lt, L[3]), 2);
      over += rail('next: What an AI engineer does', 'sand', inA(lt, L[4]), 1);
      return { links: p.links, ents: p.ents, packets: p.packets, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
