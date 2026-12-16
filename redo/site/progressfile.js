/* Export and import of the progress, on the home page (landing.py puts it after track.js and the About section).
   The file is JSON, made and read in this browser; nothing goes to a server.
     { app: 'ai-engineer-from-zero', v: 1, saved: ISO date, progress: the state of track.js, highlights: { LID: [highlight] } }
   An import adds to what this browser has (track.js, merge): it never deletes a mark. For one lesson, the later mark wins.
   Only well-formed entries of a file are used, because a file can be damaged or can come from another person. A highlight
   goes on the page as text, never as HTML (highlight.js). */
(function () {
  var T = window.afzTrack, say = document.getElementById('pfSay'), pick = document.getElementById('pfFile');
  if (!T || !pick) return;
  var APP = 'ai-engineer-from-zero', MAX = 5e6, HL = 'afz-hl:', LID_RE = /^(w\d{2}(d\d{1,2}|s)?|pyd\d{1,2})$/;
  var COLS = ['green', 'blue', 'pink', 'purple'];
  function tell(t) { say.textContent = t; }
  function read(k) { try { var v = JSON.parse(localStorage.getItem(HL + k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function str(x, n) { return typeof x === 'string' && x.length <= n; }
  function okHl(h) {
    if (!h || typeof h !== 'object' || !str(h.q, 20000) || h.q.length < 2 || !str(h.pre, 200) || !str(h.suf, 200)) return null;
    if (!/^(sec-\d+|picture)$/.test(h.p) || !/^[a-z0-9]{1,40}$/.test(h.id)) return null;
    var o = { id: h.id, p: h.p, q: h.q, pre: h.pre, suf: h.suf, t: typeof h.t === 'number' && isFinite(h.t) ? h.t : 0 };
    if (COLS.indexOf(h.c) >= 0) o.c = h.c;
    return o;
  }
  function all() {
    var o = {};
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(HL) === 0 && LID_RE.test(k.slice(HL.length))) o[k.slice(HL.length)] = read(k.slice(HL.length)); } } catch (e) {}
    return o;
  }
  function text() { return JSON.stringify({ app: APP, v: 1, saved: new Date().toISOString(), progress: T.state(), highlights: all() }, null, 1); }

  function exportFile() {
    var u = URL.createObjectURL(new Blob([text()], { type: 'application/json' })), a = document.createElement('a');
    a.href = u; a.download = 'ai-engineer-progress-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 10000);
    tell('Your browser saved the file ' + a.download + '.');
  }
  // Returns a sentence for the reader. A wrong file changes nothing.
  function importText(t) {
    var d; try { d = JSON.parse(t); } catch (e) { d = null; }
    if (!d || typeof d !== 'object' || d.app !== APP || !d.progress || typeof d.progress !== 'object') return 'This is not a progress file of this course. Nothing changed.';
    if (d.v !== 1) return 'This file comes from a newer version of the site. Nothing changed.';
    if (!T.take(d.progress)) return 'This browser does not let the site save data. Nothing changed.';
    var n = 0, full = false;
    Object.keys(d.highlights && typeof d.highlights === 'object' ? d.highlights : {}).forEach(function (lid) {
      if (!LID_RE.test(lid) || !Array.isArray(d.highlights[lid])) return;
      var have = read(lid), add = d.highlights[lid].map(okHl).filter(function (h) {
        return h && !have.some(function (x) { return x && (x.id === h.id || (x.p === h.p && x.q === h.q && x.pre === h.pre)); });
      });
      if (!add.length) return;
      try { localStorage.setItem(HL + lid, JSON.stringify(have.concat(add))); n += add.length; } catch (e) { full = true; }
    });
    var L = T.state().lessons, k = Object.keys(L).filter(function (x) { return L[x].done; }).length;
    return 'Import complete. This browser now has ' + k + (k === 1 ? ' lesson' : ' lessons') + ' marked as done' + (n ? ', and ' + n + (n === 1 ? ' new highlight' : ' new highlights') : '') + '.' +
      (full ? ' The storage of this browser is full, so some highlights are missing.' : '');
  }
  document.getElementById('pfOut').onclick = exportFile;
  document.getElementById('pfIn').onclick = function () { pick.click(); };
  pick.onchange = function () {
    var f = pick.files[0]; if (!f) return;
    if (f.size > MAX) { tell('This file is too large for a progress file. Nothing changed.'); pick.value = ''; return; }
    f.text().then(function (t) { tell(importText(t)); }, function () { tell('The browser cannot read this file. Nothing changed.'); }).then(function () { pick.value = ''; });
  };
  window.afzProgressFile = { text: text, importText: importText };
})();
