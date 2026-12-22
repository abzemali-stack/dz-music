# DZ Music — DZ Arcade Premium

## Changes in this build

- Reworked the Arcade home into a premium, responsive hub with three learning categories.
- Preserved the four original games: Rhythm, Musical Memory, Note Reading and Mystery Chord.
- Added four games:
  - Pitch recognition (natural notes and chromatic notes by difficulty)
  - Interval recognition
  - Instrument timbre recognition (piano, guitar, accordion and strings timbres)
  - Guitar fretboard note recognition using standard tuning
- Added reusable visual styles for cards, difficulty controls, listening panels, answer states and feedback.
- Increased touch target sizes and added reduced-motion support.
- Bumped the service-worker cache from `dz-music-v4` to `dz-music-v5` so updated assets are refreshed.
- New games use the existing XP best-record mechanism; replaying a lower score does not farm XP.

## Verification performed

- `node --check` passed for every JavaScript file in `js/` and for `sw.js`.
- Runtime smoke test passed: Arcade hub renders 8 cards.
- Runtime smoke test passed: all 8 games initialize at easy difficulty.

## Known limitations / next work

- The audio still uses the current Web Audio oscillator synthesis in `app.js`; it is not yet based on multisampled piano/guitar recordings. This build improves game structure and interaction, not the realism of the instrument engine.
- The timbre-identification game compares synthesized timbres, so it should be treated as a basic ear-training exercise until higher-quality recorded samples are integrated.
- Full manual testing on real iOS/Android devices, touch latency, screen readers, all difficulty levels, all three language modes and Firebase persistence remains necessary before public launch.
- The current interval game uses ascending intervals from C4. A later iteration should add descending and harmonic intervals, octave/register variety and short explanations after each answer.
- The guitar fretboard game uses standard E–A–D–G–B–E tuning and the first 12 frets; alternate tunings and a visual fretboard can be added later.
