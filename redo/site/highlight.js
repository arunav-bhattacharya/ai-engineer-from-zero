/* Highlights in the Theory section of a lesson page (build_page.py inlines this file).
   Select text in a Theory part (#sec-N or #picture inside #theory) and press a colour. To change the colour of a highlight
   or to remove it, click it, or select text inside it (a highlight that is all link opens the link on a click).
   The colour that the reader used last is the first choice the next time (localStorage, afz-hl-colour).
   The highlights are kept in this browser (localStorage, one key per lesson): the site has no accounts.
   A highlight is stored as its text plus 40 characters on each side, not as positions, so it finds its place again
   after small edits to the lesson. One that no longer fits anywhere is kept, not shown. */
(function () {
  var theory = document.getElementById('theory'), LID = (location.pathname.match(/\/(?:lessons|redo)\/([a-z0-9]+)\//) || [])[1];
  if (!theory || !LID) return;
  var PART = /^(sec-\d+|picture)$/, SKIP = 'script,style,svg,video,audio,canvas,button,input,textarea,select,.eyebrow-row,.ido-eyebrow,.refs,.cvid__frame';
  var CTX = 40, items = [], lkey = 'afz-hl:' + LID, ckey = 'afz-hl-colour';
  // The colours: a name, the fill on light paper, the fill on dark paper. A highlight with no colour is yellow.
  var COLS = [['yellow', '#ffe27a', 'rgba(250,204,21,.32)'], ['green', '#c5eab0', 'rgba(110,200,110,.32)'], ['blue', '#c2dcf9', 'rgba(96,165,250,.36)'],
    ['pink', '#fbcbd9', 'rgba(244,114,152,.36)'], ['purple', '#ddd0f6', 'rgba(167,139,250,.38)']];
  var NAMES = COLS.map(function (c) { return c[0]; });
  function lastCol() { var c; try { c = localStorage.getItem(ckey); } catch (e) {} return NAMES.indexOf(c) >= 0 ? c : 'yellow'; }
  function keepCol(c) { try { localStorage.setItem(ckey, c); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent = [
    'mark.uhl{background:#ffe27a;color:inherit;border-radius:2px;padding:0 1px;box-decoration-break:clone;-webkit-box-decoration-break:clone;cursor:pointer}',
    '[data-theme="dark"] mark.uhl{background:rgba(250,204,21,.32);color:inherit}',
    'mark.uhl.is-on{outline:2px solid var(--ink,#222);outline-offset:1px}',
    '.uhl-pop{position:absolute;z-index:60;display:flex;gap:6px;align-items:center;padding:4px;border-radius:10px;background:var(--paper,#fff);border:1.2px solid var(--ink-2,#555);box-shadow:0 6px 18px -6px #0005;font-size:12.5px;font-weight:600;line-height:1}',
    '.uhl-pop[hidden]{display:none}',
    '.uhl-pop button{font:inherit;height:30px;padding:0 12px;border-radius:7px;border:1.2px solid var(--ink-2,#555);background:var(--next-tile,#fff);color:var(--ink,#222);cursor:pointer;white-space:nowrap}',
    '.uhl-pop button:focus-visible{outline:2px solid var(--ink,#222);outline-offset:2px}',
    '.uhl-pop{padding:6px;gap:8px}',
    '.uhl-pop button.uhl-c{width:30px;padding:0;border-radius:50%;background:var(--c)}',
    '.uhl-pop button.uhl-c[aria-pressed="true"]{box-shadow:0 0 0 2px var(--paper,#fff),0 0 0 4px var(--ink,#222)}',
    '.uhl-pop button.uhl-x{width:30px;padding:0;display:grid;place-items:center;margin-left:4px}',
    '.uhl-pop .uhl-sep{width:1px;height:20px;background:var(--line-strong,#bbb);margin-left:4px}'
  ].concat(COLS.map(function (c) {
    return 'mark.uhl[data-c="' + c[0] + '"]{background:' + c[1] + '}[data-theme="dark"] mark.uhl[data-c="' + c[0] + '"]{background:' + c[2] + '}' +
      '.uhl-c[data-c="' + c[0] + '"]{--c:' + c[1] + '}';
  })).join('');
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
  function wrap(part, s, e, id, col) {
    var map = nodes(part);
    map.list.forEach(function (x) {
      var a = Math.max(s, x.s), b = Math.min(e, x.s + x.n.data.length);
      if (a >= b || !x.n.data.slice(a - x.s, b - x.s).trim()) return;
      var t = x.n;
      if (b - x.s < t.data.length) t.splitText(b - x.s);
      if (a > x.s) t = t.splitText(a - x.s);
      var m = document.createElement('mark'); m.className = 'uhl'; m.dataset.h = id; if (col) m.dataset.c = col;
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
    items.forEach(function (h) { var at = place(h); if (at) wrap(at.part, at.s, at.e, h.id, h.c); });
  }

  // ---- storage: this browser ----
  function local(v) {
    try { if (v === undefined) return JSON.parse(localStorage.getItem(lkey) || '[]'); if (v.length) localStorage.setItem(lkey, JSON.stringify(v)); else localStorage.removeItem(lkey); } catch (e) { return []; }
  }
  function save() { local(items); }
  function load() { items = local(); if (!Array.isArray(items)) items = []; drawAll(); }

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
  // The menu: one round button for each colour. For a highlight that exists, its colour is pressed, and a bin removes it.
  var BIN = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.7 7v3.8M9.3 7v3.8"/></svg>';
  function menu(h) {
    var now = h ? (h.c || 'yellow') : null, first = lastCol();
    var order = h ? NAMES : [first].concat(NAMES.filter(function (c) { return c !== first; }));
    return order.map(function (c) {
      return '<button type="button" class="uhl-c" data-a="' + (h ? 'col' : 'add') + '" data-c="' + c + '" title="' + c.charAt(0).toUpperCase() + c.slice(1) + '" aria-label="' +
        (h ? 'Change the highlight to ' : 'Highlight in ') + c + '"' + (h ? ' aria-pressed="' + (c === now) + '"' : '') + '></button>';
    }).join('') + (h ? '<span class="uhl-sep"></span><button type="button" class="uhl-x" data-a="del" title="Remove highlight" aria-label="Remove highlight">' + BIN + '</button>' : '');
  }
  function byId(id) { return items.filter(function (h) { return h.id === id; })[0]; }
  function hide() {
    pop.hidden = true; pending = null;
    if (onMark) { [].slice.call(theory.querySelectorAll('mark.uhl.is-on')).forEach(function (m) { m.classList.remove('is-on'); }); onMark = null; }
  }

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
      show(r.getBoundingClientRect(), menu(cover), touch);
      return;
    }
    pending = { part: part, s: s, e: e }; onMark = null;
    show(r.getBoundingClientRect(), menu(null), touch);
  }
  function add(col) {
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
    if (col && col !== 'yellow') h.c = col;
    keepCol(col || 'yellow');
    items.push(h); wrap(p.part, s, e, h.id, h.c);
    getSelection().removeAllRanges(); hide(); save();
  }
  function recolour(id, col) {   // a highlight that exists gets another colour; the menu stays open and shows the new one
    var h = byId(id); if (!h) return;
    if (col === 'yellow') delete h.c; else h.c = col;
    keepCol(col);
    [].slice.call(theory.querySelectorAll('mark.uhl[data-h="' + id + '"]')).forEach(function (m) { if (h.c) m.dataset.c = h.c; else delete m.dataset.c; });
    [].slice.call(pop.querySelectorAll('.uhl-c')).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.c === col)); });
    save();
  }
  function remove(id) { items = items.filter(function (h) { return h.id !== id; }); unwrap(id); getSelection().removeAllRanges(); hide(); save(); }

  pop.addEventListener('mousedown', function (e) { e.preventDefault(); });   // keep the selection while the button is pressed
  pop.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a === 'add') add(b.dataset.c); else if (b.dataset.a === 'col' && onMark) recolour(onMark, b.dataset.c); else if (b.dataset.a === 'del' && onMark) remove(onMark);
  });
  var tm = null;
  document.addEventListener('selectionchange', function () { clearTimeout(tm); tm = setTimeout(check, touch ? 450 : 200); });
  theory.addEventListener('click', function (e) {
    var m = e.target.closest('mark.uhl');
    if (!m || e.target.closest('a') || !getSelection().isCollapsed) return;   // a highlighted link still opens
    e.preventDefault(); hide(); onMark = m.dataset.h;
    [].slice.call(theory.querySelectorAll('mark.uhl[data-h="' + onMark + '"]')).forEach(function (x) { x.classList.add('is-on'); });
    show(m.getBoundingClientRect(), menu(byId(onMark)), false);
  });
  document.addEventListener('mousedown', function (e) { if (!pop.hidden && !pop.contains(e.target) && !(e.target.closest && e.target.closest('mark.uhl'))) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) hide(); });
  addEventListener('scroll', function () { if (onMark) hide(); }, { passive: true });

  if (document.readyState === 'complete') load(); else addEventListener('load', load);
  window.afzHighlights = { list: function () { return items.slice(); } };
})();
