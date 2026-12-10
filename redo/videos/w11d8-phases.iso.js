/* House 3D frames for "Prefill and decode: why memory decides" (w11d8-phases).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Numbers: H100 SXM, 3.35 TB/s and about 1,000 trillion dense bf16 operations per second; an 8B model in bf16 is 16 GB.
   The timings of the support bot (a twentieth of a second for 2,000 prompt tokens, over a second for 200 reply tokens)
   are rough, and the script says so; 125 tokens per second is the 60% of the ceiling from the worked example. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'More math?', analogy: 'A cook and a pantry', predict: 'Make a guess', name: 'Name it', guard: 'Three points', moral: 'The moral' };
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
  function burst(pts, lt, t0, t1, kind, n) {  // a quick run of packets: many tokens in one pass
    n = n || 4; var out = ''; for (var i = 0; i < n; i++) out += loop(pts, lt, t0 + i * .16, t1, 1.0, kind, false, null, .9); return out;
  }
  function name(o, text, icon, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function mem(w, kv) { return [{ f: w, mat: 'purple' }, { f: kv == null ? .08 : kv, mat: 'yellow' }]; }

  // layouts (top-face centres on grid nodes)
  // A: the prompt -U-> the model -V-> the reply -U-> the stopwatch; GPU memory -V-> the model (moral only)
  var AL = { prompt: G.docs(-280, -28), model: G.model(-168, 28), reply: { x: -56, y: -28, a: 51, t: 15, hu: 11, hv: 40 }, sw: G.stopwatch(56, 28), gpu: G.gpu(-280, 84) };
  // F: the weights (GPU memory) -V-> the model -U-> one new token
  var FL = { gpu: G.gpu(-252, 28), model: G.model(-140, -28), tok: G.brick(-28, 28, 1) };
  // B: the model -V-> the paper stopwatch, -U-> the real stopwatch
  var BL = { model: G.model(-224, 0), paper: G.stopwatch(-112, -56), real: G.stopwatch(-112, 56) };
  // N: the pantry (shelf) -U-> the hall (belt) -U-> the cook -V-> the plates
  var NL = { pantry: G.shelf(-336, -70), hall: G.conveyor(-224, -14, 6, 'U'), cook: G.person(-112, 42), plate: G.table(28, -28, 1, 1), party: G.table(28, -28, 4, 5) };
  // P: GPU memory -V-> the model -U-> the stopwatch
  var PL = { gpu: G.gpu(-252, 28), model: G.model(-140, -28), sw: G.stopwatch(-28, 28) };
  // M: GPU memory -V-> the decode chip, -U-> the prefill chip
  var ML = { gpu: G.gpu(-280, 28), dec: G.model(-168, -28), pre: G.model(-168, 84) };
  // R: GPU memory -V-> the model -U-> the batch (a table of users)
  var RL = { gpu: G.gpu(-280, 28), model: G.model(-168, -28), batch: G.table(-56, 28, 4, 3) };

  function bot(lt, o) {  // the prompt, the model, the reply and the stopwatch (scenes ask and moral)
    o = o || {};
    var gpuA = o.gpu || 0;
    var Lk = { pm: D.Connect(AL.prompt, AL.model, { variant: 'solid' }), mr: D.Connect(AL.model, AL.reply, { variant: 'solid' }),
      rs: D.Connect(AL.reply, AL.sw, { variant: o.timed ? 'solid' : 'dashed' }), gm: gpuA > 0 ? D.Connect(AL.gpu, AL.model, { variant: 'solid' }) : null };
    var ents = D.Docs({ x: AL.prompt.x, y: AL.prompt.y, count: 3, highlight: o.hiP }) +
      D.Model({ x: AL.model.x, y: AL.model.y }) +
      D.Brick({ x: AL.reply.x, y: AL.reply.y, n: 3, mat: 'green', label: 'reply', highlight: o.hiR }) +
      fade(D.Stopwatch({ x: AL.sw.x, y: AL.sw.y, value: o.sw == null ? .2 : o.sw, highlight: o.hiS }), o.swA == null ? 1 : o.swA) +
      fade(D.Gpu({ x: AL.gpu.x, y: AL.gpu.y, memory: mem(.5), highlight: o.hiG }), gpuA);
    var over = P({ x: AL.prompt.x - 8, y: AL.prompt.y - 40, text: 'prompt: 2,000 tokens', icon: 'file', tone: 'plain' }) + name(AL.model, 'the model') + P({ x: AL.reply.x + 104, y: AL.reply.y - 30, text: 'reply: 200 tokens', tone: 'plain' }) +
      fade(name(AL.gpu, 'GPU memory'), gpuA);
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { hiP: on(1) && lt < L[2], hiR: on(2) && lt < L[3], hiS: on(1) && lt < L[3], timed: on(1), swA: inA(lt, L[1]), sw: on(2) ? .8 : .05 });
      var over = c.over;
      over += fade(P({ x: AL.sw.x + 96, y: AL.sw.y + 42, text: 'prompt: about 0.05 s', tone: 'mint' }), inA(lt, L[1] + .8));
      over += fade(P({ x: AL.sw.x + 96, y: AL.sw.y + 76, text: 'reply: over 1 s', tone: 'danger' }), inA(lt, L[2] + .4));
      over += fade(P({ x: AL.sw.x + 96, y: AL.sw.y + 110, text: 'rough timings, one H100', tone: 'sand' }), inA(lt, L[1] + 2.2));
      over += rail('Why does writing cost more than reading?', 'violet', inA(lt, L[3]));
      var pk = burst(c.L.pm.pts, lt, .4, L[2], 'req', 4) + loop(c.L.mr.pts, lt, .9, 99, 1.4, 'back', false, null, .9);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gm: D.Connect(FL.gpu, FL.model, { variant: 'solid' }), mt: D.Connect(FL.model, FL.tok, { variant: on(1) ? 'solid' : 'dashed' }) };
      var ents = D.Gpu({ x: FL.gpu.x, y: FL.gpu.y, memory: mem(.5), highlight: on(2) && lt < L[3] }) +
        D.Model({ x: FL.model.x, y: FL.model.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Brick({ x: FL.tok.x, y: FL.tok.y, n: 1, mat: 'green', highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = rail('What you know: a model is a file of weights', 'ink', inA(lt, 0.3)) + name(FL.gpu, 'the weights') + P({ x: FL.model.x, y: FL.model.y - 42, text: 'every layer', tone: 'plain' });
      over += fade(P({ x: FL.tok.x + 92, y: FL.tok.y - 12, text: 'one pass, one token', tone: 'mint' }), inA(lt, L[1] + .4));
      over += fade(P({ x: FL.gpu.x - 30, y: FL.gpu.y - 52, text: '8B in bf16: 16 GB', tone: 'violet' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 230, y: 40, text: 'a bigger model: slower words', tone: 'sand' }), inA(lt, L[3] + .3));
      var pk = (on(1) ? loop(Lk.gm.pts, lt, L[1] + .2, 99, 1.2, 'mine') + loop(Lk.mt.pts, lt, L[1] + 1.4, 99, 1.2, 'back', false, null, .5) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mp: on(3) ? D.Connect(BL.model, BL.paper, { variant: 'solid' }) : null, mr: on(3) ? D.Connect(BL.model, BL.real, { variant: 'solid' }) : null };
      var ents = D.Model({ x: BL.model.x, y: BL.model.y, highlight: on(1) && lt < L[3] }) +
        fade(D.Stopwatch({ x: BL.paper.x, y: BL.paper.y, value: .05, highlight: on(3) && lt < L[3] + 2.5 }), inA(lt, L[3])) +
        fade(D.Stopwatch({ x: BL.real.x, y: BL.real.y, value: .9, highlight: lt >= L[3] + 2.5 }), inA(lt, L[3] + 2.2));
      var over = rail('The obvious fix: a chip with more math', 'sand', inA(lt, 0.3)) + P({ x: BL.model.x - 20, y: BL.model.y - 44, text: 'H100: 1,000 trillion ops/s', tone: on(1) ? 'violet' : 'plain' });
      over += col([['about 2 operations per weight', 'plain'], ['16 billion per token', 'plain']], 220, -64, lt, L[2] + .3, 1.6);
      over += fade(P({ x: BL.paper.x + 128, y: BL.paper.y - 16, text: 'on paper: 60,000 tokens/s', tone: 'mint' }), inA(lt, L[3] + .4));
      over += fade(P({ x: BL.real.x + 128, y: BL.real.y + 18, text: 'real: about 125 tokens/s', tone: 'danger' }), inA(lt, L[3] + 2.5));
      over += rail('Well, something else sets the pace', 'ink', inA(lt, L[4] + .2), 1);
      var pk = (Lk.mp ? loop(Lk.mp.pts, lt, L[3] + .4, 99, .7, 'back', false, null, .1) : '') + (Lk.mr ? loop(Lk.mr.pts, lt, L[3] + 2.6, 99, 1.6, 'back', false, null, 1.2) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ph: D.Connect(NL.pantry, NL.hall, { variant: 'solid' }), hc: D.Connect(NL.hall, NL.cook, { variant: 'solid' }),
        cp: on(2) ? D.Connect(NL.cook, on(3) ? NL.party : NL.plate, { variant: 'solid' }) : null };
      var party = on(3), items = Math.floor(lt * 1.2) % 2 ? ['yellow'] : ['yellow', 'yellow'];
      var ents = D.Shelf({ x: NL.pantry.x, y: NL.pantry.y, highlight: lt < L[1] }) +
        D.Conveyor({ x: NL.hall.x, y: NL.hall.y, cells: 6, axis: 'U', items: items, highlight: on(1) && lt < L[2] }) +
        D.Person({ x: NL.cook.x, y: NL.cook.y, role: 'person', face: 'right', highlight: on(2) && lt < L[3] }) +
        fade(D.Table({ x: NL.party.x, y: NL.party.y, rows: party ? 4 : 1, cols: party ? 5 : 1, header: false, highlight: on(3) && lt < L[4] }), inA(lt, L[2]));
      var over = rail('A fast cook, a tiny counter, a long hall', 'ink', inA(lt, 0.3)) + name(NL.pantry, 'the pantry') + name(NL.cook, 'the cook');
      over += fade(P({ x: NL.hall.x + 20, y: NL.hall.y - 44, text: 'one trolley trip per ingredient', tone: 'sand' }), span(lt, L[1] + .3, L[4]));
      over += fade(name(party ? NL.party : NL.plate, party ? '2,000 plates, one trip' : 'one plate', null, party ? 'mint' : 'plain'), inA(lt, L[2] + .3));
      over += col([['cook = the math units', 'plain'], ['pantry = GPU memory', 'violet'], ['hall = the bandwidth', 'violet']], 260, -64, lt, L[4] + .2, 1.6);
      over += col([['counter = on-chip memory: tens of MB', 'plain']], 260, 38, lt, L[5] + .2);
      over += col([['party = prefill', 'mint'], ['one plate per trip = decode', 'danger']], 260, 72, lt, L[6] + .1, 1.2);
      over += rail('Where it breaks: the chip streams layer by layer', 'danger', inA(lt, L[7] + .3), 1);
      var pk = loop(Lk.ph.pts, lt, 0.4, 99, 1.4, 'mine') + loop(Lk.hc.pts, lt, 1.1, 99, 1.4, 'mine') +
        (Lk.cp ? (party ? burst(Lk.cp.pts, lt, L[3] + .2, 99, 'back', 4) : loop(Lk.cp.pts, lt, L[2] + .3, L[3], 1.0, 'back', false, null, .9)) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gm: D.Connect(PL.gpu, PL.model, { variant: 'solid' }), ms: D.Connect(PL.model, PL.sw, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Gpu({ x: PL.gpu.x, y: PL.gpu.y, memory: mem(.5), highlight: lt < L[2] }) +
        D.Model({ x: PL.model.x, y: PL.model.y }) +
        D.Stopwatch({ x: PL.sw.x, y: PL.sw.y, value: on(2) ? .3 : 0, highlight: on(2) });
      var over = name(PL.gpu, 'the hall: 3.35 TB/s', null, 'violet') + name(PL.model, 'the model');
      over += fade(P({ x: PL.model.x + 120, y: PL.model.y - 22, text: '16 GB per token', tone: 'sand' }), inA(lt, L[1] + .2));
      over += rail('Pause and guess: tokens per second, at most?', 'violet', span(lt, L[1] + 2, L[2] + 1.5));
      over += fade(name(PL.sw, '3.35 TB/s ÷ 16 GB ≈ 210 tokens/s', null, 'mint'), inA(lt, L[2] + .3));
      over += col([['real servers: about 60% of it', 'sand'], ['one user: about 125 tokens/s', 'plain']], 230, -40, lt, L[3] + .3, 1.6);
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.3, 'mine') + (on(2) ? loop(Lk.ms.pts, lt, L[2] + .3, 99, 1.2, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gd: D.Connect(ML.gpu, ML.dec, { variant: 'solid' }), gp: on(2) ? D.Connect(ML.gpu, ML.pre, { variant: 'solid' }) : null };
      var ents = D.Gpu({ x: ML.gpu.x, y: ML.gpu.y, memory: mem(.5) }) +
        D.Model({ x: ML.dec.x, y: ML.dec.y, mat: 'orange', highlight: lt < L[2] }) +
        fade(D.Model({ x: ML.pre.x, y: ML.pre.y, highlight: on(2) }), inA(lt, L[2]));
      var over = rail('The name: memory bound', 'ink', inA(lt, 0.3)) + name(ML.gpu, 'GPU memory');
      over += P({ x: ML.dec.x + 132, y: ML.dec.y - 18, text: 'decode: memory bound, waits', tone: 'danger' });
      over += col([['the chip: about 300 ops per byte', 'violet'], ['decode: about 1 op per byte', 'danger']], 230, -84, lt, L[1] + .2, 1.6);
      over += fade(P({ x: ML.pre.x + 132, y: ML.pre.y + 14, text: 'prefill: compute bound, busy', tone: 'mint' }), inA(lt, L[2] + .3));
      over += col([['thousands of tokens per read', 'mint']], 230, -16, lt, L[2] + 1.2);
      var pk = loop(Lk.gd.pts, lt, .4, 99, 1.4, 'mine', false, null, .8) + (Lk.gp ? burst(Lk.gp.pts, lt, L[2] + .2, 99, 'mine', 4) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { gm: D.Connect(RL.gpu, RL.model, { variant: 'solid' }), mb: on(3) ? D.Connect(RL.model, RL.batch, { variant: 'solid' }) : null };
      var ents = D.Gpu({ x: RL.gpu.x, y: RL.gpu.y, memory: on(2) ? mem(.13, .06) : mem(.5), highlight: on(2) && lt < L[3] }) +
        D.Model({ x: RL.model.x, y: RL.model.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Table({ x: RL.batch.x, y: RL.batch.y, rows: 4, cols: 3, header: false, hl: [0, 1, 2, 3], highlight: on(3) }), inA(lt, L[3]));
      var over = rail('A faster chip: a waste of money?', 'sand', inA(lt, 0.3)) + name(RL.model, 'the model');
      over += fade(name(RL.gpu, on(2) ? '4-bit: a quarter of the bytes' : 'bf16 weights', null, on(2) ? 'mint' : 'plain'), 1);
      over += col([['1. prefill: more math, first token sooner', 'mint']], 220, -84, lt, L[1] + .3);
      over += col([['2. decode: fewer bytes per step', 'mint']], 220, -50, lt, L[2] + .3);
      over += col([['3. a batch: one read, many users', 'mint']], 220, -16, lt, L[3] + .3);
      over += fade(name(RL.batch, 'the batch: 4 users'), inA(lt, L[3] + .3));
      var pk = loop(Lk.gm.pts, lt, .4, 99, 1.3, 'mine') + (Lk.mb ? burst(Lk.mb.pts, lt, L[3] + .3, 99, 'back', 4) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = bot(lt, { gpu: 1, timed: true, hiG: on(2), sw: .8 });
      var over = c.over;
      over += fade(P({ x: AL.sw.x + 96, y: AL.sw.y + 42, text: 'prompt: one trip, all 2,000', tone: 'mint' }), inA(lt, L[1] + .3));
      over += fade(P({ x: AL.sw.x + 96, y: AL.sw.y + 76, text: 'reply: one trip per token', tone: 'danger' }), inA(lt, L[1] + 2.4));
      over += rail('Decode waits on memory', 'violet', span(lt, L[2] + .3, L[4]));
      over += rail('Move fewer bytes, or share each trip', 'ink', span(lt, L[2] + 2.2, L[4]), 1);
      over += rail('Next: measure speed, and price a token', 'sand', inA(lt, L[4]));
      var pk = loop(c.L.gm.pts, lt, .4, 99, 1.2, 'mine', false, null, .9) + loop(c.L.mr.pts, lt, 1.6, 99, 1.2, 'back', false, null, .9);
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
