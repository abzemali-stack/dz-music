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


    // =========================================================================
    // 1. UTILITAIRES & I18N (FR / EN / AR)
    // =========================================================================
    let currentLang = lsGet('dz_music_lang') || 'fr';
    window.currentLang = currentLang;

    const I18N = {
      fr: {
        nav: { home: 'Accueil', instruments: 'Piano & Instruments', academy: 'Académie', theory: 'Théorie & Portée', maqamat: 'Maqâmât DZ', songs: 'Chansons & Culture', arcade: 'Jeux', games: 'Quiz', community: 'Communauté' },
        login: 'Connexion', logout: 'Se déconnecter', coursesDone: 'Cours terminés',
        homeBadge: "L'Écosystème Musical Pro • Algérie & International",
        homeTitle: 'Apprenez, Jouez et Composez la <span class="rgb-text">Musique</span> sans Limites',
        homeDesc: 'De la théorie musicale universelle au patrimoine algérien (Chaâbi, Raï, Kabyle, Andalou) : <strong>45 cours</strong> (bases, avancés, pro), <strong>40 niveaux de quiz</strong>, <strong>Piano Virtuel 2 octaves</strong>, <strong>Guitare (72 accords)</strong> et <strong>Éditeur de Portée (100 symboles + Toutes Mesures + Export N&B)</strong>.',
        ctaPiano: 'Ouvrir le Piano Virtuel', ctaGuitar: 'Guitare (72 Accords)', ctaAcademy: "Explorer l'Académie",
        progTitle: 'Votre Progression', freeBadge: 'Accès libre',
        statCourses: 'Cours finis', statXp: 'Points XP', statChords: 'Niveaux de quiz',
        acadProg: 'Progression Académie', ctaQuiz: 'Ouvrir le Centre de Quiz',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. Piano Virtuel Pro', d: '2 octaves (Do4→Si5), Grand Piano, Electric, Strings, Accordion, Sustain & Quarts de ton.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. Guitare Acoustique', d: 'Dictionnaire de 72 accords avec manche en palissandre interactif et strumming.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. Académie (45 cours)', d: 'Leçons de base, avancées et professionnelles, maqâmât, et cours fermés à débloquer avec tes XP.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. Portée (100) & Export N&B', d: 'Toutes les notes, tous les silences exacts, toutes mesures & export PNG N&B.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. Laboratoire Maqâmât', d: 'Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd jouables avec quarts de ton.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. Chansons & Culture DZ', d: 'Publiez et partagez vos chansons, grilles d’accords et fiches d’artistes.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. Quiz (40 niveaux)', d: '9 thèmes, 3 difficultés (10 / 20 / 30 XP), défis à l’oreille, calculs et vrai/faux.' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. Communauté DZ', d: 'Échangez, posez vos questions et partagez vos progressions entre musiciens.' }
        ],
        instTitle: 'Ateliers Instruments Interactifs', instDesc: 'Synthèse sonore Web Audio API en direct et dictionnaire complet de 72 accords.',
        tabPiano: 'Piano', tabGuitar: 'Guitare (72 Accords)',
        acadTitle: 'Music Academy — 45 cours : bases, avancé & pro', acadDesc: 'Des leçons de base aux cours professionnels. Gagne des XP (cours, quiz) pour ouvrir les cours fermés à 500, 700 et 1000 XP.',
        filterAll: 'Tous (28)', filterDz: 'Spécial DZ (7)', filterInt: 'International (21)',
        openLesson: 'Ouvrir le cours', validateXp: 'Valider (+50 XP)', validatedBadge: 'Cours validé ✓', closeBtn: 'Fermer',
        maqamTitle: 'Laboratoire des Maqâmât Algériens & Orientaux', maqamDesc: 'Explorez les modes fondamentaux, leurs quarts de ton et écoutez chaque gamme.',
        footer: 'DZ Music Pro — Plateforme Musicale Complète • Discover • Learn • Play • Share',
        pianoSub: 'Clavier Virtuel 2 Octaves • Piano, Oud, Nay, Strings & Accordion', pianoHeading: 'Piano Virtuel Interactif',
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
        quizBadge: 'Banque Certifiée de 1 000 Questions', quizTitle: 'Défi Quiz DZ Music Pro',
        quizDesc: 'Répondez à <strong>10 questions aléatoires</strong> tirées d’une banque de <strong>1 000 questions</strong> (10s par question).',
        quizStartBtn: 'Commencer le Quiz (10 / 1 000)', quizDoneBadge: 'Session Terminée',
        quizFinalScore: 'Score Final', quizReplayBtn: 'Rejouer (10 nouvelles questions)',
        quizNextBtn: 'Question suivante →', quizFinishBtn: 'Voir mon score final →',
        commTitle: 'Communauté des Musiciens DZ', commPlaceholder: "Partagez une question théorique, une grille d'accords ou une annonce...",
        commPubBtn: 'Publier', commEmpty: 'Aucun message pour le moment. Soyez le premier à publier !'
      },
      en: {
        nav: { home: 'Home', instruments: 'Piano & Instruments', academy: 'Academy', theory: 'Theory & Staff', maqamat: 'Maqâmât DZ', songs: 'Songs & Culture', arcade: 'Games', games: 'Quiz', community: 'Community' },
        login: 'Sign In', logout: 'Sign Out', coursesDone: 'Completed lessons',
        homeBadge: 'Pro Musical Ecosystem • Algeria & International',
        homeTitle: 'Learn, Play and Compose <span class="rgb-text">Music</span> Without Limits',
        homeDesc: 'From universal theory to Algerian heritage (Chaâbi, Raï, Kabyle, Andalusian): <strong>45 courses</strong> (basic, advanced, pro), <strong>40 quiz levels</strong>, <strong>2-Octave Virtual Piano</strong>, <strong>Guitar (72 chords)</strong> & <strong>Full Staff Editor (100 symbols + All Time Signatures + B&W Export)</strong>.',
        ctaPiano: 'Open Virtual Piano', ctaGuitar: 'Guitar (72 Chords)', ctaAcademy: 'Explore Academy',
        progTitle: 'Your Progress', freeBadge: 'Free access',
        statCourses: 'Courses Done', statXp: 'XP Points', statChords: 'Quiz levels',
        acadProg: 'Academy Progress', ctaQuiz: 'Open the Quiz Center',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. Virtual Piano Pro', d: '2 octaves (C4→B5), Grand Piano, Electric, Strings, Accordion, Sustain & Quarter tones.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. Acoustic Guitar', d: '72-chord dictionary with interactive rosewood fretboard and strumming.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. Academy (45 courses)', d: 'Basic, advanced and professional lessons, maqamat, and locked courses to unlock with your XP.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. Staff (100) & B&W Export', d: 'All notes, exact rests, all time signatures & printable PNG download.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. Maqâmât Lab', d: 'Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd playable with quarter tones.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. Songs & DZ Culture', d: 'Publish and share songs, chord charts and artist biographies.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. Quiz (40 levels)', d: '9 themes, 3 difficulties (10 / 20 / 30 XP), ear training, math and true/false.' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. DZ Community', d: 'Discuss, ask questions and share progressions with musicians.' }
        ],
        instTitle: 'Interactive Instrument Studios', instDesc: 'Live Web Audio API synthesis and complete 72-chord dictionary.',
        tabPiano: 'Piano', tabGuitar: 'Guitar (72 Chords)',
        acadTitle: 'Music Academy — 45 courses: basic, advanced & pro', acadDesc: 'From basic lessons to professional courses. Earn XP (courses, quizzes) to unlock courses locked at 500, 700 and 1000 XP.',
        filterAll: 'All (28)', filterDz: 'DZ Special (7)', filterInt: 'International (21)',
        openLesson: 'Open Lesson', validateXp: 'Complete (+50 XP)', validatedBadge: 'Completed ✓', closeBtn: 'Close',
        maqamTitle: 'Algerian & Oriental Maqâmât Lab', maqamDesc: 'Explore fundamental modes, quarter tones and listen to every scale.',
        footer: 'DZ Music Pro — Complete Musical Platform • Discover • Learn • Play • Share',
        pianoSub: '2-Octave Virtual Keyboard • Piano, Oud, Nay, Strings & Accordion', pianoHeading: 'Interactive Virtual Piano',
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
        quizBadge: 'Certified 1,000 Questions Bank', quizTitle: 'DZ Music Pro Quiz Challenge',
        quizDesc: 'Answer <strong>10 random questions</strong> drawn from a <strong>1,000-question bank</strong> (10s each).',
        quizStartBtn: 'Start Quiz (10 / 1,000)', quizDoneBadge: 'Session Completed',
        quizFinalScore: 'Final Score', quizReplayBtn: 'Play Again (10 new questions)',
        quizNextBtn: 'Next Question →', quizFinishBtn: 'See Final Score →',
        commTitle: 'DZ Musicians Community', commPlaceholder: 'Share a theory question, chord progression, or announcement...',
        commPubBtn: 'Post', commEmpty: 'No messages yet. Be the first to post!'
      },
      ar: {
        nav: { home: 'الرئيسية', instruments: 'البيانو والآلات', academy: 'الأكاديمية', theory: 'الصولفيج والمدرج', maqamat: 'المقامات الجزائرية', songs: 'الأغاني والثقافة', arcade: 'ألعاب', games: 'المسابقة', community: 'المجتمع' },
        login: 'تسجيل الدخول', logout: 'تسجيل الخروج', coursesDone: 'الدروس المكتملة',
        homeBadge: 'المنظومة الموسيقية الاحترافية • الجزائر والعالم',
        homeTitle: 'تعلّم، اعزف وألّف <span class="rgb-text">الموسيقى</span> بلا حدود',
        homeDesc: 'من نظريات الموسيقى العالمية إلى التراث الجزائري (الشعبي، الراي، القبائلي، الأندلسي): <strong>46 درساً</strong> (أساسي، متقدم، احترافي)، <strong>40 مستوى مسابقة</strong>، <strong>بيانو افتراضي</strong>، <strong>غيتار (72 كورد)</strong> و<strong>محرر مدرج كامل (100 رمز + كل الموازين + تصدير أبيض وأسود)</strong>.',
        ctaPiano: 'افتح البيانو الافتراضي', ctaGuitar: 'الغيتار (72 كورد)', ctaAcademy: 'استكشف الأكاديمية',
        progTitle: 'تقدّمك التعليمي', freeBadge: 'وصول مجاني 100%',
        statCourses: 'دروس مكتملة', statXp: 'نقاط XP', statChords: 'مستوى مسابقة',
        acadProg: 'تقدم الأكاديمية', ctaQuiz: 'افتح مركز المسابقات',
        pillars: [
          { icon: 'fa-keyboard', color: 'sky', action: "navigateTo('instruments'); openInstrumentStudio('Piano');", t: '1. البيانو الافتراضي', d: 'أوكتافين، أصوات متعددة، Sustain وربع التون.' },
          { icon: 'fa-guitar', color: 'emerald', action: "navigateTo('instruments'); openInstrumentStudio('Guitare');", t: '2. الغيتار الأكوستيك', d: 'قاموس شامل يضم 72 كورد مع مخططات تفاعلية على الزند.' },
          { icon: 'fa-graduation-cap', color: 'indigo', action: "navigateTo('academy');", t: '3. الأكاديمية (28 درساً)', d: '28 درساً مصوراً ومعمقاً بـ 3 لغات وبدون أزرار صوتية.' },
          { icon: 'fa-music', color: 'purple', action: "navigateTo('theory');", t: '4. المدرج (100) وتصدير صورة', d: 'جميع النوتات وعلامات الصمت الدقيقة وكل الموازين مع تحميل PNG.' },
          { icon: 'fa-mosque', color: 'amber', action: "navigateTo('maqamat');", t: '5. مختبر المقامات', d: 'راست، بياتي، حجاز، نهاوند، سيكاه وكرد.' },
          { icon: 'fa-compact-disc', color: 'rose', action: "navigateTo('songs');", t: '6. الأغاني والثقافة', d: 'أضف وشارك أغانيك مع الكوردات والبطاقات الثقافية.' },
          { icon: 'fa-circle-question', color: 'cyan', action: "navigateTo('games');", t: '7. المسابقة (1000 سؤال)', d: 'بنك يضم 1000 سؤال موسيقي متنوع بمؤقت.' },
          { icon: 'fa-users', color: 'teal', action: "navigateTo('community');", t: '8. مجتمع الموسيقيين', d: 'شارك عزفك واطرح أسئلتك وتواصل مع الموسيقيين.' }
        ],
        instTitle: 'ورشات الآلات الموسيقية التفاعلية', instDesc: 'اعزف مباشرة بصوت واقعي مع قاموس شامل يضم 72 كورد.',
        tabPiano: 'البيانو', tabGuitar: 'الغيتار (72 كورد)',
        acadTitle: 'الأكاديمية — 46 درساً: أساسي ومتقدم واحترافي', acadDesc: 'من الدروس الأساسية إلى الدورات الاحترافية. اكسب نقاط XP لفتح الدروس المغلقة عند 500 و700 و1000 XP.',
        filterAll: 'الكل (28)', filterDz: 'خاص بالجزائر DZ (7)', filterInt: 'موسيقى عالمية (21)',
        openLesson: 'افتح الدرس', validateXp: 'إتمام (+50 XP)', validatedBadge: 'مكتمل ✓', closeBtn: 'إغلاق',
        maqamTitle: 'مختبر المقامات الجزائرية والشرقية', maqamDesc: 'استكشف المقامات الأساسية وأرباع التون واستمع لكل مقام.',
        footer: 'DZ Music Pro — المنصة الموسيقية المتكاملة • اكتشف • تعلّم • اعزف • شارك',
        pianoSub: 'لوحة مفاتيح أوكتافين • Piano, Oud, Nay, Strings & Accordion', pianoHeading: 'البيانو الافتراضي التفاعلي',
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
        quizBadge: 'بنك معتمد يضم 1000 سؤال', quizTitle: 'تحدي مسابقة DZ Music Pro',
        quizDesc: 'أجب عن <strong>10 أسئلة عشوائية</strong> من بنك <strong>1000 سؤال</strong> (10 ثواني لكل سؤال).',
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
    let userState = { name: null, completedCourses: [], xp: 120, quizProgress: {}, streak: { last:'', count:0, best:0 }, arcade: {} };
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
      if (window.renderHomeWidgets) renderHomeWidgets();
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

    window.dzGetData = () => ({ name: userState.name, completedCourses: userState.completedCourses, xp: userState.xp, quizProgress: userState.quizProgress, streak: userState.streak, arcade: userState.arcade, songs: legacySongs, culture: userCultureList });
    window.dzApplyData = (d, user) => {
      userState.name = d.name;
      userState.completedCourses = Array.isArray(d.completedCourses) ? d.completedCourses : [];
      userState.completedCourses = userState.completedCourses.filter(id => ACADEMY_COURSES.some(c => c.id === id)); // retire les cours supprimés (ex. maqâmât)
      userState.xp = typeof d.xp === 'number' ? d.xp : 120;
      userState.streak = (d.streak && typeof d.streak === 'object') ? d.streak : { last:'', count:0, best:0 };
      userState.arcade = (d.arcade && typeof d.arcade === 'object') ? d.arcade : {};
      userState.quizProgress = (d.quizProgress && typeof d.quizProgress === 'object' && !Array.isArray(d.quizProgress)) ? d.quizProgress : {};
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
        if (AC) { audioCtx = new AC(); setTimeout(() => { dzaWarm('piano'); setTimeout(() => dzaWarm('guitar'), 1500); setTimeout(() => dzaWarm('oud'), 3200); }, 600); }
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

    // ---- Bus audio principal : permet d'enregistrer réellement le son produit ----
    let masterBus = null, recDest = null, mediaRec = null, recChunks = [], recordedAudioBlob = null;
    // ---- Synthèse numérique pure (sans Web Audio) : rendue en tampons mis en cache ----
    const DZA_DSP = (() => {
      const TAU = Math.PI * 2;
      function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
      function finish(out, sr, target = 0.85) {
        let peak = 0; for (let i = 0; i < out.length; i++) { const a = Math.abs(out[i]); if (a > peak) peak = a; }
        const g = peak > 0 ? target / peak : 1, fade = Math.min(out.length, Math.floor(sr * 0.04));
        for (let i = 0; i < out.length; i++) out[i] *= g;
        for (let i = 0; i < fade; i++) out[out.length - 1 - i] *= i / fade;
        return out;
      }
      // Piano à queue : partiels légèrement inharmoniques, cordes doubles désaccordées, marteau frappant à ~1/8,5 de la corde.
      function piano(sr, f, layer) {
        const D = Math.max(1.8, Math.min(5, 6.2 - 1.1 * Math.log2(Math.max(f, 40) / 65)));
        const n = Math.floor(sr * D), out = new Float32Array(n), r = rng(Math.round(f * 97));
        const bright = [0.6, 0.85, 1.1][layer], B = 0.00008 * Math.pow(f / 200, 1.3);
        const nPart = Math.max(4, Math.min(16, Math.floor(8000 / f))), tau1 = Math.max(0.4, 3.2 * Math.pow(110 / Math.max(f, 55), 0.55));
        const strings = f > 130 ? 2 : 1;
        for (let k = 1; k <= nPart; k++) {
          const fk = f * k * Math.sqrt(1 + B * k * k); if (fk > sr * 0.45) break;
          const amp = (1 / Math.pow(k, 0.95)) * Math.exp(-(k - 1) * 0.12 / bright) * (0.25 + 0.75 * Math.abs(Math.sin(Math.PI * k / 8.5)));
          const tau = tau1 / (1 + 0.55 * (k - 1)), eF = Math.exp(-1 / (0.22 * tau * sr)), eS = Math.exp(-1 / (tau * sr));
          for (let s = 0; s < strings; s++) {
            const w = TAU * fk * (s ? 1 + 0.00045 * (1 + k * 0.15) : 1) / sr, c = Math.cos(w), sn = Math.sin(w), ph = r() * 0.5;
            let x = Math.cos(ph), y = Math.sin(ph), dF = 1, dS = 1; const a = amp / strings;
            for (let i = 0; i < n; i++) { const nx = x * c - y * sn; y = x * sn + y * c; x = nx; out[i] += a * y * (0.55 * dF + 0.45 * dS); dF *= eF; dS *= eS; }
          }
        }
        let lp = 0; const nl = Math.floor(sr * 0.03);
        for (let i = 0; i < nl; i++) { lp += ((r() * 2 - 1) - lp) * 0.3; out[i] += lp * 0.06 * bright * Math.exp(-i / (sr * 0.006)); }
        for (let i = 0; i < Math.min(n, Math.floor(sr * 0.004)); i++) out[i] *= i / (sr * 0.004);
        return finish(out, sr);
      }
      // Piano électrique à lames (type Rhodes) : modulation de fréquence + « cloche » de la lame.
      function epiano(sr, f, layer) {
        const n = Math.floor(sr * 3.2), out = new Float32Array(n), I0 = [1.6, 2.3, 3.1][layer];
        for (let i = 0; i < n; i++) {
          const t = i / sr, env = Math.exp(-t / 2.4) * (1 - Math.exp(-t / 0.0025)), idx = I0 * Math.exp(-t / 0.42) + 0.22;
          const m = Math.sin(TAU * f * t);
          out[i] = Math.sin(TAU * f * t + idx * m) * env + 0.2 * Math.sin(TAU * 2 * f * t) * Math.exp(-t / 1.1) + 0.1 * Math.sin(TAU * f * 4.03 * t + 0.6) * Math.exp(-t / 0.3);
        }
        return finish(out, sr);
      }
      // Corde pincée (Karplus-Strong accordé finement) : guitare, oud, qanun.
      const PLUCK = {
        guitar: { bright: 0.62, pick: 0.14, tau: [2.6, 0.35], courses: 1, click: 0.05 },
        oud:    { bright: 0.40, pick: 0.10, tau: [1.5, 0.40], courses: 2, click: 0.09 },
        qanun:  { bright: 0.85, pick: 0.07, tau: [2.1, 0.45], courses: 1, click: 0.03 }
      };
      function pluckString(sr, f, p, dur, seed, detuneCents) {
        const fd = f * Math.pow(2, (detuneCents || 0) / 1200), L = sr / fd + 0.5, N = Math.max(2, Math.floor(L)), frac = L - N, C = (1 - frac) / (1 + frac);
        const buf = new Float32Array(N), r = rng(seed), a = 0.15 + 0.8 * p.bright;
        let lp = 0, mean = 0;
        for (let i = 0; i < N; i++) { lp += ((r() * 2 - 1) - lp) * a; buf[i] = lp; mean += lp; }
        mean /= N; const m = Math.max(1, Math.round(p.pick * N)); const tmp = buf.slice();
        for (let i = 0; i < N; i++) buf[i] = tmp[i] - mean - 0.55 * (tmp[(i + m) % N] - mean);
        const tau = Math.max(0.35, Math.min(3.4, p.tau[0] * Math.pow(110 / Math.max(f, 60), 0.4))), g = Math.exp(-1 / (tau * fd));
        const n = Math.floor(sr * dur), out = new Float32Array(n);
        let idx = 0, ax = 0, ay = 0;
        for (let i = 0; i < n; i++) {
          const x = buf[idx], y = buf[(idx + 1) % N], avg = g * 0.5 * (x + y), ap = C * avg + ax - C * ay; ax = avg; ay = ap;
          buf[idx] = ap; out[i] = x; idx = (idx + 1) % N;
        }
        return out;
      }
      function pluck(sr, f, kind) {
        const p = PLUCK[kind] || PLUCK.guitar, dur = Math.max(1.4, Math.min(4, p.tau[0] * Math.pow(110 / Math.max(f, 60), 0.4) * 2.1));
        const a = pluckString(sr, f, p, dur, Math.round(f * 31) + 7, 0), out = a;
        for (let c = 1; c < p.courses; c++) { const b = pluckString(sr, f, p, dur, Math.round(f * 31) + 13 * c, 1.5 + c), off = Math.floor(sr * 0.007 * c); for (let i = 0; i < b.length - off; i++) out[i + off] += b[i] * 0.85; }
        const r = rng(Math.round(f * 7) + 3), nl = Math.floor(sr * 0.02); let lp = 0;
        for (let i = 0; i < nl; i++) { lp += ((r() * 2 - 1) - lp) * 0.4; out[i] += lp * p.click * Math.exp(-i / (sr * 0.004)); }
        for (let i = 0; i < Math.min(out.length, 40); i++) out[i] *= i / 40;
        return finish(out, sr);
      }
      return { piano, epiano, pluck, finish };
    })();


    function audioBufferToWav(buf) {
      const ch = buf.numberOfChannels, rate = buf.sampleRate, len = buf.length * ch * 2;
      const out = new DataView(new ArrayBuffer(44 + len));
      const w = (o, str) => { for (let i = 0; i < str.length; i++) out.setUint8(o + i, str.charCodeAt(i)); };
      w(0, 'RIFF'); out.setUint32(4, 36 + len, true); w(8, 'WAVE'); w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true);
      out.setUint16(22, ch, true); out.setUint32(24, rate, true); out.setUint32(28, rate * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true);
      w(36, 'data'); out.setUint32(40, len, true);
      const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
      let off = 44;
      for (let i = 0; i < buf.length; i++) for (let c = 0; c < ch; c++) { const v = Math.max(-1, Math.min(1, data[c][i])); out.setInt16(off, v < 0 ? v * 0x8000 : v * 0x7FFF, true); off += 2; }
      return new Blob([out], { type: 'audio/wav' });
    }
    async function exportPianoAudio() {
      if (isRecordingPiano) return showToast('Appuie d’abord sur STOP.');
      if (!recordedAudioBlob) return showToast('Aucun enregistrement : appuie sur REC, joue, puis STOP.');
      let blob = recordedAudioBlob, ext = /mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm';
      try {
        const ctx = getAudioCtx();
        const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
        blob = audioBufferToWav(decoded); ext = 'wav';
      } catch (e) { /* on garde le format d'origine si le décodage échoue */ }
      const d = new Date(), p = n => String(n).padStart(2, '0');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `dz-music-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}.${ext}`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      showToast(`Audio exporté (.${ext})`);
    }

    // ---- Moteur audio v2 : bus principal (filtre + compresseur + réverbération), tampons mis en cache, synthèse temps réel ----
    const DZA = { vol: 0.85, rev: 0.22, cache: new Map(), waves: {} };
    (function () { const v = parseFloat(lsGet('dz_vol')), r = parseFloat(lsGet('dz_rev')); if (v >= 0 && v <= 1) DZA.vol = v; if (r >= 0 && r <= 1) DZA.rev = r; })();
    function dzaImpulse(ctx, secs, decay) {
      const sr = ctx.sampleRate, len = Math.floor(sr * secs), buf = ctx.createBuffer(2, len, sr), pre = Math.floor(sr * 0.014);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch); let lp = 0, s = 12345 + ch * 777;
        for (let i = pre; i < len; i++) {
          s = (s * 1664525 + 1013904223) >>> 0; const t = (i - pre) / (len - pre), n = (s / 4294967296) * 2 - 1;
          lp += (n - lp) * (0.85 - 0.7 * t); d[i] = lp * Math.pow(1 - t, decay) * 0.9;
        }
      }
      return buf;
    }
    function getMasterOut(ctx) {
      if (!masterBus || masterBus.ctx !== ctx) {
        const input = ctx.createGain(), hp = ctx.createBiquadFilter(), comp = ctx.createDynamicsCompressor(), out = ctx.createGain(), send = ctx.createGain(), conv = ctx.createConvolver();
        hp.type = 'highpass'; hp.frequency.value = 26;
        comp.threshold.value = -14; comp.knee.value = 20; comp.ratio.value = 3; comp.attack.value = 0.003; comp.release.value = 0.2;
        out.gain.value = DZA.vol; send.gain.value = DZA.rev * 0.6;
        conv.buffer = dzaImpulse(ctx, 1.9, 2.6);
        input.connect(hp); hp.connect(comp); input.connect(send); send.connect(conv); conv.connect(comp); comp.connect(out); out.connect(ctx.destination);
        recDest = ctx.createMediaStreamDestination ? ctx.createMediaStreamDestination() : null;
        if (recDest) out.connect(recDest);
        masterBus = { ctx, gain: input, out, send };
      }
      return masterBus.gain;
    }
    function setMasterVolume(v) { DZA.vol = Math.max(0, Math.min(1, v)); lsSet('dz_vol', String(DZA.vol)); if (masterBus) masterBus.out.gain.setTargetAtTime(DZA.vol, masterBus.ctx.currentTime, 0.02); }
    function setReverbAmount(v) { DZA.rev = Math.max(0, Math.min(1, v)); lsSet('dz_rev', String(DZA.rev)); if (masterBus) masterBus.send.gain.setTargetAtTime(DZA.rev * 0.6, masterBus.ctx.currentTime, 0.02); }

    function dzaBuffer(ctx, kind, freq, layer) {
      const key = kind + '|' + Math.round(freq * 8) + '|' + layer; let b = DZA.cache.get(key); if (b) return b;
      const data = kind === 'piano' ? DZA_DSP.piano(ctx.sampleRate, freq, layer) : kind === 'epiano' ? DZA_DSP.epiano(ctx.sampleRate, freq, layer) : DZA_DSP.pluck(ctx.sampleRate, freq, kind);
      b = ctx.createBuffer(1, data.length, ctx.sampleRate); b.copyToChannel(data, 0);
      DZA.cache.set(key, b); if (DZA.cache.size > 130) DZA.cache.delete(DZA.cache.keys().next().value);
      return b;
    }
    function dzaWarm(kind) {
      const ctx = audioCtx; if (!ctx) return;
      const range = { piano:[48, 84], epiano:[48, 84], guitar:[40, 79], oud:[43, 79] }[kind]; if (!range) return;
      let m = range[0]; const layer = (kind === 'piano' || kind === 'epiano') ? 2 : 0;
      const step = () => { if (m > range[1]) return; try { dzaBuffer(ctx, kind, 440 * Math.pow(2, (m - 69) / 12), layer); } catch (e) { return; } m++; setTimeout(step, 28); };
      setTimeout(step, 150);
    }
    function dzaPlayBuffer(ctx, out, kind, freq, duration, delay, vel) {
      const layer = vel < 0.5 ? 0 : vel < 0.85 ? 1 : 2, buf = dzaBuffer(ctx, kind, freq, (kind === 'piano' || kind === 'epiano') ? layer : 0);
      const when = ctx.currentTime + Math.max(0, delay) + 0.004, hold = Math.max(0.1, duration);
      const rel = kind === 'piano' ? (pianoSustain ? 1.3 : 0.28) : kind === 'epiano' ? 0.5 : 0.7;
      const src = ctx.createBufferSource(), g = ctx.createGain(), level = 0.62 * Math.pow(Math.max(0.1, vel), 0.75) * ({ epiano:0.7, guitar:1.3, oud:1.35, qanun:1.2 }[kind] || 1);
      src.buffer = buf; g.gain.setValueAtTime(level, when); g.gain.setValueAtTime(level, when + hold); g.gain.setTargetAtTime(0.0001, when + hold, rel / 4);
      let node = g; src.connect(g);
      const eq = (type, f, gain, q) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.gain.value = gain; b.Q.value = q || 1; node.connect(b); node = b; };
      if (kind === 'guitar') { eq('peaking', 105, 3.5, 1.2); eq('peaking', 215, 2, 1.2); eq('highshelf', 4200, -3); }
      else if (kind === 'oud') { eq('peaking', 140, 3, 1); eq('peaking', 420, 2.5, 1.2); eq('highshelf', 3500, -4); }
      if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-0.5, Math.min(0.5, (Math.log2(freq / 261.6)) * 0.14)); node.connect(p); node = p; }
      node.connect(out); src.start(when); src.stop(when + hold + rel * 1.3);
    }
    function dzaWave(ctx, name) {
      const c = DZA.waves[name]; if (c && c.ctx === ctx) return c.w;
      const N = 28, re = new Float32Array(N), im = new Float32Array(N);
      for (let k = 1; k < N; k++) im[k] = name === 'reed' ? (1 / Math.pow(k, 0.85)) * (k % 2 ? 1 : 0.72) * (k === 3 ? 1.25 : 1) : name === 'bow' ? 1 / Math.pow(k, 1.05) : (k < 5 ? [0, 1, 0.22, 0.1, 0.04][k] : 0);
      const w = ctx.createPeriodicWave(re, im); DZA.waves[name] = { ctx, w }; return w;
    }
    function dzaPlaySynth(ctx, out, type, freq, duration, delay, vel) {
      const when = ctx.currentTime + Math.max(0, delay) + 0.004, hold = Math.max(0.1, duration), peak = 0.3 * Math.pow(vel, 0.8) * (type === 'nay' ? 0.75 : 1);
      const voice = ctx.createGain(), lp = ctx.createBiquadFilter(), srcs = [];
      lp.type = 'lowpass'; lp.Q.value = 0.6; voice.connect(lp); lp.connect(out);
      const osc = (wave, hz, lvl, cents) => { const o = ctx.createOscillator(), a = ctx.createGain(); if (wave === 'sine' || wave === 'triangle') o.type = wave; else o.setPeriodicWave(dzaWave(ctx, wave)); o.frequency.setValueAtTime(hz, when); o.detune.setValueAtTime(cents || 0, when); a.gain.value = lvl; o.connect(a); a.connect(voice); o.start(when); srcs.push(o); return o; };
      const lfo = (hz, depth, target, start) => { const l = ctx.createOscillator(), d = ctx.createGain(); l.frequency.value = hz; d.gain.value = depth; l.connect(d); d.connect(target); l.start(when + (start || 0)); srcs.push(l); };
      const noise = (len, hpHz, lvl, dec) => { const n = Math.floor(ctx.sampleRate * len), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (n * dec)); const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = hpHz; f.Q.value = 1.2; a.gain.value = lvl; s.connect(f); f.connect(a); a.connect(out); s.start(when); };
      let rel = 0.15;
      if (type === 'accordion') {
        osc('reed', freq, 0.34, 0); osc('reed', freq, 0.30, 6); osc('reed', freq * 2, 0.12, -3); if (freq < 500) osc('reed', freq * 0.5, 0.14, 0);
        lp.frequency.setValueAtTime(2600, when); lp.frequency.linearRampToValueAtTime(4800, when + 0.12);
        const pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1500; pk.gain.value = 3.5; pk.Q.value = 1; voice.disconnect(); voice.connect(pk); pk.connect(lp);
        voice.gain.setValueAtTime(0.0001, when); voice.gain.linearRampToValueAtTime(peak * 0.8, when + 0.05); voice.gain.setValueAtTime(peak * 0.8, when + hold); voice.gain.setTargetAtTime(0.0001, when + hold, 0.04);
        lfo(5.2, peak * 0.05, voice.gain, 0.1); noise(0.08, 3000, 0.02, 0.3); rel = 0.2;
      } else if (type === 'strings') {
        osc('bow', freq, 0.40, -7); osc('bow', freq, 0.40, 7); osc('bow', freq, 0.34, 0); osc('bow', freq * 0.5, 0.12, 3);
        lp.frequency.setValueAtTime(1500, when); lp.frequency.linearRampToValueAtTime(3200, when + 0.5);
        voice.gain.setValueAtTime(0.0001, when); voice.gain.linearRampToValueAtTime(peak * 0.62, when + 0.16); voice.gain.setValueAtTime(peak * 0.62, when + hold); voice.gain.setTargetAtTime(0.0001, when + hold, 0.1);
        lfo(5.1, 5, srcs[0].detune, 0.3); lfo(5.1, 5, srcs[1].detune, 0.3); rel = 0.6;
      } else if (type === 'nay') {
        osc('flute', freq, 0.8, 0); osc('sine', freq * 2, 0.05, 0);
        lp.frequency.value = 5200;
        voice.gain.setValueAtTime(0.0001, when); voice.gain.linearRampToValueAtTime(peak * 0.95, when + 0.07); voice.gain.setValueAtTime(peak * 0.95, when + hold); voice.gain.setTargetAtTime(0.0001, when + hold, 0.05);
        lfo(5.3, 7, srcs[0].detune, 0.35);
        const n = ctx.createBufferSource(), nb = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
        n.buffer = nb; n.loop = true; const nf = ctx.createBiquadFilter(), na = ctx.createGain(); nf.type = 'bandpass'; nf.frequency.value = Math.min(6000, freq * 2); nf.Q.value = 2.5;
        na.gain.setValueAtTime(0.0001, when); na.gain.linearRampToValueAtTime(0.06 * vel, when + 0.05); na.gain.setValueAtTime(0.05 * vel, when + hold); na.gain.setTargetAtTime(0.0001, when + hold, 0.05);
        n.connect(nf); nf.connect(na); na.connect(out); n.start(when); n.stop(when + hold + 0.4); rel = 0.2;
      } else if (type === 'click') {
        osc('sine', freq, 0.9, 0); lp.frequency.value = 6000;
        voice.gain.setValueAtTime(0.5 * vel, when); voice.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.03, Math.min(0.09, hold))); rel = 0.05;
      } else {
        osc('triangle', freq, 0.65, 0); osc('bow', freq, 0.22, 4); lp.frequency.setValueAtTime(2600, when); lp.frequency.exponentialRampToValueAtTime(520, when + hold);
        voice.gain.setValueAtTime(0.0001, when); voice.gain.linearRampToValueAtTime(peak, when + 0.012); voice.gain.exponentialRampToValueAtTime(0.0001, when + hold + 0.1); rel = 0.2;
      }
      srcs.forEach(s => { try { s.stop(when + hold + rel + 0.3); } catch (_) {} });
    }
    // ---- Percussions synthétisées (darbouka : dum / tak / ka) ----
    function playPerc(kind, delay = 0, vel = 1) {
      try {
        const ctx = getAudioCtx(); if (!ctx) return;
        const out = getMasterOut(ctx), t = ctx.currentTime + Math.max(0, delay) + 0.004, v = Math.max(0.1, Math.min(1, vel));
        if (!DZA.noise || DZA.noiseCtx !== ctx) { const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; DZA.noise = b; DZA.noiseCtx = ctx; }
        const burst = (hz, q, lvl, dec, type) => { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = DZA.noise; f.type = type || 'bandpass'; f.frequency.value = hz; f.Q.value = q; g.gain.setValueAtTime(lvl * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dec); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * 0.5); s.stop(t + dec + 0.05); };
        const tone = (f0, f1, sweep, lvl, dec) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + sweep); g.gain.setValueAtTime(lvl * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dec); o.connect(g); g.connect(out); o.start(t); o.stop(t + dec + 0.05); };
        if (kind === 'dum') { tone(190, 78, 0.11, 0.95, 0.42); burst(420, 0.8, 0.3, 0.13); }
        else if (kind === 'tak') { burst(3400, 1.6, 0.8, 0.07); tone(1250, 900, 0.04, 0.16, 0.05); }
        else { burst(2400, 1.4, 0.4, 0.05); }
        pulseAudioBars(120);
      } catch (e) { /* ignore */ }
    }
    function playFreq(freq, type = 'piano', duration = 0.85, delay = 0, vel = 1) {
      try {
        const ctx = getAudioCtx();
        if (!ctx || !Number.isFinite(freq) || freq <= 0) return;
        const out = getMasterOut(ctx); vel = Math.max(0.05, Math.min(1, vel));
        if (type === 'piano' || type === 'epiano' || type === 'guitar' || type === 'oud' || type === 'qanun') dzaPlayBuffer(ctx, out, type, freq, duration, delay, vel);
        else dzaPlaySynth(ctx, out, type, freq, duration, delay, vel);
        setTimeout(() => pulseAudioBars(Math.min(500, Math.max(0.1, duration) * 600)), delay * 1000);
      } catch (e) { console.warn('DZ Music audio voice error:', e); }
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
      const toneMap = { 'Grand Piano':'piano', 'Electric Piano':'epiano', 'Strings':'strings', 'Accordion':'accordion', 'Oud':'oud', 'Nay':'nay' };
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
      const toneMap = { 'Grand Piano':'piano', 'Electric Piano':'epiano', 'Strings':'strings', 'Accordion':'accordion', 'Oud':'oud', 'Nay':'nay' };
      playFreq(freq, toneMap[pianoTone] || 'piano', pianoSustain ? 2.6 : 0.72, 0, 0.95);
      if (isRecordingPiano) recordedPianoTake.push({ note: noteName, time: performance.now() - recordStartTime });
      const b = noteName.replace(/[0-9]/g,''), oct = noteName.replace(/[^0-9]/g,'');
      const lcd = document.getElementById('piano-lcd');
      if (lcd) lcd.textContent = `${NOTE_SOLFEGE_MAP[b]||b}${oct} (${noteName})${quarterToneActive?' ½♭':''} • ${freq.toFixed(1)} Hz`;
      const btn = document.querySelector(`[data-piano-note="${noteName}"]`);
      if (btn) { btn.classList.add('key-pressed'); setTimeout(() => btn.classList.remove('key-pressed'), 160); }
    }

    function togglePianoRecording() {
      if (!isRecordingPiano) {
        recordedPianoTake = []; recordStartTime = performance.now(); isRecordingPiano = true; recordedAudioBlob = null; recChunks = [];
        const ctx = getAudioCtx(); if (ctx) getMasterOut(ctx);
        if (recDest && window.MediaRecorder) {
          try {
            mediaRec = new MediaRecorder(recDest.stream);
            mediaRec.ondataavailable = ev => { if (ev.data && ev.data.size) recChunks.push(ev.data); };
            mediaRec.onstop = () => { recordedAudioBlob = recChunks.length ? new Blob(recChunks, { type: mediaRec.mimeType || 'audio/webm' }) : null; if (currentSection === 'instruments' && currentInstrument === 'Piano') openInstrumentStudio('Piano'); };
            mediaRec.start();
          } catch (e) { mediaRec = null; }
        }
        showToast('Enregistrement démarré !'); }
      else { isRecordingPiano = false; if (mediaRec && mediaRec.state !== 'inactive') mediaRec.stop(); showToast(`${recordedPianoTake.length} notes enregistrées.`); }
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
                <button onclick="exportPianoAudio()" title="Exporter l’enregistrement en fichier audio" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold ${recordedAudioBlob ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-500'}"><i class="fa-solid fa-download"></i> Audio</button>
              </div>
            </div>
            <div class="px-5 py-2.5 bg-slate-900/70 border-b border-slate-800 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-slate-300">
              <label class="flex items-center gap-2 font-bold"><i class="fa-solid fa-volume-high text-cyan-400"></i> ${({fr:'Volume',en:'Volume',ar:'الصوت'})[currentLang]}<input type="range" min="0" max="100" value="${Math.round(DZA.vol * 100)}" oninput="setMasterVolume(this.value/100)" class="dz-range w-32" dir="ltr" aria-label="Volume"></label>
              <label class="flex items-center gap-2 font-bold"><i class="fa-solid fa-church text-amber-400"></i> ${({fr:'Réverbération',en:'Reverb',ar:'الصدى'})[currentLang]}<input type="range" min="0" max="100" value="${Math.round(DZA.rev * 100)}" oninput="setReverbAmount(this.value/100)" class="dz-range w-32" dir="ltr" aria-label="Reverb"></label>
            </div>
            <div class="px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap gap-1.5">
                ${['Grand Piano','Electric Piano','Strings','Accordion','Oud','Nay'].map(tn => `<button onclick="pianoTone='${tn}';openInstrumentStudio('Piano');" class="px-3 py-1.5 rounded-xl text-xs font-extrabold transition ${pianoTone===tn?'bg-cyan-500 text-slate-950':'bg-slate-800 text-slate-300'}">${tn}</button>`).join('')}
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
                <div class="min-w-[600px] sm:min-w-[680px] rounded-2xl bg-slate-950 p-2.5 pt-3 border-t-4 border-pink-600 shadow-2xl">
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
      } else if (currentInstrument === 'Guitare') {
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
                  <div class="min-w-[560px] sm:min-w-[660px] guitar-rosewood rounded-2xl p-4 border-2 border-amber-700/60 shadow-2xl space-y-2">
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
    const METRO_RHYTHMS = {
      click:  { n:{ fr:'Clic', en:'Click', ar:'نقرة' } },
      maqsum: { n:{ fr:'Maqsum', en:'Maqsum', ar:'مقسوم' }, p:['D', 'T', '-', 'T', 'D', '-', 'T', '-'] },
      baladi: { n:{ fr:'Baladi', en:'Baladi', ar:'بلدي' }, p:['D', 'D', 'T', '-', 'D', 'T', '-', '-'] },
      saidi:  { n:{ fr:'Saïdi', en:'Saidi', ar:'صعيدي' }, p:['D', 'T', '-', 'D', 'D', 'T', '-', '-'] }
    };
    let metroRhythm = 'click';
    function setMetroRhythm(id) { metroRhythm = id; if (metroRunning) { toggleMetronome(); toggleMetronome(); } else renderTheorySection(); }
    function toggleMetronome() {
      if (metroRunning) { metroRunning = false; clearInterval(metroTimer); renderTheorySection(); return; }
      metroRunning = true; metroBeatIdx = 0;
      const pat = (METRO_RHYTHMS[metroRhythm] || {}).p, bpb = pat ? 4 : (parseInt(metroSignature.split('/')[0], 10) || 4);
      const mark = q => document.querySelectorAll('.metro-dot').forEach((d, i) => { d.classList.toggle('bg-emerald-500', i === q); d.classList.toggle('scale-125', i === q); });
      const tick = () => {
        if (pat) {
          const i = metroBeatIdx % 8, st = pat[i];
          if (st === 'D') playPerc('dum', 0, 1); else if (st === 'T') playPerc('tak', 0, 0.95); else if (st === 'K') playPerc('ka', 0, 0.6);
          if (i % 2 === 0) mark(i / 2);
        } else { playFreq(metroBeatIdx % bpb === 0 ? 1500 : 1000, 'click', 0.05); mark(metroBeatIdx % bpb); }
        metroBeatIdx++;
      };
      tick(); metroTimer = setInterval(tick, (60 / metroBpm) * 1000 / (pat ? 2 : 1)); renderTheorySection();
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
            <div class="flex flex-wrap items-center gap-1.5" dir="ltr"><span class="text-xs font-bold text-slate-400 me-1"><i class="fa-solid fa-drum"></i> ${({fr:'Rythme',en:'Rhythm',ar:'الإيقاع'})[currentLang]}</span>${Object.keys(METRO_RHYTHMS).map(k => `<button onclick="setMetroRhythm('${k}')" class="px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${metroRhythm === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 dark:bg-slate-800'}">${METRO_RHYTHMS[k].n[currentLang]}</button>`).join('')}</div>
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
    ];

    // ---- Niveaux (base / avancé / pro) et cours fermés pour les 28 cours d'origine ----
    (function tagOriginalCourses() {
      const BASE = ['cest-quoi-la-musique','differents-types-musique','familles-instruments','ton-et-demi-ton','rythme-tempo-mesures','solfege-complet','guide-complet-piano','guide-complet-guitare','chaabi-mandole','musique-kabyle-rai'];
      const ADV = ['intervalles-complets','harmonie-accords','cercle-des-quintes','progressions-accords-composition','improvisation-solos','oreille-musicale-chant','lecture-a-vue-dictee','musique-andalouse-dz','gnawa-diwan-dz','staifi-chaoui-regional'];
      const PRO = { 'contrepoint-polyphonie':500, 'jazz-swing-harmonie':500, 'orchestration-arrangement':700, 'musique-de-film':700, 'mixage-mao-home-studio':700, 'synthese-sonore-design-audio':1000 };
      const QUIZ = { 'cest-quoi-la-musique':'bases', 'differents-types-musique':'histoire', 'familles-instruments':'instruments', 'ton-et-demi-ton':'gammes', 'rythme-tempo-mesures':'rythme', 'solfege-complet':'bases', 'intervalles-complets':'gammes', 'harmonie-accords':'harmonie', 'cercle-des-quintes':'bases', 'progressions-accords-composition':'harmonie', 'jazz-swing-harmonie':'harmonie', 'chaabi-mandole':'algerie', 'musique-andalouse-dz':'algerie', 'musique-kabyle-rai':'algerie', 'gnawa-diwan-dz':'algerie', 'staifi-chaoui-regional':'algerie', 'mixage-mao-home-studio':'production', 'synthese-sonore-design-audio':'production', 'musique-de-film':'histoire', 'contrepoint-polyphonie':'histoire', 'orchestration-arrangement':'instruments', 'guide-complet-guitare':'instruments', 'guide-complet-piano':'instruments' };
      ACADEMY_COURSES.forEach(c => {
        c.tier = BASE.includes(c.id) ? 'base' : ADV.includes(c.id) ? 'adv' : (c.id in PRO) ? 'pro' : 'adv';
        c.unlockXp = PRO[c.id] || 0;
        c.xp = c.tier === 'pro' ? 80 : 50;
        if (QUIZ[c.id]) c.quiz = QUIZ[c.id];
      });
    })();

    const ACAD_FILTERS = [
      { k:'ALL',  label:{ fr:'Tous', en:'All', ar:'الكل' }, test:() => true },
      { k:'base', label:{ fr:'Leçons de base', en:'Basic lessons', ar:'دروس أساسية' }, test:c => c.tier === 'base' },
      { k:'adv',  label:{ fr:'Leçons avancées', en:'Advanced lessons', ar:'دروس متقدمة' }, test:c => c.tier === 'adv' },
      { k:'pro',  label:{ fr:'Cours pro 🔒', en:'Pro courses 🔒', ar:'دورات احترافية 🔒' }, test:c => c.tier === 'pro' },
      { k:'DZ',   label:{ fr:'Spécial DZ', en:'DZ Special', ar:'خاص بالجزائر' }, test:c => c.cat === 'DZ' },
      { k:'INT',  label:{ fr:'International', en:'International', ar:'عالمي' }, test:c => c.cat === 'INT' }
    ];
    const ACAD_UI = {
      fr:{ done:'cours validés', xp:'XP', next:'Prochain cours à ouvrir', missing:'Il te manque', unlockAt:'Se débloque à', locked:'Cours fermé', open:'Ouvrir le cours', quiz:'S’entraîner avec le quiz', lab:'Ouvrir dans le Laboratoire des Maqâmât', validate:'Valider', validated:'Cours validé ✓', frOnly:'Les nouveaux cours sont pour l’instant rédigés en français.', allOpen:'Tous les cours sont ouverts. Bravo !', tier:{ base:'Base', adv:'Avancé', pro:'Pro' } },
      en:{ done:'lessons completed', xp:'XP', next:'Next course to unlock', missing:'You need', unlockAt:'Unlocks at', locked:'Locked course', open:'Open lesson', quiz:'Practice with the quiz', lab:'Open in the Maqamat Lab', validate:'Complete', validated:'Completed ✓', frOnly:'New courses are currently written in French.', allOpen:'All courses are unlocked. Well done!', tier:{ base:'Basic', adv:'Advanced', pro:'Pro' } },
      ar:{ done:'دروس مكتملة', xp:'XP', next:'الدرس التالي للفتح', missing:'ينقصك', unlockAt:'يُفتح عند', locked:'درس مغلق', open:'افتح الدرس', quiz:'تدرّب بالمسابقة', lab:'افتح في مختبر المقامات', validate:'إتمام', validated:'مكتمل ✓', frOnly:'الدروس الجديدة مكتوبة حالياً بالفرنسية.', allOpen:'جميع الدروس مفتوحة. أحسنت!', tier:{ base:'أساسي', adv:'متقدم', pro:'احترافي' } }
    };
    const au = k => (ACAD_UI[currentLang] && ACAD_UI[currentLang][k]) || ACAD_UI.fr[k];
    const TIER_BADGE = { base:'bg-emerald-500', adv:'bg-indigo-500', pro:'bg-amber-500' };
    const coverArt = c => `<div class="cover-art"><div class="zellige-layer"></div><i class="fa-solid ${c.icon}"></i></div>`;
    const isCourseLocked = c => !!c.unlockXp && userState.xp < c.unlockXp;

    function renderAcademyCourses(filter = currentAcademyFilter) {
      currentAcademyFilter = filter;
      const grid = document.getElementById('academy-grid');
      if (!grid) return;

      // Barre de progression + prochain cours à débloquer
      const summary = document.getElementById('acad-summary');
      if (summary) {
        const total = ACADEMY_COURSES.length, done = userState.completedCourses.length;
        const nextLocked = ACADEMY_COURSES.filter(c => c.unlockXp > userState.xp).sort((a, b) => a.unlockXp - b.unlockXp)[0];
        const pct = Math.round((done / total) * 100);
        const goal = nextLocked
          ? `${au('next')} : <strong>${escHtml(nextLocked.title[currentLang] || nextLocked.title.fr)}</strong> — ${au('missing')} <strong>${nextLocked.unlockXp - userState.xp} XP</strong>`
          : au('allOpen');
        summary.innerHTML = `
          <div class="grid sm:grid-cols-3 gap-3">
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-[11px] text-slate-400 font-bold">XP</div><div class="text-2xl font-extrabold text-emerald-500">${userState.xp}</div></div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-[11px] text-slate-400 font-bold">${au('done')}</div><div class="text-2xl font-extrabold">${done} / ${total}</div><div class="h-1.5 mt-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr"><div class="h-full bg-gradient-to-r from-emerald-400 to-cyan-400" style="width:${pct}%"></div></div></div>
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-300 flex items-center">${goal}</div>
          </div>
          ${currentLang !== 'fr' ? `<p class="text-[11px] text-slate-400 mt-2">${au('frOnly')}</p>` : ''}`;
      }

      const bar = document.getElementById('acad-filters');
      if (bar) {
        bar.innerHTML = ACAD_FILTERS.map(f => {
          const n = ACADEMY_COURSES.filter(f.test).length, on = f.k === filter;
          return `<button onclick="renderAcademyCourses('${f.k}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition ${on ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}">${f.label[currentLang] || f.label.fr} (${n})</button>`;
        }).join('');
      }

      const flt = (ACAD_FILTERS.find(f => f.k === filter) || ACAD_FILTERS[0]).test;
      const order = { base:0, adv:1, pro:2 };
      const list = ACADEMY_COURSES.filter(flt).map((c, i) => ({ c, i })).sort((a, b) => (order[a.c.tier] - order[b.c.tier]) || (a.i - b.i)).map(x => x.c);
      grid.innerHTML = list.map((c, idx) => {
        const done = userState.completedCourses.includes(c.id), locked = isCourseLocked(c);
        const title = c.title[currentLang] || c.title.fr;
        const summaryTxt = c.summary[currentLang] || c.summary.fr;
        const level = c.level[currentLang] || c.level.fr;
        const need = locked ? c.unlockXp - userState.xp : 0;
        const pctLock = locked ? Math.min(100, Math.round((userState.xp / c.unlockXp) * 100)) : 100;
        return `
          <div class="studio-card card-stagger rounded-3xl bg-white dark:bg-slate-900 border ${locked ? 'border-amber-500/40' : 'border-slate-200 dark:border-slate-800'} hover:border-cyan-500/70 flex flex-col overflow-hidden shadow-sm" style="animation-delay:${Math.min(idx * 0.02, 0.35)}s">
            <div class="relative h-44 bg-gradient-to-br ${c.gradient} overflow-hidden">
              ${c.photo ? `<img src="${c.photo}" alt="${escHtml(title)}" loading="lazy" class="course-photo-img w-full h-full object-cover ${locked ? 'blur-[3px] brightness-50' : ''}" onerror="this.style.display='none'" />` : coverArt(c)}
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent"></div>
              <div class="absolute top-3 start-3 end-3 flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-extrabold border border-white/20">${escHtml(level)}</span>
                ${locked ? `<span class="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold flex items-center gap-1"><i class="fa-solid fa-lock"></i> ${c.unlockXp} XP</span>`
                  : done ? `<span class="w-7 h-7 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg"><i class="fa-solid fa-check text-xs"></i></span>` : ''}
              </div>
              <div class="absolute bottom-3 end-3 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white text-base">
                <i class="fa-solid ${locked ? 'fa-lock' : c.icon}"></i>
              </div>
              <span class="absolute bottom-3 start-3 px-2 py-0.5 rounded-md ${TIER_BADGE[c.tier] || 'bg-slate-500'} text-[10px] font-extrabold text-slate-950 uppercase">${au('tier')[c.tier] || ''}</span>
            </div>
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div class="space-y-2">
                <h3 class="font-display font-extrabold text-lg leading-snug">${escHtml(title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${escHtml(summaryTxt)}</p>
              </div>
              ${locked ? `
                <div class="space-y-2">
                  <div class="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr"><div class="h-full bg-gradient-to-r from-amber-400 to-rose-500" style="width:${pctLock}%"></div></div>
                  <p class="text-[11px] text-slate-500">${au('unlockAt')} <strong>${c.unlockXp} XP</strong> · ${au('missing')} <strong>${need} XP</strong></p>
                  <button onclick="openCourseLesson('${c.id}')" class="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-500 text-xs font-extrabold flex items-center justify-center gap-2"><i class="fa-solid fa-lock"></i> ${au('locked')}</button>
                </div>` : `
                <button onclick="openCourseLesson('${c.id}')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition flex items-center justify-center gap-2">
                  <i class="fa-solid fa-book-open"></i> ${au('open')}
                </button>`}
            </div>
          </div>`;
      }).join('');
    }

    function openCourseLesson(id) {
      const c = ACADEMY_COURSES.find(x => x.id === id);
      const reader = document.getElementById('course-reader');
      if (!c || !reader) return;
      if (isCourseLocked(c)) {
        showToast(`🔒 ${au('locked')} : ${c.unlockXp} XP — ${au('missing')} ${c.unlockXp - userState.xp} XP`);
        return;
      }
      activeCourseId = id;
      const done = userState.completedCourses.includes(c.id);
      const title = c.title[currentLang] || c.title.fr;
      const summary = c.summary[currentLang] || c.summary.fr;
      const level = c.level[currentLang] || c.level.fr;
      const chapters = c.chapters[currentLang] || c.chapters.fr;
      const xp = c.xp || 50;
      const actions = [
        c.quiz ? `<button onclick="startQuizFromCourse('${c.quiz}')" class="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold"><i class="fa-solid fa-circle-question me-1"></i> ${au('quiz')}</button>` : ''
      ].join('');

      reader.classList.remove('hidden');
      reader.innerHTML = `
        <div class="relative h-56 sm:h-64 bg-gradient-to-br ${c.gradient} overflow-hidden">
          ${c.photo ? `<img src="${c.photo}" alt="${escHtml(title)}" class="w-full h-full object-cover" onerror="this.style.display='none'" />` : coverArt(c)}
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-black/25"></div>
          <div class="absolute top-4 end-4 z-20 flex items-center gap-2">
            <button onclick="completeCourse('${c.id}')" class="px-4 py-2 rounded-xl ${done ? 'bg-emerald-500 text-slate-950' : 'bg-white text-slate-950 hover:bg-emerald-300'} text-xs font-extrabold shadow-lg transition flex items-center gap-1.5">
              <i class="fa-solid fa-circle-check"></i> ${done ? au('validated') : `${au('validate')} (+${xp} XP)`}
            </button>
            <button onclick="activeCourseId=null;document.getElementById('course-reader').classList.add('hidden')" class="px-3 py-2 rounded-xl bg-black/50 hover:bg-black/75 text-white text-xs font-bold backdrop-blur-md border border-white/20 transition">
              ${t('closeBtn')} ✕
            </button>
          </div>
          <div class="absolute bottom-5 start-6 end-6 z-10 text-white">
            <span class="px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-[10px] font-extrabold uppercase">${escHtml(level)}</span>
            <h3 class="font-display text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">${escHtml(title)}</h3>
          </div>
        </div>
        <div class="p-6 sm:p-8 space-y-5">
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">${escHtml(summary)}</p>
          ${actions ? `<div class="flex flex-wrap gap-2">${actions}</div>` : ''}
          <div class="space-y-4">
            ${chapters.map(ch => `
              <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <h4 class="font-extrabold text-sm sm:text-base text-emerald-500">${escHtml(ch.h)}</h4>
                <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${escHtml(ch.p)}</p>
              </div>`).join('')}
          </div>
        </div>`;
      reader.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function completeCourse(id) {
      const c = ACADEMY_COURSES.find(x => x.id === id);
      if (!c || isCourseLocked(c)) return;
      const xp = c.xp || 50;
      if (!userState.completedCourses.includes(id)) {
        userState.completedCourses.push(id); userState.xp += xp; if (window.markActiveDay) markActiveDay(); updateDashboardStats(); showToast(`Cours validé ! +${xp} XP.`);
      } else showToast('Cours déjà validé.');
      renderAcademyCourses(currentAcademyFilter);
      openCourseLesson(id);
    }
    function startQuizFromCourse(themeId) { navigateTo('games'); quizOpenTheme(themeId); }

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

    // ---- Cours supplémentaires (bases, avancés, professionnels) ----
    ACADEMY_COURSES.push(...(window.EXTRA_COURSES || []));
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
        playNoteName(n, "oud", 0.6, 0, quarterSet.includes(n));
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
      [["D#4", false], ["E4", true], ["E4", false]].forEach(([n, q], i) => maqTimers.push(setTimeout(() => playNoteName(n, "oud", 0.95, 0, q), i * 1100)));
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
        return `<div class="flex flex-col items-center gap-1"><button data-mq="${m.id}|${n}" onclick="event.stopPropagation();playNoteName('${n}','oud',0.7,0,${isQ});" class="px-2.5 py-1.5 rounded-xl text-xs font-bold transition ${isQ ? "bg-amber-500/20 text-amber-500 border border-amber-500/40" : "bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500 hover:text-slate-950"}">${maqLabel(m, n)}${isQ ? " ½♭" : ""}</button><span class="text-[10px] font-mono text-slate-400">${i < m.formula.length ? m.formula[i] : ""}</span></div>`;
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
    // 9. QUIZ : thèmes, niveaux (facile 10 XP · moyen 20 XP · difficile 30 XP) et défis spéciaux
    // =========================================================================
    const QUIZ_TIERS = {
      easy:   { xp:10, time:20, badge:'bg-emerald-500/15 text-emerald-500 border-emerald-500/40', btn:'bg-emerald-600 hover:bg-emerald-500 text-white' },
      medium: { xp:20, time:15, badge:'bg-amber-500/15 text-amber-500 border-amber-500/40', btn:'bg-amber-500 hover:bg-amber-400 text-slate-950' },
      hard:   { xp:30, time:12, badge:'bg-rose-500/15 text-rose-500 border-rose-500/40', btn:'bg-rose-600 hover:bg-rose-500 text-white' },
      mixed:  { xp:0,  time:15, badge:'bg-violet-500/15 text-violet-500 border-violet-500/40', btn:'bg-violet-600 hover:bg-violet-500 text-white' }
    };
    const QUIZ_TIER_ORDER = ['easy', 'medium', 'hard'];
    const QUIZ_PASS_RATIO = 0.6;
    const QUIZ_SPECIALS = [
      { id:'sp-ear',  icon:'fa-ear-listen', color:'pink', gen:'ear', title:{ fr:'Oreille musicale', en:'Ear Training', ar:'تدريب الأذن' }, desc:{ fr:'Écoute une note ou un intervalle et retrouve-les. Facile : notes naturelles · Moyen : toutes les notes · Difficile : intervalles.' } },
      { id:'sp-maq',  icon:'fa-mosque', color:'orange', gen:'maqear', title:{ fr:'Maqâm à l’oreille', en:'Maqam by Ear', ar:'المقام بالسمع' }, desc:{ fr:'Une gamme est jouée : retrouve son maqâm (difficile : seulement les premières notes).' } },
      { id:'sp-calc', icon:'fa-calculator', color:'teal', gen:'calc', title:{ fr:'Calculs musicaux', en:'Music Math', ar:'حسابات موسيقية' }, desc:{ fr:'Tempo, intervalles, relatives, armures, fréquences : questions générées différemment à chaque partie.' } },
      { id:'sp-vf',   icon:'fa-circle-half-stroke', color:'lime', gen:'vf', title:{ fr:'Vrai ou Faux éclair', en:'True or False Blitz', ar:'صح أم خطأ' }, desc:{ fr:'Des affirmations tirées de tous les thèmes et d’autres générées pour tester tes réflexes.' } }
    ];
    const QUIZ_UI = {
      fr:{ title:'Centre de Quiz DZ Music', sub:'9 thèmes, 3 niveaux de difficulté et des défis spéciaux. Chaque bonne réponse rapporte des XP : utilise-les pour ouvrir les cours fermés de l’Académie.',
        easy:'Facile', medium:'Moyen', hard:'Difficile', mixed:'Mixte', perQ:'XP / bonne réponse', best:'Meilleur', themes:'Thèmes', specials:'Défis spéciaux', mixTitle:'Défi mixte', mixDesc:'10 questions tirées au hasard dans tous les thèmes et tous les niveaux. Chaque question rapporte les XP de sa difficulté.',
        lockedTip:'Réussis le niveau précédent (60 %) pour l’ouvrir', stats:'Niveaux réussis', stars:'Étoiles', xp:'XP',
        back:'← Tous les quiz', retry:'Rejouer', next:'Niveau suivant →', nextQ:'Question suivante →', finish:'Voir mon score →',
        listen:'🔊 Écouter', again:'🔊 Réécouter', yes:'Vrai', no:'Faux', time:'Temps écoulé !', ok:'Bonne réponse !', ko:'Mauvaise réponse.',
        passed:'Niveau réussi ! Le niveau suivant est débloqué.', failed:'Il faut au moins 60 % de bonnes réponses pour débloquer la suite. Réessaie !',
        gain:'XP gagnés', noGain:'Aucun nouvel XP cette fois : bats ton record pour en gagner davantage.', record:'Record', goal:'Prochain cours à débloquer', missing:'Il te manque', frOnly:'Les questions sont pour l’instant en français.', score:'Score', question:'Question', thisRun:'XP de cette partie', goodAns:'Bonne réponse', allOpen:'Tous les cours sont ouverts !' },
      en:{ title:'DZ Music Quiz Center', sub:'9 themes, 3 difficulty levels and special challenges. Every correct answer earns XP to unlock the Academy’s locked courses.',
        easy:'Easy', medium:'Medium', hard:'Hard', mixed:'Mixed', perQ:'XP / correct answer', best:'Best', themes:'Themes', specials:'Special challenges', mixTitle:'Mixed Challenge', mixDesc:'10 random questions from all themes and levels. Each question earns the XP of its difficulty.',
        lockedTip:'Pass the previous level (60%) to unlock', stats:'Levels passed', stars:'Stars', xp:'XP',
        back:'← All quizzes', retry:'Play again', next:'Next level →', nextQ:'Next question →', finish:'See my score →',
        listen:'🔊 Listen', again:'🔊 Listen again', yes:'True', no:'False', time:'Time’s up!', ok:'Correct!', ko:'Wrong answer.',
        passed:'Level passed! The next level is unlocked.', failed:'You need at least 60% correct answers to move on. Try again!',
        gain:'XP earned', noGain:'No new XP this time: beat your record to earn more.', record:'Record', goal:'Next course to unlock', missing:'You need', frOnly:'Questions are currently in French.', score:'Score', question:'Question', thisRun:'XP this run', goodAns:'Correct answer', allOpen:'All courses are unlocked!' },
      ar:{ title:'مركز مسابقات DZ Music', sub:'9 مواضيع و3 مستويات صعوبة وتحديات خاصة. كل إجابة صحيحة تمنحك نقاط XP لفتح الدروس المغلقة.',
        easy:'سهل', medium:'متوسط', hard:'صعب', mixed:'مختلط', perQ:'XP لكل إجابة صحيحة', best:'الأفضل', themes:'المواضيع', specials:'تحديات خاصة', mixTitle:'تحدٍّ مختلط', mixDesc:'10 أسئلة عشوائية من كل المواضيع والمستويات.',
        lockedTip:'انجح في المستوى السابق (60%) لفتحه', stats:'مستويات ناجحة', stars:'نجوم', xp:'XP',
        back:'→ كل المسابقات', retry:'أعد اللعب', next:'المستوى التالي ←', nextQ:'السؤال التالي ←', finish:'عرض النتيجة ←',
        listen:'🔊 استمع', again:'🔊 أعد الاستماع', yes:'صح', no:'خطأ', time:'انتهى الوقت!', ok:'إجابة صحيحة!', ko:'إجابة خاطئة.',
        passed:'نجحت! تم فتح المستوى التالي.', failed:'تحتاج 60% على الأقل للمتابعة. حاول مجدداً!',
        gain:'XP المكتسبة', noGain:'لا نقاط جديدة هذه المرة: حطّم رقمك القياسي.', record:'الأفضل', goal:'الدرس التالي للفتح', missing:'ينقصك', frOnly:'الأسئلة حالياً بالفرنسية.', score:'النتيجة', question:'سؤال', thisRun:'XP هذه الجولة', goodAns:'الإجابة الصحيحة', allOpen:'جميع الدروس مفتوحة!' }
    };
    const qt = k => (QUIZ_UI[currentLang] && QUIZ_UI[currentLang][k]) || QUIZ_UI.fr[k];
    const qTitle = o => o.title[currentLang] || o.title.fr;

    let quizView = 'hub', quizRun = null, quizAnswered = false, quizSelectedOpt = -1, quizTimeLeft = 10, quizTimeMax = 10, quizTimer = null;

    // ---- Utilitaires ----
    const qRand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    function quizShuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = qRand(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    function quizMakeMcq(question, correct, wrongs, why, tier, extra) {
      const uniq = []; [correct, ...wrongs].forEach(x => { if (!uniq.includes(x)) uniq.push(x); });
      const opts = quizShuffle(uniq.slice(0, 4));
      if (!opts.includes(correct)) opts[0] = correct;
      return Object.assign({ tier, q:{ fr:question }, o:opts, a:opts.indexOf(correct), why }, extra || {});
    }
    function quizNormalize(raw, tier) {
      if (typeof raw[0] === 'string' && raw[0].startsWith('VF|')) return { tf:true, tier, q:{ fr:raw[0].slice(3) }, a:raw[1] ? 0 : 1, why:raw[2] };
      return quizMakeMcq(raw[0], raw[1], [raw[2], raw[3], raw[4]], raw[5], tier);
    }

    // ---- Progression : { idNiveau: { s: meilleurs bonnes réponses, x: meilleur XP, n: nb de questions } } ----
    const levelKey = (group, tier) => `${group}_${tier}`;
    const qpGet = key => (userState.quizProgress || {})[key] || null;
    const levelPassed = key => { const p = qpGet(key); return !!p && p.n > 0 && p.s / p.n >= QUIZ_PASS_RATIO; };
    const levelUnlocked = (group, tier) => { const i = QUIZ_TIER_ORDER.indexOf(tier); return i <= 0 || levelPassed(levelKey(group, QUIZ_TIER_ORDER[i - 1])); };
    const starsFor = p => !p || !p.n ? 0 : p.s / p.n >= 0.9 ? 3 : p.s / p.n >= 0.75 ? 2 : p.s / p.n >= QUIZ_PASS_RATIO ? 1 : 0;

    // ---- Générateurs de questions (différentes à chaque partie) ----
    const Q_NAT = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], Q_SOL = { C:'Do', D:'Ré', E:'Mi', F:'Fa', G:'Sol', A:'La', B:'Si' };
    const Q_PC = { C:0, D:2, E:4, F:5, G:7, A:9, B:11 };
    const Q_CHROM = ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
    const Q_CHROM_EN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const midiName = m => Q_CHROM_EN[m % 12] + (Math.floor(m / 12) - 1);
    const Q_INTERVALS = { 1:'Seconde mineure', 2:'Seconde majeure', 3:'Tierce mineure', 4:'Tierce majeure', 5:'Quarte juste', 6:'Triton', 7:'Quinte juste', 8:'Sixte mineure', 9:'Sixte majeure', 10:'Septième mineure', 11:'Septième majeure', 12:'Octave' };
    function naturalInterval(r, t) {
      const dist = (Q_NAT.indexOf(t) - Q_NAT.indexOf(r) + 7) % 7, n = dist + 1;
      const semis = (Q_PC[t] - Q_PC[r] + 12) % 12, ref = [0, 0, 2, 4, 5, 7, 9, 11][n];
      const nm = ['', '', 'seconde', 'tierce', 'quarte', 'quinte', 'sixte', 'septième'][n];
      if (n === 4 || n === 5) return `${nm[0].toUpperCase()}${nm.slice(1)} ${semis === ref ? 'juste' : semis > ref ? 'augmentée' : 'diminuée'}`;
      return `${nm[0].toUpperCase()}${nm.slice(1)} ${semis === ref ? 'majeure' : semis === ref - 1 ? 'mineure' : semis > ref ? 'augmentée' : 'diminuée'}`;
    }
    const Q_ALL_NAT_INT = ['Seconde mineure', 'Seconde majeure', 'Tierce mineure', 'Tierce majeure', 'Quarte juste', 'Quarte augmentée', 'Quinte diminuée', 'Quinte juste', 'Sixte mineure', 'Sixte majeure', 'Septième mineure', 'Septième majeure'];

    function genEar(tier) {
      if (tier === 'easy') {
        const note = Q_NAT[qRand(0, 6)], name = Q_SOL[note];
        const q = quizMakeMcq('Écoute la note jouée : quelle est-elle ?', name, quizShuffle(Object.values(Q_SOL).filter(x => x !== name)).slice(0, 3), `C’était ${name}.`, tier);
        q.play = () => playNoteName(note + '4', 'piano', 1.4); return q;
      }
      if (tier === 'medium') {
        const m = qRand(60, 71), name = Q_CHROM[m % 12];
        const q = quizMakeMcq('Écoute la note jouée (dièses possibles) : quelle est-elle ?', name, quizShuffle(Q_CHROM.filter(x => x !== name)).slice(0, 3), `C’était ${name}.`, tier);
        q.play = () => playNoteName(midiName(m), 'piano', 1.4); return q;
      }
      const root = qRand(57, 66), s = [2, 3, 4, 5, 7, 9, 12][qRand(0, 6)], name = Q_INTERVALS[s];
      const q = quizMakeMcq('Écoute les deux notes (montantes) : quel est l’intervalle ?', name, quizShuffle(['Seconde majeure', 'Tierce mineure', 'Tierce majeure', 'Quarte juste', 'Quinte juste', 'Sixte majeure', 'Octave'].filter(x => x !== name)).slice(0, 3), `${name} = ${s} demi-tons.`, tier);
      q.play = () => { playNoteName(midiName(root), 'piano', 1, 0); playNoteName(midiName(root + s), 'piano', 1.2, 1.0); }; return q;
    }
    const quizMaqName = m => m.name.replace(/^Maqâm\s+/, '').replace(/\s*\(.*\)\s*$/, '');
    function genMaqEar(tier) {
      const m = MAQAMAT_DATA[qRand(0, MAQAMAT_DATA.length - 1)], name = quizMaqName(m);
      const others = quizShuffle(MAQAMAT_DATA.filter(x => x.id !== m.id)).slice(0, tier === 'easy' ? 2 : 3).map(quizMaqName);
      const q = quizMakeMcq(tier === 'hard' ? 'Écoute les premières notes : quel maqâm est-ce ?' : 'Écoute la gamme : quel maqâm est-ce ?', name, others, `C’était le maqâm ${name}. ${m.mood || ''}`.trim(), tier);
      q.play = () => { stopMaqamTimers(); playNotesSeq(tier === 'hard' ? m.notes.slice(0, 5) : m.notes, m.quarterNotes || [], 330, 0, ''); };
      return q;
    }
    function genCalc(tier) {
      const pick = a => a[qRand(0, a.length - 1)];
      if (tier === 'easy') {
        if (Math.random() < 0.5) {
          const bpm = pick([40, 50, 60, 75, 80, 100, 120, 125, 150, 200]), ms = 60000 / bpm;
          return quizMakeMcq(`À ${bpm} BPM, combien dure un temps ?`, `${ms} ms`, [`${ms * 2} ms`, `${Math.round(ms / 2)} ms`, `${ms + 100} ms`], `60 000 ÷ ${bpm} = ${ms} ms.`, tier);
        }
        const sig = pick([[2, 4], [3, 4], [4, 4], [5, 4], [6, 8], [9, 8], [12, 8]]), c = sig[1] === 4 ? sig[0] * 2 : sig[0];
        return quizMakeMcq(`Combien de croches tiennent dans une mesure à ${sig[0]}/${sig[1]} ?`, `${c}`, [`${c + 2}`, `${c - 1}`, `${c * 2}`], sig[1] === 4 ? 'Une noire = 2 croches.' : 'Au numérateur on compte en croches.', tier);
      }
      if (tier === 'medium') {
        if (Math.random() < 0.6) {
          let r, t; do { r = pick(Q_NAT); t = pick(Q_NAT); } while (r === t);
          const ans = naturalInterval(r, t);
          return quizMakeMcq(`Quel est l’intervalle ascendant de ${Q_SOL[r]} à ${Q_SOL[t]} ?`, ans, quizShuffle(Q_ALL_NAT_INT.filter(x => x !== ans)).slice(0, 3), `${Q_SOL[r]} → ${Q_SOL[t]} = ${ans.toLowerCase()}.`, tier);
        }
        const rel = [['Do', 'La'], ['Sol', 'Mi'], ['Ré', 'Si'], ['La', 'Fa♯'], ['Mi', 'Do♯'], ['Fa', 'Ré'], ['Si♭', 'Sol'], ['Mi♭', 'Do'], ['La♭', 'Fa']], p = pick(rel);
        return quizMakeMcq(`Quel est le relatif mineur de ${p[0]} majeur ?`, `${p[1]} mineur`, quizShuffle(rel.filter(x => x[1] !== p[1])).slice(0, 3).map(x => `${x[1]} mineur`), 'Le relatif mineur est une tierce mineure sous la tonique.', tier);
      }
      const r = Math.random();
      if (r < 0.4) {
        const keys = [['Sol', 1, 'dièse'], ['Ré', 2, 'dièses'], ['La', 3, 'dièses'], ['Mi', 4, 'dièses'], ['Si', 5, 'dièses'], ['Fa', 1, 'bémol'], ['Si♭', 2, 'bémols'], ['Mi♭', 3, 'bémols'], ['La♭', 4, 'bémols'], ['Ré♭', 5, 'bémols']], k = pick(keys);
        const wr = []; [1, 2, 3, 4, 5, 6].filter(n => n !== k[1]).forEach(n => wr.push(`${n} ${n > 1 ? k[2].replace(/s$/, '') + 's' : k[2].replace(/s$/, '')}`));
        return quizMakeMcq(`Combien d’altérations compte l’armure de ${k[0]} majeur ?`, `${k[1]} ${k[2]}`, quizShuffle(wr).slice(0, 3), `${k[0]} majeur : ${k[1]} ${k[2]}.`, tier);
      }
      if (r < 0.7) {
        const f = pick([[110, 'La2'], [220, 'La3'], [880, 'La5'], [1760, 'La6']]);
        return quizMakeMcq(`Sachant que La4 = 440 Hz, quelle est la fréquence du ${f[1]} ?`, `${f[0]} Hz`, quizShuffle([55, 110, 220, 880, 1760, 3520].filter(x => x !== f[0])).slice(0, 3).map(x => `${x} Hz`), 'Chaque octave double (ou divise par 2) la fréquence.', tier);
      }
      const c = pick([['une quinte juste tempérée', 700], ['une tierce majeure tempérée', 400], ['une quarte juste tempérée', 500], ['un triton', 600], ['une sixte majeure tempérée', 900], ['une tierce mineure tempérée', 300]]);
      return quizMakeMcq(`Combien de cents contient ${c[0]} ?`, `${c[1]} cents`, quizShuffle([100, 200, 300, 400, 500, 600, 700, 900, 1200].filter(x => x !== c[1])).slice(0, 3).map(x => `${x} cents`), `Un demi-ton = 100 cents : ${c[1] / 100} demi-tons = ${c[1]} cents.`, tier);
    }
    function genVfInterval(tier) {
      const r = Q_NAT[qRand(0, 6)]; let t; do { t = Q_NAT[qRand(0, 6)]; } while (t === r);
      const real = naturalInterval(r, t), truth = Math.random() < 0.5;
      const claim = truth ? real : quizShuffle(Q_ALL_NAT_INT.filter(x => x !== real))[0];
      return { tf:true, tier, q:{ fr:`L’intervalle ascendant de ${Q_SOL[r]} à ${Q_SOL[t]} est une « ${claim.toLowerCase()} ».` }, a:truth ? 0 : 1, why:`${Q_SOL[r]} → ${Q_SOL[t]} est une ${real.toLowerCase()}.` };
    }
    function quizStaticPool(tier) {
      const out = []; QUIZ_THEMES.forEach(th => (th.levels[tier] || []).forEach(raw => out.push(quizNormalize(raw, tier)))); return out;
    }
    function genVf(tier, n) {
      const pool = quizShuffle(quizStaticPool(tier).filter(q => q.tf)).slice(0, Math.ceil(n / 2));
      const out = pool.slice(); while (out.length < n) out.push(genVfInterval(tier));
      return quizShuffle(out);
    }

    function quizBuildQuestions(group, tier) {
      const theme = QUIZ_THEMES.find(x => x.id === group);
      if (theme) return quizShuffle((theme.levels[tier] || []).map(raw => quizNormalize(raw, tier)));
      if (group === 'sp-mix') {
        const all = []; QUIZ_TIER_ORDER.forEach(tr => all.push(...quizStaticPool(tr)));
        const qs = quizShuffle(all).slice(0, 8); qs.push(genCalc('medium'), genEar('medium'));
        return quizShuffle(qs);
      }
      if (group.startsWith('sp-daily')) return window.dzDailyQuestions ? window.dzDailyQuestions() : [];
      const sp = QUIZ_SPECIALS.find(x => x.id === group);
      if (!sp) return [];
      if (sp.gen === 'vf') return genVf(tier, 10);
      const g = { ear:genEar, maqear:genMaqEar, calc:genCalc }[sp.gen];
      return Array.from({ length:10 }, () => g(tier));
    }

    // ---- Déroulement d'un niveau ----
    function stopQuizTimer() { clearInterval(quizTimer); quizTimer = null; }
    function quizLeave() { stopQuizTimer(); if (quizView === 'play') quizView = 'hub'; }
    function startQuizTimer() {
      stopQuizTimer();
      const q = quizRun.qs[quizRun.idx];
      quizTimeMax = QUIZ_TIERS[q.tier].time + (q.play ? 5 : 0); quizTimeLeft = quizTimeMax;
      const upd = () => {
        const txt = document.getElementById('quiz-timer-txt'), bar = document.getElementById('quiz-timer-bar');
        if (txt) txt.textContent = `${quizTimeLeft}s`;
        if (bar) bar.style.width = `${(quizTimeLeft / quizTimeMax) * 100}%`;
      };
      upd();
      quizTimer = setInterval(() => { quizTimeLeft--; upd(); if (quizTimeLeft <= 0) quizResolve(-1); }, 1000);
    }
    function quizStartLevel(group, tier) {
      if (QUIZ_TIER_ORDER.includes(tier) && !levelUnlocked(group, tier)) { showToast(qt('lockedTip')); return; }
      const qs = quizBuildQuestions(group, tier);
      if (!qs.length) return;
      quizRun = { group, tier, key:levelKey(group, tier), qs, idx:0, correct:0, xp:0, log:[] };
      quizView = 'play'; quizBeginQuestion();
    }
    function quizOpenTheme(id) {
      const tier = QUIZ_TIER_ORDER.find(tr => levelUnlocked(id, tr) && !levelPassed(levelKey(id, tr))) || 'easy';
      quizStartLevel(id, tier);
    }
    function quizBeginQuestion() {
      quizAnswered = false; quizSelectedOpt = -1;
      startQuizTimer(); renderQuiz();
      const q = quizRun.qs[quizRun.idx]; if (q.play) setTimeout(() => { if (quizView === 'play' && !quizAnswered) q.play(); }, 350);
    }
    function quizResolve(i) {
      if (quizAnswered) return;
      stopQuizTimer(); quizAnswered = true; quizSelectedOpt = i;
      const q = quizRun.qs[quizRun.idx], good = i === q.a;
      if (good) { quizRun.correct++; quizRun.xp += QUIZ_TIERS[q.tier].xp; }
      renderQuiz();
    }
    function answerQuiz(i) { quizResolve(i); }
    function nextQuizQuestion() {
      if (quizRun.idx < quizRun.qs.length - 1) { quizRun.idx++; quizBeginQuestion(); return; }
      quizFinishRun();
    }
    function quizFinishRun() {
      stopQuizTimer();
      const r = quizRun, prev = qpGet(r.key), prevX = prev ? prev.x : 0;
      const gain = Math.max(0, r.xp - prevX);
      if (!userState.quizProgress) userState.quizProgress = {};
      userState.quizProgress[r.key] = { s:Math.max(prev ? prev.s : 0, r.correct), x:Math.max(prevX, r.xp), n:r.qs.length };
      if (gain > 0) userState.xp += gain;
      r.gain = gain; r.prevX = prevX; r.passed = r.correct / r.qs.length >= QUIZ_PASS_RATIO;
      if (window.markActiveDay) markActiveDay();
      quizView = 'result'; updateDashboardStats();
      if (gain > 0) showToast(`+${gain} XP !`);
      renderQuiz();
    }
    function quizBackToHub() { stopQuizTimer(); quizView = 'hub'; renderQuiz(); }
    function quizReplay() { quizStartLevel(quizRun.group, quizRun.tier); }
    function quizNextLevel() {
      const i = QUIZ_TIER_ORDER.indexOf(quizRun.tier);
      if (i >= 0 && i < 2) quizStartLevel(quizRun.group, QUIZ_TIER_ORDER[i + 1]); else quizBackToHub();
    }
    function quizReplayAudio() { const q = quizRun && quizRun.qs[quizRun.idx]; if (q && q.play) q.play(); }

    // ---- Affichage ----
    const starHtml = n => [1, 2, 3].map(i => `<i class="fa-solid fa-star ${i <= n ? 'text-amber-400' : 'text-slate-300 dark:text-slate-700'} text-[10px]"></i>`).join('');
    function quizTierBtn(group, tier) {
      const T = QUIZ_TIERS[tier], key = levelKey(group, tier), p = qpGet(key), open = levelUnlocked(group, tier);
      return `<button ${open ? '' : 'disabled'} onclick="quizStartLevel('${group}','${tier}')" title="${open ? '' : escHtml(qt('lockedTip'))}"
        class="flex-1 min-w-[88px] p-2.5 rounded-xl border text-center transition ${open ? T.badge + ' hover:scale-[1.03]' : 'bg-slate-100 dark:bg-slate-800 border-transparent text-slate-400 cursor-not-allowed'}">
        <div class="text-xs font-extrabold">${open ? '' : '<i class="fa-solid fa-lock me-1"></i>'}${qt(tier)}</div>
        <div class="text-[10px] font-bold opacity-80">${T.xp} ${qt('perQ')}</div>
        <div class="mt-1 flex items-center justify-center gap-0.5">${starHtml(starsFor(p))}</div>
        ${p ? `<div class="text-[10px] mt-0.5 font-bold">${p.s}/${p.n}</div>` : ''}
      </button>`;
    }
    function renderQuizHub() {
      const groups = QUIZ_THEMES.map(x => x.id).concat(QUIZ_SPECIALS.map(x => x.id));
      let passed = 0, stars = 0, total = groups.length * 3 + 1;
      groups.forEach(g => QUIZ_TIER_ORDER.forEach(tr => { const p = qpGet(levelKey(g, tr)); if (levelPassed(levelKey(g, tr))) passed++; stars += starsFor(p); }));
      const mixP = qpGet('sp-mix_mixed'); if (levelPassed('sp-mix_mixed')) passed++; stars += starsFor(mixP);
      const nextLocked = ACADEMY_COURSES.filter(c => c.unlockXp > userState.xp).sort((a, b) => a.unlockXp - b.unlockXp)[0];
      const goal = nextLocked ? `${qt('goal')} : <strong>${escHtml(nextLocked.title[currentLang] || nextLocked.title.fr)}</strong> — ${qt('missing')} <strong>${nextLocked.unlockXp - userState.xp} XP</strong>` : qt('allOpen');
      const card = (o, isTheme) => `
        <div class="rgb-border-card p-5 rounded-3xl bg-white dark:bg-slate-900 space-y-3">
          <div class="flex items-start gap-3">
            <span class="w-11 h-11 shrink-0 rounded-2xl bg-${o.color}-500/15 border border-${o.color}-500/30 flex items-center justify-center text-${o.color}-500 text-lg"><i class="fa-solid ${o.icon}"></i></span>
            <div><h3 class="font-display font-extrabold text-sm">${escHtml(qTitle(o))}</h3><p class="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5">${escHtml(o.desc.fr)}</p></div>
          </div>
          <div class="flex gap-2 flex-wrap">${QUIZ_TIER_ORDER.map(tr => quizTierBtn(o.id, tr)).join('')}</div>
        </div>`;
      return `
        <div class="space-y-6">
          <div class="text-center space-y-2">
            <span class="px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-500 text-xs font-extrabold">${qt('stats')} : ${passed} / ${total} · ${qt('stars')} : ${stars} · ${userState.xp} ${qt('xp')}</span>
            <h2 class="font-display text-3xl font-extrabold rgb-text">${qt('title')}</h2>
            <p class="text-sm text-slate-500 max-w-2xl mx-auto">${qt('sub')}</p>
            <p class="text-xs text-slate-500 dark:text-slate-300">${goal}</p>
            ${currentLang !== 'fr' ? `<p class="text-[11px] text-slate-400">${qt('frOnly')}</p>` : ''}
          </div>
          <div class="rgb-border-card p-5 rounded-3xl bg-gradient-to-br from-violet-500/10 to-pink-500/10 dark:from-violet-500/10 dark:to-pink-500/10 flex flex-wrap items-center justify-between gap-3">
            <div><h3 class="font-display font-extrabold">${qt('mixTitle')}</h3><p class="text-xs text-slate-500 dark:text-slate-400 max-w-xl">${qt('mixDesc')}</p>${mixP ? `<div class="mt-1 flex items-center gap-1 text-[11px] font-bold">${starHtml(starsFor(mixP))} <span class="ms-1">${qt('record')} : ${mixP.s}/${mixP.n} · ${mixP.x} XP</span></div>` : ''}</div>
            <button onclick="quizStartLevel('sp-mix','mixed')" class="rgb-glow-btn px-5 py-2.5 rounded-xl text-slate-950 text-xs font-extrabold">${qt('mixTitle')} →</button>
          </div>
          <div><h3 class="font-display font-extrabold mb-3">${qt('themes')}</h3><div class="grid md:grid-cols-2 xl:grid-cols-3 gap-4">${QUIZ_THEMES.map(o => card(o, true)).join('')}</div></div>
          <div><h3 class="font-display font-extrabold mb-3">${qt('specials')}</h3><div class="grid md:grid-cols-2 gap-4">${QUIZ_SPECIALS.map(o => card(o, false)).join('')}</div></div>
        </div>`;
    }
    function quizHeadTitle(r) {
      const o = QUIZ_THEMES.find(x => x.id === r.group) || QUIZ_SPECIALS.find(x => x.id === r.group);
      if (r.group.startsWith('sp-daily')) return ({ fr:'Défi du jour', en:'Daily challenge', ar:'تحدي اليوم' })[currentLang] || 'Défi du jour';
      return o ? qTitle(o) : qt('mixTitle');
    }
    function renderQuizPlay() {
      const r = quizRun, q = r.qs[r.idx], T = QUIZ_TIERS[q.tier];
      const opts = q.tf ? [qt('yes'), qt('no')] : q.o;
      const lastQ = r.idx === r.qs.length - 1;
      const verdict = quizAnswered ? (quizSelectedOpt === q.a ? `<span class="text-emerald-500 font-extrabold">✓ ${qt('ok')} +${T.xp} XP</span>` : `<span class="text-rose-500 font-extrabold">✗ ${quizSelectedOpt === -1 ? qt('time') : qt('ko')}</span> <span class="text-slate-500">${qt('goodAns')} : <strong>${escHtml(opts[q.a])}</strong></span>`) : '';
      return `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <span class="px-3 py-1 rounded-full border ${T.badge}">${escHtml(quizHeadTitle(r))} · ${qt(r.tier)} · ${r.idx + 1}/${r.qs.length}</span>
            <span class="flex items-center gap-2"><span class="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500">${qt('thisRun')} : ${r.xp}</span><span class="px-3 py-1 rounded-full bg-amber-500/15 text-amber-500">⏱ <span id="quiz-timer-txt">${quizTimeLeft}s</span></span></span>
          </div>
          <div class="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden" dir="ltr"><div id="quiz-timer-bar" class="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-pink-500 transition-all duration-300" style="width:${(quizTimeLeft / quizTimeMax) * 100}%"></div></div>
          <h3 class="font-display text-xl font-extrabold">${escHtml(q.q[currentLang] || q.q.fr)}</h3>
          ${q.play ? `<button onclick="quizReplayAudio()" class="px-4 py-2 rounded-xl bg-pink-500 hover:bg-pink-400 text-slate-950 text-xs font-extrabold">${qt('again')}</button>` : ''}
          <div class="grid ${q.tf ? 'grid-cols-2' : 'sm:grid-cols-2'} gap-3">
            ${opts.map((opt, i) => {
              let cls = 'bg-slate-100 dark:bg-slate-800 hover:border-cyan-500 border-transparent';
              if (quizAnswered) cls = i === q.a ? 'bg-emerald-500 text-slate-950 border-emerald-400' : i === quizSelectedOpt ? 'bg-rose-500 text-white border-rose-400' : 'bg-slate-100 dark:bg-slate-800 opacity-50 border-transparent';
              return `<button onclick="answerQuiz(${i})" ${quizAnswered ? 'disabled' : ''} class="p-4 rounded-2xl border-2 text-start text-sm font-bold transition ${cls}">${escHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${quizAnswered ? `
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
              <div>${verdict}</div>${q.why ? `<p class="text-slate-600 dark:text-slate-300 leading-relaxed">${escHtml(q.why)}</p>` : ''}
            </div>
            <div class="flex justify-end"><button onclick="nextQuizQuestion()" class="rgb-glow-btn px-5 py-2.5 rounded-xl text-slate-950 text-xs font-extrabold">${lastQ ? qt('finish') : qt('nextQ')}</button></div>` : ''}
          <div><button onclick="quizBackToHub()" class="text-[11px] text-slate-400 hover:text-slate-600">${qt('back')}</button></div>
        </div>`;
    }
    function renderQuizResult() {
      const r = quizRun, p = qpGet(r.key), hasNext = QUIZ_TIER_ORDER.indexOf(r.tier) >= 0 && QUIZ_TIER_ORDER.indexOf(r.tier) < 2;
      return `
        <div class="text-center space-y-4 py-6">
          <div class="flex items-center justify-center gap-1 text-2xl">${[1, 2, 3].map(i => `<i class="fa-solid fa-star ${i <= starsFor({ s:r.correct, n:r.qs.length }) ? 'text-amber-400' : 'text-slate-300 dark:text-slate-700'}"></i>`).join('')}</div>
          <h2 class="font-display text-3xl font-extrabold">${qt('score')} : <span class="rgb-text">${r.correct} / ${r.qs.length}</span></h2>
          <p class="text-sm ${r.passed ? 'text-emerald-500' : 'text-amber-500'} font-bold">${r.passed ? qt('passed') : qt('failed')}</p>
          <p class="text-sm text-slate-500">${r.gain > 0 ? `<strong class="text-emerald-500">+${r.gain} ${qt('gain')}</strong>` : qt('noGain')} · ${qt('record')} : ${p ? p.x : 0} XP · ${userState.xp} ${qt('xp')}</p>
          <div class="flex flex-wrap justify-center gap-3 pt-2">
            <button onclick="quizReplay()" class="px-5 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-xs font-extrabold">${qt('retry')}</button>
            ${hasNext && r.passed ? `<button onclick="quizNextLevel()" class="rgb-glow-btn px-5 py-3 rounded-2xl text-slate-950 text-xs font-extrabold">${qt('next')}</button>` : ''}
            <button onclick="quizBackToHub()" class="px-5 py-3 rounded-2xl bg-cyan-500 text-slate-950 text-xs font-extrabold">${qt('back')}</button>
          </div>
        </div>`;
    }
    function renderQuiz() {
      const box = document.getElementById('quiz-box');
      if (!box) return;
      if (quizView === 'play' && quizRun) box.innerHTML = renderQuizPlay();
      else if (quizView === 'result' && quizRun) box.innerHTML = renderQuizResult();
      else { quizView = 'hub'; box.innerHTML = renderQuizHub(); }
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
      if (sec !== 'games') quizLeave();
      if (sec !== 'arcade' && window.arcadeLeave) arcadeLeave();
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
      if (sec === 'arcade' && window.renderArcade) renderArcade();
      if (sec === 'home' && window.renderHomeWidgets) renderHomeWidgets();
      if (sec === 'shop' && window.DZP) DZP.renderShop();
      if (sec === 'formations' && window.DZP) DZP.renderForm();
      if (sec === 'admin' && window.DZP) DZP.renderAdmin();
      if (sec === 'community') renderCommunity();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setAppLanguage(lang) {
      currentLang = I18N[lang] ? lang : 'fr'; window.currentLang = currentLang; lsSet('dz_music_lang', currentLang);
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.dataset.language = currentLang;
      document.body?.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
      document.title = currentLang === 'ar' ? 'دي زد ميوزيك | تعلّم واعزف وشارك' : currentLang === 'en' ? 'DZ Music | Learn, Play & Share' : 'DZ Music | Apprenez, jouez et partagez';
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
      if (currentSection === 'arcade' && window.renderArcade) renderArcade();
      if (window.renderHomeWidgets) renderHomeWidgets();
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


/* ================= progress ================= */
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
    { id:'maqam', icon:'fa-mosque', color:'rose', title:{ fr:'Patrimoine algérien', en:'Algerian heritage', ar:'التراث الجزائري' }, desc:{ fr:'Maqâmât, chaâbi, andalou, gnawa, chaoui et kabyle.', en:'Maqamat, chaabi, Andalusian, gnawa, chaoui and Kabyle.', ar:'المقامات والشعبي والأندلسي والڨناوة والشاوي والقبائلي.' },
      courses:['iqaat-arabes-algeriens','chaabi-mandole','musique-andalouse-dz','gnawa-diwan-dz','staifi-chaoui-regional','musique-kabyle-rai'] },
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


/* ===== v7 : bandeau défilant dynamique (chiffres réels, 3 langues) + installation de l'application ===== */
(function () {
  const TK = {
    fr:['PIANO VIRTUEL 2 OCTAVES + QUARTS DE TON', 'GUITARE ACOUSTIQUE : 72 ACCORDS INTERACTIFS', 'PORTÉE UNIVERSELLE : 100 SYMBOLES & EXPORT N&B', 'ACADÉMIE : {c} COURS (BASES, AVANCÉS, PRO)', 'QUIZ : 40 NIVEAUX (10 / 20 / 30 XP)', 'ARCADE : {g} JEUX MUSICAUX', 'MÉTRONOME : MAQSUM, BALADI, SAÏDI'],
    en:['2-OCTAVE VIRTUAL PIANO + QUARTER TONES', 'ACOUSTIC GUITAR: 72 INTERACTIVE CHORDS', 'UNIVERSAL STAFF: 100 SYMBOLS & B/W EXPORT', 'ACADEMY: {c} COURSES (BASIC, ADVANCED, PRO)', 'QUIZ: 40 LEVELS (10 / 20 / 30 XP)', 'ARCADE: {g} MUSIC GAMES', 'METRONOME: MAQSUM, BALADI, SAIDI'],
    ar:['بيانو افتراضي بأوكتافين وأرباع النغمة', 'غيتار أكوستيك: 72 أكورداً تفاعلياً', 'مدرج موسيقي: 100 رمز وتصدير أبيض وأسود', 'الأكاديمية: {c} درساً (أساسي، متقدم، احترافي)', 'مسابقة: 40 مستوى (10 / 20 / 30 XP)', 'الأركيد: {g} ألعاب موسيقية', 'ميترونوم: مقسوم، بلدي، صعيدي']
  };
  const DOT = ['emerald', 'cyan', 'violet', 'pink', 'amber', 'emerald', 'cyan'];
  window.dzRenderTicker = function () {
    const track = document.querySelector('.dz-ticker .marquee-track'); if (!track || typeof ACADEMY_COURSES === 'undefined') return;
    const games = (window.ARCADE_GAME_COUNT || 8), items = (TK[currentLang] || TK.fr).map((t, i) => `<span class="flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-${DOT[i]}-400"></span> ${t.replace('{c}', ACADEMY_COURSES.length).replace('{g}', games)}</span>`).join('');
    track.innerHTML = items + items;
  };
  const _rw = window.renderHomeWidgets; window.renderHomeWidgets = function () { _rw && _rw(); try { dzRenderTicker(); } catch (e) { /* ignore */ } };
  let deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = document.getElementById('install-btn'); if (b) { b.classList.remove('hidden'); b.classList.add('flex'); const l = document.getElementById('install-label'); if (l) l.textContent = ({ fr:'Installer', en:'Install', ar:'تثبيت' })[currentLang] || 'Installer'; } });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('install-btn'); if (b) b.classList.add('hidden'); deferred = null; });
  window.dzInstallApp = async function () { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) { /* ignore */ } deferred = null; const b = document.getElementById('install-btn'); if (b) b.classList.add('hidden'); };
  try { dzRenderTicker(); } catch (e) { /* ignore */ }
})();


/* ================= arcade ================= */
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
  window.ARCADE_GAME_COUNT = GAMES.length;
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
    for (let k = 0; k < 4; k++) later(() => { playFreq(k === 0 ? 1500 : 1000, 'click', 0.05); const cEl = document.getElementById('rh-count'); if (cEl) cEl.textContent = 4 - k; }, Math.max(0, now0 + 500 + k * beat - performance.now()));
    for (let k = 0; k < len; k++) later(() => playFreq(k % 4 === 0 ? 1200 : 800, 'click', 0.04), Math.max(0, songStart + k * beat - performance.now()));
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


/* ================= boutiques, marché, formations, admin ================= */
(function () {
/* =====================================================================
   DZ Music — Boutiques, Marché, Formations et Administration (v8)
   Données : Firestore (via window.dzFS). Sans Firebase, un mode démo local (localStorage) permet de tout tester.
   Paiements : manuels (CCP / BaridiMob / Edahabia) puis validation par l'administrateur.
   ===================================================================== */
const DZP = window.DZP = {};
const PCFG = { adsClient:'', adsSlot:'', adminWhatsApp:'' };   // renseigner après approbation AdSense (voir README)
const PDEF = { storeYear:4000, marketPremium:1000, commissionPct:20, freeListings:3, payInfo:'' };
let PRICES = Object.assign({}, PDEF);
const DAY = 864e5, pNow = () => Date.now();
const $p = id => document.getElementById(id);
const pEsc = s => escHtml(String(s == null ? '' : s));
const pLang = () => window.currentLang || 'fr';

// ---- Textes (FR / EN / AR) ----
const PT = {};
function K(k, fr, en, ar) { PT[k] = { fr, en, ar }; }
const x = k => { const e = PT[k]; return e ? (e[pLang()] || e.fr) : k; };
K('navShop', 'Boutiques & Marché', 'Shops & Market', 'المتاجر والسوق'); K('navForm', 'Formations', 'Courses', 'الدورات'); K('navAdmin', 'Admin', 'Admin', 'الإدارة');
K('stores', 'Boutiques', 'Shops', 'المتاجر'); K('market', 'Marché', 'Market', 'السوق'); K('search', 'Rechercher…', 'Search…', 'بحث…'); K('all', 'Toutes', 'All', 'الكل');
K('openStore', 'Ouvrir ma boutique', 'Open my shop', 'افتح متجري'); K('myStore', 'Ma boutique', 'My shop', 'متجري'); K('postAd', 'Publier une annonce', 'Post an ad', 'انشر إعلاناً'); K('myAds', 'Mes annonces', 'My ads', 'إعلاناتي');
K('loginFirst', 'Connecte-toi d’abord.', 'Please sign in first.', 'سجّل الدخول أولاً.'); K('saved', 'Enregistré ✓', 'Saved ✓', 'تم الحفظ ✓'); K('error', 'Erreur, réessaie.', 'Error, try again.', 'حدث خطأ، أعد المحاولة.');
K('name', 'Nom', 'Name', 'الاسم'); K('city', 'Ville / wilaya', 'City / province', 'المدينة / الولاية'); K('address', 'Adresse', 'Address', 'العنوان'); K('phone', 'Téléphone', 'Phone', 'الهاتف'); K('whatsapp', 'WhatsApp (facultatif)', 'WhatsApp (optional)', 'واتساب (اختياري)');
K('hours', 'Horaires', 'Opening hours', 'ساعات العمل'); K('about', 'Présentation', 'About', 'تعريف'); K('category', 'Catégorie', 'Category', 'الفئة'); K('price', 'Prix (DA)', 'Price (DA)', 'السعر (دج)'); K('title', 'Titre', 'Title', 'العنوان'); K('desc', 'Description', 'Description', 'الوصف');
K('logo', 'Logo', 'Logo', 'الشعار'); K('cover', 'Image de couverture', 'Cover image', 'صورة الغلاف'); K('photos', 'Photos (4 max)', 'Photos (max 4)', 'صور (4 كحد أقصى)'); K('video', 'Lien vidéo (YouTube, Vimeo…)', 'Video link (YouTube, Vimeo…)', 'رابط فيديو (يوتيوب، فيميو…)');
K('save', 'Enregistrer', 'Save', 'حفظ'); K('send', 'Envoyer', 'Send', 'إرسال'); K('cancel', 'Annuler', 'Cancel', 'إلغاء'); K('delete', 'Supprimer', 'Delete', 'حذف'); K('edit', 'Modifier', 'Edit', 'تعديل'); K('back', '← Retour', '← Back', '→ رجوع'); K('close', 'Fermer', 'Close', 'إغلاق');
K('call', 'Appeler', 'Call', 'اتصال'); K('wa', 'WhatsApp', 'WhatsApp', 'واتساب'); K('share', 'Copier le lien', 'Copy link', 'نسخ الرابط'); K('copied', 'Lien copié', 'Link copied', 'تم نسخ الرابط'); K('report', 'Signaler', 'Report', 'إبلاغ'); K('reported', 'Merci, signalement envoyé.', 'Thanks, report sent.', 'شكراً، تم إرسال البلاغ.');
K('noItems', 'Rien à afficher pour le moment.', 'Nothing to show yet.', 'لا يوجد شيء للعرض حالياً.'); K('loading', 'Chargement…', 'Loading…', 'جارٍ التحميل…'); K('demo', 'Mode démo : les données restent dans ce navigateur (Firebase indisponible).', 'Demo mode: data stays in this browser (Firebase unavailable).', 'وضع تجريبي: البيانات تبقى في هذا المتصفح (Firebase غير متاح).');
K('pending', 'En attente de validation', 'Pending review', 'في انتظار المراجعة'); K('approved', 'Validé', 'Approved', 'مقبول'); K('rejected', 'Refusé', 'Rejected', 'مرفوض'); K('expired', 'Expiré', 'Expired', 'منتهي'); K('awaitPay', 'Paiement à envoyer', 'Payment to send', 'الدفع مطلوب');
K('payTitle', 'Paiement', 'Payment', 'الدفع'); K('payHow', 'Effectue le virement puis indique la référence de l’opération. L’administrateur valide sous peu et active ton accès.', 'Make the transfer, then enter the transaction reference. The administrator will confirm and activate your access.', 'قم بالتحويل ثم أدخل مرجع العملية. سيؤكد المسؤول الدفع ويفعّل حسابك.');
K('payNoInfo', 'Les coordonnées de paiement seront communiquées par l’administrateur (WhatsApp).', 'Payment details will be provided by the administrator (WhatsApp).', 'سيزودك المسؤول بمعلومات الدفع (واتساب).'); K('payRef', 'Référence de l’opération', 'Transaction reference', 'مرجع العملية'); K('payProof', 'Reçu (photo, facultatif)', 'Receipt (photo, optional)', 'الوصل (صورة، اختياري)');
K('paySent', 'Paiement envoyé. Il sera vérifié par l’administrateur.', 'Payment sent. The administrator will verify it.', 'تم إرسال الدفع وسيتحقق منه المسؤول.'); K('amount', 'Montant', 'Amount', 'المبلغ'); K('autoSoon', 'Paiement en ligne automatique (Edahabia / CIB) : bientôt.', 'Automatic online payment (Edahabia / CIB): coming soon.', 'الدفع الإلكتروني التلقائي (الذهبية / CIB): قريباً.');
K('storeIntro', 'Une vitrine pour ton magasin : logo, couverture, horaires, carte et publications illimitées (photos, vidéos, promos, actualités).', 'A showcase for your shop: logo, cover, hours, and unlimited posts (photos, videos, promos, news).', 'واجهة لمتجرك: شعار وغلاف وساعات عمل ومنشورات غير محدودة (صور وفيديوهات وعروض وأخبار).');
K('storePerYear', 'par an', 'per year', 'في السنة'); K('validUntil', 'Valable jusqu’au', 'Valid until', 'صالح حتى'); K('renew', 'Renouveler', 'Renew', 'تجديد'); K('sendPay', 'Envoyer mon paiement', 'Send my payment', 'إرسال الدفع'); K('newPost', 'Nouvelle publication', 'New post', 'منشور جديد');
K('typeProduct', 'Produit', 'Product', 'منتج'); K('typePromo', 'Promo', 'Promo', 'عرض'); K('typeNews', 'Actualité', 'News', 'خبر'); K('typeVideo', 'Vidéo', 'Video', 'فيديو'); K('publish', 'Publier', 'Publish', 'نشر'); K('storeInactive', 'Ta boutique n’est pas encore active : la publication sera possible après validation du paiement.', 'Your shop is not active yet: posting will be possible once the payment is confirmed.', 'متجرك غير مفعّل بعد: يمكنك النشر بعد تأكيد الدفع.');
K('freeLeft', 'annonces gratuites restantes', 'free ads left', 'إعلانات مجانية متبقية'); K('premium', 'Premium', 'Premium', 'بريميوم'); K('limitReached', 'Tu as utilisé tes annonces gratuites. Passe en Premium pour publier sans limite.', 'You used your free ads. Go Premium to post without limits.', 'استنفدت إعلاناتك المجانية. اشترك في بريميوم للنشر دون حدود.');
K('markSold', 'Marquer vendu', 'Mark as sold', 'تم البيع'); K('sold', 'Vendu', 'Sold', 'مباع'); K('seller', 'Vendeur', 'Seller', 'البائع'); K('contactSeller', 'Contacter le vendeur', 'Contact seller', 'اتصل بالبائع'); K('safety', 'Conseil : rencontre l’acheteur ou le vendeur dans un lieu public, vérifie l’article avant de payer. DZ Music ne gère pas la transaction.', 'Tip: meet in a public place and check the item before paying. DZ Music does not handle the transaction.', 'نصيحة: قابل الطرف الآخر في مكان عام وافحص السلعة قبل الدفع. DZ Music لا تتدخل في المعاملة.');
K('courses', 'Formations', 'Courses', 'الدورات'); K('myCourses', 'Mes formations', 'My courses', 'دوراتي'); K('becomeTeacher', 'Devenir professeur', 'Become a teacher', 'كن أستاذاً'); K('teacherArea', 'Espace professeur', 'Teacher area', 'فضاء الأستاذ'); K('free', 'Gratuit', 'Free', 'مجاني'); K('buy', 'Acheter', 'Buy', 'شراء'); K('preview', 'Aperçu gratuit', 'Free preview', 'معاينة مجانية'); K('lessons', 'Leçons', 'Lessons', 'الدروس'); K('level', 'Niveau', 'Level', 'المستوى');
K('lockedLesson', 'Disponible après achat', 'Available after purchase', 'متاحة بعد الشراء'); K('owned', 'Acquis ✓', 'Owned ✓', 'مُمتلكة ✓'); K('teacher', 'Professeur', 'Teacher', 'الأستاذ'); K('bio', 'Parcours / présentation', 'Background / bio', 'نبذة عن الخبرة'); K('proof', 'Liens ou preuves (chaîne YouTube, diplômes…)', 'Links or proof (YouTube channel, diplomas…)', 'روابط أو إثباتات (قناة، شهادات…)');
K('applySent', 'Candidature envoyée. Elle sera étudiée par l’administrateur.', 'Application sent. The administrator will review it.', 'تم إرسال الطلب وسيدرسه المسؤول.'); K('newCourse', 'Nouvelle formation', 'New course', 'دورة جديدة'); K('addLesson', 'Ajouter une leçon', 'Add a lesson', 'أضف درساً'); K('lessonTitle', 'Titre de la leçon', 'Lesson title', 'عنوان الدرس'); K('videoLink', 'Lien vidéo de la leçon', 'Lesson video link', 'رابط فيديو الدرس');
K('previewLink', 'Lien vidéo d’aperçu (gratuit, facultatif)', 'Preview video link (free, optional)', 'رابط فيديو المعاينة (مجاني، اختياري)'); K('earnings', 'Gains', 'Earnings', 'الأرباح'); K('due', 'À recevoir', 'To receive', 'مستحق'); K('paidOut', 'Déjà versé', 'Paid out', 'تم تحويله'); K('yourShare', 'Ta part', 'Your share', 'حصتك');
K('queue', 'Paiements', 'Payments', 'المدفوعات'); K('adminStores', 'Boutiques', 'Shops', 'المتاجر'); K('adminTeach', 'Professeurs & formations', 'Teachers & courses', 'الأساتذة والدورات'); K('adminReports', 'Signalements', 'Reports', 'البلاغات'); K('adminSales', 'Ventes & versements', 'Sales & payouts', 'المبيعات والتحويلات'); K('adminSettings', 'Paramètres', 'Settings', 'الإعدادات');
K('confirm', 'Confirmer', 'Confirm', 'تأكيد'); K('reject', 'Refuser', 'Reject', 'رفض'); K('approve', 'Valider', 'Approve', 'قبول'); K('remove', 'Retirer', 'Remove', 'إزالة'); K('markPaid', 'Marquer versé', 'Mark paid out', 'تم التحويل'); K('legal', 'Conditions & confidentialité', 'Terms & privacy', 'الشروط والخصوصية');

// ---- Accès aux données : Firestore, ou stockage local en mode démo ----
const DB = {
  mock: !window.dzFS,
  uid() { return window.dzUid || (this.mock ? (localStorage.getItem('dz_mock_uid') || 'demo') : null); },
  name() { return (window.dzUser && window.dzUser.name) || (typeof userState !== 'undefined' && userState.name) || 'Musicien DZ'; },
  _m() { try { return JSON.parse(localStorage.getItem('dz_mock_db') || '{}'); } catch (e) { return {}; } },
  _ms(d) { localStorage.setItem('dz_mock_db', JSON.stringify(d)); },
  _split(path) { const p = path.split('/'); return { coll: p.slice(0, -1).join('/'), id: p[p.length - 1] }; },
  async get(path) {
    if (this.mock) { const { coll, id } = this._split(path), d = this._m(); return d[coll] && d[coll][id] ? Object.assign({ id }, d[coll][id]) : null; }
    const F = window.dzFS, s = await F.getDoc(F.doc(F.db, ...path.split('/'))); return s.exists() ? Object.assign({ id: s.id }, s.data()) : null;
  },
  async list(coll, max = 200) {
    if (this.mock) { const d = this._m(); return Object.entries(d[coll] || {}).map(([id, v]) => Object.assign({ id }, v)).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, max); }
    const F = window.dzFS, s = await F.getDocs(F.query(F.collection(F.db, ...coll.split('/')), F.limit(max))); return s.docs.map(q => Object.assign({ id: q.id }, q.data())).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  },
  async where(coll, field, val, max = 200) {
    if (this.mock) return (await this.list(coll, 1000)).filter(r => r[field] === val).slice(0, max);
    const F = window.dzFS, s = await F.getDocs(F.query(F.collection(F.db, ...coll.split('/')), F.where(field, '==', val), F.limit(max))); return s.docs.map(q => Object.assign({ id: q.id }, q.data())).sort((a, b) => (b.ts || 0) - (a.ts || 0));
  },
  async add(coll, data) {
    data = Object.assign({ ts: pNow() }, data);
    if (this.mock) { const d = this._m(); const id = 'm' + Math.random().toString(36).slice(2, 10); (d[coll] = d[coll] || {})[id] = data; this._ms(d); return id; }
    const F = window.dzFS; return (await F.addDoc(F.collection(F.db, ...coll.split('/')), data)).id;
  },
  async set(path, data, merge) {
    if (this.mock) { const { coll, id } = this._split(path), d = this._m(); d[coll] = d[coll] || {}; d[coll][id] = merge ? Object.assign({}, d[coll][id] || {}, data) : data; this._ms(d); return; }
    const F = window.dzFS; await F.setDoc(F.doc(F.db, ...path.split('/')), data, { merge: !!merge });
  },
  async update(path, patch) {
    if (this.mock) { const { coll, id } = this._split(path), d = this._m(); if (d[coll] && d[coll][id]) { Object.assign(d[coll][id], patch); this._ms(d); } return; }
    const F = window.dzFS; await F.updateDoc(F.doc(F.db, ...path.split('/')), patch);
  },
  async del(path) {
    if (this.mock) { const { coll, id } = this._split(path), d = this._m(); if (d[coll]) { delete d[coll][id]; this._ms(d); } return; }
    const F = window.dzFS; await F.deleteDoc(F.doc(F.db, ...path.split('/')));
  },
  _admin: null,
  async isAdmin() {
    const u = this.uid(); if (!u) return false;
    if (this.mock) return localStorage.getItem('dz_mock_admin') === '1';
    try { return !!(await this.get('admins/' + u)); } catch (e) { return false; }
  }
};
DZP.DB = DB;
async function loadPrices() { try { const c = await DB.get('config/pricing'); if (c) PRICES = Object.assign({}, PDEF, c); } catch (e) { /* valeurs par défaut */ } return PRICES; }

// ---- Utilitaires ----
const fmtDA = n => Number(n || 0).toLocaleString('fr-FR') + ' DA';
const fmtDate = ms => ms ? new Date(ms).toLocaleDateString(pLang() === 'ar' ? 'ar-DZ' : pLang() === 'en' ? 'en-GB' : 'fr-FR') : '—';
const safeImg = u => (typeof u === 'string' && u.startsWith('data:image/')) ? u : '';
const digits = n => String(n || '').replace(/[^\d+]/g, '');
const waLink = n => { let d = String(n || '').replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2); else if (d.startsWith('0')) d = '213' + d.slice(1); return 'https://wa.me/' + d; };
const toast = m => { if (typeof showToast === 'function') showToast(m); };
function slugify(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'boutique'; }
function needLogin() { if (!DB.uid()) { toast(x('loginFirst')); return true; } return false; }
const val = id => { const e = $p(id); return e ? String(e.value || '').trim() : ''; };
const inp = 'w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-emerald-500 outline-none text-sm';
const field = (id, label, type = 'text', v = '', extra = '') => `<label class="block text-xs font-bold text-slate-500 dark:text-slate-300 mb-3">${label}${type === 'textarea' ? `<textarea id="${id}" rows="3" class="${inp} mt-1" ${extra}>${pEsc(v)}</textarea>` : `<input id="${id}" type="${type}" value="${pEsc(v)}" class="${inp} mt-1" ${extra}>`}</label>`;
const selectField = (id, label, opts, cur) => `<label class="block text-xs font-bold text-slate-500 dark:text-slate-300 mb-3">${label}<select id="${id}" class="${inp} mt-1">${opts.map(o => `<option value="${pEsc(o[0])}" ${o[0] === cur ? 'selected' : ''}>${pEsc(o[1])}</option>`).join('')}</select></label>`;
const btn = (cls, label, onclick) => `<button onclick="${onclick}" class="px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${cls}">${label}</button>`;
const BTN = { main: 'rgb-glow-btn text-slate-950', ghost: 'bg-slate-200 dark:bg-slate-800', red: 'bg-rose-500 hover:bg-rose-400 text-white', green: 'bg-emerald-600 hover:bg-emerald-500 text-white', amber: 'bg-amber-500 hover:bg-amber-400 text-slate-950' };
const STATUS_CLS = { pending: 'bg-amber-500/15 text-amber-500', approved: 'bg-emerald-500/15 text-emerald-500', rejected: 'bg-rose-500/15 text-rose-500', expired: 'bg-slate-500/15 text-slate-400', confirmed: 'bg-emerald-500/15 text-emerald-500', active: 'bg-emerald-500/15 text-emerald-500', sold: 'bg-slate-500/15 text-slate-400', removed: 'bg-rose-500/15 text-rose-500' };
const badge = s => `<span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold ${STATUS_CLS[s] || 'bg-slate-500/15'}">${pEsc(PT[s] ? x(s) : s)}</span>`;
const demoBanner = () => DB.mock ? `<div class="mb-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs font-bold text-amber-500">${x('demo')}</div>` : '';
const emptyBox = () => `<div class="p-8 text-center text-sm text-slate-500 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">${x('noItems')}</div>`;

function compress(file, maxW, q) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, maxW / img.width), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; img.onerror = rej; img.src = r.result; };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
async function filesToImages(inputId, max, w, q) {
  const el = $p(inputId); if (!el || !el.files) return [];
  const out = []; for (const f of Array.from(el.files).slice(0, max)) { try { out.push(await compress(f, w, q)); } catch (e) { /* ignore */ } } return out;
}
function embedUrl(u) {
  try {
    const x2 = new URL(u), h = x2.hostname.replace(/^www\./, '');
    if (h === 'youtu.be') return 'https://www.youtube-nocookie.com/embed/' + x2.pathname.slice(1).split('/')[0];
    if (h.endsWith('youtube.com')) { const id = x2.searchParams.get('v') || (x2.pathname.match(/\/(?:embed|shorts)\/([\w-]+)/) || [])[1]; return id ? 'https://www.youtube-nocookie.com/embed/' + id : ''; }
    if (h === 'vimeo.com') { const id = x2.pathname.split('/').filter(Boolean)[0]; return /^\d+$/.test(id) ? 'https://player.vimeo.com/video/' + id : ''; }
    if (h === 'iframe.mediadelivery.net' && x2.protocol === 'https:') return u;
  } catch (e) { /* ignore */ }
  return '';
}
function videoHtml(u) {
  if (!u) return '';
  const e = embedUrl(u);
  if (e) return `<div class="aspect-video rounded-2xl overflow-hidden bg-black"><iframe src="${pEsc(e)}" class="w-full h-full" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  return /^https?:\/\//i.test(u) ? `<a href="${pEsc(u)}" target="_blank" rel="noopener noreferrer" class="text-sm font-bold text-cyan-500 underline">▶ ${pEsc(u.slice(0, 60))}</a>` : '';
}

// ---- Fenêtre modale ----
function proModal(html, wide) {
  proClose();
  const d = document.createElement('div'); d.id = 'pro-modal'; d.className = 'fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 overflow-y-auto';
  d.innerHTML = `<div class="w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 sm:p-6 relative my-4"><button onclick="DZP.close()" class="absolute top-3 end-3 w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold" aria-label="${x('close')}">✕</button>${html}</div>`;
  d.addEventListener('click', e => { if (e.target === d) proClose(); });
  document.body.appendChild(d);
}
function proClose() { const m = $p('pro-modal'); if (m) m.remove(); }
DZP.close = proClose;

// ---- Paiement manuel (virement) puis validation par l'administrateur ----
function payModal(opts) { // { kind, refId, amount, title, meta }
  const info = PRICES.payInfo ? `<pre class="whitespace-pre-wrap text-xs p-3 rounded-xl bg-slate-100 dark:bg-slate-800 font-sans leading-relaxed">${pEsc(PRICES.payInfo)}</pre>` : `<p class="text-xs text-slate-500">${x('payNoInfo')}${PCFG.adminWhatsApp ? ` <a class="text-emerald-500 font-bold" target="_blank" rel="noopener" href="${waLink(PCFG.adminWhatsApp)}">WhatsApp</a>` : ''}</p>`;
  DZP._pay = opts;
  proModal(`<h3 class="font-display text-lg font-extrabold mb-1">${x('payTitle')} — ${pEsc(opts.title)}</h3>
    <p class="text-2xl font-extrabold text-emerald-500 mb-2">${fmtDA(opts.amount)}</p><p class="text-xs text-slate-500 mb-3">${x('payHow')}</p>${info}
    <div class="mt-4">${field('pay-ref', x('payRef'))}<label class="block text-xs font-bold text-slate-500 dark:text-slate-300 mb-3">${x('payProof')}<input id="pay-proof" type="file" accept="image/*" class="${inp} mt-1"></label></div>
    <p class="text-[11px] text-slate-400 mb-3">${x('autoSoon')}</p><div class="flex gap-2 justify-end">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('send'), 'DZP.submitPay()')}</div>`);
}
DZP.submitPay = async function () {
  const o = DZP._pay, ref = val('pay-ref'); if (!o) return;
  if (ref.length < 3) { toast(x('payRef') + ' ?'); return; }
  try {
    const proofArr = await filesToImages('pay-proof', 1, 900, 0.7);
    await DB.add('payments', Object.assign({ uid: DB.uid(), userName: DB.name(), kind: o.kind, refId: o.refId, amount: o.amount, title: o.title, ref, proof: proofArr[0] || '', status: 'pending' }, o.meta || {}));
    proClose(); toast(x('paySent'));
    if (typeof o.done === 'function') o.done();
  } catch (e) { console.error(e); toast(x('error')); }
};

// ---- Publicité automatique (AdSense) : uniquement si configurée, 1 emplacement par page, jamais dans les zones payantes ----
let adsLoaded = false;
function adBlock() {
  if (!PCFG.adsClient || !PCFG.adsSlot) return '';
  return `<div class="my-6 text-center"><div class="text-[10px] text-slate-400 mb-1">Publicité</div><ins class="adsbygoogle" style="display:block" data-ad-client="${pEsc(PCFG.adsClient)}" data-ad-slot="${pEsc(PCFG.adsSlot)}" data-ad-format="auto" data-full-width-responsive="true"></ins></div>`;
}
function activateAds() {
  if (!PCFG.adsClient || !PCFG.adsSlot) return;
  if (!adsLoaded) { adsLoaded = true; const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(PCFG.adsClient); document.head.appendChild(s); }
  try { document.querySelectorAll('ins.adsbygoogle:not([data-done])').forEach(e => { e.setAttribute('data-done', '1'); (window.adsbygoogle = window.adsbygoogle || []).push({}); }); } catch (e) { /* ignore */ }
}
DZP.adBlock = adBlock; DZP.activateAds = activateAds;

// ---- Mentions légales (modèles à faire valider par un juriste) ----
DZP.legal = function () {
  const T = {
    fr: `<h3 class="font-display text-lg font-extrabold mb-3">${x('legal')}</h3><div class="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
      <p><b>Modèle de texte — à faire relire par un juriste avant ouverture au public.</b></p>
      <p><b>Marché :</b> les annonces sont publiées sous la responsabilité de leur auteur. DZ Music n’est pas partie à la vente, ne gère aucun paiement entre particuliers et peut retirer toute annonce signalée ou contraire à la loi. Articles interdits : contrefaçons, produits illégaux, annonces trompeuses.</p>
      <p><b>Boutiques :</b> l’abonnement donne droit à une vitrine pendant la durée payée. Les publications doivent respecter la loi et les droits d’autrui (photos, musiques, marques). L’administrateur peut suspendre une boutique en cas d’abus.</p>
      <p><b>Formations :</b> chaque professeur fixe le prix de ses formations et reste responsable de leur contenu. DZ Music conserve une commission sur chaque vente et verse le solde au professeur. L’accès acheté est personnel et ne doit pas être partagé.</p>
      <p><b>Données :</b> nous conservons ton nom d’utilisateur, ta progression et les contenus que tu publies. Les numéros de téléphone saisis dans une annonce ou une boutique sont visibles des autres membres. Écris à l’administrateur pour supprimer tes données.</p></div>`,
    en: `<h3 class="font-display text-lg font-extrabold mb-3">${x('legal')}</h3><div class="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"><p><b>Template text — have a lawyer review it before going public.</b></p><p>Ads are the sole responsibility of their authors; DZ Music is not a party to sales between individuals and may remove any reported or unlawful ad. Shops and teachers must respect the law and third-party rights. Teachers set their own prices and DZ Music keeps a commission on each sale. Phone numbers you enter are visible to other members; contact the administrator to delete your data.</p></div>`,
    ar: `<h3 class="font-display text-lg font-extrabold mb-3">${x('legal')}</h3><div class="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"><p><b>نموذج نص — يجب أن يراجعه مختص قانوني قبل الإطلاق.</b></p><p>الإعلانات من مسؤولية أصحابها، وDZ Music ليست طرفاً في البيع بين الأفراد وقد تحذف أي إعلان مُبلَّغ عنه أو مخالف للقانون. على المتاجر والأساتذة احترام القانون وحقوق الغير. يحدد الأستاذ سعر دوراته وتحتفظ DZ Music بعمولة على كل عملية بيع. أرقام الهاتف التي تدخلها ظاهرة للأعضاء الآخرين؛ اتصل بالمسؤول لحذف بياناتك.</p></div>`
  };
  proModal(T[pLang()] || T.fr, true);
};

// ======================= BOUTIQUES & MARCHÉ =======================
const CATS = [['guitars', 'Guitares & cordes', 'Guitars & strings', 'غيتارات وأوتار'], ['keys', 'Pianos & claviers', 'Pianos & keyboards', 'بيانو ولوحات مفاتيح'], ['perc', 'Percussions', 'Percussion', 'إيقاع'], ['oriental', 'Instruments orientaux (oud, mandole, qanun…)', 'Oriental instruments (oud, mandole, qanun…)', 'آلات شرقية (عود، مندولين، قانون…)'], ['wind', 'Vents (nay, gasba…)', 'Winds (nay, gasba…)', 'نفخ (ناي، قصبة…)'], ['audio', 'Audio & studio', 'Audio & studio', 'صوتيات واستوديو'], ['acc', 'Accessoires', 'Accessories', 'إكسسوارات'], ['lessons', 'Cours & ateliers', 'Lessons & workshops', 'دروس وورشات'], ['other', 'Autre', 'Other', 'أخرى']];
const catName = id => { const c = CATS.find(c => c[0] === id); return c ? (pLang() === 'en' ? c[2] : pLang() === 'ar' ? c[3] : c[1]) : id; };
const catOptions = withAll => (withAll ? [['', x('all')]] : []).concat(CATS.map(c => [c[0], catName(c[0])]));
const S = { tab: 'stores', view: 'list', storeId: null, q: '', cat: '', mq: '', mcat: '' };
const storeActive = s => !!s && s.status === 'approved' && (s.paidUntil || 0) > pNow();
const img0 = a => safeImg((a || [])[0]);
const thumb = (src, cls) => src ? `<img src="${src}" alt="" loading="lazy" class="${cls}">` : `<div class="${cls} bg-gradient-to-br from-emerald-500/30 to-amber-500/30 flex items-center justify-center text-3xl">🎵</div>`;

DZP.renderShop = async function () {
  const root = $p('shop-root'); if (!root) return;
  await loadPrices();
  root.innerHTML = `${demoBanner()}<div class="flex flex-wrap items-center justify-between gap-3 mb-5">
    <div class="flex gap-2">${['stores', 'market'].map(t => `<button onclick="DZP.tab('${t}')" class="px-5 py-2.5 rounded-xl text-sm font-extrabold transition ${S.tab === t ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}">${x(t)}</button>`).join('')}</div>
    <div class="flex flex-wrap gap-2">${S.tab === 'stores' ? btn(BTN.amber, `<i class="fa-solid fa-store"></i> ${x('myStore')}`, 'DZP.myStore()') : btn(BTN.ghost, x('myAds'), 'DZP.myAds()') + btn(BTN.main, x('postAd'), 'DZP.adForm()')}</div></div><div id="shop-body">${x('loading')}</div>`;
  if (S.mode === 'mine') { S.tab === 'stores' ? await myStoreBody() : await myAdsBody(); }
  else if (S.tab === 'stores') { S.view === 'store' && S.storeId ? await showStore(S.storeId) : await storesList(); } else await marketList();
  activateAds();
};
DZP.tab = t => { S.tab = t; S.view = 'list'; S.mode = null; DZP.renderShop(); };

// ---- Boutiques : liste ----
async function storesList() {
  const body = $p('shop-body'); let all = [];
  try { all = (await DB.list('stores', 200)).filter(storeActive); } catch (e) { console.error(e); }
  const q = S.q.toLowerCase(), list = all.filter(s => (!S.cat || (s.cats || []).includes(S.cat)) && (!q || (s.name + ' ' + (s.city || '')).toLowerCase().includes(q)));
  body.innerHTML = `<div class="flex flex-wrap gap-2 mb-4"><input id="st-q" value="${pEsc(S.q)}" oninput="DZP.stFilter()" placeholder="${x('search')}" class="${inp} max-w-xs">
      <select id="st-cat" onchange="DZP.stFilter()" class="${inp} max-w-xs">${catOptions(true).map(o => `<option value="${o[0]}" ${o[0] === S.cat ? 'selected' : ''}>${pEsc(o[1])}</option>`).join('')}</select></div>
    ${list.length ? `<div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">${list.map(storeCard).join('')}</div>` : emptyBox()}
    <p class="mt-6 text-xs text-slate-400">${x('storeIntro')}</p>`;
}
DZP.stFilter = () => { S.q = val('st-q'); S.cat = val('st-cat'); storesList(); };
function storeCard(s) {
  return `<div class="studio-card rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer" onclick="DZP.openStore('${s.id}')">
    <div class="relative">${thumb(safeImg(s.cover), 'w-full h-32 object-cover')}<div class="absolute -bottom-6 start-4 w-14 h-14 rounded-2xl overflow-hidden border-2 border-white dark:border-slate-900 bg-slate-200">${thumb(safeImg(s.logo), 'w-full h-full object-cover')}</div></div>
    <div class="p-4 pt-8"><h3 class="font-display font-extrabold">${pEsc(s.name)}</h3><p class="text-xs text-slate-500 mt-0.5"><i class="fa-solid fa-location-dot"></i> ${pEsc(s.city || '')}</p>
    <div class="flex flex-wrap gap-1 mt-2">${(s.cats || []).slice(0, 3).map(c => `<span class="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold">${pEsc(catName(c))}</span>`).join('')}</div></div></div>`;
}
DZP.openStore = id => { S.tab = 'stores'; S.view = 'store'; S.mode = null; S.storeId = id; goShop(); };

// ---- Boutique : page publique ----
async function showStore(id) {
  const body = $p('shop-body'); let s = null, posts = [];
  try { s = await DB.get('stores/' + id); posts = await DB.list('stores/' + id + '/posts', 100); } catch (e) { console.error(e); }
  if (!s || (!storeActive(s) && s.ownerUid !== DB.uid())) { body.innerHTML = emptyBox(); return; }
  const link = location.origin + location.pathname + '?store=' + encodeURIComponent(s.slug || s.id);
  DZP._link = link;
  body.innerHTML = `${btn(BTN.ghost, x('back'), 'DZP.tab(\'stores\')')}
    <div class="mt-4 rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
      <div class="relative">${thumb(safeImg(s.cover), 'w-full h-40 sm:h-56 object-cover')}<div class="absolute -bottom-10 start-5 w-20 h-20 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-900 bg-slate-200">${thumb(safeImg(s.logo), 'w-full h-full object-cover')}</div></div>
      <div class="p-5 pt-12 space-y-3"><div class="flex flex-wrap items-start justify-between gap-3"><div><h2 class="font-display text-2xl font-extrabold">${pEsc(s.name)}</h2>
        <p class="text-sm text-slate-500"><i class="fa-solid fa-location-dot"></i> ${pEsc([s.address, s.city].filter(Boolean).join(' — '))}</p></div>
        <div class="flex flex-wrap gap-2">${s.phone ? `<a href="tel:${pEsc(digits(s.phone))}" class="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"><i class="fa-solid fa-phone"></i> ${x('call')}</a>` : ''}
        ${s.whatsapp || s.phone ? `<a href="${waLink(s.whatsapp || s.phone)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-green-500 text-slate-950 text-xs font-extrabold"><i class="fa-brands fa-whatsapp"></i> ${x('wa')}</a>` : ''}
        ${btn(BTN.ghost, x('share'), 'DZP.copyLink()')}${btn(BTN.ghost, x('report'), `DZP.report('store','${s.id}')`)}</div></div>
      ${s.hours ? `<p class="text-sm"><b>${x('hours')} :</b> <span class="whitespace-pre-line">${pEsc(s.hours)}</span></p>` : ''}${s.about ? `<p class="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">${pEsc(s.about)}</p>` : ''}
      ${s.lat ? '' : (s.address || s.city) ? `<a class="text-xs font-bold text-cyan-500 underline" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([s.name, s.address, s.city, 'Algérie'].filter(Boolean).join(' '))}"><i class="fa-solid fa-map-location-dot"></i> Maps</a>` : ''}</div></div>
    <div class="mt-5 grid md:grid-cols-2 gap-4">${posts.length ? posts.map(postCard).join('') : ''}</div>${posts.length ? '' : `<div class="mt-5">${emptyBox()}</div>`}`;
}
DZP.copyLink = async () => { try { await navigator.clipboard.writeText(DZP._link); toast(x('copied')); } catch (e) { prompt('', DZP._link); } };
const POST_TYPES = [['product', 'typeProduct'], ['promo', 'typePromo'], ['news', 'typeNews'], ['video', 'typeVideo']];
function postCard(p, mine) {
  const imgs = (p.images || []).map(safeImg).filter(Boolean);
  DZP._gal = DZP._gal || {}; DZP._gal[p.id] = imgs;
  return `<article class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
    <div class="flex items-center justify-between gap-2"><span class="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-500 text-[11px] font-extrabold">${x(({ product: 'typeProduct', promo: 'typePromo', news: 'typeNews', video: 'typeVideo' })[p.type] || 'typeNews')}</span><span class="text-[11px] text-slate-400">${fmtDate(p.ts)}</span></div>
    <h4 class="font-display font-extrabold">${pEsc(p.title)}</h4>${p.price ? `<p class="text-lg font-extrabold text-emerald-500">${fmtDA(p.price)}</p>` : ''}
    ${p.text ? `<p class="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line">${pEsc(p.text)}</p>` : ''}
    ${imgs.length ? `<div class="grid ${imgs.length > 1 ? 'grid-cols-2' : ''} gap-2">${imgs.map((u, i) => `<img src="${u}" alt="" loading="lazy" onclick="DZP.gallery('${p.id}',${i})" class="w-full h-36 object-cover rounded-xl cursor-zoom-in">`).join('')}</div>` : ''}
    ${videoHtml(p.videoUrl)}${mine ? `<div class="flex justify-end">${btn(BTN.red, x('delete'), `DZP.delPost('${p.id}')`)}</div>` : ''}</article>`;
}
DZP.gallery = (pid, i) => { const g = (DZP._gal || {})[pid] || []; if (g[i]) proModal(`<img src="${g[i]}" alt="" class="w-full rounded-2xl">`, true); };

// ---- Boutique : espace du propriétaire ----
const goShop = () => (window.currentSection === 'shop' ? DZP.renderShop() : navigateTo('shop'));
DZP.myStore = () => { if (needLogin()) return; S.tab = 'stores'; S.mode = 'mine'; goShop(); };
async function myStoreBody() {
  const body = $p('shop-body'); await loadPrices();
  let mine = []; try { mine = await DB.where('stores', 'ownerUid', DB.uid()); } catch (e) { console.error(e); }
  const s = mine[0];
  if (!s) { body.innerHTML = `${btn(BTN.ghost, x('back'), "DZP.tab('stores')")}<div class="mt-4 rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"><h2 class="font-display text-xl font-extrabold">${x('openStore')}</h2><p class="text-sm text-slate-600 dark:text-slate-300">${x('storeIntro')}</p><p class="text-2xl font-extrabold text-emerald-500">${fmtDA(PRICES.storeYear)} <span class="text-sm text-slate-500">/ ${x('storePerYear')}</span></p>${btn(BTN.main, x('openStore'), 'DZP.storeForm()')}</div>`; return; }
  let pays = []; try { pays = (await DB.where('payments', 'uid', DB.uid())).filter(p => p.refId === s.id && p.status === 'pending'); } catch (e) { /* ignore */ }
  const active = storeActive(s), posts = active || s.status === 'approved' ? await DB.list('stores/' + s.id + '/posts', 100) : [];
  const st = s.status === 'rejected' ? 'rejected' : active ? 'approved' : (s.paidUntil ? 'expired' : (pays.length ? 'pending' : 'awaitPay'));
  body.innerHTML = `${btn(BTN.ghost, x('back'), "DZP.tab('stores')")}
    <div class="mt-4 rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3"><div><h2 class="font-display text-xl font-extrabold">${pEsc(s.name)}</h2><div class="mt-1">${badge(st === 'awaitPay' ? 'pending' : st)} ${st === 'awaitPay' ? `<span class="text-xs font-bold text-amber-500">${x('awaitPay')}</span>` : ''}${active ? `<span class="text-xs text-slate-500 ms-2">${x('validUntil')} ${fmtDate(s.paidUntil)}</span>` : ''}</div></div>
      <div class="flex flex-wrap gap-2">${btn(BTN.ghost, x('edit'), 'DZP.storeForm(true)')}${active ? btn(BTN.ghost, x('share'), `DZP._link=location.origin+location.pathname+'?store=${encodeURIComponent(s.slug || s.id)}';DZP.copyLink()`) + btn(BTN.ghost, '👁', `DZP.openStore('${s.id}')`) : ''}
      ${!pays.length && s.status !== 'rejected' ? btn(BTN.amber, `${active ? x('renew') : x('sendPay')} — ${fmtDA(PRICES.storeYear)}`, 'DZP.payStore()') : ''}</div></div></div>
    ${active ? `<div class="mt-5 rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><h3 class="font-display font-extrabold mb-3">${x('newPost')}</h3>
      <div class="grid sm:grid-cols-2 gap-x-4">${selectField('po-type', x('category'), POST_TYPES.map(t => [t[0], x(t[1])]), 'product')}${field('po-title', x('title'))}${field('po-price', x('price'), 'number', '', 'min="0"')}${field('po-video', x('video'), 'url')}</div>
      ${field('po-text', x('desc'), 'textarea')}<label class="block text-xs font-bold text-slate-500 dark:text-slate-300 mb-3">${x('photos')}<input id="po-img" type="file" accept="image/*" multiple class="${inp} mt-1"></label>
      <div class="flex justify-end">${btn(BTN.main, x('publish'), 'DZP.storePost()')}</div></div>` : `<p class="mt-5 text-sm text-amber-500 font-bold">${x('storeInactive')}</p>`}
    <div class="mt-5 grid md:grid-cols-2 gap-4">${posts.map(p => postCard(p, true)).join('')}</div>`;
  DZP._store = s;
}
DZP.storeForm = async function (edit) {
  if (needLogin()) return;
  const s = edit ? DZP._store : null; await loadPrices();
  proModal(`<h3 class="font-display text-lg font-extrabold mb-3">${edit ? x('edit') : x('openStore')}</h3>
    ${field('sf-name', x('name'), 'text', s && s.name)}<div class="grid grid-cols-2 gap-x-3">${field('sf-city', x('city'), 'text', s && s.city)}${field('sf-phone', x('phone'), 'tel', s && s.phone)}</div>${field('sf-address', x('address'), 'text', s && s.address)}${field('sf-wa', x('whatsapp'), 'tel', s && s.whatsapp)}
    ${field('sf-hours', x('hours'), 'textarea', s && s.hours)}${field('sf-about', x('about'), 'textarea', s && s.about)}
    <div class="mb-3"><div class="text-xs font-bold text-slate-500 mb-1">${x('category')}</div><div class="flex flex-wrap gap-2">${CATS.map(c => `<label class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold flex items-center gap-1.5"><input type="checkbox" class="sf-cat" value="${c[0]}" ${s && (s.cats || []).includes(c[0]) ? 'checked' : ''}>${pEsc(catName(c[0]))}</label>`).join('')}</div></div>
    <div class="grid grid-cols-2 gap-x-3"><label class="block text-xs font-bold text-slate-500 mb-3">${x('logo')}<input id="sf-logo" type="file" accept="image/*" class="${inp} mt-1"></label><label class="block text-xs font-bold text-slate-500 mb-3">${x('cover')}<input id="sf-cover" type="file" accept="image/*" class="${inp} mt-1"></label></div>
    <div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('save'), `DZP.saveStore(${edit ? 'true' : 'false'})`)}</div>`, true);
};
DZP.saveStore = async function (edit) {
  const name = val('sf-name'); if (name.length < 2 || !val('sf-phone')) { toast(x('name') + ' / ' + x('phone') + ' ?'); return; }
  try {
    const logo = (await filesToImages('sf-logo', 1, 320, 0.8))[0], cover = (await filesToImages('sf-cover', 1, 1200, 0.7))[0];
    const data = { name, city: val('sf-city'), phone: val('sf-phone'), whatsapp: val('sf-wa'), address: val('sf-address'), hours: val('sf-hours'), about: val('sf-about'), cats: Array.from(document.querySelectorAll('.sf-cat:checked')).map(e => e.value) };
    if (logo) data.logo = logo; if (cover) data.cover = cover;
    if (edit && DZP._store) { await DB.update('stores/' + DZP._store.id, data); }
    else { const id = await DB.add('stores', Object.assign(data, { ownerUid: DB.uid(), ownerName: DB.name(), slug: slugify(name) + '-' + Math.random().toString(36).slice(2, 6), status: 'pending', paidUntil: 0 })); DZP._newStore = id; }
    proClose(); toast(x('saved')); await DZP.myStore();
    if (!edit) DZP.payStore();
  } catch (e) { console.error(e); toast(x('error')); }
};
DZP.payStore = async function () {
  await loadPrices(); const s = DZP._store || (await DB.where('stores', 'ownerUid', DB.uid()))[0]; if (!s) return;
  payModal({ kind: 'store', refId: s.id, amount: PRICES.storeYear, title: s.name, meta: { storeName: s.name }, done: () => DZP.myStore() });
};
DZP.storePost = async function () {
  const s = DZP._store; if (!storeActive(s)) { toast(x('storeInactive')); return; }
  const title = val('po-title'); if (title.length < 2) { toast(x('title') + ' ?'); return; }
  try {
    const images = await filesToImages('po-img', 4, 900, 0.72), video = val('po-video');
    await DB.add('stores/' + s.id + '/posts', { ownerUid: DB.uid(), type: val('po-type'), title, price: Number(val('po-price')) || 0, text: val('po-text'), images, videoUrl: /^https?:\/\//i.test(video) ? video : '' });
    toast(x('saved')); DZP.myStore();
  } catch (e) { console.error(e); toast(x('error')); }
};
DZP.delPost = async id => { if (!confirm('OK ?')) return; try { await DB.del('stores/' + DZP._store.id + '/posts/' + id); DZP.myStore(); } catch (e) { toast(x('error')); } };

// ---- Marché ----
async function getQuota() { try { return (await DB.get('quotas/' + DB.uid())) || { used: 0, premiumUntil: 0 }; } catch (e) { return { used: 0, premiumUntil: 0 }; } }
async function marketList() {
  const body = $p('shop-body'); let all = [];
  try { all = (await DB.list('market', 200)).filter(a => a.status === 'active'); } catch (e) { console.error(e); }
  const q = S.mq.toLowerCase(), list = all.filter(a => (!S.mcat || a.category === S.mcat) && (!q || (a.title + ' ' + (a.city || '')).toLowerCase().includes(q)));
  body.innerHTML = `<div class="flex flex-wrap gap-2 mb-4"><input id="mk-q" value="${pEsc(S.mq)}" oninput="DZP.mkFilter()" placeholder="${x('search')}" class="${inp} max-w-xs"><select id="mk-cat" onchange="DZP.mkFilter()" class="${inp} max-w-xs">${catOptions(true).map(o => `<option value="${o[0]}" ${o[0] === S.mcat ? 'selected' : ''}>${pEsc(o[1])}</option>`).join('')}</select></div>
    ${list.length ? `<div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">${list.map(adCard).join('')}</div>${adBlock()}` : emptyBox()}<p class="mt-6 text-xs text-slate-400">${x('safety')}</p>`;
  activateAds();
}
DZP.mkFilter = () => { S.mq = val('mk-q'); S.mcat = val('mk-cat'); marketList(); };
const adCard = a => `<div class="studio-card rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer" onclick="DZP.openAd('${a.id}')">${thumb(img0(a.images), 'w-full h-40 object-cover')}<div class="p-3.5"><h3 class="font-bold text-sm leading-snug line-clamp-2">${pEsc(a.title)}</h3><p class="text-lg font-extrabold text-emerald-500 mt-1">${fmtDA(a.price)}</p><p class="text-[11px] text-slate-500 mt-0.5">${pEsc(a.city || '')} · ${fmtDate(a.ts)}</p></div></div>`;
DZP.openAd = async function (id) {
  const a = await DB.get('market/' + id); if (!a) return;
  const imgs = (a.images || []).map(safeImg).filter(Boolean), mine = a.ownerUid === DB.uid();
  proModal(`${imgs.length ? `<div class="grid ${imgs.length > 1 ? 'grid-cols-2' : ''} gap-2 mb-3">${imgs.map(u => `<img src="${u}" alt="" class="w-full h-40 object-cover rounded-xl">`).join('')}</div>` : ''}
    <h3 class="font-display text-xl font-extrabold">${pEsc(a.title)}</h3><p class="text-2xl font-extrabold text-emerald-500 my-1">${fmtDA(a.price)}</p>
    <p class="text-xs text-slate-500 mb-2">${pEsc(catName(a.category))} · ${pEsc(a.city || '')} · ${fmtDate(a.ts)} · ${x('seller')} : ${pEsc(a.ownerName || '')}</p>
    <p class="text-sm whitespace-pre-line text-slate-600 dark:text-slate-300 mb-3">${pEsc(a.desc)}</p><p class="text-[11px] text-slate-400 mb-3">${x('safety')}</p>
    <div class="flex flex-wrap gap-2">${a.phone ? `<a href="tel:${pEsc(digits(a.phone))}" class="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">${x('call')}</a><a href="${waLink(a.whatsapp || a.phone)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2.5 rounded-xl bg-green-500 text-slate-950 text-xs font-extrabold">${x('wa')}</a>` : ''}
    ${mine ? btn(BTN.ghost, x('markSold'), `DZP.soldAd('${a.id}')`) + btn(BTN.red, x('delete'), `DZP.delAd('${a.id}')`) : btn(BTN.ghost, x('report'), `DZP.report('ad','${a.id}')`)}</div>`, true);
};
DZP.adForm = async function () {
  if (needLogin()) return; await loadPrices();
  const q = await getQuota(), premium = (q.premiumUntil || 0) > pNow(), left = Math.max(0, PRICES.freeListings - (q.used || 0));
  if (!premium && left <= 0) { DZP.goPremium(); return; }
  proModal(`<h3 class="font-display text-lg font-extrabold mb-1">${x('postAd')}</h3><p class="text-xs font-bold ${premium ? 'text-emerald-500' : 'text-amber-500'} mb-3">${premium ? x('premium') + ' ✓' : left + ' ' + x('freeLeft')}</p>
    ${field('ad-title', x('title'))}<div class="grid grid-cols-2 gap-x-3">${selectField('ad-cat', x('category'), catOptions(false), 'guitars')}${field('ad-price', x('price'), 'number', '', 'min="0"')}${field('ad-city', x('city'))}${field('ad-phone', x('phone'), 'tel')}</div>${field('ad-wa', x('whatsapp'), 'tel')}${field('ad-desc', x('desc'), 'textarea')}
    <label class="block text-xs font-bold text-slate-500 mb-3">${x('photos')}<input id="ad-img" type="file" accept="image/*" multiple class="${inp} mt-1"></label><p class="text-[11px] text-slate-400 mb-3">${x('safety')}</p>
    <div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('publish'), 'DZP.saveAd()')}</div>`, true);
};
DZP.saveAd = async function () {
  const title = val('ad-title'), phone = val('ad-phone'); if (title.length < 3 || phone.length < 6) { toast(x('title') + ' / ' + x('phone') + ' ?'); return; }
  try {
    const q = await getQuota(), premium = (q.premiumUntil || 0) > pNow();
    if (!premium && (q.used || 0) >= PRICES.freeListings) { DZP.goPremium(); return; }
    const images = await filesToImages('ad-img', 4, 900, 0.72);
    await DB.add('market', { ownerUid: DB.uid(), ownerName: DB.name(), title, category: val('ad-cat'), price: Number(val('ad-price')) || 0, city: val('ad-city'), phone, whatsapp: val('ad-wa'), desc: val('ad-desc'), images, status: 'active' });
    await DB.set('quotas/' + DB.uid(), { used: (q.used || 0) + 1, premiumUntil: q.premiumUntil || 0 }, true);
    proClose(); toast(x('saved')); DZP.renderShop();
  } catch (e) { console.error(e); toast(x('error')); }
};
DZP.goPremium = async function () {
  await loadPrices(); let pend = []; try { pend = (await DB.where('payments', 'uid', DB.uid())).filter(p => p.kind === 'market' && p.status === 'pending'); } catch (e) { /* ignore */ }
  if (pend.length) { proModal(`<p class="text-sm font-bold">${x('paySent')}</p>`); return; }
  proModal(`<h3 class="font-display text-lg font-extrabold mb-2">${x('premium')}</h3><p class="text-sm mb-3">${x('limitReached')}</p><p class="text-2xl font-extrabold text-emerald-500 mb-3">${fmtDA(PRICES.marketPremium)} <span class="text-sm text-slate-500">/ ${x('storePerYear')}</span></p><div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('sendPay'), 'DZP.payPremium()')}</div>`);
};
DZP.payPremium = () => payModal({ kind: 'market', refId: DB.uid(), amount: PRICES.marketPremium, title: x('premium'), done: () => {} });
DZP.myAds = () => { if (needLogin()) return; S.tab = 'market'; S.mode = 'mine'; goShop(); };
async function myAdsBody() {
  const body = $p('shop-body'), q = await getQuota(); let list = []; try { list = await DB.where('market', 'ownerUid', DB.uid()); } catch (e) { /* ignore */ }
  body.innerHTML = `${btn(BTN.ghost, x('back'), "DZP.tab('market')")}<p class="mt-3 text-xs font-bold text-slate-500">${(q.premiumUntil || 0) > pNow() ? x('premium') + ' ✓ — ' + x('validUntil') + ' ' + fmtDate(q.premiumUntil) : Math.max(0, PRICES.freeListings - (q.used || 0)) + ' ' + x('freeLeft')}</p>
    <div class="mt-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-4">${list.length ? list.map(a => `<div class="relative">${adCard(a)}<div class="absolute top-2 start-2">${badge(a.status)}</div></div>`).join('') : ''}</div>${list.length ? '' : emptyBox()}`;
}
DZP.soldAd = async id => { try { await DB.update('market/' + id, { status: 'sold' }); proClose(); DZP.myAds(); } catch (e) { toast(x('error')); } };
DZP.delAd = async id => { if (!confirm('OK ?')) return; try { await DB.update('market/' + id, { status: 'removed' }); proClose(); DZP.myAds(); } catch (e) { toast(x('error')); } };
DZP.report = function (type, id) {
  if (needLogin()) return; DZP._rep = { type, id };
  proModal(`<h3 class="font-display text-lg font-extrabold mb-3">${x('report')}</h3>${selectField('rp-why', '', [['scam', 'Arnaque / fraude'], ['illegal', 'Contenu illégal'], ['offensive', 'Contenu choquant'], ['other', 'Autre']], 'scam')}${field('rp-note', x('desc'), 'textarea')}<div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.red, x('report'), 'DZP.sendReport()')}</div>`);
};
DZP.sendReport = async function () { const r = DZP._rep; try { await DB.add('reports', { targetType: r.type, targetId: r.id, reason: val('rp-why'), note: val('rp-note'), byUid: DB.uid(), status: 'open' }); proClose(); toast(x('reported')); } catch (e) { toast(x('error')); } };

// ---- Lien direct ?store=slug ----
DZP.deepLink = async function () {
  const slug = new URLSearchParams(location.search).get('store'); if (!slug || DZP._deepDone || !DB.uid()) return;
  DZP._deepDone = true;
  try { const s = (await DB.list('stores', 300)).find(r => r.slug === slug || r.id === slug); if (s) DZP.openStore(s.id); } catch (e) { /* ignore */ }
};

// ======================= FORMATIONS (Academy Pro) =======================
const CCATS = [['guitar', 'Guitare', 'Guitar', 'غيتار'], ['piano', 'Piano & claviers', 'Piano & keys', 'بيانو'], ['oud', 'Oud & instruments orientaux', 'Oud & oriental instruments', 'عود وآلات شرقية'], ['perc', 'Percussions', 'Percussion', 'إيقاع'], ['theory', 'Solfège & théorie', 'Theory', 'نظرية موسيقية'], ['maqam', 'Maqâmât & chant', 'Maqamat & singing', 'مقامات وغناء'], ['prod', 'Production & studio', 'Production & studio', 'إنتاج واستوديو'], ['other', 'Autre', 'Other', 'أخرى']];
const LEVELS = [['beginner', 'Débutant', 'Beginner', 'مبتدئ'], ['inter', 'Intermédiaire', 'Intermediate', 'متوسط'], ['advanced', 'Avancé', 'Advanced', 'متقدم']];
const pick = (arr, id) => { const c = arr.find(c => c[0] === id); return c ? (pLang() === 'en' ? c[2] : pLang() === 'ar' ? c[3] : c[1]) : id; };
const opts = arr => arr.map(c => [c[0], pick(arr, c[0])]);
const F = { tab: 'catalog', q: '', cat: '' };

DZP.renderForm = async function () {
  const root = $p('form-root'); if (!root) return; await loadPrices();
  const t = DB.uid() ? await DB.get('teachers/' + DB.uid()).catch(() => null) : null; DZP._teacher = t;
  root.innerHTML = `${demoBanner()}<div class="flex flex-wrap items-center justify-between gap-3 mb-5"><div class="flex flex-wrap gap-2">${[['catalog', x('courses')], ['mine', x('myCourses')], ['teach', t && t.status === 'approved' ? x('teacherArea') : x('becomeTeacher')]].map(a => `<button onclick="DZP.fTab('${a[0]}')" class="px-5 py-2.5 rounded-xl text-sm font-extrabold transition ${F.tab === a[0] ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800'}">${a[1]}</button>`).join('')}</div></div><div id="form-body">${x('loading')}</div>`;
  ({ catalog: fCatalog, mine: fMine, teach: fTeach })[F.tab]();
};
DZP.fTab = t => { F.tab = t; DZP.renderForm(); };
const courseCard = c => `<div class="studio-card rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer flex flex-col" onclick="DZP.openCourse('${c.id}')">${thumb(safeImg(c.cover), 'w-full h-36 object-cover')}<div class="p-4 flex-1 flex flex-col gap-1"><span class="text-[11px] font-bold text-emerald-500">${pEsc(pick(CCATS, c.category))} · ${pEsc(pick(LEVELS, c.level))}</span><h3 class="font-display font-extrabold leading-snug">${pEsc(c.title)}</h3><p class="text-xs text-slate-500">${x('teacher')} : ${pEsc(c.teacherName || '')}</p><div class="mt-auto pt-2 flex items-center justify-between"><span class="font-extrabold text-emerald-500">${Number(c.price) > 0 ? fmtDA(c.price) : x('free')}</span><span class="text-[11px] text-slate-400">${c.lessonsCount || 0} ${x('lessons')}</span></div></div></div>`;
async function fCatalog() {
  const body = $p('form-body'); let all = []; try { all = (await DB.list('courses', 200)).filter(c => c.status === 'approved'); } catch (e) { console.error(e); }
  const q = F.q.toLowerCase(), list = all.filter(c => (!F.cat || c.category === F.cat) && (!q || (c.title + ' ' + (c.teacherName || '')).toLowerCase().includes(q)));
  body.innerHTML = `<div class="flex flex-wrap gap-2 mb-4"><input id="fq" value="${pEsc(F.q)}" oninput="DZP.fFilter()" placeholder="${x('search')}" class="${inp} max-w-xs"><select id="fcat" onchange="DZP.fFilter()" class="${inp} max-w-xs"><option value="">${x('all')}</option>${CCATS.map(c => `<option value="${c[0]}" ${F.cat === c[0] ? 'selected' : ''}>${pEsc(pick(CCATS, c[0]))}</option>`).join('')}</select></div>${list.length ? `<div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">${list.map(courseCard).join('')}</div>` : emptyBox()}`;
}
DZP.fFilter = () => { F.q = val('fq'); F.cat = val('fcat'); fCatalog(); };
async function hasAccess(c) {
  const u = DB.uid(); if (!u) return Number(c.price) === 0;
  if (Number(c.price) === 0 || c.teacherUid === u) return true;
  try { if (await DB.get('access/' + u + '_' + c.id)) return true; } catch (e) { /* ignore */ }
  return DB.isAdmin();
}
DZP.openCourse = async function (id) {
  const c = await DB.get('courses/' + id); if (!c) return;
  const ok = await hasAccess(c); let lessons = [];
  if (ok) { try { lessons = (await DB.list('courses/' + id + '/lessons', 100)).sort((a, b) => (a.order || 0) - (b.order || 0)); } catch (e) { console.error(e); } }
  DZP._lessons = lessons;
  const titles = ok ? lessons.map(l => l.title) : (c.lessonTitles || []);
  proModal(`${thumb(safeImg(c.cover), 'w-full h-44 object-cover rounded-2xl mb-3')}<span class="text-xs font-bold text-emerald-500">${pEsc(pick(CCATS, c.category))} · ${pEsc(pick(LEVELS, c.level))}</span><h3 class="font-display text-xl font-extrabold">${pEsc(c.title)}</h3><p class="text-xs text-slate-500 mb-2">${x('teacher')} : ${pEsc(c.teacherName || '')}</p>
    <p class="text-sm whitespace-pre-line text-slate-600 dark:text-slate-300 mb-3">${pEsc(c.desc)}</p>
    ${c.previewUrl ? `<div class="mb-3"><div class="text-xs font-bold text-amber-500 mb-1">${x('preview')}</div>${videoHtml(c.previewUrl)}</div>` : ''}
    <div class="flex items-center justify-between mb-3"><span class="text-2xl font-extrabold text-emerald-500">${Number(c.price) > 0 ? fmtDA(c.price) : x('free')}</span>${ok ? `<span class="text-sm font-bold text-emerald-500">${x('owned')}</span>` : btn(BTN.main, `${x('buy')} — ${fmtDA(c.price)}`, `DZP.buyCourse('${c.id}')`)}</div>
    <h4 class="font-bold text-sm mb-2">${x('lessons')} (${titles.length})</h4><div class="space-y-2">${titles.length ? titles.map((t, i) => `<div class="rounded-xl bg-slate-100 dark:bg-slate-800 p-3"><div class="flex items-center justify-between gap-2"><span class="text-sm font-bold">${i + 1}. ${pEsc(t)}</span>${ok ? `<button class="text-xs font-extrabold text-cyan-500" onclick="DZP.showLesson(${i})">▶</button>` : `<span class="text-[11px] text-slate-400"><i class="fa-solid fa-lock"></i> ${x('lockedLesson')}</span>`}</div><div id="ls-${i}" class="mt-2 hidden"></div></div>`).join('') : emptyBox()}</div>`, true);
};
DZP.showLesson = function (i) {
  const l = (DZP._lessons || [])[i], box = $p('ls-' + i); if (!l || !box) return;
  box.classList.toggle('hidden'); if (!box.dataset.f) { box.dataset.f = 1; box.innerHTML = videoHtml(l.videoUrl) + (l.notes ? `<p class="text-xs mt-2 whitespace-pre-line text-slate-600 dark:text-slate-300">${pEsc(l.notes)}</p>` : ''); }
};
DZP.buyCourse = async function (id) {
  if (needLogin()) return; const c = await DB.get('courses/' + id); if (!c) return;
  let pend = []; try { pend = (await DB.where('payments', 'uid', DB.uid())).filter(p => p.refId === id && p.status === 'pending'); } catch (e) { /* ignore */ }
  if (pend.length) { proModal(`<p class="text-sm font-bold">${x('paySent')}</p>`); return; }
  payModal({ kind: 'course', refId: id, amount: Number(c.price), title: c.title, meta: { teacherUid: c.teacherUid, teacherName: c.teacherName }, done: () => {} });
};
async function fMine() {
  const body = $p('form-body'); if (needLogin()) { body.innerHTML = emptyBox(); return; }
  let acc = []; try { acc = await DB.where('access', 'uid', DB.uid()); } catch (e) { /* ignore */ }
  const cs = (await Promise.all(acc.map(a => DB.get('courses/' + a.courseId).catch(() => null)))).filter(Boolean);
  let pays = []; try { pays = (await DB.where('payments', 'uid', DB.uid())).filter(p => p.kind === 'course'); } catch (e) { /* ignore */ }
  body.innerHTML = `${cs.length ? `<div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">${cs.map(courseCard).join('')}</div>` : emptyBox()}
    ${pays.length ? `<h4 class="font-bold text-sm mt-6 mb-2">${x('queue')}</h4><div class="space-y-2">${pays.map(p => `<div class="flex items-center justify-between rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 text-sm"><span>${pEsc(p.title)} — ${fmtDA(p.amount)}</span>${badge(p.status)}</div>`).join('')}</div>` : ''}`;
}

// ---- Espace professeur ----
async function fTeach() {
  const body = $p('form-body'); if (needLogin()) { body.innerHTML = emptyBox(); return; }
  const t = DZP._teacher;
  if (!t) { body.innerHTML = `<div class="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 max-w-xl"><h2 class="font-display text-xl font-extrabold mb-1">${x('becomeTeacher')}</h2><p class="text-sm text-slate-500 mb-4">${PRICES.commissionPct}% — ${x('legal')}</p>${field('tc-name', x('name'), 'text', DB.name())}${field('tc-phone', x('phone'), 'tel')}${field('tc-bio', x('bio'), 'textarea')}${field('tc-proof', x('proof'), 'textarea')}<div class="flex justify-end">${btn(BTN.main, x('send'), 'DZP.applyTeacher()')}</div></div>`; return; }
  if (t.status !== 'approved') { body.innerHTML = `<div class="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">${badge(t.status)}<p class="text-sm mt-3">${x('applySent')}</p></div>`; return; }
  let cs = [], sales = []; try { cs = await DB.where('courses', 'teacherUid', DB.uid()); sales = await DB.where('sales', 'teacherUid', DB.uid()); } catch (e) { console.error(e); }
  const due = sales.filter(s => !s.paid).reduce((a, s) => a + (s.teacherShare || 0), 0), paid = sales.filter(s => s.paid).reduce((a, s) => a + (s.teacherShare || 0), 0);
  body.innerHTML = `<div class="grid sm:grid-cols-3 gap-4 mb-5"><div class="rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">${x('due')}</div><div class="text-xl font-extrabold text-emerald-500">${fmtDA(due)}</div></div><div class="rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">${x('paidOut')}</div><div class="text-xl font-extrabold">${fmtDA(paid)}</div></div><div class="rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="text-xs text-slate-500">${x('yourShare')}</div><div class="text-xl font-extrabold">${100 - PRICES.commissionPct}%</div></div></div>
    <div class="flex justify-between items-center mb-3"><h3 class="font-display font-extrabold">${x('courses')} (${cs.length})</h3>${btn(BTN.main, x('newCourse'), 'DZP.courseForm()')}</div>
    <div class="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">${cs.map(c => `<div class="relative">${courseCard(c)}<div class="absolute top-2 start-2">${badge(c.status)}</div><div class="p-2 flex gap-2 justify-center">${btn(BTN.ghost, x('addLesson'), `DZP.lessonForm('${c.id}')`)}</div></div>`).join('')}</div>${cs.length ? '' : emptyBox()}`;
}
DZP.applyTeacher = async function () {
  if (val('tc-bio').length < 10) { toast(x('bio') + ' ?'); return; }
  try { await DB.set('teachers/' + DB.uid(), { uid: DB.uid(), name: val('tc-name'), phone: val('tc-phone'), bio: val('tc-bio'), proof: val('tc-proof'), status: 'pending', ts: pNow() }); toast(x('applySent')); DZP.renderForm(); } catch (e) { toast(x('error')); }
};
DZP.courseForm = function () {
  proModal(`<h3 class="font-display text-lg font-extrabold mb-3">${x('newCourse')}</h3>${field('cf-title', x('title'))}<div class="grid grid-cols-2 gap-x-3">${selectField('cf-cat', x('category'), opts(CCATS), 'guitar')}${selectField('cf-level', x('level'), opts(LEVELS), 'beginner')}</div>${field('cf-price', x('price') + ' (0 = ' + x('free') + ')', 'number', '0', 'min="0"')}${field('cf-desc', x('desc'), 'textarea')}${field('cf-prev', x('previewLink'), 'url')}<label class="block text-xs font-bold text-slate-500 mb-3">${x('cover')}<input id="cf-cover" type="file" accept="image/*" class="${inp} mt-1"></label><div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('save'), 'DZP.saveCourse()')}</div>`, true);
};
DZP.saveCourse = async function () {
  const title = val('cf-title'); if (title.length < 3 || val('cf-desc').length < 10) { toast(x('title') + ' / ' + x('desc') + ' ?'); return; }
  try {
    const cover = (await filesToImages('cf-cover', 1, 1000, 0.72))[0] || '', prev = val('cf-prev');
    await DB.add('courses', { teacherUid: DB.uid(), teacherName: (DZP._teacher && DZP._teacher.name) || DB.name(), title, category: val('cf-cat'), level: val('cf-level'), price: Math.max(0, Number(val('cf-price')) || 0), desc: val('cf-desc'), cover, previewUrl: /^https?:\/\//i.test(prev) ? prev : '', status: 'pending', lessonTitles: [], lessonsCount: 0 });
    proClose(); toast(x('saved')); DZP.renderForm();
  } catch (e) { console.error(e); toast(x('error')); }
};
DZP.lessonForm = function (cid) { DZP._cid = cid; proModal(`<h3 class="font-display text-lg font-extrabold mb-3">${x('addLesson')}</h3>${field('ls-title', x('lessonTitle'))}${field('ls-video', x('videoLink'), 'url')}${field('ls-notes', x('desc'), 'textarea')}<div class="flex justify-end gap-2">${btn(BTN.ghost, x('cancel'), 'DZP.close()')}${btn(BTN.main, x('save'), 'DZP.saveLesson()')}</div>`); };
DZP.saveLesson = async function () {
  const cid = DZP._cid, title = val('ls-title'), video = val('ls-video'); if (title.length < 2 || !/^https?:\/\//i.test(video)) { toast(x('lessonTitle') + ' / ' + x('videoLink') + ' ?'); return; }
  try {
    const c = await DB.get('courses/' + cid), titles = (c.lessonTitles || []).concat([title]);
    await DB.add('courses/' + cid + '/lessons', { ownerUid: DB.uid(), title, videoUrl: video, notes: val('ls-notes'), order: titles.length });
    await DB.update('courses/' + cid, { lessonTitles: titles, lessonsCount: titles.length });
    proClose(); toast(x('saved')); DZP.renderForm();
  } catch (e) { console.error(e); toast(x('error')); }
};

// ======================= ADMINISTRATION =======================
const A = { tab: 'queue' };
DZP.renderAdmin = async function () {
  const root = $p('admin-root'); if (!root) return;
  if (!(await DB.isAdmin())) { root.innerHTML = emptyBox(); return; }
  await loadPrices();
  const tabs = [['queue', 'queue'], ['stores', 'adminStores'], ['teach', 'adminTeach'], ['reports', 'adminReports'], ['sales', 'adminSales'], ['settings', 'adminSettings']];
  root.innerHTML = `${demoBanner()}<div class="flex flex-wrap gap-2 mb-5">${tabs.map(t => `<button onclick="DZP.aTab('${t[0]}')" class="px-4 py-2.5 rounded-xl text-xs font-extrabold ${A.tab === t[0] ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 dark:bg-slate-800'}">${x(t[1])}</button>`).join('')}</div><div id="admin-body">${x('loading')}</div>`;
  await ({ queue: aQueue, stores: aStores, teach: aTeach, reports: aReports, sales: aSales, settings: aSettings })[A.tab]();
};
DZP.aTab = t => { A.tab = t; DZP.renderAdmin(); };
const row = (inner, actions) => `<div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3"><div class="text-sm space-y-1 min-w-0">${inner}</div><div class="flex gap-2">${actions || ''}</div></div>`;
async function aQueue() {
  const list = (await DB.list('payments', 200)).filter(p => p.status === 'pending');
  $p('admin-body').innerHTML = list.length ? `<div class="space-y-3">${list.map(p => row(`<div class="font-bold">${pEsc(p.title)} — ${fmtDA(p.amount)} ${badge('pending')}<span class="text-xs text-slate-500"> [${pEsc(p.kind)}]</span></div><div class="text-xs text-slate-500">${pEsc(p.userName)} · ${fmtDate(p.ts)} · ${x('payRef')} : <b>${pEsc(p.ref)}</b></div>${safeImg(p.proof) ? `<img src="${safeImg(p.proof)}" alt="" class="h-24 rounded-lg mt-1 cursor-zoom-in" onclick="DZP.proofView('${p.id}')">` : ''}`, btn(BTN.green, x('confirm'), `DZP.payOk('${p.id}')`) + btn(BTN.red, x('reject'), `DZP.payNo('${p.id}')`))).join('')}</div>` : emptyBox();
}
DZP.proofView = async id => { const p = await DB.get('payments/' + id); if (p && safeImg(p.proof)) proModal(`<img src="${safeImg(p.proof)}" alt="" class="w-full rounded-2xl">`, true); };
DZP.payOk = async function (id) {
  try {
    const p = await DB.get('payments/' + id); if (!p || p.status !== 'pending') return;
    if (p.kind === 'store') { const s = await DB.get('stores/' + p.refId); if (s) await DB.update('stores/' + s.id, { status: 'approved', paidUntil: Math.max(pNow(), s.paidUntil || 0) + 365 * DAY }); }
    else if (p.kind === 'market') { const q = (await DB.get('quotas/' + p.uid)) || { used: 0, premiumUntil: 0 }; await DB.set('quotas/' + p.uid, { used: q.used || 0, premiumUntil: Math.max(pNow(), q.premiumUntil || 0) + 365 * DAY }, true); }
    else if (p.kind === 'course') {
      const c = await DB.get('courses/' + p.refId);
      if (c) { await DB.set('access/' + p.uid + '_' + c.id, { uid: p.uid, courseId: c.id, ts: pNow(), paymentId: id }); const pct = PRICES.commissionPct; await DB.add('sales', { teacherUid: c.teacherUid, teacherName: c.teacherName || '', courseId: c.id, courseTitle: c.title, buyerUid: p.uid, amount: p.amount, pct, teacherShare: Math.round(p.amount * (100 - pct) / 100), paid: false }); }
    }
    await DB.update('payments/' + id, { status: 'confirmed', confirmedAt: pNow() }); toast(x('saved')); aQueue();
  } catch (e) { console.error(e); toast(x('error')); }
};
DZP.payNo = async id => { try { await DB.update('payments/' + id, { status: 'rejected' }); aQueue(); } catch (e) { toast(x('error')); } };
async function aStores() {
  const list = await DB.list('stores', 300);
  $p('admin-body').innerHTML = list.length ? `<div class="space-y-3">${list.map(s => row(`<div class="font-bold">${pEsc(s.name)} ${badge(storeActive(s) ? 'approved' : s.status === 'rejected' ? 'rejected' : s.paidUntil ? 'expired' : 'pending')}</div><div class="text-xs text-slate-500">${pEsc(s.ownerName || '')} · ${pEsc(s.city || '')} · ${x('validUntil')} ${fmtDate(s.paidUntil)}</div>`, btn(BTN.green, '+12', `DZP.storeAdm('${s.id}','add')`) + btn(BTN.amber, x('reject'), `DZP.storeAdm('${s.id}','sus')`) + btn(BTN.red, x('delete'), `DZP.storeAdm('${s.id}','del')`))).join('')}</div>` : emptyBox();
}
DZP.storeAdm = async function (id, act) {
  try { const s = await DB.get('stores/' + id);
    if (act === 'add') await DB.update('stores/' + id, { status: 'approved', paidUntil: Math.max(pNow(), s.paidUntil || 0) + 365 * DAY });
    else if (act === 'sus') await DB.update('stores/' + id, { status: 'rejected' });
    else if (confirm('OK ?')) await DB.del('stores/' + id);
    aStores(); } catch (e) { toast(x('error')); }
};
async function aTeach() {
  const ts = (await DB.list('teachers', 200)).filter(t => t.status === 'pending'), cs = await DB.list('courses', 300);
  $p('admin-body').innerHTML = `<h4 class="font-bold mb-2">${x('teacher')} (${ts.length})</h4><div class="space-y-3 mb-6">${ts.length ? ts.map(t => row(`<div class="font-bold">${pEsc(t.name)}</div><div class="text-xs text-slate-500 whitespace-pre-line">${pEsc(t.bio)}\n${pEsc(t.proof || '')}\n${pEsc(t.phone || '')}</div>`, btn(BTN.green, x('approve'), `DZP.teachAdm('${t.id}','approved')`) + btn(BTN.red, x('reject'), `DZP.teachAdm('${t.id}','rejected')`))).join('') : emptyBox()}</div>
    <h4 class="font-bold mb-2">${x('courses')} (${cs.length})</h4><div class="space-y-3">${cs.length ? cs.map(c => row(`<div class="font-bold">${pEsc(c.title)} ${badge(c.status)}</div><div class="text-xs text-slate-500">${pEsc(c.teacherName || '')} · ${fmtDA(c.price)} · ${c.lessonsCount || 0} ${x('lessons')}</div>`, (c.status !== 'approved' ? btn(BTN.green, x('approve'), `DZP.courseAdm('${c.id}','approved')`) : '') + btn(BTN.red, x('reject'), `DZP.courseAdm('${c.id}','rejected')`))).join('') : emptyBox()}</div>`;
}
DZP.teachAdm = async (id, st) => { try { await DB.update('teachers/' + id, { status: st }); aTeach(); } catch (e) { toast(x('error')); } };
DZP.courseAdm = async (id, st) => { try { await DB.update('courses/' + id, { status: st }); aTeach(); } catch (e) { toast(x('error')); } };
async function aReports() {
  const list = (await DB.list('reports', 200)).filter(r => r.status === 'open');
  $p('admin-body').innerHTML = list.length ? `<div class="space-y-3">${list.map(r => row(`<div class="font-bold">${pEsc(r.targetType)} · ${pEsc(r.reason)}</div><div class="text-xs text-slate-500">${pEsc(r.note || '')} · ${fmtDate(r.ts)}</div>`, btn(BTN.red, x('remove'), `DZP.repAdm('${r.id}','rm')`) + btn(BTN.ghost, x('close'), `DZP.repAdm('${r.id}','ok')`))).join('')}</div>` : emptyBox();
}
DZP.repAdm = async function (id, act) {
  try { const r = await DB.get('reports/' + id);
    if (act === 'rm') { if (r.targetType === 'ad') await DB.update('market/' + r.targetId, { status: 'removed' }); else if (r.targetType === 'store') await DB.update('stores/' + r.targetId, { status: 'rejected' }); }
    await DB.update('reports/' + id, { status: 'closed' }); aReports(); } catch (e) { toast(x('error')); }
};
async function aSales() {
  const list = (await DB.list('sales', 500)).filter(s => !s.paid), by = {};
  list.forEach(s => { (by[s.teacherUid] = by[s.teacherUid] || { name: s.teacherName || s.teacherUid, total: 0, n: 0 }); by[s.teacherUid].total += s.teacherShare || 0; by[s.teacherUid].n++; });
  const keys = Object.keys(by);
  $p('admin-body').innerHTML = keys.length ? `<div class="space-y-3">${keys.map(k => row(`<div class="font-bold">${pEsc(by[k].name)}</div><div class="text-xs text-slate-500">${by[k].n} · ${x('due')} : <b>${fmtDA(by[k].total)}</b></div>`, btn(BTN.green, x('markPaid'), `DZP.payout('${k}')`))).join('')}</div>` : emptyBox();
}
DZP.payout = async function (uid) { try { const l = (await DB.where('sales', 'teacherUid', uid)).filter(s => !s.paid); for (const s of l) await DB.update('sales/' + s.id, { paid: true, paidAt: pNow() }); aSales(); } catch (e) { toast(x('error')); } };
async function aSettings() {
  $p('admin-body').innerHTML = `<div class="max-w-xl rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><div class="grid grid-cols-2 gap-x-3">${field('ps-store', x('openStore') + ' (DA / ' + x('storePerYear') + ')', 'number', PRICES.storeYear)}${field('ps-prem', x('premium') + ' (DA)', 'number', PRICES.marketPremium)}${field('ps-pct', 'Commission %', 'number', PRICES.commissionPct)}${field('ps-free', x('freeLeft'), 'number', PRICES.freeListings)}</div>${field('ps-info', x('payTitle') + ' (CCP / BaridiMob / Edahabia)', 'textarea', PRICES.payInfo)}<div class="flex justify-end">${btn(BTN.main, x('save'), 'DZP.saveSettings()')}</div></div>`;
}
DZP.saveSettings = async function () {
  const c = { storeYear: Number(val('ps-store')) || PDEF.storeYear, marketPremium: Number(val('ps-prem')) || PDEF.marketPremium, commissionPct: Math.min(90, Math.max(0, Number(val('ps-pct')) || 0)), freeListings: Math.max(0, Number(val('ps-free')) || 0), payInfo: val('ps-info') };
  try { await DB.set('config/pricing', c); PRICES = Object.assign({}, PDEF, c); toast(x('saved')); } catch (e) { toast(x('error')); }
};

// ======================= Navigation, initialisation =======================
DZP.refreshNav = async function () {
  const set = (id, t) => { const e = $p(id); if (e) e.textContent = t; };
  set('mnav-shop', x('navShop')); set('mnav-formations', x('navForm')); set('mnav-admin', x('navAdmin'));
  const isA = await DB.isAdmin(); if (window.DZNAV) DZNAV.admin(isA);
  const f = document.querySelector('footer'); if (f && !f.querySelector('#legal-link')) { const b = document.createElement('button'); b.id = 'legal-link'; b.className = 'block mx-auto mt-3 text-xs underline text-slate-400 hover:text-slate-600'; b.onclick = DZP.legal; f.appendChild(b); }
  const lb = $p('legal-link'); if (lb) lb.textContent = x('legal');
};
const _rwPro = window.renderHomeWidgets; window.renderHomeWidgets = function () { if (_rwPro) _rwPro(); DZP.refreshNav(); };
document.addEventListener('dz-auth', () => { DZP.refreshNav(); DZP.deepLink(); });
document.addEventListener('DOMContentLoaded', () => { DZP.refreshNav(); if (DB.mock) DZP.deepLink(); });
DZP.refreshNav();

})();

/* ================= v9 : navigation structurée, effets, interactions ================= */
(function () {
  'use strict';
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = () => window.currentLang || 'fr';
  const $ = id => document.getElementById(id);
  const DZFX = window.DZFX = { sound: localStorage.getItem('dz_sfx') !== '0', _xp: undefined, _rank: null, _last: 0 };

  // ---------------- Navigation en groupes ----------------
  const OWN = {
    formations: { fr: 'Formations', en: 'Courses', ar: 'الدورات' }, shop: { fr: 'Boutiques & Marché', en: 'Shops & Market', ar: 'المتاجر والسوق' }, admin: { fr: 'Admin', en: 'Admin', ar: 'الإدارة' }
  };
  const SHORT = { shop: { fr: 'Boutiques', en: 'Shops', ar: 'المتاجر' } };
  const NAV = [
    { id: 'home', sec: 'home', icon: 'fa-house' },
    { id: 'learn', icon: 'fa-graduation-cap', label: { fr: 'Apprendre', en: 'Learn', ar: 'تعلّم' }, items: [['academy', 'fa-book-open'], ['theory', 'fa-music'], ['maqamat', 'fa-mosque'], ['formations', 'fa-video']] },
    { id: 'practice', icon: 'fa-gamepad', label: { fr: 'Pratiquer', en: 'Practice', ar: 'تدرّب' }, items: [['instruments', 'fa-guitar'], ['arcade', 'fa-puzzle-piece'], ['games', 'fa-circle-question']] },
    { id: 'discover', icon: 'fa-compass', label: { fr: 'Découvrir', en: 'Discover', ar: 'اكتشف' }, items: [['songs', 'fa-compact-disc'], ['community', 'fa-users']] },
    { id: 'shop', sec: 'shop', icon: 'fa-store' },
    { id: 'admin', sec: 'admin', icon: 'fa-shield-halved', admin: true }
  ];
  const secLabel = (sec, short) => {
    if (SHORT[sec] && short) return SHORT[sec][L()] || SHORT[sec].fr;
    if (OWN[sec]) return OWN[sec][L()] || OWN[sec].fr;
    try { const n = I18N[L()].nav; return n[sec] || sec; } catch (e) { return sec; }
  };
  const groupOf = sec => (NAV.find(g => g.items && g.items.some(i => i[0] === sec)) || {}).id || sec;
  const DZNAV = window.DZNAV = {
    lang: null, isAdmin: false,
    build(force) {
      const row = document.querySelector('.mnav-row'); if (!row) return;
      if (!force && this.lang === L() && row.dataset.built) return;
      this.lang = L(); row.dataset.built = '1'; this.close();
      row.innerHTML = NAV.map(g => {
        const hidden = g.admin && !this.isAdmin ? ' hidden' : '';
        if (g.items) return `<button class="dz-nav-btn${hidden}" data-group="${g.id}" aria-haspopup="true" aria-expanded="false" onclick="DZNAV.toggle('${g.id}',this)"><i class="fa-solid ${g.icon}"></i><span>${g.label[L()] || g.label.fr}</span><i class="fa-solid fa-chevron-down dz-chev"></i></button>`;
        return `<button class="dz-nav-btn${hidden}" data-sec="${g.sec}" id="dznav-${g.id}" onclick="navigateTo('${g.sec}');DZNAV.close()"><i class="fa-solid ${g.icon}"></i><span class="dz-lbl-full">${secLabel(g.sec)}</span><span class="dz-lbl-short">${secLabel(g.sec, true)}</span></button>`;
      }).join('');
      this.mark(window.currentSection || 'home');
    },
    admin(v) { if (this.isAdmin !== !!v) { this.isAdmin = !!v; this.build(true); } },
    mark(sec) {
      const g = groupOf(sec);
      document.querySelectorAll('.dz-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.sec === sec || b.dataset.group === g));
      document.querySelectorAll('#dz-pop [data-sec]').forEach(b => b.classList.toggle('active', b.dataset.sec === sec));
    },
    close() { const p = $('dz-pop'); if (p) p.remove(); document.querySelectorAll('.dz-nav-btn[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false')); this._open = null; },
    toggle(id, btn) {
      if (this._open === id) { this.close(); return; }
      this.close(); const g = NAV.find(n => n.id === id); if (!g) return;
      const p = document.createElement('div'); p.id = 'dz-pop'; p.setAttribute('role', 'menu');
      p.innerHTML = g.items.map(i => `<button role="menuitem" data-sec="${i[0]}" class="dz-pop-item" onclick="navigateTo('${i[0]}');DZNAV.close()"><span class="dz-pop-ico"><i class="fa-solid ${i[1]}"></i></span><span>${secLabel(i[0])}</span></button>`).join('');
      document.body.appendChild(p);
      const r = btn.getBoundingClientRect(), mobile = innerWidth < 768;
      if (mobile) { p.classList.add('dz-sheet'); } else { p.style.top = (r.bottom + 8) + 'px'; p.style.left = Math.max(8, Math.min(innerWidth - 270, r.left + r.width / 2 - 130)) + 'px'; }
      btn.setAttribute('aria-expanded', 'true'); this._open = id; this.mark(window.currentSection || 'home');
    }
  };
  document.addEventListener('pointerdown', e => { if (DZNAV._open && !e.target.closest('#dz-pop') && !e.target.closest('.dz-nav-btn')) DZNAV.close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') DZNAV.close(); });
  const _nav = navigateTo; navigateTo = function (sec) { _nav.apply(this, arguments); DZNAV.mark(sec); DZNAV.close(); };
  const _rw = window.renderHomeWidgets; window.renderHomeWidgets = function () { if (_rw) _rw(); DZNAV.build(false); };

  // ---------------- Sons d'interface ----------------
  const SFX = { ok: [[660, 0], [880, 0.09]], bad: [[220, 0], [165, 0.1]], win: [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]], xp: [[988, 0], [1318, 0.08]], click: [[520, 0]] };
  DZFX.sfx = function (name) {
    if (!DZFX.sound) return;
    try {
      const ctx = getAudioCtx(); if (!ctx) return; const out = getMasterOut(ctx), t0 = ctx.currentTime;
      (SFX[name] || []).forEach(([f, d]) => {
        const o = ctx.createOscillator(), g = ctx.createGain(); o.type = name === 'bad' ? 'sawtooth' : 'triangle'; o.frequency.value = f;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = name === 'bad' ? 700 : 3200;
        g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(name === 'click' ? 0.05 : 0.16, t0 + d + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + (name === 'win' ? 0.32 : 0.2));
        o.connect(lp); lp.connect(g); g.connect(out); o.start(t0 + d); o.stop(t0 + d + 0.4);
      });
    } catch (e) { /* ignore */ }
  };
  DZFX.toggleSound = function () {
    DZFX.sound = !DZFX.sound; localStorage.setItem('dz_sfx', DZFX.sound ? '1' : '0');
    const b = $('sfx-btn'); if (b) { b.innerHTML = `<i class="fa-solid ${DZFX.sound ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`; b.setAttribute('aria-pressed', String(DZFX.sound)); }
    if (DZFX.sound) DZFX.sfx('ok');
  };
  const sb = () => { const b = $('sfx-btn'); if (b) b.innerHTML = `<i class="fa-solid ${DZFX.sound ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`; };

  // ---------------- Confettis et textes flottants ----------------
  let cv = null, cx = null, parts = [], raf = 0;
  const COLORS = ['#10b981', '#e6b422', '#d21034', '#ffffff', '#22d3ee', '#a78bfa'];
  function ensureCanvas() {
    if (cv) return; cv = document.createElement('canvas'); cv.id = 'dz-confetti'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); cx = cv.getContext('2d');
    const rs = () => { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }; rs(); addEventListener('resize', rs);
  }
  function loop() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 30);
    parts.forEach(p => { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.992; p.rot += p.vr; p.life--; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = Math.min(1, p.life / 25); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.6); cx.restore(); });
    if (parts.length) raf = requestAnimationFrame(loop); else { cancelAnimationFrame(raf); raf = 0; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  DZFX.confetti = function (x, y, n = 40, power = 1) {
    if (RM) return; ensureCanvas();
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (3 + Math.random() * 6) * power; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4 * power, g: 0.22, s: 5 + Math.random() * 6, c: COLORS[i % COLORS.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, life: 70 + Math.random() * 50 }); }
    if (!raf) raf = requestAnimationFrame(loop);
  };
  DZFX.float = function (text, x, y, cls) {
    const e = document.createElement('div'); e.className = 'dz-float ' + (cls || ''); e.textContent = text; e.style.left = x + 'px'; e.style.top = y + 'px'; document.body.appendChild(e); setTimeout(() => e.remove(), 1300);
  };
  const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  DZFX.good = function (el) { DZFX.sfx('ok'); const [x, y] = center(el); DZFX.confetti(x, y, 16, 0.55); el.classList.remove('dz-pop'); void el.offsetWidth; el.classList.add('dz-pop'); };
  DZFX.bad = function (el) { DZFX.sfx('bad'); el.classList.remove('dz-hit'); void el.offsetWidth; el.classList.add('dz-hit'); };
  DZFX.win = function () { DZFX.sfx('win'); DZFX.confetti(innerWidth / 2, innerHeight * 0.35, 90, 1.25); };

  // ---------------- Compteur d'XP animé dans l'en-tête ----------------
  const _uds = updateDashboardStats;
  updateDashboardStats = function () { _uds.apply(this, arguments); try { DZFX.xpUpdate(); } catch (e) { /* ignore */ } };
  DZFX.xpUpdate = function () {
    const xp = userState.xp, n = $('xp-chip-n'), rk = $('xp-chip-rank'), chip = $('xp-chip'); if (!n || typeof dzRank !== 'function') return;
    const r = dzRank(xp), name = r.cur[L()] || r.cur.fr, prev = DZFX._xp, fresh = Date.now() - DZFX._last < 4000;
    if (rk) rk.textContent = name;
    if (prev === undefined || xp === prev) { n.textContent = xp; DZFX._xp = xp; DZFX._rank = r.cur.min; return; }
    const from = prev, t0 = performance.now(), dur = RM ? 1 : 700; DZFX._xp = xp;
    const step = t => { const k = Math.min(1, (t - t0) / dur); n.textContent = Math.round(from + (xp - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
    if (xp > prev && fresh && chip) {
      chip.classList.remove('dz-bump'); void chip.offsetWidth; chip.classList.add('dz-bump'); const [cx2, cy2] = center(chip); DZFX.float('+' + (xp - prev) + ' XP', cx2, cy2 + 10, 'xp'); DZFX.sfx('xp');
      if (DZFX._rank !== null && r.cur.min > DZFX._rank) { DZFX.win(); if (typeof showToast === 'function') showToast('🏅 ' + name); }
    }
    DZFX._rank = r.cur.min;
  };

  // ---------------- Interactions globales : ondulation, projecteur, entrée en cascade ----------------
  ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, () => { DZFX._last = Date.now(); }, true));
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('button'); if (!b || b.disabled || RM) return;
    if (!b.closest('#arcade-root, #quiz-box, #shop-root, #form-root, #admin-root, header, .mnav-row, #dz-pop')) return;
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative'; b.style.overflow = 'hidden';
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.6, s = document.createElement('span'); s.className = 'dz-ripple';
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`; b.appendChild(s); setTimeout(() => s.remove(), 650);
  }, true);
  let sp = 0;
  document.addEventListener('pointermove', e => {
    if (sp || RM) return; const c = e.target.closest && e.target.closest('.studio-card,.rgb-border-card,.arcade-game-card'); if (!c) return;
    sp = requestAnimationFrame(() => { sp = 0; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  }, { passive: true });

  // ---------------- Retour visuel dans les jeux et les quiz ----------------
  function gameWatch() {
    const roots = ['arcade-root', 'quiz-box'].map($).filter(Boolean); if (!roots.length) return;
    let bar = $('dz-progress'); if (!bar) { bar = document.createElement('div'); bar.id = 'dz-progress'; bar.innerHTML = '<i></i>'; document.body.appendChild(bar); }
    const upd = () => {
      const st = document.querySelector('#arcade-root .arcade-play-stat, #quiz-box .dz-q-count'); let m = null;
      if (st) m = st.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (!m) { const t = document.querySelector('#quiz-box .rounded-full.border'); if (t) m = t.textContent.match(/(\d+)\s*\/\s*(\d+)/); }
      bar.classList.toggle('on', !!m && (window.currentSection === 'arcade' || window.currentSection === 'games')); if (m) bar.firstChild.style.width = (Math.max(0, +m[1] - 1) / +m[2] * 100) + '%';
    };
    const mo = new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'attributes') {
          const b = m.target; if (b.tagName !== 'BUTTON') continue; const old = (m.oldValue || '').split(/\s+/), now = Array.from(b.classList), added = t => now.includes(t) && !old.includes(t);
          if (added('bg-emerald-500') || added('correct')) DZFX.good(b); else if (added('bg-rose-500') || added('wrong')) DZFX.bad(b);
        } else m.addedNodes.forEach(n => { if (n.nodeType === 1 && /🏆/.test(n.textContent || '') && n.textContent.length < 1500) DZFX.win(); });
      }
      upd();
    });
    roots.forEach(r => mo.observe(r, { subtree: true, childList: true, attributes: true, attributeOldValue: true, attributeFilter: ['class'] }));
  }

  function init() {
    DZNAV.build(true); sb(); gameWatch(); try { DZFX.xpUpdate(); } catch (e) { /* ignore */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
