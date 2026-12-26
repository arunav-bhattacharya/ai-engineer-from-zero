/* w06d11 · Ingest documents with a queue: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w06d11.tour.json). Editor -> Help site -> Queue -> Worker -> Search index, and one more place (x) at the queue:
   the second worker in steps 2 and 3, the dead jobs in step 4, the other topic of Kafka in step 6. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // Wide: the way of a page goes along U, from the site at the back to the worker at the front. Phone: the place x and the index stand lower.
  var FORM = {
    wide: { viewBox: [-276, -208, 510, 360], right: 218, left: -266, cust: [-232, -41], site: [-142, -86], q: [-25, -27], w: [73, 22], x: [73, -76], db: [171, -27], ask: [-184, -156, 150, 'bl'], k: 6 },
    phone: { viewBox: [-204, -238, 378, 416], right: 168, left: -194, cust: [-158, -89], site: [-74, -131], q: [42, -73], w: [126, -31], x: [-84, -10], db: [0, 32], ask: [-112, -192, 150, 'bl'], k: 6 }
  };
  var STEPS = ['The upload does not wait', 'One job, one worker', 'The same job comes twice', 'Retry, then move it away', 'Near copies in the search', 'The same parts in the cloud', 'When a queue helps', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['cs'], ['cs', 'sq'], ['qw', 'wd']], [['qw', 'qx'], ['qw', 'qx'], ['qw', 'qx']], [['qw', 'wd'], ['qx', 'xd'], ['qx', 'xd']], [['sq', 'qw'], ['qw', 'wd'], ['qx']], [['cs', 'sq'], ['qw', 'wd'], ['wd']], [['sq', 'qw', 'wd'], ['sq'], ['qx', 'qw', 'wd']], [['cs'], ['cs', 'sq'], ['qw', 'wd']], [['sq'], ['qw'], ['wd']]];
  var HI = [[['cust'], ['q'], ['w']], [['w', 'x'], ['q'], ['w', 'x']], [['w'], ['x'], ['db']], [['w'], ['w'], ['x']], [['cust'], ['w'], ['w']], [['q', 'w'], ['q'], ['x']], [['cust'], ['q'], ['db']], [['q'], ['w'], ['db']]];
  var BAD = { mat: { top: '#f3a79f', side: '#dd7268' } }, JOB = { mat: 'yellow' };
  // the jobs in the queue, the first one at the end near the worker
  var JOBS = [[[], [JOB], []], [[JOB, JOB, JOB], [JOB, JOB, JOB], [JOB, JOB, JOB]], [[JOB], [JOB], []], [[BAD, JOB], [JOB, BAD], []], [[JOB, JOB, JOB], [JOB], []], [[JOB, JOB], [BAD, JOB, JOB], [JOB, JOB]], [[], [JOB, JOB, JOB], [JOB]], [[JOB], [], []]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k, a, c) { return G[kind](F[k][0], F[k][1], a, c); };
    var second = s === 1 || s === 2, dead = s === 3 || s === 5 && at(1), lost = s === 2 && at(1), slow = s === 0 && b === 0;
    var O = { cust: g('person', 'cust'), site: g('app', 'site'), q: g('conveyor', 'q', F.k, 'U'), w: g('person', 'w'), db: g('vdb', 'db') };
    if (second) O.x = g('person', 'x'); if (dead) O.x = g('trays', 'x');
    var N = { cust: 'Editor', site: s === 5 ? 'S3' : 'Help site', q: s !== 5 ? 'Queue' : b ? 'Kafka partition' : 'SQS', w: s === 5 ? (b ? 'Consumer' : 'Lambda') : second ? 'Worker 1' : 'Worker', db: 'Search index', x: second ? 'Worker 2' : s === 5 ? 'Other topic' : 'Dead jobs' };
    var link = function (id, a, z, o) { return O[a] && O[z] ? D.Connect(O[a], O[z], Object.assign({ id: id, heads: 'end', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }, o || {})).svg : ''; };
    var links = link('cs', 'cust', 'site', { heads: 'both', g1: 7, g2: 7 }) + link('sq', 'site', 'q') + link('qw', 'q', 'w') + link('wd', 'w', 'db') + link('qx', 'q', 'x') + (second ? link('xd', 'x', 'db', phone ? { g1: 3, g2: 6 } : null) : '');
    var bot = function (k, ghost) { return D.Person({ x: O[k].x, y: O[k].y, role: 'bot', face: phone === (k === 'w') ? 'left' : 'right', highlight: hi[k], dim: ghost, enter: k === 'x' && s === 1 && now(0) }); };
    var ents = D.App({ x: O.site.x, y: O.site.y, mat: slow ? 'orange' : 'blue' }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', face: 'right', highlight: hi.cust }) +
      (second && !phone ? bot('x') : '') + D.Conveyor({ x: O.q.x, y: O.q.y, k: F.k, axis: 'U', items: JOBS[s][b], highlight: hi.q }) +
      D.VectorDB({ x: O.db.x, y: O.db.y, highlight: hi.db }) + bot('w', lost) + (second && phone ? bot('x') : '') +
      (dead ? D.Trays({ x: O.x.x, y: O.x.y, bins: [{ n: 0 }, { n: 0 }, { n: 0 }, { n: at(2) ? 2 : 0 }, { n: 0 }, { n: 0 }], highlight: hi.x, enter: now(s === 5 ? 1 : 0) }) : '');
    var under = {}; Object.keys(O).forEach(function (k) { under[k] = k === 'q' ? O.q.y + (phone ? -48 : 50) : k === 'x' && !phone ? O.x.y - (dead ? 38 : 52) : G.under(O[k]); });   // wide: the name of x stands over it, because worker 1 is under it
    var qx = O.q.x + (phone ? 30 : -26), px = function (k) { return k === 'q' ? qx : O[k].x - (!phone ? 0 : k === 'x' ? 10 : k === 'cust' ? 8 : 0); };   // the name of the queue stands beside the long side, free of the arrows at its ends
    var over = Object.keys(O).map(function (k) { return P({ x: px(k), y: under[k], text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], go = function (id, kind, o) { var q = 'p' + anims.length; pk += K({ id: q, kind: kind }); anims.push([id, q, Object.assign({ duration: 1000 }, o || {})]); };
    var note = function (k, text, tone, from) {
      var w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, x = px(k), y = under[k] + (k === (phone ? 'q' : 'x') ? -23 : 23);
      over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: Math.max(F.left + w, Math.min(F.right - w, x)), y: y, text: text, tone: tone }) + '</g>';
    };
    var say = function (text, tone, k) { over += S({ x: F.ask[0], y: F.ask[1], text: text, tone: tone, tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(k) }); };
    if (s === 0) {
      say(b ? 'Saved. I can go on.' : 'Why must I wait?', 'ask', b < 2 ? b : 1);
      if (now(0)) { note('site', 'waits for a model', 'danger', 0); go('cs', 'heavy'); } else note('site', 'saves and answers', 'mint', 1);
      if (at(1)) note('q', 'one job', 'sand', 1);
      if (at(2)) note('db', '3 chunks', 'mint', 2);
      if (now(1)) { go('cs', 'heavy'); go('sq', 'msg', { delay: 900 }); go('cs', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('qw', 'msg'); go('wd', 'heavy', { delay: 1000 }); }
    }
    if (s === 1) {
      note('w', 'job 1', b < 2 ? 'danger' : 'mint', b === 2 ? 2 : 0); note('x', b < 2 ? 'job 1' : 'job 2', b < 2 ? 'danger' : 'mint', b === 2 ? 2 : 0);
      if (at(1)) note('q', b === 1 ? '169 of 200 ran again' : 'a lock on each job', b === 1 ? 'danger' : 'mint', b);
      if (b !== 1) { go('qw', 'msg'); go('qx', 'msg'); }
      if (now(1)) { go('qw', 'poison'); go('qx', 'poison'); }
    }
    if (s === 2) {
      note('w', b ? 'stopped' : 'stops too early', b ? 'sand' : 'danger', 0);
      note('db', ['3 chunks', '6 chunks', '3 chunks'][b], ['violet', 'danger', 'mint'][b], b);
      if (at(1)) note('x', 'the same job', 'violet', 1);
      if (now(0)) { go('qw', 'msg'); go('wd', 'heavy', { delay: 1000 }); }
      if (at(1)) { go('qx', 'msg'); go('xd', 'heavy', { delay: 1000 }); }
    }
    if (s === 3) {
      note('w', ['cannot read it', 'waits 2 s, then 4 s', '3 tries, then stop'][b], ['danger', 'sand', 'mint'][b], b);
      if (at(1)) note('db', 'other pages go in', 'mint', 1);
      if (at(2)) note('x', 'job and its error', 'violet', 2);
      if (now(0)) { go('sq', 'poison'); go('qw', 'poison', { delay: 1000 }); }
      if (now(1)) { go('qw', 'msg'); go('wd', 'heavy', { delay: 1000 }); }
      if (now(2)) go('qx', 'poison');
    }
    if (s === 4) {
      if (now(0)) note('db', 'the first 3: copies', 'danger', 0); else note('db', '1 vector, and links', 'mint', 1);
      if (at(1)) note('w', b === 1 ? 'finds near copies' : '$25 is not $30', b === 1 ? 'violet' : 'mint', b);
      if (now(0)) { go('cs', 'heavy'); go('sq', 'msg', { delay: 1000 }); }
      if (now(1)) { go('qw', 'msg'); go('wd', 'msg', { delay: 1000 }); }
      if (now(2)) go('wd', 'heavy');
    }
    if (s === 5) {
      if (at(1)) note('q', b === 1 ? 'stops at the bad one' : 'moves on', b === 1 ? 'danger' : 'mint', b);
      if (at(2)) { note('x', 'the bad record', 'violet', 2); note('db', 'each page one time', 'mint', 2); }
      if (now(0)) { go('sq', 'msg'); go('qw', 'msg', { delay: 1000 }); go('wd', 'heavy', { delay: 2000 }); }
      if (now(2)) { go('qx', 'poison'); go('qw', 'msg', { delay: 1000 }); go('wd', 'heavy', { delay: 2000 }); }
    }
    if (s === 6) {
      if (now(0)) note('site', 'ready at once', 'mint', 0); else note('q', 'many large files', 'sand', 1);
      if (now(0)) { go('cs', 'heavy'); go('cs', 'back', { back: true, delay: 1000 }); }
      if (at(1)) say('When is it ready?', 'ask', 1);
      if (now(1)) { go('cs', 'heavy'); go('sq', 'msg', { delay: 1000 }); }
      if (at(2)) note('db', 'some time later', 'mint', 2);
      if (now(2)) { go('qw', 'msg'); go('wd', 'heavy', { delay: 1000 }); }
    }
    if (s === 7) {
      note('q', 'name and version', 'violet', 0);
      if (at(1)) note('w', b === 1 ? 'calls the model' : 'writes in one step', b === 1 ? 'sand' : 'mint', b);
      if (at(2)) note('db', 'never a mix', 'mint', 2);
      if (now(0)) go('sq', 'msg');
      if (now(1)) go('qw', 'msg');
      if (now(2)) go('wd', 'heavy');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['An editor uploads a page to the help site. The site puts a job in a queue, and a worker fills the search index later.', 'Two workers take jobs from one queue. With a lock, each worker gets its own job.', 'Worker 1 stops after it saved three chunks. Worker 2 runs the same job again, and the index still has three chunks.', 'A worker cannot read a broken page. After three tries, the job goes to a place for dead jobs.', 'Copies of one page fill the search. The worker saves a link for each near copy, and it keeps pages with different numbers.', 'The queue is SQS or a Kafka partition. A bad record in the partition goes to another topic, and the other records go on.', 'One small file is ready at once. Many large files wait in the queue, and the page comes into the search some time later.', 'The job has only the name and the version of the file. The worker calls the model first, and then it writes all pieces in one step.'][s] };
  }
  window.LESSON_STAGE = { id: 'w06d11', title: 'Ingest documents with a queue', level: 'Intermediate',
    legend: [['a page or its chunks', '#e8834d', 1], ['a job', '#efb041', 1], ['a broken job', '#e5534b', 1], ['answer', '#9fd28f']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();
