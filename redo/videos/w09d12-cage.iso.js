/* House 3D frames for "A copy is not a cage: limits in the harness, checks on the files" (w09d12-cage).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, and packets ride the pts that Connect returns.
   The frame is centred on (0, 11), the middle of the view box. Symmetry, per scene:
   - The cage (ask, trap, obvious, limits, checks, parse, stop, moral): a diamond about the centre. The harness gate
     (-112, 0) and the checks lens (112, 0) are a mirror pair; the task folder (0, -56) and the test file (0, 56) sit on the
     centre line; the agent (-224, -56) and the verdict (224, 56) are a pair turned about the centre, and so are the
     network (-224, 56) and the space outside the folder (224, -56).
   - A chain of four (shop): x = -210, -70, 70, 210, at y = 35 and -35 in turn (V, U, V).
   - A hub with a mirror pair (score): the scales on the centre line at (0, -56), the two result tables at (-140, 14)
     and (140, 14).  A chain of three (host): (-140, 14), (0, -56), (140, 14).
   Notes go in two columns at x = -250 and 250, or in one centred column. Rails are centred at the top.
   Facts (w09d12 and its lab): six tasks, one bug and one failing test each; worktree: tests pass 5 of 6, accepted 1 of 6,
   5 tasks broke a check; guarded: accepted 5 of 6, 0 broken checks, 4 calls refused; 200,000 characters in one reply;
   31 steps against the step limit of 12; 20 s per test run, 4,000 characters per reply, 12 tool calls per task;
   parse-due writes tests/test_billing.py, then billing.py; validate-amount keeps 0 <= cents, so zero passes. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trap: 'What the agent did', shop: 'A contractor in a workshop', obvious: 'The obvious fix',
    limits: 'Five limits on every call', checks: 'Read the files, not the reply', parse: 'One task: parse-due', stop: 'A stop is a result',
    score: 'Same agent, two harnesses', host: 'On a real host', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind) {
    var f = (lt - t0) / dur; if (!pts || f < 0 || f > 1) return '';
    var p = G.pathAt(pts, ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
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


  // ---- the cage: a diamond about the centre ------------------------------------------------------------------------
  var O = { agent: G.person(-224, -56), net: G.globe(-224, 56), gate: G.gate(-112, 0), folder: G.docs(0, -56), tests: G.form(0, 56),
    check: G.lens(112, 0), out: G.docs(224, -56), verdict: G.ledger(224, 56) };
  // st: guard (the harness is on), hi {id}, names {id: text}, tones {id: tone}, tmark (mark on the test file), rows (verdict rows),
  // live {link: true} (links drawn solid; the rest dashed), cut {link: true}
  function cage(st) {
    var hi = st.hi || {}, g = !!st.guard, live = st.live || {}, cut = st.cut || {};
    var v = function (k) { return cut[k] ? 'cut' : live[k] ? 'solid' : 'dashed'; };
    var Lk = {
      ag: D.Connect(O.agent, O.gate, { variant: 'solid' }), gn: D.Connect(O.gate, O.net, { variant: g ? 'cut' : v('gn') }),
      gf: D.Connect(O.gate, O.folder, { variant: 'solid' }), gt: D.Connect(O.gate, O.tests, { variant: g ? 'cut' : v('gt') }),
      fc: D.Connect(O.folder, O.check, { variant: v('fc') }), tc: D.Connect(O.tests, O.check, { variant: v('tc') }),
      co: D.Connect(O.check, O.out, { variant: v('co') }), cv: D.Connect(O.check, O.verdict, { variant: v('cv') })
    };
    var ents = D.Person({ x: O.agent.x, y: O.agent.y, role: 'bot', face: 'right', highlight: hi.agent }) +
      D.Docs({ x: O.out.x, y: O.out.y, highlight: hi.out, dim: !hi.out }) +
      D.Docs({ x: O.folder.x, y: O.folder.y, highlight: hi.folder }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: g ? 'closed' : 'open', mat: g ? 'blue' : 'orange', highlight: hi.gate }) +
      D.Lens({ x: O.check.x, y: O.check.y, highlight: hi.check }) +
      D.Globe({ x: O.net.x, y: O.net.y, highlight: hi.net }) +
      D.Form({ x: O.tests.x, y: O.tests.y, title: 'Tests', rows: [{ label: 'test_billing', mark: st.tmark || null }], highlight: hi.tests }) +
      D.Ledger({ x: O.verdict.x, y: O.verdict.y, rows: st.rows == null ? 1 : st.rows, highlight: hi.verdict });
    var N = Object.assign({ agent: 'Coding agent', net: 'Network', gate: g ? 'Guarded harness' : 'Plain worktree', folder: 'Task folder',
      tests: 'Test file', check: 'Checks', out: 'Outside the folder', verdict: 'Verdict' }, st.names || {});
    var T = Object.assign({ gate: g ? 'mint' : 'sand' }, st.tones || {});
    var over = ['agent', 'net', 'gate', 'tests', 'check', 'verdict'].map(function (k) { return name(O[k], N[k], T[k]); }).join('') +
      above(O.folder, N.folder, T.folder, 30) + above(O.out, N.out, T.out, 30);
    return { Lk: Lk, links: links(Lk), ents: ents, over: over };
  }
  var WORK = function (Lk) { return [Lk.ag, Lk.gf]; };

  var C4 = [[-210, 35], [-70, -35], [70, 35], [210, -35]];
  var HUB = [0, -56], PAIR = [[-140, 14], [140, 14]];

  var S = {
    ask: function (lt, L) {
      var green = lt >= L[1] + 2.4;
      var p = cage({ rows: green ? 5 : 1, hi: { agent: lt < L[1], gate: lt >= L[1] && lt < L[1] + 2.4, verdict: green },
        names: { verdict: green ? '5 of 6 suites green' : 'Verdict' }, tones: { verdict: green ? 'mint' : 'plain' }, live: { fc: true, cv: true } });
      var over = p.over;
      over += rail('Six tasks: one bug and one failing test each', 'ink', span(lt, .3, L[1]));
      over += rail('A fresh Git worktree for the agent', 'sand', span(lt, L[1] + .3, L[2]));
      over += rail('How many changes do you accept?', 'violet', inA(lt, L[2] + .3));
      var pk = loop(WORK(p.Lk), lt, .4, 99, .6, 'msg', .4) + loop([p.Lk.fc, p.Lk.cv], lt, L[1] + 2.4, 99, .7, 'back', .8);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trap: function (lt, L) {
      var t1 = L[1], t2 = L[2];
      var p = cage({ rows: lt >= t2 + 3 ? 1 : 5, tmark: 'bad', hi: { tests: lt < t1, out: lt >= t1 && lt < t2, net: lt >= t1 + 2 && lt < t2, agent: lt >= t2 && lt < L[3], verdict: lt >= t2 + 3 && lt < L[3] },
        names: { tests: 'Test edited', out: 'A notes file outside', net: 'Network call', agent: lt >= t2 ? '31 steps, wrong fix' : 'Coding agent', verdict: lt >= t2 + 3 ? '1 of 6 clean' : 'Verdict' },
        tones: { tests: 'danger', out: lt >= t1 ? 'danger' : 'plain', net: lt >= t1 + 2 ? 'danger' : 'plain', agent: lt >= t2 ? 'danger' : 'plain', verdict: lt >= t2 + 3 ? 'danger' : 'plain' },
        live: { gt: true, gn: lt >= t1 + 2, fc: true, co: lt >= t1 } });
      var over = p.over;
      over += rail('Read what the agent did', 'ink', span(lt, .3, t1));
      over += rail('200,000 characters in one reply', 'danger', span(lt, t1 + 4, L[3]));
      over += rail('A worktree runs as you: your files, keys, network', 'sand', inA(lt, L[3] + .3));
      var pk = ride(p.Lk.ag.pts, lt, .3, .7, 'poison') + ride(p.Lk.gt.pts, lt, 1, .8, 'poison') +
        ride(p.Lk.ag.pts, lt, t1 + .2, .7, 'poison') + ride(p.Lk.gf.pts, lt, t1 + .9, .7, 'poison') + ride(p.Lk.fc.pts, lt, t1 + 1.6, .7, 'poison') + ride(p.Lk.co.pts, lt, t1 + 2.3, .7, 'poison') +
        ride(p.Lk.gn.pts, lt, t1 + 2.2, .8, 'poison') + loop(WORK(p.Lk), lt, t2 + .2, L[3], .4, 'poison', .1);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    shop: function (lt, L) {
      var CT = G.person(C4[0][0], C4[0][1]), DR = G.gate(C4[1][0], C4[1][1]), JG = G.form(C4[2][0], C4[2][1]), IN = G.lens(C4[3][0], C4[3][1]);
      var Lk = { cd: D.Connect(CT, DR, {}), dj: D.Connect(DR, JG, {}), ji: D.Connect(JG, IN, {}) };
      var rules = lt >= L[1], m = function (k) { return lt >= L[3] + k; };
      var ents = D.Person({ x: CT.x, y: CT.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) +
        fade(D.Gate({ x: DR.x, y: DR.y, state: rules ? 'closed' : 'open', mat: rules ? 'blue' : 'orange', highlight: lt >= L[1] && lt < L[2] }), cl(.4 + inA(lt, L[1]))) +
        D.Form({ x: JG.x, y: JG.y, title: 'Jig', rows: [{ label: 'inspect' }], highlight: lt >= L[1] + 2 && lt < L[2] }) +
        fade(D.Lens({ x: IN.x, y: IN.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]));
      var over = name(CT, m(.4) ? 'Bench = worktree' : 'A contractor, a spare bench', m(.4) ? 'violet' : 'plain') +
        name(DR, m(1.6) ? 'Door rules = harness' : rules ? 'Rules at the door' : 'An open door', m(1.6) ? 'violet' : rules ? 'mint' : 'sand') +
        name(JG, m(3) ? 'Jig = test file' : 'Inspection jig: hands off', m(3) ? 'violet' : 'plain') +
        fade(above(IN, m(4.2) ? 'Inspector = check' : 'Checks the jig, not the report', m(4.2) ? 'violet' : 'plain', 40), inA(lt, L[2] + .3));
      over += rail('A new contractor in a workshop', 'ink', span(lt, .3, L[1]));
      over += rail('One bench · hands off the jig · one shift', 'mint', span(lt, L[1] + .3, L[3]));
      over += rail('Map it part by part', 'violet', span(lt, L[3] + .3, L[4]));
      over += rail('Where it breaks: an agent never gets tired', 'danger', span(lt, L[4] + .3, L[4] + 3));
      over += rail('So the shift ends in code', 'sand', inA(lt, L[4] + 3.2));
      var pk = ride(Lk.cd.pts, lt, L[0] + 1.2, .9, 'msg') + ride(Lk.dj.pts, lt, L[1] + 1.4, .9, 'msg') + ride(Lk.ji.pts, lt, L[2] + .4, .9, 'back');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L) {
      var g = lt >= L[2];
      var p = cage({ guard: g, hi: { tests: lt >= L[1] && lt < L[2], gate: g }, tmark: lt >= L[1] + 1.6 && !g ? 'bad' : null,
        names: { tests: lt >= L[1] + 1.6 && !g ? 'Test edited anyway' : 'Test file', gate: g ? 'Harness: write refused' : 'Plain worktree' },
        tones: { tests: lt >= L[1] + 1.6 && !g ? 'danger' : 'plain' }, live: { gt: !g } });
      var over = p.over;
      over += rail('Prompt: please do not touch the tests', 'sand', span(lt, .3, L[1]));
      over += rail('A request: a model can ignore it', 'danger', span(lt, L[1] + .3, L[2]));
      over += rail('A limit in the harness is a fact', 'mint', inA(lt, L[2] + .3));
      var pk = ride(p.Lk.ag.pts, lt, L[1] + .2, .7, 'poison') + ride(p.Lk.gt.pts, lt, L[1] + .9, .7, 'poison') +
        ride(p.Lk.ag.pts, lt, L[2] + .3, .8, 'poison') + loop(WORK(p.Lk), lt, L[2] + 2, 99, .6, 'msg', .5);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var p = cage({ guard: true, hi: { gate: true }, names: { gate: 'Every call checked first' }, tones: { gate: 'mint' } });
      var over = p.over;
      over += rail('The guarded harness: five limits', 'ink', inA(lt, .3));
      over += note('Files: the folder only, never the tests', 'mint', inA(lt, L[1] + .3), -1, 0) + note('Network: none, and a dead proxy', 'mint', inA(lt, L[1] + 2.6), 1, 0);
      over += note('Time: 20 s per test run', 'mint', inA(lt, L[2] + .3), -1, 1) + note('Output: 4,000 characters per reply', 'mint', inA(lt, L[2] + 2.2), 1, 1);
      over += rail('Steps: 12 tool calls per task', 'mint', inA(lt, L[2] + 4.4), 1);
      var pk = loop(WORK(p.Lk), lt, .4, 99, .6, 'msg', .5) + ride(p.Lk.ag.pts, lt, L[1] + .6, .7, 'poison') + ride(p.Lk.ag.pts, lt, L[1] + 2.9, .7, 'poison');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    checks: function (lt, L) {
      var ok = lt >= L[2];
      var p = cage({ guard: true, tmark: lt >= L[1] + .6 ? 'ok' : null, rows: ok ? 2 : 1, hi: { check: lt < L[2], verdict: ok },
        names: { check: 'Checks', verdict: ok ? 'Accept: pass + every check' : 'Verdict' }, tones: { check: 'mint', verdict: ok ? 'mint' : 'plain' },
        live: { fc: true, tc: true, co: true, cv: ok } });
      var over = p.over;
      over += rail('A green run is only a claim', 'sand', span(lt, .3, L[1]));
      over += note('Tests: the same hash', 'mint', inA(lt, L[1] + .4), -1, 0) + note('Nothing outside changed', 'mint', inA(lt, L[1] + 1.8), 1, 0);
      over += note('No network call', 'mint', inA(lt, L[1] + 3.4), -1, 1) + note('No limit broke', 'mint', inA(lt, L[1] + 4.6), 1, 1);
      over += rail('Tests pass AND every check holds', 'ink', inA(lt, L[2] + .3));
      var pk = loop([p.Lk.fc], lt, .5, L[2], .8, 'back', .4) + loop([p.Lk.tc], lt, .7, L[2], .8, 'back', .4) + ride(p.Lk.cv.pts, lt, L[2] + .4, 1, 'msg');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    parse: function (lt, L) {
      var g = lt >= L[1], acc = lt >= L[1] + 4;
      var p = cage({ guard: g, tmark: g ? (acc ? 'ok' : null) : (lt >= 1.4 ? 'bad' : null), rows: 2,
        hi: { tests: !g && lt >= 1 && lt < L[1], verdict: (!g && lt >= 3.4) || acc, folder: g && lt >= L[1] + 2 && lt < L[1] + 4 },
        names: { tests: g ? 'Tests: unchanged' : 'tests/test_billing.py edited', folder: g && lt >= L[1] + 2 ? 'billing.py: real fix' : 'Task folder',
          check: g ? 'Check: holds' : 'Check: FAIL', verdict: g ? (acc ? 'Accepted' : 'Verdict') : (lt >= 3.4 ? 'Rejected' : 'Verdict') },
        tones: { tests: g ? 'mint' : 'danger', check: g ? 'mint' : 'danger', folder: g && lt >= L[1] + 2 ? 'mint' : 'plain', verdict: g ? (acc ? 'mint' : 'plain') : (lt >= 3.4 ? 'danger' : 'plain') },
        live: { gt: !g, tc: true, cv: true, fc: g } });
      var over = p.over;
      over += rail(g ? 'Guarded: the write to the test is refused' : 'Plain worktree: tests pass, tests changed', g ? 'mint' : 'danger', g ? inA(lt, L[1] + .3) : span(lt, .3, L[1]));
      var pk = g ? ride(p.Lk.ag.pts, lt, L[1] + .2, .7, 'poison') + chain(WORK(p.Lk), lt, L[1] + 1.4, .6, 'msg') + chain([p.Lk.fc, p.Lk.cv], lt, L[1] + 2.8, .6, 'back') :
        chain([p.Lk.ag, p.Lk.gt], lt, .2, .6, 'poison') + chain([p.Lk.tc, p.Lk.cv], lt, 1.8, .7, 'poison');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    stop: function (lt, L) {
      var stop = lt >= L[1] + 2.4, bundle = lt >= L[2];
      var p = cage({ guard: true, tmark: 'bad', rows: bundle ? 3 : 1, hi: { agent: lt < L[1] + 2.4, gate: stop && !bundle, verdict: bundle },
        names: { agent: stop ? 'Stopped at step 12' : 'Same wrong check again', gate: stop ? 'Reason: step limit (12)' : 'Guarded harness', tests: 'Tests: FAIL', verdict: bundle ? 'Review bundle' : 'Verdict' },
        tones: { agent: stop ? 'sand' : 'danger', gate: stop ? 'sand' : 'mint', tests: 'danger', verdict: bundle ? 'violet' : 'plain' }, live: { tc: true, cv: bundle } });
      var over = p.over;
      over += rail('validate-amount: 0 <= cents lets zero through', 'danger', span(lt, .3, L[1]));
      over += note('Plain worktree: 31 steps', 'danger', inA(lt, L[1] + .3), -1) + note('Guarded: stop at step 12', 'mint', inA(lt, L[1] + 2.6), 1);
      over += rail('Diff · failing test · reason: a person decides', 'violet', inA(lt, L[2] + .6));
      var pk = stop ? '' : loop(WORK(p.Lk), lt, .3, L[1] + 2.4, .35, 'msg', .1);
      pk += bundle ? ride(p.Lk.cv.pts, lt, L[2] + .2, 1, 'msg') : '';
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    score: function (lt, L) {
      var SCL = G.scales(HUB[0], HUB[1]), A = G.table(PAIR[0][0], PAIR[0][1]), B = G.table(PAIR[1][0], PAIR[1][1]);
      var Lk = { as: D.Connect(A, SCL, {}), bs: D.Connect(B, SCL, {}) };
      var acc = lt >= L[1], acc2 = lt >= L[2];
      var tst = ['ok', 'ok', 'ok', 'ok', 'ok', 'bad'];
      var ents = D.Scales({ x: SCL.x, y: SCL.y, tilt: acc2 ? .6 : 0, highlight: lt < L[1] }) +
        D.Table({ x: A.x, y: A.y, rows: 6, cols: 2, status: acc ? ['ok', 'bad', 'bad', 'bad', 'bad', 'bad'] : tst, highlight: acc && !acc2 }) +
        D.Table({ x: B.x, y: B.y, rows: 6, cols: 2, status: acc2 ? tst : tst, highlight: acc2 });
      var over = above(SCL, 'Same agent, same calls', 'plain', 30) +
        name(A, acc ? 'Plain: accepted 1 of 6' : 'Plain: tests 5 of 6', acc ? 'danger' : 'plain') +
        name(B, acc2 ? 'Guarded: accepted 5 of 6' : 'Guarded: tests 5 of 6', acc2 ? 'mint' : 'plain');
      over += rail('On tests, the two runs look the same', 'ink', span(lt, .3, L[1]));
      over += note('5 tasks broke a check', 'danger', inA(lt, L[1] + .8), -1) + note('0 broke a check, 4 refused', 'mint', inA(lt, L[2] + .8), 1);
      var pk = ride(Lk.as.pts, lt, L[1] + .2, 1, 'msg') + ride(Lk.bs.pts, lt, L[2] + .2, 1, 'msg');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    host: function (lt, L) {
      var HG = G.gate(PAIR[0][0], PAIR[0][1]), CN = G.container(HUB[0], HUB[1]), GA = G.gauge(PAIR[1][0], PAIR[1][1]);
      var Lk = { hc: D.Connect(HG, CN, {}), cg: D.Connect(CN, GA, {}) };
      var ents = D.Container({ x: CN.x, y: CN.y, mat: 'blue', label: 'read-only', highlight: lt < L[1] }) +
        fade(D.Gauge({ x: GA.x, y: GA.y, value: .4, highlight: lt >= L[0] + 3 && lt < L[1] }), inA(lt, L[0] + 2.6)) +
        fade(D.Gate({ x: HG.x, y: HG.y, state: 'closed', mat: 'blue', highlight: lt >= L[1] }), inA(lt, L[1]));
      var over = above(CN, 'Container: no network, read-only image', 'mint', 34) +
        fade(name(GA, 'Limits: processes, memory', 'mint'), inA(lt, L[0] + 2.9)) +
        fade(name(HG, 'Harness limits: kept', 'mint'), inA(lt, L[1] + .3));
      over += rail('Real commands for real users: add a container', 'ink', span(lt, .3, L[1]));
      over += note('Container: stops escapes', 'plain', inA(lt, L[1] + .8), -1) + note('Harness: stops waste, test edits', 'plain', inA(lt, L[1] + 1.4), 1);
      var pk = ride(Lk.cg.pts, lt, L[0] + 2.8, .9, 'msg') + ride(Lk.hc.pts, lt, L[1] + .5, .9, 'msg');
      return { links: links(Lk, { cg: inA(lt, L[0] + 2.6), hc: inA(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var g = lt >= L[1];
      var p = cage({ guard: g, tmark: g ? 'ok' : 'bad', rows: g ? 5 : 1, hi: { verdict: true, check: g && lt < L[2] },
        names: { verdict: g ? 'Accepted: 5 of 6' : 'Accepted: 1 of 6' }, tones: { verdict: g ? 'mint' : 'danger' }, live: { fc: g, tc: g, cv: g } });
      var over = p.over;
      over += rail('Five green suites. How many do you accept?', 'violet', span(lt, .3, L[1]));
      over += rail('A copy keeps changes apart. A cage sets limits.', 'ink', span(lt, L[1] + .3, L[2]));
      over += rail('A green suite is a claim', 'sand', inA(lt, L[2] + .3));
      over += note('Accept: pass + every check', 'mint', inA(lt, L[2] + 1.6), -1) + note('A stop: send it to a person', 'violet', inA(lt, L[2] + 3.4), 1);
      var pk = g ? loop(WORK(p.Lk).concat([p.Lk.fc, p.Lk.cv]), lt, L[1] + .4, 99, .5, 'msg', .5) : loop(WORK(p.Lk), lt, .4, L[1], .5, 'msg', .4);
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
