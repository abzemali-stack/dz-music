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
  desc:{fr:'Cordes et vents : piano, guitare, oud, qanun…'},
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
      ["Le guembri (gombri) est joué dans quelle musique ?","Gnawa","Opéra","Jazz New-Orleans","Musique baroque","Basse à trois cordes du répertoire gnawa."],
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

  ];
})();
