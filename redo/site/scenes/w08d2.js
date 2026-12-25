/* w08d2 · Writing good tools: the stage is the map of the page. Seven steps, with the names and the order of the seven parts (content/w08d2.tour.json).
   The places are the same as in w12d5: customer -(-V)-> hub; `in` -(-U)-> hub -(-U)-> `near` -(-U)-> `far`, and `near` -(-V)-> `low`.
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
  var drum = function (x, y) { return { x: x, y: y, a: 32, t: 30 }; };
  var OUT = { person: G.person, form: G.form, app: G.app, model: G.model, tool: G.tool, gate: G.gate, key: G.key, receipt: G.receipt, vdb: drum };
  var DRAW = { person: D.Person, form: D.Form, app: D.App, model: D.Model, tool: D.Tool, gate: D.Gate, key: D.Key, receipt: D.Receipt, vdb: function (o) { return D.Cylinder({ x: o.x, y: o.y, rx: 32, h: 30, icon: 'database', highlight: o.highlight, enter: o.enter }); } };
  var TOP = { person: 62, form: 34, app: 44, model: 40, tool: 34, gate: 40, key: 34, receipt: 34, vdb: 40 };   // how far a note stands over the centre of its object
  var CUST = ['Customer', 'person', { role: 'customer', cut: 'long', hair: '#C9A36B', shirt: '#7FA08C', skin: 'light', wears: 'jumper' }];
  var MW = ['mw', 'who', 'hub'], PI = ['pi', 'hub', 'in'], PN = ['pn', 'hub', 'near', 'both', 'V'], NF = ['nf', 'near', 'far', 'both', 'V'], NL = ['nl', 'near', 'low', 'both', 'V'];
  var r = function (label, mark) { return { label: label, mark: mark }; };
  var STEP = [
    { t: 'What the model sees', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['get_data', 'tool'], far: ['Bills', 'vdb'], low: ['Definition', 'form', { rows: [r('id'), r('type')] }] },
      links: [MW, PI, PN, NF, NL], label: 'A customer asks for the open amount at City Power. The model sees a definition that says almost nothing, so it makes up the values. The tool answers with error 400.',
      beats: [
        { hi: 'who', hot: 'mw', ask: 'How much do I owe City Power?', go: [['mw', 'req']] },
        { hi: 'in low', hot: 'pi pn nl', note: { low: ['“Gets data.”', 'danger'], in: ['makes up values', 'sand'] }, go: [['nl', 'msg', 0, 1], ['pn', 'msg', 1000, 1], ['pi', 'msg', 2000]] },
        { hi: 'near', hot: 'pi pn mw', note: { in: null, near: ['error 400', 'danger'] }, bot: ['Sorry, I cannot find that.', 'bad'], go: [['pn', 'poison', 0, 1], ['mw', 'poison', 1000, 1]] }] },
    { t: 'The new tool', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['find_unpaid_bills', 'tool', { mat: 'green' }], far: ['Bills', 'vdb'], low: ['Definition', 'form', { rows: [r('task', 'ok'), r('when', 'ok'), r('company', 'ok')] }] },
      links: [MW, PI, PN, NF, NL], label: 'The new definition says the task, when to use the tool, and one field with an example. The model fills in the company, and 20 of 20 answers are right.',
      beats: [
        { hi: 'low', hot: 'nl', note: { low: ['clear', 'violet'] }, go: [['nl', 'msg', 0, 1]] },
        { hi: 'in near', hot: 'pi pn nf', note: { in: ['City Power', 'mint'] }, go: [['pi', 'mine', 0, 1], ['pn', 'mine', 1000], ['nf', 'mine', 2000]] },
        { hi: 'who', hot: 'nf pn mw', note: { in: null, near: ['20 of 20 right', 'mint'] }, bot: ['You owe $20.25.', 'good'], go: [['nf', 'msg', 0, 1], ['pn', 'msg', 1000, 1], ['mw', 'back', 2000, 1]] }] },
    { t: 'One tool for one full task', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Two raw tools', 'tool'], far: ['Bills', 'vdb'] },
      links: [MW, PI, PN, NF], label: 'With two raw tools, the model gives the right amount in 16 of 30 runs. With one tool for the full task, it gives the right amount in 29 of 30 runs.',
      beats: [
        { hi: 'near in', hot: 'pi pn nf', note: { near: ['16 of 30 right', 'danger'] }, go: [['pi', 'mine', 0, 1], ['pn', 'mine', 1000], ['nf', 'mine', 2000]] },
        { hi: 'near', hot: 'pn nf mw', set: { near: { name: 'One task tool', mat: 'green' } }, note: { near: ['29 of 30 right', 'mint'] }, go: [['pn', 'mine'], ['nf', 'msg', 1000, 1], ['mw', 'back', 2000, 1]] }] },
    { t: 'The text is stronger than the name', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Descriptions', 'form', { rows: [r('bills'), r('payment')] }], far: ['Find bills', 'tool'], low: ['Check a payment', 'tool'] },
      links: [MW, PI, PN, NF, NL], label: 'The app has two tools, and each one has a description. With good descriptions, the model picks the right tool in 20 of 20 runs. When the two descriptions are swapped, it picks the right tool in 3 of 20 runs.',
      beats: [
        { hi: 'far low', hot: 'nf nl', go: [['nf', 'msg', 0, 1], ['nl', 'msg', 0, 1]] },
        { hi: 'in near', hot: 'pn pi', set: { near: { rows: [r('bills', 'ok'), r('payment', 'ok')] } }, note: { near: ['20 of 20 right', 'mint'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000]] },
        { hi: 'near', hot: 'pn pi', set: { near: { rows: [r('payment', 'bad'), r('bills', 'bad')] } }, note: { near: ['only 3 of 20 right', 'danger'] }, go: [['pn', 'poison', 0, 1], ['pi', 'poison', 1000]] }] },
    { t: 'Only what the model knows', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Check in code', 'gate', { state: 'open' }], far: ['Bills', 'vdb'], low: ['Login', 'key'] },
      links: [MW, PI, PN, NF, ['nl', 'low', 'near', 'end', 'U']], label: 'The model invents a user ID, because it cannot know it. The code takes the real ID from the login. A check in the code stops a call that asks for 50 bills.',
      beats: [
        { hi: 'in', hot: 'pi', note: { in: ['"current_user"', 'danger'] }, go: [['pi', 'poison', 0, 1]] },
        { hi: 'low who', hot: 'nl mw', note: { in: null, low: ['the real ID', 'mint'] }, go: [['mw', 'req'], ['nl', 'back', 1000]] },
        { hi: 'near', hot: 'pi pn', set: { near: { state: 'closed' } }, note: { near: ['50? at most 10', 'danger'] }, go: [['pi', 'mine', 0, 1], ['pn', 'poison', 1000]] }] },
    { t: 'Small results, clear errors', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Search tool', 'tool'], far: ['Bills', 'vdb'], low: ['Result', 'receipt', { lines: 2 }] }, from: { low: 3 },
      links: [MW, PI, PN, NF, ['nl', 'near', 'low', 'end', 'V']], label: 'The customer asks for a gas bill, and the search finds nothing. After error 400, the model gives up. After an error that says what to try, it searches again. The result is one bill with five fields.',
      beats: [
        { hi: 'who far', hot: 'mw pn nf', ask: 'What do I owe on my gas bill?', go: [['mw', 'req'], ['pn', 'mine', 1000], ['nf', 'mine', 2000]] },
        { hi: 'near in', hot: 'pn pi', note: { near: ['only: error 400', 'danger'], in: ['0 of 20 try again', 'danger'] }, go: [['pn', 'poison', 0, 1], ['pi', 'poison', 1000]] },
        { hi: 'near in', hot: 'pn pi', note: { near: ['try status ANY', 'mint'], in: ['13 of 20 try again', 'mint'] }, go: [['pn', 'msg', 0, 1], ['pi', 'msg', 1000], ['pi', 'mine', 2000, 1]] },
        { hi: 'low', hot: 'nl nf', note: { low: ['5 fields', 'violet'] }, go: [['nf', 'msg', 0, 1], ['nl', 'msg', 1000]] }] },
    { t: 'Few tools, care with money', obj: { who: CUST, hub: ['Bill app', 'app'], in: ['Model', 'model'], near: ['Payment tool', 'tool'], far: ['Payments', 'vdb'], low: ['One key', 'key'] }, from: { low: 2 }, at: { who: [null, [0, -58]] },
      links: [MW, PI, PN, ['nf', 'near', 'far', 'end', 'V'], ['nl', 'low', 'near', 'end', 'U']], label: 'The model reads the text of all 30 tools in each call. Before a payment, the app asks the customer, who says yes. The same call comes two times, but one key allows only one payment.',
      beats: [
        { hi: 'in', hot: 'pi', note: { in: ['30 tools to read', 'sand'] }, go: [['pi', 'heavy']] },
        { hi: 'who', hot: 'mw', bot: ['Pay City Power $20.25?', 'bot'], note: { who: ['yes', 'mint'] }, go: [['mw', 'msg', 0, 1], ['mw', 'back', 1000]] },
        { hi: 'low', hot: 'pn nl nf', note: { near: ['the call, 2 times', 'sand'], far: ['1 payment', 'mint'] }, go: [['pn', 'mine'], ['pn', 'mine', 700], ['nf', 'back', 1700]] }] }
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
  window.LESSON_STAGE = { id: 'w08d2', title: 'Writing good tools', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
