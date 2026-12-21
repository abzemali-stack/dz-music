/* DZ Music — Salle de jeux : Rythme parfait · Mémoire musicale · Lecture de notes · Accord mystère.
   XP : on ne gagne que si on bat son record sur un jeu/niveau (pas de farm infini). */
(function () {
  const GL = {
    fr:{ title:'Salle de jeux', sub:'4 jeux musicaux pour travailler le rythme, la mémoire, la lecture et l’oreille. Chaque record te rapporte des XP.', easy:'Facile', medium:'Moyen', hard:'Difficile', best:'Record', back:'← Tous les jeux', again:'Rejouer', hub:'Tous les jeux',
      tap:'TAPE !', ready:'Prépare-toi…', perfect:'Parfait', good:'Bien', almost:'Limite', miss:'Raté', score:'Score', gained:'XP gagnés', noGain:'Aucun nouvel XP : bats ton record pour en gagner.', rounds:'Manches réussies', correct:'Bonnes réponses', time:'Temps', listen:'🔊 Écouter', listenAgain:'🔊 Réécouter', watch:'Écoute la séquence…', yourTurn:'À toi !', over:'Perdu !', maqamMode:'Mode maqâm (quarts de ton)', round:'Manche', hint:'Tape sur le bouton, la barre espace ou l’écran au rythme des repères.', chordQ:'Quel est cet accord ?', clef:{ treble:'Clé de Sol', bass:'Clé de Fa' }, noteQ:'Quelle est cette note ?', q:'Question' },
    en:{ title:'Game Room', sub:'4 music games to train rhythm, memory, reading and ear. Every record earns XP.', easy:'Easy', medium:'Medium', hard:'Hard', best:'Best', back:'← All games', again:'Play again', hub:'All games',
      tap:'TAP!', ready:'Get ready…', perfect:'Perfect', good:'Good', almost:'Close', miss:'Miss', score:'Score', gained:'XP earned', noGain:'No new XP: beat your record to earn more.', rounds:'Rounds completed', correct:'Correct answers', time:'Time', listen:'🔊 Listen', listenAgain:'🔊 Listen again', watch:'Listen to the sequence…', yourTurn:'Your turn!', over:'Game over!', maqamMode:'Maqam mode (quarter tones)', round:'Round', hint:'Tap the button, press space or tap the screen on the markers.', chordQ:'What chord is this?', clef:{ treble:'Treble clef', bass:'Bass clef' }, noteQ:'Which note is this?', q:'Question' },
    ar:{ title:'قاعة الألعاب', sub:'4 ألعاب موسيقية لتدريب الإيقاع والذاكرة والقراءة والأذن.', easy:'سهل', medium:'متوسط', hard:'صعب', best:'الأفضل', back:'→ كل الألعاب', again:'أعد اللعب', hub:'كل الألعاب',
      tap:'اضغط!', ready:'استعد…', perfect:'ممتاز', good:'جيد', almost:'تقريباً', miss:'فاتك', score:'النتيجة', gained:'XP المكتسبة', noGain:'لا نقاط جديدة: حطّم رقمك.', rounds:'الجولات', correct:'إجابات صحيحة', time:'الوقت', listen:'🔊 استمع', listenAgain:'🔊 أعد الاستماع', watch:'استمع للتسلسل…', yourTurn:'دورك!', over:'خسرت!', maqamMode:'وضع المقام (أرباع الtone)', round:'جولة', hint:'اضغط الزر أو المسافة مع العلامات.', chordQ:'ما هذا الأكورد؟', clef:{ treble:'مفتاح صول', bass:'مفتاح فا' }, noteQ:'ما هذه النوتة؟', q:'سؤال' }
  };
  const g = k => (GL[currentLang] && GL[currentLang][k]) || GL.fr[k];
  const TIERS = ['easy', 'medium', 'hard'];
  const TCLS = { easy:'bg-emerald-500/15 text-emerald-500 border-emerald-500/40', medium:'bg-amber-500/15 text-amber-500 border-amber-500/40', hard:'bg-rose-500/15 text-rose-500 border-rose-500/40' };
  const GAMES = [
    { id:'rhythm', icon:'fa-drum', color:'rose', max:{ easy:40, medium:70, hard:100 }, title:{ fr:'Rythme parfait', en:'Perfect Rhythm', ar:'الإيقاع المثالي' }, desc:{ fr:'Tape en rythme sur les repères : plus tu es précis, plus tu gagnes.', en:'Tap on the markers: the more accurate, the more XP.', ar:'اضغط مع العلامات بدقة.' } },
    { id:'memory', icon:'fa-brain', color:'violet', max:{ easy:50, medium:80, hard:120 }, title:{ fr:'Mémoire musicale', en:'Music Memory', ar:'الذاكرة الموسيقية' }, desc:{ fr:'Reproduis des séquences de notes de plus en plus longues. Le niveau difficile utilise un maqâm aux quarts de ton.', en:'Repeat ever-longer note sequences. Hard mode uses a maqam with quarter tones.', ar:'كرّر تسلسلات نوتات متزايدة الطول.' } },
    { id:'notes', icon:'fa-music', color:'cyan', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Lecture de notes', en:'Note Reading', ar:'قراءة النوتات' }, desc:{ fr:'45 secondes pour nommer un maximum de notes sur la portée (clé de Sol, lignes supplémentaires, clé de Fa).', en:'45 seconds to name as many notes on the staff as you can.', ar:'45 ثانية لتسمية أكبر عدد من النوتات.' } },
    { id:'chord', icon:'fa-ear-listen', color:'amber', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Accord mystère', en:'Mystery Chord', ar:'الأكورد الغامض' }, desc:{ fr:'Écoute un accord et retrouve sa nature : majeur, mineur, septième, diminué…', en:'Listen to a chord and name its type: major, minor, seventh, diminished…', ar:'استمع للأكورد وحدد نوعه.' } }
  ];
  let timers = [], raf = 0, ivs = [], keyHandler = null;
  const root = () => document.getElementById('arcade-root');
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const bestOf = (id, tier) => (userState.arcade || {})[`${id}_${tier}`] || 0;
  function clearArc() { timers.forEach(clearTimeout); timers = []; ivs.forEach(clearInterval); ivs = []; cancelAnimationFrame(raf); if (keyHandler) { document.removeEventListener('keydown', keyHandler); keyHandler = null; } }
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  window.arcadeLeave = clearArc;

  function award(id, tier, xp) {
    if (!userState.arcade) userState.arcade = {};
    const key = `${id}_${tier}`, prev = userState.arcade[key] || 0, gain = Math.max(0, xp - prev);
    if (xp > prev) userState.arcade[key] = xp;
    if (gain > 0) userState.xp += gain;
    if (window.markActiveDay) markActiveDay();
    updateDashboardStats();
    if (gain > 0) showToast(`+${gain} XP !`);
    return { gain, best:userState.arcade[key] };
  }
  function resultScreen(id, tier, xp, lines) {
    const meta = GAMES.find(x => x.id === id), res = award(id, tier, xp);
    root().innerHTML = `<div class="max-w-xl mx-auto text-center space-y-4 py-8">
      <div class="text-5xl">${res.gain > 0 ? '🏆' : '🎵'}</div>
      <h3 class="font-display text-2xl font-extrabold">${escHtml(meta.title[currentLang] || meta.title.fr)} · ${g(tier)}</h3>
      <div class="space-y-1 text-sm text-slate-600 dark:text-slate-300">${lines.map(l => `<p>${l}</p>`).join('')}</div>
      <p class="text-sm">${res.gain > 0 ? `<strong class="text-emerald-500">+${res.gain} ${g('gained')}</strong>` : g('noGain')} · ${g('best')} : ${res.best}/${meta.max[tier]} XP</p>
      <div class="flex justify-center gap-3 pt-2"><button onclick="arcadeStart('${id}','${tier}')" class="rgb-glow-btn px-5 py-3 rounded-2xl text-slate-950 text-xs font-extrabold">${g('again')}</button>
        <button onclick="renderArcade()" class="px-5 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-xs font-extrabold">${g('hub')}</button></div></div>`;
  }
  const shell = (title, tier, inner) => `<div class="max-w-2xl mx-auto space-y-4">
    <div class="flex items-center justify-between"><button onclick="renderArcade()" class="text-xs text-slate-400 hover:text-slate-600">${g('back')}</button>
      <span class="px-3 py-1 rounded-full border text-xs font-extrabold ${TCLS[tier]}">${escHtml(title)} · ${g(tier)}</span></div>${inner}</div>`;

  // ======================= HUB =======================
  window.renderArcade = function () {
    clearArc();
    const el = root(); if (!el) return;
    el.innerHTML = `<div class="space-y-6">
      <div class="text-center space-y-2"><h2 class="font-display text-3xl font-extrabold rgb-text">${g('title')}</h2><p class="text-sm text-slate-500 max-w-2xl mx-auto">${g('sub')}</p>
        ${currentLang !== 'fr' ? '' : ''}</div>
      <div class="grid md:grid-cols-2 gap-4">${GAMES.map(m => `
        <div class="rgb-border-card p-5 rounded-3xl bg-white dark:bg-slate-900 space-y-3">
          <div class="flex items-start gap-3"><span class="w-12 h-12 shrink-0 rounded-2xl bg-${m.color}-500/15 border border-${m.color}-500/30 text-${m.color}-500 flex items-center justify-center text-xl"><i class="fa-solid ${m.icon}"></i></span>
            <div><h3 class="font-display font-extrabold">${escHtml(m.title[currentLang] || m.title.fr)}</h3><p class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${escHtml(m.desc[currentLang] || m.desc.fr)}</p></div></div>
          <div class="flex gap-2">${TIERS.map(t => `<button onclick="arcadeStart('${m.id}','${t}')" class="flex-1 p-2.5 rounded-xl border text-center hover:scale-[1.03] transition ${TCLS[t]}"><div class="text-xs font-extrabold">${g(t)}</div><div class="text-[10px] font-bold opacity-80">${bestOf(m.id, t)}/${m.max[t]} XP</div></button>`).join('')}</div>
        </div>`).join('')}</div></div>`;
  };
  window.arcadeStart = function (id, tier) {
    clearArc();
    ({ rhythm:startRhythm, memory:startMemory, notes:startNotes, chord:startChord })[id](tier);
  };

  // ======================= 1. RYTHME PARFAIT =======================
  const RH = { easy:{ bpm:70, pat:[0, 1, 2, 3, 4, 5, 6, 7] }, medium:{ bpm:90, pat:[0, 1, 1.5, 2, 3, 4, 5, 5.5, 6, 7] }, hard:{ bpm:100, pat:[0, 0.5, 1.5, 2, 3, 3.5, 4.5, 5, 6, 6.5, 7] } };
  function startRhythm(tier) {
    const c = RH[tier], beat = 60000 / c.bpm, len = 8, now0 = performance.now(), songStart = now0 + 500 + 4 * beat;
    const credit = c.pat.map(() => null);
    root().innerHTML = shell(GAMES[0].title[currentLang] || GAMES[0].title.fr, tier, `
      <p class="text-xs text-slate-500 text-center">${g('hint')}</p>
      <div class="relative h-24 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden" dir="ltr" id="rh-track">
        ${Array.from({ length:len + 1 }, (_, i) => `<div class="absolute top-0 bottom-0 w-px bg-slate-300/40 dark:bg-slate-700/60" style="left:${(i / len) * 100}%"></div>`).join('')}
        ${c.pat.map((p, i) => `<div id="rh-m${i}" class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-sky-500/70 border-2 border-sky-300" style="left:${(p / len) * 100}%"></div>`).join('')}
        <div id="rh-head" class="absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_#fbbf24]" style="left:0"></div>
        <div id="rh-count" class="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold text-amber-400"></div>
      </div>
      <div id="rh-fb" class="h-6 text-center text-sm font-extrabold"></div>
      <button id="rh-tap" class="w-full py-8 rounded-3xl bg-gradient-to-br from-rose-500 to-amber-500 text-white font-display text-2xl font-extrabold active:scale-95 transition select-none">${g('tap')}</button>`);
    for (let k = 0; k < 4; k++) later(() => { playFreq(k === 0 ? 1500 : 1000, 'guitar', 0.05); const cEl = document.getElementById('rh-count'); if (cEl) cEl.textContent = 4 - k; }, Math.max(0, now0 + 500 + k * beat - performance.now()));
    for (let k = 0; k < len; k++) later(() => playFreq(k % 4 === 0 ? 1200 : 800, 'guitar', 0.04), Math.max(0, songStart + k * beat - performance.now()));
    const fb = document.getElementById('rh-fb');
    function tap() {
      const t = performance.now(); playFreq(220, 'epiano', 0.14);
      let bi = -1, bd = 1e9;
      c.pat.forEach((p, i) => { if (credit[i] === null) { const d = Math.abs(t - (songStart + p * beat)); if (d < bd) { bd = d; bi = i; } } });
      if (bi < 0 || bd > 230) return;
      const m = document.getElementById('rh-m' + bi);
      const lvl = bd <= 70 ? ['perfect', 1, 'bg-emerald-500 border-emerald-200'] : bd <= 140 ? ['good', 0.6, 'bg-amber-400 border-amber-200'] : ['almost', 0.25, 'bg-orange-500 border-orange-200'];
      credit[bi] = lvl[1];
      if (m) m.className = `absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-2 ${lvl[2]}`;
      if (fb) fb.textContent = g(lvl[0]);
    }
    const btn = document.getElementById('rh-tap');
    btn.addEventListener('pointerdown', e => { e.preventDefault(); tap(); });
    keyHandler = e => { if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) tap(); } };
    document.addEventListener('keydown', keyHandler);
    const head = document.getElementById('rh-head');
    (function frame() { const p = (performance.now() - songStart) / (len * beat); if (head) head.style.left = Math.max(0, Math.min(1, p)) * 100 + '%'; if (p < 1.05) raf = requestAnimationFrame(frame); })();
    later(() => {
      const cnt = { perfect:0, good:0, almost:0, miss:0 };
      credit.forEach(v => { if (v === 1) cnt.perfect++; else if (v === 0.6) cnt.good++; else if (v === 0.25) cnt.almost++; else cnt.miss++; });
      const score = credit.reduce((a, v) => a + (v || 0), 0) / credit.length;
      resultScreen('rhythm', tier, Math.round(score * GAMES[0].max[tier]), [`${g('score')} : <strong>${Math.round(score * 100)}%</strong>`, `${g('perfect')} ${cnt.perfect} · ${g('good')} ${cnt.good} · ${g('almost')} ${cnt.almost} · ${g('miss')} ${cnt.miss}`]);
    }, songStart + len * beat + 600 - performance.now());
  }

  // ======================= 2. MÉMOIRE MUSICALE =======================
  const PAD_COLORS = ['bg-rose-500', 'bg-sky-500', 'bg-emerald-500', 'bg-amber-500', 'bg-violet-500', 'bg-pink-500'];
  const MEM = { easy:{ per:5, max:50 }, medium:{ per:8, max:80 }, hard:{ per:12, max:120 } };
  function startMemory(tier) {
    let pads;
    if (tier === 'easy') pads = [['C4', 'Do'], ['E4', 'Mi'], ['G4', 'Sol'], ['C5', 'Do']].map(p => ({ n:p[0], l:p[1], q:false }));
    else if (tier === 'medium') pads = [['C4', 'Do'], ['D4', 'Ré'], ['E4', 'Mi'], ['F4', 'Fa'], ['G4', 'Sol'], ['A4', 'La']].map(p => ({ n:p[0], l:p[1], q:false }));
    else {
      const m = MAQAMAT_DATA[R(0, MAQAMAT_DATA.length - 1)], q = m.quarterNotes || [];
      pads = m.notes.slice(0, 6).map(n => ({ n, q:q.includes(n), l:((m.labels && m.labels[n]) || NOTE_SOLFEGE_MAP[n.replace(/[0-9]/g, '')] || n).replace('#', '♯') + (q.includes(n) ? '½♭' : '') }));
      pads.maqam = m.name;
    }
    let seq = [], idx = 0, locked = true, rounds = 0;
    root().innerHTML = shell(GAMES[1].title[currentLang] || GAMES[1].title.fr, tier, `
      ${pads.maqam ? `<p class="text-center text-xs text-amber-500 font-bold">${g('maqamMode')} : ${escHtml(pads.maqam)}</p>` : ''}
      <div class="text-center"><span id="mem-round" class="font-display text-xl font-extrabold">${g('round')} 1</span> · <span id="mem-status" class="text-sm text-slate-500"></span></div>
      <div class="grid ${pads.length > 4 ? 'grid-cols-3' : 'grid-cols-2'} gap-3 max-w-md mx-auto">
        ${pads.map((p, i) => `<button id="pad${i}" onclick="memPress(${i})" class="game-pad h-24 rounded-2xl ${PAD_COLORS[i]} text-white font-extrabold text-lg shadow-lg">${escHtml(p.l)}</button>`).join('')}
      </div>`);
    const flash = i => { const b = document.getElementById('pad' + i); if (!b) return; playNoteName(pads[i].n, 'piano', 0.6, 0, pads[i].q); b.classList.add('lit'); later(() => b.classList.remove('lit'), 320); };
    const status = t => { const s = document.getElementById('mem-status'); if (s) s.textContent = t; };
    function nextRound() {
      seq.push(R(0, pads.length - 1)); idx = 0; locked = true; status(g('watch'));
      const r = document.getElementById('mem-round'); if (r) r.textContent = `${g('round')} ${seq.length}`;
      const step = Math.max(380, 700 - seq.length * 25);
      seq.forEach((p, k) => later(() => flash(p), 700 + k * step));
      later(() => { locked = false; status(g('yourTurn')); }, 700 + seq.length * step);
    }
    window.memPress = function (i) {
      if (locked) return;
      flash(i);
      if (i !== seq[idx]) { locked = true; status(g('over')); const b = document.getElementById('pad' + i); if (b) b.classList.add('shake'); later(() => resultScreen('memory', tier, Math.min(MEM[tier].max, rounds * MEM[tier].per), [`${g('rounds')} : <strong>${rounds}</strong>`]), 900); return; }
      idx++;
      if (idx === seq.length) { rounds++; locked = true; later(nextRound, 800); }
    };
    nextRound();
  }

  // ======================= 3. LECTURE DE NOTES =======================
  const NR = { easy:{ per:2, max:40, lo:0, hi:8, clefs:['treble'] }, medium:{ per:3, max:60, lo:-2, hi:10, clefs:['treble'] }, hard:{ per:4, max:80, lo:-2, hi:10, clefs:['treble', 'bass'] } };
  const NAMES = { treble:['Mi', 'Fa', 'Sol', 'La', 'Si', 'Do', 'Ré'], bass:['Sol', 'La', 'Si', 'Do', 'Ré', 'Mi', 'Fa'] };
  const noteName = (clef, step) => NAMES[clef][((step % 7) + 7) % 7];
  function staffSvg(step) {
    const y = s => 118 - s * 8, cx = 130;
    let out = `<svg viewBox="0 0 260 160" class="w-full max-w-sm mx-auto"><g stroke="currentColor" stroke-width="1.5" opacity=".75">`;
    for (let i = 0; i < 5; i++) out += `<line x1="20" x2="240" y1="${y(i * 2)}" y2="${y(i * 2)}"/>`;
    for (let s = -2; s >= step && step <= -2; s -= 2) out += `<line x1="${cx - 20}" x2="${cx + 20}" y1="${y(s)}" y2="${y(s)}"/>`;
    for (let s = 10; s <= step && step >= 10; s += 2) out += `<line x1="${cx - 20}" x2="${cx + 20}" y1="${y(s)}" y2="${y(s)}"/>`;
    out += `</g><ellipse cx="${cx}" cy="${y(step)}" rx="11" ry="7.5" transform="rotate(-18 ${cx} ${y(step)})" fill="currentColor"/>`;
    out += step < 4 ? `<line x1="${cx + 10}" x2="${cx + 10}" y1="${y(step)}" y2="${y(step) - 38}" stroke="currentColor" stroke-width="2"/>` : `<line x1="${cx - 10}" x2="${cx - 10}" y1="${y(step)}" y2="${y(step) + 38}" stroke="currentColor" stroke-width="2"/>`;
    return out + '</svg>';
  }
  function startNotes(tier) {
    const c = NR[tier]; let correct = 0, left = 45, cur = null, last = -99, busy = false;
    root().innerHTML = shell(GAMES[2].title[currentLang] || GAMES[2].title.fr, tier, `
      <div class="flex items-center justify-between text-xs font-extrabold"><span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500">${g('correct')} : <span id="nr-score">0</span></span><span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-500">⏱ <span id="nr-time">45</span>s</span></div>
      <div class="text-center text-xs font-bold text-slate-500" id="nr-clef"></div>
      <div id="nr-staff" class="text-slate-800 dark:text-slate-100 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 py-2"></div>
      <div class="grid grid-cols-7 gap-1.5 sm:gap-2" id="nr-btns">${['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map(n => `<button class="py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-sm font-extrabold transition" onclick="nrAnswer('${n}', this)">${n}</button>`).join('')}</div>`);
    function nextNote() {
      let step; do { step = R(c.lo, c.hi); } while (step === last); last = step;
      cur = { step, clef:c.clefs[R(0, c.clefs.length - 1)] }; busy = false;
      document.getElementById('nr-staff').innerHTML = staffSvg(step);
      document.getElementById('nr-clef').textContent = g('clef')[cur.clef];
    }
    window.nrAnswer = function (name, btn) {
      if (busy || !cur) return; busy = true;
      if (name === noteName(cur.clef, cur.step)) { correct++; document.getElementById('nr-score').textContent = correct; btn.classList.add('bg-emerald-500', 'text-slate-950'); later(() => { btn.classList.remove('bg-emerald-500', 'text-slate-950'); nextNote(); }, 160); }
      else { btn.classList.add('bg-rose-500', 'text-white', 'shake'); later(() => { btn.classList.remove('bg-rose-500', 'text-white', 'shake'); nextNote(); }, 380); }
    };
    ivs.push(setInterval(() => {
      left--; const t = document.getElementById('nr-time'); if (t) t.textContent = left;
      if (left <= 0) { clearArc(); resultScreen('notes', tier, Math.min(c.max, correct * c.per), [`${g('correct')} : <strong>${correct}</strong>`]); }
    }, 1000));
    nextNote();
  }

  // ======================= 4. ACCORD MYSTÈRE =======================
  const CH = {
    maj:{ n:'Majeur', s:[0, 4, 7] }, min:{ n:'Mineur', s:[0, 3, 7] }, dom7:{ n:'Septième (dominante)', s:[0, 4, 7, 10] }, dim:{ n:'Diminué', s:[0, 3, 6] },
    maj7:{ n:'Majeur 7', s:[0, 4, 7, 11] }, min7:{ n:'Mineur 7', s:[0, 3, 7, 10] }, sus4:{ n:'Sus4', s:[0, 5, 7] }, aug:{ n:'Augmenté', s:[0, 4, 8] }
  };
  const CHSET = { easy:['maj', 'min'], medium:['maj', 'min', 'dom7', 'dim'], hard:['maj', 'min', 'dom7', 'dim', 'maj7', 'min7', 'sus4', 'aug'] };
  const CHX = { easy:{ per:4, max:40 }, medium:{ per:6, max:60 }, hard:{ per:8, max:80 } };
  function startChord(tier) {
    const kinds = CHSET[tier], total = 10; let n = 0, correct = 0, cur = null, answered = false;
    root().innerHTML = shell(GAMES[3].title[currentLang] || GAMES[3].title.fr, tier, `
      <div class="flex items-center justify-between text-xs font-extrabold"><span id="ch-n" class="px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800"></span><span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500">${g('correct')} : <span id="ch-score">0</span></span></div>
      <h3 class="text-center font-display text-xl font-extrabold">${g('chordQ')}</h3>
      <div class="text-center"><button onclick="chPlay()" class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold">${g('listenAgain')}</button></div>
      <div class="grid ${kinds.length > 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'} gap-3" id="ch-opts"></div>
      <div id="ch-fb" class="text-center text-sm font-bold h-6"></div>`);
    const midi = m => midiName(m);
    window.chPlay = function () { if (!cur) return; cur.k.s.forEach(s => playNoteName(midi(cur.root + s), 'piano', 1.6, 0)); later(() => cur.k.s.forEach((s, i) => playNoteName(midi(cur.root + s), 'piano', 0.5, i * 0.28)), 1900); };
    function next() {
      if (n >= total) { clearArc(); resultScreen('chord', tier, Math.min(CHX[tier].max, correct * CHX[tier].per), [`${g('correct')} : <strong>${correct} / ${total}</strong>`]); return; }
      n++; answered = false;
      cur = { key:kinds[R(0, kinds.length - 1)], root:R(48, 59) }; cur.k = CH[cur.key];
      document.getElementById('ch-n').textContent = `${g('q')} ${n}/${total}`; document.getElementById('ch-fb').textContent = '';
      document.getElementById('ch-opts').innerHTML = kinds.map(k => `<button onclick="chAnswer('${k}', this)" class="py-3.5 px-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-sm font-extrabold transition">${CH[k].n}</button>`).join('');
      later(window.chPlay, 250);
    }
    window.chAnswer = function (k, btn) {
      if (answered) return; answered = true;
      const fb = document.getElementById('ch-fb');
      if (k === cur.key) { correct++; document.getElementById('ch-score').textContent = correct; btn.classList.add('bg-emerald-500', 'text-slate-950'); fb.textContent = '✓'; fb.className = 'text-center text-sm font-bold h-6 text-emerald-500'; }
      else { btn.classList.add('bg-rose-500', 'text-white', 'shake'); fb.textContent = `✗ ${cur.k.n}`; fb.className = 'text-center text-sm font-bold h-6 text-rose-500'; }
      later(next, 1100);
    };
    next();
  }
})();
