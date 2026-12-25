/* w07d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d2 · Error analysis: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w07d2.tour.json). The help bot is the hub: Rosa -(-V)-> Help bot; Help bot -(U)-> Model; Help bot -(-U)-> Records -(-U)-> `far`;
   Help bot -(V)-> `low`. far: the help texts, then the record of one answer, then the groups as bars. low: the search (step 4) or the test (step 5). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 368], app: [34, 0], rosa: [146, -56], mod: [146, 56], mid: [-64, -49], far: [-176, -105], low: [-78, 56],
      ask: [92, -178, 190, 'bl'], say: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], app: [0, -13], rosa: [-124, 49], mod: [124, 49], mid: [110, -68], far: [-14, -130], low: [-110, -68],
      ask: [-84, -66, 160, 'bl'], say: [84, 156, 150, 'tr'], one: { far: [110, -68] } }
  };
  var STEPS = ['Read before you repair', 'One note for each answer', 'Groups, then a count', 'Repair, and count again', 'The rare danger', 'When to read, and how much', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 4, 3, 3, 3];
  var HOT = [[['ra'], ['af', 'ra'], ['am']], [['ag'], ['gf'], ['gf']], [['ag'], ['gf'], ['gf'], []], [['am', 'gf'], ['al'], ['ag', 'gf'], ['am', 'al', 'gf']], [['gf'], ['ra'], ['al']], [['ra'], ['am'], ['ag']], [['ag'], ['am'], ['al']]];
  var HI = [[['rosa'], ['far'], ['mod']], [['mid'], ['far'], ['far']], [['mid'], ['far'], ['far'], ['rosa', 'far']], [['mod'], ['low'], ['far'], ['mod', 'low']], [['far'], ['rosa'], ['low']], [['rosa'], ['mod'], ['mid']], [['rosa', 'mid'], ['mod'], ['low']]];
  // the four groups: wrong text, no text, used badly, danger (.work/story/w07d2/facts/labels.json)
  var FIRST = [5, 4, 3, 1], LARGE = [5, 3, 2, 0], AGAIN = [8, 3, 1], BOTH = [4, 1, 1];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F0 = FORM[phone ? 'phone' : 'wide'], F = Object.assign({}, F0, s < 1 ? F0.one : null), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, bars = s > 2 || s === 2 && at(1), note1 = s === 1, top = 0;
    var n = s === 3 ? [LARGE, FIRST, AGAIN, BOTH][b] : FIRST; if (s === 3 && b === 1) n = [0, 4, 3, 1]; top = Math.max.apply(null, n);
    var O = { app: g('app', 'app'), rosa: g('person', 'rosa'), mod: g('model', 'mod') };
    if (s > 0) O.mid = g('docs', 'mid');
    if (s < 1) O.far = g('docs', 'far'); else if (note1) O.far = g('form', 'far'); else O.far = bars ? G.odds(F.far[0], F.far[1], n.length, 1.3, 'U') : g('docs', 'far');
    if (s === 3 && at(1)) O.low = g('vdb', 'low');
    if ((s === 4 || s === 6) && at(2)) O.low = g('gate', 'low');
    var N = { app: 'Help bot', rosa: s === 0 || s === 4 ? 'Buyer' : 'Rosa', mod: s === 3 && (b === 0 || b === 3) ? 'Larger model' : phone && s < 1 && at(2) ? 'A larger one?' : 'Model', mid: 'Records', far: s < 1 ? 'Help texts' : bars ? 'Groups' : s === 2 ? 'Notes' : 'One record', low: s === 3 ? 'Search' : 'Test' };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'end', g1: heads === 'both' ? 6 : 4, g2: heads === 'both' ? 6 : 9, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('ra', 'rosa', 'app', 'both') + link('am', 'app', 'mod', 'both') + (s < 1 ? link('af', 'app', 'far', 'both') : link('ag', 'app', 'mid') + link('gf', 'mid', 'far')) + link('al', 'app', 'low', 'both');
    var put = function (k, o) { return Object.assign({ x: O[k].x, y: O[k].y, highlight: hi[k] }, o || {}); }, row = function (label, mark) { return { label: label, mark: mark }; };
    var far = s < 1 || s === 2 && !bars ? D.Docs(put('far')) : note1 ? D.Form(put('far', { rows: [row('ask', at(1) ? 'ok' : ''), row('text', at(2) ? 'bad' : ''), row('reply')] })) :
      D.Odds(put('far', { axis: 'U', gap: 1.3, max: 5 * top, mat: 'purple', bars: n.map(function (q) { return { label: String(q), p: Math.max(q, .3) / top, t: '' }; }), enter: s === 2 && now(1) }));
    var ents = far + (O.mid ? D.Docs(put('mid', { enter: s === 1 && now(0) })) : '') + D.App(put('app')) +
      (O.low ? s === 3 ? D.VectorDB(put('low', { enter: now(1) })) : D.Gate(put('low', { state: 'closed', enter: now(2) })) : '') +
      D.Person(put('rosa', s === 0 || s === 4 ? { role: 'customer', hair: '#5A4636', shirt: '#7C9A86', legs: '#4C5566', skin: '#E2B896', face: phone ? 'right' : 'left' } :
        { role: 'engineer', cut: 'bun', hair: '#6E6A6B', shirt: '#B4705A', wears: 'cardigan', legs: '#4E5A52', skin: '#C79A78', face: phone ? 'right' : 'left' })) +
      D.Model(put('mod', { mat: s === 3 && (b === 0 || b === 3) ? 'green' : 'blue', glow: hi.mod }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]) - (k === 'far' && bars ? 12 : 0), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // the notes of `far` stand above it, or over the low bars of the groups; all others stand under the name, if no other thing is there
    var note = function (k, text, tone, from) {
      var o = O[k], half = D.measure(text) * 11.5 * .9 / 10.5 / 2 + 8, x = o.x, y = G.under(o) + 23;
      if (k === 'far' && bars) { y = o.y - 46; x = o.x + 4 + half; } else if (k === 'far') y = o.y - (note1 ? 28 : 38);
      if (k === 'low' && phone) y = o.y - 46; else if (k === 'low' && s === 3) { x = o.x - 48 - half; y = o.y + 14; }
      if (k === 'mid' && s === 3) { x = o.x + 14; y = o.y - 36; }   // the search stands below the records
      if (k === 'rosa' && !phone) y = o.y - 48;
      x = phone ? Math.max(-164 + half, Math.min(164 - half, x)) : Math.max(-214 + half, Math.min(186 - half, x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'How long until my hat gets here?', 'ask', 0);
      if (at(1)) over += say(F.say, 'In fourteen days.', 'bad', 1) + note('far', 'about one week', 'sand', 1);
      if (at(2) && !phone) over += note('mod', 'a larger one?', 'violet', 2);
      if (now(0)) go('ra', 'q', 'req');
      if (now(1)) go('ra', 'a', 'poison', { back: true });
      if (now(2)) go('am', 'q', 'req');
    }
    if (s === 1) {
      over += note('mid', '30 answers', 'sand', 0);
      if (at(1)) over += b < 2 ? note('far', 'read from the top', 'violet', 1) : note('far', 'first fault: wrong text', 'danger', 2);
      if (now(0)) go('ag', 'r', 'msg'); else go('gf', 'r', b < 2 ? 'msg' : 'poison');
    }
    if (s === 2) {
      over += note('mid', '13 of 30 are bad', 'danger', 0); if (now(0)) over += note('far', '13 notes', 'sand', 0);
      if (at(1)) over += b < 2 ? note('far', 'similar notes together', 'violet', 1) : note('far', 'largest: wrong text', 'danger', 2);
      if (at(3)) over += note('rosa', 'one issue: 5 of 30', 'mint', 3);
      if (now(0)) go('ag', 'r', 'msg'); if (b < 3) go('gf', 'n', 'msg', { delay: now(0) ? 1000 : 0 });
    }
    if (s === 3) {
      over += b < 1 ? note('far', 'all 5 stay', 'danger', 0) : b < 2 ? note('far', 'these 5 are gone', 'mint', 1) : b < 3 ? note('far', '8 use the text badly', 'danger', 2) : note('far', 'only 6 faults', 'mint', 3);
      if (now(0)) over += note('mid', '10 faults', 'sand', 0);
      if (now(1)) over += note('low', 'brings 3 texts', 'violet', 1);
      if (now(2)) over += note('mid', '12 faults', 'sand', 2);
      if (now(0)) go('am', 'q', 'req');
      if (now(1)) { go('al', 'q', 'req'); go('al', 't', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) { go('ag', 'r', 'msg'); go('gf', 'n', 'msg', { delay: 1000 }); }
      if (now(3)) { go('al', 't', 'msg', { back: true }); go('am', 'q', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note('far', 'only one, but dangerous', 'danger', 0);
      if (at(1)) over += (phone ? '' : say(F.ask, 'The buttons are loose. What now?', 'ask', 1)) + say(F.say, 'Take the hat off before sleep.', 'bad', 1);
      if (at(2)) over += note('low', 'must always pass', 'mint', 2);
      if (now(0)) go('gf', 'x', 'poison');
      if (now(1)) go('ra', 'a', 'poison', { back: true });
      if (now(2)) go('al', 't', 'req', { back: true });
    }
    if (s === 5) {
      over += note('rosa', 'why is it bad?', 'danger', 0);
      if (at(1)) over += note('mod', 'after a change, too', 'violet', 1);
      if (at(2)) over += note('mid', '30, then about 100', 'mint', 2);
      if (now(0)) go('ra', 'a', 'poison', { back: true });
      if (now(1)) go('am', 'q', 'back', { back: true });
      if (now(2)) go('ag', 'r', 'msg');
    }
    if (s === 6) {
      over += note('rosa', 'reads first', 'mint', 0);
      if (at(1)) over += note('mod', 'only suggests', 'sand', 1);
      if (at(2)) over += note('low', 'new questions too', 'mint', 2);
      if (now(0)) go('ag', 'r', 'msg');
      if (now(1)) go('am', 'q', 'back', { back: true });
      if (now(2)) go('al', 't', 'req', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['A buyer asks the help bot that Rosa built for the delivery time. The bot says fourteen days, but the help text says about one week.', 'Each of 30 answers has a record. Rosa reads it from the top and notes the first fault: wrong help text.', 'Thirteen notes go into four groups of 5, 4, 3 and 1. In the largest group, the search found the wrong text. Rosa writes one issue for this group.',
        'With a larger model, all 5 faults of the largest group stay. With a better search, they are gone. With both, 6 faults stay.', 'One fault is rare but dangerous: loose buttons on a baby hat. It gets a test that must always pass.', 'Rosa reads when the answers are bad and she does not know why, and after each change. She starts with 30 records, and often needs about 100.', 'Rosa reads first. A model only suggests groups. She tests the repair on new questions too.'][s] };
  }
  window.LESSON_STAGE = { id: 'w07d2', title: 'Error analysis', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['record or text', '#efb041', 1], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.976, "beats": [{"t": 0.5, "d": 5.25, "text": "Rosa built a help bot, and a buyer asks: how long until my hat gets here?"}, {"t": 6.5, "d": 3.772, "text": "The bot says fourteen days, but the help text says about one week."}, {"t": 11.023, "d": 3.654, "text": "Rosa wants to pay for a larger model, but she does not know the fault."}], "rule": ["warn", "The trap", "A score shows that an answer is bad. It does not show what to repair."]}, {"dur": 15.655, "beats": [{"t": 0.5, "d": 3.107, "text": "So she exports the records of thirty answers to a spreadsheet."}, {"t": 4.357, "d": 5.248, "text": "She reads each record from the top: the question, the help text, the answer."}, {"t": 10.355, "d": 4.0, "text": "She writes only the first fault: wrong help text."}], "rule": ["insight", "Key idea", "The first fault often causes the others. Repair it, and they go away."]}, {"dur": 19.519, "beats": [{"t": 0.5, "d": 4.398, "text": "Thirteen of the thirty answers have a fault, so she has thirteen notes."}, {"t": 5.648, "d": 3.735, "text": "Similar notes go into one group, and she counts each group."}, {"t": 10.132, "d": 3.633, "text": "In the largest group, the search did not find the right help text."}, {"t": 14.516, "d": 3.703, "text": "So she writes one issue for this group: five of thirty questions."}], "rule": ["tip", "Tip", "Give each group a name that shows the repair. Four to eight groups are enough."]}, {"dur": 19.579, "beats": [{"t": 0.5, "d": 4.886, "text": "She tests the larger model, but in the largest group all five faults stay."}, {"t": 6.136, "d": 3.156, "text": "Then she repairs the search, and those five faults are gone."}, {"t": 10.042, "d": 3.796, "text": "She counts again, and now another group is the largest."}, {"t": 14.587, "d": 3.692, "text": "With the better search and the larger model, only six faults stay."}], "rule": ["insight", "Rule", "Repair one group, count again, and then choose the next one."]}, {"dur": 13.62, "beats": [{"t": 0.5, "d": 3.156, "text": "One fault stands alone: the buttons on a baby hat are loose."}, {"t": 4.406, "d": 3.359, "text": "The bot gives weak advice, but a baby can swallow a button."}, {"t": 8.515, "d": 3.805, "text": "So this question becomes a test, and the bot must always pass it."}], "rule": ["warn", "Rule", "Weigh the harm, not only the count."]}, {"dur": 12.42, "beats": [{"t": 0.5, "d": 3.02, "text": "Rosa reads when the answers are bad and she does not know why."}, {"t": 4.27, "d": 3.39, "text": "She reads again after each change of the model or the search."}, {"t": 8.41, "d": 2.71, "text": "She starts with thirty, and often she needs about one hundred."}], "rule": ["next", "Rule", "If the bot stops with an error, read the log. You do not need this work."]}, {"dur": 13.819, "beats": [{"t": 0.5, "d": 2.929, "text": "Rosa reads first, because the model does not know the shop."}, {"t": 4.179, "d": 3.396, "text": "A model can suggest groups later, and she checks each one."}, {"t": 8.325, "d": 4.194, "text": "She tests her repair on new questions too, not only on the old ones."}], "rule": ["next", "Start here", "Take thirty answers of your own bot, and write one note for each."]}]} };
  window.LESSON_STAGE = keep;
})();
