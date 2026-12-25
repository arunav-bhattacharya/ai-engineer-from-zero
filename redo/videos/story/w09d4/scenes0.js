/* Step 1, the opening, in the studio look: the app asks a question with no amount, the customer says yes, and the gate lets a payment through that is ten times too large. Then the yes names the amount: the large payment hits the door, and the right one goes through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.gate;
  var CUSTOMER = { pose: 'phone', top: '#5F7FB0', topD: '#4C6893', hair: '#B9BBC2', cut: 'crop', beard: 1, skin: '#E3B796', skinD: '#CB9D7B', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 968, y: 420, z: -260, ry: -58, rx: -14 }, P1 = { x: 938, y: 384, z: -90, ry: -36, rx: -14, s: .84 }, P2 = { x: 928, y: 398, z: -90, ry: -36, rx: -14, s: .84 }, IN = -232, OUT = 250;
  S[1] = function () {
    var s = t.light();
    s += t.person('g1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('g1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@pays' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(G.html('g1'), { on: 0 }, 'g1m');
    s += t.sheet(300, 44, 330, 132, 'Bill app', { on: 1, off: 6, wait: '@asks' }) + t.words(331, 128, 31, ['Pay City Power?'], { on: 1, off: 6, wait: '@city' });
    s += t.says(300, 206, ['Yes'], { on: 1, off: 6, wait: '@yes' }, { size: 30, tail: 34 });
    s += t.tag(318, 330, 'The bill', '$84.20', { on: 2, off: 6, wait: '@bill' }) + t.tag(318, 392, 'Paid', '$842.00', { on: 3, off: 6, wait: '@eight' }) + t.stamp(562, 168, 'No amount', { on: 4, off: 6, wait: '@amount' }, -5) + t.note(800, 612, 'Nobody compared the two', { on: 5, off: 6, wait: '@compared' });
    s += t.name(84, 86, ['Human', 'approval'], ['Stop, show the exact request,', 'and run only that'], { on: 6, wait: '@approval' }, '@stops', 112);
    s += t.promise(92, 470, [['What a yes must hold', '@hold'], ['What code checks', '@checks'], ['Where to add this stop', '@add']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 122, z: P.z - 120 }; };
    function rest(P, q) { t.move('g1g', false, [[0, P]]); t.move('g1f', false, [[0, foot(P)]]); G.set('g1', q); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, { big: null, ok: null }); },
      1: function (mv) { rest(P1, { yes: 1 }); t.move('g1g', mv, [[0, P0, t.OUT], [1500, P1]]); t.move('g1f', mv, [[0, foot(P0), t.OUT], [1500, foot(P1)]]); t.move('g1yes', mv, t.drop(G.yes(), L(1, '@yes', 0) + 250, 620, 180));
        if (mv) ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(P1, { yes: 1 }); },
      3: function (mv) { rest(P1, { yes: 1, up: 1, big: OUT }); if (!mv) return; var a = L(3, '@pays', 200); t.move('g1big', true, [[0, G.gone], [60, Object.assign(G.big(IN), { s: .001 }), t.OUT], [480, G.big(IN)], [a + 300, G.big(IN), t.IO], [a + 1500, G.big(OUT)]]); t.move('g1door', true, [[0, G.door(0)], [a - 60, G.door(0), t.IO], [a + 420, G.door(1)]]); },
      4: function () { rest(P1, { yes: 1, up: 1, big: OUT }); },
      5: function (mv) { rest(P1, { yes: 1, up: 1, big: OUT }); var a = L(5, '@yes', 0); t.move('g1yes', mv, [[0, G.yes()], [a, G.yes(), t.OUT], [a + 260, G.yes(34), t.IO], [a + 700, G.yes()]]); },
      6: function (mv) { rest(P2, { yes: 2, ok: OUT, big: IN - 30 }); if (!mv) return; var a = Math.max(1000, L(6, '@stops', 0)), b = L(6, '@shows', 0), c = L(6, '@pays', 0);
        t.move('g1g', true, [[0, P1], [300, P1, t.IO], [1200, P2]]); t.move('g1f', true, [[0, foot(P1)], [300, foot(P1), t.IO], [1200, foot(P2)]]);
        t.move('g1yes', true, [[0, G.yes(), t.IN], [300, Object.assign(G.yes(20), { s: .001 })]]);
        t.move('g1big', true, [[0, G.big(OUT), t.IO], [420, Object.assign(G.big(OUT), { s: .001 })], [430, Object.assign(G.big(IN), { s: .001 }), t.OUT], [820, G.big(IN)], [a, G.big(IN), t.IN], [a + 300, G.big(-104), t.OUT], [a + 760, Object.assign(G.big(IN - 30, 0), {})]]);
        t.move('g1yn', true, t.drop(G.yes(), b, 560, 150)); t.move('g1ok', true, [[0, G.gone], [c - 420, Object.assign(G.ok(-70), { s: .001, z: 40 }), t.OUT], [c, Object.assign(G.ok(-70), { z: 40 }), t.IO], [c + 1200, G.ok(OUT)]]); t.move('g1door', true, [[0, G.door(1), t.IN], [380, G.door(0)], [c + 60, G.door(0), t.IO], [c + 420, G.door(1)]]); },
      7: function () { rest(P2, { yes: 2, ok: OUT, big: IN - 30, up: 1 }); }
    } };
  };
})();
