/* House 3D frames for "What a framework buys you, and LangGraph again" (w09d6-buys).
   draw(t) renders the frame at time t from window.TL alone. It mixes diagram kinds, one per scene:
   - Iso (ask, own, wish, moral): every object on a grid node (x = 14i, y = 7j, i + j even), links from Connect along
     U and V. The agent loop (-28, -14), the model on its -U (-140, -70), the billpay tools on its U (140, 70) behind a
     gate (56, 28). The durable run (a Temporal server) stands on its -V (-140, 42), a refunds agent on its V (84, -70),
     and a request log hangs off the model on -V (-252, -14).
   - Iso graph (show, name): LangGraph's three nodes on U (propose, approve, pay), the checkpointer on the -V of approve
     and pending.log on its V. The user stands apart and answers in a bubble.
   - Iso analogy (flat): a furnished flat, three pairs on the grid, the known thing on top and the new idea below.
   - Iso rules (guard): a log file, a gate and a checkpoint book, each with its rule and its fix.
   All scenes are iso: no scene has more than four messages in a row. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', own: 'What you own', wish: 'One import', flat: 'A furnished flat', show: 'Make a guess', name: 'Name it', guard: 'The rules', moral: 'The moral' };
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70];                                                  // notes on the right
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }

  var A = { bot: G.person(-28, -14), llm: G.model(-140, -70), gate: G.gate(56, 28), tool: G.tool(140, 70), srv: { x: -140, y: 42, a: 40, t: 30 },
    mate: G.person(84, -70), log: G.receipt(-252, -14), mate2: G.person(196, -14) };
  // the loop world, shared by four scenes: o.srv (alpha), o.gate (alpha), o.mate (alpha), o.log (alpha), o.bot (name), o.hi
  function world(o) {
    var hi = o.hi || {};
    // a part given as an alpha (0 to 1) fades in; its links exist from the start, so packets can ride them
    var L = { lb: D.Connect(A.llm, A.bot, { heads: 'both' }), bt: D.Connect(A.bot, A.tool, { heads: 'both' }) };
    if (o.gate != null) { L.bg = D.Connect(A.bot, A.gate, {}); L.gt = D.Connect(A.gate, A.tool, {}); }
    if (o.srv != null) L.bs = D.Connect(A.bot, A.srv, { heads: 'both' });
    if (o.mate != null) L.bm = D.Connect(A.bot, A.mate, { variant: hi.mate ? 'solid' : 'dashed' });
    if (o.log != null) L.ll = D.Connect(A.llm, A.log, {});
    var al = { bt: o.gate == null ? 1 : 1 - o.gate, bg: o.gate, gt: o.gate, bs: o.srv, bm: o.mate, ll: o.log };
    var links = Object.keys(L).map(function (k) { return al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join('');
    var ents = D.Model({ x: A.llm.x, y: A.llm.y, highlight: hi.llm, glow: hi.llm }) +
      (o.log ? fade(D.Receipt({ x: A.log.x, y: A.log.y, lines: 4, highlight: hi.log }), o.log) : '') +
      (o.mate ? fade(D.Person({ x: A.mate.x, y: A.mate.y, role: 'bot', face: 'left', highlight: hi.mate }), o.mate) : '') +
      (o.srv ? fade(D.Server({ x: A.srv.x, y: A.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv }), o.srv) : '') +
      D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      (o.gate ? fade(D.Gate({ x: A.gate.x, y: A.gate.y, state: 'open', highlight: hi.gate }), o.gate) : '') +
      D.Tool({ x: A.tool.x, y: A.tool.y, highlight: hi.tool });
    var over = name(A.llm, 'Model', null, hi.llm ? 'mint' : 'plain') + name(A.tool, 'billpay tools', 'server') +
      name(A.bot, o.bot || 'Agent loop', 'zap', hi.bot ? 'mint' : 'plain') +
      (o.gate ? fade(name(A.gate, 'Approval gate', null, hi.gate ? 'mint' : 'plain'), o.gate) : '') +
      (o.srv ? fade(name(A.srv, 'Temporal: durable run', null, hi.srv ? 'mint' : 'plain'), o.srv) : '') +
      (o.mate ? fade(name(A.mate, 'Refunds agent', null, hi.mate ? 'mint' : 'plain'), o.mate) : '') +
      (o.log ? fade(name(A.log, 'Request log', 'file', hi.log ? 'mint' : 'plain'), o.log) : '');
    return { L: L, links: links, ents: ents, over: over };
  }

  // the LangGraph world, shared by two scenes: o.rows, o.log (alpha), o.count, o.paused, o.hi
  var GR = { pro: { x: -140, y: -70, a: 40, t: 30 }, apr: { x: -28, y: -14, a: 40, t: 30 }, pay: { x: 84, y: 42, a: 40, t: 30 },
    ckpt: G.ledger(-140, 42), log: G.docs(84, -70), user: G.person(196, 28) };
  function graph(o) {
    var hi = o.hi || {};
    var L = { pa: D.Connect(GR.pro, GR.apr, {}), ay: D.Connect(GR.apr, GR.pay, { variant: o.paused ? 'off' : 'solid' }), ac: D.Connect(GR.apr, GR.ckpt, { heads: 'both' }) };
    if (o.log != null) L.al = D.Connect(GR.apr, GR.log, {});  // built while faded out too: packets read its pts on every frame
    var links = Object.keys(L).map(function (k) { return k === 'al' ? fade(L[k].svg, o.log) : L[k].svg; }).join('');
    var blk = function (b, label, mat, h) { return D.Block({ x: b.x, y: b.y, a: b.a, t: b.t, mat: mat, icon: false, label: label, highlight: h }); };
    var ents = blk(GR.pro, 'propose', 'blue', hi.pro) +
      (o.log ? fade(D.Docs({ x: GR.log.x, y: GR.log.y, count: o.count || 1, highlight: hi.log }), o.log) : '') +
      D.Ledger({ x: GR.ckpt.x, y: GR.ckpt.y, rows: o.rows || 0, highlight: hi.ckpt }) +
      blk(GR.apr, 'approve', o.paused ? 'orange' : 'blue', hi.apr) + blk(GR.pay, 'pay', 'green', hi.pay) +
      (o.user ? fade(D.Person({ x: GR.user.x, y: GR.user.y, role: 'customer', face: 'left' }), o.user) : '');
    var over = name(GR.pro, 'Node 1') + name(GR.apr, 'Node 2', null, hi.apr ? 'mint' : 'plain') + name(GR.pay, 'Node 3', null, hi.pay ? 'mint' : 'plain') +
      name(GR.ckpt, o.ckName || 'Checkpointer', null, hi.ckpt ? 'mint' : 'plain') +
      (o.log ? fade(name(GR.log, o.count > 1 ? 'pending.log: 2 lines' : 'pending.log', 'file', o.count > 1 ? 'danger' : 'plain'), o.log) : '') +
      (o.user ? fade(name(GR.user, 'User', 'user'), o.user) : '');
    return { L: L, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var w = world({ bot: 'Your agent loop' });
      var over = w.over;
      over += fade(Say({ x: -60, y: -150, text: 'Why not one import that does all of it?', from: 'person', tail: 'bl', max: 260 }), span(lt, L[0] + .3, L[2]));
      over += rail('A fair question', 'sand', span(lt, L[1], L[2]));
      over += rail('What do you give up when you import one?', 'ink', inA(lt, L[2]));
      over += rail('We answer it at the end.', 'sand', inA(lt, L[3]), 1);
      var pk = loop(w.L.lb.pts, lt, L[0] + .2, 99, 1.2, 'req', true) + loop(w.L.bt.pts, lt, L[0] + .9, 99, 1.2, 'mine');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    own: function (lt, L) {
      var w = world({ gate: inA(lt, L[2]), srv: inA(lt, L[2] + 1.6), hi: { bot: lt >= L[1] && lt < L[2], gate: lt >= L[2] && lt < L[2] + 1.6, srv: lt >= L[2] + 1.6 && lt < L[3] } });
      var over = w.over;
      over += rail('Start with what you already own', 'sand', span(lt, L[0], L[3]));
      over += note('Loop: about 50 lines', 'sand', inA(lt, L[1] + .4), 0);
      over += note('Approval gate: about 100', 'sand', inA(lt, L[2]), 1);
      over += note('Durable run: about 100', 'sand', inA(lt, L[2] + 1.6), 2);
      over += rail('You wrote every request it sends', 'mint', inA(lt, L[3]));
      var pk = loop(w.L.lb.pts, lt, L[1] + .2, L[2], 1.2, 'req', true) + loop(w.L.bt.pts, lt, L[1] + .9, L[2], 1.2, 'mine') +
        loop(w.L.bs.pts, lt, L[2] + 1.8, L[3], 1.2, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    wish: function (lt, L) {
      var bad = lt >= L[2] && lt < L[3];
      var w = world({ bot: 'Framework loop', mate: inA(lt, L[1]), log: inA(lt, L[3]), hi: { mate: bad, log: lt >= L[3], llm: lt >= L[3] } });
      var over = w.over;
      over += rail('The wish: one import, and all of it works', 'sand', span(lt, L[0], L[1]));
      over += rail('Import a framework, add a refunds agent', 'sand', span(lt, L[1], L[2]));
      over += fade(Say({ x: -150, y: -158, text: 'When is my power bill due?', from: 'person', tail: 'br', max: 220 }), span(lt, L[2], L[3]));
      over += rail('A plain bill question goes to refunds', 'danger', span(lt, L[2] + 1.0, L[3]));
      over += fade(P({ x: -140, y: -134, text: 'transfer_to_refunds_agent', tone: 'danger' }), inA(lt, L[3] + .8));
      over += note('An extra tool in the request', 'danger', inA(lt, L[3] + .8), 0);
      over += note('A description you never wrote', 'danger', inA(lt, L[3] + 2.0), 1);
      over += rail('Well. The model read it on every call.', 'ink', inA(lt, L[4]));
      var pk = ride(w.L.lb.pts, lt, L[2] + .2, 1.0, 'req', true) + ride(w.L.lb.pts, lt, L[2] + 1.2, 1.0, 'back') + loop(w.L.bm.pts, lt, L[2] + 2.2, L[3], 1.2, 'msg') +
        loop(w.L.ll.pts, lt, L[3] + .2, 99, 1.2, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    flat: function (lt, L) {
      // three pairs: the flat on top (y -98), the framework below (y 70), one pill per pair
      var XS = [-224, 0, 224], TOPY = -98, LOWY = 70;
      var top = [
        function (h) { return D.Key({ x: XS[0], y: TOPY, highlight: h }); },
        function (h) { return D.Shelf({ x: XS[1], y: TOPY - 14, highlight: h }); },
        function (h) { return D.Socket({ x: XS[2], y: TOPY, ports: 4, plugged: [0, 2], highlight: h }); }
      ];
      var geoTop = [G.key(XS[0], TOPY), G.shelf(XS[1], TOPY - 14), G.socket(XS[2], TOPY, 4)];
      var topName = ['You move in fast', 'Furniture: chosen for you', 'Wires behind the walls'];
      var topAt = [L[1], L[1] + 1.4, L[1] + 2.8];
      var low = [
        function (h) { return D.App({ x: XS[0], y: LOWY, highlight: h }); },
        function (h) { return D.Person({ x: XS[1], y: LOWY, role: 'bot', face: 'right', highlight: h }); },
        function (h) { return D.Model({ x: XS[2], y: LOWY, highlight: h, glow: h }); }
      ];
      var geoLow = [G.app(XS[0], LOWY), G.person(XS[1], LOWY), G.model(XS[2], LOWY)];
      var pairs = ['one import', 'loop, state, approvals', 'hidden prompts, retries'];
      var ents = '', over = '';
      for (var i = 0; i < 3; i++) {
        var at = L[2] + .4 + i * 1.6, mapped = lt >= at;
        ents += fade(top[i]((lt >= topAt[i] && lt < L[2]) || (mapped && lt < at + 1.6) || (i === 2 && lt >= L[3] && lt < L[4])), inA(lt, topAt[i]));
        over += fade(name(geoTop[i], topName[i], null, 'sand'), inA(lt, topAt[i]));
        ents += fade(low[i]((mapped && lt < at + 1.6) || (i === 2 && lt >= L[4])), inA(lt, at));
        over += fade(name(geoLow[i], pairs[i], null, 'violet'), inA(lt, at));
      }
      over += rail('A furnished flat', 'sand', span(lt, L[0], L[2]));
      over += rail('Now map it', 'ink', span(lt, L[2], L[3]));
      over += rail('A lamp flickers: where does its wire go?', 'sand', span(lt, L[3], L[4]));
      over += rail('Or you guess.', 'ink', span(lt, L[3] + 2.2, L[4]), 1);
      over += rail('Where it breaks: these wires change every call', 'danger', inA(lt, L[4]));
      over += rail('So log what the framework sends', 'mint', inA(lt, L[4] + 2.6), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    show: function (lt, L) {
      var paused = lt >= L[1] + 1.2 && lt < L[3], two = lt >= L[3];
      var g = graph({ rows: lt >= L[1] + 1.4 ? 2 : lt >= L[0] + 2 ? 1 : 0, paused: paused, log: inA(lt, L[4]), count: lt >= L[4] + 1.6 ? 2 : 1, user: inA(lt, L[2]),
        hi: { apr: lt >= L[1] && lt < L[4], log: lt >= L[4] } });
      var over = g.over;
      over += rail('Three nodes. No model at all.', 'sand', span(lt, L[0], L[1]));
      over += note('approve node starts (run 1)', 'sand', inA(lt, L[1] + .3), 0);
      over += fade(Say({ x: -110, y: -150, text: 'Pay $84.20 for BILL-1001?', from: 'bot', tail: 'br', max: 220 }), span(lt, L[1] + 1.2, L[2] + 1.5));
      over += fade(Say({ x: 250, y: -40, text: 'Yes.', from: 'person', tail: 'bl', max: 120 }), span(lt, L[2] + .4, L[4]));
      over += rail('Pause and guess: how many prints?', 'ink', span(lt, L[2] + 1.5, L[3]));
      over += note('approve node starts (run 2)', 'danger', inA(lt, L[3] + .3), 1);
      over += rail('Twice. The node runs again from the top.', 'danger', span(lt, L[3], L[4]));
      over += note('One click, two pending lines', 'danger', inA(lt, L[4] + 1.6), 2);
      var pk = ride(g.L.pa.pts, lt, L[0] + .4, 1.0, 'msg') + ride(g.L.ac.pts, lt, L[1] + .6, 1.0, 'write') +
        ride(g.L.ac.pts, lt, L[3] + .3, 1.0, 'back', true) + ride(g.L.ay.pts, lt, L[3] + 1.5, 1.0, 'mine') +
        ride(g.L.al.pts, lt, L[4] + .3, .9, 'write') + ride(g.L.al.pts, lt, L[4] + 1.3, .9, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var g = graph({ rows: 3, hi: { ckpt: lt >= L[1] && lt < L[3], apr: lt >= L[3] } });
      var over = g.over;
      over += rail('Name the parts', 'ink', span(lt, L[0], L[3] + 2));
      over += note('Checkpointer: saves each step', 'violet', inA(lt, L[1]), 0);
      over += note('thread_id: one saved run', 'violet', inA(lt, L[2]), 1);
      over += note('interrupt(), Command(resume=)', 'violet', inA(lt, L[3]), 2);
      var pk = loop(g.L.ac.pts, lt, L[1] + .3, L[3], 1.2, 'write') + loop(g.L.ay.pts, lt, L[3] + .8, 99, 1.4, 'mine');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      // three rules, three things on the floor: the log file, a gate that does not hold, the checkpoint book
      var XS = [-252, 0, 252], Y = -28, act = lt < L[1] ? -1 : lt < L[2] ? 0 : lt < L[3] ? 1 : 2;
      var at = [G.docs(XS[0], Y), G.gate(XS[1], Y - 14), G.ledger(XS[2], Y)];
      var ents = D.Docs({ x: at[0].x, y: at[0].y, count: 2, highlight: act === 0 }) +
        D.Gate({ x: at[1].x, y: at[1].y, state: 'open', highlight: act === 1 }) + D.Ledger({ x: at[2].x, y: at[2].y, rows: 4, highlight: act === 2 });
      var rule = ['A write above it: twice', 'A bare except: no pause', 'In memory: lost on restart'], fix = ['Write below, or use a key', 'Catch only what you expect', 'A database checkpointer'];
      var over = rail('This power has rules', 'sand', inA(lt, L[0]));
      for (var i = 0; i < 3; i++) {
        over += fade(P({ x: at[i].x, y: G.under(at[i]), text: rule[i], tone: 'danger' }), inA(lt, L[i + 1]));
        over += fade(P({ x: at[i].x, y: G.under(at[i]) + 32, text: fix[i], tone: 'mint' }), inA(lt, L[i + 1] + 1.4));
      }
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var w = world({ bot: 'Framework loop', gate: 1, srv: 1, log: 1, hi: { log: lt >= L[0] + .8 } });
      var over = w.over;
      over += rail('What you give up: the view of what it sends', 'ink', span(lt, L[0], L[2]));
      over += rail('Unless you log it', 'mint', span(lt, L[0] + 2.2, L[2]), 1);
      over += note('It packages parts you know', 'mint', inA(lt, L[1]), 0);
      over += note('Know it before you depend on it', 'mint', inA(lt, L[1] + 1.6), 1);
      over += rail('Next: the vendor SDKs, and how to choose', 'sand', inA(lt, L[2]));
      var pk = loop(w.L.lb.pts, lt, L[0] + .3, 99, 1.2, 'req', true) + loop(w.L.ll.pts, lt, L[0] + 1.0, 99, 1.2, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
