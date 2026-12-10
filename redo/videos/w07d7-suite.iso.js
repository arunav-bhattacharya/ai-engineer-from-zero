/* House 3D frames for "The suite: adapter, trials and the gate" (w07d7-suite).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'Five scripts by hand', pack: 'A regression pack', map: 'Map it to your bot',
    'break': 'Two of three', gate: 'The gate', guard: 'Where it breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -118 : -152), text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  var RX = 255;  // the note column on the right, clear of every name pill

  // layouts (top-face centres on grid nodes)
  // S: the suite. Set -(U, 8)-> Runner -(V, 6)-> Adapter -(V, 6)-> Bot; Runner -(U, 8)-> Scorecard -(V, 8)-> Gate;
  // Runner -(-V, 8)-> Results. The dice stand on a free cell.
  var SL = { set: G.table(-210, -35, 5, 3), run: G.app(-98, 21), ad: G.socket(-14, -21, 2), bot: G.person(70, -63),
    form: G.form(14, 77), gate: G.gate(126, 21), log: G.ledger(-210, 77), dice: G.dice(182, -77) };
  // F: five pieces from the Evals section, one script each. Then you, and a release gate on the V line.
  var FL = { set: G.table(-224, -56, 3, 3), ad: G.socket(-112, -84, 2), form: G.form(0, -84), judge: G.scales(112, -98), log: G.ledger(224, -56),
    you: G.person(-140, 98), rel: G.gate(0, 28) };
  // R: the regression pack. Payment tests on a belt -(V, 8)-> Summary -(U, 8)-> Release gate.
  var RL = { belt: G.conveyor(-140, 42, 6, 'V'), form: G.form(-28, -14), gate: G.gate(84, 42) };
  // M: the margin. The test set, a pair of scales (two rates that weigh the same), the scorecard and the gate, with no links.
  var ML = { set: G.table(-196, 0, 5, 3), scales: G.scales(-14, -49), form: G.form(-14, 77), gate: G.gate(168, 28) };

  function suite(lt, o) {  // the suite of layout S
    o = o || {}; var h = o.hi || {};
    var k = {
      sr: D.Connect(SL.set, SL.run, { variant: 'solid' }), ra: D.Connect(SL.run, SL.ad, { heads: 'both', variant: 'solid' }),
      ab: D.Connect(SL.ad, SL.bot, { heads: 'both', variant: 'solid' }), rf: D.Connect(SL.run, SL.form, { variant: 'solid' }),
      fg: D.Connect(SL.form, SL.gate, { variant: 'solid' }), rl: D.Connect(SL.run, SL.log, { variant: 'solid' })
    };
    var ents = D.Table({ x: SL.set.x, y: SL.set.y, rows: 5, cols: 3, highlight: h.set, hl: o.hl }) +
      D.Ledger({ x: SL.log.x, y: SL.log.y, rows: o.runs || 6, fresh: !!o.fresh, highlight: h.log }) +
      D.App({ x: SL.run.x, y: SL.run.y, highlight: h.run }) +
      D.Socket({ x: SL.ad.x, y: SL.ad.y, ports: 2, plugged: [o.plug ? { i: 0, mat: o.plug } : 0], highlight: h.ad }) +
      D.Form({ x: SL.form.x, y: SL.form.y, title: o.title || null, rows: o.rows || [{}, {}, {}, {}], highlight: h.form }) +
      D.Gate({ x: SL.gate.x, y: SL.gate.y, state: o.closed ? 'closed' : 'open', highlight: h.gate }) +
      D.Person({ x: SL.bot.x, y: SL.bot.y, role: 'bot', face: 'left', highlight: h.bot }) +
      (o.dice ? D.Dice({ x: SL.dice.x, y: SL.dice.y, value: 3, highlight: h.dice }) : '');
    var tone = function (key) { return h[key] ? 'mint' : 'plain'; };
    var over = name(SL.set, 'Test set: 21 cases', 'file', tone('set')) + name(SL.run, 'Runner', 'server', tone('run')) +
      name(SL.ad, 'Adapter', 'zap', tone('ad')) + name(SL.bot, 'Your bot', 'user', tone('bot')) + name(SL.form, 'Scorecard', 'check', tone('form')) +
      name(SL.gate, o.closed ? 'Gate: blocked' : 'Gate', 'shield', o.closed ? 'danger' : tone('gate')) + name(SL.log, 'Saved runs', 'file', tone('log')) +
      (o.dice ? name(SL.dice, '3 trials', 'zap', tone('dice')) : '');
    var links = Object.keys(k).map(function (x) { return k[x].svg; }).join('');
    return { k: k, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var show = function (i) { return inA(lt, L[0] + 0.5 + i * .5); }, own = lt >= L[1];
      var ents = fade(D.Table({ x: FL.set.x, y: FL.set.y, rows: 3, cols: 3 }), show(0)) + fade(D.Socket({ x: FL.ad.x, y: FL.ad.y, ports: 2, plugged: [0] }), show(1)) +
        fade(D.Form({ x: FL.form.x, y: FL.form.y, rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }] }), show(2)) +
        fade(D.Scales({ x: FL.judge.x, y: FL.judge.y, tilt: 0 }), show(3)) + fade(D.Ledger({ x: FL.log.x, y: FL.log.y, rows: 5 }), show(4));
      var nm = function (o, i, text, script) { return fade(name(o, own ? script : text, own ? 'file' : 'zap', own ? 'sand' : 'plain'), show(i)); };
      var over = nm(FL.set, 0, 'Test set', 'lint_testset.py') + nm(FL.ad, 1, 'Adapter', 'bot.py') + nm(FL.form, 2, 'Code checks', 'checks.py') +
        nm(FL.judge, 3, 'Judge', 'judge.py') + nm(FL.log, 4, 'Compare runs', 'a diff by hand');
      over += rail('five pieces you built', 'sand', inA(lt, L[0]), 0);
      over += rail('one script each', 'violet', inA(lt, L[1]), 1);
      over += rail('How do you know that a change is safe?', 'ink', inA(lt, L[2]), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    pain: function (lt, L, E2) {
      var skip = lt >= L[1], ship = lt >= L[2];
      var y = D.Connect(FL.you, FL.rel, { variant: 'solid' });
      var dim = function (svg, i) { return skip && i !== 2 ? fade(svg, .3) : svg; };
      var ents = dim(D.Table({ x: FL.set.x, y: FL.set.y, rows: 3, cols: 3 }), 0) + dim(D.Socket({ x: FL.ad.x, y: FL.ad.y, ports: 2, plugged: [0] }), 1) +
        D.Form({ x: FL.form.x, y: FL.form.y, rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], highlight: skip && !ship }) +
        dim(D.Scales({ x: FL.judge.x, y: FL.judge.y, tilt: 0 }), 3) + dim(D.Ledger({ x: FL.log.x, y: FL.log.y, rows: 5 }), 4) +
        D.Gate({ x: FL.rel.x, y: FL.rel.y, state: 'open', highlight: ship }) +
        D.Person({ x: FL.you.x, y: FL.you.y, role: 'engineer', face: 'right', highlight: lt < L[1] });
      var over = name(FL.you, 'You', 'user', lt < L[1] ? 'mint' : 'plain') + name(FL.rel, 'Release', 'shield', ship ? 'mint' : 'plain') +
        fade(name(FL.set, 'Test set', 'file'), skip ? .3 : 1) + fade(name(FL.ad, 'Adapter', 'zap'), skip ? .3 : 1) + name(FL.form, 'Code checks', 'check', skip && !ship ? 'mint' : 'plain') +
        fade(name(FL.judge, 'Judge', 'zap'), skip ? .3 : 1) + fade(name(FL.log, 'Compare runs', 'file'), skip ? .3 : 1);
      over += rail('before a release, you run the tests', 'sand', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('it is late: four scripts skipped', 'danger', inA(lt, L[1]), 0);
      over += pill(RX, 150, 'one script ran: ship it', 'mint', inA(lt, L[2]));
      over += rail('A vibe check again, with more steps.', 'danger', inA(lt, L[3]), 1);
      var pk = ship ? loop(y.pts, lt, L[2] + .3, 99, 1.4, 'req') : '';
      return { links: y.svg, ents: ents, packets: pk, over: over };
    },
    pack: function (lt, L, E2) {
      var a = D.Connect(RL.belt, RL.form, { variant: 'solid' }), b = D.Connect(RL.form, RL.gate, { variant: 'solid' });
      var runs = lt >= L[1], read = lt >= L[2], stop = lt >= L[3];
      var items = ['orange', 'orange', stop ? 'red' : 'orange'];
      var ents = D.Conveyor({ x: RL.belt.x, y: RL.belt.y, cells: 6, axis: 'V', items: items, highlight: runs && !read }) +
        D.Form({ x: RL.form.x, y: RL.form.y, title: 'Summary', rows: read ? [{ label: 'pass', mark: 'ok' }, { label: 'pass', mark: 'ok' }, { label: 'fails', mark: 'bad' }] : [{}, {}, {}], highlight: read && !stop }) +
        D.Gate({ x: RL.gate.x, y: RL.gate.y, state: stop ? 'closed' : 'open', highlight: stop });
      var over = name(RL.belt, 'Payment tests', 'file', runs && !read ? 'mint' : 'plain') + name(RL.form, 'Summary and failures', 'check', read && !stop ? 'mint' : 'plain') +
        name(RL.gate, stop ? 'Release: stopped' : 'Release', 'shield', stop ? 'danger' : 'plain');
      over += rail('A regression pack', 'ink', inA(lt, L[0]), 0);
      over += pill(RX, -40, 'hundreds of tests before every release', 'sand', inA(lt, L[1]));
      over += pill(RX, -6, 'nobody reads every log line', 'violet', inA(lt, L[2]));
      over += pill(RX, 28, 'the numbers drop: the release stops', 'danger', inA(lt, L[3]));
      var pk = runs ? loop(a.pts, lt, L[1], 99, 1.1, 'mine') + loop(a.pts, lt, L[1] + .55, 99, 1.1, 'mine') : '';
      if (read) pk += loop(b.pts, lt, L[2] + .3, stop ? L[3] : 99, 1.2, 'msg', false, 'rect');
      if (stop) pk += loop(b.pts, lt, L[3] + .2, 99, 1.2, 'poison');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    map: function (lt, L, E2) {
      var hi = {};
      if (lt < L[1]) hi.set = true; else if (lt < L[2]) hi.run = true; else if (lt < L[3]) hi.ad = true; else if (lt < L[4]) hi.form = true; else hi.gate = true;
      var p = suite(lt, { hi: hi, rows: lt >= L[3] + 1 ? [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }, { mark: 'ok' }] : null });
      var over = p.over;
      over += rail('each payment test = one case', 'sand', inA(lt, L[0]), 0);
      over += rail('the runner calls the bot only through the adapter', 'violet', inA(lt, L[1]), 1);
      over += pill(RX, -60, 'a new bot: a new adapter, nothing else', 'mint', inA(lt, L[2]));
      over += pill(RX, 150, 'checks score each answer', 'sand', inA(lt, L[3]));
      over += rail('the rule that stops the release = the gate', 'mint', inA(lt, L[4]), 2);
      var pk = loop(p.k.sr.pts, lt, L[0] + .4, L[2], 1.2, 'mine') +
        ride(p.k.ra.pts, lt, L[1] + .6, .8, 'req') + ride(p.k.ab.pts, lt, L[1] + 1.4, .8, 'req') + ride(p.k.ab.pts, lt, L[1] + 2.2, .8, 'back', true) +
        ride(p.k.ra.pts, lt, L[1] + 3, .8, 'back', true) +
        loop(p.k.ab.pts, lt, L[2] + .3, L[3], 1.2, 'req') +
        loop(p.k.rf.pts, lt, L[3] + .2, L[4], 1.2, 'msg', false, 'rect') + loop(p.k.fg.pts, lt, L[4] + .2, 99, 1.2, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    'break': function (lt, L, E2) {
      var hi = { dice: lt < L[1], bot: lt >= L[1] && lt < L[2], form: lt >= L[4] };
      var fail = lt >= L[4];
      var p = suite(lt, { hi: hi, dice: true, title: fail ? 'Score' : null,
        rows: fail ? [{ label: 'FAIL', mark: 'bad' }, { label: '2/3', mark: null }, {}] : null });
      var over = p.over;
      over += rail('answers vary: ask each question three times', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, -6, 'trial 1: right', 'mint', inA(lt, L[1]));
      over += pill(RX, 28, 'trial 2: right', 'mint', inA(lt, L[1] + .8));
      over += pill(RX, 62, 'trial 3: wrong', 'danger', inA(lt, L[1] + 1.6));
      over += rail('Pause: is two of three a pass?', 'ink', inA(lt, L[2]) * outA(lt, L[3]), 2);
      over += rail('No. A customer gets one answer, and no vote.', 'danger', inA(lt, L[3]) * outA(lt, L[4]), 2);
      over += rail('A case passes only when every trial passes.', 'mint', inA(lt, L[4]), 2);
      var pk = ride(p.k.ab.pts, lt, L[0] + .4, .8, 'req') + ride(p.k.ab.pts, lt, L[0] + 1.2, .8, 'req') + ride(p.k.ab.pts, lt, L[0] + 2, .8, 'req') +
        ride(p.k.ab.pts, lt, L[1] + .1, .8, 'back', true) + ride(p.k.ab.pts, lt, L[1] + .9, .8, 'back', true) + ride(p.k.ab.pts, lt, L[1] + 1.7, .8, 'poison', true) +
        ride(p.k.rf.pts, lt, L[4] + .2, 1, 'poison');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    gate: function (lt, L, E2) {
      var low = lt >= L[1], must = lt >= L[2], exit = lt >= L[3];
      var p = suite(lt, { hi: { gate: true, form: lt < L[2] }, closed: low, title: 'Score',
        rows: [{ label: 'rate', mark: low ? 'bad' : 'ok' }, { label: 'pii', mark: must ? 'bad' : null }, {}] });
      var over = p.over;
      over += rail('MIN_PASS = 80%', 'sand', inA(lt, L[0]), 0);
      over += pill(RX, -40, '19 of 21 = 90%: above the gate', 'mint', inA(lt, L[0]) * outA(lt, L[1]));
      over += pill(RX, -40, '16 of 21 = 76%: blocked', 'danger', inA(lt, L[1]));
      over += rail('one failed must-pass case blocks it too', 'violet', inA(lt, L[2]), 1);
      over += rail('exit code 1: CI stops the merge', 'danger', inA(lt, L[3]), 2);
      var pk = loop(p.k.rf.pts, lt, L[0] + .3, L[1], 1.2, 'msg', false, 'rect') + loop(p.k.fg.pts, lt, L[0] + .8, L[1], 1.2, 'msg', false, 'rect') +
        (exit ? loop(p.k.fg.pts, lt, L[3] + .2, 99, 1.2, 'poison') : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var rate = lt >= L[1], noise = lt >= L[2], hold = lt >= L[3];
      var ents = D.Table({ x: ML.set.x, y: ML.set.y, rows: 5, cols: 3, highlight: rate && !noise }) +
        D.Scales({ x: ML.scales.x, y: ML.scales.y, tilt: 0, left: 'green', right: 'orange', highlight: rate && !hold }) +
        D.Form({ x: ML.form.x, y: ML.form.y, title: 'Flips', rows: noise ? [{ label: 'flip', mark: 'bad' }, { label: 'flip', mark: 'ok' }, {}] : [{}, {}, {}], highlight: noise && !hold }) +
        D.Gate({ x: ML.gate.x, y: ML.gate.y, state: 'closed', highlight: hold });
      var over = name(ML.set, '21 cases', 'file', rate && !noise ? 'mint' : 'plain') + name(ML.scales, '86% and 81% weigh the same', 'eye', rate && !hold ? 'mint' : 'plain') +
        name(ML.form, 'FLIP lines', 'check', noise && !hold ? 'mint' : 'plain') + name(ML.gate, 'Gate: 80%', 'shield', hold ? 'mint' : 'plain');
      over += rail('a payment test: green or red', 'sand', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('a rate on 21 cases: about ±17 points', 'violet', inA(lt, L[1]), 0);
      over += pill(RX, -60, 'one case up or down: noise', 'sand', inA(lt, L[2]));
      over += pill(RX, -26, 'read the flips, run again', 'mint', inA(lt, L[2] + 1));
      over += pill(RX, 120, 'MIN_PASS = 0.70?  No.', 'danger', inA(lt, L[3]));
      over += rail('Fix the bot, or fix a wrong case with proof.', 'mint', inA(lt, L[3] + 1.6), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L, E2) {
      var p = suite(lt, { hi: { ad: lt >= L[1] && lt < L[2], dice: lt >= L[2] && lt < L[3], gate: lt >= L[3] }, dice: lt >= L[2],
        rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }], runs: 7, fresh: lt >= L[3] });
      var over = p.over;
      over += rail('How do you know that a change is safe?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('one command, through the adapter, three trials each', 'mint', inA(lt, L[1]), 0);
      over += pill(RX, -6, 'every trial must pass', 'violet', inA(lt, L[2]));
      over += rail('The gate says no for you, on every pull request.', 'mint', inA(lt, L[3]), 2);
      over += rail('next: the adapter, one small file', 'sand', inA(lt, L[4]), 1);
      var c = 2.6, ph = function (k) { return L[1] + k * .45; };
      var pk = loop(p.k.sr.pts, lt, ph(0), 99, c, 'mine') + loop(p.k.ra.pts, lt, ph(1), 99, c, 'req') + loop(p.k.ab.pts, lt, ph(2), 99, c, 'req') +
        loop(p.k.rf.pts, lt, ph(3), 99, c, 'msg', false, 'rect') + loop(p.k.fg.pts, lt, ph(4), 99, c, 'msg', false, 'rect') + loop(p.k.rl.pts, lt, ph(4), 99, c, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E2 = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E2);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'gate' && lt >= L[0] && lt < L[1] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + (cl((lt - L[0]) / .4) * (1 - cl((lt - L[1] + .4) / .4))).toFixed(3) + '">The gate</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
