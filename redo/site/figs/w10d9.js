/* w10d9 · CI/CD: eval gates and deploy: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The steps come from deploy.yml in part 5. The text has 7 steps; the figure joins the two builds and the push into one box, and
   the live check into the last box, so it has 4. Four boxes leave room for the two notes under the candidate and the smoke test. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* release · flow. Claim: users stay on the old revision until the smoke test passes. Reason: one image moves through stages, with a way
     back (question 5). The accent is the smoke test on the candidate URL. */
  function release(phone) {
    return K.flow(phone, [
      { t: 'build and push', s: 'to 2 registries', m: 'stone' },
      { t: 'candidate', s: 'no traffic', m: 'sky', under: 'users: old revision' },
      { t: 'smoke test', s: 'its own URL', m: 'accent', under: 'users: old revision' },
      { t: 'all traffic', s: 'smoke again', m: 'mint', under: 'fails: roll back' }
    ], [], 'The deploy of deploy.yml. Build the index and an amd64 image. Push it to two registries. Deploy a candidate revision with no traffic, so users stay on the old revision. Run the smoke test on the candidate URL. Then move all traffic, and run the smoke test again. If it fails, traffic goes back to the old revision.');
  }

  window.LESSON_FIGS = { release: release };
})();
