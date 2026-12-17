/* w08d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d10 · Forget for real: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even), links only along U and V.
   The assistant is the hub at the stage centre. Two upper spokes of 12 cells and two lower spokes of 16 cells:
   - -U: the user, who tells the assistant a fact and later asks it to forget;
   - V: the model;
   - U: the facts table, with the answer cache at the middle of that spoke (the app reads facts through the cache);
   - -V: the rolling summary, with the raw chat at the middle of that spoke (old chat folds into the summary).
   Each pair is a mirror pair through the centre line. The lower spokes carry a copy at each middle, 8 cells from
   each end, and a store at each end. Each copy wears a pill: sand while it holds the fact, red while it still holds
   a forgotten name, green once it is clean.
   Notes stand in two columns at x = ± 300, mirrored across the centre line (top right and top left).
   Each step is a run of beats (content/w08d10.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-168, -84), app: G.app(0, 0), model: G.model(168, -84), chat: G.ledger(-112, 56),
    sum: G.receipt(-224, 112), cache: G.trays(112, 56), facts: { x: 224, y: 112, a: 28, t: 26 } };
  var SAY_AT = { x: -30, y: -142 };    // up and right of the user, its tail down to them
  var TR = function (i) { return { x: 300, y: -164 + i * 28 }; };   // the top-right column of notes
  var TL = function (i) { return { x: -300, y: -164 + i * 28 }; };  // the top-left column: TL(i) mirrors TR(i) across the centre line
  var STEPS = [
    { t: 'One fact, four copies', short: 'Delete one row', sec: 0 },
    { t: 'Delete one row, keep three copies', short: 'Find every copy', sec: 0 },
    { t: 'Find every copy', short: 'Forget every copy', sec: 1 },
    { t: 'Forget every copy', short: 'Updates and expiry', sec: 2 },
    { t: 'Updates, conflicts and expiry', short: 'Users and tokens', sec: 3 },
    { t: 'Isolation and the token budget', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['chat', 'facts'], ['sum'], ['cache']], [['user'], ['facts'], ['sum'], ['cache']],
    [['facts'], ['chat'], ['sum'], ['cache']], [['chat'], ['sum'], ['cache'], ['facts']],
    [['facts'], ['facts'], ['facts'], ['facts']], [['cache'], ['cache'], ['model'], ['model']]];
  var HOT = [[['ua'], ['ac', 'ak', 'kf'], ['cs'], ['ak']], [['ua'], ['ak', 'kf'], ['am'], ['ak']],
    [['kf'], ['ac'], ['cs'], ['ak']], [['ac'], ['cs'], ['ak'], ['kf']],
    [['kf'], ['kf'], ['kf'], ['kf']], [['ak'], ['ak'], ['am'], ['am']]];
  // What each copy holds, per step and beat: [chat, summary, cache, facts]. 0 nothing, 1 a forgotten name, 2 clean, 3 the fact.
  var HOLD = [[[0, 0, 0, 0], [3, 0, 0, 3], [3, 3, 0, 3], [3, 3, 3, 3]], [[3, 3, 3, 3], [1, 1, 1, 2], [1, 1, 1, 2], [1, 1, 1, 2]],
    [[3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3], [3, 3, 3, 3]], [[2, 1, 1, 2], [2, 2, 1, 2], [2, 2, 2, 2], [2, 2, 2, 2]],
    [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hold = HOLD[s][b];
    var tone = function (i, k) { return [hi[k] ? 'mint' : 'plain', 'danger', 'mint', 'sand'][hold[i]]; };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'end', variant: v('ua') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') }),
      ac: D.Connect(O.app, O.chat, { id: 'ac', heads: 'end', variant: v('ac') }),
      cs: D.Connect(O.chat, O.sum, { id: 'cs', heads: 'end', variant: v('cs') }),
      ak: D.Connect(O.app, O.cache, { id: 'ak', heads: 'both', variant: v('ak') }),
      kf: D.Connect(O.cache, O.facts, { id: 'kf', heads: 'both', variant: v('kf') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var full = s > 0 && s < 4;
    var ents = D.Receipt({ x: O.sum.x, y: O.sum.y, lines: full || (s === 0 && at(2)) ? 4 : 2, highlight: hi.sum, mat: hold[1] === 1 ? 'orange' : undefined }) +
      D.Ledger({ x: O.chat.x, y: O.chat.y, rows: s === 0 ? 3 + b : 7, highlight: hi.chat }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'person', face: 'right', highlight: hi.user }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model }) +
      D.Trays({ x: O.cache.x, y: O.cache.y, bins: [{ n: 2 }, { n: hold[2] === 1 ? 2 : 1, hit: hold[2] === 1 }, { n: 1 }, { n: 0 }, { n: 1 }, { n: 0 }], highlight: hi.cache }) +
      D.Cylinder({ x: O.facts.x, y: O.facts.y, rx: 28, h: 26, icon: 'database', highlight: hi.facts });
    var over = P({ x: O.user.x - 66, y: O.user.y + 22, text: 'User', tone: hi.user ? 'mint' : 'plain' }) +
      P({ x: O.app.x, y: O.app.y + 56, text: 'The assistant', tone: 'plain' }) +
      P({ x: O.model.x + 78, y: O.model.y + 22, text: 'the model', tone: hi.model ? 'mint' : 'plain' }) +
      P({ x: O.chat.x - 74, y: O.chat.y - 22, text: 'raw chat', tone: tone(0, 'chat') }) +
      P({ x: O.sum.x + 74, y: O.sum.y + 22, text: 'summary', tone: tone(1, 'sum') }) +
      P({ x: O.cache.x + 74, y: O.cache.y - 22, text: 'answer cache', tone: tone(2, 'cache') }) +
      P({ x: O.facts.x - 74, y: O.facts.y + 22, text: 'facts', tone: tone(3, 'facts') });
    var pk = '', anims = [];
    var say = function (text, k) { return S({ x: SAY_AT.x, y: SAY_AT.y, text: text, from: 'person', tail: 'bl', max: 220, enter: now(k) }); };
    var note = function (where, text, tn, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tn }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      if (at(0)) over += say('My landlord is Maria Ortiz.', 0);
      over += note(TR(0), 'one fact from the user', 'sand', 0);
      if (at(1)) over += note(TR(1), 'saved: the chat and a fact', 'plain', 1);
      if (at(2)) over += note(TL(0), 'old chat folds into the summary', 'plain', 2);
      if (at(3)) over += note(TL(1), 'a cached answer names her too', 'plain', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ac', 'c', 'write'); go('ak', 'f', 'write'); go('kf', 'f2', 'write', { delay: 1100 }); }
      if (now(2)) go('cs', 's', 'write');
      if (now(3)) { go('ak', 'a', 'req'); go('ak', 'a2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += say('Please forget my landlord.', 0);
      if (at(1)) over += note(TR(0), 'the starter deletes the fact row', 'sand', 1);
      if (at(2)) over += note(TR(1), 'the next prompt still names her', 'danger', 2);
      if (at(3)) { over += note(TR(2), 'the cache answers with her name', 'danger', 3); over += note(TL(0), 'ChatGPT warns about the same gap', 'violet', 3); }
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ak', 'd', 'write'); go('kf', 'd2', 'write', { delay: 1100 }); }
      if (now(2)) go('am', 'p', 'poison');
      if (now(3)) go('ak', 'h', 'poison', { back: true });
    }
    if (s === 2) {
      over += note(TR(0), 'the facts table: the source', 'sand', 0);
      if (at(1)) over += note(TR(1), 'the raw chat: what the user typed', 'sand', 1);
      if (at(2)) over += note(TR(2), 'the summary: derived from the chat', 'sand', 2);
      if (at(3)) { over += note(TL(0), 'the cache: derived from the facts', 'sand', 3); over += note(TL(1), 'four copies, one forget()', 'violet', 3); }
    }
    if (s === 3) {
      over += note(TR(0), 'scrub the raw chat', 'mint', 0);
      if (at(1)) over += note(TR(1), 'rebuild the summary from it', 'mint', 1);
      if (at(2)) over += note(TR(2), 'drop the cached answers', 'mint', 2);
      if (at(3)) { over += note(TL(0), 'a tombstone keeps a hash', 'mint', 3); over += note(TL(1), 'a support note cannot bring her back', 'violet', 3); }
      if (now(0)) go('ac', 'x', 'write');
      if (now(1)) go('cs', 'y', 'write');
      if (now(2)) go('ak', 'z', 'write');
      if (now(3)) go('kf', 't', 'poison', { back: true });
    }
    if (s === 4) {
      over += note(TR(0), 'pay day: the 15th replaces the 1st', 'mint', 0);
      if (at(1)) over += note(TR(1), 'a document never sets a fact', 'danger', 1);
      if (at(2)) over += note(TL(0), 'a user fact outranks a support note', 'sand', 2);
      if (at(3)) over += note(TL(1), 'no refresh in 180 days: it expires', 'violet', 3);
      if (now(0) || now(2)) { go('ak', 'u', 'write'); go('kf', 'u2', 'write', { delay: 1100 }); }
      if (now(1)) go('kf', 'r', 'poison', { back: true });
      if (now(3)) go('kf', 'e', 'back', { back: true });
    }
    if (s === 5) {
      over += say('Who is my landlord?', 0);
      over += note(TR(0), 'the cache key holds the user id', 'mint', 0);
      if (at(1)) over += note(TR(1), 'another user: "no note about that"', 'mint', 1);
      if (at(2)) over += note(TL(0), 'the prompt fits its token budget', 'sand', 2);
      if (at(3)) over += note(TL(1), 'whole old messages drop first', 'violet', 3);
      if (now(0)) { go('ua', 'q', 'req'); go('ak', 'k', 'req', { delay: 1100 }); }
      if (now(1)) go('ak', 'k2', 'back', { back: true });
      if (now(2) || now(3)) go('am', 'm', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An assistant on an isometric floor, at the centre of four equal spokes: the user, the model, the facts table behind an answer cache, and the rolling summary behind the raw chat. A fact from the user lands in all four copies. Later steps show a forget that clears only the fact row, then one that clears every copy, then updates, expiry, other users and the token budget.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[['Nowhere yet', 'warn'], ['In the chat and the facts', 'warn'], ['In three copies', 'warn'], ['In four copies', 'warn']][b], ['Nothing deleted yet', 'warn'], ['Notes, summary, chat', 'warn']],
      [b < 1 ? ['In four copies', 'warn'] : ['In three copies', 'bad'], b < 2 ? ['Not tested yet', 'warn'] : ['Yes, from three copies', 'bad'], b < 2 ? ['Notes, summary, chat', 'warn'] : ['Her name, from the summary', 'bad']],
      [['In four copies', 'warn'], ['Yes, from three copies', 'bad'], ['Her name, from the summary', 'bad']],
      [[['In two copies', 'warn'], ['In the cache only', 'warn'], ['Nowhere', 'good'], ['Nowhere', 'good']][b], b < 3 ? ['Not while copies stay', 'warn'] : ['No, the tombstone blocks it', 'good'], b < 1 ? ['Her name, from the summary', 'bad'] : ['No trace of her', 'good']],
      [['Nowhere', 'good'], ['No, the tombstone blocks it', 'good'], b < 3 ? ['Current notes only', 'good'] : ['No expired notes', 'good']],
      [['Nowhere', 'good'], ['No, the tombstone blocks it', 'good'], b < 2 ? ['This user only', 'good'] : ['Within the budget', 'good']]
    ][s];
    return [['Where is the forgotten name?', C[0][0], C[0][1]], ['Can it come back?', C[1][0], C[1][1]], ['What does the next prompt hold?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d10', title: 'Forget for real', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['model call', '#efb041', 1], ['leak', '#e5534b', 1], ['database write', '#5d5466', 1]],
    viewBox: [-440, -182, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.539, "beats": [{"t": 0.5, "d": 3.637, "text": "The user says: My landlord is Maria Ortiz."}, {"t": 4.887, "d": 4.094, "text": "The assistant saves the message in the raw chat, and a note in the facts table."}, {"t": 9.732, "d": 5.438, "text": "Later, the oldest chat folds into the rolling summary. The summary copies her name."}, {"t": 15.92, "d": 6.32, "text": "The user asks: Who is my landlord? The answer cache keeps the reply, with her name in it."}], "rule": ["insight", "Key idea", "One fact from the user lands in four places."]}, {"dur": 21.409, "beats": [{"t": 0.5, "d": 2.562, "text": "The user says: Please forget my landlord."}, {"t": 3.812, "d": 3.507, "text": "The starter deletes the row in the facts table, and it reports forgotten."}, {"t": 8.069, "d": 4.578, "text": "The next prompt still holds the summary, so the model still reads her name."}, {"t": 13.397, "d": 6.712, "text": "Ask again, and the cache answers with her name. ChatGPT warns its users about the same gap."}], "rule": ["warn", "The trap", "A copy of a fact is the fact. Delete one row, and three copies stay."]}, {"dur": 21.637, "beats": [{"t": 0.5, "d": 4.752, "text": "The facts table is the source: one row for each note of each user."}, {"t": 6.002, "d": 3.738, "text": "The raw chat holds what the user typed, word for word."}, {"t": 10.49, "d": 4.127, "text": "The summary comes from the chat. It copies whatever the chat said."}, {"t": 15.367, "d": 4.97, "text": "The cache comes from the facts. Four copies need one forget function."}], "rule": ["tip", "Rule", "List every place that a value can reach, then write forget."]}, {"dur": 21.484, "beats": [{"t": 0.5, "d": 3.193, "text": "First, forget replaces the value in the raw chat with a marker."}, {"t": 4.443, "d": 4.818, "text": "Then it rebuilds the summary from the clean chat. The rest of the summary stays."}, {"t": 10.011, "d": 3.781, "text": "It drops every cached answer that used the fact or names the value."}, {"t": 14.542, "d": 5.642, "text": "Last, it writes a tombstone with a hash of the value. A later support note cannot bring her back."}], "rule": ["insight", "Key idea", "Rebuild derived data from a clean source. Never patch it."]}, {"dur": 28.342, "beats": [{"t": 0.5, "d": 5.916, "text": "The user moves the pay day from the 1st to the 15th. The new value replaces the old one."}, {"t": 7.166, "d": 6.585, "text": "A document says that the user pays on the 28th. Text from a document is data, so it never sets a fact."}, {"t": 14.5, "d": 4.613, "text": "A support note cannot change what the user said. It can only fill a gap."}, {"t": 19.863, "d": 7.178, "text": "A note that nobody refreshes for 180 days expires. A balance is never saved, because it goes stale in a day."}], "rule": ["tip", "Rule", "Each key has one current value, and the user outranks every other source."]}, {"dur": 26.685, "beats": [{"t": 0.5, "d": 4.566, "text": "Every query and every cache key holds the user id from the login session."}, {"t": 5.816, "d": 5.703, "text": "Another user asks the same question, and the answer is: I have no note about that."}, {"t": 12.269, "d": 6.741, "text": "The memory part of the prompt has a token budget. Notes come first, then the summary, then the newest messages."}, {"t": 19.759, "d": 5.625, "text": "When the budget runs out, whole old messages drop. The prompt never holds half a message."}], "rule": ["insight", "Key idea", "Check what the store and the prompt hold, never only the reply."]}]} };
  window.LESSON_STAGE = keep;
})();
