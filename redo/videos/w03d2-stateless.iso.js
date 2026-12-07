/* House 3D frames for "The model remembers nothing between calls" (w03d2-stateless).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', forget: 'Two turns', stateless: 'Stateless', resend: 'Send it all again', folder: 'A contractor with no memory', count: 'Count the messages', control: 'Who holds the list', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, y) { return fade(P({ x: 0, y: y == null ? -178 : y, text: text, tone: tone }), a); }  // statements at the top
  function say(x, y, text, tone, tail, a, max) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail, max: max || 210 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function during(lt, L, i, j) { return lt >= L[i] && (j == null || lt < L[j]); }

  // layouts (top-face centres on grid nodes)
  var A = { sam: G.person(-280, -14), app: G.app(-112, 70), model: G.model(84, -28), hist: G.docs(-224, 126), store: G.dot(196, 28, 34) };
  var B = { app: G.app(-168, 56), model: G.model(140, -98) };
  var F = { folder: G.docs(-140, 28), pro: G.person(0, -42), client: G.person(140, 28) };

  // the chat floor: Sam, your code, the model, and (from the resend scene on) the history list
  function chat(lt, o) {
    var sa = D.Connect(A.sam, A.app, { variant: o.sa ? 'solid' : 'dashed' }), am = D.Connect(A.app, A.model, { heads: 'both', variant: o.am ? 'solid' : 'dashed' }),
      ah = D.Connect(A.app, A.hist, { heads: 'both', variant: o.hist ? (o.ah ? 'solid' : 'dashed') : 'off' });
    var ents = D.Person({ x: A.sam.x, y: A.sam.y, role: 'customer', face: 'right', highlight: o.hiSam }) +
      fade(D.Docs({ x: A.hist.x, y: A.hist.y, count: o.count || null, highlight: o.hiHist }), o.hist ? 1 : .3) +
      D.App({ x: A.app.x, y: A.app.y, highlight: o.hiApp }) + D.Model({ x: A.model.x, y: A.model.y, highlight: o.hiModel, glow: o.hiModel });
    var over = name(A.sam, 'Sam', 'user') + name(A.app, 'Your code', 'server') + name(A.model, 'The model', 'zap') + fade(name(A.hist, 'history list', 'file'), o.hist ? 1 : .3);
    return { sa: sa, am: am, ah: ah, links: sa.svg + am.svg + ah.svg, ents: ents, over: over };
  }
  var SAM = [-226, -112], BOT = [214, -128];

  var S = {
    ask: function (lt, L) {
      var c = chat(lt, { sa: true, am: true, hiSam: lt < L[1], hiModel: lt >= L[1] && lt < L[2] });
      var over = c.over;
      over += say(SAM[0], SAM[1], 'My name is Sam.', 'ask', 'bl', inA(lt, L[0] + .3) * (lt < L[1] ? 1 : 0));
      over += say(SAM[0], SAM[1], 'What is my name?', 'ask', 'bl', inA(lt, L[1]));
      over += say(BOT[0], BOT[1], 'Sorry, I do not know your name.', 'bad', 'bl', inA(lt, L[1] + 1.4));
      over += rail('Where does the memory of a chat live?', 'ink', inA(lt, L[2]));
      var pk = ride(c.sa.pts, lt, L[0] + .4, 1.1, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + 1.5, 1.2, 'req') + ride(c.am.pts, lt, L[0] + 2.8, 1.2, 'back', true) +
        ride(c.sa.pts, lt, L[1] + .1, 1.0, 'msg', false, 'rect') + ride(c.am.pts, lt, L[1] + 1.0, 1.0, 'req') + loop(c.am.pts, lt, L[2], 99, 1.4, 'req');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    forget: function (lt, L) {
      var t2 = lt >= L[2];
      var c = chat(lt, { sa: true, am: true, hiSam: during(lt, L, 0, 1) || during(lt, L, 2, 3), hiModel: during(lt, L, 1, 2) || during(lt, L, 3, 4) });
      var over = c.over;
      over += say(SAM[0], SAM[1], t2 ? 'What is my name?' : 'My name is Sam. My bill is due on the 20th.', 'ask', 'bl', t2 ? inA(lt, L[2]) : inA(lt, L[0] + .2));
      over += say(BOT[0], BOT[1], 'Thanks, Sam. Noted: the 20th.', 'bot', 'bl', inA(lt, L[1]) * (t2 ? 0 : 1));
      over += pill(-28, -64, t2 ? 'turn 2 sends 1 message' : 'turn 1 sends 1 message', 'violet', t2 ? inA(lt, L[2]) : inA(lt, L[0] + .4));
      over += pill(250, 40, 'the call is over · nothing stays', 'sand', inA(lt, L[1] + 1.2));
      over += say(BOT[0], BOT[1], 'Sorry, I do not know your name.', 'bad', 'bl', inA(lt, L[3]));
      over += rail('Well. Not the memory we expected.', 'ink', inA(lt, L[4]));
      var pk = ride(c.sa.pts, lt, L[0] + .3, 1.1, 'msg', false, 'rect') + ride(c.am.pts, lt, L[0] + 1.4, 1.2, 'req') + ride(c.am.pts, lt, L[1] + .1, 1.2, 'back', true) +
        ride(c.sa.pts, lt, L[2] + .3, 1.1, 'msg', false, 'rect') + ride(c.am.pts, lt, L[2] + 1.4, 1.2, 'req') + ride(c.am.pts, lt, L[3] + .1, 1.2, 'back', true);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    stateless: function (lt, L) {
      var l = D.Connect(B.app, B.model, { heads: 'both' });
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: during(lt, L, 1, 2) }) + D.Model({ x: B.model.x, y: B.model.y, highlight: lt >= L[2], glow: true });
      var over = name(B.app, 'Your code', 'server') + name(B.model, 'The model', 'zap');
      over += rail('each API call is stateless', 'violet', inA(lt, L[0]));
      over += pill(-196, -64, 'it sees only this one request', 'violet', inA(lt, L[1]));
      over += pill(-10, -64, 'then it forgets', 'danger', inA(lt, L[1] + 1.6));
      over += pill(280, 0, 'text in · text out', 'mint', inA(lt, L[2]));
      over += pill(280, 32, 'nothing inside changes', 'sand', inA(lt, L[2] + 1));
      var pk = loop(l.pts, lt, L[0] + .3, 99, 1.2, 'req') + loop(l.pts, lt, L[0] + 1.0, 99, 1.2, 'back', true);
      return { links: l.svg, ents: ents, packets: pk, over: over };
    },
    resend: function (lt, L) {
      var n = lt < L[1] ? 0 : lt < L[1] + 1.2 ? 1 : lt < L[2] ? 2 : lt < L[3] + 1.4 ? 3 : 4;
      var c = chat(lt, { hist: true, sa: false, am: lt >= L[2], ah: during(lt, L, 1, 2), count: n, hiApp: lt < L[1], hiHist: during(lt, L, 1, 2), hiModel: lt >= L[3] });
      var over = c.over;
      over += rail('a chat that seems to remember is your code', 'violet', inA(lt, L[0]));
      over += pill(-20, 176, 'every turn goes in the list', 'mint', inA(lt, L[1]));
      over += pill(-28, -64, 'turn 2 sends all 3 messages', 'violet', inA(lt, L[2]));
      over += say(BOT[0], BOT[1], 'You are Sam, and your bill is due on the 20th.', 'good', 'bl', inA(lt, L[3]));
      var pk = ride(c.ah.pts, lt, L[1] + .2, 1.0, 'write', false, 'rect') + ride(c.ah.pts, lt, L[1] + 1.2, 1.0, 'write', false, 'rect') +
        loop(c.am.pts, lt, L[2] + .2, L[3] + .2, 1.4, 'heavy', false, 'rect') + ride(c.am.pts, lt, L[3] + .1, 1.2, 'back', true) + ride(c.ah.pts, lt, L[3] + 1.4, 1.0, 'write', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    folder: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, n = on(4) ? (lt < L[4] + 1.2 ? 4 : 3) : 4;
      var a = D.Connect(F.folder, F.pro, {}), b = D.Connect(F.pro, F.client, { variant: on(0) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: F.folder.x, y: F.folder.y, count: n, highlight: during(lt, L, 1, 4) || on(4) }) +
        D.Person({ x: F.pro.x, y: F.pro.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) + D.Person({ x: F.client.x, y: F.client.y, role: 'customer', face: 'left' });
      var over = name(F.folder, 'The folder', 'file') + name(F.pro, 'Contractor', 'user') + name(F.client, 'Client', 'user');
      over += rail('a contractor with no memory', 'sand', inA(lt, L[0]));
      over += pill(270, -110, 'folder = your list of messages', 'violet', inA(lt, L[1]));
      over += pill(270, -78, 'contract on the front = system prompt', 'violet', inA(lt, L[2]));
      over += pill(270, -46, 'visit notes = the messages, in order', 'violet', inA(lt, L[3]));
      over += pill(-140, 150, 'a note left out: that visit never happened', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[0] + .3, L[4], 1.3, 'heavy', false, 'rect') + loop(b.pts, lt, L[0] + 1.0, L[4], 1.3, 'req') + loop(a.pts, lt, L[4] + .6, 99, 1.3, 'heavy', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    count: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, n = on(1) ? 19 : 3;
      var c = chat(lt, { hist: true, sa: false, am: on(1), ah: false, count: n, hiHist: during(lt, L, 1, 2), hiModel: during(lt, L, 2, 3) });
      var over = c.over;
      over += rail('turn 10: how many messages?', 'ink', inA(lt, L[0]) * (on(1) ? 0 : 1));
      over += fade(P({ x: G.pathMid(c.am.pts)[0], y: G.pathMid(c.am.pts)[1] - 30, text: '?', tone: 'ink' }), inA(lt, L[0] + .4) * (on(1) ? 0 : 1));
      over += rail('19 = 18 earlier messages + the new one', 'violet', inA(lt, L[1]));
      over += pill(260, 40, 'all 19, billed again', 'danger', inA(lt, L[2]));
      over += pill(260, 72, 'slower · more expensive', 'sand', inA(lt, L[3]));
      over += pill(260, 104, 'then: past the context window', 'sand', inA(lt, L[3] + 1.4));
      var pk = loop(c.am.pts, lt, L[1] + .3, 99, 2.0, 'heavy', false, 'rect');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    control: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chat(lt, { hist: true, sa: false, am: during(lt, L, 2, 5), ah: during(lt, L, 1, 2), count: 6, hiHist: during(lt, L, 0, 2), hiModel: false });
      var s = D.Connect(A.model, A.store, { heads: 'both', variant: on(2) ? 'solid' : 'off' });
      var ents = c.ents + fade(D.Cylinder({ x: A.store.x, y: A.store.y, mat: 'purple', icon: 'database' }), on(2) ? 1 : 0);
      var over = c.over + fade(name(A.store, 'History at OpenAI', 'database'), inA(lt, L[2]));
      over += rail('your code holds the list: you are in control', 'mint', inA(lt, L[0]));
      over += pill(-20, 176, 'edit · drop · summarize', 'mint', inA(lt, L[1]));
      over += pill(-28, -64, 'saves you some code', 'violet', inA(lt, L[2] + .6));
      over += pill(232, -100, 'saves no money: every earlier token billed', 'danger', inA(lt, L[3]));
      over += pill(232, -68, 'stored for 30 days by default', 'sand', inA(lt, L[4]));
      var pk = loop(c.ah.pts, lt, L[1] + .2, L[2], 1.1, 'write', false, 'rect') + loop(c.am.pts, lt, L[2] + .3, 99, 1.3, 'req') + loop(s.pts, lt, L[2] + 1.0, 99, 1.3, 'heavy', false, 'rect');
      return { links: c.links + s.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = chat(lt, { hist: true, sa: true, am: on(2), ah: on(1), count: 19, hiHist: during(lt, L, 1, 2), hiApp: during(lt, L, 1, 2) });
      var over = c.over;
      over += rail('Where does the memory of a chat live?', 'ink', inA(lt, L[0]) * (on(3) ? 0 : 1));
      over += pill(-20, 176, 'in your code', 'mint', inA(lt, L[1]));
      over += pill(270, 40, 'the whole list, every turn', 'violet', inA(lt, L[2]));
      over += pill(270, 72, 'and you pay for it', 'sand', inA(lt, L[2] + 1.2));
      over += rail('next: roles, and where the rules go', 'sand', inA(lt, L[3]));
      var pk = loop(c.ah.pts, lt, L[1] + .2, 99, 1.3, 'write', true, 'rect') + loop(c.am.pts, lt, L[2] + .2, 99, 1.6, 'heavy', false, 'rect') + loop(c.am.pts, lt, L[2] + 1.0, 99, 1.6, 'back', true);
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
