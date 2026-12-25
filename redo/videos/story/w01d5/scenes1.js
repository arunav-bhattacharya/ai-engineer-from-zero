/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, part = k.part, label = k.label, arrow = k.arrow, text = k.text, h = k.pl, sw = k.sw, C = k.C5, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, E = 'cubic-bezier(.45,0,.2,1)';
  function mini() { return '<rect x="-100" y="-30" width="200" height="60" rx="9" fill="#F6F8FC" stroke="#C3CAD8" stroke-width="1.3"/><path d="M-80,-10 h70 M-64,6 h96 M4,-10 h50" stroke="#A9B5CD" stroke-width="4.4" stroke-linecap="round"/>'; }
  k.codeBox = function (x, y, t, o) { return part('<rect class="halo" x="' + (x - 118) + '" y="' + (y - 52) + '" width="236" height="128" rx="14"/><g transform="translate(' + x + ' ' + y + ')">' + mini() + '</g>' + label(x, y + 42, t || 'Code', null, { icon: 'code' }), o); };

  // step 1: the wrong yes
  S[1] = function () {
    var s = '', t3 = L(3, '@model', 600), i, d = '';
    s += C.who({ on: 1, now: [1, '2@she'] }) + C.drawer('a', { on: 3, wait: L(3, '@model', 700) }, ['3@model', '6@model']) + C.win({ on: 1, wait: '@app' });
    s += C.q(172, ['Did my last payment', 'go through?'], { on: 2, wait: '@did' }) + C.out(211, { on: 3, now: ['3@sends'], wait: '@model+300' });
    s += C.a(270, ['Yes, your last payment was', 'processed successfully.'], { on: 4, now: ['4@yes', '6@wrote'], wait: '@yes' }) + C.back(309, 640, { on: 4, off: 6, now: [4], wait: '@answer' });
    s += part(k.win(956, 150, 240, 172, 'Payment', 'data', '#F6EBE7') + text(982, 242, 'P-1003', { c: 'k' }) + k.hi(968, 284, 216, 1) + text(982, 292, 'card expired', { c: 'badt' }), { on: 5, now: [5], cls: 'keep', wait: '@failed' });
    for (i = 0; i < 10; i++) d += '<circle cx="' + (990 + (i % 5) * 43) + '" cy="' + (446 + Math.floor(i / 5) * 42) + '" r="13" fill="' + (i < 6 ? '#F4E2DD' : '#EEF0F4') + '" stroke="' + (i < 6 ? '#A06353' : '#C3CAD8') + '" stroke-width="1.6"/>' + (i < 6 ? '<path d="M' + (985 + (i % 5) * 43) + ',' + (441 + Math.floor(i / 5) * 42) + ' l10,10 m0,-10 l-10,10" stroke="#A06353" stroke-width="2.2" stroke-linecap="round"/>' : ''); 
    s += part(k.win(956, 360, 240, 220, '10 answers', 'chat') + d + k.hi(968, 546, 216, 1) + text(982, 554, '6 say yes', { c: 'badt' }), { on: 7, now: ['7@six'], cls: 'keep', wait: '@test' });
    s += part(k.note(296, 634, 'Real replies of a small model that has no tools'), { on: 4, cls: 'keep', wait: '@yes' });
    return { s: s, go: { 3: function (mv) { C.slide('a', mv, t3); }, 4: function (mv) { C.stay('a'); k.pulse('na', mv, [0]); }, 6: function (mv) { k.pulse('na', mv, [L(6, '@wrote')]); } } };
  };

  // step 2: the father, the nurse, and the doctor on the phone
  S[2] = function () {
    var s = '', t5 = L(5, '@doctor', 300), t6 = L(6, '@nurse', 300);
    s += h.room({ on: 1, wait: 0 }) + h.nina({ on: 1, off: 5, now: ['1@ninas'], wait: 0 }) + h.father({ on: 1, now: ['1@father', '4@father'], wait: '@father' });
    s += h.cNina('Nina', { on: 1, off: 5, now: ['1@ninas'], wait: '@ninas' }) + h.cDad('Her father', { on: 1, now: ['1@father', '4@father'], wait: '@father' });
    s += h.nurse({ on: 2, off: 3, now: [2], wait: '@nurse' }, { pose: 'stand', flip: 1 }) + h.bagOn({ on: 2, now: ['2@bag'], wait: '@bag' }) + h.nurse({ on: 3, now: ['3@she', '6@nurse'] });
    s += h.cNurse('Nurse', { on: 2, off: 6, now: [2, '3@she'], wait: '@nurse' }) + h.office({ on: 3, wait: '@doctor' }) + h.doctor({ on: 3, now: ['3@doctor', '4@doctor', '5@doctor'], wait: '@doctor' }) + h.cDoc('Doctor', { on: 3, off: 5, now: ['3@doctor', '4@doctor'], wait: '@doctor' });
    s += part('<path class="wire dash" stroke-dasharray="7 8" d="M612,420 H850" stroke="#8793AC" stroke-width="2.2"/>' + text(731, 404, 'Phone call', { a: 'middle' }), { on: 3, now: ['3@calls'], cls: 'keep', wait: '@doctor+300' });
    s += part(k.cross(664, 300) + text(690, 308.2, 'cannot see', { c: 'badt' }), { on: 4, off: 6, now: ['4@cannot'], cls: 'keep', wait: '@cannot' });
    s += part('<g id="m2"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('') + '</g>', { on: 5, off: 6, now: ['5@model'], cls: 'plain', wait: '@model' }) + h.cDoc('Model = doctor', { on: 5, now: ['5@doctor'], wait: '@doctor' }, 'model');
    s += part('<g id="c2">' + mini() + '</g>', { on: 6, now: [], cls: 'plain keep', wait: '@code' }) + h.cNurse('Code = nurse', { on: 6, now: ['6@nurse'], wait: '@nurse' }, 'code');
    return { s: s, go: { 5: function (mv) { k.morph('m2', mv, [[0, [731, 196], .8, 1], [t5, [731, 196], .8, 1, E], [t5 + 900, [956, 586], .13, 1], [t5 + 1000, [956, 586], .12, 0]]); }, 6: function (mv) { k.morph('c2', mv, [[0, [731, 196], 1, 1], [t6, [731, 196], 1, 1, E], [t6 + 900, [486, 586], .13, 1], [t6 + 1000, [486, 586], .12, 0]]); } } };
  };

  // step 3: the checks of the nurse, then the tools of the app
  S[3] = function () {
    var s = '', X = 440, Wd = 470, Y = 336;
    s += h.room({ on: 0, off: 3 }) + h.father({ on: 0, off: 3 }) + h.bagOn({ on: 0, off: 3 }) + h.nurse({ on: 0, off: 3, now: ['1@nurse', '2@she'] }) + h.cNurse('Nurse', { on: 0, off: 3, now: ['1@nurse'] }) + h.office({ on: 0, off: 3 }) + h.doctor({ on: 0, off: 3, now: ['1@doctor'] }) + h.cDoc('Doctor', { on: 0, off: 3, now: ['1@doctor'] });
    s += h.sheet(224, 'I can check', '#5F9A93', { on: 1, off: 3, wait: '@checks' }) + h.line(0, 'blood pressure', { on: 2, off: 3, now: ['2@blood'], cls: 'keep', wait: '@blood' }) + h.line(1, 'temperature', { on: 2, off: 3, now: ['2@temperature'], cls: 'keep', wait: '@temperature' }) + h.line(2, 'pill box', { on: 2, off: 3, now: ['2@pill'], cls: 'keep', wait: '@pill' });
    s += h.tell({ on: 1, off: 3, now: ['1@tells'], wait: '@tells' });
    s += sw.app({ on: 3 }) + sw.code({ on: 3, now: ['3@code', '6@code'], wait: 200 }) + sw.data({ on: 3, now: [], wait: 300 }) + sw.model({ on: 3, now: ['3@model', '6@model'], wait: '@model' }, 'm3');
    s += h.sheet(188, 'Tools', NAVY, { on: 3, wait: '@tool' }, X, Wd) + h.line(0, 'list_payments', { on: 4, now: ['4@lists'], cls: 'keep', wait: '@lists' }, 0, X, Wd) + h.line(1, 'get_payment_status', { on: 4, now: ['4@gets'], cls: 'keep', wait: '@gets' }, 0, X, Wd);
    s += part(k.paper(X, Y, Wd, 266, 'The second tool', '#8793AC'), { on: 5, cls: 'keep', wait: '@describes' });
    [['Name', ['get_payment_status'], '@name', Y + 92], ['Use', ['Look up the status of one', 'bill payment by its ID'], '@sentence', Y + 142], ['Input', ['payment_id'], '@input', Y + 222]].forEach(function (r) { var hh = r[1].length > 1 ? 72 : 42; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (r[3] - 21) + '" width="' + (Wd - 24) + '" height="' + hh + '" rx="6"/>' + text(X + 28, r[3] + 8.2, r[0], { c: 'k' }) + r[1].map(function (t, i) { return text(X + 116, r[3] + 8.2 + i * 31, t); }).join(''), { on: 5, now: ['5' + r[2], '6@description'], cls: 'keep', wait: r[2] }); });
    s += part(arrow('M918,262 H932', [944, 262], NAVY), { on: 5, now: ['5@describes', '6@sees'], cls: 'draw keep', wait: '@describes' });
    s += part(k.cross(362, 214) + label(246, 500, 'The model never sees it', null, { left: 96 }), { on: 6, now: ['6@never'], wait: '@never' });
    return { s: s, go: { 6: function (mv) { k.pulse('m3', mv, [L(6, '@sees')]); } } };
  };

  function rooms(now) { return h.room({ on: 0 }) + h.father({ on: 0, now: now.dad || [] }) + h.bagOn({ on: 0 }) + h.office({ on: 0 }) + h.doctor({ on: 0, now: now.doc || [] }) + h.cDad('Her father', { on: 0, now: now.dad || [] }) + h.cDoc('Doctor', { on: 0, now: now.doc || [] }); }
  k.rooms = rooms;

  // step 4: one check
  S[4] = function () {
    var s = rooms({ doc: ['1@doctor', '2@doctor', '4@doctor'] });
    s += h.nurse({ on: 0, off: 2 }) + h.nurse({ on: 2, off: 4, now: ['2@nurse', '3@her'] }, { pose: 'carry', flip: 1 }) + h.nurse({ on: 4, now: ['4@she'] }) + h.cNurse('Nurse', { on: 0, now: ['2@nurse', '4@she'] });
    s += h.ask({ on: 1, now: ['1@check', '2@asks'], wait: '@blood' }, 'Blood pressure?');
    s += part(h.device(731, 224, '95', '60'), { on: 3, now: [], cls: 'keep', wait: '@device' }) + part(label(731, 316, 'Low', null), { on: 3, now: ['3@low'], wait: '@low' });
    s += h.tell({ on: 4, now: ['4@says'], wait: '@number' }, '95 over 60');
    return { s: s };
  };

  // step 5: the result decides the second check
  S[5] = function () {
    var s = rooms({ doc: ['1@doctor', '5@doctor'], dad: ['4@he', '5@he'] }), px = 575, py = 142, i, ring = function (i) { return '<rect class="ring" x="' + (px + i * 46 - 1) + '" y="' + (py - 3) + '" width="42" height="78" rx="8"/>'; };
    s += h.nurse({ on: 0, off: 2 }) + h.nurse({ on: 2, off: 4, now: ['2@nurse'] }, { pose: 'carry', flip: 1 }) + h.nurse({ on: 4 }) + h.cNurse('Nurse', { on: 0, now: ['2@nurse'] });
    s += part(h.device(731, 224, '95', '60'), { on: 0, off: 2, cls: 'keep' }) + part(label(731, 316, 'Low', null), { on: 0, off: 2, now: ['1@low'] });
    s += h.ask({ on: 1, off: 5, now: ['1@second'], wait: '@second' }, 'Pills today?');
    s += part(h.pills(px, py, [0, 1, 2, 3]), { on: 2, now: [], cls: 'keep', wait: '@pill' }) + part(text(731, 262, 'One place for each day', { a: 'middle' }), { on: 2, off: 3, now: ['2@place'], cls: 'keep', wait: '@place' });
    s += part(ring(2) + label(px + 2 * 46 + 20, 256, 'Today'), { on: 3, now: ['3@wednesday'], wait: '@wednesday' }) + part(ring(3), { on: 3, now: ['3@thursday', '4@two'], cls: 'plain keep', wait: '@thursday' });
    s += h.tell({ on: 4, now: ['4@two'], wait: '@two' }, '2 pills today');
    s += h.ask({ on: 5, now: ['5@rest'], wait: '@answer' }, 'Rest, no pills');
    s += part('<rect class="ring" x="' + (px - 14) + '" y="' + (py - 16) + '" width="346" height="104" rx="15"/>', { on: 6, off: 7, now: ['6@pill'], cls: 'plain keep' });
    s += part(label(731, 520, '95 over 60'), { on: 7, now: ['7@first'], wait: '@first' }) + part(arrow('M731,544 V558', [731, 570], NAVY, { a: 90 }), { on: 7, now: ['7@decided'], cls: 'draw', wait: '@decided' }) + part(label(731, 594, 'Pill box'), { on: 7, now: ['7@second'], wait: '@second' });
    return { s: s };
  };

  // step 6: the same trip between the code and the model
  S[6] = function () {
    var s = '', c = k.chatPlace({ name: 'Nina', app: 'Bill app', x: 186, y: 112, w: 322, h: 500, nx: 124, ny: 470 }), A = 600, B = 1096, y = [206, 270, 334, 398, 462, 526], m = (A + B) / 2;
    var go = function (i, t, o) { return part(text(m, y[i] - 12, t, { a: 'middle' }) + arrow('M' + (A + 14) + ',' + y[i] + ' H' + (B - 26), [B - 14, y[i]], o.c || GREEN), Object.assign({ cls: 'draw keep' }, o)); }, back = function (i, t, o) { return part(text(m, y[i] - 12, t, { a: 'middle' }) + arrow('M' + (B - 14) + ',' + y[i] + ' H' + (A + 26), [A + 14, y[i]], NAVY, { a: 180 }), Object.assign({ cls: 'draw keep' }, o)); };
    s += c.who({ on: 1, now: ['1@nina'] }) + c.win({ on: 1, wait: 0 }) + c.q(178, ['Did my last payment', 'go through?'], { on: 1, wait: '@asks' });
    s += part('<path d="M' + A + ',164 V600" stroke="#C3CAD8" stroke-width="2"/>' + label(A, 142, 'Code', null, { icon: 'code' }), { on: 1, now: ['1@sends', '3@code', '5@code'], wait: 200 }) + part('<path d="M' + B + ',164 V600" stroke="#C3CAD8" stroke-width="2"/>' + label(B, 142, 'Model', null, { icon: 'model' }), { on: 1, now: ['2@model', '4@next', '6@model'], wait: 300 });
    s += go(0, 'Question + 2 tools', { on: 1, now: ['1@sends'], wait: '@sends', c: NAVY });
    s += back(1, 'list_payments', { on: 2, now: ['2@asks'], wait: '@list' });
    s += part(k.icon('data', A, y[2], 1.15), { on: 3, now: ['3@runs'], cls: 'keep', wait: '@runs' }) + go(2, 'P-1003, P-1001', { on: 3, now: ['3@result'], wait: '@result' });
    s += back(3, 'get_payment_status: P-1003', { on: 4, now: ['4@get'], wait: '@get' });
    s += part(k.icon('data', A, y[4], 1.15), { on: 5, now: ['5@looks'], cls: 'keep', wait: '@looks' }) + go(4, 'failed: card expired', { on: 5, now: ['5@failed'], wait: '@failed' });
    s += back(5, 'Answer', { on: 6, now: ['6@writes'], wait: '@writes' });
    s += c.a(274, ['No, your last payment', 'failed because the card', 'was expired.'], { on: 7, now: [7], wait: '@no' }, '#DDE9DF') + part(k.note(m, 634, 'Real run of a small model on a laptop', 'middle'), { on: 2, cls: 'keep', wait: '@list' });
    return { s: s };
  };

  // step 7: the names
  S[7] = function () {
    var s = '', CX = 380, MX = 800, Y = 320;
    s += part('<rect x="230" y="122" width="700" height="516" rx="22" fill="#F6F8FC" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="8 7"/>', { on: 6, now: ['6@agent'], cls: 'keep', wait: '@model' });
    s += k.codeBox(CX, Y, 'Code', { on: 0, now: ['3@code'] }) + part('<g transform="translate(' + MX + ' ' + Y + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net('m7') + '</g>' + label(MX, Y + 106, 'Model'), { on: 0, now: ['1@model', '4@model', '6@model'] });
    s += part(arrow('M752,432 C 700,490 480,490 412,404', [404, 394], NAVY, { a: -130 }), { on: 1, now: ['1@request', '4@next', '5@loop'], cls: 'draw keep', wait: '@request' }) + part(label(585, 474, 'Tool call'), { cls: 'keep', on: 1, now: ['1@tool'], wait: '@tool' });
    s += part('<rect class="sheet" x="388" y="516" width="394" height="106" rx="12"/>', { on: 2, cls: 'keep', wait: '@text' }) + [['Name', 'get_payment_status', '@name'], ['Input', 'P-1003', '@input']].map(function (r, i) { return k.row(388, 546 + i * 46, 394, r[0], r[1], { on: 2, now: ['2' + r[2]], cls: 'keep', wait: r[2] }, 124); }).join('');
    s += part(arrow('M404,262 C 470,176 690,176 748,244', [756, 254], GREEN, { a: 50 }), { on: 3, now: ['3@sends', '5@loop'], cls: 'draw keep', wait: '@sends' }) + part(label(585, 198, 'Result'), { cls: 'keep', on: 3, now: ['3@result', '4@result'], wait: '@result' });
    s += part(arrow('M906,' + Y + ' H996', [1008, Y], GREEN), { on: 4, now: ['4@gives', '5@not'], cls: 'draw keep', wait: '@gives' }) + part(label(0, Y, 'Answer', null, { left: 1018 }), { on: 4, now: ['4@answer'], wait: '@answer' });
    s += part(label(585, 330, 'Loop'), { on: 5, now: ['5@loop', '6@loop'], wait: '@loop' }) + part(label(330, 122, 'Agent'), { on: 6, now: ['6@agent'], wait: '@agent' });
    return { s: s, go: { 4: function (mv) { k.pulse('m7', mv, [L(4, '@reads')]); } } };
  };
})();
