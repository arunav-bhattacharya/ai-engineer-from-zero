/* House 3D frames for "One turn of the chat loop" (w03d7-loop).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', board: 'A telephone switchboard', steps: 'One turn, six steps', break: 'A stream breaks', pairs: 'Why trim in pairs', limits: 'Trimming forgets', moral: 'The moral' };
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
  function words(pts, lt, t0, t1, gap, kind) {  // reply pieces: one packet after another
    var s = ''; if (lt < t0) return s;
    for (var k = 0; t0 + k * gap < Math.min(lt, t1); k++) s += ride(pts, lt, t0 + k * gap, .8, kind || 'back', true);
    return s;
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  function say(x, y, text, tone, tail, a, max) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail, max: max || 210 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-280, -14), loop: G.app(-112, 70), model: G.model(84, -28), hist: G.docs(-252, 140) };
  var S = { caller: G.person(-280, -14), op: G.person(-112, 70), ex: G.server(84, -28, 40), log: G.docs(-252, 140) };
  var SAM = [-226, -112], BOT = [214, -128];

  // the chat: you, the loop, the model and the history; o.n = messages in the history
  function chat(lt, o) {
    var ya = D.Connect(A.you, A.loop, { heads: 'both', variant: o.ya ? 'solid' : 'dashed' }), am = D.Connect(A.loop, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' });
    var lh = D.Connect(A.loop, A.hist, { heads: 'both', variant: o.lh ? 'solid' : 'dashed' });
    var ents = D.Docs({ x: A.hist.x, y: A.hist.y, count: o.n || 20, highlight: o.hiHist }) +
      D.Person({ x: A.you.x, y: A.you.y, role: 'person', face: 'right', highlight: o.hiYou }) +
      D.App({ x: A.loop.x, y: A.loop.y, highlight: o.hiLoop }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.you, 'You', 'user') + name(A.loop, 'Your loop', 'server') + name(A.model, 'Claude', 'zap') + name(A.hist, 'History', 'file', o.hiHist ? 'mint' : 'plain');
    return { ya: ya, am: am, lh: lh, links: ya.svg + am.svg + lh.svg, ents: ents, over: over };
  }

  var SCN = {
    ask: function (lt, L) {
      var c = chat(lt, { ya: true, am: true, n: 20, hiModel: lt >= L[0] + 1.4 });
      var over = c.over;
      over += say(SAM[0], SAM[1], 'Does autopay pay the full balance?', 'ask', 'bl', inA(lt, L[0]));
      over += say(BOT[0], BOT[1], 'Autopay pays the full statement balance on the due date.', 'bot', 'bl', inA(lt, L[0] + 2.2));
      over += rail('How many steps does one turn take?', 'ink', inA(lt, L[1] + .4));
      var pk = ride(c.ya.pts, lt, L[0] + .3, .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + 1.1, .9, 'heavy') + words(c.am.pts, lt, L[0] + 2.0, L[1] + 3, .45) +
        words(c.ya.pts, lt, L[0] + 2.6, L[1] + 3.6, .45);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    board: function (lt, L) {
      var co = D.Connect(S.caller, S.op, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' }), oe = D.Connect(S.op, S.ex, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ol = D.Connect(S.op, S.log, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: S.log.x, y: S.log.y, count: 20, highlight: lt >= L[3] }) +
        D.Person({ x: S.caller.x, y: S.caller.y, role: 'customer', face: 'right' }) +
        D.Person({ x: S.op.x, y: S.op.y, role: 'agent', face: 'right', highlight: during(lt, L, 1, 3) }) + D.Server({ x: S.ex.x, y: S.ex.y, a: 40, highlight: during(lt, L, 1, 2) });
      var over = name(S.caller, 'Caller', 'user') + name(S.op, 'Operator', 'user') + name(S.ex, 'Exchange', 'server') + name(S.log, 'Call log', 'file', lt >= L[3] ? 'mint' : 'plain');
      over += rail('an old telephone switchboard', 'sand', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += pill(270, 40, 'operator = your loop', 'mint', inA(lt, L[1] + .6));
      over += pill(270, 72, 'exchange = the provider', 'mint', inA(lt, L[1] + 2.2));
      over += pill(270, 104, 'ticket = the cost line', 'mint', inA(lt, L[2] + .8));
      over += pill(-20, 176, 'ticket: $0.00005', 'sand', inA(lt, L[2] + .3));
      over += rail('your loop hands over the whole call log, every time', 'ink', inA(lt, L[3] + 1.2));
      var pk = loop(co.pts, lt, L[1], L[3], 1.0, 'msg', false, 'rect') + loop(oe.pts, lt, L[1] + .7, L[3], 1.0, 'req') + loop(oe.pts, lt, L[3] + .4, 99, 1.0, 'heavy') +
        loop(ol.pts, lt, L[3] + .2, 99, 1.0, 'write', true, 'rect');
      return { links: co.svg + oe.svg + ol.svg, ents: ents, packets: pk, over: over };
    },
    steps: function (lt, L) {
      var n = lt < L[1] ? 20 : lt < L[3] ? 21 : lt < L[4] + .6 ? 22 : 20;
      var c = chat(lt, { ya: during(lt, L, 0, 1) || during(lt, L, 2, 3), am: during(lt, L, 2, 3), lh: during(lt, L, 1, 2) || during(lt, L, 3, 5), n: n,
        hiYou: during(lt, L, 0, 1), hiHist: during(lt, L, 1, 2) || during(lt, L, 3, 5), hiModel: during(lt, L, 2, 3), hiLoop: lt >= L[5] });
      var over = c.over;
      var STEP = ['1  read a line · commands first', '2  append the question', '3  stream the reply', '4  append the whole reply', '5  trim the oldest pair', '6  count, and print one line'];
      STEP.forEach(function (t, i) { over += pill(270, -110 + i * 32, t, during(lt, L, i, i + 1) || (i === 5 && lt >= L[5]) ? 'mint' : 'plain', inA(lt, L[i])); });
      over += pill(-20, 176, '[38 in, 1412 cached, 64 out, $0.00005]', 'ink', inA(lt, L[5] + .6));
      var pk = ride(c.ya.pts, lt, L[0] + .2, .8, 'msg', false, 'rect') + ride(c.lh.pts, lt, L[1] + .3, .9, 'write', false, 'rect') +
        ride(c.am.pts, lt, L[2] + .1, .8, 'heavy') + words(c.am.pts, lt, L[2] + .9, L[3], .4) + words(c.ya.pts, lt, L[2] + 1.5, L[3] + .4, .4) +
        ride(c.lh.pts, lt, L[3] + .3, .9, 'write', false, 'rect') + ride(c.lh.pts, lt, L[4] + .2, .9, 'empty', true) + ride(c.lh.pts, lt, L[4] + .6, .9, 'empty', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var c = chat(lt, { ya: lt < L[1], am: lt < L[1] || lt >= L[3], lh: during(lt, L, 2, 3), n: lt < L[2] + .5 ? 21 : 20, hiLoop: during(lt, L, 1, 3), hiHist: during(lt, L, 2, 3) });
      var over = c.over;
      over += rail('the stream breaks after three words', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += rail('a retry here prints a second answer', 'danger', inA(lt, L[1]));
      over += say(BOT[0], BOT[1], 'Autopay pays the ...', 'bad', 'bl', inA(lt, L[0] + 1.6) * (lt < L[2] ? 1 : 0));
      over += pill(270, 40, 'text shown: no retry', 'danger', inA(lt, L[1] + .6));
      over += pill(270, 72, 'drop the turn · ask again', 'mint', inA(lt, L[2] + .3));
      over += pill(270, 104, 'no text yet: retry once', 'mint', inA(lt, L[3] + .3));
      var pk = words(c.am.pts, lt, L[0] + .3, L[0] + 1.6, .45) + words(c.ya.pts, lt, L[0] + .9, L[0] + 2.2, .45) + ride(c.am.pts, lt, L[0] + 1.8, .8, 'poison', true, 'rect') +
        ride(c.lh.pts, lt, L[2] + .3, .9, 'empty', true) + ride(c.am.pts, lt, L[3] + .3, .8, 'heavy') + words(c.am.pts, lt, L[3] + 1.2, 99, .45);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    pairs: function (lt, L) {
      var c = chat(lt, { lh: true, n: 20, hiHist: true });
      var over = c.over, cut = cl((lt - L[2] - .3) / .6);
      over += rail('why trim in pairs?', 'ink', inA(lt, L[0]));
      over += pill(-40, -100, 'start with a user message · then alternate', 'violet', inA(lt, L[1] + .4));
      var ROLES = [['user', 'sand'], ['assistant', 'mint'], ['user', 'sand'], ['assistant', 'mint']];
      ROLES.forEach(function (r, i) {
        var a = inA(lt, L[1] + .4 + i * .3); if (i === 0) a *= 1 - cut;
        over += pill(270, -46 + i * 32, r[0], i === 1 && cut > .5 ? 'danger' : r[1], a);
      });
      over += pill(270, 104, 'an answer to a question that is gone', 'danger', inA(lt, L[2] + 1.0));
      var pk = ride(c.lh.pts, lt, L[2] + .3, .9, 'empty', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    limits: function (lt, L) {
      var c = chat(lt, { ya: true, am: lt >= L[1], n: 20, hiModel: during(lt, L, 1, 2) });
      var over = c.over;
      over += rail('Trimming caps the cost. It also forgets.', 'ink', inA(lt, L[0]));
      over += pill(270, 40, 'turn 1: my bill is due on the 20th', 'sand', inA(lt, L[1]));
      over += pill(270, 72, 'turn 15: when is my bill due?', 'sand', inA(lt, L[1] + 1.0));
      over += say(BOT[0], BOT[1] + 6, 'I do not know your due date.', 'bad', 'bl', inA(lt, L[1] + 2.4));
      over += pill(-20, 176, 'summarize old turns, or pin key facts', 'mint', inA(lt, L[2] + .4));
      var pk = ride(c.ya.pts, lt, L[1] + .8, .8, 'msg', false, 'rect') + ride(c.am.pts, lt, L[1] + 1.5, .8, 'heavy') + ride(c.am.pts, lt, L[1] + 2.3, .7, 'back', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var c = chat(lt, { ya: true, am: true, lh: true, n: 20 });
      var over = c.over;
      over += rail('read · append · stream · append · trim · count', 'ink', inA(lt, L[0]));
      over += rail('Every turn, the same way.', 'mint', inA(lt, L[1] + .3), -146);
      var pk = loop(c.ya.pts, lt, L[0], 99, .9, 'msg', false, 'rect') + loop(c.lh.pts, lt, L[0] + .4, 99, .9, 'write', false, 'rect') + loop(c.am.pts, lt, L[0] + .7, 99, 1.1, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = SCN[s.id](lt, L);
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
