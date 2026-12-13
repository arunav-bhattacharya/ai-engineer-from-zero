// pagepool: check many lesson pages at once. Each worker is its own headless Chrome with one page, so every page is the
// front tab of its window: timers and animations run at full speed (a background tab in one browser would be throttled,
// and the stage beats would not finish). Lines print as each lesson finishes; the order of lessons can change.
// usage: require('./pagepool')(pptr, ids, async (page) => { setViewport... }, async (page, id) => 'line to print')
// CHECK_JOBS sets the number of workers (default 6; 1 is the old one-page-at-a-time run).
module.exports = async function pool(pptr, ids, setup, run) {
  const jobs = Math.max(1, Math.min(+process.env.CHECK_JOBS || 6, ids.length || 1));
  let next = 0;
  await Promise.all(Array.from({ length: jobs }, async () => {
    const b = await pptr.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
    try {
      let p = await b.newPage(); await setup(p);
      while (next < ids.length) {
        const id = ids[next++], limit = +process.env.CHECK_TIMEOUT || 240;
        let t; const line = await Promise.race([run(p, id).catch(e => id + ' ERROR ' + String(e && e.message || e).split('\n')[0]), new Promise(r => { t = setTimeout(() => r(id + ' TIMEOUT after ' + limit + ' s'), limit * 1000); })]);
        clearTimeout(t); console.log(line);
        if (/ TIMEOUT /.test(line)) { await p.close().catch(() => {}); p = await b.newPage(); await setup(p); }   // a stuck page: start a fresh one
      }
    } finally { await b.close(); }
  }));
};
