    // =========================================================================
    // 0. PARTICULES MUSICALES RGB & ACTIVITÉ LIVE
    // =========================================================================
    (function startAmbientNotes() {
      const layer = document.getElementById('ambient-notes-layer');
      if (!layer) return;
      const glyphs = ['♪', '♫', '𝄞', '♯', '♭', '♩'];
      const colors = ['#10b981', '#06b6d4', '#8b5cf6', '#ec4899', '#f59e0b'];
      setInterval(() => {
        if (document.hidden || layer.children.length > 15) return;
        const el = document.createElement('span');
        el.className = 'floating-note';
        el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        el.style.left = `${Math.random() * 96}%`;
        el.style.fontSize = `${16 + Math.random() * 20}px`;
        el.style.color = colors[Math.floor(Math.random() * colors.length)];
        const dur = 9 + Math.random() * 8;
        el.style.animationDuration = `${dur}s`;
        layer.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
      }, 1400);
    })();

    (function startLiveActivity() {
      const popup = document.getElementById('live-activity-popup');
      const iconEl = document.getElementById('live-popup-icon');
      const textEl = document.getElementById('live-popup-text');
      const countEl = document.getElementById('active-musicians-count');
      const feed = [
        { icon: 'fa-keyboard', text: 'Nouveau solo enregistré sur le Piano Virtuel' },
        { icon: 'fa-mosque', text: 'Exploration active du Maqâm Hijaz' },
        { icon: 'fa-trophy', text: 'Un musicien a réussi 10/10 au Quiz Pro' },
        { icon: 'fa-guitar', text: 'Accord Am7 joué sur la Guitare Acoustique' },
        { icon: 'fa-music', text: 'Partition exportée en Noir & Blanc (.png)' },
        { icon: 'fa-graduation-cap', text: 'Cours "Le Mandole Chaâbi" validé (+50 XP)' }
      ];
      let i = 0;
      setInterval(() => {
        if (countEl) {
          const cur = parseInt(countEl.textContent, 10) || 24;
          const next = Math.max(12, Math.min(48, cur + (Math.random() > 0.5 ? 1 : -1)));
          countEl.textContent = next;
        }
      }, 5500);

      setInterval(() => {
        if (document.hidden || !popup || !textEl || !iconEl) return;
        const gate = document.getElementById('login-gate');
        if (gate && !gate.classList.contains('hidden')) return;
        const item = feed[i % feed.length];
        i++;
        iconEl.className = `fa-solid ${item.icon}`;
        textEl.textContent = item.text;
        popup.classList.remove('hidden', 'live-popup-out');
        popup.classList.add('live-popup-in');
        setTimeout(() => {
          popup.classList.remove('live-popup-in');
          popup.classList.add('live-popup-out');
          setTimeout(() => popup.classList.add('hidden'), 360);
        }, 4200);
      }, 9500);
    })();

    // =========================================================================
    // 1. UTILITAIRES & I18N (FR / EN / AR)
    // =========================================================================
    let currentLang = lsGet('dz_music_lang') || 'fr';
    window.currentLang = currentLang;

    const I18N = {
      fr: {
        nav: { home: 'Accueil', instruments: 'Piano & Instruments', academy: 'Académie', theory: 'Théorie & Portée', maqamat: 'Maqâmât DZ', songs: 'Chansons & Culture', games: 'Quiz (1000)', community: 'Communauté' },
        login: 'Connexion', logout: 'Se déconnecter', coursesDone: 'Cours terminés',
        homeBadge: "L'Écosystème Musical Pro • Algérie & International",
        homeTitle: 'Apprenez, Jouez et Composez la <span class="rgb-text">Musique</span> sans Limites',
        homeDesc: 'De la théorie musicale universelle au patrimoine algérien (Chaâbi, Raï, Kabyle, Andalou) : <strong>plus de 30 cours illustrés</strong>, <strong>1 000 questions de quiz</strong>, <strong>Piano Virtuel 2 octaves</strong>, <strong>Guitare (72 accords)</strong> et <strong>Éditeur de Portée (100 symboles + Toutes Mesures + Export N&B)</strong>.',
        ctaPiano: 'Ouvrir le Piano Virtuel', ctaGuitar: 'Guitare (72 Accords)', ctaAcademy: "Explorer l'Académie (28)",
        progTitle: 'Votre Progression', freeBadge: 'Accès Libre 100%',
        statCourses: 'Cours finis', statXp: 'Points XP', statChords: 'Quiz Qs',
        acadProg: 'Progression Académie', ctaQuiz: 'Lancer un Quiz (1000 questions)',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. Piano Virtuel Pro', d: '2 octaves (Do4→Si5), Grand Piano, Electric, Strings, Accordion, Sustain & Quarts de ton.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. Guitare Acoustique', d: 'Dictionnaire de 72 accords avec manche en palissandre interactif et strumming.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. Académie musicale', d: 'plus de 30 cours illustrés (International & DZ) en FR/EN/AR avec photos uniques et sans audio.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. Portée (100) & Export N&B', d: 'Toutes les notes, tous les silences exacts, toutes mesures & export PNG N&B.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. Laboratoire Maqâmât', d: 'Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd jouables avec quarts de ton.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. Chansons & Culture DZ', d: 'Publiez et partagez vos chansons, grilles d’accords et fiches d’artistes.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. Quiz Pro (1 000 Questions)', d: 'Banque générée de 1 000 questions uniques chronométrées (FR / EN / AR).' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. Communauté DZ', d: 'Échangez, posez vos questions et partagez vos progressions entre musiciens.' }
        ],
        instTitle: 'Ateliers Instruments Interactifs', instDesc: 'Synthèse sonore Web Audio API en direct et dictionnaire complet de 72 accords.',
        tabPiano: 'Piano', tabGuitar: 'Guitare (72 Accords)',
        acadTitle: 'Académie musicale — Parcours progressifs & formations professionnelles', acadDesc: 'Formations complètes (International & Spécial DZ) avec 28 photos uniques, chapitres détaillés en FR/EN/AR et validation XP.',
        filterAll: 'Tous les cours', filterBase: 'Leçons de base', filterAdvanced: 'Intermédiaire & avancé', filterPro: 'Professionnel', filterDz: 'Spécial DZ', filterInt: 'International',
        openLesson: 'Ouvrir le cours', validateXp: 'Valider (+50 XP)', validatedBadge: 'Cours validé ✓', closeBtn: 'Fermer',
        maqamTitle: 'Laboratoire des Maqâmât Algériens & Orientaux', maqamDesc: 'Explorez les modes fondamentaux, leurs quarts de ton et écoutez chaque gamme.',
        footer: 'DZ Music Pro — Plateforme Musicale Complète • Discover • Learn • Play • Share',
        pianoSub: 'Clavier Virtuel 2 Octaves • Grand Piano, Strings & Accordion', pianoHeading: 'Piano Virtuel Interactif',
        lcdNoteFreq: 'Écran Note & Fréquence', quarterToneLbl: 'Quart de ton (-50 cents)',
        pcKeysHint: 'Clavier PC : <strong class="text-white">A W S E D F T G Y H U J K O L P M</strong> • Glissando actif',
        twoOctaves: '2 Octaves (Do4 → Si5)', dict72Piano: 'Dictionnaire des 72 Accords',
        dict72PianoDesc: 'Illuminez et écoutez n’importe quel accord directement sur le clavier.',
        playChordBtn: "Jouer l'accord", arpeggioBtn: 'Arpège',
        allRoots: 'Toutes (12)', allTypes: 'Tous types', resetBtn: 'Réinitialiser',
        searchChordPh: 'Rechercher un accord (ex: Am, G7, Cmaj7)...', dict72Title: 'Dictionnaire (72 Accords)',
        strumBtn: 'Gratter', modeChord: 'Mode Accord', modeNotes: 'Notes Manche',
        fretboardSub: 'Sillet à droite • Grave (E2) en haut • Aigu (E4) en bas',
        fretboardTitle: 'Manche de Guitare Acoustique', openStr: 'Vide',
        theoryRhythmBadge: 'Rythme & Durées • Les Temps', theoryRhythmTitle: 'Comprendre les Temps & Figures de Notes',
        theoryRhythmDesc: 'Cliquez sur une carte pour écouter sa durée exacte par rapport au métronome :',
        theoryRestsBadge: 'Les Silences • Durées de Silence', theoryRestsTitle: 'À chaque figure de note correspond un silence',
        theoryWriteBadge: 'Leçon 1 • Écriture Musicale', theoryWriteTitle: "Comment les Notes s'Écrivent sur la Portée",
        theoryWriteDesc: 'La portée compte <strong>5 lignes</strong> et <strong>4 interlignes</strong> (de bas en haut). La <strong>Clé de Sol (𝄞)</strong> fixe <strong>Sol4</strong> sur la 2ᵉ ligne.',
        gameReadBadge: 'Jeu Interactif • Solfège', gameReadTitle: 'Lire la Note ou le Silence sur la Portée',
        gameReadDesc: 'Observez le symbole affiché et cliquez sur son nom :', changeBtn: 'Changer ↻',
        staffWriteTitle: 'Écrire & Lire une Portée Complète', staffWriteDesc: 'Ajoutez notes, silences et altérations (jusqu’à <strong>100 symboles</strong>), toutes signatures supportées, export <strong>Noir & Blanc</strong>.',
        readStaffBtn: 'Lire la portée', undoBtn: '⌫ Annuler', clearAllBtn: 'Tout effacer', durationLbl: 'Durée :',
        addNoteLbl: 'Ajouter une Note :', addRestLbl: 'Ajouter un Silence :', accLbl: 'Altération :',
        exportTitlePh: 'Titre de la partition...', exportBwBtn: 'Exporter N&B (.png)',
        metroSub: 'Outil Rythmique Temps Réel', metroTitle: 'Métronome DZ Studio', metroStart: 'Démarrer', metroStop: 'Arrêter',
        listenScalePiano: 'Écouter la gamme sur le Piano',
        songsAddBadge: 'Contribution Communautaire', songsAddTitle: 'Ajouter une Chanson & ses Accords',
        songsPubBtn: 'Publier la chanson', songsListTitle: 'Chansons publiées',
        songsEmpty: 'Aucune chanson publiée pour le moment. Ajoutez la première !',
        searchSongPh: 'Rechercher par titre...', listenChordsBtn: 'Écouter les accords',
        cultureAddTitle: 'Ajouter une Fiche Culture & Artiste', culturePubBtn: 'Publier la fiche',
        cultureListTitle: 'Fiches Culturelles', cultureEmpty: 'Aucune fiche culturelle publiée.',
        quizBadge: 'Quiz classés par difficulté', quizTitle: 'Défi Quiz DZ Music Pro',
        quizDesc: 'Choisissez une difficulté : chaque série contient uniquement des questions de ce niveau, dans plusieurs domaines musicaux.',
        quizStartBtn: 'Commencer le Quiz (10 / 1 000)', quizDoneBadge: 'Session Terminée',
        quizFinalScore: 'Score Final', quizReplayBtn: 'Rejouer (10 nouvelles questions)',
        quizNextBtn: 'Question suivante →', quizFinishBtn: 'Voir mon score final →',
        commTitle: 'Communauté des Musiciens DZ', commPlaceholder: "Partagez une question théorique, une grille d'accords ou une annonce...",
        commPubBtn: 'Publier', commEmpty: 'Aucun message pour le moment. Soyez le premier à publier !'
      },
      en: {
        nav: { home: 'Home', instruments: 'Piano & Instruments', academy: 'Academy', theory: 'Theory & Staff', maqamat: 'Maqâmât DZ', songs: 'Songs & Culture', games: 'Quiz (1000)', community: 'Community' },
        login: 'Sign In', logout: 'Sign Out', coursesDone: 'Completed lessons',
        homeBadge: 'Pro Musical Ecosystem • Algeria & International',
        homeTitle: 'Learn, Play and Compose <span class="rgb-text">Music</span> Without Limits',
        homeDesc: 'From universal theory to Algerian heritage (Chaâbi, Raï, Kabyle, Andalusian): <strong>30+ illustrated courses</strong>, <strong>1,000 quiz questions</strong>, <strong>2-Octave Virtual Piano</strong>, <strong>Guitar (72 chords)</strong> & <strong>Full Staff Editor (100 symbols + All Time Signatures + B&W Export)</strong>.',
        ctaPiano: 'Open Virtual Piano', ctaGuitar: 'Guitar (72 Chords)', ctaAcademy: 'Explore Academy (28)',
        progTitle: 'Your Progress', freeBadge: '100% Free Access',
        statCourses: 'Courses Done', statXp: 'XP Points', statChords: 'Quiz Qs',
        acadProg: 'Academy Progress', ctaQuiz: 'Start Quiz (1,000 questions)',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. Virtual Piano Pro', d: '2 octaves (C4→B5), Grand Piano, Electric, Strings, Accordion, Sustain & Quarter tones.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. Acoustic Guitar', d: '72-chord dictionary with interactive rosewood fretboard and strumming.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. Music Academy', d: '28 illustrated lessons (International & DZ) in FR/EN/AR with unique photos, no audio.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. Staff (100) & B&W Export', d: 'All notes, exact rests, all time signatures & printable PNG download.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. Maqâmât Lab', d: 'Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd playable with quarter tones.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. Songs & DZ Culture', d: 'Publish and share songs, chord charts and artist biographies.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. Pro Quiz (1,000 Questions)', d: '1,000 unique timed questions generated in FR / EN / AR.' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. DZ Community', d: 'Discuss, ask questions and share progressions with musicians.' }
        ],
        instTitle: 'Interactive Instrument Studios', instDesc: 'Live Web Audio API synthesis and complete 72-chord dictionary.',
        tabPiano: 'Piano', tabGuitar: 'Guitar (72 Chords)',
        acadTitle: 'Music Academy — 28 Illustrated Deep Courses', acadDesc: 'Complete lessons (International & DZ Special) with 28 unique photos, detailed FR/EN/AR chapters and XP rewards.',
        filterAll: 'All courses', filterBase: 'Foundations', filterAdvanced: 'Intermediate & advanced', filterPro: 'Professional', filterDz: 'Algerian music', filterInt: 'International',
        openLesson: 'Open Lesson', validateXp: 'Complete (+50 XP)', validatedBadge: 'Completed ✓', closeBtn: 'Close',
        maqamTitle: 'Algerian & Oriental Maqâmât Lab', maqamDesc: 'Explore fundamental modes, quarter tones and listen to every scale.',
        footer: 'DZ Music Pro — Complete Musical Platform • Discover • Learn • Play • Share',
        pianoSub: '2-Octave Virtual Keyboard • Grand Piano, Strings & Accordion', pianoHeading: 'Interactive Virtual Piano',
        lcdNoteFreq: 'Note & Frequency Display', quarterToneLbl: 'Quarter Tone (-50 cents)',
        pcKeysHint: 'PC Keys: <strong class="text-white">A W S E D F T G Y H U J K O L P M</strong> • Glissando on',
        twoOctaves: '2 Octaves (C4 → B5)', dict72Piano: '72-Chord Dictionary',
        dict72PianoDesc: 'Highlight and listen to any chord directly on the keyboard.',
        playChordBtn: 'Play Chord', arpeggioBtn: 'Arpeggio',
        allRoots: 'All (12)', allTypes: 'All types', resetBtn: 'Reset',
        searchChordPh: 'Search a chord (e.g. Am, G7, Cmaj7)...', dict72Title: 'Dictionary (72 Chords)',
        strumBtn: 'Strum', modeChord: 'Chord Mode', modeNotes: 'Fretboard Notes',
        fretboardSub: 'Nut on right • Low (E2) top • High (E4) bottom',
        fretboardTitle: 'Acoustic Guitar Fretboard', openStr: 'Open',
        theoryRhythmBadge: 'Rhythm & Durations • Beats', theoryRhythmTitle: 'Understanding Beats & Note Figures',
        theoryRhythmDesc: 'Click a card to hear its exact duration relative to the metronome:',
        theoryRestsBadge: 'Rests • Silence Durations', theoryRestsTitle: 'Each Note Has an Equivalent Rest',
        theoryWriteBadge: 'Lesson 1 • Musical Notation', theoryWriteTitle: 'How Notes Are Written on the Staff',
        theoryWriteDesc: 'The staff has <strong>5 lines</strong> and <strong>4 spaces</strong> (bottom to top). The <strong>Treble Clef (𝄞)</strong> places <strong>G4</strong> on the 2nd line.',
        gameReadBadge: 'Interactive Game • Sight Reading', gameReadTitle: 'Read the Note or Rest on the Staff',
        gameReadDesc: 'Look at the displayed symbol and click its name:', changeBtn: 'Next ↻',
        staffWriteTitle: 'Write & Play a Complete Staff', staffWriteDesc: 'Add notes, rests and accidentals (up to <strong>100 symbols</strong>), all time signatures supported, export as a <strong>Black & White</strong> photo.',
        readStaffBtn: 'Play Staff', undoBtn: '⌫ Undo', clearAllBtn: 'Clear All', durationLbl: 'Duration:',
        addNoteLbl: 'Add a Note:', addRestLbl: 'Add a Rest:', accLbl: 'Accidental:',
        exportTitlePh: 'Score title...', exportBwBtn: 'Export B&W (.png)',
        metroSub: 'Real-Time Rhythm Tool', metroTitle: 'DZ Studio Metronome', metroStart: 'Start', metroStop: 'Stop',
        listenScalePiano: 'Play Scale on Piano',
        songsAddBadge: 'Community Contribution', songsAddTitle: 'Add a Song & Its Chords',
        songsPubBtn: 'Publish Song', songsListTitle: 'Published Songs',
        songsEmpty: 'No songs published yet. Add the first one!',
        searchSongPh: 'Search by title...', listenChordsBtn: 'Listen to Chords',
        cultureAddTitle: 'Add a Culture & Artist Entry', culturePubBtn: 'Publish Entry',
        cultureListTitle: 'Cultural Entries', cultureEmpty: 'No culture entries yet.',
        quizBadge: 'Quizzes by difficulty', quizTitle: 'DZ Music Pro Quiz Challenge',
        quizDesc: 'Choose a difficulty. Each quiz contains questions from that level only, across different music topics.',
        quizStartBtn: 'Start Quiz (10 / 1,000)', quizDoneBadge: 'Session Completed',
        quizFinalScore: 'Final Score', quizReplayBtn: 'Play Again (10 new questions)',
        quizNextBtn: 'Next Question →', quizFinishBtn: 'See Final Score →',
        commTitle: 'DZ Musicians Community', commPlaceholder: 'Share a theory question, chord progression, or announcement...',
        commPubBtn: 'Post', commEmpty: 'No messages yet. Be the first to post!'
      },
      ar: {
        nav: { home: 'الرئيسية', instruments: 'البيانو والآلات', academy: 'الأكاديمية', theory: 'الصولفيج والمدرج', maqamat: 'المقامات الجزائرية', songs: 'الأغاني والثقافة', games: 'المسابقة (1000)', community: 'المجتمع' },
        login: 'تسجيل الدخول', logout: 'تسجيل الخروج', coursesDone: 'الدروس المكتملة',
        homeBadge: 'المنظومة الموسيقية الاحترافية • الجزائر والعالم',
        homeTitle: 'تعلّم، اعزف وألّف <span class="rgb-text">الموسيقى</span> بلا حدود',
        homeDesc: 'من نظريات الموسيقى العالمية إلى التراث الجزائري (الشعبي، الراي، القبائلي، الأندلسي): <strong>أكثر من 30 درساً مصوراً</strong>، <strong>1000 سؤال مسابقة</strong>، <strong>بيانو افتراضي</strong>، <strong>غيتار (72 كورد)</strong> و<strong>محرر مدرج كامل (100 رمز + كل الموازين + تصدير أبيض وأسود)</strong>.',
        ctaPiano: 'افتح البيانو الافتراضي', ctaGuitar: 'الغيتار (72 كورد)', ctaAcademy: 'استكشف الأكاديمية (28)',
        progTitle: 'تقدّمك التعليمي', freeBadge: 'وصول مجاني 100%',
        statCourses: 'دروس مكتملة', statXp: 'نقاط XP', statChords: 'سؤال',
        acadProg: 'تقدم الأكاديمية', ctaQuiz: 'ابدأ المسابقة (1000 سؤال)',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. البيانو الافتراضي', d: 'أوكتافين، أصوات متعددة، Sustain وربع التون.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. الغيتار الأكوستيك', d: 'قاموس شامل يضم 72 كورد مع مخططات تفاعلية على الزند.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. الأكاديمية الموسيقية', d: 'أكثر من 30 درساً مصوراً ومعمقاً بـ 3 لغات وبدون أزرار صوتية.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. المدرج (100) وتصدير صورة', d: 'جميع النوتات وعلامات الصمت الدقيقة وكل الموازين مع تحميل PNG.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. مختبر المقامات', d: 'راست، بياتي، حجاز، نهاوند، سيكاه وكرد.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. الأغاني والثقافة', d: 'أضف وشارك أغانيك مع الكوردات والبطاقات الثقافية.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. المسابقة (1000 سؤال)', d: 'بنك يضم 1000 سؤال موسيقي متنوع بمؤقت.' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. مجتمع الموسيقيين', d: 'شارك عزفك واطرح أسئلتك وتواصل مع الموسيقيين.' }
        ],
        instTitle: 'ورشات الآلات الموسيقية التفاعلية', instDesc: 'اعزف مباشرة بصوت واقعي مع قاموس شامل يضم 72 كورد.',
        tabPiano: 'البيانو', tabGuitar: 'الغيتار (72 كورد)',
        acadTitle: 'الأكاديمية — أكثر من 30 درساً مصوراً ومعمقاً', acadDesc: 'دروس مفصلة وشاملة (عالمية وخاصة بالجزائر) مع 28 صورة فريدة وفصول كاملة بالفرنسية والإنجليزية والعربية.',
        filterAll: 'كل الدروس', filterBase: 'الدروس الأساسية', filterAdvanced: 'متوسط ومتقدم', filterPro: 'احترافي', filterDz: 'الموسيقى الجزائرية', filterInt: 'عالمي',
        openLesson: 'افتح الدرس', validateXp: 'إتمام (+50 XP)', validatedBadge: 'مكتمل ✓', closeBtn: 'إغلاق',
        maqamTitle: 'مختبر المقامات الجزائرية والشرقية', maqamDesc: 'استكشف المقامات الأساسية وأرباع التون واستمع لكل مقام.',
        footer: 'DZ Music Pro — المنصة الموسيقية المتكاملة • اكتشف • تعلّم • اعزف • شارك',
        pianoSub: 'لوحة مفاتيح أوكتافين • Grand Piano, Strings & Accordion', pianoHeading: 'البيانو الافتراضي التفاعلي',
        lcdNoteFreq: 'شاشة النوتة والتردد', quarterToneLbl: 'ربع التون (-50 سنت)',
        pcKeysHint: 'لوحة المفاتيح: <strong class="text-white">A W S E D F T G Y H U J K O L P M</strong>',
        twoOctaves: 'أوكتافين (Do4 → Si5)', dict72Piano: 'قاموس 72 كورد على البيانو',
        dict72PianoDesc: 'أضئ واستمع إلى أي كورد مباشرة على مفاتيح البيانو.',
        playChordBtn: 'عزف الكورد', arpeggioBtn: 'أربيج',
        allRoots: 'الكل (12)', allTypes: 'كل الأنواع', resetBtn: 'إعادة ضبط',
        searchChordPh: 'ابحث عن كورد (مثال: Am, G7, Cmaj7)...', dict72Title: 'القاموس (72 كورد)',
        strumBtn: 'عزف', modeChord: 'وضع الكورد', modeNotes: 'نوتات الزند',
        fretboardSub: 'الأنف على اليمين • الغليظ (E2) في الأعلى',
        fretboardTitle: 'زند الغيتار الأكوستيك', openStr: 'مطلق',
        theoryRhythmBadge: 'الإيقاع والمدد الزمنية • الأزمنة', theoryRhythmTitle: 'فهم الأزمنة وأشكال النوتات',
        theoryRhythmDesc: 'اضغط على البطاقة لسماع مدتها الدقيقة مقارنة بالميترونوم:',
        theoryRestsBadge: 'علامات الصمت • القيم الزمنية', theoryRestsTitle: 'لكل شكل نوتة علامة صمت مكافئة له',
        theoryWriteBadge: 'الدرس 1 • الكتابة الموسيقية', theoryWriteTitle: 'كيف تُكتب النوتات على المدرج',
        theoryWriteDesc: 'يتكون المدرج من <strong>5 أسطر</strong> و<strong>4 فسحات</strong>. يحدد <strong>مفتاح صول (𝄞)</strong> نوتة <strong>Sol4</strong> على السطر الثاني.',
        gameReadBadge: 'لعبة تفاعلية • قراءة النوتات', gameReadTitle: 'اقرأ النوتة أو علامة الصمت',
        gameReadDesc: 'لاحظ الرمز المعروض واضغط على اسمه الصحيح:', changeBtn: 'تغيير ↻',
        staffWriteTitle: 'اكتب واقرأ المدرج الكامل', staffWriteDesc: 'أضف النوتات وعلامات الصمت والتحويلات (حتى <strong>100 رمز</strong>) بكل الموازين أو احفظها كصورة <strong>أبيض وأسود</strong>.',
        readStaffBtn: 'قراءة المدرج', undoBtn: '⌫ تراجع', clearAllBtn: 'مسح الكل', durationLbl: 'المدة:',
        addNoteLbl: 'أضف نوتة:', addRestLbl: 'أضف علامة صمت:', accLbl: 'علامة تحويل:',
        exportTitlePh: 'عنوان المقطوعة...', exportBwBtn: 'حفظ أبيض وأسود (.png)',
        metroSub: 'أداة ضبط الإيقاع المباشر', metroTitle: 'ميترونوم DZ Studio', metroStart: 'تشغيل', metroStop: 'إيقاف',
        listenScalePiano: 'استمع للمقام على البيانو',
        songsAddBadge: 'مساهمة الأعضاء', songsAddTitle: 'أضف أغنية مع الكوردات',
        songsPubBtn: 'نشر الأغنية', songsListTitle: 'الأغاني المنشورة',
        songsEmpty: 'لا توجد أغاني منشورة حالياً. أضف أول أغنية!',
        searchSongPh: 'ابحث بالعنوان...', listenChordsBtn: 'استمع للكوردات',
        cultureAddTitle: 'أضف بطاقة ثقافية أو فنان', culturePubBtn: 'نشر البطاقة',
        cultureListTitle: 'البطاقات الثقافية', cultureEmpty: 'لا توجد بطاقات ثقافية حالياً.',
        quizBadge: 'اختبارات حسب المستوى', quizTitle: 'تحدي مسابقة DZ Music Pro',
        quizDesc: 'اختر مستوى الصعوبة؛ كل اختبار يحتوي على أسئلة من ذلك المستوى فقط وفي مجالات موسيقية متنوعة.',
        quizStartBtn: 'ابدأ المسابقة (10 / 1000)', quizDoneBadge: 'انتهت الجولة',
        quizFinalScore: 'النتيجة النهائية', quizReplayBtn: 'العب مجدداً (10 أسئلة جديدة)',
        quizNextBtn: 'السؤال التالي ←', quizFinishBtn: 'عرض النتيجة النهائية ←',
        commTitle: 'مجتمع موسيقيي DZ', commPlaceholder: 'شارك سؤالاً أو كوردات أغنية أو إعلاناً...',
        commPubBtn: 'نشر', commEmpty: 'لا توجد رسائل بعد. كن أول من ينشر!'
      }
    };

    function t(key) { return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key; }
    function escHtml(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      if (!box) return;
      box.textContent = msg;
      box.classList.remove('hidden');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => box.classList.add('hidden'), 3200);
    }

    // =========================================================================
    // 2. ÉTAT UTILISATEUR & FIREBASE BRIDGE
    // =========================================================================
    let userState = { name: null, completedCourses: [], xp: 120 };
    let userSongsList = [];
    let legacySongs = [];
    let userCultureList = [];
    let communityPosts = [];
    let currentSection = 'home';
    window.currentSection = currentSection;
    let currentAcademyFilter = 'ALL';
    let activeCourseId = null;

    function saveUserState() { if (window.dzSaveCloud) window.dzSaveCloud(); }
    function updateDashboardStats() {
      const cEl = document.getElementById('stat-courses');
      const sEl = document.getElementById('stat-score');
      const pctEl = document.getElementById('stat-pct');
      const barEl = document.getElementById('stat-pct-bar');
      const authLbl = document.getElementById('auth-header-label');
      const done = userState.completedCourses.length;
      const pct = Math.min(100, Math.round((done / ACADEMY_COURSES.length) * 100));
      if (cEl) cEl.textContent = done;
      if (sEl) sEl.textContent = userState.xp;
      if (pctEl) pctEl.textContent = pct + '%';
      if (barEl) barEl.style.width = pct + '%';
      if (authLbl) authLbl.textContent = userState.name ? userState.name.split(' ')[0] : t('login');
      saveUserState();
    }

    function openAuthModal() {
      if (!window.dzUid) return;
      const u = window.dzUser || {};
      document.getElementById('acct-name').textContent = u.name || '';
      document.getElementById('acct-email').textContent = u.name ? '@' + u.name : '';
      document.getElementById('acct-courses').textContent = userState.completedCourses.length;
      document.getElementById('acct-courses-lbl').textContent = t('coursesDone');
      document.getElementById('acct-xp').textContent = userState.xp;
      document.getElementById('acct-logout').textContent = t('logout');
      const img = document.getElementById('acct-photo');
      if (u.photo) { img.src = u.photo; img.classList.remove('hidden'); } else { img.classList.add('hidden'); }
      document.getElementById('auth-modal')?.classList.remove('hidden');
    }
    function closeAuthModal() { document.getElementById('auth-modal')?.classList.add('hidden'); }
    window.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuthModal(); });
    document.getElementById('auth-modal')?.addEventListener('click', e => { if (e.target.id === 'auth-modal') closeAuthModal(); });

    window.dzGetData = () => ({ name: userState.name, completedCourses: userState.completedCourses, xp: userState.xp, songs: legacySongs, culture: userCultureList });
    window.dzApplyData = (d, user) => {
      userState.name = d.name;
      userState.completedCourses = Array.isArray(d.completedCourses) ? d.completedCourses : [];
      userState.xp = typeof d.xp === 'number' ? d.xp : 120;
      legacySongs = Array.isArray(d.songs) ? d.songs : [];
      userSongsList = legacySongs.slice();
      userCultureList = Array.isArray(d.culture) ? d.culture : [];
      window.dzUid = user.uid;
      window.dzUser = { name: d.name, email: user.email || '', photo: user.photoURL || '' };
      updateDashboardStats();
      setAppLanguage(currentLang);
    };
    window.dzSetPosts = list => { communityPosts = list; if (currentSection === 'community') renderCommunity(); };
    window.dzSetSongs = list => { userSongsList = list.concat(legacySongs.filter(o => !list.some(n => n.title === o.title && n.chords === o.chords))); if (currentSection === 'songs') refreshSongsResults(); };
    const _n = (id, beats = 1, acc = '') => {
      const map = {
        C4:{name:'Do4',y:120,ledger:true}, D4:{name:'Ré4',y:110}, E4:{name:'Mi4',y:100},
        F4:{name:'Fa4',y:90}, G4:{name:'Sol4',y:80}, A4:{name:'La4',y:70},
        B4:{name:'Si4',y:60}, C5:{name:'Do5',y:50}, D5:{name:'Ré5',y:40},
        E5:{name:'Mi5',y:30}, F5:{name:'Fa5',y:20}, G5:{name:'Sol5',y:10}
      };
      return { id, ...map[id], beats, acc, isRest: false };
    };
    const _r = (id, beats, shortName, sym) => ({ id, name: shortName, shortName, beats, sym, isRest: true });

    const FEATURED_SCORES = [
      {
        title: 'Au clair de la lune',
        author: 'DZ Music',
        bpm: 100,
        signature: '4/4',
        featured: true,
        notes: [
          _n('C4',1), _n('C4',1), _n('C4',1), _n('D4',1),
          _n('E4',2), _n('D4',2),
          _n('C4',1), _n('E4',1), _n('D4',1), _n('D4',1),
          _n('C4',4)
        ]
      },
      {
        title: 'Frère Jacques',
        author: 'DZ Music',
        bpm: 112,
        signature: '4/4',
        featured: true,
        notes: [
          _n('C4',1), _n('D4',1), _n('E4',1), _n('C4',1),
          _n('C4',1), _n('D4',1), _n('E4',1), _n('C4',1),
          _n('E4',1), _n('F4',1), _n('G4',2),
          _n('E4',1), _n('F4',1), _n('G4',2)
        ]
      },
      {
        title: 'Hymne à la joie (Beethoven)',
        author: 'DZ Music',
        bpm: 116,
        signature: '4/4',
        featured: true,
        notes: [
          _n('E4',1), _n('E4',1), _n('F4',1), _n('G4',1),
          _n('G4',1), _n('F4',1), _n('E4',1), _n('D4',1),
          _n('C4',1), _n('C4',1), _n('D4',1), _n('E4',1),
          _n('E4',2), _n('D4',2)
        ]
      },
      {
        title: 'Joyeux Anniversaire',
        author: 'DZ Music',
        bpm: 108,
        signature: '3/4',
        featured: true,
        notes: [
          _n('C4',0.5), _n('C4',0.5), _n('D4',1), _n('C4',1),
          _n('F4',1), _n('E4',2),
          _n('C4',0.5), _n('C4',0.5), _n('D4',1), _n('C4',1),
          _n('G4',1), _n('F4',2)
        ]
      },
      {
        title: 'Bella Ciao (Thème)',
        author: 'DZ Music',
        bpm: 120,
        signature: '4/4',
        featured: true,
        notes: [
          _n('E4',0.5), _n('A4',0.5), _n('B4',0.5), _n('C5',0.5), _n('A4',1), _r('soupir',1,'Soupir','𝄽'),
          _n('E4',0.5), _n('A4',0.5), _n('B4',0.5), _n('C5',0.5), _n('A4',1), _r('soupir',1,'Soupir','𝄽'),
          _n('E4',0.5), _n('A4',0.5), _n('B4',0.5), _n('C5',1), _n('B4',0.5), _n('A4',1)
        ]
      }
    ];

    let sharedScoresList = FEATURED_SCORES.slice();
    window.dzSetScores = list => {
      sharedScoresList = (Array.isArray(list) ? list : []).concat(FEATURED_SCORES);
      if (currentSection === 'theory') renderTheorySection();
    };

    function shareComposedStaff() {
      if (!composedStaffNotes.length) return showToast('La portée est vide.');
      const titleInput = document.getElementById('staff-export-title');
      const title = (titleInput?.value || '').trim();
      if (!title) {
        titleInput?.focus();
        return showToast('Entrez un nom pour la portée avant de partager.');
      }
      const entry = {
        title,
        bpm: metroBpm,
        signature: metroSignature,
        notes: composedStaffNotes.map(n => ({ ...n }))
      };
      if (window.dzAddScore) {
        window.dzAddScore(entry)
          .then(() => {
            userState.xp += 25;
            updateDashboardStats();
            showToast(`Portée « ${title} » partagée ! +25 XP`);
          })
          .catch(() => showToast('Erreur lors du partage de la portée.'));
      } else {
        sharedScoresList.unshift({ ...entry, author: userState.name || 'Musicien DZ', ts: Date.now() });
        renderTheorySection();
        showToast(`Portée « ${title} » ajoutée localement.`);
      }
    }

    function loadSharedScore(idx, autoPlay = false) {
      const sc = sharedScoresList[idx];
      if (!sc || !Array.isArray(sc.notes)) return;
      stopComposedStaff();
      composedStaffNotes = sc.notes.map(n => ({ ...n }));
      metroBpm = Number(sc.bpm) || 100;
      metroSignature = sc.signature || '4/4';
      const titleEl = document.getElementById('staff-export-title');
      if (titleEl) titleEl.value = sc.title || '';
      renderTheorySection();
      showToast(`Portée « ${sc.title} » chargée !`);
      if (autoPlay) playComposedStaff();
    }

    function removeSharedScore(id) {
      if (!id || !window.dzDeleteScore) return;
      window.dzDeleteScore(id)
        .then(() => showToast('Portée supprimée.'))
        .catch(() => showToast('Suppression impossible.'));
    }

    // =========================================================================
    // 3. MOTEUR AUDIO WEB AUDIO API + 72 ACCORDS
    // =========================================================================
    let audioCtx = null;
    function getAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    }

    function pulseAudioBars(ms = 360) {
      document.body.classList.add('audio-playing');
      document.querySelectorAll('.eq-bar, .lcd-eq-bar').forEach(b => b.classList.add('eq-bar-active'));
      clearTimeout(window.__eqTimer);
      window.__eqTimer = setTimeout(() => {
        document.body.classList.remove('audio-playing');
        document.querySelectorAll('.eq-bar, .lcd-eq-bar').forEach(b => b.classList.remove('eq-bar-active'));
      }, ms);
    }

    function playFreq(freq, type = 'piano', duration = 0.85, delay = 0, vel = 1) {
      try {
        const ctx = getAudioCtx();
        if (!ctx) return;
        const now = ctx.currentTime + delay;
        const osc = ctx.createOscillator(), osc2 = ctx.createOscillator();
        const osc2Gain = ctx.createGain(), gain = ctx.createGain(), filter = ctx.createBiquadFilter();

        if (type === 'guitar') {
          osc.type = 'sawtooth'; osc2.type = 'triangle'; osc2.detune.value = 4;
          filter.type = 'lowpass'; filter.frequency.setValueAtTime(2400, now); filter.frequency.exponentialRampToValueAtTime(480, now + duration);
        } else if (type === 'strings') {
          osc.type = 'sawtooth'; osc2.type = 'sawtooth'; osc2.detune.value = 8;
          filter.type = 'lowpass'; filter.frequency.setValueAtTime(1600, now);
        } else if (type === 'accordion') {
          osc.type = 'square'; osc2.type = 'sawtooth'; osc2.detune.value = 11;
          filter.type = 'lowpass'; filter.frequency.setValueAtTime(1900, now);
        } else if (type === 'epiano') {
          osc.type = 'sine'; osc2.type = 'triangle'; osc2.frequency.setValueAtTime(freq * 2, now);
          filter.type = 'lowpass'; filter.frequency.setValueAtTime(2200, now);
        } else {
          osc.type = 'triangle'; osc2.type = 'sine'; osc2.frequency.setValueAtTime(freq * 2, now);
          filter.type = 'lowpass'; filter.frequency.setValueAtTime(2800, now); filter.frequency.exponentialRampToValueAtTime(650, now + duration);
        }

        osc.frequency.setValueAtTime(freq, now);
        if (type !== 'epiano' && type !== 'piano') osc2.frequency.setValueAtTime(freq, now);
        osc2Gain.gain.setValueAtTime(type === 'piano' || type === 'epiano' ? 0.14 : 0.32, now);
        const attack = type === 'strings' ? 0.08 : 0.015;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.22 * vel, now + attack);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.12, duration));

        osc.connect(filter); osc2.connect(osc2Gain); osc2Gain.connect(filter);
        filter.connect(gain); gain.connect(ctx.destination);
        osc.start(now); osc2.start(now);
        osc.stop(now + duration + 0.05); osc2.stop(now + duration + 0.05);
        setTimeout(() => pulseAudioBars(Math.min(500, duration * 600)), delay * 1000);
      } catch (e) {}
    }

    const CHROMATIC_ORDER = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const NOTE_SOLFEGE_MAP = { 'C':'Do','C#':'Do#','D':'Ré','D#':'Ré#','E':'Mi','F':'Fa','F#':'Fa#','G':'Sol','G#':'Sol#','A':'La','A#':'La#','B':'Si' };
    const NOTE_FREQS = {};
    for (let oct = 2; oct <= 6; oct++) {
      CHROMATIC_ORDER.forEach((sym, idx) => {
        NOTE_FREQS[`${sym}${oct}`] = 440 * Math.pow(2, ((oct + 1) * 12 + idx - 69) / 12);
      });
    }

    function playNoteName(noteName, inst = 'piano', duration = 0.85, delay = 0, quarterFlat = false) {
      const base = NOTE_FREQS[noteName] || 440;
      playFreq(quarterFlat ? base * Math.pow(2, -0.5 / 12) : base, inst, duration, delay);
    }

    function formatChordDual(chordName) {
      const m = chordName.match(/^([A-G]#?)(.*)$/);
      return m ? `${chordName} (${NOTE_SOLFEGE_MAP[m[1]] || m[1]}${m[2]})` : chordName;
    }

    const CHORD_QUALITIES = [
      { suffix: '', label: 'Majeur', intervals: [0,4,7] },
      { suffix: 'm', label: 'Mineur', intervals: [0,3,7] },
      { suffix: '7', label: '7e Dom.', intervals: [0,4,7,10] },
      { suffix: 'maj7', label: 'Maj7', intervals: [0,4,7,11] },
      { suffix: 'm7', label: 'm7', intervals: [0,3,7,10] },
      { suffix: 'sus4', label: 'Sus4', intervals: [0,5,7] }
    ];
    const ALL_72_CHORDS = {};
    CHROMATIC_ORDER.forEach((root, rIdx) => {
      CHORD_QUALITIES.forEach(q => {
        const name = `${root}${q.suffix}`;
        ALL_72_CHORDS[name] = { name, root, quality: q.label, notes: q.intervals.map(semi => `${CHROMATIC_ORDER[(rIdx + semi) % 12]}${4 + Math.floor((rIdx + semi) / 12)}`) };
      });
    });

    // =========================================================================
    // 4. PIANO & GUITARE
    // =========================================================================
    let currentInstrument = 'Piano', pianoTone = 'Grand Piano', pianoOctaveShift = 0, pianoSustain = true, quarterToneActive = false, showPianoLabels = true;
    let isRecordingPiano = false, recordStartTime = 0, recordedPianoTake = [], isPointerDown = false, lastGlissNote = '';
    let guitarPlayMode = 'chord', selectedChordName = 'Am', dictRootFilter = 'ALL', dictQualityFilter = 'ALL', dictSearchQuery = '';

    window.addEventListener('mouseup', () => { isPointerDown = false; lastGlissNote = ''; });
    window.addEventListener('touchend', () => { isPointerDown = false; lastGlissNote = ''; });

    function playChordByName(chordName, inst = 'piano', arpeggio = false) {
      const ch = ALL_72_CHORDS[chordName] || ALL_72_CHORDS['Am'];
      const toneMap = { 'Grand Piano':'piano', 'Electric Piano':'epiano', 'Strings':'strings', 'Accordion':'accordion' };
      const synth = inst === 'piano' ? (toneMap[pianoTone] || 'piano') : inst;
      ch.notes.forEach((n, idx) => {
        const delay = arpeggio ? idx * 0.14 : (inst === 'guitar' ? idx * 0.055 : 0);
        playNoteName(n, synth, 1.35, delay, quarterToneActive && inst === 'piano');
        if (inst === 'piano') {
          setTimeout(() => {
            const btn = document.querySelector(`[data-piano-note="${n}"]`);
            if (btn) { btn.classList.add('key-pressed'); setTimeout(() => btn.classList.remove('key-pressed'), 220); }
          }, delay * 1000);
        }
      });
    }

    function renderChordDictionaryPanel(inst = 'piano') {
      const activeObj = ALL_72_CHORDS[selectedChordName] || ALL_72_CHORDS['Am'];
      const accent = inst === 'piano' ? 'sky' : 'emerald';
      const studioName = inst === 'piano' ? 'Piano' : 'Guitare';
      const playAction = inst === 'piano' ? `playChordByName('${selectedChordName}','piano',false)` : `playGuitarChordVoicingWithVisual('${selectedChordName}',0.03)`;
      const arpAction = inst === 'piano' ? `playChordByName('${selectedChordName}','piano',true)` : `playGuitarChordVoicingWithVisual('${selectedChordName}',0.16)`;
      const qLow = dictSearchQuery.trim().toLowerCase();
      const filtered = Object.values(ALL_72_CHORDS).filter(ch => {
        const okR = dictRootFilter === 'ALL' || ch.root === dictRootFilter;
        const okQ = dictQualityFilter === 'ALL' || ch.quality === dictQualityFilter;
        const okS = !qLow || formatChordDual(ch.name).toLowerCase().includes(qLow) || ch.quality.toLowerCase().includes(qLow);
        return okR && okQ && okS;
      });
      return `
        <div class="space-y-4">
          <div class="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-black border border-${accent}-500/35 text-white shadow-lg flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-3.5">
              <div class="w-12 h-12 rounded-2xl bg-${accent}-500/20 border border-${accent}-400/40 flex flex-col items-center justify-center text-${accent}-400 font-display font-extrabold">
                <span class="text-base leading-none">${activeObj.root}</span>
                <span class="text-[9px] text-slate-300 mt-0.5">${NOTE_SOLFEGE_MAP[activeObj.root]}</span>
              </div>
              <div>
                <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-${accent}-500/20 text-${accent}-300">${activeObj.quality}</span>
                <h4 class="font-display font-extrabold text-xl mt-0.5">${formatChordDual(selectedChordName)}</h4>
                <div class="flex flex-wrap gap-1.5 mt-1.5" dir="ltr">
                  ${activeObj.notes.map((n, i) => {
                    const b = n.replace(/[0-9]/g, '');
                    return `<button onclick="playNoteName('${n}','${inst}',0.85)" class="px-2 py-0.5 rounded-md bg-white/10 hover:bg-${accent}-500 hover:text-slate-950 text-[11px] font-mono font-bold transition">${i+1}. ${b} (${NOTE_SOLFEGE_MAP[b]})</button>`;
                  }).join('')}
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <button onclick="${arpAction}" class="px-3.5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-extrabold transition"><i class="fa-solid fa-wave-square text-${accent}-400 me-1"></i> ${t('arpeggioBtn')}</button>
              <button onclick="${playAction}" class="rgb-glow-btn px-5 py-2.5 rounded-2xl text-slate-950 text-xs font-extrabold"><i class="fa-solid fa-volume-high me-1"></i> ${inst === 'piano' ? t('playChordBtn') : t('strumBtn')}</button>
            </div>
          </div>
          <div class="space-y-2">
            <div class="flex flex-wrap gap-2">
              <input type="text" value="${escHtml(dictSearchQuery)}" oninput="dictSearchQuery=this.value; openInstrumentStudio('${studioName}');" placeholder="${t('searchChordPh')}" class="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none" />
              ${dictSearchQuery || dictRootFilter !== 'ALL' || dictQualityFilter !== 'ALL' ? `<button onclick="dictSearchQuery='';dictRootFilter='ALL';dictQualityFilter='ALL';openInstrumentStudio('${studioName}');" class="px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-[11px] font-bold">${t('resetBtn')}</button>` : ''}
            </div>
            <div class="flex flex-wrap gap-1" dir="ltr">
              <button onclick="dictRootFilter='ALL';openInstrumentStudio('${studioName}');" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${dictRootFilter==='ALL'?`bg-${accent}-500 text-slate-950`:'bg-slate-200 dark:bg-slate-800'}">${t('allRoots')}</button>
              ${CHROMATIC_ORDER.map(r => `<button onclick="dictRootFilter='${r}';openInstrumentStudio('${studioName}');" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${dictRootFilter===r?`bg-${accent}-500 text-slate-950`:'bg-slate-200 dark:bg-slate-800'}">${r}</button>`).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5">
              <button onclick="dictQualityFilter='ALL';openInstrumentStudio('${studioName}');" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${dictQualityFilter==='ALL'?`bg-${accent}-500/20 text-${accent}-400`:'bg-slate-100 dark:bg-slate-800/70'}">${t('allTypes')}</button>
              ${CHORD_QUALITIES.map(q => `<button onclick="dictQualityFilter='${q.label}';openInstrumentStudio('${studioName}');" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${dictQualityFilter===q.label?`bg-${accent}-500/20 text-${accent}-400`:'bg-slate-100 dark:bg-slate-800/70'}">${q.label}</button>`).join('')}
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 ${inst==='piano'?'md:grid-cols-6':'md:grid-cols-2'} gap-2 max-h-60 overflow-y-auto pr-1" dir="ltr">
            ${filtered.map(ch => {
              const sel = selectedChordName === ch.name;
              const fn = inst === 'piano' ? `selectedChordName='${ch.name}';playChordByName('${ch.name}','piano');openInstrumentStudio('Piano');` : `selectedChordName='${ch.name}';guitarPlayMode='chord';openInstrumentStudio('Guitare');playGuitarChordVoicingWithVisual('${ch.name}');`;
              return `<button onclick="${fn}" class="p-2.5 rounded-xl border text-left transition ${sel?`bg-${accent}-500 text-slate-950 border-${accent}-400 shadow`:`bg-slate-100/90 dark:bg-slate-900/90 border-slate-200/80 dark:border-slate-800 hover:border-${accent}-500/60`}">
                <div class="font-display font-extrabold text-xs">${formatChordDual(ch.name)}</div>
                <div class="text-[10px] ${sel?'text-slate-900/80':'text-slate-400'}">${ch.quality}</div>
              </button>`;
            }).join('')}
          </div>
        </div>`;
    }

    const GUITAR_BASE_SHAPES = {
      'C':[-1,3,2,0,1,0],'Cm':[-1,3,5,5,4,3],'C7':[-1,3,2,3,1,0],'Cmaj7':[-1,3,2,0,0,0],'Cm7':[-1,3,5,3,4,3],'Csus4':[-1,3,3,0,1,1],
      'D':[-1,-1,0,2,3,2],'Dm':[-1,-1,0,2,3,1],'D7':[-1,-1,0,2,1,2],'Dmaj7':[-1,-1,0,2,2,2],'Dm7':[-1,-1,0,2,1,1],'Dsus4':[-1,-1,0,2,3,3],
      'E':[0,2,2,1,0,0],'Em':[0,2,2,0,0,0],'E7':[0,2,0,1,0,0],'Emaj7':[0,2,1,1,0,0],'Em7':[0,2,0,0,0,0],'Esus4':[0,2,2,2,0,0],
      'F':[1,3,3,2,1,1],'Fm':[1,3,3,1,1,1],'F7':[1,3,1,2,1,1],'Fmaj7':[-1,-1,3,2,1,0],'Fm7':[1,3,1,1,1,1],'Fsus4':[1,3,3,3,1,1],
      'G':[3,2,0,0,0,3],'Gm':[3,5,5,3,3,3],'G7':[3,2,0,0,0,1],'Gmaj7':[3,2,0,0,0,2],'Gm7':[3,5,3,3,3,3],'Gsus4':[3,3,0,0,1,3],
      'A':[-1,0,2,2,2,0],'Am':[-1,0,2,2,1,0],'A7':[-1,0,2,0,2,0],'Amaj7':[-1,0,2,1,2,0],'Am7':[-1,0,2,0,1,0],'Asus4':[-1,0,2,2,3,0],
      'B':[-1,2,4,4,4,2],'Bm':[-1,2,4,4,3,2],'B7':[-1,2,1,2,0,2],'Bmaj7':[-1,2,4,3,4,2],'Bm7':[-1,2,4,2,3,2],'Bsus4':[-1,2,4,4,5,2]
    };
    // ---- GUITARE PRO : voicings réels (position ouverte + barrés forme Mi / forme La), doigtés, SVG ----
    const GUITAR_OPEN_FREQS = [82.41, 110, 146.83, 196, 246.94, 329.63];
    const GUITAR_MIDI = [40, 45, 50, 55, 59, 64];
    const GUITAR_LABELS = ['E','A','D','G','B','e'];
    const ROOT_SEMI = { 'C':0,'C#':1,'D':2,'D#':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'A':9,'A#':10,'B':11 };
    const INTERVAL_NAMES = ['1','♭2','2','♭3','3','4','♭5','5','♯5','6','♭7','7'];
    const GT = o => o[currentLang] || o.fr;
    const GUITAR_FORMS = {
      E: { open: 4, from: 0, name: { fr:'Forme de Mi', en:'E-shape', ar:'شكل Mi' }, shapes: {
        '':     { f:[0,2,2,1,0,0],   g:[1,3,4,2,1,1] },
        'm':    { f:[0,2,2,0,0,0],   g:[1,3,4,1,1,1] },
        '7':    { f:[0,2,0,1,0,0],   g:[1,3,1,2,1,1] },
        'maj7': { f:[0,2,1,1,0,0],   g:[1,4,2,3,1,1] },
        'm7':   { f:[0,2,0,0,0,0],   g:[1,3,1,1,1,1] },
        'sus4': { f:[0,2,2,2,0,0],   g:[1,2,3,4,1,1] } } },
      A: { open: 9, from: 1, name: { fr:'Forme de La', en:'A-shape', ar:'شكل La' }, shapes: {
        '':     { f:[-1,0,2,2,2,0], g:[0,1,2,3,4,1] },
        'm':    { f:[-1,0,2,2,1,0], g:[0,1,3,4,2,1] },
        '7':    { f:[-1,0,2,0,2,0], g:[0,1,3,1,4,1] },
        'maj7': { f:[-1,0,2,1,2,0], g:[0,1,3,2,4,1] },
        'm7':   { f:[-1,0,2,0,1,0], g:[0,1,3,1,2,1] },
        'sus4': { f:[-1,0,2,2,3,0], g:[0,1,2,3,4,1] } } },
      D: { open: 2, from: -1, name: { fr:'Forme de Ré', en:'D-shape', ar:'شكل Re' }, shapes: {
        '':     { f:[-1,-1,0,2,3,2], g:[0,0,1,3,4,2] },
        'm':    { f:[-1,-1,0,2,3,1], g:[0,0,1,3,4,2] },
        '7':    { f:[-1,-1,0,2,1,2], g:[0,0,1,3,2,4] },
        'maj7': { f:[-1,-1,0,2,2,2], g:[0,0,1,2,3,4] },
        'm7':   { f:[-1,-1,0,2,1,1], g:[0,0,1,3,2,2] },
        'sus4': { f:[-1,-1,0,2,3,3], g:[0,0,1,2,3,4] } } }
    };
    let guitarVoicingIdx = 0, guitarVoicingFor = '', guitarCapo = 0;

    function autoFingering(frets) {
      const fingers = frets.map(() => 0);
      const fretted = frets.map((f, i) => ({ f, i })).filter(x => x.f > 0);
      if (!fretted.length) return { fingers, barre: null };
      const minF = Math.min(...fretted.map(x => x.f));
      const S = fretted.filter(x => x.f === minF).map(x => x.i);
      const sounding = frets.map((f, i) => f >= 0 ? i : -1).filter(i => i >= 0);
      const last = sounding[sounding.length - 1];
      let barre = null;
      if (S.length >= 2) {
        const from = Math.min(...S), to = Math.max(...S);
        let ok = to === last;
        for (let i = from; i <= to && ok; i++) if (frets[i] < minF) ok = false;
        if (ok) barre = { fret: minF, from, to };
      }
      let next = 1;
      if (barre) { S.forEach(i => fingers[i] = 1); next = 2; }
      fretted.filter(x => !(barre && x.f === minF && x.i >= barre.from && x.i <= barre.to))
        .sort((a, b) => a.f - b.f || a.i - b.i)
        .forEach(x => { fingers[x.i] = Math.min(next++, 4); });
      return { fingers, barre };
    }
    function makeVoicing(frets, fingers, barre, label) {
      const pos = frets.filter(f => f > 0), maxF = Math.max(...frets);
      const base = maxF <= 4 ? 1 : Math.min(...pos);
      return { frets, fingers, barre, base, label };
    }
    function getGuitarVoicings(chordName) {
      const m = String(chordName).match(/^([A-G]#?)(.*)$/);
      const out = [];
      if (m) {
        const rs = ROOT_SEMI[m[1]], suf = m[2];
        const baseShape = GUITAR_BASE_SHAPES[chordName];
        if (baseShape) {
          const af = autoFingering(baseShape);
          out.push(makeVoicing(baseShape, af.fingers, af.barre, af.barre
            ? { fr:'Barré case ' + af.barre.fret, en:'Barre, fret ' + af.barre.fret, ar:'باريه الفريت ' + af.barre.fret }
            : { fr:'Position ouverte', en:'Open position', ar:'الوضع المفتوح' }));
        }
        ['E', 'A', 'D'].forEach(k => {
          const form = GUITAR_FORMS[k], sh = form.shapes[suf];
          if (!sh) return;
          const b = (rs - form.open + 12) % 12;
          if (b === 0) return;
          const frets = sh.f.map(x => x < 0 ? -1 : x + b);
          if (Math.max(...frets) > 12) return;
          const barre = form.from >= 0 ? { fret: b, from: form.from, to: 5 } : null;
          out.push(makeVoicing(frets, sh.g.slice(), barre,
            { fr: form.name.fr + ' • case ' + b, en: form.name.en + ' • fret ' + b, ar: form.name.ar + ' • فريت ' + b }));
        });
      }
      if (!out.length) out.push(makeVoicing([-1,0,2,2,1,0], [0,0,2,3,1,0], null, { fr:'Position ouverte', en:'Open position', ar:'الوضع المفتوح' }));
      const seen = new Set();
      const uniq = out.filter(v => { const k = v.frets.join(','); if (seen.has(k)) return false; seen.add(k); return true; });
      return uniq.sort((a, b) => Math.min(...a.frets.filter(f => f > 0).concat([0])) - Math.min(...b.frets.filter(f => f > 0).concat([0])) || a.base - b.base);
    }
    function getCurrentGuitarVoicing() {
      const list = getGuitarVoicings(selectedChordName);
      if (guitarVoicingFor !== selectedChordName) { guitarVoicingFor = selectedChordName; guitarVoicingIdx = 0; }
      if (guitarVoicingIdx >= list.length) guitarVoicingIdx = 0;
      return { list, v: list[guitarVoicingIdx] };
    }
    function getGuitarFretsForChord(chordName) {
      if (chordName === selectedChordName) return getCurrentGuitarVoicing().v.frets;
      return getGuitarVoicings(chordName)[0].frets;
    }
    function transposeChordName(name, semis) {
      const m = String(name).match(/^([A-G]#?)(.*)$/);
      return m ? CHROMATIC_ORDER[(ROOT_SEMI[m[1]] + semis) % 12] + m[2] : name;
    }

    function guitarChordSVG(v, rootPc, opts = {}) {
      const sc = opts.scale || 1, showNotes = opts.notes !== false;
      const W = 210, H = showNotes ? 270 : 232, x0 = 48, dx = 28, y0 = 48, dy = 34, rows = 5;
      const sx = i => x0 + dx * i, ry = r => y0 + dy * r + dy / 2;
      let s = '';
      for (let r = 0; r <= rows; r++) s += `<line x1="${x0}" y1="${y0 + dy * r}" x2="${x0 + dx * 5}" y2="${y0 + dy * r}" stroke="currentColor" stroke-width="1.3" opacity=".55"/>`;
      for (let i = 0; i < 6; i++) s += `<line x1="${sx(i)}" y1="${y0}" x2="${sx(i)}" y2="${y0 + dy * rows}" stroke="currentColor" stroke-width="${(2.4 - i * 0.3).toFixed(1)}" opacity=".8"/>`;
      if (v.base === 1) s += `<rect x="${x0 - 1.5}" y="${y0 - 5}" width="${dx * 5 + 3}" height="6" rx="1.5" fill="currentColor"/>`;
      else s += `<text x="${x0 - 12}" y="${ry(0) + 4}" text-anchor="end" font-size="13" font-weight="800" fill="currentColor">${v.base}fr</text>`;
      v.frets.forEach((f, i) => {
        if (f < 0) s += `<g stroke="#fb7185" stroke-width="2" stroke-linecap="round"><line x1="${sx(i) - 5}" y1="${y0 - 19}" x2="${sx(i) + 5}" y2="${y0 - 9}"/><line x1="${sx(i) + 5}" y1="${y0 - 19}" x2="${sx(i) - 5}" y2="${y0 - 9}"/></g>`;
        else if (f === 0) s += `<circle cx="${sx(i)}" cy="${y0 - 14}" r="5.5" fill="none" stroke="#34d399" stroke-width="2"/>`;
      });
      if (v.barre) {
        const r = v.barre.fret - v.base;
        s += `<rect x="${sx(v.barre.from) - 11}" y="${ry(r) - 11}" width="${sx(v.barre.to) - sx(v.barre.from) + 22}" height="22" rx="11" fill="#34d399" opacity=".92"/>`;
        s += `<text x="${sx(v.barre.from)}" y="${ry(r) + 4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#052e16">1</text>`;
      }
      v.frets.forEach((f, i) => {
        if (f <= 0) return;
        if (v.barre && f === v.barre.fret && i >= v.barre.from && i <= v.barre.to) return;
        const r = f - v.base, isRoot = (GUITAR_MIDI[i] + f) % 12 === rootPc;
        s += `<circle cx="${sx(i)}" cy="${ry(r)}" r="11" fill="${isRoot ? '#f59e0b' : '#34d399'}"/>`;
        if (v.fingers[i]) s += `<text x="${sx(i)}" y="${ry(r) + 4.5}" text-anchor="middle" font-size="12" font-weight="800" fill="#052e16">${v.fingers[i]}</text>`;
      });
      if (showNotes) {
        v.frets.forEach((f, i) => {
          if (f < 0) return;
          const pc = (GUITAR_MIDI[i] + f) % 12;
          s += `<text x="${sx(i)}" y="${y0 + dy * rows + 22}" text-anchor="middle" font-size="12" font-weight="800" fill="${pc === rootPc ? '#f59e0b' : 'currentColor'}">${CHROMATIC_ORDER[pc]}</text>`;
          s += `<text x="${sx(i)}" y="${y0 + dy * rows + 38}" text-anchor="middle" font-size="10" fill="currentColor" opacity=".6">${INTERVAL_NAMES[(pc - rootPc + 12) % 12]}</text>`;
        });
      }
      return `<svg viewBox="0 0 ${W} ${H}" style="width:${Math.round(W * sc)}px;max-width:100%;height:auto" class="text-slate-200" role="img" aria-label="Chord diagram">${s}</svg>`;
    }

    const PIANO_2_OCTAVES = [
      { note:'C4',label:'Do4',black:false,key:'A' }, { note:'C#4',label:'Do#',black:true,key:'W' },
      { note:'D4',label:'Ré4',black:false,key:'S' }, { note:'D#4',label:'Ré#',black:true,key:'E' },
      { note:'E4',label:'Mi4',black:false,key:'D' }, { note:'F4',label:'Fa4',black:false,key:'F' },
      { note:'F#4',label:'Fa#',black:true,key:'T' }, { note:'G4',label:'Sol4',black:false,key:'G' },
      { note:'G#4',label:'Sol#',black:true,key:'Y' }, { note:'A4',label:'La4',black:false,key:'H' },
      { note:'A#4',label:'La#',black:true,key:'U' }, { note:'B4',label:'Si4',black:false,key:'J' },
      { note:'C5',label:'Do5',black:false,key:'K' }, { note:'C#5',label:'Do#',black:true,key:'O' },
      { note:'D5',label:'Ré5',black:false,key:'L' }, { note:'D#5',label:'Ré#',black:true,key:'P' },
      { note:'E5',label:'Mi5',black:false,key:'M' }, { note:'F5',label:'Fa5',black:false,key:'' },
      { note:'F#5',label:'Fa#',black:true,key:'' }, { note:'G5',label:'Sol5',black:false,key:'' },
      { note:'G#5',label:'Sol#',black:true,key:'' }, { note:'A5',label:'La5',black:false,key:'' },
      { note:'A#5',label:'La#',black:true,key:'' }, { note:'B5',label:'Si5',black:false,key:'' }
    ];

    function triggerPianoKey(noteName) {
      const base = NOTE_FREQS[noteName] || 440;
      const freq = base * Math.pow(2, pianoOctaveShift) * (quarterToneActive ? Math.pow(2, -0.5/12) : 1);
      const toneMap = { 'Grand Piano':'piano', 'Electric Piano':'epiano', 'Strings':'strings', 'Accordion':'accordion' };
      playFreq(freq, toneMap[pianoTone] || 'piano', pianoSustain ? 1.9 : 0.8);
      if (isRecordingPiano) recordedPianoTake.push({ note: noteName, time: performance.now() - recordStartTime });
      const b = noteName.replace(/[0-9]/g,''), oct = noteName.replace(/[^0-9]/g,'');
      const lcd = document.getElementById('piano-lcd');
      if (lcd) lcd.textContent = `${NOTE_SOLFEGE_MAP[b]||b}${oct} (${noteName})${quarterToneActive?' ½♭':''} • ${freq.toFixed(1)} Hz`;
      const btn = document.querySelector(`[data-piano-note="${noteName}"]`);
      if (btn) { btn.classList.add('key-pressed'); setTimeout(() => btn.classList.remove('key-pressed'), 160); }
    }

    function togglePianoRecording() {
      if (!isRecordingPiano) { recordedPianoTake = []; recordStartTime = performance.now(); isRecordingPiano = true; showToast('Enregistrement démarré !'); }
      else { isRecordingPiano = false; showToast(`${recordedPianoTake.length} notes enregistrées.`); }
      openInstrumentStudio('Piano');
    }
    function playRecordedPianoTake() {
      if (!recordedPianoTake.length) return showToast('Aucune note enregistrée.');
      recordedPianoTake.forEach(ev => setTimeout(() => triggerPianoKey(ev.note), ev.time));
    }

    window.addEventListener('keydown', e => {
      if (e.repeat || ['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (currentSection !== 'instruments' || currentInstrument !== 'Piano') return;
      const found = PIANO_2_OCTAVES.find(k => k.key === e.key.toUpperCase());
      if (found) triggerPianoKey(found.note);
    });

    function vibrateGuitarString(i) {
      const el = document.getElementById(`guitar-string-wire-${i}`);
      if (!el) return;
      el.classList.remove('string-vibrate'); void el.offsetWidth; el.classList.add('string-vibrate');
    }
    function pluckSingleGuitarString(i) {
      const f = getGuitarFretsForChord(selectedChordName)[i];
      const fret = guitarPlayMode === 'chord' ? f : 0;
      if (fret < 0) return;
      playFreq(GUITAR_OPEN_FREQS[i] * Math.pow(2, (fret + guitarCapo) / 12), 'guitar', 1.6);
      vibrateGuitarString(i);
    }
    // step < 0.1 : grattage (↓ graves→aigus, ↑ aigus→graves) • step ≥ 0.1 : arpège
    function playGuitarChordVoicingWithVisual(chordName, step = 0.03, dir = 'down', capo = guitarCapo) {
      const frets = getGuitarFretsForChord(chordName), arp = step >= 0.1;
      const order = [0, 1, 2, 3, 4, 5].filter(i => frets[i] >= 0);
      if (dir === 'up') order.reverse();
      let d = 0;
      order.forEach((i, k) => {
        const vel = arp ? 0.95 : (dir === 'down' ? 1.05 - k * 0.05 : 0.7 + k * 0.06) * (0.9 + Math.random() * 0.2);
        playFreq(GUITAR_OPEN_FREQS[i] * Math.pow(2, (frets[i] + capo) / 12), 'guitar', arp ? 1.9 : 1.7, d + (arp ? 0 : Math.random() * 0.008), vel);
        setTimeout(() => vibrateGuitarString(i), d * 1000);
        d += arp ? step : (dir === 'up' ? step * 0.8 : step);
      });
    }
    function setGuitarVoicing(k) { guitarVoicingIdx = k; openInstrumentStudio('Guitare'); playGuitarChordVoicingWithVisual(selectedChordName, 0.03); }
    function setGuitarCapo(n) { guitarCapo = Math.max(0, Math.min(9, +n || 0)); openInstrumentStudio('Guitare'); }

    function openInstrumentStudio(inst = 'Piano') {
      currentInstrument = inst === 'Guitare' ? 'Guitare' : 'Piano';
      document.querySelectorAll('.inst-tab').forEach(b => { b.classList.remove('bg-sky-600','bg-emerald-600','text-white'); b.classList.add('bg-slate-200','dark:bg-slate-800'); });
      const tab = document.getElementById(`inst-tab-${currentInstrument}`);
      if (tab) { tab.classList.remove('bg-slate-200','dark:bg-slate-800'); tab.classList.add(currentInstrument === 'Piano' ? 'bg-sky-600' : 'bg-emerald-600', 'text-white'); }
      const stage = document.getElementById('instrument-stage');
      if (!stage) return;

      if (currentInstrument === 'Piano') {
        const chordNotes = (ALL_72_CHORDS[selectedChordName] || ALL_72_CHORDS['Am']).notes;
        const whites = PIANO_2_OCTAVES.filter(k => !k.black);
        const blacks = [
          {note:'C#4',label:'Do#',key:'W',leftPct:4.8},{note:'D#4',label:'Ré#',key:'E',leftPct:12.1},
          {note:'F#4',label:'Fa#',key:'T',leftPct:26.3},{note:'G#4',label:'Sol#',key:'Y',leftPct:33.5},{note:'A#4',label:'La#',key:'U',leftPct:40.7},
          {note:'C#5',label:'Do#',key:'O',leftPct:54.9},{note:'D#5',label:'Ré#',key:'P',leftPct:62.1},
          {note:'F#5',label:'Fa#',key:'',leftPct:76.3},{note:'G#5',label:'Sol#',key:'',leftPct:83.5},{note:'A#5',label:'La#',key:'',leftPct:90.7}
        ];
        stage.innerHTML = `
          <div class="rgb-border-card rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white shadow-2xl overflow-hidden">
            <div class="p-5 sm:p-6 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3.5">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-fuchsia-600 flex items-center justify-center text-slate-950 text-xl shadow-lg"><i class="fa-solid fa-keyboard"></i></div>
                <div>
                  <span class="text-[11px] font-extrabold text-sky-400 uppercase tracking-wider">${t('pianoSub')}</span>
                  <h3 class="font-display text-2xl font-extrabold">${t('pianoHeading')}</h3>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/90 border border-cyan-500/40">
                <div>
                  <span class="text-[10px] text-slate-400 uppercase block">${t('lcdNoteFreq')}</span>
                  <span id="piano-lcd" class="font-mono font-extrabold text-cyan-400 text-sm">Do4 (C4) • 261.6 Hz</span>
                </div>
                <div class="flex items-end gap-0.5 h-6 px-2">
                  <span class="lcd-eq-bar w-1 h-4 rounded-full bg-cyan-400 origin-bottom scale-y-25"></span>
                  <span class="lcd-eq-bar w-1 h-6 rounded-full bg-emerald-400 origin-bottom scale-y-25" style="animation-delay:.08s"></span>
                  <span class="lcd-eq-bar w-1 h-5 rounded-full bg-fuchsia-400 origin-bottom scale-y-25" style="animation-delay:.16s"></span>
                </div>
                <button onclick="togglePianoRecording()" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold ${isRecordingPiano?'bg-rose-600 animate-pulse':'bg-slate-800 text-rose-400'}">● ${isRecordingPiano?'STOP':'REC'}</button>
                <button onclick="playRecordedPianoTake()" class="px-2.5 py-1.5 rounded-lg bg-slate-800 text-emerald-400 text-[11px] font-extrabold">▶ ${recordedPianoTake.length}</button>
              </div>
            </div>
            <div class="px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap gap-1.5">
                ${['Grand Piano','Electric Piano','Strings','Accordion'].map(tn => `<button onclick="pianoTone='${tn}';openInstrumentStudio('Piano');" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${pianoTone===tn?'bg-cyan-500 text-slate-950':'bg-slate-800 text-slate-300'}">${tn}</button>`).join('')}
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <div class="flex items-center bg-slate-800 rounded-xl p-0.5 text-xs font-extrabold">
                  <button onclick="pianoOctaveShift=Math.max(-1,pianoOctaveShift-1);openInstrumentStudio('Piano');" class="px-2 py-1">Oct -</button>
                  <span class="px-2 text-cyan-400 font-mono">${pianoOctaveShift>=0?'+'+pianoOctaveShift:pianoOctaveShift}</span>
                  <button onclick="pianoOctaveShift=Math.min(1,pianoOctaveShift+1);openInstrumentStudio('Piano');" class="px-2 py-1">Oct +</button>
                </div>
                <button onclick="pianoSustain=!pianoSustain;openInstrumentStudio('Piano');" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${pianoSustain?'bg-emerald-500 text-slate-950':'bg-slate-800 text-slate-300'}">Sustain ${pianoSustain?'ON':'OFF'}</button>
                <button onclick="quarterToneActive=!quarterToneActive;openInstrumentStudio('Piano');" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${quarterToneActive?'bg-amber-500 text-slate-950':'bg-slate-800 text-slate-300'}">${t('quarterToneLbl')}</button>
                <button onclick="showPianoLabels=!showPianoLabels;openInstrumentStudio('Piano');" class="px-3 py-1.5 rounded-xl text-xs font-extrabold ${showPianoLabels?'bg-indigo-500/25 text-indigo-300':'bg-slate-800 text-slate-400'}">Notes ${showPianoLabels?'ON':'OFF'}</button>
              </div>
            </div>
            <div class="p-4 sm:p-6 bg-gradient-to-b from-[#2c120b] via-[#1a0a06] to-slate-950">
              <div class="overflow-x-auto pb-2" dir="ltr">
                <div class="min-w-[740px] rounded-2xl bg-slate-950 p-2.5 pt-3 border-t-4 border-pink-600 shadow-2xl">
                  <div class="relative h-52 select-none"
                    ontouchmove="event.preventDefault();const el=document.elementFromPoint(event.touches[0].clientX,event.touches[0].clientY)?.closest('[data-piano-note]');if(el&&el.dataset.pianoNote!==lastGlissNote){lastGlissNote=el.dataset.pianoNote;triggerPianoKey(lastGlissNote);}">
                    <div class="grid gap-1 h-full" style="grid-template-columns:repeat(14,minmax(0,1fr));">
                      ${whites.map(k => `<button data-piano-note="${k.note}"
                        onmousedown="isPointerDown=true;lastGlissNote='${k.note}';triggerPianoKey('${k.note}')"
                        onmouseenter="if(isPointerDown&&lastGlissNote!=='${k.note}'){lastGlissNote='${k.note}';triggerPianoKey('${k.note}');}"
                        ontouchstart="event.preventDefault();lastGlissNote='${k.note}';triggerPianoKey('${k.note}')"
                        class="piano-white-key ${chordNotes.includes(k.note)?'piano-white-chord text-slate-950':'text-slate-800'} rounded-b-xl flex flex-col justify-end items-center pb-3 cursor-pointer">
                        ${showPianoLabels?`<span class="text-xs font-extrabold">${k.label}</span><span class="text-[9px] font-mono opacity-60">${k.note}</span>${k.key?`<span class="mt-1 px-1.5 py-0.5 rounded bg-slate-900/10 text-[9px] font-mono font-bold">${k.key}</span>`:''}`:''}
                      </button>`).join('')}
                    </div>
                    ${blacks.map(bk => `<button data-piano-note="${bk.note}"
                      onmousedown="event.stopPropagation();isPointerDown=true;lastGlissNote='${bk.note}';triggerPianoKey('${bk.note}')"
                      onmouseenter="if(isPointerDown&&lastGlissNote!=='${bk.note}'){lastGlissNote='${bk.note}';triggerPianoKey('${bk.note}');}"
                      ontouchstart="event.preventDefault();event.stopPropagation();lastGlissNote='${bk.note}';triggerPianoKey('${bk.note}')"
                      style="left:${bk.leftPct}%;width:4.4%;"
                      class="piano-black-key ${chordNotes.includes(bk.note)?'piano-black-chord text-white':'text-slate-200'} absolute top-0 h-32 z-20 rounded-b-xl border border-slate-800 flex flex-col justify-end items-center pb-2.5 cursor-pointer">
                      ${showPianoLabels?`<span class="text-[9px] font-extrabold leading-none">${bk.label}</span>${bk.key?`<span class="mt-1 text-[8px] font-mono opacity-60">${bk.key}</span>`:''}`:''}
                    </button>`).join('')}
                  </div>
                </div>
              </div>
              <div class="mt-2 flex flex-wrap justify-between text-[11px] text-slate-400">
                <span>${t('pcKeysHint')}</span><span class="text-cyan-400 font-bold">${t('twoOctaves')}</span>
              </div>
            </div>
            <div class="p-5 sm:p-6 bg-slate-950 border-t border-slate-800 space-y-3">
              <h4 class="font-display font-extrabold text-base text-cyan-400">${t('dict72Piano')}</h4>
              <p class="text-[11px] text-slate-400">${t('dict72PianoDesc')}</p>
              ${renderChordDictionaryPanel('piano')}
            </div>
          </div>`;
      } else {
        const strings = [
          { name:'E2', root:'E', base:82.41, thick:'h-[4px]', color:'from-amber-400 via-amber-200 to-amber-500' },
          { name:'A2', root:'A', base:110.0, thick:'h-[3.5px]', color:'from-amber-300 via-amber-100 to-amber-400' },
          { name:'D3', root:'D', base:146.83, thick:'h-[3px]', color:'from-amber-200 via-yellow-100 to-amber-300' },
          { name:'G3', root:'G', base:196.0, thick:'h-[2.2px]', color:'from-slate-200 via-white to-slate-300' },
          { name:'B3', root:'B', base:246.94, thick:'h-[1.6px]', color:'from-slate-100 via-white to-slate-200' },
          { name:'E4', root:'E', base:329.63, thick:'h-[1.2px]', color:'from-white via-slate-100 to-white' }
        ];
        const fretCols = [12,11,10,9,8,7,6,5,4,3,2,1,0];
        const inlays = [3,5,7,9,12];
        const { list: voicings, v } = getCurrentGuitarVoicing();
        const chordObj = ALL_72_CHORDS[selectedChordName] || ALL_72_CHORDS['Am'];
        const rootPc = ROOT_SEMI[chordObj.root];
        const quality = CHORD_QUALITIES.find(q => q.label === chordObj.quality) || CHORD_QUALITIES[0];
        const chordFrets = v.frets;
        const tabStr = chordFrets.map(f => f < 0 ? 'x' : f).join(' ');
        const fingStr = chordFrets.map((f, i) => f > 0 ? (v.fingers[i] || '·') : '–').join(' ');
        const soundsLike = guitarCapo ? transposeChordName(selectedChordName, guitarCapo) : '';
        const lbl = {
          fingering: { fr:'Doigté', en:'Fingering', ar:'التصبيع' }, tab: { fr:'Tablature (6→1)', en:'Tab (6→1)', ar:'التابلاتشر (6→1)' },
          formula: { fr:'Formule', en:'Formula', ar:'التركيب' }, positions: { fr:'Positions de l’accord', en:'Chord positions', ar:'أوضاع الكورد' },
          capo: { fr:'Capodastre', en:'Capo', ar:'كابو' }, none: { fr:'Aucun', en:'None', ar:'بدون' }, fret: { fr:'case', en:'fret', ar:'فريت' },
          down: { fr:'Grattage ↓', en:'Down-strum ↓', ar:'عزف ↓' }, up: { fr:'Grattage ↑', en:'Up-strum ↑', ar:'عزف ↑' },
          sounds: { fr:'Sonne comme', en:'Sounds like', ar:'يُسمع كـ' },
          sub: { fr:'Sillet à droite • Grave (E2) en haut • Aigu (E4) en bas • Point orange = fondamentale', en:'Nut on right • Low (E2) top • High (E4) bottom • Orange dot = root', ar:'الأنف على اليمين • الغليظ (E2) في الأعلى • الرفيع (E4) في الأسفل • النقطة البرتقالية = الأساس' },
          legend: { fr:'Les numéros dans les ronds sont les doigts : 1 index • 2 majeur • 3 annulaire • 4 auriculaire. × = corde non jouée • ○ = corde à vide.', en:'Numbers in the dots are fingers: 1 index • 2 middle • 3 ring • 4 pinky. × = muted string • ○ = open string.', ar:'الأرقام داخل الدوائر هي الأصابع: 1 السبابة • 2 الوسطى • 3 البنصر • 4 الخنصر. × = وتر لا يُعزف • ○ = وتر مفتوح.' }
        };
        stage.innerHTML = `
          <div class="grid lg:grid-cols-12 gap-5">
            <div class="lg:col-span-4 rgb-border-card p-5 rounded-3xl bg-white dark:bg-slate-900 shadow-lg space-y-3">
              <span class="text-[10px] font-extrabold text-emerald-500 uppercase">${t('dict72Title')}</span>
              ${renderChordDictionaryPanel('guitar')}
            </div>
            <div class="lg:col-span-8 space-y-5">
              <div class="rgb-border-card rounded-3xl bg-gradient-to-br from-[#2a1408] via-[#1c0d05] to-[#120803] text-amber-100 shadow-2xl overflow-hidden">
                <div class="p-5 bg-black/30 border-b border-amber-800/30 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span class="text-[11px] font-extrabold text-amber-300 uppercase">${GT(v.label)}</span>
                    <h3 class="font-display text-2xl font-extrabold">${formatChordDual(selectedChordName)} <span class="text-sm font-bold text-emerald-400">• ${chordObj.quality}</span></h3>
                    ${soundsLike ? `<p class="text-[11px] text-rose-300 font-bold mt-0.5">${GT(lbl.sounds)} : ${formatChordDual(soundsLike)}</p>` : ''}
                  </div>
                  <div class="flex flex-wrap items-center gap-2">
                    <label class="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-200 bg-black/50 px-2.5 py-1.5 rounded-xl border border-amber-700/40">${GT(lbl.capo)}
                      <select onchange="setGuitarCapo(this.value)" class="bg-transparent text-emerald-300 font-extrabold outline-none">
                        ${[0,1,2,3,4,5,6,7,8,9].map(n => `<option class="text-slate-900" value="${n}" ${guitarCapo === n ? 'selected' : ''}>${n === 0 ? GT(lbl.none) : n}</option>`).join('')}
                      </select>
                    </label>
                    <button onclick="playGuitarChordVoicingWithVisual('${selectedChordName}',0.16)" class="px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-extrabold">${t('arpeggioBtn')}</button>
                    <button onclick="playGuitarChordVoicingWithVisual('${selectedChordName}',0.03,'up')" class="px-3.5 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-extrabold">${GT(lbl.up)}</button>
                    <button onclick="playGuitarChordVoicingWithVisual('${selectedChordName}',0.03,'down')" class="rgb-glow-btn px-4 py-2 rounded-xl text-slate-950 text-xs font-extrabold">${GT(lbl.down)}</button>
                  </div>
                </div>
                <div class="p-5 sm:p-6 grid sm:grid-cols-[230px_1fr] gap-6 items-start" dir="ltr">
                  <div class="mx-auto rounded-2xl bg-black/35 border border-amber-700/30 p-3">${guitarChordSVG(v, rootPc, { scale: 1.05 })}</div>
                  <div class="space-y-4">
                    <div>
                      <span class="text-[10px] font-extrabold uppercase text-amber-300">${GT(lbl.formula)}</span>
                      <div class="flex flex-wrap gap-1.5 mt-1.5">
                        ${quality.intervals.map((semi, k) => { const pc = (rootPc + semi) % 12; return `<button onclick="playNoteName('${CHROMATIC_ORDER[pc]}4','guitar',1.2)" class="px-2.5 py-1 rounded-lg ${semi === 0 ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-amber-100'} text-xs font-mono font-extrabold">${INTERVAL_NAMES[semi]} · ${CHROMATIC_ORDER[pc]} (${NOTE_SOLFEGE_MAP[CHROMATIC_ORDER[pc]]})</button>`; }).join('')}
                      </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                      <div class="rounded-xl bg-black/35 border border-amber-700/30 p-3"><span class="text-[10px] font-extrabold uppercase text-amber-300">${GT(lbl.tab)}</span><div class="font-mono text-lg font-extrabold tracking-widest mt-1 text-emerald-300">${tabStr}</div></div>
                      <div class="rounded-xl bg-black/35 border border-amber-700/30 p-3"><span class="text-[10px] font-extrabold uppercase text-amber-300">${GT(lbl.fingering)}</span><div class="font-mono text-lg font-extrabold tracking-widest mt-1 text-emerald-300">${fingStr}</div></div>
                    </div>
                    <p class="text-[11px] text-amber-200/70 leading-relaxed">${GT(lbl.legend)}</p>
                  </div>
                </div>
                ${voicings.length > 1 ? `<div class="px-5 pb-5 sm:px-6" dir="ltr">
                  <span class="text-[10px] font-extrabold uppercase text-amber-300">${GT(lbl.positions)} (${voicings.length})</span>
                  <div class="flex gap-3 overflow-x-auto pt-2 pb-1">
                    ${voicings.map((vo, k) => `<button onclick="setGuitarVoicing(${k})" class="shrink-0 rounded-2xl p-2 border-2 transition ${vo === v ? 'border-emerald-400 bg-emerald-500/10' : 'border-amber-800/40 bg-black/30 hover:border-amber-500/60'}">
                      ${guitarChordSVG(vo, rootPc, { scale: 0.52, notes: false })}
                      <div class="text-[10px] font-bold text-amber-200 text-center mt-1 max-w-[110px]">${GT(vo.label)}</div></button>`).join('')}
                  </div>
                </div>` : ''}
              </div>

              <div class="rgb-border-card rounded-3xl bg-gradient-to-br from-[#2a1408] via-[#1c0d05] to-[#120803] text-amber-100 shadow-2xl overflow-hidden">
                <div class="p-4 bg-black/30 border-b border-amber-800/30 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 class="font-display font-extrabold text-base">${t('fretboardTitle')}</h4>
                    <span class="text-[10px] text-amber-300/80">${GT(lbl.sub)}</span>
                  </div>
                  <div class="flex bg-black/50 p-1 rounded-xl border border-amber-700/40 text-[11px] font-extrabold">
                    <button onclick="guitarPlayMode='chord';openInstrumentStudio('Guitare');" class="px-2.5 py-1.5 rounded-lg ${guitarPlayMode==='chord'?'bg-emerald-500 text-slate-950':'text-amber-200'}">${t('modeChord')}</button>
                    <button onclick="guitarPlayMode='notes';openInstrumentStudio('Guitare');" class="px-2.5 py-1.5 rounded-lg ${guitarPlayMode==='notes'?'bg-amber-400 text-slate-950':'text-amber-200'}">${t('modeNotes')}</button>
                  </div>
                </div>
                <div class="p-4 sm:p-6 overflow-x-auto" dir="ltr">
                  <div class="min-w-[720px] guitar-rosewood rounded-2xl p-4 border-2 border-amber-700/60 shadow-2xl space-y-2">
                    <div class="flex items-center pl-14 pr-12 text-center text-[10px] font-extrabold text-amber-200/80">
                      <div class="flex-1 grid" style="grid-template-columns:repeat(13,minmax(0,1fr));">${fretCols.map(f => `<span class="${f===0?'text-emerald-400':''} ${f===guitarCapo&&guitarCapo>0?'text-rose-300':''}">${f===0?t('openStr'):f}${f===guitarCapo&&guitarCapo>0?'<br>CAPO':''}</span>`).join('')}</div>
                    </div>
                    <div class="flex items-stretch gap-2">
                      <div class="flex-1 space-y-2">
                        ${[0,1,2,3,4,5].map(sIdx => {
                          const st = strings[sIdx], tf = chordFrets[sIdx];
                          const absPos = tf < 0 ? -1 : tf + guitarCapo;
                          return `<div class="flex items-center gap-2 relative py-1">
                            <div class="w-14 flex items-center justify-between pr-1">
                              <span class="text-[11px] font-extrabold font-mono text-amber-200">${st.name}</span>
                              ${tf===-1?'<span class="text-rose-400 font-black text-xs">✕</span>':(tf===0&&guitarCapo===0)?'<span class="w-3.5 h-3.5 rounded-full border-2 border-emerald-400 inline-block"></span>':'<span class="w-3.5"></span>'}
                            </div>
                            <div class="flex-1 grid relative rounded-lg overflow-hidden" style="grid-template-columns:repeat(13,minmax(0,1fr));">
                              <div id="guitar-string-wire-${sIdx}" class="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 ${st.thick} bg-gradient-to-r ${st.color} z-10"></div>
                              ${fretCols.map(f => {
                                const freq = st.base * Math.pow(2, f / 12);
                                const isDot = guitarPlayMode === 'chord' && absPos === f;
                                const pc = (GUITAR_MIDI[sIdx] + f) % 12;
                                const isRoot = pc === (rootPc + guitarCapo) % 12;
                                const dotTxt = tf === 0 ? '○' : (v.fingers[sIdx] || '');
                                return `<button onclick="playFreq(${freq.toFixed(2)},'guitar',1.4);vibrateGuitarString(${sIdx});" class="relative h-9 flex items-center justify-center ${f===0?'bg-amber-100/15 border-l-4 border-l-amber-100':'border-r-2 border-r-slate-300/45'} ${guitarCapo>0&&f===guitarCapo?'bg-rose-400/20':''} hover:bg-emerald-400/20 transition cursor-pointer">
                                  ${isDot?`<span class="z-20 w-6 h-6 rounded-full ${isRoot?'bg-amber-400':'bg-emerald-400'} text-slate-950 font-extrabold text-[11px] flex items-center justify-center ring-2 ring-white">${dotTxt}</span>`:guitarPlayMode==='notes'?`<span class="z-20 px-1 py-0.5 rounded bg-black/75 text-amber-200 text-[9px] font-bold">${CHROMATIC_ORDER[pc]}</span>`:''}
                                </button>`;
                              }).join('')}
                            </div>
                          </div>`;
                        }).join('')}
                      </div>
                      <div class="w-10 rounded-xl bg-black/45 border border-amber-500/30 flex flex-col justify-between py-2 items-center select-none"
                        ontouchmove="event.preventDefault();const b=document.elementFromPoint(event.touches[0].clientX,event.touches[0].clientY)?.closest('[data-strum]');if(b&&b.dataset.strum!==lastGlissNote){lastGlissNote=b.dataset.strum;pluckSingleGuitarString(+lastGlissNote);}">
                        ${[0,1,2,3,4,5].map(i => `<button data-strum="${i}" onmousedown="isPointerDown=true;lastGlissNote='${i}';pluckSingleGuitarString(${i})" onmouseenter="if(isPointerDown&&lastGlissNote!=='${i}'){lastGlissNote='${i}';pluckSingleGuitarString(${i});}" class="w-7 h-7 rounded-full bg-amber-500/15 hover:bg-emerald-500 hover:text-slate-950 text-amber-300 text-[10px] transition flex items-center justify-center">${GUITAR_LABELS[i]}</button>`).join('')}
                      </div>
                    </div>
                    <div class="flex items-center pl-14 pr-12 pt-1">
                      <div class="flex-1 grid text-center" style="grid-template-columns:repeat(13,minmax(0,1fr));">${fretCols.map(f => `<div class="flex justify-center gap-1">${inlays.includes(f)?`<span class="w-2.5 h-2.5 rounded-full bg-amber-200"></span>${f===12?'<span class="w-2.5 h-2.5 rounded-full bg-amber-200"></span>':''}`:''}</div>`).join('')}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }
    }

    // =========================================================================
    // 5. THÉORIE, PORTÉE (100 SYMBOLES + TOUTES MESURES + EXPORT N&B)
    // =========================================================================
    const MAX_STAFF_SYMBOLS = 100;
    const ALL_SIGNATURES = ['2/4','3/4','4/4','5/4','2/2','3/8','6/8','7/8','9/8','12/8'];
    const STAFF_NOTES = [
      { id:'C4', name:'Do4', y:120, ledger:true }, { id:'D4', name:'Ré4', y:110 },
      { id:'E4', name:'Mi4', y:100 }, { id:'F4', name:'Fa4', y:90 },
      { id:'G4', name:'Sol4', y:80 }, { id:'A4', name:'La4', y:70 },
      { id:'B4', name:'Si4', y:60 }, { id:'C5', name:'Do5', y:50 },
      { id:'D5', name:'Ré5', y:40 }, { id:'E5', name:'Mi5', y:30 },
      { id:'F5', name:'Fa5', y:20 }, { id:'G5', name:'Sol5', y:10 }
    ];
    const STAFF_RESTS = [
      { id:'pause', name:'Pause (4 tps)', shortName:'Pause', beats:4, sym:'𝄻', isRest:true },
      { id:'demi_pause', name:'Demi-pause (2 tps)', shortName:'½ Pause', beats:2, sym:'𝄼', isRest:true },
      { id:'soupir', name:'Soupir (1 tps)', shortName:'Soupir', beats:1, sym:'𝄽', isRest:true },
      { id:'demi_soupir', name:'Demi-soupir (½ tps)', shortName:'½ Soupir', beats:0.5, sym:'𝄾', isRest:true },
      { id:'quart_soupir', name:'Quart de soupir (¼ tps)', shortName:'¼ Soupir', beats:0.25, sym:'𝄿', isRest:true }
    ];
    const GAME_ITEMS = [...STAFF_NOTES.slice(0, 10), ...STAFF_RESTS];
    let targetGameNote = STAFF_NOTES[4];
    let composedStaffNotes = [
      { id:'C4', name:'Do4', y:120, ledger:true, beats:1, acc:'' },
      { id:'E4', name:'Mi4', y:100, beats:1, acc:'' },
      { id:'G4', name:'Sol4', y:80, beats:0.5, acc:'' },
      { id:'A4', name:'La4', y:70, beats:0.5, acc:'' },
      { id:'soupir', name:'Soupir', shortName:'Soupir', beats:1, sym:'𝄽', isRest:true },
      { id:'F4', name:'Fa4', y:90, beats:1, acc:'#' },
      { id:'G4', name:'Sol4', y:80, beats:2, acc:'' }
    ];
    let selectedBeatDuration = 1, selectedAccidental = '', playingStaffIndex = -1, editingStaffIndex = -1, staffPlaybackTimers = [];

    function deleteStaffItem(idx) {
      stopComposedStaff();
      composedStaffNotes.splice(idx, 1);
      if (editingStaffIndex === idx) editingStaffIndex = -1;
      else if (editingStaffIndex > idx) editingStaffIndex--;
      renderTheorySection();
      showToast('Élément supprimé de la portée.');
    }

    function startEditStaffItem(idx) {
      const item = composedStaffNotes[idx];
      if (!item) return;
      editingStaffIndex = idx;
      selectedBeatDuration = item.beats;
      if (!item.isRest) selectedAccidental = item.acc || '';
      renderTheorySection();
    }

    function cancelEditStaffItem() {
      editingStaffIndex = -1;
      renderTheorySection();
    }
    let metroBpm = 100, metroSignature = '4/4', metroRunning = false, metroTimer = null, metroBeatIdx = 0;

    function pickNextGameItem() { return GAME_ITEMS[Math.floor(Math.random() * GAME_ITEMS.length)]; }
    function getNoteFreqWithAcc(noteId, acc = '') {
      const base = NOTE_FREQS[noteId] || 440;
      if (acc === '#') return base * Math.pow(2, 1 / 12);
      if (acc === 'b') return base * Math.pow(2, -1 / 12);
      return base;
    }
    function toggleMetronome() {
      if (metroRunning) { metroRunning = false; clearInterval(metroTimer); renderTheorySection(); return; }
      metroRunning = true; metroBeatIdx = 0;
      const bpb = parseInt(metroSignature.split('/')[0], 10) || 4;
      const tick = () => {
        playFreq(metroBeatIdx % bpb === 0 ? 880 : 520, 'piano', 0.08);
        document.querySelectorAll('.metro-dot').forEach((d, i) => {
          d.classList.toggle('bg-emerald-500', i === (metroBeatIdx % bpb));
          d.classList.toggle('scale-125', i === (metroBeatIdx % bpb));
        });
        metroBeatIdx++;
      };
      tick(); metroTimer = setInterval(tick, (60 / metroBpm) * 1000); renderTheorySection();
    }
    function addComposedNote(id) {
      const n = STAFF_NOTES.find(x => x.id === id);
      if (!n) return;
      const newItem = { ...n, beats: selectedBeatDuration, acc: selectedAccidental, isRest: false };
      if (editingStaffIndex !== -1) {
        composedStaffNotes[editingStaffIndex] = newItem;
        editingStaffIndex = -1;
        showToast('Note modifiée !');
      } else {
        if (composedStaffNotes.length >= MAX_STAFF_SYMBOLS) return showToast(`Maximum ${MAX_STAFF_SYMBOLS} symboles sur la portée.`);
        composedStaffNotes.push(newItem);
      }
      playFreq(getNoteFreqWithAcc(n.id, selectedAccidental), 'piano', Math.max(0.2, selectedBeatDuration * (60 / metroBpm)));
      renderTheorySection();
    }
    function addComposedRest(restId) {
      const r = STAFF_RESTS.find(x => x.id === restId);
      if (!r) return;
      const newItem = { ...r, isRest: true };
      if (editingStaffIndex !== -1) {
        composedStaffNotes[editingStaffIndex] = newItem;
        editingStaffIndex = -1;
        showToast('Silence modifié !');
      } else {
        if (composedStaffNotes.length >= MAX_STAFF_SYMBOLS) return showToast(`Maximum ${MAX_STAFF_SYMBOLS} symboles sur la portée.`);
        composedStaffNotes.push(newItem);
        showToast(`${r.shortName} ajouté(e)`);
      }
      renderTheorySection();
    }
    function stopComposedStaff() {
      staffPlaybackTimers.forEach(id => clearTimeout(id));
      staffPlaybackTimers = []; playingStaffIndex = -1; renderTheorySection();
    }
    function playComposedStaff() {
      stopComposedStaff();
      if (!composedStaffNotes.length) return;
      let tSec = 0; const spb = 60 / metroBpm;
      composedStaffNotes.forEach((n, idx) => {
        const dur = n.beats * spb;
        staffPlaybackTimers.push(setTimeout(() => {
          playingStaffIndex = idx;
          if (!n.isRest) playFreq(getNoteFreqWithAcc(n.id, n.acc || ''), 'piano', Math.max(0.18, dur * 0.9));
          renderTheorySection();
        }, tSec * 1000));
        tSec += dur;
      });
      staffPlaybackTimers.push(setTimeout(() => { playingStaffIndex = -1; staffPlaybackTimers = []; renderTheorySection(); }, tSec * 1000 + 180));
    }
    function checkSightReadingAnswer(id) {
      if (id === targetGameNote.id) {
        userState.xp += 15; updateDashboardStats();
        if (!targetGameNote.isRest) playNoteName(targetGameNote.id, 'piano', 0.6);
        showToast(`Bravo ! C'était ${targetGameNote.name} (+15 XP)`);
        targetGameNote = pickNextGameItem(); renderTheorySection();
      } else showToast('Ce n’est pas ça, réessaie !');
    }

    function getMeasureUnits(signature) {
      const [numStr, denStr] = String(signature || '4/4').split('/');
      const num = parseInt(numStr, 10) || 4;
      const den = parseInt(denStr, 10) || 4;
      return Math.round(num * (400 / den));
    }

    function buildExpandedStaffSymbols(symbols, signature) {
      const out = [];
      const SCALE = 100;
      const mUnits = getMeasureUnits(signature);
      let bc = 0;

      const REST_DEFS = [
        { units: 400, id: 'pause',        shortName: 'Pause',    sym: '𝄻', beats: 4,    isRest: true },
        { units: 200, id: 'demi_pause',   shortName: '½ Pause',  sym: '𝄼', beats: 2,    isRest: true },
        { units: 100, id: 'soupir',       shortName: 'Soupir',   sym: '𝄽', beats: 1,    isRest: true },
        { units: 50,  id: 'demi_soupir',  shortName: '½ Soupir', sym: '𝄾', beats: 0.5,  isRest: true },
        { units: 25,  id: 'quart_soupir', shortName: '¼ Soupir', sym: '𝄿', beats: 0.25, isRest: true }
      ];

      function splitRestUnits(totalUnits) {
        const res = [];
        let rem = totalUnits;
        for (const d of REST_DEFS) {
          while (rem >= d.units) { res.push({ ...d }); rem -= d.units; }
        }
        return res;
      }

      function splitNoteUnits(noteObj, totalUnits) {
        const res = [];
        let rem = totalUnits;
        for (const v of [400, 200, 100, 50, 25]) {
          while (rem >= v) { res.push({ ...noteObj, beats: v / SCALE }); rem -= v; }
        }
        return res;
      }

      symbols.forEach((n, origIdx) => {
        let left = Math.round((Number(n.beats) || 0) * SCALE);
        while (left > 0) {
          const remaining = mUnits - bc;
          if (left <= remaining) {
            bc += left;
            const barAfter = bc === mUnits;
            if (n.isRest) {
              const parts = splitRestUnits(left);
              parts.forEach((p, idx) => out.push({ ...p, origIdx, barAfter: barAfter && idx === parts.length - 1 }));
            } else {
              out.push({ ...n, beats: left / SCALE, origIdx, barAfter });
            }
            if (barAfter) bc = 0;
            left = 0;
          } else {
            if (n.isRest) {
              const parts = splitRestUnits(remaining);
              parts.forEach((p, idx) => out.push({ ...p, origIdx, barAfter: idx === parts.length - 1 }));
            } else {
              const parts = splitNoteUnits(n, remaining);
              parts.forEach((p, idx) => out.push({ ...p, origIdx, barAfter: idx === parts.length - 1 }));
            }
            left -= remaining;
            bc = 0;
          }
        }
      });

      return out;
    }

    function exportStaffAsBWImage() {
      if (!composedStaffNotes.length) return showToast('La portée est vide.');
      const title = (document.getElementById('staff-export-title')?.value || 'Partition DZ Music').trim();
      const expanded = buildExpandedStaffSymbols(composedStaffNotes, metroSignature);

      const perRow = 12, rows = Math.max(1, Math.ceil(expanded.length / perRow)), rh = 140, headerH = 65;
      const svgW = 780, svgH = headerH + rows * rh + 30;

      let body = `
        <rect x="0" y="0" width="${svgW}" height="${svgH}" fill="#ffffff"/>
        <text x="${svgW / 2}" y="38" text-anchor="middle" font-size="24" font-weight="bold" fill="#000000" font-family="serif">${escHtml(title)}</text>
        <text x="${svgW - 24}" y="38" text-anchor="end" font-size="12" fill="#444444" font-family="sans-serif">${metroBpm} BPM • ${metroSignature}</text>
      `;

      for (let r = 0; r < rows; r++) {
        const yo = headerH + r * rh + 12;
        [20,40,60,80,100].forEach(ly => body += `<line x1="20" y1="${yo+ly}" x2="760" y2="${yo+ly}" stroke="#000000" stroke-width="1.3"/>`);
        body += `<text x="24" y="${yo+92}" font-size="68" fill="#000000" font-family="serif">𝄞</text>`;
        if (r === 0) {
          const [num, den] = metroSignature.split('/');
          body += `<text x="78" y="${yo+54}" text-anchor="middle" font-size="24" font-weight="800" fill="#000000" font-family="serif">${num}</text>`;
          body += `<text x="78" y="${yo+88}" text-anchor="middle" font-size="24" font-weight="800" fill="#000000" font-family="serif">${den}</text>`;
        }
        const slice = expanded.slice(r * perRow, (r + 1) * perRow);
        slice.forEach((n, i) => {
          const gi = r * perRow + i, cx = 122 + i * 52;
          if (n.isRest) {
            if (n.beats >= 4) body += `<rect x="${cx-11}" y="${yo+40}" width="22" height="8" fill="#000000"/>`;
            else if (n.beats >= 2) body += `<rect x="${cx-11}" y="${yo+52}" width="22" height="8" fill="#000000"/>`;
            else body += `<text x="${cx}" y="${yo+74}" text-anchor="middle" font-size="${n.beats>=1?46:42}" fill="#000000" font-family="serif">${n.sym}</text>`;
          } else {
            const cy = yo + n.y;
            if (n.ledger) body += `<line x1="${cx-14}" y1="${cy}" x2="${cx+14}" y2="${cy}" stroke="#000000" stroke-width="1.5"/>`;
            if (n.acc) body += `<text x="${cx-17}" y="${cy+6}" text-anchor="middle" font-size="18" font-weight="bold" fill="#000000">${n.acc==='#'?'♯':'♭'}</text>`;
            body += `<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="6.2" transform="rotate(-15 ${cx} ${cy})" fill="${n.beats>=2?'#ffffff':'#000000'}" stroke="#000000" stroke-width="2.2"/>`;
            if (n.beats < 4) body += `<line x1="${cx+7.5}" y1="${cy}" x2="${cx+7.5}" y2="${cy-34}" stroke="#000000" stroke-width="2"/>`;
            if (n.beats <= 0.5) body += `<path d="M ${cx+7.5} ${cy-34} Q ${cx+19} ${cy-26} ${cx+15} ${cy-15}" fill="none" stroke="#000000" stroke-width="2"/>`;
            if (n.beats === 0.25) body += `<path d="M ${cx+7.5} ${cy-26} Q ${cx+19} ${cy-18} ${cx+15} ${cy-7}" fill="none" stroke="#000000" stroke-width="2"/>`;
          }
          if (n.barAfter && gi < expanded.length - 1) body += `<line x1="${cx+26}" y1="${yo+20}" x2="${cx+26}" y2="${yo+100}" stroke="#000000" stroke-width="1.4"/>`;
        });
      }

      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}">${body}</svg>`;
      const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        const scale = 2, canvas = document.createElement('canvas');
        canvas.width = svgW * scale; canvas.height = svgH * scale;
        const ctx = canvas.getContext('2d');
        ctx.scale(scale, scale); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, svgW, svgH); ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const a = document.createElement('a');
        a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'partition'}.png`;
        a.href = canvas.toDataURL('image/png'); a.click();
        showToast('Partition enregistrée en noir et blanc !');
      };
      img.src = url;
    }

    function renderMultiLineStaffSvg() {
      const expanded = buildExpandedStaffSymbols(composedStaffNotes, metroSignature);
      const perRow = 12, rows = Math.max(1, Math.ceil(expanded.length / perRow)), rh = 140;
      let svg = '';
      for (let r = 0; r < rows; r++) {
        const yo = r * rh + 12;
        [20,40,60,80,100].forEach(ly => svg += `<line x1="20" y1="${yo+ly}" x2="760" y2="${yo+ly}" stroke="#64748b" stroke-width="1.4"/>`);
        svg += `<text x="24" y="${yo+92}" font-size="68" fill="#10b981" font-family="serif">𝄞</text>`;
        if (r === 0) {
          const [num, den] = metroSignature.split('/');
          svg += `<text x="78" y="${yo+54}" text-anchor="middle" font-size="24" font-weight="800" fill="#e2e8f0" font-family="serif">${num}</text>`;
          svg += `<text x="78" y="${yo+88}" text-anchor="middle" font-size="24" font-weight="800" fill="#e2e8f0" font-family="serif">${den}</text>`;
        }
        const slice = expanded.slice(r * perRow, (r + 1) * perRow);
        slice.forEach((n, i) => {
          const gi = r * perRow + i, cx = 122 + i * 52, isActive = n.origIdx === playingStaffIndex;
          if (n.isRest) {
            const rc = isActive ? '#ec4899' : '#fbbf24';
            if (n.beats >= 4) svg += `<rect x="${cx-11}" y="${yo+40}" width="22" height="8" fill="${rc}" rx="1"/>`;
            else if (n.beats >= 2) svg += `<rect x="${cx-11}" y="${yo+52}" width="22" height="8" fill="${rc}" rx="1"/>`;
            else svg += `<text x="${cx}" y="${yo+74}" text-anchor="middle" font-size="${n.beats>=1?46:42}" fill="${rc}" font-family="serif">${n.sym}</text>`;
            svg += `<text x="${cx}" y="${yo+128}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#fbbf24">${n.shortName}</text>`;
          } else {
            const cy = yo + n.y, fill = isActive ? '#ec4899' : (n.beats <= 0.5 ? '#06b6d4' : '#10b981');
            if (n.ledger) svg += `<line x1="${cx-14}" y1="${cy}" x2="${cx+14}" y2="${cy}" stroke="#94a3b8" stroke-width="1.6"/>`;
            if (n.acc) svg += `<text x="${cx-17}" y="${cy+6}" text-anchor="middle" font-size="18" font-weight="bold" fill="${fill}">${n.acc==='#'?'♯':'♭'}</text>`;
            svg += `<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="6.2" transform="rotate(-15 ${cx} ${cy})" fill="${n.beats>=2?'none':fill}" stroke="${fill}" stroke-width="2.4"/>`;
            if (n.beats < 4) svg += `<line x1="${cx+7.5}" y1="${cy}" x2="${cx+7.5}" y2="${cy-34}" stroke="${fill}" stroke-width="2"/>`;
            if (n.beats <= 0.5) svg += `<path d="M ${cx+7.5} ${cy-34} Q ${cx+19} ${cy-26} ${cx+15} ${cy-15}" fill="none" stroke="${fill}" stroke-width="2.2"/>`;
            if (n.beats === 0.25) svg += `<path d="M ${cx+7.5} ${cy-26} Q ${cx+19} ${cy-18} ${cx+15} ${cy-7}" fill="none" stroke="${fill}" stroke-width="2.2"/>`;
            svg += `<text x="${cx}" y="${yo+128}" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#94a3b8">${n.name}${n.acc==='#'?'♯':n.acc==='b'?'♭':''}</text>`;
          }
          if (n.barAfter && gi < expanded.length - 1) svg += `<line x1="${cx+26}" y1="${yo+20}" x2="${cx+26}" y2="${yo+100}" stroke="#475569" stroke-width="1.6"/>`;
        });
      }
      return `<svg viewBox="0 0 780 ${rows*rh+24}" class="w-full h-auto bg-slate-950 rounded-2xl border border-slate-800">${svg}</svg>`;
    }

    function renderTheorySection() {
      const container = document.getElementById('theory-container');
      if (!container) return;
      const bpb = parseInt(metroSignature.split('/')[0], 10) || 4;
      const rhythms = [
        { name:'Ronde', beats:4, sym:'𝅝', desc:'4 tps' }, { name:'Blanche', beats:2, sym:'𝅗𝅥', desc:'2 tps' },
        { name:'Noire', beats:1, sym:'♩', desc:'1 tps' }, { name:'Croche', beats:0.5, sym:'♪', desc:'½ tps' },
        { name:'Double-croche', beats:0.25, sym:'𝅘𝅥𝅯', desc:'¼ tps' }
      ];
      container.innerHTML = `
        <div class="rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-5 shadow-sm">
          <div>
            <span class="text-xs font-extrabold text-purple-500 uppercase">${t('theoryRhythmBadge')}</span>
            <h2 class="font-display text-2xl font-extrabold">${t('theoryRhythmTitle')}</h2>
            <p class="text-xs text-slate-500 mt-1">${t('theoryRhythmDesc')}</p>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
            ${rhythms.map(r => `<button onclick="playNoteName('A4','piano',${(r.beats*60/metroBpm).toFixed(2)})" class="studio-card p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-purple-500 text-center space-y-1">
              <div class="text-3xl text-purple-500">${r.sym}</div><div class="font-extrabold text-sm">${r.name}</div><div class="text-[11px] text-emerald-500 font-bold">${r.desc}</div>
            </button>`).join('')}
          </div>
          <div class="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <span class="text-xs font-extrabold text-amber-500 uppercase">${t('theoryRestsBadge')}</span>
            <h3 class="font-display text-lg font-extrabold">${t('theoryRestsTitle')}</h3>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
              ${STAFF_RESTS.map(rs => `<div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                <div class="text-3xl text-amber-500">${rs.sym}</div><div class="font-extrabold text-xs">${rs.name}</div>
              </div>`).join('')}
            </div>
          </div>
        </div>

        <div class="grid lg:grid-cols-2 gap-6">
          <div class="rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-4">
            <span class="text-xs font-extrabold text-emerald-500 uppercase">${t('theoryWriteBadge')}</span>
            <h3 class="font-display text-xl font-extrabold">${t('theoryWriteTitle')}</h3>
            <p class="text-xs text-slate-500">${t('theoryWriteDesc')}</p>
            <div dir="ltr">
              <svg viewBox="0 0 640 135" class="w-full h-auto bg-slate-950 rounded-2xl border border-slate-800">
                ${[20,40,60,80,100].map(ly => `<line x1="20" y1="${ly}" x2="620" y2="${ly}" stroke="#64748b" stroke-width="1.3"/>`).join('')}
                <text x="24" y="92" font-size="68" fill="#10b981" font-family="serif">𝄞</text>
                ${STAFF_NOTES.map((n, i) => {
                  const cx = 98 + i*44;
                  return `<g onclick="playNoteName('${n.id}','piano',0.7)" class="cursor-pointer">
                    ${n.ledger?`<line x1="${cx-12}" y1="${n.y}" x2="${cx+12}" y2="${n.y}" stroke="#94a3b8" stroke-width="1.5"/>`:''}
                    <ellipse cx="${cx}" cy="${n.y}" rx="7.5" ry="5.5" fill="#10b981"/>
                    <text x="${cx}" y="126" text-anchor="middle" font-size="10" font-weight="bold" fill="#e2e8f0">${n.name}</text>
                  </g>`;
                }).join('')}
              </svg>
            </div>
          </div>
          <div class="rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-4">
            <div class="flex items-center justify-between">
              <div><span class="text-xs font-extrabold text-sky-500 uppercase">${t('gameReadBadge')}</span><h3 class="font-display text-xl font-extrabold">${t('gameReadTitle')}</h3></div>
              <button onclick="targetGameNote=pickNextGameItem();renderTheorySection();" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">${t('changeBtn')}</button>
            </div>
            <p class="text-xs text-slate-500">${t('gameReadDesc')}</p>
            <div dir="ltr">
              <svg viewBox="0 0 360 130" class="w-full h-32 bg-slate-950 rounded-2xl border border-slate-800">
                ${[20,40,60,80,100].map(ly => `<line x1="20" y1="${ly}" x2="340" y2="${ly}" stroke="#64748b" stroke-width="1.4"/>`).join('')}
                <text x="26" y="92" font-size="68" fill="#38bdf8" font-family="serif">𝄞</text>
                ${targetGameNote.isRest ? `<text x="195" y="72" text-anchor="middle" font-size="54" fill="#f59e0b">${targetGameNote.sym}</text>`
                  : `${targetGameNote.ledger?`<line x1="175" y1="${targetGameNote.y}" x2="215" y2="${targetGameNote.y}" stroke="#94a3b8" stroke-width="1.8"/>`:''}<ellipse cx="195" cy="${targetGameNote.y}" rx="10" ry="7.5" fill="#f59e0b"/>`}
              </svg>
            </div>
            <div class="flex flex-wrap gap-1.5" dir="ltr">
              ${STAFF_NOTES.slice(0,10).map(n => `<button onclick="checkSightReadingAnswer('${n.id}')" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-sky-500 hover:text-slate-950 text-xs font-extrabold transition">${n.name}</button>`).join('')}
            </div>
            <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              ${STAFF_RESTS.map(r => `<button onclick="checkSightReadingAnswer('${r.id}')" class="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-slate-950 text-amber-500 text-xs font-extrabold transition">${r.sym} ${r.name}</button>`).join('')}
            </div>
          </div>
        </div>

        <div class="rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-4 shadow-lg">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div><h3 class="font-display text-xl font-extrabold">${t('staffWriteTitle')} (${composedStaffNotes.length}/${MAX_STAFF_SYMBOLS})</h3><p class="text-xs text-slate-500">${t('staffWriteDesc')}</p></div>
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="playComposedStaff()" class="rgb-glow-btn px-4 py-2 rounded-xl text-slate-950 text-xs font-extrabold">▶ ${t('readStaffBtn')}</button>
              <button onclick="stopComposedStaff()" class="px-3 py-2 rounded-xl bg-amber-500/20 text-amber-500 text-xs font-extrabold">■ Stop</button>
              <button onclick="composedStaffNotes.pop();renderTheorySection();" class="px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">${t('undoBtn')}</button>
              <button onclick="stopComposedStaff();editingStaffIndex=-1;composedStaffNotes=[];renderTheorySection();" class="px-3 py-2 rounded-xl bg-rose-500/15 text-rose-500 text-xs font-bold">${t('clearAllBtn')}</button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <input id="staff-export-title" type="text" placeholder="${t('exportTitlePh')}" class="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-emerald-500"/>
            <button onclick="shareComposedStaff()" class="rgb-glow-btn px-4 py-2 rounded-xl text-slate-950 text-xs font-extrabold transition">
              <i class="fa-solid fa-share-nodes me-1"></i> Partager
            </button>
            <button onclick="exportStaffAsBWImage()" class="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-extrabold hover:opacity-90 transition">
              <i class="fa-solid fa-download me-1"></i> ${t('exportBwBtn')}
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-4">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-xs font-bold text-slate-400">${t('durationLbl')}</span>
              ${[{b:4,l:'𝅝 4'},{b:2,l:'𝅗𝅥 2'},{b:1,l:'♩ 1'},{b:0.5,l:'♪ ½'},{b:0.25,l:'𝅘𝅥𝅯 ¼'}].map(d => `<button onclick="selectedBeatDuration=${d.b};renderTheorySection();" class="px-3 py-1 rounded-xl text-xs font-bold ${selectedBeatDuration===d.b?'bg-sky-600 text-white':'bg-slate-100 dark:bg-slate-800'}">${d.l}</button>`).join('')}
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-xs font-bold text-slate-400">${t('accLbl')}</span>
              ${[{a:'',l:'♮'},{a:'#',l:'♯'},{a:'b',l:'♭'}].map(x => `<button onclick="selectedAccidental='${x.a}';renderTheorySection();" class="px-3 py-1 rounded-xl text-sm font-extrabold ${selectedAccidental===x.a?'bg-purple-600 text-white':'bg-slate-100 dark:bg-slate-800'}">${x.l}</button>`).join('')}
            </div>
          </div>
          <div class="space-y-1.5">
            <span class="text-[11px] font-bold text-emerald-500 uppercase">${t('addNoteLbl')}</span>
            <div class="flex flex-wrap gap-1.5" dir="ltr">
              ${STAFF_NOTES.map(n => `<button onclick="addComposedNote('${n.id}')" class="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 hover:text-slate-950 text-emerald-500 text-xs font-extrabold transition">+ ${n.name}${selectedAccidental==='#'?'♯':selectedAccidental==='b'?'♭':''}</button>`).join('')}
            </div>
          </div>
          <div class="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <span class="text-[11px] font-bold text-amber-500 uppercase">${t('addRestLbl')}</span>
            <div class="flex flex-wrap gap-1.5">
              ${STAFF_RESTS.map(r => `<button onclick="addComposedRest('${r.id}')" class="px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-slate-950 text-amber-500 text-xs font-extrabold transition">+ ${r.sym} ${r.name}</button>`).join('')}
            </div>
          </div>
          <div dir="ltr">${renderMultiLineStaffSvg()}</div>
          ${editingStaffIndex !== -1 ? `
            <div class="p-3 rounded-2xl bg-cyan-500/15 border border-cyan-500/40 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="font-bold text-cyan-400">
                <i class="fa-solid fa-pen me-1"></i> Modification de l'élément #${editingStaffIndex + 1} : choisissez sa nouvelle durée, altération, note ou silence ci-dessus.
              </span>
              <button onclick="cancelEditStaffItem()" class="px-3 py-1 rounded-xl bg-slate-800 text-slate-200 font-bold hover:bg-slate-700 transition">
                Annuler
              </button>
            </div>
          ` : ''}
          ${composedStaffNotes.length ? `
            <div class="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <span class="text-[11px] font-bold text-slate-400 uppercase">Notes & silences écrits (${composedStaffNotes.length})</span>
              <div class="flex flex-wrap gap-2 max-h-56 overflow-y-auto pr-1">
                ${composedStaffNotes.map((item, idx) => {
                  const isEditing = idx === editingStaffIndex;
                  const label = item.isRest
                    ? `${item.sym} ${item.shortName || item.name}`
                    : `${item.name}${item.acc === '#' ? '♯' : item.acc === 'b' ? '♭' : ''}`;
                  return `
                    <div class="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs transition ${
                      isEditing
                        ? 'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-500/30'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                    }">
                      <span class="text-[10px] font-mono text-slate-400">#${idx + 1}</span>
                      <span class="font-extrabold ${item.isRest ? 'text-amber-500' : 'text-emerald-500'}">${label}</span>
                      <span class="text-[10px] text-slate-400 font-mono">(${item.beats} tps)</span>
                      <button onclick="startEditStaffItem(${idx})" title="Modifier" class="ms-1 px-2 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500 hover:text-slate-950 text-cyan-500 text-[10px] font-extrabold transition">
                        <i class="fa-solid fa-pen"></i> Modifier
                      </button>
                      <button onclick="deleteStaffItem(${idx})" title="Supprimer" class="px-2 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500 hover:text-white text-rose-500 text-[10px] font-extrabold transition">
                        <i class="fa-solid fa-trash"></i> Supprimer
                      </button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div class="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div>
                <span class="text-[11px] font-extrabold text-cyan-500 uppercase">Bibliothèque Communautaire</span>
                <h4 class="font-display text-lg font-extrabold">Portées Partagées (${sharedScoresList.length})</h4>
              </div>
            </div>
            ${sharedScoresList.length ? `
              <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                ${sharedScoresList.map((sc, idx) => `
                  <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3">
                    <div>
                      <div class="flex items-start justify-between gap-2">
                        <h5 class="font-display font-extrabold text-sm leading-snug">${escHtml(sc.title || 'Sans titre')}</h5>
                        ${sc.uid && sc.uid === window.dzUid ? `
                          <button onclick="removeSharedScore('${escHtml(sc.id || '')}')" class="text-rose-500 hover:text-rose-400 text-xs" title="Supprimer">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        ` : ''}
                      </div>
                      <p class="text-[11px] text-slate-400 mt-1">
                        Par <strong class="text-emerald-500">@${escHtml(sc.author || 'DZ')}</strong>
                        ${sc.ts ? ' • ' + new Date(sc.ts).toLocaleDateString() : ''}
                      </p>
                      <div class="flex flex-wrap gap-1.5 mt-2 text-[10px] font-mono font-bold">
                        <span class="px-2 py-0.5 rounded-lg bg-slate-200 dark:bg-slate-800">${escHtml(sc.signature || '4/4')}</span>
                        <span class="px-2 py-0.5 rounded-lg bg-slate-200 dark:bg-slate-800">${Number(sc.bpm) || 100} BPM</span>
                        <span class="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-500">${Array.isArray(sc.notes) ? sc.notes.length : 0} symboles</span>
                      </div>
                    </div>
                    <div class="flex gap-2">
                      <button onclick="loadSharedScore(${idx}, false)" class="flex-1 px-3 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-[11px] font-extrabold transition">
                        <i class="fa-solid fa-eye me-1"></i> Voir
                      </button>
                      <button onclick="loadSharedScore(${idx}, true)" class="flex-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-extrabold transition">
                        <i class="fa-solid fa-play me-1"></i> Lire
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-dashed border-slate-300 dark:border-slate-700 text-center text-xs text-slate-400">
                Aucune portée partagée pour le moment. Donnez un nom à la vôtre et cliquez sur « Partager » !
              </div>
            `}
          </div>
        </div>

        <div class="rgb-border-card p-6 rounded-3xl bg-slate-900 text-white space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div><span class="text-xs font-extrabold text-amber-400 uppercase">${t('metroSub')}</span><h3 class="font-display text-2xl font-extrabold">${t('metroTitle')} — ${metroBpm} BPM (${metroSignature})</h3></div>
            <div class="flex gap-2">${Array.from({length:bpb}).map(() => `<span class="metro-dot w-4 h-4 rounded-full bg-slate-700 transition"></span>`).join('')}</div>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <input type="range" min="40" max="220" value="${metroBpm}" oninput="metroBpm=+this.value;if(metroRunning){toggleMetronome();toggleMetronome();}else{renderTheorySection();}" class="flex-1 min-w-[180px] accent-cyan-400"/>
            <div class="flex flex-wrap gap-1.5" dir="ltr">${ALL_SIGNATURES.map(s => `<button onclick="metroSignature='${s}';if(metroRunning){toggleMetronome();toggleMetronome();}else{renderTheorySection();}" class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold ${metroSignature===s?'bg-amber-500 text-slate-950':'bg-slate-800'}">${s}</button>`).join('')}</div>
            <button onclick="toggleMetronome()" class="px-5 py-2.5 rounded-2xl text-xs font-extrabold ${metroRunning?'bg-rose-600':'rgb-glow-btn text-slate-950'}">${metroRunning?t('metroStop'):t('metroStart')}</button>
          </div>
        </div>`;
    }

    // =========================================================================
    // 6. ACADÉMIE (28 COURS, 28 PHOTOS UNIQUES, 3 LANGUES, ZÉRO AUDIO)
    // =========================================================================
    const ACADEMY_COURSES = [
      {
        id:'cest-quoi-la-musique', cat:'INT', level:{fr:'Fondations • Niveau 1',en:'Foundations • Level 1',ar:'الأساسيات • المستوى 1'}, icon:'fa-wave-square',
        gradient:'from-sky-500 via-cyan-500 to-blue-600',
        photo:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"C'est quoi la Musique ? (Science, Art & 3 Piliers)", en:"What Is Music? (Science, Art & 3 Pillars)", ar:"ما هي الموسيقى؟ (العلم والفن والركائز الثلاث)" },
        summary:{
          fr:"Définition physique et artistique, 4 paramètres acoustiques du son (Hz, durée, dB, timbre) et les 3 piliers fondamentaux.",
          en:"Physical and artistic definition, the 4 acoustic parameters of sound (Hz, duration, dB, timbre) and the 3 pillars.",
          ar:"التعريف الفيزيائي والفني للموسيقى، الخصائص الأربع للصوت (التردد، المدة، الشدة، الطابع) والركائز الثلاث الأساسية."
        },
        chapters:{
          fr:[
            {h:'1. Physique du son & fréquences',p:"Un son musical naît d'une vibration régulière et périodique de l'air, mesurée en Hertz (Hz). Le La4 de référence vibre à 440 Hz. Chaque octave supérieure double exactement la fréquence (La3 = 220 Hz, La4 = 440 Hz, La5 = 880 Hz). L'oreille humaine perçoit de 20 Hz à 20 000 Hz."},
            {h:'2. Les 4 paramètres fondamentaux',p:"La Hauteur distingue le grave de l'aigu. La Durée organise le son dans le temps. L'Intensité définit le volume et les nuances (pp, p, mf, f, ff). Le Timbre est la signature acoustique unique d'un instrument ou d'une voix."},
            {h:'3. Les 3 piliers de l’art musical',p:"Le Rythme structure l'énergie temporelle. La Mélodie trace une ligne horizontale chantable. L'Harmonie superpose verticalement plusieurs sons (accords) pour créer tension et résolution."}
          ],
          en:[
            {h:'1. Physics of Sound & Frequencies',p:"A musical sound is born from a regular, periodic vibration of air measured in Hertz (Hz). Reference A4 vibrates at 440 Hz. Each higher octave doubles the frequency (A3 = 220 Hz, A4 = 440 Hz, A5 = 880 Hz). Humans hear from 20 Hz to 20,000 Hz."},
            {h:'2. The 4 Fundamental Parameters',p:"Pitch distinguishes low from high. Duration organizes sound in time. Dynamics control volume and expression (pp, p, mf, f, ff). Timbre is the unique acoustic signature of an instrument or voice."},
            {h:'3. The 3 Pillars of Music',p:"Rhythm structures time and groove. Melody forms a singable horizontal line. Harmony stacks vertical tones (chords) to create tension and release."}
          ],
          ar:[
            {h:'1. فيزياء الصوت والترددات',p:"ينشأ الصوت الموسيقي من اهتزاز منتظم ودوري للهواء يُقاس بالهرتز (Hz). نغمة La4 المرجعية تهتز عند 440 هرتز، وكل أوكتاف أعلى يضاعف التردد تماماً. تسمع الأذن البشرية بين 20 و20,000 هرتز."},
            {h:'2. الخصائص الأربع الأساسية للصوت',p:"الارتفاع يميّز الصوت الغليظ من الحاد. المدة تنظم الصوت في الزمن. الشدة تحدد قوة الصوت وتدرجاته (pp إلى ff). الطابع هو البصمة الصوتية الفريدة لكل آلة أو صوت."},
            {h:'3. الركائز الثلاث للفن الموسيقي',p:"الإيقاع ينظم الطاقة الزمنية. اللحن يرسم خطاً أفقياً قابلاً للغناء. الهارموني يركّب عدة أصوات عمودياً (كوردات) لصنع التوتر والاستقرار."}
          ]
        }
      },
      {
        id:'differents-types-musique', cat:'INT', level:{fr:'Panorama Mondial & DZ',en:'World & DZ Overview',ar:'نظرة عالمية وجزائرية'}, icon:'fa-earth-africa',
        gradient:'from-emerald-500 via-teal-500 to-cyan-600',
        photo:'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Les Genres Musicaux (Monde & Algérie)", en:"Music Genres (World & Algeria)", ar:"الأنماط الموسيقية (العالم والجزائر)" },
        summary:{
          fr:"Classique, Jazz, Blues, Rock, Pop, Électro et le grand patrimoine algérien (Chaâbi, Andalou, Raï, Kabyle, Gnawa, Staïfi).",
          en:"Classical, Jazz, Blues, Rock, Pop, Electronic and the rich Algerian heritage (Chaâbi, Andalusian, Raï, Kabyle, Gnawa, Staïfi).",
          ar:"الكلاسيكية، الجاز، البلوز، الروك، البوب والتراث الجزائري الأصيل (الشعبي، الأندلسي، الراي، القبائلي، الديوان، السطايفي)."
        },
        chapters:{
          fr:[
            {h:'1. Musiques savantes & traditionnelles',p:"La musique classique traverse les époques Baroque (Bach), Classique (Mozart, Beethoven), Romantique (Chopin) et Moderne. L'andalou algérien perpétue la Nouba à travers le Malouf, le Gharnati et la Sanaâ."},
            {h:'2. Musiques modernes internationales',p:"Le Blues (12 mesures, pentatonique) a enfanté le Jazz (swing, accords enrichis, improvisation), le Rock, la Soul, le Funk, le Reggae, le Hip-Hop et l'Électro."},
            {h:'3. Panorama du patrimoine algérien',p:"Chaâbi (El Anka, Dahmane El Harrachi), Raï (Khaled, Mami, Hasni), Kabyle (Idir, Matoub, Aït Menguellet), Staïfi, Chaoui des Aurès, Targui du Hoggar et Diwan du Sud."}
          ],
          en:[
            {h:'1. Classical & Traditional Music',p:"Western classical music spans Baroque (Bach), Classical (Mozart, Beethoven), Romantic (Chopin) and Modern eras. Algerian Andalusian music preserves the Nouba across Malouf, Gharnati and Sanaâ schools."},
            {h:'2. Modern International Genres',p:"Blues (12-bar form, pentatonic) gave birth to Jazz (swing, extended chords, improvisation), Rock, Soul, Funk, Reggae, Hip-Hop and Electronic music."},
            {h:'3. Algerian Heritage Panorama',p:"Chaâbi (El Anka, Dahmane El Harrachi), Raï (Khaled, Mami, Hasni), Kabyle (Idir, Matoub, Aït Menguellet), Staïfi, Chaoui, Tuareg and southern Diwan."}
          ],
          ar:[
            {h:'1. الموسيقى العالمة والتقليدية',p:"تمتد الكلاسيكية عبر الباروك (باخ)، الكلاسيكية (موتسارت، بيتهوفن)، الرومانسية (شوبان) والحديثة. بينما يحفظ الأندلسي الجزائري النوبة عبر مدارس المالوف والغرناطي والصنعة."},
            {h:'2. الأنماط العالمية الحديثة',p:"أنجب البلوز (12 ميزاناً) كلاً من الجاز (السوينغ والكوردات الممتدة)، الروك، السول، الفانك، الريغي، الهيب هوب والموسيقى الإلكترونية."},
            {h:'3. بانوراما التراث الجزائري',p:"الشعبي (العنقة، دحمان الحراشي)، الراي (خالد، مامي، حسني)، القبائلي (إيدير، معطوب، آيت منقلات)، السطايفي، الشاوي، التارقي والديوان."}
          ]
        }
      },
      {
        id:'familles-instruments', cat:'INT', level:{fr:'Organologie',en:'Organology',ar:'علم الآلات'}, icon:'fa-guitar',
        gradient:'from-amber-500 via-orange-500 to-red-500',
        photo:'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Les Grandes Familles d'Instruments", en:"Instrument Families", ar:"العائلات الكبرى للآلات الموسيقية" },
        summary:{
          fr:"Cordes (frottées, pincées, frappées), Vents (bois, cuivres), Percussions et lutherie algérienne.",
          en:"Strings (bowed, plucked, struck), Winds (woodwinds, brass), Percussion and Algerian lutherie.",
          ar:"الآلات الوترية، الهوائية (الخشبية والنحاسية)، الإيقاعية والآلات التقليدية الجزائرية."
        },
        chapters:{
          fr:[
            {h:'1. La famille des cordes',p:"Frottées (violon, alto, violoncelle, contrebasse), pincées (guitare, mandole, oud, kanoun, guembri) et frappées (piano)."},
            {h:'2. La famille des vents',p:"Les bois (flûte, gasba, clarinette, hautbois, saxophone) et les cuivres (trompette, trombone, cor d'harmonie, tuba)."},
            {h:'3. Percussions & lutherie DZ',p:"Membranophones (derbouka, bendir, tar, batterie) et idiophones (qraqebs, cymbales), complétés par les synthétiseurs et samplers."}
          ],
          en:[
            {h:'1. The String Family',p:"Bowed (violin, viola, cello, double bass), plucked (guitar, mandole, oud, qanun, guembri) and struck (piano)."},
            {h:'2. The Wind Family',p:"Woodwinds (flute, gasba, clarinet, oboe, saxophone) and brass (trumpet, trombone, French horn, tuba)."},
            {h:'3. Percussion & DZ Lutherie',p:"Membranophones (darbuka, bendir, tar, drums) and idiophones (qraqebs, cymbals), alongside modern synthesizers and samplers."}
          ],
          ar:[
            {h:'1. عائلة الآلات الوترية',p:"المقوسة (الكمان، الفيولا، التشيلو، الكونترباس)، المنقورة (الغيتار، المندول، العود، القانون، القنبري) والمطروقة (البيانو)."},
            {h:'2. عائلة الآلات الهوائية',p:"الخشبية (الفلوت، القصبة، الكلارينيت، الأوبوا، الساكسفون) والنحاسية (الترومبيت، الترومبون، الكورنو، التوبا)."},
            {h:'3. الإيقاعات والصناعة الجزائرية',p:"الجلدية (الدربوكة، البندير، الطار، الدرامز) والمعدنية (القراقب، الصنوج) إضافة إلى السينثسيزر."}
          ]
        }
      },
      {
        id:'ton-et-demi-ton', cat:'INT', level:{fr:'Base Essentielle',en:'Core Foundation',ar:'أساس جوهري'}, icon:'fa-sliders',
        gradient:'from-violet-500 via-purple-500 to-fuchsia-600',
        photo:'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Le Ton, le Demi-ton & le Quart de ton", en:"Tone, Semitone & Quarter Tone", ar:"البعد، نصف البعد وربع التون" },
        summary:{
          fr:"Demi-tons naturels (Mi-Fa, Si-Do), tons entiers, altérations et demi-bémol oriental.",
          en:"Natural semitones (E-F, B-C), whole tones, accidentals and the oriental half-flat.",
          ar:"أنصاف الأبعاد الطبيعية (Mi-Fa, Si-Do)، الأبعاد الكاملة، علامات التحويل وربع التون الشرقي."
        },
        chapters:{
          fr:[
            {h:'1. Le demi-ton & le ton entier',p:"L'octave occidentale compte 12 demi-tons égaux. 1 demi-ton = 100 cents (1 touche voisine au piano, 1 case à la guitare). 1 ton = 2 demi-tons."},
            {h:'2. Demi-tons naturels & altérations',p:"Mi–Fa et Si–Do forment naturellement un demi-ton. Le dièse (♯) hausse d'un demi-ton, le bémol (♭) abaisse d'un demi-ton, le bécarre (♮) annule."},
            {h:'3. Le quart de ton oriental (½♭)',p:"Il abaisse une note de 50 cents, créant la couleur caractéristique des maqâmât Rast, Bayati et Sikah."}
          ],
          en:[
            {h:'1. Semitone & Whole Tone',p:"The Western octave has 12 equal semitones. 1 semitone = 100 cents (1 adjacent piano key or 1 guitar fret). 1 whole tone = 2 semitones."},
            {h:'2. Natural Semitones & Accidentals',p:"E–F and B–C are naturally one semitone apart. Sharp (♯) raises by a semitone, flat (♭) lowers by a semitone, natural (♮) cancels."},
            {h:'3. The Oriental Quarter Tone (½♭)',p:"Lowers a note by 50 cents, giving Rast, Bayati and Sikah their signature expressive color."}
          ],
          ar:[
            {h:'1. نصف البعد والبعد الكامل',p:"يتكون الأوكتاف الغربي من 12 نصف بعد متساوي. نصف البعد = 100 سنت (مفتاح مجاور في البيانو أو خانة في الغيتار). البعد الكامل = نصفَي بعد."},
            {h:'2. أنصاف الأبعاد الطبيعية وعلامات التحويل',p:"بين Mi–Fa وبين Si–Do يوجد طبيعياً نصف بعد فقط. الدييز (♯) يرفع بنصف بعد، البيمول (♭) يخفض بنصف بعد، والبيكار (♮) يلغي التحويل."},
            {h:'3. ربع التون الشرقي (½♭)',p:"يخفض النغمة بمقدار 50 سنت، وهو سر التعبير في مقامات الراست والبياتي والسيكاه."}
          ]
        }
      },
      {
        id:'rythme-tempo-mesures', cat:'INT', level:{fr:'Rythme & Métrique',en:'Rhythm & Meter',ar:'الإيقاع والميزان'}, icon:'fa-stopwatch',
        gradient:'from-rose-500 via-pink-500 to-fuchsia-500',
        photo:'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Rythme, Tempo (BPM) & Mesures (2/4, 3/4, 4/4, 6/8)", en:"Rhythm, Tempo (BPM) & Time Signatures", ar:"الإيقاع، السرعة (BPM) والموازين" },
        summary:{
          fr:"Pulsation, vitesses en BPM, mesures binaires/ternaires, syncopes et balancement 6/8 DZ.",
          en:"Pulse, BPM speeds, binary and ternary meters, syncopation and the Algerian 6/8 groove.",
          ar:"النبض الإيقاعي، السرعات، الموازين الثنائية والثلاثية والميزان القبائلي 6/8."
        },
        chapters:{
          fr:[
            {h:'1. Pulsation & échelle de Tempo',p:"Mesuré en BPM : Largo (40–60), Adagio (66–76), Andante (76–108), Moderato (108–120), Allegro (120–168), Presto (168+)."},
            {h:'2. Lire un chiffrage de mesure',p:"Le chiffre du haut donne le nombre de temps/subdivisions, celui du bas l'unité (4 = noire, 8 = croche). 3/4 = valse, 4/4 = Pop/Maqsoum."},
            {h:'3. Binaire vs Ternaire & syncope',p:"Binaire (2/4, 4/4) divise par 2. Ternaire (6/8, 12/8) divise par 3. La syncope déplace l'accent sur un temps faible."}
          ],
          en:[
            {h:'1. Pulse & Tempo Scale',p:"Measured in BPM: Largo (40–60), Adagio (66–76), Andante (76–108), Moderato (108–120), Allegro (120–168), Presto (168+)."},
            {h:'2. Reading Time Signatures',p:"Top number = beats/subdivisions per bar; bottom number = unit (4 = quarter note, 8 = eighth note). 3/4 = waltz, 4/4 = Pop/Maqsoum."},
            {h:'3. Binary vs Ternary & Syncopation',p:"Binary (2/4, 4/4) divides by 2; ternary (6/8, 12/8) divides by 3. Syncopation accents weak beats."}
          ],
          ar:[
            {h:'1. النبض ومقياس السرعة',p:"يُقاس بـ BPM: Largo (40-60)، Adagio (66-76)، Andante (76-108)، Moderato (108-120)، Allegro (120-168)، Presto (168+)."},
            {h:'2. قراءة الميزان الموسيقي',p:"الرقم العلوي يحدد عدد الأزمنة في المازورة، والسفلي يحدد الوحدة (4 = سوداء، 8 = ذات السن). 3/4 للفالس و4/4 للبوب والمقسوم."},
            {h:'3. الثنائي والثلاثي والسنكوب',p:"الثنائي (2/4 و4/4) يقسم الزمن إلى 2، والثلاثي (6/8 و12/8) يقسمه إلى 3. السنكوب ينقل النبرة إلى زمن ضعيف."}
          ]
        }
      },
      {
        id:'solfege-complet', cat:'INT', level:{fr:'Débutant → Avancé',en:'Beginner → Advanced',ar:'مبتدئ ← متقدم'}, icon:'fa-music',
        gradient:'from-indigo-500 via-blue-500 to-cyan-500',
        photo:'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Solfège Complet : Portée, Clés, Silences & Armures", en:"Complete Solfege: Staff, Clefs, Rests & Key Signatures", ar:"الصولفيج الكامل: المدرج، المفاتيح، الصمت والدليل" },
        summary:{
          fr:"5 lignes, clés de Sol & Fa, valeurs de notes/silences et ordre des dièses et bémols.",
          en:"5 lines, Treble & Bass clefs, note/rest durations and order of sharps/flats.",
          ar:"الأسطر الخمسة، مفتاح صول وفا، قيم النوتات وعلامات الصمت وترتيب الدييز والبيمول."
        },
        chapters:{
          fr:[
            {h:'1. La portée & les clés',p:"5 lignes et 4 interlignes. La Clé de Sol (𝄞) fixe Sol4 sur la 2e ligne ; la Clé de Fa (𝄢) fixe Fa3 sur la 4e ligne."},
            {h:'2. Notes & silences',p:"Ronde = Pause (4 tps), Blanche = Demi-pause (2 tps), Noire = Soupir (1 tps), Croche = Demi-soupir (½ tps). Le point ajoute la moitié de la valeur."},
            {h:'3. Ordre des altérations',p:"Dièses : Fa – Do – Sol – Ré – La – Mi – Si. Bémols : Si – Mi – La – Ré – Sol – Do – Fa."}
          ],
          en:[
            {h:'1. Staff & Clefs',p:"5 lines and 4 spaces. Treble clef (𝄞) fixes G4 on line 2; Bass clef (𝄢) fixes F3 on line 4."},
            {h:'2. Notes & Rests',p:"Whole = 4 beats, Half = 2 beats, Quarter = 1 beat, Eighth = ½ beat. A dot adds half the note's duration."},
            {h:'3. Order of Sharps & Flats',p:"Sharps: F–C–G–D–A–E–B. Flats: B–E–A–D–G–C–F."}
          ],
          ar:[
            {h:'1. المدرج والمفاتيح',p:"يتكون المدرج من 5 أسطر و4 فراغات. مفتاح صول يحدد نغمة Sol4 على السطر الثاني، ومفتاح فا يحدد Fa3 على السطر الرابع."},
            {h:'2. النوتات وعلامات الصمت',p:"المستديرة (4)، البيضاء (2)، السوداء (1)، ذات السن (½). النقطة تضيف نصف قيمة العلامة."},
            {h:'3. ترتيب علامات الدليل',p:"الدييز: فا - دو - صول - ري - لا - مي - سي. البيمول: سي - مي - لا - ري - صول - دو - فا."}
          ]
        }
      },
      {
        id:'intervalles-complets', cat:'INT', level:{fr:'Théorie Avancée',en:'Advanced Theory',ar:'نظريات متقدمة'}, icon:'fa-ruler-horizontal',
        gradient:'from-cyan-500 via-sky-500 to-indigo-600',
        photo:'https://images.unsplash.com/photo-1514119412350-e174d90dc280?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Les Intervalles (Seconde à Octave)", en:"Intervals (Second to Octave)", ar:"المسافات الموسيقية (من الثانية إلى الأوكتاف)" },
        summary:{
          fr:"Reconnaître et qualifier chaque intervalle (majeur, mineur, juste, augmenté, diminué).",
          en:"Recognize and qualify every interval (major, minor, perfect, augmented, diminished).",
          ar:"تحديد وحساب كل مسافة موسيقية (كبيرة، صغيرة، تامة، زائدة، ناقصة)."
        },
        chapters:{
          fr:[
            {h:'1. Justes vs Majeurs/Mineurs',p:"Unisson (0), Quarte (5), Quinte (7) et Octave (12 ½-tons) sont Justes. 2nde, 3ce, 6te et 7e sont Majeures ou Mineures."},
            {h:'2. Le Triton',p:"Exactement 6 demi-tons (4te augmentée / 5te diminuée). Crée une forte tension qui résout vers la tonique (G7 → C)."},
            {h:'3. Renversements (Règle des 9)',p:"En renversant un intervalle, la somme vaut 9 (2nde ↔ 7e, 3ce ↔ 6te, 4te ↔ 5te). Majeur devient Mineur."}
          ],
          en:[
            {h:'1. Perfect vs Major/Minor',p:"Unison (0), 4th (5), 5th (7) and Octave (12 semitones) are Perfect. 2nd, 3rd, 6th and 7th are Major or Minor."},
            {h:'2. The Tritone',p:"6 semitones (augmented 4th / diminished 5th). Creates strong tension resolving to the tonic (G7 → C)."},
            {h:'3. Inversions (Rule of 9)',p:"Inverted intervals add up to 9 (2nd ↔ 7th, 3rd ↔ 6th, 4th ↔ 5th). Major flips to Minor."}
          ],
          ar:[
            {h:'1. التامة مقابل الكبيرة والصغيرة',p:"الواحدة (0)، الرابعة (5)، الخامسة (7) والأوكتاف (12 نصف بعد) تامة. الثانية والثالثة والسادسة والسابعة كبيرة أو صغيرة."},
            {h:'2. التريتون (Tritone)',p:"6 أنصاف أبعاد (رابعة زائدة أو خامسة ناقصة). يصنع توتراً قوياً يستقر نحو الأساس (G7 → C)."},
            {h:'3. الانقلابات (قاعدة الرقم 9)',p:"مجموع المسافة ومقلوبها يساوي 9 دائماً. الكبيرة تنقلب إلى صغيرة والتامة تبقى تامة."}
          ]
        }
      },
      {
        id:'harmonie-accords', cat:'INT', level:{fr:'Intermédiaire',en:'Intermediate',ar:'متوسط'}, icon:'fa-layer-group',
        gradient:'from-teal-500 via-emerald-500 to-green-600',
        photo:'https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Harmonie & Construction des 72 Accords", en:"Harmony & Building 72 Chords", ar:"الهارموني وبناء 72 كورد" },
        summary:{
          fr:"Formules des gammes majeure/mineure, triades, tétrades, accords suspendus et renversements.",
          en:"Formulas for major/minor scales, triads, seventh chords, suspended chords and inversions.",
          ar:"قواعد السلالم الكبيرة والصغيرة، الكوردات الثلاثية والرباعية والانقلابات."
        },
        chapters:{
          fr:[
            {h:'1. Gammes majeures & mineures',p:"Majeure : T-T-½-T-T-T-½. Mineure naturelle : T-½-T-T-½-T-T. Harmonique : 7e degré élevé d'un demi-ton."},
            {h:'2. Formules des accords',p:"Majeur = 1-3M-5 | Mineur = 1-3m-5 | Diminué = 1-3m-5d | Augmenté = 1-3M-5# | 7e = 1-3M-5-7m | Maj7 = 1-3M-5-7M."},
            {h:'3. Renversements',p:"Placer la tierce ou la quinte à la basse réduit les déplacements des doigts et rend les enchaînements fluides."}
          ],
          en:[
            {h:'1. Major & Minor Scales',p:"Major: W-W-H-W-W-W-H. Natural minor: W-H-W-W-H-W-W. Harmonic minor raises the 7th degree by a semitone."},
            {h:'2. Chord Formulas',p:"Major = 1-3-5 | Minor = 1-b3-5 | Dim = 1-b3-b5 | Aug = 1-3-#5 | Dom7 = 1-3-5-b7 | Maj7 = 1-3-5-7."},
            {h:'3. Inversions',p:"Putting the 3rd or 5th in the bass minimizes hand jumps and creates smooth voice leading."}
          ],
          ar:[
            {h:'1. السلالم الكبيرة والصغيرة',p:"الكبير: بعد-بعد-نصف-بعد-بعد-بعد-نصف. الصغير الطبيعي: بعد-نصف-بعد-بعد-نصف-بعد-بعد."},
            {h:'2. قواعد الكوردات',p:"الكبير = 1-3M-5 | الصغير = 1-3m-5 | الناقص = 1-3m-5d | السابع = 1-3M-5-7m."},
            {h:'3. الانقلابات',p:"وضع الثالثة أو الخامسة في الباص يجعل حركة الأصابع سلسة والانتقالات احترافية."}
          ]
        }
      },
      {
        id:'cercle-des-quintes', cat:'INT', level:{fr:'Harmonie Clé',en:'Key Harmony',ar:'هارموني أساسي'}, icon:'fa-compass',
        gradient:'from-fuchsia-500 via-purple-500 to-indigo-600',
        photo:'https://images.unsplash.com/photo-1460036521480-ff49c08c2781?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Le Cercle des Quintes & Transposition", en:"The Circle of Fifths & Transposition", ar:"دائرة الخماسيات وتغيير الطبقة" },
        summary:{
          fr:"Maîtrisez toutes les tonalités, les relatifs mineurs et la transposition.",
          en:"Master all key signatures, relative minors and transposition.",
          ar:"أتقن جميع المقامات والسلالم النسبية وتغيير الطبقة الموسيقية."
        },
        chapters:{
          fr:[
            {h:'1. Dièses & Bémols',p:"Sens horaire (+1♯) : Do → Sol → Ré → La → Mi → Si. Sens anti-horaire (+1♭) : Do → Fa → Si♭ → Mi♭ → La♭."},
            {h:'2. Relatifs mineurs',p:"Situé 3 demi-tons sous la tonalité majeure : Do Maj ↔ La min, Sol Maj ↔ Mi min, Fa Maj ↔ Ré min."},
            {h:'3. Transposition rapide',p:"Raisonnez en degrés romains (I – V – vi – IV) pour transposer instantanément dans n'importe quelle tonalité."}
          ],
          en:[
            {h:'1. Sharps & Flats',p:"Clockwise (+1♯): C → G → D → A → E → B. Counter-clockwise (+1♭): C → F → Bb → Eb → Ab."},
            {h:'2. Relative Minors',p:"3 semitones below the major key: C Maj ↔ A min, G Maj ↔ E min, F Maj ↔ D min."},
            {h:'3. Quick Transposition',p:"Think in Roman numerals (I – V – vi – IV) to transpose any song instantly."}
          ],
          ar:[
            {h:'1. الدييز والبيمول',p:"مع عقارب الساعة (+1♯): Do → Sol → Ré → La → Mi. عكسها (+1♭): Do → Fa → Si♭ → Mi♭."},
            {h:'2. السلم الصغير النسبي',p:"يقع أسفل الكبير بثلاثة أنصاف أبعاد: Do Maj ↔ La min وSol Maj ↔ Mi min."},
            {h:'3. تغيير الطبقة بسرعة',p:"فكر بالدرجات الرومانية (I – V – vi – IV) لنقل أي أغنية فوراً إلى طبقة جديدة."}
          ]
        }
      },
      {
        id:'progressions-accords-composition', cat:'INT', level:{fr:'Composition',en:'Songwriting',ar:'التأليف'}, icon:'fa-pen-nib',
        gradient:'from-pink-500 via-rose-500 to-orange-500',
        photo:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Progressions d'Accords & Structure de Chanson", en:"Chord Progressions & Song Structure", ar:"تتابعات الكوردات وهيكلة الأغنية" },
        summary:{
          fr:"Les 7 degrés harmoniques, suite Pop I-V-vi-IV, cadence andalouse (Am-G-F-E) et architecture.",
          en:"The 7 harmonic degrees, Pop I-V-vi-IV, Andalusian cadence (Am-G-F-E) and song architecture.",
          ar:"الدرجات السبع، الكادانس الأندلسي (Am-G-F-E) وبناء الأغنية."
        },
        chapters:{
          fr:[
            {h:'1. Cadence andalouse',p:"La suite descendante i – VII – VI – V7 (Am → G → F → E7) est un pilier du Chaâbi, du Raï et du Flamenco."},
            {h:'2. Progressions Pop',p:"I – V – vi – IV (C–G–Am–F), vi – IV – I – V (Am–F–C–G) et I – vi – IV – V (C–Am–F–G)."},
            {h:'3. Structure équilibrée',p:"Intro → Couplet → Pré-refrain → Refrain → Couplet 2 → Refrain → Pont → Refrain final → Outro."}
          ],
          en:[
            {h:'1. Andalusian Cadence',p:"Descending i – VII – VI – V7 (Am → G → F → E7) is essential in Chaâbi, Raï and Flamenco."},
            {h:'2. Pop Progressions',p:"I – V – vi – IV (C–G–Am–F), vi – IV – I – V (Am–F–C–G) and I – vi – IV – V (C–Am–F–G)."},
            {h:'3. Song Architecture',p:"Intro → Verse → Pre-Chorus → Chorus → Verse 2 → Chorus → Bridge → Final Chorus → Outro."}
          ],
          ar:[
            {h:'1. الكادانس الأندلسي',p:"التتابع النازل (Am → G → F → E7) هو أساس الشعبي والراي والفلامنكو."},
            {h:'2. تتابعات البوب العالمية',p:"I–V–vi–IV (C–G–Am–F) و vi–IV–I–V (Am–F–C–G)."},
            {h:'3. هيكلة الأغنية',p:"مقدمة ← كوبليه ← ما قبل اللازمة ← لازمة ← جسر موسيقي ← خاتمة."}
          ]
        }
      },
      {
        id:'guide-complet-piano', cat:'INT', level:{fr:'Pratique Piano',en:'Piano Practice',ar:'تطبيق البيانو'}, icon:'fa-keyboard',
        gradient:'from-slate-600 via-sky-700 to-cyan-600',
        photo:'https://images.unsplash.com/photo-1513883049090-30b2849c1c6f?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Guide Complet du Piano (Posture & Doigtés)", en:"Complete Piano Guide (Posture & Fingerings)", ar:"الدليل الشامل للبيانو (الوضعية والترقيم)" },
        summary:{
          fr:"Ergonomie, doigtés 1 à 5, passage du pouce, pédale sustain et indépendance des mains.",
          en:"Ergonomics, 1-5 fingerings, thumb crossing, sustain pedal and hand independence.",
          ar:"وضعية الجلوس، ترقيم الأصابع، دواسة الاستمرار واستقلالية اليدين."
        },
        chapters:{
          fr:[
            {h:'1. Posture & souplesse',p:"Dos droit, épaules relâchées, avant-bras parallèles au clavier et doigts légèrement arrondis."},
            {h:'2. Doigtés standards',p:"Pouce=1 à Auriculaire=5. Do majeur main droite : 1-2-3-(pouce)-1-2-3-4-5."},
            {h:'3. Pédale sustain',p:"Relevez et ré-enfoncez la pédale forte exactement à chaque changement d'accord."}
          ],
          en:[
            {h:'1. Posture & Relaxation',p:"Straight back, relaxed shoulders, forearms parallel to keys and gently curved fingers."},
            {h:'2. Standard Fingerings',p:"Thumb=1 to Pinky=5. C major right hand: 1-2-3-(thumb under)-1-2-3-4-5."},
            {h:'3. Sustain Pedal',p:"Lift and re-press the sustain pedal right on each chord change for a clean sound."}
          ],
          ar:[
            {h:'1. الوضعية والاسترخاء',p:"ظهر مستقيم، أكتاف مسترخية وأصابع مقوّسة قليلاً فوق المفاتيح."},
            {h:'2. ترقيم الأصابع القياسي',p:"الإبهام=1 إلى الخنصر=5. سلم دو الكبير باليد اليمنى: 1-2-3-1-2-3-4-5."},
            {h:'3. دواسة الاستمرار',p:"ارفع الدواسة وأعد ضغطها عند كل تغيير للكورد لتفادي تداخل الأصوات."}
          ]
        }
      },
      {
        id:'guide-complet-guitare', cat:'INT', level:{fr:'Pratique Guitare',en:'Guitar Practice',ar:'تطبيق الغيتار'}, icon:'fa-guitar',
        gradient:'from-emerald-600 via-green-600 to-lime-600',
        photo:'https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Guide Complet de la Guitare (Accords & Strumming)", en:"Complete Guitar Guide (Chords & Strumming)", ar:"الدليل الشامل للغيتار (الكوردات والريتم)" },
        summary:{
          fr:"Accordage standard, strumming Pop, fingerpicking, capodastre et accords barrés.",
          en:"Standard tuning, Pop strumming, fingerpicking, capo and barre chords.",
          ar:"الدوزان القياسي، أنماط الضرب، الفينجربيكينج والكابو."
        },
        chapters:{
          fr:[
            {h:'1. Accordage standard',p:"Du grave à l'aigu : E2 – A2 – D3 – G3 – B3 – E4. Placez les doigts juste derrière la frette."},
            {h:'2. Rythmiques (Strumming)',p:"Pop 4/4 : Bas – Bas – Haut – Haut – Bas – Haut. Gardez le poignet fluide comme un pendule."},
            {h:'3. Capodastre & barrés',p:"Les barrés (F, Bm) se déplacent sur tout le manche. Le capodastre transpose les accords ouverts."}
          ],
          en:[
            {h:'1. Standard Tuning',p:"Low to high: E2 – A2 – D3 – G3 – B3 – E4. Press right behind the fret wire."},
            {h:'2. Strumming Patterns',p:"Pop 4/4: Down – Down – Up – Up – Down – Up with a relaxed pendulum wrist."},
            {h:'3. Capo & Barre Chords',p:"Moveable barre shapes (F, Bm) cover every key; a capo transposes open shapes instantly."}
          ],
          ar:[
            {h:'1. الدوزان القياسي',p:"من الغليظ إلى الحاد: E2–A2–D3–G3–B3–E4 واضغط خلف الفريت مباشرة."},
            {h:'2. أنماط الضرب (Strumming)',p:"البوب 4/4: أسفل-أسفل-أعلى-أعلى-أسفل-أعلى مع معصم مرن."},
            {h:'3. الكابو والكوردات المغلقة',p:"الأشكال المغلقة (F وBm) تنزلق على كل الرقبة، والكابو ينقل الطبقة فوراً."}
          ]
        }
      },
      {
        id:'improvisation-solos', cat:'INT', level:{fr:'Créativité',en:'Creativity',ar:'الإبداع'}, icon:'fa-wand-magic-sparkles',
        gradient:'from-amber-500 via-yellow-500 to-orange-500',
        photo:'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Improvisation & Gamme Pentatonique", en:"Improvisation & Pentatonic Scale", ar:"الارتجال والسلم الخماسي" },
        summary:{
          fr:"Construire des solos expressifs avec la pentatonique mineure, la gamme Blues et le phrasé.",
          en:"Build expressive solos using the minor pentatonic, Blues scale and phrasing.",
          ar:"بناء صولوهات معبرة باستخدام السلم الخماسي الصغير وسلم البلوز."
        },
        chapters:{
          fr:[
            {h:'1. Pentatonique mineure',p:"5 notes seulement (en La : La – Do – Ré – Mi – Sol). Sonne juste sur presque toute grille mineure ou Blues."},
            {h:'2. Blue Note & ornements',p:"Ajoutez Mi♭ en La mineur pour le Blues. Utilisez bends, vibratos, hammer-ons et pull-offs."},
            {h:'3. Phrasé & silences',p:"Racontez une histoire musicale en alternant motifs courts, montée d'intensité et respirations."}
          ],
          en:[
            {h:'1. Minor Pentatonic',p:"Just 5 notes (A–C–D–E–G in A minor). Works cleanly over almost any minor or Blues backing."},
            {h:'2. Blue Note & Articulation',p:"Add Eb in A minor for the Blues scale. Use bends, vibrato, hammer-ons and pull-offs."},
            {h:'3. Phrasing & Space',p:"Tell a story with short motifs, dynamic build-ups and intentional silence."}
          ],
          ar:[
            {h:'1. السلم الخماسي الصغير',p:"5 نغمات فقط (لا-دو-ري-مي-صول) وتبدو رائعة فوق أغلب الكوردات الصغيرة."},
            {h:'2. نغمة البلوز والزخارف',p:"أضف مي بيمول لسلم لا صغير للحصول على البلوز مع استخدام الفيبراتو والانزلاقات."},
            {h:'3. الجمل الموسيقية والصمت',p:"ابنِ صولو يحكي قصة عبر جمل قصيرة متدرجة مع ترك فراغات للتنفس."}
          ]
        }
      },
      {
        id:'oreille-musicale-chant', cat:'INT', level:{fr:'Oreille & Voix',en:'Ear & Voice',ar:'الأذن والصوت'}, icon:'fa-microphone-lines',
        gradient:'from-rose-500 via-red-500 to-pink-600',
        photo:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Oreille Musicale & Technique Vocale", en:"Ear Training & Vocal Technique", ar:"الأذن الموسيقية وتقنيات الغناء" },
        summary:{
          fr:"Oreille relative, respiration diaphragmatique, tessitures vocales et ornementations (Ouroub).",
          en:"Relative pitch, diaphragmatic breathing, vocal ranges and vocal ornamentation.",
          ar:"الأذن النسبية، التنفس الحجابي، الطبقات الصوتية والعرب الغنائية."
        },
        chapters:{
          fr:[
            {h:'1. Oreille relative',p:"Associez chaque intervalle à un thème connu et chantez les notes jouées sur votre instrument."},
            {h:'2. Respiration & placement',p:"Respiration costo-diaphragmatique : détendez l'abdomen sans lever les épaules. Échauffez toujours la voix."},
            {h:'3. Tessitures & ouroub',p:"Femmes : Soprano, Mezzo, Alto. Hommes : Ténor, Baryton, Basse. Gardez la gorge ouverte pour les mélismes."}
          ],
          en:[
            {h:'1. Relative Pitch',p:"Link each interval to a familiar melody and sing what you play on your instrument."},
            {h:'2. Breathing & Placement',p:"Use diaphragmatic breathing without raising your shoulders. Always warm up gently."},
            {h:'3. Ranges & Runs',p:"Female: Soprano, Mezzo, Alto. Male: Tenor, Baritone, Bass. Keep the throat relaxed for melismas."}
          ],
          ar:[
            {h:'1. الأذن النسبية',p:"اربط كل مسافة موسيقية بلحن معروف وغنِّ النغمات التي تعزفها."},
            {h:'2. التنفس السليم',p:"استخدم التنفس الحجابي دون رفع الكتفين واحرص دائماً على تسخين الصوت."},
            {h:'3. الطبقات والعرب الغنائية',p:"النساء: سوبرانو، ميزو، ألتو. الرجال: تينور، باريتون، باس."}
          ]
        }
      },
      {
        id:'mixage-mao-home-studio', cat:'INT', level:{fr:'Production & MAO',en:'Production & DAW',ar:'الإنتاج والميكساج'}, icon:'fa-sliders-up',
        gradient:'from-blue-600 via-indigo-600 to-violet-700',
        photo:'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Home Studio, Enregistrement & Mixage", en:"Home Studio, Recording & Mixing", ar:"الهوم ستوديو، التسجيل والميكساج" },
        summary:{
          fr:"Chaîne d'enregistrement, égalisation (EQ), compression, réverbération, délai et mastering.",
          en:"Recording chain, EQ, compression, reverb, delay and mastering basics.",
          ar:"سلسلة التسجيل، الإيكولايزر، الكمبريسر، الريفيرب والماسترينج."
        },
        chapters:{
          fr:[
            {h:'1. Gain staging',p:"Enregistrez avec des pics entre -12 dB et -6 dB pour éviter la saturation numérique (clipping)."},
            {h:'2. Égalisation (EQ)',p:"Coupe-bas autour de 80–100 Hz sur voix et guitares pour libérer l'espace du kick et de la basse."},
            {h:'3. Compression & effets',p:"La compression stabilise le volume, la réverbération donne l'espace, le delay ajoute de la largeur stéréo."}
          ],
          en:[
            {h:'1. Gain Staging',p:"Record with peaks between -12 dB and -6 dB to avoid digital clipping."},
            {h:'2. Equalization (EQ)',p:"High-pass vocals and guitars around 80–100 Hz so kick and bass stay clear."},
            {h:'3. Compression & Space',p:"Compression evens dynamics; reverb adds depth; stereo delay adds width."}
          ],
          ar:[
            {h:'1. ضبط مستوى التسجيل',p:"سجّل بقمم صوتية بين -12 و-6 ديسبل لتفادي التشويه الرقمي."},
            {h:'2. الإيكولايزر (EQ)',p:"قص الترددات تحت 80–100 هرتز من الغناء والغيتار لإبراز الكيك والباص."},
            {h:'3. الكمبريسر والمؤثرات',p:"الكمبريسر يوازن الديناميكية، والريفيرب يصنع العمق، والديلاي يضيف الاتساع."}
          ]
        }
      },
      {
        id:'lecture-a-vue-dictee', cat:'INT', level:{fr:'Solfège Appliqué',en:'Applied Solfege',ar:'صولفيج تطبيقي'}, icon:'fa-eye',
        gradient:'from-cyan-500 via-teal-500 to-emerald-600',
        photo:'https://images.unsplash.com/photo-1458560871784-56d23406c091?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Lecture à Vue & Dictée Musicale", en:"Sight Reading & Musical Dictation", ar:"القراءة الفورية والإملاء الموسيقي" },
        summary:{
          fr:"Déchiffrage rapide sur partition et transcription mélodique à l'oreille.",
          en:"Fast sheet-music reading and transcribing melodies by ear.",
          ar:"القراءة السريعة للنوتات وتدوين الألحان عن طريق السمع."
        },
        chapters:{
          fr:[
            {h:'1. Lecture par anticipation',p:"Repérez armure, mesure et pulsation puis lisez toujours une mesure en avance."},
            {h:'2. Dictée rythmique',p:"Battez la pulsation et identifiez d'abord le nombre de sons par temps avant les hauteurs."},
            {h:'3. Dictée mélodique',p:"Mémorisez la tonique et transcrivez par motifs de 4 notes grâce à l'oreille relative."}
          ],
          en:[
            {h:'1. Look-Ahead Reading',p:"Check key signature, meter and pulse first, then keep your eyes one bar ahead."},
            {h:'2. Rhythmic Dictation',p:"Tap the pulse and count sounds per beat before worrying about pitches."},
            {h:'3. Melodic Dictation',p:"Anchor on the tonic and transcribe short 4-note motifs using relative pitch."}
          ],
          ar:[
            {h:'1. القراءة الاستباقية',p:"راجع الدليل والميزان أولاً واقرأ دائماً بمازورة كاملة للأمام."},
            {h:'2. الإملاء الإيقاعي',p:"تتبع النبض وحدد عدد الأصوات في كل زمن قبل كتابة النغمات."},
            {h:'3. الإملاء اللحني',p:"اعتمد على نغمة القرار ودوّن الجمل القصيرة من 4 نغمات."}
          ]
        }
      },
      {
        id:'contrepoint-polyphonie', cat:'INT', level:{fr:'Écriture Savante',en:'Classical Writing',ar:'كتابة كلاسيكية'}, icon:'fa-diagram-project',
        gradient:'from-violet-600 via-indigo-600 to-blue-700',
        photo:'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=80&sat=-30',
        title:{ fr:"Contrepoint & Polyphonie Classique", en:"Counterpoint & Classical Polyphony", ar:"الكونتربوينت وتعدد الأصوات الكلاسيكي" },
        summary:{
          fr:"Superposer plusieurs voix indépendantes selon Bach, Palestrina et l'art de la fugue.",
          en:"Combine independent voices following Bach, Palestrina and fugue rules.",
          ar:"دمج صوتين أو أكثر باستقلالية وفق قواعد باخ وفن الفوغا."
        },
        chapters:{
          fr:[
            {h:'1. Principe du contrepoint',p:"Punctus contra punctum : superposer des mélodies autonomes qui s'harmonisent mutuellement."},
            {h:'2. Les 4 mouvements',p:"Contraire (idéal), oblique, semblable et parallèle (évitez quintes et octaves parallèles)."},
            {h:'3. Canon & Fugue',p:"Le canon imite en décalage ; la fugue développe un sujet principal à travers plusieurs voix."}
          ],
          en:[
            {h:'1. Core Principle',p:"Note against note: combining autonomous melodies that form cohesive harmony."},
            {h:'2. The 4 Motions',p:"Contrary (strongest), oblique, similar and parallel (avoid parallel 5ths and octaves)."},
            {h:'3. Canon & Fugue',p:"Canons imitate verbatim at an offset; fugues develop a main subject across voices."}
          ],
          ar:[
            {h:'1. مبدأ الكونتربوينت',p:"نغمة مقابل نغمة: تركيب ألحان مستقلة تشكل معاً هارموني متوازناً."},
            {h:'2. الحركات الأربع',p:"العكسية، المائلة، المتشابهة والمتوازية (تجنب الخامسة والأوكتاف المتوازيين)."},
            {h:'3. الكانون والفوغا',p:"الكانون يكرر اللحن متأخراً، والفوغا تطور موضوعاً رئيسياً بين عدة أصوات."}
          ]
        }
      },
      {
        id:'orchestration-arrangement', cat:'INT', level:{fr:'Composition Pro',en:'Pro Arrangement',ar:'توزيع احترافي'}, icon:'fa-sitemap',
        gradient:'from-orange-500 via-amber-500 to-yellow-500',
        photo:'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Orchestration & Arrangement Musical", en:"Orchestration & Music Arrangement", ar:"التوزيع الأوركسترالي والموسيقي" },
        summary:{
          fr:"Distribuez les rôles entre cordes, vents, percussions et instruments modernes.",
          en:"Distribute roles between strings, winds, percussion and modern instruments.",
          ar:"توزيع الأدوار بذكاء بين الوتريات والهوائيات والإيقاعات والآلات الحديثة."
        },
        chapters:{
          fr:[
            {h:'1. Les 4 couches',p:"Basse (fondation), Rythme/Groove (moteur), Harmonie/Pad (tapis) et Mélodie (premier plan)."},
            {h:'2. Registres & timbres',p:"Évitez de surcharger 200–500 Hz. Doublez une mélodie à l'octave pour enrichir le timbre."},
            {h:'3. Dynamique & transitions',p:"Retirez des éléments avant le refrain (breakdown) pour maximiser l'impact."}
          ],
          en:[
            {h:'1. The 4 Layers',p:"Bass (foundation), Rhythm/Groove (engine), Harmony/Pad (bed) and Lead Melody (front)."},
            {h:'2. Registers & Timbre',p:"Avoid cluttering 200–500 Hz. Double melodies an octave apart for richness."},
            {h:'3. Dynamics & Transitions',p:"Drop elements right before the chorus to create maximum impact."}
          ],
          ar:[
            {h:'1. الطبقات الأربع',p:"الباص (الأساس)، الإيقاع (المحرك)، الهارموني (الفرش) واللحن الرئيسي."},
            {h:'2. المساحات الصوتية',p:"تجنب تكدس الترددات بين 200 و500 هرتز ووزع الآلات بتوازن."},
            {h:'3. التباين والانتقالات',p:"خفف الآلات قبل اللازمة لتعطي انفجاراً عاطفياً أقوى عند دخولها."}
          ]
        }
      },
      {
        id:'musique-de-film', cat:'INT', level:{fr:'Cinéma & Narration',en:'Cinema & Scoring',ar:'السينما والسرد'}, icon:'fa-film',
        gradient:'from-slate-700 via-purple-700 to-rose-600',
        photo:'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Musique de Film & Narration Émotionnelle", en:"Film Scoring & Emotional Storytelling", ar:"الموسيقى التصويرية والسرد العاطفي" },
        summary:{
          fr:"Leitmotiv, modes émotionnels, synchronisation à l'image et création d'atmosphères.",
          en:"Leitmotif, emotional modes, picture sync and atmosphere design.",
          ar:"اللحن الدال، المقامات العاطفية، التزامن مع الصورة وبناء الأجواء."
        },
        chapters:{
          fr:[
            {h:'1. Le Leitmotiv',p:"Court thème musical associé à un personnage, un lieu ou une idée qui évolue avec le récit."},
            {h:'2. Modes & émotions',p:"Lydien (émerveillement), Dorien (mystère), Phrygien (tension dramatique), Mineur harmonique (suspense)."},
            {h:'3. Place au dialogue',p:"Creusez légèrement 1–3 kHz pour laisser les voix des acteurs parfaitement intelligibles."}
          ],
          en:[
            {h:'1. The Leitmotif',p:"A recurring theme tied to a character, place or idea that evolves with the plot."},
            {h:'2. Modes & Moods',p:"Lydian (wonder), Dorian (mystery), Phrygian (tension), Harmonic minor (suspense)."},
            {h:'3. Space for Dialogue',p:"Slightly dip 1–3 kHz so actors' voices stay crystal clear."}
          ],
          ar:[
            {h:'1. اللحن الدال (Leitmotiv)',p:"فكرة موسيقية قصيرة ترتبط بشخصية أو مكان وتتطور مع الأحداث."},
            {h:'2. المقامات والمشاعر',p:"ليديان (الدهشة)، دوريان (الغموض)، فريجيان (التوتر)، الصغير الهارموني (التشويق)."},
            {h:'3. مساحة الحوار',p:"اخفض قليلاً ترددات 1–3 كيلوهرتز كي يبقى صوت الممثلين واضحاً."}
          ]
        }
      },
      {
        id:'jazz-swing-harmonie', cat:'INT', level:{fr:'Harmonie Moderne',en:'Modern Harmony',ar:'هارموني حديث'}, icon:'fa-saxophone',
        gradient:'from-amber-600 via-orange-600 to-rose-600',
        photo:'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Jazz, Swing & Harmonie Moderne (II-V-I)", en:"Jazz, Swing & Modern Harmony (II-V-I)", ar:"الجاز، السوينغ والهارموني الحديث (II-V-I)" },
        summary:{
          fr:"Cadence II-V-I, swing ternaire, extensions (9/11/13) et walking bass.",
          en:"II-V-I cadence, ternary swing, extensions (9/11/13) and walking bass.",
          ar:"تتابع II-V-I وإيقاع السوينغ والكوردات الممتدة."
        },
        chapters:{
          fr:[
            {h:'1. Le Swing',p:"Les croches sont jouées en ressenti triolet (66/33) avec un accent marqué sur les temps 2 et 4."},
            {h:'2. La cadence II – V – I',p:"En Do : Dm7 → G7 → Cmaj7. Enrichissable via la substitution tritonique (G7 → D♭7)."},
            {h:'3. Voicings étendus',p:"Ajoutez 9e, 11e et 13e en omettant souvent la quinte pour un son ouvert et moderne."}
          ],
          en:[
            {h:'1. Swing Feel',p:"Eighth notes are phrased like triplets (66/33) with backbeat accents on 2 and 4."},
            {h:'2. The II – V – I Cadence',p:"In C: Dm7 → G7 → Cmaj7, often colored with tritone substitutions (G7 → Db7)."},
            {h:'3. Extended Voicings',p:"Add 9ths, 11ths and 13ths while omitting the 5th for lush modern voicings."}
          ],
          ar:[
            {h:'1. إحساس السوينغ',p:"تُعزف النوتات بإحساس ثلاثي (66/33) مع إبراز الزمنين 2 و4."},
            {h:'2. تتابع II – V – I',p:"في سلم دو: Dm7 → G7 → Cmaj7، مع إمكانية التبديل التريتوني."},
            {h:'3. الكوردات الممتدة',p:"أضف 9 و11 و13 مع حذف الخامسة أحياناً لصوت حديث وأنيق."}
          ]
        }
      },
      {
        id:'synthese-sonore-design-audio', cat:'INT', level:{fr:'Sound Design',en:'Sound Design',ar:'تصميم الصوت'}, icon:'fa-wave-sine',
        gradient:'from-fuchsia-600 via-pink-500 to-cyan-500',
        photo:'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Synthèse Sonore & Design Audio", en:"Sound Synthesis & Audio Design", ar:"التوليف الصوتي وتصميم الصوت" },
        summary:{
          fr:"Oscillateurs, filtres passe-bas, enveloppe ADSR, LFO et création de sons sur mesure.",
          en:"Oscillators, low-pass filters, ADSR envelopes, LFOs and custom sound creation.",
          ar:"المذبذبات، الفلاتر، غلاف ADSR والـ LFO وتصميم أصوات مخصصة."
        },
        chapters:{
          fr:[
            {h:'1. Oscillateurs',p:"Sinusoïde (sub-basse), Triangle (douce), Carrée (rétro) et Dent de scie (pads, leads et cuivres)."},
            {h:'2. Filtres & résonance',p:"Le filtre Low-Pass sculpte la brillance ; la résonance accentue la fréquence de coupure (Cutoff)."},
            {h:'3. ADSR & LFO',p:"Attack, Decay, Sustain, Release contrôlent le volume. Le LFO module hauteur, volume ou filtre."}
          ],
          en:[
            {h:'1. Oscillators',p:"Sine (sub-bass), Triangle (soft), Square (hollow/retro) and Sawtooth (rich pads/leads)."},
            {h:'2. Filters & Resonance',p:"Low-Pass filters shape brightness; resonance boosts the cutoff frequency."},
            {h:'3. ADSR & LFO',p:"Attack, Decay, Sustain, Release shape amplitude; LFOs modulate pitch, volume or filter."}
          ],
          ar:[
            {h:'1. المذبذبات (Oscillators)',p:"الموجة الجيبية للباص، المثلثية ناعمة، المربعة كلاسيكية، وسن المنشار غنية."},
            {h:'2. الفلاتر والرنين',p:"فلتر Low-Pass ينحت الحدة، والرنين يبرز تردد القطع."},
            {h:'3. ADSR و LFO',p:"يتحكم ADSR في تطور الصوت، ويضيف LFO حركة دورية للنغمة أو الفلتر."}
          ]
        }
      },
      {
        id:'percussions-algeriennes', cat:'DZ', level:{fr:'Spécial DZ • Rythmes',en:'DZ Special • Rhythms',ar:'خاص بالجزائر • إيقاعات'}, icon:'fa-drum',
        gradient:'from-emerald-500 via-teal-600 to-amber-500',
        photo:'https://images.unsplash.com/photo-1543443374-b6fe10a6ab7b?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Percussions Algériennes & Rythmes DZ", en:"Algerian Percussion & Rhythms", ar:"الإيقاعات والضروب الجزائرية" },
        summary:{
          fr:"Derbouka, Bendir, Tar, Doum/Tak/Sak, Malfouf, Maqsoum, Allaoui et 6/8 Kabyle.",
          en:"Darbuka, Bendir, Tar, Doum/Tak/Sak, Malfouf, Maqsoum, Allaoui and Kabyle 6/8.",
          ar:"الدربوكة، البندير، الطار، الدم والتك، الملفوف، المقسوم، العلاوي و6/8."
        },
        chapters:{
          fr:[
            {h:'1. Frappes fondamentales',p:"Doum (grave au centre), Tak (aigu sur le bord), Sak (claqué sec étouffé) et roulements souples."},
            {h:'2. Rythmes binaires DZ',p:"Malfouf (2/4) rapide et festif ; Maqsoum (4/4), colonne vertébrale de la chanson algérienne."},
            {h:'3. Rythmes ternaires & régionaux',p:"Le 6/8 Kabyle (accents 1 et 4) et l'Allaoui énergique de l'Ouest algérien."}
          ],
          en:[
            {h:'1. Core Strokes',p:"Doum (bass center), Tak (sharp rim), Sak (muted slap) and finger rolls."},
            {h:'2. Binary DZ Rhythms',p:"Malfouf (2/4) festive groove and Maqsoum (4/4), backbone of Algerian song."},
            {h:'3. Ternary & Regional',p:"Kabyle 6/8 (accents on 1 and 4) and the energetic Allaoui from western Algeria."}
          ],
          ar:[
            {h:'1. الضربات الأساسية',p:"الدم (في الوسط)، التك (على الحافة)، السك (ضربة مكتومة) والرول."},
            {h:'2. الإيقاعات الثنائية',p:"الملفوف (2/4) السريع والمقسوم (4/4) عمود الأغنية الجزائرية."},
            {h:'3. الثلاثية والجهوية',p:"الـ 6/8 القبائلي وإيقاع العلاوي الحماسي في الغرب الجزائري."}
          ]
        }
      },
      {
        id:'chaabi-mandole', cat:'DZ', level:{fr:'Spécial DZ • Chaâbi',en:'DZ Special • Chaâbi',ar:'خاص بالجزائر • الشعبي'}, icon:'fa-guitar',
        gradient:'from-amber-500 via-orange-600 to-red-600',
        photo:'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Le Mandole Chaâbi 5 Files & Patrimoine", en:"Chaâbi Mandole & Heritage", ar:"المندول الشعبي والتراث العاصمي" },
        summary:{
          fr:"Accordage Ré4-La3-Ré3-Sol2-Do2, Istikhbar, Qacid et grands maîtres (El Anka, Dahmane).",
          en:"Tuning D4-A3-D3-G2-C2, Istikhbar, Qacid and great masters (El Anka, Dahmane).",
          ar:"دوزان المندول، الاستخبار، القصيد وعمالقة الشعبي (العنقة، دحمان الحراشي)."
        },
        chapters:{
          fr:[
            {h:'1. Accordage 5 chœurs',p:"Inventé à Alger dans les années 1930, accordé Ré4 – La3 – Ré3 – Sol2 – Do2."},
            {h:'2. Istikhbar & Qacid',p:"L'Istikhbar introduit librement le mode avant le Qacid, poème melhoun rythmé."},
            {h:'3. Grands maîtres',p:"El Hadj M’Hamed El Anka, Dahmane El Harrachi, El Hachemi Guerouabi, Amar Ezzahi."}
          ],
          en:[
            {h:'1. 5-Course Tuning',p:"Created in Algiers in the 1930s, tuned D4 – A3 – D3 – G2 – C2."},
            {h:'2. Istikhbar & Qacid',p:"Unmeasured Istikhbar opens the mode before the rhythmic Melhoun Qacid."},
            {h:'3. Great Masters',p:"El Anka, Dahmane El Harrachi, El Hachemi Guerouabi and Amar Ezzahi."}
          ],
          ar:[
            {h:'1. دوزان المندول ذو 5 أوتار مزدوجة',p:"ابتُكر بالجزائر العاصمة في الثلاثينيات بدوزان: Ré4–La3–Ré3–Sol2–Do2."},
            {h:'2. الاستخبار والقصيد',p:"يمهد الاستخبار للمقام بحرية قبل دخول القصيد الموزون من شعر الملحون."},
            {h:'3. عمالقة الشعبي',p:"الحاج امحمد العنقة، دحمان الحراشي، الهاشمي قروابي وعمار الزاهي."}
          ]
        }
      },
      {
        id:'musique-andalouse-dz', cat:'DZ', level:{fr:'Spécial DZ • Andalou',en:'DZ Special • Andalusian',ar:'خاص بالجزائر • الأندلسي'}, icon:'fa-landmark',
        gradient:'from-emerald-600 via-cyan-600 to-indigo-600',
        photo:'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"La Musique Andalouse & la Nouba", en:"Algerian Andalusian Music & Nouba", ar:"الموسيقى الأندلسية والنوبة" },
        summary:{
          fr:"Architecture de la Nouba et les 3 écoles historiques (Sanaâ, Gharnati, Malouf).",
          en:"Architecture of the Nouba and the 3 historic schools (Sanaâ, Gharnati, Malouf).",
          ar:"بناء النوبة الكاملة والمدارس الثلاث (الصنعة، الغرناطي، المالوف)."
        },
        chapters:{
          fr:[
            {h:'1. Les trois écoles',p:"Sanaâ (Alger), Gharnati (Tlemcen) et Malouf (Constantine)."},
            {h:'2. Suite de la Nouba',p:"Touchia → Mceddar → Btayhi → Derj → Insiraf → Khlass."},
            {h:'3. Orchestre traditionnel',p:"Oud, kouitra, rebab, violon alto, kanoun, nay, derbouka et tar."}
          ],
          en:[
            {h:'1. The Three Schools',p:"Sanaâ (Algiers), Gharnati (Tlemcen) and Malouf (Constantine)."},
            {h:'2. Nouba Suite',p:"Touchia → Mceddar → Btayhi → Derj → Insiraf → Khlass."},
            {h:'3. Traditional Orchestra',p:"Oud, kouitra, rebab, viola, qanun, nay, darbuka and tar."}
          ],
          ar:[
            {h:'1. المدارس الثلاث',p:"الصنعة (العاصمة)، الغرناطي (تلمسان) والمالوف (قسنطينة)."},
            {h:'2. تسلسل النوبة',p:"التوشية ← المصدر ← البطايحي ← الدرج ← الانصراف ← الخلاص."},
            {h:'3. الجوق التقليدي',p:"العود، الكويترة، الرباب، الكمان، القانون، الناي، الدربوكة والطار."}
          ]
        }
      },
      {
        id:'musique-kabyle-rai', cat:'DZ', level:{fr:'Spécial DZ • Kabyle & Raï',en:'DZ Special • Kabyle & Raï',ar:'خاص بالجزائر • قبائلي وراي'}, icon:'fa-compact-disc',
        gradient:'from-sky-500 via-indigo-500 to-purple-600',
        photo:'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Musique Kabyle & Raï : Modes & Arrangements", en:"Kabyle & Raï Music: Modes & Arrangements", ar:"الموسيقى القبائلية والراي: المقامات والتوزيع" },
        summary:{
          fr:"Polyrythmie 6/8 kabyle, guitare arpégée d'Idir, synthétiseurs et cuivres du Raï oranais.",
          en:"Kabyle 6/8 polyrhythm, Idir's fingerpicked guitar, Oran Raï synths and brass.",
          ar:"إيقاع 6/8 القبائلي، غيتار إيدير، والسنثسيزر في الراي الوهراني."
        },
        chapters:{
          fr:[
            {h:'1. Tradition & modernité Kabyle',p:"Allie le 6/8 traditionnel à la guitare arpégée (Idir, Matoub Lounès, Aït Menguellet)."},
            {h:'2. Naissance du Raï',p:"Né à Oran et modernisé dans les années 1980 avec des synthétiseurs en Kurd, Hijaz et Nahawand."},
            {h:'3. Harmonies clés',p:"Cadences Am – G – F – E soutenant les improvisations vocales et solos orientaux."}
          ],
          en:[
            {h:'1. Kabyle Tradition & Modernity',p:"Combines traditional 6/8 rhythm with fingerpicked guitar (Idir, Matoub, Aït Menguellet)."},
            {h:'2. Rise of Raï',p:"Born in Oran and modernized in the 1980s with synths in Kurd, Hijaz and Nahawand."},
            {h:'3. Key Harmonies',p:"Am – G – F – E cadences supporting expressive vocals and quarter-tone solos."}
          ],
          ar:[
            {h:'1. الأصالة والحداثة القبائلية',p:"تمزج بين إيقاع 6/8 والغيتار الكلاسيكي (إيدير، معطوب الوناس، آيت منقلات)."},
            {h:'2. نشأة الراي وتطوره',p:"وُلد بوهران وتطور في الثمانينيات بالسينثسيزر ومقامات الكرد والحجاز والنهاوند."},
            {h:'3. الهارموني المميز',p:"تتابع Am – G – F – E لدعم الارتجالات الغنائية والصولوهات الشرقية."}
          ]
        }
      },
      {
        id:'maqamat-quarts', cat:'DZ', level:{fr:'Spécial DZ & Oriental',en:'DZ & Oriental',ar:'جزائري وشرقي'}, icon:'fa-mosque',
        gradient:'from-amber-500 via-yellow-600 to-emerald-600',
        photo:'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Les Maqâmât & Quarts de Ton (Approfondi)", en:"Maqâmât & Quarter Tones (In-Depth)", ar:"المقامات وأرباع التون (دراسة معمقة)" },
        summary:{
          fr:"Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd : ajnas, sayr et modulations.",
          en:"Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd: ajnas, sayr and modulations.",
          ar:"راست، بياتي، حجاز، نهاوند، سيكاه، كرد: الأجناس والسير اللحني."
        },
        chapters:{
          fr:[
            {h:'1. Système des Ajnas',p:"Chaque maqâm unit un jins inférieur (fondation) et un jins supérieur (aigu)."},
            {h:'2. Le Sayr mélodique',p:"Progression du grave vers l'aigu autour du ghammaz avant retour au qarar (tonique)."},
            {h:'3. Modulation',p:"Changer le jins supérieur permet de glisser d'un maqâm à l'autre (Bayati → Hijaz)."}
          ],
          en:[
            {h:'1. Ajnas System',p:"Every maqâm pairs a lower jins (foundation) with an upper jins (development)."},
            {h:'2. Melodic Sayr',p:"Moves from low to high around the ghammaz pivot before resolving to the qarar."},
            {h:'3. Modulation',p:"Swapping the upper jins smoothly bridges maqâmât (Bayati → Hijaz)."}
          ],
          ar:[
            {h:'1. نظام الأجناس',p:"يتكون كل مقام من جنس سفلي (الأساس) وجنس علوي (التطور الحاد)."},
            {h:'2. السير اللحني',p:"يتصاعد اللحن حول الغماز قبل العودة للاستقرار على القرار."},
            {h:'3. التحويل المقامي',p:"تغيير الجنس العلوي يتيح الانتقال بسلاسة من مقام لآخر مثل بياتي ← حجاز."}
          ]
        }
      },
      {
        id:'gnawa-diwan-dz', cat:'DZ', level:{fr:'Spécial DZ • Sud',en:'DZ Special • South',ar:'خاص بالجزائر • الجنوب'}, icon:'fa-sun',
        gradient:'from-orange-600 via-amber-600 to-stone-700',
        photo:'https://images.unsplash.com/photo-1504898770365-14faca6a7320?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Musique Gnawa & Diwan du Sud Algérien", en:"Gnawa & Diwan of Southern Algeria", ar:"موسيقى الكناوة والديوان بالجنوب الجزائري" },
        summary:{
          fr:"Guembri, qraqebs métalliques, rythmes hypnotiques de Béchar, Adrar et Tindouf.",
          en:"Guembri, metal qraqebs, hypnotic rhythms of Bechar, Adrar and Tindouf.",
          ar:"القنبري، القراقب، الإيقاعات الروحية وتقاليد بشار وأدرار وتندوف."
        },
        chapters:{
          fr:[
            {h:'1. Instruments emblématiques',p:"Guembri (luth basse 3 cordes) et qraqebs (crotales métalliques)."},
            {h:'2. Transe rythmique',p:"Boucles ternaires 6/8 et 12/8 pentatoniques en montée progressive d'intensité."},
            {h:'3. Fusion moderne',p:"Vivant à Béchar, Kénadsa, Adrar et Alger, le Diwan fusionne avec le Jazz et le Blues."}
          ],
          en:[
            {h:'1. Iconic Instruments',p:"Guembri (3-string bass lute) and qraqebs (metal castanets)."},
            {h:'2. Hypnotic Groove',p:"Ternary 6/8 and 12/8 pentatonic loops that gradually build intensity."},
            {h:'3. Modern Fusion',p:"Thriving in Bechar, Kenadsa, Adrar and Algiers, blending naturally with Jazz and Blues."}
          ],
          ar:[
            {h:'1. الآلات المميزة',p:"القنبري (عود باص ذو 3 أوتار) والقراقب المعدنية."},
            {h:'2. الإيقاع الروحي',p:"حلقات ثلاثية 6/8 و12/8 خماسية تتصاعد تدريجياً في الطاقة."},
            {h:'3. المزج الحديث',p:"يندمج الديوان ببراعة مع الجاز والبلوز في بشار والقنادسة وأدرار والعاصمة."}
          ]
        }
      },
      {
        id:'staifi-chaoui-regional', cat:'DZ', level:{fr:'Spécial DZ • Régions',en:'DZ Special • Regions',ar:'خاص بالجزائر • جهوي'}, icon:'fa-mountain-sun',
        gradient:'from-rose-600 via-amber-500 to-emerald-600',
        photo:'https://images.unsplash.com/photo-1464822759023-fed622ff2c2b?auto=format&fit=crop&w=900&q=80',
        title:{ fr:"Staïfi, Chaoui & Musiques Régionales d'Algérie", en:"Staïfi, Chaoui & Regional Algerian Music", ar:"السطايفي، الشاوي والموسيقى الجهوية الجزائرية" },
        summary:{
          fr:"Gasba des Aurès, zorna, percussions festives de Sétif et diversité régionale.",
          en:"Aurès gasba flute, zorna, festive Sétif percussion and regional diversity.",
          ar:"القصبة الشاوية بالأوراس، الزرنة، الإيقاعات السطايفية وتنوع التراث."
        },
        chapters:{
          fr:[
            {h:'1. Chaoui des Aurès',p:"Gasba et bendir à Batna, Khenchela et Oum El Bouaghi, riches en ornements aériens."},
            {h:'2. Le Staïfi de l’Est',p:"Originaire de Sétif : derbouka dynamique, synthétiseurs et énergie festive."},
            {h:'3. Diversité DZ',p:"Du Naili des Hauts Plateaux au Targui du Hoggar (Imzad et Tindé)."}
          ],
          en:[
            {h:'1. Aurès Chaoui',p:"Gasba flute and bendir from Batna, Khenchela and Oum El Bouaghi."},
            {h:'2. Eastern Staïfi',p:"Born in Setif: upbeat darbuka, lively synths and wedding energy."},
            {h:'3. Regional Diversity',p:"From Naili on the High Plateaus to Tuareg Imzad and Tinde in the Hoggar."}
          ],
          ar:[
            {h:'1. الشاوي بالأوراس',p:"القصبة والبندير في باتنة وخنشلة وأم البواقي بزخارف هوائية مميزة."},
            {h:'2. السطايفي بالشرق',p:"من سطيف: دربوكة حيوية وسينثسيزر احتفالي مفعم بالنشاط."},
            {h:'3. تنوع التراث الجزائري',p:"من النايلي بالهضاب العليا إلى التارقي بالهقار (الإمزاد والتندي)."}
          ]
        }
      }
      ,
      {
        id:'maqamat-fondements', cat:'DZ', gateXP:0, level:{fr:'Base • Musique modale',en:'Basics • Modal music',ar:'الأساسيات • الموسيقى المقامية'}, icon:'fa-mosque',
        gradient:'from-amber-500 via-orange-500 to-rose-600', photo:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Introduction aux maqâmât',en:'Introduction to Maqamat',ar:'مدخل إلى المقامات'},
        summary:{fr:'Comprendre le maqâm comme un langage mélodique : jins, degrés importants, chemin mélodique (sayr), cadence et écoute.',en:'Understand maqam as a melodic language: jins, important degrees, melodic development (sayr), cadence and listening.',ar:'فهم المقام كلغة لحنية: الجنس والدرجات المهمة والسير اللحني والقفلة والاستماع.'},
        chapters:{fr:[
          {h:'1. Qu’est-ce qu’un maqâm ?',p:'Un maqâm ne se réduit pas à une gamme. Il associe une organisation de hauteurs, des phrases mélodiques habituelles, des notes de repos, des possibilités de modulation et des conventions d’interprétation.'},
          {h:'2. Jins et ajnas',p:'Un jins est un petit groupe de notes qui forme une cellule mélodique. Un maqâm se construit souvent en reliant un jins de départ à un autre jins placé autour d’un degré important appelé ghammâz. Les détails varient selon la tradition.'},
          {h:'3. Sayr, repos et cadence',p:'Le sayr décrit le parcours mélodique caractéristique : les notes mises en valeur, les directions de la phrase et les zones de repos. Écoutez plusieurs interprétations plutôt que de mémoriser uniquement une formule.'},
          {h:'4. Atelier d’écoute',p:'Sur le piano virtuel, jouez lentement la gamme proposée dans le laboratoire des maqâmât. Chantez les degrés, marquez les notes de repos et comparez la couleur du jins inférieur et du jins supérieur.'}
        ],en:[
          {h:'1. What is a maqam?',p:'A maqam is more than a scale. It combines pitch organization, customary melodic phrases, resting tones, modulation possibilities and performance conventions.'},
          {h:'2. Jins and ajnas',p:'A jins is a small melodic unit. A maqam often links a starting jins to another around an important degree called the ghammâz. Details differ by tradition.'},
          {h:'3. Sayr, resting points and cadence',p:'Sayr describes the characteristic melodic journey: emphasized notes, phrase direction and resting areas. Listen to several performances instead of memorizing only a formula.'},
          {h:'4. Listening workshop',p:'Use the virtual piano in the maqamat laboratory. Play slowly, sing the degrees, identify resting notes and compare the lower and upper jins.'}
        ],ar:[
          {h:'1. ما المقام؟',p:'المقام ليس مجرد سلم؛ بل يجمع تنظيم الدرجات والعبارات اللحنية المألوفة ودرجات الاستقرار وإمكانات الانتقال وقواعد الأداء.'},
          {h:'2. الجنس والأجناس',p:'الجنس خلية لحنية صغيرة. ويتكون المقام غالباً من ربط جنس ابتدائي بجنس آخر حول درجة مهمة تسمى الغماز، مع اختلاف التفاصيل بين المدارس.'},
          {h:'3. السير اللحني والقفلة',p:'السير اللحني هو المسار المميز للمقام: الدرجات البارزة واتجاه الجمل ومناطق الاستقرار. استمع إلى أداءات متعددة ولا تكتف بحفظ صيغة مكتوبة.'},
          {h:'4. تطبيق سمعي',p:'استعمل البيانو الافتراضي في مختبر المقامات، واعزف ببطء وغنّ الدرجات وحدد درجات الاستقرار وقارن بين الجنس السفلي والعلوي.'}
        ]}
      },
      {
        id:'guitare-technique-pro', cat:'INT', gateXP:500, level:{fr:'Professionnel • Guitare',en:'Professional • Guitar',ar:'احترافي • الغيتار'}, icon:'fa-guitar',
        gradient:'from-emerald-500 via-teal-500 to-cyan-600', photo:'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Technique avancée de guitare',en:'Advanced Guitar Technique',ar:'تقنيات الغيتار المتقدمة'},
        summary:{fr:'Travail structuré de la précision, du son, des déplacements, du legato, du picking et de la régularité au métronome.',en:'Structured work on precision, tone, shifts, legato, picking and metronome consistency.',ar:'تدريب منظم على الدقة وجودة الصوت والتنقل والليغاتو والبيكينغ والثبات مع المترونوم.'},
        chapters:{fr:[
          {h:'1. Économie du mouvement',p:'Relâchez les tensions inutiles. Gardez les doigts proches des cordes, préparez les changements de position et recherchez un mouvement régulier plutôt que la vitesse immédiate.'},
          {h:'2. Synchronisation des mains',p:'Travaillez une mesure courte à tempo lent. Vérifiez que chaque note est nette, puis augmentez progressivement le tempo sans perdre la qualité du son.'},
          {h:'3. Legato et articulation',p:'Comparez hammer-on, pull-off et glissando. Égalisez le volume des notes et contrôlez la durée de chaque articulation.'},
          {h:'4. Picking et contrôle rythmique',p:'Alternez les coups vers le bas et vers le haut. Utilisez le métronome sur les temps faibles, puis sur chaque temps pour renforcer la stabilité.'},
          {h:'5. Routine professionnelle',p:'Structure indicative : échauffement doux, technique ciblée, lecture ou répertoire, travail rythmique et enregistrement d’une courte prise pour évaluer la précision.'}
        ],en:[
          {h:'1. Efficient movement',p:'Release unnecessary tension. Keep fingers close to the strings, prepare position shifts and favor consistent motion over immediate speed.'},
          {h:'2. Hand synchronization',p:'Practice a short measure slowly. Make every note clear, then raise the tempo gradually without sacrificing tone.'},
          {h:'3. Legato and articulation',p:'Compare hammer-ons, pull-offs and slides. Balance note volume and control articulation length.'},
          {h:'4. Picking and rhythm control',p:'Alternate downstrokes and upstrokes. Practice with the metronome on offbeats, then on every beat.'},
          {h:'5. Professional routine',p:'A useful structure combines gentle warm-up, focused technique, reading or repertoire, rhythm work and recording a short take for review.'}
        ],ar:[
          {h:'1. اقتصاد الحركة',p:'تجنب التوتر غير الضروري وأبقِ الأصابع قريبة من الأوتار وحضّر الانتقال بين الوضعيات.'},
          {h:'2. تزامن اليدين',p:'تدرّب ببطء على ميزان قصير، ثم ارفع السرعة تدريجياً مع الحفاظ على وضوح كل نغمة.'},
          {h:'3. الليغاتو والتعبير',p:'قارن بين المطرقة والسحب والانزلاق، واضبط شدة النغمات ومدتها.'},
          {h:'4. الريشة والإيقاع',p:'بدّل بين الضرب إلى الأسفل والأعلى واستعمل المترونوم لتثبيت النبض.'},
          {h:'5. روتين احترافي',p:'اجمع بين الإحماء اللطيف والتقنية والقراءة والذخيرة الموسيقية والتسجيل القصير للتقييم.'}
        ]}
      },
      {
        id:'harmonie-avancee', cat:'INT', gateXP:700, level:{fr:'Avancé • Harmonie',en:'Advanced • Harmony',ar:'متقدم • الهارموني'}, icon:'fa-layer-group',
        gradient:'from-violet-500 via-purple-500 to-fuchsia-600', photo:'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Harmonie avancée et conduite des voix',en:'Advanced Harmony and Voice Leading',ar:'الهارموني المتقدم وقيادة الأصوات'},
        summary:{fr:'Triades, accords de septième, renversements, fonctions harmoniques, cadence et conduite fluide des voix.',en:'Triads, seventh chords, inversions, harmonic functions, cadences and smooth voice leading.',ar:'الثلاثيات وأكوردات السابعة والانقلابات والوظائف الهارمونية والقفلات وقيادة الأصوات.'},
        chapters:{fr:[
          {h:'1. Construire les accords',p:'Empilez les tierces à partir d’une fondamentale pour obtenir des triades. Ajoutez une tierce pour construire les accords de septième, puis identifiez leur qualité.'},
          {h:'2. Renversements et basse',p:'Un renversement change la note placée à la basse sans changer les notes constitutives. Comparez les positions fondamentales et les renversements au clavier.'},
          {h:'3. Fonctions harmoniques',p:'Dans une tonalité majeure, les fonctions de tonique, sous-dominante et dominante créent des niveaux de stabilité et de tension. Analysez les progressions dans leur contexte.'},
          {h:'4. Conduite des voix',p:'Cherchez les mouvements les plus proches entre les notes des accords. Les notes communes peuvent rester en place ; les autres se déplacent souvent par mouvement conjoint.'},
          {h:'5. Application',p:'Harmonisez une mélodie simple, écrivez les symboles d’accords et jouez la progression au piano puis à la guitare.'}
        ],en:[
          {h:'1. Building chords',p:'Stack thirds above a root to form triads. Add another third for seventh chords and identify each chord quality.'},
          {h:'2. Inversions and bass',p:'An inversion changes the bass note without changing the chord tones. Compare root position and inversions on the keyboard.'},
          {h:'3. Harmonic functions',p:'In a major key, tonic, predominant and dominant functions create stability and tension. Analyze progressions in context.'},
          {h:'4. Voice leading',p:'Look for the smallest movement between chord tones. Common tones may remain while other voices often move by step.'},
          {h:'5. Application',p:'Harmonize a simple melody, write chord symbols and play the progression on piano and guitar.'}
        ],ar:[
          {h:'1. بناء الأكوردات',p:'رتّب الأثلاث انطلاقاً من الجذر لتكوين الثلاثيات، وأضف ثالثة أخرى لتكوين أكوردات السابعة.'},
          {h:'2. الانقلابات والباص',p:'يغيّر الانقلاب نغمة الباص دون تغيير نغمات الأكورد. قارن بين الوضع الأساسي والانقلابات على البيانو.'},
          {h:'3. الوظائف الهارمونية',p:'تخلق وظائف القرار وما قبل المسيطر والمسيطر درجات من الاستقرار والتوتر داخل السلم.'},
          {h:'4. قيادة الأصوات',p:'ابحث عن أقصر انتقال بين نغمات الأكوردات، واترك النغمات المشتركة ثابتة متى أمكن.'},
          {h:'5. التطبيق',p:'نسّق لحناً بسيطاً واكتب رموز الأكوردات ثم اعزف التتابع على البيانو والغيتار.'}
        ]}
      },
      {
        id:'maqamat-intermediaires', cat:'DZ', gateXP:700, level:{fr:'Avancé • Maqâmât',en:'Advanced • Maqamat',ar:'متقدم • المقامات'}, icon:'fa-mosque',
        gradient:'from-orange-500 via-amber-500 to-yellow-600', photo:'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Maqâmât : ajnas, sayr et modulation',en:'Maqamat: Ajnas, Sayr and Modulation',ar:'المقامات: الأجناس والسير والانتقال'},
        summary:{fr:'Étude approfondie des familles Rast, Bayati, Hijaz, Nahawand, Sikah et Kurd, avec attention aux traditions régionales.',en:'Deeper study of Rast, Bayati, Hijaz, Nahawand, Sikah and Kurd, with attention to regional traditions.',ar:'دراسة أعمق لعائلات الراست والبياتي والحجاز والنهاوند والسيكاه والكرد مع مراعاة اختلاف المدارس.'},
        chapters:{fr:[
          {h:'1. Comparer les ajnas',p:'Comparez la structure du jins de départ dans plusieurs maqâmât. Les quarts de ton et les intervalles ne sont pas toujours rendus de façon identique selon les systèmes d’accordage et les traditions.'},
          {h:'2. Ghammâz et jins supérieur',p:'Repérez le degré qui sert de point d’appui à la suite du parcours mélodique. Le jins supérieur donne une couleur complémentaire et peut orienter la phrase.'},
          {h:'3. Modulation',p:'Une modulation fait entendre temporairement un autre espace modal. Préparez-la par une phrase cohérente, mettez en valeur le nouveau centre, puis revenez de façon musicale.'},
          {h:'4. Écoute comparative',p:'Comparez plusieurs interprétations d’un même maqâm. Notez les phrases caractéristiques, les notes de repos et les ornements, sans supposer qu’une seule version est universelle.'}
        ],en:[
          {h:'1. Comparing ajnas',p:'Compare the opening jins in several maqamat. Quarter tones and intervals can be rendered differently across tuning systems and traditions.'},
          {h:'2. Ghammâz and upper jins',p:'Identify the degree that supports the next part of the melodic journey. The upper jins adds a complementary color and shapes the phrase.'},
          {h:'3. Modulation',p:'Modulation temporarily introduces another modal area. Prepare it with a coherent phrase, emphasize the new center, then return musically.'},
          {h:'4. Comparative listening',p:'Compare multiple performances of one maqam. Note characteristic phrases, resting tones and ornaments without assuming one version is universal.'}
        ],ar:[
          {h:'1. مقارنة الأجناس',p:'قارن جنس البداية في عدة مقامات. قد تختلف الأرباع والنسب الصوتية حسب نظام الضبط والمدرسة.'},
          {h:'2. الغماز والجنس العلوي',p:'حدد الدرجة التي تمهد للجزء التالي من السير اللحني؛ ويضيف الجنس العلوي لوناً مكملاً.'},
          {h:'3. الانتقال المقامي',p:'يُدخل الانتقال مساحة مقامية أخرى مؤقتاً. مهّد له بجملة منسجمة وأبرز القرار الجديد ثم عد موسيقياً.'},
          {h:'4. الاستماع المقارن',p:'قارن أداءات مختلفة للمقام نفسه وسجل العبارات المميزة ودرجات الاستقرار والزخارف دون افتراض وجود صيغة وحيدة.'}
        ]}
      },
      {
        id:'arrangement-studio', cat:'INT', gateXP:1000, level:{fr:'Expert • Arrangement',en:'Expert • Arranging',ar:'خبير • التوزيع'}, icon:'fa-sliders',
        gradient:'from-rose-500 via-pink-500 to-purple-600', photo:'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Arrangement et orchestration moderne',en:'Modern Arranging and Orchestration',ar:'التوزيع والتأليف الآلي الحديث'},
        summary:{fr:'Construire une introduction, répartir les rôles, choisir les textures, gérer les transitions et produire une maquette cohérente.',en:'Build an intro, assign musical roles, choose textures, shape transitions and produce a coherent demo.',ar:'بناء المقدمة وتوزيع الأدوار واختيار الطبقات وصناعة الانتقالات وإنتاج نموذج موسيقي متماسك.'},
        chapters:{fr:[
          {h:'1. Architecture du morceau',p:'Définissez les sections : introduction, couplet, refrain, pont et conclusion. Organisez l’énergie et évitez que chaque section soit identique.'},
          {h:'2. Rôles instrumentaux',p:'Attribuez des fonctions complémentaires : mélodie, harmonie, basse, rythme et contrechant. Chaque partie doit laisser de l’espace aux autres.'},
          {h:'3. Texture et dynamique',p:'Faites évoluer la densité, le registre et l’intensité. Une entrée ou un retrait instrumental peut rendre une transition plus expressive.'},
          {h:'4. Maquette et révision',p:'Enregistrez une version simple, écoutez l’équilibre, vérifiez le tempo et corrigez les passages trop chargés. Gardez une version de référence.'}
        ],en:[
          {h:'1. Song architecture',p:'Define sections such as intro, verse, chorus, bridge and ending. Shape energy and avoid making every section identical.'},
          {h:'2. Instrumental roles',p:'Assign complementary roles: melody, harmony, bass, rhythm and counterline. Each part should leave room for the others.'},
          {h:'3. Texture and dynamics',p:'Develop density, register and intensity. Instrument entrances and exits can make transitions expressive.'},
          {h:'4. Demo and revision',p:'Record a simple demo, check balance and tempo, and revise crowded passages. Keep a reference version.'}
        ],ar:[
          {h:'1. بنية القطعة',p:'حدد المقدمة والمقطع واللازمة والجسر والخاتمة، ونظم الطاقة بين الأجزاء.'},
          {h:'2. أدوار الآلات',p:'وزع الأدوار بين اللحن والهارموني والباص والإيقاع واللحن المضاد، مع ترك مساحة لكل آلة.'},
          {h:'3. النسيج والديناميكية',p:'غيّر الكثافة والسجل والشدة، واستعمل دخول الآلات وخروجها لصناعة انتقالات معبرة.'},
          {h:'4. النموذج والمراجعة',p:'سجل نموذجاً بسيطاً وراجع التوازن والسرعة والمقاطع المزدحمة واحتفظ بنسخة مرجعية.'}
        ]}
      },
      {
        id:'production-audio', cat:'INT', gateXP:1000, level:{fr:'Expert • Production',en:'Expert • Production',ar:'خبير • الإنتاج'}, icon:'fa-waveform',
        gradient:'from-sky-500 via-indigo-500 to-violet-600', photo:'https://images.unsplash.com/photo-1593078166039-c987a9b0b3f4?auto=format&fit=crop&w=900&q=80',
        title:{fr:'Fondamentaux de la production audio',en:'Audio Production Fundamentals',ar:'أساسيات الإنتاج الصوتي'},
        summary:{fr:'Comprendre le signal, les niveaux, l’édition, l’égalisation, la compression et l’export sans dégrader le son.',en:'Understand signal flow, levels, editing, EQ, compression and clean exports.',ar:'فهم مسار الإشارة والمستويات والتحرير والمعادلة والضغط والتصدير بجودة سليمة.'},
        chapters:{fr:[
          {h:'1. Chaîne du signal',p:'Suivez le trajet du son : source, microphone ou instrument, interface, logiciel, pistes, bus et sortie. Évitez les saturations dès l’enregistrement.'},
          {h:'2. Gain staging',p:'Gardez une marge suffisante sur chaque étape. Un niveau trop élevé peut écrêter le signal ; augmentez le volume d’écoute en sortie plutôt que de pousser l’entrée.'},
          {h:'3. Édition et nettoyage',p:'Coupez avec précision, ajoutez des fondus et vérifiez les bruits indésirables. Conservez une copie non destructive des prises originales.'},
          {h:'4. EQ et compression',p:'L’égalisation équilibre le spectre ; la compression contrôle la dynamique. Faites de petites corrections guidées par l’écoute, pas par des réglages automatiques.'},
          {h:'5. Export',p:'Vérifiez le début, la fin, le niveau crête, la fréquence d’échantillonnage et le format demandé avant l’export.'}
        ],en:[
          {h:'1. Signal flow',p:'Trace the sound from source through microphone or instrument, interface, software, tracks, buses and output. Avoid clipping while recording.'},
          {h:'2. Gain staging',p:'Keep headroom at every stage. If input clips, lower the input rather than simply turning down the final output.'},
          {h:'3. Editing',p:'Make precise cuts, add fades and check unwanted noise. Keep a non-destructive copy of original takes.'},
          {h:'4. EQ and compression',p:'EQ balances spectrum; compression controls dynamics. Make small listening-led changes rather than relying on presets.'},
          {h:'5. Export',p:'Check start and end points, peak level, sample rate and requested format before exporting.'}
        ],ar:[
          {h:'1. مسار الإشارة',p:'تتبع الصوت من المصدر إلى الميكروفون أو الآلة ثم الواجهة والبرنامج والمسارات والمخرج، وتجنب التشبع أثناء التسجيل.'},
          {h:'2. ضبط المستوى',p:'اترك هامشاً كافياً في كل مرحلة. إذا حدث تشبع فاخفض مستوى الإدخال.'},
          {h:'3. التحرير',p:'اقطع بدقة وأضف التلاشي وافحص الضوضاء واحتفظ بنسخة أصلية غير مدمرة.'},
          {h:'4. المعادلة والضغط',p:'توازن المعادلة الطيف بينما يتحكم الضغط في الديناميكية. اعتمد على الاستماع والتعديلات الصغيرة.'},
          {h:'5. التصدير',p:'تحقق من البداية والنهاية ومستوى الذروة ومعدل العينة والصيغة قبل التصدير.'}
        ]}
      }

    ];

    function renderAcademyCourses(filter = currentAcademyFilter) {
      currentAcademyFilter = filter;
      const grid = document.getElementById('academy-grid');
      if (!grid) return;

      document.querySelectorAll('.acad-filter-btn').forEach(btn => {
        btn.classList.remove('bg-emerald-600', 'text-white');
        btn.classList.add('bg-slate-200', 'dark:bg-slate-800');
      });
      const activeBtn = document.getElementById(
        filter === 'DZ' ? 'acad-filter-dz' : filter === 'INT' ? 'acad-filter-int' : filter === 'BASE' ? 'acad-filter-base' : filter === 'ADV' ? 'acad-filter-advanced' : filter === 'PRO' ? 'acad-filter-pro' : 'acad-filter-all'
      );
      if (activeBtn) {
        activeBtn.classList.remove('bg-slate-200', 'dark:bg-slate-800');
        activeBtn.classList.add('bg-emerald-600', 'text-white');
      }

      const list = ACADEMY_COURSES.filter(c => {
        if (filter === 'ALL') return true;
        if (filter === 'DZ' || filter === 'INT') return c.cat === filter;
        const gate = c.gateXP || 0;
        if (filter === 'BASE') return gate === 0;
        if (filter === 'ADV') return gate === 500 || gate === 700;
        if (filter === 'PRO') return gate >= 1000;
        return true;
      }).sort((a,b) => (a.gateXP || 0) - (b.gateXP || 0));
      grid.innerHTML = list.map((c, idx) => {
        const done = userState.completedCourses.includes(c.id);
        const locked = (c.gateXP || 0) > userState.xp;
        const title = c.title[currentLang] || c.title.fr;
        const summary = c.summary[currentLang] || c.summary.fr;
        const level = c.level[currentLang] || c.level.fr;
        return `
          <div class="studio-card card-stagger rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/70 flex flex-col overflow-hidden shadow-sm" style="animation-delay:${Math.min(idx * 0.02, 0.35)}s">
            <div class="relative h-44 bg-gradient-to-br ${c.gradient} overflow-hidden">
              <img src="${c.photo}" alt="${title}" loading="lazy" class="course-photo-img w-full h-full object-cover" onerror="this.style.display='none'" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
              <div class="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-extrabold border border-white/20">${level}</span>
                ${done ? `<span class="w-7 h-7 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg"><i class="fa-solid fa-check text-xs"></i></span>` : locked ? `<span class="px-2 py-1 rounded-full bg-slate-950/75 text-white text-[10px] font-extrabold"><i class="fa-solid fa-lock"></i> ${c.gateXP} XP</span>` : ''}
              </div>
              <div class="absolute bottom-3 end-3 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-base">
                <i class="fa-solid ${c.icon}"></i>
              </div>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="font-display font-extrabold text-lg leading-snug">${title}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${summary}</p>
              </div>
              <button ${locked ? 'disabled' : ''} onclick="openCourseLesson('${c.id}')" class="w-full py-2.5 rounded-xl ${locked ? 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-white'} text-xs font-extrabold transition flex items-center justify-center gap-2">
                <i class="fa-solid ${locked ? 'fa-lock' : 'fa-book-open'}"></i> ${locked ? `Débloquer à ${c.gateXP} XP` : t('openLesson')}
              </button>
            </div>
          </div>`;
      }).join('');
    }

    function openCourseLesson(id) {
      activeCourseId = id;
      const c = ACADEMY_COURSES.find(x => x.id === id);
      const reader = document.getElementById('course-reader');
      if (!c || !reader) return;
      if ((c.gateXP || 0) > userState.xp) { showToast(`Cours verrouillé : ${c.gateXP} XP nécessaires.`); return; }
      const done = userState.completedCourses.includes(c.id);
      const title = c.title[currentLang] || c.title.fr;
      const summary = c.summary[currentLang] || c.summary.fr;
      const level = c.level[currentLang] || c.level.fr;
      const chapters = c.chapters[currentLang] || c.chapters.fr;

      reader.classList.remove('hidden');
      reader.innerHTML = `
        <div class="relative h-56 sm:h-64 bg-gradient-to-br ${c.gradient} overflow-hidden">
          <img src="${c.photo}" alt="${title}" class="w-full h-full object-cover" onerror="this.style.display='none'" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-black/25"></div>
          <div class="absolute top-4 end-4 z-20 flex items-center gap-2">
            <button onclick="completeCourse('${c.id}')" class="px-4 py-2 rounded-xl ${done ? 'bg-emerald-500 text-slate-950' : 'bg-white text-slate-950 hover:bg-emerald-300'} text-xs font-extrabold shadow-lg transition flex items-center gap-1.5">
              <i class="fa-solid fa-circle-check"></i> ${done ? t('validatedBadge') : t('validateXp')}
            </button>
            <button onclick="activeCourseId=null;document.getElementById('course-reader').classList.add('hidden')" class="px-3 py-2 rounded-xl bg-black/50 hover:bg-black/75 text-white text-xs font-bold backdrop-blur-md border border-white/20 transition">
              ${t('closeBtn')} ✕
            </button>
          </div>
          <div class="absolute bottom-5 start-6 end-6 z-10 text-white">
            <span class="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[10px] font-extrabold uppercase">${level}</span>
            <h3 class="font-display text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">${title}</h3>
          </div>
        </div>
        <div class="p-6 sm:p-8 space-y-5">
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">${summary}</p>
          <div class="space-y-4">
            ${chapters.map(ch => `
              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <h4 class="font-extrabold text-sm sm:text-base text-emerald-500">${ch.h}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${ch.p}</p>
              </div>
            `).join('')}
          </div>
        </div>`;
      reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function completeCourse(id) {
      if (!userState.completedCourses.includes(id)) {
        userState.completedCourses.push(id); userState.xp += 50; updateDashboardStats(); showToast('Cours validé ! +50 XP.');
      } else showToast('Cours déjà validé.');
      renderAcademyCourses(currentAcademyFilter);
      openCourseLesson(id);
    }

    // =========================================================================
    // 7. MAQÂMÂT
    // =========================================================================
    const MAQAMAT_DATA = [
      { id:"rast", name:"Maqâm Rast (راست)", origin:"Andalou / Chaâbi / Oriental", notes:["C4","D4","E4","F4","G4","A4","B4","C5"], quarterNotes:["E4","B4"],
        formula:["1","¾","¾","1","1","¾","¾"], qarar:"Do",
        desc:"Le « roi » des maqâmat : un mode ouvert, lumineux et stable. Sa tierce (Mi½♭) et sa septième (Si½♭) sont abaissées d’un quart de ton, ce qui lui donne cette couleur « neutre », ni vraiment majeure ni vraiment mineure.",
        jins:"Jins Rast (Do–Sol), puis un second jins sur le Sol : souvent Rast, parfois Nahawand ou Hijaz.",
        mood:"Ouvert, lumineux et noble.", western:"Proche de Do majeur, avec le Mi et le Si abaissés d’un quart de ton.",
        fact:"En Syrie, on dit : « si ta nuit doit être longue, chante en Rast » — tant il existe de chansons célèbres dans ce maqâm.",
        tip:"Chante Do – Ré – Mi½♭ – Fa – Sol en gardant le Mi nettement plus bas que le Mi naturel.",
        songs:[
          { t:"Fakkaruni (فكروني)", a:"Oum Kalthoum", y:1966, n:"Musique de Mohamed Abdel Wahab" },
          { t:"Aruh li Meen (أروح لمين)", a:"Oum Kalthoum", y:1958, n:"Musique de Riyad El Sunbati" },
          { t:"El Hobb Kolloh (الحب كله)", a:"Oum Kalthoum", y:1971 },
          { t:"Ya Msaharny (يا مسهرني)", a:"Oum Kalthoum", y:1972 },
          { t:"Ya Mal ish-Sham (يا مال الشام)", a:"Chant traditionnel du Levant", n:"Un grand classique du répertoire en Rast" } ] },
      { id:"bayati", name:"Maqâm Bayati (بياتي)", origin:"Chaâbi / Raï / Folk", notes:["D4","E4","F4","G4","A4","A#4","C5","D5"], quarterNotes:["E4"], labels:{"A#4":"Si♭"},
        formula:["¾","¾","1","1","½","1","1"], qarar:"Ré",
        desc:"L’un des maqâmat les plus utilisés, du chant populaire à la musique savante. Son deuxième degré (Mi½♭) est un peu plus bas que le Mi d’un piano : c’est ce qui donne ce ton chaleureux, intime et expressif.",
        jins:"Jins Bayati (Ré–Sol). La suite varie selon la pièce : Nahawand, Rast, Ajam ou Hijaz sont des chemins très fréquents.",
        mood:"Chaleureux, expressif, souvent associé à la nostalgie et au désir.", western:"Ressemble à Ré mineur, mais avec le 2e degré (Mi) abaissé d’un quart de ton.",
        fact:"On le trouve partout : musique folk, classique, vocale, religieuse et variétés.",
        tip:"Répète Ré – Mi½♭ – Fa comme une courte phrase avant d’ajouter le reste de la gamme.",
        songs:[
          { t:"Ba‘id ‘Anak (بعيد عنك)", a:"Oum Kalthoum", y:1965, n:"Musique de Baligh Hamdy" },
          { t:"Betfaker fi Meen (بتفكر في مين)", a:"Oum Kalthoum", y:1963 },
          { t:"Hobb Eih (حب إيه)", a:"Oum Kalthoum", y:1960 },
          { t:"Hathehe Laylati (هذه ليلتي)", a:"Oum Kalthoum", y:1968 },
          { t:"Ya Rayt Mennon (يا ريت منن)", a:"Fairuz", y:1993 } ] },
      { id:"hijaz", name:"Maqâm Hijaz / Zidane (حجاز)", origin:"Chaâbi / Andalou / Raï", notes:["D4","D#4","F#4","G4","A4","A#4","C5","D5"], quarterNotes:[], labels:{"D#4":"Mi♭","A#4":"Si♭"},
        formula:["½","1½","½","1","½","1","1"], qarar:"Ré",
        desc:"Reconnaissable entre tous grâce à sa seconde augmentée (Mi♭ → Fa#), un grand saut qui donne la couleur « orientale » typique. C’est le maqâm du désir, de la plainte amoureuse et du chant intense.",
        jins:"Jins Hijaz (Ré–Sol) puis un jins sur le Sol (Nahawand ou Rast).",
        mood:"Intense, plaintif : désir et chansons d’amour.", western:"Équivalent du mode phrygien dominant (Ré, Mi♭, Fa#, Sol, La, Si♭, Do).",
        fact:"L’appel à la prière (adhan) est parfois chanté en Hijaz.",
        tip:"Écoute bien le saut Mi♭ → Fa# : c’est la signature du Hijaz. Ne le « lisse » pas.",
        songs:[
          { t:"Ana Fintizarak (أنا في انتظارك)", a:"Musique de Zakariyya Ahmad", n:"Paroles de Bayram al-Tunisi" },
          { t:"Il-Hilwa Di (الحلوة دي)", a:"Sayyid Darwish", n:"Paroles de Badi‘ Khayri" },
          { t:"Ah Ya Zayn (آه يا زين)", a:"Chant traditionnel", n:"Interprété notamment par Wadi al-Safi" },
          { t:"Harramt Ahibbak (حرمت أحبك)", a:"Warda" },
          { t:"Es’al Rouhak (اسأل روحك)", a:"Oum Kalthoum", y:1970, n:"Famille Hijaz Kar" } ] },
      { id:"nahawand", name:"Maqâm Nahawand (نهاوند)", origin:"Andalou / Moderne", notes:["C4","D4","D#4","F4","G4","G#4","B4","C5"], quarterNotes:[], labels:{"D#4":"Mi♭","G#4":"La♭"},
        formula:["1","½","1","1","½","1½","½"], qarar:"Do",
        desc:"Le maqâm le plus familier aux oreilles occidentales : il correspond à la gamme mineure. Tendre, mélancolique, il est omniprésent dans la chanson arabe moderne.",
        jins:"Jins Nahawand (Do–Sol), puis Hijaz ou Kurd sur le Sol.",
        mood:"Mélancolique, tendre, romantique.", western:"Gamme mineure harmonique (Do, Ré, Mi♭, Fa, Sol, La♭, Si).",
        fact:"La majorité des chansons de la pop arabe moderne sont écrites en mode mineur ou Nahawand.",
        tip:"Compare avec Do mineur harmonique au piano : tu retrouves exactement les mêmes notes.",
        songs:[
          { t:"Alf Leila wa Leila (ألف ليلة وليلة)", a:"Oum Kalthoum", y:1969 },
          { t:"Enta el-Hobb (إنت الحب)", a:"Oum Kalthoum", y:1965 },
          { t:"Lamma Bada Yatathanna (لما بدا يتثنى)", a:"Muwashshah classique" },
          { t:"Sidi Mansour (سيدي منصور)", a:"Chanson populaire maghrébine" } ] },
      { id:"sikah", name:"Maqâm Sikah (سيكاه)", origin:"Sika Algérien / Andalou", notes:["E4","F4","G4","A4","B4","C5","D5","E5"], quarterNotes:["E4","B4","E5"],
        formula:["¾","1","1","¾","¾","1","¾"], qarar:"Mi½♭",
        desc:"Un maqâm très particulier : sa note de repos est elle-même un quart de ton (Mi½♭). La mélodie semble flotter, sans jamais « retomber » sur une note tempérée.",
        jins:"Jins Sikah (Mi½♭ – Fa – Sol) sur la tonique ; la partie haute varie selon les traditions.",
        mood:"Flottant, souple, planant.", western:"Comparable au mode phrygien dont la 1re et la 5e note seraient abaissées d’un quart de ton.",
        fact:"En Algérie, « Sika » est aussi le nom de l’une des 12 noubas de la musique andalouse.",
        tip:"Appuie-toi sur la tonique Mi½♭ : ne la remplace pas par un Mi naturel.",
        songs:[
          { t:"Fit el-Ma‘ad (فات الميعاد)", a:"Oum Kalthoum", y:1967 },
          { t:"Lel Sabr Hedod (للصبر حدود)", a:"Oum Kalthoum", y:1964 },
          { t:"Sirat el-Hob (سيرة الحب)", a:"Oum Kalthoum", y:1964 },
          { t:"Jadaka al-Ghaith (جادك الغيث)", a:"Muwashshah andalou", n:"Texte d’Ibn al-Khatib, analysé en Sikah" } ] },
      { id:"kurd", name:"Maqâm Kurd (كرد)", origin:"Raï / Pop DZ", notes:["D4","D#4","F4","G4","A4","A#4","C5","D5"], quarterNotes:[], labels:{"D#4":"Mi♭","A#4":"Si♭"},
        formula:["½","1","1","1","½","1","1"], qarar:"Ré",
        desc:"Un mode sombre et simple, avec un demi-ton à la base. Il n’utilise pas de quart de ton dans sa forme de base, ce qui le rend très facile à jouer sur un clavier ou une guitare : on le retrouve beaucoup dans le raï moderne.",
        jins:"Jins Kurd (Ré–Sol).",
        mood:"Sombre, simple et doux : liberté, romance, tendresse.", western:"Mode phrygien (Ré, Mi♭, Fa, Sol, La, Si♭, Do).",
        fact:"Pas de quart de ton dans sa forme de base : c’est le maqâm « le plus européen » avec Nahawand et Ajam.",
        tip:"Joue-le sur les touches blanches du piano de Mi à Mi : c’est aussi le mode phrygien.",
        songs:[
          { t:"Enta Omri (إنت عمري)", a:"Oum Kalthoum", y:1965, n:"Musique de Mohamed Abdel Wahab" },
          { t:"Awwidt ‘Ayni (عودت عيني)", a:"Oum Kalthoum", y:1957 },
          { t:"Dalili Ehtar (دليلي احتار)", a:"Oum Kalthoum", y:1955 },
          { t:"Hadeeth el-Rouh (حديث الروح)", a:"Oum Kalthoum", y:1967 },
          { t:"Ya Zalemny (يا ظالمني)", a:"Oum Kalthoum", y:1954 } ] },
      { id:"saba", name:"Maqâm Saba (صبا)", origin:"Oriental classique", notes:["D4","E4","F4","F#4","A4","A#4","C5","C#5"], quarterNotes:["E4"], labels:{"F#4":"Sol♭","A#4":"Si♭","C#5":"Ré♭"},
        formula:["¾","¾","½","1½","½","1","½"], qarar:"Ré",
        desc:"Un maqâm très populaire et unique : ses intervalles resserrés (Ré, Mi½♭, Fa, Sol♭) lui donnent une identité immédiatement reconnaissable. Sa gamme monte jusqu’au Ré♭ au lieu de l’octave juste.",
        jins:"Jins Saba sur la tonique, chevauché par un Hijaz sur le 3e degré, puis Ajam ou Nikriz sur le 6e.",
        mood:"Très expressif, aux intervalles serrés.", western:"Pas d’équivalent occidental simple.",
        fact:"Les morceaux en Saba se terminent généralement en retombant sur la tonique (Ré).",
        tip:"Travaille d’abord Ré – Mi½♭ – Fa – Sol♭ (le jins Saba) avant de monter plus haut.",
        songs:[
          { t:"Howwa Sahih el-Hawa Ghallab (هو صحيح الهوى غلاب)", a:"Oum Kalthoum", y:1960 } ] },
      { id:"ajam", name:"Maqâm Ajam (عجم)", origin:"Oriental / Moderne", notes:["C4","D4","E4","F4","G4","A4","B4","C5"], quarterNotes:[],
        formula:["1","1","½","1","1","1","½"], qarar:"Do",
        desc:"Le maqâm identique à la gamme majeure occidentale : brillant, stable et joyeux. Il sert de pont naturel entre la musique arabe et la musique occidentale.",
        jins:"Jins Ajam, identique à la gamme majeure.",
        mood:"Brillant et stable.", western:"Identique à la gamme majeure (Do, Ré, Mi, Fa, Sol, La, Si).",
        fact:"C’est le maqâm le plus proche de la musique occidentale.",
        tip:"Joue-le sur les touches blanches de Do à Do.",
        songs:[
          { t:"Amal Hayati (أمل حياتي)", a:"Oum Kalthoum", y:1965 } ] }
    ];
    const NOUBAS_DZ = [
      {
        n: "Dhîl", ar: "الذيل", family: "Moual", west: "Mode de Do / Ré (ouvert)",
        mood: "Majestueux, solennel et équilibré",
        desc: "Nouba d’ouverture par excellence, historiquement associée à la quiétude et à la maîtrise modale. Elle dérive du mode fondamental Moual.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "M’djenba", ar: "المجنبة", family: "Zidân", west: "Proche du mode mineur / phrygien",
        mood: "Intime, profond et délicat",
        desc: "Son nom vient du vocabulaire du luth (mujannab, la corde voisine/décalée). Dérivée du mode Zidân, elle est réputée pour la finesse de ses ornements vocaux.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "H’sine", ar: "الحسين", family: "‘Irâq", west: "Mode de Ré / Mi (proche Dorien)",
        mood: "Chaleureux, élégant et émouvant",
        desc: "Construite sur le tab‘ H’sine (dérivé de ‘Irâq Matlûq), elle figure parmi les noubas les plus riches en pièces vocales et instrumentales, notamment dans le Gharnati.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Raml el-Maya", ar: "رمل الماية", family: "Fondamental", west: "Éolien / Dorien",
        mood: "Lumineux, noble et très populaire",
        desc: "Considérée comme la nouba la plus jouée et la plus appréciée du répertoire algérien. Elle possède son propre istikhbār et a inspiré de nombreux enregistrements sur 78 tours.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Raml", ar: "رمل العشية", family: "Zidân", west: "Proche phrygien dominant",
        mood: "Nostalgique, rêveur et du soir",
        desc: "Souvent appelée Raml el-‘Achiyya (le sable du soir), elle dérive du mode Zidân et évoque traditionnellement la lumière déclinante de la fin d’après-midi.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Ghrib", ar: "الغريب", family: "‘Irâq", west: "Dorien",
        mood: "Mélancolique, étrange et contemplatif",
        desc: "Son nom signifie « l’étranger ». Dérivée de ‘Irâq, elle conserve une touche particulière : c’est l’une des rares noubas à avoir préservé sa tūšiyyet al-inṣirāfāt et sa tūšiyyet al-kamāl.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Zidân", ar: "زيدان", family: "Fondamental", west: "Phrygien dominant (type Hijaz)",
        mood: "Intense, dramatique et passionné",
        desc: "Mode fondamental très expressif grâce à sa seconde augmentée. Il partage une grande parenté avec le maqâm Hijaz et nourrit largement le chaâbi et le hawzi.",
        maq: "hijaz",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Rasd", ar: "الرصد", family: "Raml el-Maya", west: "Proche majeur / Rast",
        mood: "Stable, ample et souverain",
        desc: "Dérivée de Raml el-Maya, cette nouba est appréciée pour sa clarté mélodique et ses cadences amples.",
        maq: "rast",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Mazmûm", ar: "المزموم", family: "Fondamental", west: "Ionien (Gamme majeure)",
        mood: "Clair, joyeux et serein",
        desc: "Mode fondamental équivalent à la gamme majeure occidentale. Il dégage une atmosphère lumineuse, franche et festive, idéale pour les pièces enlevées.",
        maq: "ajam",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Rasd ed-Dhîl", ar: "رصد الذيل", family: "Moual", west: "Proche majeur / mixolydien",
        mood: "Majestueux, profond et apaisé",
        desc: "Mode dérivé du Moual, véritable pont mélodique entre Rasd et Dhîl. Très présent dans le patrimoine classique de la Sanaâ et du Malouf.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Maya", ar: "الماية", family: "Moual", west: "Proche majeur / mixte",
        mood: "Raffiné, fluide et très chantant",
        desc: "L’une des quatre noubas les plus jouées après Raml el-Maya. Son équilibre mélodique se prête aussi bien aux lents solennels qu’aux khlâs dansants.",
        schools: "Sanaâ • Gharnati • Malouf"
      },
      {
        n: "Sika", ar: "السيكاه", family: "Fondamental", west: "Phrygien (tonique au quart de ton)",
        mood: "Flottant, aérien et subtil",
        desc: "Mode fondamental reposant sur Mi½♭ (quart de ton). Très présent dans la musique andalouse algérienne et dans le répertoire oriental.",
        maq: "sikah",
        schools: "Sanaâ • Gharnati • Malouf"
      }
    ];
    const NOUBA_SCHOOLS = [
      { name: "Sanaâ (الصنعة)", city: "Alger", ref: "Tradition de Cordoue", color: "emerald", desc: "Signifie « métier » ou « maîtrise musicale ». Style raffiné, équilibré et très structuré, qui a fortement nourri le Chaâbi algérois." },
      { name: "Gharnati (الغرناطي)", city: "Tlemcen", ref: "Tradition de Grenade", color: "amber", desc: "Répertoire réputé pour sa richesse rythmique et mélodique, avec de nombreux préludes (mšālyā, kūrsi) et un lien étroit avec le Hawzi." },
      { name: "Malouf (المالوف)", city: "Constantine", ref: "Tradition de Séville", color: "cyan", desc: "Signifie « fidèle à la tradition ». Caractérisé par un ordre propre des mouvements (le darj y suit souvent le m’cedder) et une grande expressivité vocale." }
    ];
    const NOUBA_MOVEMENTS = [
      { step: "Préludes", name: "Dāyrā / Mšālyā / Tūšiyya", tempo: "Libre → Modéré", desc: "Ouvertures vocales et instrumentales pour exposer le tab‘ (mode) et accorder l’orchestre." },
      { step: "1", name: "M’çaddar (المصدر)", tempo: "Très lent (16/4 ou 16/8)", desc: "« Installation » : pièce maîtresse, lente, solennelle et majestueuse de la nouba." },
      { step: "2", name: "Btayhi (البطايحي)", tempo: "Lent (4/4 ou 6/8)", desc: "« Allongé » : deuxième mouvement vocal et instrumental, ample et expressif." },
      { step: "3", name: "Derj (الدرج)", tempo: "Modéré (3/4 ou 6/8)", desc: "« Étape » : rythme plus allant qui prépare l’accélération de la seconde partie." },
      { step: "4", name: "Insirâf (الانصراف)", tempo: "Rapide (6/8)", desc: "« Sortie » : mouvement vif et entraînant, souvent précédé d’un interlude instrumental." },
      { step: "5", name: "Khlâs (الخلاص)", tempo: "Très rapide (6/8)", desc: "« Final » : clôture alerte, brillante et dansante de la nouba, parfois suivie d’une Qadriyya." }
    ];
    const MAQ_T = {
      search: { fr:"Rechercher : maqâm, chanson, artiste, mode, caractère…", en:"Search: maqam, song, artist, mode, mood…", ar:"ابحث: مقام، أغنية، فنان، طابع…" },
      what: { fr:"C’est quoi un maqâm ?", en:"What is a maqam?", ar:"ما هو المقام؟" },
      whatTxt: { fr:"Un maqâm est bien plus qu’une gamme : c’est un mode avec ses notes, ses « jins » (petits groupes de 3 à 5 notes), ses notes de repos, ses habitudes mélodiques et son caractère. Certains degrés se jouent au quart de ton (noté ½♭) : une note à mi-chemin entre le bémol et le naturel.", en:"A maqam is more than a scale: a mode with its notes, its jins (small 3–5 note groups), resting notes, melodic habits and mood. Some degrees are played a quarter tone lower (½♭): halfway between flat and natural.", ar:"المقام أكثر من سلّم: هو نمط له نغماته وأجناسه ونغمات استقراره وطابعه. بعض الدرجات تُعزف بربع تون (½♭)." },
      quarter: { fr:"Le quart de ton", en:"The quarter tone", ar:"ربع التون" },
      quarterTxt: { fr:"Écoute la différence entre Mi♭, Mi½♭ et Mi naturel : c’est le cœur du Rast, du Bayati et du Sikah.", en:"Hear the difference between E♭, E½♭ and E natural: the heart of Rast, Bayati and Sikah.", ar:"استمع للفرق بين مي♭ ومي½♭ ومي: قلب راست وبياتي وسيكاه." },
      ear: { fr:"Test d’oreille", en:"Ear test", ar:"اختبار الأذن" },
      earTxt: { fr:"Je joue une gamme mystérieuse : retrouve son maqâm !", en:"I play a mystery scale: find its maqam!", ar:"أعزف سلّماً مجهولاً: اكتشف مقامه!" },
      earStart: { fr:"Jouer une gamme mystère", en:"Play a mystery scale", ar:"شغّل سلّماً مجهولاً" }, earAgain: { fr:"Réécouter", en:"Replay", ar:"أعد الاستماع" }, earNext: { fr:"Suivant", en:"Next", ar:"التالي" },
      up: { fr:"↑ Monter", en:"↑ Up", ar:"↑ صعود" }, down: { fr:"↓ Descendre", en:"↓ Down", ar:"↓ هبوط" }, both: { fr:"↕ Aller-retour", en:"↕ Up & down", ar:"↕ صعود وهبوط" },
      detail: { fr:"Voir le détail", en:"See details", ar:"عرض التفاصيل" }, close: { fr:"Réduire", en:"Collapse", ar:"إخفاء" },
      songs: { fr:"Chansons qui utilisent ce maqâm", en:"Songs using this maqam", ar:"أغانٍ بهذا المقام" }, listen: { fr:"Écouter", en:"Listen", ar:"استمع" },
      note: { fr:"Classement d’après des analyses publiées. Un même morceau peut moduler vers d’autres maqâmat, et les avis varient selon les versions.", en:"Classification based on published analyses. A piece can modulate to other maqamat, and views vary between versions.", ar:"التصنيف بحسب تحليلات منشورة؛ قد ينتقل اللحن إلى مقامات أخرى وتختلف الآراء بين النسخ." },
      formula: { fr:"Intervalles (en tons)", en:"Intervals (in tones)", ar:"الأبعاد (بالتون)" },
      qarar: { fr:"Note de repos (qarâr)", en:"Resting note (qarar)", ar:"القرار" }, jins: { fr:"Jins (structure)", en:"Jins (structure)", ar:"الأجناس" },
      mood: { fr:"Caractère", en:"Mood", ar:"الطابع" }, western: { fr:"Équivalent occidental", en:"Western equivalent", ar:"المقابل الغربي" }, tip: { fr:"Conseil", en:"Tip", ar:"نصيحة" }, fact: { fr:"À savoir", en:"Good to know", ar:"معلومة" },
      noRes: { fr:"Aucun maqâm ne correspond à", en:"No maqam matches", ar:"لا مقام يطابق" },
      nouba: { fr:"Les 12 noubas algériennes", en:"The 12 Algerian noubas", ar:"النوبات الجزائرية الاثنتا عشرة" },
      noubaTxt: { fr:"En musique andalouse algérienne, chaque nouba est construite sur un mode appelé « tab‘ », notion apparentée au maqâm. Elles se jouent dans trois écoles : la Sanaa (Alger), le Gharnati (Tlemcen) et le Malouf (Constantine). Une nouba enchaîne plusieurs mouvements (m’çaddar, btayhi, derj, insirâf, khlâs).", en:"In Algerian Andalusian music, each nouba is built on a mode called a tab‘, a notion related to the maqam. It is played in three schools: Sanaa (Algiers), Gharnati (Tlemcen) and Malouf (Constantine).", ar:"في الموسيقى الأندلسية الجزائرية تُبنى كل نوبة على طبع، وهو مفهوم قريب من المقام، وتُؤدّى في ثلاث مدارس: الصنعة (الجزائر) والغرناطي (تلمسان) والمالوف (قسنطينة)." }
    };
    let selectedMaqamId = "hijaz", maqamQuery = "", earQ = { id:"", done:false, ok:0, n:0, picked:"" }, maqTimers = [];

    const maqLabel = (m, n) => (m.labels && m.labels[n]) || NOTE_SOLFEGE_MAP[n.replace(/[0-9]/g, "")] || n.replace(/[0-9]/g, "");
    const maqShort = m => m.name.split("(")[0].replace("Maqâm ", "").trim();
    function maqSeq(m, dir) {
      const up = m.notes.slice();
      if (dir === "down") return up.slice().reverse();
      if (dir === "both") return up.concat(up.slice(0, -1).reverse());
      return up;
    }
    function flashMaqamNote(id, n) {
      document.querySelectorAll(".mq-on").forEach(el => { el.classList.remove("mq-on", "scale-110"); el.style.background = ""; el.style.color = ""; });
      if (n) document.querySelectorAll('[data-mq="' + id + '|' + n + '"]').forEach(el => { el.classList.add("mq-on", "scale-110"); el.style.background = "#ec4899"; el.style.color = "#fff"; });
    }
    function playNotesSeq(notes, quarterSet, stepMs = 290, startMs = 0, flashId = "") {
      notes.forEach((n, i) => maqTimers.push(setTimeout(() => {
        if (flashId) flashMaqamNote(flashId, n);
        playNoteName(n, "piano", 0.55, 0, quarterSet.includes(n));
      }, startMs + i * stepMs)));
      if (flashId) maqTimers.push(setTimeout(() => flashMaqamNote(flashId, ""), startMs + notes.length * stepMs + 300));
      return startMs + notes.length * stepMs;
    }
    function stopMaqamTimers() { maqTimers.forEach(clearTimeout); maqTimers = []; }
    function playMaqamScaleOnPiano(id, dir = "up", flash = true) {
      const m = MAQAMAT_DATA.find(x => x.id === id) || MAQAMAT_DATA[0];
      stopMaqamTimers();
      playNotesSeq(maqSeq(m, dir), m.quarterNotes, 290, 0, flash ? m.id : "");
    }
    function playQuarterLab() {
      stopMaqamTimers();
      [["D#4", false], ["E4", true], ["E4", false]].forEach(([n, q], i) => maqTimers.push(setTimeout(() => playNoteName(n, "piano", 0.95, 0, q), i * 1100)));
    }
    function playRastVsMajor() {
      stopMaqamTimers();
      const major = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"], rast = MAQAMAT_DATA.find(x => x.id === "rast");
      const end = playNotesSeq(major, [], 260, 0, "");
      playNotesSeq(rast.notes, rast.quarterNotes, 260, end + 700, "");
    }
    function selectMaqam(id) { selectedMaqamId = selectedMaqamId === id ? "" : id; renderMaqamatGrid(); }
    function onMaqamSearch(val) { maqamQuery = val; const x = document.getElementById("maq-search-clear"); if (x) x.classList.toggle("hidden", !val); renderMaqamatGrid(); }
    function clearMaqamSearch() { maqamQuery = ""; const i = document.getElementById("maq-search-in"); if (i) { i.value = ""; i.focus(); } onMaqamSearch(""); }
    function maqYouTube(s) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(s.t.replace(/\s*\(.*\)\s*/, "") + " " + (s.a || "")); }

    // ---- Test d'oreille ----
    function startEarTest() {
      const m = MAQAMAT_DATA[Math.floor(Math.random() * MAQAMAT_DATA.length)];
      earQ.id = m.id; earQ.done = false; earQ.picked = "";
      playMaqamScaleOnPiano(m.id, "up", false); renderEarBox();
    }
    function replayEar() { if (earQ.id) playMaqamScaleOnPiano(earQ.id, "up", false); }
    function answerEar(id) {
      if (!earQ.id || earQ.done) return;
      earQ.done = true; earQ.picked = id; earQ.n++;
      if (id === earQ.id) { earQ.ok++; if (typeof userState !== "undefined") { userState.xp += 5; if (typeof updateDashboardStats === "function") updateDashboardStats(); if (typeof saveUserState === "function") saveUserState(); } }
      renderEarBox();
    }
    function renderEarBox() {
      const box = document.getElementById("maq-ear"); if (!box) return;
      const right = earQ.done && earQ.picked === earQ.id, target = MAQAMAT_DATA.find(x => x.id === earQ.id);
      box.innerHTML = `
        <p class="text-[11px] text-slate-500 dark:text-slate-400">${GT(MAQ_T.earTxt)}</p>
        ${!earQ.id ? `<button onclick="startEarTest()" class="rgb-glow-btn px-4 py-2 rounded-xl text-slate-950 text-xs font-extrabold"><i class="fa-solid fa-headphones me-1"></i>${GT(MAQ_T.earStart)}</button>` : `
          <div class="flex flex-wrap gap-1.5" dir="ltr">${MAQAMAT_DATA.map(m => `<button ${earQ.done ? "disabled" : ""} onclick="answerEar('${m.id}')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition ${earQ.done ? (m.id === earQ.id ? "bg-emerald-500 text-slate-950" : (m.id === earQ.picked ? "bg-rose-500 text-white" : "bg-slate-100 dark:bg-slate-800 opacity-50")) : "bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500 hover:text-slate-950"}">${maqShort(m)}</button>`).join("")}</div>
          <div class="flex flex-wrap items-center gap-2">
            <button onclick="replayEar()" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold"><i class="fa-solid fa-rotate-right me-1"></i>${GT(MAQ_T.earAgain)}</button>
            ${earQ.done ? `<button onclick="startEarTest()" class="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-[11px] font-extrabold">${GT(MAQ_T.earNext)} →</button><span class="text-[11px] font-bold ${right ? "text-emerald-500" : "text-rose-500"}">${right ? "Bravo ! +5 XP" : "C’était : " + maqShort(target)}</span>` : ""}
            <span class="ms-auto text-[11px] font-bold text-slate-400">${earQ.ok} / ${earQ.n}</span>
          </div>`}`;
    }

    function maqCard(o) {
      const m = o.m, terms = o.terms, sel = m.id === selectedMaqamId;
      const notesRow = m.notes.map((n, i) => {
        const isQ = m.quarterNotes.includes(n);
        return `<div class="flex flex-col items-center gap-1"><button data-mq="${m.id}|${n}" onclick="event.stopPropagation();playNoteName('${n}','piano',0.65,0,${isQ});" class="px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${isQ ? "bg-amber-500/20 text-amber-500 border border-amber-500/40" : "bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-slate-950"}">${maqLabel(m, n)}${isQ ? " ½♭" : ""}</button><span class="text-[10px] font-mono text-slate-400">${i < m.formula.length ? m.formula[i] : ""}</span></div>`;
      }).join("");
      const playBtns = `<div class="flex flex-wrap gap-2">
          <button onclick="event.stopPropagation();playMaqamScaleOnPiano('${m.id}','up')" class="rgb-glow-btn px-3.5 py-2 rounded-xl text-slate-950 text-xs font-extrabold"><i class="fa-solid fa-play me-1"></i>${GT(MAQ_T.up)}</button>
          <button onclick="event.stopPropagation();playMaqamScaleOnPiano('${m.id}','down')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold hover:bg-emerald-500 hover:text-slate-950 transition">${GT(MAQ_T.down)}</button>
          <button onclick="event.stopPropagation();playMaqamScaleOnPiano('${m.id}','both')" class="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold hover:bg-emerald-500 hover:text-slate-950 transition">${GT(MAQ_T.both)}</button></div>`;
      const info = (label, txt) => `<div><span class="text-[10px] font-extrabold uppercase text-amber-500">${GT(label)}</span><p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">${txt}</p></div>`;
      const detail = sel ? `
        <div class="grid sm:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
          ${info(MAQ_T.qarar, `<span class="font-bold text-emerald-500">${m.qarar}</span>`)}
          ${info(MAQ_T.formula, `<span class="font-mono" dir="ltr">${m.formula.join(" – ")}</span>`)}
          ${info(MAQ_T.mood, escHtml(m.mood))}
          ${info(MAQ_T.western, escHtml(m.western))}
          <div class="sm:col-span-2">${info(MAQ_T.jins, escHtml(m.jins))}</div>
          <div class="sm:col-span-2 p-3 rounded-xl bg-cyan-500/10 text-xs"><b class="text-cyan-500">${GT(MAQ_T.tip)} :</b> ${escHtml(m.tip)}</div>
          <div class="sm:col-span-2 p-3 rounded-xl bg-amber-500/10 text-xs"><b class="text-amber-500">${GT(MAQ_T.fact)} :</b> ${escHtml(m.fact)}</div>
        </div>
        <div class="space-y-2">
          <span class="text-[11px] font-extrabold uppercase text-emerald-500"><i class="fa-solid fa-music me-1"></i>${GT(MAQ_T.songs)} (${m.songs.length})</span>
          ${m.songs.map(s => `<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div class="min-w-0"><p class="text-xs font-bold">${srchHL(s.t, terms)}</p><p class="text-[11px] text-slate-400">${srchHL(s.a || "", terms)}${s.y ? " • " + s.y : ""}${s.n ? " • " + escHtml(s.n) : ""}</p></div>
            <a href="${maqYouTube(s)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()" class="shrink-0 px-3 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-[11px] font-extrabold hover:bg-rose-500 hover:text-white transition"><i class="fa-brands fa-youtube me-1"></i>${GT(MAQ_T.listen)}</a></div>`).join("")}
          <p class="text-[10px] text-slate-400">${GT(MAQ_T.note)}</p>
        </div>` : "";
      return `
        <div class="studio-card p-5 rounded-3xl bg-white dark:bg-slate-900 border ${sel ? "border-cyan-500 ring-2 ring-cyan-500/20 md:col-span-2" : "border-slate-200 dark:border-slate-800"} space-y-4">
          <div class="flex items-start justify-between gap-3 cursor-pointer" onclick="selectMaqam('${m.id}')">
            <div><span class="text-[11px] font-extrabold text-amber-500 uppercase">${srchHL(m.origin, terms)}</span><h3 class="font-display text-xl font-extrabold mt-0.5">${srchHL(m.name, terms)}</h3></div>
            <span class="shrink-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">${sel ? GT(MAQ_T.close) : GT(MAQ_T.detail)} <i class="fa-solid ${sel ? "fa-chevron-up" : "fa-chevron-down"} ms-1"></i></span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${srchHL(sel ? m.desc : (m.desc.length > 150 ? m.desc.slice(0, 147) + "…" : m.desc), terms)}</p>
          <div class="flex flex-wrap gap-1.5" dir="ltr">${notesRow}</div>
          ${playBtns}
          ${!sel && o.hit && o.hit.includes("songs") ? `<div class="text-[11px] text-yellow-600 dark:text-yellow-300 font-bold"><i class="fa-solid fa-music me-1"></i>${m.songs.filter(s => srchMatch({ x: s.t + " " + s.a }, terms, {}).ok).map(s => srchHL(s.t, terms)).join(" • ")}</div>` : ""}
          ${detail}
        </div>`;
    }

    function renderMaqamatGrid() {
      const grid = document.getElementById("maq-grid"); if (!grid) return;
      const terms = srchTerms(maqamQuery);
      let list = MAQAMAT_DATA.map(m => {
        if (!terms.length) return { m, terms, hit: [] };
        const r = srchMatch({ name: m.name, origin: m.origin, desc: m.desc, mood: m.mood, western: m.western, jins: m.jins, qarar: m.qarar, songs: m.songs.map(s => s.t + " " + s.a + " " + (s.n || "")).join(" ") }, terms, { name: 5, origin: 3, songs: 3, mood: 1, western: 1, jins: 1, desc: 1, qarar: 1 });
        return r.ok ? { m, terms, hit: r.hit, score: r.score } : null;
      }).filter(Boolean);
      if (terms.length) list.sort((a, b) => b.score - a.score);
      const cnt = document.getElementById("maq-count"); if (cnt) cnt.textContent = list.length + " / " + MAQAMAT_DATA.length;
      grid.innerHTML = list.length ? list.map(maqCard).join("") : `<div class="md:col-span-2 p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400">${GT(MAQ_T.noRes)} « ${escHtml(maqamQuery)} »</div>`;
    }

    function renderMaqamat() {
      const root = document.getElementById("maqamat-root"); if (!root) return;
      root.innerHTML = `
        <div class="rgb-border-card p-4 rounded-3xl bg-white dark:bg-slate-900 flex items-center gap-3">
          <div class="relative flex-1">
            <i class="fa-solid fa-magnifying-glass absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
            <input id="maq-search-in" type="text" value="${escHtml(maqamQuery)}" oninput="onMaqamSearch(this.value)" placeholder="${escHtml(GT(MAQ_T.search))}" autocomplete="off" class="w-full ps-9 pe-9 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
            <button id="maq-search-clear" onclick="clearMaqamSearch()" class="${maqamQuery ? "" : "hidden"} absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"><i class="fa-solid fa-circle-xmark"></i></button>
          </div>
          <span id="maq-count" class="text-[11px] font-bold text-slate-400 shrink-0"></span>
        </div>
        <div class="grid md:grid-cols-3 gap-4">
          <div class="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2"><h4 class="font-display font-extrabold text-sm"><i class="fa-solid fa-circle-info text-cyan-500 me-1.5"></i>${GT(MAQ_T.what)}</h4><p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">${GT(MAQ_T.whatTxt)}</p></div>
          <div class="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"><h4 class="font-display font-extrabold text-sm"><i class="fa-solid fa-wave-square text-amber-500 me-1.5"></i>${GT(MAQ_T.quarter)}</h4><p class="text-[11px] text-slate-500 dark:text-slate-400">${GT(MAQ_T.quarterTxt)}</p>
            <div class="flex flex-wrap gap-2"><button onclick="playQuarterLab()" class="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-500 text-[11px] font-extrabold">Mi♭ → Mi½♭ → Mi</button><button onclick="playRastVsMajor()" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-extrabold">Do majeur → Rast</button></div></div>
          <div class="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"><h4 class="font-display font-extrabold text-sm"><i class="fa-solid fa-headphones text-emerald-500 me-1.5"></i>${GT(MAQ_T.ear)}</h4><div id="maq-ear" class="space-y-3"></div></div>
        </div>
        <div id="maq-grid" class="grid md:grid-cols-2 gap-5"></div>
        <div class="rgb-border-card p-6 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-slate-900/5 to-amber-500/10 border border-emerald-500/25 space-y-6">
          <div class="space-y-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 text-[10px] font-extrabold uppercase tracking-wider">
              <i class="fa-solid fa-landmark"></i> Patrimoine Savant • Al-Andalus → Algérie
            </span>
            <h4 class="font-display font-extrabold text-2xl"><i class="fa-solid fa-mosque text-emerald-500 me-2"></i>${GT(MAQ_T.nouba)}</h4>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              Héritées des 24 noubas attribuées à <strong>Ziryab</strong>, l’Algérie en préserve <strong>12 complètes</strong> (plus 4 incomplètes : <em>‘Irâq, Ghribat el-H’sine, Moual et Jarka</em>).
              Chaque nouba est une suite vocale et instrumentale bâtie sur un mode appelé <strong>« tab‘ »</strong> (طبع) et chantée en <em>muwashshah</em> (arabe classique) ou <em>zadjal</em> (arabe dialectal).
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-3">
            ${NOUBA_SCHOOLS.map(sc => `
              <div class="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display font-extrabold text-sm text-${sc.color}-500">${sc.name}</span>
                  <span class="px-2 py-0.5 rounded-full bg-${sc.color}-500/15 text-${sc.color}-500 text-[10px] font-bold">${sc.city}</span>
                </div>
                <div class="text-[10px] font-bold text-slate-400 uppercase">${sc.ref}</div>
                <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${sc.desc}</p>
              </div>
            `).join("")}
          </div>

          <div class="space-y-2.5">
            <h5 class="text-xs font-extrabold uppercase tracking-wider text-amber-500"><i class="fa-solid fa-layer-group me-1.5"></i>Architecture d’une Nouba (du plus lent au plus rapide)</h5>
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${NOUBA_MOVEMENTS.map(mv => `
                <div class="p-3 rounded-2xl bg-white/70 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 flex gap-3 items-start">
                  <span class="shrink-0 w-7 h-7 rounded-xl bg-amber-500/20 text-amber-500 text-[11px] font-extrabold flex items-center justify-center">${mv.step === "Préludes" ? "𝄞" : mv.step}</span>
                  <div class="min-w-0">
                    <div class="font-bold text-xs">${mv.name}</div>
                    <div class="text-[10px] font-mono text-emerald-500 font-bold">${mv.tempo}</div>
                    <p class="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">${mv.desc}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="space-y-2.5">
            <h5 class="text-xs font-extrabold uppercase tracking-wider text-emerald-500"><i class="fa-solid fa-music me-1.5"></i>Catalogue détaillé des 12 Noubas complètes</h5>
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              ${NOUBAS_DZ.map((n, idx) => `
                <div class="p-4 rounded-2xl bg-white/85 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 transition flex flex-col justify-between gap-2.5">
                  <div class="space-y-1.5">
                    <div class="flex items-start justify-between gap-2">
                      <div>
                        <span class="text-[10px] font-mono font-bold text-slate-400">#${idx + 1} • Famille ${n.family}</span>
                        <h6 class="font-display font-extrabold text-sm">${n.n} <span class="text-amber-500 font-normal ms-1">${n.ar}</span></h6>
                      </div>
                      ${n.maq ? `<button onclick="selectedMaqamId='${n.maq}';renderMaqamatGrid();document.getElementById('maq-grid').scrollIntoView({behavior:'smooth'})" class="shrink-0 px-2 py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] font-extrabold hover:bg-emerald-400 transition">Maqâm →</button>` : ""}
                    </div>
                    <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${n.desc}</p>
                  </div>
                  <div class="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                    <span class="font-bold text-cyan-500"><i class="fa-solid fa-sparkles me-1"></i>${n.mood}</span>
                    <span class="text-slate-400 font-mono">${n.west}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>`;
      renderEarBox(); renderMaqamatGrid();
    }

    // =========================================================================
    // 8. CHANSONS & CULTURE
    // =========================================================================
    // ---- Recherche globale (titre, artiste, auteur, genre, paroles, accords) sans accents, multi-mots ----
    let songsSearchQuery = '', songsGenreFilter = '', songsSort = 'recent', songsMineOnly = false;
    const SRCH_MARKS = /[\u0300-\u036f\u064B-\u065F\u0670]/g;
    const srchNorm = str => String(str || '').normalize('NFD').replace(SRCH_MARKS, '').toLowerCase();
    const srchTerms = q => srchNorm(q).split(/\s+/).filter(Boolean);
    function srchMap(text) {
      const src = String(text || ''); let norm = ''; const map = [];
      for (let i = 0; i < src.length; i++) {
        const ch = src[i].normalize('NFD').replace(SRCH_MARKS, '').toLowerCase();
        for (let k = 0; k < ch.length; k++) { norm += ch[k]; map.push(i); }
      }
      return { norm, map };
    }
    function srchHL(text, terms) {
      const src = String(text == null ? '' : text);
      if (!terms.length) return escHtml(src);
      const { norm, map } = srchMap(src), ranges = [];
      terms.forEach(tm => { let p = 0; while ((p = norm.indexOf(tm, p)) !== -1) { ranges.push([map[p], map[p + tm.length - 1] + 1]); p += tm.length; } });
      if (!ranges.length) return escHtml(src);
      ranges.sort((a, b) => a[0] - b[0]);
      const merged = [];
      ranges.forEach(r => { const l = merged[merged.length - 1]; if (l && r[0] <= l[1]) l[1] = Math.max(l[1], r[1]); else merged.push(r.slice()); });
      let out = '', pos = 0;
      merged.forEach(([a, b]) => { out += escHtml(src.slice(pos, a)) + '<mark class="bg-yellow-300/70 dark:bg-yellow-400/40 text-inherit rounded px-0.5">' + escHtml(src.slice(a, b)) + '</mark>'; pos = b; });
      return out + escHtml(src.slice(pos));
    }
    function srchMatch(fields, terms, weights) {
      if (!terms.length) return { ok: true, score: 0, hit: [] };
      const norms = {}; Object.keys(fields).forEach(k => norms[k] = srchNorm(fields[k]));
      let score = 0; const hit = new Set();
      for (const tm of terms) {
        let found = false;
        for (const k in norms) if (norms[k].includes(tm)) { found = true; hit.add(k); score += weights[k] || 1; }
        if (!found) return { ok: false };
      }
      return { ok: true, score, hit: [...hit] };
    }
    const SRCH_LBL = {
      title: { fr:'Titre', en:'Title', ar:'العنوان' }, artist: { fr:'Artiste', en:'Artist', ar:'الفنان' }, author: { fr:'Auteur', en:'Author', ar:'الناشر' },
      genre: { fr:'Genre', en:'Genre', ar:'النوع' }, lyrics: { fr:'Paroles', en:'Lyrics', ar:'الكلمات' }, chords: { fr:'Accords', en:'Chords', ar:'الكوردات' },
      name: { fr:'Nom', en:'Name', ar:'الاسم' }, region: { fr:'Région / École', en:'Region / School', ar:'المنطقة / المدرسة' }, info: { fr:'Biographie', en:'Biography', ar:'السيرة' }
    };
    const SRCH_TXT = {
      ph: { fr:'Rechercher dans tout : titre, artiste, auteur, paroles, accords, culture…', en:'Search everything: title, artist, author, lyrics, chords, culture…', ar:'ابحث في كل شيء: العنوان، الفنان، الناشر، الكلمات، الكوردات، الثقافة…' },
      all: { fr:'Tous', en:'All', ar:'الكل' }, mine: { fr:'Mes chansons', en:'My songs', ar:'أغانيي' },
      sortRecent: { fr:'Plus récentes', en:'Most recent', ar:'الأحدث' }, sortTitle: { fr:'Titre A→Z', en:'Title A→Z', ar:'العنوان أ→ي' }, sortArtist: { fr:'Artiste A→Z', en:'Artist A→Z', ar:'الفنان أ→ي' },
      found: { fr:'Trouvé dans', en:'Found in', ar:'وُجد في' }, none: { fr:'Aucun résultat pour', en:'No result for', ar:'لا نتيجة لـ' },
      noneHint: { fr:'Essaie un seul mot, un autre mot de la chanson ou retire les filtres.', en:'Try a single word, another word from the song or clear the filters.', ar:'جرّب كلمة واحدة أو كلمة أخرى من الأغنية أو ألغِ المرشحات.' },
      songs: { fr:'chansons', en:'songs', ar:'أغنية' }, sheets: { fr:'fiches culture', en:'culture sheets', ar:'بطاقات ثقافية' }, lines: { fr:'lignes', en:'lines', ar:'أسطر' },
      catalog: { fr:'Catalogue DZ Music', en:'DZ Music catalog', ar:'كتالوج DZ Music' }, notes: { fr:'Notes & repères', en:'Notes & tips', ar:'ملاحظات وإرشادات' },
      noChords: { fr:'Accords à transcrire à l’oreille', en:'Chords to transcribe by ear', ar:'الكوردات تُستخرج بالأذن' }
    };
    // ---- Catalogue DZ Music : chansons connues & fiches culture (intégrés au site) ----
    // Les paroles ne sont pas reproduites (droits d'auteur) ; les accords sont des grilles simplifiées pour apprendre.
    const FEATURED_SONGS = [];
    const FEATURED_CULTURE = [
      { name:'El Hadj M’Hamed El Anka', region:'Chaâbi • Alger (Casbah)', info:'Maître et père du chaâbi (1907–1978). Il a donné sa forme moderne à ce genre populaire algérois, inspiré du medh et de la musique andalouse, et a enseigné au conservatoire d’Alger.' },
      { name:'Dahmane El Harrachi', region:'Chaâbi • El Harrach, Alger', info:'Chanteur, auteur et compositeur (1926–1980), célèbre pour « Ya Rayah », chanson sur l’exil reprise dans le monde entier.' },
      { name:'Khaled', region:'Raï • Oran', info:'Surnommé « le Roi du raï ». Né en 1960, il a porté le raï sur la scène mondiale avec des titres comme « Didi » (1992) et « Aïcha » (1996).' },
      { name:'Cheikha Rimitti', region:'Raï • Ouest algérien', info:'Considérée comme la « mère du raï » (1923–2006). Voix libre et puissante, elle a ouvert la voie aux générations de chanteurs de raï.' },
      { name:'Idir', region:'Chanson kabyle • Kabylie', info:'Chanteur et compositeur kabyle (1949–2020). « A Vava Inouva » (1973) l’a fait connaître dans le monde entier.' },
      { name:'Matoub Lounès', region:'Chanson kabyle • Kabylie', info:'Chanteur, poète et mandoliniste kabyle engagé (1956–1998), figure majeure de la chanson amazighe.' },
      { name:'Slimane Azem', region:'Chanson kabyle • Kabylie', info:'Poète et chanteur kabyle (1918–1983), longtemps exilé en France ; ses chansons parlent d’exil, de nostalgie et de sagesse populaire.' },
      { name:'Warda El Djazairia', region:'Chanson arabe • Algérie', info:'Grande voix de la chanson arabe (1939–2012), d’un père algérien et d’une mère libanaise, applaudie dans tout le monde arabe.' },
      { name:'Rachid Taha', region:'Raï / Rock • Algérie', info:'Chanteur (1958–2018) qui a mêlé raï, rock et sons électroniques. Sa reprise de « Ya Rayah » est devenue un classique.' },
      { name:'Cheb Hasni', region:'Raï sentimental • Oran', info:'Voix du raï sentimental (1968–1994), très aimé du public et resté une référence après sa disparition.' },
      { name:'Musique andalouse algérienne', region:'Patrimoine • Alger, Tlemcen, Constantine', info:'Héritée d’Al-Andalus, elle compte trois grandes écoles : la Sanaa (Alger), le Gharnati (Tlemcen) et le Malouf (Constantine). Elle s’organise en noubas.' },
      { name:'Chaâbi', region:'Patrimoine • Alger', info:'Musique populaire née dans la Casbah d’Alger, avec la mandole, le banjo, le luth et la derbouka ; ses textes mêlent poésie, vie quotidienne et sagesse.' },
      { name:'Raï', region:'Patrimoine • Oranie', info:'Musique née dans l’ouest algérien (Oran, Sidi Bel Abbès…) avec la gasba et le bendir, puis modernisée avec synthétiseurs et guitares.' },
      { name:'Gnawa et Diwan de Béchar', region:'Patrimoine • Sud-Ouest algérien', info:'Musique spirituelle d’origine subsaharienne : guembri, qraqeb (cymbales en fer) et chants de transe lors de cérémonies.' },
      { name:'Musique touarègue', region:'Patrimoine • Sahara (Hoggar, Tassili)', info:'Avec l’imzad (vièle à une corde jouée par les femmes), le tindé et des chants poétiques du désert.' },
      { name:'Instruments traditionnels', region:'Organologie • Algérie', info:'Mandole, luth (oud), qanun, derbouka, bendir, gasba (flûte en roseau) et karkabou : le cœur sonore des musiques algériennes.' }
    ].map(c => ({ ...c, author: 'DZ Music', featured: true }));
    const allSongsList = () => {
      const mine = userSongsList.map((s, i) => ({ s, _idx: i })), seen = new Set(userSongsList.map(s => srchNorm((s.title || '') + '|' + (s.artist || ''))));
      return mine.concat(FEATURED_SONGS.filter(f => !seen.has(srchNorm(f.title + '|' + f.artist))).map(s => ({ s, _idx: -1 })));
    };
    const allCultureList = () => userCultureList.map((c, i) => ({ c, _idx: i })).concat(FEATURED_CULTURE.map(c => ({ c, _idx: -1 })));
    function onSongsSearch(val) { songsSearchQuery = val; const x = document.getElementById('songs-search-clear'); if (x) x.classList.toggle('hidden', !val); refreshSongsResults(); }
    function clearSongsSearch() { songsSearchQuery = ''; const i = document.getElementById('songs-search-in'); if (i) { i.value = ''; i.focus(); } onSongsSearch(''); }
    function setSongsGenre(g) { songsGenreFilter = songsGenreFilter === g ? '' : g; refreshSongsResults(); }
    function setSongsSort(v) { songsSort = v; refreshSongsResults(); }
    function toggleSongsMine() { songsMineOnly = !songsMineOnly; refreshSongsResults(); }
    function refreshSongsResults() {
      if (!document.getElementById('songs-results')) { if (currentSection === 'songs') renderSongsLibrary(); return; }
      renderSongsFilters(); renderSongsResults(); renderCultureResults(); renderSearchSummary();
    }
    let lastSongsShown = 0, lastCultureShown = 0;
    function renderSearchSummary() {
      const el = document.getElementById('songs-summary'); if (!el) return;
      el.textContent = `${lastSongsShown} ${GT(SRCH_TXT.songs)} • ${lastCultureShown} ${GT(SRCH_TXT.sheets)}`;
    }
    function renderSongsFilters() {
      const box = document.getElementById('songs-filters'); if (!box) return;
      const counts = {};
      allSongsList().forEach(({ s }) => { const g = (s.genre || s.style || '').trim(); if (g) { const k = srchNorm(g); counts[k] = counts[k] || { label: g, n: 0 }; counts[k].n++; } });
      const chips = Object.entries(counts).sort((a, b) => b[1].n - a[1].n).slice(0, 12);
      box.innerHTML = chips.map(([k, o]) => `<button onclick="setSongsGenre('${k.replace(/'/g, '')}')" class="px-3 py-1 rounded-full text-[11px] font-bold transition ${songsGenreFilter === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/20'}">${escHtml(o.label)} <span class="opacity-60">${o.n}</span></button>`).join('');
      const mine = document.getElementById('songs-mine-btn');
      if (mine) mine.className = `px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition ${songsMineOnly ? 'bg-cyan-500 text-slate-950' : 'bg-slate-100 dark:bg-slate-800'}`;
    }
    function renderSongsResults() {
      const box = document.getElementById('songs-results'); if (!box) return;
      const terms = srchTerms(songsSearchQuery), W = { title: 5, artist: 4, author: 3, genre: 2, lyrics: 1, chords: 1 };
      let items = allSongsList().filter(({ s }) => {
        if (songsMineOnly && (s.featured || (s.uid && s.uid !== window.dzUid))) return false;
        if (songsGenreFilter && srchNorm(s.genre || s.style || '') !== songsGenreFilter) return false;
        return true;
      }).map(o => {
        const s = o.s, m = srchMatch({ title: s.title, artist: s.artist, author: s.author, genre: s.genre || s.style, lyrics: s.desc || s.lyrics, chords: s.chords }, terms, W);
        return { ...o, m };
      }).filter(o => o.m.ok);
      if (terms.length && songsSort === 'recent') items.sort((a, b) => b.m.score - a.m.score);
      else if (songsSort === 'title') items.sort((a, b) => srchNorm(a.s.title).localeCompare(srchNorm(b.s.title)));
      else if (songsSort === 'artist') items.sort((a, b) => srchNorm(a.s.artist).localeCompare(srchNorm(b.s.artist)));
      lastSongsShown = items.length;
      const filtered = terms.length || songsGenreFilter || songsMineOnly;
      const head = `<h3 class="font-display text-xl font-extrabold">${t('songsListTitle')} (${items.length}${filtered ? ' / ' + allSongsList().length : ''})</h3>`;
      if (!items.length) {
        box.innerHTML = head + (allSongsList().length && filtered
          ? `<div class="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-1"><p class="text-sm font-bold">${GT(SRCH_TXT.none)} « ${escHtml(songsSearchQuery)} »</p><p class="text-xs text-slate-400">${GT(SRCH_TXT.noneHint)}</p></div>`
          : `<div class="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">${t('songsEmpty')}</div>`);
        return;
      }
      box.innerHTML = head + `<div class="space-y-3">${items.map(({ s, _idx, m }) => {
        const lyr = s.desc || s.lyrics || '', lyrHit = terms.length && m.hit.includes('lyrics');
        const firstLine = (lyr.split('\n').find(l => l.trim()) || '').slice(0, 70);
        const nLines = lyr.split('\n').filter(l => l.trim()).length;
        const hitBadges = terms.length ? `<div class="flex flex-wrap items-center gap-1.5 text-[10px]"><span class="text-slate-400">${GT(SRCH_TXT.found)} :</span>${m.hit.map(k => `<span class="px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-600 dark:text-yellow-300 font-bold">${GT(SRCH_LBL[k])}</span>`).join('')}</div>` : '';
        return `
        <div class="rgb-border-card p-4 rounded-2xl bg-white dark:bg-slate-900 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0"><span class="text-[10px] font-extrabold text-cyan-500 uppercase">${srchHL(s.genre || s.style || 'DZ', terms)}</span>${s.featured ? `<span class="ms-2 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-600 dark:text-amber-300 text-[9px] font-extrabold"><i class="fa-solid fa-star me-1"></i>${GT(SRCH_TXT.catalog)}</span>` : ''}<h4 class="font-display font-extrabold text-base">${srchHL(s.title, terms)}</h4><p class="text-[11px] text-slate-400">${srchHL(s.artist || '', terms)}${s.author ? ' • @' + srchHL(s.author, terms) : ''}</p></div>
            <div class="flex gap-2 shrink-0">
              ${(!s.featured && (!s.uid || s.uid === window.dzUid)) ? `<button onclick="deleteUserSong(${_idx})" class="px-2.5 py-1.5 rounded-xl bg-rose-500/15 text-rose-500 text-xs"><i class="fa-solid fa-trash"></i></button>` : ''}
              ${s.chords ? `<button onclick="playChordProgressionText('${escHtml(s.chords).replace(/'/g, '')}')" class="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-500 text-[11px] font-extrabold hover:bg-emerald-500 hover:text-slate-950 transition"><i class="fa-solid fa-play me-1"></i> ${t('listenChordsBtn')}</button>` : ''}
            </div>
          </div>
          ${hitBadges}
          ${s.chords ? `<div class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-950 font-mono text-xs text-cyan-500" dir="ltr">${srchHL(s.chords, terms)}</div>` : `<div class="px-3 py-1.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-[11px] text-slate-400">${GT(SRCH_TXT.noChords)}</div>`}
          ${lyr ? `<details ${lyrHit ? 'open' : ''} class="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <summary class="cursor-pointer px-3 py-2 text-[11px] font-extrabold flex items-center gap-2"><i class="fa-solid fa-align-left text-slate-400"></i>${GT(s.featured ? SRCH_TXT.notes : SRCH_LBL.lyrics)} (${nLines} ${GT(SRCH_TXT.lines)})<span class="truncate font-normal text-slate-400">${escHtml(firstLine)}</span></summary>
            <pre class="px-3 pb-3 text-xs whitespace-pre-wrap font-mono">${srchHL(lyr, terms)}</pre></details>` : ''}
        </div>`;
      }).join('')}</div>`;
    }
    function renderCultureResults() {
      const box = document.getElementById('culture-results'); if (!box) return;
      const terms = srchTerms(songsSearchQuery), W = { name: 5, region: 3, info: 1 };
      const items = allCultureList().map(o => ({ ...o, m: srchMatch({ name: o.c.name, region: o.c.region || o.c.genre, info: o.c.info || o.c.bio }, terms, W) })).filter(o => o.m.ok);
      if (terms.length) items.sort((a, b) => b.m.score - a.m.score);
      lastCultureShown = items.length;
      const head = `<h3 class="font-display text-lg font-extrabold">${t('cultureListTitle')} (${items.length}${terms.length ? ' / ' + allCultureList().length : ''})</h3>`;
      if (!items.length) {
        box.innerHTML = head + (allCultureList().length && terms.length
          ? `<div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">${GT(SRCH_TXT.none)} « ${escHtml(songsSearchQuery)} »</div>`
          : `<div class="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">${t('cultureEmpty')}</div>`);
        return;
      }
      box.innerHTML = head + `<div class="grid sm:grid-cols-2 gap-3">${items.map(({ c, _idx, m }) => `
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
          <div class="flex items-start justify-between gap-2"><span class="text-[10px] font-extrabold text-amber-500 uppercase">${srchHL(c.region || c.genre || '', terms)}</span>${c.featured ? `<span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-600 dark:text-amber-300 text-[9px] font-extrabold"><i class="fa-solid fa-star me-1"></i>${GT(SRCH_TXT.catalog)}</span>` : `<button onclick="deleteUserCulture(${_idx})" class="px-2 py-1 rounded-lg bg-rose-500/15 text-rose-500 text-[10px]"><i class="fa-solid fa-trash"></i></button>`}</div>
          <h4 class="font-bold text-sm">${srchHL(c.name, terms)}</h4>
          <p class="text-xs text-slate-500">${srchHL(c.info || c.bio || '', terms)}</p>
          ${terms.length ? `<div class="flex flex-wrap gap-1.5 pt-1">${m.hit.map(k => `<span class="px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-600 dark:text-yellow-300 text-[10px] font-bold">${GT(SRCH_LBL[k])}</span>`).join('')}</div>` : ''}
        </div>`).join('')}</div>`;
    }
    async function deleteUserSong(idx) {
      const sg = userSongsList[idx]; if (!sg) return;
      try {
        if (sg.id && window.dzDeleteSong) { await window.dzDeleteSong(sg.id); showToast('Chanson supprimée.'); }
        else { legacySongs = legacySongs.filter(x => !(x.title === sg.title && x.chords === sg.chords)); userSongsList.splice(idx, 1); saveUserState(); refreshSongsResults(); showToast('Chanson supprimée.'); }
      } catch (e) { showToast('Suppression impossible.'); }
    }
    function deleteUserCulture(idx) { userCultureList.splice(idx, 1); saveUserState(); refreshSongsResults(); }
    function normalizeChordToken(tok) {
      const c = String(tok || '').trim();
      const map = [['Sol#','G#'],['Do#','C#'],['Ré#','D#'],['Re#','D#'],['Fa#','F#'],['La#','A#'],['Sol','G'],['Do','C'],['Ré','D'],['Re','D'],['Mi','E'],['Fa','F'],['La','A'],['Si','B']];
      for (const [fr, en] of map) if (c.toLowerCase().startsWith(fr.toLowerCase())) return en + c.slice(fr.length);
      return c ? c[0].toUpperCase() + c.slice(1) : 'Am';
    }
    function playChordProgressionText(chordsStr) {
      const tokens = String(chordsStr || '').split(/[-–,/|→•\s]+/).map(s => s.trim()).filter(Boolean).map(normalizeChordToken);
      let d = 0;
      tokens.forEach(tok => {
        const clean = tok.replace(/[^A-G#m7ajus4]/g, '');
        if (ALL_72_CHORDS[clean]) { setTimeout(() => playGuitarChordVoicingWithVisual(clean, 0.03, 'down', 0), d * 850); d++; }
      });
      if (!d) showToast('Format d’accords ex: Am - G - F - E7');
    }
    function submitUserSong() {
      const title = document.getElementById('song-title-in')?.value.trim();
      const artist = document.getElementById('song-artist-in')?.value.trim() || 'Anonyme';
      const genre = document.getElementById('song-genre-in')?.value.trim() || 'DZ';
      const chords = document.getElementById('song-chords-in')?.value.trim() || 'Am - G - F - E7';
      const desc = document.getElementById('song-desc-in')?.value.trim() || '';
      if (!title) return showToast('Entrez le titre de la chanson.');
      const entry = { title, artist, genre, chords, desc, author: userState.name || 'Musicien DZ' };
      if (window.dzAddSong) window.dzAddSong(entry);
      else { userSongsList.unshift(entry); refreshSongsResults(); }
      ['song-title-in','song-artist-in','song-genre-in','song-chords-in','song-desc-in'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
      userState.xp += 30; updateDashboardStats(); showToast('Chanson publiée ! +30 XP');
    }
    function submitUserCulture() {
      const name = document.getElementById('cult-name-in')?.value.trim();
      const region = document.getElementById('cult-region-in')?.value.trim() || 'Algérie';
      const info = document.getElementById('cult-info-in')?.value.trim() || '';
      if (!name) return showToast('Entrez le nom de l’artiste ou du patrimoine.');
      userCultureList.unshift({ name, region, info, date: new Date().toLocaleDateString() });
      userState.xp += 25; updateDashboardStats(); saveUserState(); ['cult-name-in','cult-region-in','cult-info-in'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; }); refreshSongsResults(); showToast('Fiche culturelle ajoutée ! +25 XP');
    }
    function renderSongsLibrary() {
      const sec = document.getElementById('sec-songs');
      if (!sec) return;
      sec.innerHTML = `
        <div class="rgb-border-card p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 space-y-3">
          <div class="flex flex-wrap items-center gap-2">
            <div class="relative flex-1 min-w-[220px]">
              <i class="fa-solid fa-magnifying-glass absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
              <input id="songs-search-in" type="text" value="${escHtml(songsSearchQuery)}" oninput="onSongsSearch(this.value)" placeholder="${escHtml(GT(SRCH_TXT.ph))}" autocomplete="off" class="w-full ps-9 pe-9 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
              <button id="songs-search-clear" onclick="clearSongsSearch()" class="${songsSearchQuery ? '' : 'hidden'} absolute end-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500"><i class="fa-solid fa-circle-xmark"></i></button>
            </div>
            <select onchange="setSongsSort(this.value)" class="px-3 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold focus:outline-none">
              <option value="recent" ${songsSort === 'recent' ? 'selected' : ''}>${GT(SRCH_TXT.sortRecent)}</option>
              <option value="title" ${songsSort === 'title' ? 'selected' : ''}>${GT(SRCH_TXT.sortTitle)}</option>
              <option value="artist" ${songsSort === 'artist' ? 'selected' : ''}>${GT(SRCH_TXT.sortArtist)}</option>
            </select>
            <button id="songs-mine-btn" onclick="toggleSongsMine()" class="px-3 py-1.5 rounded-xl text-[11px] font-extrabold bg-slate-100 dark:bg-slate-800">${GT(SRCH_TXT.mine)}</button>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div id="songs-filters" class="flex flex-wrap gap-1.5"></div>
            <span id="songs-summary" class="text-[11px] font-bold text-slate-400"></span>
          </div>
        </div>
        <div class="grid lg:grid-cols-12 gap-6 pt-6">
          <div class="lg:col-span-5 rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-3 h-fit">
            <span class="text-xs font-extrabold text-emerald-500 uppercase">${t('songsAddBadge')}</span>
            <h3 class="font-display text-xl font-extrabold">${t('songsAddTitle')}</h3>
            <input id="song-title-in" type="text" placeholder="Titre (ex: Ya Rayah)" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
            <div class="grid grid-cols-2 gap-2">
              <input id="song-artist-in" type="text" placeholder="Artiste" class="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"/>
              <input id="song-genre-in" type="text" placeholder="Genre (Chaâbi, Raï...)" class="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"/>
            </div>
            <input id="song-chords-in" type="text" dir="ltr" placeholder="Accords (ex: Am - G - F - E7)" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-mono focus:outline-none"/>
            <textarea id="song-desc-in" rows="3" placeholder="Paroles / notes / rythme..." class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"></textarea>
            <button onclick="submitUserSong()" class="rgb-glow-btn w-full py-2.5 rounded-xl text-slate-950 text-xs font-extrabold">${t('songsPubBtn')}</button>
          </div>
          <div id="songs-results" class="lg:col-span-7 space-y-4"></div>
        </div>
        <div class="grid lg:grid-cols-12 gap-6 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
          <div class="lg:col-span-5 rgb-border-card p-6 rounded-3xl bg-white dark:bg-slate-900 space-y-3 h-fit">
            <h3 class="font-display text-lg font-extrabold">${t('cultureAddTitle')}</h3>
            <input id="cult-name-in" type="text" placeholder="Nom (ex: El Hadj M'Hamed El Anka)" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"/>
            <input id="cult-region-in" type="text" placeholder="Région / École (Alger, Oran, Constantine...)" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"/>
            <textarea id="cult-info-in" rows="2" placeholder="Biographie, histoire, instruments..." class="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"></textarea>
            <button onclick="submitUserCulture()" class="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">${t('culturePubBtn')}</button>
          </div>
          <div id="culture-results" class="lg:col-span-7 space-y-3"></div>
        </div>`;
      refreshSongsResults();
    }

    // =========================================================================
    // 9. QUIZ PRO (1 000 QUESTIONS)
    // =========================================================================
    function build1000QuizQuestions() {
      const bank = [];
      Object.values(ALL_72_CHORDS).forEach(ch => {
        const ans = ch.notes.map(n => NOTE_SOLFEGE_MAP[n.replace(/[0-9]/g,'')] || n).join(' - ');
        bank.push({
          cat: { fr:'Accords', en:'Chords', ar:'الكوردات' },
          q: { fr:`Quelles notes composent l’accord ${formatChordDual(ch.name)} ?`, en:`Which notes form the chord ${ch.name}?`, ar:`ما هي نغمات كورد ${ch.name}؟` },
          o: [ans, 'Do - Ré - Mi', 'Fa - Sol - La', 'Mi - Fa - Sol'].sort(() => Math.random() - 0.5),
          aText: ans
        });
      });
      const basePairs = [
        { q:{fr:'Fréquence standard du La4 ?',en:'Standard A4 frequency?',ar:'التردد القياسي لنغمة La4؟'}, a:'440 Hz', w:['432 Hz','261 Hz','523 Hz'] },
        { q:{fr:'Nombre de lignes d’une portée ?',en:'Number of lines on a staff?',ar:'عدد أسطر المدرج الموسيقي؟'}, a:'5 lignes', w:['4 lignes','6 lignes','3 lignes'] },
        { q:{fr:'Durée d’une ronde en 4/4 ?',en:'Whole note duration in 4/4?',ar:'مدة المستديرة في ميزان 4/4؟'}, a:'4 temps', w:['2 temps','1 temps','8 temps'] },
        { q:{fr:'Durée d’une blanche ?',en:'Half note duration?',ar:'مدة البيضاء؟'}, a:'2 temps', w:['4 temps','1 temps','½ temps'] },
        { q:{fr:'Durée d’une noire ?',en:'Quarter note duration?',ar:'مدة السوداء؟'}, a:'1 temps', w:['2 temps','½ temps','4 temps'] },
        { q:{fr:'Durée d’une croche ?',en:'Eighth note duration?',ar:'مدة ذات السن؟'}, a:'½ temps', w:['1 temps','¼ temps','2 temps'] },
        { q:{fr:'Durée d’une double-croche ?',en:'Sixteenth note duration?',ar:'مدة ذات السنين؟'}, a:'¼ temps', w:['½ temps','1 temps','⅛ temps'] },
        { q:{fr:'Silence valant 4 temps ?',en:'4-beat rest?',ar:'علامة الصمت لـ 4 أزمنة؟'}, a:'Pause', w:['Demi-pause','Soupir','Demi-soupir'] },
        { q:{fr:'Silence valant 2 temps ?',en:'2-beat rest?',ar:'علامة الصمت لـ 2 زمنين؟'}, a:'Demi-pause', w:['Pause','Soupir','Quart de soupir'] },
        { q:{fr:'Silence valant 1 temps ?',en:'1-beat rest?',ar:'علامة الصمت لزمن واحد؟'}, a:'Soupir', w:['Pause','Demi-soupir','Demi-pause'] },
        { q:{fr:'Instrument roi du Chaâbi ?',en:'King instrument of Chaâbi?',ar:'آلة الشعبي الرئيسية؟'}, a:'Mandole 5 files', w:['Piano','Trompette','Saxophone'] },
        { q:{fr:'École andalouse de Constantine ?',en:'Constantine Andalusian school?',ar:'مدرسة قسنطينة الأندلسية؟'}, a:'Malouf', w:['Gharnati','Sanaâ','Raï'] },
        { q:{fr:'École andalouse de Tlemcen ?',en:'Tlemcen Andalusian school?',ar:'مدرسة تلمسان الأندلسية؟'}, a:'Gharnati', w:['Malouf','Sanaâ','Chaâbi'] },
        { q:{fr:'École andalouse d’Alger ?',en:'Algiers Andalusian school?',ar:'مدرسة العاصمة الأندلسية؟'}, a:'Sanaâ', w:['Malouf','Gharnati','Gnawa'] },
        { q:{fr:'Qu’est-ce qu’un demi-bémol ?',en:'What is a half-flat?',ar:'ما هو نصف البيمول؟'}, a:'-50 cents', w:['-100 cents','+100 cents','+50 cents'] },
        { q:{fr:'Accordage de la corde grave guitare ?',en:'Lowest guitar string tuning?',ar:'نغمة الوتر الأغلظ في الغيتار؟'}, a:'E2 (Mi2)', w:['A2 (La2)','D3 (Ré3)','G3 (Sol3)'] }
      ];
      basePairs.forEach(p => {
        const opts = [p.a, ...p.w].sort(() => Math.random() - 0.5);
        bank.push({ cat:{fr:'Théorie',en:'Theory',ar:'نظريات'}, q:p.q, o:opts, aText:p.a });
      });
      // Banque complémentaire volontairement courte : aucune série artificielle de questions sur les fréquences.
      return bank;
    }


    const QUIZ_LEVELS = {
      easy: { label:{fr:'Facile',en:'Easy',ar:'سهل'}, xp:10, time:15, questions:[
        {cat:'Solfège',q:{fr:'Combien de lignes comporte une portée classique ?',en:'How many lines are on a standard staff?',ar:'كم عدد خطوط المدرج الموسيقي؟'},o:['4','5','6','7'],aText:'5'},
        {cat:'Rythme',q:{fr:'Quelle figure vaut généralement un temps en 4/4 ?',en:'Which note value usually gets one beat in 4/4?',ar:'أي علامة تساوي عادة زمناً واحداً في 4/4؟'},o:['Noire','Ronde','Blanche','Double croche'],aText:'Noire'},
        {cat:'Guitare',q:{fr:'Combien de cordes possède une guitare classique standard ?',en:'How many strings does a standard classical guitar have?',ar:'كم وتراً في الغيتار الكلاسيكي المعتاد؟'},o:['4','5','6','7'],aText:'6'},
        {cat:'Piano',q:{fr:'Comment s’appelle la touche blanche située juste avant le groupe de deux touches noires ?',en:'What is the white key immediately before a group of two black keys?',ar:'ما اسم المفتاح الأبيض قبل مجموعة المفتاحين الأسودين؟'},o:['Do','Mi','Sol','Si'],aText:'Do'},
        {cat:'Théorie',q:{fr:'Quel terme désigne la vitesse de la musique ?',en:'Which term describes the speed of music?',ar:'ما المصطلح الذي يصف سرعة الموسيقى؟'},o:['Tempo','Timbre','Nuance','Tessiture'],aText:'Tempo'},
        {cat:'Culture DZ',q:{fr:'Le chaâbi algérois est particulièrement associé à quelle ville ?',en:'Algiers chaabi is particularly associated with which city?',ar:'بأي مدينة يرتبط الشعبي العاصمي خصوصاً؟'},o:['Alger','Tamanrasset','Tlemcen','Béjaïa'],aText:'Alger'},
        {cat:'Instruments',q:{fr:'Quel instrument possède généralement un clavier et des marteaux frappant des cordes ?',en:'Which instrument uses keys and hammers to strike strings?',ar:'أي آلة تستعمل مفاتيح ومطارق لضرب الأوتار؟'},o:['Piano','Flûte','Darbouka','Violon'],aText:'Piano'},
        {cat:'Solfège',q:{fr:'Quel symbole indique de jouer une note un demi-ton plus bas ?',en:'Which symbol lowers a note by one semitone?',ar:'أي رمز يخفض النغمة بنصف درجة؟'},o:['Bémol','Dièse','Bécarre','Point'],aText:'Bémol'},
        {cat:'Guitare',q:{fr:'Comment appelle-t-on la pièce où l’on pince les cordes avec la main droite ?',en:'What is the area where the picking hand plucks the strings called?',ar:'ما اسم المنطقة التي تُنقر فيها الأوتار؟'},o:['Rosace','Chevalet','Sillet de tête','Mécaniques'],aText:'Rosace'},
        {cat:'Rythme',q:{fr:'Quel signe prolonge une note de la moitié de sa valeur ?',en:'Which mark extends a note by half its value?',ar:'أي علامة تزيد مدة النغمة إلى نصف قيمتها؟'},o:['Point','Liaison','Altération','Barre de mesure'],aText:'Point'}
      ]},
      medium: { label:{fr:'Moyen',en:'Medium',ar:'متوسط'}, xp:20, time:20, questions:[
        {cat:'Harmonie',q:{fr:'Quelles notes composent la triade de Do majeur ?',en:'Which notes form a C major triad?',ar:'ما النغمات التي تكوّن ثلاثية دو الكبير؟'},o:['Do–Mi–Sol','Do–Ré–Sol','Do–Fa–La','Do–Mi♭–Sol'],aText:'Do–Mi–Sol'},
        {cat:'Rythme',q:{fr:'Dans une mesure 6/8, combien de croches trouve-t-on par mesure ?',en:'How many eighth notes are in a 6/8 bar?',ar:'كم عدد الكروشات في ميزان 6/8؟'},o:['3','4','6','8'],aText:'6'},
        {cat:'Guitare',q:{fr:'Quel est l’intervalle entre Do et Sol ?',en:'What is the interval from C to G?',ar:'ما المسافة بين دو وصل؟'},o:['Tierce','Quarte','Quinte juste','Sixte'],aText:'Quinte juste'},
        {cat:'Théorie',q:{fr:'Quel degré est appelé dominante dans une gamme majeure ?',en:'Which scale degree is called the dominant in a major scale?',ar:'أي درجة تسمى المسيطر في السلم الكبير؟'},o:['I','III','V','VII'],aText:'V'},
        {cat:'Maqâmât',q:{fr:'Comment appelle-t-on une cellule mélodique constitutive d’un maqâm ?',en:'What is a constituent melodic unit of a maqam called?',ar:'ما اسم الخلية اللحنية المكوّنة للمقام؟'},o:['Jins','Ostinato','Cadence','Tala'],aText:'Jins'},
        {cat:'Piano',q:{fr:'Combien de demi-tons séparent deux notes distantes d’une octave tempérée ?',en:'How many semitones are in an equal-tempered octave?',ar:'كم نصف بعد في الأوكتاف المتساوي؟'},o:['10','11','12','13'],aText:'12'},
        {cat:'Harmonie',q:{fr:'Quelle triade est formée par Ré–Fa–La ?',en:'Which triad is formed by D–F–A?',ar:'ما الثلاثية التي تتكون من ري وفا ولا؟'},o:['Ré mineur','Ré majeur','Ré diminué','Ré augmenté'],aText:'Ré mineur'},
        {cat:'Guitare',q:{fr:'Quel accordage standard correspond aux cordes de la guitare de la plus grave à la plus aiguë ?',en:'What is standard guitar tuning from lowest to highest string?',ar:'ما ضبط أوتار الغيتار القياسي من الأغلظ إلى الأنحف؟'},o:['Mi-La-Ré-Sol-Si-Mi','La-Ré-Sol-Do-Mi-La','Ré-Sol-Do-Fa-La-Ré','Mi-Si-Mi-La-Ré-Sol'],aText:'Mi-La-Ré-Sol-Si-Mi'},
        {cat:'Maqâmât',q:{fr:'Quel maqâm est souvent associé à une seconde augmentée caractéristique dans son jins principal ?',en:'Which maqam is commonly associated with a characteristic augmented second in its main jins?',ar:'أي مقام يرتبط غالباً بثانية زائدة مميزة في جنسه الأساسي؟'},o:['Hijaz','Rast','Ajam','Nahawand'],aText:'Hijaz'},
        {cat:'Rythme',q:{fr:'Dans une mesure 3/4, quelle figure occupe à elle seule toute la mesure ?',en:'In 3/4 time, which note value fills the entire bar by itself?',ar:'في ميزان 3/4، أي قيمة تملأ المازورة كاملة؟'},o:['Blanche pointée','Ronde','Noire pointée','Blanche'],aText:'Blanche pointée'}
      ]},
      hard: { label:{fr:'Difficile',en:'Hard',ar:'صعب'}, xp:30, time:25, questions:[
        {cat:'Harmonie',q:{fr:'Quel accord obtient-on avec Do–Mi–Sol–Si♭ ?',en:'Which chord is formed by C–E–G–B♭?',ar:'ما اسم الأكورد المكوّن من دو ومي وصل وسي بيمول؟'},o:['Do maj7','Do7','Do m7','Do diminué'],aText:'Do7'},
        {cat:'Analyse',q:{fr:'En Do majeur, quel est le chiffrage romain de l’accord Fa–La–Do ?',en:'In C major, what is the Roman numeral for F–A–C?',ar:'في دو الكبير، ما الرمز الروماني لأكورد فا ولا ودو؟'},o:['I','ii','IV','V'],aText:'IV'},
        {cat:'Maqâmât',q:{fr:'Dans la théorie du maqâm, quel terme désigne le parcours mélodique caractéristique ?',en:'In maqam theory, what term describes the characteristic melodic journey?',ar:'ما المصطلح الذي يصف المسار اللحني المميز للمقام؟'},o:['Sayr','Taqsim','Iqa','Wasla'],aText:'Sayr'},
        {cat:'Rythme',q:{fr:'Quel rapport de durée exprime une noire pointée suivie d’une croche ?',en:'What total duration is a dotted quarter note followed by an eighth note?',ar:'ما المدة الإجمالية لنوار منقوط يتبعه كروش؟'},o:['1 temps','2 temps','3 temps','4 temps'],aText:'2 temps'},
        {cat:'Harmonie',q:{fr:'Quel renversement place la tierce d’un accord de septième à la basse ?',en:'Which inversion places the third of a seventh chord in the bass?',ar:'أي انقلاب يضع الثالثة في صوت الباص لأكورد السابعة؟'},o:['État fondamental','1er renversement','2e renversement','3e renversement'],aText:'1er renversement'},
        {cat:'Production',q:{fr:'Quel phénomène survient lorsque le niveau dépasse la limite numérique maximale ?',en:'What happens when a digital audio level exceeds its maximum ceiling?',ar:'ماذا يحدث عندما يتجاوز مستوى الصوت الحد الرقمي الأقصى؟'},o:['Clipping / écrêtage','Réverbération','Chorus','Panoramique'],aText:'Clipping / écrêtage'},
        {cat:'Harmonie',q:{fr:'Quel accord de septième contient une fondamentale, une tierce mineure, une quinte diminuée et une septième diminuée ?',en:'Which seventh chord contains a root, minor third, diminished fifth and diminished seventh?',ar:'أي أكورد سابعة يحتوي على ثالثة صغيرة وخامسة ناقصة وسابعة ناقصة؟'},o:['Septième diminuée','Septième de dominante','Mineur septième','Majeur septième'],aText:'Septième diminuée'},
        {cat:'Analyse',q:{fr:'Dans une gamme majeure, quel degré est la sensible ?',en:'In a major scale, which degree is the leading tone?',ar:'ما الدرجة الحساسة في السلم الكبير؟'},o:['VII','II','IV','VI'],aText:'VII'},
        {cat:'Maqâmât',q:{fr:'Quel terme désigne le point de repos ou de conclusion mélodique dans l’analyse d’un maqâm ?',en:'Which term describes a melodic resting or concluding point in maqam analysis?',ar:'ما المصطلح الذي يصف نقطة الاستقرار أو الختام اللحني في تحليل المقام؟'},o:['Qarar','Taqsim','Iqa','Tremolo'],aText:'Qarar'},
        {cat:'Arrangement',q:{fr:'Quel procédé consiste à faire entendre successivement les mêmes notes à différentes hauteurs ?',en:'Which technique repeats the same musical idea successively at different pitches?',ar:'ما التقنية التي تكرر الفكرة الموسيقية تباعاً على ارتفاعات مختلفة؟'},o:['Séquence','Augmentation','Rétrograde','Pédale'],aText:'Séquence'}
      ]}
    };
    let quizDifficulty = 'easy', quizRewardGranted = false;
    const QUIZ_BANK_1000 = build1000QuizQuestions();
    let quizActive = false, quizFinished = false, quizSession = [], quizIdx = 0, quizScore = 0, quizAnswered = false, quizSelectedOpt = -1, quizTimeLeft = 10, quizTimer = null;

    function stopQuizTimer() { clearInterval(quizTimer); quizTimer = null; }
    function startQuizTimer() {
      stopQuizTimer(); quizTimeLeft = QUIZ_LEVELS[quizDifficulty].time;
      const duration = QUIZ_LEVELS[quizDifficulty].time;
      const updateBar = () => {
        const txt = document.getElementById('quiz-timer-txt'), bar = document.getElementById('quiz-timer-bar');
        if (txt) txt.textContent = `${quizTimeLeft}s`;
        if (bar) bar.style.width = `${(quizTimeLeft / duration) * 100}%`;
      };
      updateBar();
      quizTimer = setInterval(() => {
        quizTimeLeft--; updateBar();
        if (quizTimeLeft <= 0) { stopQuizTimer(); quizAnswered = true; quizSelectedOpt = -1; renderQuiz(); }
      }, 1000);
    }
    function startNewQuiz(level = 'easy') {
      quizDifficulty = QUIZ_LEVELS[level] ? level : 'easy';
      // Un quiz ne contient que des questions de son niveau : aucun mélange entre difficultés.
      quizSession = [...QUIZ_LEVELS[quizDifficulty].questions]
        .sort(() => Math.random() - 0.5)
        .map(q => ({ cat:{fr:q.cat,en:q.cat,ar:q.cat}, q:q.q, o:[...q.o].sort(()=>Math.random()-.5), aText:q.aText }));
      quizActive = true; quizFinished = false; quizIdx = 0; quizScore = 0; quizAnswered = false; quizSelectedOpt = -1; quizRewardGranted = false;
      startQuizTimer(); renderQuiz();
    }
    function answerQuiz(i) {
      if (quizAnswered) return;
      stopQuizTimer(); quizAnswered = true; quizSelectedOpt = i;
      const q = quizSession[quizIdx];
      if (q.o[i] === q.aText) { quizScore++; showToast('Bonne réponse !'); }
      else showToast(`Réponse : ${q.aText}`);
      renderQuiz();
    }
    function nextQuizQuestion() {
      if (quizIdx < quizSession.length - 1) { quizIdx++; quizAnswered = false; quizSelectedOpt = -1; startQuizTimer(); }
      else {
        stopQuizTimer(); quizFinished = true;
        const reward = quizScore >= Math.ceil(quizSession.length * 0.6) ? QUIZ_LEVELS[quizDifficulty].xp : 0;
        if (reward && !quizRewardGranted) { userState.xp += reward; quizRewardGranted = true; updateDashboardStats(); }
      }
      renderQuiz();
    }
    function renderQuiz() {
      const box = document.getElementById('quiz-box');
      if (!box) return;
      if (!quizActive && !quizFinished) {
        box.innerHTML = `
          <div class="text-center space-y-4 py-8">
            <span class="px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-500 text-xs font-extrabold">${t('quizBadge')}</span>
            <h2 class="font-display text-3xl font-extrabold rgb-text">${t('quizTitle')}</h2>
            <p class="text-sm text-slate-500 max-w-lg mx-auto">${t('quizDesc')}</p>
            <div class="grid sm:grid-cols-3 gap-3 max-w-3xl mx-auto">
              ${Object.entries(QUIZ_LEVELS).map(([key, level]) => `<button onclick="startNewQuiz('${key}')" class="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-cyan-500 transition text-start"><span class="block text-sm font-black">${level.label[currentLang] || level.label.fr}</span><span class="block text-xs text-slate-500 mt-1">${level.questions.length} questions • ${level.time}s/question • ${level.xp} XP si score ≥ ${Math.ceil(level.questions.length*0.6)}/${level.questions.length}</span></button>`).join('')}
            </div>
          </div>`;
        return;
      }
      if (quizFinished) {
        box.innerHTML = `
          <div class="text-center space-y-4 py-8">
            <span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 text-xs font-extrabold">${t('quizDoneBadge')}</span>
            <h2 class="font-display text-3xl font-extrabold">${t('quizFinalScore')} : <span class="rgb-text">${quizScore} / ${quizSession.length}</span></h2>
            <p class="text-sm text-slate-500">${quizScore >= Math.ceil(quizSession.length * 0.6) ? `Bravo ! +${QUIZ_LEVELS[quizDifficulty].xp} XP` : `Il faut au moins ${Math.ceil(quizSession.length * 0.6)}/${quizSession.length} pour gagner les ${QUIZ_LEVELS[quizDifficulty].xp} XP. Réessaie !`}</p>
            <button onclick="quizActive=false;quizFinished=false;renderQuiz()" class="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">Choisir un autre niveau</button>
            <button onclick="startNewQuiz(quizDifficulty)" class="rgb-glow-btn px-6 py-3 rounded-2xl text-slate-950 font-extrabold text-sm">${t('quizReplayBtn')}</button>
          </div>`;
        return;
      }
      const q = quizSession[quizIdx];
      box.innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between text-xs font-extrabold">
            <span class="px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-500">${QUIZ_LEVELS[quizDifficulty].label[currentLang] || QUIZ_LEVELS[quizDifficulty].label.fr} • ${q.cat[currentLang] || q.cat.fr} • Question ${quizIdx+1} sur ${quizSession.length}</span>
            <span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-500">⏱ <span id="quiz-timer-txt">${quizTimeLeft}s</span></span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr">
            <div id="quiz-timer-bar" class="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 transition-all duration-300" style="width:${(quizTimeLeft/QUIZ_LEVELS[quizDifficulty].time)*100}%"></div>
          </div>
          <h3 class="font-display text-xl font-extrabold">${q.q[currentLang] || q.q.fr}</h3>
          <div class="grid sm:grid-cols-2 gap-3">
            ${q.o.map((opt, i) => {
              let cls = 'bg-slate-100 dark:bg-slate-800 hover:border-cyan-500 border-transparent';
              if (quizAnswered) {
                if (opt === q.aText) cls = 'bg-emerald-500 text-slate-950 border-emerald-400';
                else if (i === quizSelectedOpt) cls = 'bg-rose-500 text-white border-rose-400';
                else cls = 'bg-slate-100 dark:bg-slate-800 opacity-50';
              }
              return `<button onclick="answerQuiz(${i})" class="p-4 rounded-2xl border-2 text-start text-sm font-bold transition ${cls}">${escHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${quizAnswered ? `<div class="flex justify-end"><button onclick="nextQuizQuestion()" class="rgb-glow-btn px-5 py-2.5 rounded-xl text-slate-950 text-xs font-extrabold">${quizIdx<quizSession.length-1?t('quizNextBtn'):t('quizFinishBtn')}</button></div>` : ''}
        </div>`;
    }

    // =========================================================================
    // 10. COMMUNAUTÉ
    // =========================================================================
    function publishCommunityPost() {
      const inp = document.getElementById('community-post-input');
      const text = inp?.value.trim();
      if (!text) return;
      if (window.dzAddPost) window.dzAddPost(text);
      else { communityPosts.unshift({ name: userState.name || 'Musicien DZ', text, ts: Date.now() }); renderCommunity(); }
      if (inp) inp.value = '';
      showToast('Message publié !');
    }
    function renderCommunity() {
      const feed = document.getElementById('community-feed');
      if (!feed) return;
      if (!communityPosts.length) {
        feed.innerHTML = `<div class="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">${t('commEmpty')}</div>`;
        return;
      }
      feed.innerHTML = communityPosts.map(p => {
        const likedBy = Array.isArray(p.likedBy) ? p.likedBy : [];
        const liked = likedBy.includes(window.dzUid);
        const id = escHtml(p.id || '');
        return `
        <div class="rgb-border-card p-4 rounded-2xl bg-white dark:bg-slate-900 space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-xs">
            <div><span class="font-extrabold text-emerald-500">@${escHtml(p.name || p.author || 'DZ')}</span>${p.role ? `<span class="text-[11px] text-slate-400 ms-2">${escHtml(p.role)}</span>` : ''}<span class="text-[10px] text-slate-400 ms-2">${p.ts ? new Date(p.ts).toLocaleString() : ''}</span></div>
            ${id ? `<div class="flex items-center gap-3">
              <button onclick="dzLikePost('${id}')" class="text-xs ${liked ? 'text-rose-500' : 'text-slate-400'} font-bold"><i class="fa-solid fa-heart me-1"></i>${likedBy.length}</button>
              ${p.uid && p.uid === window.dzUid ? `<button onclick="dzRemovePost('${id}')" class="text-xs text-slate-400 hover:text-rose-500"><i class="fa-solid fa-trash"></i></button>` : ''}
            </div>` : ''}
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-200 whitespace-pre-wrap">${escHtml(p.text)}</p>
        </div>`;
      }).join('');
    }
    function dzLikePost(id) { const p = communityPosts.find(x => x.id === id); if (p && window.dzToggleLike) window.dzToggleLike(id, (p.likedBy || []).includes(window.dzUid)).catch(() => showToast('Action impossible.')); }
    function dzRemovePost(id) { if (window.dzDeletePost) window.dzDeletePost(id).catch(() => showToast('Suppression impossible.')); }

    // =========================================================================
    // 11. NAVIGATION, THÈME & LANGUES
    // =========================================================================
    function renderHomePillars() {
      const grid = document.getElementById('home-pillars-grid');
      if (!grid) return;
      grid.innerHTML = (I18N[currentLang]?.pillars || I18N.fr.pillars).map((p, i) => `
        <button onclick="${p.action}" class="studio-card card-stagger text-start p-5 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80 hover:border-${p.color}-400 shadow-sm space-y-2.5" style="animation-delay:${i*0.045}s">
          <span class="w-11 h-11 rounded-2xl bg-${p.color}-500/15 border border-${p.color}-500/30 flex items-center justify-center text-${p.color}-500 text-lg"><i class="fa-solid ${p.icon}"></i></span>
          <h3 class="font-display font-extrabold text-sm">${p.t}</h3>
          <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${p.d}</p>
        </button>`).join('');
    }

    function navigateTo(sec) {
      if (sec !== 'games') stopQuizTimer();
      currentSection = sec; window.currentSection = sec;
      document.querySelectorAll('.app-section').forEach(el => el.classList.add('hidden'));
      const target = document.getElementById(`sec-${sec}`);
      if (target) { target.classList.remove('hidden'); target.classList.remove('animate-section'); void target.offsetWidth; target.classList.add('animate-section'); }
      document.querySelectorAll('.nav-btn,.mnav-btn').forEach(b => { b.classList.remove('bg-gradient-to-r','from-emerald-500','to-cyan-500','text-slate-950','shadow-md'); b.classList.add('text-slate-600','dark:text-slate-300'); });
      [`nav-${sec}`, `mnav-${sec}`].forEach(id => { const el = document.getElementById(id); if (el) { el.classList.add('bg-gradient-to-r','from-emerald-500','to-cyan-500','text-slate-950','shadow-md'); el.classList.remove('text-slate-600','dark:text-slate-300'); } });

      if (sec === 'instruments') openInstrumentStudio(currentInstrument);
      if (sec === 'academy') renderAcademyCourses(currentAcademyFilter);
      if (sec === 'theory') renderTheorySection();
      if (sec === 'maqamat') renderMaqamat();
      if (sec === 'songs') renderSongsLibrary();
      if (sec === 'games') renderQuiz();
      if (sec === 'community') renderCommunity();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setAppLanguage(lang) {
      currentLang = I18N[lang] ? lang : 'fr'; window.currentLang = currentLang; lsSet('dz_music_lang', currentLang);
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('bg-emerald-500','text-slate-950'));
      document.getElementById(`lang-btn-${currentLang}`)?.classList.add('bg-emerald-500','text-slate-950');

      const navMap = I18N[currentLang].nav;
      Object.keys(navMap).forEach(k => {
        const n1 = document.getElementById(`nav-${k}`), n2 = document.getElementById(`mnav-${k}`);
        if (n1) n1.textContent = navMap[k];
        if (n2) n2.textContent = navMap[k];
      });

      const s = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
      s('home-badge', `<i class="fa-solid fa-sparkles"></i> ${t('homeBadge')}`);
      s('home-hero-title', t('homeTitle')); s('home-hero-desc', t('homeDesc'));
      s('home-cta-piano', `<i class="fa-solid fa-keyboard"></i> ${t('ctaPiano')}`);
      s('home-cta-guitar', `<i class="fa-solid fa-guitar"></i> ${t('ctaGuitar')}`);
      s('home-cta-academy', `<i class="fa-solid fa-graduation-cap"></i> ${t('ctaAcademy')}`);
      s('home-prog-title', t('progTitle')); s('home-free-badge', t('freeBadge'));
      s('lbl-stat-courses', t('statCourses')); s('lbl-stat-xp', t('statXp')); s('lbl-stat-chords', t('statChords'));
      s('lbl-acad-progress', t('acadProg')); s('home-cta-quiz', t('ctaQuiz'));
      s('inst-sec-title', t('instTitle')); s('inst-sec-desc', t('instDesc'));
      s('inst-tab-Piano', t('tabPiano')); s('inst-tab-Guitare', t('tabGuitar'));
      s('acad-sec-title', t('acadTitle')); s('acad-sec-desc', t('acadDesc'));
      s('acad-filter-all', t('filterAll')); s('acad-filter-base', t('filterBase')); s('acad-filter-advanced', t('filterAdvanced')); s('acad-filter-pro', t('filterPro')); s('acad-filter-dz', t('filterDz')); s('acad-filter-int', t('filterInt'));
      s('maqam-sec-title', t('maqamTitle')); s('maqam-sec-desc', t('maqamDesc'));
      s('comm-sec-title', t('commTitle')); s('comm-pub-btn', t('commPubBtn'));
      s('footer-tagline', t('footer'));
      const cInp = document.getElementById('community-post-input'); if (cInp) cInp.placeholder = t('commPlaceholder');

      renderHomePillars();
      if (currentSection === 'instruments') openInstrumentStudio(currentInstrument);
      if (currentSection === 'academy') { renderAcademyCourses(currentAcademyFilter); if (activeCourseId) openCourseLesson(activeCourseId); }
      if (currentSection === 'theory') renderTheorySection();
      if (currentSection === 'maqamat') renderMaqamat();
      if (currentSection === 'songs') renderSongsLibrary();
      if (currentSection === 'games') renderQuiz();
      if (currentSection === 'community') renderCommunity();
      updateDashboardStats();
    }

    function toggleTheme() {
      const dark = document.documentElement.classList.toggle('dark');
      lsSet('dz_music_theme', dark ? 'dark' : 'light');
    }
    if (lsGet('dz_music_theme') === 'light') document.documentElement.classList.remove('dark');

    window.addEventListener('DOMContentLoaded', () => {
      setAppLanguage(currentLang);
      navigateTo('home');
    });
