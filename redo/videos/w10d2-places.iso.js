/* House 3D frames for "Fast checks, and the three places they sit" (w10d2-places).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', alarm: 'The smoke detector', fast: 'A fast check', predict: 'Make a guess',
    places: 'Three places', trip: 'The tripwire', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function bubble(at, text, tone, a, max) { return fade(Say({ x: at.x, y: at.y, text: text, tone: tone, tail: 'bl', max: max || 170 }), a); }

  // the customer and the bot at the side corners of a diamond with 8-cell edges: the request runs along the lower edges,
  // through the input check, and the reply along the upper edges, through the output check. The model is 8 cells along V
  // from the bot, the tool check and the payment tool 6 and 12 cells along U; the small topic model 8 cells down -V from the input check.
  var Sy = { user: G.person(-308, 0), inG: G.gate(-196, 56), outG: G.gate(-196, -56), app: G.app(-84, 0), model: G.model(28, -56),
    toolG: G.gate(0, 42), tool: G.tool(84, 84), side: G.model(-308, 112) };
  // the analogy: the cook, the smoke detector 8 cells along U, then 8 along V the hourglass of "later", and 8 more the taste review
  var Ks = { cook: G.person(-280, -14), det: G.gate(-168, 42), wait: G.hourglass(-56, -14), review: G.form(56, -70) };
  var USER_SAY = { x: -395, y: -80 }, BOT_SAY = { x: -150, y: -110 };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -60, LOW = { x: 20, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var CARD = 'My card is 4111 1111 1111 1111.';

  // the floor; o: gates (false: no checks yet), out (the output check), tool (the tool chain), side (0 to 1), st {inG, outG, toolG}, pn {k: [text, tone]}, hi {...}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, st = o.st || {}, pn = o.pn || {}, hot = o.hot || [];
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var F = { am: D.Connect(Sy.app, Sy.model, { heads: 'both', variant: v('am') }) };
    if (o.gates === false) { F.rq = D.Connect(Sy.user, Sy.app, { heads: 'end', variant: v('rq') }); F.rp = D.Connect(Sy.app, Sy.user, { heads: 'end', variant: v('rp') }); }
    else {
      F.ci = D.Connect(Sy.user, Sy.inG, { heads: 'end', variant: v('ci') }); F.ia = D.Connect(Sy.inG, Sy.app, { heads: 'end', variant: v('ia') });
      if (o.out) { F.ao = D.Connect(Sy.app, Sy.outG, { heads: 'end', variant: v('ao') }); F.oc = D.Connect(Sy.outG, Sy.user, { heads: 'end', variant: v('oc') }); }
      else F.rp = D.Connect(Sy.app, Sy.user, { heads: 'end', variant: v('rp') });
    }
    if (o.tool) { F.at = D.Connect(Sy.app, Sy.toolG, { heads: 'end', variant: v('at') }); F.tt = D.Connect(Sy.toolG, Sy.tool, { heads: 'end', variant: v('tt') }); }
    var sa = o.side || 0;
    if (sa) F.is = D.Connect(Sy.inG, Sy.side, { heads: 'both', variant: v('is') });
    var links = Object.keys(F).map(function (k) { return k === 'is' ? fade(F[k].svg, sa) : F[k].svg; }).join('');
    var gate = function (k) { return D.Gate({ x: Sy[k].x, y: Sy[k].y, state: st[k] || 'open', highlight: hi[k] }); };
    var ents = (sa ? fade(D.Model({ x: Sy.side.x, y: Sy.side.y, highlight: hi.side, glow: hi.side }), sa) : '') +
      (o.tool ? D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hi.tool }) + gate('toolG') : '') +
      (o.gates === false ? '' : gate('inG')) + D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hi.app }) + (o.out ? gate('outG') : '') +
      D.Model({ x: Sy.model.x, y: Sy.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var nm = function (k, text, dx) { var p = pn[k] || [text, tone(k)]; return name(Sy[k], p[0], null, p[1], dx); };
    var over = name(Sy.user, 'Customer', 'user', tone('user')) + nm('app', 'Bill-pay bot') + P({ x: Sy.model.x + 76, y: Sy.model.y - 4, text: 'The model', tone: tone('model') });
    if (o.gates !== false) over += nm('inG', 'input check', 34);
    if (o.out) over += nm('outG', 'output check');
    if (o.tool) over += nm('toolG', 'tool check') + nm('tool', 'payment tool');
    if (sa) over += fade(nm('side', 'small topic model'), sa);
    F.links = links; F.ents = ents; F.over = over;
    return F;
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function inbound(F, lt, t0, kind) { return ride(F.ci.pts, lt, t0, .8, kind || 'req') + ride(F.ia.pts, lt, t0 + .8, .8, kind || 'req'); }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { gates: false, hot: lt < L[1] ? ['rq'] : ['am', 'rp'], hi: { user: lt < L[0] + 2.4, model: lt >= L[1] && lt < L[1] + 2.6 } });
      var over = bubble(USER_SAY, CARD, 'ask', span(lt, L[0] + 3.0, L[1]));
      over += bubble(BOT_SAY, 'Your card 4111 1111 1111 1111 is on file.', 'bad', span(lt, L[1] + 3.0, L[2]), 200);
      over += pill(R(0), 'prompt: never repeat a card number', 'violet', inA(lt, L[0] + .6));
      over += pill(R(1), 'the model obeys almost every time', 'mint', inA(lt, L[1] + .2));
      over += pill(R(2), 'one echo: a real incident', 'danger', inA(lt, L[1] + 3.0));
      over += pill(LOW, 'where does a real check belong, and what may it cost?', 'ink', inA(lt, L[2]));
      var pk = ride(F.rq.pts, lt, L[0] + 3.2, 1.4, 'poison') + ride(F.am.pts, lt, L[1] + .2, .8, 'msg') + ride(F.am.pts, lt, L[1] + 1.0, .8, 'back', true) +
        ride(F.rp.pts, lt, L[1] + 3.0, 1.4, 'poison');
      return out(F, pk, over);
    },
    alarm: function (lt, L) {
      var cd = D.Connect(Ks.cook, Ks.det, { heads: 'end' }), dw = D.Connect(Ks.det, Ks.wait, { heads: 'end', variant: 'dashed' }),
        wr = D.Connect(Ks.wait, Ks.review, { heads: 'end', variant: 'dashed' });
      var smoke = lt >= L[0] + 3.6 && lt < L[1] + 3.0 || lt >= L[3];
      var later = inA(lt, L[2]);
      var links = cd.svg + fade(dw.svg + wr.svg, later);
      var ents = fade(D.Form({ x: Ks.review.x, y: Ks.review.y, title: 'TASTE', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'bad' }], highlight: lt >= L[2] + 2.0 && lt < L[3] }), later) +
        fade(D.Hourglass({ x: Ks.wait.x, y: Ks.wait.y }), later) +
        D.Gate({ x: Ks.det.x, y: Ks.det.y, state: smoke ? 'closed' : 'open', highlight: lt < L[2] }) +
        D.Person({ x: Ks.cook.x, y: Ks.cook.y, role: 'person', face: 'right' });
      var over = name(Ks.cook, 'The cook', 'user') + name(Ks.det, smoke ? 'smoke detector: beep' : 'smoke detector', 'zap', smoke ? 'danger' : 'mint', 30) +
        fade(name(Ks.wait, 'later', 'clock') + name(Ks.review, 'the taste review', null, lt >= L[2] + 2.0 && lt < L[3] ? 'mint' : 'plain'), later);
      over += pill(TOP, 'a smoke detector: cheap, always on, instant', 'sand', inA(lt, L[0] + .4));
      over += pill(R(0), 'the detector = a guardrail', 'violet', inA(lt, L[1] + 1.4));
      over += pill(R(1), 'smoke = a clear, costly failure', 'violet', inA(lt, L[1] + 3.0));
      over += pill(R(2), 'the taste review = an evaluator', 'violet', inA(lt, L[2] + 4.0));
      over += pill(R(3), 'clever words never fool a detector', 'mint', inA(lt, L[3] + 1.8));
      over += pill(R(4), 'a guardrail with a model can be fooled', 'danger', inA(lt, L[3] + 3.6));
      var pk = ride(cd.pts, lt, L[0] + 2.6, 1.0, 'poison') + ride(cd.pts, lt, L[3] + .3, 1.0, 'poison') +
        ride(dw.pts, lt, L[2] + .8, 1.2, 'mine') + ride(wr.pts, lt, L[2] + 2.0, 1.2, 'mine');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    fast: function (lt, L) {
      var shut = lt >= L[1] + .9;
      var F = floor(lt, { hot: ['ci'], hi: { inG: true }, st: { inG: shut ? 'closed' : 'open' }, pn: shut ? { inG: ['input check: card number', 'danger'] } : {} });
      var over = bubble(USER_SAY, CARD, 'ask', span(lt, L[1], L[2]));
      over += pill(R(0), 'a check inside the request', 'violet', inA(lt, L[0] + .4));
      over += pill(R(1), 'the customer waits: keep it cheap', 'sand', inA(lt, L[0] + 2.6));
      over += pill(R(2), 'regex: 16 digits · microseconds', 'mint', inA(lt, L[1] + 1.4));
      over += pill(R(3), 'people can argue: an evaluator', 'sand', inA(lt, L[2] + 2.4));
      over += pill(R(4), 'agreed in one second: a guardrail', 'mint', inA(lt, L[2] + 5.4));
      var pk = inbound(F, lt, L[0] + .6) + ride(F.ci.pts, lt, L[1] + .1, .8, 'poison');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var sa = inA(lt, L[0] + 2.0), shown = lt >= L[2];
      var F = floor(lt, { side: sa, hot: ['ci', 'is'], hi: { inG: lt < L[0] + 4.4 || lt >= L[3], side: lt >= L[0] + 4.4 && lt < L[3] } });
      var over = pill(R(0), 'code check: under 0.001 ms', 'mint', inA(lt, L[0] + 4.0));
      over += pill(R(1), 'model check: hundreds of ms', 'danger', inA(lt, L[2] + 3.4));
      over += pill(LOW, 'how much slower is the model check?', 'ink', span(lt, L[1], L[2]));
      over += pill(LOW, 'about 100,000 times slower, or more', 'danger', inA(lt, L[2]));
      over += pill(R(2), 'model check: after the code checks', 'violet', inA(lt, L[3] + .3));
      over += pill(R(3), 'most bad requests never reach it', 'mint', inA(lt, L[3] + 3.0));
      var pk = ride(F.ci.pts, lt, L[0] + 3.0, .8, 'req') + (F.is ? ride(F.is.pts, lt, L[0] + 4.4, 1.6, 'msg') + ride(F.is.pts, lt, L[0] + 6.0, 1.6, 'back', true) : '') +
        (shown ? ride(F.is.pts, lt, L[2] + 3.4, 1.6, 'msg') : '') + ride(F.ci.pts, lt, L[3] + 3.0, .8, 'poison');
      return out(F, pk, over);
    },
    places: function (lt, L) {
      var k = lt < L[1] ? 0 : lt < L[2] ? 1 : 2;
      var F = floor(lt, { out: true, tool: true, hot: [['ci', 'ia'], ['ao', 'oc'], ['at', 'tt']][k],
        hi: [{ inG: true }, { outG: true }, { toolG: true, tool: lt >= L[2] + 3.2 }][k] });
      var over = pill(TOP, 'three places to check', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'input: before the model sees it', 'violet', inA(lt, L[0] + 2.0));
      over += pill(R(1), 'output: before the customer sees it', 'violet', inA(lt, L[1] + .6));
      over += pill(R(2), 'tool: the arguments, first', 'violet', inA(lt, L[2] + 1.2));
      over += pill(R(3), 'tool: the result, after', 'violet', inA(lt, L[2] + 4.0));
      var pk = inbound(F, lt, L[0] + 1.4) + ride(F.ao.pts, lt, L[1] + .4, .8, 'back') + ride(F.oc.pts, lt, L[1] + 1.2, .8, 'back') +
        ride(F.at.pts, lt, L[2] + .8, .8, 'msg') + ride(F.tt.pts, lt, L[2] + 1.6, .8, 'msg') + ride(F.tt.pts, lt, L[2] + 3.6, .8, 'back', true) + ride(F.at.pts, lt, L[2] + 4.4, .8, 'back', true);
      return out(F, pk, over);
    },
    trip: function (lt, L) {
      var late = lt >= L[1] + 4.6 && lt < L[2], first = lt >= L[2];
      var shut = lt < L[1] || late || first;
      var pn = lt < L[1] ? { inG: ['input check: tripwire', 'danger'] } : late ? { inG: ['input check: tripwire, too late', 'danger'], tool: ['payment scheduled', 'danger'] }
        : first ? { inG: ['input check: first', 'mint'] } : { inG: ['input check: in parallel', 'sand'] };
      if (lt >= L[1] + 3.6 && lt < L[2]) pn.tool = ['payment scheduled', 'danger'];
      var F = floor(lt, { out: true, tool: true, st: { inG: shut ? 'closed' : 'open' }, pn: pn,
        hot: lt < L[1] || first ? ['ci'] : ['ci', 'ia', 'at', 'tt'], hi: { inG: true, tool: lt >= L[1] + 3.6 && lt < L[2] } });
      var over = pill(R(0), 'tripwire: the run halts', 'danger', inA(lt, L[0] + 2.6));
      over += pill(R(1), 'default: in parallel with the agent', 'sand', inA(lt, L[1] + .6));
      over += pill(R(2), 'the payment runs first', 'danger', inA(lt, L[1] + 4.0));
      over += pill(R(3), 'run_in_parallel=False', 'mint', inA(lt, L[2] + 1.4));
      over += pill(R(4), 'the check finishes first', 'mint', inA(lt, L[2] + 3.4));
      var pk = ride(F.ci.pts, lt, L[0] + 1.6, .8, 'poison') + inbound(F, lt, L[1] + 1.6, 'poison') + ride(F.at.pts, lt, L[1] + 3.2, .6, 'msg') + ride(F.tt.pts, lt, L[1] + 3.8, .6, 'msg') +
        ride(F.ci.pts, lt, L[2] + .6, .8, 'poison');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { out: true, tool: true, st: { toolG: lt >= L[1] + 3.0 ? 'closed' : 'open' },
        hot: lt < L[1] ? ['ci', 'ao', 'at'] : ['ci', 'at'], hi: { inG: lt < L[1] + 3.0, outG: lt < L[1], toolG: lt < L[1] || lt >= L[1] + 3.0 } });
      var over = pill(TOP, 'where does a check belong?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'in your code: input, output, each tool', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'code checks first, a model check after', 'violet', inA(lt, L[1] + .3));
      over += pill(R(2), 'money moves: the check blocks first', 'mint', inA(lt, L[1] + 3.0));
      over += pill(LOW, 'Next: three layers, and what to do when one fails', 'sand', inA(lt, L[2]));
      var pk = inbound(F, lt, L[0] + .6) + ride(F.at.pts, lt, L[1] + 3.2, .8, 'msg');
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
