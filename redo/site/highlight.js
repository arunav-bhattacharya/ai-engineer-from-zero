/* Highlights in the Theory section of a lesson page (build_page.py inlines this file).
   Select text in a Theory part (#sec-N or #picture inside #theory) and press "Highlight". To remove one, click it, or select
   text inside it (a highlight that is all link opens the link on a click).
   A signed-in learner's highlights are kept per Google account and lesson by the worker (GET/PUT /api/highlights?lid=LID),
   so they come back on any device. A visitor who is not signed in (free lessons) keeps them in this browser only;
   they move to the account at the next signed-in visit.
   A highlight is stored as its text plus 40 characters on each side, not as positions, so it finds its place again
   after small edits to the lesson. One that no longer fits anywhere is kept, not shown. */
(function () {
  var theory = document.getElementById('theory'), LID = (location.pathname.match(/\/redo\/([a-z0-9]+)\//) || [])[1];
  if (!theory || !LID) return;
  var PART = /^(sec-\d+|picture)$/, SKIP = 'script,style,svg,video,audio,canvas,button,input,textarea,select,.eyebrow-row,.ido-eyebrow,.refs,.vid';
  var CTX = 40, items = [], server = null, lkey = 'afz-hl:' + LID;

  var css = document.createElement('style');
  css.textContent = [
    'mark.uhl{background:#ffe27a;color:inherit;border-radius:2px;padding:0 1px;box-decoration-break:clone;-webkit-box-decoration-break:clone;cursor:pointer}',
    '[data-theme="dark"] mark.uhl{background:rgba(250,204,21,.32);color:inherit}',
    'mark.uhl.is-on{outline:2px solid var(--ink,#222);outline-offset:1px}',
    '.uhl-pop{position:absolute;z-index:60;display:flex;gap:6px;align-items:center;padding:4px;border-radius:10px;background:var(--paper,#fff);border:1.2px solid var(--ink-2,#555);box-shadow:0 6px 18px -6px #0005;font-size:12.5px;font-weight:600;line-height:1}',
    '.uhl-pop[hidden]{display:none}',
    '.uhl-pop button{font:inherit;height:30px;padding:0 12px;border-radius:7px;border:1.2px solid var(--ink-2,#555);background:var(--next-tile,#fff);color:var(--ink,#222);cursor:pointer;white-space:nowrap}',
    '.uhl-pop button:focus-visible{outline:2px solid var(--ink,#222);outline-offset:2px}',
    '.uhl-pop .uhl-sw{width:12px;height:12px;border-radius:3px;background:#ffe27a;display:inline-block;margin-right:6px;vertical-align:-1px}',
    '.uhl-pop small{font-weight:500;color:var(--ink-2,#555);padding:0 6px;max-width:220px;line-height:1.3}',
    '.uhl-pop small a{color:inherit}'
  ].join('');
  document.head.appendChild(css);

  // ---- text of a part: its text nodes in order, with their start offsets ----
  function partOf(n) {
    for (var e = n && (n.nodeType === 1 ? n : n.parentElement); e && e !== theory; e = e.parentElement) if (PART.test(e.id || '')) return e;
    return null;
  }
  function nodes(part) {
    var out = [], pos = 0, w = document.createTreeWalker(part, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) { return t.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    }), t;
    while ((t = w.nextNode())) { out.push({ n: t, s: pos }); pos += t.data.length; }
    return { list: out, text: out.map(function (x) { return x.n.data; }).join('') };
  }
  function offset(map, part, node, off) {   // a DOM point to a text offset in the part
    for (var i = 0; i < map.list.length; i++) if (map.list[i].n === node) return map.list[i].s + off;
    // the point is on an element or in skipped text: the offset is where the next counted text starts
    var r = document.createRange(); r.setStart(part, 0);
    try { r.setEnd(node, off); } catch (e) { return -1; }
    for (var j = 0; j < map.list.length; j++) if (!r.isPointInRange(map.list[j].n, map.list[j].n.data.length)) return map.list[j].s;
    return map.text.length;
  }

  // ---- draw and remove ----
  function wrap(part, s, e, id) {
    var map = nodes(part);
    map.list.forEach(function (x) {
      var a = Math.max(s, x.s), b = Math.min(e, x.s + x.n.data.length);
      if (a >= b || !x.n.data.slice(a - x.s, b - x.s).trim()) return;
      var t = x.n;
      if (b - x.s < t.data.length) t.splitText(b - x.s);
      if (a > x.s) t = t.splitText(a - x.s);
      var m = document.createElement('mark'); m.className = 'uhl'; m.dataset.h = id;
      t.parentNode.replaceChild(m, t); m.appendChild(t);
    });
  }
  function unwrap(id) {
    [].slice.call(theory.querySelectorAll('mark.uhl[data-h="' + id + '"]')).forEach(function (m) {
      var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize();
    });
  }
  function place(h) {   // find the stored text again: the occurrence whose context matches best
    var part = document.getElementById(h.p); if (!part || !theory.contains(part)) return null;
    var map = nodes(part), T = map.text, best = -1, bs = -1, i = T.indexOf(h.q);
    while (i > -1) {
      var a = T.slice(Math.max(0, i - CTX), i), b = T.slice(i + h.q.length, i + h.q.length + CTX), sc = 0;
      while (sc < a.length && sc < h.pre.length && a[a.length - 1 - sc] === h.pre[h.pre.length - 1 - sc]) sc++;
      for (var k = 0; k < b.length && k < h.suf.length && b[k] === h.suf[k]; k++) sc++;
      if (sc > bs) { bs = sc; best = i; }
      i = T.indexOf(h.q, i + 1);
    }
    return best < 0 ? null : { part: part, s: best, e: best + h.q.length };
  }
  function drawAll() {
    [].slice.call(theory.querySelectorAll('mark.uhl')).forEach(function (m) { unwrap(m.dataset.h); });
    items.forEach(function (h) { var at = place(h); if (at) wrap(at.part, at.s, at.e, h.id); });
  }

  // ---- storage: the account when signed in, else this browser ----
  function local(v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem(lkey) || '[]'); if (v.length) localStorage.setItem(lkey, JSON.stringify(v)); else localStorage.removeItem(lkey); } catch (e) { return []; }
  }
  function save() {
    if (!server) { local(items); return; }
    fetch('/api/highlights?lid=' + LID, { method: 'PUT', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: items }) })
      .then(function (r) { if (!r.ok) throw r.status; local([]); })
      .catch(function () { local(items); });   // offline or signed out since: keep a copy here; the next visit sends it
  }
  function load() {
    fetch('/api/highlights?lid=' + LID, { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); })
      .then(function (d) {
        server = true; items = (d && d.items) || [];
        var mine = local(), ids = {}; items.forEach(function (h) { ids[h.id] = 1; });
        var add = mine.filter(function (h) { return !ids[h.id]; });
        if (add.length) { items = items.concat(add); save(); } else if (mine.length) local([]);
      })
      .catch(function () { server = false; items = local(); })
      .then(drawAll);
  }

  // ---- the small menu by the selection ----
  var pop = document.createElement('div'); pop.className = 'uhl-pop'; pop.hidden = true; pop.setAttribute('role', 'toolbar');
  document.body.appendChild(pop);
  var touch = matchMedia('(pointer: coarse)').matches, pending = null, onMark = null;
  function show(rect, html, below) {
    pop.innerHTML = html; pop.hidden = false;
    var w = pop.offsetWidth, h = pop.offsetHeight, x = rect.left + rect.width / 2 - w / 2 + scrollX;
    var y = below ? rect.bottom + 10 + scrollY : rect.top - h - 8 + scrollY;
    if (!below && rect.top - h - 8 < 60) y = rect.bottom + 10 + scrollY;
    pop.style.left = Math.max(8 + scrollX, Math.min(x, scrollX + document.documentElement.clientWidth - w - 8)) + 'px';
    pop.style.top = y + 'px';
  }
  function hide() {
    pop.hidden = true; pending = null;
    if (onMark) { [].slice.call(theory.querySelectorAll('mark.uhl.is-on')).forEach(function (m) { m.classList.remove('is-on'); }); onMark = null; }
  }
  var NOTE = '<small>Kept in this browser. <a href="/login?next=' + encodeURIComponent(location.pathname) + '">Sign in</a> to keep them on every device.</small>';

  function check() {
    var sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed) { if (pending) hide(); return; }
    var r = sel.getRangeAt(0), part = partOf(r.startContainer);
    if (!part) { if (pending) hide(); return; }
    var map = nodes(part), s = offset(map, part, r.startContainer, r.startOffset);
    var e = partOf(r.endContainer) === part ? offset(map, part, r.endContainer, r.endOffset) : map.text.length;   // a selection past the part ends with it
    while (s < e && /\s/.test(map.text[s])) s++;
    while (e > s && /\s/.test(map.text[e - 1])) e--;
    if (s < 0 || e - s < 2) { if (pending) hide(); return; }
    // a selection inside one highlight offers to remove it (the way to remove a highlight that is all link)
    var cover = items.filter(function (h) { if (h.p !== part.id) return false; var at = place(h); return at && at.s <= s && at.e >= e; })[0];
    if (cover) {
      pending = { part: part, s: s, e: e }; onMark = cover.id;
      show(r.getBoundingClientRect(), '<button type="button" data-a="del">Remove highlight</button>', touch);
      return;
    }
    pending = { part: part, s: s, e: e }; onMark = null;
    show(r.getBoundingClientRect(), '<button type="button" data-a="add"><span class="uhl-sw"></span>Highlight</button>' + (server === false ? NOTE : ''), touch);
  }
  function add() {
    var p = pending; if (!p) return;
    var T = nodes(p.part).text, s = p.s, e = p.e;
    // a new highlight that touches old ones in the same part takes them in
    items = items.filter(function (h) {
      if (h.p !== p.part.id) return true;
      var at = place(h); if (!at || at.e < s || at.s > e) return true;
      s = Math.min(s, at.s); e = Math.max(e, at.e); unwrap(h.id); return false;
    });
    var h = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), p: p.part.id, q: T.slice(s, e),
              pre: T.slice(Math.max(0, s - CTX), s), suf: T.slice(e, e + CTX), t: Date.now() };
    items.push(h); wrap(p.part, s, e, h.id);
    getSelection().removeAllRanges(); hide(); save();
  }
  function remove(id) { items = items.filter(function (h) { return h.id !== id; }); unwrap(id); getSelection().removeAllRanges(); hide(); save(); }

  pop.addEventListener('mousedown', function (e) { e.preventDefault(); });   // keep the selection while the button is pressed
  pop.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'add') add(); else if (b.dataset.a === 'del' && onMark) remove(onMark);
  });
  var tm = null;
  document.addEventListener('selectionchange', function () { clearTimeout(tm); tm = setTimeout(check, touch ? 450 : 200); });
  theory.addEventListener('click', function (e) {
    var m = e.target.closest('mark.uhl');
    if (!m || e.target.closest('a') || !getSelection().isCollapsed) return;   // a highlighted link still opens
    e.preventDefault(); hide(); onMark = m.dataset.h;
    [].slice.call(theory.querySelectorAll('mark.uhl[data-h="' + onMark + '"]')).forEach(function (x) { x.classList.add('is-on'); });
    show(m.getBoundingClientRect(), '<button type="button" data-a="del">Remove highlight</button>', false);
  });
  document.addEventListener('mousedown', function (e) { if (!pop.hidden && !pop.contains(e.target) && !(e.target.closest && e.target.closest('mark.uhl'))) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) hide(); });
  addEventListener('scroll', function () { if (onMark) hide(); }, { passive: true });

  if (document.readyState === 'complete') load(); else addEventListener('load', load);
  window.afzHighlights = { list: function () { return items.slice(); }, signedIn: function () { return server; } };
})();
