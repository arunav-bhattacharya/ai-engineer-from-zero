// Bake the lesson library's people into a stand-alone file for the Origin kit.
// Usage: node bake.js <site dir> <out file>
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [, , site, out] = process.argv;
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.setContent('<!doctype html><html><body></body></html>');
  await p.addScriptTag({ path: site + '/bundle.js' });
  await p.addScriptTag({ path: site + '/library.js' });
  const data = await p.evaluate(() => {
    const D = window.IsoDiagram;
    const TINT = { blue: 'sky', orange: 'peach', purple: 'lilac', green: 'mint', yellow: 'butter', slab: 'stone' };
    const ink = s => s
      .replace(/<ellipse[^>]*filter="url\(#ido-blur-md\)"[^>]*\/>/, '')
      .replace(/url\(#ido-([a-z]+)-(top|side|round)\)/g, (_, m, f) => 'var(--m-' + (TINT[m] || 'stone') + '-' + (f === 'top' ? 1 : f === 'round' ? 2 : 3) + ')')
      .replace(/url\(#ido-skin-(light|mid|deep)\)/g, (_, t) => 'var(--d-skin-' + t + ')')
      .replace(/#211e1b/gi, 'var(--d-ink)');
    const roles = ['person', 'customer', 'student', 'librarian', 'engineer', 'agent', 'teacher', 'bot'];
    const o = { disc: ink(D.cyl(0, -4, 16, 4, 'slab', { sw: 1.3 })), roles: {} };
    roles.forEach(r => {
      o.roles[r] = { right: ink(D.Person({ x: 0, y: -40, role: r })), left: ink(D.Person({ x: 0, y: -40, role: r, face: 'left' })) };
      ['right', 'left'].forEach(f => { if (o.roles[r][f].indexOf(o.disc) < 0) throw new Error('disc not found in ' + r); });
      // keep the disc out of the sprite: the kit draws it only in the axon view
      ['right', 'left'].forEach(f => { o.roles[r][f] = o.roles[r][f].replace(o.disc, ''); });
    });
    return o;
  });
  const left = Object.keys(data.roles).filter(r => data.roles[r].left !== data.roles[r].right).length;
  const js = '/* Origin characters. Generated from the lesson library (IsoDiagram.Person), re-inked for Origin:\n' +
    '   one ink outline, flat material tints, three flat skin tones, no blurred shadow.\n' +
    '   Each sprite is drawn with the feet at (0, 0). The head centre is at (0, -54.5), radius 8.8. Do not edit by hand. */\n' +
    'window.OriginSprites = ' + JSON.stringify(data) + ';\n';
  fs.writeFileSync(out, js);
  console.log('roles', Object.keys(data.roles).length, 'left differs', left, 'bytes', js.length);
  await b.close();
})();
