/* w14d5 · Coding drill: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even). Links are 4 cells long.
   The method is a zigzag on the left: the task -(U)-> you -(V)-> a test first -(U)-> your code. The time box -(V)-> you,
   and you -(U)-> the interviewer (you talk while you work).
   Step 3: the assistant (a model chip) -(-V)-> your review (a gate) -(-V)-> your code. The old import of FastMCP fails on
   version 2 of the MCP Python SDK, which renamed it to MCPServer.
   Step 4: your code <-(V)-> the model, and your code -(U)-> the repeat guard (a gate) -(U)-> the status tool. The tool
   returns None with no error flag, so the model asks again; the fix is a structured error, then guards in code.
   Step 5: your code -(U)-> the drill log. Four drills: retry 8 min, retriever 10, tool loop 12, eval check 8.
   The picture is a mirror about the stage centre line x = -112 (the test and the interviewer): you mirror your code, the
   task mirrors the model and the review gate, the time box mirrors the repeat guard and the drill log, all 8 cells from
   their hubs; the assistant and the status tool stand 6 cells further out. Notes stand in two columns at x = -112 ± 295.
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    spec: G.docs(-336, -56), clock: G.stopwatch(-336, 56), you: G.person(-224, 0), tests: G.form(-112, -56),
    boss: G.person(-112, 56), code: G.app(0, 0),
    ai: G.model(112, -56), asst: G.model(196, -98), review: G.gate(112, -56), guard: G.gate(112, 56), tool: G.tool(196, 98), log: G.ledger(112, 56)
  };
  var STEPS = [
    { t: 'Four formats', short: 'Read, test, build, verify', sec: 0 },
    { t: 'Read, test, build, verify', short: 'Review the assistant', sec: 1 },
    { t: 'Review the assistant', short: 'Stop a looping agent', sec: 2 },
    { t: 'Stop a looping agent', short: 'Four drills on the clock', sec: 3 },
    { t: 'Four drills on the clock', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-407, -160, items, on, from); }
  function right(items, on, from) { return list(183, -160, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { spec: 'the task', clock: 'time box', you: 'you', tests: 'tests', boss: 'interviewer', code: 'your code' };
  var BASE = [['spec', 'you'], ['clock', 'you'], ['you', 'tests'], ['you', 'boss'], ['tests', 'code']];
  var UP = { spec: 1, tests: 1 };  // names above the object

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    if (s === 0) { dim.boss = dim.clock = true; H([['spec'], ['spec'], ['spec']][b]); }
    if (s === 1) H([['spec', 'you'], ['tests', 'code'], ['code', 'boss']][b]);
    if (s === 2) { dim.spec = dim.clock = dim.boss = true; H([['ai'], ['review'], ['code']][b]); }
    if (s === 3) { dim.spec = dim.clock = dim.boss = dim.tests = true; H([['ai', 'tool'], ['tool'], ['guard']][b]); }
    if (s === 4) { dim.spec = dim.boss = true; H([['tests'], ['clock', 'tests'], ['log']][b]); }
    var L = {};
    BASE.forEach(function (c) {
      var id = c[0] + c[1];
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: dim[c[0]] || dim[c[1]] ? 'dashed' : 'solid' });
    });
    if (s === 2) {
      L.air = D.Connect(O.asst, O.review, { id: 'air' });
      L.rc = D.Connect(O.review, O.code, { id: 'rc', variant: b < 2 ? 'cut' : 'solid' });
    }
    if (s === 3) {
      L.ca = D.Connect(O.code, O.ai, { id: 'ca', heads: 'both', busy: b === 0 });
      L.cg = D.Connect(O.code, O.guard, { id: 'cg' });
      L.gt = D.Connect(O.guard, O.tool, { id: 'gt', variant: b === 2 ? 'cut' : 'solid' });
    }
    if (s === 4) L.cl = D.Connect(O.code, O.log, { id: 'cl' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var marks = [null, null, null, null];
    if (s === 1 && at(2)) marks = ['ok', 'bad', null, null];
    if (s === 4 && at(1)) marks = ['ok', 'ok', 'ok', 'ok'];
    var ents =
      D.Docs({ x: O.spec.x, y: O.spec.y, count: s === 0 && at(1) ? 4 : null, highlight: hi.spec, dim: dim.spec }) +
      D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 1 ? [.15, .35, .55][b] : s === 4 ? [.3, .7, .95][b] : .1, highlight: hi.clock, dim: dim.clock }) +
      D.Form({ x: O.tests.x, y: O.tests.y, rows: marks.map(function (m) { return { mark: m }; }), highlight: hi.tests, dim: dim.tests }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'right', highlight: hi.you, dim: dim.you }) +
      D.Person({ x: O.boss.x, y: O.boss.y, role: 'person', face: 'left', highlight: hi.boss, dim: dim.boss }) +
      D.App({ x: O.code.x, y: O.code.y, highlight: hi.code, dim: dim.code });
    if (s === 2) ents += D.Gate({ x: O.review.x, y: O.review.y, state: b < 2 ? 'closed' : 'open', highlight: hi.review }) +
      D.Model({ x: O.asst.x, y: O.asst.y, label: 'AI', mat: 'orange', highlight: hi.ai });
    if (s === 3) ents += D.Gate({ x: O.guard.x, y: O.guard.y, state: b < 2 ? 'open' : 'closed', highlight: hi.guard }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) + D.Model({ x: O.ai.x, y: O.ai.y, label: 'LLM', highlight: hi.ai });
    if (s === 4) ents += D.Ledger({ x: O.log.x, y: O.log.y, rows: at(2) ? 6 : 4, highlight: hi.log });

    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      var tone = hi[k] ? 'mint' : 'plain', o = O[k];
      return P({ x: o.x, y: UP[k] ? o.y - 44 : G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var nm = function (k, text, dy) { return P({ x: O[k].x, y: dy != null ? O[k].y + dy : G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var side = function (k, text) { return P({ x: O[k].x + 84, y: O[k].y, text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    if (s === 2) over += P({ x: O.asst.x + 74, y: O.asst.y + 14, text: 'assistant', tone: hi.ai ? 'mint' : 'plain' }) + P({ x: O.review.x + 88, y: O.review.y + 26, text: 'your review', tone: hi.review ? 'mint' : 'plain' });
    if (s === 3) over += side('ai', 'the model') + P({ x: O.tool.x + 70, y: O.tool.y + 16, text: 'get_status', tone: hi.tool ? 'mint' : 'plain' }) +
      P({ x: O.guard.x - 14, y: O.guard.y + 46, text: b === 2 ? 'call 3: STOPPED' : 'repeat guard', tone: b === 2 ? 'danger' : hi.guard ? 'mint' : 'plain' });
    if (s === 4) over += nm('log', 'drill log');

    var m = mover();
    if (s === 0) {
      over += left([['multi-file, with an assistant', 'violet']], now(0));
      if (now(0)) m.go('specyou', 't', 'req');
      if (at(1)) over += left([['progressive spec: 4 levels', 'violet']], now(1), 1);
      if (at(2)) over += right([['applied AI: an agent that loops', 'violet'], ['practical: parse input, apply rules', 'violet']], now(2));
    }
    if (s === 1) {
      over += left([['1. read the task · 2. say it back', 'violet']], now(0));
      if (now(0)) m.go('specyou', 't', 'req');
      if (at(1)) over += right([['3. one test · 4. build small', 'violet']], now(1));
      if (now(1)) { m.go('youtests', 'y', 'mine'); m.go('testscode', 'y2', 'mine', { delay: 1100 }); }
      if (at(2)) over += right([['5. verify · 6. talk out loud', 'violet']], now(2), 1) +
        enterG(now(2), D.Say({ x: -330, y: 132, text: 'First I test one retry.', from: 'person', tail: 'tr', max: 200 }));
      if (now(2)) { m.go('testscode', 'r', 'back', { back: true }); m.go('youboss', 'v', 'mine'); }
    }
    if (s === 2) {
      over += enterG(now(0), D.Say({ x: -55, y: -143, text: 'from mcp.server.fastmcp import FastMCP', from: 'bot', tail: 'br', max: 230 }));
      if (now(0)) m.go('air', 'c', 'mine');
      if (at(1)) over += right([['mcp 2.x: FastMCP is now MCPServer', 'danger']], now(1));
      if (at(2)) over += left([['read every line · check the version', 'mint']], now(2));
      if (now(2)) m.go('rc', 'c2', 'mine');
    }
    if (s === 3) {
      over += enterG(now(0), D.Say({ x: 220, y: -150, text: 'get_status PAY-0042', from: 'bot', tail: 'bl', max: 200 }));
      if (now(0)) { m.go('ca', 'q', 'req', { back: true }); m.go('cg', 'q2', 'req', { delay: 1100 }); m.go('gt', 'q3', 'req', { delay: 2000 }); }
      over += P({ x: O.tool.x + 4, y: O.tool.y - 98, text: at(1) ? 'error: list the payments' : 'None, no error flag', tone: at(1) ? 'mint' : 'sand' });
      if (now(1)) m.go('gt', 'e', 'back', { back: true });
      if (at(2)) over += left([['step cap · repeat check · token budget', 'mint']], now(2));
    }
    if (s === 4) {
      over += left([['retry wrapper · 8 min', 'violet'], ['tiny retriever · 10 min', 'violet']], now(0)) + right([['tool loop · 12 min', 'violet'], ['eval check · 8 min', 'violet']], now(0));
      if (now(1)) m.go('testscode', 'r', 'back', { back: true });
      if (at(2)) over += right([['then read the model answer', 'mint']], now(2), 2);
      if (now(2)) m.go('cl', 'w', 'mine');
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A coding round on an isometric floor: the task goes to you, you write a test first, and the test drives your code, with a time box and an interviewer beside you. Later steps add an AI assistant whose code passes your review gate, a model that calls a status tool behind a repeat guard, and a drill log that keeps your times.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var fmt = s === 0 ? [['Multi-file, with AI', 'good'], ['A progressive spec', 'good'], ['One of four', 'good']][b] : ['Known: four formats', 'good'];
    var first = s === 0 ? ['Not decided yet', 'warn'] : s === 1 ? [['Read the task', 'good'], ['Write one test', 'good'], ['Build small, verify', 'good']][b]
      : ['Read, then test', 'good'];
    var risk = s < 2 ? ['Not checked yet', 'warn'] : s === 2 ? [['An old import', 'bad'], ['Import fails: caught', 'good'], ['Fixed in seconds', 'good']][b]
      : s === 3 ? [['The agent loops', 'bad'], ['The error says what next', 'good'], ['A guard stops call 3', 'good']][b]
      : ['Tests on the clock', 'good'];
    return [['Which format is it?', fmt[0], fmt[1]], ['What do you do first?', first[0], first[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d5', title: 'Coding drill', level: 'Intermediate',
    legend: [['a request', '#f3b47f'], ['your code', '#b79ce6'], ['a result', '#9fd28f']],
    viewBox: [-552, -200, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();
