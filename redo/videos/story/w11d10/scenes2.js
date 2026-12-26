/* Steps 13 to 15: FlashAttention, do you need this, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY;

  S[14] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 242, 368], P = [['You call a service?', 'A company runs the model', 'You never see blocks', 'A shared start is often cheaper', 2, '@service', '@never', '@cheaper', '#8DA3C4'], ['A model on your laptop?', 'Only you ask it', 'Look at the longest text', 'It needs the memory', 3, '@laptop', '@longest', '@allow', '#7FA487'], ['A server for many people?', 'They ask at the same time', 'These three numbers', 'Running, waiting, cache usage', 4, '@server', '@three', '@daily', '#84749B']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@work') + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: L(1, '@depends') + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], 0, { on: r[4], wait: r[7] }); });
    s += w.block(96, 506, 1088, 72, 'First: how long are your requests really?', SAND[0], SAND[1], { on: 5, now: ['5@real', '5@guess'], wait: '@real' });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Calculate the cache of one token', 'The model alone is not the plan', 2, '@calculate', '@model'],
      ['Measure how long your chats are', 'The maximum says very little', 3, '@measure', '@maximum'],
      ['Look at three numbers', 'Running, waiting, cache usage', 4, '@look', '@running'],
      ['Put the shared text at the start', 'Many chats use the same blocks', 5, '@put', '@same']], [
      ['Buy a larger chip first', 'Read the log before', 6, '@buy', '@log'],
      ['Take the worst case as your limit', 'Most memory stays empty', 7, '@worst', '@empty'],
      ['Raise the limit without a test', 'Paused chats cost time', 8, '@raise', '@paused'],
      ['Allow long texts for everybody', '32,000 tokens take a third', 9, '@allow', '@thirty']]), dy: 2 };
  };
})();
