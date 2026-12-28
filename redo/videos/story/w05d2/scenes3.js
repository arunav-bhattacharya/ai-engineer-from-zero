/* Steps 18 to 22: the full job, when to cut and how, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, d = k.d3, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.COL, X = 580, W = 604;
  var Q = [['What did the bot read?', 'data', 'A chunk that lost its start'], ['Where does the topic end?', 'code', 'At the next heading'], ['Does it make sense alone?', 'code', 'Yes: the header says which'], ['Is the table complete?', 'data', 'Yes: one line for each row'], ['Is the answer correct?', 'chat', 'Yes: stop the import job first']];

  // step 18: four repairs. The three chunks at the right grow from step to step
  S[18] = function () {
    var s = '', z = [1, '@five'], Y = [196, 366, 536], HD = ['Payment queue is stuck &gt; Check the queue', 'Payment queue is stuck &gt; Restart the worker', 'Payment queue is stuck &gt; Who to call'];
    s += d.list(Q, [{ num: z, now: ['2@one'], q: [2, '@what'], ans: [2, '@lost'] }, { num: [1, '@five+150'], now: ['3@two'], q: [3, '@where'], ans: [3, '@next'] }, { num: [1, '@five+300'], now: ['4@three'], q: [4, '@does'], ans: [4, '@names'] }, { num: [1, '@five+450'], now: ['5@four'], q: [5, '@is'], ans: [5, '@full'] }, { num: [1, '@five+600'] }]);
    s += part(t.chunk(X, 140, W, ['job first, because it writes to the same', 'queue. If you do not stop it, customers', 'pay two times. Then run make …'], '#C07F6E', { h: 118 }), KP({ on: 0, off: '3@next', now: ['2@chunk'] })) + d.ring(X + 20, 149, k.tw('job first,') + 10, 38, { on: 2, off: '3@next', wait: '@start' }, 1) + w.ltag('Stop the import … is missing', X, 292, { on: 2, off: '3@next', now: ['2@lost'], wait: '@lost' });
    [['Run make queue-status. If more than …'], ['Stop the import job first, because it …'], null].forEach(function (l, i) { if (l) s += t.card(X, Y[i], W, l, C[i], { on: 3, now: i === 1 ? ['3@cut'] : [], wait: L(3, '@next') + 300 + i * 200 }, HD[i], { on: 4, now: i === 1 ? ['4@header'] : [], wait: L(4, '@header') + i * 200 }); });
    s += part(t.chunk(X, Y[2], W, ['| Time | Team | Channel | … | Night | …'], C[2], { h: 54 }), KP({ on: 3, off: '5@row', now: [], wait: L(3, '@next') + 700 })) + part('<rect x="' + X + '" y="' + (Y[2] - 51) + '" width="' + W + '" height="42" rx="8" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(X + 22, Y[2] - 22, HD[2], B), KP({ on: 4, wait: L(4, '@header') + 400 }));
    s += part(t.chunk(X, Y[2], W, ['Time: Day, Team: Payments, …', 'Time: Night, Team: On-call, Channel: #night.'], C[2], { h: 86 }), KP({ on: 5, now: ['5@line'], wait: '@row' }));
    return { s: s, dy: 6 };
  };

  // step 19: new lists, then two questions with the real answers
  S[19] = function () {
    k.dir = 'bot'; var s = '', z = [0, 0], old = { q: z, ans: z };
    s += d.list(Q, [old, old, old, old, { now: ['3@five'], q: [3, '@is'], ans: [5, '@no'] }]);
    var TX = 562, TW = 350, PX = 928, tl = function (i) { return 184 + i * 34; };
    s += w.term(TX, 110, TW, 250, 'Terminal', { on: 0, now: ['1@runs'] }) + w.typ('ty19a', TX + 12, tl(0), TW - 24, '$ uv run python \\', { on: 1, now: ['1@runs'], wait: 0 }, L(1, '@helen', 0), 42) + w.typ('ty19b', TX + 12, tl(1), TW - 24, '    ask_runbook.py', { on: 1, now: ['1@runs'], wait: L(1, '@helen', 0) + 640 }, L(1, '@helen', 0) + 660, 42) + w.cmd(TX + 12, tl(2), TW - 24, '=== AT THE HEADINGS:', { on: 2, now: ['2@list'], wait: '@new' }) + w.cmd(TX + 12, tl(3), TW - 24, '3 chunks,', { on: 2, now: ['2@list'], wait: '@new' }) + w.cmd(TX + 12, tl(4), TW - 24, 'the search picks chunk 2', { on: 4, now: ['4@picks'], wait: '@picks' });
    s += part('<rect class="hl" x="' + (TX - 6) + '" y="380" width="' + (TW + 12) + '" height="140" rx="20"/><rect class="sheet" x="' + TX + '" y="386" width="' + TW + '" height="128" rx="14"/>' + t.lens(TX + 34, 420) + text(TX + 66, 428, 'Chunk 2, its header', B) + text(TX + 24, 466, 'Payment queue is stuck', { c: 'k' }) + text(TX + 24, 494, '&gt; Restart the worker', { c: 'k' }), KP({ on: 4, now: ['4@picks'], wait: '@picks' }));
    s += w.phone(PX, 110, 256, { on: 3, now: [], wait: 0 }, { name: 'Runbook bot' }) + w.chat(PX, 110, 256, [{ me: 1, t: ['Can I restart', 'the worker now?'], o: { on: 3, now: ['3@question'], wait: '@asks' } }, { t: ['No, you must first', 'stop the import', 'job …'], o: { on: 5, now: ['5@no'], wait: '@no' } }, { me: 1, t: ['Who can help me', 'at night?'], o: { on: 6, now: ['6@who'], wait: '@who' } }, { t: ['You should contact', 'the On-call team …'], o: { on: 7, now: ['7@team'], wait: '@names' } }], { at: 98, gap: 10 });
    s += w.note(PX - 16, 630, 'Real answers', { on: 5, wait: '@no' }, 'end');
    s += w.tag('Only the cut is new', 322, 616, { on: 8, now: ['8@cut'], wait: '@only' });
    return k.typed({ s: s, dy: 6 }, 8);
  };

  // step 20: three questions
  S[20] = function () {
    return { s: d.when([
      ['Do all pages fit into the context?', 'The text that the model reads at one time', 'Yes', 'Send all, cut nothing', 'Up to about 500 pages', 2, 3, '@context', '@yes', '@nothing', 'No'],
      ['Do your pages have headings?', 'Runbooks, help pages', 'Yes', 'Cut at the headings', 'And a header on each chunk', 5, 6, '@runbooks', '@yes', '@header', 'No'],
      ['Is it text with no parts?', 'For example a long chat', 'Yes', 'Cut by count', 'With a little overlap', 7, 8, '@example', '@cut', '@overlap']], { n: 1, nw: '@three', w: 524, rx: 790, g: 160, y: 124 }) + w.tag('Does your bot need chunks?', 985, 171, { on: 1, off: 2, now: ['1@every'], wait: '@every' }) + w.note(790, 246, 'Limit from Anthropic, 2024', { on: 4, wait: '@anthropic' }), dy: 6 };
  };

  // step 21
  S[21] = function () {
    return { s: d.dos([
      ['Read 20 chunks alone', 'A bad cut gives no error', 2, '@read', '@error'],
      ['Put a header on each chunk', 'Page name and heading cost nothing', 3, '@put', '@costs'],
      ['Keep the file name', 'The bot can show its source', 4, '@keep', '@show'],
      ['Test each new cut', 'With real questions', 5, '@test', '@questions']], [
      ['Copy a size from another team', 'Your pages are different', 6, '@copy', '@your'],
      ['Cut through a table', 'A row without its names says nothing', 7, '@cut', '@row'],
      ['Keep old chunks after a new cut', 'The search can still pick them', 8, '@keep', '@search']]), dy: 4 };
  };

  // step 22: five stations, and the work for today
  S[22] = function () {
    var s = '', cx = [176, 408, 640, 872, 1104], y = 200, name = ['Clean pages', 'Cut at headings', 'Add a header', 'List of numbers', 'Search, model'], wd = [[2, '@clean'], [2, '@cut'], [2, '@header'], [3, '@list'], [4, '@search']], pic = [
      k.page(cx[0] - 10, y - 4, 1.7, P(0)) + k.page(cx[0] + 10, y + 6, 1.7, P(1)),
      [0, 1, 2].map(function (i) { return '<rect fill="#fff" stroke="#C3CAD8" stroke-width="1.4" x="' + (cx[1] - 62) + '" y="' + (y - 52 + i * 38) + '" width="124" height="32" rx="6"/><rect x="' + (cx[1] - 62) + '" y="' + (y - 52 + i * 38) + '" width="8" height="32" rx="3" fill="' + C[i] + '"/><path d="M' + (cx[1] - 42) + ',' + (y - 36 + i * 38) + ' h' + [84, 70, 52][i] + '" stroke="#C9D1DF" stroke-width="6" stroke-linecap="round"/>'; }).join(''),
      '<rect fill="#fff" stroke="#C3CAD8" stroke-width="1.4" x="' + (cx[2] - 72) + '" y="' + (y - 14) + '" width="144" height="62" rx="7"/><path d="M' + (cx[2] - 54) + ',' + (y + 8) + ' h104 M' + (cx[2] - 54) + ',' + (y + 28) + ' h76" stroke="#C9D1DF" stroke-width="6" stroke-linecap="round"/><rect x="' + (cx[2] - 72) + '" y="' + (y - 52) + '" width="144" height="32" rx="7" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/><path d="M' + (cx[2] - 54) + ',' + (y - 36) + ' h90" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>',
      [0, 1].map(function (i) { return '<rect x="' + (cx[3] - 72 + i * 74) + '" y="' + (y - 19) + '" width="70" height="38" rx="6" fill="' + ['#A9BDDA', '#DCE5F4'][i] + '" stroke="#C3CAD8"/><text x="' + (cx[3] - 37 + i * 74) + '" y="' + (y + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:600">' + ['0.82', '−0.61'][i] + '</text>'; }).join(''),
      t.lens(cx[4] - 46, y - 6) + '<g transform="translate(' + (cx[4] + 34) + ' ' + (y - 2) + ') scale(.46)">' + k.known('llm', 0, 0, 150) + '</g>'];
    function P(i) { return ['#8DA3C4', '#A394B8'][i]; }
    pic.forEach(function (q, i) { s += part('<rect class="hl" x="' + (cx[i] - 96) + '" y="' + (y - 78) + '" width="192" height="156" rx="16"/><rect class="sheet" x="' + (cx[i] - 90) + '" y="' + (y - 72) + '" width="180" height="144" rx="12"/>' + q, KP({ on: i ? wd[i][0] : 0, now: [wd[i].join('')], wait: i ? wd[i][1] : 0 })) + part(text(cx[i], y + 104, name[i], { a: 'middle', s: w.bold }), KP({ on: i ? wd[i][0] : 1, wait: i ? wd[i][1] : 0 })) + (i ? w.ar('M' + (cx[i - 1] + 98) + ',' + y + ' H' + (cx[i] - 110), [cx[i] - 98, y], { on: wd[i][0], wait: wd[i][1] }) : ''); });
    s += w.tag('Each chunk must make sense alone', 640, 356, { on: 5, now: ['5@alone'], wait: '@each' });
    s += part(k.paper(96, 410, 1088, 216, 'Your turn: one page of your own project', NAVY), KP({ on: 6, now: [], wait: 0 }));
    [[6, '@cut', 'Cut it with a script'], [7, '@print', 'Print the chunks, and read each one alone'], [7, '@ask', 'Ask: do I know what this is about?']].forEach(function (q, i) { s += d.num(140, 502 + i * 42, i + 1, { on: q[0], wait: q[1] }) + w.txt(168, 510 + i * 42, q[2], { on: q[0], wait: q[1] }); });
    s += w.card(724, 494, 432, ['You do not know it?', 'The search does not know it either'], { on: 8, now: [8], wait: 0 }, '#C07F6E');
    return { s: s, dy: 6 };
  };
})();
