// pagepool: check many lesson pages at once. Each worker is its own headless Chrome with one page, so every page is the
// front tab of its window: timers and animations run at full speed (a background tab in one browser would be throttled,
// and the stage beats would not finish). Lines print as each lesson finishes; the order of lessons can change.
// usage: require('./pagepool')(pptr, ids, async (page) => { setViewport... }, async (page, id) => 'line to print')
// CHECK_JOBS sets the number of workers (default 6; 1 is the old one-page-at-a-time run).
module.exports = async function pool(pptr, ids, setup, run) {
  const jobs = Math.max(1, Math.min(+process.env.CHECK_JOBS || 6, ids.length || 1));
  let next = 0;
  await Promise.all(Array.from({ length: jobs }, async () => {
    const open = () => pptr.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', protocolTimeout: 240000 });
    let b = await open();
    try {
      let p = await b.newPage(); await setup(p);
      while (next < ids.length) {
        const id = ids[next++], limit = +process.env.CHECK_TIMEOUT || 240;
        const once = async () => { let t; const line = await Promise.race([run(p, id).catch(e => id + ' ERROR ' + String(e && e.message || e).split('\n')[0]), new Promise(r => { t = setTimeout(() => r(id + ' TIMEOUT after ' + limit + ' s'), limit * 1000); })]); clearTimeout(t); return line; };
        let line = await once();
        // On a busy computer Chrome can stop a tab. Then each later lesson failed with it ("detached Frame"). Start a new tab
        // (or a new browser) and check this lesson one more time. A second stop is an error.
        if (/ ERROR .*(closed|detached|disconnected|Session|crashed)/i.test(line)) {
          try { await p.close().catch(() => {}); p = await b.newPage(); } catch (e) { const old = b.process(); b = await open(); p = await b.newPage(); if (old) old.kill('SIGKILL'); }
          await setup(p); line = await once();
        }
        console.log(line);
        if (/ TIMEOUT /.test(line)) { await p.close().catch(() => {}); p = await b.newPage(); await setup(p); }   // a stuck page: start a fresh one
      }
    } finally {
      // The check stayed alive after its last line (seen in go-lives): a helper process of Chrome lived on and held the
      // output pipe of the browser open, so the close call did not end and node did not exit. Wait 5 s for the close
      // call, then stop the process group of the browser and let go of its pipes.
      let t; await Promise.race([b.close().catch(() => {}), new Promise(r => { t = setTimeout(r, 5000); })]); clearTimeout(t);
      const pr = b.process();
      if (pr) {
        try { process.kill(-pr.pid, 'SIGKILL'); } catch (e) {}   // puppeteer starts Chrome in its own group; no group left is not an error
        if (pr.exitCode === null && pr.signalCode === null) pr.kill('SIGKILL');
        for (const s of [pr.stdin, pr.stdout, pr.stderr]) if (s) s.destroy();
        pr.unref();
      }
    }
  }));
};
