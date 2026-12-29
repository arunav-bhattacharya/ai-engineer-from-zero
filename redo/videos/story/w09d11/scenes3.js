/* Steps 6 and 7: the message with its parts, and the task that comes back with an artifact */
(function () {
  var k = KIT, S = k.S, w = k.work, st = k.studio, n = k.nums, C2 = k.tokd, part = k.part, text = k.text, GREEN = k.GREEN, B = w.B, KP = w.KP, X = 96, W = 532, R = 652, U = W - 24, Y = 180, q = C2.s;
  var L = function (b, y, d) { return Math.max(0, k.when(b, y, 0) + (d || 0)); }, P = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -8 }; }, A = function (on, wait, now) { return { on: on, wait: wait || 0, now: now || [] }; };
  var M0 = P(350, Y - 22, 20), M1 = P(640, Y - 22, 20), T0 = P(920, Y + 38, 20), T1 = P(640, Y + 38, 20), hid = function (p) { return Object.assign({}, p, { o: 0 }); };
  var ends = function () { return [{ k: 'a', t: k.signed('agent', 'Coordinator', 30), w: 230, h: 96, c: 'blue', fs: 28, d: 60, p: P(212, Y + 6), b: 0 }, { k: 'h', t: k.signed('agent', 'Help agent', 30), w: 230, h: 96, c: 'violet', fs: 28, d: 60, p: P(1066, Y + 6), b: 0 }]; }, note = { t: k.signed('message', 'message', 24), w: 166, h: 52, c: 'white', fs: 25, d: 24 };
  var hl = function (x, y, a, b) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (a + 12) + '" height="' + (b + 12) + '" rx="15"/>'; };
  // a small photo: a picture with a hill and a sun
  function photo(x, y) { return '<g class="own"><rect x="' + x + '" y="' + y + '" width="52" height="44" rx="7" fill="#8793AC"/><circle cx="' + (x + 16) + '" cy="' + (y + 15) + '" r="5" fill="#fff"/><path d="M' + (x + 6) + ',' + (y + 38) + ' l14,-14 l9,8 l8,-10 l10,16 Z" fill="#fff"/></g>'; }

  // step 6: who speaks, and the parts
  S[6] = function () {
    var s = w.ar('M342,' + (Y - 18) + ' H930', [942, Y - 18], { on: 1, wait: '@message' });
    s += w.ide(X, 300, W, 288, 'The message', { on: 2, now: ['2@message'], wait: 0 }) + w.src(X + 12, 384, U, 1, q('"role"') + ': ' + q('"ROLE_USER"') + ',', A(2, '@speaks', ['2@speaks'])) + w.src(X + 12, 426, U, 2, q('"parts"') + ': [', A(2, '@parts', ['2@parts'])) + w.src(X + 12, 468, U, 3, '  {' + q('"text"') + ': ' + q('"Fee for a debit card?"') + '}', A(2, '@text', ['2@text'])) + w.src(X + 12, 510, U, 4, ']', A(2, '@text'));
    s += part(hl(R, 300, W, 288) + '<rect class="sheet" x="' + R + '" y="300" width="' + W + '" height="288" rx="14"/>' + text(R + 24, 340, 'What is in a message?', B), KP(A(2, 0)));
    s += part(hl(R + 20, 360, W - 40, 50) + '<rect class="own" x="' + (R + 20) + '" y="360" width="' + (W - 40) + '" height="50" rx="10" fill="#F1F4FA"/>' + text(R + 38, 393, 'Who speaks', B) + text(R + W - 38, 393, 'the user', { a: 'end' }), KP(A(2, '@speaks', ['2@speaks'])));
    s += part(hl(R + 20, 424, W - 40, 66) + '<rect class="own" x="' + (R + 20) + '" y="424" width="' + (W - 40) + '" height="66" rx="10" fill="#DCE8FC"/>' + text(R + 38, 464, 'Part: text', B) + text(R + W - 38, 464, '“Fee for a debit card?”', { a: 'end' }), KP(A(2, '@one#2', ['2@text'])));
    s += part(hl(R + 20, 504, W - 40, 66) + '<rect class="own" x="' + (R + 20) + '" y="504" width="' + (W - 40) + '" height="66" rx="10" fill="#EEF0F4" stroke="#A9B5CD" stroke-width="2" stroke-dasharray="7 6"/>' + photo(R + 36, 515) + text(R + 104, 545, 'Part: photo', B) + text(R + W - 38, 545, 'a bill, as an example', { a: 'end' }), KP(A(3, '@photo', ['3@photo', '3@photo#2'])));
    s += w.ltag('Each thing has its own part', X, 622, A(4, '@own', ['4@own'])) + w.ltag('The agent knows how to read it', R, 622, A(4, '@agent', ['4@read']));
    var D = k.blocks('m6', ends().concat([Object.assign({ k: 'm', p: M1, b: 99 }, note)]), { on: 0 }, [2600, '50% 30%']), more = { 1: function (mv) { var a = L(1, '@message', -200); st.move('m6m', mv, mv ? [[0, hid(M0)], [a, hid(M0)], [a + 200, M0, st.IO], [a + 1100, M1]] : [[0, M1]]); } };
    [2, 3, 4].forEach(function (i) { more[i] = function () { st.move('m6m', false, [[0, M1]]); }; });
    return { s: s + D.s, go: D.all(4, more) };
  };

  // step 7: the task, its state, its artifact. A question of the agent is not the result
  S[7] = function () {
    var s = w.ar('M342,' + (Y - 18) + ' H930', [942, Y - 18], { on: 0 }) + w.ar('M936,' + (Y + 42) + ' H354', [342, Y + 42], { on: 1, wait: '@task' }, GREEN, { a: 180 });
    s += w.ide(R, 300, W, 288, 'The task', { on: 2, now: [], wait: 0 });
    [[q('"id"') + ': ' + q('"t-81"') + ',', 2, '@id', '2@id'], [q('"state"') + ': ' + q('"COMPLETED"') + ',', 2, '@state', '2@state'], [q('"artifacts"') + ': [', 3, '@artifact', '3@artifact'], ['  {' + q('"text"') + ': ' + q('"Yes, it costs $3 …"') + '},', 6, '@text', '6@text'], ['  {' + q('"data"') + ': {' + q('"sources"') + ': …}} ]', 6, '@sources', '6@sources']].forEach(function (r, i) { s += w.src(R + 12, 384 + i * 42, U, i + 1, r[0], A(r[1], r[2], [r[3]])); });
    s += part(hl(X, 300, W, 288) + '<rect class="sheet" x="' + X + '" y="300" width="' + W + '" height="288" rx="14"/>' + text(X + 24, 340, 'The task', B), KP(A(2, 0))) + part(hl(X + 240, 312, 90, 40) + n.chip(X + 240, 332, 90, 't-81', '#4B7BD0'), KP(A(2, '@id', ['2@id']))) + part(hl(X + 344, 312, 164, 40) + n.chip(X + 344, 332, 164, 'completed', n.C.green), KP(A(2, '@completed', ['2@completed'])));
    s += part(hl(X + 20, 368, W - 40, 116) + '<rect class="own" x="' + (X + 20) + '" y="368" width="' + (W - 40) + '" height="116" rx="12" fill="#E3F2EA" stroke="#7FBF9C" stroke-width="2"/>' + text(X + 38, 402, 'Artifact: the result', B), KP(A(3, '@artifact', ['3@artifact', '3@result']))) + part(text(X + 38, 452, 'The answer is in here'), KP({ on: 3, off: '6@text', wait: '@artifact' })) + part(hl(X + 38, 420, 220, 48) + '<rect class="own" x="' + (X + 38) + '" y="420" width="220" height="48" rx="10" fill="#fff"/>' + text(X + 148, 452, 'Text for Kate', { a: 'middle' }), KP(A(6, '@text', ['6@text']))) + part(hl(X + 274, 420, 220, 48) + '<rect class="own" x="' + (X + 274) + '" y="420" width="220" height="48" rx="10" fill="#fff"/>' + text(X + 384, 452, 'Sources, as data', { a: 'middle' }), KP(A(6, '@sources', ['6@sources'])));
    s += part(hl(X + 20, 496, W - 40, 80) + '<rect class="own" x="' + (X + 20) + '" y="496" width="' + (W - 40) + '" height="80" rx="12" fill="#EEF0F4" stroke="#A9B5CD" stroke-width="2" stroke-dasharray="7 6"/>' + text(X + 38, 528, 'A question from the agent', B), KP(A(4, '@questions', ['4@questions']))) + part(text(X + 38, 561, 'Which country do you pay from?'), KP(A(4, '@questions')));
    s += part(text(X + 38, 402, 'The state says: the work is done'), KP({ on: 2, off: '3@artifact', wait: '@completed' }));
    s += w.ltag('Your code reads only the artifact', X, 622, A(5, '@reads', ['5@only'])) + part(k.small(1184, 620, 'Short form. The id and the texts are examples.', 'end'), KP(A(2, '@id')));
    var D = k.blocks('m7', ends().concat([Object.assign({ k: 'm', p: M1, b: 0 }, note), { k: 't', t: k.signed('ticket', 'task t-81', 24), w: 176, h: 52, c: 'mint', fs: 25, d: 24, p: T1, b: 99 }]), { on: 0 }, [2600, '50% 30%']), more = { 1: function (mv) { var a = L(1, '@task', -300); st.move('m7t', mv, mv ? [[0, hid(T0)], [a, hid(T0)], [a + 200, T0, st.IO], [a + 1000, T1]] : [[0, T1]]); } };
    [2, 3, 4, 5, 6].forEach(function (i) { more[i] = function () { st.move('m7t', false, [[0, T1]]); }; });
    return { s: s + D.s, go: D.all(6, more) };
  };
})();
