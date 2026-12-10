/* House 3D frames for "Inside the loop: a run that recovers from a bad ID" (w08d3-recover).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', retry: 'A retry loop', loop: 'The loop', guess: 'Make a guess', choose: 'The step nobody planned',
    memory: 'Memory and the cap', moral: 'The moral' };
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
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function db(o) { return D.Cylinder({ x: o.x, y: o.y, mat: 'purple', icon: 'database' }); }
  function col(items, x, y0, lt, gap) {  // a column of pills, each [text, tone, start]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * (gap || 32), text: it[0], tone: it[1] }), inA(lt, it[2])); }).join('');
  }

  // layouts (top-face centres on grid nodes)
  var R = { app: G.app(-140, -28), svc: G.server(28, 56, 40), bot: G.model(28, 56) };
  var Sy = { app: G.app(28, -14), user: G.person(154, -77), llm: G.model(154, 49), tool: G.tool(-196, 98), db: G.dot(-308, 42, 34) };
  var CALL = { x: 268, y: 170 }, RES = { x: -212, y: -30 };

  var S = {
    ask: function (lt, L) { return sys(lt, L, 'ask'); },
    retry: function (lt, L) {
      var model = lt >= L[2], to = model ? R.bot : R.svc;
      var l = D.Connect(R.app, to, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.App({ x: R.app.x, y: R.app.y, highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Server({ x: R.svc.x, y: R.svc.y, units: 2, mat: 'blue' }), 1 - inA(lt, L[2])) +
        fade(D.Model({ x: R.bot.x, y: R.bot.y, highlight: true, glow: true }), inA(lt, L[2]));
      var over = name(R.app, 'Your code', 'server') + name(to, model ? 'The model' : 'A service', model ? 'zap' : 'server', model ? 'violet' : 'plain');
      over += rail('a retry loop: call, check, maybe go round again', 'sand', inA(lt, L[0]));
      var tries = lt < L[1] ? 0 : Math.min(3, 1 + Math.floor((lt - L[1]) / 1.7));
      if (lt >= L[1] && lt < L[2]) over += P({ x: R.app.x, y: R.app.y - 62, text: 'attempt ' + tries + ' of 3', tone: tries < 3 ? 'sand' : 'mint' });
      over += rail('here the model decides whether to go round again', 'violet', inA(lt, L[2]), 1);
      over += col([['attempt = one model call', 'violet', L[3] + .6], ['history = the message list', 'violet', L[3] + 2.4], ['max attempts = the step cap', 'mint', L[3] + 4.2]], 250, -40, lt);
      var pk = '';
      if (lt >= L[1] && lt < L[2]) {
        var k = (lt - L[1]) % 1.7, last = lt - L[1] >= 3.4;
        pk = k < .8 ? ride(l.pts, k, 0, .8, 'req') : ride(l.pts, k, .8, .8, last ? 'back' : 'poison', true);
      } else pk = loop(l.pts, lt, L[2] + .4, 99, 1.2, 'mine', true) + loop(l.pts, lt, L[2] + 1.0, 99, 1.2, 'msg', false, 'rect');
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    loop: function (lt, L) { return sys(lt, L, 'loop'); },
    guess: function (lt, L) { return sys(lt, L, 'guess'); },
    choose: function (lt, L) { return sys(lt, L, 'choose'); },
    memory: function (lt, L) { return sys(lt, L, 'memory'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the bill helper: user -V-> app -U-> model, app -V-> tools -U-> payment and bill data
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both' });
    var t1 = D.Connect(Sy.app, Sy.tool, { heads: 'both' }), d = D.Connect(Sy.tool, Sy.db, { heads: 'both' });
    var hiL = (k === 'ask' && during(2, 3)) || (k === 'guess' && during(1, 2)) || (k === 'choose' && during(0, 2));
    var hiA = (k === 'loop' && during(1)) || (k === 'memory' && during(2)) || (k === 'moral' && on(2));
    var hiT = (k === 'guess' && during(2)) || (k === 'choose' && during(1, 2));
    var ents = db(Sy.db) + D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hiT }) + D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hiA }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, mat: k === 'guess' && during(1, 3) ? 'orange' : 'blue', highlight: hiL, glow: hiL }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'left' });
    var over = name(Sy.db, 'Payments, bills', 'database') + name(Sy.tool, 'get_payment_status · get_bill') + name(Sy.app, 'Your code', 'server') +
      name(Sy.llm, 'The model', 'zap') + name(Sy.user, 'User', 'user');
    var pk = '', links = c.svg + m.svg + t1.svg + d.svg;
    var Q = 'What happened to my payment 43?';
    if (k === 'ask') {
      over += chat('How much is BILL-1001?', 'ask', span(lt, L[0], L[1]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'one round trip: enough', tone: 'mint' }), span(lt, L[0] + .8, L[1]));
      over += chat(Q, 'ask', inA(lt, L[1]));
      over += fade(P({ x: 290, y: 30, text: 'how many calls?', tone: 'ink' }), inA(lt, L[2]));
      over += railL('it depends on what each call returns', 'sand', inA(lt, L[3]));
      pk = ride(c.pts, lt, L[0], 1.0, 'req') + ride(m.pts, lt, L[0] + 1.0, 1.0, 'msg') + ride(t1.pts, lt, L[0] + 2.0, 0.9, 'mine') +
        ride(c.pts, lt, L[1] + .4, 1.0, 'req') + loop(m.pts, lt, L[3], 99, 1.1, 'mine', true) + loop(t1.pts, lt, L[3] + .6, 99, 1.1, 'mine');
    }
    if (k === 'loop') {
      over += railL('the loop: about 60 lines of code', 'violet', inA(lt, L[0]));
      over += col([['1 · check the guards', 'sand', L[1]], ['2 · call the model, with the tools', 'violet', L[1] + 2.6], ['3 · tool_use? run every tool', 'violet', L[2]],
        ['4 · all results in one message', 'mint', L[2] + 3.2], ['any other stop reason: return', 'ink', L[3] + 1.6]], -250, -116, lt, 28);
      pk = ride(m.pts, lt, L[1] + 2.6, 1.0, 'msg') + loop(m.pts, lt, L[2], 99, 1.0, 'mine', true) + loop(t1.pts, lt, L[2] + .6, 99, 1.0, 'mine') +
        loop(m.pts, lt, L[2] + 3.2, 99, 1.0, 'msg', false, 'rect');
    }
    if (k === 'guess') {
      over += chat(Q, 'ask', 1);
      over += railL('no ID in the right format', 'sand', inA(lt, L[0]));
      over += fade(P({ x: Sy.llm.x + 52, y: Sy.llm.y - 26, text: '?', tone: 'ink' }), span(lt, L[1], L[2]));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'step 1: get_payment_status(43)', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: RES.x, y: RES.y, text: "No record '43'. IDs look like PAY-0042.", tone: 'danger' }), span(lt, L[2] + 2.2, L[3]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'step 2: get_payment_status(PAY-0043)', tone: 'violet' }), inA(lt, L[3] + 2.4));
      over += fade(P({ x: RES.x, y: RES.y, text: 'PAY-0043 · FAILED', tone: 'sand' }), inA(lt, L[3] + 4.6));
      pk = ride(m.pts, lt, L[2], 1.0, 'mine', true) + ride(t1.pts, lt, L[2] + 1.0, 0.9, 'mine') + ride(t1.pts, lt, L[2] + 2.0, 0.9, 'poison', true) +
        ride(m.pts, lt, L[3], 1.0, 'poison') + ride(m.pts, lt, L[3] + 2.4, 1.0, 'mine', true) + ride(t1.pts, lt, L[3] + 3.4, 0.9, 'mine') +
        ride(d.pts, lt, L[3] + 4.0, 0.7, 'mine') + ride(d.pts, lt, L[3] + 4.7, 0.7, 'msg', true, 'rect');
    }
    if (k === 'choose') {
      over += chat(Q, 'ask', 1);
      over += railL('step 3: no code planned it', 'violet', inA(lt, L[0]));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'step 3: get_bill(BILL-1002)', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'BILL-1002 · Metro Water · $41.75', tone: 'mint' }), inA(lt, L[1] + 2.4));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'step 4: end_turn', tone: 'mint' }), inA(lt, L[2]));
      over += chat('Account closed. $41.75 is due.', 'good', inA(lt, L[2] + 1.2), 1);
      over += railL('the model chose the path from the results', 'violet', inA(lt, L[3]), 1);
      pk = ride(m.pts, lt, L[1], 1.0, 'mine', true) + ride(t1.pts, lt, L[1] + 1.0, 0.8, 'mine') + ride(d.pts, lt, L[1] + 1.8, 0.7, 'mine') +
        ride(d.pts, lt, L[1] + 2.5, 0.7, 'msg', true, 'rect') + ride(m.pts, lt, L[2], 1.0, 'back', true) + ride(c.pts, lt, L[2] + 1.0, 0.9, 'back', true);
    }
    if (k === 'memory') {
      var M = [['user: the question', 'sand'], ['assistant: tool_use', 'violet'], ['tool: error', 'danger'], ['assistant: tool_use', 'violet'],
        ['tool: FAILED', 'sand'], ['assistant: tool_use', 'violet'], ['tool: the bill', 'mint']];
      over += railL('the memory: the message list', 'violet', inA(lt, L[0]));
      over += col(M.map(function (it, i) { return [it[0], it[1], L[0] + .6 + i * .45]; }), 300, -96, lt, 26);
      over += fade(P({ x: 300, y: 96, text: 'each call sends them all', tone: 'sand' }), inA(lt, L[1] + 2.4));
      over += fade(P({ x: RES.x, y: RES.y, text: 'this run: 4 model calls', tone: 'sand' }), inA(lt, L[2]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'cap 3: stops before the answer', tone: 'danger' }), span(lt, L[2] + 1.8, L[3]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'no cap + "43" forever: never stops', tone: 'danger' }), inA(lt, L[3]));
      over += railL('pick a cap above normal runs, and log each hit', 'mint', inA(lt, L[3] + 3.4), 1);
      pk = loop(m.pts, lt, L[0] + .6, L[2] + 1.8, 1.1, 'msg', false, 'rect') + loop(m.pts, lt, L[3], 99, 0.9, 'mine', true) + loop(t1.pts, lt, L[3] + .4, 99, 0.9, 'poison', true);
    }
    if (k === 'moral') {
      over += railL('How many calls does a question need?', 'ink', span(lt, L[0], L[3]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'nobody knows in advance', tone: 'sand' }), inA(lt, L[1]));
      over += col([['the loop: your code', 'mint', L[2]], ['the guards: your code', 'mint', L[2] + .9], ['the memory: the message list', 'mint', L[2] + 1.8]], 290, 132, lt);
      over += railL('next: every way a loop can stop', 'sand', inA(lt, L[3]), 1);
      pk = loop(m.pts, lt, L[1], 99, 1.3, 'mine', true) + loop(t1.pts, lt, L[1] + .7, 99, 1.3, 'mine') + loop(m.pts, lt, L[1] + 1.4, 99, 1.3, 'msg', false, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
