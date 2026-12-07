/* House 3D frames for "Sort errors by who has to act" (w03d5-sort).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', loop: 'The loop we all wrote', helpline: 'A busy helpline', groups: 'Who has to act?', twice: 'One code, two groups', sdk: 'What the SDK does', catch: 'Catch it right', moral: 'The moral' };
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
  function tries(pts, lt, t0, n, gap) {  // a request out, an error back, n times
    var s = ''; for (var k = 0; k < n; k++) s += ride(pts, lt, t0 + k * gap, .7, 'req') + ride(pts, lt, t0 + k * gap + .7, .6, 'poison', true, 'rect'); return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  function say(x, y, text, from, tail, a, max) { return fade(Say({ x: x, y: y, text: text, from: from, tail: tail, max: max || 210 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }

  // layouts (top-face centres on grid nodes)
  var A = { notes: G.docs(-280, -14), app: G.app(-112, 70), model: G.model(84, -28), glass: G.hourglass(-252, 112) };
  var H = { caller: G.person(-224, -14), line: G.person(-56, 70) };
  var SAM = [-226, -112], BOT = [214, -128];

  function job(lt, o) {
    var na = D.Connect(A.notes, A.app, { variant: o.na ? 'solid' : 'dashed' }), am = D.Connect(A.app, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' });
    var ents = D.Docs({ x: A.notes.x, y: A.notes.y, count: 2000, highlight: o.hiNotes }) + (o.glass ? D.Hourglass({ x: A.glass.x, y: A.glass.y, highlight: o.hiGlass }) : '') +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.notes, 'Dispute notes', 'file') + name(A.app, 'Your code', 'server') + name(A.model, 'Claude', 'zap') + (o.glass ? name(A.glass, 'Backoff', 'clock') : '');
    return { na: na, am: am, links: na.svg + am.svg, ents: ents, over: over };
  }
  // the three groups as a row of pills along the bottom
  function groups(lt, t, hiMid) {
    return pill(-260, 162, 'you fix the request', 'danger', inA(lt, t)) + pill(10, 162, 'you wait, then retry', hiMid ? 'mint' : 'sand', inA(lt, t + .5)) + pill(250, 162, 'a human acts', 'violet', inA(lt, t + 1)) +
      pill(-260, 190, '400 · 401 · 403 · 404', 'plain', inA(lt, t + .2)) + pill(10, 190, '429 · 5xx · 529 · timeouts', 'plain', inA(lt, t + .7)) + pill(250, 190, 'spend cap · billing', 'plain', inA(lt, t + 1.2));
  }

  var S = {
    ask: function (lt, L) {
      var c = job(lt, { na: true, am: true, hiModel: lt >= L[0] + .8 });
      var over = c.over;
      over += pill(270, -110, '400 invalid_request_error', 'danger', inA(lt, L[0] + 1.4));
      over += pill(270, -78, '529 overloaded_error', 'danger', inA(lt, L[0] + 2.4));
      over += pill(270, -46, '429', 'danger', inA(lt, L[0] + 3.4));
      over += rail('How many retries can ever work?', 'ink', inA(lt, L[1] + .6));
      var pk = ride(c.na.pts, lt, L[0], .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + .4, .8, 'req') +
        ride(c.am.pts, lt, L[0] + 1.0, .7, 'poison', true, 'rect') + ride(c.am.pts, lt, L[0] + 2.0, .7, 'poison', true, 'rect') + ride(c.am.pts, lt, L[0] + 3.0, .7, 'poison', true, 'rect') +
        tries(c.am.pts, lt, L[1] + .2, 3, 1.4);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var c = job(lt, { am: true, hiApp: lt < L[1], hiModel: lt >= L[1] });
      var over = c.over;
      over += rail('catch everything · sleep · try again', 'ink', inA(lt, L[0]));
      over += pill(270, 40, '400: 5 tries, 5 failures', 'danger', inA(lt, L[1] + .4));
      over += pill(270, 72, '429 spend cap: 5 tries, 5 failures', 'danger', inA(lt, L[2] + .4));
      over += pill(270, 104, '529: clears on try 2', 'mint', inA(lt, L[3] + .4));
      over += pill(-20, 176, '1 error in 3 was worth a retry', 'sand', inA(lt, L[3] + 1.6));
      var pk = tries(c.am.pts, lt, L[1], 5, Math.max(.9, (L[2] - L[1]) / 5)) + tries(c.am.pts, lt, L[2], 5, Math.max(.9, (L[3] - L[2]) / 5)) +
        ride(c.am.pts, lt, L[3] + .1, .7, 'req') + ride(c.am.pts, lt, L[3] + .8, .6, 'poison', true, 'rect') + ride(c.am.pts, lt, L[3] + 1.6, .7, 'req') + ride(c.am.pts, lt, L[3] + 2.3, .6, 'back', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    helpline: function (lt, L) {
      var cl1 = D.Connect(H.caller, H.line, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: H.caller.x, y: H.caller.y, role: 'customer', face: 'right', highlight: lt >= L[1] }) + D.Person({ x: H.line.x, y: H.line.y, role: 'agent', face: 'left' });
      var over = name(H.caller, 'You', 'user') + name(H.line, 'The helpline', 'user');
      var msg = lt < L[2] ? 'Beep. Beep. The line is busy.' : lt < L[3] ? 'The number you dialed does not exist.' : 'This line is suspended until next month.';
      over += rail('a busy helpline', 'sand', inA(lt, L[0]));
      over += say(BOT[0], BOT[1], msg, 'bot', 'bl', inA(lt, L[1]), 220);
      over += pill(250, 40, 'busy: call again · 529, 429', 'sand', inA(lt, L[1] + .8));
      over += pill(250, 72, 'wrong number: fix it · 400, 401, 404', 'danger', inA(lt, L[2] + .8));
      over += pill(250, 104, 'suspended: pay the bill · spend cap', 'violet', inA(lt, L[3] + .8));
      var pk = loop(cl1.pts, lt, L[1], 99, 1.1, 'msg', false, 'rect');
      return { links: cl1.svg, ents: ents, packets: pk, over: over };
    },
    groups: function (lt, L) {
      var c = job(lt, { am: lt >= L[2], hiApp: during(lt, L, 0, 2), hiModel: lt >= L[2] });
      var over = c.over;
      over += rail('Who has to act before a retry can work?', 'ink', inA(lt, L[0]));
      over += groups(lt, L[1], lt >= L[2]);
      over += pill(270, 40, 'only the middle group retries', 'mint', inA(lt, L[2] + .3));
      var pk = lt >= L[2] ? loop(c.am.pts, lt, L[2], 99, 1.1, 'req') : '';
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    twice: function (lt, L) {
      var c = job(lt, { am: true, hiModel: during(lt, L, 1, 2), hiApp: lt >= L[2] });
      var over = c.over;
      over += rail('a 429 always means wait?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('one status code, two groups', 'sand', inA(lt, L[1]));
      over += pill(250, 40, '429 rate_limit_error: wait', 'mint', inA(lt, L[0] + 1));
      over += pill(250, 72, '429 spend cap: stop', 'danger', inA(lt, L[1] + .4));
      over += pill(-40, -100, 'read error.details.error_code', 'violet', inA(lt, L[2]));
      over += pill(-20, 176, 'match the class or the type · never the message', 'ink', inA(lt, L[3]));
      var pk = ride(c.am.pts, lt, L[0] + .3, .7, 'poison', true, 'rect') + ride(c.am.pts, lt, L[1] + .2, .7, 'poison', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    sdk: function (lt, L) {
      var t0 = L[1] - .2, c = job(lt, { am: true, glass: true, hiGlass: during(lt, L, 2, 3), hiApp: lt >= L[3] });
      var over = c.over;
      over += rail('how many tries so far?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('3 tries: the first, plus 2 retries', 'mint', inA(lt, L[1]));
      over += pill(270, 40, 'try 1', 'plain', inA(lt, t0 + .1));
      over += pill(270, 72, 'retry 1 after about 0.5 s', 'sand', inA(lt, t0 + 1.6));
      over += pill(270, 104, 'retry 2 after about 1 s', 'sand', inA(lt, t0 + 3.4));
      over += pill(-40, -100, 'retry-after first · else double, up to 8 s', 'violet', inA(lt, L[2]));
      over += pill(-20, 176, 'default timeout: 10 minutes', 'danger', inA(lt, L[3]));
      var pk = ride(c.am.pts, lt, t0, .7, 'req') + ride(c.am.pts, lt, t0 + .7, .6, 'poison', true, 'rect') +
        ride(c.am.pts, lt, t0 + 1.6, .7, 'req') + ride(c.am.pts, lt, t0 + 2.3, .6, 'poison', true, 'rect') +
        ride(c.am.pts, lt, t0 + 3.4, .7, 'req') + ride(c.am.pts, lt, t0 + 4.1, .6, 'poison', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    catch: function (lt, L) {
      var c = job(lt, { am: true, hiApp: true });
      var over = c.over;
      over += pill(-40, -100, 'Anthropic(timeout=20.0, max_retries=0)', 'ink', inA(lt, L[0] + .4));
      over += pill(270, 40, 'catch OverloadedError first', 'mint', inA(lt, L[1] + .4));
      over += pill(270, 72, 'InternalServerError alone misses 529', 'danger', inA(lt, L[1] + 2.4));
      over += pill(270, 104, 'spend cap: stop, then alert', 'violet', inA(lt, L[2] + .4));
      var pk = loop(c.am.pts, lt, L[1], L[2], 1.3, 'poison', true, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = job(lt, { na: true, am: true });
      var over = c.over;
      over += rail('Three errors. One question: who has to act?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += groups(lt, L[1], lt >= L[2]);
      over += rail('Sort first. Retry only what clears with time.', 'mint', inA(lt, L[2]));
      var pk = loop(c.na.pts, lt, L[0], 99, .9, 'msg', false, 'rect') + (lt >= L[2] ? loop(c.am.pts, lt, L[2], 99, 1.1, 'req') : '');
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
