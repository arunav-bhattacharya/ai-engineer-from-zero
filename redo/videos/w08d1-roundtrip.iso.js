/* House 3D frames for "One tool round trip, step by step" (w08d1-roundtrip).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', regex: 'The regex trick', card: 'A payment instruction', guess: 'Make a guess', back: 'The result goes back', rules: 'The order rules', moral: 'The moral' };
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
  // in the system scenes the user stands top right, so statements sit on a rail to the left of it
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }
  function col(items, x, y0, lt) {  // a column of pills, each [text, tone, start]
    return items.map(function (it, i) { return fade(P({ x: x, y: y0 + i * 32, text: it[0], tone: it[1] }), inA(lt, it[2])); }).join('');
  }

  // layouts (top-face centres on grid nodes)
  var A = { user: G.person(-224, -42), bot: G.model(0, 70), db: G.dot(224, -42, 34) };
  var R = { bot: G.model(-196, -28), rx: G.funnel(-56, 42), app: G.app(84, -28) };
  var C = { cli: G.device(-224, -56), form: G.form(-84, 14), svc: G.server(56, -56, 40) };
  var Sy = { app: G.app(28, -14), user: G.person(154, -77), llm: G.model(154, 49), tool: G.tool(-196, 98), db: G.dot(-308, 42, 34) };

  var S = {
    ask: function (lt, L) {
      var l1 = D.Connect(A.user, A.bot, { heads: 'both', variant: lt >= L[0] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.bot, A.db, { heads: 'both', variant: lt >= L[1] ? 'cut' : 'off' });
      var ents = D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right', highlight: lt < L[1] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: lt >= L[2] && lt < L[3] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[3], highlight: lt >= L[1] && lt < L[3] }) +
        fade(db(A.db), lt >= L[1] ? 1 : .35);
      var over = name(A.user, 'User', 'user') + name(A.bot, 'The model', 'zap') + fade(name(A.db, 'Your bill data', 'database'), lt >= L[1] ? 1 : .35);
      over += chat('How much is BILL-1001?', 'ask', inA(lt, L[0]));
      over += chat('I cannot see your bills.', 'bot', inA(lt, L[2] + .3), 1);
      over += fade(P({ x: A.db.x, y: G.under(A.db) + 30, text: 'BILL-1001: $84.20', tone: 'mint' }), inA(lt, L[1]));
      over += fade(P({ x: 0, y: G.under(A.bot) + 30, text: 'a guess, or "I do not know"', tone: 'sand' }), inA(lt, L[2]));
      over += rail('The model never runs your code. So who looks it up?', 'ink', inA(lt, L[3]), 1);
      var pk = ride(l1.pts, lt, L[0], 1.4, 'req') + ride(l1.pts, lt, L[2], 1.3, 'back', true);
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    regex: function (lt, L) {
      var a = D.Connect(R.bot, R.rx, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(R.rx, R.app, { variant: lt >= L[3] ? 'cut' : (lt >= L[1] ? 'solid' : 'dashed') });
      var broke = lt >= L[2];
      var ents = D.Model({ x: R.bot.x, y: R.bot.y, glow: lt >= L[1] && lt < L[3] }) + D.Funnel({ x: R.rx.x, y: R.rx.y, highlight: lt >= L[2] && lt < L[4] }) + D.App({ x: R.app.x, y: R.app.y });
      var over = name(R.bot, 'The model', 'zap') + name(R.rx, 'Regex', 'eye', broke && lt >= L[3] ? 'danger' : 'plain') + name(R.app, 'Your app', 'server');
      over += rail('the trick: ask for a lookup line, catch it with a regex', 'sand', inA(lt, L[0]) * (lt < L[4] ? 1 : 0));
      over += fade(P({ x: R.bot.x + 10, y: -80, text: 'LOOKUP BILL-1001', tone: 'violet' }), inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: R.app.x + 130, y: -28, text: 'match: BILL-1001', tone: 'mint' }), inA(lt, L[1] + 1.4) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: R.bot.x + 70, y: -80, text: 'Sure! I will look up BILL-1001 for you.', tone: 'violet' }), inA(lt, L[2]));
      over += fade(P({ x: R.app.x + 130, y: -28, text: 'no match', tone: 'danger' }), inA(lt, L[3]));
      over += rail('a decision in model text belongs in a tool call', 'violet', inA(lt, L[4]), 1);
      var pk = loop(a.pts, lt, L[1], L[2], 1.1, 'mine') + loop(b.pts, lt, L[1] + .6, L[2], 1.1, 'mine') +
        loop(a.pts, lt, L[2] + .3, L[4], 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    card: function (lt, L) {
      var a = D.Connect(C.cli, C.form, { variant: lt >= L[0] ? 'solid' : 'dashed' }), b = D.Connect(C.form, C.svc, { variant: lt >= L[0] ? 'solid' : 'dashed' });
      var during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var ents = D.Device({ x: C.cli.x, y: C.cli.y, highlight: during(0, 1) || during(3, 4) }) +
        D.Form({ x: C.form.x, y: C.form.y, title: 'Pay', rows: [{ label: 'payee', mark: lt >= L[2] ? 'ok' : null }, { label: 'amount', mark: lt >= L[2] ? 'ok' : null }, { label: 'R-77' }], highlight: during(1, 2) }) +
        D.Server({ x: C.svc.x, y: C.svc.y, units: 2, mat: 'blue', highlight: during(2, 3) || lt >= L[4] });
      var over = name(C.cli, 'Client', 'user') + name(C.form, 'Instruction', 'file') + name(C.svc, 'Your service', 'server');
      over += rail('a payment instruction to your API', 'sand', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += fade(P({ x: C.form.x, y: G.under(C.form) + 30, text: 'operation + fields', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: C.svc.x + 40, y: -150, text: 'result · same request ID: R-77', tone: 'mint' }), inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += col([['client = the model', 'violet', L[3]], ['operation = tool name', 'violet', L[3] + 1.4], ['fields = arguments', 'violet', L[3] + 2.6],
        ['request ID = tool_use_id', 'violet', L[4]], ['your service = your code', 'mint', L[4] + 1.6]], 262, -150, lt);
      var pk = ride(a.pts, lt, L[0], 1.1, 'mine', false, 'rect') + ride(b.pts, lt, L[0] + 1.1, 1.1, 'mine', false, 'rect') +
        ride(b.pts, lt, L[2] + .4, 1.2, 'msg', true, 'rect') + ride(a.pts, lt, L[2] + 1.6, 1.1, 'msg', true, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) { return sys(lt, L, 'guess'); },
    back: function (lt, L) { return sys(lt, L, 'back'); },
    rules: function (lt, L) { return sys(lt, L, 'rules'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real system, reused by the last four scenes: user -V-> app -U-> model, app -V-> get_bill -U-> bill data
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var c = D.Connect(Sy.user, Sy.app, { heads: 'both' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both' });
    var t1 = D.Connect(Sy.app, Sy.tool, { heads: 'both', variant: k === 'guess' && !on(4) ? 'dashed' : 'solid' }), d = D.Connect(Sy.tool, Sy.db, { heads: 'both' });
    var hiT = k === 'guess' && during(4), hiL = (k === 'guess' && during(1, 4)) || (k === 'back' && during(3, 4)) || (k === 'rules' && during(4));
    var hiA = (k === 'back' && during(1, 3)) || (k === 'moral' && on(1));
    var ents = db(Sy.db) + D.Tool({ x: Sy.tool.x, y: Sy.tool.y, highlight: hiT }) +
      D.App({ x: Sy.app.x, y: Sy.app.y, highlight: hiA }) +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, highlight: hiL, glow: hiL }) + D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'left' });
    var over = name(Sy.db, 'Bills', 'database') + name(Sy.tool, 'get_bill') + name(Sy.app, 'Your code', 'server') + name(Sy.llm, 'The model', 'zap') + name(Sy.user, 'User', 'user');
    var pk = '', links = c.svg + m.svg + t1.svg + d.svg;
    var CALL = { x: 296, y: 170 }, RES = { x: -212, y: -30 };
    if (k === 'guess') {
      over += railL('question + one tool: name · description · input schema', 'violet', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += fade(P({ x: Sy.llm.x, y: Sy.llm.y - 52, text: '?', tone: 'ink' }), inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'stop_reason: tool_use', tone: 'sand' }), inA(lt, L[2]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'get_bill(BILL-1001) · id toolu_01', tone: 'violet' }), inA(lt, L[3]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'City Power · $84.20', tone: 'mint' }), inA(lt, L[4] + 1.6));
      pk = ride(c.pts, lt, L[0], 1.0, 'req', true) + ride(m.pts, lt, L[0] + 1.0, 1.1, 'msg') + ride(m.pts, lt, L[2], 1.2, 'mine', true) +
        ride(t1.pts, lt, L[4], 0.9, 'mine') + ride(d.pts, lt, L[4] + .9, 0.8, 'mine') + ride(d.pts, lt, L[4] + 1.7, 0.8, 'msg', true, 'rect');
    }
    if (k === 'back') {
      over += railL('Now the result must go back', 'ink', inA(lt, L[0]) * (lt < L[4] ? 1 : 0));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'assistant turn, as it came back', tone: 'sand' }), inA(lt, L[1]));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'tool_result · toolu_01', tone: 'mint' }), inA(lt, L[2]));
      over += chat('BILL-1001 is $84.20, unpaid.', 'good', inA(lt, L[3] + 1.4), 1);
      over += railL('ask · run · reply with the same ID', 'violet', inA(lt, L[4]));
      pk = ride(t1.pts, lt, L[0] + .3, 1.0, 'msg', true, 'rect') + ride(m.pts, lt, L[2], 1.2, 'msg', false, 'rect') +
        ride(m.pts, lt, L[3], 1.1, 'back', true) + ride(c.pts, lt, L[3] + 1.1, 1.0, 'back', true);
    }
    if (k === 'rules') {
      over += railL('three order rules', 'ink', inA(lt, L[0]));
      over += col([['results in the very next user message', 'violet', L[1]], ['results first, text after', 'violet', L[2]],
        ['a failed tool still gets a result: is_error', 'danger', L[3]]], -152, -110, lt);
      over += fade(P({ x: Sy.llm.x, y: G.under(Sy.llm) + 30, text: 'hidden prompt: 286 tokens', tone: 'sand' }), inA(lt, L[4]));
      pk = loop(m.pts, lt, L[1], L[3], 1.3, 'msg', false, 'rect') + loop(t1.pts, lt, L[3], L[4], 1.2, 'poison', true, 'rect');
    }
    if (k === 'moral') {
      over += railL('How does the bill get looked up?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += fade(P({ x: CALL.x, y: CALL.y - 34, text: 'the model writes a typed request', tone: 'violet' }), inA(lt, L[1]));
      over += fade(P({ x: RES.x, y: RES.y, text: 'your code checks it and runs it', tone: 'mint' }), inA(lt, L[1] + 1.2));
      over += fade(P({ x: CALL.x, y: CALL.y, text: 'reply: next message, same ID', tone: 'mint' }), inA(lt, L[2]));
      over += railL('next: two calls in one reply', 'sand', inA(lt, L[3]));
      pk = loop(m.pts, lt, L[1], 99, 1.3, 'mine', true) + loop(t1.pts, lt, L[1] + .7, 99, 1.3, 'mine') + loop(m.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect');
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
    big.innerHTML = s.id === 'back' ? '<div class="big" style="top:22px;font-size:30px">' + ['Ask', 'Run', 'Reply'].map(function (w, i) {
      var lit = lt >= L[[0, 1, 2][i] + 2] || lt >= L[4]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
