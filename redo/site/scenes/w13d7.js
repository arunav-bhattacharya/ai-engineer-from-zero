/* w13d7 · Ship it (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   You run the ship check (a checklist) 8 cells down the U line. In front, 8 cells further down U, sits the live service
   that the smoke test calls, or the key that leaked into git. Behind, 8 cells up the V line, stands the release v1.0.0;
   the scorecard reaches it from 8 cells down its U line, and the pinned profile (a podium) waits 8 cells up its V line,
   a mirror pair about the release.
   Each step is a run of beats (content/w13d7.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { you: G.person(-280, -70), list: G.form(-168, -14), live: G.container(-56, 42), key: G.key(-56, 42),
    rel: G.container(-56, -70), card: G.table(56, -14, 6, 2), pin: G.podium(56, -126) };
  var R = function (i) { return { x: 300, y: -74 + i * 34 }; };   // the right column of notes
  var STEPS = [
    { t: 'A ship check, run in order', short: 'A leaked key', sec: 0 },
    { t: 'A leaked key: rotate it first', short: 'Ship at 91%', sec: 0 },
    { t: 'Ship at 91% with known failures', short: 'The tag', sec: 0 },
    { t: 'A tag that carries its evidence', short: 'The resume line', sec: 1 },
    { t: 'A resume line from your own runs', short: 'Pin and post', sec: 2 },
    { t: 'Pin it and post it', short: '', sec: 2 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['you', 'list'], ['list'], ['live'], ['list']], [['key'], ['key'], ['key'], ['list']], [['card'], ['list'], ['card'], ['rel']],
    [['rel'], ['rel'], ['rel', 'card'], ['card']], [['card'], ['card'], ['card'], ['you']], [['pin'], ['pin'], ['pin'], ['you']]];
  var HOT = [[['yl'], [], ['lv'], []], [['lk'], ['lk'], [], ['yl']], [[], [], [], ['lr']], [['lr'], ['lr'], ['cr', 'lr'], ['cr']], [['cr'], [], [], []], [['rp'], ['rp'], [], []]];
  var CHECKS = ['money rules', 'evals', 'README', 'git, Docker'];   // the Form fits four labelled rows; both FAIL lines are git checks

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var rows = CHECKS.map(function (c, i) {
      var m = 'ok';
      if (s === 0) m = at(1) ? 'ok' : (i < 2 ? 'ok' : '');
      if (s === 1 && i === 3) m = b < 3 ? 'bad' : 'ok';
      return { label: c, mark: m };
    });
    var released = s >= 3 || (s === 2 && at(3));
    var L = { yl: D.Connect(O.you, O.list, { id: 'yl', heads: 'end', variant: v('yl') }) };
    if (s === 0 && at(2)) L.lv = D.Connect(O.list, O.live, { id: 'lv', heads: 'end', variant: v('lv') });
    if (s === 1 && b < 3) L.lk = D.Connect(O.list, O.key, { id: 'lk', heads: 'end', variant: v('lk') });
    if (released) L.lr = D.Connect(O.list, O.rel, { id: 'lr', heads: 'end', variant: v('lr') });
    if (s >= 3) L.cr = D.Connect(O.card, O.rel, { id: 'cr', heads: 'end', variant: v('cr') });
    if (s === 5) L.rp = D.Connect(O.rel, O.pin, { id: 'rp', heads: 'end', variant: v('rp') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = '';
    if (s === 5) ents += D.Podium({ x: O.pin.x, y: O.pin.y, highlight: hi.pin, enter: now(0) });
    if (released) ents += D.Container({ x: O.rel.x, y: O.rel.y, label: 'v1.0.0', highlight: hi.rel, enter: s === 2 && now(3) });
    ents += D.Person({ x: O.you.x, y: O.you.y, role: 'person', face: 'right', hold: 'laptop', highlight: hi.you });
    if (s >= 2) ents += D.Table({ x: O.card.x, y: O.card.y, rows: 6, cols: 2, header: true, status: ['ok', 'ok', 'bad', 'ok', 'ok', 'bad'], highlight: hi.card, enter: s === 2 && now(0) });
    ents += D.Form({ x: O.list.x, y: O.list.y, rows: rows, highlight: hi.list });
    if (s === 0 && at(2)) ents += D.Container({ x: O.live.x, y: O.live.y, label: 'live', highlight: hi.live, enter: now(2) });
    if (s === 1 && b < 3) ents += D.Key({ x: O.key.x, y: O.key.y, mat: at(2) ? 'green' : 'gold', highlight: hi.key });
    var over = P({ x: O.you.x - 50, y: O.you.y + 20, text: 'you', tone: 'plain' }) +
      P({ x: O.list.x - 6, y: G.under(O.list) + 4, text: 'ship_check.py', tone: tone('list') });
    if (released) over += P({ x: O.rel.x - 92, y: O.rel.y - 12, text: 'the release', tone: tone('rel') });
    if (s >= 2) over += P({ x: O.card.x + 6, y: G.under(O.card) + 6, text: 'the scorecard', tone: tone('card') });
    if (s === 0 && at(2)) over += P({ x: O.live.x + 106, y: O.live.y + 14, text: 'the live service', tone: tone('live') });
    if (s === 1 && b < 3) over += P({ x: O.key.x + 6, y: G.under(O.key) + 8, text: at(2) ? 'a new key' : '.env.leak', tone: at(2) ? 'mint' : 'danger' });
    if (s === 5) over += P({ x: O.pin.x + 96, y: O.pin.y + 14, text: 'pinned first', tone: tone('pin') });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note(R(0), 'eight checks, run in order', 'violet', 0);
      if (at(1)) over += note(R(1), 'code runs five of them', 'mint', 1);
      if (at(2)) over += note(R(2), 'HELPER_URL: the smoke test too', 'sand', 2);
      if (at(3)) over += note(R(3), 'all pass: the release commands', 'mint', 3);
      if (now(0)) go('yl', 'r', 'req');
      if (now(2)) go('lv', 's', 'req');
    }
    if (s === 1) {
      over += note(R(0), 'a fake key in git: two FAIL lines', 'danger', 0);
      if (at(1)) over += note(R(1), 'git history keeps the old file', 'danger', 1);
      if (at(2)) over += note(R(2), '1. rotate: a new key, the old one cancelled', 'sand', 2);
      if (at(3)) over += note(R(3), '2. remove the file · 3. check again', 'mint', 3);
      if (now(0)) go('lk', 'k', 'poison');
      if (now(3)) go('yl', 'r', 'req');
    }
    if (s === 2) {
      over += note(R(0), 'pass^3 91%: the gate passes', 'mint', 0);
      if (at(1)) over += note(R(1), 'only must-pass failures block', 'violet', 1);
      if (at(2)) over += note(R(2), 'max-payment, cutoff-9pm: logged', 'sand', 2);
      if (at(3)) over += note(R(3), 'list them in the README, and ship', 'mint', 3);
    }
    if (s === 3) {
      over += note(R(0), 'a tag names one commit', 'violet', 0);
      if (at(1)) over += note(R(1), 'v1.0.0 = the code you tested', 'mint', 1);
      if (at(2)) over += note(R(2), 'commit · tag · push · release', 'sand', 2);
      if (at(3)) over += note(R(3), 'the scorecard ships with it', 'mint', 3);
      if (now(0)) go('lr', 't', 'msg');
      if (now(2)) { go('cr', 'c', 'msg'); go('lr', 't', 'msg', { delay: 600 }); }
    }
    if (s === 4) {
      over += note(R(0), 'X, as measured by Y, by doing Z', 'violet', 0);
      if (at(1)) over += note(R(1), 'from your first and newest runs', 'mint', 1);
      if (at(2)) over += note(R(2), '80% on 15 → 91% on 23', 'sand', 2);
      if (at(3)) over += note(R(3), 'only numbers from your own runs', 'mint', 3);
    }
    if (s === 5) {
      over += note(R(0), 'pin the capstone first', 'violet', 0);
      if (at(1)) over += note(R(1), 'the problem · a GIF · one number', 'mint', 1);
      if (at(2)) over += note(R(2), 'one failure, its fix · the README', 'mint', 2);
      if (at(3)) over += note(R(3), 'lead with what broke', 'sand', 3);
      if (now(0)) go('rp', 'p', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Shipping the capstone on an isometric floor. You run the ship check, a checklist of five code checks. In front sits the live service for the smoke test, or a leaked key that must be rotated. Behind, the release v1.0.0 receives the scorecard, and a podium stands for the pinned repo.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var pass = s === 0 ? (b < 3 ? ['Running', 'warn'] : ['Five of five', 'good']) : (s === 1 ? (b < 3 ? ['Two fail', 'warn'] : ['Five of five', 'good']) : ['Five of five', 'good']);
    var rel = s < 2 || (s === 2 && b < 3) ? ['Not yet', 'warn'] : (s === 2 || (s === 3 && b < 2) ? ['Being tagged', 'warn'] : ['v1.0.0', 'good']);
    var found = s < 5 ? ['Not yet', 'warn'] : ['Pinned', 'good'];
    return [['Do the checks pass?', pass[0], pass[1]], ['Is it released?', rel[0], rel[1]], ['Can people find it?', found[0], found[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d7', title: 'Ship it', level: 'Intermediate',
    legend: [['you', '#f3b47f'], ['check', '#9fd28f'], ['request', '#efb041', 1], ['leaked key', '#e98b8b']],
    viewBox: [-392, -195, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
