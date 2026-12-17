/* House 3D frames for "Retry without doing it twice" (w03d5-idempotent).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a callback to the busy helpline: the order number is the idempotency key. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'When does a retry cost twice?', effect: 'The payments fix', helpline: 'Back to the helpline', facts: 'Where the picture breaks', trap: 'One Activity does both',
    split: 'Two Activities and a key', policy: 'Let Temporal own the retries', night: 'A bad night', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 200 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // a step with a side effect: the model <-(U, 10)-> your code -(V, 10)-> the receiver
  var A = { model: G.model(-224, -14), app: G.app(-84, 56), rcv: G.ledger(56, -14) };
  function step(o) {
    var m = D.Connect(A.app, A.model, { heads: 'both', variant: o.cut ? 'cut' : 'solid' }), r = o.rcv ? D.Connect(A.app, A.rcv, { variant: o.cutR ? 'cut' : 'solid' }) : null;
    var ents = D.Model({ x: A.model.x, y: A.model.y, glow: true, highlight: o.hiModel }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) +
      (o.rcv ? D.Ledger({ x: A.rcv.x, y: A.rcv.y, rows: o.rows || 3, fresh: o.fresh !== false, highlight: o.hiRcv }) : '');
    var over = name(A.model, 'The model') + name(A.app, o.appName || 'Your step') + (o.rcv ? P({ x: A.rcv.x, y: A.rcv.y - 40, text: o.rcvName || 'The receiver: stored keys', icon: 'file', tone: 'plain' }) : '');
    return { m: m, r: r, links: m.svg + (r ? r.svg : ''), ents: ents, over: over };
  }
  // the helpline, as in the first video: you -(U, 12)-> the agent -(V, 10)-> the order book
  var H = { caller: G.person(-224, -14), agent: G.person(-56, 70), book: G.ledger(84, 0) };
  // the workflow: the notes -(V)-> label_note -(V)-> the model; label_note -(U)-> open_case -(V)-> the case system
  var W = { notes: G.docs(-280, 98), a1: G.app(-140, 28), model: G.model(0, -42), a2: G.app(0, 98), cases: G.ledger(112, 42) };
  function flow(o) {  // one mode: a single Activity -(U)-> the case system, which then sits where open_case sits
    var cs = o.one ? G.ledger(W.a2.x, W.a2.y) : W.cases;
    var n = D.Connect(W.notes, W.a1, {}), m = D.Connect(W.a1, W.model, { heads: 'both', variant: o.cutM ? 'cut' : 'solid' });
    var a = o.one ? null : D.Connect(W.a1, W.a2, {}), c = D.Connect(o.one ? W.a1 : W.a2, cs, { variant: o.cutC ? 'cut' : 'solid', heads: o.both ? 'both' : 'end' });
    var ents = D.Docs({ x: W.notes.x, y: W.notes.y }) + D.App({ x: W.a1.x, y: W.a1.y, mat: o.one ? 'orange' : 'blue', highlight: o.hiA1 }) + D.Model({ x: W.model.x, y: W.model.y, glow: true, highlight: o.hiModel }) +
      (o.one ? '' : D.App({ x: W.a2.x, y: W.a2.y, mat: 'green', highlight: o.hiA2 })) + D.Ledger({ x: cs.x, y: cs.y, rows: o.cases || 2, fresh: o.fresh !== false, highlight: o.hiCases });
    var over = name(W.notes, 'Dispute notes (fake)', 'file') + name(W.a1, o.one ? 'label + open case' : 'Activity: label_note') + name(W.model, 'The model') +
      (o.one ? '' : name(W.a2, 'Activity: open_case')) + (o.one ? name(cs, 'The case system', 'file') : P({ x: cs.x, y: cs.y - 44, text: 'The case system', icon: 'file', tone: 'plain' }));   // above the box: under it, the card sat on a line
    return { n: n, m: m, a: a, c: c, links: n.svg + m.svg + (a ? a.svg : '') + c.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var b = step({ hiModel: lt < L[1] });
      var over = b.over + rail('Text in, text out', 'ink', inA(lt, L[0] + .3));
      over += pill(-224, -90, 'a retry costs tokens, and nothing else', 'mint', inA(lt, f(0, .6)));
      over += rail('When can a retry cost you twice? Pause, and make a guess.', 'violet', inA(lt, f(1, .3)), 1);
      var pk = loop(b.m.pts, lt, .4, 99, 1.2, 'req') + loop(b.m.pts, lt, 1.2, 99, 1.2, 'back', true);
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    effect: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rep = lt >= L[3];
      var b = step({ rcv: true, rows: lt >= f(2, .6) ? 4 : 3, fresh: lt >= f(2, .6), hiRcv: lt >= L[2], hiApp: lt < L[1] });
      var over = b.over + pill(COL(0).x, COL(0).y, 'a card charge', 'sand', inA(lt, f(0, .45))) + pill(COL(1).x, COL(1).y, 'an email', 'sand', inA(lt, f(0, .7)));
      over += rail('A retry is safe only if a second run is harmless', 'ink', inA(lt, L[1] + .2));
      over += rail('Idempotency-Key: wf-8812:open_case', 'violet', inA(lt, L[2] + .3), 1);
      over += pill(COL(3).x, COL(3).y, 'the receiver stores the key', 'plain', inA(lt, f(2, .6)));
      over += pill(COL(5).x, COL(5).y, 'same key again: the first result', 'mint', inA(lt, f(3, .4)), 'check');
      over += pill(COL(6).x, COL(6).y, 'no second action', 'mint', inA(lt, f(3, .7)), 'check');
      var pk = ride(b.r.pts, lt, L[0] + .4, 1.2, 'write', false, 'rect') + ride(b.r.pts, lt, f(2, .3), 1.2, 'write', false, 'rect') +
        (rep ? ride(b.r.pts, lt, L[3] + .2, 1.2, 'write', false, 'rect') + ride(b.r.pts, lt, L[3] + 1.5, 1.2, 'back', true) : '');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    helpline: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, drop = lt >= f(0, .45) && lt < L[1], map = lt >= L[2];
      var ca = D.Connect(H.caller, H.agent, { heads: 'both', variant: lt < f(0, .45) ? 'solid' : drop ? 'cut' : 'solid' }), ab = D.Connect(H.agent, H.book, {});
      var ents = D.Person({ x: H.caller.x, y: H.caller.y, role: 'customer', face: 'right', hold: 'phone', highlight: drop }) + D.Person({ x: H.agent.x, y: H.agent.y, role: 'agent', face: 'left', highlight: lt >= L[1] && !map }) +
        D.Ledger({ x: H.book.x, y: H.book.y, rows: 5, fresh: false, highlight: lt >= f(1, .45) && !map });
      var over = name(H.caller, 'You', 'user') + name(H.agent, 'The agent', 'user') + name(H.book, 'Orders', 'file');
      over += rail('Back to the busy helpline', 'sand', inA(lt, L[0] + .2) * (map ? 0 : 1));
      over += say(-250, -96, lt < L[1] ? 'Cancel order 17, please.' : 'Order 17 again. Did it cancel?', 'person', 'bl', inA(lt, L[0] + .4), 190);
      over += pill(-140, 140, 'the line drops', 'danger', inA(lt, f(0, .45)) * (lt < L[1] ? 1 : 0));
      over += say(60, -80, 'Order 17: already done.', 'bot', 'bl', inA(lt, f(1, .55)), 190);
      over += rail('Map it', 'violet', inA(lt, L[2] + .1));
      over += pill(COL(2).x, COL(2).y + 10, 'order number = idempotency key', 'violet', inA(lt, f(2, .2)));
      over += pill(COL(3).x, COL(3).y + 10, 'the agent = the receiver', 'violet', inA(lt, f(2, .5)));
      over += pill(COL(4).x, COL(4).y + 10, 'the second call = the retry', 'violet', inA(lt, f(2, .8)));
      var pk = (lt < f(0, .45) ? ride(ca.pts, lt, L[0] + .5, 1.3, 'msg', false, 'rect') : '') + (lt >= L[1] ? ride(ca.pts, lt, L[1] + .2, 1.3, 'msg', false, 'rect') + ride(ab.pts, lt, f(1, .35), 1, 'ping') : '');
      return { links: ca.svg + ab.svg, ents: ents, packets: pk, over: over };
    },

    facts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var b = step({ rcv: k >= 1, rcvName: 'Stored reply', rows: 3, fresh: k === 1, hiRcv: k === 1, cut: k === 2, hiModel: k === 0 || k === 2, hiApp: k === 3 });
      var over = b.over + rail('The picture breaks: a model answers differently', 'sand', inA(lt, L[0] + .2) * (k ? 0 : 1));
      over += say(-110, -110, 'Try 1: "duplicate charge"', 'bot', 'bl', inA(lt, f(0, .35)) * (k > 1 ? 0 : 1), 200);
      over += say(-110, -66, 'Try 2: a different answer', 'bot', 'bl', inA(lt, f(0, .65)) * (k > 1 ? 0 : 1), 200);
      over += pill(COL(1).x, COL(1).y, 'store the accepted reply', 'mint', inA(lt, L[1] + .3) * (k > 1 ? 0 : 1), 'check');
      over += pill(COL(2).x, COL(2).y, 'never generate it again', 'mint', inA(lt, f(1, .6)) * (k > 1 ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'a timeout is not a failure', 'danger', inA(lt, L[2] + .2) * (k === 2 ? 1 : 0));
      over += pill(COL(2).x, COL(2).y, 'the model can finish anyway', 'sand', inA(lt, f(2, .35)) * (k === 2 ? 1 : 0));
      over += pill(COL(3).x, COL(3).y, 'you still get the bill', 'danger', inA(lt, f(2, .7)) * (k === 2 ? 1 : 0));
      over += pill(COL(1).x, COL(1).y, 'key = workflow id + step', 'mint', inA(lt, L[3] + .3) * (k === 3 ? 1 : 0));
      over += pill(COL(2).x, COL(2).y, 'wf-8812:open_case', 'plain', inA(lt, f(3, .3)) * (k === 3 ? 1 : 0));
      over += rail('The key belongs on your own side effect', 'violet', inA(lt, f(3, .6)) * (k === 3 ? 1 : 0), 1);
      var pk = k === 0 ? ride(b.m.pts, lt, f(0, .2), 1, 'back', true) + ride(b.m.pts, lt, f(0, .5), 1, 'back', true) :
        k === 1 ? ride(b.r.pts, lt, L[1] + .6, 1.2, 'write', false, 'rect') : k === 2 ? ride(b.m.pts, lt, L[2] + .2, 1.4, 'req') : loop(b.r.pts, lt, L[3] + .5, 99, 1.4, 'write', false, 'rect');
      return { links: b.links, ents: b.ents, packets: pk, over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, to = lt >= L[2];
      var w = flow({ one: true, cutC: to && lt < f(2, .45), hiA1: lt >= L[1], hiModel: to && lt >= f(2, .45), cases: 2 });
      var over = w.over + rail('A nightly workflow', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += rail('Temporal saves each result, and retries a failed Activity', 'ink', inA(lt, L[1] + .3) * (to ? 0 : 1));
      over += pill(COL(1).x, COL(1).y, 'the case call times out', 'danger', inA(lt, L[2] + .2));
      over += pill(COL(2).x, COL(2).y, 'Temporal retries the whole step', 'sand', inA(lt, f(2, .3)));
      over += pill(COL(3).x, COL(3).y, 'the model runs again', 'danger', inA(lt, f(2, .5)));
      over += pill(COL(4).x, COL(4).y, 'another bill', 'danger', inA(lt, f(2, .7)));
      over += pill(COL(5).x, COL(5).y, 'maybe a different label', 'sand', inA(lt, f(2, .85)));
      var pk = ride(w.n.pts, lt, L[0] + .8, 1.1, 'msg', false, 'rect') + ride(w.m.pts, lt, f(0, .5), 1, 'req') + ride(w.m.pts, lt, f(0, .5) + 1, 1, 'back', true) + ride(w.c.pts, lt, f(0, .8), 1.2, 'write', false, 'rect') +
        (to ? ride(w.c.pts, lt, L[2] + .1, 1, 'write', false, 'rect') + ride(w.m.pts, lt, f(2, .45), 1, 'heavy') + ride(w.m.pts, lt, f(2, .45) + 1, 1, 'back', true) : loop(w.m.pts, lt, L[1] + .3, L[2] - .3, 1.2, 'req'));
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var w = flow({ hiA1: lt < L[1], hiA2: lt >= L[1], cases: 2 });
      var over = w.over + rail('Split it: two Activities', 'ink', inA(lt, L[0] + .2));
      over += pill(-210, -56, 'no side effect: safe to retry', 'mint', inA(lt, f(0, .5)), 'check');
      over += pill(COL(4).x, COL(4).y + 20, 'the one step with a side effect', 'sand', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y + 20, 'each result recorded once', 'plain', inA(lt, f(1, .6)));
      over += rail('key = workflow id + step name', 'violet', inA(lt, L[2] + .3), 1);
      over += pill(COL(1).x, COL(1).y - 10, 'wf-8812:open_case', 'violet', inA(lt, f(2, .55)));
      var pk = loop(w.m.pts, lt, .5, L[1], 1.2, 'req') + loop(w.a.pts, lt, L[1] + .2, 99, 1.4, 'msg', false, 'rect') + loop(w.c.pts, lt, L[1] + .9, 99, 1.4, 'write', false, 'rect');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    policy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var w = flow({ hiA1: k < 2, hiModel: k >= 2, cases: 2 });
      var over = w.over + rail('Inside label_note: max_retries=0', 'ink', inA(lt, L[0] + .2) * (k ? 0 : 1));
      over += pill(-210, -56, 'Temporal owns the retries', 'mint', inA(lt, f(0, .6)), 'check');
      over += rail('Never recovers: mark it non-retryable', 'ink', inA(lt, L[1] + .2) * (k === 1 ? 1 : 0));
      ['400', '401', '403', 'spend-cap 429'].forEach(function (t, i) { over += pill(COL(i).x, COL(i).y, t + ': non-retryable', 'danger', inA(lt, f(1, .3 + .15 * i)) * (k === 1 ? 1 : 0)); });
      over += rail('The default policy retries with no limit', 'sand', inA(lt, L[2] + .2));
      over += pill(COL(1).x, COL(1).y, 'a spend-cap 429 inside it', 'danger', inA(lt, L[3] + .2));
      over += pill(COL(2).x, COL(2).y, 'retries until next month', 'danger', inA(lt, f(3, .5)));
      var pk = k >= 2 ? loop(w.m.pts, lt, L[2] + .2, 99, .9, 'poison', true, 'rect') : loop(w.m.pts, lt, .4, 99, 1.2, 'req');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    night: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, made = lt >= f(1, .2), retry = lt >= L[2];
      var w = flow({ cutC: lt >= L[1] && lt < L[2], both: retry, cases: made ? 3 : 2, fresh: made, hiA1: lt < L[1], hiA2: lt >= L[1] && lt < L[3], hiCases: lt >= L[3] });
      var over = w.over;
      over += pill(COL(3).x, COL(3).y, 'label_note: attempt 1 ok', 'mint', inA(lt, f(0, .6)));
      over += pill(COL(4).x, COL(4).y, 'open_case: attempt 1 timeout', 'danger', inA(lt, L[1] + .3));
      over += pill(COL(5).x, COL(5).y, 'open_case: attempt 2, same key', 'mint', inA(lt, L[2] + .3));
      over += pill(COL(6).x, COL(6).y, 'returns case C-1042', 'mint', inA(lt, f(2, .6)), 'check');
      over += pill(COL(1).x, COL(1).y - 10, '(the case was created anyway)', 'sand', inA(lt, f(1, .25)));
      over += rail('How many cases do you get? Make a guess.', 'violet', inA(lt, f(1, .55)) * (retry ? 0 : 1), 1);
      over += rail('One label. One case. One model bill.', 'mint', inA(lt, L[3] + .2));
      var pk = ride(w.m.pts, lt, L[0] + .4, 1, 'req') + ride(w.m.pts, lt, L[0] + 1.4, 1, 'back', true) + ride(w.a.pts, lt, f(0, .7), 1.1, 'msg', false, 'rect') +
        ride(w.c.pts, lt, L[1] + .1, 1.2, 'write', false, 'rect') + (retry ? ride(w.c.pts, lt, L[2] + .2, 1.2, 'write', false, 'rect') + ride(w.c.pts, lt, L[2] + 1.5, 1.2, 'back', true) : '');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var w = flow({ hiModel: lt < L[1], hiA2: lt >= L[1], cases: 3, fresh: false });
      var over = w.over + rail('Retry the model call freely', 'mint', inA(lt, L[0] + .2));
      over += rail('Give every side effect a key, so it happens once', 'violet', inA(lt, L[1] + .2), 1);
      var pk = loop(w.m.pts, lt, .4, 99, 1.1, 'req') + (lt >= L[1] ? loop(w.c.pts, lt, L[1] + .3, 99, 1.3, 'write', false, 'rect') : '');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
