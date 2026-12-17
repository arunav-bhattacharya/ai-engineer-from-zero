/* w14d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w14d3 · System design: agent platform: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer -(U)-> the router (a signpost) -(V)-> a fixed flow (plain code), and the router -(U)-> the agent run.
   The agent -(V)-> the tool gateway -(V)-> the payments API, on one V line. The caps gauge -(V)-> the agent, the agent
   -(U)-> its history (a ledger) -(V)-> the evals, and the approver -(-U)-> the payments API.
   Names of the top row sit above; the others sit below, and the name of the caps sits to its left.
   Step 1 names the six parts; step 2 routes most traffic to a fixed flow; step 3 crashes the worker and retries with the
   same key; step 4 puts a gateway in front of the tools and adds the approver; step 5 checks caps, traces and evals;
   step 6 cites three published systems.
   Numbers: an agent uses about 4x the tokens of a chat, multi-agent about 15x (Anthropic, 2025); a 40-step run costs
   about $4.22, and a $0.50 cap stops it after step 13 (w14/agent_budget.py, example prices $2 / $10 per million tokens).
   All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    user: G.person(-308, -56), router: G.signpost(-196, 0), fixed: G.app(-84, -56), agent: G.person(-84, 56),
    caps: G.gauge(-196, 112), gate: G.gate(28, 0), pay: G.server(140, -56), hist: G.ledger(28, 112),
    evals: G.scales(140, 56), human: G.person(252, 0)
  };
  var STEPS = [
    { t: 'Six parts to cover', short: 'Workflow first', sec: 0 },
    { t: 'Workflow first', short: 'A run that survives a crash', sec: 1 },
    { t: 'A run that survives a crash', short: 'One front door for tools', sec: 2 },
    { t: 'One front door for tools', short: 'Caps checked in code', sec: 3 },
    { t: 'Caps checked in code', short: 'Three real systems', sec: 4 },
    { t: 'Three real systems', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  var UP = { user: 1, fixed: 1 };  // the top row: names go above (the tall server's name goes under it)

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  function left(items, on, from) { return list(-250, -160, items, on, from); }
  function right(items, on, from) { return list(190, -160, items, on, from); }
  function py(k, n) { var o = O[k]; return UP[k] ? o.y - (k === 'pay' ? 56 : 40) - 26 * n : G.under(o) + 26 * n; }   // the server stack is tall
  function tag(k, text, tone, on) { return enterG(on, P({ x: O[k].x, y: py(k, 1), text: text, tone: tone })); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { user: 'customer', router: 'router', fixed: 'fixed flow', agent: 'agent run', caps: 'caps',
    gate: 'tool gateway', pay: 'payments API', hist: 'history', evals: 'evals', human: 'approver' };
  var CHAIN = [['user', 'router'], ['router', 'fixed'], ['router', 'agent'], ['caps', 'agent'], ['agent', 'gate'],
    ['gate', 'pay'], ['agent', 'hist'], ['hist', 'evals'], ['human', 'pay']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {}, show = { human: s === 3 && at(2) || s === 5 };
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    var Dm = function (ks) { ks.forEach(function (k) { dim[k] = true; }); };
    if (s === 0) H([['user', 'router', 'agent'], ['gate', 'hist', 'caps'], ['agent']][b]);
    if (s === 1) { Dm(['caps', 'hist', 'evals']); H([['router', 'fixed'], ['agent'], ['agent']][b]); }
    if (s === 2) { Dm(['caps', 'evals']); H([['agent', 'hist'], ['agent', 'pay'], ['gate', 'pay']][b]); }
    if (s === 3) { Dm(['caps', 'evals']); H([['gate'], ['gate'], ['human', 'pay']][b]); }
    if (s === 4) H([['caps', 'agent'], ['caps'], ['hist', 'evals']][b]);
    if (s === 5) H([['agent', 'hist'], ['gate', 'evals'], ['gate']][b]);
    var crash = s === 2 && b === 1;
    var L = {};
    CHAIN.forEach(function (c) {
      if (c[0] === 'human' && !show.human) return;
      var id = c[0] + c[1], solid = !dim[c[0]] && !dim[c[1]];
      var v = solid ? 'solid' : 'dashed';
      if (crash && id === 'agentgate') v = 'cut';
      L[id] = D.Connect(O[c[0]], O[c[1]], { id: id, variant: v });
    });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var arms = [{ dir: 'V', label: 'flow', on: s === 1 && b === 0 }, { dir: 'U', label: 'agent', on: s === 1 && b === 1 }];
    var ents =
      D.Gauge({ x: O.caps.x, y: O.caps.y, value: s === 4 && b === 1 ? 1 : s === 4 ? .55 : .3, highlight: hi.caps, dim: dim.caps }) +
      D.Ledger({ x: O.hist.x, y: O.hist.y, rows: s === 2 && at(1) ? 8 : 6, highlight: hi.hist, dim: dim.hist }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user, dim: dim.user }) +
      D.Signpost({ x: O.router.x, y: O.router.y, arms: arms, highlight: hi.router, dim: dim.router }) +
      D.App({ x: O.fixed.x, y: O.fixed.y, highlight: hi.fixed, dim: dim.fixed }) +
      D.Person({ x: O.agent.x, y: O.agent.y, role: 'bot', face: 'right', highlight: hi.agent, dim: dim.agent || crash }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 3 && b === 1 ? 'closed' : 'open', highlight: hi.gate, dim: dim.gate }) +
      D.Scales({ x: O.evals.x, y: O.evals.y, tilt: s === 4 && b === 2 ? 1 : 0, highlight: hi.evals, dim: dim.evals }) +
      D.Server({ x: O.pay.x, y: O.pay.y, highlight: hi.pay, dim: dim.pay }) +
      (show.human ? enterG(s === 3 && now(2), D.Person({ x: O.human.x, y: O.human.y, role: 'person', face: 'left', highlight: hi.human })) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k] || (k === 'human' && !show.human)) return '';
      var tone = hi[k] ? 'mint' : 'plain';
      if (k === 'caps') return P({ x: O.caps.x - 72, y: O.caps.y + 22, text: NAMES[k], tone: tone });
      return P({ x: O[k].x, y: py(k, 0), text: NAMES[k], tone: tone });
    }).join('');
    var m = mover();
    if (s === 0) {
      if (at(1)) over += left([['1. tool calls · 2. state · 3. sandbox', 'violet'], ['4. billing · 5. traces · 6. tenants', 'violet']], now(1));
      if (at(2)) over += right([['"we use Docker": no threat model', 'danger'], ['no spend limit', 'danger']], now(2));
      if (now(0)) { m.go('userrouter', 'q', 'req'); m.go('routeragent', 'q2', 'req', { delay: 1100 }); }
      if (now(1)) { m.go('agentgate', 't', 'mine'); m.go('agenthist', 'h', 'write', { delay: 600 }); }
    }
    if (s === 1) {
      over += left([['"pay my power bill": a fixed flow', 'mint']], now(0));
      if (at(1)) over += tag('agent', 'ambiguous requests only', 'violet', now(1));
      if (at(2)) over += right([['an agent: about 4x the tokens', 'sand'], ['multi-agent: about 15x', 'danger']], now(2));
      if (now(0)) { m.go('userrouter', 'q', 'req'); m.go('routerfixed', 'q2', 'req', { delay: 1100 }); }
      if (now(1)) { m.go('userrouter', 'q', 'req'); m.go('routeragent', 'q2', 'req', { delay: 1100 }); }
    }
    if (s === 2) {
      over += left([['each call is an Activity', 'violet']], now(0));
      if (now(0)) { m.go('agentgate', 't', 'mine'); m.go('agenthist', 'h', 'write', { delay: 600 }); }
      if (now(1)) over += tag('agent', 'crash after the charge', 'danger', true) + right([['replay: finished steps skip', 'sand']], true);
      if (at(2)) over += left([['key = Run ID + Activity ID', 'mint']], now(2), 1) + right([['same key: payments stored: 1', 'mint']], now(2));
      if (now(2)) { m.go('agentgate', 't', 'mine'); m.go('gatepay', 't2', 'mine', { delay: 1100 }); m.go('gatepay', 'r', 'back', { delay: 2300, back: true }); }
    }
    if (s === 3) {
      over += right([['credentials scoped to one tenant', 'mint'], ['read tools apart from write tools', 'mint']], now(0));
      if (now(0)) { m.go('agentgate', 't', 'mine'); m.go('gatepay', 't2', 'mine', { delay: 1100 }); }
      if (at(1)) over += left([['PocketOS: a token with too much access', 'danger']], now(1));
      if (at(2)) over += left([['Rule of Two: a person approves writes', 'violet']], now(2), 1);
      if (now(2)) m.go('humanpay', 'a', 'back');
    }
    if (s === 4) {
      over += left([['max steps · max dollars · max time', 'sand']], now(0));
      if (now(0)) m.go('capsagent', 'c', 'req');
      if (at(1)) over += right([['40 steps: $4.22 a run', 'danger'], ['$0.50 cap: stops at step 13', 'mint']], now(1));
      if (at(2)) over += left([['evals: each step, pass^k', 'violet']], now(2), 1);
      if (now(2)) { m.go('agenthist', 'h', 'write'); m.go('histevals', 'e', 'back', { delay: 1100 }); }
    }
    if (s === 5) {
      over += left([['Anthropic: parallel subagents', 'mint']], now(0));
      if (at(1)) over += right([['Spotify Honk: a small box, code checks', 'mint']], now(1));
      if (at(2)) over += left([['Shopify Sidekick: guidance per tool', 'mint']], now(2), 1);
      if (now(0)) m.go('agenthist', 'h', 'write');
      if (now(1)) { m.go('agentgate', 't', 'mine'); m.go('histevals', 'e', 'back', { delay: 600 }); }
      if (now(2)) m.go('agentgate', 't', 'mine');
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An agent platform on an isometric floor: a router sends most customer requests to a fixed flow and ambiguous ones to an agent run. The agent calls tools only through a gateway to the payments API, saves each step in its history, checks caps before each call, and an approver confirms payments. Evals read the history.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = s === 0 ? ['Not decided yet', 'warn'] : s === 1 ? [['Plain code: a fixed flow', 'good'], ['The agent, for some requests', 'good'], ['Code first, the agent rarely', 'good']][b]
      : ['Code first, the agent rarely', 'good'];
    var crash = s < 2 ? ['Not planned yet', 'warn'] : s === 2 ? [['History saves each step', 'good'], ['The payment step retries', 'warn'], ['One charge, same key', 'good']][b]
      : ['Replay, with the same key', 'good'];
    var spend = s === 0 ? ['Nothing yet', 'bad'] : s === 1 ? (b === 2 ? ['Agents cost 4 to 15x', 'warn'] : ['Not capped yet', 'warn'])
      : s < 4 ? ['Not capped yet', 'warn'] : s === 4 ? [['Caps checked in code', 'good'], ['The cap stops step 13', 'good'], ['Caps, traces and evals', 'good']][b]
      : ['Caps, traces and evals', 'good'];
    return [['Who decides the steps?', who[0], who[1]], ['What if it crashes?', crash[0], crash[1]], ['What limits the spend?', spend[0], spend[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w14d3', title: 'System design: agent platform', level: 'Intermediate',
    legend: [['a request', '#f3b47f'], ['a tool call', '#b79ce6'], ['a result', '#9fd28f']],
    viewBox: [-470, -182, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w14d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.292, "beats": [{"t": 0.5, "d": 8.837, "text": "The prompt: a platform where many teams run agents at scale. One run makes many calls, lasts minutes and can move money."}, {"t": 10.087, "d": 6.562, "text": "Cover six parts: tool calls, state, sandboxing, billing, observability and the isolation between tenants."}, {"t": 17.4, "d": 7.592, "text": "The usual mistakes: you treat agents as plain model serving, you say \"we use Docker\" with no threat model, and you set no spend limit."}], "rule": ["insight", "Key idea", "One agent run makes many calls."]}, {"dur": 21.345, "beats": [{"t": 0.5, "d": 7.008, "text": "A router reads each request first. \"Pay my power bill on the due date\" takes a fixed flow in plain code."}, {"t": 8.258, "d": 4.608, "text": "Only the ambiguous requests reach the agent, a model that picks its own steps."}, {"t": 13.616, "d": 6.429, "text": "An agent uses about 4 times the tokens of a chat. A multi-agent system uses about 15 times."}], "rule": ["tip", "Tip", "An agent uses about 4 times the tokens of a chat."]}, {"dur": 27.579, "beats": [{"t": 0.5, "d": 6.942, "text": "Each model call and each tool call is an Activity. The history saves each finished step."}, {"t": 8.192, "d": 8.069, "text": "The worker crashes after the charge. On restart, the replay skips the finished steps, and only the payment step runs again."}, {"t": 17.011, "d": 9.268, "text": "The retry sends the same key, built from the Run ID and the Activity ID. The payments API returns the first result, so the customer pays once."}], "rule": ["warn", "Watch out", "Never put the attempt number in the key."]}, {"dur": 25.401, "beats": [{"t": 0.5, "d": 8.364, "text": "Every tool call goes through one gateway. It holds credentials scoped to one tenant, and it keeps read tools apart from write tools."}, {"t": 9.614, "d": 6.57, "text": "In April 2026, a token with too much access let a coding agent delete a production volume in about 9 seconds."}, {"t": 16.933, "d": 7.168, "text": "A bill-pay agent can move money. So its input must be trusted, or a person approves each write."}], "rule": ["warn", "Watch out", "Untrusted input and the power to pay need a person to approve."]}, {"dur": 24.082, "beats": [{"t": 0.5, "d": 4.849, "text": "Code checks the caps before every model call: steps, dollars and time."}, {"t": 6.099, "d": 9.129, "text": "Each step sends the whole history again. A 40-step run costs about $4.22, and a cap of 50 cents stops it after step 13."}, {"t": 15.979, "d": 6.803, "text": "The history becomes the trace. Evals score each step, and on flows that move money, all k tries must pass."}], "rule": ["insight", "Key idea", "A cap is the only thing between a loop and the bill."]}, {"dur": 24.052, "beats": [{"t": 0.5, "d": 7.586, "text": "Anthropic: a lead agent starts 3 to 5 subagents that search in parallel, and the plan lives outside the context window."}, {"t": 8.836, "d": 5.436, "text": "Spotify Honk: the agent works in a small box, and code checks its work before a person reviews it."}, {"t": 15.022, "d": 7.73, "text": "Shopify Sidekick: past 50 tools, the prompt became a tangle. So now each tool returns its own guidance."}], "rule": ["next", "Next", "Lesson 123: Concept drill is a drill on concepts."]}]} };
  window.LESSON_STAGE = keep;
})();
