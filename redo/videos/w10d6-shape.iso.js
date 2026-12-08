/* House 3D frames for "A stream has no second status" (w10d6-shape).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', predict: 'Make a guess', stream: 'One good stream', radio: 'Live on the radio',
    late: 'A five hundred, too late', events: 'Errors as events', guard: 'Two more rules', moral: 'The moral' };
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
  function bubble(at, text, tone, a, max, tail) { return fade(Say({ x: at.x, y: at.y, text: text, tone: tone, tail: tail || 'bl', max: max || 170 }), a); }

  // the floor: the customer, 12 cells along U the FastAPI app (an input check 4 cells along when it is on), 8 along V the model,
  // and the access log 8 cells along U from the app
  var F0 = { user: G.person(-336, -42), gate: G.gate(-252, 0), app: G.app(-140, 56), model: G.model(-28, 0), log: G.ledger(-28, 112) };
  // the analogy: the commentator, 6 cells along U the microphone, 10 along V the listener at home
  var Rd = { talk: G.person(-308, -14), mic: G.mic(-224, 28), home: G.person(-84, -42) };
  var SAY_AT = { x: -262, y: -104 }, STATUS = { x: -140, y: 0 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var ASK = 'When does AutoPay run?';

  // the floor; o: gate (0 to 1), st (gate state), hi {...}, hot [...], cut {...}, pn {k: [text, tone]}, app (its name)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, hot = o.hot || [], cut = o.cut || {}, pn = o.pn || {}, ga = o.gate || 0;
    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var F = { am: D.Connect(F0.app, F0.model, { heads: 'both', variant: v('am') }), al: D.Connect(F0.app, F0.log, { heads: 'end', variant: v('al') }) };
    if (ga) { F.ug = D.Connect(F0.user, F0.gate, { heads: 'both', variant: v('ua') }); F.ga = D.Connect(F0.gate, F0.app, { heads: 'both', variant: v('ua') }); }
    else F.ua = D.Connect(F0.user, F0.app, { heads: 'both', variant: v('ua') });
    var links = Object.keys(F).map(function (k) { return F[k].svg; }).join('');
    var ents = D.Ledger({ x: F0.log.x, y: F0.log.y, rows: 3, highlight: hi.log }) + D.Model({ x: F0.model.x, y: F0.model.y, highlight: hi.model, glow: hi.model }) +
      D.App({ x: F0.app.x, y: F0.app.y, highlight: hi.app }) + (ga ? fade(D.Gate({ x: F0.gate.x, y: F0.gate.y, state: o.st || 'open', highlight: hi.gate }), ga) : '') +
      D.Person({ x: F0.user.x, y: F0.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return name(F0[k], p[0], p[1], dx); };
    var over = nm('user', 'Customer') + nm('app', o.app || 'FastAPI app') + nm('log', 'access log') +
      P({ x: F0.model.x, y: F0.model.y - 48, text: pn.model ? pn.model[0] : 'the model', tone: pn.model ? pn.model[1] : tone('model') });
    if (ga) over += fade(P({ x: F0.gate.x + 44, y: F0.gate.y - 50, text: 'checks run first', tone: tone('gate') }), ga);
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function toUser(F, lt, t0, kind) { return F.ua ? ride(F.ua.pts, lt, t0, .9, kind, true) : ride(F.ga.pts, lt, t0, .5, kind, true) + ride(F.ug.pts, lt, t0 + .5, .5, kind, true); }
  function toApp(F, lt, t0, kind) { return F.ua ? ride(F.ua.pts, lt, t0, .9, kind) : ride(F.ug.pts, lt, t0, .5, kind) + ride(F.ga.pts, lt, t0 + .5, .5, kind); }
  function token(F, lt, t0, kind) { return ride(F.am.pts, lt, t0, .7, kind || 'back', true) + toUser(F, lt, t0 + .7, kind || 'back'); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hot: ['ua'], hi: { app: lt < L[1], user: lt >= L[1] }, app: lt < L[1] ? 'your payment API' : 'FastAPI app' });
      var over = pill(STATUS, 'status: 500', 'danger', span(lt, L[0] + 1.8, L[1]));
      over += pill(R(0), 'a failure: a clean 500', 'sand', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'the client reads the status', 'mint', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'now the answer streams', 'violet', inA(lt, L[1] + .6));
      over += pill(LOW, 'what status does the client get if the model fails halfway?', 'ink', inA(lt, L[1] + 3.2));
      var pk = ride(F.ua.pts, lt, L[0] + .3, 1.0, 'req') + ride(F.ua.pts, lt, L[0] + 1.4, 1.0, 'poison', true) +
        token(F, lt, L[1] + .8) + token(F, lt, L[1] + 1.5) + token(F, lt, L[1] + 2.2);
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var F = floor(lt, { hi: { model: lt >= L[0] + 1.2 && lt < L[1] }, pn: lt >= L[0] + 1.2 && lt < L[1] ? { model: ['fails after ten words', 'danger'] } : {} });
      var over = pill(LOW, 'which status does the client get?', 'ink', span(lt, L[0] + 2.4, L[1]));
      over += pill(R(0), 'A: a 500', 'sand', inA(lt, L[0] + 3.4));
      over += pill(R(1), 'B: a 200', 'sand', inA(lt, L[0] + 4.2));
      over += pill(R(2), 'C: no status at all', 'sand', inA(lt, L[0] + 5.0));
      over += pill(R(3), 'first: one good stream', 'mint', inA(lt, L[1] + 1.0));
      return out(F, '', over);
    },
    stream: function (lt, L) {
      var sent = lt >= L[0] + 2.4, done = lt >= L[2] + 3.6;
      var F = floor(lt, { hot: lt < L[1] ? ['ua'] : ['ua', 'am'], hi: { app: lt < L[1], model: lt >= L[1] && lt < L[2], user: done } });
      var over = bubble(SAY_AT, ASK, 'ask', span(lt, L[0] + .2, L[1]));
      over += bubble(SAY_AT, lt < L[1] + 2.6 ? 'AutoPay' : lt < L[1] + 3.6 ? 'AutoPay runs' : 'AutoPay runs on the 1st of each month.', 'bot', inA(lt, L[1] + 1.6));
      over += pill(STATUS, 'status: 200, sent', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(0), 'event: start (the 200 goes out)', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'event: token  "AutoPay"', 'sand', inA(lt, L[1] + 1.6));
      over += pill(R(2), 'event: token  " runs"', 'sand', inA(lt, L[1] + 2.6));
      over += pill(R(3), 'event: token  " on"', 'sand', inA(lt, L[1] + 3.6));
      over += pill(R(4), 'event: done', 'mint', inA(lt, L[2] + 3.6));
      over += pill(LOW, 'one open response, many events', 'violet', inA(lt, L[2] + .6));
      var pk = toApp(F, lt, L[0] + .4, 'req') + ride(F.am.pts, lt, L[0] + 1.6, .7, 'req') + toUser(F, lt, L[0] + 2.0, 'mine');
      for (var k = 0; k < 3; k++) pk += token(F, lt, L[1] + .9 + k * 1.0);
      pk += toUser(F, lt, L[2] + 2.9, 'mine');
      return out(F, pk, over);
    },
    radio: function (lt, L) {
      var cut = lt >= L[2] + .6, back = lt >= L[2] + 3.4, map = lt >= L[1];
      var ln = D.Connect(Rd.mic, Rd.home, { heads: 'end', variant: cut && !back ? 'cut' : 'solid' }), tm = D.Connect(Rd.talk, Rd.mic, { heads: 'end' });
      var links = tm.svg + ln.svg;
      var ents = D.Person({ x: Rd.home.x, y: Rd.home.y, role: 'person', face: 'left', highlight: lt >= L[0] + 2.0 && lt < L[1] }) +
        D.Mic({ x: Rd.mic.x, y: Rd.mic.y, highlight: map && lt < L[2] }) +
        D.Person({ x: Rd.talk.x, y: Rd.talk.y, role: 'agent', face: 'right', highlight: lt < L[0] + 2.0 });
      var over = name(Rd.talk, 'the commentator', 'plain') + name(Rd.mic, map ? 'the commentary = the token stream' : 'live on air', map ? 'violet' : 'plain', 40) +
        name(Rd.home, map ? 'heard = the tokens already sent' : 'you, at home', map ? 'violet' : 'plain', 30);
      over += bubble({ x: -40, y: -118 }, back ? 'We lost the signal. Back to the match.' : '… and the shot goes wide …', back ? 'note' : 'bot', back ? inA(lt, L[2] + 3.4) : span(lt, L[0] + 2.0, L[2] + .6), 180, 'bl');
      over += pill(R(0), 'the words you heard stay heard', 'sand', inA(lt, L[2] + 1.0));
      over += pill(R(1), 'it can only say: the signal was lost', 'mint', inA(lt, L[2] + 4.0));
      over += pill(R(2), 'signal lost = the error event', 'violet', inA(lt, L[2] + 5.6));
      var pk = '';
      for (var k = 0; k < 5; k++) pk += ride(ln.pts, lt, L[0] + .8 + k * 1.1, .9, 'back');
      for (var j = 0; j < 3; j++) pk += ride(ln.pts, lt, L[1] + .6 + j * 1.3, .9, 'back');
      if (back) pk += ride(ln.pts, lt, L[2] + 3.4, .9, 'poison');
      return out({ links: links, ents: ents, over: over }, pk, '');
    },
    late: function (lt, L) {
      var err = lt >= L[0] + 2.2;
      var F = floor(lt, { hot: lt < L[1] ? ['am'] : ['ua', 'al'], hi: { model: err && lt < L[1], app: lt >= L[0] + 4.0 && lt < L[1], user: lt >= L[1] && lt < L[2], log: lt >= L[2] },
        pn: { model: err ? ['overloaded_error', 'danger'] : ['the model', 'plain'], log: lt >= L[2] + .8 ? ['access log: 200 OK', 'danger'] : null } });
      var over = bubble(SAY_AT, 'AutoPay runs on the', 'bot', inA(lt, 0));
      over += pill(STATUS, 'status: 200, sent', 'sand', 1);
      over += pill(R(0), 'after ten words: overloaded_error', 'danger', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'the team returns a 500', 'sand', inA(lt, L[0] + 4.4));
      over += pill(R(2), 'the client holds a 200', 'danger', inA(lt, L[1] + 2.4));
      over += pill(R(3), 'and half an answer', 'danger', inA(lt, L[1] + 4.2));
      over += pill(LOW, 'the 500 never arrives', 'ink', inA(lt, L[2] + 3.2));
      var pk = token(F, lt, .2) + ride(F.am.pts, lt, L[0] + 1.4, .9, 'poison', true) + ride(F.ua.pts, lt, L[0] + 4.4, 1.0, 'poison', true) +
        ride(F.al.pts, lt, L[2] + .2, .9, 'mine');
      return out(F, pk, over);
    },
    events: function (lt, L) {
      var drop = lt >= L[2] + 3.0;
      var F = floor(lt, { hot: drop ? [] : ['ua'], cut: drop ? { ua: 1 } : {}, hi: { app: lt < L[2], user: lt >= L[2] } });
      var over = bubble(SAY_AT, lt < L[1] ? 'AutoPay runs on the … Stopped early. Please retry.' : lt < L[2] ? 'AutoPay runs on the 1st of each month.' : 'AutoPay runs on the … [Retry]', lt < L[1] ? 'bad' : 'bot', 1, 190);
      over += pill(STATUS, 'status: 200, sent', 'sand', 1);
      over += pill(R(0), 'event: error + the request id', 'mint', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'an in-band error', 'violet', inA(lt, L[0] + 5.0));
      over += pill(R(2), 'a good stream: event: done', 'mint', inA(lt, L[1] + .6));
      over += pill(R(3), 'a program does not notice silence', 'sand', inA(lt, L[2] + 2.6));
      over += pill(R(4), 'no done, no error: a failure', 'danger', inA(lt, L[2] + 5.0));
      var pk = ride(F.ua.pts, lt, L[0] + .6, 1.0, 'poison', true) + token(F, lt, L[1] + .2) + ride(F.ua.pts, lt, L[1] + 1.3, 1.0, 'mine', true);
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var ga = inA(lt, L[0] + 1.6), q = lt >= L[1];
      var F = floor(lt, { gate: ga, st: lt >= L[0] + 3.0 && lt < L[1] ? 'closed' : 'open', hot: q ? ['ua', 'am'] : ['ua'],
        hi: { gate: lt >= L[0] + 1.6 && lt < L[1], app: q }, app: q ? 'Quarkus: a Multi' : 'FastAPI app' });
      var over = bubble(SAY_AT, 'Is card 4111 1111 1111 1111 on AutoPay?', 'ask', span(lt, L[0] + 2.4, L[1]), 170);
      over += pill(R(0), 'a refusal comes before the first event', 'mint', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'checks in a dependency: a clean 400', 'sand', inA(lt, L[0] + 4.0));
      over += pill(R(2), 'Quarkus: mappers do not run on streams', 'danger', inA(lt, L[1] + 1.4));
      over += pill(R(3), 'recover inside the stream: an error item', 'mint', inA(lt, L[1] + 4.0));
      var pk = (ga >= 1 ? ride(F.ug.pts, lt, L[0] + 2.8, .8, 'poison') + ride(F.ug.pts, lt, L[0] + 3.8, .8, 'poison', true) : '') +
        (ga >= 1 ? ride(F.am.pts, lt, L[1] + 2.6, .8, 'poison', true) + toUser(F, lt, L[1] + 4.2, 'poison') : '');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { hot: ['ua'], hi: { user: lt < L[1], app: lt >= L[1] } });
      var over = pill(TOP, 'what status does the client get?', 'ink', inA(lt, L[0] + .2));
      over += pill(STATUS, 'status: 200, sent', 'sand', inA(lt, L[0] + 1.0));
      over += pill(R(0), 'a 200, and nothing more', 'danger', inA(lt, L[0] + 5.2));
      over += pill(R(1), 'errors after the 200: events', 'mint', inA(lt, L[1] + .3));
      over += pill(R(2), 'no done event: a failure', 'mint', inA(lt, L[1] + 2.8));
      over += pill(LOW, 'Next: retries, and one owner for them', 'sand', inA(lt, L[2]));
      var pk = token(F, lt, L[1] + .4) + toUser(F, lt, L[1] + 2.6, 'poison');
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
