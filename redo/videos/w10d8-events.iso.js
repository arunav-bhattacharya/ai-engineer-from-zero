/* House 3D frames for "How the page knows how an answer ended" (w10d8-events).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', events: 'Events with names', parcel: 'A parcel you track', predict: 'Make a guess',
    break: 'Save after the stream', fix: 'Save first, then stream', guard: 'Two rules', moral: 'The moral' };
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

  // the floor: the customer, 10 cells along V the chat page (a laptop), 10 along U the FastAPI app,
  // then the model 8 cells along V and the trace log 8 cells along U from the app
  var F0 = { user: G.person(-336, 42), page: G.device(-196, -28), app: G.app(-56, 42), model: G.model(56, -14), log: G.ledger(56, 98) };
  // the analogy: the courier, 8 cells along U the parcel, 8 along V the customer at home
  var Pc = { courier: G.person(-308, -14), box: G.box(-196, 42, 30, 22), home: G.person(-84, -14) };
  var SAY_AT = { x: -262, y: -136 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 200 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var PART = 'AutoPay runs 2 days …', FULL = 'AutoPay runs 2 days before the due date. [1]';

  // the floor; o: hi {...}, hot [...], cut {...}, pn {k: [text, tone]}, page (its name), rows (log rows)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, hot = o.hot || [], cut = o.cut || {}, pn = o.pn || {};
    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var F = { up: D.Connect(F0.user, F0.page, { heads: 'both', variant: v('up') }), pa: D.Connect(F0.page, F0.app, { heads: 'both', variant: v('pa') }),
      am: D.Connect(F0.app, F0.model, { heads: 'both', variant: v('am') }), al: D.Connect(F0.app, F0.log, { heads: 'end', variant: v('al') }) };
    var links = ['up', 'pa', 'am', 'al'].map(function (k) { return F[k].svg; }).join('');
    var ents = D.Ledger({ x: F0.log.x, y: F0.log.y, rows: o.rows == null ? 3 : o.rows, highlight: hi.log }) +
      D.Model({ x: F0.model.x, y: F0.model.y, highlight: hi.model, glow: hi.model }) +
      D.App({ x: F0.app.x, y: F0.app.y, highlight: hi.app }) + D.Device({ x: F0.page.x, y: F0.page.y, highlight: hi.page }) +
      D.Person({ x: F0.user.x, y: F0.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return name(F0[k], p[0], p[1], dx); };
    var over = nm('user', 'Customer') + nm('page', o.page || 'chat page') + nm('app', 'FastAPI app') + nm('log', 'trace log') +
      P({ x: F0.model.x, y: F0.model.y - 48, text: pn.model ? pn.model[0] : 'the model', tone: pn.model ? pn.model[1] : tone('model') });
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function down(F, lt, t0, kind) { return ride(F.pa.pts, lt, t0, .8, kind || 'back', true); }      // one event, app to page
  function token(F, lt, t0) { return ride(F.am.pts, lt, t0, .6, 'back', true) + down(F, lt, t0 + .6); }

  var S = {
    ask: function (lt, L) {
      var chat = lt >= L[1];
      var F = floor(lt, { hot: chat ? ['pa', 'am'] : ['pa'], hi: { page: true }, page: chat ? 'chat page' : 'payment screen' });
      var st = lt < L[0] + 2.2 ? null : lt < L[0] + 3.6 ? ['Declined: the card was refused.', 'bad'] : lt < L[0] + 5.0 ? ['Failed: try again later.', 'bad'] : ['Pending: it posts tomorrow.', 'note'];
      var over = chat ? bubble(SAY_AT, lt < L[1] + 2.4 ? PART : 'AutoPay runs 2 days before', 'bot', inA(lt, L[1] + 1.0)) : (st ? bubble(SAY_AT, st[0], st[1], 1) : '');
      over += pill(R(0), 'declined: its own look', 'danger', inA(lt, L[0] + 2.2));
      over += pill(R(1), 'failed: its own look', 'sand', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'pending: its own look', 'violet', inA(lt, L[0] + 5.0));
      over += pill(R(4), 'a chat page: words, word by word', 'mint', inA(lt, L[1] + .6));
      over += pill(LOW, 'when the words stop, how did the answer end?', 'ink', inA(lt, L[1] + 3.6));
      var pk = '';
      if (!chat) pk += down(F, lt, L[0] + .6, 'poison') + down(F, lt, L[0] + 2.0, 'poison') + down(F, lt, L[0] + 3.4, 'msg');
      for (var k = 0; k < 4; k++) pk += token(F, lt, L[1] + .4 + k * .9);
      return out(F, pk, over);
    },
    events: function (lt, L) {
      var F = floor(lt, { hot: ['pa', 'am'], hi: { app: lt < L[1] + 6, page: lt >= L[3] } });
      var say = lt < L[1] + 2.4 ? null : lt < L[2] ? ['Searching the help docs …', 'note'] : lt < L[2] + 2.6 ? [PART, 'bot'] : [FULL, 'bot'];
      var over = say ? bubble(SAY_AT, say[0], say[1], 1, 180) : '';
      over += pill(R(0), 'start: the trace id', 'mint', inA(lt, L[1] + .6));
      over += pill(R(1), 'status: Searching the help docs', 'sand', inA(lt, L[1] + 2.4));
      over += pill(R(2), 'sources: numbered chunks', 'sand', inA(lt, L[1] + 5.4));
      over += pill(R(3), 'token × many', 'sand', inA(lt, L[2] + .4));
      over += pill(R(4), 'done, or error', 'mint', inA(lt, L[2] + 3.4));
      over += pill(R(5), 'done: refused, cited, weak', 'violet', inA(lt, L[3] + .6));
      over += pill(LOW, 'a plain stream of words carries no state', 'ink', span(lt, L[0] + .4, L[1]));
      var pk = down(F, lt, L[1] + .4, 'mine') + down(F, lt, L[1] + 2.2, 'msg') + down(F, lt, L[1] + 5.2, 'msg');
      for (var k = 0; k < 4; k++) pk += token(F, lt, L[2] + .2 + k * .7);
      pk += down(F, lt, L[2] + 3.2, 'mine') + down(F, lt, L[3] + .4, 'mine');
      return out(F, pk, over);
    },
    parcel: function (lt, L) {
      var map = lt >= L[2], stop = lt >= L[3] && lt < L[4], many = lt >= L[4];
      var a = D.Connect(Pc.courier, Pc.box, { heads: 'end' }), b = D.Connect(Pc.box, Pc.home, { heads: 'end', variant: stop && lt >= L[3] + 1.0 ? 'cut' : 'solid' });
      var links = a.svg + b.svg;
      var ents = D.Person({ x: Pc.home.x, y: Pc.home.y, role: 'customer', face: 'left', highlight: lt >= L[1] + 3.6 && lt < L[2] }) +
        D.Block({ x: Pc.box.x, y: Pc.box.y, a: 30, t: 22, mat: 'orange', highlight: lt < L[1] + 3.6 }) +
        D.Person({ x: Pc.courier.x, y: Pc.courier.y, role: 'agent', face: 'right' });
      var over = name(Pc.courier, 'the courier', 'plain') + name(Pc.box, 'your parcel', 'plain') + name(Pc.home, 'you, at home', 'plain');
      over += pill(TOP, 'the tracking page: named updates', 'ink', inA(lt, L[0] + 3.4));
      over += pill(R(0), map ? 'tracking number = the trace id' : 'picked up · tracking no. 7E4A', map ? 'violet' : 'mint', inA(lt, L[1] + .2));
      over += pill(R(1), map ? 'out for delivery = a status event' : 'out for delivery', map ? 'violet' : 'sand', inA(lt, L[1] + 2.0));
      over += pill(R(2), map ? 'delivered = the done event' : 'delivered, or sent back', map ? 'violet' : 'mint', inA(lt, L[1] + 3.6));
      if (stop) over += pill(R(4), 'no delivered: something went wrong', 'danger', inA(lt, L[3] + 1.4));
      if (stop) over += pill(LOW, 'a stream with no done event: the same', 'ink', inA(lt, L[3] + 4.0));
      if (many) over += pill(R(4), 'a parcel: one piece', 'sand', inA(lt, L[4] + 2.0));
      if (many) over += pill(R(5), 'an answer: many pieces, read as they land', 'mint', inA(lt, L[4] + 3.4));
      var pk = ride(a.pts, lt, L[1] + .2, 1.0, 'mine') + ride(b.pts, lt, L[1] + 2.0, 1.4, 'mine');
      if (stop) pk += ride(b.pts, lt, L[3] + .2, .7, 'mine');
      if (many) for (var k = 0; k < 6; k++) pk += ride(b.pts, lt, L[4] + 3.4 + k * .5, .8, 'back');
      return out({ links: links, ents: ents, over: over }, pk, '');
    },
    predict: function (lt, L) {
      var F = floor(lt, { hot: ['up', 'pa'], hi: { page: lt < L[1], user: lt >= L[1] }, page: 'Streamlit page' });
      var over = lt >= L[1] + 2.0 ? bubble(SAY_AT, PART, 'bot', 1) : '';
      over += pill(R(0), 'every click reruns the whole script', 'sand', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'from the top', 'sand', inA(lt, L[0] + 3.0));
      over += lt >= L[1] + 3.0 ? fade(Say({ x: -318, y: -16, text: '[stop]', tone: 'ask', tail: 'bl', max: 70 }), inA(lt, L[1] + 3.0)) : '';
      over += pill(LOW, 'the customer presses stop: what happens to the half answer?', 'ink', inA(lt, L[1] + 4.4));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += ride(F.up.pts, lt, L[0] + 1.0 + k * 1.0, .8, 'req');
      for (var j = 0; j < 3; j++) pk += token(F, lt, L[1] + .4 + j * .8);
      pk += ride(F.up.pts, lt, L[1] + 3.0, .8, 'poison');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var stop = lt >= L[1] + .4, gone = lt >= L[2];
      var F = floor(lt, { hot: stop ? [] : ['pa', 'am'], cut: stop ? { pa: 1 } : {}, hi: { page: !gone, log: gone }, page: 'Streamlit page',
        pn: gone ? { log: ['trace log: nothing', 'danger'] } : {} });
      var over = gone ? '' : bubble(SAY_AT, PART, 'bot', 1);
      over += pill(R(0), '1. stream the answer', 'sand', inA(lt, L[0] + .8));
      over += pill(R(1), stop ? '2. save the turn: never runs' : '2. then save the turn', stop ? 'danger' : 'sand', inA(lt, L[0] + 2.6));
      over += pill(R(3), 'stop ends the script run', 'danger', inA(lt, L[1] + .6));
      over += pill(R(4), 'the half answer vanishes', 'danger', inA(lt, L[2] + 1.0));
      over += pill(R(5), 'and the record is lost', 'danger', inA(lt, L[2] + 3.4));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += token(F, lt, .2 + k * .9);
      pk += ride(F.up.pts, lt, L[1] + .1, .7, 'poison');
      return out(F, pk, over);
    },
    fix: function (lt, L) {
      var stop = lt >= L[1], closed = lt >= L[2];
      var F = floor(lt, { hot: stop ? (closed ? ['al'] : []) : ['pa', 'am'], cut: closed ? { pa: 1, am: 1 } : {}, rows: closed ? 4 : 3,
        hi: { page: !closed, model: closed && lt < L[2] + 3, log: closed && lt >= L[2] + 3 }, page: 'Streamlit page',
        pn: closed ? { model: ['the model stops', 'danger'], log: lt >= L[2] + 3 ? ['trace: stopped', 'violet'] : null } : {} });
      var over = bubble(SAY_AT, lt >= L[1] + 3.0 ? 'AutoPay runs 2 days … Stopped. The answer above is incomplete.' : PART, lt >= L[1] + 3.0 ? 'bad' : 'bot', 1, 190);
      over += pill(R(0), '1. save the turn: running', 'mint', inA(lt, L[0] + .4));
      over += pill(R(1), '2. stream into it', 'mint', inA(lt, L[0] + 2.0));
      over += pill(R(3), 'next run: still running → stopped', 'sand', inA(lt, L[1] + 1.6));
      over += pill(R(4), 'the text stays', 'mint', inA(lt, L[1] + 4.0));
      over += pill(R(5), 'the stream closes: the model stops', 'violet', inA(lt, L[2] + .6));
      var pk = '';
      for (var k = 0; k < 2; k++) pk += token(F, lt, L[0] + 2.2 + k * .9);
      pk += ride(F.up.pts, lt, L[1] + .3, .7, 'poison') + ride(F.al.pts, lt, L[2] + 2.0, .9, 'mine');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { hot: ['pa'], hi: { page: lt < L[1], user: lt >= L[1] }, page: 'Streamlit page' });
      var over = lt >= L[1] ? bubble(SAY_AT, PART, 'bad', 1) : '';
      over += pill(R(0), 'keep every turn in session state', 'mint', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'a plain variable: gone on the next click', 'danger', inA(lt, L[0] + 3.6));
      over += pill(R(3), 'no done event = a failure', 'mint', inA(lt, L[1] + .6));
      over += pill(R(4), 'never show it as finished', 'sand', inA(lt, L[1] + 3.0));
      var pk = '';
      for (var k = 0; k < 3; k++) pk += ride(F.up.pts, lt, L[0] + .4 + k * .9, .7, 'req');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { hot: ['pa', 'am', 'al'], hi: { page: lt < L[1], log: lt >= L[1] && lt < L[2] }, page: 'Streamlit page' });
      var over = pill(TOP, 'how does the page know how the answer ended?', 'ink', inA(lt, L[0] + .2));
      over += bubble(SAY_AT, FULL, 'bot', inA(lt, L[0] + 3.0), 180);
      over += pill(R(0), 'the server tells it: named events', 'mint', inA(lt, L[0] + 4.0));
      over += pill(R(1), 'and a done event at the end', 'mint', inA(lt, L[0] + 6.0));
      over += pill(R(3), 'save each turn before it streams', 'violet', inA(lt, L[1] + .4));
      over += pill(LOW, 'Next: four rules for an honest page', 'sand', inA(lt, L[2]));
      var pk = down(F, lt, L[0] + 3.0, 'mine');
      for (var k = 0; k < 3; k++) pk += token(F, lt, L[0] + 3.6 + k * .7);
      pk += down(F, lt, L[0] + 6.0, 'mine') + ride(F.al.pts, lt, L[1] + .6, .9, 'mine');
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
