/* pyd4 · Projects and tooling: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The files and the rule come from part 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* lock · flow. Claim: two files go into git, and .venv is built again from the lock file. Reason: the project moves from your Mac
     through git to a teammate (question 5). The accent is uv.lock, which holds the exact versions. */
  function lock(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 30;
    var cols = phone ? [[C, 40], [C, 226], [C, 372]] : [[C - 230, 40], [C, 40], [C + 230, 40]];
    var w = phone ? 200 : 150;
    function files(cx, top, cap, list, skip) {
      kids.push(K.caps(cx, top, cap));
      list.forEach(function (f, i) { kids.push(K.cell(cx, top + 30 + (i + (skip || 0)) * 40, w, bh, f[1], f[0], { r: 5, code: true, strong: f[1] === 'accent' })); });
    }
    files(cols[0][0], cols[0][1], 'YOUR MAC', [['pyproject.toml', 'lilac'], ['uv.lock', 'accent'], ['.venv', 'gone']]);
    files(cols[1][0], cols[1][1], 'GIT', [['pyproject.toml', 'lilac'], ['uv.lock', 'accent']]);
    files(cols[2][0], cols[2][1], phone ? 'TEAMMATE' : 'TEAMMATE MAC', [['.venv', 'mint']], phone ? 0 : 1);
    if (!phone) {
      kids.push(O.link([[C - 230 + w / 2 + 5, 110], [C - w / 2 - 8, 110]], 'call', false), K.mid(C - 115, 98, 'commit'));
      kids.push(O.link([[C + w / 2 + 5, 110], [C + 230 - w / 2 - 8, 110]], 'call', false), K.mid(C + 115, 98, 'uv sync'));
      kids.push(K.mid(C - 230, 178, 'never in git'), K.mid(C + 230, 144, 'the same versions'));
      return { svg: O.svg(s.W, 192, 'Your Mac holds pyproject.toml, uv.lock and .venv. Only pyproject.toml and uv.lock go into git; .venv never does. On the Mac of a teammate, uv sync builds .venv again from uv.lock, with exactly the same versions.', kids), legend: null };
    }
    kids.push(O.link([[C, 40 + 30 + 80 + bh / 2 + 6], [C, 226 - 14]], 'call', false), K.mid(C + 50, 190, 'commit'));
    kids.push(O.link([[C, 226 + 30 + 40 + bh / 2 + 6], [C, 372 - 14]], 'call', false), K.mid(C + 50, 336, 'uv sync'));
    kids.push(K.mid(C, 372 + 64, 'the same versions'));
    return { svg: O.svg(s.W, 372 + 78, 'Your Mac holds pyproject.toml, uv.lock and .venv. Only the first two go into git. On the Mac of a teammate, uv sync builds .venv again from uv.lock.', kids), legend: null };
  }

  window.LESSON_FIGS = { lock: lock };
})();
