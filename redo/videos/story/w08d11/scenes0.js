/* Step 1, the opening, in the studio look: Kate, the developer, and a large panel with forty-four buttons. The model presses Refund: the button goes in, turns to clay, and money slides out below. Then the name, OpenAPI tools: most buttons fall out of the panel, and sixteen stay. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 850, y: 342, z: -300, ry: -42, rx: 8 }, A = { x: 846, y: 330, ry: -20, rx: 8, s: .86 }, C = { x: 900, y: 404, ry: -22, rx: 8, s: .7 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var NAMES = { 12: 'Bills', 15: 'Pay', 18: 'Autopay', 26: 'Delete', 30: 'Users', 33: 'Remind' }, KEEP = [0, 3, 5, 8, 11, 12, 14, 15, 18, 21, 24, 29, 33, 36, 39, 42], RE = 28;
  S[1] = function () {
    var s = t.light(), html = '', i, M = k.CAST.Kate, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, at = function (i) { return P(-315 + (i % 11) * 63, -108 + Math.floor(i / 11) * 66, 36); };
    s += t.person('g1p', M, { on: 0, off: 5 }, HERE) + t.person('g1q', Object.assign({}, M, { mood: 'sad' }), { on: 5, off: 6, wait: 0 }, HERE) + t.tag(100, 604, 'Kate', 'developer', { on: 0, off: 6 });
    html += t.solid('g1w', '', 760, 330, 'slate', { d: 60, r: 26 }) + t.solid('g1m', 'AI model', 210, 64, 'blue', { d: 90, r: 18, fs: 34 }) + t.solid('g1l', 'Your app', 300, 44, 'slate', { d: 16, r: 12, fs: 28 });
    for (i = 0; i < 44; i++) if (i !== RE) html += t.solid('g1b' + i, '', 50, 50, KEEP.indexOf(i) >= 0 ? 'mint' : 'sand', { d: 26, r: 12 });
    html += t.solid('g1r', 'Refund', 176, 58, 'sand', { d: 34, r: 14, fs: 34 }) + t.solid('g1x', 'Refund', 176, 58, 'clay', { d: 14, r: 14, fs: 34 });
    [0, 1].forEach(function (j) { html += t.solid('g1c' + j, '$84.20', 150, 56, 'mint', { d: 60, r: 14, fs: 32 }); });
    s += t.scene(t.shade('g1s', 860, 130, .14) + '<div class="a d3" id="g1g" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.from(330, 60, 'Customer', ['I paid twice. Send me', 'the money back.'], { on: 1, off: 6, wait: '@paid' }) + t.stamp(440, 520, 'Nobody checked', { on: 4, off: 6, wait: '@checked' });
    s += t.words(1004, 546, 30, ['44 functions,', '44 buttons'], { on: 5, off: 6, wait: '@button' });
    s += t.name(84, 60, ['OpenAPI tools'], ['Buttons that your code makes', 'from the API file'], { on: 6, wait: '@openapi' }, '@buttons', 104) + t.promise(84, 350, [['Make them from a file', '@make'], ['Keep the dangerous ones out', '@keep'], ['Test the choice', '@test']], 7);
    var foot = function (Q) { return { x: Q.x, y: Q.y + 240 * (Q.s || 1), z: -260, s: Q.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, small = function (p) { return Object.assign({}, p, { s: .001 }); };
    var RP = P(0, 24, 46), IN = P(0, 24, 30), MO = P(150, -214, 90), MP = P(0, -40, 130), WA = P(0, 0, 0), LB = P(0, 188, 40), C1 = [P(-10, 250, 120), P(160, 250, 120)];
    var hide = function (i) { return i === 27 || i === 29; };
    // n: 0 the model waits; 1 the refund is pressed; 2 with money; 3 only the safe buttons
    function rest(G, n) {
      t.move('g1g', false, [[0, G]]); t.move('g1s', false, [[0, foot(G)]]); t.move('g1w', false, [[0, WA]]); t.move('g1l', false, [[0, LB]]); t.move('g1m', false, [[0, MO]]);
      for (var i = 0; i < 44; i++) if (i !== RE) t.move('g1b' + i, false, [[0, hide(i) || (n === 3 && KEEP.indexOf(i) < 0) ? NO : at(i)]]);
      t.move('g1r', false, [[0, n === 0 ? P(at(RE).x - 0, RP.y, 46) : NO]]); t.move('g1x', false, [[0, n === 1 || n === 2 ? P(at(RE).x, IN.y, 30) : NO]]);
      [0, 1].forEach(function (j) { t.move('g1c' + j, false, [[0, n === 2 && j === 0 ? P(at(RE).x, 250, 120) : NO]]); });
    }
    var X = at(RE).x;
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1g', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1s', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return;
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 0); if (!mv) return; var a = L(2, '@reads', 0); t.move('g1m', true, [[0, MO], [a, MO, t.IO], [a + 500, P(-20, -214, 90), t.IO], [a + 1300, MO]]); var b = L(2, '@functions', -100); for (var i = 0; i < 44; i++) if (i !== RE && !hide(i)) { var q = at(i), z = b + (i % 11) * 150; t.move('g1b' + i, true, [[0, q], [z, q, t.OUT], [z + 200, P(q.x, q.y - 5, 82), t.IO], [z + 480, q]]); } var r = P(X, RP.y, 46), z6 = b + 900; t.move('g1r', true, [[0, r], [z6, r, t.OUT], [z6 + 200, P(X, RP.y - 5, 92), t.IO], [z6 + 480, r]]); },
      3: function (mv) { rest(A, 1); if (!mv) return; var a = Math.max(L(3, '@presses', -200), 900), up = P(X, RP.y, 46), d = P(X, -34, 130); t.move('g1m', true, [[0, MO], [a - 700, MO, t.IO], [a, d, t.IN], [a + 160, P(X, -20, 110), t.OUT], [a + 420, d, t.IO], [a + 1100, MO]]); t.move('g1r', true, [[0, up], [a + 60, up], [a + 170, P(X, IN.y, 30)], [a + 200, small(P(X, IN.y, 30))]]); t.move('g1x', true, [[0, small(P(X, IN.y, 30))], [a + 160, small(P(X, IN.y, 30))], [a + 190, P(X, IN.y, 30)]]); },
      4: function (mv) { rest(A, 2); if (!mv) return; var a = L(4, '@money', 0), u = P(X, 120, 60); t.move('g1c0', true, [[0, small(u)], [a, small(u), t.OUT], [a + 200, P(X, 140, 110), t.IN], [a + 620, P(X, 250, 120), t.OUT], [a + 720, P(X, 238, 120), t.IN], [a + 830, P(X, 250, 120)]]); },
      5: function () { rest(A, 2); },
      6: function (mv) { rest(C, 3); if (!mv) return; t.move('g1g', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1s', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); var a = Math.max(1300, L(6, '@code', 0)), n = 0; t.move('g1c0', true, [[0, P(X, 250, 120)], [400, P(X, 250, 120), t.IO], [700, small(P(X, 250, 120))]]);
        for (var i = 0; i < 44; i++) if (i !== RE && !hide(i) && KEEP.indexOf(i) < 0) { var q = at(i), b = a + (n++) * 55; t.move('g1b' + i, true, [[0, q], [b, q, t.OUT], [b + 160, P(q.x, q.y - 6, 110), t.IN], [b + 760, P(q.x, 300, 150)], [b + 800, small(P(q.x, 300, 150))]]); }
        var x = P(X, IN.y, 30); t.move('g1x', true, [[0, x], [a, x, t.OUT], [a + 200, P(X, 14, 130), t.IN], [a + 900, P(X, 310, 160)], [a + 940, small(P(X, 310, 160))]]); },
      7: function () { rest(C, 3); }
    } };
  };
})();
