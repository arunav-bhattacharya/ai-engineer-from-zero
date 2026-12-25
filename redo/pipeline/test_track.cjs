// test_track.cjs: the progress of the learner (redo/site/track.js): marks by hand, the 90% mark and the merge of two copies. Run: node redo/pipeline/test_track.cjs
const fs = require('fs'), A = require('assert'), src = fs.readFileSync(__dirname + '/../site/track.js', 'utf8'); let store = {}, clock = 1000;
const mk = () => { const w = { addEventListener() {} }; new Function('window', 'localStorage', 'Date', src)(w, { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } }, { now: () => ++clock }); return w.afzTrack; };
let T = mk(); T.played('videos', 'a', .95); A(T.item('videos', 'a').done); const auto = T.state(); T.setItem('videos', 'a', false); A.deepEqual(T.item('videos', 'a'), { p: 0, done: false });
for (const m of [T.merge(auto, T.state()), T.merge(T.state(), auto)]) A.equal(m.videos.a.done, false);          // the hand mark wins, in both orders
T.played('videos', 'a', .5); A.equal(T.item('videos', 'a').done, false); T.played('videos', 'a', .92); A(T.item('videos', 'a').done); // watched again: done again
T.setItem('videos', 'b', true); A(T.item('videos', 'b').done); A.equal(T.count('videos', ['a', 'b', 'c']), 2); const s = T.state(); A.deepEqual(T.merge(s, s), s); A.deepEqual(T.merge(T.merge(auto, s), s), T.merge(auto, s));
T = mk(); A(T.item('videos', 'b').done && T.item('videos', 'a').done);                                             // kept over a reload
const old = { v: 1, lessons: {}, videos: { x: { p: .4, done: false, at: 5 } }, audio: {}, clear: {}, last: null }; A(T.take(old)); A.equal(T.item('videos', 'x').p, .4); T.setItem('videos', 'BAD!', true); A.equal(T.item('videos', 'BAD!'), null); console.log('track.js: all fine');
