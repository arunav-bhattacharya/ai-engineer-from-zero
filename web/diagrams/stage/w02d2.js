/* w02d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d2 · Next-token prediction and temperature: the stage is the map of the page. Six steps, with the names and the order of the
   six parts (content/w02d2.tour.json). Emma -(U)-> Chat app -(U)-> Model -(V)-> the chances of the next word (an Odds chart).
   The app has one more place on its V line (the code, or the saved line), and the model has one on its U line (other people; on the phone they use the place of the app). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // odds: the centre of the chart. ask, bot: bubbles, [left edge, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-255, -192, 492, 352], cust: [-210, -70], app: [-98, -14], llm: [14, 42], odds: [140, -21], other: [126, 98], side: [-210, 42], host: [154, -21],
      left: -236, right: 212, ask: [-228, -140, 200, 'bl'], bot: [-102, -84, 160, 'bl'], name: [158, 48] },
    phone: { viewBox: [-180, -206, 360, 400], cust: [-112, -105], app: [-14, -56], llm: [98, 0], odds: [-56, 77], other: [98, -112], side: [98, -112], host: [-14, 56],
      left: -164, right: 164, ask: [-130, -175, 200, 'bl'], bot: [-18, -123, 150, 'bl'], name: [30, 137] }
  };
  var STEPS = ['Same question, another line', 'One token at a time', 'How sure was the model?', 'Temperature changes the chances', 'Zero is not a promise', 'Which models take it']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var HOT = [[['ca'], ['al', 'lo'], ['al', 'ca']], [['al', 'lo'], ['al', 'lo'], ['al', 'ca']], [['ca', 'al'], ['lo'], ['al', 'as']], [['lo'], ['lo'], ['lo']], [['ca', 'al'], ['ol'], ['lo']], [['ca', 'al'], ['ah'], ['as']]];
  var HI = [[['cust'], ['odds'], ['app']], [['odds'], ['odds'], ['app']], [['cust'], ['odds'], ['side']], [['odds'], ['odds'], ['odds']], [['cust'], ['other'], ['odds']], [['llm'], ['host'], ['side']]];
  // the chances of the videos (measured), for each step and beat; the bars of step 4 are Start, Fresh and Today at 0.2, 1 and 1.5
  // Each list has three bars, so the chart keeps its size; before the model answers, the chart is empty.
  var W3 = ['Start', 'Fresh', 'Today'], NIL = [{ label: '', p: 0, t: '' }, { label: '', p: 0, t: '' }, { label: '', p: 0, t: '' }];
  var B = function (names, ps, tags) { return NIL.map(function (z, i) { return names[i] ? { label: names[i], p: ps[i], t: tags ? tags[i] : '' } : z; }); };
  var FIRST = B(W3, [.374, .2, .138], ['37%', '20%', '14%']), START = B(['your', 'Your', 'with'], [.907, .058, .024], ['91%', '6%', '2%']), FRESH = B(['tomato', 'Tomato', 'roasted'], [.461, .407, .008], ['46%', '41%', '0.8%']);
  var CITY = B(['Sy', 'Can'], [.47, .25], ['47%', '25%']), TIE = B(['like', 'and'], [.36, .36], ['36%', '36%']);
  var BARS = [[NIL, FIRST, FIRST], [START, FRESH, FRESH], [NIL, CITY, CITY], [B(W3, [.96, .04, .01]), B(W3, [.374, .2, .138]), B(W3, [.18, .12, .094])], [NIL, NIL, TIE], []];
  var PICK = [[null, null, 1], [0, 0, 2], [null, 0, 0], [null, null, null], [null, null, 1], []];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, bars = BARS[s][b], O = { cust: g('person', 'cust'), app: g('app', 'app'), llm: g('model', 'llm') };
    var c = F.odds, odds = bars && G.odds(c[0], c[1], bars.length, 3);
    if (s === 4 && at(1)) O.other = g('docs', 'other');
    if (s === 2 && at(2)) O.side = g('person', 'side'); if (s === 5 && at(2)) O.side = g('form', 'side');
    if (s === 5) O.host = g('globe', 'host');
    var N = { cust: 'Emma', app: 'Chat app', llm: s === 5 ? 'Local model' : s === 4 && at(1) ? 'Large server' : 'Model', other: 'Other people', side: s === 2 ? 'A person' : 'Saved line', host: 'Hosted models' };
    var link = function (id, a, z, heads) { return a && z ? D.Connect(a, z, { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed', prefer: id === 'ah' ? 'V' : undefined }).svg : ''; };
    var links = link('ca', O.cust, O.app) + link('al', O.app, O.llm) + link('lo', O.llm, odds, 'end') + (phone ? '' : link('ah', O.app, O.host)) + link('ol', O.other, phone ? O.app : O.llm, 'end') + link('as', O.app, O.side, s === 5 ? 'both' : 'end');
    var ents = (bars ? D.Odds({ x: c[0], y: c[1], gap: 3, bars: bars, pct: s !== 3, pick: PICK[s][b], max: s === 3 ? 100 : 78, highlight: hi.odds, enter: false }) : '') +
      (O.host ? D.Globe({ x: O.host.x, y: O.host.y, highlight: hi.host }) : '') +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'long', hair: '#B08A5A', shirt: '#7F9158', skin: 'light', face: 'right', highlight: hi.cust }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      (!O.side ? '' : s === 2 ? D.Person({ x: O.side.x, y: O.side.y, role: 'agent', face: 'right', highlight: hi.side, enter: true }) : D.Form({ x: O.side.x, y: O.side.y, rows: [{ label: 'soup', mark: 'ok' }], highlight: hi.side, enter: true })) +
      (O.other ? D.Docs({ x: O.other.x, y: O.other.y, count: 40, highlight: hi.other, enter: now(1) }) : '');
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('') +
      (bars ? P({ x: F.name[0], y: F.name[1], text: 'Next word', tone: hi.odds ? 'mint' : 'plain' }) : '');
    var pk = '', anims = [], half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var say = function (where, text, tone, k) { return S({ x: where[0] + (Math.min(where[2], D.measure(text) * 1.04 * 11.5 * .9 / 10.5) + 26) / 2, y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // under the name of its object; the note of the chart stands under the name of the chart
    var note = function (k, text, tone, from) { var x = k === 'odds' ? F.name[0] : O[k].x, y = k === 'odds' ? F.name[1] : G.under(O[k]); return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + half(text), Math.min(x, F.right - half(text))), y: y + 23, text: text, tone: tone }) + '</g>'; };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say(F.ask, 'One line about my tomato soup?', 'ask', 0);
      if (at(2)) over += say(F.bot, 'Fresh roasted ...', 'bot', 2);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'q', 'req'); go('lo', 'p', 'mine', { delay: 1000 }); }
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += say(F.bot, now(0) ? 'Start ...' : now(1) ? 'Fresh ...' : 'Fresh roasted ...', 'bot', b);
      if (at(2)) over += note(phone ? 'odds' : 'app', '19 lines in 20 tries', 'violet', 2);
      if (b < 2) { go('al', 'q', 'req'); go('lo', 'p', 'mine', { delay: 1000 }); } else { go('al', 'a', 'back', { back: true }); go('ca', 'a2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += say(F.ask, 'The capital of Australia?', 'ask', 0) + say(F.bot, 'Sydney', 'bad', 0);
      if (at(1)) over += note('odds', 'Can = Canberra', 'violet', 1);
      if (at(2) && !phone) over += note('side', 'checks it', 'mint', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); go('al', 'a', 'back', { back: true, delay: 2000 }); }
      if (now(1)) go('lo', 'p', 'mine');
      if (now(2)) { go('al', 'a', 'back', { back: true }); go('as', 'a2', 'back', { delay: 1000 }); }
    }
    if (s === 3) {
      over += note('llm', ['temperature 0.2', 'temperature 1', 'temperature 1.5'][b], 'sand', b) + note('odds', ['Start: 96 of 100', 'Start: 40 of 100', 'Start: 18 of 100'][b], 'violet', b);
      go('lo', 'p', 'mine');
    }
    if (s === 4) {
      over += say(F.ask, 'The same text again, please.', 'ask', 0) ; if (!phone || now(0)) over += note(phone ? 'llm' : 'app', 'temperature 0', 'sand', 0);
      if (at(1)) over += note('llm', 'one group', 'violet', 1);
      if (at(2)) over += note('odds', 'nearly equal', 'danger', 2);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) go('ol', 'o', 'heavy');
      if (now(2)) go('lo', 'p', 'mine');
    }
    if (s === 5) {
      over += note('llm', 'takes it', 'mint', 0);
      if (at(1)) over += note('host', 'an error, or ignored', 'danger', 1);
      if (now(0)) { go('ca', 'q', 'req'); go('al', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('as', 'w', 'write'); go('as', 'r', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Emma asks for one line about her soup. The model gives chances: Start 37 percent, Fresh 20, Today 14, Warm 6.5. The app picks Fresh.',
        'After Start, the word your has 91 percent. After Fresh, the word tomato has 46 percent. So each pick changes the rest of the line.',
        'The app says Sydney. The first piece had 47 percent, and the start of Canberra had 25, so a person checks the answer.',
        'Start comes 96 times in 100 at temperature 0.2, 40 times at 1, and 18 times at 1.5.',
        'At temperature zero, the questions of other people on the same server move the numbers, and one of two equal words wins.',
        'The local model takes the temperature. Hosted models give an error or ignore it. Emma saves the line that she likes.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d2', title: 'Next-token prediction and temperature', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['chances', '#b79ce6'], ['answer', '#9fd28f'], ['other questions', '#e8834d', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.851, "beats": [{"t": 0.5, "d": 4.002, "text": "Emma asks her chat app two times for one line about her tomato soup."}, {"t": 5.252, "d": 4.63, "text": "The model gives each word a chance to come first, and Start gets 37%."}, {"t": 10.632, "d": 3.918, "text": "The app picks one word by chance, so the second line starts with Fresh."}], "rule": ["insight", "Key idea", "The model gives chances, and the app picks one token by chance."]}, {"dur": 17.849, "beats": [{"t": 0.5, "d": 5.699, "text": "After Start, the model reads the text again, and now your gets 91%."}, {"t": 6.949, "d": 4.14, "text": "But after Fresh, the word tomato is in front, with 46%."}, {"t": 11.838, "d": 4.711, "text": "So each pick changes the rest, and 20 tries gave 19 different lines."}], "rule": ["tip", "Tip", "The loop ends at an end token, a stop sequence or the token cap that you set."]}, {"dur": 16.558, "beats": [{"t": 0.5, "d": 4.6, "text": "Emma also asks for the capital of Australia, and the app says Sydney."}, {"t": 5.85, "d": 5.08, "text": "The first piece had only 47%, and the right city, Canberra, had 25%."}, {"t": 11.68, "d": 3.578, "text": "Code can read these numbers, and send an unsure answer to a person."}], "rule": ["warn", "Watch out", "This number is the confidence of the model. It does not measure accuracy."]}, {"dur": 16.919, "beats": [{"t": 0.5, "d": 5.051, "text": "At a low temperature, Start wins nearly each time: 96 of 100 tries."}, {"t": 6.301, "d": 3.458, "text": "At temperature 1, the chances stay as the model gave them."}, {"t": 10.51, "d": 5.109, "text": "At a high temperature, the other words win more often, and Start wins 18 times."}], "rule": ["tip", "Rule", "Change the temperature or top-p, and never the two together."]}, {"dur": 17.892, "beats": [{"t": 0.5, "d": 4.379, "text": "Emma wants the same text two times, so she sets the temperature to zero."}, {"t": 5.629, "d": 4.763, "text": "But a large server puts her question into one group with the questions of other people."}, {"t": 11.142, "d": 5.45, "text": "This moves the numbers a little, and of two equal words, the other one wins."}], "rule": ["warn", "The trap", "Zero makes the output more stable, never fixed."]}, {"dur": 14.398, "beats": [{"t": 0.5, "d": 2.838, "text": "The model on her own computer takes the temperature from Emma."}, {"t": 4.088, "d": 4.519, "text": "But the newest Claude models refuse it, and the newest Gemini models ignore it."}, {"t": 9.358, "d": 3.741, "text": "So Emma saves the line that she likes, and she uses it again."}], "rule": ["next", "Rule", "Send a dial only to a model that accepts it. Store each answer that you need two times."]}]} };
  window.LESSON_STAGE = keep;
})();
