/* House 3D frames for "Training an intent adapter on your Mac" (w11d5-train).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The losses (100 steps, lowest validation loss at step 25, train loss 0.000) come from the real run on the page;
   the scores (100%, 52%, 79%) are the made-up numbers of the worked example. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'The job you know', break: 'Train longer?', analogy: 'A new clerk', predict: 'Make a guess', name: 'Name it', guard: 'Three checks', moral: 'The moral' };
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
  var lerp = function (a, b, f) { return a + (b - a) * cl(f); };
  function bub(x, y, text, from, a, tail) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail || 'bl', max: 200 }), a); }
  function col(items, x, y0, lt, t0, step) {  // a column of pills that pop in one by one
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // A: the teammate -V-> the model -U-> the train loss gauge
  var AL = { mate: G.person(-308, 56), model: G.model(-168, -14), gauge: G.gauge(-28, 56) };
  // F: the long prompt -U-> the model -V-> six trays; the adapter -V-> the model
  var FL = { docs: G.docs(-280, -56), model: G.model(-140, 14), trays: G.trays(0, -56), ad: G.brick(-280, 84, 4) };
  // B: the model -V-> the training rows, -U-> the held-out rows
  var BL = { model: G.model(-168, 0), train: G.table(-28, -70, 4, 3), held: G.table(-28, 70, 4, 3) };
  // N: the practice pile -U-> the clerk <-(V)- the spot check; the sealed pile -(-U)-> the clerk; the clerk -V-> the trays
  var NL = { practice: G.docs(-196, -70), spot: G.docs(-196, 70), clerk: G.person(-56, 0), trays: G.trays(84, -70), vault: G.vault(84, 70) };
  // P: the training rows -V-> the run -U-> the train loss gauge; the run -V-> the validation loss gauge
  var PL = { tab: G.table(-252, 28, 4, 3), model: G.model(-112, -42), tr: G.gauge(28, 28), va: G.gauge(28, -112) };
  // C: the test rows -V-> the adapter -U-> the scales; the test rows -U-> the prompted baseline -V-> the scales
  var CL = { tab: G.table(-196, 0, 4, 3), ad: G.model(-56, -70), pb: G.model(-56, 70), sc: G.scales(84, 0) };

  function pp(text, icon, tone) { return P({ x: -318, y: -70, text: text, icon: icon, tone: tone || 'plain' }); }  // left of the practice pile, clear of its link
  function clerk(lt, o) {  // the mail room
    o = o || {};
    var L = { pc: D.Connect(NL.practice, NL.clerk, { variant: 'solid' }), sp: o.spot ? D.Connect(NL.spot, NL.clerk, { variant: 'solid' }) : null,
      vc: o.vault ? D.Connect(NL.vault, NL.clerk, { variant: o.vaultOn ? 'solid' : 'dashed' }) : null, ct: D.Connect(NL.clerk, NL.trays, { variant: 'solid' }) };
    var ents = fade(D.Docs({ x: NL.practice.x, y: NL.practice.y, count: 5, highlight: o.hiP, dim: o.dimP }), o.practice == null ? 1 : o.practice) +
      fade(D.Docs({ x: NL.spot.x, y: NL.spot.y, count: 2, highlight: o.hiS }), o.spot || 0) +
      D.Person({ x: NL.clerk.x, y: NL.clerk.y, role: 'person', shirt: 'green', face: 'right' }) +
      D.Trays({ x: NL.trays.x, y: NL.trays.y, highlight: o.hiT }) +
      fade(D.Vault({ x: NL.vault.x, y: NL.vault.y, highlight: o.hiV }), o.vault || 0);
    var over = name(NL.clerk, 'new clerk', 'user') + name(NL.trays, 'six trays');
    return { L: L, links: links(L), ents: ents, over: over };
  }
  function run(lt, tv, vv, o) {  // the training run and its two loss gauges
    o = o || {}; if (o.g == null) o.g = 1;
    var L = { tm: D.Connect(PL.tab, PL.model, { variant: 'solid' }), tr: D.Connect(PL.model, PL.tr, { variant: o.g ? 'solid' : 'dashed' }), va: D.Connect(PL.model, PL.va, { variant: o.g ? 'solid' : 'dashed' }) };
    var ents = D.Table({ x: PL.tab.x, y: PL.tab.y, rows: 4, cols: 3, highlight: o.hiTab }) +
      D.Model({ x: PL.model.x, y: PL.model.y, mat: 'green', highlight: o.hiM }) +
      fade(D.Gauge({ x: PL.tr.x, y: PL.tr.y, value: tv, highlight: o.hiTr }), o.g == null ? 1 : o.g) +
      fade(D.Gauge({ x: PL.va.x, y: PL.va.y, value: vv, highlight: o.hiVa }), o.g == null ? 1 : o.g);
    var over = name(PL.tab, 'train: 192 rows', 'file') + name(PL.model, 'the training run') +
      fade(name(PL.tr, 'train loss') + name(PL.va, 'validation loss', null, o.vaTone), o.g == null ? 1 : o.g);
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mm: D.Connect(AL.mate, AL.model, { variant: 'solid' }), mg: D.Connect(AL.model, AL.gauge, { variant: on(1) ? 'solid' : 'dashed' }) };
      var ents = D.Person({ x: AL.mate.x, y: AL.mate.y, role: 'engineer', face: 'right' }) +
        D.Model({ x: AL.model.x, y: AL.model.y, mat: 'green', highlight: lt < L[1] }) +
        fade(D.Gauge({ x: AL.gauge.x, y: AL.gauge.y, value: .02, highlight: on(1) && lt < L[2] }), inA(lt, L[1]));
      var over = name(AL.mate, 'teammate', 'user') + P({ x: AL.model.x, y: AL.model.y - 50, text: '2B model + LoRA adapter', icon: 'file', tone: 'plain' });
      over += fade(name(AL.gauge, 'train loss: 0.000', null, 'mint'), inA(lt, L[1] + .3));
      over += fade(P({ x: 126, y: 28, text: 'after 100 steps', tone: 'plain' }), inA(lt, L[1] + .6));
      over += bub(-290, -24, 'Loss 0.000. Ship it!', 'person', inA(lt, L[2]));
      over += fade(P({ x: 126, y: 62, text: 'scores: made up', tone: 'sand' }), inA(lt, L[2] + 1.6));
      over += rail('What can a low train loss hide?', 'violet', inA(lt, L[3]));
      var pk = loop(Lk.mm.pts, lt, 0.4, 99, 1.3, 'mine') + (on(1) ? loop(Lk.mg.pts, lt, L[1] + .3, 99, 1.3, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dm: on(2) ? D.Connect(FL.docs, FL.model, { variant: on(3) ? 'dashed' : 'solid' }) : null, mt: D.Connect(FL.model, FL.trays, { variant: 'solid' }),
        am: on(3) ? D.Connect(FL.ad, FL.model, { variant: 'solid' }) : null };
      var ents = fade(D.Docs({ x: FL.docs.x, y: FL.docs.y, count: on(3) ? 1 : 5, highlight: on(2) && lt < L[3] }), inA(lt, L[2])) +
        D.Model({ x: FL.model.x, y: FL.model.y, mat: on(3) ? 'green' : 'blue' }) +
        D.Trays({ x: FL.trays.x, y: FL.trays.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Brick({ x: FL.ad.x, y: FL.ad.y, n: 4, mat: 'green', label: 'r 16', highlight: on(3) }), inA(lt, L[3] + .3));
      var over = rail('From the lesson: When fine-tuning is worth it', 'ink', inA(lt, 0.3)) + P({ x: -14, y: 70, text: on(3) ? '2B model: labels in the weights' : 'the model', icon: 'file', tone: 'plain' });
      over += fade(name(FL.trays, 'six labels, such as late_fee', null, 'plain'), inA(lt, L[1] + .3));
      if (on(2)) over += fade(P({ x: FL.docs.x, y: FL.docs.y - 44, text: on(3) ? 'a prompt of one line' : '110 tokens of rules, every call', tone: on(3) ? 'mint' : 'sand' }), inA(lt, L[2] + .3));
      over += fade(name(FL.ad, 'the adapter', null, 'mint'), inA(lt, L[3] + .6));
      var pk = loop(Lk.mt.pts, lt, 0.4, 99, 1.3, 'back') + (Lk.dm ? loop(Lk.dm.pts, lt, L[2] + .3, on(3) ? L[3] : 99, 1.3, 'req') : '') +
        (Lk.am ? loop(Lk.am.pts, lt, L[3] + .6, 99, 1.3, 'write', false, 'rect') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { mt: D.Connect(BL.model, BL.train, { variant: 'solid' }), mh: D.Connect(BL.model, BL.held, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Model({ x: BL.model.x, y: BL.model.y, mat: 'green', highlight: lt < L[1] }) +
        D.Table({ x: BL.train.x, y: BL.train.y, rows: 4, cols: 3, status: on(1) ? ['ok', 'ok', 'ok', 'ok'] : null, highlight: on(1) && lt < L[2] }) +
        fade(D.Table({ x: BL.held.x, y: BL.held.y, rows: 4, cols: 3, status: on(2) ? ['ok', 'bad', 'ok', 'bad'] : null, highlight: on(2) && lt < L[3] }), on(2) ? 1 : .35);
      var over = P({ x: -306, y: 0, text: '2B model + adapter', icon: 'file', tone: 'plain' }) + name(BL.train, 'training rows') + fade(name(BL.held, 'held-out rows'), on(2) ? 1 : .35);
      over += rail('Train longer: more steps, lower loss', 'sand', span(lt, 0.3, L[3]));
      over += fade(P({ x: 150, y: -70, text: 'training rows: 100%', tone: 'mint' }), inA(lt, L[1] + .3));
      over += fade(P({ x: 150, y: 70, text: 'held-out rows: 52%', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += fade(P({ x: 150, y: 150, text: 'prompted baseline: 79%', tone: 'sand' }), inA(lt, L[3] + .3));
      over += rail('Not the result we wanted', 'ink', inA(lt, L[3] + 1.8));
      var pk = loop(Lk.mt.pts, lt, 0.3, L[2], 0.8, 'mine') + (on(2) ? loop(Lk.mh.pts, lt, L[2] + .3, 99, 1.3, 'req') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = clerk(lt, { practice: inA(lt, L[1]), spot: inA(lt, L[1] + 2.6), vault: inA(lt, L[2]), vaultOn: on(2) && lt < L[3],
        hiP: (on(1) && lt < L[1] + 2.6) || (on(3) && lt < L[3] + 2) || (on(4) && lt < L[5]), hiS: (on(1) && lt >= L[1] + 2.6 && lt < L[2]) || (on(3) && lt >= L[3] + 2 && lt < L[3] + 4.2),
        hiV: (on(2) && lt < L[3]) || (on(3) && lt >= L[3] + 4.2 && lt < L[4]), hiT: lt < L[1] });
      var over = c.over;
      if (!on(3)) {
        over += fade(pp('practice pile'), inA(lt, L[1] + .3)) + fade(name(NL.spot, 'spot check'), inA(lt, L[1] + 2.9)) +
          fade(name(NL.vault, 'sealed pile'), inA(lt, L[2] + .3));
      } else {
        over += fade(pp('practice pile = train set', null, 'violet'), inA(lt, L[3] + .3)) +
          fade(name(NL.spot, 'spot check = validation set', null, 'violet'), inA(lt, L[3] + 2.2)) +
          fade(name(NL.vault, 'sealed pile = test set', null, 'violet'), inA(lt, L[3] + 4.4));
        over += fade(pp('practice pile'), 1 - inA(lt, L[3] + .3)) + fade(name(NL.spot, 'spot check'), 1 - inA(lt, L[3] + 2.2)) +
          fade(name(NL.vault, 'sealed pile'), 1 - inA(lt, L[3] + 4.4));
      }
      over += fade(P({ x: 280, y: -150, text: 'drilled too long: memorized', tone: 'sand' }), span(lt, L[4] + .3, L[5]));
      over += fade(P({ x: 280, y: -116, text: 'new letters: wrong trays', tone: 'danger' }), span(lt, L[4] + 2.4, L[5]));
      over += rail('Where it breaks: the model gives only the label', 'ink', inA(lt, L[5]));
      var pk = loop(c.L.ct.pts, lt, 0.4, 99, 1.3, 'msg', false, 'rect') + (on(1) ? loop(c.L.pc.pts, lt, L[1] + .3, 99, on(4) && lt < L[5] ? 0.7 : 1.3, 'mine') : '') +
        (c.L.sp && lt > L[1] + 2.9 ? loop(c.L.sp.pts, lt, L[1] + 2.9, L[2], 1.3, 'mine') : '') + (c.L.vc && on(2) ? loop(c.L.vc.pts, lt, L[2] + .3, L[3], 1.3, 'req') : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var f = (lt - L[3] - .3) / 6.5;                      // the run, from step 0 to step 100
      var tv = on(3) ? lerp(.86, .02, f / .6) : .86;      // train loss near 0 by step 60
      var vv = !on(3) ? .86 : f < .25 ? lerp(.86, .36, f / .25) : lerp(.36, .74, (f - .25) / .75);   // lowest at step 25
      var r = run(lt, tv, vv, { g: inA(lt, L[3]), hiTab: lt < L[1], hiM: on(3), hiVa: on(3) && f > .25, vaTone: on(3) && f > .3 ? 'danger' : 'plain' });
      var over = r.over;
      over += fade(P({ x: 250, y: 116, text: 'batches of 4 rows', tone: 'plain' }), inA(lt, 0.8));
      over += fade(P({ x: 0, y: 190, text: 'pause: how many steps in one full pass?', tone: 'violet' }), span(lt, L[1] + .2, L[2]));
      over += col([['192 ÷ 4 = 48 steps per pass', 'mint'], ['100 steps: about 2 passes', 'sand']], 250, 150, lt, L[2] + .3, 2.2);
      if (on(3)) {
        var step = Math.round(100 * cl(f));
        over += fade(P({ x: -230, y: -80, text: 'step ' + step, tone: 'ink' }), inA(lt, L[3] + .3));
        over += fade(P({ x: 230, y: -112, text: 'step 25: validation lowest', tone: 'mint' }), inA(lt, L[3] + .3 + 6.5 * .25));
        over += fade(P({ x: 230, y: -78, text: 'after that: it climbs', tone: 'danger' }), inA(lt, L[3] + .3 + 6.5 * .5));
      }
      var pk = loop(r.L.tm.pts, lt, 0.4, 99, on(3) ? 0.7 : 1.3, 'mine') + (on(3) ? loop(r.L.tr.pts, lt, L[3] + .4, 99, 1.3, 'back') + loop(r.L.va.pts, lt, L[3] + .9, 99, 1.3, 'back') : '');
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = run(lt, on(2) ? .36 : .02, on(2) ? .36 : .74, { hiVa: !on(1), hiM: on(2), vaTone: on(2) ? 'mint' : 'danger' });
      var over = r.over;
      over += rail('Overfitting: it memorizes the training rows', 'ink', inA(lt, 0.3));
      over += fade(P({ x: 230, y: 130, text: 'epoch: one full pass over the data', tone: 'violet' }), inA(lt, L[1] + .3));
      over += fade(P({ x: 230, y: 164, text: '100 steps × batch 4: about 2 epochs', tone: 'mint' }), inA(lt, L[2] + .3));
      over += P({ x: -230, y: -80, text: on(2) ? 'step 25' : 'step 100', tone: 'ink' });
      var pk = loop(r.L.tm.pts, lt, 0.3, 99, 1.3, 'mine') + loop(r.L.va.pts, lt, 0.8, 99, 1.3, 'back');
      return { links: r.links, ents: r.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ta: D.Connect(CL.tab, CL.ad, { variant: 'solid' }), as: D.Connect(CL.ad, CL.sc, { variant: on(3) ? 'solid' : 'dashed' }),
        tp: D.Connect(CL.tab, CL.pb, { variant: on(3) ? 'solid' : 'dashed' }), ps: D.Connect(CL.pb, CL.sc, { variant: on(3) ? 'solid' : 'dashed' }) };
      var ents = D.Table({ x: CL.tab.x, y: CL.tab.y, rows: 4, cols: 3, highlight: on(1) && lt < L[2] }) +
        D.Model({ x: CL.ad.x, y: CL.ad.y, mat: 'green', highlight: on(2) && lt < L[3] }) +
        fade(D.Model({ x: CL.pb.x, y: CL.pb.y, mat: 'orange' }), on(3) ? 1 : .35) +
        fade(D.Scales({ x: CL.sc.x, y: CL.sc.y, tilt: 0, left: 'orange', right: 'green', highlight: on(3) }), on(3) ? 1 : .35);
      var over = name(CL.tab, 'test: 48 rows') + name(CL.ad, 'adapter') + fade(name(CL.pb, 'prompted baseline'), on(3) ? 1 : .35);
      over += rail('Is the lowest validation loss the whole story? Not quite.', 'ink', inA(lt, 0.3));
      over += col([['1. report test accuracy, scored once', 'mint']], 270, 60, lt, L[1] + .3);
      over += col([['2. same template, thinking off', 'violet']], 270, 94, lt, L[2] + .3);
      over += col([['3. the same rows as the baseline', 'sand'], ['1 row = about 2 points: noise', 'danger']], 270, 128, lt, L[3] + .3, 2.6);
      var pk = loop(Lk.ta.pts, lt, 0.4, 99, 1.3, 'req') + (on(3) ? loop(Lk.tp.pts, lt, L[3] + .3, 99, 1.3, 'req') + loop(Lk.as.pts, lt, L[3] + 1.2, 99, 1.3, 'back') + loop(Lk.ps.pts, lt, L[3] + 1.2, 99, 1.3, 'back') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = clerk(lt, { practice: 1, spot: 1, vault: 1, vaultOn: on(2), hiP: on(1) && lt < L[2], hiV: on(2) && lt < L[3], dimP: on(2) });
      var over = c.over;
      over += rail('Train again: 25 steps. Score held-out rows only.', 'ink', inA(lt, 0.3));
      over += fade(pp('train loss: knows this pile', null, 'sand'), inA(lt, L[1] + .3));
      over += fade(name(NL.spot, 'spot check'), 1);
      over += fade(name(NL.vault, 'test score: can do the job', null, 'mint'), inA(lt, L[2] + .3));
      over += rail('Then: an honest score, and a served copy that matches', 'violet', inA(lt, L[3] + .3), 1);
      var pk = loop(c.L.ct.pts, lt, 0.4, 99, 1.3, 'msg', false, 'rect') + (on(2) ? loop(c.L.vc.pts, lt, L[2] + .3, 99, 1.3, 'req') : loop(c.L.pc.pts, lt, 0.4, 99, 1.3, 'mine'));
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
