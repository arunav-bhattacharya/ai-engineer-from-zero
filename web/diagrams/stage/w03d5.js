/* w03d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w03d5 · Errors, retries, rate limits: the stage is the map of the page. Five steps, with the names and the order of the five parts
   (content/w03d5.tour.json). The bill app is the hub with four arms: Victor (up left), the payment service (up right), Claude (down right),
   and one place `aid` (down left) whose object changes: the list of errors, the wait or the bucket, the key, the layers, the second model. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var FORM = {
    wide: { viewBox: [-246, -142, 492, 352], app: [0, 0], vic: [-154, -77], pay: [140, -70], llm: [140, 70], aid: [-154, 77] },
    phone: { viewBox: [-180, -142, 368, 346], app: [0, 0], vic: [-126, -63], pay: [126, -63], llm: [126, 63], aid: [-126, 63] }
  };
  var STEPS = ['Ask who must act', 'How long to wait', 'One key for each payment', 'One layer tries again', 'When no try works']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 4, 4, 3, 4];
  // links: va = Victor and the app, ap = the app and the payment service, al = the app and Claude, ax = the app and the changing place
  var HOT = [[['va', 'ap'], [], ['al'], []], [['al'], [], ['al'], ['al']], [['ap'], ['ax'], ['ap'], ['va']], [[], ['al'], ['al']], [['al'], ['ax'], ['al'], ['va']]];
  var HI = [[['vic'], ['app'], ['llm'], ['aid']], [['llm'], ['aid'], ['aid'], ['aid']], [['pay'], ['aid'], ['pay'], ['vic']], [['aid'], ['llm'], ['aid']], [['llm'], ['aid'], ['llm'], ['vic']]];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var bucket = s === 1 && b === 3, kind = s === 0 ? 'form' : s === 1 ? (bucket ? 'bucket' : 'hourglass') : s === 2 ? (at(1) ? 'key' : '') : s === 3 ? 'server' : (at(1) ? 'model' : '');
    var g = function (k, id, a) { return G[k](F[id][0], F[id][1], a); };
    var O = { vic: g('person', 'vic'), app: g('app', 'app'), pay: g('server', 'pay'), llm: g('model', 'llm') };
    if (kind) O.aid = g(kind, 'aid', s === 3 ? 32 : null);
    var N = { vic: 'Victor', app: 'Bill app', pay: 'Payment service', llm: 'Claude', aid: ['Errors', bucket ? 'Permits' : 'Wait', 'Key', 'Three layers', 'Second model'][s] };
    var link = function (id, a, z, heads) { return O[a] && O[z] ? D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg : ''; };
    var links = link('va', 'vic', 'app') + link('ap', 'app', 'pay') + link('al', 'app', 'llm') + link('ax', s === 4 ? 'app' : 'aid', s === 4 ? 'aid' : 'app', s === 4 ? 'both' : 'end');
    var X = O.aid, row = function (label, mark) { return { label: label, mark: mark }; }, one = s === 3 && at(2);
    var aid = !X ? '' : s === 0 ? D.Form({ x: X.x, y: X.y, rows: [row('529', at(2) ? 'ok' : ''), row('400', at(3) ? 'bad' : ''), row('429', at(3) ? 'bad' : '')], highlight: hi.aid }) :
      bucket ? D.Bucket({ x: X.x, y: X.y, fill: .35, drip: true, highlight: hi.aid, enter: true }) :
      s === 1 ? D.Hourglass({ x: X.x, y: X.y, highlight: hi.aid }) :
      s === 2 ? D.Key({ x: X.x, y: X.y, highlight: hi.aid, enter: now(1) }) :
      s === 3 ? D.Server({ x: X.x, y: X.y, a: 32, mat: 'purple', leds: one ? ['#89C082', '#C3CCDB', '#C3CCDB'] : null, highlight: hi.aid }) :
      D.Model({ x: X.x, y: X.y, mat: 'green', highlight: hi.aid, glow: hi.aid, enter: now(1) });
    var ents = D.Person({ x: O.vic.x, y: O.vic.y, role: 'customer', cut: 'curly', wears: 'jumper', hair: '#2B2523', shirt: '#7C5468', legs: '#465069', skin: '#B98A68', face: 'right', highlight: hi.vic }) +
      D.Server({ x: O.pay.x, y: O.pay.y, highlight: hi.pay }) + D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) + aid +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'orange', highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], edge = phone ? 172 : 236;
    var wide = function (text) { return D.measure(text) * 11.5 * .9 / 10.5 + 16; };
    // a note stands under the name of its object; side: at the right side of the object, in line 0, 1 or 2
    var note = function (k, text, tone, from, line, side) {
      var o = O[k], w = wide(text) / 2, x = side ? o.x + side + w : Math.max(w - edge, Math.min(edge - w, o.x)), y = side ? o.y + 24 + 23 * (line || 0) : G.under(o) + 23 * (1 + (line || 0));
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += note('pay', 'no reply', 'danger', 0);
      if (now(1)) over += note('app', 'who must act?', 'violet', 1);   // the answers in the list take its place
      if (at(2)) over += note('aid', '529: time helps', 'mint', 2, 0, 42);
      if (at(3)) over += note('aid', '400: correct it', 'danger', 3, 1, 42) + note('aid', '429: two kinds', 'sand', 3, 2, 42);
      if (now(0)) { go('va', 'p', 'req'); go('ap', 'q', 'req', { delay: 1000 }); }
      if (now(2)) { go('al', 'q', 'req'); go('al', 'x', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note('llm', 'wait 2 seconds', 'violet', 0);
      if (at(1) && !bucket) over += note('aid', '1 s, 2 s, 4 s', 'sand', 1);
      if (now(2)) over += note('aid', 'a random time', 'mint', 2, 1);
      if (bucket) over += note('aid', 'burst: 6 of 30', 'danger', 3) + note('aid', 'steady: 30 of 30', 'mint', 3, 1);
      if (now(0)) { go('al', 'q', 'req'); go('al', 'x', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'q', 'req', { delay: 700 });
      if (bucket) { go('ax', 't', 'mine'); go('al', 'q', 'req', { delay: 1000 }); }
    }
    if (s === 2) {
      over += b < 2 ? note('pay', 'paid, reply lost', 'danger', 0) : note('pay', 'saved result', 'mint', 2);
      if (at(1)) over += note('aid', 'bill and day', 'violet', 1);
      if (at(3)) over += note('vic', 'pays 1 time', 'mint', 3);
      if (now(0)) go('ap', 'q', 'req');
      if (now(1)) go('ax', 'k', 'mine');
      if (now(2)) { go('ap', 'q', 'mine'); go('ap', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(3)) go('va', 'r', 'back', { back: true });
    }
    if (s === 3) {
      over += one ? note('aid', 'only one tries', 'mint', 2) : note('aid', '3 tries in each', 'sand', 0);
      if (at(1)) over += one ? note('llm', '3 requests', 'mint', 2) : note('llm', '27 requests', 'danger', 1);
      if (at(1)) for (var i = 0; i < (one ? 3 : 9); i++) go('al', 'q' + i, 'req', { duration: 800, delay: i * (one ? 700 : 220) });
    }
    if (s === 4) {
      over += b < 2 ? note('llm', 'busy: 4 tries', 'danger', 0) : note('llm', 'limit: 1 request', 'danger', 2);
      if (at(1)) over += note('aid', 'on our computer', 'violet', 1);
      if (at(3)) over += note('vic', 'a clear message', 'mint', 3);
      if (now(0)) for (var j = 0; j < 4; j++) go('al', 'q' + j, 'req', { duration: 700, delay: j * 700 });
      if (now(1)) { go('ax', 'q', 'req'); go('ax', 'r', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'x', 'poison', { back: true });
      if (now(3)) go('va', 'm', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Victor pays in a bill app, and the payment service sends no reply. A list sorts the errors by who must act.', 'Claude tells the app to wait two seconds. With no time, the app waits longer after each try. A bucket of permits runs empty in a burst.',
        'The app gives the payment a key. The service finds the same key again and sends the saved result, so Victor pays one time.', 'Three layers of code send 27 requests to Claude. When only one layer tries again, it is 3 requests.',
        'The app stops after four tries and asks a second model. At the spend limit, it stops after one request.'][s] };
  }
  window.LESSON_STAGE = { id: 'w03d5', title: 'Errors, retries, rate limits', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['error', '#e5534b', 1], ['key or permit', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.037, "beats": [{"t": 0.5, "d": 3.911, "text": "Victor pays his power bill in an app, and no reply comes back."}, {"t": 5.161, "d": 5.621, "text": "If the app tries again, perhaps he pays two times, so first ask who must act."}, {"t": 11.532, "d": 4.089, "text": "When Claude is too busy, time helps: the app waits and tries again."}, {"t": 16.371, "d": 4.367, "text": "A wrong request needs a correction, and a spend limit needs a person."}], "rule": ["insight", "Key idea", "The status 429 can mean a short wait or a spend limit. Read the details of the error."]}, {"dur": 21.945, "beats": [{"t": 0.5, "d": 2.956, "text": "Claude can say the time: come back in two seconds."}, {"t": 4.206, "d": 5.505, "text": "If it says no time, the longest wait doubles: one second, two seconds, four seconds."}, {"t": 10.461, "d": 4.714, "text": "The app picks a random moment, so a thousand apps do not come back together."}, {"t": 15.926, "d": 4.719, "text": "A burst empties the bucket of permits, so send a large job at a steady speed."}], "rule": ["tip", "Tip", "The time to wait is in the header retry-after. Use it first, and guess only without it."]}, {"dur": 17.987, "beats": [{"t": 0.5, "d": 3.637, "text": "The payment service moves the money, but its reply gets lost."}, {"t": 4.887, "d": 4.39, "text": "So before the first try, the app gives the payment a key: bill and day."}, {"t": 10.027, "d": 3.64, "text": "The same key goes out again, and the service sends the saved result."}, {"t": 14.417, "d": 2.269, "text": "Victor pays one time, and he gets his reply."}], "rule": ["next", "Rule", "Make the key one time, and keep it for each try. A new key in each try does not help."]}, {"dur": 18.077, "beats": [{"t": 0.5, "d": 5.11, "text": "Three layers of code can try again: the library, your own loop and a workflow engine."}, {"t": 6.36, "d": 5.441, "text": "Each layer tries three times, so one question sends 27 requests to Claude."}, {"t": 12.551, "d": 4.226, "text": "Let only the library try again, and the same question sends three."}], "rule": ["warn", "The trap", "Stacked tries multiply, and a busy server gets more load."]}, {"dur": 18.984, "beats": [{"t": 0.5, "d": 3.399, "text": "Claude stays busy, so the app stops after four tries."}, {"t": 4.649, "d": 3.598, "text": "Then it asks a second model, on our own computer."}, {"t": 8.997, "d": 4.456, "text": "At the spend limit, the app stops after one request, because a person must act."}, {"t": 14.204, "d": 3.48, "text": "With no second model, the app shows Victor a clear message."}], "rule": ["tip", "Tip", "Set a limit for the tries, and a limit for the time that a person waits."]}]} };
  window.LESSON_STAGE = keep;
})();
