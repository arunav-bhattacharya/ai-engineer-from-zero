/* House 3D frames for "One HTTP front door, and settings for a container" (w13d3-door).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', kitchen: 'Opening time', door: 'One front door', predict: 'Make a guess',
    break: 'Keep the old threshold?', index: 'A new index', guard: 'The limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // the reviewer 12 cells up the -U line from the helper's container; hosted models 8 cells along V, Ollama on the Mac
  // 8 along U, Secret Manager 8 along -V
  var Sy = { user: G.person(-280, -56), box: G.container(-112, 28), model: G.model(0, -28), mac: G.model(0, 84), vault: G.vault(-224, 84) };
  // the analogy: a guest, the host, the lights (a power strip that is on), the kitchen (an hourglass) and an electrician
  var An = { guest: G.person(-280, -28), host: G.person(-196, 14), lights: G.socket(-112, -28, 4), kitchen: G.hourglass(-112, 56), elec: G.person(-28, 14) };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -92, LOW = { x: 40, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };

  // the floor; o: hi {...}, cut (Ollama out of reach), hosted (the hosted models are in use), keys (Secret Manager feeds keys)
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {};
    var uc = D.Connect(Sy.user, Sy.box, { heads: 'both', variant: hi.uc ? 'solid' : 'dashed' }),
      cm = D.Connect(Sy.box, Sy.model, { heads: 'both', variant: !o.hosted ? 'off' : (hi.model ? 'solid' : 'dashed') }),
      cx = D.Connect(Sy.box, Sy.mac, { heads: 'end', variant: o.cut ? 'cut' : (hi.mac ? 'solid' : 'dashed') }),
      vc = D.Connect(Sy.vault, Sy.box, { heads: 'end', variant: o.keys ? 'dashed' : 'off' });
    var links = uc.svg + cm.svg + cx.svg + vc.svg;
    var ents = D.Model({ x: Sy.mac.x, y: Sy.mac.y, dim: !!o.cut, highlight: hi.mac }) +
      D.Vault({ x: Sy.vault.x, y: Sy.vault.y, dim: !o.keys }) +
      D.Container({ x: Sy.box.x, y: Sy.box.y, label: 'helper', highlight: hi.box }) +
      D.Model({ x: Sy.model.x, y: Sy.model.y, highlight: hi.model, glow: hi.model, dim: !o.hosted }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: Sy.user.x - 66, y: Sy.user.y + 20, text: 'a reviewer', tone: tone('user') }) +
      P({ x: Sy.box.x - 4, y: G.under(Sy.box), text: 'the helper', tone: tone('box') }) +
      P({ x: Sy.model.x + 84, y: Sy.model.y - 4, text: 'hosted models', tone: tone('model') }) +
      P({ x: Sy.mac.x + 6, y: G.under(Sy.mac) + 4, text: 'Ollama on your Mac', tone: o.cut ? 'danger' : tone('mac') }) +
      P({ x: Sy.vault.x, y: G.under(Sy.vault), text: 'Secret Manager', tone: 'plain' });
    return { links: links, ents: ents, over: over, uc: uc, cm: cm, cx: cx };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hi: { user: lt < L[1], box: lt >= L[1], mac: lt >= L[0] + 1 && lt < L[1] } });
      var over = pill(R(0), 'only in your terminal', 'sand', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'a reviewer needs a link', 'violet', inA(lt, L[0] + 3.2));
      over += pill(R(2), 'FastAPI: functions become endpoints', 'mint', inA(lt, L[1] + 1.4));
      over += pill(LOW, 'what does the helper need first?', 'ink', inA(lt, L[2] + .6));
      var pk = ride(F.cx.pts, lt, L[0] + 1.2, .9, 'msg') + ride(F.uc.pts, lt, L[1] + .6, .9, 'req');
      return out(F, pk, over);
    },
    kitchen: function (lt, L) {
      var gh = D.Connect(An.guest, An.host, { heads: 'end', variant: lt >= L[1] && lt < L[2] ? 'solid' : 'dashed' }),
        hl = D.Connect(An.host, An.lights, { heads: 'end', variant: lt >= L[2] + 2 && lt < L[2] + 6 ? 'solid' : 'dashed' }),
        hk = D.Connect(An.host, An.kitchen, { heads: 'end', variant: lt >= L[2] + 6 ? 'solid' : 'dashed' }),
        le = D.Connect(An.lights, An.elec, { heads: 'end', variant: 'off' });
      var hiL = lt >= L[0] && lt < L[0] + 3 || lt >= L[2] + 2 && lt < L[2] + 6, hiK = lt >= L[0] + 3 && lt < L[1] || lt >= L[2] + 6;
      var ents = D.Person({ x: An.elec.x, y: An.elec.y, role: 'engineer', face: 'left', dim: lt < L[1] + 3 }) +
        D.Hourglass({ x: An.kitchen.x, y: An.kitchen.y, highlight: hiK }) +
        D.Socket({ x: An.lights.x, y: An.lights.y, ports: 4, on: true, highlight: hiL }) +
        D.Person({ x: An.host.x, y: An.host.y, role: 'agent', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Person({ x: An.guest.x, y: An.guest.y, role: 'customer', face: 'right' });
      var over = P({ x: An.guest.x - 56, y: An.guest.y + 20, text: 'a guest', tone: 'plain' }) +
        P({ x: An.host.x - 10, y: An.host.y + 60, text: 'the host', tone: lt >= L[1] && lt < L[2] ? 'mint' : 'plain' }) +
        P({ x: An.lights.x + 6, y: An.lights.y - 26, text: 'the lights: on', tone: hiL ? 'mint' : 'plain' }) +
        P({ x: An.kitchen.x + 4, y: An.kitchen.y + 56, text: 'the kitchen: still preps', tone: hiK ? 'sand' : 'plain' }) +
        fade(P({ x: An.elec.x + 10, y: An.elec.y + 60, text: 'no electrician', tone: 'plain' }), inA(lt, L[1] + 3));
      over += pill(TOP, 'a restaurant at opening time', 'sand', inA(lt, L[0] + .4));
      over += pill(R(0), 'the lights = /health: alive?', 'violet', inA(lt, L[2] + 2.0));
      over += pill(R(1), 'the kitchen = /ready: can it serve?', 'violet', inA(lt, L[2] + 5.0));
      over += pill(R(2), 'dead: restart · not ready: wait', 'mint', inA(lt, L[2] + 8.4));
      var pk = ride(gh.pts, lt, L[1] + .4, .9, 'req') + ride(hl.pts, lt, L[2] + 2.2, .9, 'msg') + ride(hk.pts, lt, L[2] + 6.2, .9, 'msg');
      return { links: gh.svg + hl.svg + hk.svg + le.svg, ents: ents, packets: pk, over: over };
    },
    door: function (lt, L) {
      var F = floor(lt, { hi: { box: true, uc: true, user: lt >= L[2] + 3 } });
      var over = pill(R(0), 'POST /chat: one turn, a trace id', 'mint', inA(lt, L[0] + 1.2));
      over += pill(R(1), 'POST /approve: a person taps', 'mint', inA(lt, L[1] + .4));
      over += pill(R(2), 'no model on this path', 'violet', inA(lt, L[1] + 3.0));
      over += pill(R(3), 'GET /health · GET /ready', 'violet', inA(lt, L[2] + .4));
      over += pill(R(4), 'X-Demo-Key: a shared passcode', 'sand', inA(lt, L[2] + 3.0));
      var pk = ride(F.uc.pts, lt, L[0] + 1.2, .9, 'req') + ride(F.uc.pts, lt, L[0] + 2.2, .9, 'back', true) + ride(F.uc.pts, lt, L[1] + .6, .9, 'req') +
        ride(F.uc.pts, lt, L[2] + 3.2, .9, 'poison');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[1], hosted = lt >= L[2];
      var F = floor(lt, { cut: reveal, hosted: hosted, hi: { box: lt < L[1], mac: lt < L[1], model: hosted } });
      var over = pill(R(0), 'the helper now runs in a container', 'sand', inA(lt, L[0] + .6));
      over += pill(R(1), 'llm.py calls localhost:11434', 'ink', inA(lt, L[0] + 3.0));
      over += pill(LOW, 'what does localhost reach?', 'ink', span(lt, L[0] + 5.4, L[1]));
      over += pill(R(2), 'localhost: the container itself', 'danger', inA(lt, L[1] + .4));
      over += pill(R(3), 'router and answers: gpt-6-luna', 'mint', inA(lt, L[2] + 1.8));
      over += pill(R(4), 'agent and screen: Claude Haiku', 'mint', inA(lt, L[2] + 4.0));
      var pk = ride(F.cx.pts, lt, L[0] + 3.2, 1.0, 'msg') + (reveal ? ride(F.cx.pts, lt, L[1] + .3, .8, 'poison', true) : '') +
        (hosted ? ride(F.cm.pts, lt, L[2] + 1.8, .9, 'msg') + ride(F.cm.pts, lt, L[2] + 2.8, .9, 'back', true) : '');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var F = floor(lt, { cut: true, hosted: true, hi: { model: lt >= L[1] && lt < L[2], box: lt >= L[2] } });
      var gauge = fade(D.Gauge({ x: 168, y: 112, value: lt < L[1] + 4 ? .5 : .9, highlight: lt >= L[1] }), inA(lt, L[0] + 1.0));
      var over = pill(TOP, 'keep the old 0.5 threshold?', 'sand', inA(lt, L[0] + .4));
      over += fade(P({ x: 176, y: 160, text: 'min score: 0.5', tone: lt >= L[1] + 4 ? 'danger' : 'plain' }), inA(lt, L[0] + 1.0));
      over += pill(R(0), 'made up: good chunks score 0.45', 'ink', inA(lt, L[1] + 1.4));
      over += pill(R(1), 'every fair question: refused', 'danger', inA(lt, L[1] + 5.0));
      over += pill(R(2), 'each model: its own score scale', 'violet', inA(lt, L[2] + .6));
      var pk = ride(F.cm.pts, lt, L[1] + .4, .9, 'msg') + ride(F.cm.pts, lt, L[1] + 1.3, .9, 'back', true) + ride(F.uc.pts, lt, L[1] + 5.2, .9, 'poison', true);
      return { links: F.links, ents: F.ents + gauge, packets: pk, over: F.over + over };
    },
    index: function (lt, L) {
      var F = floor(lt, { cut: true, hosted: true, hi: { model: lt < L[1], box: lt >= L[1] && lt < L[2], uc: lt >= L[2] } });
      var over = pill(R(0), 'search with the model of the index', 'violet', inA(lt, L[0] + .8));
      over += pill(R(1), 'index: text-embedding-3-small', 'mint', inA(lt, L[0] + 4.4));
      over += pill(R(2), 'threshold: HELPER_MIN_SCORE', 'mint', inA(lt, L[1] + .4));
      over += pill(R(3), 'set it from an eval run', 'sand', inA(lt, L[2] + .6));
      var pk = ride(F.cm.pts, lt, L[0] + 4.6, .9, 'msg') + ride(F.cm.pts, lt, L[0] + 5.5, .9, 'back', true) + ride(F.uc.pts, lt, L[2] + 1.0, .9, 'req');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { cut: true, hosted: true, hi: { user: lt < L[1], uc: lt >= L[1] } });
      var over = pill(R(0), 'a real app: the user from login', 'violet', inA(lt, L[0] + 1.0));
      over += pill(R(1), 'the demo: one fake user, fixed', 'sand', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'the passcode is shared', 'danger', inA(lt, L[1] + .4));
      over += pill(R(3), 'keep a spend limit per provider', 'mint', inA(lt, L[1] + 3.0));
      var pk = ride(F.uc.pts, lt, L[1] + .6, .9, 'req');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { cut: true, hosted: true, keys: lt >= L[2], hi: { box: lt < L[1], uc: lt < L[1], model: lt >= L[1] && lt < L[2] } });
      var over = pill(TOP, 'what does the helper need first?', 'ink', inA(lt, L[0] + .4));
      over += pill(R(0), 'one door: health, ready, passcode', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'localhost is the container', 'violet', inA(lt, L[1] + .4));
      over += pill(R(2), 'hosted models, evaluated as shipped', 'mint', inA(lt, L[1] + 3.4));
      over += pill(LOW, 'Next: a small image with no secrets in it', 'sand', inA(lt, L[2]));
      var pk = ride(F.uc.pts, lt, L[0] + 2.4, .9, 'req') + ride(F.cm.pts, lt, L[1] + 3.4, .9, 'msg');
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
