/* House 3D frames for "What fine-tuning changes" (w11d3-changes).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'Three ways to change a model', break: 'One training set for both?', analogy: 'A new support agent', predict: 'Make a guess', name: 'Name it', guard: 'Its limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (!pts || lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: 200 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // K: the support bot's model -U-> the label trays, -V-> the fee policy (a question about it); the teammate stands by
  var KL = { mate: G.person(-252, 42), model: G.model(-56, -28), trays: G.trays(84, 42), fee: G.docs(84, -98) };
  // F: your passages -U-> your app -V-> the model; your examples -(-U)-> the model
  var FL = { app: G.app(-168, 0), model: G.model(0, -84), docs: G.docs(-280, -56), tab: G.table(126, -21, 4, 2) };
  // B: labeled messages -U-> the model; the fee policy -V-> the model; the model -U-> the label trays
  var BL = { tab: G.table(-224, -56, 4, 2), docs: G.docs(-224, 84), model: G.model(-84, 14), trays: G.trays(56, 84) };
  // A: past tickets -U-> the agent -U-> the label trays; the policy binder -(-V)-> the agent
  var AL = { tickets: G.docs(-196, -56), agent: G.person(-56, 14), binder: G.shelf(84, -56), trays: G.trays(84, 84) };
  // P: 200 examples -U-> one weight (a model) and 3 fee mentions -V-> it; the model -V-> a gauge (label), -U-> a gauge (fee)
  var PL = { tab: G.table(-224, -56, 4, 2), docs: G.docs(-224, 84), model: G.model(-84, 14), gl: G.gauge(56, -56), gf: G.gauge(56, 84) };
  // N: a vector store -(-V)-> the model -U-> the label trays
  var NL = { model: G.model(-56, 0), trays: G.trays(84, 70), vdb: G.vdb(84, -70) };
  // R: eval set -V-> your app -U-> a vector store -V-> the model -U-> a gauge
  var RL = { tab: G.table(-280, 28, 4, 2), app: G.app(-168, -28), vdb: G.vdb(-56, 28), model: G.model(56, -28), gauge: G.gauge(168, 28) };

  function kscene(lt, o) {  // the ask and moral layout
    var L = { mt: D.Connect(KL.model, KL.trays, { variant: 'solid' }), mf: D.Connect(KL.fee, KL.model, { variant: o.rag ? 'solid' : 'dashed' }) };
    var ents = D.Docs({ x: KL.fee.x, y: KL.fee.y, highlight: o.hiF }) + D.Model({ x: KL.model.x, y: KL.model.y, mat: o.tuned ? 'green' : 'blue', highlight: o.hiM }) +
      D.Trays({ x: KL.trays.x, y: KL.trays.y, bins: [{ n: 2 }, { n: 3, hit: o.ok }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 2 }], highlight: o.hiT }) +
      D.Person({ x: KL.mate.x, y: KL.mate.y, role: 'engineer', face: 'right' });
    var over = name(KL.mate, 'teammate', 'user') + name(KL.model, 'the support bot', 'zap') + name(KL.trays, 'six labels') + name(KL.fee, 'the fee policy', 'file');
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = kscene(lt, { hiT: lt < L[1], hiF: lt < L[1] });
      var over = k.over;
      over += fade(P({ x: 230, y: 110, text: 'wrong label', tone: 'danger' }), inA(lt, 0.8));
      over += fade(P({ x: 230, y: -140, text: 'new late fee: unknown', tone: 'danger' }), inA(lt, 1.6));
      over += bub(-200, -60, 'Fine-tune it, and fix both!', 'person', null, inA(lt, L[1]));
      over += rail('Will one fine-tune fix both problems?', 'ink', inA(lt, L[2]));
      over += fade(P({ x: -200, y: 150, text: 'one yes, one no', tone: 'violet' }), inA(lt, L[3] + .4));
      var pk = loop(k.L.mt.pts, lt, 0.4, 99, 1.3, 'back');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { am: D.Connect(FL.app, FL.model, { variant: 'solid' }), da: D.Connect(FL.docs, FL.app, { variant: on(1) ? 'solid' : 'dashed' }), tm: D.Connect(FL.tab, FL.model, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Docs({ x: FL.docs.x, y: FL.docs.y, highlight: on(1) && lt < L[2] }) + D.App({ x: FL.app.x, y: FL.app.y, highlight: lt < L[1] }) +
        fade(D.Table({ x: FL.tab.x, y: FL.tab.y, rows: 4, cols: 2, highlight: on(2) }), .3 + .7 * inA(lt, L[2])) +
        D.Model({ x: FL.model.x, y: FL.model.y, mat: on(2) ? 'green' : 'blue', highlight: on(2) && lt < L[3] });
      var over = name(FL.app, 'your app', 'zap') + name(FL.docs, 'your passages', 'file') + name(FL.tab, 'your examples');
      over += fade(P({ x: 250, y: 60, text: 'prompting: what you send', tone: 'mint' }), inA(lt, L[1] - .2));
      over += fade(P({ x: 250, y: 94, text: 'RAG: what the model reads', tone: 'mint' }), inA(lt, L[1] + 1.4));
      over += fade(P({ x: 250, y: 128, text: 'fine-tuning: the weights move', tone: 'violet' }), inA(lt, L[2] + .6));
      over += rail('What exactly does training keep?', 'ink', inA(lt, L[3]));
      var pk = loop(Ls.am.pts, lt, 0.3, 99, 1.3, 'req') + (on(1) ? loop(Ls.da.pts, lt, L[1] + .4, 99, 1.2, 'msg') : '') + (on(2) ? loop(Ls.tm.pts, lt, L[2] + .4, 99, 1.2, 'mine') : '');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { tm: D.Connect(BL.tab, BL.model, { variant: 'solid' }), dm: D.Connect(BL.docs, BL.model, { variant: 'solid' }), mt: D.Connect(BL.model, BL.trays, { variant: on(1) ? 'solid' : 'dashed' }) };
      var ents = D.Table({ x: BL.tab.x, y: BL.tab.y, rows: 4, cols: 2, highlight: lt < L[1] }) + D.Docs({ x: BL.docs.x, y: BL.docs.y, highlight: lt < L[1] }) +
        D.Model({ x: BL.model.x, y: BL.model.y, mat: on(1) ? 'green' : 'blue', highlight: on(2) }) +
        D.Trays({ x: BL.trays.x, y: BL.trays.y, bins: [{ n: 2 }, { n: 3, hit: on(1) }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 2 }], highlight: on(1) && lt < L[2] });
      var over = name(BL.tab, 'labeled messages') + name(BL.docs, 'the fee policy', 'file') + name(BL.model, 'the model') + name(BL.trays, 'six labels');
      over += rail('The plan: one training set for both', 'ink', span(lt, 0.3, L[3]));
      over += fade(P({ x: 230, y: 150, text: 'labels: right almost every time', tone: 'mint' }), inA(lt, L[1] + .4));
      over += bub(120, -60, 'The late fee is $35.', 'bot', 'wrong', inA(lt, L[2] + .3));
      over += fade(P({ x: 120, y: -4, text: 'the policy says $15 (an example)', tone: 'sand' }), inA(lt, L[2] + 1.6));
      over += rail('One fix worked, and one fix broke.', 'ink', inA(lt, L[3]));
      var pk = loop(Ls.tm.pts, lt, 0.3, L[1], 1.2, 'mine') + loop(Ls.dm.pts, lt, 0.8, L[1], 1.2, 'msg') + (on(1) ? loop(Ls.mt.pts, lt, L[1] + .3, 99, 1.2, 'back') : '');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { ta: D.Connect(AL.tickets, AL.agent, { variant: 'solid' }), at: D.Connect(AL.agent, AL.trays, { variant: on(1) ? 'solid' : 'dashed' }), ba: D.Connect(AL.binder, AL.agent, { variant: on(3) ? 'solid' : 'dashed' }) };
      var ents = D.Docs({ x: AL.tickets.x, y: AL.tickets.y, count: 4, highlight: lt < L[1] }) + D.Shelf({ x: AL.binder.x, y: AL.binder.y, highlight: on(3) && lt < L[4] }) +
        D.Person({ x: AL.agent.x, y: AL.agent.y, role: 'agent', face: 'right', highlight: on(1) && lt < L[2] }) +
        D.Trays({ x: AL.trays.x, y: AL.trays.y, bins: [{ n: 2 }, { n: 3, hit: on(1) }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 2 }] });
      var over = name(AL.tickets, 'past tickets', 'file') + name(AL.agent, 'a new support agent', 'user') + name(AL.trays, 'the right label') + name(AL.binder, 'the policy binder');
      over += fade(P({ x: -200, y: 150, text: 'a fee from three tickets: half remembered', tone: 'danger' }), span(lt, L[2] + .2, L[3]));
      over += col([['the practice = fine-tuning', 'violet'], ['the tickets = your examples', 'violet'], ['the habit = the label set', 'mint'], ['the binder = RAG', 'sand']], 280, -40, lt, L[3], .8);
      over += rail('Where it breaks: a person learns a new fee from one email.', 'ink', inA(lt, L[4]));
      var pk = loop(Ls.ta.pts, lt, 0.3, 99, 1.2, 'mine') + (on(1) ? loop(Ls.at.pts, lt, L[1] + .3, 99, 1.2, 'back') : '') + (on(3) ? loop(Ls.ba.pts, lt, L[3] + .8, 99, 1.2, 'msg') : '');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { tm: D.Connect(PL.tab, PL.model, { variant: 'solid' }), dm: D.Connect(PL.docs, PL.model, { variant: 'solid' }), ml: D.Connect(PL.model, PL.gl, { variant: on(3) ? 'solid' : 'dashed' }), mf: D.Connect(PL.model, PL.gf, { variant: on(4) ? 'solid' : 'dashed' }) };
      var grow = function (t0, to) { return .05 + (to - .05) * cl((lt - t0) / 2.5); };
      var ents = D.Table({ x: PL.tab.x, y: PL.tab.y, rows: 4, cols: 2, hl: [0, 1, 2, 3], highlight: on(1) && lt < L[2] }) + D.Docs({ x: PL.docs.x, y: PL.docs.y, count: 1 }) +
        D.Model({ x: PL.model.x, y: PL.model.y, mat: 'green', highlight: on(2) && lt < L[3] }) +
        D.Gauge({ x: PL.gl.x, y: PL.gl.y, value: on(3) ? grow(L[3], .92) : .05, highlight: on(3) && lt < L[4] }) + D.Gauge({ x: PL.gf.x, y: PL.gf.y, value: on(4) ? grow(L[4], .12) : .05, highlight: on(4) });
      var over = name(PL.tab, 'the label pattern') + name(PL.docs, 'the fee', 'file') + name(PL.model, 'one weight');
      over += fade(P({ x: -224, y: -110, text: 'in all 200 examples', tone: 'mint' }) + P({ x: -224, y: 172, text: 'in only 3 examples', tone: 'sand' }), inA(lt, L[1] + .3));
      over += fade(P({ x: 0, y: 150, text: 'pause: which one moves the weight more?', tone: 'violet' }), span(lt, L[2] + .2, L[3]));
      over += fade(name(PL.gl, '200 tiny pushes: a habit', null, 'mint'), inA(lt, L[3] + .5));
      over += fade(name(PL.gf, '3 pushes: a blur, no source', null, 'danger'), inA(lt, L[4] + .5));
      var pk = loop(Ls.tm.pts, lt, 0.3, 99, 0.9, 'mine') + loop(Ls.dm.pts, lt, 0.6, L[3], 3.5, 'msg') + (on(3) ? loop(Ls.ml.pts, lt, L[3] + .3, 99, 1.0, 'mine') : '');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { vm: D.Connect(NL.vdb, NL.model, { variant: 'solid' }), mt: D.Connect(NL.model, NL.trays, { variant: 'solid' }) };
      var ents = D.VectorDB({ x: NL.vdb.x, y: NL.vdb.y, highlight: on(1) && lt < L[2] }) + D.Model({ x: NL.model.x, y: NL.model.y, mat: 'green', highlight: lt < L[1] }) +
        D.Trays({ x: NL.trays.x, y: NL.trays.y, bins: [{ n: 2 }, { n: 3, hit: true }, { n: 1 }, { n: 2 }, { n: 1 }, { n: 2 }], highlight: on(1) && lt < L[2] });
      var over = name(NL.model, 'the model') + name(NL.vdb, 'RAG: facts', 'file', 'sand') + name(NL.trays, 'fine-tune: habits', null, 'mint');
      over += rail('Fine-tune for habits, and use RAG for facts.', 'ink', inA(lt, 0.3));
      over += fade(P({ x: 250, y: 140, text: 'habits: syntax, style, rules', tone: 'mint' }) + P({ x: 250, y: -150, text: 'facts: fees, cutoff times', tone: 'sand' }), inA(lt, L[1] + .4));
      over += col([['SFT: copies examples', 'violet'], ['DPO: better and worse pairs', 'violet'], ['RFT: learns from a grader', 'violet']], -250, -40, lt, L[2] + .6, 1.4);
      var pk = loop(Ls.vm.pts, lt, 0.4, 99, 1.3, 'msg') + loop(Ls.mt.pts, lt, 0.9, 99, 1.3, 'back');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Ls = { ta: D.Connect(RL.tab, RL.app, { variant: 'solid' }), av: D.Connect(RL.app, RL.vdb, { variant: 'solid' }), vm: D.Connect(RL.vdb, RL.model, { variant: 'solid' }), mg: D.Connect(RL.model, RL.gauge, { variant: 'solid' }) };
      var ents = D.Table({ x: RL.tab.x, y: RL.tab.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: on(1) && lt < L[2] }) + D.App({ x: RL.app.x, y: RL.app.y, highlight: on(1) && lt < L[2] }) +
        D.VectorDB({ x: RL.vdb.x, y: RL.vdb.y }) + D.Model({ x: RL.model.x, y: RL.model.y, mat: 'green', highlight: on(3) }) + D.Gauge({ x: RL.gauge.x, y: RL.gauge.y, value: .8 });
      var over = name(RL.tab, '1. eval set') + name(RL.app, '2. prompting') + name(RL.vdb, '3. RAG for facts') + name(RL.model, '4. fine-tune') + name(RL.gauge, 'a measured gap');
      over += rail('Fine-tune every habit? Not always.', 'ink', inA(lt, 0.3));
      over += col([['no evals: no way to tell', 'danger'], ['documents are not input and output pairs', 'danger'], ['a new base model: train again', 'sand']], 210, 128, lt, L[1] + .3, 0);
      var pk = loop(Ls.ta.pts, lt, 0.3, 99, 1.2, 'mine') + loop(Ls.av.pts, lt, 0.9, 99, 1.2, 'req') + loop(Ls.vm.pts, lt, 1.5, 99, 1.2, 'req') + loop(Ls.mg.pts, lt, 2.1, 99, 1.2, 'slow');
      return { links: links(Ls), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = kscene(lt, { tuned: true, ok: true, rag: on(1), hiT: lt < L[1], hiF: on(1) && lt < L[2] });
      var over = k.over;
      over += fade(P({ x: 230, y: 110, text: 'labels: a habit, so fine-tune', tone: 'mint' }), inA(lt, 0.6));
      over += bub(180, 0, 'The late fee is $15.', 'bot', 'right', inA(lt, L[1] + .5), 'tl');
      over += fade(P({ x: 250, y: -100, text: 'the fee: a fact, so RAG', tone: 'sand' }), inA(lt, L[1] + .3));
      over += rail('Training shapes how the model acts. Retrieval supplies what it knows.', 'ink', span(lt, L[2], L[4]));
      over += rail('Measure first, and train only for the gap that you found.', 'mint', span(lt, L[3], L[4]), 1);
      over += rail('Next: when a gap is worth a fine-tune', 'sand', inA(lt, L[4]));
      var pk = loop(k.L.mt.pts, lt, 0.3, 99, 1.3, 'back') + (on(1) ? loop(k.L.mf.pts, lt, L[1] + .3, 99, 1.3, 'msg') : '');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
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
