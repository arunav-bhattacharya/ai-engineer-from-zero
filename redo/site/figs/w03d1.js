/* w03d1 · Setup and first API call: the flat figures of the lesson page (Origin diagram kit).
   Each function gets `phone` and returns { svg, legend }. figs/mount.js puts each one in its sheet (.o-sheet[data-fig]).
   A wide drawing is 700 units, a phone drawing 340. Each drawing is a mirror image about its centre line, with one accent.
   The numbers come from the test Mac of the course (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin;
  function dfs() { var v = parseFloat(O.cssVar('--dfs', '1')); return v === v ? v : 1; }
  function dtw() { var v = parseFloat(O.cssVar('--dtw', '400')); return v === v ? v : 400; }
  function fam() { return O.cssVar('--font-diagram', '"Inter", system-ui, sans-serif'); }
  function noteW(s, strong) { return O.textW(s, (dtw() + (strong ? 300 : 0)) + ' ' + (13 * dfs()) + 'px ' + fam()); }
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: w, height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* onecall · system. Claim: one call is one request and one reply. Reason: question 6, your code and the model are two different things with a place, and the request and the reply are numbered steps. Your code and the model, with the request over the reply. The accent is step 2, the reply. */
  function onecall(phone) {
    var W = phone ? 340 : 700, C = W / 2, d = phone ? 100 : 170, y = phone ? 44 : 64, bw = phone ? 46 : 60, bh = phone ? 38 : 46, kids = [];
    kids.push(O.fBox(C - d, y, bw, bh, 'sky', O.glyphs.code), O.tag(C - d, y + 52, 'your code'));
    kids.push(O.fChip(C + d, y), O.tag(C + d, y + 52, 'model'));
    var x0 = C - d + bw / 2 + 8, x1 = C + d - 25 - 9, off = phone ? 20 : 40;
    var req = [[x0, y - 12], [x1, y - 12]], rep = [[C + d - 25 - 8, y + 12], [C - d + bw / 2 + 9, y + 12]];
    kids.push(O.link(req, 'call', true), O.step(C - off, y - 12, 1, true));
    kids.push(O.link(rep, 'reply', false), O.step(C + off, y + 12, 2));
    if (!phone) {
      kids.push(O.note(C, y - 32, 'model · messages', { anchor: 'middle' }));
      kids.push(O.note(C, y + 41, 'text · stop reason · tokens', { anchor: 'middle', strong: true }));
    }
    return { svg: O.svg(W, y + 72, 'Your code sends one request to the model: the model name and the messages. The model sends one reply: the text, the stop reason and the token counts.', kids),
      legend: phone ? [{ n: 1, text: 'request: model, messages' }, { n: 2, text: 'reply: text, stop reason, tokens', on: true }] : null };
  }

  /* paths · system. Claim: one function calls three providers in two formats. Reason: question 6, one function sits over three providers, and its links show the two formats. chat() at the top, three providers under it. Ollama and OpenAI share one format. The accent is the default path. */
  function paths(phone) {
    var W = phone ? 340 : 700, C = W / 2, d = phone ? 110 : 200, yt = 60, yb = 158, bw = 60, bh = 46, kids = [];
    kids.push(O.tag(C, 16, 'chat() in llm.py'), O.fBox(C, yt, bw, bh, 'sky', O.glyphs.code));
    var names = ['Ollama', 'OpenAI', 'Claude'], xs = [C - d, C, C + d];
    xs.forEach(function (x, i) {
      kids.push(O.fChip(x, yb), O.tag(x, yb + 48, names[i]));
      var seg = O.trim([C + (i - 1) * 16, yt + bh / 2], [x, yb - 25], 8, 9), on = i === 0;
      kids.push(O.link(seg, 'call', !on));
      if (on) { var m = O.mid(seg, 0.5); kids.push(O.step(m[0], m[1], 1)); }
    });
    var yl = yb + 68, yn = yb + 88;
    kids.push(O.link([[C - d - 30, yl], [C + 30, yl]], 'ref', true), O.note(C - d / 2, yn, 'Chat Completions', { anchor: 'middle' }));
    kids.push(O.link([[C + d - 30, yl], [C + d + 30, yl]], 'ref', true), O.note(C + d, yn, 'Messages API', { anchor: 'middle' }));
    return { svg: O.svg(W, yn + 12, 'The function chat in llm.py calls one of three providers. Ollama, the local model, is the default path. Ollama and OpenAI use the Chat Completions format. Claude uses the Messages API.', kids),
      legend: [{ n: 1, text: 'the default path: the local model, no key', on: true }] };
  }

  /* cap · chart. Claim: the thinking used all 60 tokens, so no answer came. Reason: question 1, the reader compares the parts of one cap in two runs. One cap of 60 tokens, two runs. With thinking on, the thinking fills the cap. The accent is that bar. */
  function cap(phone) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 420, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var wa = Math.round(36 / 60 * BW);
    var rows = [['Thinking on', '60 thinking · 0 answer', BW, true], ['Thinking off', '36 answer · 24 not used', wa, false]];
    kids.push(O.note(C, 18, 'ONE CAP · 60 TOKENS', { anchor: 'middle', caps: true }));
    rows.forEach(function (r, i) {
      var y = 50 + i * (phone ? 66 : 58);
      kids.push(O.note(x0, y, r[0], { strong: r[3] }));
      if (phone) kids.push(O.note(x0, y + 44, r[1], { strong: r[3] }));
      else kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, r[2], 16) : bar(x0, y + 8, r[2], 16, 'mint'));
    });
    var H = phone ? 50 + 66 + 44 + 14 : 50 + 58 + 24 + 14;
    return { svg: O.svg(W, H, 'Two bars for one cap of 60 tokens. With thinking on, the thinking used all 60 tokens, and no answer came. With thinking off, the answer used 36 tokens, and 24 tokens were not used.', kids), legend: null };
  }

  /* sdkstop · system. Claim: the SDK stops the call before a request leaves. Reason: question 6, your code, the SDK and the API are different kinds of things with a place, and numbered steps on the links. Your code -> the SDK -> the Claude API. The call stops in the SDK, so the second link is dotted. The accent is step 1. */
  function sdkstop(phone) {
    var W = phone ? 340 : 700, C = W / 2, d = phone ? 112 : 210, y = phone ? 46 : 64, bw = phone ? 46 : 60, bh = phone ? 38 : 46, kids = [];
    kids.push(O.fBox(C - d, y, bw, bh, 'sky', O.glyphs.code), O.tag(C - d, y + 50, 'your code'));
    kids.push(O.fBox(C, y, bw, bh, 'mint', O.glyphs.gear), O.tag(C, y + 50, 'SDK'));
    kids.push(O.fChip(C + d, y), O.tag(C + d, y + 50, phone ? 'Claude' : 'Claude API'));
    kids.push(O.tag(C, y + 80, 'TypeError', { tone: 'bad' }));
    var s1 = [[C - d + bw / 2 + 8, y], [C - bw / 2 - 9, y]], s2 = [[C + bw / 2 + 8, y], [C + d - 25 - 9, y]];
    var m1 = O.mid(s1, 0.5), m2 = O.mid(s2, 0.5);
    kids.push(O.link(s1, 'call', false), O.step(m1[0], phone ? y - 21 : y, 1));
    kids.push(O.link(s2, 'ref', true), O.step(m2[0], phone ? y - 21 : y, 2, true));
    if (!phone) {
      kids.push(O.note(m1[0], y - 20, 'temperature=0.7', { anchor: 'middle', strong: true }));
      kids.push(O.note(m2[0], y - 20, 'no request', { anchor: 'middle' }));
    }
    return { svg: O.svg(W, y + 102, 'Your code calls the SDK with a temperature of 0.7. The SDK raises a TypeError. No request goes to the Claude API.', kids),
      legend: phone ? [{ n: 1, text: 'temperature=0.7', on: true }, { n: 2, text: 'no request leaves' }] : null };
  }

  window.LESSON_FIGS = { onecall: onecall, paths: paths, cap: cap, sdkstop: sdkstop };
})();
