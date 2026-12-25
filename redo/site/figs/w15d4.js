/* w15d4 · Repair only the failed branch: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js) with
   choose-a-figure.md. The numbers come from the runs of labs/w15/d4_graph.py with qwen3.5:4b and from tests/test_longcase_graph.py. */
(function () {
  var K = window.OriginKinds;

  /* rounds · matrix. Claim: after round 0 only money and its reader run again. Reason: four parts against four rounds, each cell is
     written or saved. The accent is a part that the model wrote. The run is C-02 with four parts by the model. */
  function rounds(phone) {
    var s = K.size(phone), O = window.Origin, kids = [], lw = phone ? 72 : 110, cw = phone ? 58 : 108, rh = 38, gap = 6;
    var x0 = Math.round(s.C - (lw + 4 * (cw + gap)) / 2), y0 = 40;
    var RUN = [['facts', 1, 0, 0, 0], ['plan', 1, 0, 0, 0], ['money', 1, 1, 1, 0], ['letter', 1, 1, 0, 0]];
    [0, 1, 2, 3].forEach(function (c) { kids.push(K.mid(x0 + lw + c * (cw + gap) + cw / 2, 24, phone ? 'r' + c : 'round ' + c, { strong: true })); });
    RUN.forEach(function (r, i) {
      var y = y0 + i * (rh + gap) + rh / 2;
      kids.push(O.note(x0, y + 4.5, r[0], { strong: true }));
      r.slice(1).forEach(function (on, c) { kids.push(K.cell(x0 + lw + c * (cw + gap) + cw / 2, y, cw, rh, on ? 'accent' : 'stone', on ? 'wrote' : 'saved', { strong: !!on })); });
    });
    return { svg: O.svg(s.W, y0 + 4 * (rh + gap) + 8, 'Case C-02 in four rounds. Round 0: the model wrote facts, plan, money and letter. Round 1: it wrote money and letter. Round 2: it wrote only money. Round 3: it wrote nothing. Each other cell is a saved result.', kids), legend: null };
  }

  /* wording · chart. Claim: the words of one line matter only when the model does the sum. Reason: four counts on one scale. */
  function wording(phone) {
    return K.rows(phone, 'RUNS SOLVED, OF 36', [
      ['model sums, line "... is wrong"', '21', 21 / 36],
      ['model sums, line "... now: ..."', '5', 5 / 36, true],
      ['code sums, line "... is wrong"', '29', 29 / 36],
      ['code sums, line "... now: ..."', '29', 29 / 36]
    ], 'Runs solved, of 36. When the model does the sums, the first wording of the defect line solves 21 and the second one solves 5. When code does the sums, both wordings solve 29.');
  }

  /* price · chart. Claim: one solved case costs a fifth of the tokens of the loop. Reason: three numbers on one scale. */
  function price(phone) {
    return K.rows(phone, 'TOKENS FOR ONE SOLVED CASE', [
      ['repair loop', '10,369', 10369 / 24980],
      ['graph, model writes 4 parts', '24,980', 1],
      ['graph, code writes 2 parts', '2,047', 2047 / 24980, true]
    ], 'Tokens for one solved case. The repair loop: 10,369. The graph where the model writes all four parts: 24,980. The graph where code writes facts and money: 2,047.');
  }

  /* where · chart. Claim: the saving depends on the place of the fault. Reason: counts on one scale, of 4 parts. From the test
     test_only_the_failed_part_and_its_readers_run_again. The accent is the part that failed in our real runs. */
  function where(phone) {
    return K.rows(phone, 'CALLS FOR ONE REPAIR, OF 4 PARTS', [
      ['the letter is wrong', '1', 1 / 4],
      ['the money is wrong', '2', 2 / 4],
      ['a fact is wrong', '2', 2 / 4],
      ['the plan is wrong', '3', 3 / 4, true]
    ], 'Model calls for one repair when the model writes all four parts. A wrong letter: 1 call. Wrong money: 2 calls. A wrong fact: 2 calls. A wrong plan: 3 calls, because the money and the letter read it.');
  }

  window.LESSON_FIGS = { rounds: rounds, wording: wording, price: price, where: where };
})();
