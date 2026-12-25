/* A law office in the style of pro.js: the room, the desk of the lawyer, a side table, a pile of papers, an expanding folder with tabs.
   Then the places that most steps share (KIT.law), and a flat page with its tab. */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow;
  var WOOD = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, SHEET = { t: '#FFFFFF', l: '#EFECE6', r: '#D8D3CA' };
  // a sheet that lies flat at height z, with some lines of text; c = the colour of its tab
  function flat(x, y, u, v, z, c) {
    var q = function (a, b) { return Q(x, y, u + a, v + b, z); }, s = face([q(-7, -9), q(7, -9), q(7, 9), q(-7, 9)], '#fff', { w: .8 }), i, a, b;
    if (c) s += face([q(-6, 9), q(0, 9), q(0, 12), q(-6, 12)], c, { w: .7 });
    for (i = 0; i < 4; i++) { a = q(-5, 5.5 - i * 3.6); b = q(i === 3 ? 0 : 5, 5.5 - i * 3.6); s += '<path d="M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]) + '" stroke="#A7B0C2" stroke-width="1"/>'; }
    return s;
  }
  document.head.appendChild(Object.assign(document.createElement('style'), { textContent: '.part .ftab{transition:fill .5s ease}.part.now .ftab{fill:#2C4273}.part.now .ftab~text,.part.now .ftab~.ftxt text{fill:#fff!important}' }));

  // ---- the places
  var k = KIT, part = k.part, draw = k.draw, halo = k.halo, label = k.label, text = k.text, F = 1.5, RX = 385, RY = 440;
  var at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + F * q[0], RY + F * q[1]]; };
  var LAW = { top: '#36425C', topD: '#2A3550', hair: '#8C9099', skin: '#A97C5F', skinD: '#946A50' }, AIDE = { top: '#7E9C7C', topD: '#667F64', hair: '#2B2523', pants: '#4A5570', pantsD: '#3B4560' };
  var desk = at(-20, 8), kate = at(-54, -30), side = at(78, 38), aide = at(74, 4);
  k.law = {
    at: at, LAW: LAW, AIDE: AIDE, F: F, desk: desk, side: side, aidePos: aide, NAMES: ['Rent', 'Letters', 'Deposit', 'Report', 'Receipts'],
    room: function (o) { return part(draw('LawOffice', RX, RY, F), Object.assign({ cls: 'keep' }, o)); },
    man: function (o, f) { return k.solid(draw('LawDesk', desk[0], desk[1], F, Object.assign({ who: LAW }, f)), o, halo(desk[0], desk[1] + 4, 92, 46)); },
    kate: function (o, f) { return k.solid(draw('Figure', kate[0], kate[1], F, Object.assign({ pose: 'stand' }, k.CAST.Kate, f)), o, halo(kate[0], kate[1], 34, 16)); },
    aide: function (o, f, p) { p = p || aide; return k.solid(draw('Figure', p[0], p[1], F, Object.assign({ pose: 'stand' }, AIDE, f)), o, halo(p[0], p[1], 34, 16)); },
    table: function (o) { return part(draw('SideTable', side[0], side[1], F), Object.assign({ cls: 'keep' }, o)); },
    pile: function (o, m) { return k.solid(draw('PaperPile', side[0], side[1] - 24.4 * F, F, { n: m || 9 }), o); },
    folder: function (o, f) { return k.solid(draw('CaseFolder', side[0], side[1] - 24.4 * F, .62, f), o); },
    nKate: function (o, t) { return part(label(0, 552, t || 'Kate', [kate[0], kate[1] + 6], { left: 150, from: [186, 532] }), o); },
    nMan: function (o, t, ic) { return part(label(0, 176, t || 'Lawyer', [desk[0] + 32, desk[1] - 146], { left: 430, from: [470, 196], icon: ic }), o); },
    nAide: function (o, t, ic) { return part(label(0, 596, t || 'Assistant', [aide[0], aide[1] + 6], { left: 540, from: [560, 576], icon: ic }), o); },
    says: function (t, o) { return part(label(0, 126, t, [kate[0], kate[1] - 122], { left: 96, from: [kate[0], 146] }), o); },
    // the large folder at the right. o: when it is there; pages: { index: options of that page }; id: each page gets the id "id + index"
    big: function (o, pages, id) {
      var m = 3.1, at = '<g transform="translate(945 492) scale(' + m + ')">', q; k.draw('Chair', 0, 0, m);
      q = P.folderBits(0, 0, { names: k.law.NAMES }); pages = pages || {};
      return part(halo(945, 500, 230, 104), o) + q.map(function (b) { return b[0] === 'page' ? '<g' + (id ? ' id="' + id + b[2] + '"' : '') + '>' + part(at + b[1] + '</g>', Object.assign({ cls: 'keep' }, o, { now: [] }, pages[b[2]])) + '</g>' : part(at + b[1] + '</g>', Object.assign({ cls: 'keep' }, o, { now: [] })); }).join('');
    },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 14, t || 'Model')), o); }
  };
  // a flat page with its tab at the top. lines: its text, or a number of grey lines
  k.tab = function (x, y, t, c) { var w = k.tw(t) + 28; return '<path class="ftab" d="M' + x + ',' + y + ' l5,-34 h' + (w - 10) + ' l5,34 Z" fill="' + c.t + '" stroke="' + c.d + '" stroke-width="1.4" stroke-linejoin="round"/>' + text(x + w / 2, y - 9, t, { a: 'middle' }); };
  k.sheet = function (x, y, w, h, m) { var s = '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6"/>', i, d = ''; for (i = 0; i < (m || 0); i++) d += 'M' + (x + 18) + ',' + (y + 28 + i * 22) + ' h' + (w - 36) * [1, .86, .94, .6][i % 4] + ' '; return s + (d ? '<path d="' + d + '" stroke="#D3D8E3" stroke-width="4" stroke-linecap="round"/>' : ''); };
  // the chat window of the support bot, with the model behind it
  var C = { x: 296, y: 106, w: 420, h: 500, px: 716, pw: 212 };
  k.chat = Object.assign(C, {
    kate: function (o, f) { return part(halo(180, 484, 40, 19) + draw('Figure', 180, 484, 1.22, Object.assign({ pose: 'phone' }, k.CAST.Kate, f)) + label(180, 526, 'Kate'), o); },
    win: function (o) { return part(k.win(C.x, C.y, C.w, C.h, 'PayRiver support bot') + k.input(C.x + 16, C.y + C.h - 62, C.w - 32), Object.assign({ cls: 'keep' }, o)); },
    drawer: function (id, o, now) { return part('<clipPath id="cl' + id + '"><rect x="' + C.px + '" y="80" width="260" height="560"/></clipPath><g clip-path="url(#cl' + id + ')"><g id="dr' + id + '"><path class="sheet" d="M' + (C.px - 20) + ',' + C.y + ' H' + (C.px + C.pw - 14) + ' a14,14 0 0 1 14,14 V' + (C.y + C.h - 14) + ' a14,14 0 0 1 -14,14 H' + (C.px - 20) + ' Z" style="fill:#F6F8FC"/>' + k.law.model(C.px + 104, 300, 1, 'n' + id, { on: 0, now: now }) + '</g></g>', Object.assign({ cls: 'plain' }, o, { now: now })); }
  });
})();
