/* House 3D frames for "The workflow decides, activities act" (w09d5-split).
   draw(t) renders the frame at time t from window.TL alone. It mixes diagram kinds, one per scene:
   - Iso (ask, loop, save, show, moral): every object on a grid node (x = 14i, y = 7j, i + j even), links from
     Connect along U and V. A diamond: agent (-28, -14) -U-> billpay tools (84, 42), agent -V-> Temporal server
     (-140, 42) -U-> event history (-28, 98). The model hangs off the agent on -U, the user on V, billpay.db off the
     tools on V. In the save scene a save file stands where the server stands later.
   - Iso analogy (recorder): a flight recorder, three pairs on the grid, the known thing on top and the new idea
     below, each named in one pill.
   - Iso rules (guard): a clock, a full history book and an API key, each with its rule and its fix.
   All scenes are iso: the order here has at most four messages, which numbered packets show. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', loop: 'The bill-pay loop', save: 'The obvious fix', recorder: 'A flight recorder', show: 'Make a guess', name: 'Name it', guard: 'The rules', moral: 'The moral' };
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

  var A = { bot: G.person(-28, -14), llm: G.model(-140, -70), tool: G.tool(84, 42), db: { x: 196, y: -14, a: 34, t: 30 },
    user: G.person(112, -84), srv: { x: -140, y: 42, a: 40, t: 30 }, hist: G.ledger(-28, 98), file: G.docs(-140, 42) };
  var X = 290, ROW = [-130, -100, -70];                                                  // notes on the right, above the database
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }

  // the iso world, shared by five scenes: o.temporal (alpha), o.file (alpha), o.down (the process is gone),
  // o.guess (the model guesses), o.off {lb, bt} (no real call: the result comes from history), o.rows, o.bot (name), o.hi
  function world(o) {
    var hi = o.hi || {}, off = o.off || {}, cut = function (k) { return o.down ? 'cut' : off[k] ? 'off' : 'solid'; };
    var L = {
      lb: D.Connect(A.llm, A.bot, { heads: 'both', variant: cut('lb') }), bu: D.Connect(A.bot, A.user, { heads: 'both', variant: o.down ? 'cut' : 'solid' }),
      bt: D.Connect(A.bot, A.tool, { heads: 'both', variant: cut('bt') }), td: D.Connect(A.tool, A.db, {})
    };
    if (o.temporal) { L.bs = D.Connect(A.bot, A.srv, { heads: 'both', variant: o.down ? 'cut' : 'solid' }); L.sh = D.Connect(A.srv, A.hist, { heads: 'both' }); }
    if (o.file != null) L.bf = D.Connect(A.bot, A.file, { heads: 'both', variant: o.down ? 'cut' : 'solid' });  // built while faded out too: packets read its pts on every frame
    var links = Object.keys(L).map(function (k) { return k === 'bs' || k === 'sh' ? fade(L[k].svg, o.temporal) : k === 'bf' ? fade(L[k].svg, o.file) : L[k].svg; }).join('');
    var ents = D.Model({ x: A.llm.x, y: A.llm.y, mat: o.guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'left', highlight: hi.user }) +
      (o.temporal ? fade(D.Server({ x: A.srv.x, y: A.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv }), o.temporal) : '') +
      (o.file ? fade(D.Docs({ x: A.file.x, y: A.file.y, highlight: hi.file }), o.file) : '') +
      D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'right', highlight: hi.bot && !o.down, dim: o.down }) +
      (o.temporal ? fade(D.Ledger({ x: A.hist.x, y: A.hist.y, rows: o.rows || 0, highlight: hi.hist }), o.temporal) : '') +
      D.Tool({ x: A.tool.x, y: A.tool.y, highlight: hi.tool }) + D.Cylinder({ x: A.db.x, y: A.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db });
    var over = name(A.llm, 'Model') + name(A.user, 'User', 'user') + name(A.bot, o.bot || 'Agent loop', 'zap', o.down || o.bad ? 'danger' : hi.bot ? 'mint' : 'plain') +
      name(A.tool, 'billpay tools', 'server', hi.tool ? 'mint' : 'plain') + name(A.db, 'billpay.db', 'database', hi.db ? 'mint' : 'plain') +
      (o.temporal ? fade(name(A.srv, 'Temporal server', null, hi.srv ? 'mint' : 'plain') + name(A.hist, 'Event history', null, hi.hist ? 'mint' : 'plain'), o.temporal) : '') +
      (o.file ? fade(name(A.file, 'save.json', 'file', hi.file ? 'mint' : 'plain'), o.file) : '');
    return { L: L, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var w = world({ down: lt >= L[1] + .3, hi: { llm: lt < L[1] } });
      var over = w.over;
      over += fade(Say({ x: -150, y: -160, text: 'Next: billpay_find_bills.', from: 'bot', tail: 'br', max: 220 }), span(lt, L[0] + 1.2, L[1]));
      over += rail('The process crashed', 'danger', span(lt, L[1], L[2]));
      over += rail('When the run starts again, is the model asked again?', 'ink', inA(lt, L[2]));
      over += rail('We answer it at the end.', 'sand', inA(lt, L[3]), 1);
      var pk = ride(w.L.lb.pts, lt, L[0] + .2, 1.0, 'req', true) + ride(w.L.lb.pts, lt, L[0] + 1.3, 1.0, 'back');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    loop: function (lt, L) {
      var down = lt >= L[2] && lt < L[4], w = world({ down: down, guess: lt >= L[4], hi: { db: lt >= L[4] + 1.5 } });
      var over = w.over;
      over += rail('The bill-pay loop: one Python process', 'sand', span(lt, L[0], L[2]));
      var gone = lt >= L[3] && lt < L[4];
      ['messages', 'step count', 'pending payment'].forEach(function (t, i) {
        over += note(t + (gone ? ': gone' : ': in memory'), gone ? 'danger' : 'sand', span(lt, L[1] + i * .6, L[4]), i);
      });
      over += rail('A deploy restarts the process', 'danger', span(lt, L[2], L[4]));
      over += rail('It starts over from the first message', 'danger', span(lt, L[3] + .8, L[4]), 1);
      over += rail('Again: another path, and a second write', 'danger', inA(lt, L[4]));
      var pk = loop(w.L.lb.pts, lt, L[0] + .2, L[2] - .3, 1.2, 'req', true) + loop(w.L.bt.pts, lt, L[0] + .9, L[2] - .3, 1.2, 'mine') +
        ride(w.L.td.pts, lt, L[4] + .6, .8, 'write') + ride(w.L.td.pts, lt, L[4] + 1.8, .8, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    save: function (lt, L) {
      var down = lt >= L[2] + 2.0 && lt < L[3] + .6, w = world({ file: inA(lt, L[0]), down: down, hi: { file: lt >= L[0] && lt < L[2], db: lt >= L[3] } });
      var over = w.over;
      over += note('After each step: save', 'mint', inA(lt, L[0]), 0);
      over += note('On restart: load, carry on', 'mint', inA(lt, L[1]), 1);
      over += rail('Crash: after the payment, before the save', 'danger', span(lt, L[2], L[4]));
      over += note('save.json: no payment yet', 'danger', inA(lt, L[3]), 2);
      over += rail('So the loop pays again', 'danger', span(lt, L[3] + 1.2, L[4]), 1);
      over += rail('Well. Two payments for one bill.', 'ink', inA(lt, L[4]));
      var pk = loop(w.L.bf.pts, lt, L[0] + .6, L[1], 1.2, 'write') + ride(w.L.bf.pts, lt, L[1] + .3, 1.1, 'back', true) +
        ride(w.L.bt.pts, lt, L[2] + .2, .9, 'mine') + ride(w.L.td.pts, lt, L[2] + 1.1, .8, 'write') +
        ride(w.L.bt.pts, lt, L[3] + .7, .9, 'mine') + ride(w.L.td.pts, lt, L[3] + 1.6, .8, 'write');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    recorder: function (lt, L) {
      // three pairs: the known thing on top (y -98), the new idea below (y 70), one pill per pair
      var XS = [-224, 0, 224], TOPY = -98, LOWY = 70;
      var top = [
        function (h) { return D.Vault({ x: XS[0], y: TOPY, highlight: h }); },
        function (h) { return D.Receipt({ x: XS[1], y: TOPY - 14, lines: 3, highlight: h }); },
        function (h) { return D.Conveyor({ x: XS[2], y: TOPY, cells: 4, axis: 'V', items: ['purple', 'purple'], highlight: h }); }
      ];
      var geoTop = [G.vault(XS[0], TOPY), G.receipt(XS[1], TOPY - 14), G.conveyor(XS[2], TOPY, 4, 'V')];
      var topName = ['A recorder outside the plane', 'The tape: every call', 'Play back, then carry on'];
      var topAt = [L[1], L[1] + 1.4, L[2]];
      var low = [
        function (h) { return D.Server({ x: XS[0], y: LOWY + 17, units: 2, mat: 'purple', highlight: h }); },
        function (h) { return D.Ledger({ x: XS[1], y: LOWY, rows: 5, highlight: h }); },
        function (h) { return D.Person({ x: XS[2], y: LOWY, role: 'bot', face: 'right', highlight: h }); }
      ];
      var geoLow = [{ x: XS[0], y: LOWY, a: 40, t: 30 }, G.ledger(XS[1], LOWY), G.person(XS[2], LOWY)];
      var pairs = ['recorder = the Temporal server', 'tape = the history', 'playback = replay'];
      var ents = '', over = '';
      for (var i = 0; i < 3; i++) {
        var at = L[3] + .4 + i * 1.6, mapped = lt >= at;
        ents += fade(top[i](lt >= topAt[i] && lt < L[3] || (mapped && lt < at + 1.6)), inA(lt, topAt[i]));
        over += fade(name(geoTop[i], topName[i], null, 'sand'), inA(lt, topAt[i]));
        ents += fade(low[i](mapped && lt < at + 1.6), inA(lt, at));
        over += fade(name(geoLow[i], pairs[i], null, 'violet'), inA(lt, at));
      }
      over += rail('A flight recorder with a resume button', 'sand', span(lt, L[0], L[3]));
      over += rail('Now map it', 'ink', span(lt, L[3], L[4]));
      over += rail('Not only playback: your code runs again', 'danger', inA(lt, L[4]));
      over += rail('So the code must decide the same way', 'mint', inA(lt, L[4] + 2.4), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    show: function (lt, L) {
      var replay = lt >= L[2], broke = lt >= L[5];
      var w = world({ temporal: 1, rows: lt >= L[1] ? 2 : lt >= L[0] + 2 ? 1 : 0, off: { lb: lt >= L[3] && !broke, bt: lt >= L[4] && !broke },
        bot: broke ? 'Mismatch' : replay ? 'Replay' : 'Workflow', bad: broke, hi: { hist: lt >= L[1] && lt < L[3], bot: lt >= L[3] && lt < L[5] } });
      var over = w.over;
      over += note('call_llm → find_bills', 'violet', inA(lt, L[0] + .4), 0);
      over += note('run_tool → 2 bills', 'violet', inA(lt, L[0] + 2.4), 1);
      over += rail('Both results sit in the history', 'mint', span(lt, L[1], L[2]));
      over += rail('Replay. Pause and guess: how many model calls?', 'ink', span(lt, L[2], L[3]));
      over += rail('Zero. The reply comes from history.', 'mint', span(lt, L[3], L[5]));
      over += note(broke ? 'Steps do not match: run stops' : '0 real model calls', broke ? 'danger' : 'mint', inA(lt, L[3] + .6), 2);
      over += rail('Back where it was', 'mint', span(lt, L[4] + .4, L[5]), 1);
      over += rail('The code reads the clock: a new branch', 'danger', inA(lt, L[5]));
      var pk = ride(w.L.lb.pts, lt, L[0] + .2, .9, 'req', true) + ride(w.L.lb.pts, lt, L[0] + 1.1, .9, 'back') +
        ride(w.L.bt.pts, lt, L[0] + 2.1, .9, 'mine') + ride(w.L.bt.pts, lt, L[0] + 3.0, .9, 'back', true) +
        ride(w.L.bs.pts, lt, L[1] + .2, .9, 'msg') + ride(w.L.sh.pts, lt, L[1] + 1.1, .9, 'msg') +
        ride(w.L.sh.pts, lt, L[3] + .2, .9, 'back', true) + ride(w.L.bs.pts, lt, L[3] + 1.1, .9, 'back', true) +
        ride(w.L.sh.pts, lt, L[4] + .2, .9, 'back', true) + ride(w.L.bs.pts, lt, L[4] + 1.1, .9, 'back', true) +
        ride(w.L.bs.pts, lt, L[5] + 1.2, .9, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var w = world({ temporal: 1, rows: 2, bot: 'Workflow', off: { lb: false },
        hi: { bot: lt >= L[1] && lt < L[2], llm: lt >= L[2] && lt < L[3], tool: lt >= L[2] && lt < L[3], srv: lt >= L[3], hist: lt >= L[3] } });
      var over = w.over;
      over += rail('Name the parts', 'ink', span(lt, L[0], L[3] + 1.6));
      over += note('Workflow: decides, the same way', 'violet', inA(lt, L[1]), 0);
      over += note('Activity: model call, tool call', 'violet', inA(lt, L[2]), 1);
      over += note('History: every result', 'violet', inA(lt, L[3]), 2);
      over += rail('Durable execution', 'mint', inA(lt, L[3] + 1.6));
      var pk = loop(w.L.lb.pts, lt, L[2] + .3, L[3], 1.2, 'req', true) + loop(w.L.bt.pts, lt, L[2] + .9, L[3], 1.2, 'mine') +
        loop(w.L.bs.pts, lt, L[3] + .3, 99, 1.2, 'msg') + loop(w.L.sh.pts, lt, L[3] + 1.0, 99, 1.2, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      // three rules, three things on the floor: the clock, the history book, the API key
      var XS = [-252, 0, 252], Y = -28, act = lt < L[1] ? -1 : lt < L[2] ? 0 : lt < L[3] ? 1 : 2;
      var at = [G.stopwatch(XS[0], Y - 14), G.ledger(XS[1], Y), G.key(XS[2], Y)];
      var ents = D.Stopwatch({ x: at[0].x, y: at[0].y, value: .6, highlight: act === 0 }) +
        D.Ledger({ x: at[1].x, y: at[1].y, rows: 12, highlight: act === 1 }) + D.Key({ x: at[2].x, y: at[2].y, highlight: act === 2 });
      var rule = ['No clock, no random', 'History grows', 'No API keys in history'], fix = ['Ask Temporal: time and ids', 'continue-as-new: a fresh run', 'Activities read the environment'];
      var over = rail('This power has rules', 'sand', inA(lt, L[0]));
      for (var i = 0; i < 3; i++) {
        over += fade(P({ x: at[i].x, y: G.under(at[i]), text: rule[i], tone: i === 1 ? 'sand' : 'danger' }), inA(lt, L[i + 1]));
        over += fade(P({ x: at[i].x, y: G.under(at[i]) + 32, text: fix[i], tone: 'mint' }), inA(lt, L[i + 1] + 1.4));
      }
      return { links: '', ents: ents, packets: '', over: over };
    },
    moral: function (lt, L) {
      var w = world({ temporal: 1, rows: 2, off: { lb: true }, bot: 'Workflow', hi: { hist: lt >= L[1] } });
      var over = w.over;
      over += rail('Is the model asked again? No.', 'mint', inA(lt, L[0]));
      over += note('The workflow decides', 'mint', inA(lt, L[1]), 0);
      over += note('Activities act', 'mint', inA(lt, L[1] + 1.2), 1);
      over += note('The history remembers', 'mint', inA(lt, L[1] + 2.2), 2);
      over += rail('Next: who retries a failed model call?', 'sand', inA(lt, L[2]), 1);
      var pk = loop(w.L.sh.pts, lt, L[0] + .3, 99, 1.2, 'back', true) + loop(w.L.bs.pts, lt, L[0] + 1.0, 99, 1.2, 'back', true);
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
