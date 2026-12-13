/* House 3D frames for "Which value is current, and whose" (w08d10-cases).
   draw(t) renders the frame at time t from window.TL alone. Origin theme (render with --theme=origin): Inter labels.
   The viewBox is centred on (0, 0), so the centre line of the frame is x = 0. Every scene puts one hub on the centre
   line at (0, -56) and up to four spokes of 10 cells: an upper mirror pair at -U and V, a lower mirror pair at -V and U.
   - The question and the moral (ask, moral): the facts table at the hub; the user (-U) mirrors the support agent (V);
     a document (-V) mirrors the next prompt (U).
   - The phone (phone): you at the hub; a friend (-U) mirrors the other sources (V); a second card (-V) mirrors the
     edited card (U).
   - Updates (update): the facts table at the hub; the user (-U) mirrors the model (V); the old row (-V) mirrors the
     clock (U).
   - Ranks (rank): the check at the hub; the user (-U) mirrors the support agent (V); a document (-V) mirrors the facts (U).
   - Expiry (expiry): the assistant at the hub; the user (-U) mirrors the model (V); the tool and the balance (-V, two
     steps) mirror the facts table and its clock (U, two steps).
   - Users (users): the answer cache at the hub; user A (-U) mirrors user B (V); the rows of A (-V) mirror those of B (U).
   - The budget (budget): one tray on the centre line.
   - The cases (cases): the table of cases at the hub; the store (-U) mirrors the next prompt (V); the starter (-V)
     mirrors your fix (U).
   Notes stand in two columns at x = -290 and x = 290 (rows mirrored), or in one centred rail. Speech bubbles sit on
   the centre line. Every object sits on a grid node (x = 14i, y = 7j, i + j even); links run only along U and V.
   Times inside a line come from W(k, phrase): the word position of the phrase in line k, scaled to the line span. */
(function () {
  var BEAT = { ask: 'The question', phone: 'The contacts on your phone', update: 'One current value', rank: 'Who may set a fact',
    expiry: 'Time and live state', users: 'A second user', budget: 'The token budget', cases: 'Twelve cases', moral: 'The moral' };
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -225, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : cl(1 - (lt - t1) / .3)); };
  var pill = function (x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a == null ? 1 : a); };
  var NX = 290, NY = [-158, -130, 146, 174];
  function note(side, r, text, tone, a) { return pill(side * NX, NY[r], text, tone, a); }
  function rail(text, tone, a) { return pill(0, 160, text, tone, a); }
  function say(text, from, a, verdict) { return fade(Say({ x: 0, y: -168, text: text, from: from || 'person', tail: 'bl', max: 230, verdict: verdict }), a); }
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  // the four spoke ends and the hub
  var HUB = [0, -56], UL = [-140, -126], UR = [140, -126], LL = [-140, 14], LR = [140, 14];
  var cyl = function (x, y, h) { return D.Cylinder({ x: x, y: y, rx: 28, h: 26, icon: 'database', highlight: h }); };
  var cylAt = function (x, y) { return { x: x, y: y, a: 28, t: 26 }; };
  var person = function (at, role, face, h, dim) { return D.Person({ x: at[0], y: at[1], role: role, face: face, highlight: h, dim: dim }); };

  // the facts table among its sources (ask, moral)
  function sources(lt, st) {
    var O = { user: G.person(UL[0], UL[1]), sup: G.person(UR[0], UR[1]), doc: G.docs(LL[0], LL[1]), facts: cylAt(HUB[0], HUB[1]), pr: G.receipt(LR[0], LR[1]) };
    var Lk = { u: D.Connect(O.user, O.facts, {}), s: D.Connect(O.sup, O.facts, {}), d: D.Connect(O.doc, O.facts, {}), p: D.Connect(O.facts, O.pr, {}) };
    var a = st.a, hi = st.hi || {};
    var ents = fade(person(UL, 'person', 'right', hi.user), a.user) + fade(person(UR, 'agent', 'left', hi.sup), a.sup) +
      fade(D.Docs({ x: O.doc.x, y: O.doc.y, highlight: hi.doc }), a.doc) + cyl(O.facts.x, O.facts.y, hi.facts) +
      fade(D.Receipt({ x: O.pr.x, y: O.pr.y, lines: 3, total: st.prTotal, highlight: hi.pr }), a.pr);
    var over = pill(UL[0], -72, st.t.user, st.tone.user, a.user) + pill(UR[0], -72, st.t.sup, st.tone.sup, a.sup) +
      pill(LL[0], 90, st.t.doc, st.tone.doc, a.doc) + pill(LR[0], 90, st.t.pr, st.tone.pr, a.pr) + pill(0, 4, st.t.facts, st.tone.facts);
    return { O: O, Lk: Lk, ents: ents, over: over, links: joined(Lk, { u: a.user, s: a.sup, d: a.doc, p: a.pr }) };
  }

  var S = {
    ask: function (lt, L, W) {
      var tMove = W(0, 'A week later'), tSup = W(1, 'And a support');
      var f15 = lt >= tMove + 1.8;
      var c = sources(lt, { a: { user: 1, sup: inA(lt, tSup), doc: inA(lt, L[1]), pr: inA(lt, L[2]) },
        hi: { user: lt < L[1], doc: lt >= L[1] && lt < tSup, sup: lt >= tSup && lt < L[2], pr: lt >= L[2] },
        t: { user: 'User', sup: 'support: the 1st', doc: 'document: the 10th', pr: 'next prompt: ?', facts: lt < L[0] + 1.6 ? 'facts table' : (f15 ? 'pay day: the 15th' : 'pay day: the 1st') },
        tone: { user: 'plain', sup: 'sand', doc: 'danger', pr: 'sand', facts: lt < L[0] + 1.6 ? 'plain' : 'mint' }, prTotal: '?' });
      var over = c.over + say('Pay day: the 1st.', 'person', span(lt, L[0] + .1, tMove)) + say('Move it to the 15th.', 'person', span(lt, tMove, L[2]));
      over += rail('Which pay day goes into the prompt? Make a guess.', 'sand', inA(lt, W(2, 'Make')));
      var pk = ride(c.Lk.u.pts, lt, L[0] + .6, .9, 'write') + ride(c.Lk.u.pts, lt, tMove + .8, .9, 'write') +
        ride(c.Lk.d.pts, lt, L[1] + .8, .9, 'poison') + ride(c.Lk.s.pts, lt, tSup + .8, .9, 'req') + ride(c.Lk.p.pts, lt, L[2] + .6, .9, 'msg');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    phone: function (lt, L, W) {
      var O = { you: G.person(HUB[0], HUB[1]), friend: G.person(UL[0], UL[1]), many: G.docs(UR[0], UR[1]), dup: G.form(LL[0], LL[1]), card: G.form(LR[0], LR[1]) };
      var Lk = { f: D.Connect(O.friend, O.you, {}), m: D.Connect(O.many, O.you, {}), d: D.Connect(O.you, O.dup, {}), c: D.Connect(O.you, O.card, {}) };
      var tEdit = W(1, 'You edit'), tMem = W(3, 'A memory'), edited = lt >= tEdit + .8;
      var ents = person(HUB, 'person', 'left', lt < L[1]) + fade(person(UL, 'customer', 'right', lt >= L[1] && lt < tEdit), inA(lt, L[1])) +
        fade(D.Docs({ x: O.many.x, y: O.many.y, count: 3, highlight: lt >= tMem }), inA(lt, tMem)) +
        fade(D.Form({ x: O.dup.x, y: O.dup.y, title: 'Sam', rows: [{ label: 'old no.', mark: 'bad' }], highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2] + .3)) +
        fade(D.Form({ x: O.card.x, y: O.card.y, title: 'Sam', rows: [{ label: edited ? 'new no.' : 'old no.', mark: edited ? 'ok' : null }], highlight: lt >= tEdit && lt < L[2] }), inA(lt, L[1] + .3));
      var over = pill(0, 4, 'You, with your phone') + fade(pill(UL[0], -72, 'A friend'), inA(lt, L[1])) +
        fade(pill(UR[0], -72, 'Many sources', 'sand'), inA(lt, tMem)) +
        fade(pill(LL[0], 96, 'a second card: old number', 'danger'), inA(lt, L[2] + .5)) +
        fade(pill(LR[0], 96, edited ? 'one card: edited' : 'one card', edited ? 'mint' : 'plain'), inA(lt, L[1] + .5));
      over += say('I have a new number.', 'person', span(lt, L[1] + .2, L[2]));
      over += note(-1, 0, 'you call the old number', 'danger', span(lt, W(2, 'because') + .4, L[3]));
      over += note(-1, 1, 'your phone: one source', 'mint', inA(lt, W(3, 'Your phone') + .3));
      over += note(1, 1, 'a memory store: many sources', 'sand', inA(lt, tMem + .5));
      over += note(1, 0, 'so it needs a rule', 'violet', inA(lt, tMem + 2));
      var pk = ride(Lk.f.pts, lt, L[1] + .5, .9, 'msg') + ride(Lk.c.pts, lt, tEdit + .1, .8, 'write') + ride(Lk.d.pts, lt, L[2] + .3, .8, 'poison') + ride(Lk.m.pts, lt, tMem + .4, .9, 'req');
      return { links: joined(Lk, { f: inA(lt, L[1]), m: inA(lt, tMem), d: inA(lt, L[2] + .3), c: inA(lt, L[1] + .3) }), ents: ents, packets: pk, over: over };
    },
    update: function (lt, L, W) {
      var O = { tab: G.table(HUB[0], HUB[1], 3, 2), user: G.person(UL[0], UL[1]), model: G.model(UR[0], UR[1]), old: G.form(LL[0], LL[1]), clock: G.hourglass(LR[0], LR[1]) };
      var Lk = { u: D.Connect(O.user, O.tab, {}), m: D.Connect(O.tab, O.model, {}), o: D.Connect(O.tab, O.old, {}), c: D.Connect(O.tab, O.clock, { heads: 'both' }) };
      var tRep = W(1, 'replaces'), two = lt >= L[2] && lt < L[3], tRef = W(3, 'the store refreshes');
      var ents = D.Table({ x: O.tab.x, y: O.tab.y, rows: 3, cols: 2, hl: two ? [0, 1] : (lt >= tRep ? 0 : null), highlight: lt < L[1] }) +
        person(UL, 'person', 'right', lt >= L[1] && lt < L[2] || lt >= L[3]) + D.Model({ x: O.model.x, y: O.model.y, mat: two ? 'orange' : undefined, highlight: two }) +
        fade(D.Form({ x: O.old.x, y: O.old.y, title: 'pay day', rows: [{ label: '1st', mark: 'bad' }], highlight: two }), (two ? 1 : (lt >= tRep + 1 ? .35 : 1)) * inA(lt, L[1] + .4)) +
        fade(D.Hourglass({ x: O.clock.x, y: O.clock.y, fill: lt >= tRef + .6 ? .95 : .3, highlight: lt >= tRef }), inA(lt, L[3] + .3));
      var over = pill(UL[0], -72, 'User') + pill(UR[0], -72, 'Model') +
        pill(0, 6, two ? 'two rows for pay day' : (lt >= tRep ? 'pay day: the 15th' : 'facts table'), two ? 'danger' : (lt >= tRep ? 'mint' : 'plain')) +
        fade(pill(LL[0], 96, two ? 'still there: the 1st' : 'old row: the 1st, replaced', two ? 'danger' : 'plain'), inA(lt, L[1] + .4)) +
        fade(pill(LR[0], 96, lt >= tRef + .6 ? 'refreshed: lives longer' : 'expiry clock', lt >= tRef + .6 ? 'mint' : 'plain'), inA(lt, L[3] + .3));
      over += say('Move my pay day to the 15th.', 'person', span(lt, L[1], L[2])) + say('The 1st or the 15th?', 'bot', span(lt, W(2, 'and it picks'), L[3]), 'wrong');
      over += say('My pay day is the 15th.', 'person', inA(lt, L[3] + .2));
      over += note(-1, 0, 'one current value per key', 'mint', inA(lt, L[0] + .4));
      over += note(1, 0, 'two rows: two answers', 'danger', inA(lt, L[2] + 1.2));
      var pk = ride(Lk.u.pts, lt, L[1] + .5, .8, 'write') + ride(Lk.o.pts, lt, tRep, .8, 'write') + ride(Lk.m.pts, lt, L[2] + .6, .9, 'poison') +
        ride(Lk.u.pts, lt, L[3] + .5, .8, 'write') + ride(Lk.c.pts, lt, tRef + .1, .8, 'write');
      return { links: joined(Lk, { o: inA(lt, L[1] + .4), c: inA(lt, L[3] + .3) }), ents: ents, packets: pk, over: over };
    },
    rank: function (lt, L, W) {
      var O = { gate: G.gate(HUB[0], HUB[1]), user: G.person(UL[0], UL[1]), sup: G.person(UR[0], UR[1]), doc: G.docs(LL[0], LL[1]), facts: cylAt(LR[0], LR[1]) };
      var Lk = { u: D.Connect(O.user, O.gate, {}), s: D.Connect(O.sup, O.gate, {}), d: D.Connect(O.doc, O.gate, {}), f: D.Connect(O.gate, O.facts, {}) };
      var tFill = W(2, 'It may fill'), tNever = W(2, 'but it never'), tData = W(3, 'Text from'), tPois = W(3, 'and this one');
      var open = lt >= L[1] + .6 && lt < L[2] || lt >= tFill + .4 && lt < tNever;
      var ents = D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: true }) +
        fade(person(UL, 'person', 'right', lt >= L[1] && lt < L[2]), inA(lt, L[1])) + fade(person(UR, 'agent', 'left', lt >= L[2] && lt < L[3]), inA(lt, L[2])) +
        fade(D.Docs({ x: O.doc.x, y: O.doc.y, highlight: lt >= L[3] }), inA(lt, L[3])) + cyl(O.facts.x, O.facts.y, open);
      var over = pill(0, 20, 'the rank check') + fade(pill(UL[0], -72, 'user: rank 2', 'mint'), inA(lt, L[1] + .3)) +
        fade(pill(UR[0], -72, 'support: rank 1', 'sand'), inA(lt, L[2] + .3)) + fade(pill(LL[0], 84, 'document: no rank', 'danger'), inA(lt, L[3] + .3)) +
        pill(LR[0], 84, lt >= L[1] + 1.2 ? 'pay day: the 15th' : 'facts table', lt >= L[1] + 1.2 ? 'mint' : 'plain');
      over += note(-1, 0, 'sets or changes any fact', 'mint', inA(lt, W(1, 'and may') + .3));
      over += note(1, 0, 'fills an empty key only', 'sand', inA(lt, tFill + .5));
      over += note(1, 1, 'a user fact stays', 'mint', inA(lt, tNever + .8));
      over += note(-1, 1, 'text from a tool is data', 'danger', inA(lt, tData + .3));
      over += rail('One rule blocks memory poisoning.', 'violet', inA(lt, tPois + .4));
      var pk = ride(Lk.u.pts, lt, L[1] + .2, .7, 'write') + ride(Lk.f.pts, lt, L[1] + .7, .7, 'write') +
        ride(Lk.s.pts, lt, L[2] + .6, .8, 'req') + ride(Lk.s.pts, lt, tNever + .3, .8, 'back', true) +
        ride(Lk.d.pts, lt, L[3] + .6, .8, 'poison') + ride(Lk.d.pts, lt, L[3] + 1.5, .8, 'poison', true);
      return { links: joined(Lk, { u: inA(lt, L[1]), s: inA(lt, L[2]), d: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    expiry: function (lt, L, W) {
      var O = { app: G.app(HUB[0], HUB[1]), user: G.person(UL[0], UL[1]), model: G.model(UR[0], UR[1]),
        tab: G.table(LR[0], LR[1], 3, 2), clock: G.hourglass(252, 70), tool: G.tool(LL[0], LL[1]), bal: G.coins(-252, 70, 2) };
      var Lk = { u: D.Connect(O.user, O.app, {}), m: D.Connect(O.app, O.model, { heads: 'both' }), t: D.Connect(O.app, O.tab, { heads: 'both' }),
        c: D.Connect(O.tab, O.clock, {}), o: D.Connect(O.app, O.tool, { heads: 'both' }), b: D.Connect(O.tool, O.bal, { heads: 'both' }) };
      var tPurge = W(1, 'and purge'), tNever = W(2, 'A balance'), gone = lt >= tPurge + .8, tool = lt >= L[3] + .3;
      var drain = cl(lt / Math.max(1, L[1] - .4));
      var ents = D.App({ x: O.app.x, y: O.app.y, highlight: lt >= L[2] && lt < L[3] }) + person(UL, 'person', 'right', lt >= L[2] && lt < L[3]) +
        D.Model({ x: O.model.x, y: O.model.y, highlight: lt >= L[1] && lt < tPurge }) +
        D.Table({ x: O.tab.x, y: O.tab.y, rows: 3, cols: 2, status: gone ? null : (lt >= L[1] - .4 ? ['bad', null, null] : null), hl: gone ? null : 0, highlight: lt < L[1] || lt >= tPurge && lt < L[2] }) +
        D.Hourglass({ x: O.clock.x, y: O.clock.y, fill: .9 * (1 - drain) + .02, highlight: lt < L[1] }) +
        fade(D.Tool({ x: O.tool.x, y: O.tool.y, highlight: tool }), inA(lt, L[3] + .3)) + fade(D.Coins({ x: O.bal.x, y: O.bal.y, stacks: [2, 3], highlight: tool }), inA(lt, L[3] + .3));
      var over = pill(UL[0], -72, 'User') + pill(UR[0], -72, 'Model') + pill(0, 14, 'The assistant') +
        pill(LR[0] - 22, 64, gone ? 'facts: row purged' : 'facts: pay day', gone ? 'mint' : (lt >= L[1] - .4 ? 'danger' : 'plain')) +
        pill(252, 134, lt >= L[1] - .4 ? '180 days: expired' : 'no refresh for 180 days', lt >= L[1] - .4 ? 'danger' : 'sand') +
        fade(pill(LL[0] + 22, 64, 'a tool'), inA(lt, L[3] + .3)) + fade(pill(-252, 134, 'balance: read fresh', 'mint'), inA(lt, L[3] + .3));
      over += say('Remember my balance: 82 dollars.', 'person', span(lt, L[2] + .1, L[3]));
      over += note(-1, 0, 'recall leaves it out', 'mint', inA(lt, L[1] + .6));
      over += note(1, 0, 'purge() deletes the row', 'mint', inA(lt, tPurge + .8));
      over += note(-1, 1, 'live state: refused', 'danger', inA(lt, tNever + .2));
      over += note(1, 1, 'a tool reads it every time', 'mint', inA(lt, W(3, 'reads the balance') + .3));
      var pk = ride(Lk.t.pts, lt, L[1] + .2, .8, 'req', true) + ride(Lk.u.pts, lt, L[2] + .6, .8, 'msg') + ride(Lk.t.pts, lt, L[2] + 1.4, .7, 'poison') +
        ride(Lk.t.pts, lt, tNever + .1, .7, 'poison', true) + ride(Lk.o.pts, lt, L[3] + .6, .7, 'req') + ride(Lk.b.pts, lt, L[3] + 1.3, .7, 'req') + ride(Lk.b.pts, lt, L[3] + 2, .7, 'back', true);
      return { links: joined(Lk, { o: inA(lt, L[3] + .3), b: inA(lt, L[3] + .3) }), ents: ents, packets: pk, over: over };
    },
    users: function (lt, L, W) {
      var O = { cache: G.trays(HUB[0], HUB[1]), a: G.person(UL[0], UL[1]), b: G.person(UR[0], UR[1]), ra: G.table(LL[0], LL[1], 3, 2), rb: G.table(LR[0], LR[1], 3, 2) };
      var Lk = { a: D.Connect(O.a, O.cache, { heads: 'both' }), b: D.Connect(O.b, O.cache, { heads: 'both' }), ra: D.Connect(O.cache, O.ra, {}), rb: D.Connect(O.cache, O.rb, {}) };
      var tLeak = W(1, 'The cache finds'), tFix = L[2], tDel = W(3, 'every row'), fixed = lt >= tFix + .6, del = lt >= tDel + .4;
      var ents = D.Trays({ x: O.cache.x, y: O.cache.y, bins: [{ n: 2 }, { n: 1, hit: lt >= tLeak && !fixed }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }], highlight: lt >= L[1] && lt < L[3] }) +
        fade(person(UL, 'person', 'right', lt < L[1]), del ? .4 : 1) + person(UR, 'customer', 'left', lt >= L[1] && lt < L[3]) +
        fade(D.Table({ x: O.ra.x, y: O.ra.y, rows: 3, cols: 2, highlight: lt >= tDel && !del }), inA(lt, L[3]) * (del ? .3 : 1)) +
        fade(D.Table({ x: O.rb.x, y: O.rb.y, rows: 3, cols: 2, highlight: del }), inA(lt, L[3]));
      var over = pill(UL[0], -72, 'User A') + pill(UR[0], -72, 'User B') +
        pill(0, 17, fixed ? 'key: user id + question' : 'key: the question alone', fixed ? 'mint' : 'danger') +
        fade(pill(LL[0], 54, del ? 'user A: every row gone' : 'rows of user A', del ? 'mint' : 'plain'), inA(lt, L[3])) +
        fade(pill(LR[0], 54, del ? 'user B: keeps every note' : 'rows of user B'), inA(lt, L[3]));
      over += say('Who is my landlord?', 'person', span(lt, L[1] + .1, tLeak + .3)) + say('Maria Ortiz.', 'bot', span(lt, tLeak + .3, tFix + .6), 'wrong') +
        say('I have no note about that.', 'bot', span(lt, tFix + 1.6, L[3]), 'right');
      over += note(1, 0, 'B gets the answer of A', 'danger', inA(lt, tLeak + .9));
      over += note(-1, 0, 'the user id: from the login', 'mint', inA(lt, W(2, 'from the login') + .2));
      over += note(-1, 1, 'forget_user(): every table', 'mint', inA(lt, tDel + .6));
      over += note(1, 1, 'tombstones go too', 'violet', inA(lt, W(3, 'tombstones') + .2));
      var pk = ride(Lk.a.pts, lt, L[0] + .5, .8, 'req') + ride(Lk.b.pts, lt, L[1] + .6, .8, 'req') + ride(Lk.b.pts, lt, tLeak - .2, .8, 'poison', true) +
        ride(Lk.b.pts, lt, tFix + .8, .7, 'req') + ride(Lk.b.pts, lt, tFix + 1.5, .7, 'back', true) + ride(Lk.ra.pts, lt, tDel, .8, 'write');
      return { links: joined(Lk, { ra: inA(lt, L[3]), rb: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    budget: function (lt, L, W) {
      var B = G.budget(0, -14, 16);
      var tSum = W(1, 'Then the summary'), tM2 = W(2, 'one whole'), tOut = W(2, 'When a message'), tCut = W(3, 'and the model reads');
      var parts = [];
      if (lt >= L[1] + .3) parts.push({ n: 3, label: 'notes', mat: 'green' });
      if (lt >= tSum + .3) parts.push({ n: 4, label: 'summary', mat: 'orange' });
      if (lt >= L[2] + .3) parts.push({ n: 3, label: 'newest', mat: 'purple' });
      if (lt >= tM2 + .3) parts.push({ n: 4, label: 'older', mat: 'purple' });
      var ents = D.Budget({ x: B.x, y: B.y, cap: 16, parts: parts, highlight: lt < L[1] });
      var over = pill(0, 80, 'the memory part of the prompt: 16 cells', 'plain');
      over += note(-1, 0, 'memory competes with the chat', 'sand', inA(lt, W(0, 'Memory') + .3));
      over += note(1, 0, 'notes first: short and stable', 'mint', inA(lt, L[1] + .6));
      over += note(-1, 1, 'next message: it does not fit', 'danger', inA(lt, tOut + .3));
      over += note(1, 1, 'it stays out, whole', 'mint', inA(lt, tOut + 1.6));
      over += note(-1, 2, 'whole: do not pay the rent', 'mint', inA(lt, L[3] + .6));
      over += note(1, 2, 'cut: pay the rent', 'danger', inA(lt, tCut + .2));
      over += rail('Never half a message.', 'ink', inA(lt, W(3, 'So the prompt') + .2));
      return { links: '', ents: ents, packets: '', over: over };
    },
    cases: function (lt, L, W) {
      var O = { tab: G.table(HUB[0], HUB[1], 6, 2), store: cylAt(UL[0], UL[1]), pr: G.receipt(UR[0], UR[1]), st: G.app(LL[0], LL[1]), fix: G.app(LR[0], LR[1]) };
      var Lk = { s: D.Connect(O.store, O.tab, {}), p: D.Connect(O.pr, O.tab, {}), a: D.Connect(O.st, O.tab, {}), f: D.Connect(O.fix, O.tab, {}) };
      var run = lt >= L[2] + .8, fixed = lt >= L[3] + 1.2;
      var ents = D.Table({ x: O.tab.x, y: O.tab.y, rows: 6, cols: 2, status: fixed ? ['ok', 'ok', 'ok', 'ok', 'ok', 'ok'] : (run ? ['ok', 'ok', 'bad', 'bad', 'bad', 'ok'] : null), highlight: lt < L[1] }) +
        fade(cyl(O.store.x, O.store.y, lt >= L[1] && lt < L[2]), inA(lt, L[1])) +
        fade(D.Receipt({ x: O.pr.x, y: O.pr.y, lines: 3, highlight: lt >= L[1] && lt < L[2] }), inA(lt, W(1, 'and the next'))) +
        fade(D.App({ x: O.st.x, y: O.st.y, mat: 'orange', highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2]) * (lt >= L[3] ? .4 : 1)) +
        fade(D.App({ x: O.fix.x, y: O.fix.y, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = pill(0, 18, '12 cases', 'plain') + fade(pill(UL[0], -58, 'the store'), inA(lt, L[1])) + fade(pill(UR[0], -58, 'the next prompt'), inA(lt, W(1, 'and the next'))) +
        fade(pill(LL[0], 84, 'the starter', 'sand'), inA(lt, L[2])) + fade(pill(LR[0], 84, 'your fix', 'mint'), inA(lt, L[3]));
      over += note(-1, 0, 'updates, conflicts, expiry', 'plain', inA(lt, W(0, 'Twelve') + .4));
      over += note(1, 0, 'deletion, users, tokens', 'plain', inA(lt, W(0, 'Twelve') + 1.2));
      over += note(-1, 1, '3 fail, all about deletion', 'danger', inA(lt, W(2, 'Three') + .4));
      over += note(1, 1, 'all 12 hold', 'mint', inA(lt, L[3] + 1.4));
      over += rail('Then add one case of your own.', 'sand', inA(lt, W(3, 'Then add') + .2));
      var pk = ride(Lk.s.pts, lt, L[1] + .4, .8, 'req') + ride(Lk.p.pts, lt, W(1, 'and the next') + .3, .8, 'req') +
        ride(Lk.a.pts, lt, L[2] + .2, .7, 'req') + ride(Lk.f.pts, lt, L[3] + .4, .7, 'req');
      return { links: joined(Lk, { s: inA(lt, L[1]), p: inA(lt, W(1, 'and the next')), a: inA(lt, L[2]) * (lt >= L[3] ? .4 : 1), f: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, W) {
      var rv = lt >= L[1] + .3;
      var c = sources(lt, { a: { user: 1, sup: 1, doc: 1, pr: 1 },
        hi: { user: rv && lt < L[2], pr: rv && lt < L[2] },
        t: { user: rv ? 'user: the last change' : 'User', sup: rv ? 'support: cannot change it' : 'support: the 1st', doc: rv ? 'document: no rank' : 'document: the 10th',
          pr: rv ? 'next prompt: the 15th' : 'next prompt: ?', facts: 'pay day: the 15th' },
        tone: { user: rv ? 'mint' : 'plain', sup: 'sand', doc: 'danger', pr: rv ? 'mint' : 'sand', facts: 'mint' }, prTotal: rv ? '15th' : '?' });
      var over = c.over + rail('Which pay day goes into the prompt?', 'sand', span(lt, L[0] + .2, L[2]));
      over += note(-1, 0, 'one current value per key', 'mint', inA(lt, L[2] + .3));
      over += note(1, 0, 'the user outranks the rest', 'mint', inA(lt, W(2, 'The user above') + .3));
      over += note(-1, 1, 'the user id in every key', 'mint', inA(lt, W(2, 'And the user') + .3));
      over += note(1, 1, 'a case for every rule', 'violet', inA(lt, L[3] + .3));
      over += rail('Every rule gets a case that reads the store.', 'ink', inA(lt, L[3] + .4));
      var pk = ride(c.Lk.d.pts, lt, L[1] + .5, .8, 'poison') + ride(c.Lk.d.pts, lt, L[1] + 1.3, .8, 'poison', true) +
        ride(c.Lk.s.pts, lt, L[1] + 2.1, .8, 'req') + ride(c.Lk.s.pts, lt, L[1] + 2.9, .8, 'back', true) + ride(c.Lk.p.pts, lt, L[1] + 3.7, .9, 'write');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    }
  };
  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  function words(t) { return t.split(/\s+/).filter(Boolean).length; }
  function wAt(s) {
    return function (k, phrase) {
      var ln = s.lines[k], i = ln.text.indexOf(phrase);
      if (i < 0) throw new Error(s.id + ' line ' + k + ': no "' + phrase + '"');
      return ln.start - s.start + (ln.end - ln.start) * words(ln.text.slice(0, i)) / words(ln.text);
    };
  }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, wAt(s));
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + (l.end - l.start) * .8); };
})();
