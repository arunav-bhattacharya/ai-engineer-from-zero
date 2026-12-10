/* House 3D frames for "Five shapes from one building block" (w08d5-shapes).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', block: 'One cook, one kitchen', chain: 'One: a recipe', route: 'Two: a waiter',
    parallel: 'Three: several cooks', lead: 'Four: a head chef', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 240 }), a); }
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }
  function col(items, x, y0, lt, gap) {  // a column of pills, each [text, tone, start, end?]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * (gap || 28), text: it[0], tone: it[1] }), span(lt, it[2], it[3])); }).join('');
  }

  // the system floor: customer -V-> your code; your code is the hub of three slots: A along U, B along -U, C along -V
  var Sy = { app: G.app(28, -14), user: G.person(154, -77), A: G.model(154, 49), B: G.model(-84, -70), C: G.model(-84, 42),
    shelf: G.shelf(-84, -70), tool: G.tool(-84, 42) };
  var CALL = { x: 268, y: 170 }, CALL2 = { x: 268, y: 136 }, RES = { x: -262, y: 24 }, RES2 = { x: -262, y: -40 }, LOW = { x: 40, y: 200 }, LOW2 = { x: 40, y: 168 };
  var LX = -250, LY = -150;   // the left column of notes
  // the kitchen: one cook in the middle; the pantry along -U, the knives along U, the order slip along -V (10 cells)
  var Ki = { cook: G.person(28, -14), pantry: G.shelf(-84, -70), knives: G.tool(154, 49), slip: G.form(-112, 56) };
  // the recipe: one belt of fixed steps along U
  var BELT_C = { x: 28, y: -14 }, Bt = G.conveyor(BELT_C.x, BELT_C.y, 14, 'U');
  var BELT = [G.move(BELT_C.x, BELT_C.y, '-U', 7), G.move(BELT_C.x, BELT_C.y, 'U', 7)];
  var FIVE = function (L0) { return [['1 · a recipe', 'mint', L0], ['2 · a waiter', 'mint', L0 + .6], ['3 · several cooks', 'mint', L0 + 1.2],
    ['4 · a head chef', 'violet', L0 + 1.8], ['5 · a taster', 'sand', L0 + 2.4]]; };

  var S = {
    block: function (lt, L) {
      var map = lt >= L[1], fan = [D.Connect(Ki.cook, Ki.pantry, { heads: 'end', variant: 'dashed' }), D.Connect(Ki.cook, Ki.knives, { heads: 'end', variant: 'dashed' }),
        D.Connect(Ki.cook, Ki.slip, { heads: 'end', variant: 'dashed' })];
      var hiP = lt >= L[1] + 4.0 && lt < L[1] + 5.6, hiK = lt >= L[1] + 5.6 && lt < L[1] + 7.2, hiS = lt >= L[1] + 7.2 && lt < L[2];
      var ents = D.Form({ x: Ki.slip.x, y: Ki.slip.y, title: 'order', rows: [{ label: 'soup' }, { label: 'salad' }], highlight: hiS }) +
        D.Shelf({ x: Ki.pantry.x, y: Ki.pantry.y, highlight: hiP }) + D.Person({ x: Ki.cook.x, y: Ki.cook.y, role: 'person', shirt: 'green', face: 'right', highlight: map && lt < L[1] + 4.0 }) +
        D.Tool({ x: Ki.knives.x, y: Ki.knives.y, highlight: hiK });
      var over = name(Ki.cook, map ? 'The cook = the model' : 'One cook', 'user', map && lt < L[1] + 4.0 ? 'mint' : 'plain') +
        name(Ki.pantry, map ? 'Pantry = retrieval' : 'Pantry', null, hiP ? 'mint' : 'plain') +
        name(Ki.knives, map ? 'Knives = tools' : 'Knives', null, hiK ? 'mint' : 'plain') +
        name(Ki.slip, map ? 'Order slip = memory' : 'Order slip', null, hiS ? 'mint' : 'plain');
      over += pill({ x: 0, y: -186 }, 'a restaurant kitchen', 'sand', span(lt, L[0], L[1]));
      over += pill({ x: 0, y: -186 }, 'the building block: the augmented LLM', 'ink', inA(lt, L[1]));
      over += col(FIVE(L[2] + 1.2), LX, LY, lt);
      over += pill(LOW, 'same cook, different wiring', 'mint', inA(lt, L[2] + 4.0));
      var pk = ride(fan[0].pts, lt, L[1] + 4.0, 1.0, 'mine') + ride(fan[1].pts, lt, L[1] + 5.6, 1.0, 'mine') + ride(fan[2].pts, lt, L[1] + 7.2, 1.0, 'mine');
      return { links: fan.map(function (f) { return f.svg; }).join(''), ents: ents, packets: pk, over: over };
    },
    chain: function (lt, L) {
      var ents = D.Conveyor({ x: BELT_C.x, y: BELT_C.y, cells: 14, axis: 'U', items: ['blue', 'green', 'green', 'green', 'blue'], highlight: lt >= L[0] + 2.0 && lt < L[1] });
      var over = name(Bt, lt >= L[0] + 5.0 ? 'Prompt chaining' : 'A recipe', 'server', lt >= L[0] + 5.0 ? 'mint' : 'plain');
      over += pill({ x: 0, y: -186 }, 'fixed steps, in order', 'sand', inA(lt, L[0] + 1.0));
      over += pill(LOW2, 'a check in code between steps', 'mint', span(lt, L[0] + 2.6, L[1]));
      over += col([['1 · the model labels the email', 'violet', L[1] + 1.0], ['2 · a gate in your code', 'mint', L[1] + 1.6], ['3 · code finds the account ID', 'mint', L[1] + 2.2],
        ['4 · code applies the rule', 'mint', L[1] + 2.8], ['5 · the model writes the reply', 'violet', L[1] + 3.4]], LX, LY, lt);
      over += pill(CALL2, 'each call: an easier job', 'mint', inA(lt, L[1] + 4.6));
      over += pill(CALL, 'the cost: more calls', 'sand', inA(lt, L[1] + 6.6));
      var pk = loop(BELT, lt, L[0] + 2.0, 99, 2.4, 'msg', false, 'rect');
      return { links: '', ents: ents, packets: pk, over: over };
    },
    ask: function (lt, L) { return sys(lt, L, 'ask'); },
    route: function (lt, L) { return sys(lt, L, 'route'); },
    parallel: function (lt, L) { return sys(lt, L, 'parallel'); },
    lead: function (lt, L) { return sys(lt, L, 'lead'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  var NAMES = { ask: ['The model'], route: ['Router: a small model', 'Billing prompt', 'Payments prompt'], parallel: ['Check: polite?', 'Check: promises?', 'Check: clear?'],
    lead: ['Lead model', 'Worker', 'Worker'], moral: ['The model', 'Retrieval', 'Tools'] };
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var three = k !== 'ask', block = k === 'moral', B = block ? Sy.shelf : Sy.B, C = block ? Sy.tool : Sy.C;
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), a = D.Connect(Sy.app, Sy.A, { heads: 'both' }), b, d;
    var links = c.svg + a.svg;
    if (three) { b = D.Connect(Sy.app, B, { heads: 'both' }); d = D.Connect(Sy.app, C, { heads: 'both' }); links += b.svg + d.svg; }
    var hiA = (k === 'ask' && during(0, 2)) || (k === 'route' && during(1, 2)) || (k === 'lead' && during(0, 1)) || (k === 'moral' && on(2));
    var hiB = (k === 'route' && lt >= L[1] + 3.0 && lt < L[2]) || (k === 'parallel' && on(1) && !on(2)) || (k === 'lead' && during(1, 2));
    var hiC = (k === 'route' && on(3)) || (k === 'parallel' && on(1) && !on(2)) || (k === 'lead' && during(1, 2));
    var wrong = k === 'route' && on(3);
    var nm = NAMES[k];
    var ents = '';
    if (three && !block) ents += D.Model({ x: Sy.C.x, y: Sy.C.y, mat: wrong ? 'orange' : 'blue', highlight: hiC, glow: hiC }) + D.Model({ x: Sy.B.x, y: Sy.B.y, highlight: hiB, glow: hiB });
    if (block) ents += D.Tool({ x: Sy.tool.x, y: Sy.tool.y }) + D.Shelf({ x: Sy.shelf.x, y: Sy.shelf.y });
    ents += D.App({ x: Sy.app.x, y: Sy.app.y }) + D.Model({ x: Sy.A.x, y: Sy.A.y, mat: k === 'ask' && on(1) ? 'orange' : 'blue', highlight: hiA, glow: hiA }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'left' });
    var over = name(Sy.app, 'Your code', 'server') + name(Sy.user, 'Customer', 'user') + name(Sy.A, nm[0], 'zap', hiA ? 'mint' : 'plain');
    if (three) over += P({ x: B.x + (k === 'parallel' ? -22 : 0), y: G.under(B), text: nm[1], icon: block ? null : 'zap', tone: hiB ? 'mint' : 'plain' }) + name(C, nm[2], block ? null : 'zap', wrong ? 'danger' : (hiC ? 'mint' : 'plain'));
    var pk = '', Q = 'Why was I charged a late fee this month?';
    if (k === 'ask') {
      over += chat(Q, 'ask', inA(lt, L[0]));
      over += pill(CALL, 'one call: label, look up, write, check', 'sand', inA(lt, L[0] + 1.0));
      over += chat('Your fee is from a missed AutoPay.', 'bad', inA(lt, L[1]), 1);
      over += pill(RES, 'which part failed?', 'danger', inA(lt, L[1] + 1.8));
      over += col([['the label?', 'sand', L[1] + 2.4], ['the lookup?', 'sand', L[1] + 3.0], ['the check?', 'sand', L[1] + 3.6]], LX, LY, lt);
      over += pill(LOW2, 'split the work: one small job per call', 'mint', inA(lt, L[2] + 2.2));
      over += pill(LOW, 'how many ways to wire the calls?', 'ink', inA(lt, L[2] + 5.0));
      pk = ride(c.pts, lt, L[0] + .3, 1.0, 'req') + loop(a.pts, lt, L[0] + 1.3, L[1], 1.0, 'msg') + ride(a.pts, lt, L[1] - .2, 1.0, 'poison', true) +
        ride(c.pts, lt, L[1] + .8, 1.0, 'poison', true);
    }
    if (k === 'route') {
      over += chat(Q, 'ask', inA(lt, L[0]));
      over += col([['the waiter = a router', 'sand', L[0] + 2.0]], LX, LY, lt);
      over += pill(CALL2, 'one word: billing, payments or other', 'violet', span(lt, L[1], L[3]));
      over += pill(CALL, 'label: billing', 'mint', span(lt, L[1] + 2.0, L[3]));
      over += pill(RES2, 'code: ROUTES["billing"]', 'violet', span(lt, L[1] + 3.0, L[3]));
      over += pill(LOW, 'what goes wrong with a waiter?', 'ink', span(lt, L[2], L[3]));
      over += pill(CALL, 'label: payments', 'danger', inA(lt, L[3]));
      over += pill(RES, 'a confident, wrong answer', 'danger', inA(lt, L[3] + 2.2));
      over += pill(LOW, 'measure the router on its own', 'mint', inA(lt, L[3] + 5.0));
      pk = ride(c.pts, lt, L[0] + .3, 1.0, 'req') + ride(a.pts, lt, L[1] + .2, 0.9, 'msg') + ride(a.pts, lt, L[1] + 1.1, 0.9, 'back', true) +
        ride(b.pts, lt, L[1] + 3.0, 1.0, 'msg') + ride(b.pts, lt, L[1] + 4.0, 1.0, 'back', true) +
        ride(a.pts, lt, L[3] - .2, 0.9, 'back', true) + ride(d.pts, lt, L[3] + .8, 1.0, 'msg') + ride(d.pts, lt, L[3] + 1.8, 1.0, 'poison', true);
    }
    if (k === 'parallel') {
      over += col([['several cooks, at once', 'sand', L[0] + 1.6]], LX, LY, lt);
      over += chat('Sure! Your late fee is waived.', 'bot', inA(lt, L[1]), 1);
      over += pill(CALL2, 'polite: yes', 'mint', inA(lt, L[1] + 3.4));
      over += pill(RES2, 'promises: yes', 'danger', inA(lt, L[1] + 3.8));
      over += pill(RES, 'clear: yes', 'mint', inA(lt, L[1] + 4.2));
      over += pill(LOW2, 'the wait ≈ the slowest call', 'sand', inA(lt, L[2]));
      over += pill(LOW, 'the cost = 3 calls', 'sand', inA(lt, L[2] + 2.6));
      over += col([['', '', 1e9], ['code check first: a card number regex', 'mint', L[2] + 4.6]], LX, LY, lt, 32);
      pk = ['a', 'b', 'd'].map(function (x, i) { var p = { a: a, b: b, d: d }[x].pts; return ride(p, lt, L[1] + .6, 1.1, 'msg') + ride(p, lt, L[1] + 1.7, 0.9 + i * .35, 'back', true); }).join('');
    }
    if (k === 'lead') {
      over += chat('Compare paying from a bank account and by debit card.', 'ask', inA(lt, L[0]));
      over += col([['a head chef splits the order', 'sand', L[0] + 2.0]], LX, LY, lt);
      over += pill(CALL2, 'parts: cost · speed · risk', 'violet', span(lt, L[0] + 3.0, L[1]));
      over += pill(CALL2, "Anthropic's research system", 'ink', inA(lt, L[1]));
      over += pill(RES, '+90.2% over one agent', 'mint', inA(lt, L[1] + 3.0));
      over += pill(LOW2, "on Anthropic's own eval", 'sand', inA(lt, L[1] + 5.4));
      over += pill(LOW, 'about 15 × the tokens of a chat', 'danger', inA(lt, L[2] + .6));
      over += pill(CALL, '50 sub agents for a simple question', 'danger', inA(lt, L[2] + 3.6));
      pk = ride(c.pts, lt, L[0] + .3, 1.0, 'req') + ride(a.pts, lt, L[0] + 1.3, 0.9, 'msg') + ride(a.pts, lt, L[0] + 2.2, 0.9, 'back', true) +
        loop(b.pts, lt, L[1] + .2, L[2], 1.0, 'mine') + loop(d.pts, lt, L[1] + .5, L[2], 1.0, 'mine') + loop(a.pts, lt, L[2] + .3, 99, 1.0, 'msg', false, 'rect');
    }
    if (k === 'moral') {
      over += col(FIVE(-1).map(function (it, i) { return i === 4 ? ['5 · a taster: next', 'sand', L[0] + 1.0] : it; }), LX, LY, lt);
      over += pill(CALL2, 'five shapes cover most systems', 'mint', inA(lt, L[1] + 2.4));
      over += pill(CALL, 'all five start from the same block', 'mint', inA(lt, L[2]));
      over += pill(LOW, 'pick the simplest shape that passes your evals', 'ink', inA(lt, L[2] + 2.4));
      pk = loop(a.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect');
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
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 5.4); };
})();
