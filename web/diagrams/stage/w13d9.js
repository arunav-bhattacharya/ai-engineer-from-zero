/* w13d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d9 · Protect the hosted helper: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 8 cells along an axis.
   - Alice (top) and Bob (bottom) come in on the token gate from -U and from -V: a mirror pair on the left.
   - The path is a diamond about the centre: the gate on the left vertex, the identities table on top,
     the audit table below, and the rules form on the right vertex.
   - The rules form sends the allowed actions on U to the state file (requests and payments) in the lower right;
     the hosting notes sit in the free upper right corner, the same pair turned the other way.
   Each step is a run of beats (content/w13d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    alice: G.person(-224, -56), bob: G.person(-224, 56), gate: G.gate(-112, 0), ids: G.docs(0, -56), audit: G.ledger(0, 56),
    rules: G.form(112, 0), state: G.ledger(224, 56), notes: G.docs(224, -56)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'One passcode, one user for everyone', short: 'Check the token', sec: 0 },
    { t: 'Check every claim of the token', short: 'Map the user', sec: 1 },
    { t: 'Map the issuer and the subject', short: 'Check each action', sec: 2 },
    { t: 'Check each action', short: 'Keep the state', sec: 3 },
    { t: 'Keep the state, list the gaps', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var open = s === 0;                                   // step 1: one passcode, no checks
    var HI = [[['gate'], ['alice', 'bob'], ['state'], ['rules']], [['gate'], ['gate'], ['gate'], ['gate']], [['ids'], ['ids'], ['ids'], ['bob']],
      [['rules'], ['bob', 'rules'], ['rules'], ['alice', 'rules']], [['state'], ['state'], ['audit'], ['notes']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var HOT = [[['ag', 'bg'], ['ag', 'bg'], ['bg', 'gi', 'ir', 'rs'], ['bg', 'gi', 'ir', 'rs']], [['ag'], ['ag'], ['ag', 'ga'], ['ag', 'ga']],
      [['ag', 'gi'], ['ag', 'gi'], ['gi', 'ga'], ['bg', 'gi']], [['gi', 'ir'], ['bg', 'gi', 'ir', 'ra'], ['ir', 'ra'], ['ag', 'gi', 'ir', 'ra']],
      [['rs'], ['ag', 'gi', 'ir', 'rs'], ['ga', 'ra'], []]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (open && (id === 'ga' || id === 'ra')) return 'off';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      ag: D.Connect(O.alice, O.gate, { id: 'ag', variant: v('ag') }),
      bg: D.Connect(O.bob, O.gate, { id: 'bg', variant: v('bg') }),
      gi: D.Connect(O.gate, O.ids, { id: 'gi', variant: v('gi') }),
      ir: D.Connect(O.ids, O.rules, { id: 'ir', variant: v('ir') }),
      ga: D.Connect(O.gate, O.audit, { id: 'ga', variant: v('ga') }),
      ra: D.Connect(O.rules, O.audit, { id: 'ra', variant: v('ra') }),
      rs: D.Connect(O.rules, O.state, { id: 'rs', variant: v('rs') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var formRows = s === 0 ? [{ label: 'passcode', mark: 'ok' }] :
      s === 1 ? [{ label: 'alg, signature', mark: at(1) ? 'ok' : null }, { label: 'iss, aud', mark: at(2) ? 'ok' : null }, { label: 'exp', mark: at(3) ? 'ok' : null }] :
      [{ label: 'owner', mark: s === 3 && at(1) ? 'bad' : s === 4 ? 'ok' : null }, { label: 'fresh sign-in', mark: s === 3 && at(3) ? 'bad' : s === 4 ? 'ok' : null }];
    var payRows = s === 0 ? (at(2) ? 2 : 1) : s === 4 ? (at(1) ? 2 : 1) : 1;
    var ents =
      D.Docs({ x: O.notes.x, y: O.notes.y, highlight: hi.notes, dim: s < 4, enter: s === 4 && now(3) }) +
      D.Person({ x: O.alice.x, y: O.alice.y, role: 'customer', face: 'right', highlight: hi.alice }) +
      D.Docs({ x: O.ids.x, y: O.ids.y, highlight: hi.ids, dim: open }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate, mat: open ? 'orange' : 'blue' }) +
      D.Form({ x: O.rules.x, y: O.rules.y, title: s === 1 ? 'Token checks' : s === 0 ? 'Demo key' : 'RULES', rows: formRows, highlight: hi.rules }) +
      D.Person({ x: O.bob.x, y: O.bob.y, role: 'person', face: 'right', highlight: hi.bob }) +
      D.Ledger({ x: O.audit.x, y: O.audit.y, rows: s === 4 && at(2) ? 4 : s >= 1 ? 2 : 0, highlight: hi.audit, dim: open }) +
      D.Ledger({ x: O.state.x, y: O.state.y, rows: payRows, highlight: hi.state });
    var NAMES = {
      alice: 'Alice', bob: 'Bob', gate: open ? 'Passcode only' : 'Verify the token', ids: open ? 'No identity check' : s === 2 && at(1) ? 'iss + sub: u-100' : 'Identities',
      audit: 'Audit: refusals', rules: s === 1 ? 'Claims, in order' : s === 0 ? 'One demo user' : 'Rule per action',
      state: s === 4 ? 'State file: kept' : 'Requests, payments', notes: 'Hosting notes'
    };
    var TONE = { gate: open ? 'danger' : 'plain', ids: open ? 'sand' : null, state: s === 0 && at(2) ? 'danger' : null, bob: s === 0 && at(2) ? 'danger' : null };
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Every request acts as u-100', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'Alice and Bob: same passcode', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], 'Bob approves Alice\'s payment', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'Owner check: passes', 'danger');
      if (now(2)) { go('bg', 'q', 'poison', { duration: 900 }); go('gi', 'r', 'poison', { delay: 900, duration: 700 }); go('ir', 's', 'poison', { delay: 1600, duration: 700 }); go('rs', 'w', 'poison', { delay: 2300, duration: 900 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'header . claims . signature', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'alg fixed by the app, never none', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'iss: one provider, aud: this app', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'exp, with 30 s leeway', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], 'A failed check: nothing changes', 'sand');
      if (now(0)) go('ag', 'q', 'msg', { duration: 900 });
      if (now(2)) go('ga', 'x', 'back', { duration: 900 });
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'A person, not yet a user', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], '(iss, sub) is the key', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Never the email', 'violet');
      if (at(3)) over += note(b, 3, ROW[1], 'Body user_id: never read', 'mint');
      if (now(1)) go('gi', 'q', 'msg', { duration: 900 });
      if (now(2)) go('ga', 'x', 'back', { duration: 900 });
      if (now(3)) { go('bg', 'q', 'msg', { duration: 900 }); go('gi', 'r', 'msg', { delay: 900, duration: 900 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Verify, map, rule, act', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Bob: not your request', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Missing: the same answer', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Approve: sign in again', 'sand');
      if (now(1)) { go('bg', 'q', 'msg', { duration: 800 }); go('gi', 'r', 'msg', { delay: 800, duration: 800 }); go('ir', 's', 'msg', { delay: 1600, duration: 800 }); go('ra', 'x', 'back', { delay: 2400, duration: 800 }); }
      if (now(3)) { go('ir', 's', 'msg', { duration: 900 }); go('ra', 'x', 'back', { delay: 900, duration: 900 }); }
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Restart: the request is still there', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], 'One request, one payment', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], 'Audit: user and reason, no token', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'Key rotation, storage: untested', 'sand');
      if (now(1)) { go('ir', 'a', 'msg', { duration: 800 }); go('rs', 'w', 'write', { delay: 800, duration: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Alice and Bob reach a token gate. The gate leads to an identities table (skipped in the first step, where one passcode lets everyone through), then to a form of rules for each action, which writes to the state file. Refusals from the gate and the rules go to an audit table. Hosting notes sit in the upper right corner.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var third = [
      ['Wrong-user payments?', ['None yet', 'None yet', '1: Bob paid it', '1: Bob paid it'][b], ['warn', 'warn', 'bad', 'bad'][b]],
      ['Which tokens fail?', ['Not checked yet', 'Hand-made ones', 'Other provider or app', 'Expired ones'][b], b === 0 ? 'warn' : 'good'],
      ['Where does the user id come from?', ['Not mapped yet', 'iss + sub: u-100', 'Unknown pair: refused', 'Never the body'][b], b === 0 ? 'warn' : 'good'],
      ['Can Bob approve Alice\'s request?', ['Rules not read yet', 'No: not your request', 'No: same answer', 'No'][b], b === 0 ? 'warn' : 'good'],
      ['Untested behaviour?', ['Not listed yet', 'Not listed yet', 'Not listed yet', 'In the hosting notes'][b], b < 3 ? 'warn' : 'good']
    ][s];
    return [
      ['Who sent it?', s === 0 ? 'Anyone with the passcode' : s === 1 && b < 3 ? 'At the gate now' : 'A verified person', s === 0 ? 'bad' : s === 1 && b < 3 ? 'warn' : 'good'],
      ['Does the state survive a restart?', s === 4 ? 'Yes: one state file' : 'Not tested yet', s === 4 ? 'good' : 'warn'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w13d9', title: 'Protect the hosted helper', level: 'Intermediate',
    legend: [['request', '#efb041', 1], ['refusal', '#9fd28f'], ['wrong-user action', '#e5534b', 1], ['payment', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.544, "beats": [{"t": 0.5, "d": 7.13, "text": "The helper runs on Cloud Run behind one shared passcode. Every request acts as one demo user."}, {"t": 8.38, "d": 4.468, "text": "Two testers, Alice and Bob, get the passcode. Both see the same bills."}, {"t": 13.598, "d": 4.814, "text": "Alice asks for a payment. Bob sends the approval, and the payment goes out."}, {"t": 19.162, "d": 4.082, "text": "The owner check passes, because both testers are the same user to the helper."}], "rule": ["warn", "The trap", "A shared passcode keeps strangers out. It cannot tell the people inside apart."]}, {"dur": 28.654, "beats": [{"t": 0.5, "d": 6.518, "text": "Now each request carries an ID token. The first gate checks it before the helper reads a single claim."}, {"t": 7.768, "d": 5.449, "text": "It checks the algorithm and the signature. A token that somebody wrote by hand fails here."}, {"t": 13.967, "d": 6.776, "text": "Then it checks the issuer and the audience. A token from another provider, or for another app, fails here."}, {"t": 21.493, "d": 5.861, "text": "Last, it checks the expiry, with 30 seconds of leeway. An old token fails, and nothing changes."}], "rule": ["next", "Rule", "A decoded token is only text. Verify it before you read a claim."]}, {"dur": 27.373, "beats": [{"t": 0.5, "d": 4.912, "text": "A valid token names a person. The helper still needs its own user id."}, {"t": 6.162, "d": 5.895, "text": "The pair of issuer and subject finds one row in the identities table. Alice maps to u-100."}, {"t": 12.808, "d": 6.635, "text": "An email can change, so the table never uses it. An unknown pair finds no row, and the request fails."}, {"t": 20.193, "d": 5.88, "text": "Bob puts Alice's user id in the request body. The helper never reads it, so it changes nothing."}], "rule": ["next", "Rule", "The user id comes from the token mapping, never from the request."]}, {"dur": 29.278, "beats": [{"t": 0.5, "d": 6.136, "text": "Each action has one line in the rules table. The line names the object that the user must own."}, {"t": 7.386, "d": 6.521, "text": "Bob tries to approve Alice's request. He does not own it, so the answer is: not your request."}, {"t": 14.658, "d": 6.121, "text": "A request that does not exist gets the same answer. So nobody can probe for request ids."}, {"t": 21.529, "d": 6.45, "text": "Alice signed in 20 minutes ago. She can read her bills, but an approval asks her to sign in again."}], "rule": ["insight", "Key idea", "A login says who you are. A rule for each action says what you can do."]}, {"dur": 29.153, "beats": [{"t": 0.5, "d": 7.532, "text": "The requests live in a state file. A restart closes it and opens it again, and Alice's request is still there."}, {"t": 8.782, "d": 5.81, "text": "Alice approves, and one payment goes out. A second approval of the same request pays nothing."}, {"t": 15.343, "d": 4.748, "text": "Each refusal goes into the audit table, with the user and the reason, but never the token."}, {"t": 20.841, "d": 7.012, "text": "Some behaviour needs the real host, such as key rotation and storage. The hosting notes list each one with its test."}], "rule": ["insight", "Key idea", "A list of untested behaviour is part of the result."]}]} };
  window.LESSON_STAGE = keep;
})();
