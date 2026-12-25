/* w04d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d5 · Prompt templates and versions in one picture: the stage is the map of the page. Eight steps, with the names and the order of
   the eight parts (content/w04d5.tour.json). The code is the hub with four arms: the prompt (-U), Sam (-V), the model (U), and one place (V)
   whose object changes from step to step: the teammate, the git repo, the builder, a customer, the log, the golden set, version 4 or a registry. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var FORM = {
    wide: { viewBox: [-266, -190, 492, 354], edge: 258, app: [-20, -42], file: [-188, -126], sam: [148, -126], llm: [148, 42], ex: [-188, 42] },
    phone: { viewBox: [-180, -206, 360, 400], edge: 174, app: [0, -14], file: [-126, -77], sam: [126, -77], llm: [126, 49], ex: [-126, 49] }
  };
  var STEPS = ['An alarm with a made-up number', 'The same steps for a prompt', 'One file, one builder', 'Fill each slot once', 'The version and the hash in the log', 'The golden set decides', 'Switch, and a way back', 'When, and where prompts live']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 2, 3, 3, 3, 4, 3, 3];
  // fa: prompt and code, sa: code and Sam, al: code and model, ea: the changing place and code
  var HOT = [[['fa', 'al', 'sa'], ['ea'], ['al', 'sa']], [['ea'], ['ea']], [['fa'], ['fa'], []], [['fa'], ['ea'], ['fa']], [['al', 'ea'], ['ea'], ['ea', 'fa']], [['ea', 'al'], ['al'], ['ea'], ['al', 'sa']], [['fa'], ['ea', 'al'], ['fa']], [['fa'], ['ea'], ['al']]];
  var HI = [[['sam'], ['ex', 'file'], ['sam']], [['file'], ['ex']], [['file'], ['app'], ['app']], [['file'], ['ex'], ['app']], [['ex'], ['ex'], ['file']], [['ex'], ['llm'], ['ex'], ['ex']], [['file'], ['ex'], ['file']], [['file'], ['ex'], ['app']]];
  var FILE = ['Live prompt', 'Prompt file', 'Prompt file', 'Template', 'Version 3', 'Version 4', 'Version 3', 'Prompts in git'], EX = ['A teammate', 'Git repo', 'A customer', 'A customer', 'Log', 'Golden set', 'Version 4', 'A registry'];
  var KIND = ['person', 'ledger', 'person', 'person', 'ledger', 'gate', 'form', 'server'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return kind === 'server' ? G.server(F[k][0], F[k][1], 40, 2) : G[kind](F[k][0], F[k][1]); };
    var kind = KIND[s], O = { file: g('form', 'file'), app: g('app', 'app'), sam: g('person', 'sam'), llm: g('model', 'llm'), ex: g(kind, 'ex') };
    var showEx = s === 0 || s === 7 ? at(1) : true;
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('fa', 'file', 'app', 'end') + link('sa', 'app', 'sam', 'end') + link('al', 'app', 'llm') + (showEx ? link('ea', 'ex', 'app', s === 5 ? 'both' : 'end') : '');
    var bad = s === 0 && at(2) || s === 5 && (b === 1 || b === 2);
    var R = function (l, m) { return { label: l, mark: m }; };
    var lost = s === 0 && at(1) || s === 5 && b < 3;
    var rows = s === 3 ? [R('ticket', 'ok'), R('rules', 'ok'), R('language', at(2) ? 'bad' : null)] : [R('facts only', 'ok'), R('unknown', lost ? 'bad' : 'ok'), R('15 words', 'ok'), R('JSON', 'ok')];
    var form = function (o, t, rs, k, en) { return D.Form({ x: o.x, y: o.y, title: t, rows: rs, highlight: hi[k], enter: en }); };
    var x = O.ex, ents = form(O.file, ['Prompt', 'v1', 'v3', 'Template', 'v3', 'v4', 'v3', 'Prompt'][s], rows, 'file') + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: bad ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', cut: 'short', hair: '#4A3325', beard: true, shirt: '#6F8F6B', skin: 'light', face: 'left', highlight: hi.sam }) +
      (!showEx ? '' : s === 0 ? D.Person({ x: x.x, y: x.y, role: 'person', cut: 'bob', hair: '#8A4B2E', shirt: '#8E78A8', skin: 'light', hold: 'laptop', face: 'right', highlight: hi.ex }) :
        s === 1 || s === 4 ? D.Ledger({ x: x.x, y: x.y, highlight: hi.ex }) :
        s === 2 || s === 3 ? D.Person({ x: x.x, y: x.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'right', highlight: hi.ex }) :
        s === 6 ? form(x, 'v4', rows, 'ex') :
        s === 5 ? D.Gate({ x: x.x, y: x.y, state: b === 2 ? 'closed' : 'open', highlight: hi.ex }) :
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
      over += b < 2 ? note('sam', 'the right alarm', 'mint', 0) : note('sam', 'payment: app', 'danger', 2);
      if (at(1)) over += note('file', 'one rule is gone', 'danger', 1);
      if (at(2)) over += note('llm', 'a made-up number', 'danger', 2) + note('app', 'no error', 'sand', 2);
      if (now(0)) { go('fa', 'p', 'msg'); go('al', 'p2', 'msg', { delay: 1000 }); go('al', 'a', 'back', { back: true, delay: 2000 }); go('sa', 'a2', 'back', { delay: 3000 }); }
      if (now(1)) go('ea', 'e', 'poison');
      if (now(2)) { go('al', 'a', 'poison', { back: true }); go('sa', 'a2', 'poison', { delay: 1000 }); }
    }
    if (s === 1) {
      over += note('file', 'now a file', 'violet', 0);
      if (at(1)) over += note('ex', 'review first', 'mint', 1);
      if (now(1)) go('ea', 'e', 'msg');
    }
    if (s === 2) {
      over += note('file', 'rules and version', 'violet', 0);
      if (at(1)) over += b < 2 ? note('app', 'the full prompt', 'mint', 1) : note('app', 'empty ticket: stop', 'danger', 2);
      if (now(1)) { go('ea', 'e', 'req'); go('fa', 'p', 'msg', { delay: 1000 }); }
    }
    if (s === 3) {
      over += note('file', 'three slots', 'violet', 0);
      if (at(1)) over += note('ex', '{account} stays', 'mint', 1);
      if (at(2)) over += note('app', 'empty slot: stop', 'danger', 2);
      if (now(0)) go('fa', 'p', 'msg');
      if (now(1)) go('ea', 'e', 'req');
    }
    if (s === 4) {
      over += b < 1 ? note('ex', 'one line each', 'violet', 0) : note('ex', 'v3, 6db41d02', 'mint', 1);
      if (at(2)) over += note('file', 'the exact text', 'mint', 2);
      if (now(0)) go('al', 'a', 'back', { back: true });
      if (now(1)) go('ea', 'e', 'msg');
    }
    if (s === 5) {
      if (b < 2) over += note('ex', 'saved tickets', 'violet', 0);
      if (b === 1 || b === 2) over += note('file', 'one rule is gone', 'danger', 1) + note('llm', 'three runs each', 'sand', 1);
      if (b === 2) over += note('ex', '10 of 12: closed', 'danger', 2);
      if (at(3)) over += note('ex', '11 of 12: open', 'mint', 3) + note('file', 'the rule is back', 'mint', 3);
      if (now(0)) { go('ea', 't', 'req'); go('al', 't2', 'req', { delay: 1000 }); }
      if (now(1)) go('al', 'a', 'back', { back: true });
      if (now(3)) { go('al', 'a', 'back', { back: true }); go('sa', 'a2', 'back', { delay: 1000 }); }
    }
    if (s === 6) {
      over += now(1) ? note('ex', 'live', 'mint', 1) + note('file', 'kept', 'sand', 1) + note('app', 'config: 4', 'violet', 1) : note('file', 'live', 'mint', b) + note('app', 'config: 3', 'violet', b) + note('ex', b ? 'kept' : 'waits', 'sand', b);
      if (now(1)) { go('ea', 'p', 'msg'); go('al', 'p2', 'msg', { delay: 1000 }); } else go('fa', 'p', 'msg');
    }
    if (s === 7) {
      over += note('file', 'the best start', 'mint', 0);
      if (at(1)) over += note('ex', 'no deploy', 'violet', 1);
      if (at(2)) over += note('app', 'keeps a copy', 'sand', 2);
      if (now(0)) go('fa', 'p', 'msg');
      if (now(1)) go('ea', 'e', 'msg');
      if (now(2)) go('al', 'c', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Your code takes a prompt, calls the model, and sends an alarm to the phone of Sam. ' +
        ['A teammate takes one rule out, and the next alarm has a made-up number.', 'The prompt moves into the git repo, and each change gets a review.', 'One file holds the rules, the version and the builder. An empty ticket stops the code.', 'A template has three slots. The words of a customer stay as typed, and an empty slot stops the code.', 'Each call writes the version and the hash into the log, so a reply leads back to its text.', 'Saved tickets test version 4. With 10 of 12 runs the gate stays closed, and with 11 of 12 it opens.', 'The config names the live version, so it can go to version 4 and back to version 3.', 'Prompts in git are the best start. A registry gives edits with no deploy, and your code keeps a copy.'][s] };
  }
  window.LESSON_STAGE = { id: 'w04d5', title: 'Prompt templates and versions', level: 'Beginner',
    legend: [['prompt', '#efb041', 1], ['ticket', '#f3b47f'], ['reply', '#9fd28f'], ['fault', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 15.198, "beats": [{"t": 0.5, "d": 4.887, "text": "The code of Sam sends each ticket to the model, and the reply becomes an alarm on his phone."}, {"t": 6.137, "d": 2.873, "text": "A teammate takes one rule out of the live prompt."}, {"t": 9.759, "d": 4.139, "text": "The next reply has a reference that no payment has, and the code passes it on."}], "rule": ["warn", "The trap", "A reply with the right form can still have a wrong fact."]}, {"dur": 10.034, "beats": [{"t": 0.5, "d": 3.909, "text": "The prompt moves out of the settings page and into the git repo."}, {"t": 5.159, "d": 3.575, "text": "Now each change is a commit, and a teammate reviews it."}], "rule": ["insight", "Key idea", "A prompt gets a version, a test, a history and a review, like code."]}, {"dur": 13.425, "beats": [{"t": 0.5, "d": 3.585, "text": "One file holds the fixed rules, the version and the builder."}, {"t": 4.835, "d": 3.562, "text": "The code calls the builder with the ticket, and gets the full prompt back."}, {"t": 9.147, "d": 2.978, "text": "If the ticket is empty, no call goes to the model."}], "rule": ["tip", "Tip", "Keep the fixed text as a plain string, and add the ticket at the end."]}, {"dur": 14.901, "beats": [{"t": 0.5, "d": 3.303, "text": "With a template file, the code fills the slots before each call."}, {"t": 4.553, "d": 4.615, "text": "A customer sends text that looks like a slot. The code does not touch it."}, {"t": 9.918, "d": 3.683, "text": "The language has no value, so the code stops before the model."}], "rule": ["insight", "Key idea", "Fill in one pass, and check that no slot is left."]}, {"dur": 14.202, "beats": [{"t": 0.5, "d": 3.994, "text": "The model replies, and the code writes one line into the log."}, {"t": 5.244, "d": 3.32, "text": "The line has the version and the hash of the prompt."}, {"t": 9.314, "d": 3.588, "text": "Later, Sam goes from a strange reply back to its exact text."}], "rule": ["next", "Rule", "Log the version, the hash and the model with every call."]}, {"dur": 18.394, "beats": [{"t": 0.5, "d": 3.305, "text": "The golden set sends its saved tickets through version 4."}, {"t": 4.555, "d": 4.855, "text": "The model answers three times for each ticket, and code compares the fields."}, {"t": 10.16, "d": 2.756, "text": "Too many runs fail, so the gate stays closed."}, {"t": 13.666, "d": 3.428, "text": "The rule comes back, the gate opens, and the change can go live."}], "rule": ["next", "Rule", "Run the golden set on every prompt change and every model change."]}, {"dur": 13.733, "beats": [{"t": 0.5, "d": 3.517, "text": "Both versions are in the code, and the config names version 3."}, {"t": 4.767, "d": 3.498, "text": "The config changes to version 4, and the next call uses it."}, {"t": 9.015, "d": 3.418, "text": "If an alarm looks wrong, the config names version 3 again."}], "rule": ["tip", "Tip", "Keep the old version until the next one is live."]}, {"dur": 13.781, "beats": [{"t": 0.5, "d": 3.065, "text": "Most teams start here: the prompts are files in git."}, {"t": 4.315, "d": 4.506, "text": "A registry is a separate service. People change a prompt there with no deploy."}, {"t": 9.571, "d": 2.91, "text": "Your code keeps a copy, so it runs when the registry is down."}], "rule": ["insight", "Key idea", "A store of one vendor can close. Keep your prompts where you control them."]}]} };
  window.LESSON_STAGE = keep;
})();
