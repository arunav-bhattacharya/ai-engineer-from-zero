/* House 3D frames for "Price the failures, then name the kind" (w13d6-price).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', leaks: 'Three leaks', price: 'Fail rate times cost', predict: 'Make a guess',
    break: 'Say it louder?', ladder: 'The cheapest check', guard: 'The limits', moral: 'The moral' };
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

  // you run the suite 8 cells down U; the compare script 8 cells up V from it prices failures with coins 10 cells down
  // its U line; in front, the suite asks the model 8 cells down U, the router prompt feeds it along V, gate 2 checks it along V
  var Sy = { you: G.person(-280, -56), suite: G.table(-168, 0, 4, 3), cmp: G.scales(-56, -56), cost: G.coins(84, 14, 3),
    model: G.model(-56, 56), prompt: G.docs(-168, 112), gate: G.gate(56, 0) };
  // the analogy: three buckets under three leaks on one U line, each with its damage in coins 4 cells up V
  var An = { b: [G.bucket(-252, -70), G.bucket(-140, -14), G.bucket(-28, 42)],
    c: [G.coins(-196, -98, 1), G.coins(-84, -42, 1), G.coins(28, 14, 1)] };
  var TOP = { x: 40, y: -188 }, RX = 272, RY = -92, LOW = { x: 40, y: 214 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };

  // the floor; o: hi {...}, front (the model, the prompt and gate 2), cost (coins), status (per suite row), gate ('open')
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {};
    var ys = D.Connect(Sy.you, Sy.suite, { heads: 'end', variant: hi.ys ? 'solid' : 'dashed' }),
      sc = D.Connect(Sy.suite, Sy.cmp, { heads: 'end', variant: hi.sc ? 'solid' : 'dashed' }),
      ck = D.Connect(Sy.cmp, Sy.cost, { heads: 'end', variant: hi.ck ? 'solid' : 'dashed' }),
      sm = D.Connect(Sy.suite, Sy.model, { heads: 'end', variant: hi.sm ? 'solid' : 'dashed' }),
      pm = D.Connect(Sy.prompt, Sy.model, { heads: 'end', variant: hi.pm ? 'solid' : 'dashed' }),
      mg = D.Connect(Sy.model, Sy.gate, { heads: 'end', variant: hi.mg ? 'solid' : 'dashed' });
    var links = ys.svg + sc.svg + (o.cost ? ck.svg : '') + (o.front ? sm.svg + pm.svg + mg.svg : '');
    var ents = D.Scales({ x: Sy.cmp.x, y: Sy.cmp.y, highlight: hi.cmp }) +
      D.Person({ x: Sy.you.x, y: Sy.you.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.you });
    if (o.cost) ents += D.Coins({ x: Sy.cost.x, y: Sy.cost.y, stacks: [6, 6, 2], highlight: hi.cost });
    ents += D.Table({ x: Sy.suite.x, y: Sy.suite.y, rows: 4, cols: 3, status: o.status || ['ok', 'bad', 'bad', 'bad'], hl: o.hl, highlight: hi.suite });
    if (o.front) ents += D.Gate({ x: Sy.gate.x, y: Sy.gate.y, state: o.gate || 'closed', highlight: hi.gate }) +
      D.Model({ x: Sy.model.x, y: Sy.model.y, highlight: hi.model, glow: hi.model }) +
      D.Docs({ x: Sy.prompt.x, y: Sy.prompt.y, highlight: hi.prompt });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: Sy.you.x - 50, y: Sy.you.y + 20, text: 'you', tone: 'plain' }) +
      P({ x: Sy.suite.x - 4, y: G.under(Sy.suite) + 6, text: 'the eval suite', tone: tone('suite') }) +
      P({ x: Sy.cmp.x + 90, y: Sy.cmp.y - 8, text: 'compare.py', tone: tone('cmp') });
    if (o.cost) over += P({ x: Sy.cost.x, y: G.under(Sy.cost) + 6, text: 'fail rate × cost', tone: tone('cost') });
    if (o.front) over += P({ x: Sy.model.x + 70, y: Sy.model.y + 14, text: 'the helper', tone: tone('model') }) +
      P({ x: Sy.prompt.x - 6, y: G.under(Sy.prompt) + 2, text: 'router prompt', tone: tone('prompt') }) +
      P({ x: Sy.gate.x + 56, y: Sy.gate.y - 12, text: 'gate 2', tone: tone('gate') });
    return { links: links, ents: ents, over: over, ys: ys, sc: sc, ck: ck, sm: sm, pm: pm, mg: mg };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }

  var S = {
    ask: function (lt, L) {
      var F = floor(lt, { hl: lt >= L[1] ? [1, 2, 3] : null, hi: { ys: lt < L[1], suite: lt >= L[1] } });
      var over = pill(R(0), 'late-fee: fails 1 time in 3', 'danger', inA(lt, L[1] + .4));
      over += pill(R(1), 'max-payment: the wrong path', 'danger', inA(lt, L[1] + 2.6));
      over += pill(R(2), 'bitcoin: the wrong path', 'danger', inA(lt, L[1] + 4.0));
      over += pill(LOW, 'which failure comes first?', 'ink', inA(lt, L[2] + 2.2));
      var pk = ride(F.ys.pts, lt, L[0] + .4, 1.0, 'req');
      return out(F, pk, over);
    },
    leaks: function (lt, L) {
      var fills = [.9, .5, .2], stacks = [1, 3, 9], names = ['the tap: all day', 'a damp corner', 'the roof: in a storm'];
      var rank = ['3rd', '2nd', '1st'], ents = '', over = '';
      for (var i = 0; i < 3; i++) {
        var b = An.b[i], c = An.c[i], a = inA(lt, L[0] + 2.2 + i * 1.6), hot = lt >= L[2] + 1.6 && i === 2;
        ents += fade(D.Bucket({ x: b.x, y: b.y, fill: fills[i], drip: i < 2 || lt >= L[0] + 6, highlight: hot }), a);
        ents += fade(D.Coins({ x: c.x, y: c.y, stacks: [stacks[i]], highlight: hot }), inA(lt, L[1] + 5.0));
        over += pill({ x: b.x - 6, y: G.under(b) + 8 }, names[i], 'plain', a);
        over += pill({ x: c.x + 42, y: c.y + 18 }, rank[i], i === 2 ? 'mint' : 'plain', inA(lt, L[2] + .8 + (2 - i) * .5));
      }
      over += pill(TOP, 'a house with three leaks', 'sand', inA(lt, L[0] + .4));
      over += pill(R(0), 'a leak = a failure', 'violet', inA(lt, L[1] + 1.6));
      over += pill(R(1), 'how often it drips = fail rate', 'violet', inA(lt, L[1] + 2.8));
      over += pill(R(2), 'damage per drip = cost', 'violet', inA(lt, L[1] + 5.0));
      over += pill(R(3), 'fix by drips × damage', 'mint', inA(lt, L[2] + .4));
      over += pill(R(4), 'breaks: a plumber quotes real prices', 'danger', inA(lt, L[3] + 1.6));
      over += pill(R(5), 'your costs: placeholders', 'sand', inA(lt, L[3] + 4.0));
      return { links: '', ents: ents, packets: '', over: over };
    },
    price: function (lt, L) {
      var F = floor(lt, { cost: lt >= L[0] + 2, hi: { cmp: lt < L[1], sc: lt < L[1], ck: lt >= L[0] + 2, cost: lt >= L[1] } });
      var over = pill(R(0), 'fail rate × example cost per tag', 'violet', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'policy failure: $10, an example', 'sand', inA(lt, L[1] + .8));
      over += pill(R(2), 'late-fee: 1/3 × $10 ≈ $3.30', 'mint', inA(lt, L[1] + 4.0));
      over += pill(R(3), 'rare and costly can rank first', 'mint', inA(lt, L[2] + .4));
      var pk = ride(F.sc.pts, lt, L[0] + .6, 1.0, 'msg') + ride(F.ck.pts, lt, L[0] + 2.0, 1.0, 'msg');
      return out(F, pk, over);
    },
    predict: function (lt, L) {
      var reveal = lt >= L[1], later = lt >= L[2];
      var F = floor(lt, { front: true, hi: { prompt: reveal && !later, pm: reveal && !later, gate: later, mg: later, model: !reveal } });
      var over = pill(R(0), 'bitcoin: the account path', 'plain', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'late-fee: an invented id', 'plain', inA(lt, L[0] + 3.6));
      over += pill(LOW, 'which one does a new prompt line fix?', 'ink', span(lt, L[0] + 6.4, L[1]));
      over += pill(R(2), 'no rule written: a spec gap', 'mint', inA(lt, L[1] + 2.0));
      over += pill(R(3), 'a written rule, broken', 'danger', inA(lt, L[2] + .8));
      over += pill(R(4), 'a generalization failure', 'danger', inA(lt, L[2] + 3.4));
      var pk = ride(F.pm.pts, lt, L[1] + .6, 1.0, 'msg') + ride(F.mg.pts, lt, L[2] + .6, 1.0, 'poison');
      return out(F, pk, over);
    },
    break: function (lt, L) {
      var F = floor(lt, { front: true, hi: { prompt: lt < L[2], pm: lt < L[1] + 2, mg: lt >= L[1], gate: lt >= L[2] } });
      var over = pill(TOP, 'USE ONLY IDS YOU WERE GIVEN!', 'sand', inA(lt, L[0] + .6));
      over += pill(R(0), 'the rule already sits in the prompt', 'violet', inA(lt, L[1] + .4));
      over += pill(R(1), 'a louder copy: the same failure', 'danger', inA(lt, L[1] + 3.0));
      over += pill(R(2), 'a broken rule needs a check', 'mint', inA(lt, L[2] + .4));
      var pk = ride(F.pm.pts, lt, L[0] + 1.6, 1.0, 'msg') + ride(F.mg.pts, lt, L[1] + 1.4, 1.0, 'poison');
      return out(F, pk, over);
    },
    ladder: function (lt, L) {
      var fixed = lt >= L[2] + 6;
      var F = floor(lt, { front: true, gate: fixed ? 'open' : 'closed', status: fixed ? ['ok', 'ok', 'bad', 'bad'] : null,
        hi: { gate: lt >= L[2], mg: lt >= L[2], model: lt >= L[2] + 3 } });
      var over = pill(TOP, 'a ladder of checks, cheapest first', 'sand', inA(lt, L[0] + .6));
      over += pill(R(0), '1. assertions', 'mint', inA(lt, L[1] + .2));
      over += pill(R(1), '2. code checks, such as a regex', 'mint', inA(lt, L[1] + 1.6));
      over += pill(R(2), '3. judges: 100 labels, weekly upkeep', 'danger', inA(lt, L[1] + 3.6));
      over += pill(R(3), 'gate 2 already catches the bad id', 'mint', inA(lt, L[2] + .6));
      over += pill(R(4), 'one repair: one extra local call', 'sand', inA(lt, L[2] + 4.4));
      var pk = ride(F.mg.pts, lt, L[2] + .6, 1.0, 'poison') + ride(F.mg.pts, lt, L[2] + 3.0, 1.0, 'back', true) +
        ride(F.mg.pts, lt, L[2] + 4.6, 1.0, 'msg');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { cost: true, hi: { cost: lt < L[1], ck: lt < L[1], cmp: lt >= L[1] } });
      var over = pill(R(0), 'the prices are examples', 'sand', inA(lt, L[0] + 1.4));
      over += pill(R(1), 'real ones can change the order', 'danger', inA(lt, L[0] + 3.6));
      over += pill(R(2), 'ask support and finance', 'violet', inA(lt, L[0] + 5.6));
      over += pill(R(3), 'a judge only for repeat failures', 'mint', inA(lt, L[1] + .6));
      over += pill(R(4), 'each judge: labels and upkeep', 'danger', inA(lt, L[1] + 4.2));
      return out(F, '', over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { front: true, gate: 'open', status: ['ok', 'ok', 'bad', 'ok'],
        hi: { suite: lt < L[1], prompt: lt >= L[1] && lt < L[1] + 3.2, gate: lt >= L[1] + 3.2 && lt < L[2] } });
      var over = pill(TOP, 'which failure comes first?', 'ink', inA(lt, L[0] + .4));
      over += pill(R(0), 'fix by fail rate × cost', 'mint', inA(lt, L[0] + 2.6));
      over += pill(R(1), 'a missing rule: the prompt', 'violet', inA(lt, L[1] + 1.6));
      over += pill(R(2), 'a broken rule: a check in code', 'violet', inA(lt, L[1] + 3.2));
      over += pill(LOW, 'Next: change one thing, and read the flips', 'sand', inA(lt, L[2]));
      var pk = ride(F.ys.pts, lt, L[0] + 2.6, 1.0, 'req') + ride(F.pm.pts, lt, L[1] + 1.6, 1.0, 'msg') + ride(F.mg.pts, lt, L[1] + 3.2, 1.0, 'msg');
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
