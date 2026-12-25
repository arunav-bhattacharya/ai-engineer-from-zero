/* The concept video of w09d3 (Multi-agent setups): the flat Origin figures of its panels (conceptvideo.py, kind figure).
   Each function gets (phone, st) and returns { svg, legend }; st.beat moves the accent to the thing that the voice names.
   The kind of each figure comes from the choose-a-figure questions of the origin-design-system skill. All numbers are
   from the lesson text (content/w09d3.json). */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  var at = function (st, list) { return list[Math.min(st.beat, list.length - 1)]; };

  /* tokens · chart (numbers to compare). Claim: a team spends far more tokens than one agent. */
  function tokens(phone, st) {
    var a = at(st, [-1, -1, 2, 2, 2]);
    return K.rows(phone, 'Tokens, against one chat', [
      ['A chat', '1x', 1 / 15, a === 0], ['One agent', 'about 4x', 4 / 15, a === 1], ['Multi-agent setup', 'about 15x', 1, a === 2]],
      'Tokens against one chat: one agent uses about 4 times, a multi-agent setup about 15 times.');
  }

  /* sides · chart (numbers on two sides of zero): the chart of the lesson page, with the accent on one side. */
  function sides(phone, loss) {
    var s = K.size(phone), C = s.C, kids = [], half = phone ? 130 : 220, zx = C - (phone ? 0 : 20), sc = half / 100, bh = 28, y1 = 50, y2 = 140;
    function X(v) { return zx + v * sc; }
    kids.push(O.el('path', { d: 'M' + zx + ' ' + (y1 - 34) + 'V' + (y2 + 34), stroke: 'var(--d-ink)', 'stroke-width': O.SW }), K.mid(zx, y2 + 52, '0'));
    kids.push(K.rect(zx, y1 - bh / 2, X(81) - zx, bh, loss ? 'mint' : 'accent', 3), K.mid((zx + X(81)) / 2, y1 - 22, 'Finance-Agent'), K.mid((zx + X(81)) / 2, y1 + 32, '+81%', { strong: !loss }));
    kids.push(K.rect(X(-70), y2 - bh / 2, X(-39) - X(-70), bh, 'gone', 3), K.rect(X(-39), y2 - bh / 2, zx - X(-39), bh, loss ? 'accent' : 'peach', 3));
    kids.push(K.mid((zx + X(-70)) / 2, y2 - 22, 'PlanCraft'), K.mid(Math.min((zx + X(-70)) / 2, zx - (phone ? 72 : 62)), y2 + 32, '−39% to −70%', { strong: loss }));
    if (!phone) kids.push(O.note(zx + 12, y2 + 4.5, 'each step depends on the last'), O.note(zx - 12, y1 + 4.5, 'parts run in parallel', { anchor: 'end' }));
    return { svg: O.svg(s.W, y2 + 64, 'Change against one agent, on two benchmarks of one Google study: +81% on Finance-Agent, where the parts run in parallel; 39% to 70% worse on PlanCraft, where each step depends on the last.', kids), legend: null };
  }
  function sidesFor(phone) { return sides(phone, false); }
  function sidesAgainst(phone) { return sides(phone, true); }

  /* amp · chart (numbers to compare). Claim: a checker in the middle keeps a mistake small. */
  function amp(phone, good) {
    return K.rows(phone, 'Error amplification', [
      ['Independent agents, no checker', 'up to 17.2x', 1, !good, 'peach'], ['A central orchestrator that checks', '4.4x', 4.4 / 17.2, good]],
      'Error amplification: independent agents with no checker, up to 17.2 times; a central orchestrator that checks, 4.4 times.');
  }
  function ampBad(phone) { return amp(phone, false); }
  function ampGood(phone) { return amp(phone, true); }

  /* mast · chart (numbers to compare): the failures that came up most in the MAST study. */
  function mast(phone, st) {
    var a = at(st, [[], [0, 1], [2, 3]]);
    var r = [['Steps that repeat', '15.7%', 15.7], ['Reasoning does not match the action', '13.2%', 13.2], ['No sense of when to stop', '12.4%', 12.4], ['Task spec ignored', '11.8%', 11.8]];
    return K.rows(phone, 'Share of failures', r.map(function (x, i) { return [x[0], x[1], x[2] / 15.7, a.indexOf(i) >= 0, 'lilac']; }),
      'The failures that came up most in 1,642 traces: steps that repeat 15.7%, reasoning that does not match the action 13.2%, no sense of when to stop 12.4%, a task spec that the agents ignore 11.8%.');
  }

  /* brief · anatomy (one text and its parts): the brief of one contract worker. */
  function brief(phone, st) {
    var a = at(st, [-1, -1, [0, 1], [2, 3], [1]]), on = function (i) { return a !== -1 && a.indexOf(i) >= 0; };
    return K.anatomy(phone, [
      { g: 'The brief of one worker', t: 'Objective', s: 'list changes to fees, terms and liability', m: on(0) ? 'accent' : 'lilac' },
      { t: 'Output format', s: 'JSON with three lists', m: on(1) ? 'accent' : 'lilac' },
      { t: 'Tools and sources', s: 'the contract text only', m: on(2) ? 'accent' : 'lilac' },
      { t: 'Task boundaries', s: 'no advice, at most 3 tool calls', m: on(3) ? 'accent' : 'lilac' }],
      'The brief of one contract worker in four parts: an objective, an output format, tools and sources, task boundaries.');
  }

  /* cost · chart (numbers to compare): one agent against five workers and a lead, at the example prices. */
  function cost(phone, st) {
    var a = at(st, [-1, 0, 1, 1, -1]);
    return K.rows(phone, 'Cost per run, example prices', [
      ['One agent', 'about $0.07', 0.0675 / 0.1275, a === 0], ['Five workers and a lead', 'about $0.13', 1, a === 1, 'butter']],
      'Cost per run at the example prices: one agent about $0.07, five workers and a lead about $0.13.');
  }

  /* cost40 · chart (a bar divided into parts): the worked example with 40 contract workers. */
  function cost40(phone) {
    return K.split(phone, 'The worked example: 40 contracts', [
      { t: 'One run', v: 'about $1.28', parts: [[1.20, 'accent', 'workers: $1.20'], [0.075, 'butter', 'lead: $0.075']] }],
      'The worked example: 40 contract workers cost $1.20 and the lead $0.075, about $1.28 for each run.');
  }

  window.CONCEPT_FIGS = { tokens: tokens, sidesFor: sidesFor, sidesAgainst: sidesAgainst, ampBad: ampBad, ampGood: ampGood, mast: mast, brief: brief, cost: cost, cost40: cost40 };
})();
