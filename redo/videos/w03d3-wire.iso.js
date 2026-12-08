/* House 3D frames for "One Claude stream, event by event" (w03d3-wire).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The stream is a belt from the model to your code; the boxes on it are events, oldest nearest your code.
   The analogy is a freight train: engine = message_start, sign cars = block start and stop, cargo = deltas,
   the totals car = message_delta, the last car = message_stop. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'What comes over the wire?', sse: 'Server-sent events', train: 'A freight train', order: 'One short reply, event by event', deltas: 'Four kinds of delta',
    extras: 'Pings, errors, new types', loops: 'The loop in Python', flush: 'One forgotten flush', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 282, y: -110 + 34 * k }; };

  // the wire: the model -(U, 14)-> a belt of 10 cells along U -(U, 14)-> your code (or a person at the station)
  var W = { model: G.model(-280, -42), belt: G.conveyor(-84, 56, 10, 'U'), app: G.app(112, 154), who: G.person(112, 154) };
  function wire(o) {
    var a = D.Connect(W.model, W.belt, { heads: 'end' }), b = D.Connect(W.belt, W.app, { heads: 'end' });
    var ents = (o.train ? '' : D.Model({ x: W.model.x, y: W.model.y, glow: true, highlight: o.hiModel })) +
      D.Conveyor({ x: W.belt.x, y: W.belt.y, cells: 10, axis: 'U', items: (o.items || []).slice(0, 5), highlight: o.hiBelt }) +
      (o.train ? D.Person({ x: W.who.x, y: W.who.y, role: 'person', face: 'left' }) : D.App({ x: W.app.x, y: W.app.y, highlight: o.hiApp }));
    var over = (o.train ? '' : name(W.model, 'Claude')) + P({ x: W.belt.x - 40, y: W.belt.y + 60, text: o.beltName || 'one HTTP response, kept open', tone: 'plain' }) +
      (o.train ? name(W.who, 'You, at the station') : name(W.app, 'Your code'));
    return { a: a, b: b, links: (o.train ? '' : a.svg) + b.svg, ents: ents, over: over };
  }
  // the events of one short reply, in order, with the belt colour of each
  var EV = [['message_start', 'purple'], ['block_start: thinking', 'yellow'], ['thinking_delta', 'store'], ['block_stop', 'yellow'], ['block_start: text', 'yellow'],
    ['text_delta "Your bill"', 'green'], ['text_delta " is due"', 'green'], ['text_delta " on the 20th."', 'green'], ['block_stop', 'yellow'], ['message_delta: stop, usage', 'orange'], ['message_stop', 'purple']];
  function beltItems(n) { var out = []; for (var i = Math.max(0, n - 5); i < n; i++) out.push(EV[i][1]); return out; }   // oldest visible first: nearest your code
  // the flush scene: the model -(U, 12)-> your code -(U, 12)-> the screen
  var FL = { model: G.model(-308, -14), app: G.app(-140, 70), who: G.person(28, 154) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var w = wire({ items: lt >= L[1] ? ['slab', 'slab', 'slab', 'slab', 'slab'] : [], hiBelt: lt >= L[1], beltName: 'the wire' });
      var over = w.over + pill(W.app.x + 100, W.app.y - 70, ['Your', 'Your bill', 'Your bill is', 'Your bill is due'][Math.min(3, Math.floor(lt / .8))], 'mint', inA(lt, .4));
      over += rail('Words appear one by one', 'ink', inA(lt, L[0] + .2) * (lt < L[1] ? 1 : 0));
      over += pill(COL(0).x, COL(0).y, 'one long text?', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(1).x, COL(1).y, 'many small messages?', 'violet', inA(lt, f(1, .45)));
      over += rail('What comes over the wire? Pause, and make a guess.', 'violet', inA(lt, f(1, .6)), 1);
      var pk = loop(w.b.pts, lt, .3, 99, 1, 'back');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    sse: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var n = Math.floor(lt / .7) % 5;
      var items = ['green', 'green', 'green', 'green', 'green'].slice(0, 2 + n % 4);
      var w = wire({ items: items, hiBelt: lt >= L[1] && lt < L[3] });
      var over = w.over + rail('Server-sent events (SSE)', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, 'many small JSON events', 'mint', inA(lt, f(1, .5)));
      over += pill(0, -120, 'event: content_block_delta', 'violet', inA(lt, L[2] + .2));
      over += pill(0, -88, 'data: {"delta": {"text": "Your bill"}}', 'violet', inA(lt, f(2, .45)));
      over += pill(COL(3).x, COL(3).y + 20, 'Quarkus SSE: the same protocol', 'sand', inA(lt, L[3] + .2));
      var pk = loop(w.a.pts, lt, .3, 99, .9, 'msg', false, 'rect') + loop(w.b.pts, lt, .7, 99, .9, 'msg', false, 'rect');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    train: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var map = lt >= L[2], brk = lt >= L[3];
      var cars = ['purple', 'yellow', 'green', 'green', 'yellow', 'orange', 'purple'];
      var k = lt >= L[1] ? Math.min(cars.length, 1 + Math.floor((lt - L[1]) / ((E[1] - L[1]) / 7))) : 1;
      var shown = cars.slice(Math.max(0, k - 5), k);
      if (brk) shown = ['green', 'slab', 'green', 'slab', 'green'];
      var w = wire({ train: true, items: shown, beltName: 'the track' });
      var over = w.over + rail('Car by car, past your station', 'ink', inA(lt, L[0] + .3) * (map ? 0 : 1));
      var MAP = [['engine = message_start', 'purple'], ['sign cars = block start and stop', 'yellow'], ['cargo pieces = deltas', 'green'], ['totals car = message_delta', 'orange'], ['last car = message_stop', 'purple']];
      MAP.forEach(function (m, i) { over += pill(COL(i).x, COL(i).y, map ? m[0] : m[0].split(' = ')[0], map ? 'violet' : 'plain', inA(lt, (map ? L[2] + .4 : L[1]) + i * ((map ? E[2] - L[2] - .4 : E[1] - L[1]) / 6))); });
      over += rail('Map it, part by part', 'ink', inA(lt, L[2]) * (brk ? 0 : 1));
      if (brk) {
        over += rail('The picture breaks: an empty car that only says "alive"', 'sand', inA(lt, L[3]));
        over += pill(W.belt.x - 40, W.belt.y - 62, 'ping', 'sand', inA(lt, f(3, .5)));
      }
      return { links: w.links, ents: w.ents, packets: '', over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var tAt = [L[1] + .2, f(2, .15), f(2, .4), f(2, .65), L[3] + .1, f(3, .3), f(3, .5), f(3, .7), f(3, .9), L[4] + .2, f(4, .7)];
      var n = 0; tAt.forEach(function (t) { if (lt >= t) n++; });
      var w = wire({ items: beltItems(n), hiModel: lt >= L[2] && lt < L[3] && n <= 4 });
      var over = w.over + rail('One short reply, as the real events', 'ink', inA(lt, L[0] + .2) * (lt < L[5] ? 1 : 0));
      var first = Math.max(0, n - 7);
      for (var i = first; i < n; i++) over += pill(COL(i - first).x, COL(i - first).y, EV[i][0], i === n - 1 ? 'violet' : 'plain', inA(lt, tAt[i]));
      var txt = n >= 8 ? 'Your bill is due on the 20th.' : n >= 7 ? 'Your bill is due' : n >= 6 ? 'Your bill' : '';
      if (txt) over += pill(W.app.x - 150, W.app.y + 26, txt, 'mint', 1);
      if (lt >= L[5]) {
        over += rail('The thinking block shows nothing, but takes time', 'sand', inA(lt, L[5] + .2));
        over += pill(W.model.x + 20, W.model.y - 64, 'time to first token includes thinking', 'sand', inA(lt, f(5, .6)));
      }
      var pk = n > 0 && n < 11 ? loop(w.a.pts, lt, L[1], 99, .8, 'msg', false, 'rect') : '';
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    deltas: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[3] ? 3 : lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var items = k === 1 ? ['green', 'green', 'green'] : k === 2 ? ['orange', 'orange', 'orange', 'orange'] : k === 3 ? ['store', 'store', 'store'] : ['green', 'orange', 'store'];
      var w = wire({ items: items, hiBelt: k > 0 });
      var over = w.over + rail('Each delta: one small piece, with a type', 'ink', inA(lt, L[0] + .3));
      over += pill(COL(0).x, COL(0).y, 'text_delta: the visible answer', k === 1 ? 'mint' : 'plain', inA(lt, L[1] + .1));
      over += pill(COL(1).x, COL(1).y, 'input_json_delta: a tool input', k === 2 ? 'sand' : 'plain', inA(lt, L[2] + .1));
      over += pill(COL(2).x, COL(2).y, 'join, then parse at block_stop', 'sand', inA(lt, f(2, .55)));
      over += pill(COL(3).x, COL(3).y + 10, 'thinking_delta, signature_delta', k === 3 ? 'violet' : 'plain', inA(lt, L[3] + .1));
      over += pill(COL(4).x, COL(4).y + 10, 'signature: nobody changed it', 'violet', inA(lt, f(3, .55)));
      if (k === 2) over += pill(W.app.x - 150, W.app.y + 26, 'partial JSON: wait for block_stop', 'sand', inA(lt, f(2, .3)));
      var pk = loop(w.a.pts, lt, .4, 99, .9, 'msg', false, 'rect');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    extras: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt >= L[2] ? 2 : lt >= L[1] ? 1 : 0;
      var items = k === 0 ? ['green', 'slab', 'green', 'slab', 'green'] : k === 1 ? ['green', 'blue', 'green'] : ['orange', 'orange', 'orange'];
      var w = wire({ items: items, hiBelt: true });
      var over = w.over + pill(COL(0).x, COL(0).y, 'ping: the connection is alive', 'plain', inA(lt, f(0, .3)));
      over += pill(COL(1).x, COL(1).y, 'error: a failure, any time', 'danger', inA(lt, f(0, .65)));
      over += rail('Skip the types that you do not know', 'mint', inA(lt, L[1] + .2));
      over += pill(COL(3).x, COL(3).y, 'a new type: skip it', 'sand', inA(lt, f(1, .3)));
      over += pill(COL(4).x, COL(4).y, 'never crash on it', 'mint', inA(lt, f(1, .6)), 'check');
      over += pill(COL(6).x, COL(6).y, 'usage so far: keep the last one', 'violet', inA(lt, L[2] + .3));
      var pk = loop(w.a.pts, lt, .4, 99, .9, k === 2 ? 'req' : 'msg', false, k === 2 ? null : 'rect');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    loops: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var w = wire({ items: ['green', 'slab', 'store', 'green', 'green'], hiApp: lt >= L[1] });
      var over = w.over + rail('In Python, you rarely touch the raw events', 'ink', inA(lt, L[0] + .2) * (lt < L[3] ? 1 : 0));
      over += pill(COL(0).x - 20, COL(0).y, 'with client.messages.stream(...) as s:', 'violet', inA(lt, L[1] + .2));
      over += pill(COL(1).x - 20, COL(1).y, 'for text in s.text_stream:', 'violet', inA(lt, f(1, .3)));
      over += pill(COL(2).x - 20, COL(2).y, 'plain strings: no pings, no thinking', 'mint', inA(lt, f(1, .65)));
      over += pill(COL(3).x - 20, COL(3).y + 10, 's.get_final_message()', 'violet', inA(lt, L[2] + .2));
      over += pill(COL(4).x - 20, COL(4).y + 10, 'usage and stop_reason', 'mint', inA(lt, f(2, .5)));
      over += rail('OpenAI: stream=True. Ollama: counts in a last chunk.', 'sand', inA(lt, L[3] + .2));
      var pk = loop(w.b.pts, lt, .4, 99, .9, 'back');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },

    flush: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var held = lt >= L[1] && lt < L[2];
      var a = D.Connect(FL.model, FL.app, { heads: 'end' }), b = D.Connect(FL.app, FL.who, { heads: 'end', variant: held ? 'dashed' : 'solid' });
      var ents = D.Model({ x: FL.model.x, y: FL.model.y, glow: true }) + D.App({ x: FL.app.x, y: FL.app.y, highlight: lt < L[2] }) +
        D.Person({ x: FL.who.x, y: FL.who.y, role: 'customer', hold: 'laptop', face: 'left', highlight: held });
      var over = name(FL.model, 'Claude') + name(FL.app, 'Your code') + name(FL.who, held ? 'A blank screen again' : 'The user', null, held ? 'danger' : 'plain');
      over += pill(COL(0).x - 30, COL(0).y, 'print(text, end="", flush=True)', 'mint', inA(lt, L[0] + .3) * (held ? 0 : 1), 'check');
      if (held) {
        over += pill(COL(0).x - 30, COL(0).y, 'print(text, end="")', 'danger', 1);
        over += pill(FL.app.x + 10, FL.app.y - 66, 'held in a buffer', 'sand', inA(lt, L[1] + .3));
      }
      over += rail('Every layer passes each piece on at once', 'ink', inA(lt, L[2] + .2));
      var pk = loop(a.pts, lt, .3, 99, 1, 'msg', false, 'rect') + (held ? '' : loop(b.pts, lt, .8, 99, 1, 'msg', false, 'rect'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var w = wire({ items: ['purple', 'yellow', 'green', 'yellow', 'orange'], hiApp: true });
      var over = w.over + rail('Events arrive in order', 'ink', inA(lt, L[0] + .2));
      over += rail('Print as it comes. Skip the unknown. Read usage at the end.', 'violet', inA(lt, L[1] + .2), 1);
      over += pill(W.app.x - 150, W.app.y + 26, 'Your bill is due on the 20th.', 'mint', 1);
      var pk = loop(w.a.pts, lt, .4, 99, .9, 'msg', false, 'rect') + loop(w.b.pts, lt, .8, 99, .9, 'msg', false, 'rect');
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
