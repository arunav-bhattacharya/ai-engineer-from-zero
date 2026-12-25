/* The flat figures of the w08d14 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names. The lesson figures jobs, errors and sweep come from redo/site/figs/w08d14.js ("from": "lesson").
   order · flow. Claim: each layer of an agent needs the layer before it. Reason: one system moves through build stages
     (choose-a-figure question 5). The boxes are those of the lesson figure order; here the accent follows the layer that
     the voice names.
   rates · chart. Claim: the rules miss most bad answers, and the judge misses half of them. Reason: numbers to compare
     (question 1). TPR and TNR of the three gates in run 1 of w08/verifier_grid.py --ollama (lesson part 5, the table). A
     mirror: good answers accepted (TPR) on the left, bad answers rejected (TNR) on the right.
   label · flow. Claim: a judge earns trust on a test set that it never saw. Reason: one labeled set moves through stages
     (question 5). The stages of the lesson figure label (Hamel Husain's method).
   mtbench · chart. Claim: a big judge agrees with people about as often as people agree with each other, and a swap of two
     answers changes its verdict. Reason: numbers to compare (question 1). MT-Bench, lesson part 6. */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  function at(map, st) { var b = st ? st.beat : 0; return map[Math.min(b, map.length - 1)]; }

  var LAYERS = [['one task', 'a contract', 'mint'], ['validators', 'real errors', 'sky'], ['repair loop', 'with a limit', 'sky'],
    ['graph', 'if needed', 'butter'], ['gates', 'by error cost', 'lilac']];
  function order(phone, st) {
    var on = at([0, 0, 1, 2, 3], st);
    return K.flow(phone, LAYERS.map(function (b, i) { return { t: b[0], s: b[1], m: i === on ? 'accent' : b[2] }; }), [],
      'The build order. First one task end to end, with a contract. Then validators for the failures that you see in real runs. Then a repair loop with a limit. Then a graph, only for a real dependency or a separate branch. Then scheduling and approval gates, matched to the cost of an error.');
  }

  // [gate, TPR, TNR]: run 1 of the local judge, lesson part 5
  var RATES = [['rules', 0.70, 0.40], ['judge, score 4+', 0.90, 0.50], ['rules, then judge', 0.65, 0.70]];
  function mirror(phone, on) {
    var s = K.size(phone), C = s.C, half = phone ? 100 : 190, gap = phone ? 96 : 150, dy = 52, y0 = 52, kids = [];
    kids.push(K.mid(C - gap / 2 - half / 2, 18, phone ? 'TPR' : 'GOOD ACCEPTED (TPR)', { caps: true }),
      K.mid(C + gap / 2 + half / 2, 18, phone ? 'TNR' : 'BAD REJECTED (TNR)', { caps: true }));
    RATES.forEach(function (r, i) {
      var y = y0 + i * dy, acc = i === on, wl = r[1] * half, wr = r[2] * half;
      kids.push(K.mid(C, y + 14, r[0], { strong: acc }));
      kids.push(K.rect(C - gap / 2 - half, y, half, 20, 'stone'), K.rect(C - gap / 2 - wl, y, wl, 20, acc ? 'accent' : 'mint'));
      kids.push(K.rect(C + gap / 2, y, half, 20, 'stone'), K.rect(C + gap / 2, y, wr, 20, acc ? 'accent' : 'lilac'));
      kids.push(O.note(C - gap / 2 - half - 8, y + 15, r[1].toFixed(2), { anchor: 'end', strong: acc }),
        O.note(C + gap / 2 + half + 8, y + 15, r[2].toFixed(2), { strong: acc }));
    });
    var aria = 'Three gates on 20 good and 20 bad answers, run 1 of the local judge. ' + RATES.map(function (r) {
      return r[0] + ': TPR ' + r[1].toFixed(2) + ', TNR ' + r[2].toFixed(2) + '.';
    }).join(' ');
    return { svg: O.svg(s.W, y0 + (RATES.length - 1) * dy + 36, aria, kids), legend: null };
  }
  function rates(phone, st) { return mirror(phone, at([1, 1, 0, 1], st)); }
  function rates2(phone, st) { return mirror(phone, at([2], st)); }

  var STAGES = [['label', 'with a reason', 'mint'], ['split', 'three parts', 'stone'], ['tune', 'on dev only', 'sky'],
    ['test once', 'prompt fixed', 'butter'], ['report', 'TPR and TNR', 'lilac']];
  function label(phone, st) {
    var on = at([0, 0, 1, 2, 3], st);
    return K.flow(phone, STAGES.map(function (b, i) { return { t: b[0], s: b[1], m: i === on ? 'accent' : b[2] }; }), [],
      'Five stages for one labeled set. A person labels each answer pass or fail, with a reason. The set is split into three parts. You tune the judge prompt on dev only. You run the test split one time, on the frozen prompt. You report TPR and TNR.');
  }

  function mtbench(phone, st) {
    var on = at([0, 2], st);
    return K.rows(phone, 'MT-Bench, GPT-4 and people', [
      ['GPT-4 agrees with people', '85%', 0.85, on === 0],
      ['people agree with each other', '81%', 0.81, false, 'sky'],
      ['GPT-4: same verdict after a swap', '65%', 0.65, on === 2, 'peach']
    ], 'MT-Bench: with no ties, GPT-4 agreed with people 85% of the time, and people agreed with each other 81%. After a swap of the two answers, GPT-4 gave the same verdict only 65% of the time.');
  }

  window.CONCEPT_FIGS = { order: order, rates: rates, rates2: rates2, label: label, mtbench: mtbench };
})();
