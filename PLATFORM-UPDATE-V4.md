# DZ Music — Mise à jour plateforme complète (v4)

## Ajouts de cette mise à jour

- Ajout d'un troisième studio dans Instruments : **Percussions DZ**.
- Pads tactiles pour DOUM, TEK, bendir et qraqeb.
- Quatre motifs pédagogiques simplifiés : Kabyle 6/8, Allaoui, Chaâbi et Berwali.
- Contrôle du tempo (50–180 BPM), lecture en boucle et repère visuel de pas.
- Interface du laboratoire traduite en français, anglais et arabe pour les textes principaux.
- Ajustement des largeurs minimales du piano et du manche de guitare pour limiter le débordement sur mobile tout en gardant un défilement horizontal utilisable.
- Améliorations tactiles, états actifs, accessibilité des commandes et prise en charge de `prefers-reduced-motion`.
- Service worker porté à `dz-music-v6` et ressources essentielles supplémentaires ajoutées au cache.
- Ajout d'un exemple de règles Firestore et d'un guide de lancement/déploiement.

## Contenu global conservé

- 47 cours académiques, 8 maqâmât, 8 jeux Arcade avec 3 niveaux chacun.
- Piano et guitare virtuels, accords, éditeur de portée, théorie, métronome, bibliothèque chansons/culture, quiz, progression, compte et communauté.
- Interface FR/EN/AR et mode clair/sombre.

## Contrôles réalisés

- `node --check` sur tous les fichiers JavaScript et `sw.js` : réussi.
- Analyse HTML de base : réussie, 95 identifiants uniques, aucun doublon détecté.
- Inventaire statique : 47 cours, 8 jeux Arcade, 8 entrées maqâmât.
- Le test navigateur Chromium n'a pas abouti dans l'environnement de validation (délai dépassé). Aucune validation visuelle complète sur téléphone n'est donc revendiquée.

## Limites non résolues

- Les timbres sont toujours synthétisés par Web Audio API ; aucune banque de samples acoustiques professionnels n'a été intégrée.
- Les rythmes sont des exercices simplifiés et doivent être revus par des percussionnistes connaissant les variantes locales.
- Les règles Firestore fournies sont une base à examiner et tester dans Firebase Emulator avant publication. Elles ne sont pas déployées automatiquement.
- Authentification, lectures/écritures Firestore, règles, performances réelles, iOS/Android et lecteur d'écran restent à tester sur le projet Firebase et les appareils cibles.
- Les contenus historiques, chansons et ressources externes doivent encore faire l'objet d'une vérification éditoriale et des droits d'utilisation avant une mise en production publique.
