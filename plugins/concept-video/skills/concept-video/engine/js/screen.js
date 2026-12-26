/* KIT.scr: the opening in three parts (owner, 25 December 2026: "The chat part can be zoomed into the mobile screen and beside that you can show what goes behind the scene. Keep everything aligned and straight. Try making
   best use of the screen real-estate."). Person | the screen of the person, zoomed out of the hand | the panel "Behind the scene". Phone and panel have the same upper and lower edge. The panel has a font
   of its own ("hand" in cv.json: Kanchenjunga); the phone, the window and all from the hero title on have the normal font. When the panel comes in, the phone gets smaller.

   var sc = KIT.scr({ id: 'a', pair: 'customer-street', side: 'left', hand: [458, 238, 448, 346], app: 'Bill app', tag: 'Customer', chat: [...], sad: [2, '@wrong'], three: [3, '@model'], off: [6, '@dataset'], panel: fn });
     side      where the person is. The panel is on the other side, the screen in the middle. side, hand and screen come from assets/people/places.json for each picture: leave them away. What you write here wins
     hand      the edge of the phone or laptop in the picture that looks to the middle: x, y of its upper end, x, y of its lower end, in the units of the picture (1280 x 720). work: grid.sh PAIR. A picture with no phone and no laptop (screen: false in the table) gets no light
     clean     1 = the sizes and places that pass the check (p2.sh): the name tag inside the limits, the head and the labels of the chat 20 instead of 17 to 19. New lessons: always 1
     screen    'phone' (a customer) or 'window' (a developer, the window on the laptop; dark: 1 for an editor or a terminal, title: its name)
     chat      [{ me: ['line', 'line'], on: [1, '@who'] }, { from: 'Small AI model', it: ['line'], think: [2, '@model'], on: [2, '@autopay'] }, { bad: 'Wrong', on: [2, '@wrong'] }, { ok: 'Right', on: [...] }]
     body      in place of chat: function (box, T) for own things in the screen, box = { x, y, w, h }
     three     the moment when person and screen move aside and the panel comes in
     panel     function (box, T) -> html. T = the text tools; its texts are in the font of the panel, also beside the title
     off       the moment of the hero title: person and screen go, the panel moves beside the title
     places    only if the picture needs it, for example a laptop that reaches far into the page (w02d7): x = the left edge of the screen when all three are there, wide = its width, panelWidth, shift = how far the
               person moves aside ({ x: -96 }), big = the place of the person before that ({ x: 0 }), fade = where the picture begins to run out, end = the place of the panel beside the title ({ x: -120, y: 0, s: 1 }), ray = the moment of the first light when there is no chat
   sc.play     the moves of the parts of the panel, each at its word (see below). sc.all(n) = the finished go for a step with n sentences
   sc.html     goes into the scene; sc.go(j, mv) goes first into each go[j]. sc.box = the inner box of the panel, sc.p(id) the id of a part in the hand layer, sc.q(id) in the normal layer: animate both with sc.each */
(function () {
  if (!KIT.ink || (CV.style || 1) < 2) return;
  var k = KIT, t = k.studio, I = k.ink, L = k.when, INK = '#24345A', BLUE = '#2E5FB4', CLAY = '#A03E28', MUT = '#52627F', DARK = '#22304F', f = function (v) { return Math.round(v * 10) / 10; };
  // a rounded box with exact lines (owner, 25 December: "The phone and the Behind the scene box lines dont look straight. Make it nice and straight.")
  var edge = function (x, y, w, h, r) { return 'M' + f(x + r) + ' ' + f(y) + 'H' + f(x + w - r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w) + ' ' + f(y + r) + 'V' + f(y + h - r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + w - r) + ' ' + f(y + h) + 'H' + f(x + r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x) + ' ' + f(y + h - r) + 'V' + f(y + r) + 'A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r) + ' ' + f(y) + 'Z'; };
  var box = function (x, y, w, h, r, fill, sw, st) { return '<path d="' + edge(x, y, w, h, Math.min(r, w / 2, h / 2)) + '" fill="' + fill + '"' + (sw === 0 ? '' : ' stroke="' + (st || INK) + '" stroke-width="' + (sw || 1.5) + '" stroke-linejoin="round"') + '/>'; };
  var tick = function (x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#2F7D55') + '"/><path d="m' + f(x - r * .46) + ' ' + f(y + r * .04) + ' ' + f(r * .32) + ' ' + f(r * .32) + ' ' + f(r * .6) + ' ' + f(-r * .66) + '" fill="none" stroke="#fff" stroke-width="' + f(r * .22) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var cross = function (x, y, r) { var a = f(r * .36), b = f(r * .72); return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#B24A31"/><path d="m' + f(x - a) + ' ' + f(y - a) + ' ' + b + ' ' + b + 'm0 ' + -b + ' ' + -b + ' ' + b + '" stroke="#fff" stroke-width="' + f(r * .22) + '" stroke-linecap="round"/>'; };
  // the text tools. n = the prefix of the ids in this layer; cls = the font of the layer
  var tools = function (n) {
    var T = { deco: function (s) { return s.replace('class="a t"', 'class="a"'); }, INK: INK, BLUE: BLUE, CLAY: CLAY, MUT: MUT, box: box, tick: tick, cross: cross, svg: I.svg, id: function (i) { return n + i; } };
    // an empty place that waits for something: a box with a broken line
    T.dash = function (x, y, w, h, r, c) { return '<path d="' + edge(x, y, w, h, Math.min(r || 11, w / 2, h / 2)) + '" fill="#F3F6FB" stroke="' + (c || '#8EA3C6') + '" stroke-width="2" stroke-dasharray="9 8"/>'; };
    // a text. x, y = its upper left corner. o.w and o.al: a width and right or center; o.b: 0 normal, 1 medium, 2 strong; o.c colour
    T.t = function (x, y, s, z, o) { o = o || {}; return '<div class="a t"' + (o.id ? ' id="' + n + o.id + '"' : '') + ' style="left:' + f(x) + 'px;top:' + f(y) + 'px;font-size:calc(var(--hk)*' + z + 'px);line-height:' + (o.lh || 1.22) + ';white-space:nowrap;font-weight:var(--h' + (o.b || 0) + ');color:' + (o.c || '#17233F') + (o.w ? ';width:' + o.w + 'px' : '') + (o.al ? ';text-align:' + o.al : '') + '">' + s + '</div>'; };
    // a text in the middle of a row. y, h = the row
    T.row = function (x, y, h, s, z, o) { return T.t(x, y, s, z, Object.assign({ lh: h / z + '' }, o)).replace('line-height:' + h / z, 'line-height:' + h + 'px'); };
    // a row or a block with its text: one group with the id. o.fill, o.c, o.b, o.z (size of the text), o.right (a second text at the right end), o.rc and o.rb (its colour and weight), o.mid: the text in the middle, o.r: corners
    T.bar = function (id, x, y, w, h, s, o) { o = o || {}; var z = o.z || 22; return T.g(id, I.svg(box(x, y, w, h, o.r || 11, o.fill || '#F3F6FB', o.sw === undefined ? 1.2 : o.sw)) + (s ? T.row(o.mid ? x : x + 18, y, h, s, z, { c: o.c, b: o.b, w: o.mid ? w : 0, al: o.mid ? 'center' : '' }) : '') + (o.right ? T.row(x + w - 18 - (o.rw || 110), y, h, o.right, o.rz || 20.5, { c: o.rc || BLUE, b: o.rb === undefined ? 1 : o.rb, w: o.rw || 110, al: 'right' }) : ''), x + w / 2, y + h / 2); };
    // the large line in the head of the panel. n = a number (or a word) that stands out, may be empty
    T.top = function (id, n, s, c) { var b = T.b; return T.g(id, T.t(b.x + 26, b.y + (n ? 41 : 46), (n ? '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2);color:' + (c || '#17233F') + '">' + n + '</span>&nbsp; ' : '') + s, n ? 24 : 30, { b: n ? 0 : 1, c: n ? 0 : c })); };
    // a group that moves as one
    T.g = function (id, s, x, y) { return '<div class="a" id="' + n + id + '" style="inset:0;transform-origin:' + f(x || 0) + 'px ' + f(y || 0) + 'px">' + s + '</div>'; };
    return T;
  };
  KIT.scr = function (c) {
    // where the phone or the laptop is: assets/people/places.json, measured for each picture. What the lesson says wins
    var pl = ((window.PEOPLE || {}).places || {})[c.pair] || {}; c = Object.assign({}, c, { side: c.side || pl.side || 'left', hand: c.hand || (pl.screen === false ? null : pl.hand) || null, screen: c.screen || (pl.device === 'laptop' ? 'window' : 'phone') });
    var R = c.side === 'right', win = c.screen === 'window', H = tools(c.id + 'h'), N = tools(c.id + 'n'), top = 44, hh = 632, z = 1.28;
    // the places when all three are there. The big state before that: person and screen alone, larger
    var dw = c.wide || (win ? 350 : 296), pw = c.panelWidth || (win ? 380 : 452), D = { x: c.x !== undefined ? c.x : R ? 1280 - 450 - dw + (win ? -8 : 0) : win ? 458 : 450, y: top, w: dw, h: hh }, B = { x: R ? 52 : 1228 - pw, y: top, w: pw, h: hh };
    var small = Object.assign({ x: R ? 84 : -84, y: 0, s: 1 }, c.shift), big = Object.assign(R ? { x: -6, y: -34, s: z } : { x: 6, y: -34, s: z }, c.big), ds = 1.05, dx = R ? 104 - D.x : 1280 - 104 - dw * ds - D.x, dbig = { x: dx, y: 26 - top, s: ds }, s2 = c.small || (win ? 1 : .66), gap = c.gap || 64;
    // beside the panel the phone is smaller and stands in the middle of its height, with air on both sides (owner: "The phone is taking too much space"). small = its size, gap = the space to the panel
    var dend = win ? {} : { x: (R ? B.x + B.w + gap : B.x - gap - dw * s2) - D.x, y: c.half ? 720 - c.half - top : (hh - hh * s2) / 2, s: s2 };      // half: only the upper part of the phone looks up from the lower edge of the page, so many units high
    var im = function (n, i) { return '<img' + (i ? ' id="' + i + '"' : '') + ' src="' + I.src(c.pair + '-' + n) + '" style="position:absolute;left:0;top:0;width:1280px;height:720px">'; };
    var room = '<div class="a" id="' + c.id + 'rm" style="inset:0;transform-origin:' + (R ? '1280px' : '0') + ' 0"><div class="a" style="inset:0;-webkit-mask-image:linear-gradient(' + (R ? '270deg' : '90deg') + ',#000 ' + (c.fade || 430) + 'px,transparent ' + ((c.fade || 430) + 170) + 'px)">' + im(1) + im(2, c.id + 'rq') + '</div></div>';
    // the light from the small screen to the large one
    var ray = function (id, m, d, s) { if (!c.hand) return '<div class="a" id="' + id + '"></div>'; var h = c.hand, o = R ? 1280 : 0, X = function (v) { return o + (v - o) * m.s + m.x; }, Y = function (v) { return v * m.s + m.y; }, a = [X(h[0]), Y(h[1]), X(h[2]), Y(h[3])], ex = R ? d.x + d.w * s : d.x, u = d.y + 48 * s, v = Math.min(712, d.y + (d.h - 48) * s); return '<svg class="a" id="' + id + '" style="left:0;top:0;overflow:visible" width="1280" height="720"><defs><linearGradient id="' + id + 'g" x1="' + (R ? 1 : 0) + '" x2="' + (R ? 0 : 1) + '"><stop offset="0" stop-color="#7FA3DC" stop-opacity=".44"/><stop offset="1" stop-color="#7FA3DC" stop-opacity=".12"/></linearGradient></defs><path d="M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(ex) + ' ' + f(u) + 'V' + f(v) + 'L' + f(a[2]) + ' ' + f(a[3]) + 'Z" fill="url(#' + id + 'g)"/><path d="M' + f(a[0]) + ' ' + f(a[1]) + 'L' + f(ex) + ' ' + f(u) + 'M' + f(a[2]) + ' ' + f(a[3]) + 'L' + f(ex) + ' ' + f(v) + '" stroke="' + BLUE + '" stroke-width="1.7" stroke-dasharray="1.500 7" stroke-linecap="round" fill="none"/></svg>'; };
    H.b = N.b = B;
    // ---- the screen
    var x = D.x, y = D.y, w = D.w, h = D.h, g, d = '', M = [];
    if (!win) {
      g = box(x, y, w, h, 46, DARK, 1.5) + box(x + 9, y + 9, w - 18, h - 18, 38, '#FDFDFE', 1.2, INK, .35) + box(x + w / 2 - 42, y + 20, 84, 22, 11, DARK, 0, 0, .3) + '<path d="M' + (x + 10) + ' ' + (y + 106) + 'H' + (x + w - 10) + '" stroke="#C6D1E4" stroke-width="1.4"/><circle cx="' + (x + 44) + '" cy="' + (y + 76) + '" r="17" fill="#DCE7F8" stroke="' + INK + '" stroke-width="1.3"/>' + (c.icon ? c.icon(x + 44, y + 76) : '<path d="M' + (x + 37) + ' ' + (y + 67) + 'h14v18l-3.5-2.6-3.500 2.600-3.500-2.600-3.500 2.600zM' + (x + 41) + ' ' + (y + 73) + 'h6M' + (x + 41) + ' ' + (y + 77) + 'h6" fill="#fff" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>') + (c.field === false ? '' : box(x + 24, y + h - 62, w - 48, 38, 19, '#fff', 1.3, '#AEBBD2'));      // field: false = an app with no chat, for example a résumé
      d += H.t(x + 72, y + 63, c.app || 'Support app', 21, { b: 2 }) + H.deco(H.t(x + 30, y + 21, '9:41', 15.500, { b: 1, c: MUT }) + '') + (c.field === false ? '' : H.deco(H.row(x + 42, y + h - 62, 38, 'Message', 17, { c: '#8290AA' })));
    } else {
      g = box(x, y, w, h, 20, c.dark ? '#141A24' : '#FDFDFE', 1.6) + '<path d="M' + (x + 1) + ' ' + (y + 50) + 'V' + (y + 21) + 'a20 20 0 0 1 20-20H' + (x + w - 21) + 'a20 20 0 0 1 20 20V' + (y + 50) + 'Z" fill="' + (c.dark ? '#273043' : '#E4ECF9') + '"/>' + ['#DE6F62', '#E3B65B', '#6FAF7E'].map(function (q, i) { return '<circle cx="' + (x + 26 + i * 20) + '" cy="' + (y + 26) + '" r="6" fill="' + q + '"/>'; }).join('') + (c.dark ? '' : '<path d="M' + x + ' ' + (y + 50) + 'H' + (x + w) + '" stroke="' + INK + '" stroke-width="1.3"/>');
      d += H.row(x + 96, y + 8, 36, c.title || 'Editor', c.clean ? 21 : 19, { b: 1, c: c.dark ? '#D9E1F0' : '#17233F' });
    }
    var inner = win ? { x: x + 20, y: y + 68, w: w - 40, h: h - 88 } : { x: x + 26, y: y + 128, w: w - 52, h: h - 204 };
    // ---- the chat: each message stands below the one before. A message of the person at the right, a reply at the left, both in the same size
    var cy = inner.y + 4, ZZ = c.size || (win ? 24 : 22);
    (c.chat || []).forEach(function (m, i) {
      var id = c.id + 'm' + i, ls = m.me || m.it, hgt, s;
      if (ls) { hgt = Math.round(ls.length * ZZ * 1.26 * 1.04 + 27); if (m.from) { d += '<div class="a" id="' + id + 'f" style="inset:0">' + H.t(inner.x + 2, cy, m.from, c.clean ? (win ? 20 : 19) : 17, { c: MUT }) + '</div>'; cy += c.clean ? 28 : 25; }
        s = '<div class="a" style="' + (m.me ? 'right:' + (1280 - inner.x - inner.w) : 'left:' + inner.x) + 'px;top:' + cy + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (m.me ? 'right' : 'left') + '-radius:7px;background:' + (m.me ? BLUE : '#E8EDF5') + ';color:' + (m.me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*' + ZZ + 'px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + ls.join('<br>') + '</span></div>';
        if (m.think) d += '<div class="a" id="' + id + 'w" style="inset:0"><div class="a" style="left:' + inner.x + 'px;top:' + cy + 'px;width:86px;height:50px;border-radius:22px;border-bottom-left-radius:7px;background:#E8EDF5"></div>' + [0, 1, 2].map(function (j) { return '<div class="a" id="' + id + 'w' + j + '" style="left:' + (inner.x + 20 + j * 18) + 'px;top:' + (cy + 20) + 'px;width:11px;height:11px;border-radius:50%;background:#8FA3C8"></div>'; }).join('') + '</div>';
        M.push({ id: id, m: m, x: m.me ? inner.x + inner.w : inner.x, y: cy + hgt }); m.top = cy; m.h = hgt; cy += hgt + (m.me ? 30 : 16);
      } else { hgt = 28; s = I.svg((m.bad ? cross : tick)(inner.x + 14, cy + 14, 13)) + H.row(inner.x + 38, cy, 28, m.bad || m.ok, 22.500, { c: m.bad ? CLAY : '#2F7D55', b: 2 }); M.push({ id: id, m: m, x: inner.x, y: cy + 14 }); m.top = cy; m.h = hgt; cy += hgt + 22; }
      d += '<div class="a" id="' + id + '" style="inset:0;transform-origin:' + f(M[M.length - 1].x) + 'px ' + f(M[M.length - 1].y) + 'px">' + s + '</div>';
    });
    if (c.body) d += c.body(inner, H);
    var hand = function (s) { return '<div class="a hand norm" style="inset:0">' + s + '</div>'; }, O = { on: 0, off: c.off[0] + c.off[1] };
    var tag = c.tag ? '<div class="a t" style="' + (c.clean ? (R ? 'right:80px' : 'left:80px') + ';top:606px;font-size:calc(var(--hk)*21px)' : (R ? 'right:64px' : 'left:64px') + ';top:628px;font-size:calc(var(--hk)*19px)') + ';font-weight:var(--h1);background:#fff;border:1.3px solid #8496B8;border-radius:99px;padding:6px 18px 7px;white-space:nowrap">' + c.tag + '</div>' : '';
    // ---- the panel: a head with a small line and one large line, then the space of the lesson
    var frame = function (T) { return I.svg(box(B.x, B.y, B.w, B.h, 26, '#FFFFFF', 1.5) + '<path d="M' + (B.x + 1.5) + ' ' + (B.y + 108) + 'V' + (B.y + 26) + 'a25 25 0 0 1 25-24.500H' + (B.x + B.w - 26.500) + 'a25 25 0 0 1 25 24.500V' + (B.y + 108) + 'Z" fill="#E4ECF9"/><path d="M' + (B.x + 1) + ' ' + (B.y + 108) + 'H' + (B.x + B.w - 1) + '" stroke="' + INK + '" stroke-width="1.3"/>') + T.t(B.x + 26, B.y + 17, c.head || 'Behind the scene', c.clean ? 20.5 : 19, { c: BLUE, b: 1 }); };
    var panel = c.panel ? t.part('<div class="a" id="' + c.id + 'pn" style="inset:0;transform-origin:1228px ' + top + 'px"><div class="a hand" id="' + c.id + 'ph" style="inset:0">' + frame(H) + c.panel(B, H) + '</div></div>', { on: 0 }) : '';
    var html = t.part(room + ray(c.id + 'r1', big, { x: D.x + dbig.x, y: D.y + dbig.y, w: D.w, h: D.h }, ds) + ray(c.id + 'r2', small, win ? D : { x: D.x + dend.x, y: D.y + dend.y, w: D.w, h: D.h }, win ? 1 : s2) + hand(tag), O) + t.part('<div class="a hand norm" id="' + c.id + 'dv" style="inset:0;transform-origin:' + D.x + 'px ' + D.y + 'px">' + I.svg(g) + d + '</div>', O) + panel;
    var EN = R ? { x: -70, o: 0 } : { x: 70, o: 0 }, NO = { o: 0 }, ON = {}, end = R ? { x: 0, y: 20, s: .94 } : { x: -10, y: 20, s: .94 };
    if (R) end.x = 1218 - 1228 + (1228 - (B.x + B.w)) * .94; if (c.end) end = c.end;
    var three = c.three, off = c.off;
    // play(id, start, keys): the whole life of one part. start = its state from the first word ({ o: 0 } = not there yet). keys = [[sentence, '@word', state, ms, lead], ...] in their order: at this word the part goes to this state.
    // A state holds only what changes: x, y (units of the page), s (size), r (turn), o (0 or 1). The part keeps its last state in all later sentences, so a still of any sentence is right. ms: 320 for a change of o, 600 for a way (default).
    // lead: so many ms before the word (minus = after it). o.in = 1 as start: not there, comes from 14 units below. fade(id, 0 or 1, keys) = the same for the opacity of a colour layer: keys = [[sentence, '@word', 0 or 1, ms, lead], ...]
    var plays = [], play = function (id, start, keys) { if (start && start.in) { start = { y: 14, o: 0 }; keys = keys.map(function (q, i) { return i ? q : [q[0], q[1], Object.assign({ y: 0, o: 1 }, q[2]), q[3] || 320, q[4]]; }); } plays.push([c.id + 'h' + id, start || {}, keys || []]); };
    var fades = [], fade1 = function (id, start, keys) { fades.push([c.id + 'h' + id, start, keys]); };
    var run = function (j, mv) {
      plays.forEach(function (p) { var st = p[1], fr = null; p[2].forEach(function (q) { var nx = Object.assign({}, st, q[2]), way = q[2].x !== undefined || q[2].y !== undefined, ms = q[3] || (way ? 600 : 320); if (nx.o === 1) delete nx.o; if (q[0] < j) st = nx; else if (q[0] === j) { if (mv) { var a = Math.max(fr ? fr[fr.length - 1][0] : 0, L(q[0], q[1], q[4] || 0)); fr = fr || [[0, st]]; fr.push([a, st, way && st.o !== 0 ? t.IO : t.OUT], [a + ms, nx]); } st = nx; } }); t.move(p[0], !!fr, fr || [[0, st]]); });
      fades.forEach(function (p) { var v = p[1], did = 0; p[2].forEach(function (q) { if (q[0] < j) v = q[2]; else if (q[0] === j && !did) { did = 1; I.fade(p[0], mv ? 1 : 0, mv ? Math.max(0, L(q[0], q[1], q[4] || 0)) : 0, q[3] || 320, v, q[2]); } }); if (!did) I.fade(p[0], 0, 0, 0, 0, v); });
    };
    var go = function (j, mv) {
      run(j, mv);
      var now = mv && j === three[0], at = now ? Math.max(60, L(three[0], three[1], 0)) : 0, after = j > three[0] || j === three[0], P = function (a, b, ms) { return now ? [[0, a], [at, a, t.IO], [at + (ms || 900), b]] : [[0, after ? b : a]]; };
      t.move(c.id + 'rm', now, P(big, small)); t.move(c.id + 'dv', now, P(dbig, dend));
      // the rays go away during the move and come back after it. The first one comes with the first message
      var r0 = c.ray || (c.chat && c.chat[0].on) || [1, 0], first = mv && j === r0[0];
      if (now) { I.fade(c.id + 'r1', 1, at - 60, 160, 1, 0); I.fade(c.id + 'r2', 1, at + 820, 320, 0, 1); } else { I.fade(c.id + 'r2', 0, 0, 0, 0, after ? 1 : 0); I.fade(c.id + 'r1', first ? 1 : 0, first ? Math.max(0, L(r0[0], r0[1], 0) - 500) : 0, 360, 0, !after && j >= r0[0] ? 1 : 0); }
      if (c.sad) { var sd = mv && j === c.sad[0]; I.fade(c.id + 'rq', sd ? 1 : 0, sd ? L(c.sad[0], c.sad[1], 0) : 0, 380, 0, j >= c.sad[0] ? 1 : 0); } else I.fade(c.id + 'rq', 0, 0, 0, 0, 0);
      if (!win) [].forEach.call(k.el(c.id + 'dv').querySelectorAll('.t, .tt'), function (e) { e.classList.toggle('t', !after); e.classList.toggle('tt', after); });
      M.forEach(function (q) { var m = q.m, me = mv && j === m.on[0], a = me ? Math.max(0, L(m.on[0], m.on[1], 0)) : 0, seen = j >= m.on[0]; t.move(q.id, me, me ? [[0, { s: .82, o: 0 }], [a, { s: .82, o: 0 }, t.OUT], [a + 300, ON]] : [[0, seen ? ON : NO]]);
        if (m.from) { var w = m.think || m.on, wm = mv && j === w[0]; I.fade(q.id + 'f', wm ? 1 : 0, wm ? L(w[0], w[1], 0) : 0, 240, 0, j >= w[0] ? 1 : 0); }
        if (m.think && me && m.think[0] < j) { t.move(q.id + 'w', true, [[0, ON], [Math.max(20, a - 90), ON], [Math.max(80, a), NO]]); t.dots(q.id + 'w', 1, 0, Math.max(1500, a)); }
        else if (m.think) { var th = mv && j === m.think[0], tp = th ? L(m.think[0], m.think[1], 120) : 0, same = m.on[0] === j; t.move(q.id + 'w', th, th ? [[0, NO], [tp, NO], [tp + 180, ON]].concat(same ? [[Math.max(tp + 200, a - 90), ON], [Math.max(tp + 260, a), NO]] : []) : [[0, j >= m.think[0] && j < m.on[0] ? ON : NO]]); if (th) t.dots(q.id + 'w', 1, tp, same ? Math.max(600, Math.min(2400, a - tp)) : 1500); } });
      if (c.panel) { var o = mv && j === off[0], b = o ? Math.max(0, L(off[0], off[1], 100)) : 0, gone = j >= off[0]; t.move(c.id + 'pn', now || o, now ? [[0, EN], [at + 420, EN, t.OUT], [at + 1080, ON]] : o ? [[0, ON], [b, ON, t.IO], [b + 900, end]] : [[0, gone ? end : after ? ON : NO]]); }
    };
    return { html: html, go: go, play: play, fade: fade1, all: function (n) { var g = {}; for (var j = 0; j <= n; j++) (function (j) { g[j] = function (mv) { go(j, mv); }; })(j); return g; }, p: function (i) { return c.id + 'h' + i; }, q: function (i) { return c.id + 'n' + i; }, box: B, screen: D, H: H, N: N, each: function (fn) { fn(c.id + 'h'); } };
  };
  document.head.insertAdjacentHTML('beforeend', '<style>.hand{font-family:var(--hand)!important;color:#17233F;letter-spacing:0}.hand .t,.hand .tt{font-family:inherit!important;letter-spacing:0}.hand.norm{font-family:var(--text)!important}</style>');
})();
