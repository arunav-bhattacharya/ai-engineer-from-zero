/* w04d5 · Prompt templates and versions in one picture: the stage is the map of the page. Six steps, with the names and the order of
   the six parts (content/w04d5.tour.json). The code is the hub with four arms: the prompt (-U), Sam (-V), the model (U), and one place (V)
   whose object changes from step to step: the teammate, the git repo, a customer, version 4, the golden set or a registry. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var FORM = {
    wide: { viewBox: [-266, -190, 492, 354], edge: 258, app: [-20, -42], file: [-188, -126], sam: [148, -126], llm: [148, 42], ex: [-188, 42] },
    phone: { viewBox: [-180, -206, 360, 400], edge: 174, app: [0, -14], file: [-126, -77], sam: [126, -77], llm: [126, 49], ex: [-126, 49] }
  };
  var STEPS = ['One word breaks the code', 'One builder for each prompt', 'Fill each slot once', 'A new version, never an edit', 'The golden set decides', 'Where prompts live']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 4, 4];
  // fa: prompt and code, sa: code and Sam, al: code and model, ea: the changing place and code
  var HOT = [[['fa', 'al', 'sa'], ['ea'], ['al']], [['ea'], ['fa'], []], [['fa'], ['ea', 'fa'], []], [['ea'], ['fa'], ['ea', 'al', 'sa']], [['ea', 'al'], ['al'], ['ea'], ['al', 'sa']], [['fa'], ['ea'], ['al'], ['al']]];
  var HI = [[['sam'], ['ex', 'file'], ['app']], [['ex'], ['file'], ['app']], [['file'], ['ex'], ['app']], [['ex'], ['file'], ['app']], [['ex'], ['llm'], ['ex'], ['sam']], [['file'], ['ex'], ['app'], ['app']]];
  var FILE = ['Live prompt', 'Prompt builder', 'Template', 'Version 3', 'Version 4', 'Prompts in git'], EX = ['A teammate', 'Git repo', 'A customer', 'Version 4', 'Golden set', 'A registry'];
  var KIND = ['person', 'ledger', 'person', 'form', 'gate', 'server'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return kind === 'server' ? G.server(F[k][0], F[k][1], 40, 2) : G[kind](F[k][0], F[k][1]); };
    var kind = KIND[s], O = { file: g('form', 'file'), app: g('app', 'app'), sam: g('person', 'sam'), llm: g('model', 'llm'), ex: g(kind, 'ex') };
    var showEx = s === 0 || s === 2 || s === 5 ? at(1) || s !== 5 : true;
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('fa', 'file', 'app', 'end') + link('sa', 'app', 'sam', 'end') + link('al', 'app', 'llm') + (showEx ? link('ea', 'ex', 'app', s === 4 ? 'both' : 'end') : '');
    var bad = s === 0 && at(2) || s === 4 && (b === 1 || b === 2);
    var R = function (l, m) { return { label: l, mark: m }; };
    var rows = s === 1 ? [R('role', 'ok'), R('rules', 'ok'), R('ticket', 'ok')] : s === 2 ? [R('channel', 'ok'), R('ticket', 'ok'), R('language', at(2) ? 'bad' : null)] :
      [R('issue', 'ok'), R('amount', s === 4 && (b === 1 || b === 2) ? 'bad' : 'ok'), R('account', 'ok'), R('next', 'ok')];
    var form = function (o, t, rs, k, en) { return D.Form({ x: o.x, y: o.y, title: t, rows: rs, highlight: hi[k], enter: en }); };
    var x = O.ex, ents = form(O.file, ['Prompt', 'Builder', 'Template', 'v3', 'v4', 'Prompt'][s], rows, 'file') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', cut: 'short', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', face: 'left', highlight: hi.sam }) +
      (!showEx ? '' : s === 0 ? D.Person({ x: x.x, y: x.y, role: 'person', cut: 'bob', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', hold: 'laptop', face: 'right', highlight: hi.ex }) :
        s === 1 ? D.Ledger({ x: x.x, y: x.y, highlight: hi.ex }) :
        s === 2 ? D.Person({ x: x.x, y: x.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'right', highlight: hi.ex }) :
        s === 3 ? form(x, 'v4', rows, 'ex', now(0)) :
        s === 4 ? D.Gate({ x: x.x, y: x.y, state: b === 2 ? 'closed' : 'open', highlight: hi.ex }) :
        D.Server({ x: x.x, y: x.y, units: 2, highlight: hi.ex, enter: now(1) }));
    var nm = function (k, text) { return P({ x: O[k].x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = nm('file', FILE[s]) + nm('app', 'Your code') + nm('sam', 'Sam') + nm('llm', 'The model') + (showEx ? nm('ex', EX[s]) : '');
    var pk = '', anims = [];
    // a note stands under the name of its object; on the phone, the two upper objects have it over them
    var note = function (k, text, tone, from) {
      var up = phone && (k === 'file' || k === 'sam'), w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, lim = F.edge - w;
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(-lim, Math.min(lim, O[k].x)), y: up ? O[k].y - (k === 'sam' ? 48 : 30) : G.under(O[k]) + 23, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kd, o) { pk += K({ id: pid, kind: kd }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += b < 2 ? note('sam', 'four short lines', 'mint', 0) : note('sam', 'an empty pager', 'danger', 2);
      if (at(1)) over += note('file', '+ briefly', 'danger', 1);
      if (at(2)) over += note('llm', 'one line', 'danger', 2) + note('app', 'the code fails', 'danger', 2);
      if (now(0)) { go('fa', 'p', 'msg'); go('al', 'p2', 'msg', { delay: 1000 }); go('al', 'a', 'back', { back: true, delay: 2000 }); go('sa', 'a2', 'back', { delay: 3000 }); }
      if (now(1)) go('ea', 'e', 'poison');
      if (now(2)) go('al', 'a', 'poison', { back: true });
    }
    if (s === 1) {
      over += note('ex', 'review first', 'violet', 0);
      if (at(1)) over += note('file', 'ticket goes last', 'violet', 1);
      if (at(2)) over += note('app', 'empty ticket: stop', 'mint', 2);
      if (now(0)) go('ea', 'e', 'msg');
      if (now(1)) go('fa', 'p', 'msg');
    }
    if (s === 2) {
      over += note('file', 'three slots', 'violet', 0);
      if (at(1)) over += note('ex', '{{channel}} stays', 'mint', 1);
      if (at(2)) over += note('app', 'empty slot: stop', 'danger', 2);
      if (now(0)) go('fa', 'p', 'msg');
      if (now(1)) { go('ea', 'e', 'req'); go('fa', 'p', 'msg', { delay: 1000 }); }
    }
    if (s === 3) {
      over += b < 2 ? note('ex', 'change the copy', 'violet', 0) : note('ex', 'live now', 'mint', 2);
      if (at(1)) over += b < 2 ? note('file', 'still live', 'mint', 1) : note('file', 'kept to go back', 'sand', 2);
      if (at(2)) over += note('app', 'one line in config', 'sand', 2);
      if (now(1)) go('fa', 'p', 'msg');
      if (now(2)) { go('ea', 'p', 'msg'); go('al', 'p2', 'msg', { delay: 1000 }); go('al', 'a', 'back', { back: true, delay: 2000 }); go('sa', 'a2', 'back', { delay: 3000 }); }
    }
    if (s === 4) {
      if (b < 2) over += note('ex', 'saved tickets', 'violet', 0);
      if (b === 1 || b === 2) over += note('file', 'one rule is lost', 'danger', 1) + note('llm', 'amount: $0.00', 'danger', 1);
      if (b === 2) over += note('ex', '8 of 12: blocked', 'danger', 2);
      if (at(3)) over += note('ex', '12 of 12 pass', 'mint', 3) + note('file', 'the rule is back', 'mint', 3) + note('sam', 'the right summary', 'mint', 3);
      if (now(0)) { go('ea', 't', 'req'); go('al', 't2', 'req', { delay: 1000 }); }
      if (now(1)) go('al', 'a', 'poison', { back: true });
      if (now(3)) { go('al', 'a', 'back', { back: true }); go('sa', 'a2', 'back', { delay: 1000 }); }
    }
    if (s === 5) {
      over += note('file', 'the best start', 'mint', 0);
      if (at(1)) over += note('ex', 'no deploy', 'violet', 1);
      if (at(2)) over += b < 3 ? note('app', 'keeps a copy', 'sand', 2) : note('app', 'logs the version', 'mint', 3);
      if (now(0)) go('fa', 'p', 'msg');
      if (now(1)) go('ea', 'e', 'msg');
      if (now(2)) go('al', 'c', 'msg');
      if (now(3)) go('al', 'c', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Your code takes a prompt, calls the model, and sends four short lines to the pager of Sam. ' +
        ['A teammate adds one word, the reply is one line, and the code fails.', 'The prompt is a function in the git repo, and an empty ticket stops the code.', 'A template has three slots. The words of a customer stay as typed, and an empty slot stops the code.', 'Version 4 is a changed copy of version 3, and one line in the config switches between them.', 'Saved tickets test version 4. It fails with 8 of 12 runs, and it passes with 12 of 12 after the repair.', 'Prompts in git are the best start. A registry gives edits with no deploy, and your code keeps a copy.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d5', title: 'Prompt templates and versions', level: 'Beginner',
    legend: [['prompt', '#efb041', 1], ['ticket', '#f3b47f'], ['summary', '#9fd28f'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
