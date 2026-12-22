/* DZ Music — Salle de jeux : Rythme parfait · Mémoire musicale · Lecture de notes · Accord mystère.
   XP : on ne gagne que si on bat son record sur un jeu/niveau (pas de farm infini). */
(function () {
  const GL = {
    fr:{ title:'DZ Arcade', sub:'8 jeux musicaux pour entraîner ton oreille, ton rythme, ta mémoire et ta technique. Chaque record te rapporte des XP.', easy:'Facile', medium:'Moyen', hard:'Difficile', best:'Record', back:'← Tous les jeux', again:'Rejouer', hub:'Tous les jeux',
      tap:'TAPE !', ready:'Prépare-toi…', perfect:'Parfait', good:'Bien', almost:'Limite', miss:'Raté', score:'Score', gained:'XP gagnés', noGain:'Aucun nouvel XP : bats ton record pour en gagner.', rounds:'Manches réussies', correct:'Bonnes réponses', time:'Temps', listen:'🔊 Écouter', listenAgain:'🔊 Réécouter', watch:'Écoute la séquence…', yourTurn:'À toi !', over:'Perdu !', maqamMode:'Mode maqâm (quarts de ton)', round:'Manche', hint:'Tape sur le bouton, la barre espace ou l’écran au rythme des repères.', chordQ:'Quel est cet accord ?', clef:{ treble:'Clé de Sol', bass:'Clé de Fa' }, noteQ:'Quelle est cette note ?', q:'Question' },
    en:{ title:'DZ Arcade', sub:'8 music games to train your ear, rhythm, memory and technique. Every record earns XP.', easy:'Easy', medium:'Medium', hard:'Hard', best:'Best', back:'← All games', again:'Play again', hub:'All games',
      tap:'TAP!', ready:'Get ready…', perfect:'Perfect', good:'Good', almost:'Close', miss:'Miss', score:'Score', gained:'XP earned', noGain:'No new XP: beat your record to earn more.', rounds:'Rounds completed', correct:'Correct answers', time:'Time', listen:'🔊 Listen', listenAgain:'🔊 Listen again', watch:'Listen to the sequence…', yourTurn:'Your turn!', over:'Game over!', maqamMode:'Maqam mode (quarter tones)', round:'Round', hint:'Tap the button, press space or tap the screen on the markers.', chordQ:'What chord is this?', clef:{ treble:'Treble clef', bass:'Bass clef' }, noteQ:'Which note is this?', q:'Question' },
    ar:{ title:'DZ Arcade', sub:'8 ألعاب موسيقية لتدريب الأذن والإيقاع والذاكرة والمهارة.', easy:'سهل', medium:'متوسط', hard:'صعب', best:'الأفضل', back:'→ كل الألعاب', again:'أعد اللعب', hub:'كل الألعاب',
      tap:'اضغط!', ready:'استعد…', perfect:'ممتاز', good:'جيد', almost:'تقريباً', miss:'فاتك', score:'النتيجة', gained:'XP المكتسبة', noGain:'لا نقاط جديدة: حطّم رقمك.', rounds:'الجولات', correct:'إجابات صحيحة', time:'الوقت', listen:'🔊 استمع', listenAgain:'🔊 أعد الاستماع', watch:'استمع للتسلسل…', yourTurn:'دورك!', over:'خسرت!', maqamMode:'وضع المقام (أرباع النغمات)', round:'جولة', hint:'اضغط الزر أو المسافة مع العلامات.', chordQ:'ما هذا الأكورد؟', clef:{ treble:'مفتاح صول', bass:'مفتاح فا' }, noteQ:'ما هذه النوتة؟', q:'سؤال' }
  };
  const g = k => (GL[currentLang] && GL[currentLang][k]) || GL.fr[k];
  const TIERS = ['easy', 'medium', 'hard'];
  const TCLS = { easy:'bg-emerald-500/15 text-emerald-500 border-emerald-500/40', medium:'bg-amber-500/15 text-amber-500 border-amber-500/40', hard:'bg-rose-500/15 text-rose-500 border-rose-500/40' };
  const GAMES = [
    { id:'rhythm', icon:'fa-drum', color:'rose', max:{ easy:40, medium:70, hard:100 }, title:{ fr:'Rythme parfait', en:'Perfect Rhythm', ar:'الإيقاع المثالي' }, desc:{ fr:'Tape en rythme sur les repères : plus tu es précis, plus tu gagnes.', en:'Tap on the markers: the more accurate, the more XP.', ar:'اضغط مع العلامات بدقة.' } },
    { id:'memory', icon:'fa-brain', color:'violet', max:{ easy:50, medium:80, hard:120 }, title:{ fr:'Mémoire musicale', en:'Music Memory', ar:'الذاكرة الموسيقية' }, desc:{ fr:'Reproduis des séquences de notes de plus en plus longues. Le niveau difficile utilise un maqâm aux quarts de ton.', en:'Repeat ever-longer note sequences. Hard mode uses a maqam with quarter tones.', ar:'كرّر تسلسلات نوتات متزايدة الطول.' } },
    { id:'notes', icon:'fa-music', color:'cyan', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Lecture de notes', en:'Note Reading', ar:'قراءة النوتات' }, desc:{ fr:'45 secondes pour nommer un maximum de notes sur la portée (clé de Sol, lignes supplémentaires, clé de Fa).', en:'45 seconds to name as many notes on the staff as you can.', ar:'45 ثانية لتسمية أكبر عدد من النوتات.' } },
    { id:'chord', icon:'fa-ear-listen', color:'amber', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Accord mystère', en:'Mystery Chord', ar:'الأكورد الغامض' }, desc:{ fr:'Écoute un accord et retrouve sa nature : majeur, mineur, septième, diminué…', en:'Listen to a chord and name its type: major, minor, seventh, diminished…', ar:'استمع للأكورد وحدد نوعه.' } },
    { id:'pitch', icon:'fa-wave-square', color:'emerald', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Reconnaître la note', en:'Pitch Detective', ar:'تمييز النغمات' }, desc:{ fr:'Écoute une note et retrouve sa hauteur. Entraîne ton oreille progressivement.', en:'Hear a note and identify its pitch. Train your ear step by step.', ar:'استمع إلى نغمة وحدد اسمها.' } },
    { id:'interval', icon:'fa-arrows-left-right', color:'blue', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Défi des intervalles', en:'Interval Challenge', ar:'تحدي المسافات' }, desc:{ fr:'Compare deux notes et reconnais la distance musicale entre elles.', en:'Compare two notes and identify the musical distance between them.', ar:'استمع إلى نغمتين وحدد المسافة بينهما.' } },
    { id:'instrument', icon:'fa-guitar', color:'fuchsia', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Qui joue ?', en:'Name That Instrument', ar:'ما هذه الآلة؟' }, desc:{ fr:'Reconnais le timbre : piano, guitare, accordéon ou cordes.', en:'Recognize the timbre: piano, guitar, accordion or strings.', ar:'تعرف على صوت الآلة الموسيقية.' } },
    { id:'fretboard', icon:'fa-grip', color:'indigo', max:{ easy:40, medium:60, hard:80 }, title:{ fr:'Maître du manche', en:'Fretboard Master', ar:'خبير لوحة الغيتار' }, desc:{ fr:'Retrouve les notes sur les cordes et les cases de la guitare.', en:'Find notes on guitar strings and frets.', ar:'حدد النوتات على أوتار الغيتار.' } }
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
    const groups = [
      { title:currentLang==='ar'?'التدريب السمعي':currentLang==='en'?'Ear training':'Oreille musicale', sub:currentLang==='ar'?'استمع وتعرّف وافهم':currentLang==='en'?'Listen, recognize and understand':'Écouter, reconnaître et comprendre', ids:['pitch','interval','chord','instrument'], icon:'fa-headphones' },
      { title:currentLang==='ar'?'الإيقاع والذاكرة':currentLang==='en'?'Rhythm & memory':'Rythme & mémoire', sub:currentLang==='ar'?'اضبط النبض وتذكّر الأنماط':currentLang==='en'?'Feel the pulse and remember patterns':'Développer le tempo et la mémoire', ids:['rhythm','memory'], icon:'fa-drum' },
      { title:currentLang==='ar'?'النظرية والآلة':currentLang==='en'?'Theory & instrument':'Théorie & instrument', sub:currentLang==='ar'?'اقرأ النوتة وتعلّم لوحة الغيتار':currentLang==='en'?'Read music and master the fretboard':'Lire la musique et maîtriser le manche', ids:['notes','fretboard'], icon:'fa-guitar' }
    ];
    const card = m => `<article class="arcade-game-card group">
      <div class="arcade-card-top"><span class="arcade-game-icon"><i class="fa-solid ${m.icon}"></i></span><span class="arcade-best">${g('best')} · ${TIERS.map(t=>bestOf(m.id,t)).reduce((a,b)=>Math.max(a,b),0)} XP</span></div>
      <div class="space-y-1"><h3>${escHtml(m.title[currentLang] || m.title.fr)}</h3><p>${escHtml(m.desc[currentLang] || m.desc.fr)}</p></div>
      <div class="arcade-levels">${TIERS.map(t=>`<button onclick="arcadeStart('${m.id}','${t}')" class="arcade-level ${t}"><span>${g(t)}</span><small>${bestOf(m.id,t)}/${m.max[t]} XP</small></button>`).join('')}</div>
    </article>`;
    el.innerHTML = `<div class="arcade-premium space-y-7">
      <header class="arcade-hero"><div class="arcade-hero-glow"></div><div class="relative z-10"><div class="arcade-kicker"><i class="fa-solid fa-sparkles"></i> DZ MUSIC · PLAY & LEARN</div><h2>${g('title')}</h2><p>${g('sub')}</p><div class="arcade-hero-meta"><span><i class="fa-solid fa-gamepad"></i> ${GAMES.length} ${currentLang==='en'?'games':currentLang==='ar'?'ألعاب':'jeux'}</span><span><i class="fa-solid fa-chart-line"></i> ${currentLang==='en'?'3 difficulty levels':currentLang==='ar'?'3 مستويات صعوبة':'3 niveaux de difficulté'}</span></div></div></header>
      ${groups.map(gr=>`<section class="space-y-3"><div class="arcade-section-heading"><span class="arcade-section-icon"><i class="fa-solid ${gr.icon}"></i></span><div><h3>${gr.title}</h3><p>${gr.sub}</p></div></div><div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">${gr.ids.map(id=>card(GAMES.find(m=>m.id===id))).join('')}</div></section>`).join('')}
      <div class="arcade-footnote"><i class="fa-solid fa-lightbulb"></i><span>${currentLang==='en'?'Tip: use headphones for the best ear-training experience.':currentLang==='ar'?'نصيحة: استخدم سماعات الرأس للاستفادة من تمارين الأذن الموسيقية.':'Conseil : utilise un casque pour profiter pleinement des jeux d’oreille musicale.'}</span></div>
    </div>`;
  };
  window.arcadeStart = function (id, tier) {
    clearArc();
    ({ rhythm:startRhythm, memory:startMemory, notes:startNotes, chord:startChord, pitch:startPitch, interval:startInterval, instrument:startInstrument, fretboard:startFretboard })[id](tier);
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

  // ======================= 5. OREILLE ABSOLUE =======================
  const PITCHES = ['Do','Do♯','Ré','Ré♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];
  const PITCH_NOTES = ['C4','C#4','D4','D#4','E4','F4','F#4','G4','G#4','A4','A#4','B4'];
  const PITCH_XP = { easy:4, medium:6, hard:8 };
  function startPitch(tier) {
    const pool = tier==='easy' ? [0,2,4,5,7,9,11] : tier==='medium' ? [0,1,2,4,5,7,9,11] : PITCHES.map((_,i)=>i);
    const total=10; let q=0, correct=0, current=-1, locked=false;
    root().innerHTML=shell(GAMES.find(x=>x.id==='pitch').title[currentLang]||'Oreille absolue',tier,`
      <div class="arcade-play-stat"><span id="pitch-count">Question 1/${total}</span><b>${g('correct')} : <span id="pitch-score">0</span></b></div>
      <div class="arcade-listen-panel"><div class="arcade-note-orbit"><i class="fa-solid fa-wave-square"></i></div><h3>${currentLang==='en'?'Which note did you hear?':currentLang==='ar'?'ما النغمة التي سمعتها؟':'Quelle note as-tu entendue ?'}</h3><p>${currentLang==='en'?'Listen carefully, then choose.':currentLang==='ar'?'استمع جيداً ثم اختر الإجابة.':'Écoute attentivement, puis choisis.'}</p><button class="arcade-primary-btn" onclick="pitchReplay()"><i class="fa-solid fa-volume-high"></i> ${g('listenAgain')}</button></div>
      <div id="pitch-options" class="grid grid-cols-2 sm:grid-cols-4 gap-2"></div><p id="pitch-feedback" class="arcade-feedback" aria-live="polite"></p>`);
    function play(){ if(current>=0) playNoteName(PITCH_NOTES[current],'piano',1.05); }
    window.pitchReplay=play;
    function next(){ if(q>=total){clearArc();resultScreen('pitch',tier,Math.min(GAMES.find(x=>x.id==='pitch').max[tier],correct*PITCH_XP[tier]),[`${g('correct')} : <strong>${correct}/${total}</strong>`]);return;} q++; current=pool[R(0,pool.length-1)]; locked=false; document.getElementById('pitch-count').textContent=`${g('q')} ${q}/${total}`; document.getElementById('pitch-feedback').textContent=''; document.getElementById('pitch-options').innerHTML=pool.map(i=>`<button class="arcade-answer" onclick="pitchAnswer(${i},this)">${PITCHES[i]}</button>`).join(''); later(play,350); }
    window.pitchAnswer=(i,b)=>{if(locked)return;locked=true;const fb=document.getElementById('pitch-feedback');if(i===current){correct++;document.getElementById('pitch-score').textContent=correct;b.classList.add('correct');fb.textContent='✓ '+(currentLang==='en'?'Correct!':currentLang==='ar'?'إجابة صحيحة!':'Bonne réponse !');fb.className='arcade-feedback good';}else{b.classList.add('wrong');fb.textContent=(currentLang==='en'?'The note was ':currentLang==='ar'?'النغمة الصحيحة هي ':'La bonne note était ')+PITCHES[current]+'.';fb.className='arcade-feedback bad';}later(next,850);}; next();
  }

  // ======================= 6. DÉFI DES INTERVALLES =======================
  const INTERVALS=[{n:{fr:'Unisson',en:'Unison',ar:'مسافة موحدة'},s:0},{n:{fr:'Seconde mineure',en:'Minor second',ar:'ثانية صغيرة'},s:1},{n:{fr:'Seconde majeure',en:'Major second',ar:'ثانية كبيرة'},s:2},{n:{fr:'Tierce mineure',en:'Minor third',ar:'ثالثة صغيرة'},s:3},{n:{fr:'Tierce majeure',en:'Major third',ar:'ثالثة كبيرة'},s:4},{n:{fr:'Quarte juste',en:'Perfect fourth',ar:'رابعة تامة'},s:5},{n:{fr:'Quinte juste',en:'Perfect fifth',ar:'خامسة تامة'},s:7},{n:{fr:'Sixte majeure',en:'Major sixth',ar:'سادسة كبيرة'},s:9},{n:{fr:'Octave',en:'Octave',ar:'جواب'},s:12}];
  const localized = value => typeof value === 'string' ? value : (value[currentLang] || value.fr);
  const noteNames = {fr:['Do','Do♯','Ré','Ré♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'],en:['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'],ar:['دو','دو♯','ري','ري♯','مي','فا','فا♯','صول','صول♯','لا','لا♯','سي']};
  function startInterval(tier){const pool=tier==='easy'?[0,2,4,6,8]:tier==='medium'?[0,1,2,3,4,5,6,8]:INTERVALS.map((_,i)=>i);let q=0,correct=0,cur=null,locked=false;const total=10;
    root().innerHTML=shell(GAMES.find(x=>x.id==='interval').title[currentLang]||'Défi des intervalles',tier,`<div class="arcade-play-stat"><span id="int-count"></span><b>${g('correct')} : <span id="int-score">0</span></b></div><div class="arcade-listen-panel"><div class="arcade-note-orbit"><i class="fa-solid fa-arrows-left-right"></i></div><h3>${currentLang==='en'?'What is the interval?':currentLang==='ar'?'ما المسافة الموسيقية؟':'Quel est cet intervalle ?'}</h3><p>${currentLang==='en'?'Listen to the two notes':currentLang==='ar'?'استمع إلى النغمتين':'Écoute les deux notes'}</p><button class="arcade-primary-btn" onclick="intervalReplay()"><i class="fa-solid fa-volume-high"></i> ${g('listenAgain')}</button></div><div id="int-options" class="grid grid-cols-1 sm:grid-cols-2 gap-2"></div><p id="int-feedback" class="arcade-feedback" aria-live="polite"></p>`);
    function play(){if(!cur)return;playNoteName('C4','piano',.8);playNoteName(midiName(60+cur.s),'piano',.8,0.95);}window.intervalReplay=play;
    function next(){if(q>=total){clearArc();resultScreen('interval',tier,Math.min(GAMES.find(x=>x.id==='interval').max[tier],correct*(tier==='easy'?4:tier==='medium'?6:8)),[`${g('correct')} : <strong>${correct}/${total}</strong>`]);return;}q++;cur=INTERVALS[pool[R(0,pool.length-1)]];locked=false;document.getElementById('int-count').textContent=`${g('q')} ${q}/${total}`;document.getElementById('int-feedback').textContent='';let choices=[cur,...pool.filter(i=>INTERVALS[i].s!==cur.s).sort(()=>Math.random()-.5).slice(0,3).map(i=>INTERVALS[i])].sort(()=>Math.random()-.5);document.getElementById('int-options').innerHTML=choices.map(x=>`<button class="arcade-answer" onclick="intervalAnswer(${x.s},this)">${localized(x.n)}</button>`).join('');later(play,350);}
    window.intervalAnswer=(v,b)=>{if(locked)return;locked=true;const ok=v===cur.s,fb=document.getElementById('int-feedback');if(ok){correct++;document.getElementById('int-score').textContent=correct;b.classList.add('correct');fb.textContent='✓ '+(currentLang==='en'?'Correct!':currentLang==='ar'?'إجابة صحيحة!':'Bonne réponse !');fb.className='arcade-feedback good';}else{b.classList.add('wrong');fb.textContent=(currentLang==='en'?'Answer: ':currentLang==='ar'?'الإجابة: ':'Réponse : ')+localized(cur.n);fb.className='arcade-feedback bad';}later(next,900);};next();}

  // ======================= 7. RECONNAÎTRE LE TIMBRE =======================
  function startInstrument(tier){const instruments=[{id:'piano',n:{fr:'Piano',en:'Piano',ar:'بيانو'},icon:'fa-music'},{id:'guitar',n:{fr:'Guitare',en:'Guitar',ar:'غيتار'},icon:'fa-guitar'},{id:'accordion',n:{fr:'Accordéon',en:'Accordion',ar:'أكورديون'},icon:'fa-compact-disc'},{id:'strings',n:{fr:'Cordes',en:'Strings',ar:'آلات وترية'},icon:'fa-music'}];const pool=tier==='easy'?instruments.slice(0,2):instruments;let q=0,correct=0,cur=null,locked=false;const total=10;
    root().innerHTML=shell(GAMES.find(x=>x.id==='instrument').title[currentLang]||'Qui joue ?',tier,`<div class="arcade-play-stat"><span id="ins-count"></span><b>${g('correct')} : <span id="ins-score">0</span></b></div><div class="arcade-listen-panel"><div class="arcade-note-orbit"><i class="fa-solid fa-compact-disc"></i></div><h3>${currentLang==='en'?'Which instrument do you hear?':currentLang==='ar'?'ما الآلة التي تسمعها؟':'Quel instrument entends-tu ?'}</h3><p>${currentLang==='en'?'Listen to the timbre and identify the instrument.':currentLang==='ar'?'استمع إلى لون الصوت وحدد الآلة الموسيقية.':'Écoute le timbre et identifie l’instrument.'}</p><button class="arcade-primary-btn" onclick="instrumentReplay()"><i class="fa-solid fa-volume-high"></i> ${g('listenAgain')}</button></div><div id="ins-options" class="grid grid-cols-2 gap-2"></div><p id="ins-feedback" class="arcade-feedback" aria-live="polite"></p>`);
    function play(){if(cur)playNoteName('A3',cur.id,1.15);}window.instrumentReplay=play;
    function next(){if(q>=total){clearArc();resultScreen('instrument',tier,Math.min(GAMES.find(x=>x.id==='instrument').max[tier],correct*(tier==='easy'?4:tier==='medium'?6:8)),[`${g('correct')} : <strong>${correct}/${total}</strong>`]);return;}q++;cur=pool[R(0,pool.length-1)];locked=false;document.getElementById('ins-count').textContent=`${g('q')} ${q}/${total}`;document.getElementById('ins-feedback').textContent='';document.getElementById('ins-options').innerHTML=pool.map(x=>`<button class="arcade-answer" onclick="instrumentAnswer('${x.id}',this)"><i class="fa-solid ${x.icon}"></i> ${localized(x.n)}</button>`).join('');later(play,350);}
    window.instrumentAnswer=(v,b)=>{if(locked)return;locked=true;const ok=v===cur.id,fb=document.getElementById('ins-feedback');if(ok){correct++;document.getElementById('ins-score').textContent=correct;b.classList.add('correct');fb.textContent='✓ '+(currentLang==='en'?'Correct!':currentLang==='ar'?'إجابة صحيحة!':'Bonne réponse !');fb.className='arcade-feedback good';}else{b.classList.add('wrong');fb.textContent=(currentLang==='en'?'Answer: ':currentLang==='ar'?'الإجابة: ':'Réponse : ')+localized(cur.n);fb.className='arcade-feedback bad';}later(next,900);};next();}

  // ======================= 8. MAÎTRE DU MANCHE =======================
  function startFretboard(tier){const strings=[{name:{fr:'Mi aiguë',en:'High E',ar:'مي الحاد'},midi:64},{name:{fr:'Si',en:'B',ar:'سي'},midi:59},{name:{fr:'Sol',en:'G',ar:'صول'},midi:55},{name:{fr:'Ré',en:'D',ar:'ري'},midi:50},{name:{fr:'La',en:'A',ar:'لا'},midi:45},{name:{fr:'Mi grave',en:'Low E',ar:'مي الغليظ'},midi:40}];const chrom=noteNames[currentLang] || noteNames.fr;const natural=tier==='easy'?[0,2,4,5,7,9,11]:chrom.map((_,i)=>i);let q=0,correct=0,cur=null,locked=false;const total=10;
    root().innerHTML=shell(GAMES.find(x=>x.id==='fretboard').title[currentLang]||'Maître du manche',tier,`<div class="arcade-play-stat"><span id="fb-count"></span><b>${g('correct')} : <span id="fb-score">0</span></b></div><div class="arcade-listen-panel"><div class="arcade-note-orbit"><i class="fa-solid fa-guitar"></i></div><h3 id="fb-question">${currentLang==='en'?'Which note is here?':currentLang==='ar'?'ما النغمة الموجودة هنا؟':'Quelle note se trouve ici ?'}</h3><div class="arcade-fret-position" id="fb-position"></div><p>${currentLang==='en'?'Standard tuning · frets 0–11':currentLang==='ar'?'الضبط القياسي · الخانات 0–11':'Accordage standard · cases 0 à 11'}</p></div><div id="fb-options" class="grid grid-cols-2 sm:grid-cols-4 gap-2"></div><p id="fb-feedback" class="arcade-feedback" aria-live="polite"></p>`);
    function next(){if(q>=total){clearArc();resultScreen('fretboard',tier,Math.min(GAMES.find(x=>x.id==='fretboard').max[tier],correct*(tier==='easy'?4:tier==='medium'?6:8)),[`${g('correct')} : <strong>${correct}/${total}</strong>`]);return;}q++;const str=strings[R(0,strings.length-1)],fret=R(0,11),pc=(str.midi+fret)%12;cur={str,fret,pc};locked=false;document.getElementById('fb-count').textContent=`${g('q')} ${q}/${total}`;document.getElementById('fb-position').innerHTML=`<span>${localized(str.name)}</span><strong>${fret===0?(currentLang==='en'?'Open':currentLang==='ar'?'وتر مفتوح':'À vide'):(currentLang==='en'?'Fret ':currentLang==='ar'?'الخانة ':'Case ')+fret}</strong>`;document.getElementById('fb-feedback').textContent='';const opts=[pc];while(opts.length<4){const x=natural[R(0,natural.length-1)];if(!opts.includes(x))opts.push(x);}opts.sort(()=>Math.random()-.5);document.getElementById('fb-options').innerHTML=opts.map(x=>`<button class="arcade-answer" onclick="fretboardAnswer(${x},this)">${chrom[x]}</button>`).join('');}
    window.fretboardAnswer=(v,b)=>{if(locked)return;locked=true;const ok=v===cur.pc,fb=document.getElementById('fb-feedback');if(ok){correct++;document.getElementById('fb-score').textContent=correct;b.classList.add('correct');fb.textContent='✓ '+(currentLang==='en'?'Correct!':currentLang==='ar'?'إجابة صحيحة!':'Bonne réponse !');fb.className='arcade-feedback good';}else{b.classList.add('wrong');fb.textContent=(currentLang==='en'?'Answer: ':currentLang==='ar'?'الإجابة: ':'Réponse : ')+chrom[cur.pc];fb.className='arcade-feedback bad';}later(next,850);};next();}

})();
