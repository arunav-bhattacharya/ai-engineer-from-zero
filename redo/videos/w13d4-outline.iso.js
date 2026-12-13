/* House 3D frames for "A README a stranger can judge in a minute" (w13d4-outline).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred. The notes R(i) of a scene form two columns at the same distance NL[scene][0]
  // from the centre line, under the drawing from y = NL[scene][1]: SLOT[scene][i] = [side, row] puts note i in the left
  // (-1) or right (1) column, or on the centre line (0); the columns split at a line. TOP sits on the centre line just
  // above the drawing (NL[scene][2]), LOW just under the notes (NL[scene][3]).
  // CENX: the README hub between the reviewer and the eval results file stays on the centre line (symfit fits only y).
  window.CENX = { ask: -112, order: -112, predict: -112, break: -112, script: -112, guard: -112, moral: -112 };
  window.CEN = { ask: [-112, 51], notes: [-149, 2], order: [-112, 65], predict: [-112, 86], break: [-112, 32], script: [-112, 48], guard: [-112, 48], moral: [-112, 32] };
  var CX = 0, CY = 11, NS = '';
  var NL = { ask: [190, 147, -154, 213], notes: [190, 97, -154, 193], order: [190, 146, -114, 242], predict: [190, 147, -115, 243], break: [190, 147, -152, 213], script: [190, 146, -153, 242], guard: [190, 146, -153, 242], moral: [190, 147, -152, 213] };
  var SLOT = { ask: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0] }, notes: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1] }, order: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1], 5: [1, 2] }, predict: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 4: [1, 0] }, break: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0] }, script: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1], 4: [1, 2] }, guard: { 0: [-1, 0], 1: [-1, 1], 2: [-1, 2], 3: [1, 0], 4: [1, 1] }, moral: { 0: [-1, 0], 1: [-1, 1], 2: [1, 0], 3: [1, 1] } };
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', notes: 'Release notes', order: 'Question order', predict: 'Make a guess',
    break: 'Type it by hand?', script: 'A script owns the numbers', guard: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // the reviewer 12 cells up the -U line from the README; readme_check.py and the eval results file along the V line behind it
  var Sy = { user: G.person(-280, -56), page: G.form(-112, 28), tool: G.tool(-28, -14), table: G.table(56, -56, 4, 3), watch: G.stopwatch(-196, -112) };
  // the analogy: a user reads the release note; the runbook and the known-issues list stand on the same U line
  var An = { user: G.person(-336, -84), note: G.docs(-252, -42), book: G.form(-168, 0), issues: G.ledger(-84, 42),
    stranger: G.person(-28, -70), watch: G.stopwatch(56, -112) };
  var TOP = function () { var m = NL[NS] || []; return { x: CX, y: m[2] != null ? m[2] : -188 }; };
  var LOW = function () { var m = NL[NS] || []; return { x: CX, y: m[3] != null ? m[3] : 214 }; };
  var R = function (i) { var q = (SLOT[NS] || {})[i] || [1, i], m = NL[NS] || [190, 150]; return { x: CX + q[0] * m[0], y: m[1] + 30 * q[1] }; };
  function npill(at, text, tone, a) { return fade('<g class="sym-note">' + P({ x: at.x, y: at.y, text: text, tone: tone }) + '</g>', a); }

  // the floor; o: hi {...}, tool (readme_check.py runs), marks (the README rows), status (the eval table), watch (0 to 1)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, m = o.marks || ['', '', '', ''];
    var uc = D.Connect(Sy.user, Sy.page, { heads: 'end', variant: hi.uc ? 'solid' : 'dashed' }),
      tt = D.Connect(Sy.table, Sy.tool, { heads: 'end', variant: o.tool ? (hi.tool ? 'solid' : 'dashed') : 'off' }),
      tp = D.Connect(Sy.tool, Sy.page, { heads: 'end', variant: o.tool ? (hi.tool ? 'solid' : 'dashed') : 'off' });
    var links = uc.svg + tt.svg + tp.svg;
    var ents = D.Table({ x: Sy.table.x, y: Sy.table.y, rows: 4, cols: 3, status: o.status || ['ok', 'ok', 'bad', 'ok'], highlight: hi.table, dim: !o.table }) +
      D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hi.tool, dim: !o.tool }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user });
    if (o.watch != null) ents = D.Stopwatch({ x: Sy.watch.x, y: Sy.watch.y, value: o.watch, highlight: hi.watch }) + ents;
    ents += D.Form({ x: Sy.page.x, y: Sy.page.y, highlight: hi.page,
      rows: [{ label: 'results', mark: m[0] }, { label: 'how', mark: m[1] }, { label: 'run', mark: m[2] }, { label: 'limits', mark: m[3] }] });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: Sy.user.x, y: G.under(Sy.user), text: 'a reviewer', tone: tone('user') }) +
      P({ x: Sy.page.x + 8, y: G.under(Sy.page) + 2, text: 'README.md', tone: tone('page') });
    if (o.table) over += P({ x: Sy.table.x + 6, y: Sy.table.y - 56, text: 'eval results file', tone: tone('table') });
    if (o.tool) over += P({ x: Sy.tool.x + 88, y: Sy.tool.y + 36, text: 'readme_check.py', tone: tone('tool') });
    if (o.watch != null) over += P({ x: Sy.watch.x + 74, y: Sy.watch.y + 14, text: 'one minute', tone: tone('watch') });
    return { links: links, ents: ents, over: over, uc: uc, tt: tt, tp: tp };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { watch: cl(lt / (L[2] + 2)), hi: { user: lt < L[1], uc: lt >= L[1], page: lt >= L[1], watch: lt >= L[2] } });
      var over = npill(R(0), 'one minute to spare', 'sand', inA(lt, L[0] + 2.0));
      over += npill(R(1), 'no clone, no run', 'danger', inA(lt, L[0] + 4.4));
      over += npill(R(2), 'the README is the project', 'violet', inA(lt, L[1] + 2.6));
      over += npill(LOW(), 'what does a stranger need on one page?', 'ink', inA(lt, L[2] + .8));
      var pk = ride(F.uc.pts, lt, L[1] + .4, 1.0, 'req');
      return out(F, pk, over);
    },
    notes: function (lt, L) {
      var hiN = lt >= L[1] + 1.2 && lt < L[1] + 3.6, hiB = lt >= L[1] + 3.6 && lt < L[1] + 5.6, hiI = lt >= L[1] + 5.6 && lt < L[2];
      var un = D.Connect(An.user, An.note, { heads: 'end', variant: lt < L[1] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: An.user.x, y: An.user.y, role: 'engineer', face: 'right' }) +
        D.Docs({ x: An.note.x, y: An.note.y, highlight: hiN }) +
        D.Form({ x: An.book.x, y: An.book.y, rows: [{ label: 'start', mark: 'ok' }, { label: 'check', mark: 'ok' }, { label: 'roll', mark: '' }], highlight: hiB }) +
        D.Ledger({ x: An.issues.x, y: An.issues.y, rows: 5, highlight: hiI });
      var over = P({ x: An.user.x - 8, y: An.user.y + 60, text: 'a user', tone: 'plain' }) +
        P({ x: An.note.x + 70, y: An.note.y - 6, text: 'release note', tone: hiN ? 'mint' : 'plain' }) +
        P({ x: An.book.x - 66, y: An.book.y + 22, text: 'runbook', tone: hiB ? 'mint' : 'plain' }) +
        P({ x: An.issues.x + 82, y: An.issues.y + 4, text: 'known issues', tone: hiI ? 'mint' : 'plain' });
      if (lt >= L[2]) {
        ents += fade(D.Person({ x: An.stranger.x, y: An.stranger.y, role: 'person', face: 'left', hold: 'laptop', highlight: true }) +
          D.Stopwatch({ x: An.watch.x, y: An.watch.y, value: cl((lt - L[2] - 3) / 5) }), inA(lt, L[2] + 3));
        over += pill({ x: An.stranger.x - 6, y: An.stranger.y + 60 }, 'a stranger', 'sand', inA(lt, L[2] + 3));
      }
      over += npill(TOP(), 'you know release notes', 'sand', inA(lt, L[0] + .4));
      over += npill(R(0), 'release note = the summary', 'violet', inA(lt, L[1] + 1.2));
      over += npill(R(1), 'runbook = Run it', 'violet', inA(lt, L[1] + 3.6));
      over += npill(R(2), 'known issues = Known limitations', 'violet', inA(lt, L[1] + 5.6));
      over += npill(R(3), 'breaks: users read on', 'danger', inA(lt, L[2] + 1.2));
      over += npill(R(4), 'a stranger leaves after a minute', 'danger', inA(lt, L[2] + 5.0));
      var pk = ride(un.pts, lt, L[0] + 1.6, .9, 'msg');
      return { links: un.svg, ents: ents, packets: pk, over: over };
    },
    order: function (lt, L) {
      var F = floor(lt, { hi: { page: true, uc: lt >= L[2] } });
      var Q = [['what does it do?', L[0] + 3.4], ['does it work?', L[0] + 4.6], ['how good are the results?', L[0] + 5.6],
        ['how does it work?', L[1] + .2], ['can I run it?', L[1] + 1.4], ['where does it fail?', L[1] + 2.4]];
      var over = npill(TOP(), 'order the sections by the questions', 'sand', inA(lt, L[0] + .4));
      Q.forEach(function (q, i) { over += npill(R(i), (i + 1) + '. ' + q[0], i === 2 ? 'mint' : 'ink', inA(lt, q[1])); });
      over += npill(LOW(), 'first screen: summary, fake data, demo GIF', 'mint', inA(lt, L[2] + 2.0));
      var pk = ride(F.uc.pts, lt, L[2] + 2.0, 1.0, 'req');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[1];
      var F = floor(lt, { hi: { page: !reveal, user: reveal } });
      var acc = fade(P({ x: Sy.page.x - 4, y: Sy.page.y - 52, text: 'Accuracy: 92%', tone: reveal ? 'danger' : 'sand' }), inA(lt, L[0] + .4));
      var over = acc + npill(LOW(), 'is 92% good? make a guess', 'ink', span(lt, L[0] + 2.6, L[1]));
      over += npill(R(0), 'of how many cases?', 'danger', inA(lt, L[1] + .8));
      over += npill(R(1), 'measured how?', 'danger', inA(lt, L[1] + 2.0));
      over += npill(R(2), 'compared with what?', 'danger', inA(lt, L[1] + 3.0));
      over += npill(R(4), '12 cases, 1 run: almost nothing', 'sand', inA(lt, L[2] + 1.4));
      return out(F, '', over);
    },
    break: function (lt, L) {
      var moved = lt >= L[1] + 2.4;
      var F = floor(lt, { table: lt >= L[1], status: moved ? ['ok', 'bad', 'bad', 'ok'] : ['ok', 'ok', 'bad', 'ok'],
        marks: [lt >= L[2] ? 'bad' : '', '', '', ''], hi: { page: lt < L[1] || lt >= L[2], table: lt >= L[1] && lt < L[2] } });
      var typed = fade(P({ x: Sy.page.x - 4, y: Sy.page.y - 52, text: '92% on 12 cases, typed', tone: lt >= L[2] ? 'danger' : 'sand' }), inA(lt, L[0] + 1.0));
      var over = typed + npill(TOP(), 'type the count by hand?', 'sand', inA(lt, L[0] + .4));
      over += npill(R(0), 'the next eval run', 'violet', inA(lt, L[1] + .6));
      over += npill(R(1), 'the suite changes, the number moves', 'violet', inA(lt, L[1] + 2.4));
      over += npill(R(2), 'the README still shows the old one', 'danger', inA(lt, L[1] + 4.8));
      over += npill(LOW(), 'a typed number drifts: the page lies', 'danger', inA(lt, L[2] + .6));
      return out(F, '', over);
    },
    script: function (lt, L) {
      var F = floor(lt, { table: true, tool: true, marks: [lt >= L[1] ? 'ok' : '', '', '', lt >= L[2] + 2 ? 'bad' : ''],
        hi: { tool: lt < L[1] || lt >= L[2], page: lt >= L[1] && lt < L[2], table: lt < L[0] + 4 } });
      var over = npill(R(0), 'reads the newest eval file', 'violet', inA(lt, L[0] + 2.4));
      over += npill(R(1), 'rewrites one block between markers', 'mint', inA(lt, L[0] + 5.0));
      over += npill(R(2), 'run file · commit · tasks · trials', 'mint', inA(lt, L[1] + .6));
      over += npill(R(3), 'and a baseline', 'mint', inA(lt, L[1] + 3.2));
      over += npill(R(4), 'fails on a TODO, a broken link, a key', 'danger', inA(lt, L[2] + 1.0));
      var pk = ride(F.tt.pts, lt, L[0] + 2.4, .9, 'msg') + ride(F.tp.pts, lt, L[0] + 5.0, .9, 'msg') + ride(F.tp.pts, lt, L[1] + .6, .9, 'msg') +
        ride(F.tp.pts, lt, L[2] + 1.0, .9, 'poison', true);
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { table: true, tool: true, marks: ['ok', 'ok', '', lt >= L[1] + 3 ? 'ok' : ''], hi: { table: lt < L[1], page: lt >= L[1] } });
      var over = npill(R(0), 'small suite: 23 tasks', 'sand', inA(lt, L[0] + 1.0));
      over += npill(R(1), '1 task: about 4 points of pass^3', 'sand', inA(lt, L[0] + 3.4));
      over += npill(R(2), 'say so on the page', 'mint', inA(lt, L[0] + 7.0));
      over += npill(R(3), 'evals measure only what they test', 'violet', inA(lt, L[1] + .6));
      over += npill(R(4), 'name each limit by an input', 'mint', inA(lt, L[1] + 3.6));
      return out(F, '', over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { table: true, tool: true, marks: ['ok', 'ok', 'ok', 'ok'], hi: { page: lt < L[1], uc: lt < L[1], tool: lt >= L[1] && lt < L[2] } });
      var over = npill(TOP(), 'what does a stranger need on one page?', 'ink', inA(lt, L[0] + .4));
      over += npill(R(0), 'answers in question order', 'mint', inA(lt, L[0] + 2.6));
      over += npill(R(1), 'the best ones on the first screen', 'mint', inA(lt, L[0] + 4.6));
      over += npill(R(2), 'numbers from the eval file', 'violet', inA(lt, L[1] + .4));
      over += npill(R(3), 'every limit names an input', 'violet', inA(lt, L[1] + 3.6));
      over += npill(LOW(), 'Next: honest limits, and a clean clone', 'sand', inA(lt, L[2]));
      var pk = ride(F.uc.pts, lt, L[0] + 2.6, 1.0, 'req') + ride(F.tp.pts, lt, L[1] + .4, .9, 'msg');
      return out(F, pk, over);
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();
