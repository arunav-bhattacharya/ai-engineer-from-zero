/* Step 1, the opening, in the studio look: a customer asks about a payment, and the app says that it does not exist. The app stands on a board with its three services, and the bank gave no answer. Then a glass cover makes this fault on purpose */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.sv;
  var CUSTOMER = { pose: 'phone', top: '#A9744F', topD: '#8C5D3D', hair: '#D0B17A', cut: 'crop', wears: 'hoodie', skin: '#E3B594', skinD: '#CC9A78', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 900, y: 420, z: -300, ry: 40, rx: -30 }, P1 = { x: 922, y: 408, z: -60, ry: -20, rx: -22, s: .92 }, P2 = { x: 922, y: 408, z: -60, ry: -14, rx: -22, s: .92 };
  S[1] = function () {
    var s = t.light();
    s += t.person('p1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('p1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@not' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(G.html('v1'), { on: 0 }, 'v1m');
    s += t.says(296, 40, ['My payment failed.', 'What now?'], { on: 1, off: 5, wait: '@failed' }, { size: 28, tail: 34 });
    s += t.sheet(330, 172, 300, 160, 'Your app', { on: 2, off: 5, wait: '@says' }) + t.words(361, 256, 30, ['This payment', 'does not exist'], { on: 2, off: 5, wait: '@not' });
    s += t.tag(760, 96, 'Bank service', 'slow, no answer', { on: 3, off: 4, wait: '@slow' }) + t.tag(760, 96, 'In the tests', 'each service answers', { on: 4, off: 5, wait: '@tests' });
    s += t.name(84, 86, ['Fault', 'injection'], ['Break one thing on purpose,', 'before it breaks by itself'], { on: 5, wait: '@fault' }, '@break', 112);
    s += t.promise(92, 478, [['Four breaks', '@four'], ['What a good app does', '@good'], ['What a solved case costs', '@costs']], 6);
    var B = G.all('base'), BAD = Object.assign(G.all('base'), { bank: 'bad' });
    function rest(P, st, c) { t.move('v1g', false, [[0, P]]); G.set('v1', st, c); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, B); },
      1: function (mv) { rest(P1, B); t.move('v1g', mv, [[0, P0, t.OUT], [1700, P1]]); if (mv) ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(P1, B); },
      3: function (mv) { rest(P1, BAD); if (mv) G.turn('v1', 'bank', 'base', 'bad', L(3, '@bank', 0)); },
      4: function (mv) { rest(P1, G.all('ok')); if (!mv) return; var a = L(4, '@tests', 0); G.turn('v1', 'bank', 'bad', 'ok', a); G.turn('v1', 'rules', 'base', 'ok', a + 220); G.turn('v1', 'model', 'base', 'ok', a + 440); },
      5: function (mv) { rest(P2, Object.assign(G.all('ok'), { bank: 'bad' }), 'bank'); if (!mv) return; var a = L(5, '@break', 0); t.move('v1g', true, [[0, P1], [200, P1, t.IO], [1200, P2]]); G.cover('v1', 'bank', a); G.turn('v1', 'bank', 'ok', 'bad', a + 620); },
      6: function () { rest(P2, Object.assign(G.all('ok'), { bank: 'bad' }), 'bank'); }
    } };
  };
})();
