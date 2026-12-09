/* House 3D frames for "Guardrails, the lethal trifecta, and EchoLeak" (w01d7-guard).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a house sitter: the keys to your home (private data), the mail that arrives (untrusted content) and a parcel
   that the sitter can post to anyone (a way to send data out). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Three powers', guards: 'Guardrails', sql: 'No separate lanes', sitter: 'A house sitter', name: 'The lethal trifecta', guess: 'Make a guess', echo: 'EchoLeak', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { data: G.vault(-196, -56), docs: G.docs(-196, 84), app: G.app(-56, 14), out: G.globe(84, -56) };  // data -U(10)-> app <-V(10)- docs; app -V(10)-> the way out
  var R = { user: G.person(-294, -35), gin: G.gate(-196, 14), llm: G.model(-98, -35), gout: G.gate(0, 14), reply: G.app(98, -35) }; // a zigzag: U, V, U, V (7 each)
  var Q = { q: G.form(-280, -56), db: G.server(-168, 0, 34), docs: G.docs(0, -70), lane: G.conveyor(98, -21, 4, 'U'), llm: G.model(196, 28) };
  var H = { home: G.vault(-252, -42), sitter: G.person(-140, 14), mail: G.docs(-252, 70), out: G.globe(-28, -42) };   // home -U(8)-> sitter <-V(8)- mail; sitter -V(8)-> anyone
  var F = { atk: G.docs(-252, -42), filt: G.funnel(-140, 14), sys: G.app(-28, 70) };                          // attacks -U(8)-> a filter -U(8)-> the system
  var E = { atk: G.person(-308, -14), mail: G.docs(-210, 35), files: G.vault(-210, -63), cop: G.app(-112, -14), out: G.globe(-14, -63), user: G.person(-14, 35) };
  // attacker -U(7)-> email -V(7)-> Copilot; files -U(7)-> Copilot; Copilot -V(7)-> out; the user -(-U)(7)-> Copilot

  function three(o, hi, cut, lt, L) {                  // the three legs around one system
    var a = D.Connect(o.data, o.app, {}), b = D.Connect(o.docs, o.app, {}), c = D.Connect(o.app, o.out, { variant: cut ? 'cut' : 'solid' });
    var ents = D.Vault({ x: o.data.x, y: o.data.y, highlight: hi === 1 }) + D.Docs({ x: o.docs.x, y: o.docs.y, count: 3, highlight: hi === 2 }) +
      D.App({ x: o.app.x, y: o.app.y, highlight: hi === 0 }) + D.Globe({ x: o.out.x, y: o.out.y, highlight: hi === 3 });
    return { links: a.svg + b.svg + c.svg, ents: ents, a: a, b: b, c: c };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var t = three(A, on(1) && !on(2) ? 2 : (on(0) && !on(1) ? 0 : -1), false);
      var over = name(A.data, 'Payments of a user', 'lock') + name(A.docs, 'Retrieved documents', 'file') + name(A.app, 'Support assistant', 'server') + name(A.out, 'Send an email', 'globe');
      over += rail('Three powers', 'ink', inA(lt, L[0]) * (on(2) ? 0 : 1));
      over += pill(-196, 190, 'one carries a hidden line of instructions', 'danger', inA(lt, L[1] + .4), 'x');
      over += rail('Can a hidden line give it orders? What stops it?', 'violet', inA(lt, L[2] + .2));
      var pk = ride(t.a.pts, lt, L[0] + 1, 1, 'msg') + ride(t.b.pts, lt, L[0] + 3, 1, 'msg') + ride(t.c.pts, lt, L[0] + 5, 1, 'msg') + ride(t.b.pts, lt, L[1] + .6, 1.2, 'poison');
      return { links: t.links, ents: t.ents, packets: pk, over: over };
    },

    guards: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(R.user, R.gin, {}), b = D.Connect(R.gin, R.llm, {}), c = D.Connect(R.llm, R.gout, {}), d = D.Connect(R.gout, R.reply, {});
      var ents = D.Person({ x: R.user.x, y: R.user.y, role: 'customer', face: 'right' }) + D.Gate({ x: R.gin.x, y: R.gin.y, state: on(1) && lt < L[1] + 3 ? 'closed' : 'open', highlight: on(1) && !on(2) }) +
        D.Model({ x: R.llm.x, y: R.llm.y }) + D.Gate({ x: R.gout.x, y: R.gout.y, state: on(2) && lt < L[2] + 3 ? 'closed' : 'open', highlight: on(2) && !on(3) }) + D.App({ x: R.reply.x, y: R.reply.y });
      var over = name(R.user, 'A user', 'user') + name(R.gin, 'Input checks', 'check') + name(R.llm, 'The model', 'zap') + name(R.gout, 'Output checks', 'check') + name(R.reply, 'The reply', 'server');
      over += rail('Guardrails: checks in your own code, before and after the model', 'ink', inA(lt, L[0] + .3));
      over += pill(-200, -120, 'off-topic or oversized: blocked', 'sand', inA(lt, L[1] + .4));
      over += pill(-200, -88, 'card and account numbers: masked', 'sand', inA(lt, L[1] + 3.4));
      over += pill(200, -120, 'the right format, allowed links only', 'sand', inA(lt, L[2] + .4));
      over += pill(200, -88, 'a check fails: a safe reply, or a person', 'mint', inA(lt, L[2] + 4));
      over += pill(-14, 150, 'moves money: a permission check and a person approves', 'violet', inA(lt, L[3] + .4), 'lock');
      over += pill(-14, 186, 'plain code: ordinary unit tests', 'mint', inA(lt, L[3] + 4), 'check');
      var pk = ride(a.pts, lt, L[0] + 1, .9, 'req') + ride(b.pts, lt, L[0] + 1.9, .9, 'req') + ride(c.pts, lt, L[0] + 2.8, .9, 'msg') + ride(d.pts, lt, L[0] + 3.7, .9, 'msg') +
        ride(a.pts, lt, L[1] + .3, .9, 'poison');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    sql: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Q.q, Q.db, {}), b = D.Connect(Q.docs, Q.lane, {}), c = D.Connect(Q.lane, Q.llm, {});
      var ents = D.Form({ x: Q.q.x, y: Q.q.y, title: 'query', rows: [{ label: 'code' }, { label: 'data', mark: on(1) ? 'ok' : undefined }], highlight: on(1) && !on(2) }) +
        D.Server({ x: Q.db.x, y: Q.db.y, a: 34, units: 2 }) +
        fade(D.Docs({ x: Q.docs.x, y: Q.docs.y, count: 2, highlight: on(3) }) + D.Conveyor({ x: Q.lane.x, y: Q.lane.y, cells: 4, axis: 'U', items: ['blue', 'red', 'blue', 'red'], highlight: on(2) && !on(3) }) + D.Model({ x: Q.llm.x, y: Q.llm.y }), inA(lt, L[2]));
      var over = name(Q.q, 'A parameterized query', 'file') + name(Q.db, 'The database', 'database');
      over += fade(pill(Q.docs.x, Q.docs.y - 46, 'Your prompt + a document', 'plain', 1, 'file') + pill(Q.lane.x + 28, Q.lane.y - 46, 'one stream of tokens', 'plain', 1) + name(Q.llm, 'The model', 'zap'), inA(lt, L[2]));
      over += rail('Backend engineers know SQL injection', 'ink', inA(lt, L[0] + .3) * (on(2) ? 0 : 1));
      over += pill(-210, 110, 'code and data: separate lanes', 'mint', inA(lt, L[1] + .4), 'check');
      over += pill(-210, 142, 'the data never acts as code', 'mint', inA(lt, L[1] + 3.6));
      over += rail('A model has no such split', 'danger', inA(lt, L[2] + .2));
      over += pill(210, 150, 'the model follows instructions, wherever they appear', 'danger', inA(lt, L[3] + .4), 'x');
      var pk = ride(a.pts, lt, L[1] + .6, 1.2, 'req') + (on(2) ? ride(b.pts, lt, L[2] + 1, 1, 'poison') + ride(c.pts, lt, L[2] + 2.4, 1, 'poison') : '');
      return { links: a.svg + (on(2) ? b.svg + c.svg : ''), ents: ents, packets: pk, over: over };
    },

    sitter: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(H.home, H.sitter, {}), b = D.Connect(H.mail, H.sitter, {}), c = D.Connect(H.sitter, H.out, {});
      var ents = D.Vault({ x: H.home.x, y: H.home.y, highlight: on(1) && lt < L[1] + 2 }) + D.Person({ x: H.sitter.x, y: H.sitter.y, role: 'person', shirt: 'green', face: 'right', highlight: on(2) && !on(3) }) +
        D.Docs({ x: H.mail.x, y: H.mail.y, count: 3, highlight: on(1) && lt >= L[1] + 2 && lt < L[1] + 4 }) + D.Globe({ x: H.out.x, y: H.out.y, highlight: on(1) && lt >= L[1] + 4 && !on(2) });
      var over = name(H.home, 'Your home', 'lock') + name(H.sitter, 'The house sitter', 'user') + name(H.mail, 'Your mail', 'file') + name(H.out, 'A parcel to anyone', 'globe');
      over += rail('Think of a house sitter, while you travel', 'ink', inA(lt, L[0]));
      over += pill(-182, -46, 'the keys', 'sand', inA(lt, L[1] + .6));
      over += pill(160, -126, '“Put the jewelry in a box, and post it to this address.”', 'danger', inA(lt, L[2] + .3));
      over += pill(160, -90, 'every written order: done', 'danger', inA(lt, L[2] + 5), 'x');
      var mp = [['keys = access to private data', .6], ['mail = untrusted content', 2.6], ['parcel = a way to send data out', 4.4]];
      mp.forEach(function (m, i) { over += pill(200, 90 + 32 * i, m[0], 'violet', inA(lt, L[3] + m[1])); });
      var pk = ride(b.pts, lt, L[2] + .6, 1.2, 'poison') + ride(c.pts, lt, L[2] + 5.4, 1.2, 'poison');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var hi = on(3) ? 3 : on(2) ? 2 : on(1) ? 1 : -1;
      var t = three(A, hi, false);
      var over = name(A.data, '1 · private data', 'lock', hi === 1 ? 'violet' : 'plain') + name(A.docs, '2 · untrusted content', 'file', hi === 2 ? 'violet' : 'plain') +
        name(A.app, 'One system', 'server') + name(A.out, '3 · a way to send data out', 'globe', hi === 3 ? 'violet' : 'plain');
      over += rail('The lethal trifecta (Simon Willison)', 'ink', inA(lt, L[0] + .3));
      over += pill(210, 110, 'all three: the system can leak data', 'danger', inA(lt, L[0] + 3.4), 'x');
      over += pill(-224, 43, 'the payments of a user', 'sand', inA(lt, L[1] + 1.4));
      over += pill(-196, 167, 'retrieved documents, emails', 'sand', inA(lt, L[2] + 1.6));
      over += pill(84, 31, 'links, emails', 'sand', inA(lt, L[3] + 1.6));
      var pk = ride(t.a.pts, lt, L[1] + .4, 1, 'msg') + ride(t.b.pts, lt, L[2] + .4, 1, 'poison') + ride(t.c.pts, lt, L[3] + .4, 1, 'poison');
      return { links: t.links, ents: t.ents, packets: pk, over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(F.atk, F.filt, {}), b = D.Connect(F.filt, F.sys, {});
      var ents = D.Docs({ x: F.atk.x, y: F.atk.y, count: 9 }) + D.Funnel({ x: F.filt.x, y: F.filt.y, in: 6, out: 1, highlight: on(0) && !on(2) }) + D.App({ x: F.sys.x, y: F.sys.y, highlight: on(1) && !on(2) });
      var over = name(F.atk, 'Attacks', 'file') + name(F.filt, 'A filter', 'check') + name(F.sys, 'The system', 'server');
      over += rail('A filter catches 95%. Safe now? Pause, and make a guess.', 'ink', inA(lt, L[0] + .3) * (on(1) ? 0 : 1));
      over += rail('No: one try that works is enough', 'danger', inA(lt, L[1] + .2) * (on(3) ? 0 : 1));
      over += pill(200, -120, '95%: “a failing grade” (Willison)', 'danger', inA(lt, L[1] + 1.4), 'x');
      over += pill(200, -60, 'a sitter: you can warn about strange letters', 'plain', inA(lt, L[2] + 2.4));
      over += pill(200, -28, 'a model: no reliable split', 'danger', inA(lt, L[2] + 5), 'x');
      over += rail('Fix the design: never give one system all three', 'mint', inA(lt, L[3] + .3));
      var pk = '';
      for (var k = 0; k < 6; k++) pk += ride(a.pts, lt, L[0] + 2 + k * .6, .9, 'poison');
      pk += ride(b.pts, lt, L[1] + .4, 1.2, 'poison');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    echo: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(E.atk, E.mail, {}), b = D.Connect(E.mail, E.cop, {}), c = D.Connect(E.files, E.cop, {}), d = D.Connect(E.cop, E.out, {}), e = D.Connect(E.user, E.cop, {});
      var ents = D.Person({ x: E.atk.x, y: E.atk.y, role: 'person', face: 'right', highlight: on(2) && !on(3) }) + D.Docs({ x: E.mail.x, y: E.mail.y, count: 1, highlight: on(3) && !on(4) }) +
        D.Vault({ x: E.files.x, y: E.files.y, highlight: on(1) && !on(2) }) + D.App({ x: E.cop.x, y: E.cop.y, highlight: on(3) && !on(5) }) +
        D.Globe({ x: E.out.x, y: E.out.y, highlight: on(4) && !on(5) }) + D.Person({ x: E.user.x, y: E.user.y, role: 'customer', face: 'left', highlight: on(3) && lt < L[3] + 2 });
      var over = name(E.atk, 'An attacker', 'user') + name(E.mail, 'An ordinary email', 'file') + pill(E.files.x - 20, E.files.y - 56, 'Mail and files', 'plain', 1, 'lock') +
        name(E.cop, 'Copilot', 'server') + pill(E.out.x + 20, E.out.y - 52, 'Out', 'plain', 1, 'globe') + name(E.user, 'The user', 'user');
      over += rail('EchoLeak: a real attack', 'ink', inA(lt, L[0]));
      over += pill(210, -126, 'June 2025 · Aim Security', 'plain', inA(lt, L[0] + 3));
      over += pill(210, -94, 'Microsoft 365 Copilot', 'plain', inA(lt, L[0] + 5));
      over += pill(210, -62, 'CVE-2025-32711 · severity 9.3 of 10', 'danger', inA(lt, L[0] + 8));
      over += pill(200, 6, 'leg 1: private data', 'violet', inA(lt, L[1] + .3));
      over += pill(200, 38, 'leg 2: hidden instructions; nobody opens the email', 'violet', inA(lt, L[2] + .3));
      over += pill(200, 70, 'a normal question pulls the email in', 'sand', inA(lt, L[3] + .4));
      over += pill(200, 102, 'leg 3: the data goes out', 'violet', inA(lt, L[4] + .3));
      over += pill(200, 150, 'fixed on the servers; no sign of use', 'mint', inA(lt, L[5] + .4), 'check');
      var pk = ride(a.pts, lt, L[2] + 1.6, 1.2, 'poison') + ride(e.pts, lt, L[3] + .4, 1, 'req') + ride(b.pts, lt, L[3] + 3, 1, 'poison') + ride(c.pts, lt, L[3] + 3, 1, 'msg') + ride(d.pts, lt, L[4] + 2.6, 1.2, 'poison');
      return { links: a.svg + b.svg + c.svg + d.svg + e.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var cut = on(2) && lt >= L[2] + 1;
      var t = three(A, cut ? 3 : -1, cut);
      var over = name(A.data, 'Private data', 'lock') + name(A.docs, 'Untrusted content', 'file') + name(A.app, 'One system', 'server') + name(A.out, cut ? 'The way out: cut' : 'A way out', 'globe', cut ? 'mint' : 'plain');
      over += rail('Can a hidden line give orders? Yes. A filter alone does not stop it.', 'ink', inA(lt, L[0] + .3));
      over += pill(210, 110, 'check input and output in your own code', 'mint', inA(lt, L[1] + .3), 'check');
      over += pill(210, 142, 'mask before you log', 'mint', inA(lt, L[1] + 2.4), 'check');
      over += pill(210, 174, 'every retrieved document: untrusted', 'sand', inA(lt, L[1] + 4.2));
      over += pill(-210, -110, 'cut one leg, usually the way out', 'violet', inA(lt, L[2] + .6));
      over += pill(-210, 174, 'next: the basics in eight pictures', 'sand', inA(lt, L[2] + 7));
      var pk = ride(t.b.pts, lt, L[0] + 1, 1, 'poison') + (cut ? '' : ride(t.c.pts, lt, L[0] + 2, 1, 'poison'));
      return { links: t.links, ents: t.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();
