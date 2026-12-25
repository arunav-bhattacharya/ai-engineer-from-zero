/* w03d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d1 · Setup and first API call: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w03d1.tour.json). Max -(-V)-> his script (the app), and the helper llm.py (a Socket) is the hub of the three models:
   app -(-U)-> helper -(-U)-> local model, helper -(V)-> OpenAI, helper -(-V)-> Claude. In step 5 the SDK check (a Gate) has the
   place of the helper. One place at the script holds a paper (script, request, reply), and in step 6 the key. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // paper: the notes of the paper stand in rows beside it, [x, y of the first row, side]: 'r' ends at x, 'l' starts at x
  var FORM = {
    wide: { viewBox: [-270, -188, 492, 352],
      O: { app: G.app(34, 0), cust: G.person(146, -56), side: [146, 56], mid: [-64, -49], local: G.model(-176, -105), claude: G.model(-176, 7), openai: G.model(48, -105) },
      paper: [98, 92, 'r'], ask: [80, -150, 170, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { app: G.app(126, -35), cust: G.person(14, 21), side: [-98, 77], mid: [0, -98], local: G.model(-112, -154), claude: G.model(-126, -35), openai: G.model(112, -154) },
      paper: [-56, 122, 'l'], ask: [100, 74, 130, 'tl'] }
  };
  var STEPS = ['One request, one reply', 'One helper for all', 'Read the whole reply', 'An empty answer', 'The old line fails', 'A key is your choice']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 4, 3, 3];
  var HOT = [[['cs'], ['sa', 'al'], ['al', 'sa']], [[], ['am'], ['am', 'ml']], [['sa'], [], []], [['am', 'ml'], [], ['am', 'ml', 'sa'], ['am', 'ml', 'sa']], [['sa'], ['am'], ['am', 'mc']], [['am', 'ml'], ['am', 'mc'], ['sa', 'am', 'mc']]];
  var HI = [[['side'], ['side'], ['side']], [['claude', 'openai', 'local'], ['mid'], ['local']], [['side'], ['side'], ['side']], [['local'], ['side'], ['side'], ['side']], [['side'], ['mid'], ['claude']], [['local'], ['claude'], ['side']]];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  // the paper in each beat: [name, rows]
  function paper(s, b) {
    if (s === 0) return [['Old script', [r('model', 'ok'), r('ask', 'ok'), r('temp', 'bad')]], ['Request', [r('model'), r('ask')]], ['Reply', [r('text', 'ok'), r('stop', 'ok'), r('count', 'ok')]]][b];
    if (s === 1) return ['Reply', [r('text', 'ok')]];
    if (s === 2) return ['Reply', [r('text', 'ok'), r('stop', b > 0 ? 'ok' : null), r('count', b > 1 ? 'ok' : null)]];
    if (s === 3) return ['Reply', b < 2 ? [r('think'), r('text')] : b === 2 ? [r('think', 'ok'), r('text', 'bad')] : [r('text', 'ok')]];
    return b < 2 ? ['Old script', [r('model', 'ok'), r('ask', 'ok'), r('temp', 'bad')]] : ['Script', [r('model', 'ok'), r('ask', 'ok')]];
  }

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = Object.assign({}, F.O), hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var gate = s === 4, key = s === 5, hub = s >= 2 || s === 1 && at(1), all = s > 0 && !gate, pp = key ? null : paper(s, b);
    O.side = key ? G.key(F.O.side[0], F.O.side[1]) : G.form(F.O.side[0], F.O.side[1]);
    O.mid = gate ? G.gate(F.O.mid[0], F.O.mid[1]) : G.socket(F.O.mid[0], F.O.mid[1], 3);
    if (!hub) delete O.mid; if (!all) { delete O.openai; if (!gate) delete O.claude; } if (gate) delete O.local;
    var N = { app: 'Code of Max', cust: 'Max', local: 'Local model', claude: 'Claude', openai: 'OpenAI', mid: gate ? 'Claude SDK' : 'llm.py', side: key ? 'Your key' : pp[0] };
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: v(id) }).svg : ''; };
    var reply = s === 0 && b === 2 || s >= 1 && s <= 3, stop = gate && !at(2);
    // wide: the paper lies at the script. Phone: it lies at Max, on the free side
    var links = link('cs', 'cust', 'app') + (phone ? link('sa', 'side', 'cust', 'end') : reply ? link('sa', 'app', 'side', 'end') : link('sa', 'side', 'app', 'end')) +
      (hub ? link('am', 'app', 'mid', stop ? 'end' : 'both') + link('ml', 'mid', 'local') + link('mo', 'mid', 'openai') + link('mc', 'mid', 'claude', stop ? 'end' : 'both') : s === 0 ? link('al', 'app', 'local') : '');
    var ents = (O.local ? D.Model({ x: O.local.x, y: O.local.y, mat: s === 3 && b === 2 ? 'orange' : 'green', highlight: hi.local, glow: hi.local }) : '') +
      (O.openai ? D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, enter: s === 1 && now(0) }) : '') +
      (O.mid ? gate ? D.Gate({ x: O.mid.x, y: O.mid.y, state: stop ? 'closed' : 'open', highlight: hi.mid }) : D.Socket({ x: O.mid.x, y: O.mid.y, ports: 3, highlight: hi.mid, enter: s === 1 && now(1) }) : '') +
      (O.claude ? D.Model({ x: O.claude.x, y: O.claude.y, highlight: hi.claude, glow: hi.claude, enter: s === 1 && now(0) }) : '') +
      D.App({ x: O.app.x, y: O.app.y }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'short', beard: true, hair: '#241D1B', shirt: '#6484B4', skin: 'mid', hold: 'laptop', face: phone ? 'right' : 'left' }) +
      (key ? D.Key({ x: O.side.x, y: O.side.y, highlight: hi.side }) : D.Form({ x: O.side.x, y: O.side.y, title: reply ? 'Reply' : s === 0 && b === 1 ? 'Request' : 'Script', rows: pp[1], highlight: hi.side }));
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var card = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var half = function (text) { return (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2; };
    var row = function (i, text, tone, k) { return card(F.paper[0] + (F.paper[2] === 'r' ? -1 : 1) * half(text), F.paper[1] + 23 * i, text, tone, k); };   // beside the paper
    var top = function (o, text, tone, k) { return card(O[o].x, O[o].y - 38, text, tone, k); }, low = function (o, text, tone, k) { return card(O[o].x, G.under(O[o]) + 23, text, tone, k); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (b === 0) over += S({ x: F.ask[0], y: F.ask[1], text: 'It worked in the tutorial.', tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: true });
      over += [row(1, 'fails: no request leaves', 'danger', 0), row(1, 'model name + message', 'violet', 1), row(1, 'text, stop, counts', 'mint', 2)][b];
      if (now(1)) { go('sa', 'p', 'msg'); go('al', 'q', 'req', { delay: 1000 }); }
      if (now(2)) go('al', 'a', 'back', { back: true, duration: 1600 });
    }
    if (s === 1) {
      over += low('claude', 'Messages API', 'sand', 0) + top('openai', 'Chat Completions', 'violet', 0) + (b < 2 ? top('local', 'Chat Completions', 'violet', 0) : top('local', 'the default: no key', 'mint', 2));
      if (at(1)) over += low('mid', 'one call: chat()', 'mint', 1);
      if (now(1)) go('am', 'c', 'req');
      if (now(2)) { go('am', 'c', 'req'); go('ml', 'c2', 'req', { delay: 1000 }); go('ml', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 2) {
      over += row(0, 'block type: text', 'violet', 0) + (at(1) ? row(1, 'stop: end_turn', 'mint', 1) : '') + (at(2) ? row(2, '25 tokens in, 37 out', 'sand', 2) : '');
      if (now(0)) go('sa', 'a', 'back');
    }
    if (s === 3) {
      over += b < 2 ? top('local', 'thinks first', 'sand', 0) : b === 2 ? top('local', 'thinking: 60 of 60', 'danger', 2) : top('local', 'thinking is off', 'mint', 3);
      if (at(1)) over += row(0, 'one cap: 60 tokens', 'violet', 1);
      if (at(2)) over += b === 2 ? row(1, 'the answer is empty', 'danger', 2) : row(1, 'the answer: 36 tokens', 'mint', 3);
      if (now(0)) { go('am', 'q', 'req'); go('ml', 'q2', 'req', { delay: 1000 }); }
      if (at(2)) { go('ml', 'a', b === 2 ? 'poison' : 'back', { back: true }); go('am', 'a2', b === 2 ? 'poison' : 'back', { back: true, delay: 1000 }); }
    }
    if (gate) {
      over += b < 2 ? row(1, 'temperature=0.7', 'danger', 0) : row(1, 'tone in the prompt', 'mint', 2);
      if (b === 1) over += low('mid', 'TypeError: stop', 'danger', 1);
      if (at(2)) over += low('mid', 'no old setting', 'mint', 2);
      if (now(0)) go('sa', 'p', 'msg');
      if (now(1)) go('am', 'x', 'poison');
      if (now(2)) { go('am', 'q', 'req'); go('mc', 'q2', 'req', { delay: 1000 }); go('mc', 'a', 'back', { back: true, delay: 2000 }); }
    }
    if (key) {
      over += top('local', 'no key, no cost', 'mint', 0);
      if (at(1)) over += low('claude', 'spend limit first', 'sand', 1);
      over += b < 2 ? row(1, 'only for a paid API', 'sand', 0) : row(1, 'typed, never in a file', 'mint', 2);
      if (now(0)) { go('am', 'q', 'req'); go('ml', 'q2', 'req', { delay: 1000 }); }
      if (now(2)) { go('sa', 'k', 'mine'); go('am', 'k2', 'mine', { delay: 1000 }); go('mc', 'k3', 'mine', { delay: 2000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Max has a script. It sends one request to the local model, and one reply comes back.', 'Three models can answer: the local model, OpenAI and Claude. The script calls one helper, and the helper calls the model.', 'The reply has a block of text, a stop reason and token counts.', 'The thinking of the local model uses the whole cap of 60 tokens, and the answer is empty. With no thinking, the answer comes.', 'The old script sets a temperature. The Claude SDK is a closed gate before Claude. Without that line, the gate opens.', 'The local model needs no key. For Claude, Max sets a spend limit and types a key.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d1', title: 'Setup and first API call', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['your key', '#b79ce6'], ['script', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.523, "beats": [{"t": 0.5, "d": 4.995, "text": "Max copies a script from 2025, and it fails before a request leaves the Mac."}, {"t": 6.245, "d": 3.833, "text": "So Max starts small: one request, with a model name and a message."}, {"t": 10.827, "d": 4.395, "text": "One reply comes back: the text, the stop reason and the token counts."}], "rule": ["insight", "Key idea", "A model call is one web request and one reply, counted in tokens."]}, {"dur": 14.621, "beats": [{"t": 0.5, "d": 3.373, "text": "Three providers can answer, and they use two request formats."}, {"t": 4.623, "d": 4.142, "text": "One small helper file hides the difference, and each script calls it."}, {"t": 9.515, "d": 3.806, "text": "With no setting, the helper calls the local model, with no key."}], "rule": ["tip", "Think of it as", "An adapter for payment gateways: one charge call, and a different processor behind it."]}, {"dur": 16.795, "beats": [{"t": 0.5, "d": 5.462, "text": "Now Max reads the whole reply. It is a list of blocks, each with a type."}, {"t": 6.712, "d": 5.306, "text": "The stop reason says why the model stopped. Here, the answer came to its end."}, {"t": 12.768, "d": 2.727, "text": "The counts say how many tokens went in and came out."}], "rule": ["next", "Rule", "Get the text from the blocks of type text. Do not use the position of a block."]}, {"dur": 16.181, "beats": [{"t": 0.5, "d": 2.123, "text": "Some models think first, in hidden text."}, {"t": 3.373, "d": 3.794, "text": "Thinking and the answer share one cap, here 60 tokens."}, {"t": 7.917, "d": 3.339, "text": "The thinking uses all 60, so Max gets an empty answer."}, {"t": 12.006, "d": 2.876, "text": "With no thinking, the answer comes, in 36 tokens."}], "rule": ["warn", "The trap", "An empty answer with the stop reason max_tokens: the thinking used the cap."]}, {"dur": 15.395, "beats": [{"t": 0.5, "d": 3.309, "text": "Back to the old script: one of its lines sets a temperature."}, {"t": 4.559, "d": 4.572, "text": "The current Claude SDK does not know that setting, and it stops the call."}, {"t": 9.881, "d": 4.214, "text": "Max deletes the line, writes the tone in the prompt, and the call goes through."}], "rule": ["warn", "The trap", "Sampling settings fail on Claude, also at their default values."]}, {"dur": 14.146, "beats": [{"t": 0.5, "d": 3.354, "text": "Each lab runs on the local model, so Max needs no key."}, {"t": 4.604, "d": 3.774, "text": "For a larger model, Max sets a spend limit before the first call."}, {"t": 9.128, "d": 3.718, "text": "Then Max types the key with hidden input, and no file holds it."}], "rule": ["next", "Rule", "No file holds a key. Set a spend limit before the first paid call."]}]} };
  window.LESSON_STAGE = keep;
})();
