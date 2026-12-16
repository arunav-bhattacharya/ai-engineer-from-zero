/* w09d15 · A code-review agent that starts from a webhook: the flat figures of the lesson page. One figure for each part; the kind comes
   from the text (figs/kinds.js). The numbers come from the labs of the lesson. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: the hook only starts the work, and the worker does it. Reason: one event moves through four programs (question 5). The programs also have places, and the lesson diagram shows them; here the order is the point. The accent is the program that does the work. */
  function path(phone) {
    return K.flow(phone, [{ t: 'sender', s: 'GitHub', m: 'stone', under: 'waits 10 seconds' }, { t: 'hook', s: 'checks, replies', m: 'sky', under: 'no model here' }, { t: 'Temporal', s: 'keeps the steps', m: 'lilac' }, { t: 'worker', s: 'git and model', m: 'accent', under: 'takes its time' }],
      [], 'One event moves through four programs. The sender, GitHub, waits 10 seconds at most. The hook checks the event and replies, with no model. Temporal keeps the steps. The worker runs git and the model, and it takes the time that it needs.');
  }

  /* sign · compare. Claim: one changed character gives another signature. Reason: the same thing in two versions (question 3). The accent is the signature that does not agree. */
  function sign(phone) {
    function draw(body, sig, bad) {
      return function (cx, top, w, kids) {
        var bw = Math.min(w - 40, 260);
        kids.push(K.cell(cx, top + 20, bw, 34, 'peach', body, { r: 7 }), O.link([[cx, top + 42], [cx, top + 72]], 'call', true), O.note(cx + 12, top + 61, 'with the secret'),
          K.cell(cx, top + 98, bw, 34, bad ? 'accent' : 'mint', 'sha256=' + sig, { r: 7, strong: bad }), K.mid(cx, top + 138, bad ? 'not the value in the header: 403' : 'agrees with the header: 202'));
      };
    }
    return K.panels(phone, [{ cap: 'THE BODY THAT WAS SIGNED', h: 150, draw: draw('Hello, World!', '757107ea…') }, { cap: 'ONE CHANGED CHARACTER', h: 150, draw: draw('Hello, World?', '319468fd…', true) }],
      'Two panels with the same secret. The body Hello, World! gives a signature that starts with 757107ea. It agrees with the header, so the hook replies 202. The body Hello, World? gives a signature that starts with 319468fd. It does not agree, so the hook replies 403.');
  }

  /* twice · sequence. Claim: the second delivery finds the first review. Reason: two parties in turns, and the order matters (question 4). The accent is the second reply. */
  function twice(phone) {
    return K.seq(phone, ['sender', 'hook'], [
      { from: 0, t: 'commit 4f6d6c2' },
      { from: 1, t: '202 started', kind: 'reply' },
      { from: 0, t: 'commit 4f6d6c2 again' },
      { from: 1, t: '200 already known', kind: 'reply', on: true }
    ], 'The sender and the hook in turns. The sender delivers the commit 4f6d6c2, and the hook replies 202, started. The sender delivers the same commit again, and the hook replies 200, already known.');
  }

  /* header · anatomy. Claim: the header says where the hunk is and how long it is. Reason: one text and its parts (question 2). The accent is the part that gives the line numbers of the new file. */
  function header(phone) {
    return K.anatomy(phone, [
      { t: '@@', s: 'a hunk starts', m: 'stone' },
      { t: '-42,2', s: 'old file: from line 42, 2 lines', m: 'peach' },
      { t: '+42,3', s: 'new file: from line 42, 3 lines', m: 'accent' },
      { t: '@@', s: 'the numbers end', m: 'stone' },
      { t: 'def to_cents(usd):', s: 'the function above the hunk', m: 'lilac' }
    ], 'The parts of one header. Two at signs start the hunk. Minus 42 comma 2: in the old file, from line 42, 2 lines. Plus 42 comma 3: in the new file, from line 42, 3 lines. Two at signs end the numbers. Then comes the function above the hunk.');
  }

  /* crash · compare. Claim: after a crash, only the lost steps run again. Reason: the same four steps in two workers (question 3). The accent is the steps that run again. */
  function crash(phone) {
    function steps(list) {
      return function (cx, top, w, kids) {
        var bw = Math.min(w - 40, 260);
        list.forEach(function (l, i) { kids.push(K.cell(cx, top + 18 + i * 40, bw, 32, l[1], l[0], { r: 7, strong: l[1] === 'accent' })); });
      };
    }
    return K.panels(phone, [
      { cap: 'WORKER 1, KILLED', h: 166, draw: steps([['git diff: done', 'mint'], ['hunk 1: lost', 'stone'], ['hunk 2: lost', 'stone'], ['hunk 3: not started', 'gone']]) },
      { cap: 'WORKER 2', h: 166, draw: steps([['git diff: not run again', 'gone'], ['hunk 1: attempt 2', 'accent'], ['hunk 2: attempt 2', 'accent'], ['hunk 3: attempt 1', 'mint']]) }
    ], 'Two workers and four steps. Worker 1 finished git diff. It lost hunk 1 and hunk 2 when we killed it, and hunk 3 had not started. Worker 2 does not run git diff again. It runs hunk 1 and hunk 2 as attempt 2, and hunk 3 as attempt 1.');
  }

  /* score · chart. Claim: the small model finds more faults, because it reports almost everything. Reason: four counts on one scale (question 1). The accent is the false alarms of the small model. */
  function score(phone) {
    return K.rows(phone, 'REVIEWS WITH A REPORT, OF 36', [['9b: faults found', '19', 19 / 36], ['9b: false alarms', '2', 2 / 36, false, 'peach'], ['4b: faults found', '33', 33 / 36], ['4b: false alarms', '28', 28 / 36, true]],
      'Four bars, each of 36 reviews. The 9b model found 19 faults, and it gave 2 false alarms. The 4b model found 33 faults, and it gave 28 false alarms.');
  }

  window.LESSON_FIGS = { path: path, sign: sign, twice: twice, header: header, crash: crash, score: score };
})();
