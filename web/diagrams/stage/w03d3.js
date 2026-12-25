/* w03d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d3 · Streaming: the stage is the map of the page. Eight steps, with the names and the order of the eight parts (content/w03d3.tour.json).
   The server is the hub: the browser (left), the model (up right), the saved chats or the log (down right). From step 5 on, the proxy stands
   between the server and the browser. Step 3 is a flat sequence. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: a free place for a bubble, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-246, -178, 492, 360], srv: [20, -20], llm: [160, -90], log: [160, 50], prx: [-70, 25], web: [-160, 70], web0: [-110, 45], dev: [-120, -90],
      ask: [-116, -40, 190, 'bl'], seq: { x: 0, y: -168, w: 472, row: 66 } },
    phone: { viewBox: [-180, -198, 360, 384], srv: [34, -35], llm: [130, -83], log: [130, 13], prx: [-40, 2], web: [-130, 47], web0: [-90, 27], dev: [-90, -97],
      ask: [-76, -46, 130, 'bl'], seq: { x: 0, y: -184, w: 350, row: 64 } }
  };
  var STEPS = ['The empty screen', 'The first words at once', 'Events on one open line', 'Turn the stream on', 'Find the program that waits', 'The line drops', 'Check the end mark', 'When to use a stream']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 4, 3, 3, 3, 3, 3];
  // links: sm = the server and the model, sp = the server and the proxy, pw = the proxy and the browser, sw = the server and the browser, sl = the server and the store, ds = the terminal and the server
  var HOT = [[['sw', 'sm'], ['sm'], []], [['sm', 'sw'], ['sw'], ['sm']], [], [['sw'], ['sm', 'sw'], ['ds']], [['sp'], ['sp', 'pw'], ['sp', 'pw']], [['sm'], ['sp', 'pw'], ['sl']], [['sl'], ['sp', 'pw'], ['sm', 'sl']], [['sp', 'pw'], ['ds'], ['sl']]];
  var HI = [[['web'], ['llm'], ['srv']], [['srv'], ['web'], ['llm']], [], [['srv'], ['srv'], ['dev']], [['prx'], ['prx'], ['prx', 'web']], [['llm'], ['web'], ['log']], [['srv'], ['web'], ['log']], [['web'], ['dev'], ['log']]];

  // Step 3 is about the order of the events: a sequence (flat, no floor)
  function events(b, F) {
    var Q = { x: F.seq.x, y: F.seq.y, w: F.seq.w, row: F.seq.row, idp: 'eq', upto: [0, 2, 3, 4][b], hot: [0, 1, 3, 4][b], hiActors: [b === 1 ? 'web' : 'srv'],
      actors: [{ id: 'web', name: 'Browser', mat: 'orange' }, { id: 'srv', name: 'Server', mat: 'blue' }, { id: 'llm', name: 'Model', mat: 'purple' }],
      msgs: [{ from: 'llm', to: 'srv', text: 'a message starts' }, { from: 'llm', to: 'srv', text: 'text, 300 times' }, { from: 'srv', to: 'web', text: 'each piece at once' },
        { from: 'llm', to: 'srv', text: 'why it stopped' }, { from: 'llm', to: 'srv', text: 'the end mark', tone: 'mint' }] };
    var pk = '', anims = [], go = function (k, id, d) { pk += K({ id: id, kind: 'back' }); anims.push(['eq' + k, id, { duration: 1000, delay: d || 0 }]); };
    if (b === 1) for (var i = 0; i < 3; i++) { go(1, 'p' + i, i * 600); go(2, 'q' + i, 1000 + i * 600); }
    else go([0, 0, 3, 4][b], 'e');
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: '', anims: anims,
      label: 'A sequence diagram. The model sends events to the server on one open line. First, a message starts. Then about 300 events bring the text, and the server gives each piece to the browser. Then one event says why the model stopped, and the last event is the end mark.' };
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide']; if (s === 2) return events(b, F);
    var hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, p) { return G[kind](p[0] - (s < 2 ? phone ? 28 : 30 : s === 3 ? phone ? 12 : 15 : 0), p[1]); }, prx = s > 3, log = s > 4, dev = s === 3 || s === 7;
    var O = { srv: g('server', F.srv), llm: g('model', F.llm), web: g('app', prx ? F.web : F.web0) };
    if (prx) O.prx = g('gate', F.prx); if (log) O.log = g('ledger', F.log); if (dev) O.dev = g('app', F.dev);
    var N = { srv: 'Server', llm: 'Model', web: 'Browser', prx: 'Proxy', log: s === 7 ? 'Log' : 'Saved chats', dev: s === 7 ? 'Order program' : 'Terminal' };
    var cut = s === 5 || s === 6 && b < 2, open = s !== 4 || at(2), done = s === 6 && at(2);
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads, variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('sm', 'srv', 'llm', 'both') + (prx ? link('sp', 'srv', 'prx', 'both') + link('pw', 'prx', 'web', 'both') : link('sw', 'srv', 'web', 'both')) + link('sl', 'srv', 'log', 'end') + link('ds', 'dev', 'srv', 'both');
    var ents = D.Model({ x: O.llm.x, y: O.llm.y, mat: cut ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) + (dev ? D.App({ x: O.dev.x, y: O.dev.y, mat: 'green', highlight: hi.dev }) : '') +
      D.Server({ x: O.srv.x, y: O.srv.y, highlight: hi.srv }) + (prx ? D.Gate({ x: O.prx.x, y: O.prx.y, state: open ? 'open' : 'closed', highlight: hi.prx }) : '') +
      (log ? D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 5 && at(2) || done || s === 7 && at(2) ? 6 : 4, fresh: s === 5 && at(2) || done || s === 7 && at(2), highlight: hi.log }) : '') +
      D.App({ x: O.web.x, y: O.web.y, mat: 'orange', highlight: hi.web });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 174 : 240;
    var say = function (where, text, tone, k) { return S({ x: where[0], y: where[1], text: text, tone: tone, tail: where[3], max: where[2], hold: phone, enter: now(k) }); };
    // a note stands under the name of its object, and it ends before the edge of the frame
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, o = O[k];
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(w - edge, Math.min(edge - w, o.x)), y: G.under(o) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var trickle = function (id, n, d, back) { for (var i = 0; i < n; i++) go(id, id + i, 'back', { back: back, duration: 900, delay: (d || 0) + i * 450 }); };
    if (s === 0) {
      over += now(0) ? note('web', 'one question', 'sand', 0) : note('llm', '50 tokens a second', 'sand', 1);
      if (at(2)) over += note('srv', 'keeps the words', 'violet', 2) + note('web', '6 s: nothing', 'danger', 2);
      if (now(0)) { go('sw', 'q', 'req', { back: true }); go('sm', 'q2', 'req', { delay: 1000 }); }
      if (now(1)) trickle('sm', 4, 0, true);
    }
    if (s === 1) {
      over += note('srv', 'lets them go', 'violet', 0);
      if (at(1)) over += note('web', 'after 0.14 s', 'mint', 1);
      if (at(2)) over += note('llm', 'still 6 s', 'sand', 2);
      if (now(0)) { trickle('sm', 4, 0, true); trickle('sw', 4, 700); }
      if (now(1)) trickle('sw', 3);
      if (now(2)) trickle('sm', 3, 0, true);
    }
    if (s === 3) {
      over += note('srv', at(1) ? 'read, then write' : 'one change', 'violet', at(1) ? 1 : 0);
      if (at(2)) over += note('dev', 'piece after piece', 'mint', 2);
      if (now(1)) { trickle('sm', 3, 0, true); trickle('sw', 3, 700); }
      if (now(2)) trickle('ds', 4, 0, true);
    }
    if (s === 4) {
      if (now(1)) over += note('prx', 'fills a buffer', 'danger', 1) + note('web', 'after 3.3 s', 'sand', 1);
      if (now(0)) over += note('prx', 'nginx', 'violet', 0);
      if (at(2)) over += note('prx', 'buffer off', 'mint', 2) + note('web', 'after 0.1 s', 'mint', 2);
      if (now(1)) { trickle('sp', 5); go('pw', 'big', 'back', { delay: 2600 }); }
      if (now(2)) { trickle('sp', 4); trickle('pw', 4, 700); }
    }
    if (s === 5) {
      over += note('llm', 'the line breaks', 'danger', 0);
      if (at(1)) over += note('web', 'looks complete', 'sand', 1);
      if (at(2)) over += note('log', 'half an answer', 'danger', 2);
      if (now(0)) { trickle('sm', 2, 0, true); go('sm', 'x', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('sl', 'w', 'poison');
    }
    if (s === 6) {
      if (b < 2) over += note('srv', 'no end mark', 'danger', 0);
      if (now(1)) over += note('web', 'not complete', 'violet', 1);
      if (at(2)) over += note('srv', phone ? 'end mark: yes' : 'the end mark came', 'mint', 2) + note('log', 'the full answer', 'mint', 2);
      if (now(1)) { go('sp', 'm', 'back'); go('pw', 'm2', 'back', { delay: 1000 }); }
      if (now(2)) { go('sm', 'q', 'req'); trickle('sm', 3, 1000, true); go('sl', 'w', 'back', { delay: 2600 }); }
    }
    if (s === 7) {
      over += note('web', 'a stream', 'mint', 0);
      if (at(1)) over += note('dev', 'one full JSON', 'violet', 1);
      if (at(2)) over += note('log', 'first and last', 'sand', 2);
      if (now(0)) { trickle('sp', 3); trickle('pw', 3, 700); }
      if (now(1)) go('ds', 'j', 'msg', { back: true });
      if (now(2)) go('sl', 'w', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['The browser asks the server, and the server asks the model. The server keeps the words, so the screen stays empty for six seconds.', 'The server lets each word go, and the browser shows the first one after less than half a second.', '',
        'The server reads each piece from the model and writes it out at once. A terminal shows piece after piece.', 'A proxy between the server and the browser fills a buffer. With the buffer off, the pieces go through at once.',
        'The line to the model breaks. The browser shows an answer that looks complete, and half an answer is saved.', 'The server looks for the end mark, tells the browser that the answer is not complete, asks again, and saves the full answer.', 'The browser gets a stream, an order program gets one full JSON, and the log gets two times for each call.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d3', title: 'Streaming', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['piece of the answer', '#9fd28f'], ['a break', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.825, "beats": [{"t": 0.5, "d": 4.45, "text": "A question goes from the browser to the server, and then to the model."}, {"t": 5.7, "d": 3.665, "text": "The model gives its words to the server, one after another."}, {"t": 10.115, "d": 3.411, "text": "The server keeps all of them, so the browser has nothing to show."}], "rule": ["warn", "The trap", "A fast model does not help when your own code waits."]}, {"dur": 12.592, "beats": [{"t": 0.5, "d": 3.17, "text": "Now the server lets each word go to the browser."}, {"t": 4.42, "d": 3.099, "text": "The customer reads the first line while the model still writes."}, {"t": 8.268, "d": 3.023, "text": "The last word is not faster, only the first one."}], "rule": ["insight", "Key idea", "A stream makes only the wait for the first word shorter."]}, {"dur": 15.468, "beats": [{"t": 0.5, "d": 3.563, "text": "First comes an event with no text: a new message opens."}, {"t": 4.813, "d": 3.559, "text": "Hundreds of small events follow, and each one brings some letters."}, {"t": 9.121, "d": 2.177, "text": "An event with the reason comes near the end."}, {"t": 12.049, "d": 2.12, "text": "After the end mark, the line closes."}], "rule": ["tip", "Tip", "Ignore an event type that your code does not know. New ones can come."]}, {"dur": 14.698, "beats": [{"t": 0.5, "d": 4.089, "text": "Daniel changes one place: the server between the model and the browser."}, {"t": 5.339, "d": 3.6, "text": "It reads a piece from the model, and writes it out before the next one."}, {"t": 9.689, "d": 3.709, "text": "His terminal talks directly to the server, and it shows piece after piece."}], "rule": ["tip", "Tip", "Test the server with curl first, and then the browser."]}, {"dur": 13.628, "beats": [{"t": 0.5, "d": 3.691, "text": "On the way to the browser stands one more program, the proxy."}, {"t": 4.941, "d": 3.099, "text": "It fills a buffer first, so the browser gets large blocks."}, {"t": 8.79, "d": 3.538, "text": "With one line in its settings, the pieces go through at once."}], "rule": ["insight", "Look here", "Compare the first event before and after each program on the way."]}, {"dur": 13.272, "beats": [{"t": 0.5, "d": 2.873, "text": "The line to the model breaks in the middle of the answer."}, {"t": 4.123, "d": 3.699, "text": "The browser shows nine steps, and they look like a full list."}, {"t": 8.572, "d": 3.4, "text": "Without a check, half an answer goes into the saved chats."}], "rule": ["warn", "The trap", "A stream can fail after its status said that all is well."]}, {"dur": 13.899, "beats": [{"t": 0.5, "d": 2.911, "text": "Before it saves, the server looks for the last event."}, {"t": 4.161, "d": 3.205, "text": "It is not there, so the customer gets a clear message."}, {"t": 8.116, "d": 4.482, "text": "A second call brings the full text and the end mark, and now it is saved."}], "rule": ["next", "Rule", "Save the reply only after the final event."]}, {"dur": 15.012, "beats": [{"t": 0.5, "d": 3.438, "text": "A person reads the chat, so here the pieces go out at once."}, {"t": 4.688, "d": 4.113, "text": "An order program wants JSON, so here the server waits for the end."}, {"t": 9.551, "d": 4.161, "text": "The log gets two times for each call: first word and last word."}], "rule": ["next", "Rule", "A person reads: stream. A program reads: wait for the end."]}]} };
  window.LESSON_STAGE = keep;
})();
