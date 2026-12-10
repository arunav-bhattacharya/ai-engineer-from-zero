/* House 3D frames for "Workflow or agent?" (w01d5-workflow).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is two ways to cross a city: a train on tracks laid in advance (a workflow) and a taxi driver who picks
   each turn (an agent). The tracks are the library's Conveyor; the taxi driver is a Person at a Signpost. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'An agent for this?', chain: 'Errors compound', train: 'A train and a taxi', rails: 'The assistant on rails', guess: 'Make a guess', name: 'Workflow and agent', test: 'The flowchart test', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), app: G.app(-112, 56), llm: G.model(28, -14) };                       // customer -U(10)-> bot -V(10)-> model
  var Ch = [G.tool(-308, -28), G.tool(-238, 7), G.tool(-168, -28), G.tool(-98, 7), G.tool(-28, -28)];       // five steps: U, V, U, V
  var Od = G.odds(182, 84, 2, 4, 'U');   // all steps right: a falling row, along U
  var Tr = { track: G.conveyor(-196, -42, 8, 'U'), driver: G.person(70, -21), post: G.signpost(140, 14) };   // driver -U(5)-> signpost
  var Rl = { cust: G.person(-308, -42), code: G.app(-210, 7), tool: G.tool(-112, -42), llm: G.model(-14, 7) }; // U, V, U
  var Gs = { wf: G.model(-252, 14), wfc: G.coins(-252, 112, 1), ag: G.model(70, -21), log: G.ledger(168, 28), agc: G.coins(70, 91, 3) }; // agent <-U(7)-> history
  var Nm = { form: G.form(-322, -35), cls: G.model(-238, 7), trays: G.trays(-154, -35), ag: G.model(84, -14), tool: G.tool(182, -63) }; // U, V; agent <-V(7)-> tool
  var Ts = { form: G.form(-238, -7), odds: G.odds(140, 14, 1, 4) };

  function bot(lt, L, o) {
    var a = D.Connect(Rl.cust, Rl.code, {}), b = D.Connect(Rl.code, Rl.tool, {}), c = D.Connect(Rl.tool, Rl.llm, {});
    var ents = D.Person({ x: Rl.cust.x, y: Rl.cust.y, role: 'customer', face: 'right' }) + D.App({ x: Rl.code.x, y: Rl.code.y, highlight: o.hiC }) +
      D.Tool({ x: Rl.tool.x, y: Rl.tool.y, highlight: o.hiT }) + D.Model({ x: Rl.llm.x, y: Rl.llm.y, highlight: o.hiM });
    var over = name(Rl.cust, 'A customer', 'user') + name(Rl.code, 'Your code') + name(Rl.tool, 'Status lookup') + name(Rl.llm, 'One model call', 'zap');
    return { a: a, b: b, c: c, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.cust, A.app, {}), b = D.Connect(A.app, A.llm, { heads: 'both' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' }) + D.App({ x: A.app.x, y: A.app.y, highlight: on(0) && !on(1) }) +
        D.Model({ x: A.llm.x, y: A.llm.y, mat: on(1) ? 'orange' : 'blue', highlight: on(1) && !on(2) });
      var over = name(A.cust, 'A customer', 'user') + name(A.app, 'Support assistant') + name(A.llm, on(1) ? 'An agent?' : 'The model', 'zap');
      over += chat(-210, -112, 'Why did payment P-1003 fail?', 'ask', inA(lt, L[0] + .3));
      over += pill(210, -110, 'the team: “Let us build an agent.”', 'sand', inA(lt, L[1] + .3));
      over += pill(210, -78, 'it sounds modern', 'plain', inA(lt, L[1] + 2.6));
      over += rail('Does the assistant need to choose its own steps?', 'ink', inA(lt, L[2] + 1.6));
      var pk = ride(a.pts, lt, L[0] + 1.6, 1.1, 'req') + ride(b.pts, lt, L[0] + 3, 1.1, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    chain: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var links = '', pk = '', ents = '';
      var bad = on(2) ? 3 : -1;                                  // one step slips once the odds appear
      for (var i = 0; i < 4; i++) { var c = D.Connect(Ch[i], Ch[i + 1], { variant: bad === i + 1 ? 'cut' : 'solid' }); links += c.svg; pk += ride(c.pts, lt, L[0] + 1 + i * .9, .9, 'req'); }
      Ch.forEach(function (o, i) { ents += D.Tool({ x: o.x, y: o.y, mat: i === bad ? 'orange' : 'green', highlight: i === bad }); });
      var bars = [];
      if (lt >= L[1] + 1) bars.push({ label: '1 step', p: .9, t: '90%' });
      if (lt >= L[2] + .4) bars.push({ label: '5 steps', p: .59, t: '59%' });
      ents += D.Odds({ x: Od.x, y: Od.y, axis: 'U', gap: 4, max: 100, pct: true, bars: bars, highlight: on(2) && !on(3) });
      var over = name(Ch[0], 'step 1', 'zap') + name(Ch[4], 'step 5', 'zap') + name(Od, 'All steps right');
      over += rail('A chain of calls: each step can fail', 'ink', inA(lt, L[0] + .4) * (on(3) ? 0 : 1));
      over += pill(-168, 120, 'each step: right 90% of the time', 'plain', inA(lt, L[1] + .3));
      over += pill(-168, 152, 'the steps fail independently', 'plain', inA(lt, L[1] + 2.8));
      over += pill(160, -120, '0.9 × 0.9 × 0.9 × 0.9 × 0.9 = 0.59', 'sand', inA(lt, L[2] + 3));
      over += rail('Errors compound', 'danger', inA(lt, L[3]));
      over += pill(160, -88, 'the wish: fewer steps that can go wrong', 'mint', inA(lt, L[3] + 1.4), 'check');
      return { links: links, ents: ents, packets: pk, over: over };
    },

    train: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var turn = on(2) ? (Math.floor((lt - L[2]) / 1.6) % 2 === 0 ? 'V' : 'U') : null;
      var dr = D.Connect(Tr.driver, Tr.post, {});
      var ents = D.Conveyor({ x: Tr.track.x, y: Tr.track.y, cells: 8, axis: 'U', items: ['blue', 'green', 'orange'], highlight: on(1) && !on(2) }) +
        D.Person({ x: Tr.driver.x, y: Tr.driver.y, role: 'person', shirt: 'orange', face: 'right', highlight: on(2) && !on(3) }) +
        D.Signpost({ x: Tr.post.x, y: Tr.post.y, arms: [{ dir: 'V', label: 'left', on: turn === 'V' }, { dir: 'U', label: 'right', on: turn === 'U' }] });
      var over = pill(Tr.track.x, 30, 'The train: tracks laid in advance', 'plain', inA(lt, L[1] - .2)) + name(Tr.driver, 'The taxi driver', 'user') + name(Tr.post, 'Each turn');
      over += rail('Two ways to cross a city', 'ink', inA(lt, L[0]));
      over += pill(-196, -130, 'every stop known · a timetable', 'mint', inA(lt, L[1] + 2.4), 'clock');
      over += pill(200, -120, 'picks each turn from the road', 'sand', inA(lt, L[2] + .6), 'eye');
      var mp = ['the tracks = code paths that you wrote', 'the train = a workflow', 'the taxi driver = the model in an agent', 'each turn = a tool call that it chooses'];
      var at = [L[3] + .6, L[3] + 2.6, L[3] + 4.4, L[3] + 6.2];
      mp.forEach(function (t, i) { over += pill(i < 2 ? -190 : 190, 140 + 32 * (i % 2), t, 'violet', inA(lt, at[i])); });
      var pk = ride(dr.pts, lt, L[2] + .3, 1.2, 'req');
      return { links: dr.svg, ents: ents, packets: pk, over: over };
    },

    rails: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var noId = on(3);
      var s = bot(lt, L, { hiC: on(1) && lt < L[1] + 3, hiT: lt >= L[1] + 3 && !on(2), hiM: on(2) && !on(3) });
      var over = s.over;
      over += rail('Now put the assistant on rails', 'ink', inA(lt, L[0]));
      over += chat(-250, -150, noId ? 'Why did my payment fail?' : 'Why did P-1003 fail?', 'ask', inA(lt, L[0] + .8));
      over += pill(200, -110, '1 · code finds the ID (a regex)', 'plain', inA(lt, L[1] + .3));
      over += pill(200, -78, '2 · code looks up the status', 'plain', inA(lt, L[1] + 3));
      over += pill(200, -46, '3 · one model call writes one sentence', 'plain', inA(lt, L[2] + .3));
      over += pill(200, 120, 'no loop · the model guesses nothing', 'mint', inA(lt, L[2] + 3.4), 'check');
      over += pill(-200, 150, 'no payment ID in the question', 'danger', inA(lt, L[3] + 2.4), 'x');
      var pk = ride(s.a.pts, lt, L[0] + 1.6, 1, 'req') + ride(s.b.pts, lt, L[1] + 1.6, 1, 'req') + (noId ? '' : ride(s.c.pts, lt, L[2] + .8, 1, 'msg'));
      return { links: s.a.svg + s.b.svg + (noId ? D.Connect(Rl.tool, Rl.llm, { variant: 'cut' }).svg : s.c.svg), ents: s.ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var reveal = on(1), turns = reveal ? 3 : 1;
      var h = D.Connect(Gs.ag, Gs.log, { heads: 'both' });
      var ents = D.Model({ x: Gs.wf.x, y: Gs.wf.y, highlight: reveal && !on(2) }) + D.Coins({ x: Gs.wfc.x, y: Gs.wfc.y, stacks: [2], highlight: reveal && !on(2) }) +
        D.Model({ x: Gs.ag.x, y: Gs.ag.y, mat: 'orange', highlight: on(2) }) + D.Ledger({ x: Gs.log.x, y: Gs.log.y, rows: 2 + 2 * (turns - 1) }) +
        D.Coins({ x: Gs.agc.x, y: Gs.agc.y, stacks: reveal ? [2, 4, 6] : [2], highlight: on(2) });
      var over = name(Gs.wf, 'Workflow: one call', 'zap') + name(Gs.ag, 'Agent: a loop', 'zap') + name(Gs.log, 'The history');
      over += pill(Gs.wfc.x, 168, 'input tokens', 'plain', 1) + pill(Gs.agc.x, 168, 'input tokens', 'plain', 1);
      over += rail('Which run sends fewer input tokens? Pause, and make a guess.', 'ink', inA(lt, L[0] + 3) * (reveal ? 0 : 1));
      over += pill(-252, -120, 'the workflow: the same answer, one call', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(220, -120, 'every turn resends the whole history', 'sand', inA(lt, L[2] + .3));
      over += pill(220, -88, 'each turn costs more than the last', 'danger', inA(lt, L[2] + 3));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += ride(h.pts, lt, L[2] + .4 + k * 1.4, 1.2, 'msg', k % 2 === 1);
      return { links: h.svg, ents: ents, packets: pk, over: over };
    },

    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Nm.form, Nm.cls, {}), b = D.Connect(Nm.cls, Nm.trays, {}), c = D.Connect(Nm.ag, Nm.tool, { heads: 'both' });
      var ents = D.Form({ x: Nm.form.x, y: Nm.form.y, title: 'ticket', highlight: on(2) && !on(3) }) + D.Model({ x: Nm.cls.x, y: Nm.cls.y, highlight: on(2) && !on(3) }) +
        D.Trays({ x: Nm.trays.x, y: Nm.trays.y, highlight: on(2) && !on(3) }) +
        D.Model({ x: Nm.ag.x, y: Nm.ag.y, mat: 'orange', highlight: on(3) }) + D.Tool({ x: Nm.tool.x, y: Nm.tool.y, highlight: on(3) });
      var over = name(Nm.form, 'A ticket', 'file') + name(Nm.cls, 'Classify', 'zap') + name(Nm.trays, 'Queues') + name(Nm.ag, 'The model chooses', 'zap') + pill(Nm.tool.x, -104, 'Five lookup tools', 'plain', 1);
      over += rail('Anthropic draws a line between two designs', 'ink', inA(lt, L[0]));
      over += pill(-210, -142, 'Workflow: code paths that you wrote', 'violet', inA(lt, L[1] + .3));
      over += pill(180, -142, 'Agent: the model chooses its steps', 'violet', inA(lt, L[1] + 3.6));
      over += pill(-210, 150, 'classify, then send to a queue: a workflow', 'mint', inA(lt, L[2] + 1.2), 'check');
      over += pill(180, 150, 'why did this payment fail? suits an agent', 'sand', inA(lt, L[3] + 1.8));
      var pk = ride(a.pts, lt, L[2] + .3, 1, 'req') + ride(b.pts, lt, L[2] + 1.4, 1, 'req');
      for (var k = 0; k < 4; k++) pk += ride(c.pts, lt, L[3] + .4 + k * 1.2, 1, k % 2 ? 'back' : 'req', k % 2 === 1);
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    test: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = on(3) ? [{ label: 'true agents', p: .16, t: '16%' }] : [];
      var ents = D.Form({ x: Ts.form.x, y: Ts.form.y, title: 'flowchart', rows: [{ label: 'find ID', mark: on(1) ? 'ok' : undefined }, { label: 'look up', mark: on(1) ? 'ok' : undefined }, { label: 'reply', mark: on(1) ? 'ok' : undefined }], highlight: on(1) && !on(2) }) +
        D.Odds({ x: Ts.odds.x, y: Ts.odds.y, gap: 4, max: 100, pct: true, bars: bars, highlight: on(3) && !on(4) });
      var over = name(Ts.form, 'Drawn before the user asks?', 'file') + name(Ts.odds, '495 US enterprise decision makers');
      over += pill(-200, -130, 'workflow: cheaper, faster, easier to test', 'mint', inA(lt, L[0] + .3), 'check');
      over += pill(-200, -98, 'agent: more flexible, harder to predict', 'sand', inA(lt, L[0] + 3.4));
      over += rail('Can you draw the flowchart before the user asks?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += pill(-200, 140, 'yes: write a workflow', 'mint', inA(lt, L[1] + 3), 'check');
      over += rail('Real deployments lean the same way (Menlo Ventures)', 'ink', inA(lt, L[2]));
      over += pill(180, -120, 'most: fixed workflows around one model call', 'plain', inA(lt, L[3] + 3));
      over += pill(180, 150, 'mostly workflow, a small agent inside one step', 'violet', inA(lt, L[4] + 2.6));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var s = bot(lt, L, { hiC: on(1) && !on(2), hiT: on(1) && !on(2), hiM: on(1) && !on(2) });
      var over = s.over;
      over += rail('Does the assistant need an agent?', 'ink', inA(lt, L[0]));
      over += pill(200, -110, 'no: you know every step ahead', 'mint', inA(lt, L[0] + 2.4), 'check');
      over += pill(200, -78, 'know the steps? lay the tracks in code', 'violet', inA(lt, L[1] + .3));
      over += pill(200, -46, 'the model chooses only where the path depends on it', 'plain', inA(lt, L[1] + 3.4));
      over += pill(200, 150, 'next: guard the tools that move money', 'sand', inA(lt, L[2] + .6), 'lock');
      var pk = ride(s.a.pts, lt, L[0] + .6, 1, 'req') + ride(s.b.pts, lt, L[0] + 1.6, 1, 'req') + ride(s.c.pts, lt, L[0] + 2.6, 1, 'msg');
      return { links: s.a.svg + s.b.svg + s.c.svg, ents: s.ents, packets: pk, over: over };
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
