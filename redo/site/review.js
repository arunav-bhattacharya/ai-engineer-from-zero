/* The result page of a project review (/review/, sitepages.py). The learner opens REVIEW_REPORT.md (from
   helper/review/review.sh) and score.json (from helper/review/rubric.py --json). This code reads the two files in the
   browser and shows the steps, the points and the next action. Nothing is sent or kept. The files are data from outside:
   their words go on the page as text only, and the total and the verdict are worked out again from the points. */
(function () {
  var R = window.AFZ_RUBRIC, $ = function (id) { return document.getElementById(id); };
  var pick = $('rvFile'), say = $('rvSay'), report = null, score = null;
  var str = function (x) { return String(x == null ? '' : x).slice(0, 400); };
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function parseReport(t) {
    var steps = [];
    t.split(/\r?\n/).forEach(function (line) {
      var m = /^- (PASS|FAIL) (.+?): `(.*)`, exit (\d+) \(want (.+?)\), (\d+) s$/.exec(line), s = /^- SKIP (.+): (.+)$/.exec(line);
      if (m) steps.push({ ok: m[1], name: str(m[2]), note: m[1] === 'FAIL' ? 'exit ' + m[4] + ', want ' + m[5] : m[6] + ' s' });
      else if (s) steps.push({ ok: 'SKIP', name: str(s[1]), note: str(s[2]) });
      else if (/^ {4}- `/.test(line) && steps.length && steps[steps.length - 1].ok === 'FAIL') (steps[steps.length - 1].log = steps[steps.length - 1].log || []).push(str(line.slice(7, -1)));
    });
    return steps.length ? { steps: steps, clean: /clean copy of the committed files: yes/.test(t) } : null;
  }
  function parseScore(t) {
    var d; try { d = JSON.parse(t); } catch (e) { return null; }
    if (!d || typeof d !== 'object' || !d.sections || typeof d.sections !== 'object') return null;
    var miss = {}, total = 0, ok = true;
    R.sections.forEach(function (s) {
      var x = d.sections[s.name]; if (!x || !Array.isArray(x.missing)) { ok = false; return; }
      s.items.forEach(function (i) { if (x.missing.indexOf(i.id) >= 0) miss[i.id] = true; else total += i.points; });
    });
    if (!ok) return null;
    var b = d.blockers && typeof d.blockers === 'object' ? Object.keys(d.blockers).map(function (k) {
      return { id: str(k), why: typeof d.blockers[k] === 'string' ? str(d.blockers[k]) : R.blockers[k] || str(k) }; }) : [];
    return { missing: miss, total: total, blockers: b, passed: total >= R.pass && !b.length };
  }

  function row(state, name, note, log) {
    var li = el('li', 'rv-row'), m = el('span', 'rv-mark rv-mark--' + state.toLowerCase(), state);
    li.appendChild(m); var b = el('span', 'rv-what', name); if (note) b.appendChild(el('small', '', note));
    (log || []).forEach(function (l) { b.appendChild(el('code', 'rv-log', l)); });
    li.appendChild(b); return li;
  }
  function next() {   // one next action: the first thing that stops a pass
    var f = report && report.steps.filter(function (s) { return s.ok === 'FAIL'; })[0];
    if (f) return 'Next action: fix the step "' + f.name + '". Then run the review again.';
    if (report && !report.clean) return 'Next action: run the review again with REVIEW_CLEAN=1. This report does not come from a clean copy.';
    if (score && score.blockers.length) return 'Next action: remove this blocker: ' + score.blockers[0].why + '.';
    if (!score) return 'Next action: open score.json too. It has the points.';
    if (!report) return 'Next action: open REVIEW_REPORT.md too. It has the steps.';
    var best = null; R.sections.forEach(function (s) { s.items.forEach(function (i) { if (score.missing[i.id] && (!best || i.points > best.points)) best = i; }); });
    if (best) return (score.passed ? 'You can still add ' : 'Next action: add ') + best.points + ' points: ' + best.text + '.';
    return 'You have all the points. Link this result from your README.';
  }
  function paint() {
    var fails = report ? report.steps.filter(function (s) { return s.ok === 'FAIL'; }).length : 0, skips = report ? report.steps.filter(function (s) { return s.ok === 'SKIP'; }).length : 0;
    $('rvOut').hidden = !(report || score); if (!report && !score) return;
    var all = report && score, good = all && !fails && report.clean && score.passed;
    $('rvVerdict').textContent = good ? 'Pass: ' + score.total + ' of 100 points' : all ? 'Not a pass yet: ' + score.total + ' of 100 points' : score ? score.total + ' of 100 points' : (fails ? fails + (fails === 1 ? ' step' : ' steps') + ' failed' : 'No step failed');
    $('rvNext').textContent = next();
    var sl = $('rvSteps'); sl.textContent = ''; $('rvStepsBox').hidden = !report;
    if (report) {
      report.steps.forEach(function (s) { sl.appendChild(row(s.ok, s.name, s.note, s.log)); });
      $('rvStepsSum').textContent = (report.steps.length - fails - skips) + ' of ' + report.steps.length + ' steps passed.' + (skips ? ' A SKIP line is not a pass: it says what the step needs.' : '');
    }
    var bl = $('rvBlock'); bl.textContent = ''; $('rvBlockBox').hidden = !(score && score.blockers.length);
    if (score) score.blockers.forEach(function (b) { bl.appendChild(row('FAIL', b.why, R.blockers[b.id] && R.blockers[b.id] !== b.why ? R.blockers[b.id] : '')); });
    // the points go on the rubric that is on the page
    [].forEach.call(document.querySelectorAll('[data-item]'), function (li) {
      var m = li.querySelector('.rv-mark'), no = score && score.missing[li.dataset.item];
      m.className = 'rv-mark' + (score ? ' rv-mark--' + (no ? 'fail' : 'pass') : ''); m.textContent = score ? (no ? 'MISSING' : 'PASS') : li.dataset.points;
    });
    R.sections.forEach(function (s, k) {
      var got = 0; s.items.forEach(function (i) { if (score && !score.missing[i.id]) got += i.points; });
      $('rvS' + k).textContent = score ? got + ' of ' + s.points + ' points' : s.points + ' points';
    });
  }
  // names: the files that this page does not know. Each file is recognized by its content, not by its name.
  function take(texts) {
    var bad = [];
    texts.forEach(function (x) { var r = parseReport(x.text), s = r ? null : parseScore(x.text); if (r) report = r; else if (s) score = s; else bad.push(x.name); });
    say.textContent = bad.length ? 'This page cannot read ' + bad.join(', ') + '. Open REVIEW_REPORT.md and score.json.' : '';
    paint();
    if (!$('rvOut').hidden && !bad.length) $('rvVerdict').focus();
  }
  $('rvOpen').onclick = function () { pick.click(); };
  pick.onchange = function () {
    var fs = [].slice.call(pick.files, 0, 4); pick.value = '';
    Promise.all(fs.map(function (f) { return f.size > 2e6 ? { name: f.name, text: '' } : f.text().then(function (t) { return { name: f.name, text: t }; }, function () { return { name: f.name, text: '' }; }); })).then(take);
  };
  window.afzReview = { take: take };
})();
