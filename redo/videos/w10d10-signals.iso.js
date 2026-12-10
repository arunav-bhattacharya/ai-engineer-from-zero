/* House 3D frames for "What users tell you, and what they do" (w10d10-signals).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'Few people rate', acts: 'What users do', plates: 'Plates come back',
    predict: 'Make a guess', break: 'The wrong trace', fix: 'The next message judges', guard: 'Two rules', moral: 'The moral' };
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

  // the floor: the customer, 10 cells along V the chat page (a laptop), 10 along U the FastAPI app, then the trace log
  // 8 cells along V from the app, and the dashboard (a gauge) 8 cells along -U from the log
  var F0 = { user: G.person(-336, 42), page: G.device(-196, -28), app: G.app(-56, 42), log: G.ledger(56, -14), dash: G.gauge(-56, -70) };
  // the analogy: the diner, 10 cells along V the kitchen; the comment card stands 4 cells along U from the diner
  var Pc = { diner: G.person(-308, 42), kitchen: G.box(-168, -28, 56, 40), card: G.form(-252, 70) };
  var SAY_AT = { x: -250, y: 164 }, BOT_AT = { x: -120, y: -160 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 200 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var WRONG = 'AutoPay runs on the due date. [1]', Q1 = 'when does autopay take the money', Q2 = 'when exactly does autopay take money from my account';

  // the floor; o: hi {...}, hot [...], pn {k: [text, tone]}, gauge (0 to 1), rows (log rows)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, hot = o.hot || [], pn = o.pn || {};
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var F = { up: D.Connect(F0.user, F0.page, { heads: 'both', variant: v('up') }), pa: D.Connect(F0.page, F0.app, { heads: 'both', variant: v('pa') }),
      al: D.Connect(F0.app, F0.log, { heads: 'end', variant: v('al') }), ld: D.Connect(F0.log, F0.dash, { heads: 'end', variant: v('ld') }) };
    var links = ['up', 'pa', 'al', 'ld'].map(function (k) { return F[k].svg; }).join('');
    var ents = D.Gauge({ x: F0.dash.x, y: F0.dash.y, value: o.gauge == null ? .6 : o.gauge, highlight: hi.dash }) +
      D.Device({ x: F0.page.x, y: F0.page.y, highlight: hi.page }) + D.Ledger({ x: F0.log.x, y: F0.log.y, rows: o.rows == null ? 5 : o.rows, highlight: hi.log }) +
      D.App({ x: F0.app.x, y: F0.app.y, highlight: hi.app }) + D.Person({ x: F0.user.x, y: F0.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx, dy) { var p = pn[k] || [text, tone(k)]; return name(F0[k], p[0], p[1], p[2] != null ? p[2] : dx, dy); };
    var over = nm('user', 'Customer') + nm('page', 'chat page') + nm('app', 'FastAPI app') + nm('log', 'trace log', 0, -4) +
      P({ x: F0.dash.x + 74, y: F0.dash.y - 4, text: pn.dash ? pn.dash[0] : 'dashboard', tone: pn.dash ? pn.dash[1] : tone('dash') });
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function vote(F, lt, t0, kind) { return ride(F.up.pts, lt, t0, .7, kind || 'mine') + ride(F.pa.pts, lt, t0 + .7, .7, kind || 'mine') + ride(F.al.pts, lt, t0 + 1.4, .7, kind || 'mine'); }
  function answer(F, lt, t0) { return ride(F.pa.pts, lt, t0, .7, 'back', true) + ride(F.up.pts, lt, t0 + .7, .7, 'back', true); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hot: ['up', 'pa', 'al', 'ld'], gauge: .7, hi: lt < L[1] ? { dash: lt >= L[0] + 3.0, page: lt < L[0] + 3.0 } : { user: true },
        pn: lt >= L[0] + 3.0 ? { dash: ['70% thumbs up', 'mint'] } : {} });
      var over = pill(LOW, 'is the bot good?', 'ink', span(lt, L[0] + 5.6, L[1]));
      over += pill(R(0), 'a payment that went well: silence', 'sand', inA(lt, L[1] + 1.0));
      over += pill(R(1), 'a dispute: a strong signal', 'violet', inA(lt, L[1] + 4.4));
      var pk = answer(F, lt, L[0] + .3) + vote(F, lt, L[0] + 1.0) + ride(F.ld.pts, lt, L[0] + 3.1, .7, 'mine');
      return out(F, pk, over);
    },
    pain: function (lt, L) {
      var F = floor(lt, { hot: ['al'], rows: 9, hi: lt < L[1] ? { log: true } : { user: true } });
      var over = pill(R(0), 'about 8 answers in 100 get a rating', 'danger', inA(lt, L[0] + 1.6));
      over += pill(R(1), 'raters: upset, or delighted', 'sand', inA(lt, L[0] + 5.4));
      over += pill(LOW, 'the wish: a signal from every user, with no question', 'ink', inA(lt, L[1] + 1.0));
      var pk = '';
      for (var k = 0; k < 5; k++) pk += answer(F, lt, L[0] + .4 + k * .9);
      pk += vote(F, lt, L[0] + 2.0, 'poison');
      return out(F, pk, over);
    },
    acts: function (lt, L) {
      var t1 = L[0] + 2.4, t2 = L[0] + 5.6, t3 = L[0] + 8.8;
      var F = floor(lt, { hot: lt < L[1] ? ['up'] : ['up', 'pa', 'al'], hi: lt < L[1] ? { user: true } : { log: true } });
      var act = lt < t1 ? null : lt < t2 ? ['copy', 'ask'] : lt < t3 ? ['regenerate', 'ask'] : lt < L[1] ? ['stop', 'bad'] : null;
      var over = act ? bubble(SAY_AT, act[0], act[1], 1, 120) : '';
      over += pill(R(0), 'copy: worth keeping', 'mint', inA(lt, t1 + .4));
      over += pill(R(1), 'regenerate: the first one missed', 'sand', inA(lt, t2 + .4));
      over += pill(R(2), 'stop: the wrong way', 'danger', inA(lt, t3 + .4));
      over += pill(TOP, 'implicit feedback: what users do', 'ink', inA(lt, L[1] + .4));
      over += pill(R(4), 'each click: the log, by trace id', 'violet', inA(lt, L[1] + 3.0));
      var pk = ride(F.up.pts, lt, t1 + .2, .8, 'back') + ride(F.up.pts, lt, t2 + .2, .8, 'req') + ride(F.up.pts, lt, t3 + .2, .8, 'poison');
      pk += vote(F, lt, L[1] + 2.6);
      return out(F, pk, over);
    },
    plates: function (lt, L) {
      var c = D.Connect(Pc.diner, Pc.kitchen, { heads: 'end', variant: 'solid' });
      var drift = lt >= L[2];
      var ents = D.Block({ x: Pc.kitchen.x, y: Pc.kitchen.y, a: 56, t: 40, icon: false, label: 'kitchen', highlight: lt >= L[1] && lt < L[2] }) +
        D.Form({ x: Pc.card.x, y: Pc.card.y, rows: [{}, {}, { short: true }], highlight: lt < L[1] && lt >= L[0] + 1.0 }) +
        D.Person({ x: Pc.diner.x, y: Pc.diner.y, role: 'customer', face: 'right', highlight: lt < L[1] });
      var over = name(Pc.diner, 'a diner') + name(Pc.card, lt >= L[0] + 2.4 ? 'comment card = thumbs' : 'comment card', lt >= L[0] + 2.4 ? 'mint' : 'plain') +
        name(Pc.kitchen, drift ? 'no record of the steps' : 'the kitchen', drift ? 'danger' : 'plain');
      over += pill(R(0), 'few cards: furious, or delighted', 'sand', inA(lt, L[0] + 4.6));
      over += pill(R(1), 'licked clean: a good sign', 'mint', inA(lt, L[1] + 2.0));
      over += pill(R(2), 'half eaten: a warning', 'sand', inA(lt, L[1] + 3.6));
      over += pill(R(3), 'sent back: a failure', 'danger', inA(lt, L[1] + 5.0));
      over += pill(R(5), 'a signal links to a trace', 'violet', inA(lt, L[2] + 4.6));
      var pk = ride(c.pts, lt, L[0] + 2.0, 1.0, 'mine') + ride(c.pts, lt, L[1] + 1.6, 1.0, 'back') + ride(c.pts, lt, L[1] + 3.2, 1.0, 'slow') + ride(c.pts, lt, L[1] + 4.6, 1.0, 'poison');
      return { links: c.svg, ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var F = floor(lt, { hot: ['up', 'pa'], hi: lt < L[1] ? { app: true } : { user: true } });
      var over = bubble(SAY_AT, lt < L[1] ? Q1 : Q2, 'ask', inA(lt, lt < L[1] ? L[0] + .4 : L[1] + .3), 210);
      over += bubble(BOT_AT, WRONG, 'bot', inA(lt, L[0] + 3.2), 170, 'bl');
      over += pill(R(0), 'turn 2: a wrong answer', 'danger', inA(lt, L[0] + 3.6));
      over += pill(R(1), 'turn 3: the same question, new words', 'sand', inA(lt, L[1] + 1.4));
      over += pill(LOW, 'pause and guess: which trace gets the bad mark?', 'ink', inA(lt, L[1] + 4.8));
      var pk = ride(F.up.pts, lt, L[0] + .6, .7, 'req') + ride(F.pa.pts, lt, L[0] + 1.3, .7, 'req') + answer(F, lt, L[0] + 2.2) +
        ride(F.up.pts, lt, L[1] + .5, .7, 'poison') + ride(F.pa.pts, lt, L[1] + 1.2, .7, 'poison');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var F = floor(lt, { hot: ['al'], hi: { log: true }, pn: { log: lt >= L[0] + 1.6 ? ['bad mark: turn 3', 'danger', 40] : ['trace log', 'mint'] } });
      var over = bubble(BOT_AT, WRONG, 'bot', 1, 170, 'bl') + bubble(SAY_AT, Q2, 'ask', 1, 210);
      over += pill(R(0), 'the rephrase sits in turn 3', 'sand', inA(lt, L[0] + .6));
      over += pill(R(1), 'turn 3: no judgment yet', 'sand', inA(lt, L[1] + 1.0));
      over += pill(R(2), 'turn 2 looks clean', 'danger', inA(lt, L[1] + 3.6));
      var pk = ride(F.al.pts, lt, L[0] + .8, .9, 'poison');
      return out(F, pk, over);
    },
    fix: function (lt, L) {
      var F = floor(lt, { hot: ['al'], hi: { log: lt < L[1], user: lt >= L[1] }, pn: { log: ['bad mark: turn 2', 'mint', 40] } });
      var over = bubble(BOT_AT, WRONG, 'bad', 1, 170, 'bl');
      over += lt >= L[1] ? bubble(SAY_AT, Q2, 'ask', 1, 210) : '';
      over += pill(R(0), 'the next message judges the last answer', 'mint', inA(lt, L[0] + .6));
      over += pill(R(1), 'rephrase, complaint, a person', 'sand', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'go to the earlier turn', 'sand', inA(lt, L[0] + 5.6));
      over += pill(R(4), 'shared words: 0.56, a rephrase', 'violet', inA(lt, L[1] + 4.4));
      var pk = ride(F.al.pts, lt, L[0] + .8, .9, 'mine');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { hot: ['up'], hi: lt < L[1] ? { user: true } : { log: true } });
      var over = lt < L[1] ? bubble(SAY_AT, lt < L[0] + 4.0 ? 'copy' : 'copy, to paste into a complaint', lt < L[0] + 4.0 ? 'ask' : 'bad', inA(lt, L[0] + 2.4), 170) : '';
      over += pill(R(0), 'never trust one signal alone', 'mint', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'a copy can feed a complaint', 'danger', inA(lt, L[0] + 4.4));
      over += pill(R(3), 'word overlap is crude', 'sand', inA(lt, L[1] + .6));
      over += pill(R(4), 'at scale: a small model labels', 'violet', inA(lt, L[1] + 4.2));
      var pk = ride(F.up.pts, lt, L[0] + 2.6, .8, 'back');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { hot: ['up', 'pa', 'al', 'ld'], gauge: .7, hi: lt < L[1] ? { dash: true } : { log: true } });
      var over = pill(TOP, 'is the bot good?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'the thumbs alone cannot tell', 'sand', inA(lt, L[0] + 2.6));
      over += pill(R(1), 'quiet signals, on the right trace', 'mint', inA(lt, L[1] + .4));
      over += pill(R(2), 'show which answers to read', 'mint', inA(lt, L[1] + 2.6));
      over += pill(LOW, 'Next: why feedback misleads', 'sand', inA(lt, L[2]));
      var pk = vote(F, lt, L[0] + .6) + ride(F.ld.pts, lt, L[0] + 2.7, .7, 'mine') + vote(F, lt, L[1] + .6, 'back');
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
