/* House 3D frames for "Portfolio check: run each project the way a reviewer meets it" (w13d11-clean).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The check (ask, manifest, clean, helper, draft, order, moral): a chain of three, the repo (-140, 14), the manifest
     (0, -56) and the clean folder (140, 14), with the report as the lone object on the centre line at (0, 84).
   - A hub with a mirror pair (laptop, checks, secrets): the hub at (0, -56), the pair at (-140, 14) and (140, 14), and one
     lone object at (0, 84) when the scene needs it.
   - A chain of four (show): x = -210, -70, 70, 210, at y = 35 and -35 in turn.
   Notes go in two columns at x = -250 and 250 (equal rows), or in one centred column. Rails are centred at the top.
   Facts (w13d11, labs/portfolio): a reviewer gets ModuleNotFoundError; the course folder has an editable install; the
   manifest (portfolio/projects.json) lists files, pinned dependencies, result commands, tests and the README; the checker
   copies only those files and runs python -S with two PYTHONPATH entries; the helper passes the dependency scan but
   fails a test (1 failed, 13 passed) because protected_check.py loads the starter file through importlib; README
   sections Problem, Run it, Results, Limits; recall@2 9/8 against 8/8 fails the docs check; the draft fails deps
   (rank_bm25, rag.utils), results, tests, docs (no Run it, no Limits) and secrets (search.py:5, settings.env);
   finally 3 of 3 selected projects pass in a clean folder. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', laptop: 'The trap is your laptop', show: 'A recipe card', manifest: 'The manifest is the contract',
    clean: 'A clean folder', helper: 'A scan is not enough', checks: 'Results and docs', secrets: 'Secrets: a net',
    draft: 'A first draft fails five checks', order: 'Fix from the top', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var rev = function (L) { return L && { pts: L.pts.slice().reverse() }; };
  function chain(segs, lt, t0, dur, kind) { return segs.map(function (s, k) { return ride(s && s.pts, lt, t0 + k * dur, dur, kind); }).join(''); }
  function loop(segs, lt, t0, t1, dur, kind, gap) {
    if (lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, per = dur * segs.length + g, k = (lt - t0) % per;
    return k > per - g ? '' : chain(segs, k, 0, dur, kind);
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  var ROWY = [150, 184];
  function note(text, tone, a, side, row) { return fade(P({ x: side * 250, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, row) { return fade(P({ x: 0, y: ROWY[row || 0], text: text, tone: tone }), a); }
  function links(L, al) { return Object.keys(L).map(function (k) { return !L[k] ? '' : (al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg); }).join(''); }


  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]], LONE = [0, 84];
  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];
  var CHK = ['deps', 'results', 'tests', 'docs', 'secrets'];

  // ---- the check: the lesson stage --------------------------------------------------------------------------------
  var O = { repo: G.docs(PAIR[0][0], PAIR[0][1]), man: G.form(HUB[0], HUB[1]), cf: G.box(PAIR[1][0], PAIR[1][1], 40, 30), rep: G.form(LONE[0], LONE[1]) };
  // st: marks (5 marks for the report, or null), a {man, cf, rep} alphas, hi, names, tones, mrows
  function check(st) {
    var hi = st.hi || {}, al = Object.assign({ man: 1, cf: 1, rep: 1 }, st.a || {});
    var Lk = { rm: D.Connect(O.repo, O.man, {}), mc: D.Connect(O.man, O.cf, {}), cr: D.Connect(O.cf, O.rep, {}) };
    var mk = st.marks || [null, null, null, null, null];
    var ents = D.Docs({ x: O.repo.x, y: O.repo.y, highlight: hi.repo }) +
      fade(D.Form({ x: O.man.x, y: O.man.y, title: 'projects.json', rows: st.mrows || [{ label: 'files' }, { label: 'pinned deps' }, { label: 'results' }, { label: 'tests, README' }], highlight: hi.man }), al.man) +
      fade(D.Block({ x: O.cf.x, y: O.cf.y, a: 40, t: 30, mat: 'green', icon: 'file', label: '', highlight: hi.cf }), al.cf) +
      fade(D.Form({ x: O.rep.x, y: O.rep.y, rows: CHK.map(function (c, i) { return { label: c, mark: mk[i] }; }), highlight: hi.rep }), al.rep);
    var N = Object.assign({ repo: 'Your repo', man: 'The manifest', cf: 'A clean folder', rep: 'The report' }, st.names || {});
    var T = st.tones || {};
    var over = name(O.repo, N.repo, T.repo) + fade(above(O.man, N.man, T.man, 44), al.man) + fade(name(O.cf, N.cf, T.cf), al.cf) + fade(name(O.rep, N.rep, T.rep), al.rep);
    return { Lk: Lk, links: links(Lk, { rm: al.man, mc: Math.min(al.man, al.cf), cr: Math.min(al.cf, al.rep) }), ents: ents, over: over };
  }
  var ALL = function (m) { return [m, m, m, m, m]; };

  var S = {
    ask: function (lt, L) {
      var RP = G.docs(PAIR[0][0], PAIR[0][1]), RV = G.person(HUB[0], HUB[1]), RN = G.app(PAIR[1][0], PAIR[1][1]);
      var err = lt >= L[1] + 2.6;
      var Lk = { rr: D.Connect(RP, RV, {}), rn: D.Connect(RV, RN, {}) };
      var ents = D.Docs({ x: RP.x, y: RP.y, highlight: lt < L[1] }) + D.Person({ x: RV.x, y: RV.y, role: 'teacher', face: 'right', highlight: lt >= L[1] && lt < L[1] + 2.6 }) +
        fade(D.App({ x: RN.x, y: RN.y, mat: err ? 'orange' : 'blue', highlight: err && lt < L[2] }), inA(lt, L[1]));
      var over = name(RP, 'Your repo') + above(RV, 'A reviewer, Friday', 'plain', 60) + fade(name(RN, err ? 'ModuleNotFoundError' : 'The README command', err ? 'danger' : 'plain'), inA(lt, L[1] + .3));
      over += rail('A reviewer opens your repo', 'ink', span(lt, .3, L[1]));
      over += rail('Copy, run the README command, close the tab', 'danger', span(lt, L[1] + .3, L[2]));
      over += note('Your laptop: all tests pass', 'mint', inA(lt, L[2] + .3), -1) + note('The reviewer: an error', 'danger', inA(lt, L[2] + .3), 1);
      over += rail('So what failed?', 'violet', inA(lt, L[2] + 2.6));
      var pk = loop([Lk.rr], lt, .5, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.rn], lt, L[1] + .6, 99, .9, err ? 'poison' : 'req', .6) : '');
      return { links: links(Lk, { rn: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    laptop: function (lt, L) {
      var LP = G.person(HUB[0], HUB[1]), SH = G.shelf(PAIR[0][0], PAIR[0][1]), CF = G.docs(PAIR[1][0], PAIR[1][1]), RV = G.person(LONE[0], LONE[1]);
      var Lk = { sl: D.Connect(SH, LP, {}), cl: D.Connect(CF, LP, {}) };
      var ents = D.Person({ x: LP.x, y: LP.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        D.Shelf({ x: SH.x, y: SH.y, highlight: lt >= .8 && lt < L[1] }) +
        fade(D.Docs({ x: CF.x, y: CF.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Person({ x: RV.x, y: RV.y, role: 'teacher', face: 'right', highlight: lt >= L[2] + 3 }), inA(lt, L[2] + 2.6));
      var over = above(LP, 'Your laptop', 'plain', 60) + name(SH, 'Years of installed packages') + fade(name(CF, 'Course folder: editable install', 'sand'), inA(lt, L[1] + .3)) +
        fade(name(RV, 'The reviewer: only what the repo lists'), inA(lt, L[2] + 2.9));
      over += rail('The trap is your own laptop', 'ink', span(lt, .3, L[1]));
      over += rail('Every file in it imports from anywhere', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('A forgotten file still passes on your machine', 'danger', inA(lt, L[2] + .3));
      var pk = loop([Lk.sl], lt, .6, 99, .9, 'msg', .6) + (lt >= L[1] ? loop([Lk.cl], lt, L[1] + .4, 99, .9, 'msg', .6) : '');
      return { links: links(Lk, { cl: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    show: function (lt, L) {
      var ST = G.person(C4[0][0], C4[0][1]), RC = G.form(C4[1][0], C4[1][1]), TK = G.box(C4[2][0], C4[2][1], 40, 30), PH = G.photo(C4[3][0], C4[3][1]);
      var Lk = { sr: D.Connect(ST, RC, {}), rt: D.Connect(RC, TK, {}), tp: D.Connect(TK, PH, {}) };
      var ents = D.Person({ x: ST.x, y: ST.y, role: 'person', face: 'right', highlight: lt < L[2] }) +
        D.Form({ x: RC.x, y: RC.y, title: 'Recipe', rows: [{ label: 'items' }, { label: 'steps' }, { label: 'photo' }], highlight: lt >= L[0] && lt < L[1] }) +
        fade(D.Block({ x: TK.x, y: TK.y, a: 40, t: 30, mat: 'green', icon: 'file', label: '', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Photo({ x: PH.x, y: PH.y, highlight: lt >= L[3] + 4 && lt < L[4] }), inA(lt, L[2] + 2));
      var over = name(ST, 'The studio: it always works') + above(RC, 'The recipe card', 'plain', 40) +
        fade(name(TK, 'An empty test kitchen'), inA(lt, L[2] + .3)) + fade(above(PH, 'The photo on the card', 'plain', 40), inA(lt, L[2] + 2.3));
      over += rail('A cooking show sends a recipe card', 'ink', span(lt, .3, L[4]));
      over += note('Studio = your laptop', 'violet', inA(lt, L[3] + .6), -1, 0) + note('Recipe card = the manifest', 'violet', inA(lt, L[3] + 2.4), -1, 1) +
        note('Test kitchen = clean folder', 'violet', inA(lt, L[3] + 4.6), 1, 0) + note('Photo = the result line', 'violet', inA(lt, L[3] + 6.6), 1, 1);
      over += rail('Where it breaks: a missing file stops the program', 'danger', inA(lt, L[4] + .3));
      var pk = ride(Lk.sr.pts, lt, .6, .9, 'msg') + ride(Lk.rt.pts, lt, L[2] + .3, .9, 'msg') + ride(Lk.tp.pts, lt, L[2] + 2.4, .9, 'back');
      return { links: links(Lk, { rt: inA(lt, L[2]), tp: inA(lt, L[2] + 2) }), ents: ents, packets: pk, over: over };
    },
    manifest: function (lt, L) {
      var p = check({ a: { cf: 0, rep: 0 }, hi: { man: lt < L[3], repo: lt >= L[3] },
        names: { repo: lt >= L[3] ? 'Projects: helper, retrieval' : 'Your repo' } });
      var over = p.over;
      over += rail('Write the contract first', 'ink', span(lt, .3, L[1]));
      over += rail('Files · pinned deps · results · tests · README', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('What it lists is the project. Nothing else is.', 'violet', span(lt, L[2] + .3, L[3]));
      over += rail('Choose two or three projects', 'ink', inA(lt, L[3] + .3));
      over += note('helper: the capstone, always in', 'mint', inA(lt, L[3] + 1.6), -1) + note('retrieval: a smaller piece', 'plain', inA(lt, L[3] + 3.2), 1);
      var pk = loop([p.Lk.rm], lt, .5, 99, .9, 'msg', .6);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    clean: function (lt, L) {
      var p = check({ a: { rep: 0 }, hi: { cf: lt < L[3] || lt >= L[3] + 2, man: lt >= L[3] && lt < L[3] + 2 } });
      var over = p.over;
      over += rail('Copy only the listed files', 'ink', span(lt, .3, L[1]));
      over += note('python -S: no site setup', 'mint', inA(lt, L[1] + .6), -1) + note('Path: clean folder + packages', 'mint', inA(lt, L[2] + .3), 1);
      over += rail('The editable install never loads', 'sand', span(lt, L[1] + 2, L[3]));
      over += rail('A forgotten file fails here, as for a reviewer', 'danger', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.rm, p.Lk.mc], lt, .5, 99, .8, 'msg', .5);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    helper: function (lt, L) {
      var fixed = lt >= L[3] + 1.6, run = lt >= L[1];
      var mk = !run ? null : fixed ? ALL('ok') : ['ok', 'ok', 'bad', 'ok', 'ok'];
      var p = check({ marks: mk, hi: { rep: run && lt < L[2], man: lt >= L[3] && lt < L[3] + 1.6, cf: lt < L[1] },
        mrows: fixed ? [{ label: 'files' }, { label: '+ starter file', mark: 'ok' }, { label: 'pinned deps' }, { label: 'results' }] : null,
        names: { repo: 'helper', rep: !run ? 'The report' : fixed ? 'helper: PASS' : 'tests: 1 failed, 13 passed' }, tones: { rep: !run ? 'plain' : fixed ? 'mint' : 'danger' } });
      var over = p.over;
      over += rail('The dependency scan passes. And the clean run?', 'violet', span(lt, .3, L[1]));
      over += note('Dependency scan: ok', 'mint', inA(lt, 1.2), -1) + note('Clean run: a test fails', 'danger', inA(lt, L[1] + .6), 1);
      over += rail('A dynamic import: a scan cannot see it', 'sand', span(lt, L[2] + .3, L[3]));
      over += rail('Only the clean run caught it', 'mint', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.rm, p.Lk.mc], lt, .5, 99, .8, 'msg', .6) + (run ? loop([p.Lk.cr], lt, L[1] + .2, 99, .9, fixed ? 'back' : 'poison', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var LN = G.lens(HUB[0], HUB[1]), RC = G.app(PAIR[0][0], PAIR[0][1]), RD = G.docs(PAIR[1][0], PAIR[1][1]);
      var bad = lt >= L[3] + 2.6;
      var Lk = { rl: D.Connect(RC, LN, {}), dl: D.Connect(RD, LN, {}) };
      var ents = D.Docs({ x: RD.x, y: RD.y, highlight: lt >= L[2] && lt < L[3] }) + D.App({ x: RC.x, y: RC.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Lens({ x: LN.x, y: LN.y, highlight: bad });
      var over = name(RD, lt >= L[3] ? 'README: recall@2 9/8' : 'README: Problem · Run it · Results · Limits', lt >= L[3] ? 'danger' : 'plain') +
        name(RC, 'Result command: prints its line') + above(LN, bad ? 'Docs check: FAIL' : 'Docs check', bad ? 'danger' : 'plain', 40);
      over += rail('Three more checks finish the job', 'ink', span(lt, .3, L[1]));
      over += rail('Results: each command prints its result line', 'mint', span(lt, L[1] + .3, L[2]));
      over += rail('Docs: four sections, every result quoted word for word', 'violet', span(lt, L[2] + .3, L[3]));
      over += note('The code prints: 8/8', 'mint', inA(lt, L[3] + .8), -1) + note('The README says: 9/8', 'danger', inA(lt, L[3] + .4), 1);
      over += rail('A number in a README is a claim. The clean run is its evidence.', 'ink', inA(lt, L[3] + 4));
      var pk = loop([Lk.rl], lt, .5, 99, .9, 'msg', .6) + loop([Lk.dl], lt, .8, 99, .9, bad ? 'poison' : 'msg', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    secrets: function (lt, L) {
      var LN = G.lens(HUB[0], HUB[1]), KY = G.key(PAIR[0][0], PAIR[0][1]), EV = G.docs(PAIR[1][0], PAIR[1][1]), GL = G.globe(LONE[0], LONE[1]);
      var Lk = { kl: D.Connect(KY, LN, {}), el: D.Connect(EV, LN, {}) };
      var ents = D.Lens({ x: LN.x, y: LN.y, highlight: lt < L[1] }) + D.Key({ x: KY.x, y: KY.y, highlight: lt >= .8 && lt < L[1] }) +
        D.Docs({ x: EV.x, y: EV.y, highlight: lt >= 1.8 && lt < L[1] }) + fade(D.Globe({ x: GL.x, y: GL.y, highlight: lt >= L[2] }), inA(lt, L[2]));
      var over = above(LN, 'Secrets check', 'plain', 40) + name(KY, 'A key in the code', 'danger') + name(EV, 'An env file', 'danger') +
        fade(name(GL, 'Public repo: secret scanning', 'mint'), inA(lt, L[2] + .3));
      over += rail('Look for secrets', 'ink', span(lt, .3, L[1]));
      over += rail('A net, not a guarantee', 'sand', inA(lt, L[1] + .3));
      over += note('Read keys from the environment', 'mint', inA(lt, L[1] + 2.4), -1) + note('Private key block · provider key format', 'sand', inA(lt, 1.4), 1);
      var pk = loop([Lk.kl], lt, .5, 99, .9, 'poison', .6) + loop([Lk.el], lt, .8, 99, .9, 'poison', .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    draft: function (lt, L) {
      var run = lt >= L[3];
      var p = check({ marks: run ? ALL('bad') : null, hi: { repo: lt < L[3], rep: run },
        names: { repo: 'draft: a first draft', rep: run ? 'draft: FAIL, 5 checks' : 'The report' }, tones: { repo: 'sand', rep: run ? 'danger' : 'plain' } });
      var over = p.over;
      over += rail('A first draft fails on purpose', 'ink', span(lt, .3, L[1]));
      over += note('Undeclared: rank_bm25', 'danger', inA(lt, L[1] + .6), -1, 0) + note('Not included: rag.utils', 'danger', inA(lt, L[1] + 2.6), 1, 0);
      over += note('Key in search.py · settings.env', 'danger', inA(lt, L[2] + .3), -1, 1) + note('README: no Run it, no Limits', 'danger', inA(lt, L[2] + 3), 1, 1);
      over += rail('Five checks fail', 'danger', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.rm, p.Lk.mc], lt, .5, 99, .8, 'poison', .6) + (run ? loop([p.Lk.cr], lt, L[3] + .2, 99, .9, 'poison', .6) : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    order: function (lt, L) {
      var k = lt < L[0] + .8 ? 0 : Math.min(5, 1 + Math.floor((lt - L[0] - .8) / 1.4));
      var mk = CHK.map(function (c, i) { return i < k ? 'ok' : 'bad'; });
      var p = check({ marks: mk, hi: { rep: lt < L[2] }, names: { repo: 'draft', rep: k >= 5 ? 'draft: PASS' : 'Fix from the top' }, tones: { rep: k >= 5 ? 'mint' : 'sand' } });
      var over = p.over;
      over += rail('Dependencies first: the rest needs them', 'ink', span(lt, .3, L[1]));
      over += rail('Small fixes decide the first command', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('Run the checker before every push', 'violet', span(lt, L[2] + .3, L[3]));
      over += rail('A build server: clean checkout, pinned deps', 'mint', inA(lt, L[3] + .3));
      var pk = loop([p.Lk.rm, p.Lk.mc, p.Lk.cr], lt, .5, 99, .7, k >= 5 ? 'back' : 'msg', .5);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var pass = lt >= L[3];
      var p = check({ marks: lt >= L[2] ? ALL('ok') : null, hi: { cf: lt >= L[2] && lt < L[3], rep: pass }, names: { repo: lt < L[2] ? 'Your laptop has it' : 'helper · retrieval · research', rep: pass ? '3 of 3 pass' : 'The report' }, tones: { rep: pass ? 'mint' : 'plain' } });
      var over = p.over;
      over += rail('What failed for the reviewer?', 'violet', span(lt, .3, L[1]));
      over += rail('Something your laptop has, and your repo does not list', 'danger', span(lt, L[1] + .3, L[2]));
      over += rail('Check every project in a clean folder', 'ink', inA(lt, L[2] + .3));
      over += note('deps · results · tests', 'plain', inA(lt, L[2] + 2), -1) + note('docs · secrets', 'plain', inA(lt, L[2] + 3), 1);
      over += rail('A reviewer meets what the report shows', 'mint', inA(lt, L[3] + 1.6), 1);
      var pk = loop([p.Lk.rm, p.Lk.mc, p.Lk.cr], lt, .5, 99, .7, 'back', .5);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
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
