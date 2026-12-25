/* w10d1 · Tracing: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w10d1.tour.json).
   The bot is the hub with four arms of 10 cells (9 on a phone): Tom, the developer, the chat model, the fee pages and the trace.
   The place of the fee pages holds the gauge in steps 6 and 7. The trace is the server log in step 1. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the right (wide) or left (phone) end of the bubble of Tom, and its middle line. bot: the middle of the bubble of the bot. half: half of the frame.
  var FORM = {
    wide: { viewBox: [-266, -176, 492, 346], mid: -20, half: 240, app: [-20, 0], tom: [120, -70], llm: [120, 70], src: [-160, -70], led: [-160, 70], ask: [130, -130, 190, 'br'], bot: [4, -66, 150, 'bl'] },
    phone: { viewBox: [-180, -178, 360, 356], mid: 0, half: 174, app: [0, 4], tom: [-126, -59], llm: [126, 67], src: [126, -59], led: [-126, 67], ask: [-140, -132, 170, 'bl'], bot: [6, -66, 118, 'bl'] }
  };
  var STEPS = ['Wrong, but it says OK', 'A trace is a tree', 'One mark for each step', 'Find the first wrong step', 'Cover the text first', 'Count first, then read', 'When a trace helps']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ta', 'as', 'am'], [], ['al']], [['al'], ['am', 'as'], ['al']], [['al'], ['al'], ['al']], [['am'], ['as'], ['as', 'am']], [[], ['al'], ['al']], [['as'], ['as'], ['al']], [['al'], ['al'], ['as']]];
  var HI = [[['app'], ['tom'], ['led']], [['led'], ['llm', 'src'], ['led']], [['app'], ['led'], ['led']], [['llm'], ['src'], ['src']], [['app'], ['led'], ['led']], [['src'], ['src'], ['led']], [['led'], ['led'], ['src']]];
  var ROWS = [[0, 0, 1], [0, 3, 4], [2, 4, 4], [4, 4, 4], [0, 3, 3], [12, 12, 12], [4, 12, 12]];   // the lines in the log or the trace
  var LABEL = ['The bot of a bill company tells a customer 25 dollars, the new rules say 30. Tom, a developer, gets a ticket, and his server log says 200 OK.',
    'For one question, the bot calls the chat model, searches the fee pages and calls the model again. Each step writes one line into the trace.',
    'The bot writes a line for each marked function. The names are shared, and the trace id stands next to each answer.',
    'Tom opens the trace of the ticket. The first model call is right. The search found the old page, and this is the first wrong step. With the new page, the bot says 30 dollars.',
    'A customer types a card number. Two lines of the trace hold it, and then the number is covered.',
    'A gauge counts the good answers of each day. On day 8 they fall, and then you read the traces of that day.',
    'A wrong or slow answer: open its trace. A changed number: open some traces. The count of good answers: use the tests.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); }, kind = s >= 5 ? 'gauge' : 'shelf';
    var O = { app: g('app', 'app'), tom: g('person', 'tom'), llm: g('model', 'llm'), src: g(kind, 'src'), led: g('ledger', 'led') };
    var N = { app: 'Bot', tom: 'Tom', llm: 'Chat model', src: { shelf: 'Fee pages', gauge: s === 6 ? 'Tests' : 'Good answers' }[kind], led: s === 0 ? 'Server log' : s === 5 || s === 6 && b >= 1 ? 'All traces' : 'Trace' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ta', 'tom', 'app', 'both') + link('am', 'app', 'llm', 'both') + link('as', 'app', 'src', s >= 5 ? 'end' : 'both') + link('al', 'app', 'led', 'end');
    var src = { x: O.src.x, y: O.src.y, highlight: hi.src, enter: now(0) && s === 5 }, lost = s === 0 || s === 3 && b === 1;
    var ents = (kind === 'gauge' ? D.Gauge(Object.assign(src, { value: s === 5 && at(1) ? .9 : .3 })) : D.Shelf(src)) +
      D.Person({ x: O.tom.x, y: O.tom.y, role: 'customer', cut: 'short', hair: '#6B4A35', shirt: '#5E9698', legs: '#3F4B66', skin: 'light', face: phone ? 'right' : 'left', highlight: hi.tom }) +
      D.App({ x: O.app.x, y: O.app.y, mat: lost ? 'orange' : 'blue', highlight: hi.app }) +
      D.Ledger({ x: O.led.x, y: O.led.y, rows: ROWS[s][b], highlight: hi.led }) + D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var wide = function (t, fs) { return D.measure(t) * fs * .9 / 10.5; };
    // the bubble of Tom keeps the end with the tail at his head
    var ask = function (text, k) { var w = Math.min(F.ask[2], wide(text, 11)) + 26; return S({ x: F.ask[0] + (phone ? w / 2 : -w / 2), y: F.ask[1], text: text, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    var bot = function (text, tone, k) { return S({ x: F.bot[0], y: F.bot[1], text: text, tone: tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and over the object at the place of the fee pages. It ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (wide(text, 11.5) + 16) / 2, x = Math.max(F.mid - F.half + w, Math.min(F.mid + F.half - w, O[k].x));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: k === 'src' ? O.src.y - 38 : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, delay, back) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, { duration: 1000, delay: delay || 0, back: !!back }]); };
    if (s === 0) {
      over += bot('The late fee is $25.', 'bad', 0);
      if (at(1)) over += ask('Ticket 214: a wrong late fee', 1) + note('tom', 'new rules: $30', 'sand', 1);
      if (at(2)) over += note('led', '200 OK', 'danger', 2);
      if (now(0)) { go('as', 'd', 'msg', 0, true); go('am', 'm', 'msg', 1000); }
      if (now(2)) go('al', 'l', 'mine');
    }
    if (s === 1) {
      over += ask('What are the steps?', 9);
      over += now(2) ? note('led', '4 lines, all OK', 'mint', 2) : note('led', 'one question', 'violet', 0);
      if (at(1)) over += note('llm', '2.3 s and 0.5 s', 'sand', 1) + note('src', '0.02 s', 'sand', 1);
      if (now(0)) go('al', 'l', 'mine');
      if (now(1)) { go('am', 'm', 'msg'); go('as', 'd', 'msg', 1000); go('am', 'm2', 'msg', 2000); }
      if (now(2)) [0, 1, 2, 3].forEach(function (i) { go('al', 'l' + i, 'mine', i * 450); });
    }
    if (s === 2) {
      over += ask('How do I write a trace?', 9) + note('app', 'a mark on each function', 'violet', 0);
      if (now(1)) over += note('led', 'shared names', 'mint', 1);
      if (at(2)) over += note('led', 'id: cb2f…', 'mint', 2);
      go('al', 'l', 'mine'); if (now(0)) go('al', 'l2', 'mine', 600);
    }
    if (s === 3) {
      over += ask('Ticket 214: a wrong late fee', 9) + note('llm', '1: right', 'mint', 0);
      if (now(1)) over += note('src', '2: last year, $25', 'danger', 1);
      if (at(2)) over += note('src', '2: the new page', 'mint', 2) + bot('The late fee is $30.', 'good', 2);
      if (now(0)) go('am', 'm', 'msg');
      if (now(1)) go('as', 'd', 'poison', 0, true);
      if (now(2)) { go('as', 'd', 'msg', 0, true); go('am', 'm', 'msg', 1000); }
    }
    if (s === 4) {
      over += ask('Which text can I save?', 9) + note('app', 'card 4111 1111 …', 'danger', 0);
      if (now(1)) over += note('led', 'the card, in 2 lines', 'danger', 1);
      if (at(2)) over += note('led', 'number covered', 'mint', 2);
      if (now(1)) { go('al', 'l', 'poison'); go('al', 'l2', 'poison', 600); }
      if (now(2)) go('al', 'l', 'mine');
    }
    if (s === 5) {
      over += now(0) ? note('src', 'one number a day', 'violet', 0) : note('src', 'day 8: they fall', 'danger', 1);
      if (at(2)) over += note('led', 'read from day 8', 'mint', 2);
      if (now(0)) { go('as', 'g', 'mine'); go('as', 'g2', 'mine', 600); }
      if (now(1)) go('as', 'g', 'poison');
    }
    if (s === 6) {
      over += ask(['One answer is wrong.', 'A number changed.', 'How many are good?'][b], b);
      over += now(0) ? note('led', 'open this one', 'mint', 0) : note('led', 'open some', at(2) ? 'plain' : 'mint', 1);
      if (at(2)) over += note('src', 'many questions', 'mint', 2);
      if (now(0)) go('al', 'l', 'mine');
      if (now(1)) { go('al', 'l', 'mine'); go('al', 'l2', 'mine', 600); }
      if (now(2)) go('as', 'g', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] };
  }
  window.LESSON_STAGE = { id: 'w10d1', title: 'Tracing', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['page or text', '#efb041', 1], ['line of the trace', '#b79ce6'], ['wrong or private', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
