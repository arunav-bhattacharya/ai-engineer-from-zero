/* Course search: the lesson pages and the landing page share this file (build_page.py and landing.py inline it).
   The index is web/redo/search.json, written by redo/pipeline/search_index.py from the live pages: per lesson its id,
   number, title, section label and parts (anchor, heading, text). The worker serves it only to signed-in learners; a visitor who is
   not signed in gets search-free.json (the free lessons) and a line that offers sign-in.
   Open: the search button (#srchBtn), "/" or Ctrl/Cmd+K. Each word of the query must start a word in the part.
   A result links to /redo/LID/?q=QUERY&at=ANCHOR#ANCHOR; on arrival this file opens a folded part, scrolls to it and marks the words. */
(function () {
  var CSS = [
    '.srch-btn{width:36px;height:32px;display:grid;place-items:center;padding:0;border:1.2px solid var(--ink-2);border-radius:8px;background:var(--next-tile);box-shadow:var(--shadow-ghost);color:var(--ink);cursor:pointer}',
    '.srch-btn:focus-visible{outline:2px solid var(--ink);outline-offset:2px}',
    '.srch{position:fixed;inset:0;z-index:90;display:flex;justify-content:center;align-items:flex-start;padding:64px 12px 12px;background:rgba(29,27,24,.34)}',
    '.srch[hidden]{display:none}',
    '.srch__panel{width:min(700px,100%);max-height:calc(100vh - 88px);display:flex;flex-direction:column;background:var(--card);border:1.2px solid var(--ink-2);border-radius:var(--radius-card,12px);box-shadow:var(--shadow-pop),0 24px 48px -24px rgba(29,27,24,.5);overflow:hidden;color:var(--ink);font:inherit}',
    '.srch__bar{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--line)}',
    '.srch__bar svg{flex:none;color:var(--muted)}',
    '.srch__in{flex:1;min-width:0;border:0;outline:0;background:transparent;color:var(--ink);font:inherit;font-size:17px;padding:4px 0}',
    '.srch__in::placeholder{color:var(--muted-2)}',
    '.srch__esc{flex:none;font:600 11px var(--font-mono,monospace);color:var(--muted);border:1px solid var(--line-strong);border-radius:5px;padding:2px 6px;background:var(--next-tile);cursor:pointer}',
    '.srch__note{padding:8px 16px;font-size:13px;color:var(--muted);border-bottom:1px solid var(--line-soft)}',
    '.srch__note a{color:var(--ink)}',
    '.srch__list{overflow-y:auto;padding:6px 8px 10px;overscroll-behavior:contain}',
    '.srch__les{margin:8px 0 2px;padding:6px 8px 4px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;text-decoration:none;color:var(--ink);border-radius:8px}',
    '.srch__les code{font:600 12px var(--font-mono,monospace);padding:1px 6px;border:1px solid var(--line-strong);border-radius:5px;background:var(--next-tile)}',
    '.srch__les b{font-size:15px}',
    '.srch__les small{color:var(--muted);font-size:12px}',
    '.srch__hit{display:block;margin:2px 0 2px 12px;padding:7px 10px;border-left:2px solid var(--line);border-radius:0 8px 8px 0;text-decoration:none;color:var(--ink-2)}',
    '.srch__hit b{display:block;font-size:13.5px;color:var(--ink);margin-bottom:2px}',
    '.srch__hit span{display:block;font-size:13px;line-height:1.5;color:var(--muted)}',
    '.srch__les.is-on,.srch__hit.is-on,.srch__les:hover,.srch__hit:hover{background:var(--green-tile,#e8efd9);border-left-color:var(--green-3,#7fc278)}',
    '.srch__more{margin:2px 0 0 22px;font-size:12px;color:var(--muted)}',
    '.srch__empty{padding:22px 16px;color:var(--muted);font-size:14px;line-height:1.6}',
    '.srch mark,mark.srch-hit{background:#fee7b8;color:#1d1b18;border-radius:3px;padding:0 1px}',
    'mark.srch-hit{box-shadow:0 0 0 2px #f6cd82}',
    '@media (max-width:560px){.srch{padding:10px 8px}.srch__panel{max-height:calc(100vh - 20px)}.srch__hit{margin-left:4px}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var ICON = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>';
  var MAX_LES = 40, MAX_HITS = 3;
  var idx = null, loading = null, note = '', sel = -1, rows = [];

  // the dialog
  var box = document.createElement('div');
  box.className = 'srch'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Search the course');
  box.innerHTML = '<div class="srch__panel"><div class="srch__bar">' + ICON.replace('19', '20').replace('19', '20') +
    '<input class="srch__in" type="search" placeholder="Search every lesson: a word, a tool, an idea" aria-label="Search the lessons" autocomplete="off" spellcheck="false">' +
    '<button class="srch__esc" type="button" aria-label="Close search">Esc</button></div>' +
    '<div class="srch__note" hidden></div><div class="srch__list" role="listbox" aria-label="Results"></div></div>';
  document.body.appendChild(box);
  var input = box.querySelector('.srch__in'), list = box.querySelector('.srch__list'), noteEl = box.querySelector('.srch__note');

  // the header button: the page puts #srchBtn in its header; make one if a page does not
  var btn = document.getElementById('srchBtn');
  if (!btn) {
    var host = document.querySelector('.style-wrap') || document.querySelector('header .nav');
    if (host) {
      btn = document.createElement('button'); btn.id = 'srchBtn'; btn.className = 'srch-btn';
      btn.setAttribute('aria-label', 'Search the course'); btn.title = 'Search (/)'; btn.innerHTML = ICON;
      host.insertBefore(btn, host.firstChild);
    }
  }
  if (btn) btn.addEventListener('click', function () { open(''); });

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function norm(s) { return ' ' + String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ') + ' '; }
  function terms(q) { return norm(q).trim().split(' ').filter(Boolean); }

  function load() {
    if (idx) return Promise.resolve(idx);
    if (loading) return loading;
    var get = function (u) { return fetch(u, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); };
    loading = get('/redo/search.json').catch(function () {
      note = 'Showing the free lessons only. <a href="/login?next=' + encodeURIComponent(location.pathname) + '">Sign in</a> to search every lesson.';
      return get('/redo/search-free.json');
    }).then(function (rows) {
      rows.forEach(function (L, i) {
        L.o = i; L.n = norm(L.id + ' ' + (L.num ? 'lesson ' + L.num + ' ' : '') + L.t);
        L.p.forEach(function (p) { p.nh = norm(p.h); p.n = norm(p.h + ' ' + p.x); });
      });
      return (idx = rows);
    }).catch(function () { loading = null; throw 0; });
    return loading;
  }

  function count(hay, t) { var n = 0, i = 0; while ((i = hay.indexOf(' ' + t, i)) !== -1) { n++; i += t.length; } return n; }
  function all(hay, ts) { for (var i = 0; i < ts.length; i++) if (hay.indexOf(' ' + ts[i]) === -1) return false; return true; }

  function search(q) {
    var ts = terms(q); if (!ts.length) return [];
    var out = [];
    idx.forEach(function (L) {
      var inTitle = all(L.n, ts), hits = [];
      L.p.forEach(function (p) {
        if (!all(p.n, ts)) return;
        var s = all(p.nh, ts) ? 12 : 0;
        ts.forEach(function (t) { s += Math.min(count(p.n, t), 8); });
        hits.push({ p: p, s: s });
      });
      if (!hits.length && !inTitle) return;
      hits.sort(function (a, b) { return b.s - a.s; });
      var score = (inTitle ? 60 : 0) + hits.slice(0, MAX_HITS).reduce(function (a, h) { return a + h.s; }, 0) + Math.min(hits.length, 10);
      out.push({ L: L, hits: hits, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score || a.L.o - b.L.o; });
    return out;
  }

  function marked(text, ts) {  // escape, then mark every word that starts with a query word
    var re = new RegExp('(^|[^A-Za-z0-9])(' + ts.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')([A-Za-z0-9]*)', 'gi');
    return esc(text).replace(re, function (m, a, b, c) { return a + '<mark>' + b + c + '</mark>'; });
  }
  function snippet(x, ts) {
    var low = x.toLowerCase(), at = -1;
    for (var i = 0; i < ts.length && at < 0; i++) { var m = new RegExp('(^|[^a-z0-9])' + ts[i]).exec(low); if (m) at = m.index + m[1].length; }
    if (at < 0) return marked(x.slice(0, 170), ts) + (x.length > 170 ? '…' : '');
    var a = Math.max(0, at - 60), b = Math.min(x.length, at + 150);
    if (a > 0) { var sp = x.indexOf(' ', a); a = sp > -1 && sp < at ? sp + 1 : a; }
    return (a > 0 ? '…' : '') + marked(x.slice(a, b), ts) + (b < x.length ? '…' : '');
  }

  function render() {
    var q = input.value, ts = terms(q);
    noteEl.hidden = !note; noteEl.innerHTML = note;
    rows = []; sel = -1;
    if (!idx) { list.innerHTML = '<div class="srch__empty">Loading the lessons…</div>'; return; }
    if (!ts.length) { list.innerHTML = '<div class="srch__empty">Type a word to find every lesson that mentions it, for example <b>pgvector</b>, <b>chunk size</b> or <b>retry</b>. ' + idx.length + ' lessons are searchable.</div>'; return; }
    var res = search(q);
    if (!res.length) { list.innerHTML = '<div class="srch__empty">No lesson mentions <b>' + esc(q) + '</b>. Try fewer words, or the start of a word.</div>'; return; }
    var qs = '?q=' + encodeURIComponent(q.trim()), h = [];
    res.slice(0, MAX_LES).forEach(function (r) {
      var L = r.L, base = '/redo/' + L.id + '/';
      h.push('<a class="srch__les" role="option" href="' + base + '">' + (L.num ? '<code>' + esc(L.num) + '</code>' : '') + '<b>' + marked(L.t, ts) + '</b><small>' + esc(L.w) +
        (r.hits.length ? ' · ' + r.hits.length + (r.hits.length === 1 ? ' part' : ' parts') : '') + '</small></a>');
      r.hits.slice(0, MAX_HITS).forEach(function (x) {
        h.push('<a class="srch__hit" role="option" href="' + base + qs + '&at=' + x.p.a + '#' + x.p.a + '"><b>' + marked(x.p.h, ts) + '</b><span>' + snippet(x.p.x, ts) + '</span></a>');
      });
      if (r.hits.length > MAX_HITS) h.push('<div class="srch__more">and ' + (r.hits.length - MAX_HITS) + ' more in this lesson</div>');
    });
    var n = res.length;
    list.innerHTML = '<div class="srch__more" style="margin:4px 8px 0">' + n + (n === 1 ? ' lesson' : ' lessons') + (n > MAX_LES ? ', the best ' + MAX_LES + ' shown' : '') + '</div>' + h.join('');
    rows = [].slice.call(list.querySelectorAll('[role="option"]'));
  }

  function move(d) {
    if (!rows.length) return;
    if (sel > -1) rows[sel].classList.remove('is-on');
    sel = (sel + d + rows.length) % rows.length;
    rows[sel].classList.add('is-on'); rows[sel].scrollIntoView({ block: 'nearest' });
  }

  var last = null;
  function open(q) {
    last = document.activeElement;
    box.hidden = false; document.documentElement.style.overflow = 'hidden';
    if (q != null) input.value = q;
    input.focus(); input.select();
    render();
    load().then(render, function () { list.innerHTML = '<div class="srch__empty">The search index did not load. Check the connection and try again.</div>'; });
  }
  function close() {
    box.hidden = true; document.documentElement.style.overflow = '';
    if (last && last.focus) last.focus();
  }

  var tm = 0;
  input.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(render, 90); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') { var r = rows[sel > -1 ? sel : 0]; if (r) { e.preventDefault(); location.href = r.href; } }
  });
  box.querySelector('.srch__esc').addEventListener('click', close);
  box.addEventListener('mousedown', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.hidden) { if (e.key === 'Escape') { e.preventDefault(); close(); } return; }
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName || '') || (e.target && e.target.isContentEditable);
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); open(); }
    else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); open(); }
  }, true);

  // arrival from a result: open the part if it is folded, scroll to it, mark the words
  function arrive() {
    // the part comes in ?at= too: a lesson page rewrites its #hash to the tour step as it loads
    var P = new URLSearchParams(location.search), q = P.get('q'), id = P.get('at') || location.hash.slice(1);
    if (!q) return;
    var ts = terms(q), el = id && document.getElementById(id);
    if (el) {
      for (var d = el; d; d = d.parentElement) if (d.tagName === 'DETAILS') d.open = true;
      var re = new RegExp('(^|[^A-Za-z0-9])(' + ts.join('|') + ')', 'i'), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) { return n.parentElement.closest('script,style,svg,mark,button') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
      }), nodes = [], n;
      while ((n = walk.nextNode())) if (re.test(n.data)) nodes.push(n);
      nodes.slice(0, 60).forEach(function (t) {
        var span = document.createElement('span');
        span.innerHTML = marked(t.data, ts).replace(/<mark>/g, '<mark class="srch-hit">');
        t.parentNode.replaceChild(span, t);
      });
      el.style.scrollMarginTop = '72px';
      setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 250);
    }
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}
  }
  if (document.readyState === 'complete') arrive(); else window.addEventListener('load', arrive);
  window.afzSearch = { open: open };
})();
