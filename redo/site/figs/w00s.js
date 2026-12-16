/* w00s · Set up your Mac: the flat figures of the lesson (Origin diagram kit). One function per figure: it gets `phone`
   (the sheet is under 560 px wide) and returns { svg, legend }. Each figure answers one question of its section:
     budget     How much disk and memory does the setup use?        (numbers: bars)
     uvrun      What does `uv run` do before your code starts?      (a path: a flow)
     longinput  What does a long input cost?                        (numbers: bars)
     keypath    Where does a key go, and where does it not go?      (a path: a flow)
     fixorder   Which FAIL do you fix first?                        (a path: three chains)
   The numbers are measured on the test Mac (32 GB, Ollama 0.40.22, qwen3.5:4b): RETROFIT section 12, item 22.
   Every drawing is a mirror image about its centre line C, as far as the idea allows. The accent marks one thing. */
(function () {
  var O = window.Origin;
  function dfs() { var v = parseFloat(O.cssVar('--dfs', '1')); return v === v ? v : 1; }
  function dtw() { var v = parseFloat(O.cssVar('--dtw', '400')); return v === v ? v : 400; }
  function fam() { return O.cssVar('--font-diagram', '"Inter", system-ui, sans-serif'); }
  function tagW(s) { return Math.ceil(O.textW(s, Math.min(900, dtw() + 200) + ' ' + (12.5 * dfs()) + 'px ' + fam())) + 16; }   // the width of O.tag
  function noteW(s, strong) { return O.textW(s, (dtw() + (strong ? 300 : 0)) + ' ' + (13 * dfs()) + 'px ' + fam()); }
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: w, height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* budget · chart. Claim: the course parts use 5.3 GB of disk and 4.5 GB of memory. Reason: question 1, the reader compares the disk and the memory of each course part. Two groups of bars, disk on the left and memory on the right; on a phone, one over the other. The accent is the chat model on the disk, the largest part. */
  function budget(phone) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 190 : 196, MAX = 4.1, kids = [];
    var disk = [['Chat model', 4.0], ['Python libraries', 0.5], ['Postgres image', 0.5], ['Embedding model', 0.3]];
    var mem = [['Chat model', 4.1], ['Embedding model', 0.3], ['Postgres', 0.1]];
    var gw = Math.round(BW + 8 + noteW('4.1 GB', true));    // a group: the longest bar and its value text
    function group(x, y, head, rows, m, mark) {
      kids.push(O.note(x, y, head, { caps: true }));
      rows.forEach(function (r, i) {
        var yy = y + 26 + i * 44, w = r[1] / MAX * BW, val = r[1].toFixed(1) + ' GB';
        kids.push(O.note(x, yy, r[0], { strong: i === 0 }));
        kids.push(mark && i === 0 ? accentBar(x, yy + 10, w, 13) : bar(x, yy + 10, w, 13, m));
        kids.push(O.note(x + w + 8, yy + 21.5, val, { strong: i === 0 }));
      });
    }
    var H;
    if (phone) {
      var x0 = Math.round(C - gw / 2);
      group(x0, 22, 'DISK · 5.3 GB', disk, 'lilac', true);
      group(x0, 22 + 26 + 4 * 44 + 22, 'MEMORY · 4.5 GB', mem, 'butter', false);
      H = 22 + 26 + 4 * 44 + 22 + 26 + 3 * 44 + 4;
    } else {
      var gap = 56, xl = Math.round(C - gap / 2 - gw), xr = Math.round(C + gap / 2);
      group(xl, 24, 'DISK · 5.3 GB', disk, 'lilac', true);
      group(xr, 24, 'MEMORY · 4.5 GB', mem, 'butter', false);
      H = 24 + 26 + 4 * 44 + 4;
    }
    return { svg: O.svg(W, H, 'Bars for disk and memory. Disk, 5.3 GB in total: the chat model 4.0 GB, the Python libraries 0.5 GB, the Postgres image 0.5 GB, the embedding model 0.3 GB. Memory, 4.5 GB in total: the chat model 4.1 GB, the embedding model 0.3 GB, Postgres 0.1 GB.', kids), legend: null };
  }

  /* A chain of objects on one line, with numbered links. objs: [{ x, draw(x, y), tag, sub }], words: one per link. */
  function chain(phone, W, H, y, objs, half, words, now, title, extra) {
    var kids = [];
    objs.forEach(function (o) {
      kids.push(o.draw(o.x, y));
      kids.push(O.tag(o.x, y + 50, o.tag));
    });
    for (var i = 0; i < objs.length - 1; i++) {
      var a = objs[i], b = objs[i + 1], seg = [[a.x + half[i] + 8, y], [b.x - half[i + 1] - 9, y]], m = O.mid(seg, 0.5), on = i + 1 === now;
      // on a phone the link is short, so the step mark goes over the link and the arrow stays clear
      kids.push(O.link(seg, 'call', !on), O.step(m[0], phone ? y - 21 : m[1], i + 1, !on));
      if (!phone) kids.push(O.note(m[0], y - 34, words[i], { anchor: 'middle', strong: on }));
    }
    (extra || []).forEach(function (k) { kids.push(k); });
    return { svg: O.svg(W, H, title, kids), legend: phone ? words.map(function (t, i) { return { n: i + 1, text: t, on: i + 1 === now }; }) : null };
  }

  /* uvrun · system. Claim: uv checks the lock file before each run. Reason: question 6, the lock file, uv, .venv and your file are different kinds of things with a place, and numbered steps on the links. The lock file -> uv -> .venv -> your file. The accent is step 2, the check. */
  function uvrun(phone) {
    var W = phone ? 340 : 700, C = W / 2, d1 = phone ? 42 : 87, d2 = phone ? 126 : 261, y = phone ? 44 : 62, bw = phone ? 46 : 60, bh = phone ? 38 : 46;
    var objs = [
      { x: C - d2, tag: 'uv.lock', draw: function (x, yy) { return O.fDoc(x, yy, 'lilac'); } },
      { x: C - d1, tag: 'uv', draw: function (x, yy) { return O.fBox(x, yy, bw, bh, 'mint', O.glyphs.gear); } },
      { x: C + d1, tag: '.venv', draw: function (x, yy) { return O.fCyl(x, yy, bw - 8, bh + 4, 'butter'); } },
      { x: C + d2, tag: 'your file', draw: function (x, yy) { return O.fBox(x, yy, bw, bh, 'sky', O.glyphs.code); } }
    ];
    var half = [19, bw / 2, (bw - 8) / 2, bw / 2];
    var words = ['reads versions', 'checks, repairs', 'runs your file'];
    return chain(phone, W, phone ? 112 : 130, y, objs, half, words, 2,
      'uv reads the exact library versions from uv.lock. It checks the folder .venv against them and repairs the folder if they do not agree. Then it runs your file with the Python of .venv.');
  }

  /* longinput · chart. Claim: a long input needs 2 GB more memory and 100 seconds. Reason: question 1, the memory after a short and a long input, the growth and the time to compare. The memory of the chat model after a short question and after a long document. The accent is the growth. */
  function longinput(phone) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 420, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var w1 = Math.round(4.1 / 6.1 * BW);
    var rows = [['A short question', '4.1 GB · answer in 0.2 s', w1], ['A document of 53,000 tokens', '6.1 GB · answer in 100 s', BW]];
    rows.forEach(function (r, i) {
      var y = 26 + i * (phone ? 66 : 58);
      kids.push(O.note(x0, y, r[0], { strong: i === 1 }));
      if (phone) kids.push(O.note(x0, y + 44, r[1], { strong: i === 1 }));
      else kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: i === 1 }));
      kids.push(bar(x0, y + 8, r[2], 16, 'butter'));
      if (i === 1) kids.push(accentBar(x0 + w1, y + 8, BW - w1, 16));
    });
    var H = phone ? 26 + 66 + 44 + 14 : 26 + 58 + 24 + 14;
    return { svg: O.svg(W, H, 'Two bars for the memory of the chat model. After a short question: 4.1 GB, and the answer came in 0.2 seconds. After a document of 53,000 tokens: 6.1 GB, and the answer came in 100 seconds. The 2 GB of growth has the accent colour.', kids), legend: null };
  }

  /* keypath · system. Claim: a key stays in memory, from your keyboard to the paid API. Reason: question 6, you, the shell session, your code and the paid API are different kinds of things with a place, and numbered steps on the links. You, then the shell session, then your code, then the paid API. Under the path: the three places that never hold the key. The accent is step 1, the hidden input. */
  function keypath(phone) {
    var W = phone ? 340 : 700, C = W / 2, d1 = phone ? 42 : 87, d2 = phone ? 126 : 261, y = phone ? 46 : 64, bw = phone ? 46 : 60, bh = phone ? 38 : 46;
    var objs = [
      { x: C - d2, tag: 'you', draw: function (x, yy) { return O.character(x, yy + 30, 'student', phone ? 0.95 : 1.1, { flat: true }); } },
      { x: C - d1, tag: phone ? 'shell' : 'shell session', draw: function (x, yy) { return O.fBox(x, yy, bw, bh, 'butter', O.glyphs.queue); } },
      { x: C + d1, tag: phone ? 'code' : 'your code', draw: function (x, yy) { return O.fBox(x, yy, bw, bh, 'sky', O.glyphs.code); } },
      { x: C + d2, tag: 'paid API', draw: function (x, yy) { return O.fChip(x, yy); } }
    ];
    var half = [phone ? 18 : 21, bw / 2, bw / 2, 25];
    var words = ['hidden input', 'in memory', 'one call'];
    var ny = y + (phone ? 86 : 92), gapx = phone ? 96 : 120;
    var extra = [O.tag(C - gapx, ny, 'no file', { tone: 'bad' }), O.tag(C, ny, 'no log', { tone: 'bad' }), O.tag(C + gapx, ny, 'no screen', { tone: 'bad' })];
    return chain(phone, W, ny + 22, y, objs, half, words, 1,
      'You type the key with hidden input into one shell session. The key is a value in the memory of that session. Your code reads it and sends it in one call to the paid API. No file, no log and no screen holds the key.', extra);
  }

  /* fixorder · flow. Claim: one FAIL at the start of a row causes the FAIL lines after it. Reason: question 5, each row of checks goes forward in order, and one failure stops the checks after it. Three chains of doctor checks. In the middle chain the first check fails, so the two after it fail too. The accent is the failed first check, the one line to fix. */
  function fixorder(phone) {
    var W = phone ? 340 : 700, C = W / 2, kids = [];
    var rows = phone
      ? [['Homebrew', 'uv', 'Python 3.13'], ['Ollama', 'model', 'test chat'], ['engine', 'Postgres', 'pgvector']]
      : [['Homebrew', 'uv', 'Python 3.13 in .venv'], ['Ollama app', 'model pulled', 'test chat'], ['container engine', 'Postgres', 'pgvector']];
    var d = phone ? 112 : 220, xs = [C - d, C, C + d], y0 = phone ? 24 : 26, dy = phone ? 54 : 56;
    rows.forEach(function (r, i) {
      var y = y0 + i * dy, bad = i === 1;
      r.forEach(function (t, j) {
        kids.push(O.tag(xs[j], y, bad && j === 0 ? t + ': FAIL' : t, { tone: bad ? (j === 0 ? 'bad' : 'quiet') : 'plain' }));
        if (j < 2) {
          var wa = tagW(bad && j === 0 ? t + ': FAIL' : t), wb = tagW(r[j + 1]);
          kids.push(O.link([[xs[j] + wa / 2 + 6, y], [xs[j + 1] - wb / 2 - 8, y]], bad ? 'ref' : 'call', true));
        }
      });
    });
    // the accent: the one line to fix, marked over the failed check
    var yb = y0 + dy;
    kids.push(O.step(xs[0], yb - (phone ? 27 : 28), 1));
    return { svg: O.svg(W, y0 + 2 * dy + 20, 'Three rows of doctor checks. Row one: Homebrew, then uv, then Python 3.13 in .venv. Row two: the Ollama app fails, so the model check and the test chat after it fail too. Row three: the container engine, then Postgres, then pgvector. Fix the first FAIL of a row.', kids),
      legend: [{ n: 1, text: 'fix this line first', on: true }] };
  }

  window.LESSON_FIGS = { budget: budget, uvrun: uvrun, longinput: longinput, keypath: keypath, fixorder: fixorder };
})();
