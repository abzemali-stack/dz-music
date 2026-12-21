/* DZ Music — Progression : rangs, série de jours, défi du jour, parcours guidés, tableau de bord d'accueil.
   Tout est calculé à partir de l'activité réelle de l'utilisateur (aucun chiffre inventé). */
(function () {
  const RANKS = [
    { min:0,    icon:'fa-seedling', fr:'Débutant', en:'Beginner', ar:'مبتدئ' },
    { min:200,  icon:'fa-music',    fr:'Apprenti', en:'Apprentice', ar:'متدرّب' },
    { min:500,  icon:'fa-guitar',   fr:'Musicien', en:'Musician', ar:'موسيقي' },
    { min:1000, icon:'fa-star',     fr:'Virtuose', en:'Virtuoso', ar:'بارع' },
    { min:2000, icon:'fa-crown',    fr:'Maître', en:'Master', ar:'أستاذ' },
    { min:4000, icon:'fa-gem',      fr:'Maestro', en:'Maestro', ar:'مايسترو' }
  ];
  const PATHS = [
    { id:'zero', icon:'fa-seedling', color:'emerald', title:{ fr:'De zéro à la partition', en:'From zero to sheet music', ar:'من الصفر إلى قراءة النوتة' }, desc:{ fr:'Notes, portée, gammes, rythme : les bases solides.', en:'Notes, staff, scales, rhythm: solid foundations.', ar:'النوتات والمدرج والسلالم والإيقاع.' },
      courses:['cest-quoi-la-musique','lire-la-portee','solfege-complet','ton-et-demi-ton','alterations-gammes-armures','gammes-mineures','rythme-tempo-mesures','rythme-subdivisions-syncopes'] },
    { id:'instrument', icon:'fa-guitar', color:'amber', title:{ fr:'Instrumentiste', en:'Instrumentalist', ar:'عازف' }, desc:{ fr:'Piano, guitare, accordage, oreille et improvisation.', en:'Piano, guitar, tuning, ear and improvisation.', ar:'بيانو وغيتار وضبط وأذن وارتجال.' },
      courses:['familles-instruments','guide-complet-piano','guide-complet-guitare','accorder-entretenir','oreille-musicale-chant','improvisation-solos'] },
    { id:'harmonie', icon:'fa-layer-group', color:'indigo', title:{ fr:'Harmonie & composition', en:'Harmony & composition', ar:'الهارموني والتأليف' }, desc:{ fr:'Accords, cadences, progressions, modulation.', en:'Chords, cadences, progressions, modulation.', ar:'الأكوردات والكادنس والتحويل.' },
      courses:['harmonie-accords','accords-septieme-extensions','cercle-des-quintes','harmonie-fonctionnelle','progressions-accords-composition','modulation-transposition','reharmonisation-substitutions'] },
    { id:'maqam', icon:'fa-mosque', color:'rose', title:{ fr:'Maqâmât & patrimoine algérien', en:'Maqamat & Algerian heritage', ar:'المقامات والتراث الجزائري' }, desc:{ fr:'Ajnâs, maqâmât, iqâ’ât, chaâbi et andalou.', en:'Ajnas, maqamat, iqa’at, chaabi and Andalusian.', ar:'الأجناس والمقامات والإيقاعات والشعبي والأندلسي.' },
      courses:['intro-maqamat','ajnas-briques','maqam-ajam','maqam-nahawand','maqam-kurd','maqam-rast','maqam-bayati','maqam-hijaz','maqamat-quarts','iqaat-arabes-algeriens','musique-andalouse-dz','chaabi-mandole'] },
    { id:'prod', icon:'fa-sliders', color:'fuchsia', title:{ fr:'Production & métier', en:'Production & career', ar:'الإنتاج والمهنة' }, desc:{ fr:'Son, MAO, mastering, droits et distribution.', en:'Sound, DAW, mastering, rights and distribution.', ar:'الصوت والإنتاج والماستيرينغ والحقوق.' },
      courses:['acoustique-psychoacoustique','mixage-mao-home-studio','synthese-sonore-design-audio','mastering-diffusion','metier-droits-distribution'] }
  ];
  const PU = {
    fr:{ rank:'Rang', toNext:'XP avant', maxRank:'Rang maximum atteint', streak:'Série', days:'jours', best:'Record', today:'Aujourd’hui', active:'Activité du jour validée ✓', inactive:'Fais un cours, un quiz ou un jeu pour valider ta journée', daily:'Défi du jour', dailyDesc:'5 questions, les mêmes pour tout le monde, renouvelées chaque jour.', dailyDone:'Défi du jour terminé ✓', dailyGo:'Relever le défi', dailyRetry:'Rejouer', paths:'Parcours guidés', pathsSub:'Suis un parcours étape par étape : chaque cours validé te rapproche du suivant.', start:'Commencer', cont:'Continuer', done:'Parcours terminé ✓', next:'Prochain cours', locked:'ouvre à', games:'Salle de jeux', gamesDesc:'Rythme, mémoire, lecture de notes, accords : 4 jeux pour t’entraîner en t’amusant.', play:'Jouer', frOnly:'Les nouveaux contenus sont pour l’instant rédigés en français.' },
    en:{ rank:'Rank', toNext:'XP to', maxRank:'Top rank reached', streak:'Streak', days:'days', best:'Best', today:'Today', active:'Today’s activity done ✓', inactive:'Do a lesson, a quiz or a game to keep your streak', daily:'Daily challenge', dailyDesc:'5 questions, the same for everyone, renewed every day.', dailyDone:'Daily challenge done ✓', dailyGo:'Take the challenge', dailyRetry:'Play again', paths:'Guided paths', pathsSub:'Follow a path step by step: each completed lesson unlocks the next.', start:'Start', cont:'Continue', done:'Path completed ✓', next:'Next lesson', locked:'unlocks at', games:'Game room', gamesDesc:'Rhythm, memory, note reading, chords: 4 games to train while having fun.', play:'Play', frOnly:'New content is currently written in French.' },
    ar:{ rank:'الرتبة', toNext:'XP حتى', maxRank:'أعلى رتبة', streak:'التتابع', days:'أيام', best:'الأفضل', today:'اليوم', active:'نشاط اليوم مكتمل ✓', inactive:'أنجز درساً أو مسابقة أو لعبة للحفاظ على تتابعك', daily:'تحدي اليوم', dailyDesc:'5 أسئلة نفسها للجميع وتتجدد يومياً.', dailyDone:'تم تحدي اليوم ✓', dailyGo:'ابدأ التحدي', dailyRetry:'أعد اللعب', paths:'مسارات موجهة', pathsSub:'اتبع مساراً خطوة بخطوة.', start:'ابدأ', cont:'تابع', done:'اكتمل المسار ✓', next:'الدرس التالي', locked:'يُفتح عند', games:'قاعة الألعاب', gamesDesc:'إيقاع وذاكرة وقراءة نوتات وأكوردات: 4 ألعاب.', play:'العب', frOnly:'المحتوى الجديد مكتوب حالياً بالفرنسية.' }
  };
  const pu = k => (PU[currentLang] && PU[currentLang][k]) || PU.fr[k];
  const L = o => o[currentLang] || o.fr;

  // ---------- Rang ----------
  window.dzRank = function (xp) {
    let i = 0; RANKS.forEach((r, k) => { if (xp >= r.min) i = k; });
    const cur = RANKS[i], next = RANKS[i + 1] || null;
    return { cur, next, pct: next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100 };
  };

  // ---------- Série de jours ----------
  window.dzToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dayDiff = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
  window.markActiveDay = function () {
    const st = userState.streak || (userState.streak = { last:'', count:0, best:0 });
    const today = dzToday();
    if (st.last === today) return;
    st.count = (st.last && dayDiff(st.last, today) === 1) ? st.count + 1 : 1;
    st.last = today; st.best = Math.max(st.best || 0, st.count);
    // on nettoie les anciens défis du jour
    const qp = userState.quizProgress || {}, cut = parseInt(today.replace(/-/g, ''), 10) - 8;
    Object.keys(qp).forEach(k => { const m = /^sp-daily-(\d{8})_/.exec(k); if (m && parseInt(m[1], 10) < cut) delete qp[k]; });
    if (typeof showToast === 'function') showToast(`🔥 ${pu('streak')} : ${st.count} ${pu('days')}`);
  };
  const streakAlive = () => { const st = userState.streak; if (!st || !st.last) return 0; const d = dayDiff(st.last, dzToday()); return d <= 1 ? st.count : 0; };

  // ---------- Défi du jour (mêmes questions pour tout le monde) ----------
  const ymd = () => dzToday().replace(/-/g, '');
  const dailyKey = () => `sp-daily-${ymd()}_mixed`;
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  window.dzDailyQuestions = function () {
    const rnd = mulberry(parseInt(ymd(), 10));
    const pick = (tier, n) => {
      const pool = []; QUIZ_THEMES.forEach(th => (th.levels[tier] || []).forEach(raw => pool.push(raw)));
      for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      return pool.slice(0, n).map(raw => quizNormalize(raw, tier));
    };
    return quizShuffle([...pick('easy', 2), ...pick('medium', 2), ...pick('hard', 1)]);
  };
  window.startDailyChallenge = function () { navigateTo('games'); quizStartLevel('sp-daily-' + ymd(), 'mixed'); };

  // ---------- Parcours ----------
  function pathState(p) {
    const done = p.courses.filter(id => userState.completedCourses.includes(id)).length;
    const nextId = p.courses.find(id => !userState.completedCourses.includes(id)) || null;
    return { done, total:p.courses.length, nextId };
  }
  window.openPathCourse = function (id) { navigateTo('academy'); renderAcademyCourses('ALL'); openCourseLesson(id); };

  // ---------- Tableau de bord d'accueil ----------
  window.renderHomeWidgets = function () {
    const box = document.getElementById('home-dashboard');
    if (!box || typeof userState === 'undefined' || typeof ACADEMY_COURSES === 'undefined') return;
    const r = dzRank(userState.xp), st = userState.streak || { count:0, best:0, last:'' };
    const alive = streakAlive(), activeToday = st.last === dzToday();
    const dailyP = qpGet ? qpGet(dailyKey()) : null;
    const rankName = L(r.cur);
    const card = 'rgb-border-card rounded-3xl bg-white dark:bg-slate-900 p-5';
    const pathCards = PATHS.map(p => {
      const s = pathState(p), next = s.nextId && ACADEMY_COURSES.find(c => c.id === s.nextId);
      const pct = Math.round((s.done / s.total) * 100), finished = s.done === s.total;
      const locked = next && next.unlockXp && userState.xp < next.unlockXp;
      return `<div class="studio-card rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-3">
        <div class="flex items-start gap-3"><span class="w-11 h-11 shrink-0 rounded-2xl bg-${p.color}-500/15 border border-${p.color}-500/30 text-${p.color}-500 flex items-center justify-center text-lg"><i class="fa-solid ${p.icon}"></i></span>
          <div><h4 class="font-display font-extrabold text-sm leading-snug">${escHtml(L(p.title))}</h4><p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${escHtml(L(p.desc))}</p></div></div>
        <div><div class="flex justify-between text-[11px] font-bold text-slate-500 mb-1"><span>${s.done} / ${s.total}</span><span>${pct}%</span></div>
          <div class="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr"><div class="h-full bg-gradient-to-r from-emerald-400 to-amber-400" style="width:${pct}%"></div></div></div>
        ${finished ? `<p class="text-xs font-extrabold text-emerald-500">${pu('done')}</p>` : `
          <p class="text-[11px] text-slate-500 dark:text-slate-300">${pu('next')} : <strong>${escHtml(next ? (next.title[currentLang] || next.title.fr) : '')}</strong>${locked ? ` · 🔒 ${pu('locked')} ${next.unlockXp} XP` : ''}</p>
          <button onclick="openPathCourse('${s.nextId}')" class="mt-auto w-full py-2.5 rounded-xl ${locked ? 'bg-slate-200 dark:bg-slate-800 text-slate-500' : 'bg-emerald-600 hover:bg-emerald-500 text-white'} text-xs font-extrabold">${s.done ? pu('cont') : pu('start')}</button>`}
      </div>`;
    }).join('');

    box.innerHTML = `
      <div class="grid md:grid-cols-3 gap-4">
        <div class="${card} flex items-center gap-4">
          <div class="rank-ring w-20 h-20 shrink-0 rounded-full flex items-center justify-center" style="--p:${r.pct}%"><div class="w-[4.3rem] h-[4.3rem] rounded-full bg-white dark:bg-slate-900 flex items-center justify-center text-2xl text-amber-400"><i class="fa-solid ${r.cur.icon}"></i></div></div>
          <div><div class="text-[11px] font-bold text-slate-400 uppercase">${pu('rank')}</div><div class="font-display text-xl font-extrabold">${escHtml(rankName)}</div>
            <div class="text-xs text-slate-500 dark:text-slate-300 mt-0.5">${userState.xp} XP${r.next ? ` · ${r.next.min - userState.xp} ${pu('toNext')} ${escHtml(L(r.next))}` : ` · ${pu('maxRank')}`}</div></div>
        </div>
        <div class="${card} flex items-center gap-4">
          <div class="w-16 h-16 shrink-0 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-3xl">🔥</div>
          <div><div class="text-[11px] font-bold text-slate-400 uppercase">${pu('streak')}</div><div class="font-display text-2xl font-extrabold">${alive} ${pu('days')}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-300">${pu('best')} : ${st.best || 0} · ${activeToday ? pu('active') : pu('inactive')}</div></div>
        </div>
        <div class="${card} bg-gradient-to-br from-amber-500/10 to-emerald-500/10 flex flex-col justify-between gap-3">
          <div><div class="text-[11px] font-bold text-amber-500 uppercase">${pu('daily')}</div><p class="text-xs text-slate-500 dark:text-slate-300 mt-1">${pu('dailyDesc')}</p>
            ${dailyP ? `<p class="text-xs font-extrabold text-emerald-500 mt-1">${pu('dailyDone')} ${dailyP.s}/${dailyP.n}</p>` : ''}</div>
          <button onclick="startDailyChallenge()" class="rgb-glow-btn w-full py-2.5 rounded-xl text-slate-950 text-xs font-extrabold">${dailyP ? pu('dailyRetry') : pu('dailyGo')}</button>
        </div>
      </div>
      <div class="space-y-3">
        <div><h3 class="font-display text-xl font-extrabold">${pu('paths')}</h3><p class="text-xs text-slate-500 dark:text-slate-400">${pu('pathsSub')}</p></div>
        <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">${pathCards}
          <div class="studio-card rounded-3xl bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 border border-slate-200 dark:border-slate-800 p-5 flex flex-col gap-3">
            <div class="flex items-start gap-3"><span class="w-11 h-11 shrink-0 rounded-2xl bg-pink-500/15 border border-pink-500/30 text-pink-500 flex items-center justify-center text-lg"><i class="fa-solid fa-gamepad"></i></span>
              <div><h4 class="font-display font-extrabold text-sm">${pu('games')}</h4><p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${pu('gamesDesc')}</p></div></div>
            <button onclick="navigateTo('arcade')" class="mt-auto w-full py-2.5 rounded-xl bg-pink-500 hover:bg-pink-400 text-slate-950 text-xs font-extrabold">${pu('play')}</button>
          </div>
        </div>
        ${currentLang !== 'fr' ? `<p class="text-[11px] text-slate-400">${pu('frOnly')}</p>` : ''}
      </div>`;
  };
  document.addEventListener('DOMContentLoaded', () => { try { renderHomeWidgets(); } catch (e) { /* ignore */ } });
  try { renderHomeWidgets(); } catch (e) { /* sera rappelé par updateDashboardStats */ }
})();
