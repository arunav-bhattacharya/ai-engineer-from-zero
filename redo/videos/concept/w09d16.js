/* The concept video of w09d16 (Fix one branch, keep the rest): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w09d16.js): the newsroom one hour before print. The memo board
   (the draft node) at the back on the centre line, the folder of Ana (evidence for) on the right and the folder of Ben
   (evidence against) on the left, a mirror pair, each reporter further out; Mia, the editor (your runner and its check),
   at the front, with the print gate (ship) on her left and the result book (the cache) on her right.
   LineSheet is the copy from the shared store of objects (iso-objects) with the edit of the stage (o.pass: the stamp).
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, move, and the step keys of
   the base: names, memo, pass, gate, af, bf, book, tags). A step key {by: [...]} has one value for each beat. */
(function () {
  'use strict';
  // ---- copies from the store iso-objects: begin ----
  var D = window.IsoDiagram, G = D.geo, prism = D.prism;
  var INK = '#211e1b';
  var n = function (v) { return Math.round(v * 100) / 100; };
  var P = function (p) { return n(p[0]) + ',' + n(p[1]); };
  var poly = function (a) { return 'M' + a.map(P).join(' L') + ' Z'; };
  var Q = function (x, y, u, v, z) { return [x + u + v, y + u / 2 - v / 2 - (z || 0)]; };
  var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  var NS = ' vector-effect="non-scaling-stroke"';
  var WOOD = { top: '#ecd2a6', side: '#d6ab72' };
  var onLeft = function (x, y, hv) { return 'matrix(1 .5 0 1 ' + n(x - hv) + ' ' + n(y + hv / 2) + ')'; };
  function ring(x, fy, hu, hv) {
    return '<path d="' + poly([Q(x, fy, -hu, -hv), Q(x, fy, -hu, hv), Q(x, fy, hu, hv), Q(x, fy, hu, -hv)]) + '" fill="#e2f2d7" fill-opacity=".85" stroke="#9fca7f" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  function wrapG(cls, s, o) { return '<g class="ido-ent ' + cls + (o && o.enter ? ' ido-enter' : '') + '"' + (o && o.id ? ' id="' + o.id + '"' : '') + (o && o.dim ? ' opacity=".35"' : '') + '>' + s + '</g>'; }
  function txt(x, y, t, size, o) {
    o = o || {}; t = String(t); var fit = '';
    if (o.max) {
      var w = (D.measure ? D.measure(t) : t.length * 6.3) / 10.5;
      if (w * size > o.max) { var s2 = Math.max(size * .8, o.max / w); y -= .35 * (size - s2); size = +n(s2); if (w * size > o.max + .05) fit = '" textLength="' + n(o.max) + '" lengthAdjust="spacingAndGlyphs'; }
    }
    return '<text x="' + n(x) + '" y="' + n(y) + '" class="ido-t-obj" text-anchor="middle" font-size="' + size + '" font-weight="' + (o.weight || 700) + '" fill="' + (o.fill || INK) + fit + '">' + esc(t) + '</text>';
  }
  // LineSheet: a large paper sheet on a wooden board that stands upright, with its face along U: a title and up to six lines
  // (free | line | new | held | gap | clash | crossed | skip | torn, or [state, mark]), stamp, pages, highlight, enter, dim.
  // Edit for this lesson: pass (true: a green stamp with a tick; 'stale': the same stamp, grey and crossed out).
  function LineSheet(o) {
    o = o || {}; var x = o.x, y = o.y, hu = 31, hv = 2.5, h = 76, s = '', i, k;
    var lines = (o.lines || ['line', 'line', 'free']).slice(0, 6), pages = Math.max(0, Math.min(2, o.pages || 0));
    if (o.highlight) s += ring(x, y + h + 4, hu + 7, 16);
    s += prism(x, y + h, hu - 8, 9, 4, 'slab', { sdy: 3 });
    for (k = pages; k >= 1; k--) {
      var b = Q(x, y, 0, 4.5 * k, 2.5 * k);
      s += '<path d="' + poly([Q(b[0], b[1], -hu + 2, 0), Q(b[0], b[1], hu - 2, 0), Q(b[0], b[1], hu - 2, 0, -h + 4), Q(b[0], b[1], -hu + 2, 0, -h + 4)]) + '" fill="#f4eee4" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
    }
    s += prism(x, y, hu, hv, h, WOOD, { shadow: false, sw: 1.4 });
    var g = '<rect x="' + n(-hu + 3) + '" y="4" width="' + n(2 * hu - 6) + '" height="' + n(h - 8) + '" rx="1.2" fill="#fdfaf5" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
    g += o.title ? txt(0, 16.4, o.title, 12.6, { weight: 800, max: 2 * hu - 12 }) : '';
    g += '<path d="M' + n(-hu + 6) + ',20.5 H' + n(hu - 6) + '" stroke="' + INK + '" stroke-width="1.1"' + NS + '/>';
    var W = [26, 20, 30, 18, 24, 22];
    for (i = 0; i < lines.length; i++) {
      var it = Array.isArray(lines[i]) ? lines[i] : [lines[i]], st = it[0], y0 = 23 + i * 8, mid = y0 + 3.8, L = -hu + 6, R = hu - 6;
      var bg = { held: '#ffe08a', gap: '#ffe08a', new: '#dff1d6', clash: '#fde0dc', torn: '#fde0dc' }[st];
      if (bg) g += '<rect x="' + n(L - 1) + '" y="' + n(y0) + '" width="' + n(R - L + 2) + '" height="7.6" rx="1" fill="' + bg + '"' + (st === 'clash' || st === 'torn' ? ' stroke="#e5534b" stroke-width="1.2"' + NS : '') + '/>';
      g += '<path d="M' + n(L) + ',' + n(y0 + 7.9) + ' H' + n(R) + '" stroke="#cfc5b8" stroke-width=".8" stroke-dasharray="1.6 1.4"' + NS + '/>';
      if (st !== 'free' && st !== 'gap') {
        var ink = st === 'new' ? '#3f9a57' : st === 'clash' ? '#c4302b' : '#6f6873';
        g += '<rect x="' + n(L + 1) + '" y="' + n(y0 + 1.8) + '" width="7" height="4" rx=".8" fill="' + ink + '" opacity=".75"/>';
        g += '<path d="M' + n(L + 11) + ',' + n(mid) + ' h' + W[i] + '" stroke="' + ink + '" stroke-width="2" stroke-linecap="round"' + (st === 'skip' ? ' stroke-opacity=".3"' : '') + '/>';
      }
      if (st === 'crossed') g += '<path d="M' + n(L - 1) + ',' + n(mid + .4) + ' H' + n(R - 9) + '" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>';
      if (st === 'torn') g += '<path d="M' + n(R - 9) + ',' + n(y0 + 1) + ' l6,5.6 M' + n(R - 3) + ',' + n(y0 + 1) + ' l-6,5.6" stroke="#e5534b" stroke-width="1.8" stroke-linecap="round"/>';
      if (it[1]) g += '<circle cx="' + n(L - 3.4) + '" cy="' + n(mid) + '" r="1.9" fill="#e5534b"/>';
    }
    if (o.pass) {   // the edit: a round stamp of the check, green with a tick, or grey and crossed out when it is stale
      var old = o.pass === 'stale', c = old ? '#8a8378' : '#2f8a43';
      g += '<g transform="translate(13 ' + n(h - 18) + ') rotate(-10)"><circle r="10.5" fill="#fdfaf5" fill-opacity=".94" stroke="' + c + '" stroke-width="1.6"' + NS + '/>' +
        '<path d="M-5,0.5 L-1.4,4.2 L5.4,-3.6" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        (old ? '<path d="M-7.4,7.4 L7.4,-7.4" stroke="#c4302b" stroke-width="1.8" stroke-linecap="round"/>' : '') + '</g>';
    }
    s += '<g transform="' + onLeft(x, y, hv) + '">' + g + '</g>';
    s += prism(x, y - 2, 8, hv + 1.2, 4, { top: '#3d3947', side: '#2b2833' }, { shadow: false, sw: 1.1 });
    return wrapG('ido-linesheet', s, o);
  }
  G.lineSheet = function (x, y) { return { x: x, y: y, a: 34, t: 80, parts: [{ hu: 31, hv: 2.5, t: 76 }, { z: 76, hu: 23, hv: 9, t: 4 }] }; };
  // ---- copies from the store iso-objects: end ----

  // ---- the concept scene: the floor of the lesson stage, driven by the state of a beat ----
  var Pill = D.Pill, K = D.Packet;
  var O = {
    memo: G.lineSheet(0, -112), af: G.docs(112, -56), bf: G.docs(-112, -56), ana: G.person(196, -14), ben: G.person(-196, -14),
    mia: G.person(0, 56), gate: G.gate(-84, 98), book: G.ledger(84, 98)
  };
  var SLOT = { tl1: [-300, -200], tl2: [-300, -166], tl3: [-300, -132], tr1: [300, -200], tr2: [300, -166], tr3: [300, -132] };
  var NAMES = {
    story: { memo: 'Memo', af: 'Folder of Ana', bf: 'Folder of Ben', ana: 'Ana, reporter', ben: 'Ben, reporter',
      mia: 'Mia, the editor', gate: 'Print gate', book: 'Result book' },
    code: { memo: 'Memo: draft node', af: 'evidence_for', bf: 'evidence_against', ana: 'Ana: branch A', ben: 'Ben: branch B',
      mia: 'Mia: runner and check', gate: 'Gate: ship()', book: 'Result book: cache' }
  };
  // the lines of the memo board: the draft, stale, rewritten, with a line after the stamp, torn by a lost edit, merged
  var LINES = {
    ok: ['line', 'line', 'line', 'free'], stale: ['skip', 'skip', 'skip', 'free'], fresh: ['new', 'line', 'line', 'free'],
    todo: ['line', 'line', 'line', ['clash', true]], torn: [['torn', true], 'line', 'line', 'new'],
    merged: [['new', true], 'line', 'line', 'new'], clash: [['new', true], 'line', 'line', ['clash', false]]
  };
  window.CONCEPT_VIEWBOX = [-440, -232, 880, 412];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var af = v('af') || 'ok', bf = v('bf') || 'ok', memo = v('memo') || 'ok', pass = v('pass') || false;
    var L = {}, link = function (id, p, q) { L[id] = D.Connect(p, q, { id: id, variant: hot[id] ? 'solid' : 'dashed' }); };
    link('am', O.af, O.memo); link('bm', O.bf, O.memo); link('ra', O.ana, O.af); link('rb', O.ben, O.bf);
    link('mg', O.mia, O.gate); link('mb', O.mia, O.book);
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      LineSheet({ x: O.memo.x, y: O.memo.y, title: 'MEMO', lines: LINES[memo], pass: pass, highlight: hi.memo }) +
      D.Docs({ x: O.af.x, y: O.af.y, highlight: hi.af }) +
      D.Docs({ x: O.bf.x, y: O.bf.y, highlight: hi.bf }) +
      D.Person({ x: O.ana.x, y: O.ana.y, role: 'person', shirt: 'orange', face: 'left', hold: 'none', highlight: hi.ana }) +
      D.Person({ x: O.ben.x, y: O.ben.y, role: 'person', shirt: 'green', face: 'right', hold: 'none', highlight: hi.ben }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: v('gate') === 'open' ? 'open' : 'closed', arm: '-V', highlight: hi.gate }) +
      D.Ledger({ x: O.book.x, y: O.book.y, rows: v('book') == null ? 6 : v('book'), highlight: hi.book }) +
      D.Person({ x: O.mia.x, y: O.mia.y, role: 'teacher', face: 'left', highlight: hi.mia });
    var N = Object.assign({}, NAMES[v('names') || 'story'], v('tags') || {});
    var TONE = { af: af === 'bad' ? 'danger' : null, bf: bf === 'bad' ? 'danger' : null, memo: memo === 'stale' || memo === 'torn' || pass === 'stale' ? 'danger' : null,
      gate: v('gateBad') ? 'danger' : null };
    var over = Object.keys(N).map(function (k) {
      var o = O[k], y = k === 'memo' ? o.y - 34 : k === 'mia' ? o.y - 28 : k === 'book' ? G.under(o) + 6 : G.under(o);   // the name of Mia goes above her, clear of the gate
      return Pill({ x: o.x, y: y, text: N[k], tone: TONE[k] || (hi[k] ? 'mint' : 'plain') });
    }).join('');
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + Pill({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric newsroom. The memo board stands at the back in the middle. The folder of Ana is in front of it on the right, with Ana beside it, and the folder of Ben is on the left, with Ben beside it. Mia, the editor, stands at the front in the middle, with the print gate on her left and the result book on her right.' };
  };
})();
