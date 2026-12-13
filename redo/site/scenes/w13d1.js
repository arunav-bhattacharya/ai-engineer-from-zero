/* w13d1 · Tracing (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The helper (an app) sits where two axis lines cross, at the centre of an X of 8-cell spokes: the customer up the -U
   line, the local model along V (it serves the router call and the answer call), the policy docs along -V and the trace
   file (a ledger) along U. Step 3 adds a stack of open spans (the ContextVar); step 5 adds Phoenix and Langfuse on the
   ledger's own axis lines, 8 cells each, a mirror pair. The viewBox is centred on the helper (x = CX); notes stand in two
   columns at CX ± 270; a step's lone object (the open spans, the card, the lens) stands on the centre line below the
   helper. Each step is a run of beats (content/w13d1.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-196, -98), app: G.app(-84, -42), model: G.model(28, -98), docs: G.shelf(-196, 14), led: G.ledger(28, 14),
    phx: G.server(140, -42), team: G.server(140, 70), lens: G.lens(-84, 84), card: G.card(-84, 84) };
  var USER_SAY = { x: -194, y: -150 }, BOT_SAY = { x: -194, y: -142 };   // the two bubbles never show at once
  var CX = -84, ROWS = [-47, -13, 21, 55], TOPS = [-160, -132];   // the helper's x (the stage centre line); note rows
  var LN = function (i) { return { x: CX - 270, y: ROWS[i] }; }, RN = function (i) { return { x: CX + 270, y: ROWS[i] }; };   // the two columns of notes
  var LT = function (i) { return { x: CX - 270, y: TOPS[i] }; }, RT = function (i) { return { x: CX + 270, y: TOPS[i] }; };   // step 5: the columns move up, clear of Phoenix; its first note stands on the centre line (MID)
  var MID = { x: CX, y: TOPS[0] };
  var STK = { x: CX, y: 84, hu: 34, hv: 34, t: 10, gap: 24 };   // step 3: the open spans, top first, on the centre line below the helper
  var LOW = { x: CX, y: -150 };   // step 3: its note, on the centre line above the helper
  var STEPS = [
    { t: 'One line per turn hides the step', short: 'Tree of spans', sec: 0 },
    { t: 'A turn is a tree of spans', short: 'Open and close', sec: 0 },
    { t: 'A span opens, runs and closes', short: 'Numbers and text', sec: 1 },
    { t: 'Numbers by default, text by choice', short: 'Where traces go', sec: 2 },
    { t: 'Where the traces go', short: 'Read the tree', sec: 3 },
    { t: 'Read the tree from the top', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['model', 'docs'], ['app'], ['led']], [['led'], ['model', 'docs'], ['model'], ['led']], [['app'], ['docs'], ['led'], ['model']],
    [['model'], ['user'], ['user'], ['led']], [['led'], ['phx'], ['team'], ['team']], [['led'], ['docs'], ['model'], ['led']]];
  var HOT = [[['ua'], ['am', 'ad'], ['ua'], ['al']], [['al'], ['am', 'ad'], ['am'], ['al']], [[], ['ad'], ['al'], ['am']],
    [['am'], ['ua'], ['ua'], ['al']], [[], ['lp'], ['lt'], ['lt']], [[], ['ad'], ['am'], ['al']]];
  // what the trace file holds: its name, then the filled rows for each beat
  var LED = [['traces.jsonl', 0, 0, 0, 1], ['trace: 4 spans', 1, 4, 4, 4], ['traces.jsonl', 2, 2, 3, 4],
    ['trace: ids and numbers', 4, 4, 4, 4], ['traces.jsonl', 6, 6, 6, 6], ['trace 11e690c6', 4, 4, 4, 4]];
  // step 3: the stack of open spans for each beat (top first)
  var OPEN = [[['root span', 'violet']], [['retrieval', 'mint'], ['root span', 'plain']],
    [['root span', 'violet']], [['answer: error', 'danger'], ['root span', 'plain']]];
  var OPEN_NOTE = [['opens: a new id · the parent from the ContextVar', 'violet'], ['ContextVar: the span you are inside', 'violet'],
    ['closes: time · status · one JSON line', 'mint'], ['error: status error · error.type · it continues', 'danger']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') }),
      ad: D.Connect(O.app, O.docs, { id: 'ad', heads: 'both', variant: v('ad') }),
      al: D.Connect(O.app, O.led, { id: 'al', heads: 'end', variant: v('al') })
    };
    if (s === 4) {
      L.lp = D.Connect(O.led, O.phx, { id: 'lp', heads: 'end', variant: v('lp') });
      L.lt = D.Connect(O.led, O.team, { id: 'lt', heads: 'end', variant: b < 2 ? 'dashed' : v('lt') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = LED[s][b + 1];
    var ents = D.Ledger({ x: O.led.x, y: O.led.y, rows: rows, fresh: (s === 0 && now(3)) || (s === 2 && now(2)), highlight: hi.led }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    if (s === 4) ents += D.Server({ x: O.phx.x, y: O.phx.y, units: 2, mat: 'green', highlight: hi.phx }) +
      (at(2) ? D.Server({ x: O.team.x, y: O.team.y, units: 2, mat: 'purple', highlight: hi.team, enter: now(2) }) : '');
    if (s === 3 && at(2)) ents += D.Card({ x: O.card.x, y: O.card.y, mask: false, highlight: now(2), enter: now(2) });
    if (s === 5) ents += D.Lens({ x: O.lens.x, y: O.lens.y, highlight: now(0) });
    if (s === 2) ents += D.Stack({ x: STK.x, y: STK.y, hu: STK.hu, hv: STK.hv, t: STK.t, gap: STK.gap, side: 'right', hot: 0,
      layers: OPEN[b].map(function (l) { return { name: l[0], mat: l[1] === 'danger' ? 'slab' : 'purple', tone: l[1] }; }) });
    var ledTone = s === 0 && now(3) ? 'danger' : (s === 3 && now(3) ? 'mint' : tone('led'));
    var ledName = s === 3 && now(3) ? 'ids: never masked' : LED[s][0];
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) +
      P({ x: O.app.x, y: G.under(O.app), text: 'The helper', tone: tone('app') }) +
      P({ x: O.model.x + 76, y: O.model.y - 4, text: 'qwen3.5:4b', tone: tone('model') }) +
      P({ x: O.docs.x - (s === 2 ? 20 : 0), y: G.under(O.docs), text: 'policy docs', tone: tone('docs') }) +
      P({ x: O.led.x - (ledName.length > 14 ? 36 : (s === 4 ? 20 : 0)), y: G.under(O.led), text: ledName, tone: ledTone });
    if (s === 4) {
      over += P({ x: O.phx.x + 4, y: G.under(O.phx) + 6, text: 'Phoenix :6006', tone: tone('phx') });
      if (at(2)) over += P({ x: O.team.x + 4, y: G.under(O.team) + 6, text: 'Langfuse Cloud Hobby', tone: tone('team') });
    }
    if (s === 3 && at(2)) over += P({ x: O.card.x, y: O.card.y + 34, text: 'a card number', tone: now(2) ? 'danger' : 'plain' });
    if (s === 2) over += P({ x: STK.x - 140, y: 150, text: 'open spans (the ContextVar)', tone: 'sand' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, 'How much is the late fee?', 'ask', 0);
      if (at(1)) { over += note(LN(0), 'router: chat qwen3.5:4b · policy', 'mint', 1); over += note(LN(1), 'retrieval: 4 chunks kept', 'mint', 1); over += note(LN(2), 'answer: chat qwen3.5:4b', 'mint', 1); }
      if (at(2)) { over += note(RN(0), 'the reply cites a chunk it never got', 'danger', 2); if (b < 3) over += say(BOT_SAY, 'I cannot answer that from the docs.', 'bad', 2); }
      if (at(3)) { over += note(RN(1), 'one line: policy · 1508 ms · refused', 'sand', 3); over += note(RN(2), 'which step failed?', 'danger', 3); }
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); go('ad', 'd', 'msg', { delay: 2000 }); go('ad', 'd2', 'back', { back: true, delay: 3000 }); go('am', 'm3', 'msg', { delay: 4000 }); }
      if (now(2)) go('ua', 'r', 'poison', { back: true });
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 1) {
      over += note(LN(0), 'invoke_agent bill-pay-helper · 2.1 s', 'violet', 0);
      if (at(1)) { over += note(LN(1), '  chat qwen3.5:4b · router · 0.3 s', 'mint', 1); over += note(LN(2), '  retrieval policy-docs · 0.1 s', 'mint', 1); over += note(LN(3), '  chat qwen3.5:4b · answer · 1.7 s', 'mint', 1); }
      if (at(2)) over += note(RN(1), 'account: chat + execute_tool pairs', 'sand', 2);
      if (at(3)) over += note(RN(2), 'one trace id for every span', 'violet', 3);
      if (now(0)) go('al', 'l', 'mine');
      if (now(1)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); go('ad', 'd', 'msg', { delay: 2000 }); go('ad', 'd2', 'back', { back: true, delay: 3000 }); go('am', 'm3', 'msg', { delay: 4000 }); }
      if (now(3)) { go('al', 'l', 'mine'); go('al', 'l2', 'mine', { delay: 500 }); go('al', 'l3', 'mine', { delay: 1000 }); go('al', 'l4', 'mine', { delay: 1500 }); }
    }
    if (s === 2) {
      over += '<g class="' + 'ido-enter' + '">' + P({ x: LOW.x, y: LOW.y, text: OPEN_NOTE[b][0], tone: OPEN_NOTE[b][1] }) + '</g>';
      if (now(1)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'l', 'mine');
      if (now(3)) go('am', 'm', 'poison');
    }
    if (s === 3) {
      over += note(LN(0), 'gen_ai.request.model', 'mint', 0);
      over += note(LN(1), 'gen_ai.usage: tokens in and out', 'mint', 0);
      over += note(LN(2), 'gen_ai.response.finish_reasons', 'mint', 0);
      if (at(1)) over += note(RN(0), 'text: only with HELPER_TRACE_CONTENT=1', 'sand', 1);
      if (now(2)) over += say(USER_SAY, 'My card is 4111 1111 1111 1111.', 'ask', 2);
      if (at(2)) over += note(RN(1), 'clean(): masks cards · cuts at 300', 'mint', 2);
      if (at(3)) over += note(RN(2), 'trace id: 32 hex, 13 digits in a row', 'danger', 3);
      if (now(0)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); go('al', 'l', 'mine', { delay: 2000 }); }
      if (now(2)) { go('ua', 'q', 'poison'); go('al', 'l', 'mine', { delay: 1200 }); }
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 4) {
      over += note(MID, 'the source of truth: a tree view', 'violet', 0);
      if (at(1)) over += note(LT(0), 'OTLP to Phoenix: same trace id', 'mint', 1);
      if (at(2)) over += note(LT(1), 'Langfuse: 50k units, 30 days', 'sand', 2);
      if (at(3)) { over += note(RT(0), 'an account turn: about 7 units', 'sand', 3); over += note(RT(1), '50k units: about 7,000 turns', 'violet', 3); }
      if (now(1)) go('lp', 'p', 'mine');
      if (now(2) || now(3)) go('lt', 't', 'mine');
    }
    if (s === 5) {
      over += note(LN(0), 'root: invoke_agent · route=policy', 'violet', 0);
      over += note(LN(1), 'router: policy · right', 'mint', 0);
      if (at(1)) over += note(LN(2), 'retrieval: kept late-fees.md#1 · ok', 'mint', 1);
      if (at(2)) over += note(RN(0), 'answer: cited late-fees.md#9 · gate 2', 'danger', 2);
      if (at(3)) { over += note(RN(1), 'the fault: the answer step', 'violet', 3); over += note(RN(2), 'write it in FAILURES.md', 'sand', 3); }
      if (now(1)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'm', 'msg'); go('am', 'm2', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('al', 'l', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone helper on an isometric floor. The customer asks the helper; the helper calls the local model for the router and the answer, and searches the policy docs. Each step becomes a span in the trace file, which can also feed Phoenix and Langfuse.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 3 ? ['Not yet', 'warn'] : ['Unknown', 'warn'], ['No', 'good'], b < 3 ? ['Not yet', 'warn'] : ['One flat line', 'warn']],
      [['Visible in each span', 'good'], ['No', 'good'], ['A tree of spans', 'good']],
      [b < 3 ? ['Visible in each span', 'good'] : ['The error span', 'warn'], ['No', 'good'], ['A tree of spans', 'good']],
      [['Visible in each span', 'good'], b < 1 ? ['No', 'good'] : (b < 2 ? ['Only with capture on', 'warn'] : ['Masked first', 'good']), ['A tree of spans', 'good']],
      [['Visible in each span', 'good'], ['No', 'good'], b < 1 ? ['traces.jsonl', 'good'] : (b < 2 ? ['Phoenix too', 'good'] : ['Phoenix or Langfuse', 'good'])],
      [b < 2 ? ['Reading from the top', 'warn'] : ['The answer step', 'warn'], ['Only on fake data', 'good'], ['The viewer, problems only', 'good']]
    ][s];
    return [['Which step failed?', C[0][0], C[0][1]], ['Is the prompt text kept?', C[1][0], C[1][1]], ['Where do you read it?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d1', title: 'Tracing', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['model call', '#efb041', 1], ['span', '#b79ce6'], ['wrong or sensitive', '#e5534b', 1]],
    viewBox: [-524, -183, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
