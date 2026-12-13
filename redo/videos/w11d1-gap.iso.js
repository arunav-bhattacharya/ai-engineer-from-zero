/* House 3D frames for "How far open models trail closed ones" (w11d1-gap).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = { months: -28, analogy: -28, break: 84, moral: -28 };
  window.CEN = { pickup: [-21, -8], months: [-28, -22], analogy: [-28, 98], predict: [-106, 1], promise: [-106, 1], break: [84, 6], narrow: [-24, 97], moral: [-28, 4] };
  var CX = 0, CY = 11, NS = '';
  var NL = { pickup: [190, 106, -91], months: [190, 99, -141], analogy: [190, 140, -77], predict: [190, 170, -137], promise: [190, 170, -137], break: [190, 192, -148], narrow: [190, 169, -63], moral: [190, 99, -119] };
  var SLOT = { pickup: { 0: [0, 0] }, months: { m: [0, 0], 0: [-1, 1], 1: [1, 1] }, analogy: { 0: [0, 0], 1: [0, 1], 2: [0, 2], 3: [0, 3] }, predict: { 0: [-1, 0], 1: [1, 0] }, promise: { 0: [-1, 0], 1: [1, 0] }, break: { 0: [0, 0] }, narrow: { 0: [0, 0], 1: [0, 1], 2: [0, 2], 3: [0, 3], 4: [0, 4] }, moral: { m: [0, 0], 0: [-1, 1], 1: [1, 1], 2: [1, 2] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The next question', months: 'Four months behind', analogy: 'The cake in a box', predict: 'Make a guess', promise: 'Open models move fast', break: 'An open model for every job?', narrow: 'Where the gap matters little', moral: 'The moral' };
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
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function bub(x, y, text, from, vd, a, max, tail) { return fade(Say({ x: x, y: y, text: text, from: from, verdict: vd, tail: tail || 'bl', max: max || 220 }), a); }
  function spot(x, y, n, hot, a) { return fade(D.Spot({ x: x, y: y, n: n, hot: hot }), a); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }


  // layouts (top-face centres on grid nodes)
  // T: the open model -V-> an hourglass (the wait) -V-> the closed model: one line along V
  var TL_ = { open: G.model(-140, 42), wait: G.hourglass(-28, -14), closed: G.model(84, -70) };
  // A: the cake in the shop, an hourglass, the cake in a box (no links: an analogy)
  var AL = { shop: G.cake(-196, -21), wait: G.hourglass(-28, 7), box: G.cake(140, 35) };
  // C: a podium (the leaderboard) and a bar chart of two scores
  var BARS = [{ label: 'Fable 5.2', p: .65, t: '65' }, { label: 'top open', p: .47, t: '47' }];
  var CL = { pod: G.podium(-238, -14), chart: G.odds(14, 28, 2, 4, 'U') };
  // W: three weak spots -> the open model: docs -U-> model, the agent -V-> model, model -V-> a test form
  var WL = { model: G.model(84, 14), docs: G.docs(-28, -42), bot: G.person(-56, 84), test: G.form(196, -42) };
  // N: the open model, three narrow jobs, your own cases
  var NR = { model: G.model(-224, -14), cases: G.table(126, 77, 4, 3) };

  function track(lt, o) {  // the months layout: open -V-> hourglass -V-> closed
    var L = { ow: D.Connect(TL_.open, TL_.wait, { variant: 'dashed' }), wc: D.Connect(TL_.wait, TL_.closed, { variant: 'dashed' }) };
    var ents = D.Model({ x: TL_.open.x, y: TL_.open.y, label: 'AI', mat: 'green', highlight: o.hiO }) +
      D.Hourglass({ x: TL_.wait.x, y: TL_.wait.y, highlight: o.hiW }) + D.Model({ x: TL_.closed.x, y: TL_.closed.y, label: 'AI', mat: 'blue', highlight: o.hiC });
    var over = pill(TL_.open.x - 132, TL_.open.y + 8, 'best open model', 'mint', 1, 'zap') + pill(TL_.closed.x + 132, TL_.closed.y + 8, 'best closed model', 'plain', 1, 'lock') +
      col('m', o.months || 'about 4 months behind', 'sand', o.wa == null ? 1 : o.wa);   // the wait, as a note on the centre line under the hourglass
    return { L: L, links: links(L), ents: ents, over: over };
  }

  var S = {
    pickup: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Cake({ x: -196, y: -21, highlight: lt < L[1] }) +
        fade(D.Model({ x: 84, y: -42, label: 'AI', mat: 'blue', highlight: on(1) }) + D.Model({ x: 196, y: 14, label: 'AI', mat: 'green', highlight: on(1) }), inA(lt, L[1]));
      var over = P({ x: -196, y: G.under(G.cake(-196, -21)), text: 'the label: what you may do', icon: 'lock', tone: 'violet' });
      over += col(0, 'how good is it? the label does not say', 'sand', inA(lt, 1.6));
      over += fade(name(G.model(84, -42), 'best closed', 'lock') + name(G.model(196, 14), 'best open', 'zap', 'mint'), inA(lt, L[1]));
      over += rail('How far behind? Does the gap matter for your task?', 'ink', inA(lt, L[1] + 1.2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    months: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = track(lt, { hiC: lt < L[1], hiW: on(1) && lt < L[2], hiO: on(1) && lt < L[2], wa: inA(lt, L[1] + .6), months: on(2) ? 'May 2026: about 4 months behind' : 'about 4 months behind' });
      var over = k.over;
      over += pill(TL_.closed.x + 130, TL_.closed.y - 30, 'closed frontier: still ahead', 'plain', inA(lt, .8));
      over += rail('Epoch AI measures the gap in months', 'ink', span(lt, L[0] + 2.4, L[1]));
      over += rail('Since January 2026: about 4 months, on average', 'mint', inA(lt, L[1]));
      over += col(0, 'October 2025: about 3 months', 'plain', inA(lt, L[2] + .3));
      over += col(1, 'the gap moves, and it stays small', 'mint', inA(lt, L[2] + 2.4));
      var pk = loop(k.L.ow.pts, lt, L[1] + .3, 99, 1.6, 'slow') + loop(k.L.wc.pts, lt, L[1] + 1.1, 99, 1.6, 'slow');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Cake({ x: AL.shop.x, y: AL.shop.y, highlight: lt < L[0] + 3 }) + fade(D.Hourglass({ x: AL.wait.x, y: AL.wait.y }), inA(lt, L[0] + 3.4)) +
        fade(D.Cake({ x: AL.box.x, y: AL.box.y, highlight: on(0) && lt > L[0] + 5 && lt < L[1] }), inA(lt, L[0] + 5));
      var over = name(AL.shop, 'in the shop: by the slice') + fade(name(AL.wait, 'about 4 months later'), inA(lt, L[0] + 3.6)) + fade(name(AL.box, 'in a box, to take home', null, 'mint'), inA(lt, L[0] + 5.2));
      [[AL.shop.x - 46, AL.shop.y - 16, 1], [AL.box.x + 46, AL.box.y - 16, 2], [AL.wait.x - 30, AL.wait.y - 26, 3]].forEach(function (s, i) { over += spot(s[0], s[1], s[2], on(1) && !on(2), inA(lt, L[1] + .6 + 1.4 * i)); });
      [['1 · the shop cake = the best closed model', 'plain'], ['2 · the boxed cake = the best open model', 'mint'], ['3 · the wait = the gap', 'sand']].forEach(function (it, i) { over += col(i, it[0], it[1], inA(lt, L[1] + .6 + 1.4 * i)); });
      over += col(3, 'a model does many jobs: the gap differs from job to job', 'sand', inA(lt, L[2] + .4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [BARS[0], { label: 'top open', p: on(2) ? .47 : .02, t: on(2) ? '47' : '?' }];
      var ents = D.Podium({ x: CL.pod.x, y: CL.pod.y, highlight: lt < L[1] }) +
        fade(D.Odds({ x: CL.chart.x, y: CL.chart.y, axis: 'U', gap: 4, max: 150, bars: bars, pct: true, pick: on(2) ? 1 : null, highlight: on(1) }), inA(lt, L[0] + 2));
      var over = name(CL.pod, 'Artificial Analysis', 'globe') + fade(P({ x: CL.chart.x - 40, y: G.under(CL.chart) + 8, text: 'Intelligence Index, December 2026' }), inA(lt, L[0] + 2.4));
      over += col(0, 'many tests, one combined score', 'plain', inA(lt, L[0] + 3.2));
      over += rail('What score did the top open model reach? Pause and guess.', 'ink', span(lt, L[1] + 5, L[2]));
      over += col(1, '18 points behind, on one combined score', 'sand', inA(lt, L[2] + .8));
      return { links: '', ents: ents, packets: '', over: over };
    },
    promise: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Podium({ x: CL.pod.x, y: CL.pod.y }) + D.Odds({ x: CL.chart.x, y: CL.chart.y, axis: 'U', gap: 4, max: 150, bars: BARS, pct: true, pick: 1 });
      var over = name(CL.pod, 'Artificial Analysis', 'globe') + P({ x: CL.chart.x - 40, y: G.under(CL.chart) + 8, text: 'Intelligence Index, December 2026' });
      over += rail('Kimi K3.1 Pro: open weights, the top open model', 'ink', inA(lt, .6));
      over += col(0, 'the tests change between versions', 'sand', inA(lt, L[1] + .4));
      over += col(1, 'compare within one version only', 'mint', inA(lt, L[1] + 3.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var weak = function (i) { return [on(1) && lt > L[1] + 4, on(2), on(2) && lt > L[2] + 1.8][i]; };
      var Lk = { dm: on(1) && lt > L[1] + 3.2 ? D.Connect(WL.docs, WL.model, { variant: weak(0) ? 'cut' : 'solid' }) : null,
        bm: on(2) ? D.Connect(WL.bot, WL.model, { variant: weak(1) ? 'cut' : 'solid' }) : null, mt: on(2) && lt > L[2] + 1.8 ? D.Connect(WL.model, WL.test, { variant: weak(2) ? 'cut' : 'solid' }) : null };
      var ents = D.Model({ x: WL.model.x, y: WL.model.y, label: 'AI', mat: 'green', highlight: lt < L[1] }) +
        fade(D.Docs({ x: WL.docs.x, y: WL.docs.y, count: 9, highlight: weak(0) && !on(2) }), inA(lt, L[1] + 3)) +
        fade(D.Person({ x: WL.bot.x, y: WL.bot.y, role: 'bot', face: 'right', highlight: weak(1) && lt < L[2] + 1.8 }), inA(lt, L[2])) +
        fade(D.Form({ x: WL.test.x, y: WL.test.y, rows: [{ mark: 'bad' }, { mark: 'bad' }, { short: true }], highlight: weak(2) }), inA(lt, L[2] + 1.6));
      var over = name(WL.model, 'open model', 'zap', 'mint');
      over += rail('The obvious conclusion: 4 months is nothing, so open fits every job', 'ink', span(lt, .3, L[1]));
      over += rail('Nathan Lambert: three weak spots', 'violet', inA(lt, L[1]));
      over += pill(WL.docs.x, WL.docs.y - 66, 'long context: 200 pages', 'danger', inA(lt, L[1] + 3.4));
      over += fade(name(WL.bot, 'context inside agents', null, 'danger'), inA(lt, L[2] + .3));
      over += pill(WL.test.x, WL.test.y - 66, 'tests unlike its training data', 'danger', inA(lt, L[2] + 1.9));
      over += col(0, 'one average can hide a weak spot on your one job', 'sand', inA(lt, L[2] + 4.2));
      var pk = '';
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    narrow: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Model({ x: NR.model.x, y: NR.model.y, label: 'AI', mat: 'green', highlight: lt < L[1] }) +
        fade(D.Table({ x: NR.cases.x, y: NR.cases.y, rows: 4, cols: 3, status: ['ok', 'ok', 'bad', 'ok'], highlight: on(2) }), inA(lt, L[2] + 2.2));
      var over = name(NR.model, 'open model', 'zap', 'mint');
      over += rail('Narrow jobs with a clear scope: the gap often does not matter', 'ink', inA(lt, .3));
      over += col(0, 'Thoughtworks hosts: about mid-tier frontier, for:', 'plain', inA(lt, L[0] + 4));
      ['knowledge search', 'document summaries', 'code changes with a clear scope'].forEach(function (t, i) { over += col(1 + i, t, 'mint', inA(lt, L[1] + .2 + 1.1 * i)); });
      over += col(4, 'an opinion: no benchmark tests it', 'sand', inA(lt, L[2] + .3));
      over += fade(name(NR.cases, 'your own cases: your eval decides', null, 'mint'), inA(lt, L[2] + 2.6));
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = track(lt, { hiW: lt < L[1] });
      var over = k.over;
      over += col(0, '18 points on one leaderboard, December 2026', 'plain', inA(lt, L[0] + 3));
      over += col(1, 'long context and agents: check with care', 'danger', inA(lt, L[1] + 1.2));
      over += col(2, 'narrow jobs: often fine', 'mint', inA(lt, L[1] + 3.2));
      over += rail('Your own eval decides.', 'ink', inA(lt, L[1] + 4.6));
      over += rail('Next: where the data goes, how cost grows, who can take it away', 'violet', inA(lt, L[2] + 1), 1);
      var pk = loop(k.L.ow.pts, lt, .3, 99, 1.6, 'slow') + loop(k.L.wc.pts, lt, 1.1, 99, 1.6, 'slow');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
