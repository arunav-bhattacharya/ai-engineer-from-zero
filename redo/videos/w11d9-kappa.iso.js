/* House 3D frames for "Data from logs, and labelers who agree" (w11d9-kappa).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Who decides a label?', logs: 'Your own logs, scrubbed', analogy: 'The answer key', break: 'Use the agent tags?', flow: 'A labeling workflow', predict: 'Make a guess', chance: 'Some of it is luck', name: 'Cohen\'s kappa', guard: 'Fix the guideline', moral: 'The moral' };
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
  // P: the support lead -U-> the logs -V-> the training set
  var PL = { lead: G.person(-280, -28), logs: G.docs(-168, 28), set: G.table(-28, -42, 4, 3) };
  // L: the logs -V-> a card (personal data to mask) -U-> the training rows
  var LL = { logs: G.docs(-238, 35), card: G.card(-98, -35), rows: G.table(70, 49, 4, 3) };
  // A: the practice stack -U-> the student <-V- the answer key
  var AL = { stack: G.docs(-252, -42), student: G.person(-112, 28), key: G.form(-224, 84) };
  // B: two agents tag the same ticket
  var BL = { a: G.person(-252, -14), b: G.person(-252, 126), ticket: G.form(-112, 56) };
  // F: the guideline -U-> the messages; labeler 1 -V-> the messages; labeler 2 -U(back)-> the messages
  var FL = { guide: G.form(-140, -70), msgs: G.table(0, 0, 4, 3), a: G.person(-140, 70), b: G.person(140, 70) };
  // K: two labelers and a bar chart of agreement
  var KL = { a: G.person(-280, -14), b: G.person(-280, 112), chart: G.odds(14, 35, 2, 5) };
  // N: the kappa gauge
  var NL = { gauge: G.gauge(-14, 21) };
  // G: a lens -U-> the disagreements -V-> the guideline
  var GL = { lens: G.lens(-140, -14), rows: G.table(0, 56, 4, 3), guide: G.form(140, -14) };
  // M: the logs -V-> the card -U-> the balance (labelers who agree)
  var ML = { logs: G.docs(-238, 35), card: G.card(-98, -35), sc: G.scales(42, 35) };

  var S = {
    pickup: function (lt, L) {
      var Lk = { ll: D.Connect(PL.lead, PL.logs, { variant: 'solid' }), ls: D.Connect(PL.logs, PL.set, { variant: 'dashed' }) };
      var ents = D.Person({ x: PL.lead.x, y: PL.lead.y, role: 'person', face: 'right' }) + D.Docs({ x: PL.logs.x, y: PL.logs.y, count: 12, highlight: lt < 3 }) + D.Table({ x: PL.set.x, y: PL.set.y, rows: 4, cols: 3, status: ['ok', '', 'bad', ''], highlight: lt > 3 });
      var over = name(PL.lead, 'support lead', 'user') + name(PL.logs, 'a year of chat logs') + pill(PL.set.x + 116, PL.set.y + 6, 'training rows', 'sand', 1);
      over += rail('Count the right labels before you count the rows.', 'ink', span(lt, .3, 3.4));
      over += rail('Where do good rows come from? Who says a label is right?', 'violet', inA(lt, 3.6));
      var pk = loop(Lk.ll.pts, lt, .6, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    logs: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { lc: D.Connect(LL.logs, LL.card, { variant: 'solid' }), cr: on(2) ? D.Connect(LL.card, LL.rows, { variant: 'solid' }) : null };
      var ents = D.Docs({ x: LL.logs.x, y: LL.logs.y, count: 12, highlight: lt < L[1] }) + D.Card({ x: LL.card.x, y: LL.card.y, highlight: on(1) && lt < L[2] }) +
        fade(D.Table({ x: LL.rows.x, y: LL.rows.y, rows: 4, cols: 3, highlight: on(2) }), inA(lt, L[2]));
      var over = name(LL.logs, 'real messages, real words') + pill(-98, -82, 'personal data: scrub it first', on(1) ? 'danger' : 'plain', 1, 'lock');
      over += pill(200, -120, 'over 1% of some output: word for word training data', 'danger', inA(lt, L[1] + 3));
      over += fade(name(LL.rows, 'the same placeholder as the live app: [CARD]', null, 'mint'), inA(lt, L[2] + .3));
      var pk = loop(Lk.lc.pts, lt, .6, 99, 1.4, 'req') + (Lk.cr ? loop(Lk.cr.pts, lt, L[2] + .4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { ss: D.Connect(AL.stack, AL.student, { variant: 'solid' }), ks: D.Connect(AL.key, AL.student, { variant: 'solid' }) };
      var ents = D.Docs({ x: AL.stack.x, y: AL.stack.y, count: 10, highlight: lt < 4 }) + D.Person({ x: AL.student.x, y: AL.student.y, role: 'student', face: 'right' }) +
        D.Form({ x: AL.key.x, y: AL.key.y, title: 'key', rows: [{ label: 'a', mark: 'ok' }, { label: 'b', mark: lt > 5 ? 'bad' : 'ok' }, { label: 'c', mark: 'ok' }], highlight: lt > 5 && lt < L[1] });
      var over = pill(-252, -104, 'practice papers: names blacked out', 'plain', 1) + name(AL.student, 'the student') + name(AL.key, 'the answer key: checked', null, 'sand');
      over += col([['the names = the personal data', 'mint'], ['the answer key = the labels', 'mint'], ['the markers = the agents who tag tickets', 'mint']], 180, -120, lt, L[1] + .4, 1.8);
      var pk = loop(Lk.ss.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.ks.pts, lt, 1.2, 99, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { a: D.Connect(BL.a, BL.ticket, { variant: 'solid' }), b: on(1) ? D.Connect(BL.b, BL.ticket, { variant: 'solid' }) : null };
      var ents = D.Person({ x: BL.a.x, y: BL.a.y, role: 'agent', face: 'right' }) + fade(D.Person({ x: BL.b.x, y: BL.b.y, role: 'agent', face: 'right' }), inA(lt, L[1])) +
        D.Form({ x: BL.ticket.x, y: BL.ticket.y, title: 'ticket', rows: [{ label: 'tag', mark: on(1) ? 'bad' : 'ok' }, {}, {}], highlight: on(1) });
      var over = name(BL.a, 'agent 1: late fee', null, 'sand') + fade(name(BL.b, 'agent 2: autopay', null, 'danger'), inA(lt, L[1] + .2)) + name(BL.ticket, 'the same message');
      over += rail('The obvious source: the tags that agents put on tickets', 'ink', span(lt, .3, L[1]));
      over += rail('Agents rush, and they disagree', 'danger', inA(lt, L[1]));
      over += pill(200, 140, 'the tags: a start, and nothing more', 'plain', inA(lt, L[1] + 3));
      var pk = loop(Lk.a.pts, lt, .6, 99, 1.4, 'write') + (Lk.b ? loop(Lk.b.pts, lt, L[1] + .4, 99, 1.4, 'write') : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    flow: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { g: D.Connect(FL.guide, FL.msgs, { variant: 'solid' }), a: lt >= L[1] + 3 ? D.Connect(FL.a, FL.msgs, { variant: 'solid' }) : null, b: lt >= L[1] + 3 ? D.Connect(FL.b, FL.msgs, { variant: 'solid' }) : null };
      var ents = D.Form({ x: FL.guide.x, y: FL.guide.y, title: 'guide', rows: [{ label: 'def', mark: 'ok' }, { label: 'def', mark: 'ok' }, { label: 'edge', mark: lt > 4 ? 'ok' : null }], highlight: lt < L[1] }) +
        D.Table({ x: FL.msgs.x, y: FL.msgs.y, rows: 4, cols: 3, highlight: on(1) && lt > L[1] + 3 }) +
        fade(D.Person({ x: FL.a.x, y: FL.a.y, role: 'person', face: 'right' }) + D.Person({ x: FL.b.x, y: FL.b.y, role: 'person', face: 'left' }), inA(lt, L[1] + 3));
      var over = pill(-282, -40, 'a guideline: a definition per label', 'plain', 1) + pill(178, -36, 'the same 50 to 100 messages', 'plain', 1);
      over += pill(220, -110, 'autopay fee question: the late fee label', 'sand', inA(lt, L[1] + .3));
      over += fade(name(FL.a, 'labeler 1') + name(FL.b, 'labeler 2'), inA(lt, L[1] + 3.2));
      over += pill(0, 180, 'no talk between them', 'violet', inA(lt, L[1] + 6));
      var pk = (Lk.a ? loop(Lk.a.pts, lt, L[1] + 3.4, 99, 1.4, 'write') + loop(Lk.b.pts, lt, L[1] + 3.9, 99, 1.4, 'write') : '') + loop(Lk.g.pts, lt, .6, L[1] + 3, 1.4, 'req');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'both yes', p: .35, t: '7' }, { label: 'both no', p: .45, t: '9' }, { label: 'differ', p: .2, t: '4' }];
      var ents = D.Person({ x: KL.a.x, y: KL.a.y, role: 'person', face: 'right' }) + D.Person({ x: KL.b.x, y: KL.b.y, role: 'person', face: 'right' }) +
        fade(D.Odds({ x: KL.chart.x, y: KL.chart.y, gap: 5, max: 200, bars: bars.slice(0, lt > L[1] + 2 ? 3 : (on(1) ? 2 : 0)), pct: true, highlight: on(1) }), inA(lt, L[1]));
      var over = name(KL.a, 'labeler 1') + name(KL.b, 'labeler 2');
      over += rail('20 tickets, one question: a late fee?', 'ink', inA(lt, 2));
      over += pill(220, -100, 'they agree on 16 of 20: 80%', 'mint', inA(lt, L[1] + 3.6));
      over += rail('Pause and guess: is 80% good?', 'violet', inA(lt, L[1] + 6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    chance: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var bars = [{ label: 'agree', p: .8, t: '80%' }, { label: 'chance alone', p: lt > 6.4 ? .5 : .02, t: lt > 6.4 ? '50%' : '' }];
      var ents = D.Person({ x: KL.a.x, y: KL.a.y, role: 'person', face: 'right' }) + D.Person({ x: KL.b.x, y: KL.b.y, role: 'person', face: 'right' }) +
        D.Odds({ x: KL.chart.x, y: KL.chart.y, axis: 'U', gap: 5, max: 200, bars: bars, pct: true, pick: on(1) ? 0 : null, highlight: on(1) });
      var over = name(KL.a, 'yes on 10 of 20', null, 'sand') + fade(name(KL.b, 'yes on 8 of 20', null, 'sand'), inA(lt, 3.6));
      over += rail('Some of it is luck', 'ink', inA(lt, .3));
      over += pill(220, -100, 'the real gain: 30 points of a possible 50', 'mint', inA(lt, L[1] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Gauge({ x: NL.gauge.x, y: NL.gauge.y, value: lt > 1.4 ? .6 : .1, highlight: true });
      var over = name(NL.gauge, 'kappa = 0.6', null, 'violet');
      over += rail('Cohen\'s kappa: agreement, corrected for chance', 'ink', inA(lt, 2.4));
      over += pill(-220, -110, '(0.80 - 0.50) / (1 - 0.50) = 0.6', 'plain', inA(lt, 1));
      over += col([['kappa 1: full agreement', 'mint'], ['kappa 0: no better than chance', 'danger']], 220, 40, lt, L[1] + .3, 2);
      over += pill(0, 170, '80% agreement here: a kappa of only 0.6', 'sand', inA(lt, L[1] + 4.4));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { lr: D.Connect(GL.lens, GL.rows, { variant: 'solid' }), rg: D.Connect(GL.rows, GL.guide, { variant: 'solid' }) };
      var ents = D.Lens({ x: GL.lens.x, y: GL.lens.y, highlight: lt < 3 }) + D.Table({ x: GL.rows.x, y: GL.rows.y, rows: 4, cols: 3, status: ['ok', 'bad', 'ok', 'bad'], highlight: lt < 3 }) +
        D.Form({ x: GL.guide.x, y: GL.guide.y, title: 'guide v2', rows: [{ label: 'def', mark: 'ok' }, { label: 'def', mark: 'ok' }, { label: 'edge', mark: 'ok' }], highlight: lt > 2.6 && lt < L[1] });
      var over = pill(GL.lens.x - 14, GL.lens.y - 48, 'read every disagreement', 'plain', 1) + name(GL.rows, 'a fresh batch') + name(GL.guide, 'fix the guideline', null, 'mint');
      over += pill(-200, -130, 'high agreement: split the rest, check a sample each week', 'plain', inA(lt, 5));
      over += rail('Labelers cannot agree: the model cannot learn it either', 'danger', inA(lt, L[1] + 3.6));
      var pk = loop(Lk.lr.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.rg.pts, lt, 1.6, 99, 1.4, 'write');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { lc: D.Connect(ML.logs, ML.card, { variant: 'solid' }), cs: D.Connect(ML.card, ML.sc, { variant: 'solid' }) };
      var ents = D.Docs({ x: ML.logs.x, y: ML.logs.y, count: 12 }) + D.Card({ x: ML.card.x, y: ML.card.y, highlight: lt < 3 }) + D.Scales({ x: ML.sc.x, y: ML.sc.y, tilt: 0, left: 'green', right: 'green', highlight: lt > 3 });
      var over = name(ML.logs, 'your logs') + pill(-98, -82, '1. scrub', 'mint', 1, 'lock') + name(ML.sc, '2. check the key: kappa', null, 'mint');
      over += rail('Fix the definitions before you add rows', 'ink', inA(lt, 4.4));
      over += rail('Next: when the logs are thin, an LLM writes more', 'violet', inA(lt, L[1] + .3), 1);
      var pk = loop(Lk.lc.pts, lt, .6, 99, 1.4, 'req') + loop(Lk.cs.pts, lt, 1.4, 99, 1.4, 'req');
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
