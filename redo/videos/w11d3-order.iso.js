/* House 3D frames for "Fine-tune or not? The order of steps" (w11d3-order).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Worth a fine-tune?', case: 'The case for it', signs: 'Signs that point to it', break: 'Train on the docs?', analogy: 'A checklist and a test', corbitt: 'You probably do not need it', predict: 'Make a guess', name: 'The order of steps', guard: 'The hidden cost', moral: 'The moral' };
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a == null ? 1 : a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // Q: the support bot -V-> a gauge (the gap that you found); the teammate stands by
  var QL = { bot: G.person(-126, 35), gauge: G.gauge(14, -35), mate: G.person(-294, -35) };
  // C: your examples -V-> the base model -V-> a smaller model; the model -U-> coins; a stopwatch
  var CL = { docs: G.docs(-238, 49), model: G.model(-98, -21), small: G.model(42, -91), coins: G.coins(98, 77, 2), clock: G.stopwatch(308, 70) };
  // S: a form of if-then rules, a balance (better and worse pairs), a bar chart (what the managers chose)
  var SL = { form: G.form(-238, 63), scales: G.scales(-42, 21), chart: G.odds(154, 21, 2, 4, 'U') };
  // B: the product documents -V-> the model; a table of pairs
  var BL = { docs: G.docs(-224, 42), model: G.model(-84, -28), table: G.table(112, 56, 2, 3) };
  // A: the checklist -V-> the agent -U-> twenty test tickets; an hourglass (weeks of practice)
  var AL = { form: G.form(-70, -49), agent: G.person(-210, 21), table: G.table(-70, 91, 3, 4), glass: G.hourglass(126, 21) };
  // K: an engineer -V-> a prompted model; three limits: coins, a stopwatch, a gauge
  var KL = { eng: G.person(-238, 35), model: G.model(-98, -35), coins: G.coins(70, 49, 2), clock: G.stopwatch(182, -7), gauge: G.gauge(238, 91) };
  // O: the steps as a stack of four slabs (the eval set at the bottom)
  var OS = { x: -84, y: -56 };
  // T: the base model -V-> the fine-tune -U-> an hourglass (train again)
  var TL2 = { base: G.model(-168, 14), ft: G.model(-28, -56), glass: G.hourglass(112, 14) };

  var STEPS = ['fine-tune: only for a measured gap', 'RAG: if the model needs facts', 'prompting: pushed as far as it goes', 'the eval set'];
  function steps(lt, o) {  // the stack; o.names: how many names show, from the bottom; o.hot: the lit slab
    var layers = STEPS.map(function (n, i) {
      var shown = (3 - i) < o.names;
      return { name: shown ? (4 - i) + '. ' + n : '?', mat: i === 3 ? 'green' : (i === 0 ? 'orange' : 'blue'), tone: shown && i === 3 ? 'mint' : 'plain' };
    });
    return D.Stack({ x: OS.x, y: OS.y, hu: 34, hv: 34, t: 10, gap: 20, layers: layers, hot: o.hot, side: 'right' });
  }

  var S = {
    pickup: function (lt, L) {
      var bg = D.Connect(QL.bot, QL.gauge, { variant: 'solid' });
      var ents = D.Person({ x: QL.bot.x, y: QL.bot.y, role: 'bot', face: 'right' }) + D.Gauge({ x: QL.gauge.x, y: QL.gauge.y, value: .62, highlight: lt > 1.6 }) + D.Person({ x: QL.mate.x, y: QL.mate.y, role: 'engineer', face: 'right' });
      var over = name(QL.bot, 'the support bot') + pill(QL.gauge.x + 120, QL.gauge.y + 10, 'the gap that you found', 'sand', 1) + name(QL.mate, 'teammate', 'user');
      over += rail('Measure first. Train only for the gap that you found.', 'ink', span(lt, .3, 3.6));
      over += rail('When is a gap worth a fine-tune? What comes before it?', 'violet', inA(lt, 3.8));
      var pk = loop(bg.pts, lt, .6, 99, 1.4, 'req');
      return { links: bg.svg, ents: ents, packets: pk, over: over };
    },
    case: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dm: D.Connect(CL.docs, CL.model, { variant: 'solid' }), mc: on(1) ? D.Connect(CL.model, CL.coins, { variant: 'solid' }) : null, ms: on(2) ? D.Connect(CL.model, CL.small, { variant: 'solid' }) : null };
      var ents = D.Docs({ x: CL.docs.x, y: CL.docs.y, count: 9, highlight: lt < L[1] }) + D.Model({ x: CL.model.x, y: CL.model.y, mat: 'blue' }) +
        fade(D.Coins({ x: CL.coins.x, y: CL.coins.y, stacks: [5, 2], highlight: on(1) && lt < L[2] }) + D.Stopwatch({ x: CL.clock.x, y: CL.clock.y, value: .25 }), inA(lt, L[1] + .2)) +
        fade(D.Model({ x: CL.small.x, y: CL.small.y, mat: 'green', highlight: on(2) }), inA(lt, L[2]));
      var over = name(CL.docs, 'more examples than fit in a prompt', null, 'sand') + name(CL.model, 'the model', 'file');
      over += rail('The fine-tuning guide from OpenAI: the benefits', 'ink', span(lt, .3, L[2] + 4));
      over += fade(name(CL.coins, 'shorter prompts: less cost per call', null, 'mint') + name(CL.clock, 'and returns sooner', null, 'mint'), inA(lt, L[1] + .6));
      over += pill(CL.small.x + 150, CL.small.y + 10, 'a smaller model: one narrow task', 'mint', inA(lt, L[2] + .2), 'file');
      over += rail('Your examples train the model once, not in every request', 'violet', inA(lt, L[2] + 4.2));
      var pk = loop(Lk.dm.pts, lt, .6, L[1] + 2, 1.2, 'write') + (Lk.mc ? loop(Lk.mc.pts, lt, L[1] + .6, 99, 1.4, 'req') : '') + (Lk.ms ? loop(Lk.ms.pts, lt, L[2] + .4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    signs: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var nr = Math.max(1, Math.min(5, Math.round(1 + 4 * cl((lt - .8) / 4))));
      var rows = []; for (var i = 0; i < nr; i++) rows.push({ label: 'if', mark: i > 2 ? 'bad' : null });
      var ents = D.Form({ x: SL.form.x, y: SL.form.y, rows: rows, highlight: lt < 5 }) + fade(D.Scales({ x: SL.scales.x, y: SL.scales.y, tilt: 1, left: 'orange', right: 'green', highlight: on(1) && lt < L[2] }), inA(lt, L[1] + 2.4)) +
        fade(D.Odds({ x: SL.chart.x, y: SL.chart.y, axis: 'U', gap: 4, max: 110, bars: [{ label: 'the model', p: .67, t: '2' }, { label: 'agents', p: .33, t: '1' }], pct: true, pick: 0, highlight: on(2) }), inA(lt, L[2] + 2));
      var over = name(SL.form, 'a prompt full of if-then rules');
      over += col([['the prompt keeps growing with rules', 'plain'], ['a narrow domain: a 7B model can win', 'plain']], -150, -150, lt, .6, 3.4);
      over += col([['low latency, or data that must stay inside', 'plain'], ['pairs of better and worse answers', 'violet']], 150, -150, lt, L[1] + .2, 2.4);
      over += fade(name(SL.scales, 'about 200 pairs'), inA(lt, L[2] + .4));
      over += pill(SL.chart.x + 20, G.under(SL.chart) + 8, 'blind tests: managers chose the model, about 2 to 1', 'mint', inA(lt, L[2] + 3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var dm = D.Connect(BL.docs, BL.model, { variant: on(1) ? 'cut' : 'solid' });
      var ents = D.Docs({ x: BL.docs.x, y: BL.docs.y, count: 12, highlight: lt < L[1] }) + D.Model({ x: BL.model.x, y: BL.model.y, mat: 'blue' }) +
        fade(D.Table({ x: BL.table.x, y: BL.table.y, rows: 3, cols: 2, highlight: on(1) }), inA(lt, L[1] + 1));
      var over = name(BL.docs, 'hundreds of pages of product documents') + name(BL.model, 'the model', 'file');
      over += rail('The obvious plan: train on all of them', 'ink', span(lt, .3, L[1]));
      over += rail('Documents are not pairs of an input and an output', 'danger', inA(lt, L[1]));
      over += fade(name(BL.table, 'what training needs: input and output pairs', null, 'mint'), inA(lt, L[1] + 1.2));
      over += col([['requirements that change often', 'danger'], ['a broad scope: a general chatbot', 'danger']], -200, -110, lt, L[1] + 5, 2);
      var pk = on(1) ? '' : loop(dm.pts, lt, .6, 99, 1.2, 'write');
      return { links: dm.svg, ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { fa: D.Connect(AL.form, AL.agent, { variant: 'solid' }), at: lt > 4 ? D.Connect(AL.agent, AL.table, { variant: 'solid' }) : null };
      var ents = D.Person({ x: AL.agent.x, y: AL.agent.y, role: 'agent', face: 'right', highlight: lt < 2 }) + D.Form({ x: AL.form.x, y: AL.form.y, rows: [{ label: 'step', mark: 'ok' }, { label: 'step', mark: 'ok' }, {}], highlight: lt > 2 && lt < 4.6 }) +
        fade(D.Table({ x: AL.table.x, y: AL.table.y, rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'], highlight: lt > 4.6 && lt < L[1] }), inA(lt, 4.4)) +
        D.Hourglass({ x: AL.glass.x, y: AL.glass.y, dim: lt < L[1] + 7, highlight: lt > L[1] + 7 });
      var over = name(AL.agent, 'the new support agent') + name(AL.form, 'a clear checklist') + fade(name(AL.table, '20 real tickets'), inA(lt, 4.6)) + name(AL.glass, 'weeks of practice', null, lt > L[1] + 7 ? 'sand' : 'plain');
      over += col([['the checklist = the prompt', 'mint'], ['the 20 tickets = the eval set', 'mint'], ['the practice = the fine-tune', 'mint']], 180, -150, lt, L[1] + .4, 1.6);
      over += pill(-200, -150, 'practice only for a gap that the test showed', 'violet', inA(lt, L[1] + 7.2));
      var pk = loop(Lk.fa.pts, lt, 1.6, 4.4, 1.2, 'req') + (Lk.at ? loop(Lk.at.pts, lt, 4.8, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    corbitt: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var em = D.Connect(KL.eng, KL.model, { variant: 'solid' }), lim = on(1) ? (lt - L[1]) : -1;
      var ents = D.Person({ x: KL.eng.x, y: KL.eng.y, role: 'engineer', face: 'right' }) + D.Model({ x: KL.model.x, y: KL.model.y, mat: 'blue', highlight: lt < L[1] }) +
        fade(D.Coins({ x: KL.coins.x, y: KL.coins.y, stacks: [6, 9], highlight: lim > 1.6 && lim < 3.4 }), inA(lt, L[1] + 1.6)) +
        fade(D.Stopwatch({ x: KL.clock.x, y: KL.clock.y, value: .85, highlight: lim > 3.4 && lim < 5.2 }), inA(lt, L[1] + 3.4)) +
        fade(D.Gauge({ x: KL.gauge.x, y: KL.gauge.y, value: .8, highlight: lim > 5.2 }), inA(lt, L[1] + 5.2));
      var over = name(KL.eng, 'you', 'user') + name(KL.model, 'a prompted model', 'file');
      over += rail('Kyle Corbitt: you probably do not need fine-tuning', 'ink', inA(lt, .3));
      over += pill(-150, -116, 'learn the real task and the real inputs first', 'plain', inA(lt, 4.4));
      over += fade(name(KL.coins, 'cost too high at your volume', null, 'danger'), inA(lt, L[1] + 1.8));
      over += fade(name(KL.clock, 'latency too slow', null, 'danger'), inA(lt, L[1] + 3.6));
      over += fade(name(KL.gauge, 'quality not consistent', null, 'danger'), inA(lt, L[1] + 5.4));
      var pk = loop(em.pts, lt, .6, 99, 1.4, 'req');
      return { links: em.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = steps(lt, { names: on(1) ? 1 : 0, hot: on(1) ? 3 : null });
      var over = rail('Pause and guess: which step comes first?', 'ink', span(lt, .3, L[1]));
      over += pill(-230, 150, 'Hamel Husain: no eval system, no good fine-tune', 'violet', inA(lt, L[1] + 1.6));
      over += pill(200, 150, 'without evals: did the fine-tune help?', 'danger', inA(lt, L[1] + 5));
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var n = lt < 3 ? 1 : (lt < L[1] ? 2 : (lt < L[1] + 3 ? 3 : 4));
      var ents = steps(lt, { names: n, hot: 4 - n });
      var over = rail('The order of steps', 'ink', inA(lt, .3));
      over += pill(-230, 150, 'the eval set: as in Building a test set', 'mint', inA(lt, 2));
      over += pill(-230, 184, 'prompting also tests your evals', 'plain', inA(lt, 6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var gone = lt > 6.4;
      var Lk = { bf: D.Connect(TL2.base, TL2.ft, { variant: gone ? 'cut' : 'solid' }), fg: gone ? D.Connect(TL2.ft, TL2.glass, { variant: 'solid' }) : null };
      var ents = D.Model({ x: TL2.base.x, y: TL2.base.y, mat: 'blue', dim: gone, highlight: lt > 2.4 && lt < 6.4 }) + D.Model({ x: TL2.ft.x, y: TL2.ft.y, mat: 'orange' }) +
        fade(D.Hourglass({ x: TL2.glass.x, y: TL2.glass.y, highlight: true }), inA(lt, 7));
      var over = name(TL2.base, gone ? 'the base: retired' : 'the base model', 'file', gone ? 'danger' : 'plain') + pill(TL2.ft.x, TL2.ft.y - 62, 'your fine-tune', 'sand', 1, 'file');
      over += rail('The hidden cost: maintenance', 'ink', inA(lt, .3));
      over += fade(name(TL2.glass, 'you train again', null, 'danger'), inA(lt, 7.2));
      var pk = gone ? loop(Lk.fg.pts, lt, 7.2, 99, 1.4, 'write') : loop(Lk.bf.pts, lt, 2.6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = steps(lt, { names: 4, hot: on(1) ? null : 0 });
      var over = col([['the evals show the gap', 'mint'], ['the prompt and RAG cannot close it', 'mint'], ['you have real pairs', 'mint']], -230, 120, lt, .8, 1.6);
      over += rail('Evals first, the prompt second, RAG third, training last', 'ink', inA(lt, L[1]));
      over += rail('Next: three narrow tasks, and where you can still train', 'violet', inA(lt, L[1] + 3.4), 1);
      return { links: '', ents: ents, packets: '', over: over };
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
