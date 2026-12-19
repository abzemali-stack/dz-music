const DZAudio = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function pulseBar(ms = 320) {
    document.body.classList.add('audio-playing');
    clearTimeout(window.__eqTimer);
    window.__eqTimer = setTimeout(() => document.body.classList.remove('audio-playing'), ms);
  }

  function playFreq(freq, type = 'piano', duration = 0.9, delay = 0, vel = 1) {
    try {
      const ac = getCtx();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const osc2Gain = ac.createGain();
      const gain = ac.createGain();
      const filter = ac.createBiquadFilter();

      if (type === 'guitar') {
        osc.type = 'sawtooth'; osc2.type = 'triangle'; osc2.detune.value = 4;
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);
        filter.frequency.exponentialRampToValueAtTime(480, now + duration);
      } else if (type === 'strings') {
        osc.type = 'sawtooth'; osc2.type = 'sawtooth'; osc2.detune.value = 8;
        filter.type = 'lowpass'; filter.frequency.setValueAtTime(1600, now);
      } else if (type === 'accordion') {
        osc.type = 'square'; osc2.type = 'sawtooth'; osc2.detune.value = 11;
        filter.type = 'lowpass'; filter.frequency.setValueAtTime(1900, now);
      } else if (type === 'epiano') {
        osc.type = 'sine'; osc2.type = 'triangle'; osc2.frequency.setValueAtTime(freq * 2, now);
        filter.type = 'lowpass'; filter.frequency.setValueAtTime(2200, now);
      } else if (type === 'oud') {
        osc.type = 'sawtooth'; osc2.type = 'triangle'; osc2.frequency.setValueAtTime(freq * 1.002, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1900, now);
        filter.frequency.exponentialRampToValueAtTime(360, now + duration);
      } else {
        osc.type = 'triangle'; osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2800, now);
        filter.frequency.exponentialRampToValueAtTime(650, now + duration);
      }

      osc.frequency.setValueAtTime(freq, now);
      if (type !== 'epiano' && type !== 'piano' && type !== 'oud') osc2.frequency.setValueAtTime(freq, now);
      osc2Gain.gain.setValueAtTime(type === 'piano' || type === 'epiano' ? 0.14 : 0.28, now);

      const attack = type === 'strings' ? 0.08 : 0.015;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.22 * vel, now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.12, duration));

      osc.connect(filter); osc2.connect(osc2Gain); osc2Gain.connect(filter);
      filter.connect(gain); gain.connect(ac.destination);
      osc.start(now); osc2.start(now);
      osc.stop(now + duration + 0.05); osc2.stop(now + duration + 0.05);
      setTimeout(() => pulseBar(Math.min(450, duration * 500)), delay * 1000);
    } catch (e) {}
  }

  function playClick(accent = false, delay = 0) {
    try {
      const ac = getCtx();
      if (!ac) return;
      const now = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(accent ? 1200 : 800, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(accent ? 0.3 : 0.18, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(now); osc.stop(now + 0.07);
    } catch (e) {}
  }

  const CHROMATIC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const SOLFEGE = { C:'Do', 'C#':'Do#', D:'Ré', 'D#':'Ré#', E:'Mi', F:'Fa', 'F#':'Fa#', G:'Sol', 'G#':'Sol#', A:'La', 'A#':'La#', B:'Si' };
  const FREQS = {};
  for (let oct = 2; oct <= 6; oct++) {
    CHROMATIC.forEach((sym, i) => {
      FREQS[`${sym}${oct}`] = 440 * Math.pow(2, ((oct + 1) * 12 + i - 69) / 12);
    });
  }

  // 9 qualités × 12 tonalités = 108 accords
  const QUALITIES = [
    { suffix: '', label: 'Majeur', intervals: [0,4,7] },
    { suffix: 'm', label: 'Mineur', intervals: [0,3,7] },
    { suffix: '7', label: '7e Dom.', intervals: [0,4,7,10] },
    { suffix: 'maj7', label: 'Maj7', intervals: [0,4,7,11] },
    { suffix: 'm7', label: 'm7', intervals: [0,3,7,10] },
    { suffix: 'sus4', label: 'Sus4', intervals: [0,5,7] },
    { suffix: 'sus2', label: 'Sus2', intervals: [0,2,7] },
    { suffix: 'dim', label: 'Diminué', intervals: [0,3,6] },
    { suffix: 'aug', label: 'Augmenté', intervals: [0,4,8] }
  ];

  const CHORDS = {};
  CHROMATIC.forEach((root, rIdx) => {
    QUALITIES.forEach(q => {
      const name = `${root}${q.suffix}`;
      CHORDS[name] = {
        name, root, quality: q.label, intervals: q.intervals,
        notes: q.intervals.map(semi => `${CHROMATIC[(rIdx + semi) % 12]}${4 + Math.floor((rIdx + semi) / 12)}`)
      };
    });
  });

  function playNote(noteName, type = 'piano', duration = 0.85, delay = 0, quarterFlat = false) {
    const base = FREQS[noteName] || 440;
    playFreq(quarterFlat ? base * Math.pow(2, -0.5 / 12) : base, type, duration, delay);
  }

  function playChord(name, type = 'piano', duration = 1.2) {
    const chord = CHORDS[name];
    if (!chord) return;
    chord.notes.forEach((n, i) => playNote(n, type, duration, i * 0.035));
  }

  function formatChord(name) {
    const m = String(name).match(/^([A-G]#?)(.*)$/);
    return m ? `${name} (${SOLFEGE[m[1]] || m[1]}${m[2]})` : name;
  }

  return { getCtx, playFreq, playNote, playChord, playClick, CHROMATIC, SOLFEGE, FREQS, QUALITIES, CHORDS, formatChord };
})();
