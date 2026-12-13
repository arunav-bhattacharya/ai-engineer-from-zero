/* House 3D frames for "Reading benchmarks, and their limits" (w02d6-bench).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A leaderboard is a Podium, a score is a bar in Odds, the index is a Budget tray of 20 cells (one cell = 5%).
   The school exam is the analogy: students with top marks (saturation) and a leaked old paper (contamination).
   Bar heights in "sat" and "leak" are illustrative and say so on screen; the numbers in the pills come from the lesson. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; CENX keeps a hub between a mirror pair on the centre line. Rails sit on
  // the centre line just above the drawing (NL[scene][2]). The notes col(k) of a scene form two columns at the same
  // distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][k] = [side, row]
  // puts note k in the left (-1) or right (1) column, or on the centre line (0); the columns split at a line.
  window.CENX = {};
  window.CEN = { ask: [-48, 5], what: [-104, 54], top: [-104, 101], exam: [-83, 72], sat: [10, 46], leak: [-73, 57], follow: [-184, 134], guard: [-102, 93], moral: [-70, 116] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 179, -99], what: [190, 179, -98], top: [190, 227, 8], exam: [190, 167, -51], sat: [190, 208, -114], leak: [190, 205, -90], follow: [190, 214, -5], guard: [190, 222, -33], moral: [190, 227, 8] };
  var SLOT = { ask: {}, what: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 5: [1, 1] }, top: { 1: [-1, 0], 2: [1, 0] }, exam: { 1: [-1, 0], 2: [-1, 1], 4: [1, 0], 5: [1, 1], 6: [1, 2] }, sat: { 0: [-1, 0], 1: [1, 0], 2: [1, 1] }, leak: { 0: [-1, 0], 1: [-1, 1], 3: [1, 0] }, follow: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [-1, 3], 5: [1, 0], 6: [1, 1], 7: [1, 2] }, guard: { 0: [-1, 0], 2: [-1, 1], 3: [1, 0], 5: [1, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 3: [1, 0], 4: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Sixty-five against fifty-nine', what: 'A fixed public test', top: 'The top score', exam: 'An exam that never changes', sat: 'Saturation',
    leak: 'Contamination', follow: 'Tests for instructions', guard: 'A shortlist, not a pick', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var RY = function () { var m = NL[NS]; return m && m[2] != null ? m[2] : -150; };   // rails: just above the drawing (NL[scene][2])
  function rail(text, tone, a, row) { return fade('<g class="sym-note">' + P({ x: CX, y: RY() - (row ? 0 : 34), text: text, tone: tone }) + '</g>', a); }
  var COL = function (k) { var q = (SLOT[NS] || {})[k] || [1, k], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var TICKET = [{ label: 'card' }, { label: 'refund' }, { label: 'login' }, {}];

  // the leaderboard and your tickets, shared by "top" and "moral": podium -(U, 10 cells)-> the ticket form
  var PD = G.podium(-182, 49), TK = G.form(-42, 119);
  function board(lt, hiP, hiT, aLink) {
    var a = D.Connect(PD, TK, { heads: 'end', variant: 'dashed' });
    var ents = D.Podium({ x: PD.x, y: PD.y, highlight: hiP }) + D.Form({ x: TK.x, y: TK.y, title: 'ticket', rows: TICKET, highlight: hiT });
    var over = name(PD, 'Leaderboard') + P({ x: TK.x, y: G.under(TK) - 8, text: 'Your support tickets', tone: 'plain' });
    return { links: fade(a.svg, aLink), ents: ents, over: over, pts: a.pts };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var OD = { x: -154, y: 63 }, FM = G.form(70, 35);
      var ents = D.Odds({ x: OD.x, y: OD.y, bars: [{ label: 'model 1', p: .65, t: '65' }, { label: 'model 2', p: .59, t: '59' }], gap: 4, max: 160, pct: true, mat: 'blue' });
      ents += fade(D.Form({ x: FM.x, y: FM.y, title: 'ticket', rows: TICKET, highlight: lt >= L[1] }), inA(lt, L[1] + .2));
      var over = pill(OD.x, 140, 'Leaderboard scores', 'plain', 1) + fade(name(FM, 'Your support tickets'), inA(lt, L[1] + .2));
      over += pill(-28, -28, 'better on your tickets?', 'sand', inA(lt, f(1, .3)));
      over += rail('A higher score: better for you?', 'ink', inA(lt, L[0] + .4));
      over += rail('Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },

    what: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var T = G.budget(-56, 28, 20), PO = G.podium(-266, -35), on = lt >= L[1];
      var parts = [{ n: 5, label: 'knowledge work', mat: 'orange' }, { n: 5, label: 'coding', mat: 'blue' }, { n: 5, label: 'science', mat: 'purple' }, { n: 5, label: 'general', mat: 'green' }];
      var k = lt < L[2] ? 0 : Math.min(4, 1 + Math.floor((lt - L[2]) / ((E[2] - L[2]) / 4)));
      var ents = D.Podium({ x: PO.x, y: PO.y, highlight: !on }) + fade(D.Budget({ x: T.x, y: T.y, cap: 20, parts: parts.slice(0, k) }), inA(lt, L[1] + .2));
      var over = name(PO, 'Leaderboard');
      over += rail('A benchmark: a fixed public test, with a score', 'ink', inA(lt, L[0] + .3) * (on ? 0 : 1));
      over += rail('Artificial Analysis Intelligence Index: 9 evals', 'ink', inA(lt, L[1] + .2));
      over += pill(-140, 140, 'one cell = 5%', 'plain', inA(lt, f(1, .6)));
      over += col(0, 'knowledge work: 25%', 'plain', inA(lt, L[2] + .2));
      over += col(1, 'coding: 25%', 'plain', inA(lt, f(2, .25)));
      over += col(2, 'science: 25%', 'plain', inA(lt, f(2, .5)));
      over += col(3, 'general questions: 25%', 'plain', inA(lt, f(2, .75)));
      over += col(5, 'mostly English text', 'sand', inA(lt, L[3] + .3));
      return { links: '', ents: ents, packets: '', over: over };
    },

    top: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = board(lt, lt < L[1], lt >= f(1, .4), inA(lt, f(1, .2)));
      var over = b.over;
      over += col(1, '1st: Claude Fable 5.2, max effort', 'mint', inA(lt, L[0] + .5));
      over += col(2, 'score: 65', 'mint', inA(lt, f(0, .7)));
      over += rail('December 2026', 'ink', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += pill(-56, 56, 'ship the top score?', 'sand', inA(lt, f(1, .2)));
      over += rail('A general test knows nothing about your tickets', 'danger', inA(lt, f(1, .45)));
      over += rail('And every test gets old', 'sand', inA(lt, f(1, .8)), 1);
      var pk = loop(b.pts, lt, f(1, .2), 99, 1.4, 'req');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    exam: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ST = [G.person(-294, 77), G.person(-238, 49), G.person(-182, 21)], EX = G.form(84, 42), OLD = G.docs(-70, 77);
      var top = lt >= L[1], leak = lt >= L[2], ents = '', over = '';
      ST.forEach(function (p, i) { ents += D.Person({ x: p.x, y: p.y, role: 'student', face: 'right', highlight: (top && !leak) || (leak && i === 2 && lt < L[3]) }); });
      ents += D.Form({ x: EX.x, y: EX.y, title: 'exam', rows: [{ label: '', mark: top ? 'ok' : null }, { label: '', mark: top ? 'ok' : null }, { label: '', mark: top ? 'ok' : null }, {}] });
      var a = D.Connect(OLD, ST[2], { heads: 'end' });
      if (leak) ents += D.Docs({ x: OLD.x, y: OLD.y, count: 3 });
      over += name(EX, 'The same exam, every year');
      over += rail('An exam that never changes', 'ink', inA(lt, L[0] + .3));
      if (top) [0, 1, 2].forEach(function (i) { over += pill(ST[i].x, ST[i].y - 32, 'top marks', 'mint', inA(lt, f(1, .1) + .25 * i)); });
      over += col(1, 'cannot tell the best apart', 'sand', inA(lt, f(1, .6)));
      if (leak) over += name(OLD, 'Old papers leak', null, 'danger');
      over += col(2, 'a top mark: memory, or skill?', 'danger', inA(lt, f(2, .6)));
      over += col(4, 'the exam = the benchmark', 'violet', inA(lt, L[3] + .4));
      over += col(5, 'top marks for all = saturation', 'violet', inA(lt, f(3, .45)));
      over += col(6, 'a leaked paper = contamination', 'violet', inA(lt, f(3, .75)));
      var pk = leak ? loop(a.pts, lt, L[2] + .4, 99, 1.3, 'poison') : '';
      return { links: leak ? a.svg : '', ents: ents, packets: pk, over: over };
    },

    sat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var bars = [{ label: 'A', p: .92 }, { label: 'B', p: .91 }, { label: 'C', p: .93 }, { label: 'D', p: .9 }];
      var ents = D.Odds({ x: -112, y: 56, bars: bars, gap: 3, max: 150, mat: 'blue', highlight: lt < L[1] });
      var leg = lt >= L[2];
      ents += fade(D.Brick({ x: 84, y: 105, n: 3, label: 'MMLU-Pro', mat: 'slab' }) + D.Brick({ x: 182, y: 56, n: 3, label: 'AIME 2025', mat: 'slab' }), inA(lt, L[2] + .3));
      var over = pill(-150, 128, 'top models on MMLU', 'plain', 1) + pill(-150, 162, 'illustrative heights', 'plain', 1);
      over += rail('Top models score near the ceiling', 'ink', inA(lt, L[0] + .3));
      over += col(0, 'the test can no longer separate them', 'sand', inA(lt, f(0, .6)));
      over += col(1, 'MMLU: over 90%', 'danger', inA(lt, L[1] + .5));
      over += col(2, 'multiple choice, 57 subjects', 'plain', inA(lt, f(1, .7)));
      over += fade(P({ x: 140, y: 174, text: 'filed under legacy evals', tone: 'sand' }), inA(lt, f(2, .5)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    leak: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var DC = G.docs(-280, 84), MD = G.model(-112, 0), gs = lt >= L[1];
      var a = D.Connect(DC, MD, { heads: 'end' });
      var ents = D.Docs({ x: DC.x, y: DC.y, count: 9 }) + D.Model({ x: MD.x, y: MD.y, highlight: lt < L[1] });
      ents += fade(D.Odds({ x: 98, y: 70, bars: [{ label: 'old test', p: .8, t: '' }, { label: 'GSM1k', p: .72, t: '' }], gap: 4, max: 150, pick: lt >= L[2] ? 1 : null, mat: 'blue' }), inA(lt, L[1] + .3));
      var over = name(DC, 'Test questions') + name(MD, 'Training a model', 'zap');
      over += rail('Test questions leak into training data', 'ink', inA(lt, L[0] + .3));
      over += col(0, 'a score can reflect memory', 'danger', inA(lt, f(0, .6)));
      over += col(1, 'instead of skill', 'sand', inA(lt, f(0, .8)));
      over += fade(P({ x: 98, y: 132, text: 'GSM1k: fresh look-alike math', tone: 'plain' }) + P({ x: 98, y: 166, text: 'illustrative heights', tone: 'plain' }), inA(lt, L[1] + .3));
      over += col(3, 'some models: up to 8 points lower', 'danger', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, L[0] + .5, 99, 1.4, 'poison');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    follow: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var AP = G.app(-238, 105), FM = G.form(-98, 35), bench = lt >= L[2];
      var a = D.Connect(AP, FM, { heads: 'end' });
      var rows = [{ label: 'words', mark: lt >= f(1, .4) ? 'ok' : null }, { label: 'lowercase', mark: lt >= f(1, .4) ? 'bad' : null }, { label: 'json', mark: lt >= f(1, .4) ? 'ok' : null }, {}];
      var ents = D.App({ x: AP.x, y: AP.y, highlight: lt >= L[1] && lt < L[2] }) + D.Form({ x: FM.x, y: FM.y, title: 'reply', rows: rows });
      var over = name(AP, 'Code checks the reply') + name(FM, 'One reply');
      over += rail('IFEval: checks that code can verify', 'ink', inA(lt, L[0] + .3));
      over += col(0, 'about 500 prompts', 'plain', inA(lt, f(0, .5)));
      over += col(1, '25 kinds of instruction', 'plain', inA(lt, f(0, .75)));
      over += col(2, '"write more than 400 words"', 'plain', inA(lt, L[1] + .2));
      over += col(3, 'same reply, same score', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(5, 'IFBench: most models overfit', 'danger', inA(lt, L[2] + .3));
      over += col(6, 'common kinds: good', 'plain', inA(lt, f(2, .6)));
      over += col(7, 'new kinds: worse', 'sand', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, L[0] + .4, bench ? L[2] : 99, 1.2, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var FN = G.funnel(-182, 7), FM = G.form(14, 105), own = lt >= L[1];
      var a = D.Connect(FN, FM, { heads: 'end' });
      var ents = D.Funnel({ x: FN.x, y: FN.y, in: 8, out: 3, highlight: !own }) + fade(D.Form({ x: FM.x, y: FM.y, title: 'your test', rows: [{ label: 'check', mark: 'ok' }, { label: 'check', mark: 'ok' }, { label: 'check', mark: 'bad' }, {}], highlight: own }), inA(lt, L[1] + .2));
      var over = name(FN, 'Benchmarks: build a shortlist');
      over += rail('Use benchmarks to build a shortlist', 'ink', inA(lt, L[0] + .3));
      over += col(0, 'never to make the final pick', 'danger', inA(lt, f(0, .6)));
      over += fade(name(FM, 'Your own tests'), inA(lt, L[1] + .2));
      over += col(2, 'checks that code can verify', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(3, 'the best start for your own tests', 'mint', inA(lt, f(1, .5)));
      over += col(5, 'the lesson Code checks builds them', 'violet', inA(lt, f(1, .75)));
      var pk = own ? loop(a.pts, lt, L[1] + .4, 99, 1.4, 'req') : '';
      return { links: own ? a.svg : '', ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = board(lt, false, lt < L[1], 1), over = b.over;
      over += pill(14, 49, 'the score cannot tell you', 'danger', inA(lt, f(0, .6)));
      over += rail('Sixty-five against fifty-nine, on your tickets?', 'ink', inA(lt, L[0] + .3));
      over += col(0, 'a general test that gets old', 'plain', inA(lt, L[1] + .2));
      over += col(1, 'use it for a shortlist', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(3, 'saturation: all near the top', 'sand', inA(lt, f(1, .6)));
      over += col(4, 'leaks: memory, not skill', 'sand', inA(lt, f(1, .75)));
      return { links: b.links, ents: b.ents, packets: '', over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
