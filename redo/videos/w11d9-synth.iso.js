/* House 3D frames for "Making data with an LLM, and distillation" (w11d9-synth).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Who checks the new rows?', moves: 'Three common moves', differ: 'Inputs and outputs', checks: 'Check, then filter', analogy: 'A helper writes questions', collapse: 'Model collapse', distill: 'Distillation', terms: 'Read the terms', open: 'Open models differ', guard: 'Ask your legal team', moral: 'The moral' };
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
  // P: an LLM -U-> new rows -V-> a lens (who checks?)
  var PL = { model: G.model(-140, -28), rows: G.table(0, 42, 4, 3), lens: G.lens(140, -28) };
  // W: an LLM -U-> new rows
  var WL = { model: G.model(-182, -7), rows: G.table(-42, 63, 4, 3) };
  // E: a test set -U-> one score; training rows -U-> the model
  var EL = { test: G.table(-224, -28, 3, 3), score: G.gauge(-84, 42), train: G.table(28, -28, 3, 3), model: G.model(168, 42) };
  // C: generated rows -U-> a funnel (checks and filters) -V-> checked rows
  var CL = { rows: G.table(-196, 0, 4, 3), funnel: G.funnel(-56, 70), clean: G.table(84, 0, 3, 3) };
  // A: a helper -U-> the deck <-V- the answer key; then decks copied from decks
  var AL = { helper: G.person(-252, -56), deck: G.docs(-112, 14), key: G.form(-252, 84) };
  var DK = [G.docs(-224, -14), G.docs(-84, 56), G.docs(56, -14)];
  // K: rare cases, round by round
  var KL = { chart: G.odds(14, 35, 3, 4, 'U') };
  // D: big model -U-> kept pairs -V-> small model -U-> the same eval
  var DL = { big: G.model(-224, -14), pairs: G.table(-84, 56, 4, 3), small: G.model(56, -14), eval: G.gauge(196, 56) };
  // T: hosted model -U-> your small model; the terms form
  var TT = { hosted: G.model(-196, -14), small: G.model(-56, 56), terms: G.form(112, -14) };
  // O: two licenses
  var OL = { a: G.form(-140, 14), b: G.form(84, 14) };
  // G: your small classifier -U-> your legal team
  var GL = { model: G.model(-140, -14), legal: G.person(0, 56) };
  // M: an LLM -U-> checks -V-> the training rows
  var ML = { model: G.model(-224, -14), funnel: G.funnel(-84, 56), rows: G.table(56, -14, 4, 3) };

  var S = {
    pickup: function (lt, L) {
      var Lk = { mr: D.Connect(PL.model, PL.rows, { variant: 'solid' }), rl: lt > 3.4 ? D.Connect(PL.rows, PL.lens, { variant: 'dashed' }) : null };
      var ents = D.Model({ x: PL.model.x, y: PL.model.y, highlight: lt < 3 }) + D.Table({ x: PL.rows.x, y: PL.rows.y, rows: 4, cols: 3, highlight: lt > 2 }) +
        fade(D.Lens({ x: PL.lens.x, y: PL.lens.y, highlight: true }), inA(lt, 3.4));
      var over = name(PL.model, 'an LLM') + name(PL.rows, 'more rows, when the logs are thin', null, 'sand');
      over += pill(PL.lens.x + 110, PL.lens.y + 4, 'who checks them?', 'violet', inA(lt, 3.6));
      over += rail('Who checks them? Can you train on them at all?', 'ink', inA(lt, 4.4));
      var pk = loop(Lk.mr.pts, lt, .6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moves: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mr: D.Connect(WL.model, WL.rows, { variant: 'solid' }) };
      var ents = D.Model({ x: WL.model.x, y: WL.model.y }) + D.Table({ x: WL.rows.x, y: WL.rows.y, rows: 4, cols: 3, highlight: true });
      var over = name(WL.model, 'an LLM') + name(WL.rows, 'new rows');
      over += pill(200, -130, '1. new messages: short, angry, typos', 'plain', inA(lt, 2));
      over += pill(200, -96, '2. rewrites: same meaning, new words', 'plain', inA(lt, L[1] + .2));
      over += pill(200, -62, '3. whole pairs: instruction + response', 'plain', inA(lt, L[1] + 4));
      over += pill(200, -28, 'the Self-Instruct paper', 'violet', inA(lt, L[1] + 6.4));
      var pk = loop(Lk.mr.pts, lt, .6, 99, 1.3, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    differ: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ts: D.Connect(EL.test, EL.score, { variant: 'solid' }), tm: D.Connect(EL.train, EL.model, { variant: 'solid' }) };
      var ents = D.Table({ x: EL.test.x, y: EL.test.y, rows: 3, cols: 3, highlight: lt < 4 }) + D.Gauge({ x: EL.score.x, y: EL.score.y, value: .6 }) +
        D.Table({ x: EL.train.x, y: EL.train.y, rows: 3, cols: 3, status: on(1) ? ['ok', 'bad', 'ok'] : null, highlight: lt > 4 }) + D.Model({ x: EL.model.x, y: EL.model.y, mat: on(1) ? 'orange' : null, highlight: on(1) });
      var over = pill(-224, -90, 'test set: inputs only', 'plain', 1) + pill(28, -90, 'training rows: the label too', 'sand', inA(lt, 4.6));
      over += name(EL.score, 'one score') + name(EL.model, 'the model learns it');
      over += rail('Building a test set: generate inputs, never expected outputs', 'ink', inA(lt, .3));
      over += pill(-160, 150, 'a bad eval case: one wrong score', 'plain', inA(lt, L[1] + 2.4));
      over += pill(150, 150, 'a bad training case: every later answer', 'danger', inA(lt, L[1] + 4.6));
      var pk = loop(Lk.ts.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.tm.pts, lt, 4.8, 99, 1.4, on(1) ? 'poison' : 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { rf: D.Connect(CL.rows, CL.funnel, { variant: 'solid' }), fc: on(1) ? D.Connect(CL.funnel, CL.clean, { variant: 'solid' }) : null };
      var ents = D.Table({ x: CL.rows.x, y: CL.rows.y, rows: 4, cols: 3, status: ['ok', 'bad', 'ok', 'bad'], highlight: lt < 3 }) +
        D.Funnel({ x: CL.funnel.x, y: CL.funnel.y, in: 7, out: on(1) ? 3 : 0, highlight: lt > 3 }) +
        fade(D.Table({ x: CL.clean.x, y: CL.clean.y, rows: 3, cols: 3, status: ['ok', 'ok', 'ok'], highlight: on(1) }), inA(lt, L[1]));
      var over = pill(-196, -64, 'generated rows', 'plain', 1) + name(CL.funnel, 'check, then filter');
      over += col([['a rule: one of the six labels', 'mint'], ['a match against your docs', 'mint'], ['an LLM judge', 'mint'], ['a person, on a sample', 'mint']], 220, -150, lt, 3.2, 1.4);
      over += fade(name(CL.clean, 'checked rows', null, 'mint'), inA(lt, L[1] + .3));
      over += col([['drop: fails a check', 'danger'], ['drop: near copies', 'danger'], ['drop: close to an eval set', 'danger']], -250, 120, lt, L[1] + 1.4, 1.4);
      var pk = loop(Lk.rf.pts, lt, .6, 99, 1.4, 'req') + (Lk.fc ? loop(Lk.fc.pts, lt, L[1] + .4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      if (!on(1)) {
        var Lk = { hd: D.Connect(AL.helper, AL.deck, { variant: 'solid' }), kd: D.Connect(AL.key, AL.deck, { variant: 'solid' }) };
        var ents = D.Person({ x: AL.helper.x, y: AL.helper.y, role: 'person', face: 'right' }) + D.Docs({ x: AL.deck.x, y: AL.deck.y, count: 10, highlight: true }) +
          D.Form({ x: AL.key.x, y: AL.key.y, title: 'key', rows: [{ label: 'a', mark: 'ok' }, { label: 'b', mark: lt > 4 ? 'ok' : null }, { label: 'c', mark: lt > 4.6 ? 'ok' : null }], highlight: lt > 3.6 });
        var over = name(AL.helper, 'a helper writes new questions') + name(AL.deck, 'the practice deck') + name(AL.key, 'someone checks each answer', null, 'mint');
        var pk = loop(Lk.hd.pts, lt, .6, 99, 1.4, 'write') + loop(Lk.kd.pts, lt, 3.8, 99, 1.4, 'req');
        return { links: links(Lk), ents: ents, packets: pk, over: over };
      }
      var Lc = { a: lt > L[1] + 1.2 ? D.Connect(DK[0], DK[1], { variant: 'solid' }) : null, b: lt > L[1] + 2.4 ? D.Connect(DK[1], DK[2], { variant: 'solid' }) : null };
      var e2 = DK.map(function (d, i) { return fade(D.Docs({ x: d.x, y: d.y, count: [10, 10, 10][i], highlight: i === 2 && lt > L[1] + 3 }), inA(lt, L[1] + i * 1.2)); }).join('');
      var o2 = fade(pill(DK[0].x, DK[0].y - 56, 'deck 1: 6 rare questions', 'plain', 1), inA(lt, L[1] + .2)) +
        fade(pill(DK[1].x, DK[1].y - 56, 'deck 2: copied from deck 1', 'plain', 1), inA(lt, L[1] + 1.4)) +
        fade(pill(DK[2].x, DK[2].y - 56, 'deck 3: copied from deck 2', 'plain', 1), inA(lt, L[1] + 2.6));
      o2 += rail('Pause and guess: what happens to the rare questions?', 'violet', inA(lt, L[1] + 4), 1);
      var p2 = (Lc.a ? loop(Lc.a.pts, lt, L[1] + 1.4, 99, 1.4, 'write') : '') + (Lc.b ? loop(Lc.b.pts, lt, L[1] + 2.6, 99, 1.4, 'write') : '');
      return { links: links(Lc), ents: e2, packets: p2, over: o2 };
    },
    collapse: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'round 1', p: .6, t: '6' }, { label: 'round 2', p: lt > 3 ? .3 : .6, t: lt > 3 ? '3' : '' }, { label: 'round 3', p: lt > 5.4 ? .1 : .6, t: lt > 5.4 ? '1' : '' }];
      var ents = D.Odds({ x: KL.chart.x, y: KL.chart.y, axis: 'U', gap: 4, max: 100, mat: 'orange', bars: bars, pick: lt > 5.4 ? 2 : null, highlight: true });
      var over = fade(P({ x: KL.chart.x + 20, y: G.under(KL.chart) + 10, text: 'rare questions, round by round (a sketch)', tone: 'plain' }), inA(lt, .3));
      over += pill(-220, -110, 'a model writes common cases more often', 'sand', inA(lt, 1.6));
      over += rail('Model collapse: Shumailov and colleagues', 'ink', inA(lt, L[1] + .2));
      over += col([['keep real data as the core', 'mint'], ['tag the synthetic rows', 'mint']], 220, -110, lt, L[1] + 3, 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    distill: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { bp: on(1) ? D.Connect(DL.big, DL.pairs, { variant: 'solid' }) : null, ps: lt > L[1] + 5 ? D.Connect(DL.pairs, DL.small, { variant: 'solid' }) : null, se: lt > L[1] + 7 ? D.Connect(DL.small, DL.eval, { variant: 'solid' }) : null };
      var ents = D.Model({ x: DL.big.x, y: DL.big.y, mat: 'blue', highlight: lt < L[1] }) +
        fade(D.Table({ x: DL.pairs.x, y: DL.pairs.y, rows: 4, cols: 3, status: ['ok', 'ok', 'ok', 'ok'], highlight: on(1) && lt < L[1] + 5 }), inA(lt, L[1])) +
        fade(D.Model({ x: DL.small.x, y: DL.small.y, mat: 'green', highlight: lt > L[1] + 5 }), inA(lt, L[1] + 5)) +
        fade(D.Gauge({ x: DL.eval.x, y: DL.eval.y, value: .8, highlight: lt > L[1] + 7 }), inA(lt, L[1] + 7));
      var over = rail('Distillation: a small model learns to copy a big one', 'ink', inA(lt, .3));
      over += pill(DL.big.x, DL.big.y - 62, '1. big model: the prompt passes your eval', 'plain', inA(lt, 3));
      over += fade(name(DL.pairs, '2. real, scrubbed inputs: keep passing outputs', null, 'mint'), inA(lt, L[1] + .3));
      over += pill(DL.small.x + 40, DL.small.y - 62, '3. small model: fine-tuned on the pairs', 'plain', inA(lt, L[1] + 5.2));
      over += fade(name(DL.eval, 'the same eval', null, 'violet'), inA(lt, L[1] + 7.2));
      var pk = (Lk.bp ? loop(Lk.bp.pts, lt, L[1] + .4, 99, 1.4, 'write') : '') + (Lk.ps ? loop(Lk.ps.pts, lt, L[1] + 5.4, 99, 1.4, 'req') : '') + (Lk.se ? loop(Lk.se.pts, lt, L[1] + 7.4, 99, 1.4, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    terms: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { hs: D.Connect(TT.hosted, TT.small, { variant: on(1) ? 'cut' : 'solid' }) };
      var ents = D.Model({ x: TT.hosted.x, y: TT.hosted.y, mat: 'blue', highlight: lt < L[1] }) + D.Model({ x: TT.small.x, y: TT.small.y, mat: 'green' }) +
        fade(D.Form({ x: TT.terms.x, y: TT.terms.y, title: 'terms', rows: [{ label: 'OpenAI', mark: on(1) ? 'bad' : null }, { label: 'Anthropic', mark: on(1) ? 'bad' : null }, { label: 'Google', mark: on(1) ? 'bad' : null }], highlight: true }), inA(lt, 2.4));
      var over = pill(TT.hosted.x, TT.hosted.y - 62, 'the obvious teacher: the best hosted model', 'plain', 1) + name(TT.small, 'your small model');
      over += fade(name(TT.terms, 'read them first', null, 'sand'), inA(lt, 2.6));
      over += rail('As of October 2026: no output to build models that compete', 'danger', inA(lt, L[1] + .3));
      var pk = on(1) ? '' : loop(Lk.hs.pts, lt, .6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    open: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Form({ x: OL.a.x, y: OL.a.y, title: 'Llama 3.1', rows: [{ label: 'outputs', mark: 'ok' }, { label: 'name', mark: lt > 4 ? 'ok' : null }], highlight: lt < L[1] }) +
        fade(D.Form({ x: OL.b.x, y: OL.b.y, title: 'Qwen3.5', rows: [{ label: 'Apache 2.0', mark: 'ok' }], highlight: on(1) }), inA(lt, L[1]));
      var over = rail('Open models differ', 'ink', inA(lt, .3));
      over += name(OL.a, 'you may train on its outputs', null, 'mint');
      over += pill(-140, -110, 'a shared model\'s name starts with Llama', 'sand', inA(lt, 4.2));
      over += fade(name(OL.b, 'Apache 2.0: few limits', null, 'mint'), inA(lt, L[1] + .3));
      over += pill(140, -110, 'the base model in Build: small fine-tune', 'violet', inA(lt, L[1] + .6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var Lk = { ml: lt > 4.6 ? D.Connect(GL.model, GL.legal, { variant: 'dashed' }) : null };
      var ents = D.Model({ x: GL.model.x, y: GL.model.y, mat: 'green', highlight: lt < 4.6 }) + fade(D.Person({ x: GL.legal.x, y: GL.legal.y, role: 'person', face: 'left' }), inA(lt, 4.6));
      var over = pill(GL.model.x, GL.model.y - 62, 'a small internal classifier: does it compete?', 'plain', 1);
      over += pill(200, -110, 'no terms define the word', 'sand', inA(lt, 2.6));
      over += fade(name(GL.legal, 'your legal team', null, 'violet'), inA(lt, 4.8));
      over += pill(200, 150, 'a lesson is not legal advice', 'plain', inA(lt, 6.8));
      var pk = Lk.ml ? loop(Lk.ml.pts, lt, 5, 99, 1.4, 'req') : '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var Lk = { mf: D.Connect(ML.model, ML.funnel, { variant: 'solid' }), fr: D.Connect(ML.funnel, ML.rows, { variant: 'solid' }) };
      var ents = D.Model({ x: ML.model.x, y: ML.model.y }) + D.Funnel({ x: ML.funnel.x, y: ML.funnel.y, in: 7, out: 3, highlight: lt < 3 }) +
        D.Table({ x: ML.rows.x, y: ML.rows.y, rows: 4, cols: 3, status: ['ok', 'ok', 'ok', 'ok'], highlight: lt > 3 });
      var over = pill(ML.model.x, ML.model.y - 62, 'an LLM', 'plain', 1) + name(ML.funnel, 'check every label') + pill(ML.rows.x, ML.rows.y - 62, 'real data at the core', 'mint', 1);
      over += pill(220, 110, 'read the terms of the teacher', 'sand', inA(lt, 3.6));
      over += rail('Next: the pipeline, in a fixed order', 'violet', inA(lt, 6.4), 1);
      var pk = loop(Lk.mf.pts, lt, .6, 99, 1.4, 'write') + loop(Lk.fr.pts, lt, 1.4, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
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
