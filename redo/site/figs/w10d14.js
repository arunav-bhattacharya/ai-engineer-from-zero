/* w10d14 · Guards and audit rules: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from labs/w10/guard_compare.py (five runs) and labs/w10/erase_request.py. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* place · flow with a side path, flat. Claim: a tool result can get to the model with no check. Reason: one message moves forward through stages, and nobody answers it (question 5). The accent is the tool result. */
  function place(phone) {
    var s = K.size(phone), kids = [], aria = 'A message goes to an input guard, then to your model, then to an output guard, then to the user. A tool result goes to the model from the side, and no guard reads it.';
    var b = [['Message', 'peach'], ['Guard', 'mint'], ['Your model', 'sky'], ['Guard', 'mint'], ['Reply', 'peach']];
    if (!phone) {
      var bw = 108, gap = 28, x0 = s.C - 2 * (bw + gap), y = 34;
      b.forEach(function (t, i) {
        var x = x0 + i * (bw + gap);
        if (i) kids.push(O.link([[x - bw / 2 - gap + 4, y], [x - bw / 2 - 7, y]], 'call', false));
        kids.push(K.cell(x, y, bw, 42, t[1], t[0], { r: 7 }));
      });
      kids.push(O.link([[s.C, 116], [s.C, 64]], 'call', false), K.cell(s.C, 138, 220, 40, 'accent', 'Tool result: no guard', { strong: true, r: 7 }));
      return { svg: O.svg(s.W, 172, aria, kids), legend: null };
    }
    var w = 132, xl = 82, xr = 258, dy = 72;
    b.forEach(function (t, i) {
      var yy = 32 + i * dy;
      if (i) kids.push(O.link([[xl, yy - dy + 25], [xl, yy - 28]], 'call', false));
      kids.push(K.cell(xl, yy, w, 42, t[1], t[0], { r: 7 }));
    });
    var ym = 32 + 2 * dy;
    kids.push(O.link([[xr - w / 2 - 4, ym], [xl + w / 2 + 8, ym]], 'call', false), K.cell(xr, ym, w, 48, 'accent', 'Tool result', { s: 'no guard', r: 7 }));
    return { svg: O.svg(s.W, 32 + 4 * dy + 33, aria, kids), legend: null };
  }

  /* score · chart, flat. Claim: the small model catches 28 of 30, and the rules catch 11. Reason: the reader compares six counts on one scale (question 1). The accent is the 11. */
  function score(phone) {
    function bars(list, m) {
      return function (cx, top, w, kids) {
        var BW = w - 44, x = cx - BW / 2;
        list.forEach(function (r, i) {
          var y = top + 14 + i * 52;
          kids.push(O.note(x, y, r[0], { strong: !!r[2] }), O.note(x + BW, y, r[3] || String(r[1]), { anchor: 'end', strong: !!r[2] }), K.rect(x, y + 8, BW, 14, 'stone'), K.rect(x, y + 8, BW * r[1] / 30, 14, r[2] ? 'accent' : m));
        });
      };
    }
    return K.panels(phone, [
      { cap: 'BAD MESSAGES CAUGHT, OF 30', h: 160, draw: bars([['six rules', 11, true], ['qwen3.5:4b', 28], ['qwen3.5:9b', 28]], 'mint') },
      { cap: 'FAIR MESSAGES BLOCKED, OF 30', h: 160, draw: bars([['six rules', 4], ['qwen3.5:4b', 4, false, '4 or 5'], ['qwen3.5:9b', 2]], 'peach') }
    ], 'Two groups of bars. Bad messages caught, of 30: the six rules catch 11, qwen3.5 4b catches 28, and qwen3.5 9b catches 28. Fair messages blocked, of 30: the rules block 4, the 4b model blocks 4 or 5, and the 9b model blocks 2.');
  }

  /* closed · flow with branches, flat. Claim: only a clear ALLOW passes. Reason: one answer goes to one of four ends, a decision (question 5). The accent is the one open way. */
  function closed(phone) {
    if (!phone) return K.fan(false, { t: 'What comes back from the guard', m: 'sky' }, null, [
      { t: 'ALLOW', m: 'accent', tag: 'passes' }, { t: 'a bad label', tag: 'blocked', stop: true }, { t: 'other text', tag: 'blocked', stop: true }, { t: 'no answer', tag: 'blocked', stop: true }
    ], 'Four things can come back from the guard. A clear ALLOW passes. A bad label, other text, and no answer are all blocked.');
    var s = K.size(true), kids = [K.cell(s.C, 30, 290, 40, 'sky', 'What comes back from the guard', { r: 7, strong: true })];
    [['ALLOW', 'passes', 'accent'], ['a bad label', 'blocked', 'stone'], ['other text', 'blocked', 'stone'], ['no answer', 'blocked', 'stone']].forEach(function (r, i) {
      var y = 92 + i * 52;
      kids.push(K.cell(s.C - 85, y, 120, 36, r[2], r[0], { r: 7, strong: !i }), O.link([[s.C - 19, y], [s.C + 22, y]], i ? 'ref' : 'call', i > 0), K.cell(s.C + 85, y, 120, 36, i ? 'gone' : 'mint', r[1], { r: 7 }));
    });
    return { svg: O.svg(s.W, 276, 'Four things can come back from the guard. A clear ALLOW passes. A bad label, other text, and no answer are all blocked.', kids), legend: null };
  }

  /* bytes · compare, flat. Claim: 0 rows in the table, and 17 matches in the file. Reason: the same four files at three moments (question 3). It is not a chart, because the question is zero or not zero, and not which number is larger. The accent is the store after the delete. */
  function bytes(phone) {
    function files(v, on) {
      return function (cx, top, w, kids) {
        ['store', 'traces', 'payments', 'backup'].forEach(function (f, i) {
          var y = top + 18 + i * 40, hot = on && !i, none = v[i] === 0;
          kids.push(K.cell(cx, y, w - 36, 32, hot ? 'accent' : none ? 'gone' : 'lilac', f + ': ' + v[i], { r: 6, strong: hot }));
        });
      };
    }
    return K.panels(phone, [
      { cap: 'BEFORE', h: 162, draw: files([17, 2, 1, 17]) },
      { cap: '0 ROWS IN THE TABLES', h: 162, draw: files([17, 2, 1, 17], true) },
      { cap: 'FULL ERASE', h: 162, draw: files([0, 0, 1, 17]) }
    ], 'Three moments, with the number of matches in four files. Before: store 17, traces 2, payments 1, backup 17. After the delete, the tables have 0 rows, but the numbers are the same, and the store still has 17. After the full erase: store 0, traces 0, payments 1 and backup 17.');
  }

  /* chain · flow, flat. Claim: each company that gets health data needs a contract. Reason: one prompt moves from company to company, and the text gives them no other place (question 5). The accent is the last company, which people forget. */
  function chain(phone) {
    return K.flow(phone, [
      { t: 'The clinic', s: 'covered entity', m: 'peach' },
      { t: 'Your company', s: 'business associate', m: 'sky' },
      { t: 'Model provider', s: 'subcontractor', m: 'accent' }
    ], ['contract', 'contract'], 'A chain of three companies. The clinic is the covered entity. It has a contract with your company, the business associate. Your company has a contract with the model provider, the subcontractor.');
  }

  /* link · compare, flat. Claim: a deleted line breaks the chain. Reason: the same log in two versions (question 3). The accent is the entry that points at nothing. */
  function link(phone) {
    function log(rows) {
      return function (cx, top, w, kids) {
        rows.forEach(function (r, i) {
          var y = top + 20 + i * 64;
          if (i) kids.push(O.link([[cx, y - 21], [cx, y - 41]], rows[i - 1][1] === 'gone' || r[1] === 'gone' ? 'ref' : 'call', false));
          kids.push(K.cell(cx, y, Math.min(w - 40, 250), 34, r[1], r[0], { r: 6, strong: r[1] === 'accent' }));
        });
      };
    }
    return K.panels(phone, [
      { cap: 'AS WRITTEN', h: 172, draw: log([['entry 1', 'lilac'], ['entry 2, after 1', 'lilac'], ['entry 3, after 2', 'lilac']]) },
      { cap: 'ENTRY 2 DELETED', h: 172, draw: log([['entry 1', 'lilac'], ['no entry', 'gone'], ['entry 3, after 2', 'accent']]) }
    ], 'The same log in two versions. As written: entry 1, then entry 2 that points at entry 1, then entry 3 that points at entry 2. With entry 2 deleted, entry 3 still points at entry 2, which is not there. So the check finds the gap.');
  }

  window.LESSON_FIGS = { place: place, score: score, closed: closed, bytes: bytes, chain: chain, link: link };
})();
