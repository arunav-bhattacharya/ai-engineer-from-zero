/* Step 1, the opening, in the studio look: the steps of a plan are a row of thick dominoes. They fall, one pushes the next one, and the third one knocks the old payment off the floor. The place of the fourth one is empty: the row stops, and the bill stays behind, not paid. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 912, y: 398, rx: -22, ry: -57, s: .66 }, A0 = { x: 962, y: 430, z: -320, rx: -22, ry: -84, s: .66 }, C = { x: 922, y: 372, rx: -22, ry: -57, s: .62 };
  var CUSTOMER = { pose: 'phone', top: '#A9793F', topD: '#8D6433', hair: '#E3E1DD', cut: 'bob', skin: '#E9C3A2', skinD: '#D2A583', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var T = [['t0', 1], ['t1', 2], ['t2', 3], ['t2x', 3, '', 'clay', '#fff'], ['t4', 5], ['t5', 6]], SLOT = { t0: 0, t1: 1, t2: 2, t2x: 2, t4: 4, t5: 5 };
  S[1] = function () {
    var F = d.row('c1r', N, T, { n: 6, w: 132, h: 132, gap: 118, fw: 300, fx: 56 }), s = t.light(), LN = F.LEAN;
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@gone' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(F.html(t.solid('c1ro', 'Old payment', 168, 60, 'mint', { d: 44, fs: 25 }) + t.solid('c1rx', 'Old payment', 168, 60, 'clay', { d: 44, fs: 25 })), { on: 0 }, 'c1c');
    s += t.says(306, 44, ['Cancel my old payment.', 'Pay from my new account.'], { on: 1, off: 6, wait: '@cancel' }, { size: 28, tail: 34 });
    s += t.note(850, 612, 'The plan: 6 steps', { on: 2, off: 4, wait: '@plan' }) + t.note(850, 612, 'Step 4: no account number', { on: 4, off: 6, wait: '@needs' });
    s += t.sheet(372, 214, 290, 186, 'Bill app', { on: 5, off: 6, wait: '@stops' }, 1) + t.words(402, 280, 40, ['No payment', 'at all'], { on: 5, off: 6, wait: '@gone' });
    s += t.stamp(436, 412, 'Not paid', { on: 5, off: 6, wait: '@bill' });
    s += t.name(84, 86, ['Check the', 'plan first'], ['Code reads the full plan', 'before the first step runs'], { on: 6, wait: '@plan' }, '@reads', 96);
    s += t.promise(92, 470, [['Build this check', '@build'], ['Find a safe order', '@order'], ['See what it cannot find', '@see']], 7);
    var OLD = { x: 160, y: -33, z: F.tile(2, 0).z - 40, ry: 28 }, GONE = { x: 300, y: 96, z: OLD.z + 60, ry: 28, rz: 12 };
    // n: how many tiles lie; gone: the old payment is off the floor
    function rest(P, n, gone, none) { F.P = P; F.floor(); T.forEach(function (q) { var i = SLOT[q[0]], lies = i < n; F.set(q[0], F.tile(i, lies ? (i === 2 ? 90 : LN) : 0), !(none || q[0] === 't2' && gone || q[0] === 't2x' && !gone)); }); F.set('o', OLD, !gone && !none); F.set('x', GONE, !!gone); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0, 1); },
      1: function (mv) { rest(N, 0, 0, 1); if (!mv) return; t.move('c1r', true, [[0, A0, t.OUT], [1700, N]]); t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
        F.set('o', OLD); t.move('c1ro', true, t.drop(OLD, L(1, '@payment', 0), 220)); },
      2: function (mv) { rest(N, 2, 0); if (!mv) return; var a = L(2, '@writes', 0), b = L(2, '@starts', 0); ['t0', 't1', 't2', 't4', 't5'].forEach(function (id, j) { var i = SLOT[id], A = F.tile(i, 0), w = t.drop(A, a + j * 170, 190); if (i < 2) w = w.concat(F.fall(i, Math.max(b, a + 1700) + i * 360, LN).slice(1)); t.move('c1r' + id, true, w); }); },
      3: function (mv) { rest(N, 3, 1); if (!mv) return; var a = L(3, '@three', 0), w = F.fall(2, a, 90); d.swap('c1rt2', 'c1rt2x', w, a + 330);
        d.swap('c1ro', 'c1rx', [[0, OLD], [a + 250, OLD, 'ease-out'], [a + 520, Object.assign({}, OLD, { x: 230, y: -60, rz: 8 }), 'ease-in'], [a + 1050, GONE]], a + 420); },
      4: function (mv) { rest(N, 3, 1); if (!mv) return; var a = L(4, '@nobody', 0); ['t4', 't5'].forEach(function (id, j) { var i = SLOT[id], A = F.tile(i, 0); t.move('c1r' + id, true, [[0, A], [a + j * 120, A, t.IO], [a + 220 + j * 120, F.tile(i, 7), t.IO], [a + 520 + j * 120, F.tile(i, -3), t.IO], [a + 760 + j * 120, A]]); }); },
      5: function (mv) { rest(N, 3, 1); if (!mv) return; var a = L(5, '@gone', 0); t.move('c1rx', true, [[0, GONE], [a, GONE, t.IO], [a + 260, Object.assign({}, GONE, { y: GONE.y - 22, rz: 16 }), t.IO], [a + 640, GONE]]); },
      6: function (mv) { rest(C, 3, 1); t.move('c1r', mv, [[0, N], [330, N, t.IO], [1380, C]]); },
      7: function (mv) { rest(C, 3, 1); if (!mv) return; var a = L(7, '@cannot', 0), A = F.tile(4, 0); t.move('c1rt4', true, [[0, A], [a, A, t.IO], [a + 240, F.tile(4, 7), t.IO], [a + 560, A]]); }
    } };
  };
})();
