/* House 3D frames for "Tool calling: the model asks, your code acts" (w01d5-tools).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'Why it guesses', paste: 'The obvious fix', phone: 'A new hire with a phone', guess: 'Make a guess', name: 'Name it', limits: 'Where it breaks', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function db(o) { return D.Cylinder({ x: o.x, y: o.y, mat: 'purple', icon: 'database' }); }
  // in the system scenes the customer stands top right, so statements sit on a rail to the left of it
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), bot: G.model(0, 70), db: G.dot(224, -42, 34) };
  var B = { api: G.server(-224, -84, 40), bot: G.model(0, 28), db: G.dot(224, -84, 34) };
  var C = { db: G.dot(-224, -28, 34), mid: G.docs(-84, 42), bot: G.model(56, -28), cust: G.person(196, 42) };
  var E = { cust: G.person(-252, -42), hire: G.person(-84, 42), list: G.docs(-14, -91), col: G.person(56, -28), db: G.dot(196, 42, 34) };
  var Sy = { app: G.app(28, -14), cust: G.person(154, -77), llm: G.model(154, 49), gate: G.gate(-84, 42), tool: G.tool(-196, 98), db: G.dot(-308, 42, 34) };

  var S = {
    ask: function (lt, L) {
      var l1 = D.Connect(A.cust, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.bot, A.db, { heads: 'both', variant: lt >= L[4] ? 'cut' : 'off' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt < L[2] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: lt >= L[2] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[3], highlight: lt >= L[2] && lt < L[3] }) +
        fade(db(A.db), lt >= L[3] ? 1 : .35);
      var over = name(A.cust, 'Customer', 'user') + name(A.bot, 'Support assistant', 'zap') + fade(name(A.db, 'Payments DB', 'database', lt >= L[3] ? 'mint' : 'plain'), lt >= L[3] ? 1 : .35);
      over += chat('Did payment P-1003 go through?', 'ask', inA(lt, L[1]));
      over += chat('Your payment is probably fine.', 'bad', inA(lt, L[2] + .6), 1);
      over += fade(P({ x: A.db.x, y: G.under(A.db) + 30, text: 'P-1003: failed, card expired', tone: 'mint' }), inA(lt, L[3]));
      over += rail('Why did the assistant not look it up?', 'ink', inA(lt, L[4]), 1);
      var pk = ride(l1.pts, lt, L[1], 1.4, 'req') + ride(l1.pts, lt, L[2], 1.3, 'back', true);
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var a = D.Connect(B.bot, B.api, { heads: 'both', variant: lt >= L[2] ? 'cut' : 'off' });
      var b = D.Connect(B.bot, B.db, { heads: 'both', variant: lt >= L[5] ? 'dashed' : (lt >= L[2] ? 'cut' : 'off') });
      var think = lt >= L[4] && lt < L[5];
      var ents = D.Server({ x: B.api.x, y: B.api.y, units: 2, mat: 'blue' }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: think ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[2] || think, highlight: lt >= L[1] && lt < L[2] }) +
        db(B.db);
      var over = name(B.api, 'Your API', 'server') + name(B.bot, 'The model', 'zap') + name(B.db, 'Payments DB', 'database', lt >= L[3] && lt < L[4] ? 'mint' : 'plain');
      over += rail('a model only writes text, one token at a time', 'sand', inA(lt, L[1]) * (lt < L[5] ? 1 : 0));
      over += rail('it cannot open a database or call an API', 'danger', inA(lt, L[2]) * (lt < L[5] ? 1 : 0), 1);
      over += fade(P({ x: B.db.x, y: G.under(B.db) + 30, text: 'changes every minute', tone: 'sand' }), inA(lt, L[3]));
      over += fade(P({ x: 0, y: G.under(B.bot) + 30, text: 'most likely words → probably fine', tone: 'sand' }), inA(lt, L[4]));
      over += rail('the wish: ask your code for the fact, then answer', 'violet', inA(lt, L[5]), 1);
      // the text the model writes, one token at a time
      var toks = ['Your', 'payment', 'is', 'probably', 'fine.'], tx = '';
      if (lt >= L[1] && lt < L[2]) toks.forEach(function (w, i) { tx += fade(P({ x: -150 + i * 72, y: 120, text: w, tone: 'plain' }), cl((lt - L[1] - i * .45) / .3)); });
      over += tx;
      var pk = loop(b.pts, lt, L[5] + .5, 99, 1.6, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    paste: function (lt, L) {
      var a = D.Connect(C.db, C.mid, { variant: lt >= L[0] ? 'solid' : 'dashed' }), b = D.Connect(C.mid, C.bot, { variant: lt >= L[0] ? 'solid' : 'dashed', busy: lt >= L[2] && lt < L[4] });
      var c = D.Connect(C.cust, C.bot, { heads: 'both', variant: 'dashed' });
      var n = Math.round(3 + 9 * cl((lt - L[0]) / Math.max(1, L[2] - L[0])));
      var ents = db(C.db) + D.Docs({ x: C.mid.x, y: C.mid.y, count: n, highlight: lt >= L[2] && lt < L[3] }) +
        D.Model({ x: C.bot.x, y: C.bot.y, mat: lt >= L[2] && lt < L[3] ? 'orange' : 'blue' }) + D.Person({ x: C.cust.x, y: C.cust.y, role: 'customer', face: 'left' });
      var over = name(C.db, 'Payments DB', 'database') + name(C.mid, 'The prompt', 'file', lt >= L[2] && lt < L[3] ? 'danger' : 'plain') + name(C.bot, 'The model', 'zap') + name(C.cust, 'Customer', 'user');
      over += rail('paste the whole payments table into the prompt', 'sand', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += rail('2,000,000 payments: the prompt overflows', 'danger', inA(lt, L[2]));
      over += fade(P({ x: C.db.x, y: G.under(C.db) + 30, text: 'old the moment you paste it', tone: 'sand' }), inA(lt, L[3]));
      over += rail('every customer’s payments in one prompt', 'danger', inA(lt, L[4]), 1);
      over += fade(P({ x: C.bot.x + 110, y: -92, text: 'Well. Not the fix we wanted.', tone: 'ink' }), inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[0], L[3], 1.1, 'write', false, 'rect') + loop(b.pts, lt, L[0] + .6, L[3], 1.1, 'write', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    phone: function (lt, L) {
      var a = D.Connect(E.cust, E.hire, { heads: 'both', variant: lt >= L[2] ? 'solid' : 'dashed' });
      var p = D.Connect(E.hire, E.col, { heads: 'both', variant: lt >= L[2] ? 'beat' : 'dashed' });
      var d = D.Connect(E.col, E.db, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'dashed' });
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ents = D.Person({ x: E.cust.x, y: E.cust.y, role: 'customer', face: 'right', highlight: during(2, 3) }) +
        fade(D.Docs({ x: E.list.x, y: E.list.y, count: 1, highlight: during(6, 7) }), inA(lt, L[1])) +
        D.Person({ x: E.hire.x, y: E.hire.y, role: 'agent', face: 'right', highlight: during(0, 1) || during(5, 6) }) +
        D.Person({ x: E.col.x, y: E.col.y, role: 'engineer', face: 'left', highlight: during(3, 4) || during(8) }) + db(E.db);
      var over = name(E.cust, 'Customer', 'user') + fade(name(E.list, 'Extensions', 'file'), inA(lt, L[1])) + name(E.hire, 'New hire', 'user') + name(E.col, 'Colleague', 'user') + name(E.db, 'Records', 'database');
      over += fade(Say({ x: E.cust.x + 100, y: E.cust.y - 80, text: 'Did my payment go through?', tone: 'ask', tail: 'bl' }), inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += fade(P({ x: E.hire.x, y: G.under(E.hire) + 30, text: 'new hire = the model', tone: 'violet' }), inA(lt, L[5]));
      over += fade(P({ x: E.list.x - 40, y: -150, text: 'extensions = tool descriptions', tone: 'violet' }), inA(lt, L[6]));
      over += fade(P({ x: 4, y: 74, text: 'a call = a tool call', tone: 'violet' }), inA(lt, L[7]));
      over += fade(P({ x: E.col.x + 30, y: -118, text: 'colleague = your code', tone: 'violet' }), inA(lt, L[8]));
      var pk = ride(a.pts, lt, L[2], 1.1, 'req') + ride(p.pts, lt, L[2] + 1.2, 1.2, 'mine') + ride(d.pts, lt, L[3], 1.0, 'mine') +
        ride(d.pts, lt, L[3] + 1.1, 1.0, 'msg', true, 'rect') + ride(p.pts, lt, L[3] + 2.2, 1.2, 'msg', true, 'rect') + loop(p.pts, lt, L[7], L[8], 1.3, 'mine');
      return { links: a.svg + p.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) { return sys(lt, L, 'guess'); },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real system, reused by the last four scenes: customer -V-> app -U-> model, app -V-> (gate) -V-> tool -U-> payments DB
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var guard = k === 'limits' && on(4);
    var c = D.Connect(Sy.cust, Sy.app, { heads: 'both' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both', busy: k === 'name' && during(2, 4) });
    var t1, t2, d = D.Connect(Sy.tool, Sy.db, { heads: 'both' });
    if (guard) { t1 = D.Connect(Sy.app, Sy.gate, {}); t2 = D.Connect(Sy.gate, Sy.tool, { variant: 'dashed' }); }
    else t1 = D.Connect(Sy.app, Sy.tool, { heads: 'both', variant: k === 'guess' && !on(3) ? 'dashed' : 'solid' });
    var hiT = (k === 'name' && during(1, 2)) || (k === 'guess' && during(3, 4)), hiL = (k === 'name' && during(2, 3)) || (k === 'guess' && during(1, 3)) || (k === 'limits' && during(1, 2));
    var ents = db(Sy.db) + D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hiT }) + (guard ? D.Gate({ x: Sy.gate.x, y: Sy.gate.y, highlight: true }) : '') +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: (k === 'name' && during(3, 4)) || (k === 'limits' && during(3, 4)) || (k === 'moral' && on(2)) }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, highlight: hiL, glow: hiL }) + D.Person({ x: Sy.cust.x, y: Sy.cust.y, role: 'customer', face: 'left' });
    var over = name(Sy.db, 'Payments DB', 'database') + name(Sy.tool, 'get_payment_status') + name(Sy.app, 'Your code', 'server') + name(Sy.llm, 'The model', 'zap') + name(Sy.cust, 'Customer', 'user') +
      (guard ? name(Sy.gate, 'Permission check', 'lock', 'mint') : '');
    var pk = '', links = c.svg + m.svg + t1.svg + (t2 ? t2.svg : '') + d.svg;
    var CALL = { x: 300, y: 30 }, RES = { x: -200, y: -40 };
    if (k === 'guess') {
      over += railL('same model · same question · now with one tool', 'violet', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += fade(P({ x: Sy.llm.x, y: Sy.llm.y - 52, text: '?', tone: 'ink' }), inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'get_payment_status(P-1003)', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'failed: card expired', tone: 'mint' }), inA(lt, L[3] + 1.6));
      over += chat('P-1003 failed: the card expired.', 'good', inA(lt, L[4]), 1);
      pk = ride(m.pts, lt, L[2], 1.2, 'mine', true) + ride(t1.pts, lt, L[3], 0.9, 'mine', true) + ride(d.pts, lt, L[3] + .9, 0.8, 'mine') + ride(d.pts, lt, L[3] + 1.7, 0.8, 'msg', true, 'rect') +
        ride(t1.pts, lt, L[3] + 2.5, 0.9, 'msg', false, 'rect') + ride(m.pts, lt, L[4], 1.0, 'msg', false, 'rect') + ride(m.pts, lt, L[4] + 1.0, 1.0, 'back', true) + ride(c.pts, lt, L[4] + 2.0, 1.0, 'back', true);
    }
    if (k === 'name') {
      over += fade(P({ x: Sy.tool.x, y: G.under(Sy.tool) + 30, text: 'tool = name · description · inputs', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'tool call = the request', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: CALL.x, y: CALL.y + 34, text: 'tool message = the result', tone: 'violet' }), inA(lt, L[3]));
      over += railL('the model calls nothing · it only asks', 'ink', inA(lt, L[4]), 1);
      pk = loop(m.pts, lt, L[2], L[3], 1.3, 'mine', true) + loop(m.pts, lt, L[3], L[4], 1.3, 'msg', false, 'rect');
    }
    if (k === 'limits') {
      over += railL('Where does the picture break?', 'ink', inA(lt, L[0]));
      over += fade(P({ x: Sy.llm.x, y: G.under(Sy.llm) + 30, text: 'forgets when the task ends', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'get_payment_status(P-9999)', tone: 'danger' }), inA(lt, L[2]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'invalid id', tone: 'danger' }), inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += railL('checks live in code, never in the prompt', 'violet', inA(lt, L[4]), 1);
      pk = ride(m.pts, lt, L[2], 1.2, 'poison', true, 'rect') + loop(t1.pts, lt, L[3], L[4], 1.2, 'poison', false, 'rect') + (guard ? loop(t1.pts, lt, L[4] + .4, 99, 1.4, 'poison', false, 'rect') : '');
    }
    if (k === 'moral') {
      over += railL('Why did the assistant not look it up?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += fade(P({ x: Sy.llm.x, y: G.under(Sy.llm) + 30, text: 'a model only writes text', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'your code does the lookup', tone: 'mint' }), inA(lt, L[2]));
      over += railL('The model writes a request. Your code decides what runs.', 'violet', inA(lt, L[3]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'next: a model in a loop', tone: 'sand' }), inA(lt, L[4]));
      pk = loop(m.pts, lt, L[2], 99, 1.3, 'mine', true) + loop(t1.pts, lt, L[2] + .7, 99, 1.3, 'mine', true) + loop(d.pts, lt, L[2] + 1.4, 99, 1.3, 'msg', false, 'rect');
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
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Tool', 'Tool call', 'Tool message'].map(function (w, i) {
      var lit = lt >= L[i + 1]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
