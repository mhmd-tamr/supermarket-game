# Publishing checklist — supermarket-game

Every package goes through this, in this order. Nothing here depends on the user remembering to ask.

## 1. The package

- [ ] Join the parts in the order given, check the md5 of the joined file against the one stated.
- [ ] Extract to a scratch dir and look at the tree before copying anything.
- [ ] Grep the package for the rejected name «لعبة المحل». The name is **«سوبر ماركت بالصوت»** in `index.html`, `manifest.json`, `app.webmanifest`.
- [ ] The package's `files.json` is stale by definition. It gets regenerated, never shipped as-is.
- [ ] `manifest-compact.json` never ships.

## 2. Merge into the repo

- [ ] Copy `app.js`, `manifest.js`, `manifest.json`, `version.js`, `version.json`, `prices.json`.
- [ ] `index.html`: copy it, then re-add the PWA icon links (`favicon-32.png`, `icon-192.png`, `apple-touch-icon-180.png`) — packages ship without them.
- [ ] `audio/`, `sfx/`, `music/`: replace the folders from the package, so orphans go and nothing stale stays. Compare the id lists both ways and report what is new and what disappeared.
- [ ] `sw.js` stays mine (network-first shell). Only `var VERSION` changes.
- [ ] Version only goes up. If the package's version is not higher than live, stop and ask.

## 3. Standing code fixes to re-apply and verify in every new `app.js`

Packages ship their own `app.js`, so these get lost unless checked each time:

- [ ] `moneyWords` / `moneyWordsFull` never state a wrong number. Four-digit amounts either read from the thousand clips (`num_k*` + `num_wh*`) or fall back to digits. The 1.29.1 bug: 2500 was spoken as «ألف» because `moneyWordsFull` emitted `num_h10` for anything above 999, and that clip exists, so the digits fallback never fired.
- [ ] The alternate-narrator fallback still works when `nv2_` clips are missing.
- [ ] The save object loads with defaults for every field (no new field may become a load condition).

## 3b. Audio, when clips change

- [ ] Never single-pass `loudnorm` a clip under about three seconds. It collapses on short clips and can leave one 10 to 50 dB down: that is what put a whisper in the male-narrator number set in 1.28.9 and it took until 1.29.6 to find. Peak-normalise to the family's level, or do a two-pass measurement.
- [ ] Peak normalisation matches peaks, not loudness. Check integrated LUFS of every new clip against its primary counterpart and flag anything more than 2 dB off.
- [ ] Measure every clip you touch, before and after: duration, peak dB, integrated LUFS. Ship the table.
- [ ] Strip leading and trailing silence at -50 dB with a 20 ms floor for any clip of one or two words that gets glued to a number or another clip. Leave full spoken lines their air.
- [ ] Never let a trim take more than 0.8 s off a clip without asking: that much silence usually means the word itself is padded.

## 4. Files and versions

- [ ] `version.json` and `version.js` carry the release number; `sw.js` `VERSION` matches.
- [ ] `manifest.json` and `manifest.js` parse to the same object.
- [ ] Regenerate `files.json` from the real tree (shell files first, then `audio/`, `music/`, `sfx/` sorted) with the release number.
- [ ] `node --check app.js`.

## 5. Test before publishing

- [ ] Fresh load in a clean profile: the gate speaks.
- [ ] Save survives both closing paths.
- [ ] No two voices overlap in a real-pace run.
- [ ] **End a session, press «أبدأ من الأول» with no reload: the narrator comes back.** This is the check that caught the worst bug; it runs on every build, not on request.
- [ ] Any new feature: walk it on the live page and name the ids that played.

## 6. Publish

- [ ] Commit, push to `main`, take the commit sha.
- [ ] Wait for Pages: `version.json` shows the new number and the served `app.js` md5 equals the repo's.

## 7. Prove it on the live page

- [ ] `version.json` number and the commit sha.
- [ ] Cold load speaks.
- [ ] End session → «أبدأ من الأول» → narrator speaks, no reload.
- [ ] The new feature, item by item, with the ids that actually played.
- [ ] Full id sweep: every manifest id answers 200, and the only 404s are the missing `nv2_` alternates.
- [ ] Report measured evidence: version, commit, md5s, ids, timings. Say plainly what failed and what could not be verified.

## 8. When something is wrong

- [ ] Do not ship a build where the save test fails, two voices overlap, or the game says a number that is not the number it charges.
- [ ] Report the failure at once with the evidence and the options, before anything else.
- [ ] Keep the previous commit sha so a rollback is one command.
