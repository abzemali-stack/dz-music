/* DZ Music — Banque de quiz.
   Format d'une question :
     QCM        : ["Question", "Bonne réponse", "Faux 1", "Faux 2", "Faux 3", "Explication"]
     Vrai/Faux  : ["VF|Affirmation", true|false, "Explication"]
   Chaque thème contient 3 paliers : easy (10 XP/question), medium (20 XP), hard (30 XP). */
window.QUIZ_THEMES = [
{
  id:'bases', icon:'fa-music', color:'emerald',
  title:{fr:'Bases & Solfège', en:'Basics & Solfège', ar:'الأساسيات والصولفيج'},
  desc:{fr:'Notes, portée, clés, altérations, gammes et armures.'},
  levels:{
    easy:[
      ["Combien de notes différentes compte la gamme de Do majeur (sans l'octave) ?","7","5","8","12","Do, Ré, Mi, Fa, Sol, La, Si : sept notes, puis le Do de l'octave suivante."],
      ["Quelle note vient juste après Mi ?","Fa","Ré","Sol","Do","L'ordre est Do – Ré – Mi – Fa – Sol – La – Si."],
      ["Combien de lignes compte une portée ?","5","4","6","3","Une portée a cinq lignes et quatre interlignes."],
      ["Quelle clé entoure la 2e ligne de la portée avec sa spirale ?","Clé de Sol","Clé de Fa","Clé d'Ut","Clé de Ré","La clé de Sol fixe le Sol sur la 2e ligne."],
      ["VF|Le dièse (♯) hausse une note d'un demi-ton.",true,"♯ monte d'un demi-ton, ♭ descend d'un demi-ton."],
      ["Quelle lettre désigne la note La dans la notation anglo-saxonne ?","A","C","E","G","A=La, B=Si, C=Do, D=Ré, E=Mi, F=Fa, G=Sol."],
      ["Combien de touches (blanches et noires) compte une octave de piano ?","12","7","10","14","7 touches blanches + 5 touches noires."],
      ["Quel signe abaisse une note d'un demi-ton ?","Le bémol (♭)","Le dièse (♯)","Le bécarre (♮)","Le point","Le bémol baisse la note d'un demi-ton."],
      ["VF|Le Si est la note qui précède le Do de l'octave suivante.",true,"La gamme se termine par Si avant de retrouver Do."],
      ["Quelle est la fréquence du La4, note de référence du diapason ?","440 Hz","261 Hz","392 Hz","523 Hz","Le La4 de référence vibre à 440 Hz."]
    ],
    medium:[
      ["Combien de demi-tons séparent Mi et Fa ?","1","2","3","0","Mi–Fa et Si–Do sont les deux demi-tons naturels de la gamme de Do."],
      ["Quelle est la formule en tons de la gamme majeure ?","T – T – ½ – T – T – T – ½","T – ½ – T – T – ½ – T – T","½ – T – T – T – ½ – T – T","T – T – T – ½ – T – T – ½","Les deux demi-tons se situent entre les degrés 3-4 et 7-8."],
      ["Que fait un bécarre (♮) ?","Il annule une altération précédente","Il monte la note d'un ton","Il double la durée","Il baisse la note d'un ton","Le bécarre ramène la note à sa hauteur naturelle."],
      ["Quel est l'enharmonique de Do♯ ?","Ré♭","Ré♯","Si♭","Mi♭","Même hauteur, deux noms (tempérament égal)."],
      ["Quelles notes forment la gamme de Sol majeur ?","Sol La Si Do Ré Mi Fa♯","Sol La Si♭ Do Ré Mi Fa","Sol La Si Do♯ Ré Mi Fa♯","Sol La Si Do Ré Mi♭ Fa♯","Un seul dièse à l'armure : Fa♯."],
      ["Combien de dièses compte l'armure de Ré majeur ?","2 (Fa♯, Do♯)","1 (Fa♯)","3 (Fa♯, Do♯, Sol♯)","4","Ré majeur : Fa♯ et Do♯."],
      ["VF|Entre Do et Ré il y a toujours un demi-ton.",false,"Entre Do et Ré il y a un ton (deux demi-tons) : Do – Do♯ – Ré."],
      ["Le nom « Ut » désigne quelle note ?","Do","Ré","Sol","Si","« Ut » est l'ancien nom de Do, conservé dans « clé d'Ut »."],
      ["Comment s'appelle le 7e degré d'une gamme majeure ?","La sensible","La dominante","La médiante","La sous-dominante","À un demi-ton de la tonique, elle « tire » vers elle."],
      ["Dans la clé de Fa, quelle note se trouve sur la 4e ligne ?","Fa","Sol","Do","La","La clé de Fa encadre la 4e ligne, qui devient Fa."]
    ],
    hard:[
      ["Combien de demi-tons compte la gamme chromatique sur une octave ?","12","7","10","24","12 demi-tons entre une note et son octave."],
      ["Quelle armure comporte 3 bémols ?","Si♭, Mi♭, La♭","Fa♯, Do♯, Sol♯","Si♭, Mi♭","Si♭, Mi♭, La♭, Ré♭","Mi♭ majeur / Do mineur ont 3 bémols."],
      ["Combien de dièses compte l'armure de Si majeur ?","5","3","4","6","Fa♯, Do♯, Sol♯, Ré♯, La♯."],
      ["Quel est le relatif mineur de Mi♭ majeur ?","Do mineur","Fa mineur","Sol mineur","La mineur","Le relatif mineur est une tierce mineure sous la tonique."],
      ["Quel est l'ordre des dièses à l'armure ?","Fa Do Sol Ré La Mi Si","Si Mi La Ré Sol Do Fa","Do Sol Ré La Mi Si Fa","Fa Sol La Si Do Ré Mi","Chaque dièse est une quinte au-dessus du précédent."],
      ["Que signifie le double dièse (𝄪) ?","Il hausse la note d'un ton","Il hausse la note d'un demi-ton","Il hausse la note d'une octave","Il annule le dièse","Fa𝄪 sonne comme Sol."],
      ["Quelle est l'enharmonie de Mi𝄪 ?","Fa♯","Sol","Fa","Sol♭","Mi + 2 demi-tons = Fa♯."],
      ["Comment s'appelle le 5e degré d'une gamme ?","La dominante","La sous-dominante","La médiante","La sus-tonique","Tonique, sus-tonique, médiante, sous-dominante, dominante, sus-dominante, sensible."],
      ["Quelle clé est utilisée pour l'alto (instrument) ?","Clé d'Ut 3e ligne","Clé de Sol","Clé de Fa 4e ligne","Clé d'Ut 1re ligne","Sur la clé d'Ut 3e ligne, le Do est au milieu de la portée."],
      ["VF|Fa♭ et Mi naturel sont deux notes enharmoniques.",true,"Fa♭ = un demi-ton sous Fa = Mi."]
    ]
  }
},
{
  id:'rythme', icon:'fa-stopwatch', color:'cyan',
  title:{fr:'Rythme & Mesures', en:'Rhythm & Meter', ar:'الإيقاع والموازين'},
  desc:{fr:'Durées, silences, mesures simples et composées, tempo, syncopes.'},
  levels:{
    easy:[
      ["Combien de temps dure une noire dans une mesure à 4/4 ?","1 temps","2 temps","½ temps","4 temps","La noire est l'unité de temps en 4/4."],
      ["Combien de temps dure une ronde ?","4 temps","2 temps","1 temps","8 temps","La ronde remplit toute une mesure à 4/4."],
      ["Combien de temps dure une blanche ?","2 temps","1 temps","4 temps","½ temps","Une blanche = deux noires."],
      ["Combien de croches faut-il pour faire une noire ?","2","3","4","1","Une noire = deux croches."],
      ["Comment s'appelle le silence qui dure 1 temps (noire) ?","Un soupir","Une pause","Une demi-pause","Un demi-soupir","Soupir = silence de noire."],
      ["VF|Le tempo indique la vitesse de la musique.",true,"Il s'exprime souvent en BPM (battements par minute)."],
      ["Que signifie « Allegro » ?","Rapide et vif","Très lent","Doux","Fort","Allegro désigne un tempo rapide."],
      ["Combien de temps compte une mesure à 3/4 ?","3 temps","4 temps","2 temps","6 temps","Le chiffre du haut indique le nombre de temps."],
      ["VF|Un point placé après une note augmente sa durée de la moitié.",true,"Une blanche pointée = 2 + 1 = 3 temps."],
      ["Quel est le tempo d'un métronome réglé à 60 BPM ?","1 battement par seconde","2 battements par seconde","1 battement toutes les 2 secondes","60 battements par seconde","60 battements par minute = 1 par seconde."]
    ],
    medium:[
      ["Quelle est la durée d'une blanche pointée en 4/4 ?","3 temps","2 temps","2,5 temps","4 temps","2 + 1 (la moitié de 2) = 3 temps."],
      ["Combien de temps dure un triolet de croches ?","1 temps","½ temps","2 temps","3 temps","Trois croches jouées en un seul temps."],
      ["Quelle mesure est typique de la valse ?","3/4","4/4","2/4","6/8","La valse est une danse à trois temps."],
      ["Combien dure un temps à 120 BPM ?","0,5 seconde","1 seconde","2 secondes","0,25 seconde","60 ÷ 120 = 0,5 s."],
      ["Qu'est-ce qu'une syncope ?","Une note commencée sur un temps faible et prolongée sur un temps fort","Une note très courte","Un silence de deux mesures","Un changement de tempo","Elle crée un effet de décalage rythmique."],
      ["Combien de pulsations perçoit-on dans une mesure à 6/8 (en tempo rapide) ?","2 pulsations ternaires","6 pulsations égales","3 pulsations binaires","4 pulsations","6/8 = deux groupes de trois croches."],
      ["Que signifie le point d'orgue (𝄐) ?","On prolonge la note à volonté","On joue plus fort","On répète la mesure","On joue plus vite","La durée est laissée à l'interprète."],
      ["VF|Un contretemps est une note placée sur un temps faible, entre deux silences sur les temps forts.",true,"Le contretemps est très utilisé dans le reggae et le ska."],
      ["Que signifie « ritardando » (rit.) ?","Ralentir progressivement","Accélérer progressivement","Jouer plus fort","Jouer en rythme libre","Le contraire est « accelerando »."],
      ["Quel silence correspond à une demi-pause ?","2 temps","1 temps","4 temps","½ temps","La demi-pause vaut une blanche."]
    ],
    hard:[
      ["Comment groupe-t-on habituellement un 7/8 de type « 2+2+3 » ?","Trois groupes : deux croches, deux croches, trois croches","Sept groupes d'une croche","Un groupe de sept","Deux groupes de 3 et 4 croches égaux","Les mesures irrégulières se découpent en petits groupes asymétriques."],
      ["Quelle est la durée en secondes d'une noire à 90 BPM ?","Environ 0,67 s","1,5 s","0,9 s","0,5 s","60 ÷ 90 ≈ 0,667 s (667 ms)."],
      ["Un 12/8 se compte comme…","4 temps de 3 croches","12 temps égaux","3 temps de 4 croches","6 temps de 2 croches","12/8 est une mesure composée à 4 temps ternaires."],
      ["Qu'est-ce qu'une hémiole ?","Une alternance de groupes de 2 et de 3 sur la même durée","Un silence de 3 temps","Une note tenue sur 8 temps","Un changement de clé","Ex. 6/8 qui se ressent en 3/4."],
      ["Qu'est-ce qu'une polyrythmie 3 contre 2 ?","Trois notes jouées pendant que l'autre voix joue deux","Trois mesures contre deux","Un tempo à 3/2","Un triolet de blanches","Les deux voix se rejoignent au début de chaque cycle."],
      ["Quel pays est associé à la clave afro-cubaine ?","Cuba","Brésil","Inde","Maroc","La clave 3-2 est le squelette rythmique de la salsa et du son cubain."],
      ["Que signifie « rubato » ?","Tempo souple, librement modulé par l'interprète","Très rapide","En staccato","Toujours à vitesse constante","Littéralement « dérobé »."],
      ["VF|Un rythme aksak (ex. 9/8 = 2+2+2+3) est typique de la musique des Balkans et de Turquie.",true,"Aksak signifie « boiteux » en turc."],
      ["Combien vaut une noire pointée ?","1 temps et demi","2 temps","1 temps","¾ de temps","1 + ½ = 1,5 temps."],
      ["Combien de double-croches dans une blanche ?","8","4","2","16","Blanche = 2 noires = 4 croches = 8 doubles-croches."]
    ]
  }
},
{
  id:'gammes', icon:'fa-ruler-horizontal', color:'violet',
  title:{fr:'Gammes & Intervalles', en:'Scales & Intervals', ar:'السلالم والأبعاد'},
  desc:{fr:'Tierces, quintes, gammes mineures, pentatoniques, modes.'},
  levels:{
    easy:[
      ["Quel intervalle sépare Do et Mi ?","Une tierce","Une seconde","Une quarte","Une quinte","Do–Ré–Mi : trois notes, donc une tierce."],
      ["Quel intervalle sépare Do et Sol ?","Une quinte","Une quarte","Une sixte","Une tierce","Do–Ré–Mi–Fa–Sol : cinq notes."],
      ["Combien de demi-tons dans un ton ?","2","1","3","4","Un ton = deux demi-tons."],
      ["Quel est le relatif mineur de Do majeur ?","La mineur","Ré mineur","Mi mineur","Sol mineur","Même armure, sans altération."],
      ["Combien de notes compte une gamme pentatonique ?","5","7","6","12","Penta = cinq."],
      ["VF|L'octave sépare deux notes de même nom, la plus aiguë vibrant deux fois plus vite.",true,"La4 = 440 Hz, La5 = 880 Hz."],
      ["Combien de demi-tons compte une tierce majeure ?","4","3","5","2","Do–Mi = 4 demi-tons."],
      ["Quel intervalle sépare Do et Do à l'octave supérieure ?","Une octave","Une neuvième","Une septième","Une sixte","Huit notes : octave."]
    ],
    medium:[
      ["Combien de demi-tons compte une quinte juste ?","7","6","8","5","Do–Sol = 7 demi-tons."],
      ["Quel intervalle est le triton ?","Quarte augmentée (6 demi-tons)","Quinte juste","Tierce majeure","Sixte mineure","Do–Fa♯ : intervalle instable, divisant l'octave en deux."],
      ["Combien de demi-tons compte une tierce mineure ?","3","4","2","5","Do–Mi♭ = 3 demi-tons."],
      ["Quelle est la formule de la gamme mineure naturelle ?","T ½ T T ½ T T","T T ½ T T T ½","T ½ T T T T ½","½ T T T ½ T T","Elle commence sur le 6e degré de la majeure relative."],
      ["Quelles sont les notes de la gamme pentatonique mineure de La ?","La Do Ré Mi Sol","La Si Do Mi Fa","La Do Mi Fa Sol","La Si Ré Mi Sol","1 – ♭3 – 4 – 5 – ♭7."],
      ["Que contient de plus la gamme blues par rapport à la pentatonique mineure ?","La « blue note » (quinte diminuée)","Une neuvième","Un 7e degré majeur","Une octave","Pentatonique + ♭5 = gamme blues."],
      ["Quel degré est haussé dans la gamme mineure harmonique ?","Le 7e","Le 6e","Le 3e","Le 5e","Cela crée une sensible et une seconde augmentée."],
      ["Quel intervalle sépare Do et La ?","Une sixte majeure (9 demi-tons)","Une sixte mineure","Une septième","Une quinte","Do–La : 9 demi-tons."],
      ["VF|La gamme par tons entiers contient 6 notes distinctes.",true,"Do – Ré – Mi – Fa♯ – Sol♯ – La♯."],
      ["Comment appelle-t-on la 2e note d'une gamme ?","Sus-tonique","Médiante","Dominante","Sensible","Degré II."]
    ],
    hard:[
      ["Quel est le renversement d'une tierce majeure ?","Une sixte mineure","Une sixte majeure","Une quarte juste","Une septième mineure","3 + 6 = 9 ; M ↔ m."],
      ["Quel intervalle sépare Do et Si♭ ?","Une septième mineure (10 demi-tons)","Une septième majeure","Une sixte majeure","Une neuvième","Do–Si♭ = 10 demi-tons."],
      ["Quelle gamme mineure monte avec 6e et 7e degrés haussés ?","La mélodique (ascendante)","L'harmonique","La naturelle","La pentatonique","Elle redescend comme la naturelle en classique."],
      ["Combien de demi-tons compte une septième majeure ?","11","10","9","12","Do–Si = 11 demi-tons."],
      ["Quelle est la structure de la gamme diminuée (ton – demi-ton) ?","8 notes","7 notes","6 notes","12 notes","T ½ T ½ T ½ T ½ : huit notes."],
      ["Quelle est la 9e d'un accord de Do ?","Ré (au-dessus de l'octave)","Mi","Fa","Si","9 = octave + seconde."],
      ["Quel intervalle va de Fa à Si ?","Quarte augmentée","Quinte juste","Quarte juste","Tierce majeure","Fa–Si = 6 demi-tons : le triton."],
      ["Quel intervalle composé sépare Do et Mi de l'octave supérieure ?","Une dixième","Une neuvième","Une onzième","Une tierce","Tierce + octave = dixième."],
      ["VF|La quarte juste compte 5 demi-tons.",true,"Do–Fa = 5 demi-tons."],
      ["Quel mode obtient-on en jouant les notes blanches de Ré à Ré ?","Dorien","Phrygien","Lydien","Mixolydien","Ré dorien : mineur avec sixte majeure."]
    ]
  }
},
{
  id:'harmonie', icon:'fa-layer-group', color:'indigo',
  title:{fr:'Harmonie & Accords', en:'Harmony & Chords', ar:'الهارموني والأكوردات'},
  desc:{fr:'Triades, accords de 7e, degrés, cadences, progressions.'},
  levels:{
    easy:[
      ["Quelles notes forment l'accord de Do majeur ?","Do – Mi – Sol","Do – Ré – Mi","Do – Fa – La","Do – Mi♭ – Sol","Fondamentale, tierce majeure, quinte."],
      ["Quelles notes forment l'accord de La mineur ?","La – Do – Mi","La – Do♯ – Mi","La – Si – Mi","La – Do – Fa","Fondamentale, tierce mineure, quinte."],
      ["Combien de notes compte une triade ?","3","2","4","5","Triade = accord de trois sons."],
      ["Quelles notes forment l'accord de Sol majeur ?","Sol – Si – Ré","Sol – La – Ré","Sol – Si♭ – Ré","Sol – Do – Ré","Sol, tierce majeure (Si), quinte (Ré)."],
      ["VF|Un accord mineur contient une tierce mineure.",true,"C'est ce qui lui donne sa couleur plus sombre."],
      ["Quelle progression est la plus répandue en pop : I – V – vi – IV en Do ?","Do – Sol – La mineur – Fa","Do – Ré – Mi – Fa","Do – Fa – Sol – Do","Do – La – Fa – Sol","I=Do, V=Sol, vi=La mineur, IV=Fa."],
      ["Quel accord comporte la notation « Am » ?","La mineur","La majeur","La augmenté","La diminué","« m » signifie mineur."],
      ["Combien d'accords dans la grille « I – IV – V » ?","3","2","4","5","Trois degrés : I, IV et V."]
    ],
    medium:[
      ["Quelles notes forment C7 (Do7) ?","Do – Mi – Sol – Si♭","Do – Mi – Sol – Si","Do – Mi♭ – Sol – Si♭","Do – Fa – Sol – Si♭","Triade majeure + septième mineure."],
      ["Quelles notes forment Cmaj7 ?","Do – Mi – Sol – Si","Do – Mi – Sol – Si♭","Do – Mi♭ – Sol – Si","Do – Mi – Sol♯ – Si","Triade majeure + septième majeure."],
      ["Quelles notes forment un accord de Do diminué (Cdim) ?","Do – Mi♭ – Sol♭","Do – Mi – Sol♭","Do – Mi♭ – Sol","Do – Mi – Sol♯","Deux tierces mineures superposées."],
      ["Quelles notes forment Csus4 ?","Do – Fa – Sol","Do – Ré – Sol","Do – Mi – Fa","Do – Fa – La","La tierce est remplacée par la quarte."],
      ["Quel accord est le ii en Do majeur ?","Ré mineur","Mi mineur","Fa majeur","Sol majeur","Ré – Fa – La."],
      ["Quelle est la cadence parfaite ?","V – I","IV – I","I – V","V – vi","Dominante vers tonique."],
      ["Comment s'appelle le 1er renversement de Do majeur (Mi – Sol – Do) ?","Accord sur la tierce à la basse (C/E)","Accord sur la quinte à la basse","Accord sus4","Accord augmenté","La basse devient la tierce."],
      ["Quelle est la suite du blues de 12 mesures (avec I, IV, V) ?","I I I I IV IV I I V IV I I","I IV V I I IV V V I I IV IV","I I IV IV V V I I IV IV V V","I V IV I I V IV I V I IV V","La structure la plus classique du blues."],
      ["VF|Un accord augmenté contient une quinte augmentée.",true,"Caug : Do – Mi – Sol♯."],
      ["Quelles notes forment Cm7 ?","Do – Mi♭ – Sol – Si♭","Do – Mi – Sol – Si♭","Do – Mi♭ – Sol♭ – Si♭","Do – Mi♭ – Sol – Si","Triade mineure + septième mineure."]
    ],
    hard:[
      ["Quelle est la grille II – V – I en Do majeur ?","Dm7 – G7 – Cmaj7","Dm – G – C","D7 – G7 – C","Em7 – A7 – Dm7","La cadence de base du jazz."],
      ["Qu'est-ce que la substitution tritonique de G7 ?","D♭7","F7","A7","E7","D♭7 partage le triton (Fa – Si) avec G7."],
      ["Quelle cadence est plagale ?","IV – I","V – I","V – vi","I – V","Le « Amen » des cantiques."],
      ["Quelle cadence est dite rompue ?","V – vi","V – I","IV – I","I – IV","On remplace la tonique attendue par le vi."],
      ["Quelles notes forment Cmaj9 ?","Do – Mi – Sol – Si – Ré","Do – Mi – Sol – Si♭ – Ré","Do – Mi – Sol – Ré","Do – Mi – Sol – La – Ré","Cmaj7 + neuvième."],
      ["Qu'est-ce qu'un accord demi-diminué (m7♭5) ?","Triade diminuée + septième mineure","Triade diminuée + septième diminuée","Triade mineure + septième majeure","Triade majeure + quinte diminuée","Bm7♭5 en Do majeur (vii)."],
      ["Quelle est la cadence andalouse en La mineur ?","Am – G – F – E","Am – Dm – E – Am","Am – C – G – D","Am – F – C – G","i – ♭VII – ♭VI – V : très présente dans le flamenco et l'oriental."],
      ["Quelle est la dominante secondaire V7/V en Do majeur ?","D7","G7","A7","E7","D7 résout vers G."],
      ["Qu'est-ce qu'une sixte napolitaine ?","Un accord construit sur le 2e degré abaissé (♭II)","Un accord sur le 6e degré","Un accord augmenté","Une cadence plagale","En Do mineur : Ré♭ majeur (en 1er renversement)."],
      ["VF|Un emprunt modal consiste à utiliser un accord du mode parallèle (ex. Fm en Do majeur).",true,"Fm vient de Do mineur : il donne une couleur nostalgique."]
    ]
  }
},
{
  id:'instruments', icon:'fa-guitar', color:'amber',
  title:{fr:'Instruments du monde', en:'Instruments of the World', ar:'آلات العالم'},
  desc:{fr:'Cordes, vents, percussions : piano, guitare, oud, derbouka, qanun…'},
  levels:{
    easy:[
      ["Combien de cordes compte une guitare classique ?","6","4","5","7","Mi La Ré Sol Si Mi."],
      ["Combien de touches compte un piano standard ?","88","61","76","100","52 blanches + 36 noires."],
      ["La derbouka est…","Un tambour en forme de calice","Une flûte","Un luth","Une trompette","Elle se joue avec les mains (dum, tak)."],
      ["Combien de cordes compte un violon ?","4","3","5","6","Sol – Ré – La – Mi."],
      ["Le oud est…","Un luth à manche court sans frettes","Un tambour","Une flûte de roseau","Un instrument à clavier","Ancêtre du luth européen."],
      ["Quel instrument est une flûte traditionnelle en roseau très présente en Algérie ?","La gasba","Le qanun","La mandole","La derbouka","Elle accompagne notamment la musique des hauts plateaux."],
      ["Le qanun est…","Une cithare à cordes pincées","Un instrument à vent","Un tambour","Un violon","Il est posé à plat et joué avec des plectres aux doigts."],
      ["VF|Le saxophone est un instrument à vent.",true,"C'est un instrument à anche simple."]
    ],
    medium:[
      ["Quel est l'accordage standard de la guitare (de la plus grave à la plus aiguë) ?","Mi La Ré Sol Si Mi","Do Sol Ré La Mi Si","Mi Si Sol Ré La Mi","Ré Sol Do Fa La Ré","E2 A2 D3 G3 B3 E4."],
      ["Quel est l'accordage du violon (de la plus grave à la plus aiguë) ?","Sol – Ré – La – Mi","Do – Sol – Ré – La","Mi – La – Ré – Sol","Ré – La – Mi – Si","Quintes justes successives."],
      ["Le bendir est…","Un tambour sur cadre avec timbre","Un luth","Une flûte","Un instrument à clavier","Un tambour sur cadre, souvent avec cordes (timbre) tendues sous la peau."],
      ["Le guembri (gombri) est joué dans quelle musique ?","Gnawa","Opéra","Jazz New-Orleans","Musique baroque","Basse à trois cordes du répertoire gnawa."],
      ["Les karkabou (qraqeb) sont…","Des castagnettes métalliques","Des flûtes","Des cordes","Des trompettes","Cliquetis métalliques typiques du diwan."],
      ["VF|Le oud n'a pas de frettes.",true,"La touche lisse permet les quarts de ton."],
      ["Quelle famille regroupe trompette, trombone et tuba ?","Les cuivres","Les bois","Les cordes frottées","Les percussions","Instruments où la vibration naît des lèvres."],
      ["Qui est considéré comme l'inventeur du piano (vers 1700) ?","Bartolomeo Cristofori","Johann Sebastian Bach","Antonio Stradivari","Adolphe Sax","Facteur italien, à Florence."],
      ["Quelle est la particularité de la clarinette en Si♭ ?","C'est un instrument transpositeur","Elle n'a pas d'anche","Elle se joue avec un archet","Elle n'a que 3 notes","La note écrite Do sonne Si♭."],
      ["L'imzad est…","Un violon monocorde touareg, traditionnellement joué par les femmes","Un tambour","Un luth","Une flûte","Instrument emblématique du Hoggar."]
    ],
    hard:[
      ["Quel instrument à archet à deux cordes est traditionnel au Maghreb ?","Le rebab (rbab)","Le sitar","Le shamisen","Le didgeridoo","Vièle à deux cordes frottées."],
      ["La clarinette en Si♭ est un instrument transpositeur : si elle lit Do, quelle note sonne ?","Si♭","Ré","La","Do♯","Elle sonne un ton plus bas que la note écrite."],
      ["Quel est le rôle d'un capodastre ?","Raccourcir les cordes pour monter la tonalité","Baisser l'accordage","Accorder la guitare","Protéger le manche","Il équivaut à un barré mobile."],
      ["Quelle est l'étendue approximative de l'oreille humaine ?","20 Hz à 20 000 Hz","2 Hz à 2 000 Hz","200 Hz à 2 000 Hz","20 à 200 Hz","Elle diminue avec l'âge, surtout dans les aigus."],
      ["Combien de cordes compte la basse électrique standard ?","4","3","5","6","Mi – La – Ré – Sol, une octave sous la guitare."],
      ["Quel est le nom de la flûte oblique en roseau largement utilisée dans la musique arabe ?","Le nay","Le nafir","Le shofar","La flûte de pan","Le nay se joue en soufflant sur le bord du tube."],
      ["Qu'est-ce que le tar ?","Un tambour sur cadre ou un luth selon les régions","Une trompette","Un synthétiseur","Un instrument à anche","Le nom désigne différents instruments selon les pays."],
      ["VF|Le piano est à la fois un instrument à cordes et à percussion.",true,"Les cordes sont frappées par des marteaux."],
      ["Quel instrument de l'orchestre joue habituellement le La d'accord (440 Hz) ?","Le hautbois","Le violon","La flûte","Le cor","Les musiciens s'accordent sur le La du hautbois."],
      ["Que veut dire « chœur » pour une corde de mandole ou de oud ?","Un groupe de cordes jouées ensemble","Un chanteur","Un accord","Une octave","Les cordes d'un même chœur sont pincées simultanément."]
    ]
  }
},
{
  id:'maqamat', icon:'fa-mosque', color:'orange',
  title:{fr:'Maqâmât & musique arabe', en:'Maqamat & Arabic Music', ar:'المقامات والموسيقى العربية'},
  desc:{fr:'Quarts de ton, ajnâs, Rast, Bayati, Hijaz, Saba, Sikah…'},
  levels:{
    easy:[
      ["Qu'est-ce qu'un maqâm ?","Un mode mélodique avec ses règles et son caractère","Un instrument","Un rythme","Une chanteuse","C'est bien plus qu'une gamme."],
      ["Un quart de ton correspond à…","La moitié d'un demi-ton","Un ton entier","Un demi-ton","Une octave","50 cents."],
      ["Quel symbole note un demi-bémol ?","½♭","♯","♮","𝄪","Une note abaissée d'un quart de ton."],
      ["Quel maqâm est surnommé « le roi des maqâmât » ?","Rast","Saba","Kurd","Sikah","Un mode ouvert, lumineux et noble."],
      ["Quel maqâm ressemble à notre gamme majeure ?","Ajam","Hijaz","Saba","Sikah","Ajam ≈ mode majeur."],
      ["Quel maqâm ressemble au mode mineur naturel ?","Nahawand","Rast","Bayati","Sikah","Nahawand ≈ mineur."],
      ["Oum Kalthoum est une chanteuse…","Égyptienne","Algérienne","Marocaine","Tunisienne","Surnommée « l'Astre de l'Orient »."],
      ["VF|Un jins est un petit groupe de 3 à 5 notes qui sert de brique à un maqâm.",true,"Un maqâm combine généralement deux ajnâs."]
    ],
    medium:[
      ["Quelle caractéristique a le maqâm Rast ?","Mi et Si abaissés d'un quart de ton","Seconde augmentée","Note de repos au Mi½♭","Quarte diminuée","Ce sont les degrés III et VII."],
      ["Quel maqâm est construit sur la seconde note abaissée d'un quart de ton (Mi½♭ sur Ré) ?","Bayati","Rast","Ajam","Kurd","Bayati est très présent dans le chaâbi et le raï."],
      ["Quelle est la signature sonore du maqâm Hijaz ?","Une seconde augmentée","Un quart de ton sur la quinte","Une septième majeure","Un triton","Environ trois demi-tons entre le 2e et le 3e degré."],
      ["Quel mode occidental ressemble au maqâm Kurd ?","Phrygien","Lydien","Mixolydien","Dorien","Ré – Mi♭ – Fa – Sol – La – Si♭ – Do."],
      ["Que signifie « qarar » ?","La note de repos principale du maqâm","La vitesse","Le nom d'un instrument","Le premier vers","La note sur laquelle on conclut."],
      ["Comment appelle-t-on l'improvisation libre non mesurée sur un maqâm ?","Taqsim","Nouba","Qasida","Iqâ'","Souvent à l'oud, au nay ou au violon."],
      ["Quel est le maqâm de base de la nouba Sika algérienne ?","Sikah","Rast","Kurd","Ajam","Sika est l'une des noubas de la musique andalouse."],
      ["VF|Le maqâm Nahawand ressemble à la gamme mineure.",true,"Il peut aussi emprunter l'harmonique (sensible)."],
      ["Quel maqâm a une note de repos elle-même au quart de ton ?","Sikah (Mi½♭)","Rast","Ajam","Nahawand","La tonique de Sikah est Mi½♭."],
      ["Combien de cents contient un quart de ton ?","50","25","100","200","Un demi-ton = 100 cents."]
    ],
    hard:[
      ["Quelle est la formule (en tons) du maqâm Rast ?","1 – ¾ – ¾ – 1 – 1 – ¾ – ¾","1 – 1 – ½ – 1 – 1 – 1 – ½","½ – 1½ – ½ – 1 – ½ – 1½ – ½","¾ – ¾ – 1 – 1 – ½ – 1 – 1","Deux tierces neutres : Mi½♭ et Si½♭."],
      ["Qu'est-ce que le « ghammaz » ?","La note de pivot (souvent la dominante)","La note de départ de tous les maqâmât","Le nom d'un rythme","Un ornement","Il structure le sayr, le chemin mélodique."],
      ["Qu'est-ce que le « sayr » ?","Le cheminement mélodique caractéristique d'un maqâm","Le tempo","Le rythme","La tessiture d'un chanteur","Il décrit comment on évolue autour des notes importantes."],
      ["Quel jins caractérise le maqâm Saba ?","Un jins à quarte diminuée (Ré – Mi½♭ – Fa – Sol♭)","Un jins majeur","Un jins pentatonique","Un jins chromatique","Très expressif, lié à la plainte."],
      ["Le maqâm Hijaz comporte combien de demi-tons entre 2e et 3e degrés ?","3 demi-tons (1½ ton)","1 demi-ton","2 demi-tons","4 demi-tons","Seconde augmentée."],
      ["Comment un maqâm change-t-il de couleur en cours de morceau ?","Par une modulation (tahwîl) vers un autre jins","En changeant de tonalité par armure","En accélérant","En doublant la mélodie","On s'installe sur un autre jins."],
      ["VF|La tierce « neutre » de Rast se situe entre la tierce mineure et la tierce majeure.",true,"Autour de 350 cents, selon les régions et les interprètes."],
      ["Quel maqâm est surnommé aussi « Zidane » dans le répertoire algérien ?","Hijaz","Rast","Bayati","Kurd","Zidane correspond à Hijaz dans la tradition algérienne."],
      ["Quelle est la fonction du jins dans l'organisation d'un maqâm ?","Il définit une cellule mélodique de base (3 à 5 notes)","Il fixe le tempo","Il définit l'instrument","Il impose le texte chanté","Le maqâm combine un jins principal et un jins complémentaire."],
      ["Que signifie le mot « maqâm » en arabe ?","Lieu, place, position","Chant","Gamme","Rythme","Sens premier : « endroit où l'on se tient »."]
    ]
  }
},
{
  id:'algerie', icon:'fa-flag', color:'rose',
  title:{fr:'Musique algérienne', en:'Algerian Music', ar:'الموسيقى الجزائرية'},
  desc:{fr:'Chaâbi, raï, kabyle, andalou, gnawa, chaoui, targui et grands artistes.'},
  levels:{
    easy:[
      ["Qui est considéré comme le maître du chaâbi ?","El Hadj M'Hamed El Anka","Cheb Khaled","Idir","Matoub Lounès","Surnommé « le cardinal du chaâbi »."],
      ["Dans quelle ville est né le raï ?","Oran","Constantine","Annaba","Tamanrasset","Le raï est né dans l'Oranie."],
      ["Quel artiste est surnommé « le roi du raï » ?","Cheb Khaled","Cheb Mami","Rachid Taha","Cheb Hasni","Il a popularisé le raï dans le monde."],
      ["« Chaâbi » signifie…","Populaire","Royal","Sacré","Moderne","Musique du peuple, née dans la Casbah d'Alger."],
      ["Quel instrument est roi dans le chaâbi ?","La mandole","La harpe","La clarinette","Le saxophone","Introduite par El Anka dans l'orchestre."],
      ["Quelle ville est associée à l'école andalouse « malouf » ?","Constantine","Tlemcen","Alger","Oran","Le malouf est constantinois."],
      ["Quelle ville est associée à l'école andalouse « gharnati » ?","Tlemcen","Constantine","Alger","Sétif","Gharnati : Tlemcen."],
      ["Quelle ville est associée à l'école andalouse « sanaâ » ?","Alger","Tlemcen","Constantine","Oran","La sanaâ est algéroise."],
      ["Idir est connu pour quelle chanson ?","A Vava Inouva","Didi","Ya Rayah","Aïcha","Sortie dans les années 1970, elle a fait connaître le chant kabyle."],
      ["VF|Dahmane El Harrachi est l'auteur de « Ya Rayah ».",true,"Chanson chaâbi devenue un hymne de l'exil."]
    ],
    medium:[
      ["De quelle région vient la musique « diwan » ?","Le sud-ouest (Béchar)","Les Aurès","La Kabylie","Le littoral oranais","Musique spirituelle gnawa, liée au Sud."],
      ["Qui est surnommée « la mère du raï » ?","Cheikha Rimitti","Warda","Dalida","Fadela","Elle a porté le raï des campagnes à la scène."],
      ["Que signifie « raï » ?","Opinion, avis","Fête","Prière","Sable","Un mot arabe : رأي."],
      ["Quel genre est associé au Hoggar et au Tassili ?","La musique touarègue (imzad, tindé)","Le raï","Le chaâbi","L'andalou","Instruments : imzad, tindé."],
      ["Dans la nouba andalouse, que veut dire « nouba » ?","Une suite de mouvements sur un même mode","Un instrument","Un chanteur","Un rythme de danse","Elle suit un ordre de mouvements : m'çaddar, btayhi, derdj, insiraf, khlâs."],
      ["Qui est l'interprète de « Didi » (1992) ?","Cheb Khaled","Cheb Mami","Rachid Taha","Cheb Hasni","Un tube planétaire du raï."],
      ["Le hawzi est un genre associé à quelle région ?","Tlemcen et sa région","Kabylie","Aurès","Hoggar","Poésie chantée aux accents andalous."],
      ["VF|Matoub Lounès est une grande figure de la chanson kabyle.",true,"Poète, compositeur et interprète kabyle."],
      ["Quelle est la musique traditionnelle des Aurès ?","Le chaoui","Le gnawa","Le hawzi","Le malouf","Avec gasba et bendir, très rythmée."],
      ["Quel artiste a repris « Ya Rayah » en 1997 ?","Rachid Taha","Cheb Mami","Khaled","Idir","Une version rock-raï mondialement connue."]
    ],
    hard:[
      ["Qu'a décidé l'UNESCO en 2022 concernant le raï ?","Il l'a inscrit au patrimoine culturel immatériel","Il l'a interdit","Il l'a classé en danger","Il l'a décrit comme musique classique","Reconnaissance du raï, patrimoine algérien."],
      ["L'Ahellil du Gourara est…","Un chant poétique collectif inscrit à l'UNESCO","Un instrument","Un rythme kabyle","Un genre de raï","Poésie liturgique chantée dans le Gourara, inscrite en 2008."],
      ["De quelle ville est originaire le « staifi » ?","Sétif","Béjaïa","Annaba","Blida","Le staifi est la musique des hauts plateaux sétifiens."],
      ["Comment s'appelle la poésie populaire en arabe dialectal dont se nourrit le chaâbi ?","Le melhoun","Le haïku","Le sonnet","La ballade","Les qasidas du melhoun sont le grand réservoir de textes du chaâbi."],
      ["Quel mouvement conclut la nouba andalouse ?","Le khlâs","Le m'çaddar","Le btayhi","L'istikhbar","Les mouvements s'accélèrent jusqu'au khlâs final."],
      ["Que signifie « diwan » dans le rituel gnawa ?","Un rituel musical et spirituel nocturne","Un instrument","Un recueil de poèmes seulement","Une danse de mariage","Lila ou diwan : cérémonie de transe musicale."],
      ["VF|La mandole algérienne est une évolution du luth adaptée au chaâbi.",true,"Elle a été popularisée par El Anka."],
      ["Quel genre a émergé dans les années 1990 en s'inspirant du rap occidental en Algérie ?","Le rap algérien","Le chaoui","Le hawzi","L'aroubi","Il s'est affirmé dans les quartiers urbains."],
      ["L'aroubi est un genre qui se rapproche de…","La musique andalouse","Le rock","Le raï","La salsa","Cousin de la sanaâ d'Alger."],
      ["Qui est la chanteuse algérienne surnommée « la Rose d'Algérie » ?","Warda Al-Jazairia","Cheikha Rimitti","Dalida","Fairouz","Warda est née en France de père algérien et mère libanaise."]
    ]
  }
},
{
  id:'histoire', icon:'fa-earth-africa', color:'sky',
  title:{fr:'Histoire & styles du monde', en:'History & World Styles', ar:'التاريخ وأساليب العالم'},
  desc:{fr:'Baroque, classique, jazz, rock, hip-hop, musiques du monde.'},
  levels:{
    easy:[
      ["Quel compositeur est devenu sourd mais a continué à composer ?","Beethoven","Mozart","Bach","Chopin","Il a écrit la 9e symphonie alors qu'il était presque sourd."],
      ["Quel pays a donné naissance au tango ?","L'Argentine","L'Espagne","Le Brésil","Cuba","Le tango est né à Buenos Aires."],
      ["Quelle ville est le berceau du jazz ?","La Nouvelle-Orléans","Paris","New York","Londres","Début du XXe siècle."],
      ["Qui est le « roi de la pop » ?","Michael Jackson","Elvis Presley","Prince","Bob Marley","« Thriller » (1982)."],
      ["De quel pays vient le reggae ?","La Jamaïque","Cuba","Les États-Unis","Le Kenya","Bob Marley en est l'icône."],
      ["Le flamenco est originaire de…","Espagne (Andalousie)","Italie","Maroc","Portugal","Chant, guitare et danse."],
      ["Quel compositeur a écrit « Les Quatre Saisons » ?","Vivaldi","Mozart","Debussy","Wagner","Concertos baroques pour violon."],
      ["VF|Le hip-hop est né dans le Bronx, à New York, dans les années 1970.",true,"DJ, MC, danse et graffiti : les 4 piliers."]
    ],
    medium:[
      ["Quelle période suit le baroque dans l'histoire de la musique occidentale ?","Le classicisme","Le romantisme","Le moyen âge","L'impressionnisme","Baroque (~1600–1750) puis classique (~1750–1820)."],
      ["Qui est considéré comme le « père de la bossa nova » ?","Antônio Carlos Jobim","Carlos Gardel","Astor Piazzolla","Gilberto Gil","« Garota de Ipanema »."],
      ["Quel compositeur polonais est le poète du piano ?","Chopin","Liszt","Schumann","Mahler","Nocturnes, valses, polonaises."],
      ["De quel pays vient Fela Kuti, pionnier de l'afrobeat ?","Nigeria","Ghana","Mali","Afrique du Sud","L'afrobeat est un mélange de funk, jazz et rythmes yoruba."],
      ["Qui a composé le « Sacre du printemps » (1913) ?","Stravinsky","Debussy","Ravel","Schoenberg","Une œuvre qui a bousculé le public."],
      ["Quel instrument est associé à Ravi Shankar ?","Le sitar","Le oud","Le piano","La guitare","Musicien indien qui a influencé les Beatles."],
      ["Quel album de Miles Davis (1959) est un monument du jazz modal ?","Kind of Blue","Thriller","Nevermind","Abbey Road","Avec John Coltrane."],
      ["Quel groupe de Liverpool a révolutionné la pop dans les années 1960 ?","Les Beatles","Les Rolling Stones","Queen","Pink Floyd","Avec « Abbey Road », « Sgt. Pepper's »…"],
      ["VF|La gamelan est un ensemble de percussions traditionnel d'Indonésie.",true,"Gongs et métallophones."],
      ["Quelle chanteuse libanaise est surnommée « l'ambassadrice des étoiles » ?","Fairouz","Oum Kalthoum","Warda","Asmahan","Voix mythique du Liban."]
    ],
    hard:[
      ["Qui a inventé la notation Ut – Ré – Mi – Fa – Sol – La au XIe siècle ?","Guido d'Arezzo","Bach","Monteverdi","Palestrina","À partir de l'hymne « Ut queant laxis »."],
      ["Qui est le compositeur de « L'Orfeo » (1607), considéré comme l'un des premiers grands opéras ?","Monteverdi","Mozart","Wagner","Verdi","Début de l'opéra baroque."],
      ["Quel compositeur a développé la méthode dodécaphonique ?","Arnold Schoenberg","Debussy","Bartók","Ravel","Série de douze sons."],
      ["Quel compositeur américain a écrit « 4'33'' » ?","John Cage","Philip Glass","Steve Reich","Gershwin","Une pièce de silence."],
      ["Quel mouvement est associé à Charlie Parker et Dizzy Gillespie ?","Le bebop","Le swing","Le ragtime","Le rock","Jazz rapide et virtuose des années 1940."],
      ["Quel inventeur a présenté le phonographe en 1877 ?","Thomas Edison","Alexander Bell","Guglielmo Marconi","Emile Berliner","Premier appareil capable d'enregistrer et reproduire le son."],
      ["Quel est le nom du mouvement d'avant-garde dérivé de la répétition de motifs (Glass, Reich) ?","La musique minimaliste","Le baroque","Le classicisme","La musique spectrale","Courant né dans les années 1960."],
      ["VF|J.S. Bach a écrit « Le Clavier bien tempéré », exploitant les 24 tonalités.",true,"Deux livres de préludes et fugues."],
      ["Quel compositeur utilisait le « leitmotiv » dans ses opéras ?","Wagner","Haendel","Rossini","Chopin","Un thème associé à un personnage ou une idée."],
      ["Quel style de jazz est associé à Ornette Coleman ?","Le free jazz","Le swing","Le bebop","La bossa nova","Une improvisation libérée des grilles d'accords."]
    ]
  }
},
{
  id:'production', icon:'fa-sliders', color:'fuchsia',
  title:{fr:'Production, audio & acoustique', en:'Production, Audio & Acoustics', ar:'الإنتاج والصوتيات'},
  desc:{fr:'MIDI, fréquences, dB, échantillonnage, compression, mixage.'},
  levels:{
    easy:[
      ["Que mesure le Hertz (Hz) ?","La fréquence","L'intensité","La durée","Le tempo","Nombre de vibrations par seconde."],
      ["Que veut dire « DAW » ?","Digital Audio Workstation (station audio numérique)","Digital Audio Wave","Direct Audio Wire","Double Audio Wheel","Ableton, FL Studio, Logic, Reaper…"],
      ["Que mesure le décibel (dB) ?","L'intensité sonore","La hauteur","Le tempo","La durée","Niveau sonore."],
      ["Qu'est-ce que le MIDI ?","Un protocole qui transmet des données de jeu (notes…)","Un format audio","Un type de microphone","Un casque","Il ne contient pas de son lui-même."],
      ["VF|Un microphone transforme le son en signal électrique.",true,"Dynamique, à condensateur, à ruban…"],
      ["Qu'est-ce que la réverbération ?","La persistance du son dans un espace","Un écho unique","Un filtre grave","Une saturation","Elle donne la sensation de salle."],
      ["Que signifie BPM ?","Battements par minute","Bandes par mesure","Boucles par morceau","Basses par mix","Mesure du tempo."],
      ["Combien de canaux comporte un son stéréo ?","2","1","4","6","Gauche et droite."]
    ],
    medium:[
      ["Quelle est la fréquence d'échantillonnage d'un CD audio ?","44,1 kHz","22 kHz","96 kHz","8 kHz","Elle permet de capter jusqu'à 22,05 kHz."],
      ["Quelle est la profondeur de bits d'un CD audio ?","16 bits","8 bits","24 bits","32 bits","Soit une dynamique théorique d'environ 96 dB."],
      ["À quoi sert un compresseur ?","Réduire l'écart entre sons faibles et forts","Ajouter des aigus","Ajouter de la réverbération","Changer la tonalité","Il contrôle la dynamique."],
      ["Quel effet répète le son avec un décalage perceptible ?","Le delay (écho)","La distorsion","Le flanger","Le filtre","Réglable en ms ou en valeurs rythmiques."],
      ["Qu'est-ce qu'un égaliseur (EQ) ?","Un outil qui ajuste le niveau de bandes de fréquences","Un compresseur","Un effet de réverbération","Un enregistreur","Il sculpte les graves, médiums, aigus."],
      ["VF|Une octave plus haut = fréquence multipliée par 2.",true,"La3 = 220 Hz → La4 = 440 Hz."],
      ["Qu'est-ce que la latence en audio ?","Le délai entre l'entrée du son et sa sortie","Un type de distorsion","La durée d'une note","Un niveau sonore","Elle se mesure en millisecondes."],
      ["Quel est l'intérêt du « gain staging » ?","Régler les niveaux à chaque étape pour éviter la saturation","Ajouter du volume final","Enregistrer en mono","Accorder un instrument","Préserve la qualité du signal."],
      ["Quel est l'intérêt d'un filtre passe-haut (HPF) sur une voix ?","Couper les graves parasites","Ajouter des basses","Réduire les aigus","Doubler la voix","Évite les bruits de manipulation et les rumbles."],
      ["Quelle différence entre mono et stéréo ?","Mono : un canal ; stéréo : deux canaux","Mono : deux canaux ; stéréo : un canal","Aucune","Mono est plus fort","Stéréo apporte l'image gauche/droite."]
    ],
    hard:[
      ["Selon le théorème de Nyquist, quelle est la fréquence d'échantillonnage minimale pour capter 20 kHz ?","Plus de 40 kHz","20 kHz","10 kHz","80 kHz","Au moins le double de la fréquence maximale : d'où 44,1 kHz."],
      ["Environ quelle est la cible de loudness du streaming (Spotify) ?","−14 LUFS","0 LUFS","−6 LUFS","−30 LUFS","Les plateformes normalisent le volume ; la cible varie selon le service."],
      ["Qu'est-ce que le « true peak » ?","Le niveau crête réel après conversion, incluant les pics inter-échantillons","Le niveau moyen","Le niveau le plus faible","Le volume RMS","On le garde souvent sous −1 dBTP."],
      ["Quelle est la dynamique théorique d'un son 24 bits ?","≈ 144 dB","≈ 96 dB","≈ 48 dB","≈ 192 dB","≈ 6 dB par bit."],
      ["Qu'est-ce que la phase en audio ?","La position d'une onde dans son cycle","Le volume","Le tempo","La couleur du son","Des ondes en opposition de phase s'annulent."],
      ["Que fait la compression « sidechain » ?","Le compresseur réagit à un autre signal (ex. kick)","Il comprime sans seuil","Il ajoute du delay","Il supprime les basses","Technique du « pompage » en musique électronique."],
      ["Quelle est la 2e harmonique d'un son de 220 Hz ?","440 Hz","330 Hz","660 Hz","110 Hz","Harmoniques : 220, 440, 660, 880…"],
      ["VF|Une augmentation de 6 dB double approximativement l'amplitude du signal.",true,"+3 dB double la puissance, +6 dB double l'amplitude."],
      ["Que représentent les courbes isosoniques de Fletcher-Munson ?","La sensibilité de l'oreille selon la fréquence et le niveau","Le niveau d'un microphone","La réponse d'une enceinte","Le bruit de fond","À bas volume, les graves sont moins perçus."],
      ["Que signifie le ratio 4:1 d'un compresseur ?","4 dB au-dessus du seuil donnent 1 dB en sortie","Il augmente le signal par 4","Il baisse le signal de 4 dB","Il compresse 4 pistes","Plus le ratio est élevé, plus la compression est forte."]
    ]
  }
}
];
