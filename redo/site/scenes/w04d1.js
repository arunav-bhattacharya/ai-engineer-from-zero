/* w04d1 · Anatomy of a good prompt: the stage is the map of the page. Seven steps, with the names and the order of the seven parts
   (content/w04d1.tour.json). The app is the hub with four arms: the person (up left: Helen, or a customer who writes to support), the prompt
   (down left), the model (down right) and the result (up right: the five files of Helen, replies or summaries). The app is the coding assistant
   of Helen, or a program that sends one prompt many times. The rows of the prompt grow with the steps. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Helen, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-250, -162, 492, 352], app: [0, 0], helen: [-154, -77], out: [140, -70], model: [140, 70], prompt: [-154, 77], ask: [-34, -128, 200, 'bl'] },
    phone: { viewBox: [-180, -156, 360, 350], app: [0, 0], helen: [-126, -63], out: [126, -63], model: [126, 63], prompt: [-126, 63], ask: [-20, -126, 200, 'bl'] }
  };
  var STEPS = ['A prompt with gaps', 'The parts of a prompt', 'Where each part goes', 'Rules with a reason', 'Test it like code', 'Old tricks to drop', 'When to write all the parts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 4, 4, 4, 3, 3];
  // links: ha = the person and the app, pa = the prompt to the app, am = the app and the model, ao = the app to the result
  var HOT = [[['ha'], ['ao'], [], ['am']], [['pa'], ['pa'], ['am', 'ao']], [['ha'], ['pa'], ['ha'], ['am', 'ao']], [['pa'], ['pa', 'ao'], ['ao'], ['pa']], [['pa'], ['am', 'ao'], ['ha'], ['pa', 'ao']],
    [['pa'], ['am', 'ao'], ['am', 'ao']], [['pa', 'ao'], ['pa', 'ao'], ['pa', 'ao']]];
  var HI = [[['helen'], ['out'], ['prompt'], ['model']], [['prompt'], ['prompt'], ['out']], [['helen'], ['prompt'], ['helen'], ['out']], [['prompt'], ['out'], ['app'], ['prompt']], [['prompt'], ['out'], ['helen'], ['prompt']],
    [['prompt'], ['out'], ['model']], [['prompt'], ['prompt'], ['prompt']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, id) { return G[kind](F[id][0], F[id][1]); }, prog = s > 1 && s < 6 || s === 6 && b === 2, cust = s === 2 || s === 4 || s === 6 && b === 2, sys = s === 2;
    var O = { helen: g('person', 'helen'), app: g('app', 'app'), out: g('docs', 'out'), model: g('model', 'model'), prompt: g('form', 'prompt') };
    var N = { helen: cust ? 'Customer' : 'Helen', app: prog ? 'Program' : 'Coding assistant', out: !prog ? 'Five files' : s === 2 && b < 3 ? 'Summary' : s === 3 || s === 5 ? 'Replies' : 'Summaries', model: 'Model', prompt: sys ? 'System prompt' : 'Prompt' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('ha', 'helen', 'app') + link('pa', 'prompt', 'app') + link('am', 'app', 'model', 'both') + link('ao', 'app', 'out');
    var row = function (label, mark) { return { label: label, mark: mark || 'ok' }; }, gap = { mark: 'bad' };
    var ALL = [row('role'), row('task'), row('rules'), row('format')];
    var rows = s === 0 ? [row('task'), gap, gap, gap] : s === 1 ? [row('task'), row('facts')].concat(at(1) ? [row('rules'), row('check')] : [{}, {}]) :
      s === 5 ? (b < 2 ? [row('expert'), row('task')] : [row('task')]) : s === 4 && b < 2 ? [row('role'), row('task'), row('rules'), row('format', 'bad')] :
      s === 6 && b < 2 ? (b ? [row('task'), row('facts'), row('rules'), row('check')] : [row('task')]) : ALL;
    var ents = D.Person(Object.assign({ x: O.helen.x, y: O.helen.y, role: 'customer', skin: 'light', face: 'right', highlight: hi.helen }, cust ? { cut: 'short', hair: '#4A3A30', shirt: '#A8604F' } : { cut: 'bob', wears: 'cardigan', glasses: true, hair: '#C3C6CB', shirt: '#7C93A3' })) +
      D.Docs({ x: O.out.x, y: O.out.y, count: !prog ? 5 : s === 2 && b < 3 ? 1 : 10, highlight: hi.out }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Form({ x: O.prompt.x, y: O.prompt.y, rows: rows, highlight: hi.prompt }) + D.Model({ x: O.model.x, y: O.model.y, mat: s === 0 || s === 5 ? 'orange' : 'blue', highlight: hi.model, glow: hi.model });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 172 : 234;
    // a note stands under the name of its object, and at the right side of the prompt; line: 0 or 1, for a second note
    var note = function (k, text, tone, from, line) {
      var o = O[k], w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, side = k === 'prompt';
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: side ? o.x + (phone ? 36 : 42) + w : Math.max(w - edge, Math.min(edge - w, o.x)), y: side ? o.y + 36 + 23 * (line || 0) : G.under(o) + 23 * (1 + (line || 0)), text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    var run = function (kind) { go('am', 'q', 'req', { duration: 800 }); go('am', 'r', 'back', { back: true, duration: 800, delay: 800 }); go('ao', 'o', kind || 'msg', { duration: 800, delay: 1600 }); };
    if (s === 0) {
      over += S({ x: F.ask[0], y: F.ask[1], text: 'Fix the date bug.', tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(0) });
      if (at(1)) over += note('out', 'wrong file', 'danger', 1);
      if (at(2)) over += note('prompt', 'which date?', 'sand', 2);
      if (at(3)) over += note('model', 'must guess', 'violet', 3);
      if (now(0)) go('ha', 'q', 'req');
      if (now(1)) go('ao', 'o', 'poison');
      if (now(3)) go('am', 'q', 'req');
    }
    if (s === 1) {
      over += note('prompt', '14 days to pay', 'violet', 0);
      if (at(1)) over += note('prompt', 'a test', 'sand', 1, 1);
      if (at(2)) over += note('out', 'right: 10 of 10', 'mint', 2) + note('out', '1 file changed', 'mint', 2, 1);
      if (now(0) || now(1)) go('pa', 'p', 'msg');
      if (now(2)) run();
    }
    if (s === 2) {
      over += b < 2 ? note('helen', 'a new message', 'sand', 0) : note('helen', 'in two tags', 'mint', 2);
      if (at(1)) over += note('prompt', 'always the same', 'violet', 1);
      if (at(3)) over += note('out', 'amount: 10 of 10', 'mint', 3);
      if (now(0) || now(2)) go('ha', 'm', 'req');
      if (now(1)) go('pa', 'p', 'msg');
      if (now(3)) run();
    }
    if (s === 3) {
      over += b < 1 ? note('prompt', 'keep it short', 'danger', 0) : note('prompt', 'exactly 3 bullets', 'mint', 1);
      if (at(1)) over += note('out', 'bullets: 10 of 10', 'mint', 1);
      if (at(2)) over += note('out', 'too long: 3 of 10', 'danger', 2, 1) + (now(2) ? note('app', 'count in code', 'violet', 2) : '');
      if (at(3)) over += note('prompt', 'and the reason', 'violet', 3, 1);
      if (now(0) || now(3)) go('pa', 'p', 'msg');
      if (now(1)) { go('pa', 'p', 'msg'); go('ao', 'o', 'msg', { delay: 1000 }); }
      if (now(2)) go('ao', 'o', 'msg');
    }
    if (s === 4) {
      if (b < 2) over += note('prompt', 'one part out', 'sand', 0);
      if (now(1)) over += note('out', 'shape: 2 of 10', 'danger', 1);
      if (at(2)) over += note('helen', 'a messy message', 'sand', 2);
      if (at(3)) over += note('prompt', 'one new line', 'mint', 3) + note('out', 'amount: 10 of 10', 'mint', 3);
      if (now(0)) go('pa', 'p', 'msg');
      if (now(1)) run('poison');
      if (now(2)) go('ha', 'm', 'req');
      if (now(3)) { go('pa', 'p', 'msg'); go('ao', 'o', 'msg', { delay: 1000 }); }
    }
    if (s === 5) {
      if (b < 2) over += note('prompt', 'world-class expert', 'sand', 0);
      if (at(1)) over += b < 2 ? note('out', 'no clear gain', 'danger', 1) : note('out', '1 guess, 10 times', 'danger', 2);
      if (at(2)) over += note('model', 'temperature 0', 'sand', 2);
      if (now(0)) go('pa', 'p', 'msg');
      if (at(1)) run();
    }
    if (s === 6) {
      over += note('prompt', ['one line', 'the four parts', 'tags and tests'][b], ['sand', 'violet', 'mint'][b], b);
      over += note('out', ['easy to check', 'can break', 'many each day'][b], ['mint', 'danger', 'sand'][b], b);
      go('pa', 'p', 'msg'); go('ao', 'o', 'msg', { delay: 1000 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Helen types one line into her coding assistant: fix the date bug. Her prompt has only a task, so the model guesses, and the wrong file changes.', 'The prompt now has a task, facts, rules and a check. All ten tries correct the date, and each one changes only one file.',
        'The rules stand in the system prompt, and the message of the customer stands between two tags. All ten summaries have the right amount.', 'The rule changes from keep it short to exactly three bullets. All ten replies have three bullets, and three have a line that is too long.',
        'A test takes one part out of the prompt. A messy message finds a gap, and one new line closes it.', 'Two old tips: an expert line in the prompt, and temperature zero. The first does not make the replies more accurate, and the second repeats one guess.',
        'Three cases: one line for a change that is easy to check, four parts for a change that can break the app, and all parts with tags and tests for a program.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d1', title: 'Anatomy of a good prompt', level: 'Beginner',
    legend: [['message', '#f3b47f'], ['answer', '#9fd28f'], ['prompt or text', '#efb041', 1], ['bad reply', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
