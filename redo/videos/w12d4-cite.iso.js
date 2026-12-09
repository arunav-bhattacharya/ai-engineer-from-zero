/* House 3D frames for "Cite or refuse: the policy path and checks in code" (w12d4-cite).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question and the moral (ask, moral): the model (U) writes a reply that cites chunk #9; the reply (V) reaches
     the customer. In the moral, gate 2 stands between them.
   - A source looks like proof (trust): the model sends one reply with a copied id (V) and one with an invented id (U).
   - A strict schema (schema): citations (U) and a schema (V) meet in one request; the request (U) gets a 400.
   - Accounts payable (invoice): the bill (U) and the invoice system (V) meet at the match gate; the gate (V) pays.
   - Gate two (gate): the retrieved docs (U) and the reply (V) meet at gate 2; gate 2 has a cut link (V) to the customer.
   - Name it, guardrail (name, guard): model (U) to answer, answer (V) to code, code (U) to the customer; a judge (U,
     dashed) hangs off the answer.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r, x) { return fade(P({ x: x || X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, dim) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var BEAT = { ask: 'The question', trust: 'A source looks like proof', schema: 'A strict schema?', invoice: 'Accounts payable',
    gate: 'Gate two at work', name: 'Name it: cite or refuse', guard: 'What the id does not prove', moral: 'The moral' };
  var cust = function (o, h, en) { return D.Person({ x: o.x, y: o.y, role: 'customer', face: 'left', highlight: h }); };

  // ---- the reply and gate two
  var Q = { llm: G.model(-280, -56), rec: G.receipt(-140, 14), user: G.person(0, -56) };
  var F = { got: G.docs(-280, -56), reply: G.receipt(-280, 84), g2: G.gate(-140, 14), user: G.person(0, -56) };
  function gate2(lt, o) {
    var Lk = { rg: D.Connect(F.reply, F.g2, {}), dg: D.Connect(F.got, F.g2, {}), gu: D.Connect(F.g2, F.user, { variant: o.shut ? 'cut' : 'dashed' }) };
    var ents = fade(D.Docs({ x: F.got.x, y: F.got.y, count: 4, highlight: o.hiGot }), o.got) + D.Receipt({ x: F.reply.x, y: F.reply.y, lines: 2, total: '[#9]', highlight: o.hiRep }) +
      D.Gate({ x: F.g2.x, y: F.g2.y, state: 'closed', highlight: o.hiGate }) + cust(F.user, false);
    var over = fade(name(F.got, 'Retrieved: #0 to #3', null, o.hiGot ? 'mint' : 'plain'), o.got) + name(F.reply, 'Reply cites #9', null, 'danger') +
      P({ x: F.g2.x, y: F.g2.y - 74, text: 'Gate 2', tone: o.hiGate ? 'mint' : 'plain' }) + name(F.user, 'Customer');
    return { Lk: Lk, links: joined(Lk, { rg: 1, dg: o.got, gu: 1 }), ents: ents, over: over };
  }
  // ---- design B and the judge
  var N = { llm: G.model(-280, -56), ans: G.receipt(-140, 14), code: G.app(0, -56), user: G.person(140, 14), judge: G.scales(0, 84) };
  function design(lt, o) {
    var Lk = { la: D.Connect(N.llm, N.ans, {}), ac: D.Connect(N.ans, N.code, {}), cu: D.Connect(N.code, N.user, {}), aj: D.Connect(N.ans, N.judge, { variant: 'dashed' }) };
    var ents = D.Model({ x: N.llm.x, y: N.llm.y, highlight: o.hiLlm }) + D.Receipt({ x: N.ans.x, y: N.ans.y, lines: 3, total: '[#1]' }) +
      D.App({ x: N.code.x, y: N.code.y, highlight: o.hiCode }) + D.Person({ x: N.user.x, y: N.user.y, role: 'customer', face: 'left' }) +
      fade(D.Scales({ x: N.judge.x, y: N.judge.y, highlight: true }), o.judge || 0);
    var over = name(N.llm, o.any ? 'Any model' : 'Model', null, o.any ? 'mint' : 'plain') + name(N.ans, 'Answer + ids') +
      name(N.code, 'Code: checks ids', null, o.hiCode ? 'mint' : 'plain') + name(N.user, 'Customer') + fade(name(N.judge, 'Judge: support?', null, 'violet'), o.judge || 0);
    return { Lk: Lk, links: joined(Lk, { la: 1, ac: 1, cu: 1, aj: o.judge || 0 }), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var Lk = { lr: D.Connect(Q.llm, Q.rec, {}), ru: D.Connect(Q.rec, Q.user, {}) };
      var ents = D.Model({ x: Q.llm.x, y: Q.llm.y, highlight: lt < L[1] }) + D.Receipt({ x: Q.rec.x, y: Q.rec.y, lines: 2, total: '[#9]', highlight: lt >= L[1] }) + cust(Q.user, false);
      var over = name(Q.llm, 'Model') + name(Q.rec, 'Cites late-fees.md#9', null, lt >= L[1] ? 'sand' : 'plain') + name(Q.user, 'Customer');
      over += fade(Say({ x: 20, y: -160, text: 'The late fee is $30. [late-fees.md#9]', from: 'bot', tail: 'bl', max: 240 }), inA(lt, L[0] + 1.6));
      over += note('Safe to show?', 'ink', inA(lt, L[1] + .2), 0);
      over += note('Make a guess', 'sand', inA(lt, L[2] + .2), 1);
      var pk = ride(Lk.lr.pts, lt, L[0] + .4, 1, 'write') + ride(Lk.ru.pts, lt, L[0] + 1.4, 1, 'back');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    trust: function (lt, L) {
      var T = { llm: G.model(-252, 0), ok: G.receipt(-112, -70), bad: G.receipt(-112, 70) };
      var Lk = { lo: D.Connect(T.llm, T.ok, {}), lb: D.Connect(T.llm, T.bad, {}) };
      var ents = D.Model({ x: T.llm.x, y: T.llm.y, highlight: lt >= L[1] && lt < L[2] }) + fade(D.Receipt({ x: T.ok.x, y: T.ok.y, lines: 2, total: '[#1]', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Receipt({ x: T.bad.x, y: T.bad.y, lines: 2, total: '[#9]', highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(T.llm, 'Model', null, lt >= L[1] ? 'sand' : 'plain') + fade(name(T.ok, 'Copied: a real id', null, 'mint'), inA(lt, L[2] + .3)) +
        fade(name(T.bad, 'Invented: looks right', null, 'danger'), inA(lt, L[3] + .3));
      over += rail('A source in brackets looks like proof', 'ink', inA(lt, L[0] + .3));
      over += note('One word at a time', 'sand', inA(lt, L[1] + .3), 0);
      over += note('The id is text too', 'sand', inA(lt, L[1] + 1.4), 1);
      var pk = ride(Lk.lo.pts, lt, L[2] + .1, 1, 'write') + ride(Lk.lb.pts, lt, L[3] + .1, 1, 'poison');
      return { links: joined(Lk, { lo: inA(lt, L[2]), lb: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    schema: function (lt, L) {
      var B = { cites: G.docs(-280, -56), form: G.form(-280, 84), req: G.app(-140, 14), llm: G.model(0, 84) };
      var err = lt >= L[2];
      var Lk = { cr: D.Connect(B.cites, B.req, {}), fr: D.Connect(B.form, B.req, {}), rl: D.Connect(B.req, B.llm, { variant: err ? 'cut' : 'solid' }) };
      var ents = fade(D.Docs({ x: B.cites.x, y: B.cites.y, count: 3, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        D.Form({ x: B.form.x, y: B.form.y, title: 'schema', rows: [{ label: 'answer', mark: lt >= L[3] ? 'ok' : null }, { label: 'sources', mark: lt >= L[3] ? 'ok' : null }], highlight: lt < L[1] || lt >= L[3] }) +
        D.App({ x: B.req.x, y: B.req.y }) + fade(D.Model({ x: B.llm.x, y: B.llm.y }), inA(lt, L[1] + 1));
      var over = name(B.form, lt >= L[3] ? 'Shape: ok' : 'Strict schema', null, lt >= L[3] ? 'sand' : 'plain') + fade(name(B.cites, 'Citations: on'), inA(lt, L[1] + .3)) + name(B.req, 'One request') +
        fade(name(B.llm, err ? 'Claude: 400 error' : 'Claude', null, err ? 'danger' : 'plain'), inA(lt, L[1] + 1));
      over += rail('The obvious fix: a strict schema', 'sand', inA(lt, L[0] + .3));
      over += note('Incompatible in one request', 'danger', inA(lt, L[2] + .6), 0);
      over += note('Which ids did you retrieve?', 'ink', inA(lt, L[3] + 2.2), 1);
      over += note('The schema cannot know', 'danger', inA(lt, L[3] + 3.4), 2);
      var pk = ride(Lk.fr.pts, lt, L[0] + 1.2, 1, 'msg') + ride(Lk.cr.pts, lt, L[1] + .6, 1, 'msg') + ride(Lk.rl.pts, lt, L[1] + 3, 1, 'poison');
      return { links: joined(Lk, { cr: inA(lt, L[1]), fr: 1, rl: inA(lt, L[1] + 1) }), ents: ents, packets: pk, over: over };
    },
    invoice: function (lt, L) {
      var V = { bill: G.receipt(-280, -56), sys: G.table(-280, 84, 4, 2), gate: G.gate(-140, 14), pay: G.coins(0, -56) };
      var Lk = { bg: D.Connect(V.bill, V.gate, {}), sg: D.Connect(V.sys, V.gate, {}), gp: D.Connect(V.gate, V.pay, {}) };
      var m = function (k) { return lt >= L[k] + .4; };
      var ents = D.Receipt({ x: V.bill.x, y: V.bill.y, lines: 3, total: 'INV-7', highlight: lt >= L[1] && lt < L[2] }) +
        D.Table({ x: V.sys.x, y: V.sys.y, rows: 4, cols: 2, highlight: lt >= L[2] && lt < L[3] }) + D.Gate({ x: V.gate.x, y: V.gate.y, state: lt < L[0] + 3 ? 'closed' : 'open' }) + D.Coins({ x: V.pay.x, y: V.pay.y });
      var over = name(V.bill, m(1) ? 'Bill = the answer' : 'A bill', null, m(1) ? 'violet' : 'plain') + name(V.sys, m(2) ? 'System = retrieved chunks' : 'The invoice system', null, m(2) ? 'violet' : 'plain') +
        name(V.gate, 'Match the number') + name(V.pay, 'Paid');
      over += rail('Accounts payable', 'ink', inA(lt, L[0] + .3));
      over += note('Invoice number = chunk id', 'violet', inA(lt, L[1] + 1.6), 0);
      over += note('Made-up number: rejected', 'danger', inA(lt, L[2] + 2.4), 1);
      over += note('The break: it proves retrieval only', 'sand', inA(lt, L[3] + 1.8), 2);
      var pk = ride(Lk.bg.pts, lt, L[0] + 1, 1, 'req') + ride(Lk.sg.pts, lt, L[0] + 1.6, 1, 'mine') + ride(Lk.gp.pts, lt, L[0] + 3, 1, 'back');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    gate: function (lt, L) {
      var shut = lt >= L[3];
      var g = gate2(lt, { got: inA(lt, L[0]), hiGot: lt >= L[0] && lt < L[1], hiRep: lt >= L[1] && lt < L[2], hiGate: lt >= L[2], shut: shut });
      var over = g.over;
      over += note('Gate 2 compares in code', 'mint', inA(lt, L[2] + .3), 0);
      over += note('#9 is not on the list', 'danger', inA(lt, L[2] + 2.2), 1);
      over += fade(Say({ x: 40, y: -166, text: 'I do not know, based on the docs.', from: 'bot', tail: 'bl', max: 230 }), inA(lt, L[3] + 1));
      var pk = ride(g.Lk.dg.pts, lt, L[0] + .5, 1, 'mine') + ride(g.Lk.rg.pts, lt, L[1] + .2, 1, 'poison');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var g = design(lt, { hiCode: lt >= L[2] && lt < L[3], hiLlm: lt >= L[2] && lt < L[2] + 1.2, any: lt >= L[3] });
      var over = g.over + rail('Cite or refuse', 'violet', inA(lt, L[0] + .3));
      over += note('Ids the search returned', 'mint', inA(lt, L[1] + .6), 0);
      over += note('Or: I do not know', 'sand', inA(lt, L[1] + 2.8), 1);
      over += note('Claude, OpenAI or local', 'mint', inA(lt, L[3] + .4), 2);
      var pk = ride(g.Lk.la.pts, lt, L[2] + .2, 1, 'write') + ride(g.Lk.ac.pts, lt, L[2] + 1.4, 1, 'req') + ride(g.Lk.cu.pts, lt, L[3] + .4, 1, 'back');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var g = design(lt, { judge: inA(lt, L[1] + 1.4) });
      var over = g.over + rail('Is a checked id the whole story?', 'ink', inA(lt, L[0] + .3));
      over += note('Proves: retrieval', 'mint', inA(lt, L[1] + .2), 0);
      over += note('Not: support', 'danger', inA(lt, L[1] + .9), 1);
      over += note('Easy question, refusal: a failure', 'sand', inA(lt, L[2] + .4), 2);
      var pk = ride(g.Lk.aj.pts, lt, L[1] + 2, 1, 'req');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var g = gate2(lt, { got: 1, hiGate: lt >= L[2], shut: true });
      var over = g.over;
      over += note('Safe to show? No', 'danger', inA(lt, L[0] + 1.6), 0);
      over += note('A citation is a claim', 'violet', inA(lt, L[1] + .2), 1);
      over += note('Code checks it', 'mint', inA(lt, L[2] + 1.6), 2);
      over += rail('Next: a small agent for account questions', 'ink', inA(lt, L[3]));
      return { links: g.links, ents: g.ents, packets: '', over: over };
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
