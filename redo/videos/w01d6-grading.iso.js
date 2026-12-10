/* House 3D frames for "Three graders, and pass@k vs pass^k" (w01d6-grading).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a bakery that checks its bread: a scale weighs every loaf (a code check), a trained taster scores the
   crust (an LLM judge), the head baker tastes a few (human review). The loaves ride the library's Conveyor. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Pass, pass, fail', code: 'A code check', bakery: 'A bakery checks its bread', judge: 'Rules for a judge', count: 'Count the trials', guess: 'Make a guess', daily: 'The regular customer', moral: 'The moral' };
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

  // layouts (top-face centres on grid nodes)
  var A = { task: G.form(-280, -28), llm: G.model(-182, 21), tab: G.table(-56, -42, 3, 2) };                     // task -U(7)-> model -V(9)-> results
  var Cd = { llm: G.model(-266, -7), reply: G.docs(-168, 42), chk: G.form(-70, -7) };                           // model -U(7)-> reply -V(7)-> code check
  var Bk = { belt: G.conveyor(-252, -42, 6, 'U'), scale: G.scales(-140, 14), taster: G.person(-42, -35), baker: G.person(56, 14) }; // belt -U-> scale -V-> taster -U-> head baker
  var Jg = { reply: G.docs(-266, -7), judge: G.scales(-168, 42), verdict: G.form(-70, -7), labels: G.table(28, 42, 4, 2) }; // reply -U-> judge -V-> verdict -U-> your labels
  var Ct = { llm: G.model(-266, -7), tab: G.table(-140, 56, 3, 2) };                                            // model -U(9)-> three trials
  var Gs = { at: G.odds(-168, 28, 3, 4), hat: G.odds(154, 35, 3, 4, 'U') };   // pass@k rises (V); pass^k falls (U)
  var Dy = { belt: G.conveyor(-252, -42, 6, 'U'), win: G.podium(-140, 14), cust: G.person(-140, -98) };          // belt -U-> shop window, -V-> a regular customer

  function trials(o, hl) {                                  // the three trials of the late-fee task: pass, pass, fail
    return D.Table({ x: o.x, y: o.y, rows: 3, cols: 2, status: ['ok', 'ok', 'bad'], hl: hl, highlight: false });
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.task, A.llm, {}), b = D.Connect(A.llm, A.tab, {});
      var ents = D.Form({ x: A.task.x, y: A.task.y, title: 'task', rows: [{ label: 'late fee' }, {}, {}], highlight: on(0) && !on(1) }) +
        D.Model({ x: A.llm.x, y: A.llm.y }) + trials(A.tab, on(1) && !on(2) ? 2 : undefined);
      var over = name(A.task, 'The late-fee task', 'file') + name(A.llm, 'The model', 'zap') + pill(A.tab.x + 70, A.tab.y + 56, 'Three trials', 'plain', 1);
      over += pill(200, -120, 'pass · pass · fail', 'sand', inA(lt, L[0] + 2.6));
      over += rail('Is that task a pass, or a fail?', 'ink', inA(lt, L[1]) * (on(2) ? 0 : 1));
      over += rail('Who decides what pass means for one reply?', 'ink', inA(lt, L[2]));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += ride(a.pts, lt, L[0] + .3 + k * .8, .8, 'req') + ride(b.pts, lt, L[0] + 1.1 + k * .8, .8, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    code: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Cd.llm, Cd.reply, {}), b = D.Connect(Cd.reply, Cd.chk, {});
      var q = on(2);
      var ents = D.Model({ x: Cd.llm.x, y: Cd.llm.y }) + D.Docs({ x: Cd.reply.x, y: Cd.reply.y }) +
        D.Form({ x: Cd.chk.x, y: Cd.chk.y, title: 'assert', rows: [{ label: 'json', mark: on(1) ? 'ok' : undefined }, { label: '$25', mark: on(1) ? 'ok' : undefined }, { label: 'tone', mark: q ? 'bad' : undefined }], highlight: on(1) && !q });
      var over = name(Cd.llm, 'The model', 'zap') + name(Cd.reply, 'One reply', 'file') + name(Cd.chk, 'A code check', 'check');
      over += rail('Start with plain code', 'ink', inA(lt, L[0]));
      over += pill(200, -120, 'valid JSON? mentions $25?', 'plain', inA(lt, L[1] + .3));
      over += pill(200, -88, 'cheap, fast, exact', 'mint', inA(lt, L[1] + 3.2), 'check');
      over += pill(200, 120, 'the tone of a reply?', 'danger', inA(lt, L[2] + 1.8), 'x');
      over += pill(200, 152, 'a complete reply?', 'danger', inA(lt, L[2] + 3), 'x');
      var pk = ride(a.pts, lt, L[0] + .6, 1, 'msg') + ride(b.pts, lt, L[1] + .2, 1, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    bakery: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Bk.belt, Bk.scale, {}), b = D.Connect(Bk.scale, Bk.taster, {}), c = D.Connect(Bk.taster, Bk.baker, {});
      var ents = D.Conveyor({ x: Bk.belt.x, y: Bk.belt.y, cells: 6, axis: 'U', items: ['orange', 'orange', 'orange'], highlight: on(0) && !on(1) }) +
        D.Scales({ x: Bk.scale.x, y: Bk.scale.y, tilt: 0, left: 'orange', highlight: on(1) && !on(2) }) +
        D.Person({ x: Bk.taster.x, y: Bk.taster.y, role: 'person', shirt: 'green', face: 'right', highlight: on(2) && lt < L[2] + 3.4 }) +
        D.Person({ x: Bk.baker.x, y: Bk.baker.y, role: 'person', shirt: 'orange', face: 'left', highlight: lt >= L[2] + 3.4 && !on(3) });
      var over = pill(Bk.belt.x, 0, 'Fresh loaves', 'plain', 1) + name(Bk.scale, 'The scale') + pill(Bk.taster.x, Bk.taster.y - 50, 'A taster, with a scorecard', 'plain', 1, 'user') + name(Bk.baker, 'The head baker', 'user');
      over += rail('Think of a bakery that checks its bread', 'ink', inA(lt, L[0]));
      over += pill(-270, -130, 'every loaf: fast, cheap, exact', 'mint', inA(lt, L[1] + .4), 'check');
      over += pill(190, -130, 'notices problems nobody wrote down', 'sand', inA(lt, L[2] + 5), 'eye');
      var mp = [['the scale = a code check', L[3] + .4], ['the taster = an LLM judge with a rubric', L[3] + 2.6], ['the head baker = human review', L[4] + .2], ['slow · finds new kinds of failure', L[4] + 2.4]];
      mp.forEach(function (m, i) { over += pill(i < 2 ? -190 : 210, 140 + 32 * (i % 2), m[0], 'violet', inA(lt, m[1])); });
      var pk = ride(a.pts, lt, L[1] + .2, 1, 'msg') + ride(b.pts, lt, L[2] + .2, 1, 'msg') + ride(c.pts, lt, L[2] + 3, 1, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    judge: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Jg.reply, Jg.judge, {}), b = D.Connect(Jg.judge, Jg.verdict, {}), c = D.Connect(Jg.verdict, Jg.labels, { heads: 'both' });
      var ents = D.Docs({ x: Jg.reply.x, y: Jg.reply.y }) + D.Scales({ x: Jg.judge.x, y: Jg.judge.y, tilt: on(1) ? -1 : 0, left: 'green', highlight: on(1) && !on(3) }) +
        D.Form({ x: Jg.verdict.x, y: Jg.verdict.y, title: 'refund?', rows: [{ label: 'pass', mark: on(1) ? 'ok' : undefined }, { label: 'fail' }], highlight: on(2) && !on(3) }) +
        (on(3) ? D.Table({ x: Jg.labels.x, y: Jg.labels.y, rows: 4, cols: 2, status: ['ok', 'ok', 'bad', 'ok'], highlight: true }) : '');
      var over = name(Jg.reply, 'One reply', 'file') + name(Jg.judge, 'An LLM judge') + name(Jg.verdict, 'One question', 'check') + (on(3) ? name(Jg.labels, 'Your own labels') : '');
      over += rail('Use the cheapest grader that can judge what you care about', 'ink', inA(lt, L[0]));
      over += pill(200, -130, '1 · pass or fail, no 1 to 5 scale', 'plain', inA(lt, L[1] + 2.4));
      over += pill(200, -98, '2 · one judge per failure type', 'plain', inA(lt, L[2] + .3));
      over += pill(200, -66, '“Did it promise a refund?”', 'sand', inA(lt, L[2] + 3.2));
      over += pill(200, -34, '3 · check it against 100 to 200 labels', 'plain', inA(lt, L[3] + .6));
      over += pill(200, -2, 'a judge is a model too: it can be wrong', 'danger', inA(lt, L[3] + 4.4), 'x');
      var pk = ride(a.pts, lt, L[1] + .4, 1, 'msg') + ride(b.pts, lt, L[1] + 1.4, 1, 'msg') + (on(3) ? ride(c.pts, lt, L[3] + 1.6, 1, 'msg') : '');
      return { links: a.svg + b.svg + (on(3) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    count: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Ct.llm, Ct.tab, {});
      var ents = D.Model({ x: Ct.llm.x, y: Ct.llm.y }) + trials(Ct.tab, on(1) && !on(2) ? [0, 1] : (on(2) && !on(3) ? [0, 1, 2] : undefined));
      var over = name(Ct.llm, 'The model', 'zap') + pill(Ct.tab.x + 80, Ct.tab.y + 56, 'pass · pass · fail', 'sand', 1);
      over += rail('Outputs vary, so run each task several times', 'ink', inA(lt, L[0]));
      over += pill(190, -120, 'pass@k: at least one of k passed?', 'violet', inA(lt, L[1] + .3));
      over += pill(190, -88, 'here: yes', 'mint', inA(lt, L[1] + 3.6), 'check');
      over += pill(190, 0, 'pass^k: all k passed?', 'violet', inA(lt, L[2] + .3));
      over += pill(190, 32, 'here: no', 'danger', inA(lt, L[2] + 3.6), 'x');
      over += pill(190, 150, 'k grows: pass@k up, pass^k down', 'sand', inA(lt, L[3] + .4));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += ride(a.pts, lt, L[0] + .8 + k * .9, .9, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = on(1);
      var at = r ? [{ label: 'k=1', p: .75, t: '75%' }, { label: 'k=2', p: .94, t: '94%' }, { label: 'k=3', p: .98, t: '98%' }] : [];
      var hat = r ? [{ label: 'k=1', p: .75, t: '75%' }, { label: 'k=2', p: .56, t: '56%' }, { label: 'k=3', p: .42, t: '42%' }] : [];
      var ents = D.Odds({ x: Gs.at.x, y: Gs.at.y, gap: 4, max: 100, pct: true, bars: on(2) ? at : [], highlight: on(2) }) +
        D.Odds({ x: Gs.hat.x, y: Gs.hat.y, axis: 'U', gap: 4, max: 100, pct: true, bars: hat, highlight: r && !on(2) });
      var over = name(Gs.at, 'pass@k: at least one') + name(Gs.hat, 'pass^k: all of them');
      over += rail('One trial passes 75% of the time. All three pass? Pause, and make a guess.', 'ink', inA(lt, L[0] + .4) * (r ? 0 : 1));
      over += rail('pass^3 = 0.75 × 0.75 × 0.75 ≈ 42%', 'ink', inA(lt, L[1] + .4) * (on(2) ? 0 : 1));
      over += rail('The same task: two very different numbers', 'ink', inA(lt, L[2] + 2.4));
      over += pill(-308, -120, 'pass@3 ≈ 98%', 'mint', inA(lt, L[2] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },

    daily: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Dy.belt, Dy.win, {}), b = D.Connect(Dy.belt, Dy.cust, {});
      var ents = D.Conveyor({ x: Dy.belt.x, y: Dy.belt.y, cells: 6, axis: 'U', items: ['orange', 'orange', 'orange'] }) +
        D.Podium({ x: Dy.win.x, y: Dy.win.y, highlight: on(1) && lt < L[1] + 3 }) + D.Person({ x: Dy.cust.x, y: Dy.cust.y, role: 'customer', face: 'left', highlight: lt >= L[1] + 3 && !on(3) });
      var over = pill(Dy.belt.x, 0, 'Fresh loaves', 'plain', 1) + name(Dy.win, 'The shop window') + pill(Dy.cust.x + 90, Dy.cust.y + 20, 'A regular customer', 'plain', 1, 'user');
      over += rail('So which number tells the truth?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1));
      over += pill(-130, 150, 'one good loaf in three: pass@k', 'sand', inA(lt, L[1] + .6));
      over += pill(180, -20, 'every loaf, every day: pass^k', 'violet', inA(lt, L[1] + 3.4));
      over += rail('Your customers are the regulars: pass^k is the honest number', 'ink', inA(lt, L[2] + .3));
      over += pill(180, 120, '0.99 per trial, 10 in a row: about 90%', 'danger', inA(lt, L[3] + .6));
      var pk = ride(a.pts, lt, L[1] + .3, 1, 'msg');
      for (var k = 0; k < 3; k++) pk += ride(b.pts, lt, L[1] + 3 + k * 1.1, 1, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Ct.llm, Ct.tab, {});
      var ents = D.Model({ x: Ct.llm.x, y: Ct.llm.y }) + trials(Ct.tab, [0, 1, 2]);
      var over = name(Ct.llm, 'The model', 'zap') + pill(Ct.tab.x + 80, Ct.tab.y + 56, 'pass · pass · fail', 'sand', 1);
      over += rail('Is pass, pass, fail a pass?', 'ink', inA(lt, L[0]));
      over += pill(190, -120, 'pass@3: yes', 'mint', inA(lt, L[0] + 2.4), 'check');
      over += pill(190, -88, 'pass^3: no', 'danger', inA(lt, L[0] + 4), 'x');
      over += pill(190, 100, 'the cheapest grader that works', 'violet', inA(lt, L[1] + .3));
      over += pill(190, 132, 'the number that your customer sees', 'violet', inA(lt, L[1] + 2.6));
      over += pill(190, 176, 'next: what do you measure at all?', 'plain', inA(lt, L[2] + .4));
      return { links: a.svg, ents: ents, packets: '', over: over };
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
