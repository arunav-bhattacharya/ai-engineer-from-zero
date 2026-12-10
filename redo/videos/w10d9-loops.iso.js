/* House 3D frames for "Three loops, and the check that never reports" (w10d9-loops).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'Tests that never see the prompt', loops: 'Three loops', car: 'Checks on a car',
    predict: 'Make a guess', break: 'A check that never reports', fix: 'Filter the job', guard: 'Two rules', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, tone, dx, dy) { return P({ x: o.x + (dx || 0), y: G.under(o) + (dy || 0), text: text, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function bubble(at, text, tone, a, max, tail) { return fade(Say({ x: at.x, y: at.y, text: text, tone: tone, tail: tail || 'tl', max: max || 170 }), a); }

  // the floor: the CI run (a conveyor along V) with the developer 8 cells along -V, the gate 8 along U, the local model
  // 8 along -U and the CI key 8 along V. The image sits 8 cells along U from the gate, the new revision 8 along V from the image.
  var F0 = { dev: G.person(-336, 14), ci: G.conveyor(-224, -42, 4, 'V'), gate: G.gate(-112, 14), model: G.model(-336, -98),
    key: G.key(-112, -98), img: G.container(0, 70), neu: G.app(112, 14) };
  // the analogy: the car in the middle; the quick glance 10 cells along -U, the alignment 10 along U, the yearly inspection 10 along V
  var Pc = { car: G.box(-196, 14, 44, 26), glance: G.gauge(-336, -56), align: G.tool(-56, 84), yearly: G.form(-56, -56) };
  var SAY_AT = { x: -272, y: 130 };
  var TOP = { x: 40, y: -188 }, RX = 270, RY = -60, LOW = { x: 20, y: 200 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };

  // the floor; o: hi {...}, hot [...], cut {...}, pn {k: [text, tone]}, gate ('open' | 'closed'), items (on the belt)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, hot = o.hot || [], cut = o.cut || {}, pn = o.pn || {};
    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var C = function (a, z, id, heads) { return D.Connect(F0[a], F0[z], { heads: heads || 'end', variant: v(id) }); };
    var F = { dc: C('dev', 'ci', 'dc'), cg: C('ci', 'gate', 'cg'), cm: C('ci', 'model', 'cm', 'both'), ck: C('ci', 'key', 'ck', 'both'),
      gi: C('gate', 'img', 'gi'), in: C('img', 'neu', 'in') };
    var links = ['dc', 'cg', 'cm', 'ck', 'gi', 'in'].map(function (k) { return F[k].svg; }).join('');
    var ents = D.Key({ x: F0.key.x, y: F0.key.y, highlight: hi.key }) + D.Model({ x: F0.model.x, y: F0.model.y, highlight: hi.model, glow: hi.model }) +
      D.Conveyor({ x: F0.ci.x, y: F0.ci.y, cells: 4, axis: 'V', items: o.items || ['blue', 'green'], highlight: hi.ci }) +
      D.Gate({ x: F0.gate.x, y: F0.gate.y, state: o.gate || 'open', highlight: hi.gate }) + D.App({ x: F0.neu.x, y: F0.neu.y, highlight: hi.neu }) +
      D.Container({ x: F0.img.x, y: F0.img.y, highlight: hi.img }) + D.Person({ x: F0.dev.x, y: F0.dev.y, role: 'person', face: 'right', highlight: hi.dev });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx, dy) { var p = pn[k] || [text, tone(k)];
      // a long note on the CI run sits to the right of the box, between its two right-hand links
      if (k === 'ci' && pn.ci) { var w = (D.measure ? D.measure(p[0]) : p[0].length * 6.3) + 18; return P({ x: F0.ci.x + 50 + w / 2, y: F0.ci.y + 2, text: p[0], tone: p[1] }); }
      return name(F0[k], p[0], p[1], dx == null && k === 'gate' ? -24 : dx, dy); };
    var over = nm('dev', 'Developer') + nm('ci', 'CI run') + nm('gate', 'eval gate') + nm('img', 'image') + nm('neu', 'new revision') +
      P({ x: F0.model.x + 64, y: F0.model.y, text: pn.model ? pn.model[0] : 'local model', tone: pn.model ? pn.model[1] : tone('model') }) +
      P({ x: F0.key.x + 70, y: F0.key.y - 4, text: pn.key ? pn.key[0] : 'CI key', tone: pn.key ? pn.key[1] : tone('key') });
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function push(F, lt, t0, kind) { return ride(F.dc.pts, lt, t0, .8, kind || 'req'); }   // one push, developer to CI
  function ship(F, lt, t0) { return ride(F.cg.pts, lt, t0, .7, 'mine') + ride(F.gi.pts, lt, t0 + .7, .7, 'mine') + ride(F.in.pts, lt, t0 + 1.4, .7, 'mine'); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hot: lt < L[1] ? ['dc', 'cg', 'gi', 'in'] : ['dc'], hi: lt < L[1] ? { ci: true, neu: lt >= L[0] + 4 } : { dev: true, ci: lt >= L[1] + 3.4 },
        pn: lt >= L[1] + 3.4 ? { ci: ['unit tests: all pass', 'mint'] } : {} });
      var over = pill(R(0), 'every pull request: the tests', 'sand', inA(lt, L[0] + 1.2));
      over += pill(R(1), 'every merge: out in stages', 'mint', inA(lt, L[0] + 4.0));
      over += bubble(SAY_AT, 'One sentence changed in the system prompt.', 'note', inA(lt, L[1] + .8), 170);
      over += pill(LOW, 'is the change safe to merge?', 'ink', inA(lt, L[1] + 5.4));
      var pk = push(F, lt, L[0] + .4) + ship(F, lt, L[0] + 2.4) + push(F, lt, L[1] + 1.4, 'msg');
      return out(F, pk, over);
    },
    pain: function (lt, L) {
      var paid = lt >= L[0] + 4.2;
      var F = floor(lt, { hot: paid ? ['ck', 'dc'] : ['dc'], cut: paid ? {} : { cm: 1 }, hi: paid ? { key: true } : { ci: true },
        pn: paid ? { key: ['the paid judge', 'danger'] } : {} });
      var over = pill(R(0), 'unit tests: a fake model', 'sand', inA(lt, L[0] + .6));
      over += pill(R(1), 'they never see the prompt', 'danger', inA(lt, L[0] + 2.6));
      over += pill(R(2), 'a real eval: minutes, and money', 'violet', inA(lt, L[0] + 4.4));
      over += pill(R(3), 'every push pays, even a typo fix', 'danger', inA(lt, L[1] + 1.4));
      over += pill(LOW, 'run the slow check only when it can change the outcome', 'ink', inA(lt, L[1] + 5.6));
      var pk = '';
      if (paid) pk += ride(F.ck.pts, lt, L[0] + 4.6, .9, 'mine');
      for (var k = 0; k < 4; k++) pk += push(F, lt, L[1] + .6 + k * .9, k === 3 ? 'poison' : 'req');
      return out(F, pk, over);
    },
    loops: function (lt, L) {
      var smoke = lt >= L[1] && lt < L[2], merge = lt >= L[2] && lt < L[2] + 4.2, night = lt >= L[2] + 4.2;
      var hot = lt < L[1] ? ['dc'] : smoke ? ['dc', 'cm'] : merge ? ['cg', 'gi', 'in'] : ['ck', 'cm'];
      var F = floor(lt, { hot: hot, cut: lt < L[1] ? { ck: 1 } : {},
        hi: lt < L[1] ? { ci: true, dev: true } : smoke ? { ci: true, model: true } : merge ? { img: true, neu: true } : { key: true, model: true },
        pn: night ? { model: ['the paid judge', 'violet'] } : {} });
      var over = pill(R(0), 'pull request: fast checks, no key', 'sand', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'an AI file changed: smoke eval', 'mint', inA(lt, L[1] + .6));
      over += pill(R(2), 'merge: build, deploy, test', 'mint', inA(lt, L[2] + .6));
      over += pill(R(3), 'night: full suite, paid judge', 'violet', inA(lt, L[2] + 4.4));
      var pk = push(F, lt, L[0] + 1.0);
      if (smoke) pk += ride(F.cm.pts, lt, L[1] + 1.2, .9, 'msg') + ride(F.cm.pts, lt, L[1] + 2.4, .9, 'back', true);
      if (merge) pk += ship(F, lt, L[2] + .8);
      if (night) pk += ride(F.ck.pts, lt, L[2] + 4.8, .9, 'mine') + ride(F.cm.pts, lt, L[2] + 5.8, .9, 'msg');
      return out(F, pk, over);
    },
    car: function (lt, L) {
      var a = D.Connect(Pc.glance, Pc.car, { heads: 'end', variant: lt >= L[0] + 1.0 ? 'solid' : 'dashed' });
      var b = D.Connect(Pc.align, Pc.car, { heads: 'end', variant: lt >= L[0] + 5.0 ? 'solid' : 'dashed' });
      var c = D.Connect(Pc.yearly, Pc.car, { heads: 'end', variant: lt >= L[0] + 9.0 ? 'solid' : 'dashed' });
      var map = lt >= L[1], drift = lt >= L[2];
      var ents = D.Form({ x: Pc.yearly.x, y: Pc.yearly.y, rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], highlight: !map && lt >= L[0] + 9.0 }) +
        D.Gauge({ x: Pc.glance.x, y: Pc.glance.y, value: .7, highlight: !map && lt >= L[0] + 1.0 && lt < L[0] + 5.0 }) +
        D.Block({ x: Pc.car.x, y: Pc.car.y, a: 44, t: 26, icon: false, label: 'car', highlight: drift }) +
        D.Tool({ x: Pc.align.x, y: Pc.align.y, highlight: !map && lt >= L[0] + 5.0 && lt < L[0] + 9.0 });
      var over = name(Pc.car, drift ? 'a parked car: no change' : 'the car', drift ? 'sand' : 'plain') +
        name(Pc.glance, map ? 'every pull request' : 'every trip: a glance', map ? 'sand' : 'plain') +
        name(Pc.align, map ? 'an AI file changed' : 'new tyres: alignment', map ? 'mint' : 'plain') +
        name(Pc.yearly, map ? 'every night' : 'every year: inspection', map ? 'violet' : 'plain');
      over += pill(R(0), 'glance = fast checks', 'sand', inA(lt, L[1] + 1.4));
      over += pill(R(1), 'alignment = smoke eval', 'mint', inA(lt, L[1] + 4.6));
      over += pill(R(2), 'inspection = nightly run', 'violet', inA(lt, L[1] + 7.6));
      over += pill(R(4), 'a hosted model can drift', 'danger', inA(lt, L[2] + 2.6));
      over += pill(LOW, 'so the nightly run happens, even with no new code', 'ink', inA(lt, L[2] + 6.4));
      var pk = ride(a.pts, lt, L[0] + 1.2, .9, 'msg') + ride(b.pts, lt, L[0] + 5.2, .9, 'msg') + ride(c.pts, lt, L[0] + 9.2, .9, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var F = floor(lt, { hot: lt >= L[1] ? ['dc'] : [], hi: lt < L[1] ? { ci: true } : { dev: true, gate: lt >= L[1] + 2.2 },
        pn: lt >= L[1] + 2.2 ? { gate: ['required check: evals', 'sand'] } : lt < L[1] ? { ci: ['a filter on the whole run', 'sand'] } : {} });
      var over = pill(R(0), 'did an AI file change?', 'plain', inA(lt, L[0] + .8));
      over += pill(R(1), 'obvious answer: filter the workflow', 'sand', inA(lt, L[0] + 3.0));
      over += bubble(SAY_AT, 'Only README.md changed.', 'note', inA(lt, L[1] + 3.8), 150);
      over += pill(LOW, 'pause and guess: what happens?', 'ink', inA(lt, L[1] + 6.6));
      var pk = push(F, lt, L[1] + 4.2, 'msg');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var F = floor(lt, { gate: 'closed', items: [], cut: { dc: 1 }, hi: lt < L[1] ? { ci: true } : { gate: true },
        pn: { ci: ['no run, no report', 'danger'], gate: lt >= L[1] + 2.6 ? ['required check: Pending', 'danger'] : ['required check: evals', 'plain'] } });
      var over = pill(R(0), 'the workflow never starts', 'danger', inA(lt, L[0] + .4));
      over += pill(R(1), 'so it never reports', 'danger', inA(lt, L[0] + 1.8));
      over += pill(R(3), 'GitHub still waits for it', 'sand', inA(lt, L[1] + 1.0));
      over += bubble(SAY_AT, 'Merge blocked, for a README edit.', 'bad', inA(lt, L[1] + 4.4), 150);
      return out(F, '', over);
    },
    fix: function (lt, L) {
      var pass = lt >= L[1] + 2.6;
      var F = floor(lt, { hot: pass ? ['dc', 'cg', 'gi'] : ['dc'], gate: pass ? 'open' : 'closed', items: ['blue', 'green'],
        hi: lt < L[1] ? { ci: true } : { gate: true },
        pn: lt < L[0] + 3.4 ? {} : lt < L[1] + 2.6 ? { ci: ['a step sets a flag: ai', 'sand'] } : { gate: ['evals: skipped = success', 'mint'], ci: ['ai = false', 'sand'] } });
      var over = pill(R(0), 'filter the job, never the workflow', 'mint', inA(lt, L[0] + .6));
      over += pill(R(1), 'a step lists the changed files', 'sand', inA(lt, L[0] + 3.4));
      over += pill(R(3), 'the eval job reads the flag', 'sand', inA(lt, L[1] + .4));
      over += pill(R(4), 'the merge goes through', 'mint', inA(lt, L[1] + 6.4));
      var pk = push(F, lt, L[0] + 1.4, 'msg') + ride(F.cg.pts, lt, L[1] + 3.0, .8, 'mine') + ride(F.gi.pts, lt, L[1] + 3.8, .8, 'mine');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var lock = lt >= L[1];
      var F = floor(lt, { hot: ['dc'], cut: lock ? {} : { cm: 1, ck: 1 }, hi: lock ? { dev: true, ci: lt >= L[1] + 3.0 } : { ci: true },
        pn: lock && lt >= L[1] + 3.0 ? { ci: ['smoke eval: runs', 'mint'] } : {} });
      var over = pill(R(0), 'every unit test: a fake model', 'mint', inA(lt, L[0] + .8));
      over += pill(R(1), 'the fast loop: no key, no cost', 'sand', inA(lt, L[0] + 3.2));
      over += bubble(SAY_AT, 'Only uv.lock changed.', 'note', inA(lt, L[1] + .6), 150);
      over += pill(R(3), 'the lock file counts as an AI file', 'violet', inA(lt, L[1] + 1.6));
      over += pill(R(4), 'a new SDK can change the bot', 'danger', inA(lt, L[1] + 4.4));
      var pk = push(F, lt, L[1] + 1.0, 'msg');
      if (lock) pk += ride(F.cm.pts, lt, L[1] + 3.2, .9, 'msg');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { hot: ['dc', 'cm', 'cg', 'gi', 'in'], hi: lt < L[1] ? { model: true } : { ci: true, gate: true } });
      var over = pill(TOP, 'is a one-line prompt change safe to merge?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'only after a smoke eval says so', 'mint', inA(lt, L[0] + 3.6));
      over += pill(R(1), 'cheap checks: often', 'sand', inA(lt, L[1] + .4));
      over += pill(R(2), 'paid checks: rarely', 'violet', inA(lt, L[1] + 2.0));
      over += pill(R(3), 'the filter goes on the job', 'mint', inA(lt, L[1] + 3.8));
      over += pill(LOW, 'Next: the eval gate, compared with main', 'sand', inA(lt, L[2]));
      var pk = push(F, lt, L[0] + .6, 'msg') + ride(F.cm.pts, lt, L[0] + 1.6, .9, 'msg') + ride(F.cm.pts, lt, L[0] + 2.6, .9, 'back', true) + ship(F, lt, L[1] + .6);
      return out(F, pk, over);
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
