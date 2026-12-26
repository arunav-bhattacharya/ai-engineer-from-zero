/* w13d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d7 · Ship it: the stage is the map of the page. Five steps, with the names and the order of the five parts (content/w13d7.tour.json).
   The places are the same as in w12d2 to w13d6: Zoe -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
   Each step is data: objects, links and beats. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 366], hub: [34, 0], who: [160, -63], in: [160, 63], near: [-78, -56], far: [-190, -112], low: [-190, 0],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -206, 360, 400], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -97], far: [-112, -153], low: [112, -153],
      ask: [-110, 8, 104, 'bl'], bot: [0, 156, 120, 'tl'] }
  };
  var OUT = { person: G.person, form: G.form, app: G.app, tool: G.tool, gate: G.gate, docs: G.docs, ledger: G.ledger, key: G.key, gauge: G.gauge, container: G.container, photo: G.photo, mic: G.mic };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, tool: D.Tool, gate: D.Gate, docs: D.Docs, ledger: D.Ledger, key: D.Key, gauge: D.Gauge, container: D.Container, photo: D.Photo, mic: D.Mic };
  var TOP = { person: 62, form: 34, app: 44, tool: 34, gate: 40, docs: 32, ledger: 40, key: 34, gauge: 42, container: 44, photo: 40, mic: 50 };   // how far a note stands over the centre of its object
  var ZOE = ['Zoe', 'person', { role: 'engineer', cut: 'afro', hair: '#1F1B1A', shirt: '#8A8F5C', skin: 'dark', wears: 'hoodie' }];
  var KATE = ['Kate', 'person', { role: 'customer', cut: 'long', hair: '#C2A27E', shirt: '#4C5B7A', skin: 'light', glasses: true }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in', 'end'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'Checks before the release', obj: { who: ZOE, hub: ['Ship check', 'app', { mat: 'green' }], in: ['Results', 'form', { rows: [r('money'), r('evals'), r('README'), r('secrets')] }], near: ['The repo', 'docs'], far: ['Git history', 'ledger', { rows: 8 }], low: ['A key', 'key'] }, from: { low: 2 },
      links: [MW, PI, ['pn', 'near', 'hub', 'end', 'U'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'low', 'near', 'end', 'U']], label: 'Zoe runs the ship check on her repo. The money rules, the evals and the README pass. Then the script finds a key in the repo. Git history keeps old files, so Zoe replaces the key first.',
      beats: [
        { hi: 'who hub', hot: 'mw pn', go: [['mw', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'in', hot: 'pi', set: { in: { rows: [r('money', 'ok'), r('evals', 'ok'), r('README', 'ok'), r('secrets')] } }, note: { in: ['three pass', 'mint'] }, go: [['pi', 'back']] },
        { hi: 'low in', hot: 'nl pn pi', set: { in: { rows: [r('money', 'ok'), r('evals', 'ok'), r('README', 'ok'), r('secrets', 'bad')] } }, note: { low: ['in the repo', 'danger'], in: ['not ready', 'danger'] }, go: [['nl', 'poison'], ['pn', 'poison', 1000], ['pi', 'poison', 2000]] },
        { hi: 'far low', hot: 'nf', note: { far: ['keeps every file', 'sand'], low: ['a new key first', 'mint'] }, go: [['nf', 'msg']] }] },
    { t: 'A tag with its evidence', obj: { who: ZOE, hub: ['Ship check', 'app', { mat: 'green' }], in: ['Must-pass', 'gate', { state: 'closed' }], near: ['Release', 'container'], far: ['Tested commit', 'ledger', { rows: 8 }], low: ['Scorecard', 'form', { rows: [r('bitcoin', 'bad'), r('poem', 'bad'), r('status', 'bad')] }] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'low', 'near', 'end', 'U']], at: { low: [null, [0, -42]] }, label: 'On the small model, 20 of 23 tasks pass in all three runs. No must-pass task fails, so the gate opens. The tag v1.0.0 names the tested commit, and the release carries the scorecard.',
      beats: [
        { hi: 'low', hot: '', note: { low: ['20 of 23', 'sand'] } },
        { hi: 'in', hot: 'pi', set: { in: { state: 'open' } }, note: { in: ['no miss here', 'mint'] }, go: [['pi', 'back']] },
        { hi: 'far', hot: 'nf', note: { far: ['tag: v1.0.0', 'violet'] }, go: [['nf', 'mine']] },
        { hi: 'near low', hot: 'nl pn', note: { near: ['code + proof', 'mint'] }, go: [['nl', 'msg'], ['pn', 'back', 1000]] }] },
    { t: 'Another person runs it', obj: { who: ZOE, hub: ['Review script', 'app', { mat: 'orange' }], in: ['New cases', 'form', { rows: [r('case 1'), r('case 2')] }], near: ['Clean copy', 'container'], far: KATE, low: ['Points', 'gauge', { value: .2 }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'near', 'hub', 'both', 'U'], ['nf', 'far', 'near', 'end', 'U'], ['nl', 'near', 'low', 'end', 'V']], label: 'Kate runs the project from a clean copy, with no key. Two new cases test a change that Zoe did not plan for. A pass needs 80 points.',
      beats: [
        { hi: 'far near', hot: 'nf pn', note: { far: ['without a key', 'sand'] }, go: [['nf', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'in', hot: 'pi', note: { in: ['a new change', 'violet'] }, go: [['pi', 'mine']] },
        { hi: 'low', hot: 'nl pn', set: { low: { value: .8 } }, note: { low: ['80 to pass', 'mint'] }, go: [['pn', 'back', 0, 1], ['nl', 'back', 1000]] }] },
    { t: 'Tell people about it', obj: { who: ZOE, hub: ['The project', 'container'], in: ['Results', 'form', { rows: [r('bitcoin', 'bad'), r('poem', 'bad'), r('status', 'bad')] }], near: ['Her profile', 'photo', { mat: 'blue' }], far: ['Post', 'docs'], low: ['Resume line', 'form', { rows: [r('X'), r('Y'), r('Z')] }] },
      links: [MW, ['pi', 'in', 'hub', 'end'], ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], at: { low: [null, [0, -42]] }, label: 'Zoe pins the project first on her profile. Her resume line has one number from her own runs, 87 to 91 percent. Her post also shows what broke and how she fixed it.',
      beats: [
        { hi: 'near', hot: 'mw pn', note: { near: ['pinned first', 'violet'] }, go: [['mw', 'req'], ['pn', 'msg', 1000]] },
        { hi: 'low', hot: 'pi pn nl', set: { low: { rows: [r('X', 'ok'), r('Y', 'ok'), r('Z', 'ok')] } }, note: { low: ['one number', 'mint'] }, go: [['pi', 'msg'], ['pn', 'msg', 1000], ['nl', 'msg', 2000]] },
        { hi: 'far', hot: 'nf', note: { far: ['what broke', 'violet'] }, go: [['nf', 'mine']] }] },
    { t: 'Look back, then go on', obj: { who: ZOE, hub: ['Helper v1.0.0', 'container'], in: ['Questions', 'form', { rows: [r('1'), r('2'), r('3'), r('4')] }], near: ['Harness', 'tool'], far: ['Long cases', 'docs'], low: ['Interviews', 'mic'] },
      links: [MW, PI, ['pn', 'hub', 'near', 'end', 'V'], ['nf', 'near', 'far', 'end', 'V'], ['nl', 'near', 'low', 'end', 'V']], label: 'Zoe answers eight questions out loud. The first version of the helper is out. Next come a harness and long cases for the same helper, and then the interviews.',
      beats: [
        { hi: 'who in', hot: 'mw pi', set: { in: { rows: [r('1', 'ok'), r('2', 'ok'), r('3', 'ok'), r('4', 'ok')] } }, note: { in: ['8, out loud', 'violet'] }, go: [['pi', 'back']] },
        { hi: 'hub', hot: 'mw', note: { in: null, hub: ['short requests', 'sand'] }, go: [['mw', 'req']] },
        { hi: 'near far', hot: 'pn nf', note: { near: ['next', 'mint'], far: ['the same helper', 'violet'] }, go: [['pn', 'msg'], ['nf', 'msg', 1000]] },
        { hi: 'low', hot: 'nl', note: { low: ['her results', 'mint'] }, go: [['nl', 'back']] }] }
  ];
  var STEPS = STEP.map(function (x, i) { return { t: x.t, short: STEP[i + 1] ? STEP[i + 1].t : '', sec: i }; }), NB = STEP.map(function (x) { return x.beats.length; });

  function scene(s, b, phone) {
    var A = STEP[s], F = Object.assign({}, FORM[phone ? 'phone' : 'wide'], A.move && A.move[phone ? 'phone' : 'wide']); if (b == null || b >= A.beats.length) b = A.beats.length - 1;
    // the state after beat b: a later note, bubble or option of an object takes the place of the older one
    var B = A.beats[b], notes = {}, opt = {}, ask = null, bot = null, O = {}, hi = {}, hot = (B.hot || '').split(' ');
    A.beats.slice(0, b + 1).forEach(function (q, k) {
      Object.keys(q.note || {}).forEach(function (o) { notes[o] = q.note[o] && { t: q.note[o][0], tone: q.note[o][1], k: k }; });
      Object.keys(q.set || {}).forEach(function (o) { opt[o] = Object.assign({}, opt[o], q.set[o]); });
      if (q.ask !== undefined) ask = q.ask && { t: q.ask, k: k };
      if (q.bot !== undefined) bot = q.bot && { t: q.bot[0], tone: q.bot[1], k: k };
    });
    (B.hi || '').split(' ').forEach(function (k) { hi[k] = true; });
    // from and until: the beats at which an object comes in, or stands for the last time
    var from = A.from || {}, until = A.until || {}, IDS = ['far', 'low', 'near', 'hub', 'who', 'in'].filter(function (k) { return A.obj[k] && !(from[k] > b) && !(until[k] < b); });
    IDS.forEach(function (k) { O[k] = OUT[A.obj[k][1]](F[k][0], F[k][1], Object.assign({}, A.obj[k][2], opt[k])); });
    var links = A.links.map(function (l) {
      return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: l[3] || 'both', variant: l[6] || (hot.indexOf(l[0]) >= 0 ? 'solid' : 'dashed'), prefer: (phone ? l[4] : l[5]) || 'U' }).svg : '';
    }).join('');
    var ents = IDS.map(function (k) {
      var kind = A.obj[k][1], o = Object.assign({ x: O[k].x, y: O[k].y, highlight: !!hi[k], enter: from[k] === b }, A.obj[k][2], opt[k]);
      if (kind === 'model' && hi[k]) o.glow = true;
      if (kind === 'person') o.face = o.x < O.hub.x ? 'right' : 'left';
      return DRAW[kind](o);
    }).join('');
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; }, box = F.viewBox;
    var over = IDS.map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: opt[k] && opt[k].name || A.obj[k][0], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    // a note stands under the name of its object; the note of a high thing at `in` at its left side, the note of `far` over it, on the phone the note of `near` over it
    Object.keys(notes).forEach(function (k) {
      var q = notes[k]; if (!q || !O[k]) return;
      var o = O[k], kind = A.obj[k][1], w = wide(q.t) / 2, x = o.x, y = G.under(o) + 23, side = k === 'in' && (kind === 'form' || kind === 'receipt' || kind === 'person' || kind === 'gate');
      if (side) { x = o.x - 38 - w; y = o.y + 44; }
      if (k === (phone ? 'near' : 'far')) y = o.y - TOP[kind];
      var own = A.at && A.at[k] && A.at[k][phone ? 1 : 0];   // a place of its own, from the centre of the object: [wide, phone]
      if (own) { x = o.x + own[0]; y = o.y + own[1]; }
      if (!side) x = Math.max(box[0] + (phone ? 16 : 38) + w, Math.min(box[0] + box[2] - (phone ? 16 : 34) - w, x));   // the same free space left and right
      over += '<g class="' + (q.k === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: q.t, tone: q.tone }) + '</g>';
    });
    if (ask) over += S({ x: F.ask[0], y: F.ask[1], text: ask.t, tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: ask.k === b });
    if (bot) over += S({ x: F.bot[0], y: F.bot[1], text: bot.t, tone: bot.tone, tail: F.bot[3], max: F.bot[2], hold: phone, enter: bot.k === b });
    var pk = '', anims = [];
    (B.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + A.t + '. ' + A.label };
  }
  window.LESSON_STAGE = { id: 'w13d7', title: 'Ship it', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['data', '#efb041', 1], ['version', '#b79ce6'], ['problem', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 18.761, "beats": [{"t": 0.5, "d": 4.232, "text": "Zoe wants to ship her helper, so she first runs a script with all the checks."}, {"t": 5.482, "d": 3.082, "text": "It tests the money rules, the answers and the README."}, {"t": 9.314, "d": 3.432, "text": "Then it finds a key in the repo, and the check fails."}, {"t": 13.496, "d": 3.965, "text": "Git history keeps every old file, so Zoe replaces the key first."}], "rule": ["warn", "Rule", "Rotate a leaked key first. Then remove the file."]}, {"dur": 17.94, "beats": [{"t": 0.5, "d": 4.512, "text": "On the small model, 20 of 23 tasks pass in all three runs."}, {"t": 5.762, "d": 3.138, "text": "The three misses move no money, so the gate opens."}, {"t": 9.651, "d": 2.779, "text": "A tag names the exact commit that Zoe tested."}, {"t": 13.179, "d": 3.461, "text": "The release carries the scorecard, so each number has its proof."}], "rule": ["tip", "Tip", "Ship when the must-pass tasks pass, and name the open failures."]}, {"dur": 14.917, "beats": [{"t": 0.5, "d": 3.518, "text": "Then Kate runs the project from a clean copy, with no key."}, {"t": 4.768, "d": 3.477, "text": "Two new cases test a change that Zoe did not plan for."}, {"t": 8.995, "d": 4.622, "text": "The project needs 80 points, and one bad action fails it at any score."}], "rule": ["insight", "Key idea", "Your own checks prove your machine. A clean copy proves the project."]}, {"dur": 12.589, "beats": [{"t": 0.5, "d": 2.709, "text": "Zoe pins the project first on her profile."}, {"t": 3.959, "d": 3.241, "text": "Her resume line has one number from her own runs."}, {"t": 7.95, "d": 3.339, "text": "Her post also shows what broke, and how she fixed it."}], "rule": ["tip", "Tip", "Use only numbers from your own runs, and lead with what broke."]}, {"dur": 17.995, "beats": [{"t": 0.5, "d": 4.061, "text": "Zoe answers eight questions about the last lessons out loud."}, {"t": 5.311, "d": 3.23, "text": "The helper is out now, but it knows only short requests."}, {"t": 9.29, "d": 3.752, "text": "Next, it gets a harness, and then it gets long cases."}, {"t": 13.792, "d": 2.903, "text": "After that, Zoe takes her results to the interviews."}], "rule": ["next", "Next", "The first version is out. The same helper grows in the next sections."]}]} };
  window.LESSON_STAGE = keep;
})();
