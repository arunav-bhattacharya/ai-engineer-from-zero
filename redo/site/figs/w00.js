/* w00 · The whole map, in one sitting: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the 11 parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing is a mirror image about
   its centre line, with one accent. The token counts of `threecalls` come from the test Mac of the course
   (see redo/RETROFIT.md, section 12, item 22). The other numbers are the examples of the lesson text. */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }
  function dash(x1, y1, x2, y2) { return O.el('path', { d: 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, fill: 'none', stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '3 4', 'stroke-linecap': 'round' }); }
  // a link from p to q, cut back by a and b at its ends, and moved sideways by off (two links between one pair of objects)
  function side(p, q, a, b, off) {
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L * off, ny = dx / L * off;
    return [[p[0] + dx / L * a + nx, p[1] + dy / L * a + ny], [q[0] - dx / L * b + nx, q[1] - dy / L * b + ny]];
  }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* apiline · system. Claim: an AI engineer works above the API line. Reason: question 6, the product and the model have a place, over and under the API line. Your product over the API line, the model under it. The accent is the one call that crosses the line. */
  function apiline(phone) {
    var W = phone ? 340 : 700, C = W / 2, half = phone ? 150 : 215, g = phone ? 38 : 46, y1 = 36, yL = 100, y2 = 164, kids = [];
    kids.push(O.fBox(C, y1, 60, 46, 'sky', O.glyphs.code), O.fChip(C, y2));
    kids.push(O.note(C - g, y1 + 4, 'AI engineer', { anchor: 'end', strong: true }), O.note(C + g, y1 + 4, phone ? 'builds products' : 'builds the product'));
    kids.push(O.note(C - g, y2 + 4, phone ? 'ML engineer' : 'researcher, ML engineer', { anchor: 'end' }), O.note(C + g, y2 + 4, phone ? 'trains models' : 'trains the model'));
    kids.push(dash(C - half, yL, C - 18, yL), dash(C + 18, yL, C + half, yL));
    kids.push(O.note(C - half, yL - 9, 'THE API LINE', { caps: true }));
    kids.push(O.link([[C, y1 + 23 + 8], [C, y2 - 25 - 9]], 'call', false), O.step(C, yL, 1));
    return { svg: O.svg(W, y2 + 34, 'Above the API line, an AI engineer builds the product. Below the line, a researcher or an ML engineer trains the model. One model call from the product crosses the line.', kids),
      legend: [{ n: 1, text: 'one model call crosses the line', on: true }] };
  }

  /* nexttoken · chart. Claim: the model gives each next token a probability, then picks one. Reason: question 1, the reader compares four probabilities. The probabilities of four next tokens. The accent is the token that the model picks. */
  function nexttoken(phone) {
    return rows(phone, 'NEXT TOKEN · PROBABILITY', [
      ['"15th" · the pick', '30%', 0.30, true], ['"1st"', '20%', 0.20], ['"last"', '8%', 0.08], ['all other tokens', '42%', 0.42, false, 'stone']
    ], 'For the text "Your bill is due on the", the model gives the token 15th a probability of 30 percent, the token 1st 20 percent, the token last 8 percent, and all other tokens 42 percent together. It picks 15th.');
  }

  /* threecalls · chart. Claim: call 3 sends the history again, so it reads more tokens. Reason: question 1, the reader compares the input tokens of three calls. The input tokens of the three calls of hello_model.py. The accent is call 3, which sends the history again. */
  var IN = [42, 40, 109];
  function threecalls(phone) {
    var m = Math.max.apply(null, IN);
    return rows(phone, 'INPUT TOKENS OF EACH CALL', [
      ['Call 1 · one question', IN[0] + ' tokens', IN[0] / m], ['Call 2 · a new question only', IN[1] + ' tokens', IN[1] / m],
      [phone ? 'Call 3 · the history too' : 'Call 3 · the history and the new question', IN[2] + ' tokens', IN[2] / m, true]
    ], 'Call 1 reads ' + IN[0] + ' input tokens and call 2 reads ' + IN[1] + '. Call 3 sends the history again with the new question, and it reads ' + IN[2] + ' input tokens.');
  }

  /* promptparts · anatomy. Claim: a good prompt gives the model five parts. Reason: question 2, one prompt and its five parts. One short prompt, one row for each of its five parts. The accent is the name of the fallback. */
  function promptparts(phone) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 308 : 580, x0 = Math.round(C - BW / 2), h = phone ? 58 : 34, gap = 8, y0 = 8, kids = [];
    var parts = phone
      ? [['Task', 'Answer customers of a bill service.'], ['Context', 'The policy in the <policy> tags.'], ['Rules', 'Use only the policy.'], ['Fallback', 'No answer there: say "I do not know."'], ['Format', 'Two sentences or fewer.']]
      : [['Task', 'You answer customers of a bill-payment service.'], ['Context', 'The policy inside the <policy> tags.'], ['Rules', 'Use only the policy.'], ['Fallback', 'If it does not hold the answer, say "I do not know."'], ['Format', 'Reply in two sentences or fewer.']];
    parts.forEach(function (p, i) {
      var y = y0 + i * (h + gap);
      kids.push(bar(x0, y, BW, h, 'peach'));
      kids.push(O.tag(x0 + 10, y + (phone ? 15 : h / 2), p[0], { anchor: 'start', tone: i === 3 ? 'accent' : 'plain' }));
      var t = O.note(phone ? x0 + 12 : x0 + 112, y + (phone ? 47 : h / 2 + 4.5), p[1], { code: true });
      t.setAttribute('style', 'fill:#17233F');   // the bar stays pale in the dark theme, so its text stays dark
      kids.push(t);
    });
    return { svg: O.svg(W, y0 + parts.length * (h + gap), 'One prompt in five rows. Task: you answer customers of a bill-payment service. Context: the policy inside the policy tags. Rules: use only the policy. Fallback: if it does not hold the answer, say I do not know. Format: reply in two sentences or fewer.', kids), legend: null };
  }

  /* ragflow · system. Claim: the app puts the found chunks into the prompt. Reason: question 6, the app, the vector database and the model are different kinds of things with a place, and numbered steps on the links. Your app over the vector database and the model. Four links, two to each. The accent is step 3: the chunks go into the prompt. */
  function ragflow(phone) {
    var W = phone ? 340 : 700, C = W / 2, d = phone ? 104 : 180, y1 = 58, y2 = y1 + (phone ? 104 : 108), bw = 60, bh = 46, kids = [];
    var app = [C, y1], db = [C - d, y2], mo = [C + d, y2];
    kids.push(O.tag(C, y1 - 39, 'your app'), O.fBox(C, y1, bw, bh, 'sky', O.glyphs.code));
    kids.push(O.fCyl(db[0], db[1], bw - 8, bh + 4, 'lilac'), O.tag(db[0], y2 + 52, 'vector DB'));
    kids.push(O.fChip(mo[0], mo[1]), O.tag(mo[0], y2 + 52, 'model'));
    var s1 = side(app, db, 40, 40, 8), s2 = side(db, app, 40, 40, 8), s3 = side(app, mo, 40, 40, -8), s4 = side(mo, app, 40, 40, -8);
    kids.push(O.link(s1, 'call', true), O.link(s2, 'reply', true), O.link(s3, 'call', false), O.link(s4, 'reply', true));
    var p1 = O.mid(s1, 0.28), p2 = O.mid(s2, 0.28), p3 = O.mid(s3, 0.28), p4 = O.mid(s4, 0.28);
    kids.push(O.step(p1[0], p1[1], 1, true), O.step(p2[0], p2[1], 2, true), O.step(p3[0], p3[1], 3), O.step(p4[0], p4[1], 4, true));
    return { svg: O.svg(W, y2 + 70, 'Your app searches the vector database with the question. The database gives the nearest chunks. Your app sends the prompt with those chunks to the model. The model gives an answer that cites the chunks.', kids),
      legend: [{ n: 1, text: 'search with the question' }, { n: 2, text: 'the nearest chunks' }, { n: 3, text: 'prompt with the chunks', on: true }, { n: 4, text: 'answer that cites them' }] };
  }

  /* passmath · chart. Claim: a task that passes 75% of its trials passes three of three only 42% of the time. Reason: question 1, three chances of one task to compare. One task, three numbers. The accent is the chance of three passes in three trials. */
  function passmath(phone) {
    return rows(phone, 'A TASK THAT PASSES 75% OF ITS TRIALS', [
      ['One trial', '75%', 0.75], [phone ? 'One pass or more in 3 (pass@3)' : 'One pass or more in 3 trials (pass@3)', '98%', 0.98],
      [phone ? '3 passes in 3 (pass^3)' : '3 passes in 3 trials (pass^3)', '42%', 0.42, true]
    ], 'A task passes 75 percent of its trials. The chance of one pass or more in three trials is about 98 percent. The chance of three passes in three trials is about 42 percent.');
  }

  /* toolloop · system. Claim: the model asks, and your code runs the function. Reason: question 6, the model, your code and the payment system are different kinds of things with a place, and numbered steps on the links. The model, your code and the payment system on one line. The accent is step 3: your code runs the function. */
  function toolloop(phone) {
    var W = phone ? 340 : 700, C = W / 2, d = phone ? 112 : 215, y = phone ? 46 : 62, bw = phone ? 46 : 60, bh = phone ? 38 : 46, kids = [];
    kids.push(O.fChip(C - d, y), O.tag(C - d, y + (phone ? 56 : 52), 'model'));
    kids.push(O.fBox(C, y, bw, bh, 'sky', O.glyphs.code), O.tag(C, y + (phone ? 56 : 52), 'your code'));
    kids.push(O.fCyl(C + d, y, bw - 8, bh + 4, 'lilac'), O.tag(C + d, y + (phone ? 56 : 52), phone ? 'system' : 'payments'));
    var a0 = C - d + 25 + 8, a1 = C - bw / 2 - 9, b0 = C + bw / 2 + 8, b1 = C + d - (bw - 8) / 2 - 9;
    var req = [[a0, y - 9], [a1, y - 9]], res = [[a1 + 1, y + 9], [a0 + 1, y + 9]], run = [[b0, y], [b1, y]];
    kids.push(O.link(req, 'call', true), O.link(res, 'reply', true), O.link(run, 'call', false));
    var mq = O.mid(req, 0.5), mr = O.mid(res, 0.5), mu = O.mid(run, 0.5);
    if (phone) kids.push(O.step(mq[0], y - 28, 2, true), O.step(mr[0], y + 28, 4, true), O.step(mu[0], y - 21, 3));
    else {
      kids.push(O.step(mq[0] - 34, y - 9, 2, true), O.step(mr[0] + 34, y + 9, 4, true), O.step(mu[0], y, 3));
      kids.push(O.note(mq[0], y - 28, 'tool request', { anchor: 'middle' }), O.note(mu[0], y - 20, 'runs the function', { anchor: 'middle', strong: true }));
    }
    return { svg: O.svg(W, y + (phone ? 76 : 72), 'The model sends a tool request to your code. Your code runs the function on the payment system. Your code sends the result back to the model.', kids),
      legend: phone ? [{ n: 2, text: 'tool request' }, { n: 3, text: 'your code runs the function', on: true }, { n: 4, text: 'result' }] : [{ n: 4, text: 'the result goes back to the model' }] };
  }

  /* glue · compare. Claim: two apps and three tools need six pieces of glue, or one MCP server. Reason: question 3, the same apps and tools, connected in two ways. One line is one piece of glue. The accent is the one MCP server. */
  function glue(phone) {
    function one(cap, mcp, res) { return { cap: cap, h: 178, draw: function (cx, top, w, kids) {
      var ax = [cx - 62, cx + 62], tx = [cx - 92, cx, cx + 92], y1 = top + 16, y2 = top + 118;
      if (mcp) {
        ax.forEach(function (x, i) { kids.push(O.link([[x, y1 + 20], [cx + (i ? 34 : -34), top + 48]], 'call', true)); });
        tx.forEach(function (x, i) { kids.push(O.link([[cx + (i - 1) * 50, top + 86], [x, y2 - 20]], 'call', true)); });
        kids.push(K.cell(cx, top + 68, 160, 30, 'accent', 'one MCP server', { strong: true }));
      } else ax.forEach(function (x, i) { tx.forEach(function (t, k) { kids.push(O.link([[x + (k - 1) * 22, y1 + 20], [t + (i ? 12 : -12), y2 - 20]], 'ref', true)); }); });
      ax.forEach(function (x, i) { kids.push(K.cell(x, y1, 96, 30, 'sky', 'app ' + (i + 1), { r: 7 })); });
      tx.forEach(function (x, i) { kids.push(K.cell(x, y2, 78, 30, 'lilac', 'tool ' + (i + 1), { r: 7 })); });
      kids.push(O.tag(cx, top + 160, res, { tone: mcp ? 'good' : 'bad' }));
    } }; }
    return K.panels(phone, [one('GLUE FOR EACH PAIR', false, '6 pieces of glue'), one('ONE MCP SERVER', true, '1 server')],
      'Two apps and three tools, in two versions. With glue for each pair, each of the two apps has a line to each of the three tools: six pieces of glue. With one MCP server, the two apps connect to the server, and the server offers the three tools.');
  }

  /* costbars · chart. Claim: the same traffic costs $700 a day on a large model and $35 on a small one. Reason: question 1, the parts of two costs to compare. The cost of the same traffic on two models. The accent is the large model. */
  function costbars(phone) {
    return K.split(phone, 'COST OF ONE DAY', [
      { t: phone ? 'Large model' : 'Large model · $2 in, $10 out', v: '$700', parts: [[400, 'peach', 'input · $400'], [300, 'lilac', 'output · $300']] },
      { t: phone ? 'Small model' : 'Small model · $0.10 in, $0.50 out', v: '$35', len: 0.05, parts: [[35, 'accent', 'input $20, output $15']] }
    ], 'The cost of one day with 100,000 calls, at example prices. On the large model, the input costs 400 dollars and the output costs 300 dollars, 700 dollars in total. On the small model, the total is 35 dollars.');
  }

  /* ladder · flow. Claim: start with a prompt, and fine-tune last. Reason: question 5, one problem moves up four steps in a fixed order. Prompt, RAG, tools, fine-tune, in that order. The accent is the first step. */
  function ladder(phone) {
    var W = phone ? 340 : 700, C = W / 2, kids = [], names = ['1 · prompt', '2 · RAG', '3 · tools', '4 · fine-tune'], fixes = ['words and format', 'facts', 'actions, live data', 'a stable style'];
    if (phone) {
      names.forEach(function (n, i) {
        var y = 20 + i * 46;
        kids.push(O.tag(C, y, n + ': ' + fixes[i], { tone: i === 0 ? 'accent' : 'plain' }));
        if (i < 3) kids.push(O.link([[C, y + 16], [C, y + 46 - 18]], 'call', true));
      });
      return { svg: O.svg(W, 20 + 3 * 46 + 22, 'The order of the four steps: a prompt for words and format, RAG for facts, tools for actions and live data, and a fine-tune for a stable style.', kids), legend: null };
    }
    var d = 168, y = 22, xs = [C - 1.5 * d, C - 0.5 * d, C + 0.5 * d, C + 1.5 * d];
    xs.forEach(function (x, i) {
      kids.push(O.tag(x, y, names[i], { tone: i === 0 ? 'accent' : 'plain' }), O.note(x, y + 34, fixes[i], { anchor: 'middle' }));
      if (i < 3) kids.push(O.link([[x + 52, y], [xs[i + 1] - 54, y]], 'call', true));
    });
    return { svg: O.svg(W, y + 48, 'The order of the four steps: a prompt for words and format, RAG for facts, tools for actions and live data, and a fine-tune for a stable style.', kids), legend: null };
  }

  /* route · flow. Claim: the course has 18 sections in six stages, and you are in the first. Reason: question 5, the learner moves through six stages in order. The six stages of the course with their counts of sections. The accent is the first stage: you are here. */
  function route(phone) {
    var W = phone ? 340 : 700, C = W / 2, kids = [];
    var st = [['Start', 2], ['How models work', 3], ['Retrieval', 2], ['Evals and agents', 3], ['Ship it', 2], ['Capstone and career', 6]];
    var aria = 'The six stages of the course in order: Start with 2 sections, How models work with 3, Retrieval with 2, Evals and agents with 3, Ship it with 2, and Capstone and career with 6. You are in the first stage.';
    if (phone) {
      st.forEach(function (s, i) {
        var y = 20 + i * 44;
        kids.push(O.tag(C, y, (i + 1) + ' · ' + s[0] + ' · ' + s[1], { tone: i === 0 ? 'accent' : 'plain' }));
        if (i < 5) kids.push(O.link([[C, y + 16], [C, y + 44 - 18]], 'call', true));
      });
      return { svg: O.svg(W, 20 + 5 * 44 + 22, aria, kids), legend: null };
    }
    var d = 225, xs = [C - d, C, C + d];
    st.forEach(function (s, i) {
      var x = xs[i % 3], y = 22 + Math.floor(i / 3) * 72;
      kids.push(O.tag(x, y, (i + 1) + ' · ' + s[0], { tone: i === 0 ? 'accent' : 'plain' }), O.note(x, y + 34, s[1] + ' sections', { anchor: 'middle' }));
    });
    return { svg: O.svg(W, 22 + 72 + 48, aria, kids), legend: null };
  }

  window.LESSON_FIGS = { apiline: apiline, nexttoken: nexttoken, threecalls: threecalls, promptparts: promptparts, ragflow: ragflow,
    passmath: passmath, toolloop: toolloop, glue: glue, costbars: costbars, ladder: ladder, route: route };
})();
