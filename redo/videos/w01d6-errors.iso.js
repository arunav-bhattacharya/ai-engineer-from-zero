/* House 3D frames for "Read before you measure: error analysis" (w01d6-errors).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a football coach after a bad month: the coach watches the video of each goal against the team, writes why it
   happened, groups the notes and counts each group. The biggest group gets the first practice. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'What do you measure first?', easy: 'Measure what is easy', coach: 'A coach and the goal videos', read: 'Read real outputs', guess: 'Make a guess', test: 'Error analysis', cheese: 'Where the picture breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-238, -21), grader: G.form(-98, 49), bot: G.app(42, -21) };                        // you -U(10)-> a grader <-V(10)- the bot
  var E = { bot: G.app(-182, 21), dash: G.gauge(-42, 91), cust: G.person(-42, -49) };                         // bot -U(10)-> dashboard; bot -V(10)-> a customer
  var C = { vids: G.docs(-294, -21), coach: G.person(-182, 35), notes: G.ledger(-70, -21), groups: G.odds(112, 70, 3, 4, 'U') };  // videos -U(8)-> coach -V(8)-> notes -U(13)-> groups (a falling row, along U)
  var R = { log: G.ledger(-252, -14), lens: G.lens(-140, 42), notes: G.table(-28, -14, 5, 1) };              // bot logs -U(8)-> you read -V(8)-> five notes
  var Q = { notes: G.table(-196, 14, 5, 1), odds: G.odds(98, 42, 2, 4, 'U') };
  var T = { post: G.signpost(-196, 14), code: G.form(-98, -35), trace: G.ledger(-98, 63), file: G.docs(0, 14) };   // a diamond: type -V-> code check -U-> cases file; type -U-> trace -V-> cases file
  var B = { log: G.ledger(-252, -14), lens: G.lens(-154, 35) };                                              // new traces -U(7)-> read again
  var W = { src: G.docs(-252, -84), g1: G.gate(-154, -35), g2: G.gate(-56, 14), g3: G.gate(42, 63) };          // problems -U-> layer 1 -U-> layer 2 -U-> layer 3
  var M = { log: G.ledger(-238, -21), tab: G.table(-126, 35, 3, 1), test: G.form(-14, -21) };                 // read -U(8)-> group and count -V(8)-> a test

  var NOTE = ['1 · states a wrong number', '2 · states a wrong number', '3 · no failure', '4 · used the wrong document', '5 · states a wrong number'];
  var STAT = ['bad', 'bad', 'ok', 'bad', 'bad'];

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.grader, {}), b = D.Connect(A.bot, A.grader, {});
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'right', highlight: on(0) && !on(1) }) +
        D.Form({ x: A.grader.x, y: A.grader.y, title: 'grader', rows: [{ label: '?' }, { label: '?' }, { label: '?' }], highlight: on(1) && !on(2) }) +
        D.App({ x: A.bot.x, y: A.bot.y });
      var over = name(A.you, 'You', 'user') + name(A.grader, 'A new grader', 'check') + name(A.bot, 'The PayRiver assistant', 'server');
      over += rail('An eval for the assistant', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1));
      over += pill(200, -120, 'wrong numbers?', 'sand', inA(lt, L[1] + 1.4));
      over += pill(200, -88, 'tone?', 'sand', inA(lt, L[1] + 2.2));
      over += pill(200, -56, 'format?', 'sand', inA(lt, L[1] + 2.9));
      over += pill(200, 120, 'you cannot measure everything', 'danger', inA(lt, L[2] + .3), 'x');
      over += rail('So what do you measure first?', 'violet', inA(lt, L[2] + 2.4));
      var pk = ride(a.pts, lt, L[0] + 2.6, 1.2, 'write') + ride(b.pts, lt, L[1] + .3, 1.2, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    easy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(E.bot, E.dash, {}), b = D.Connect(E.bot, E.cust, {});
      var ents = D.App({ x: E.bot.x, y: E.bot.y }) + D.Gauge({ x: E.dash.x, y: E.dash.y, value: on(1) ? .9 : .2, highlight: on(1) && !on(2) }) +
        D.Person({ x: E.cust.x, y: E.cust.y, role: 'customer', face: 'left', highlight: on(2) });
      var over = name(E.bot, 'The assistant', 'server') + name(E.dash, 'The eval dashboard') + pill(E.cust.x + 96, E.cust.y + 20, 'A customer', 'plain', 1, 'user');
      over += rail('The usual reflex: measure what is easy', 'ink', inA(lt, L[0]));
      over += pill(220, -40, 'reply length', 'mint', inA(lt, L[0] + 2.4), 'check');
      over += pill(220, -8, 'valid JSON', 'mint', inA(lt, L[0] + 3.2), 'check');
      over += pill(220, 24, 'a score from 1 to 5', 'mint', inA(lt, L[0] + 4), 'check');
      over += pill(220, 72, 'the dashboard looks green', 'mint', inA(lt, L[1] + .6));
      over += chat(-10, -126, 'That fee is wrong.', 'ask', inA(lt, L[2] + .4));
      over += pill(220, 140, 'no grader checks this', 'danger', inA(lt, L[2] + 2), 'x');
      var pk = ride(a.pts, lt, L[1] + .2, 1, 'msg') + ride(b.pts, lt, L[2] + .1, 1, 'msg');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    coach: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.vids, C.coach, {}), b = D.Connect(C.coach, C.notes, {}), c = D.Connect(C.notes, C.groups, {});
      var g = on(2) ? cl((lt - L[2] - 2.4) / 1.4) : 0;
      var bars = [{ label: 'lost ball', p: Math.max(.02, .6 * g), t: g >= 1 ? '5' : '' }, { label: 'header', p: Math.max(.02, .36 * g), t: g >= 1 ? '3' : '' }, { label: 'other', p: Math.max(.02, .12 * g), t: g >= 1 ? '1' : '' }];
      var ents = D.Docs({ x: C.vids.x, y: C.vids.y, count: 9, highlight: on(0) && !on(1) }) +
        D.Person({ x: C.coach.x, y: C.coach.y, role: 'person', shirt: 'green', face: 'right', highlight: on(1) && !on(2) }) +
        fade(D.Ledger({ x: C.notes.x, y: C.notes.y, rows: 9, highlight: on(1) && !on(2) }), inA(lt, L[1] + 2)) +
        fade(D.Odds({ x: C.groups.x, y: C.groups.y, axis: 'U', gap: 4, max: 100, pct: true, bars: bars, pick: g >= 1 ? 0 : null, highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(C.vids, 'Videos of each goal', 'file') + name(C.coach, 'The coach', 'user');
      over += pill(C.notes.x, C.notes.y - 44, 'Why each goal happened', 'plain', inA(lt, L[1] + 2)) + fade(name(C.groups, 'Groups, counted'), inA(lt, L[2]));
      over += rail('A bad month: many goals against the team', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      over += pill(200, -130, 'a lost ball', 'sand', inA(lt, L[1] + 5.4));
      over += pill(200, -98, 'a missed header', 'sand', inA(lt, L[1] + 6.2));
      over += rail('The biggest group gets the first practice', 'mint', inA(lt, L[2] + 4.6));
      var mp = [['goal against = a failed output', .4], ['note = a failure note', 2.6], ['group = a failure type', 4.2], ['count = what to fix first', 5.8]];
      mp.forEach(function (m, i) { over += pill(i < 2 ? -220 : 210, (i < 2 ? 150 : -60) + 32 * (i % 2), m[0], 'violet', inA(lt, L[3] + m[1])); });
      var pk = ride(a.pts, lt, L[1] + .4, 1, 'msg') + ride(b.pts, lt, L[1] + 1.6, 1, 'write') + ride(c.pts, lt, L[2] + 1.2, 1.2, 'msg');
      return { links: a.svg + b.svg + (on(2) ? c.svg : ''), ents: ents, packets: pk, over: over };
    },

    read: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(R.log, R.lens, {}), b = D.Connect(R.lens, R.notes, {});
      var n = on(1) ? Math.min(5, Math.floor((lt - L[1]) / 1.0) + 1) : 0;
      var ents = D.Ledger({ x: R.log.x, y: R.log.y, rows: 12, highlight: on(0) && !on(1) }) + D.Lens({ x: R.lens.x, y: R.lens.y, highlight: on(1) && !on(2) }) +
        fade(D.Table({ x: R.notes.x, y: R.notes.y, rows: 5, cols: 1, status: STAT.slice(0, n).concat([undefined, undefined, undefined, undefined, undefined]).slice(0, 5), highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(R.log, 'Logs of the assistant', 'database') + name(R.lens, 'You read', 'eye') + fade(name(R.notes, 'One note on each'), inA(lt, L[1]));
      over += rail('Read at least 30 real outputs', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1));
      over += pill(-200, 150, 'each failure: one plain sentence', 'sand', inA(lt, L[0] + 3.6));
      NOTE.forEach(function (t, i) { over += pill(210, -120 + 32 * i, t, STAT[i] === 'ok' ? 'mint' : 'plain', on(1) && n > i ? inA(lt, L[1] + i * 1.0 + .2) : 0); });
      over += rail('No scores yet. Only notes.', 'violet', inA(lt, L[2] + .2));
      var pk = ride(a.pts, lt, L[0] + .6, 1.2, 'msg') + ride(b.pts, lt, L[1] + .2, 1, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var r = on(2), g = r ? cl((lt - L[2] - .3) / 1.2) : 0;
      var bars = [{ label: 'wrong number', p: Math.max(.02, .75 * g), t: g >= 1 ? '3' : '' }, { label: 'wrong doc', p: Math.max(.02, .25 * g), t: g >= 1 ? '1' : '' }];
      var hl = on(0) && !on(1) ? (lt < L[0] + 4.4 ? [0, 1, 4] : [3]) : undefined;
      var ents = D.Table({ x: Q.notes.x, y: Q.notes.y, rows: 5, cols: 1, status: STAT, hl: hl, highlight: false }) +
        fade(D.Odds({ x: Q.odds.x, y: Q.odds.y, axis: 'U', gap: 4, max: 100, pct: true, bars: bars, pick: g >= 1 ? 0 : null, highlight: r }), inA(lt, L[2]));
      var over = name(Q.notes, 'Five notes') + fade(name(Q.odds, 'Two failure types'), inA(lt, L[2]));
      over += rail('Group the notes', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      over += pill(-196, -130, '1, 2, 5: a wrong number', 'sand', inA(lt, L[0] + 1.4));
      over += pill(-196, -98, '4: the wrong document', 'sand', inA(lt, L[0] + 4.4));
      over += rail('How many types? Which one first? Pause, and make a guess.', 'violet', inA(lt, L[1] + .2) * (r ? 0 : 1));
      over += rail('Two types. Fix the wrong number first: 3 of 5 replies.', 'mint', inA(lt, L[2] + 1.6));
      return { links: '', ents: ents, packets: '', over: over };
    },

    test: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(T.post, T.code, {}), b = D.Connect(T.post, T.trace, {}), c = D.Connect(T.code, T.file, {}), d = D.Connect(T.trace, T.file, {});
      var ents = D.Signpost({ x: T.post.x, y: T.post.y, arms: [{ dir: 'V', label: 'number', on: on(1) && !on(2) }, { dir: 'U', label: 'doc', on: on(2) && !on(3) }] }) +
        fade(D.Form({ x: T.code.x, y: T.code.y, title: 'code', rows: [{ label: '"25"', mark: lt >= L[1] + 4 ? 'ok' : undefined }, {}], highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        fade(D.Ledger({ x: T.trace.x, y: T.trace.y, rows: 6, highlight: on(2) && !on(3) }), inA(lt, L[2])) +
        fade(D.Docs({ x: T.file.x, y: T.file.y, count: 3, highlight: on(3) }), inA(lt, L[3]));
      var over = pill(T.post.x - 96, T.post.y + 8, 'One failure type', 'plain', 1, 'zap');
      over += fade(pill(T.code.x - 4, T.code.y - 62, 'A code check', 'plain', 1, 'check'), inA(lt, L[1])) + fade(name(T.trace, 'Your trace: what search retrieved', 'database'), inA(lt, L[2]));
      over += fade(pill(T.file.x + 154, T.file.y + 4, 'Cases: one JSON line each, in git', 'plain', 1, 'file'), inA(lt, L[3]));
      over += rail('Error analysis tells you what to measure', 'ink', inA(lt, L[0]));
      over += pill(200, -130, 'a wrong fee: the reply must contain 25', 'mint', inA(lt, L[1] + 3));
      over += pill(200, 130, 'a wrong document: look at the search', 'sand', inA(lt, L[2] + .4));
      over += pill(200, 170, 'this failure cannot come back unseen', 'violet', inA(lt, L[3] + 4.6), 'eye');
      var pk = ride(a.pts, lt, L[1] + .4, 1, 'msg') + ride(b.pts, lt, L[2] + .2, 1, 'msg') + ride(c.pts, lt, L[3] + .4, 1, 'write') + ride(d.pts, lt, L[3] + 1.2, 1, 'write');
      return { links: (on(1) ? a.svg : '') + (on(2) ? b.svg : '') + (on(3) ? c.svg + d.svg : ''), ents: ents, packets: pk, over: over };
    },

    cheese: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var lay = on(3), early = lay ? 1 - inA(lt, L[3]) : 1;
      var a = D.Connect(B.log, B.lens, {});
      var w1 = D.Connect(W.src, W.g1, {}), w2 = D.Connect(W.g1, W.g2, {}), w3 = D.Connect(W.g2, W.g3, {});
      var ents = fade(D.Ledger({ x: B.log.x, y: B.log.y, rows: 9, highlight: on(1) && !on(2) }) + D.Lens({ x: B.lens.x, y: B.lens.y, highlight: on(1) && !on(2) }), early) +
        fade(D.Docs({ x: W.src.x, y: W.src.y, count: 3 }) + D.Gate({ x: W.g1.x, y: W.g1.y, state: 'open' }) +
          D.Gate({ x: W.g2.x, y: W.g2.y, state: 'closed', highlight: lt >= L[3] + 5 }) + D.Gate({ x: W.g3.x, y: W.g3.y, state: 'closed' }), inA(lt, L[3]));
      var over = fade(name(B.log, 'New traces', 'database') + name(B.lens, 'Read again', 'eye'), early);
      over += fade(name(W.src, 'Problems', 'file') + pill(W.g1.x + 84, W.g1.y + 6, 'layer 1: a hole', 'plain', 1) + pill(W.g2.x + 78, W.g2.y + 6, 'layer 2', 'plain', 1) + name(W.g3, 'layer 3'), inA(lt, L[3]));
      over += rail('Where does the coach picture break?', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1));
      over += pill(200, -130, 'a team: a few known mistakes', 'plain', inA(lt, L[0] + 2.2) * early);
      over += pill(200, -98, 'a model: new failures after each change', 'danger', inA(lt, L[0] + 4.4) * early, 'x');
      over += pill(200, 130, 'read until no new failure types appear', 'mint', inA(lt, L[1] + .4) * early);
      over += rail('Anthropic: “read the transcripts”', 'violet', inA(lt, L[2] + .3));
      over += pill(220, 40, 'no single eval catches everything', 'danger', inA(lt, L[3] + .4), 'x');
      over += pill(220, 72, 'several layers catch most problems', 'mint', inA(lt, L[3] + 6.4), 'check');
      var pk = (on(1) && early > 0 ? ride(a.pts, lt, L[1] + .2, 1, 'msg') + ride(a.pts, lt, L[1] + 1.4, 1, 'msg') : '');
      if (lay) pk += ride(w1.pts, lt, L[3] + 3, 1, 'poison') + ride(w2.pts, lt, L[3] + 4, .9, 'poison');
      var links = (early > 0 ? a.svg : '') + (lay ? w1.svg + w2.svg + w3.svg : '');
      return { links: links, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.log, M.tab, {}), b = D.Connect(M.tab, M.test, {});
      var ents = D.Ledger({ x: M.log.x, y: M.log.y, rows: 9, highlight: on(1) && lt < L[1] + 1.4 }) +
        D.Table({ x: M.tab.x, y: M.tab.y, rows: 3, cols: 1, status: ['bad', 'bad', 'ok'], hl: [0], highlight: on(1) && lt >= L[1] + 1.4 && lt < L[1] + 3 }) +
        D.Form({ x: M.test.x, y: M.test.y, title: 'test', rows: [{ label: 'case', mark: 'ok' }, {}], highlight: on(1) && lt >= L[1] + 3 && !on(2) });
      var over = name(M.log, 'Read', 'eye') + name(M.tab, 'Group, count', 'check') + name(M.test, 'A test', 'file');
      over += rail('What do you measure first? What you found when you read.', 'ink', inA(lt, L[0] + .3));
      over += pill(200, -110, 'read · group · count', 'mint', inA(lt, L[1] + .3));
      over += pill(200, -78, 'fix the biggest type · test it', 'mint', inA(lt, L[1] + 2.2));
      over += pill(180, 120, 'your work: one AI feature, five real inputs', 'violet', inA(lt, L[2] + .4));
      over += pill(180, 156, 'next: Open models and fine-tuning', 'sand', inA(lt, L[2] + 6));
      var pk = ride(a.pts, lt, L[1] + .4, 1, 'msg') + ride(b.pts, lt, L[1] + 2, 1, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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
