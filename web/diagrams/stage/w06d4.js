/* w06d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d4 · Citations and grounding: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w06d4.tour.json). The app is the hub: Olivia -(-V)-> App -(U)-> Model; App -(-U)-> the place `mid` -(-U)-> the place `far`.
   mid: empty (the app has the help pages, but the model did not get them), the prompt, gate 1, gate 2, the check of the words. far: the help pages, or the list of the ids that the code sent. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]. A note of `far` stands above it; the other notes stand under the name of their object.
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 360], right: 208, app: [34, 0], cust: [146, -56], llm: [146, 56], mid: [-64, -49], far: [-176, -105],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], right: 170, app: [0, -13], cust: [-124, 49], llm: [124, 49], mid: [124, -75], far: [0, -137],
      ask: [-106, -25, 104, 'bl'], bot: [84, 152, 150, 'tr'], low: [-16, 164, 130, 'tr'] }
  };
  var STEPS = ['A page that nobody finds', 'A name for each chunk', 'Refuse before the model', 'Look for each id', 'Ask for the exact words']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al', 'ca'], ['af']], [['mf'], ['am'], ['al', 'ca']], [['ca'], ['mf'], []], [['al'], ['am', 'mf'], ['ca']], [['al'], ['am', 'mf'], ['ca']]];
  var HI = [[['cust'], ['llm'], ['far']], [['far'], ['mid'], ['llm']], [['cust'], ['far'], ['mid']], [['llm'], ['far'], ['mid']], [['llm'], ['far'], ['cust']]];
  var MID = ['', 'Prompt', 'Gate 1', 'Gate 2', 'Check in code'], FAR = ['Help pages', 'Help pages', 'Help pages', 'Ids sent', 'Help pages'];
  var REFUSE = 'I do not know, based on the help pages.', WAIVE = 'You can ask us to waive one late fee every 12 months.';

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    if (!phone && s > 2) F = Object.assign({}, F, { far: [-190, -112] });   // farther out, so the drawing stays in the middle
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, list = s === 3, gate = s > 1;
    var O = { app: g('app', 'app'), cust: g('person', 'cust'), llm: g('model', 'llm'), far: g(list ? 'form' : 'docs', 'far') };
    if (s) O.mid = g(gate ? 'gate' : 'form', 'mid');
    var N = { app: 'Bill app', cust: 'Olivia', llm: 'Model', mid: MID[s], far: FAR[s] };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('ca', 'cust', 'app') + link('al', 'app', 'llm') + (s ? link('am', 'app', 'mid') + link('mf', 'mid', 'far') : link('af', 'app', 'far', { prefer: phone ? 'V' : 'U' }));
    var shut = (s === 2 || s === 3) && at(2), rows = [{ label: '#0' }, { label: '#1' }, { label: '#2' }, { label: '#3' }];
    var ents = (list ? D.Form({ x: O.far.x, y: O.far.y, rows: rows, highlight: hi.far }) : D.Docs({ x: O.far.x, y: O.far.y, count: 8, highlight: hi.far })) +
      (!s ? '' : gate ? D.Gate({ x: O.mid.x, y: O.mid.y, state: shut ? 'closed' : 'open', highlight: hi.mid }) :
        D.Form({ x: O.mid.x, y: O.mid.y, rows: at(1) ? [{ label: 'rules' }, { label: '#1' }, { label: '#2' }, { label: 'ask' }] : [{}, {}, {}, { short: true }], highlight: hi.mid })) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 0 && at(1) ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.cust });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], wide = function (t) { return D.measure(t) * 11.5 * .9 / 10.5 + 16; };
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    var note = function (k, text, tone, from) {
      var up = phone && s === 1 && k === 'mid', x = O[k].x + (up ? 16 : 0), y = up ? O.mid.y - 24 : k === 'far' ? O.far.y - (list ? 20 : 38) : G.under(O[k]) + 23;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.min(x, F.right - wide(text) / 2), y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'Can I get my late fee back?', 'ask', 0);
      if (at(1)) over += say(F.bot, 'No. Read the page "Refunds & Credits".', 'bad', 1);
      if (at(2)) over += note('far', 'no such page', 'danger', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('af', 'l', 'msg');
    }
    if (s === 1) {
      over += say(F.ask, 'Can I get my late fee back?', 'ask', -1) + note('far', '4 chunks', 'sand', 0);
      if (at(1)) over += note('mid', phone ? 'with ids' : 'an id for each chunk', 'violet', 1);
      if (at(2)) over += say(F.bot, WAIVE + ' [late-fees.md#2]', 'good', 2);
      if (now(0)) go('mf', 'c', 'heavy', { back: true });
      if (now(1)) go('am', 'p', 'msg', { back: true });
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += say(F.ask, 'Which train goes to the concert hall?', 'ask', 0);
      if (at(1)) over += note('far', 'best score: 0.45', 'sand', 1);
      if (at(2)) over += note('mid', 'below 0.5: refuse', 'danger', 2) + say(F.bot, REFUSE, 'bot', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) go('mf', 'c', 'heavy', { back: true });
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += say(F.ask, 'Can I get my late fee back?', 'ask', -1) + note('llm', 'a reply with ids', 'sand', 0);
      if (at(2)) over += note('mid', 'unknown id: stop', 'danger', 2) + say(F.low || F.bot, REFUSE, 'bot', 2);
      if (now(0)) go('al', 'a', 'back', { back: true });
      if (now(1)) { go('am', 'i', 'msg'); go('mf', 'i2', 'msg', { delay: 1000 }); }
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 4) {
      over += say(F.ask, 'Can I get my late fee back?', 'ask', -1) + note('llm', 'answer + quote', 'violet', 0);
      if (at(1)) over += note('far', 'the words are there', 'mint', 1);
      if (at(2)) over += say(F.low || F.bot, WAIVE, 'good', 2);
      if (now(0)) go('al', 'a', 'back', { back: true });
      if (now(1)) { go('am', 'w', 'msg'); go('mf', 'w2', 'msg', { delay: 1000 }); }
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Olivia asks her bill app for a late fee back. The bot says no and names a page that is not in the help pages.', 'The chunks of the help pages go into the prompt, each with an id, and the answer ends with one of these ids.',
        'Olivia asks for a train. The best chunk is too far from the question, so gate 1 is closed and the bot refuses.', 'Gate 2 compares the ids of the reply with the list of ids that the code sent. An unknown id stops the reply.',
        'The model gives an answer, an id and a quote. The code finds the words of the quote in the chunk, and Olivia gets the answer.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d4', title: 'Citations and grounding', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['ids or words', '#efb041', 1], ['chunks', '#e8834d', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 12.711, "beats": [{"t": 0.5, "d": 2.999, "text": "Olivia asks her bill app if she can get a late fee back."}, {"t": 4.249, "d": 2.616, "text": "The bot says no, and it names a help page."}, {"t": 7.614, "d": 3.797, "text": "No help page has this name, so she cannot check the answer."}], "rule": ["warn", "The trap", "A made-up source sounds as sure as a real one."]}, {"dur": 13.996, "beats": [{"t": 0.5, "d": 3.239, "text": "The search brings short pieces of the help pages, called chunks."}, {"t": 4.489, "d": 3.624, "text": "Your code puts an id in front of each chunk in the prompt."}, {"t": 8.863, "d": 3.833, "text": "Now the bot ends its answer with an id that Olivia can look up."}], "rule": ["tip", "Tip", "Show one example of an id in the rules. Then almost each sentence gets one."]}, {"dur": 13.315, "beats": [{"t": 0.5, "d": 3.008, "text": "Olivia asks which train goes to the concert hall."}, {"t": 4.258, "d": 4.094, "text": "The search brings four chunks about bills, and none is near her question."}, {"t": 9.102, "d": 2.913, "text": "So gate 1 refuses, and the model does not run."}], "rule": ["next", "Rule", "Search always returns something. Refuse in code when the best match is too weak."]}, {"dur": 14.358, "beats": [{"t": 0.5, "d": 3.977, "text": "When the model does run, your code takes each id out of the reply."}, {"t": 5.227, "d": 2.963, "text": "It looks for the id in the list of ids that it sent."}, {"t": 8.94, "d": 4.117, "text": "An unknown id stops at gate 2, and Olivia gets the refusal."}], "rule": ["insight", "Key idea", "A valid id proves only that the chunk exists."]}, {"dur": 11.734, "beats": [{"t": 0.5, "d": 3.497, "text": "The model now also copies the exact words of its source."}, {"t": 4.747, "d": 2.352, "text": "Your code looks for these words in the chunk."}, {"t": 7.849, "d": 2.585, "text": "Then Olivia can read the answer next to its source."}], "rule": ["warn", "Still open", "Code can check the words. A person or a second model must compare them with the claim."]}]} };
  window.LESSON_STAGE = keep;
})();
