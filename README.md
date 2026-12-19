# DZ Music Pro — Architecture Multi-Pages

## Structure du projet
- `index.html` : Accueil & tableau de bord (accès libre sans login bloquant)
- `piano.html` : Piano virtuel 2 octaves, 6 timbres, quart de ton (-50¢) et 108 accords
- `guitare.html` : Guitare acoustique interactive avec diagrammes SVG et capodastre
- `academie.html` : 28 cours complets (14 Internationaux + 14 DZ/Oriental) en FR / EN / AR
- `theorie.html` : Éditeur de portée SVG vectoriel, export PNG et métronome AudioContext
- `maqamat.html` : Laboratoire Maqâmât, comparateur quart de ton et 12 Noubas
- `quiz.html` : Quiz Pro varié avec suivi des XP
- `css/style.css` : Styles globaux, mode sombre/clair et support RTL arabe
- `js/audio.js` : Moteur Web Audio API + dictionnaire de 108 accords
- `js/core.js` : Header/Footer, navigation, langues, thème, toasts et XP
- `js/data/courses.js` & `js/data/maqamat.js` : Données pédagogiques

## Lancement
Ouvrez simplement `index.html` dans votre navigateur (aucun serveur requis).
