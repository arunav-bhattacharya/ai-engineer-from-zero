/* House 3D frames for "Why stream: time to first token" (w03d3-why).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', blocking: 'The call you know', stream: 'Now stream it', name: 'Time to first token', fax: 'A fax and a phone call', thinking: 'Models that think', when: 'When to stream', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function trickle(pts, lt, t0, t1, gap) {  // reply pieces, one after another, while the model writes
    var s = ''; for (var k = 0; t0 + k * gap < t1; k++) s += ride(pts, lt, t0 + k * gap, 0.9, 'back', true); return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  function say(x, y, text, tone, tail, a, max) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail, max: max || 210 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }
  function clock(lt, t0, t1, secs) { return (secs * cl((lt - t0) / (t1 - t0))).toFixed(1) + ' s'; }  // a story clock: secs of story time over [t0, t1]
  var ANSWER = ['An idempotency key', 'An idempotency key lets a server', 'An idempotency key lets a server ignore repeats of the same request.'];
  function words(f) { return ANSWER[f < .34 ? 0 : f < .67 ? 1 : 2]; }

  // layouts (top-face centres on grid nodes)
  var A = { sam: G.person(-280, -14), app: G.app(-112, 70), model: G.model(84, -28), glass: G.hourglass(-252, 112) };
  var C = { app1: G.app(-224, 0), model1: G.model(-56, -84), glass: G.hourglass(-308, 84), app2: G.app(56, 84), model2: G.model(224, 0) };  // two lanes: blocking (left), streaming (right)
  var F = { sender: G.person(-280, -14), page: G.docs(-112, 70), caller: G.person(112, -42), listener: G.person(280, 42) };
  var SAM = [-226, -112], BOT = [214, -128];

  function chat(lt, o) {
    var sa = D.Connect(A.sam, A.app, { variant: o.sa ? 'solid' : 'dashed' }), am = D.Connect(A.app, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' });
    var ents = D.Person({ x: A.sam.x, y: A.sam.y, role: 'customer', face: 'right', highlight: o.hiSam }) + (o.glass ? D.Hourglass({ x: A.glass.x, y: A.glass.y, highlight: o.hiGlass }) : '') +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.sam, 'Sam', 'user') + name(A.app, 'Your code', 'server') + name(A.model, 'The model', 'zap') + (o.glass ? name(A.glass, 'Waiting', 'clock') : '');
    return { sa: sa, am: am, links: sa.svg + am.svg, ents: ents, over: over };
  }
  function lanes(lt, o) {
    var b = D.Connect(C.app1, C.model1, { heads: 'both' }), s = D.Connect(C.app2, C.model2, { heads: 'both' });
    var ents = D.Hourglass({ x: C.glass.x, y: C.glass.y, highlight: o.waiting }) + D.App({ x: C.app1.x, y: C.app1.y }) + D.Model({ x: C.model1.x, y: C.model1.y, glow: o.busy }) +
      D.App({ x: C.app2.x, y: C.app2.y }) + D.Model({ x: C.model2.x, y: C.model2.y, glow: o.busy });
    var over = name(C.app1, 'Blocking call', 'server') + name(C.app2, 'Streaming call', 'server') + name(C.model1, 'Model', 'zap') + name(C.model2, 'Model', 'zap');
    return { b: b, s: s, links: b.svg + s.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var done = lt >= L[0] + 3.2;
      var c = chat(lt, { sa: true, am: true, glass: !done, hiGlass: !done && lt > L[0] + .6, hiModel: done });
      var over = c.over;
      over += say(SAM[0], SAM[1], 'How do idempotency keys work?', 'ask', 'bl', inA(lt, L[0] + .1));
      over += pill(-28, -64, 'blank screen: ' + clock(lt, L[0] + .6, L[0] + 3.2, 8), 'danger', inA(lt, L[0] + .6) * (done ? 0 : 1));
      over += say(BOT[0], BOT[1], ANSWER[2], 'bot', 'bl', inA(lt, L[0] + 3.2), 230);
      over += rail('Who is slow: the model, or your code?', 'ink', inA(lt, L[1]));
      var pk = ride(c.sa.pts, lt, L[0] + .1, .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + .7, .9, 'req') + ride(c.am.pts, lt, L[0] + 2.4, .9, 'heavy', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    blocking: function (lt, L) {
      var land = L[3] - .2, done = lt >= land;
      var c = chat(lt, { sa: false, am: true, glass: true, hiGlass: during(lt, L, 2, 3), hiModel: during(lt, L, 1, 2), hiApp: lt < L[1] });
      var over = c.over;
      over += say(SAM[0], SAM[1], 'How do idempotency keys work?', 'ask', 'bl', 1);
      over += pill(-28, -64, (done ? 'blank screen for ' : 'blank screen: ') + clock(lt, L[0] + .3, land, 8), 'danger', inA(lt, L[0] + .3));
      over += pill(250, 40, 'the first words exist after 1 s', 'mint', inA(lt, L[1] + .6));
      over += pill(250, 72, 'your code waits for the last word', 'sand', inA(lt, L[2]));
      over += say(BOT[0], BOT[1], ANSWER[2], 'bot', 'bl', inA(lt, land), 230);
      over += rail('It only looks frozen.', 'ink', inA(lt, L[3] + 1.4));
      var pk = ride(c.am.pts, lt, L[0] + .2, .9, 'req') + ride(c.am.pts, lt, land - 1.0, 1.0, 'heavy', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    stream: function (lt, L) {
      var t0 = L[1], t1 = L[3] - .1, f = cl((lt - t0) / (t1 - t0));
      var c = lanes(lt, { waiting: lt >= t0 && lt < t1, busy: lt >= t0 && lt < t1 });
      var over = c.over;
      over += rail('the same request, two ways', 'ink', inA(lt, L[0]));
      over += say(-170, -130, f >= 1 ? ANSWER[2] : '...', 'bot', 'bl', inA(lt, t0), 260);
      over += say(140, -64, words(f), 'bot', 'bl', inA(lt, L[2]), 190);
      over += pill(290, 92, 'first words: about 1 s', 'mint', inA(lt, L[2]));
      over += pill(-224, 140, 'first words: at the end', 'danger', inA(lt, L[2] + .6));
      over += pill(0, 196, 'both finish at about 8 s', 'violet', inA(lt, L[3]));
      var pk = ride(c.b.pts, lt, L[0] + .3, .9, 'req') + ride(c.s.pts, lt, L[0] + .3, .9, 'req') + ride(c.b.pts, lt, t1 - .9, .9, 'heavy', true, 'rect') + trickle(c.s.pts, lt, t0, t1, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var c = lanes(lt, { waiting: false, busy: false });
      var over = c.over;
      over += rail('cheaper? faster?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('same tokens · same bill · same total time', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += rail('TTFT: time to first token', 'violet', inA(lt, L[2]));
      over += pill(-224, 140, 'TTFT: about 8 s', 'danger', inA(lt, L[3]));
      over += pill(290, 92, 'TTFT: about 1 s', 'mint', inA(lt, L[3] + .8));
      var pk = loop(c.b.pts, lt, L[0], 99, 1.8, 'heavy', true, 'rect') + loop(c.s.pts, lt, L[0], 99, .8, 'back', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    fax: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, page = lt >= L[3] - .2;
      var a = D.Connect(F.sender, F.page, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(F.caller, F.listener, { heads: 'both', variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: F.sender.x, y: F.sender.y, role: 'person', face: 'right', highlight: during(lt, L, 1, 2) }) + fade(D.Docs({ x: F.page.x, y: F.page.y, highlight: page }), page ? 1 : .3) +
        D.Person({ x: F.caller.x, y: F.caller.y, role: 'agent', face: 'right', highlight: during(lt, L, 2, 3) }) + D.Person({ x: F.listener.x, y: F.listener.y, role: 'customer', face: 'left' });
      var over = name(F.sender, 'Fax', 'file') + fade(name(F.page, 'The page', 'file'), page ? 1 : .3) + name(F.caller, 'Phone call', 'user') + name(F.listener, 'You', 'user');
      over += rail('a fax and a phone call', 'sand', inA(lt, L[0]));
      over += pill(-196, -96, 'blocking: the page at the end', 'violet', inA(lt, L[1]));
      over += say(196, -140, lt < L[2] + 1.2 ? 'So, the key...' : 'So, the key lets a server ignore repeats.', 'bot', 'bl', inA(lt, L[2]), 210);
      over += pill(196, 140, 'streaming: words at once', 'violet', inA(lt, L[2] + .4));
      over += rail('the same time to say it all', 'mint', inA(lt, L[3]), 196);
      var pk = loop(a.pts, lt, L[3] - .2, 99, 1.4, 'heavy', false, 'rect') + loop(b.pts, lt, L[2] + .2, 99, .9, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    thinking: function (lt, L) {
      var silent = lt < L[2] + 1.4;
      var c = chat(lt, { sa: false, am: true, glass: false, hiModel: lt >= L[1] });
      var over = c.over;
      over += rail('models that think', 'ink', inA(lt, L[0]));
      over += pill(250, 40, 'hidden thinking: no words yet', 'sand', inA(lt, L[1]));
      over += pill(250, 72, 'TTFT goes up', 'danger', inA(lt, L[1] + 1.2));
      over += say(BOT[0], BOT[1], silent ? '...' : ANSWER[2], 'bot', 'bl', inA(lt, L[2]), 230);
      var pk = ride(c.am.pts, lt, L[0] + .3, .9, 'req') + trickle(c.am.pts, lt, L[2] + 1.4, 99, .45);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    when: function (lt, L) {
      var c = chat(lt, { sa: true, am: true, glass: false, hiSam: during(lt, L, 0, 1), hiModel: during(lt, L, 1, 3) });
      var over = c.over;
      over += rail('when to stream', 'ink', inA(lt, L[0]));
      over += pill(250, -110, '1 · a person watches the reply', 'mint', inA(lt, L[0] + .4));
      over += pill(250, -78, '2 · a long output: timeouts', 'mint', inA(lt, L[1]));
      over += pill(250, 40, '3 · a huge request: past 10 minutes', 'mint', inA(lt, L[2]));
      over += pill(250, 72, 'a batch job: blocking is simpler', 'sand', inA(lt, L[3]));
      over += pill(-28, -64, 'log: TTFT and total time', 'violet', inA(lt, L[4]));
      var pk = trickle(c.am.pts, lt, L[0] + .3, 99, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = lanes(lt, { waiting: false, busy: true });
      var over = c.over;
      over += rail('Who was slow? Your code waited for the last word.', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += pill(290, 92, 'the wait for the first word: cut', 'mint', inA(lt, L[1]));
      over += pill(-224, 140, 'total time and bill: the same', 'sand', inA(lt, L[2]));
      over += rail('next: what travels down the wire', 'sand', inA(lt, L[3]));
      var pk = loop(c.b.pts, lt, L[0], 99, 1.8, 'heavy', true, 'rect') + trickle(c.s.pts, lt, L[0], 99, .5);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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
    var big = document.getElementById('big');
    big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
