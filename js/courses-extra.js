/* DZ Music — Cours supplémentaires de l'Académie.
   tier : 'base' (leçons de base) · 'adv' (leçons avancées) · 'pro' (cours professionnels)
   unlockXp : XP à atteindre sur le site pour ouvrir le cours (cours fermés). */
(function () {
  const GRAD = {
    base:'from-sky-500 via-cyan-500 to-blue-600',
    adv:'from-indigo-500 via-violet-500 to-purple-600',
    pro:'from-amber-500 via-orange-500 to-rose-600',
    maq:'from-amber-500 via-orange-500 to-emerald-600'
  };
  const LV = {
    base:n => ({fr:`Leçon de base • ${n}`, en:`Basic lesson • ${n}`, ar:`درس أساسي • ${n}`}),
    adv:n => ({fr:`Leçon avancée • ${n}`, en:`Advanced lesson • ${n}`, ar:`درس متقدم • ${n}`}),
    pro:n => ({fr:`Cours professionnel • ${n}`, en:`Professional course • ${n}`, ar:`دورة احترافية • ${n}`}),
    maq:n => ({fr:`Maqâmât • ${n}`, en:`Maqamat • ${n}`, ar:`مقامات • ${n}`})
  };
  function C(o) {
    return {
      id:o.id, cat:o.cat || 'INT', tier:o.tier, maq:!!o.maq, icon:o.icon, gradient:GRAD[o.maq && o.tier !== 'pro' ? 'maq' : o.tier],
      photo:null, unlockXp:o.unlockXp || 0, xp:o.tier === 'pro' ? 80 : 50, quiz:o.quiz || null,
      level:LV[o.maq && o.tier === 'base' ? 'maq' : o.tier](o.lv),
      title:{fr:o.t}, summary:{fr:o.s},
      chapters:{fr:o.ch.map(c => ({h:c[0], p:c[1]}))}
    };
  }

  window.EXTRA_COURSES = [

  /* ───────────── LEÇONS DE BASE ───────────── */
  C({id:'lire-la-portee', tier:'base', lv:'Lecture', icon:'fa-music', quiz:'bases',
    t:'Lire la portée : clés, lignes supplémentaires et registres',
    s:'Apprendre à situer chaque note : clé de Sol, clé de Fa, clé d’Ut, lignes supplémentaires et méthode de lecture progressive.',
    ch:[
      ['1. La portée et les clés','La portée compte 5 lignes et 4 interlignes, numérotées de bas en haut. Sans clé, aucune note n’a de nom : c’est la clé qui fixe la référence. La clé de Sol entoure de sa spirale la 2e ligne, qui devient Sol4. La clé de Fa encadre la 4e ligne de ses deux points : c’est le Fa3. La clé d’Ut indique l’emplacement du Do ; elle sert surtout à l’alto (3e ligne).'],
      ['2. Lignes supplémentaires et octaves','Quand une note dépasse la portée, on ajoute de courts traits appelés lignes supplémentaires. Le Do central du piano (C4 en notation scientifique) s’écrit sur une ligne supplémentaire sous la portée en clé de Sol et au-dessus en clé de Fa : c’est le point de rencontre des deux mains. Attention : certains pays appellent ce Do « Do3 », d’autres « Do4 » ; la hauteur reste la même.'],
      ['3. Le piano : deux clés, une grande portée','Le piano utilise la clé de Sol pour la main droite et la clé de Fa pour la main gauche, réunies par une accolade. Mémorise trois repères : le Sol sur la 2e ligne (clé de Sol), le Do central, et le Fa sur la 4e ligne (clé de Fa). À partir d’un repère, on lit par intervalles : note voisine, saut de tierce, de quinte… plutôt qu’en nommant chaque note.'],
      ['4. Méthode de lecture progressive','Chaque jour, 5 minutes suffisent : repère la clé, l’armure et la mesure ; frappe d’abord le rythme ; lis les notes à voix haute sans jouer ; puis joue lentement, mains séparées, sans t’arrêter. Utilise le Piano Virtuel et l’éditeur de portée du site pour vérifier ce que tu lis, et augmente progressivement la vitesse.']
    ]}),

  C({id:'alterations-gammes-armures', tier:'base', lv:'Gammes', icon:'fa-hashtag', quiz:'bases',
    t:'Altérations, gammes majeures et armures',
    s:'Dièses, bémols, bécarres, formule de la gamme majeure et construction des armures.',
    ch:[
      ['1. Dièse, bémol, bécarre','Le dièse (♯) hausse une note d’un demi-ton, le bémol (♭) l’abaisse d’un demi-ton, le bécarre (♮) annule une altération précédente. Une altération écrite devant une note (altération accidentelle) vaut jusqu’à la barre de mesure. Le double dièse (𝄪) hausse d’un ton, le double bémol (𝄫) abaisse d’un ton : Fa𝄪 sonne comme Sol.'],
      ['2. Construire une gamme majeure','Toute gamme majeure suit la même formule en tons : T – T – ½ – T – T – T – ½. Les deux demi-tons se trouvent entre les degrés 3-4 et 7-8. Exemple en Sol majeur : Sol – La – Si – Do – Ré – Mi – Fa♯. Le Fa doit être haussé pour retrouver le demi-ton entre le 7e degré et la tonique. Une gamme est formée de deux tétracordes identiques (T – T – ½) reliés par un ton.'],
      ['3. Les armures','L’armure regroupe en début de portée les altérations de la tonalité. Les dièses apparaissent toujours dans cet ordre : Fa – Do – Sol – Ré – La – Mi – Si. Les bémols suivent l’ordre inverse : Si – Mi – La – Ré – Sol – Do – Fa. Astuce : avec des dièses, la tonique est un demi-ton au-dessus du dernier dièse ; avec des bémols, c’est l’avant-dernier bémol qui donne la tonalité (sauf Fa majeur, à un seul bémol).'],
      ['4. Tableau de mémorisation','0 altération : Do majeur · 1♯ : Sol · 2♯ : Ré · 3♯ : La · 4♯ : Mi · 5♯ : Si · 1♭ : Fa · 2♭ : Si♭ · 3♭ : Mi♭ · 4♭ : La♭ · 5♭ : Ré♭. Chaque armure sert aussi à une tonalité mineure relative (une tierce mineure sous la majeure). Le cercle des quintes de l’Académie te donne la vue d’ensemble.']
    ]}),

  C({id:'gammes-mineures', tier:'base', lv:'Gammes', icon:'fa-moon', quiz:'gammes',
    t:'Les trois gammes mineures (naturelle, harmonique, mélodique)',
    s:'Comprendre le mode mineur, ses trois formes et quand les utiliser en mélodie et en harmonie.',
    ch:[
      ['1. La gamme mineure naturelle','Elle partage l’armure de sa majeure relative et commence sur le 6e degré de celle-ci : La mineur ↔ Do majeur. Sa formule : T – ½ – T – T – ½ – T – T. Sa tierce mineure donne la couleur plus sombre. Elle correspond au mode éolien et ressemble au maqâm Nahawand.'],
      ['2. La gamme mineure harmonique','On hausse le 7e degré d’un demi-ton : La – Si – Do – Ré – Mi – Fa – Sol♯ – La. On obtient une vraie sensible, nécessaire à l’accord de dominante majeur (Mi7 en La mineur), mais aussi une seconde augmentée (Fa – Sol♯, 3 demi-tons) qui donne une couleur « orientale » très reconnaissable.'],
      ['3. La gamme mineure mélodique','En montant, on hausse les 6e et 7e degrés : La – Si – Do – Ré – Mi – Fa♯ – Sol♯ – La. Cela adoucit le saut de seconde augmentée de l’harmonique. En musique classique, on redescend avec la gamme naturelle ; en jazz, on conserve la forme ascendante dans les deux sens.'],
      ['4. Quand utiliser quoi ?','Pour une mélodie, la naturelle et la mélodique sont les plus souples. Pour construire des accords, la harmonique fournit la dominante (V). Entraîne-toi : improvise sur Am – Dm – E7 en passant d’une gamme à l’autre et écoute l’effet de Sol♮ et de Sol♯ sur l’accord de Mi7.']
    ]}),

  C({id:'rythme-subdivisions-syncopes', tier:'base', lv:'Rythme', icon:'fa-drum-steelpan', quiz:'rythme',
    t:'Pulsation, subdivisions, syncopes et contretemps',
    s:'Différencier pulsation, rythme et tempo ; compter les subdivisions ; jouer des syncopes et contretemps avec précision.',
    ch:[
      ['1. Pulsation, rythme, tempo','La pulsation est le battement régulier, comme un pas. Le rythme est l’organisation des durées sur cette pulsation. Le tempo est la vitesse de la pulsation, en battements par minute (BPM). Pour convertir : durée d’un temps (ms) = 60 000 ÷ BPM. À 120 BPM, un temps dure 500 ms ; à 90 BPM, environ 667 ms.'],
      ['2. Les subdivisions','Chaque temps peut se découper en 2 (binaire : croches, doubles-croches) ou en 3 (ternaire : triolets). Compte « 1 et 2 et 3 et 4 et » pour les croches, et « 1 e et a » pour les doubles-croches. Entraîne-toi au métronome en changeant de subdivision tous les 4 temps.'],
      ['3. Syncope et contretemps','Une syncope est une note qui commence sur un temps faible (ou une partie faible du temps) et se prolonge sur le temps fort suivant. Un contretemps est une note placée sur le temps faible, entourée de silences sur les temps forts : il fait « respirer » le rythme, comme le skank du reggae.'],
      ['4. S’entraîner efficacement','Frappe le rythme avec les mains en marquant la pulsation du pied. Commence lentement (60 BPM), vise la régularité avant la vitesse, puis monte de 5 BPM seulement quand c’est propre. Le métronome du site propose aussi des rythmes algériens pour travailler le groove.']
    ]}),

  C({id:'accorder-entretenir', tier:'base', lv:'Pratique', icon:'fa-screwdriver-wrench', quiz:'instruments',
    t:'S’accorder, entretenir et bien tenir son instrument',
    s:'Les gestes de base pour jouer juste, protéger son instrument et éviter les douleurs.',
    ch:[
      ['1. Principe de l’accordage','Accorder, c’est régler la tension d’une corde pour qu’elle vibre à la fréquence voulue. La référence mondiale est le La4 à 440 Hz. Avec l’accordeur micro du site, joue la corde à vide, observe la note détectée et ajuste jusqu’à l’indicateur « juste ». Accorde toujours en montant vers la note : si tu es trop haut, redescends puis remonte.'],
      ['2. La guitare','L’accordage standard est Mi2 – La2 – Ré3 – Sol3 – Si3 – Mi4. Méthode à l’oreille : le Mi grave au 5e fret donne le La de la corde voisine, et ainsi de suite ; seule exception, entre Sol et Si on appuie au 4e fret. Vérifie ensuite avec des accords.'],
      ['3. Oud, mandole et autres cordes','L’accordage du oud ou de la mandole varie selon l’école, le répertoire et l’instrument. Demande à ton professeur, ou à un joueur de ta région, la référence à utiliser, puis fixe-la avec l’accordeur. Les cordes neuves se détendent : accorde-les plusieurs fois par jour pendant les premiers jours, sans forcer.'],
      ['4. Entretien et posture','Garde ton instrument à l’abri du soleil, de la chaleur et de l’humidité (autour de 40 à 55 % d’humidité est idéal pour le bois). Range-le dans un étui ou une housse. Change les cordes régulièrement. Garde les épaules détendues, le dos droit, fais des pauses toutes les 20 à 30 minutes pour éviter tendinites et tensions.']
    ]}),

  C({id:'nuances-tempi-vocabulaire', tier:'base', lv:'Lecture', icon:'fa-book-open', quiz:'rythme',
    t:'Nuances, tempi, articulations et vocabulaire italien',
    s:'Comprendre les indications d’expression d’une partition : pp à ff, Largo à Presto, staccato, legato…',
    ch:[
      ['1. Les nuances','Du plus doux au plus fort : pp (pianissimo), p (piano), mp, mf (mezzo-forte), f (forte), ff (fortissimo). Un crescendo (<) augmente progressivement le volume, un decrescendo ou diminuendo (>) le diminue. sfz (sforzando) marque un accent brusque.'],
      ['2. Les indications de tempo','Largo (très lent, ~40–60 BPM), Adagio (~66–76), Andante (« en marchant », ~76–108), Moderato (~108–120), Allegro (rapide, ~120–156), Vivace (~156–176), Presto (très rapide, ~168–200). Ces valeurs sont indicatives : elles donnent un caractère autant qu’une vitesse.'],
      ['3. Les articulations','Staccato (point) : note courte et détachée. Legato (liaison) : notes liées. Tenuto : note tenue pleine valeur. Accent (>) : attaque marquée. Point d’orgue (𝄐) : durée libre. Chaque articulation change le caractère de la phrase autant que les notes.'],
      ['4. Termes d’expression courants','rit. (ritardando) : ralentir · accel. : accélérer · a tempo : revenir au tempo · rubato : tempo souple · dolce : doux · cantabile : chantant · espressivo : expressif · con fuoco : avec feu. Apprends-les au fil de tes lectures : une partition se lit avec les yeux autant qu’avec les oreilles.']
    ]}),

  C({id:'intro-maqamat', tier:'base', lv:'Introduction', icon:'fa-mosque', cat:'DZ', maq:true, quiz:'maqamat',
    t:'Introduction aux maqâmât : jins, qarar, ghammaz, sayr',
    s:'Les notions indispensables pour entrer dans la musique modale arabe et algérienne.',
    ch:[
      ['1. Qu’est-ce qu’un maqâm ?','Le mot maqâm signifie « lieu », « station ». En musique, c’est un mode mélodique : un ensemble de notes, mais aussi des habitudes mélodiques, des notes importantes et un caractère émotionnel. Certaines notes sont jouées au quart de ton (½♭), à mi-chemin entre le bémol et le naturel. C’est ce qui donne aux maqâmât leur couleur unique, impossible à reproduire sur un piano tempéré.'],
      ['2. Le jins : la brique de base','Un jins (pluriel ajnâs) est un petit groupe de 3 à 5 notes. Un maqâm se construit en superposant généralement deux ajnâs : un jins principal sur la tonique et un jins complémentaire sur la quinte ou la quarte. Apprendre un maqâm, c’est apprendre ses ajnâs.'],
      ['3. Qarar, ghammaz et sayr','Le qarar est la note de repos principale, celle sur laquelle on conclut. Le ghammaz est la note de pivot, souvent la dominante, qui structure la mélodie. Le sayr est le chemin mélodique typique : par où commencer, où monter, où revenir. Deux maqâmât peuvent avoir presque les mêmes notes et pourtant un sayr très différent.'],
      ['4. Comment écouter et apprendre','Chante d’abord le jins principal en laissant la voix trouver le quart de ton, puis joue-le. Utilise le Laboratoire des Maqâmât du site pour entendre les gammes en montée et en descente, et compare deux maqâmât proches. Ce cours ouvre la porte aux fiches détaillées : Rast, Bayati, Hijaz, Nahawand, Sikah, Kurd, Saba et Ajam.']
    ]}),

  /* ───────────── LEÇONS AVANCÉES ───────────── */
  C({id:'modes-grecs', tier:'adv', lv:'Modes', icon:'fa-compass-drafting', quiz:'gammes',
    t:'Les modes : ionien, dorien, phrygien, lydien, mixolydien, éolien, locrien',
    s:'Sept couleurs à partir d’une même gamme : construction, caractère et usages, avec les parallèles dans les maqâmât.',
    ch:[
      ['1. Un mode, c’est la même gamme vue d’ailleurs','Si l’on joue les notes blanches du piano en commençant par chaque note, on obtient sept modes : Do ionien, Ré dorien, Mi phrygien, Fa lydien, Sol mixolydien, La éolien, Si locrien. Ils ont les mêmes notes mais des centres différents, donc des couleurs différentes. Leurs noms viennent du Moyen Âge et ne correspondent pas aux modes de la Grèce antique.'],
      ['2. Les caractères','Ionien = majeur. Éolien = mineur naturel. Dorien = mineur avec sixte majeure (Ré – Mi – Fa – Sol – La – Si – Do), souvent « cool » et jazzy. Phrygien = mineur avec seconde mineure (Mi – Fa…), sombre et très flamenco. Lydien = majeur avec quarte augmentée (Fa – Sol – La – Si), rêveur et lumineux. Mixolydien = majeur avec septième mineure, typique du rock et du blues. Locrien = quinte diminuée, instable.'],
      ['3. Comparer à partir de la même tonique','Sur Do : ionien (aucune altération) · dorien (♭3, ♭7) · phrygien (♭2, ♭3, ♭6, ♭7) · lydien (♯4) · mixolydien (♭7) · éolien (♭3, ♭6, ♭7) · locrien (♭2, ♭3, ♭5, ♭6, ♭7). Chante chaque mode sur un bourdon (la note Do répétée) : la couleur apparaît immédiatement.'],
      ['4. Usages et liens avec les maqâmât','Ré dorien est la base de « So What » de Miles Davis. Le mixolydien irrigue le rock. Les parallèles avec les maqâmât sont utiles mais approximatifs : Ajam ≈ ionien, Nahawand ≈ éolien, Kurd ≈ phrygien. Le maqâm garde toujours ses ajnâs, ses notes de repos et ses micro-intervalles propres.']
    ]}),

  C({id:'accords-septieme-extensions', tier:'adv', lv:'Harmonie', icon:'fa-layer-group', quiz:'harmonie',
    t:'Accords de septième, neuvième et extensions',
    s:'Construire, nommer et utiliser les accords de 4 sons et leurs extensions pour enrichir tes progressions.',
    ch:[
      ['1. Les accords de quatre sons','On ajoute une tierce au-dessus d’une triade. Cmaj7 : Do – Mi – Sol – Si. C7 (dominante) : Do – Mi – Sol – Si♭. Cm7 : Do – Mi♭ – Sol – Si♭. Cm7♭5 (demi-diminué) : Do – Mi♭ – Sol♭ – Si♭. Cdim7 : Do – Mi♭ – Sol♭ – La. Chaque couleur a sa fonction : le C7 appelle la résolution vers Fa, le Cmaj7 est stable et rêveur.'],
      ['2. Les septièmes sur la gamme de Do majeur','En empilant les tierces sur chaque degré, on obtient : Cmaj7 – Dm7 – Em7 – Fmaj7 – G7 – Am7 – Bm7♭5. Retiens la logique : deux accords majeurs 7 (I et IV), un accord de dominante (V), trois mineurs 7 (ii, iii, vi) et un demi-diminué (vii).'],
      ['3. Les extensions : 9, 11, 13','On continue d’empiler des tierces : la 9 est la seconde jouée à l’octave, la 11 la quarte, la 13 la sixte. Cmaj9 : Do – Mi – Sol – Si – Ré. Sur un accord majeur, la 11 naturelle frotte avec la tierce : on préfère la ♯11. Sur un accord de dominante, on joue souvent la 9 et la 13.'],
      ['4. Renversements, sus et add','Le renversement place une autre note à la basse : C/E est le 1er renversement. Csus2 et Csus4 remplacent la tierce par la seconde ou la quarte ; Cadd9 ajoute la neuvième sans septième ; C6 ajoute la sixte. Au piano jazz, la main gauche joue souvent seulement la tierce et la septième (shell voicing) pour laisser la place à la mélodie.']
    ]}),

  C({id:'harmonie-fonctionnelle', tier:'adv', lv:'Harmonie', icon:'fa-diagram-successor', quiz:'harmonie',
    t:'Harmonie fonctionnelle : degrés, cadences et dominantes secondaires',
    s:'Analyser une progression, anticiper la tension-résolution et enrichir une grille grâce aux dominantes secondaires et aux emprunts modaux.',
    ch:[
      ['1. Trois fonctions','Les accords d’une tonalité se regroupent en trois fonctions : tonique (I, vi, iii) = repos ; sous-dominante (IV, ii) = départ ; dominante (V, vii°) = tension qui appelle la tonique. Une bonne progression raconte une histoire : repos → départ → tension → retour.'],
      ['2. Les cadences','Parfaite : V – I (conclusion). Plagale : IV – I (« amen »). Demi-cadence : s’arrête sur le V (suspense). Rompue : V – vi (surprise). Andalouse : i – ♭VII – ♭VI – V (en La mineur : Am – G – F – E), reconnaissable dans le flamenco et beaucoup de musiques de la Méditerranée.'],
      ['3. Les dominantes secondaires','On peut « tonifier » n’importe quel accord en le faisant précéder de sa propre dominante. En Do majeur : D7 → G (V7/V), A7 → Dm (V7/ii), E7 → Am (V7/vi). La note altérée (Fa♯ dans D7) crée une couleur passagère hors de la tonalité, sans modulation durable.'],
      ['4. Emprunts modaux et analyse','Emprunter au mode mineur parallèle (Fm, B♭, A♭ en Do majeur) donne une teinte nostalgique. Pour analyser un morceau : repère la tonalité, chiffre les accords en degrés romains (I – V – vi – IV…), note les cadences, puis cherche les accords « étrangers » à la tonalité.']
    ]}),

  C({id:'modulation-transposition', tier:'adv', lv:'Harmonie', icon:'fa-arrow-right-arrow-left', quiz:'gammes',
    t:'Modulation et transposition',
    s:'Changer de tonalité proprement : transposer pour un chanteur ou un instrument, moduler dans une composition.',
    ch:[
      ['1. Transposer','Transposer, c’est déplacer toute une mélodie en conservant les intervalles. Pour passer de Do à Ré, on monte tout d’un ton : Do → Ré, Mi → Fa♯, Sol → La. On transpose pour adapter une chanson à une voix, ou pour des instruments transpositeurs : la clarinette en Si♭ sonne un ton plus bas que la note écrite, le saxophone alto en Mi♭ sonne une sixte majeure plus bas.'],
      ['2. Modulation et emprunt','Une modulation installe durablement une nouvelle tonalité : on confirme avec une cadence parfaite dans la nouvelle tonalité. Un emprunt, lui, est passager. La différence tient à la durée et à la confirmation.'],
      ['3. Les techniques de modulation','L’accord pivot appartient aux deux tonalités : Am est vi en Do majeur et ii en Sol majeur. La modulation par dominante utilise le V de la nouvelle tonalité. La modulation enharmonique réécrit un accord (ex. sixte augmentée ↔ dominante). La modulation directe saute simplement à la nouvelle tonalité, comme la montée d’un ton en fin de chanson pop.'],
      ['4. Tonalités voisines','Les tonalités les plus proches partagent presque toutes leurs notes : la dominante (Sol), la sous-dominante (Fa), le relatif mineur (La mineur), puis leurs voisines. Le cercle des quintes est la carte de ces proximités et la meilleure aide-mémoire pour choisir une modulation naturelle.']
    ]}),

  C({id:'rythmes-du-monde', tier:'adv', lv:'Rythme', icon:'fa-earth-africa', quiz:'rythme',
    t:'Rythmes du monde : mesures composées, polyrythmie et clave',
    s:'6/8, 12/8, 7/8, aksak, 3 contre 2 et clave : explorer le rythme au-delà du 4/4.',
    ch:[
      ['1. Mesures simples et composées','Dans une mesure simple (2/4, 3/4, 4/4), chaque temps se divise en 2. Dans une mesure composée (6/8, 9/8, 12/8), chaque temps se divise en 3. Le 6/8 se ressent en 2 temps ternaires, le 12/8 en 4 temps ternaires : on le retrouve dans le blues lent, le gospel et la musique gnawa.'],
      ['2. Mesures irrégulières et aksak','Le 5/4 ou le 7/8 se découpent en groupes inégaux : 7/8 = 2+2+3 ou 3+2+2. Le rythme aksak (« boiteux » en turc) associe des groupes de 2 et de 3, comme 9/8 = 2+2+2+3. On l’entend dans les Balkans, en Turquie et dans plusieurs musiques du Proche-Orient.'],
      ['3. Polyrythmie et hémiole','Une polyrythmie superpose deux cycles différents : 3 contre 2, 4 contre 3. L’hémiole alterne groupes de 2 et de 3 sur la même durée (6/8 qui se ressent en 3/4). C’est le cœur de nombreuses musiques d’Afrique de l’Ouest et d’Amérique latine.'],
      ['4. La clave','La clave est un motif de cinq frappes sur 16 pulsations qui sert de référence aux autres instruments : clave 3-2 ou 2-3. Elle structure le son cubain, la salsa et l’afro-jazz. En l’écoutant, on repère comment le rythme tout entier « respire » autour d’un cycle. Compare avec les rythmes algériens du métronome du site.']
    ]}),

  C({id:'iqaat-arabes-algeriens', tier:'adv', lv:'Rythme', icon:'fa-drum', cat:'DZ', quiz:'algerie',
    t:'Les iqâ’ât : cycles rythmiques arabes et algériens',
    s:'Comprendre le dum et le tak, les grands cycles (maqsum, baladi, saïdi, samaï) et les rythmes des noubas et du chaâbi.',
    ch:[
      ['1. Qu’est-ce qu’un iqâ’ ?','Un iqâ’ (pluriel iqâ’ât) est un cycle rythmique qui se répète. Il se joue avec deux sons principaux : le dum (frappe au centre de la peau, grave) et le tak (frappe au bord, sec et aigu), complétés par des « ka » ou des frottements. Chaque cycle a son nom et son caractère.'],
      ['2. Les cycles courants','Le maqsum (4/4) s’écrit par exemple : dum – tak – _ – tak – dum – _ – tak – _ ; il accompagne énormément de chansons. Le baladi, le saïdi (cycles égyptiens) et le samaï thaqîl (10 temps) sont des classiques du répertoire arabe. À toi de les écouter en boucle pour sentir où tombent les dum et les tak.'],
      ['3. Dans la musique algérienne','La nouba enchaîne des mouvements de rythme et de tempo différents : m’çaddar (ample), btayhi (lent), derdj (marqué), puis insiraf et khlâs, qui accélèrent jusqu’à la conclusion. Le chaâbi s’appuie surtout sur des cycles à 4 temps et à 6/8, le gnawa sur des cycles ternaires envoûtants, le raï sur des grooves modernes autour de la derbouka et de la batterie.'],
      ['4. S’entraîner à la derbouka','Commence par le dum (main dominante au centre) et le tak (bout des doigts au bord). Joue-les sur 4 temps réguliers, puis combine-les en maqsum à 60 BPM. Utilise le métronome du site avec un rythme algérien et enregistre-toi pour vérifier la régularité.']
    ]}),

  /* ───────────── COURS PROFESSIONNELS (fermés) ───────────── */
  C({id:'acoustique-psychoacoustique', tier:'pro', lv:'Science du son', icon:'fa-wave-square', unlockXp:500, quiz:'production',
    t:'Acoustique et psychoacoustique du musicien',
    s:'Série harmonique, timbre, enveloppe, battements, masquage et courbes d’audition : comprendre ce que l’on entend vraiment.',
    ch:[
      ['1. La série harmonique','Un son musical est la somme d’une fondamentale et de ses harmoniques, dont les fréquences sont des multiples entiers : f, 2f, 3f, 4f… Pour un La à 110 Hz : 110, 220 (octave), 330 (quinte), 440 (double octave), 550 (tierce majeure)… Les harmoniques expliquent pourquoi la quinte et l’octave sonnent « pures » et pourquoi chaque instrument a sa couleur.'],
      ['2. Timbre et enveloppe','Le timbre dépend du spectre (quelles harmoniques et à quelle force) et de l’enveloppe : attaque, déclin, maintien, relâchement (ADSR). Une corde pincée a une attaque rapide et un déclin long ; un violon peut tenir le son. Ce sont ces paramètres que les synthétiseurs modélisent.'],
      ['3. Battements et accordage','Deux sons très proches en fréquence produisent des battements : une pulsation d’intensité dont la vitesse égale l’écart des fréquences. À 440 Hz et 443 Hz, on entend 3 battements par seconde. Les accordeurs de piano écoutent ces battements pour régler les intervalles.'],
      ['4. Psychoacoustique','L’oreille perçoit 20 Hz à 20 kHz, mais pas de façon égale : les courbes isosoniques de Fletcher-Munson montrent qu’à faible volume, on entend moins bien les graves et les aigus. Le masquage fait qu’un son fort cache un son proche en fréquence : c’est la base du mixage et de la compression MP3.']
    ]}),

  C({id:'metier-droits-distribution', tier:'pro', lv:'Carrière', icon:'fa-briefcase', cat:'DZ', unlockXp:500, quiz:'production',
    t:'Le métier : droits d’auteur, ONDA et distribution',
    s:'Protéger ses œuvres, comprendre les droits d’auteur et voisins et distribuer sa musique sur les plateformes.',
    ch:[
      ['1. Droits d’auteur et droits voisins','Le droit d’auteur protège l’auteur et le compositeur d’une œuvre dès sa création. Les droits voisins protègent les artistes-interprètes, les producteurs de phonogrammes et les organismes de radiodiffusion. Une chanson publiée suppose donc des droits sur le texte, la musique, l’enregistrement et l’interprétation.'],
      ['2. En Algérie : l’ONDA','L’Office National des Droits d’Auteur et Droits Voisins (ONDA) est l’organisme algérien chargé de la gestion et de la protection de ces droits. Renseigne-toi directement auprès de l’ONDA sur les conditions d’adhésion, les démarches de dépôt d’une œuvre et les tarifs actuels : les procédures évoluent.'],
      ['3. Identifier et distribuer','Chaque enregistrement reçoit un code ISRC et chaque œuvre peut recevoir un code ISWC, utiles pour suivre les écoutes et les revenus. Pour être sur les plateformes (Spotify, YouTube Music, Deezer…), on passe en général par un distributeur numérique ; compare leurs conditions, leurs commissions et leurs délais avant de choisir.'],
      ['4. Construire sa carrière','Prépare un fichier master propre (WAV 24 bits), une pochette, des métadonnées exactes et un court texte de présentation. Vérifie toujours le contrat avant de signer : durée, territoire, pourcentage des revenus, droits cédés. Le projet DZ Music a justement une logique de partage de revenus avec ses créateurs.']
    ]}),

  C({id:'reharmonisation-substitutions', tier:'pro', lv:'Harmonie', icon:'fa-shuffle', unlockXp:700, quiz:'harmonie',
    t:'Reharmonisation et substitutions',
    s:'Transformer une grille : substitution tritonique, accords de passage, II–V enchaînés, échanges modaux.',
    ch:[
      ['1. Pourquoi reharmoniser ?','Reharmoniser, c’est changer les accords d’une mélodie sans toucher à la mélodie elle-même. On cherche plus de mouvement, une basse plus chantante ou une couleur différente. La règle d’or : les notes de la mélodie doivent rester cohérentes avec les nouveaux accords.'],
      ['2. La substitution tritonique','Un accord de dominante X7 peut être remplacé par l’accord X7 situé à un triton. G7 (Sol – Si – Ré – Fa) devient D♭7 (Ré♭ – Fa – La♭ – Do♭) : les deux accords partagent la même paire Si/Fa. Résultat : au lieu de G7 → Cmaj7, on obtient D♭7 → Cmaj7 avec une basse qui descend par demi-ton.'],
      ['3. II–V insérés et accords de passage','On peut faire précéder n’importe quel accord cible de son II–V : avant Cmaj7, on joue Dm7 – G7. On peut aussi relier deux accords par un accord diminué de passage ou par un accord chromatique. Enchaîner plusieurs II–V descendants crée la chute harmonique typique du jazz.'],
      ['4. Échanges modaux et méthode','En Do majeur, remplace F par Fm (échange modal) pour une couleur nostalgique, ou C par Cmaj7 pour plus de douceur. Méthode : écris la mélodie, chiffre les accords d’origine, marque les points forts, puis teste une substitution à la fois en l’écoutant avant de la garder.']
    ]}),

  C({id:'analyse-formelle', tier:'pro', lv:'Analyse', icon:'fa-chart-gantt', unlockXp:700, quiz:'histoire',
    t:'Analyse musicale : formes et architecture',
    s:'Lire la structure d’une œuvre : binaire, ternaire, rondo, sonate, variations et forme chanson.',
    ch:[
      ['1. Trois niveaux d’analyse','Analyser une œuvre, c’est la lire à plusieurs échelles. Niveau formel : parties et enchaînements. Niveau harmonique : tonalités, cadences, modulations. Niveau mélodique et rythmique : motifs, développement, variations. Commence toujours par écouter plusieurs fois sans partition.'],
      ['2. Les formes classiques','Binaire (A–B) : danses baroques. Ternaire (A–B–A) : aria da capo, lied, menuet-trio. Rondo : le refrain A alterne avec des couplets (A–B–A–C–A). Forme sonate : exposition, développement, réexposition. Thème et variations : un thème est transformé à chaque variation. Fugue : un sujet qui s’imite entre plusieurs voix.'],
      ['3. La forme chanson et le jazz','En pop : intro – couplet – refrain – pont – refrain – outro. En jazz : exposé du thème, chorus d’improvisations sur la grille, reprise du thème. Dans la musique andalouse algérienne, la nouba est une forme-suite : plusieurs mouvements sur un même mode, du plus ample au plus rapide.'],
      ['4. Méthode pratique','Repère les répétitions (mêmes motifs), les contrastes (changement de tonalité, de rythme, de timbre) et les charnières (cadences, silences). Dessine un plan de l’œuvre avec les minutages, puis note ce qui change à chaque section.']
    ]}),

  C({id:'temperaments-accordages', tier:'pro', lv:'Théorie', icon:'fa-scale-balanced', unlockXp:700, quiz:'maqamat',
    t:'Tempéraments et accordages : du comma au quart de ton',
    s:'Pythagore, gamme naturelle, tempérament égal et quarts de ton : les mathématiques derrière la justesse.',
    ch:[
      ['1. Les rapports de fréquence','Un intervalle est un rapport de fréquences : octave 2:1, quinte juste 3:2, quarte juste 4:3, tierce majeure pure 5:4. La musique cherche des rapports simples car ils produisent peu de battements. Mais empiler ces rapports ne ferme jamais parfaitement le cercle.'],
      ['2. Le problème du comma','En empilant douze quintes pures (3:2), on dépasse sept octaves d’environ 23,5 cents : c’est le comma pythagoricien. Il faut donc « tempérer », c’est-à-dire répartir cet écart. Les anciens tempéraments sacrifient certaines tonalités pour en garder d’autres très pures.'],
      ['3. Le tempérament égal','Il divise l’octave en 12 demi-tons identiques de 100 cents : chaque demi-ton multiplie la fréquence par la racine douzième de 2 (≈ 1,0595). Toutes les tonalités sont jouables, au prix de quintes un peu étroites et de tierces un peu larges. C’est l’accord du piano et de la guitare à frettes.'],
      ['4. Les quarts de ton','Le quart de ton divise le demi-ton en deux (50 cents) : on le modélise dans un système à 24 notes par octave. En pratique, la « tierce neutre » de Rast ou de Bayati se situe vers 350 cents (entre 300 et 400) mais varie selon les régions, les écoles et les interprètes. C’est pourquoi le piano ne peut qu’approcher les maqâmât, et pourquoi l’oreille reste le meilleur guide.']
    ]}),

  C({id:'mastering-diffusion', tier:'pro', lv:'Production', icon:'fa-compact-disc', unlockXp:1000, quiz:'production',
    t:'Mastering et normes de diffusion',
    s:'LUFS, true peak, EQ et limiteur de master, formats d’export et préparation d’un morceau pour les plateformes.',
    ch:[
      ['1. Rôle du mastering','Le mastering est la dernière étape : on équilibre le mix pour qu’il sonne bien sur tous les systèmes d’écoute, on harmonise le volume et on prépare les formats finaux. Il corrige peu mais précisément : un mauvais mix ne se sauve pas au mastering.'],
      ['2. Mesurer : LUFS et true peak','Le LUFS mesure la sonie perçue (loudness) et remplace le simple pic. Les plateformes normalisent le volume autour d’une valeur cible (autour de −14 LUFS pour Spotify, légèrement différente selon les services). Le true peak mesure les pics réels après conversion ; on le garde souvent sous −1 dBTP pour éviter les distorsions de codage.'],
      ['3. La chaîne de master','Typiquement : filtre passe-haut léger, égalisation douce, compression de bus modérée, éventuellement traitement stéréo, puis limiteur transparent. On travaille par petites touches (1 à 2 dB) et on compare avec des références pro au même volume.'],
      ['4. Export et livraison','Exporte en WAV 24 bits à la fréquence du projet (44,1 ou 48 kHz) ; utilise le dither seulement pour une sortie 16 bits. Prépare des métadonnées exactes (titre, artiste, ISRC), une pochette en haute définition et écoute le fichier final sur enceintes, casque et téléphone avant de livrer.']
    ]}),

  C({id:'composition-fusion-orient-occident', tier:'pro', lv:'Composition', icon:'fa-pen-ruler', cat:'DZ', unlockXp:1000, quiz:'maqamat',
    t:'Composition et fusion orient–occident',
    s:'Écrire avec des quarts de ton, harmoniser un maqâm sans le trahir et marier oud, guitare, basse et groove moderne.',
    ch:[
      ['1. Noter les quarts de ton','Le demi-bémol (½♭, souvent noté par un bémol barré, dit koron) abaisse d’un quart de ton ; le demi-dièse (½♯, dit sori) hausse d’un quart de ton. Ils se placent avant la note comme les autres altérations. Indique-les clairement dans la partition et prévois une note explicative pour les instrumentistes occidentaux.'],
      ['2. Mélodie modale, harmonie légère','Un maqâm est d’abord monophonique : la mélodie est reine. Plaquer des accords tempérés sur un Bayati ou un Rast écrase les quarts de ton. Préfère un bourdon sur le qarar, des quintes vides, une basse simple et des accords qui évitent la tierce neutre.'],
      ['3. Instrumentation et couleurs','Associe le oud ou la mandole à la guitare acoustique, à la basse fretless et à la derbouka. Les instruments tempérés (piano, guitare classique) fonctionnent bien sur des mélodies sans quart de ton, ou doublés d’un instrument libre (violon, nay, voix).'],
      ['4. Construire une pièce fusion','Choisis un maqâm et son sayr, écris la mélodie, puis un groove : cycle de derbouka, basse en ostinato, rythme de guitare. Alterne sections mesurées (rythme fixe) et sections libres (taqsim). Teste avec un joueur de oud ou de nay pour valider les micro-intervalles.']
    ]}),

  C({id:'modulation-maqamat', tier:'pro', lv:'Maqâmât', icon:'fa-route', cat:'DZ', maq:true, unlockXp:700, quiz:'maqamat',
    t:'Sayr, familles de maqâmât et modulations (tahwîl)',
    s:'Comment un maqâm évolue : jins commun, changement de couleur et retour au qarar.',
    ch:[
      ['1. Les familles de maqâmât','Les théoriciens regroupent les maqâmât en familles selon leur jins de base : Ajam, Rast, Bayati, Hijaz, Nahawand, Kurd, Sikah, Saba. Deux maqâmât d’une même famille partagent leur jins principal et diffèrent par la partie haute, la tonique ou le sayr.'],
      ['2. Le sayr comme carte','Le sayr décrit le cheminement du maqâm : on commence souvent dans le jins principal, on explore le ghammaz, on monte, puis on revient au qarar. Un interprète respecte ce chemin tout en y ajoutant sa personnalité : c’est ce qui distingue un improvisateur d’un simple joueur de gamme.'],
      ['3. La modulation (tahwîl)','Moduler, c’est quitter temporairement le maqâm d’origine pour passer dans un autre jins ou maqâm, puis revenir. On passe en général par un jins commun ou par une note partagée qui sert de pont, puis on s’installe sur la note de repos du nouveau jins pour le rendre audible.'],
      ['4. Écouter et s’entraîner','Prends un maqâm du Laboratoire, joue-le, puis choisis un maqâm voisin ayant un jins en commun. Cherche la note partagée, installe-toi dessus pendant quelques mesures, puis reviens. Écoute la manière dont les grands interprètes préparent un changement avant de l’effectuer.']
    ]}),

  C({id:'taqsim-ornementation', tier:'pro', lv:'Maqâmât', icon:'fa-feather-pointed', cat:'DZ', maq:true, unlockXp:1000, quiz:'maqamat',
    t:'Taqsim et ornementation',
    s:'L’art de l’improvisation libre sur un maqâm : structure, phrasé, glissandi, trilles et respiration.',
    ch:[
      ['1. Qu’est-ce que le taqsim ?','Le taqsim est une improvisation non mesurée, sans rythme fixe, jouée par un instrument seul (oud, nay, violon, qanun) pour présenter un maqâm. Il est souvent donné en introduction à une pièce chantée ou instrumentale. Il révèle l’identité du maqâm et le talent de l’interprète.'],
      ['2. Structure d’un taqsim','Une construction classique : exposer le jins principal et le qarar ; explorer progressivement les notes plus hautes jusqu’au ghammaz ; moduler vers un autre jins ; revenir par une phrase de retour qui prépare la conclusion sur le qarar. Chaque phrase respire, elle s’achève par une petite pause.'],
      ['3. Les ornements','Les ornements habillent la mélodie : trille rapide entre deux notes voisines, appoggiature qui « glisse » sur la note, mordant, glissando, vibrato, tremolo à l’oud. Ils s’utilisent avec parcimonie ; ils soulignent les notes importantes, ils ne remplacent pas la mélodie.'],
      ['4. Travailler le taqsim','Écoute plusieurs taqsim du même maqâm par des artistes différents. Transcris une phrase courte, rejoue-la en variant l’ornementation, puis improvise sur le jins principal avec un bourdon sur le qarar. Enregistre-toi et compare : la clarté du phrasé compte plus que la vitesse.']
    ]}),

  C({id:'ajnas-briques', tier:'adv', lv:'Maqâmât', icon:'fa-cubes', cat:'DZ', maq:true, quiz:'maqamat',
    t:'Les ajnâs : les briques des maqâmât',
    s:'Rast, Bayati, Hijaz, Nahawand, Kurd, Saba, Sikah, Ajam : la structure de chaque jins et leurs ressemblances.',
    ch:[
      ['1. Lecture d’un jins','On décrit un jins par la suite d’intervalles entre ses notes, en tons : 1 = un ton, ½ = un demi-ton, ¾ = trois quarts de ton (un ton moins un quart). Un jins de trois ou quatre notes sert de cellule. Toujours le comparer à l’intervalle correspondant du piano pour repérer les quarts de ton.'],
      ['2. Les ajnâs principaux','Rast (sur Do) : Do – Ré – Mi½♭ – Fa, soit 1 – ¾ – ¾. Bayati (sur Ré) : Ré – Mi½♭ – Fa – Sol, soit ¾ – ¾ – 1. Hijaz (sur Ré) : Ré – Mi♭ – Fa♯ – Sol, soit ½ – 1½ – ½. Nahawand (sur Do) : Do – Ré – Mi♭ – Fa, soit 1 – ½ – 1. Kurd (sur Ré) : Ré – Mi♭ – Fa – Sol, soit ½ – 1 – 1. Ajam (sur Si♭ ou Do) : 1 – 1 – ½. Saba (sur Ré) : Ré – Mi½♭ – Fa – Sol♭, soit ¾ – ¾ – ½. Sikah est un jins de trois notes qui débute sur Mi½♭.'],
      ['3. Ressemblances et différences','Nahawand, Kurd et Ajam sont proches de modes occidentaux (mineur, phrygien, majeur) car ils n’emploient pas de quart de ton. Rast, Bayati, Sikah et Saba utilisent la tierce neutre et sonnent « orientaux » ; Hijaz se reconnaît à sa seconde augmentée. C’est la présence ou l’absence du quart de ton qui crée la frontière.'],
      ['4. Assembler un maqâm','Un maqâm = un jins principal + un jins complémentaire posé sur la quarte ou la quinte. Exemple : Rast = jins Rast sur Do + jins Rast sur Sol. En changeant le second jins (Nahawand ou Hijaz sur Sol), on obtient d’autres couleurs au sein de la même famille. Le Laboratoire de l’Académie te permet de l’entendre.']
    ]})
  ];
})();
