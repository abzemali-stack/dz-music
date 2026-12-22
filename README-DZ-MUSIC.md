# DZ Music — plateforme d'apprentissage musical

DZ Music est une application web responsive/PWA en français, anglais et arabe. Elle réunit les instruments virtuels, l'académie, la théorie, les maqâmât, les ressources sur les musiques algériennes, les quiz, l'Arcade et la communauté.

## Lancer le projet en local

Depuis le dossier du projet :

```bash
python -m http.server 8080
```

Puis ouvrir `http://localhost:8080` dans le navigateur. Un serveur HTTP est nécessaire pour les modules Firebase et le service worker ; l'ouverture directe de `index.html` avec `file://` ne suffit pas.

## Fonctionnalités présentes

- Interface responsive, thème clair/sombre et choix FR / EN / AR.
- Piano virtuel 2 octaves, plusieurs timbres synthétiques, accords, enregistrement local et export audio.
- Guitare virtuelle, accords, manche interactif, capo et jeu de cordes.
- Laboratoire de percussions DZ : pads DOUM/TEK/bendir/qraqeb, tempo et motifs d'entraînement kabyle, allaoui, chaâbi et berwali.
- Académie, théorie musicale, éditeur de portée, métronome, maqâmât jouables, bibliothèque chansons/culture.
- Quiz et Arcade avec huit mini-jeux.
- Progression locale et synchronisation cloud/authentification Firebase lorsque le projet Firebase est configuré.
- PWA avec manifeste et cache versionné.

## Firebase et publication

1. Vérifier les valeurs de `firebase-config.js` et les domaines autorisés dans Firebase Authentication.
2. Dans Firebase Console → Firestore Database → Rules, examiner puis publier les règles de `firestore.rules`. Elles imposent une authentification pour les lectures communautaires et limitent l'écriture au propriétaire. Tester les règles dans l'émulateur avant toute mise en production.
3. Configurer les règles de sécurité, quotas et sauvegardes Firestore dans la console Firebase.
4. Déployer le dossier sur un hébergeur HTTPS (par exemple Vercel, Netlify ou Firebase Hosting). Le service worker/PWA exige HTTPS en production (localhost est accepté en développement).

## Limites techniques à connaître

- Les sons du piano, de la guitare et des percussions sont synthétisés avec Web Audio API. Ce ne sont pas encore des banques d'échantillons enregistrés d'instruments acoustiques ; la qualité dépend aussi du haut-parleur/casque et du navigateur.
- Les motifs de percussion sont des exercices simplifiés. Ils ne prétendent pas représenter toutes les variantes régionales ou les interprétations des maîtres.
- Les contenus communautaires et la synchronisation nécessitent Firebase et des règles correctement déployées. Ne jamais désactiver les règles pour « faire fonctionner » l'application.
- Les fonctions qui nécessitent un microphone, un compte ou un accès réseau doivent être testées sur le navigateur et l'appareil cible.

## Vérifications effectuées sur cette version

- Vérification de syntaxe Node.js de tous les scripts JavaScript et du service worker.
- Test d'initialisation des huit jeux Arcade avec un environnement simulé.
- Vérification manuelle des fichiers de configuration et des points d'entrée HTML.

Une validation complète sur iOS/Android, lecteurs d'écran, réseau lent et projet Firebase réel reste nécessaire avant d'annoncer une version de production.

## Inventaire indicatif du contenu

- 47 cours académiques (27 dans le module principal et 20 cours complémentaires).
- 8 maqâmât décrits et jouables dans le laboratoire.
- 8 mini-jeux Arcade, chacun avec trois niveaux de difficulté.
- 3 langues d'interface : français, anglais et arabe.
