/* House 3D frames for "One fact, four copies, one forget" (w08d10-copies).
   draw(t) renders the frame at time t from window.TL alone. Origin theme (render with --theme=origin): Inter labels.
   The viewBox is centred on (0, 0), so the centre line of the frame is x = 0. Every scene is symmetric about it:
   - The copies diagram (follow, trap, kinds, forget, moral): the assistant is the hub on the centre line. The user (-U)
     and the model (V) are a mirror pair 8 cells up; the raw chat and the summary (-V) mirror the answer cache and the
     facts table (U), each copy 8 cells from the one before.
   - The question (ask): a chain user (-U), assistant (hub), facts (U), centred on the hub.
   - The move out (flat): you at the hub; the name sign (-U) mirrors the post (V); the rota (-V) mirrors the key (U).
   - Patch or rebuild (patch): a chain chat (-U), model (hub), summary (U), centred on the hub.
   - The tombstone (tomb): the check at the hub; the support agent (-U) mirrors the user (V); the tombstone (-V) mirrors
     the facts table (U).
   Notes stand in two columns at x = -290 and x = 290 (rows mirrored), or in one centred rail. Speech bubbles sit on
   the centre line. Every object sits on a grid node (x = 14i, y = 7j, i + j even); links run only along U and V.
   Times inside a line come from W(k, phrase): the word position of the phrase in line k, scaled to the line span. */
(function () {
  var BEAT = { ask: 'The question', flat: 'Moving out of a flat', follow: 'Follow one sentence', trap: 'The obvious forget',
    kinds: 'Source or derived', forget: 'Forget every copy', patch: 'Rebuild, never patch', tomb: 'The tombstone', moral: 'The moral' };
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
  var NX = 290, NY = [-158, -130, 146, 174];                     // note columns at -NX and NX, rows mirrored
  function note(side, r, text, tone, a) { return pill(side * NX, NY[r], text, tone, a); }
  function rail(text, tone, a) { return pill(0, 160, text, tone, a); }  // one centred note under the drawing
  function say(text, from, a, verdict) { return fade(Say({ x: 0, y: -168, text: text, from: from || 'person', tail: 'bl', max: 230, verdict: verdict }), a); }
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // the copies diagram
  var O = { user: G.person(-112, -112), model: G.model(112, -112), app: G.app(0, -56), chat: G.ledger(-112, 0),
    sum: G.receipt(-224, 56), cache: G.trays(112, 0), facts: { x: 224, y: 56, a: 28, t: 26 } };
  var LBL = { chat: [-186, -22], cache: [186, -22], sum: [-224, 134], facts: [224, 134] };
  var NAME = { chat: 'raw chat', sum: 'summary', cache: 'answer cache', facts: 'facts table' };
  var TONE = ['plain', 'danger', 'mint', 'sand'];                  // what a copy holds: 0 nothing, 1 a forgotten name, 2 clean, 3 the fact
  function copiesLinks() {
    return { ua: D.Connect(O.user, O.app, {}), am: D.Connect(O.app, O.model, { heads: 'both' }), ac: D.Connect(O.app, O.chat, {}),
      cs: D.Connect(O.chat, O.sum, {}), ak: D.Connect(O.app, O.cache, { heads: 'both' }), kf: D.Connect(O.cache, O.facts, { heads: 'both' }) };
  }
  // st: hold {chat, sum, cache, facts}, text {k: label}, hi {k: true}, a {k: alpha of the object}, rows (chat), bins (cache)
  function copies(st) {
    var a = st.a || {}, hi = st.hi || {}, h = st.hold || {}, tx = st.text || {};
    var A = function (k) { return a[k] == null ? 1 : a[k]; };
    var ents = fade(D.Receipt({ x: O.sum.x, y: O.sum.y, lines: h.sum === 0 ? 1 : 4, highlight: hi.sum, mat: h.sum === 1 ? 'orange' : undefined }), A('sum')) +
      fade(D.Ledger({ x: O.chat.x, y: O.chat.y, rows: st.rows == null ? 6 : st.rows, highlight: hi.chat }), A('chat')) +
      fade(D.Person({ x: O.user.x, y: O.user.y, role: 'person', face: 'right', highlight: hi.user }), A('user')) +
      fade(D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }), A('app')) +
      fade(D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model }), A('model')) +
      fade(D.Trays({ x: O.cache.x, y: O.cache.y, bins: st.bins || [{ n: 1 }, { n: h.cache === 1 || h.cache === 3 ? 2 : 0, hit: h.cache === 1 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }], highlight: hi.cache }), A('cache')) +
      fade(D.Cylinder({ x: O.facts.x, y: O.facts.y, rx: 28, h: 26, icon: 'database', highlight: hi.facts }), A('facts'));
    var over = pill(O.user.x, -58, 'User', hi.user ? 'mint' : 'plain', A('user')) + pill(O.model.x, -58, 'Model', hi.model ? 'mint' : 'plain', A('model')) +
      pill(0, 14, 'The assistant', 'plain', A('app'));
    ['chat', 'sum', 'cache', 'facts'].forEach(function (k) {
      over += pill(LBL[k][0], LBL[k][1], tx[k] || NAME[k], TONE[h[k] || 0], A(k));
    });
    return { ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, W) {
      var A = { user: G.person(-112, -98), app: G.app(0, -42), facts: { x: 112, y: 14, a: 28, t: 26 } };
      var Lk = { ua: D.Connect(A.user, A.app, {}), af: D.Connect(A.app, A.facts, {}) };
      var tDel = W(1, 'The code'), tDone = W(1, 'and replies'), tAsk = W(2, 'Does');
      var gone = lt >= tDel + .8;
      var ents = D.Person({ x: A.user.x, y: A.user.y, role: 'person', face: 'right', highlight: lt < L[1] || lt >= L[2] }) +
        D.App({ x: A.app.x, y: A.app.y, highlight: lt >= tDel && lt < L[2] }) +
        fade(D.Cylinder({ x: A.facts.x, y: A.facts.y, rx: 28, h: 26, icon: 'database', highlight: lt >= L[0] + 1.6 && lt < L[1] }), inA(lt, L[0] + 1.4) * (gone ? .45 : 1));
      var over = pill(A.user.x, -44, 'User') + pill(0, 28, 'The assistant') +
        pill(A.facts.x, 76, gone ? 'fact row: deleted' : 'facts: landlord', gone ? 'mint' : 'sand', inA(lt, L[0] + 1.6));
      over += say('My landlord is Maria Ortiz.', 'person', span(lt, L[0] + .1, L[1]));
      over += say('Please forget my landlord.', 'person', span(lt, L[1], tDone + .4));
      over += say('Done, I forgot it.', 'bot', span(lt, tDone + .4, L[2]));
      over += say('Who is my landlord?', 'person', inA(lt, L[2]));
      over += note(-1, 0, 'one row deleted', 'mint', inA(lt, tDel + 1));
      over += note(1, 0, 'the reply says: done', 'plain', inA(lt, tDone + .8));
      over += rail('Does her name come back? Make a guess.', 'sand', inA(lt, tAsk));
      var pk = ride(Lk.ua.pts, lt, L[0] + .3, .8, 'msg') + ride(Lk.af.pts, lt, L[0] + 1.1, .8, 'write') +
        ride(Lk.ua.pts, lt, L[1] + .3, .8, 'msg') + ride(Lk.af.pts, lt, tDel, .8, 'write') + ride(Lk.ua.pts, lt, L[2] + .3, .8, 'msg');
      return { links: joined(Lk, { af: inA(lt, L[0] + 1.4) }), ents: ents, packets: pk, over: over };
    },
    flat: function (lt, L, W) {
      var F = { you: G.person(0, -42), sign: G.signpost(-112, -98), post: G.docs(112, -98), rota: G.form(-112, 14), key: G.key(112, 14) };
      var Lk = { s: D.Connect(F.you, F.sign, {}), p: D.Connect(F.you, F.post, {}), r: D.Connect(F.you, F.rota, {}), k: D.Connect(F.you, F.key, {}) };
      var tP = W(2, 'on the post'), tR = W(2, 'on the cleaning'), tK = W(2, 'on the spare'), tClear = L[3] + .3;
      var cleared = lt >= tClear, sOff = lt >= W(1, 'off') + .4;
      var ents = D.Person({ x: F.you.x, y: F.you.y, role: 'person', face: 'left', hold: 'none', highlight: true }) +
        fade(D.Signpost({ x: F.sign.x, y: F.sign.y, arms: [{ dir: '-U', label: sOff ? '' : 'Ortiz', on: !sOff }], highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Docs({ x: F.post.x, y: F.post.y, count: 3, highlight: lt >= tP && lt < tR }), inA(lt, tP)) +
        fade(D.Form({ x: F.rota.x, y: F.rota.y, title: 'rota', rows: [{ label: 'Mon' }, { label: 'Tue', mark: cleared ? 'ok' : 'bad' }, { label: 'Wed' }], highlight: lt >= tR && lt < tK }), inA(lt, tR)) +
        fade(D.Key({ x: F.key.x, y: F.key.y, highlight: lt >= tK && lt < L[3] }), inA(lt, tK));
      var over = pill(0, 18, 'You, moving out', 'plain', inA(lt, L[0] + .3));
      over += pill(-112, -32, sOff ? 'door bell: name off' : 'door bell', sOff ? 'mint' : 'sand', inA(lt, L[1] + .2));
      over += pill(112, -32, cleared ? 'post in the hall: cleared' : 'post in the hall', cleared ? 'mint' : 'danger', inA(lt, tP + .2));
      over += pill(-112, 82, cleared ? 'cleaning rota: cleared' : 'cleaning rota', cleared ? 'mint' : 'danger', inA(lt, tR + .2));
      over += pill(112, 82, cleared ? 'spare key list: cleared' : 'spare key list', cleared ? 'mint' : 'danger', inA(lt, tK + .2));
      over += note(-1, 0, 'one step done', 'mint', span(lt, W(1, 'That is') + .3, L[3]));
      over += note(1, 0, 'three places still name you', 'danger', span(lt, tK + 1.2, L[3]));
      over += rail('A real move out clears each place.', 'mint', inA(lt, tClear + .8));
      var pk = ride(Lk.s.pts, lt, L[1] + .3, .9, 'write') + ride(Lk.p.pts, lt, tClear, .9, 'write') + ride(Lk.r.pts, lt, tClear + .25, .9, 'write') + ride(Lk.k.pts, lt, tClear + .5, .9, 'write');
      return { links: joined(Lk, { s: inA(lt, L[1]), p: inA(lt, tP), r: inA(lt, tR), k: inA(lt, tK) }), ents: ents, packets: pk, over: over };
    },
    follow: function (lt, L, W) {
      var Lk = copiesLinks(), t2 = W(1, 'Second'), tA = W(3, 'keeps');
      var hold = { chat: lt >= L[1] + .9 ? 3 : 0, facts: lt >= t2 + 1.4 ? 3 : 0, sum: lt >= L[2] + 2 ? 3 : 0, cache: lt >= tA + 1.4 ? 3 : 0 };
      var dim = .35;
      var c = copies({ hold: hold, rows: lt >= L[1] + .9 ? 6 : 5,
        hi: { user: lt < L[1], chat: lt >= L[1] && lt < t2, facts: lt >= t2 && lt < L[2], sum: lt >= L[2] && lt < L[3], cache: lt >= L[3] },
        a: { chat: hold.chat ? 1 : dim, facts: hold.facts ? 1 : dim, sum: hold.sum ? 1 : dim, cache: lt >= L[3] ? 1 : dim, model: lt >= L[3] ? 1 : dim } });
      var over = c.over + say('My landlord is Maria Ortiz.', 'person', span(lt, L[0] + .2, L[3])) + say('Your landlord is Maria Ortiz.', 'bot', inA(lt, W(3, 'reply')));
      over += note(-1, 0, 'copy 1: the raw chat', 'sand', inA(lt, L[1] + 1)) + note(1, 0, 'copy 2: the facts table', 'sand', inA(lt, t2 + 1.4));
      over += note(-1, 1, 'copy 3: the summary', 'sand', inA(lt, L[2] + 2)) + note(1, 1, 'copy 4: the answer cache', 'sand', inA(lt, tA + 1.4));
      over += rail('One sentence, four copies', 'violet', inA(lt, tA + 2.6));
      var pk = ride(Lk.ua.pts, lt, L[0] + .6, .9, 'msg') + ride(Lk.ac.pts, lt, L[1] + .2, .8, 'write') +
        ride(Lk.ak.pts, lt, t2 + .1, .7, 'write') + ride(Lk.kf.pts, lt, t2 + .7, .7, 'write') + ride(Lk.cs.pts, lt, L[2] + 1, .9, 'write') +
        ride(Lk.am.pts, lt, L[3] + .1, .7, 'req') + ride(Lk.am.pts, lt, L[3] + .8, .7, 'back', true) + ride(Lk.ak.pts, lt, tA + .5, .8, 'write');
      return { links: joined(Lk, { ac: hold.chat ? 1 : dim, cs: hold.sum ? 1 : dim, ak: hold.facts ? 1 : dim, kf: hold.facts ? 1 : dim, am: lt >= L[3] ? 1 : dim }), ents: c.ents, packets: pk, over: over };
    },
    trap: function (lt, L, W) {
      var Lk = copiesLinks(), tAns = W(1, 'and it answers'), tStay = W(3, 'A copy');
      var hold = { chat: 3, sum: 3, cache: 3, facts: lt >= L[0] + 2.2 ? 2 : 3 };
      if (lt >= tAns) hold.cache = 1;
      if (lt >= L[2] + .4) { hold.sum = 1; hold.chat = 1; }
      var c = copies({ hold: hold, text: { facts: hold.facts === 2 ? 'facts: row deleted' : null },
        hi: { facts: lt < L[1], cache: lt >= L[1] && lt < L[2], sum: lt >= L[2] && lt < L[3], model: lt >= L[2] && lt < L[3] },
        a: { facts: hold.facts === 2 ? .45 : 1 } });
      var over = c.over + say('Please forget my landlord.', 'person', span(lt, L[0] + .1, L[1]));
      over += say('Who is my landlord?', 'person', span(lt, L[1], tAns + .2)) + say('Maria Ortiz.', 'bot', span(lt, tAns + .2, L[3]), 'wrong');
      over += note(-1, 0, 'one DELETE, then: done', 'plain', inA(lt, L[0] + 2.4));
      over += note(1, 0, 'the cache answers', 'danger', inA(lt, tAns + .6));
      over += note(1, 1, 'the summary reaches the model', 'danger', inA(lt, L[2] + 1.4));
      over += note(-1, 1, 'one row gone, three stay', 'danger', inA(lt, L[3] + .4));
      over += rail('A copy of a fact is the fact.', 'ink', inA(lt, tStay + .2));
      var pk = ride(Lk.ua.pts, lt, L[0] + .3, .7, 'msg') + ride(Lk.ak.pts, lt, L[0] + 1, .6, 'write') + ride(Lk.kf.pts, lt, L[0] + 1.6, .6, 'write') +
        ride(Lk.ua.pts, lt, L[1] + .2, .7, 'msg') + ride(Lk.ak.pts, lt, L[1] + .9, .6, 'req') + ride(Lk.ak.pts, lt, tAns - .4, .7, 'poison', true) +
        ride(Lk.cs.pts, lt, L[2] + .2, .8, 'poison', true) + ride(Lk.ac.pts, lt, L[2] + 1, .8, 'poison', true) + ride(Lk.am.pts, lt, L[2] + 1.8, .8, 'poison');
      return { links: joined(Lk), ents: c.ents, packets: pk, over: over };
    },
    kinds: function (lt, L, W) {
      var Lk = copiesLinks(), tSum = W(2, 'The summary'), tCache = W(2, 'and the cached');
      var src = lt >= L[1] + .6, der = lt >= tSum;
      var c = copies({ hold: { chat: 3, sum: 3, cache: 3, facts: 3 },
        text: { chat: src ? 'raw chat: source' : null, facts: src ? 'facts table: source' : null, sum: der ? 'summary: derived' : null, cache: lt >= tCache ? 'answer cache: derived' : null },
        hi: { chat: lt >= L[1] && lt < L[2], facts: lt >= L[1] && lt < L[2], sum: lt >= tSum && lt < tCache, cache: lt >= tCache && lt < L[3] } });
      var over = c.over;
      over += note(-1, 0, 'Source: what the user gave', 'violet', inA(lt, L[1] + .3));
      over += note(1, 0, 'Derived: made from a source', 'sand', inA(lt, L[2] + .3));
      over += note(-1, 1, 'the summary: from the chat', 'sand', inA(lt, tSum + .4));
      over += note(1, 1, 'the cache: from the facts', 'sand', inA(lt, tCache + .4));
      over += rail('The kind tells you how to forget each copy.', 'ink', inA(lt, L[3] + .3));
      var pk = ride(Lk.cs.pts, lt, tSum + .2, .9, 'write') + ride(Lk.kf.pts, lt, tCache + .2, .9, 'write', true);
      return { links: joined(Lk, { ua: .35, am: .35 }), ents: c.ents, packets: pk, over: over };
    },
    forget: function (lt, L, W) {
      var Lk = copiesLinks(), tTomb = W(1, 'and writes'), tChat = W(1, 'It puts'), tOne = W(2, 'These first');
      var hold = { chat: lt >= tChat + 1 ? 2 : 1, sum: lt >= L[3] + 1.4 ? 2 : 1, cache: lt >= L[2] + 1.2 ? 2 : 1, facts: lt >= L[1] + 1.1 ? 2 : 1 };
      var c = copies({ hold: hold,
        text: { facts: hold.facts === 2 ? 'facts: row deleted' : null, chat: hold.chat === 2 ? 'chat: [forgotten]' : null,
          cache: hold.cache === 2 ? 'cache: answers dropped' : null, sum: hold.sum === 2 ? 'summary: built again' : null },
        bins: hold.cache === 2 ? [{ n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }] : null,
        hi: { user: lt < L[1], facts: lt >= L[1] && lt < tChat, chat: lt >= tChat && lt < L[2], cache: lt >= L[2] && lt < L[3], sum: lt >= L[3] } });
      var over = c.over + say('Please forget my landlord.', 'person', span(lt, L[0] + .2, L[1] + .2));
      over += note(-1, 0, 'five steps, one call', 'violet', inA(lt, L[0] + 1.2));
      over += note(1, 0, 'tombstone: a hash only', 'mint', inA(lt, tTomb + 1));
      over += note(-1, 1, 'steps 1 to 4: one transaction', 'violet', inA(lt, tOne + .6));
      over += note(1, 1, 'no crash leaves half a deletion', 'mint', inA(lt, tOne + 3));
      over += rail('Every copy is clean.', 'mint', inA(lt, L[3] + 2.4));
      var pk = ride(Lk.ua.pts, lt, L[0] + .4, .8, 'msg') + ride(Lk.ak.pts, lt, L[1] + .1, .5, 'write') + ride(Lk.kf.pts, lt, L[1] + .55, .5, 'write') +
        ride(Lk.ac.pts, lt, tChat + .1, .8, 'write') + ride(Lk.ak.pts, lt, L[2] + .3, .8, 'write') + ride(Lk.ac.pts, lt, L[3] + .1, .6, 'req', true) + ride(Lk.cs.pts, lt, L[3] + .6, .8, 'write');
      return { links: joined(Lk, { am: .35 }), ents: c.ents, packets: pk, over: over };
    },
    patch: function (lt, L, W) {
      var R = { chat: G.ledger(-112, -98), model: G.model(0, -42), sum: G.receipt(112, 14) };
      var Lk = { cm: D.Connect(R.chat, R.model, {}), ms: D.Connect(R.model, R.sum, {}) };
      var tMs = W(1, 'Maria Ortiz can'), tMiss = W(2, 'This is'), tRota = W(2, 'You can'), rebuilt = lt >= L[3] + 1.2;
      var ents = D.Ledger({ x: R.chat.x, y: R.chat.y, rows: 6, highlight: lt < L[1] || (lt >= L[3] && !rebuilt) }) +
        D.Model({ x: R.model.x, y: R.model.y, mat: lt >= L[1] && lt < L[3] ? 'orange' : undefined, highlight: lt >= L[1] && lt < L[2] }) +
        D.Receipt({ x: R.sum.x, y: R.sum.y, lines: 4, mat: lt >= tMs && !rebuilt ? 'orange' : undefined, highlight: lt >= tMs && lt < L[3] || rebuilt });
      var over = pill(-112, -126, rebuilt ? 'raw chat: clean' : 'raw chat', rebuilt ? 'mint' : 'plain') + pill(0, 8, 'Model', 'plain') +
        pill(112, 96, rebuilt ? 'summary: built again' : 'summary', rebuilt ? 'mint' : (lt >= tMs ? 'danger' : 'plain'));
      over += note(-1, 0, 'search: "Maria Ortiz"', 'sand', span(lt, L[0] + .8, L[3]));
      over += note(1, 0, 'summary: "Ms Ortiz"', 'danger', span(lt, tMs + .9, L[3]));
      over += note(1, 1, 'summary: "the landlord Maria"', 'danger', span(lt, tMs + 2.2, L[3]));
      over += note(-1, 1, 'the search misses both', 'danger', span(lt, L[2] + .6, L[3]));
      over += note(-1, 2, 'a rota: you can read it', 'plain', span(lt, tRota + .3, L[3]));
      over += note(1, 2, 'a summary: a model rewrote it', 'violet', span(lt, tRota + 1.6, L[3]));
      over += rail('Rebuild derived data from a clean source. Never patch it.', 'mint', inA(lt, L[3] + .3));
      var pk = ride(Lk.cm.pts, lt, L[1] + .3, .9, 'msg') + ride(Lk.ms.pts, lt, L[1] + 1.2, .9, 'poison') +
        ride(Lk.cm.pts, lt, L[3] + .3, .8, 'write') + ride(Lk.ms.pts, lt, L[3] + 1, .8, 'write');
      return { links: joined(Lk), ents: ents, packets: pk, over: over, tMiss: tMiss };
    },
    tomb: function (lt, L, W) {
      var T = { agent: G.person(-112, -98), user: G.person(112, -98), gate: G.gate(0, -42), tomb: G.vault(-112, 14), facts: { x: 112, y: 14, a: 28, t: 26 } };
      var Lk = { ag: D.Connect(T.agent, T.gate, {}), ug: D.Connect(T.user, T.gate, {}), gt: D.Connect(T.gate, T.tomb, { heads: 'both' }), gf: D.Connect(T.gate, T.facts, {}) };
      var tFind = W(1, 'finds'), tRef = W(1, 'and refuses'), tGo = W(3, 'the tombstone goes'), open = lt >= tGo;
      var ents = D.Person({ x: T.agent.x, y: T.agent.y, role: 'agent', face: 'right', highlight: lt < L[2] }) +
        fade(D.Person({ x: T.user.x, y: T.user.y, role: 'person', face: 'left', highlight: lt >= L[3] }), inA(lt, L[3])) +
        D.Gate({ x: T.gate.x, y: T.gate.y, state: open ? 'open' : 'closed', highlight: lt >= tFind && lt < L[2] || open }) +
        fade(D.Vault({ x: T.tomb.x, y: T.tomb.y, highlight: lt >= tFind && lt < L[3] }), open ? .35 : 1) +
        D.Cylinder({ x: T.facts.x, y: T.facts.y, rx: 28, h: 26, icon: 'database', highlight: lt >= tGo + 1.2 });
      var over = pill(-112, -44, 'Support agent') + fade(pill(112, -44, 'User'), inA(lt, L[3])) + pill(0, 20, 'remember()');
      over += pill(-112, 82, open ? 'tombstone: gone' : (lt >= L[2] ? 'tombstone: a hash, no name' : 'tombstone'), open ? 'plain' : (lt >= L[2] ? 'mint' : 'sand'));
      over += pill(112, 82, lt >= tGo + 1.2 ? 'facts: landlord, new' : 'facts: no landlord', lt >= tGo + 1.2 ? 'mint' : 'plain');
      over += say('Note: landlord, Maria Ortiz.', 'person', span(lt, L[0] + 1, L[3]));
      over += say('Remember my landlord: Maria Ortiz.', 'person', inA(lt, L[3] + .2));
      over += note(-1, 0, 'support note: refused', 'danger', inA(lt, tRef + .6));
      over += note(1, 0, 'user, on purpose: kept', 'mint', inA(lt, tGo + 1.2));
      over += note(-1, 1, 'no name in clear text', 'mint', inA(lt, L[2] + 2));
      over += note(1, 1, 'an explicit request wins', 'violet', inA(lt, tGo + 2.4));
      var pk = ride(Lk.ag.pts, lt, L[0] + 2.2, .9, 'poison') + ride(Lk.gt.pts, lt, tFind - .2, .6, 'req') + ride(Lk.gt.pts, lt, tFind + .5, .6, 'back', true) +
        ride(Lk.ag.pts, lt, tRef + .2, .8, 'poison', true) + ride(Lk.ug.pts, lt, L[3] + 1, .9, 'msg') + ride(Lk.gf.pts, lt, tGo + .4, .8, 'write');
      return { links: joined(Lk, { ug: inA(lt, L[3]), gt: open ? .35 : 1 }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, W) {
      var Lk = copiesLinks(), real = lt >= L[2], tRead = W(3, 'read every');
      var hold = real ? { chat: 2, sum: 2, cache: 2, facts: 2 } : (lt >= L[1] ? { chat: 1, sum: 1, cache: 1, facts: 2 } : { chat: 3, sum: 3, cache: 3, facts: 3 });
      var c = copies({ hold: hold, hi: lt >= tRead ? { chat: true, sum: true, cache: true, facts: true, model: true } : (lt >= L[1] && !real ? { cache: true, sum: true } : {}),
        bins: real ? [{ n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }] : null });
      var over = c.over + say('Who is my landlord?', 'person', span(lt, L[0] + .2, L[1]));
      over += say('Maria Ortiz.', 'bot', span(lt, L[1] + .3, L[2]), 'wrong') + say('I have no note about that.', 'bot', span(lt, L[2] + .3, L[3]), 'right');
      over += note(-1, 0, 'obvious forget: her name, twice', 'danger', inA(lt, L[1] + .8));
      over += note(1, 0, 'real forget: no trace', 'mint', inA(lt, L[2] + .8));
      over += note(-1, 1, 'scrub, rebuild, tombstone', 'mint', inA(lt, W(2, 'Scrub') + .4));
      over += note(1, 1, 'check every copy and the prompt', 'violet', inA(lt, tRead + .4));
      over += rail('The reply alone proves nothing.', 'ink', inA(lt, W(3, 'The reply') + .2));
      var pk = real ? '' : ride(Lk.ak.pts, lt, L[1] + .2, .8, 'poison', true) + ride(Lk.cs.pts, lt, L[1] + 1, .8, 'poison', true);
      return { links: joined(Lk), ents: c.ents, packets: pk, over: over };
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
