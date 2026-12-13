/* House 3D frames for "A clock on each handover, and a plan you can replay" (w09d14-replay).
   draw(t) renders the frame at time t from window.TL alone. The viewBox is centred on (0, 0), the middle of the frame.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), and every link comes from Connect along U or V.
   Two layouts, each symmetrical about the centre line x = 0 (the same as in w09d14-check):
   - The run floor (ask, stall, obvious, clock, clean, moral): propose on the centre line; find and balance (left)
     mirror the payment requests and notify (right); the checker gate at the left end mirrors the user at the right
     end. A lone clock (the stopwatch, or the hourglass for one limit on the whole run) stands on the centre line below.
   - The chevron (sector, save, recheck): three objects, the middle one on the centre line, the outer two a mirror
     pair 4 cells along U and V from it.
   Notes sit in two columns at x = -210 and x = 210, or in one centred column. Every link that a packet rides is built on
   every frame and faded, so its points always exist. */
(function () {
  var BEAT = { ask: 'The question', stall: 'A bad day for balance', obvious: 'One limit for the whole run', sector: 'A sector handover',
    clock: 'A clock on each handover', clean: 'A clean stop', save: 'Save the plan', recheck: 'Check it again', moral: 'The moral' };
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -225, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function name(o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  var COLX = 210, ROWS = [-150, 144];   // row 0 above the drawing, row 1 below it
  function note(text, tone, a, side, r) { return fade(P({ x: side * COLX, y: ROWS[r || 0], text: text, tone: tone }), a); }
  function mid(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? 178 : y, text: text, tone: tone }), a); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -182, text: text, tone: tone }), a); }
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var cyl = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };

  // the run floor: propose on the centre line, two mirror pairs, and the two ends
  var F = { gate: G.gate(-224, -14), find: G.person(-112, -70), bal: cyl(-112, 42), prop: G.tool(0, -14),
    reqs: G.ledger(112, -70), note: G.person(112, 42), user: G.person(224, -14), inp: G.form(-224, -14) };
  function floorLinks(o) {
    o = o || {}; var v = o.v || {}, src = o.inputs ? F.inp : F.gate;
    var c = function (a, b, id) { return D.Connect(a, b, { variant: v[id] || 'solid' }); };
    return { gf: c(src, F.find, 'gf'), gb: c(src, F.bal, 'gb'), fp: c(F.find, F.prop, 'fp'), bp: c(F.bal, F.prop, 'bp'),
      pr: c(F.prop, F.reqs, 'pr'), pn: c(F.prop, F.note, 'pn'), nu: c(F.note, F.user, 'nu') };
  }
  // hi: lit objects; dim: grey objects; tone/text: name pills; rows: payment requests in the ledger
  function floorEnts(o) {
    var hi = o.hi || {}, dim = o.dim || {};
    var first = o.inputs ? D.Form({ x: F.inp.x, y: F.inp.y, title: 'inputs', rows: [{ label: 'user' }, { label: 'payee' }], highlight: hi.inp })
      : D.Gate({ x: F.gate.x, y: F.gate.y, state: o.gate || 'open', mat: o.gateMat || 'orange', highlight: hi.gate });
    return first +
      D.Person({ x: F.find.x, y: F.find.y, role: 'bot', face: 'right', highlight: hi.find, dim: dim.find }) +
      D.Ledger({ x: F.reqs.x, y: F.reqs.y, rows: o.rows || 0, highlight: hi.reqs, dim: dim.reqs }) +
      D.Tool({ x: F.prop.x, y: F.prop.y, highlight: hi.prop, dim: dim.prop }) +
      D.Cylinder({ x: F.bal.x, y: F.bal.y, rx: 34, h: 30, icon: 'database', highlight: hi.bal, dim: dim.bal }) +
      D.Person({ x: F.note.x, y: F.note.y, role: 'bot', face: 'left', highlight: hi.note, dim: dim.note }) +
      D.Person({ x: F.user.x, y: F.user.y, role: 'customer', face: 'left', highlight: hi.user, dim: dim.user });
  }
  function floorNames(o) {
    var t = o.text || {}, tn = o.tone || {};
    var s = o.inputs ? name(F.inp, t.inp || 'Plan inputs', tn.inp) : name(F.gate, t.gate || 'Runner', tn.gate);
    s += above(F.find, t.find || 'find', tn.find, 30) + above(F.reqs, t.reqs || 'Payment requests', tn.reqs, 30) +
      name(F.prop, t.prop || 'propose', tn.prop) + name(F.bal, t.bal || 'balance', tn.bal) + name(F.note, t.note || 'notify', tn.note) +
      name(F.user, t.user || 'User', tn.user);
    return s;
  }
  // the chevron: a mirror pair at (-112, 28) and (112, 28), and the middle object at (0, -28)
  var CH = { l: { x: -112, y: 14 }, m: { x: 0, y: -42 }, r: { x: 112, y: 14 } };


  var CLK = { x: 0, y: 70 };   // the lone clock, on the centre line below propose
  // a packet that rides to the end of a link and waits there (a handover with no answer)
  function hold(pts, lt, t0, dur, kind, until) {
    if (lt < t0 || (until != null && lt >= until)) return '';
    var p = G.pathAt(pts, .9 * ease((lt - t0) / dur)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var PASSED = { gateMat: 'blue', gate: 'open' };
  function fl(o) { return Object.assign({}, PASSED, o); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({});
      var ents = floorEnts(fl({ hi: { gate: lt < f(0, .4), bal: lt >= f(0, .8) } }));
      var over = floorNames({ text: { gate: 'Checker: passed' }, tone: { gate: 'mint' } });
      over += fade(Say({ x: 290, y: -64, text: 'Still loading...', from: 'person', tail: 'bl', max: 200 }), inA(lt, f(1, .55)));
      over += note('No error', 'sand', inA(lt, f(1, .05)), -1) + note('No answer', 'sand', inA(lt, f(1, .3)), 1);
      over += note('Where is it stuck?', 'violet', inA(lt, f(2, .2)), -1, 1) + note('What must the code do?', 'violet', inA(lt, f(2, .45)), 1, 1);
      over += mid('Make a guess', 'sand', inA(lt, f(2, .75)));
      var pk = ride(Lk.gf.pts, lt, f(0, .35), .8, 'mine') + ride(Lk.fp.pts, lt, f(0, .6), .7, 'back') + hold(Lk.gb.pts, lt, f(0, .6), .8, 'mine');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    stall: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({});
      var ents = floorEnts(fl({ hi: { bal: lt < L[1] || lt >= f(1, .6), find: lt >= L[1] && lt < f(1, .6), user: lt >= L[2] && lt < L[3] } }));
      var over = floorNames({ text: { gate: 'Checker: passed', bal: lt >= L[2] ? 'balance: no answer' : 'balance' }, tone: { gate: 'mint', bal: lt >= L[2] ? 'danger' : null } });
      over += fade(Say({ x: 290, y: -64, text: 'Still loading...', from: 'person', tail: 'bl', max: 200 }), inA(lt, f(2, .5)));
      over += note('find: answered', 'mint', inA(lt, f(1, .3)), -1) + note('balance: waits with no end', 'danger', inA(lt, f(2, .1)), 1);
      over += note('The user: a spinner', 'sand', inA(lt, f(2, .6)), -1, 1) + note('Logs: nothing failed', 'danger', inA(lt, f(3, .3)), 1, 1);
      var pk = ride(Lk.gf.pts, lt, L[1] + .1, .8, 'mine') + ride(Lk.fp.pts, lt, L[1] + .9, .7, 'back') + hold(Lk.gb.pts, lt, f(1, .6), .9, 'mine');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    obvious: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({});
      var q = lt >= f(2, .2), HG = G.hourglass(CLK.x, CLK.y);
      var ents = floorEnts(fl({ hi: { find: q, bal: q, prop: q, note: q } })) +
        fade(D.Hourglass({ x: HG.x, y: HG.y, highlight: lt >= L[1] && lt < L[2] }), inA(lt, f(0, .3)));
      var w = function (t) { return q ? t + '?' : t; };
      var over = floorNames({ text: { gate: 'Checker: passed', find: w('find'), bal: w('balance'), prop: w('propose'), note: w('notify') },
        tone: { gate: 'mint', find: q ? 'sand' : null, bal: q ? 'sand' : null, prop: q ? 'sand' : null, note: q ? 'sand' : null } });
      over += fade(name(HG, '60 s for the whole run', 'sand'), inA(lt, f(0, .45)));
      over += note('One limit for the run', 'plain', inA(lt, f(0, .3)), -1);
      over += note('Error: the run was too slow', 'danger', inA(lt, f(1, .6)), 1);
      over += note('Which worker stalled?', 'sand', inA(lt, f(2, .3)), -1, 1);
      over += note('An hour in the logs', 'danger', inA(lt, f(3, .4)), 1, 1);
      var pk = hold(Lk.gb.pts, lt, 0, .8, 'mine', L[1] + .4);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    sector: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var A = G.person(CH.l.x, CH.l.y), B = G.person(CH.m.x, CH.m.y), C = G.person(CH.r.x, CH.r.y);
      var lost = lt >= L[1];
      var Lk = { ab: D.Connect(A, B, {}), bc: D.Connect(B, C, { variant: lost ? 'dashed' : 'solid' }) };
      var ents = D.Person({ x: A.x, y: A.y, role: 'agent', face: 'right', highlight: lt < f(0, .5) }) +
        D.Person({ x: B.x, y: B.y, role: 'agent', face: 'right', highlight: lt >= f(0, .5) && lt < L[2] }) +
        D.Person({ x: C.x, y: C.y, role: 'agent', face: 'left', dim: lost, highlight: lt >= L[2] });
      var over = name(A, 'Sector A') + above(B, lost ? 'Sector B: knows who went quiet' : 'Sector B', lost ? 'mint' : 'plain', 44) +
        name(C, lost ? 'Sector C: no answer' : 'Sector C', lost ? 'danger' : 'plain');
      over += note('Each sector hands on the flight', 'plain', inA(lt, f(0, .3)), -1);
      over += note('No answer: a fixed procedure', 'sand', inA(lt, f(1, .45)), 1);
      over += note('Sector handover = step handover', 'violet', inA(lt, f(2, .25)), -1, 1);
      over += note('Inputs in, then wait for the worker', 'violet', inA(lt, f(2, .6)), 1, 1);
      over += rail('Each handover gets its own clock', 'mint', inA(lt, f(3, .55)));
      var pk = ride(Lk.ab.pts, lt, f(0, .3), 1, 'msg') + hold(Lk.bc.pts, lt, f(0, .75), 1, 'msg');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    clock: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var cut = lt >= f(2, .4), SW = G.stopwatch(CLK.x, CLK.y);
      var Lk = floorLinks({ v: { gb: cut ? 'cut' : 'solid', fp: 'solid', bp: cut ? 'dashed' : 'solid', pr: cut ? 'dashed' : 'solid', pn: cut ? 'dashed' : 'solid', nu: cut ? 'dashed' : 'solid' } });
      var val = lt < f(1, .5) ? 0 : cut ? .999 : .999 * cl((lt - f(1, .5)) / (f(2, .4) - f(1, .5)));
      var gone = lt >= L[3];
      var ents = floorEnts(fl({ hi: { find: lt >= L[1] && lt < f(1, .5), bal: lt >= f(1, .5) && lt < L[3] }, dim: { prop: gone, reqs: gone, note: gone } })) +
        fade(D.Stopwatch({ x: SW.x, y: SW.y, value: val, highlight: lt < L[1] || (lt >= f(1, .5) && lt < f(2, .6)) }), inA(lt, f(0, .2)));
      var over = floorNames({ text: { gate: 'Checker: passed', bal: cut ? 'balance: cancelled' : 'balance', prop: gone ? 'propose: not run' : 'propose', note: gone ? 'notify: not run' : 'notify' },
        tone: { gate: 'mint', bal: cut ? 'danger' : null } });
      over += fade(name(SW, 'Limit: 0.5 s', 'mint'), inA(lt, f(0, .35)));
      over += note('One limit per handover', 'plain', inA(lt, f(0, .3)), -1);
      over += note('find: answered in time', 'mint', inA(lt, f(1, .25)), 1);
      over += note('Cancelled: handover timeout', 'danger', inA(lt, f(2, .55)), -1, 1);
      over += note('Not run: propose, notify', 'sand', inA(lt, f(3, .7)), 1, 1);
      over += rail('Error: balance stalled', 'danger', inA(lt, f(3, .25)));
      var pk = ride(Lk.gf.pts, lt, L[1] + .1, .7, 'mine') + ride(Lk.fp.pts, lt, L[1] + .8, .6, 'back') + hold(Lk.gb.pts, lt, f(1, .5), .7, 'mine', f(2, .4));
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    clean: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({ v: { gb: 'cut', bp: 'dashed', pr: 'dashed', pn: 'dashed', nu: 'dashed' } });
      var SW = G.stopwatch(CLK.x, CLK.y);
      var ents = floorEnts(fl({ hi: { bal: lt >= L[1] && lt < f(1, .5), prop: lt >= L[0] && lt < L[1], reqs: lt >= f(1, .5) && lt < L[3] }, dim: { prop: lt >= L[1], note: true, user: false } })) +
        D.Stopwatch({ x: SW.x, y: SW.y, value: .999 });
      var over = floorNames({ text: { gate: 'Checker: passed', bal: 'balance: cancelled', prop: 'propose: after balance', reqs: lt >= f(1, .5) ? 'Payment requests: none' : 'Payment requests', note: 'notify: not run' },
        tone: { gate: 'mint', bal: 'danger', reqs: lt >= f(1, .5) ? 'mint' : null } });
      over += name(SW, 'Limit: 0.5 s', 'mint');
      over += note('The order: balance, then propose', 'violet', inA(lt, f(0, .3)), -1);
      over += note('No payment request', 'mint', inA(lt, f(1, .6)), 1);
      over += rail('A clean state: nothing to undo', 'mint', inA(lt, f(2, .3)));
      over += note('GitHub Actions: 6 hours by default', 'plain', inA(lt, f(3, .3)), -1, 1);
      over += note('A chat user: seconds', 'sand', inA(lt, f(3, .7)), 1, 1);
      return { links: joined(Lk), ents: ents, packets: '', over: over };
    },
    save: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var M = G.model(CH.l.x, CH.l.y), GT = G.gate(CH.m.x, CH.m.y), DC = G.docs(CH.r.x, CH.r.y);
      var replay = lt >= L[2];
      var Lk = { mg: D.Connect(M, GT, { variant: replay ? 'off' : 'solid' }), gd: D.Connect(GT, DC, { heads: 'both' }) };
      var ents = D.Model({ x: M.x, y: M.y, mat: 'blue', highlight: lt >= L[1] && lt < f(1, .4), dim: replay }) +
        D.Gate({ x: GT.x, y: GT.y, state: 'open', mat: 'blue', highlight: lt >= f(1, .4) && lt < f(1, .8) || lt >= f(2, .6) }) +
        fade(D.Docs({ x: DC.x, y: DC.y, highlight: lt >= f(1, .8) && lt < f(2, .6) || lt >= L[3] }), inA(lt, f(1, .75)));
      var over = name(M, replay ? 'Planner model: no call' : 'Planner model', replay ? 'mint' : 'plain') + above(GT, 'Checker', 'plain', 44) +
        fade(name(DC, 'Saved plan', 'mint'), inA(lt, f(1, .8)));
      over += note('A plan is data', 'violet', inA(lt, f(0, .3)), -1);
      over += note('Saved only after it passes', 'mint', inA(lt, f(1, .6)), 1);
      over += note('Same plan, no planning cost', 'mint', inA(lt, f(3, .3)), -1, 1);
      over += note('A file a reviewer can read', 'mint', inA(lt, f(3, .75)), 1, 1);
      var pk = ride(Lk.mg.pts, lt, L[1] + .1, .9, 'msg') + ride(Lk.gd.pts, lt, f(1, .6), .9, 'write') + ride(Lk.gd.pts, lt, f(2, .3), 1, 'msg', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    recheck: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var DC = G.docs(CH.l.x, CH.l.y), GT = G.gate(CH.m.x, CH.m.y), B = cyl(CH.r.x, CH.r.y);
      var no = lt >= f(2, .2);
      var Lk = { dg: D.Connect(DC, GT, {}), gb: D.Connect(GT, B, { variant: no ? 'cut' : 'solid' }) };
      var ents = D.Docs({ x: DC.x, y: DC.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Gate({ x: GT.x, y: GT.y, state: no ? 'closed' : 'open', mat: 'blue', highlight: lt >= L[2] }) +
        D.Cylinder({ x: B.x, y: B.y, rx: 34, h: 30, icon: 'database', highlight: lt < L[1] });
      var over = name(DC, 'Saved plan: reads dollars', lt >= L[1] ? 'sand' : 'plain') + above(GT, no ? 'Checker: rejects' : 'Checker', no ? 'danger' : 'plain', 44) +
        name(B, 'balance: cents now', 'sand');
      over += note('A week later', 'plain', inA(lt, f(0, .1)), -1);
      over += note('balance returns no dollars', 'danger', inA(lt, f(0, .7)), 1);
      over += mid('Make a guess', 'sand', span(lt, f(1, .75), L[2]));
      over += note('Unbound input: dollars', 'danger', inA(lt, f(2, .35)), -1, 1);
      over += note('Workers that ran: none', 'mint', inA(lt, f(2, .7)), 1, 1);
      over += rail('Check a saved plan each time it runs', 'mint', inA(lt, f(3, .3)));
      var pk = ride(Lk.dg.pts, lt, f(1, .45), .9, 'msg') + ride(Lk.dg.pts, lt, f(2, .25), 1, 'poison', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var Lk = floorLinks({ v: { gb: 'cut', bp: 'dashed', pr: 'dashed', pn: 'dashed', nu: 'dashed' } });
      var SW = G.stopwatch(CLK.x, CLK.y);
      var ents = floorEnts(fl({ hi: { bal: lt < L[2], gate: lt >= L[2] && lt < L[3] }, dim: { prop: true, reqs: true, note: true } })) +
        D.Stopwatch({ x: SW.x, y: SW.y, value: .999, highlight: lt < L[2] });
      var over = floorNames({ text: { gate: 'Checker: every run', bal: 'balance: stalled' }, tone: { gate: lt >= L[2] ? 'mint' : 'plain', bal: 'danger' } });
      over += name(SW, 'Limit: 0.5 s', 'mint');
      over += rail('A clock on each handover', 'mint', inA(lt, f(0, .5)));
      over += note('One limit per handover', 'violet', inA(lt, f(1, .1)), -1);
      over += note('The error names the step', 'violet', inA(lt, f(1, .5)), 1);
      over += note('Saved after it passes', 'mint', inA(lt, f(2, .2)), -1, 1);
      over += note('Replayed, and checked again', 'mint', inA(lt, f(2, .6)), 1, 1);
      over += mid('Next: the frameworks tour', 'sand', inA(lt, f(3, .3)), 196);
      return { links: joined(Lk), ents: ents, packets: '', over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.end - .3); };
})();
