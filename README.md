# DZ Music — v7

Plateforme musicale (Learning) : piano, guitare, maqâmât, académie, quiz, arcade, portée, communauté. PWA installable, FR / EN / AR.

## Structure (9 fichiers)
| Fichier | Rôle |
|---|---|
| `index.html` | Page unique (le script de démarrage, la config Tailwind et la sécurité de chargement sont intégrés) |
| `css/style.css` | Tous les styles (base, thème « zellige » algérien, typographie lisible, mobile) |
| `js/data.js` | Contenu : banque de quiz (258 questions) et cours supplémentaires |
| `js/app.js` | Application : moteur audio, instruments, académie, quiz, arcade, progression |
| `js/firebase.js` | Connexion (nom d'utilisateur + mot de passe), base Firestore, configuration du projet |
| `sw.js` | Service worker (utilisation hors ligne) |
| `manifest.webmanifest` + `icons/icon.png` | Installation comme application |
| `README.md` | Ce fichier |

Publier : envoyer tout le dossier sur GitHub Pages (ouvrir via http(s), pas en double-cliquant le fichier).

## Nouveautés v7
- **Son** : nouveau moteur audio. Bus principal avec compresseur et réverbération (réglables : curseurs Volume / Réverbération dans l'onglet Piano). Piano à queue par synthèse additive (partiels inharmoniques, cordes doubles), piano électrique à lames (FM), guitare / oud / qanun par modèle de corde pincée (Karplus-Strong accordé à ±1 cent), accordéon à anches, cordes d'orchestre, nay (flûte), clic de métronome net. Nouveaux timbres Oud et Nay dans le piano ; le Laboratoire des Maqâmât joue maintenant à l'oud.
- **Percussions** : sons de darbouka (dum / tak / ka) et rythmes Maqsum, Baladi et Saïdi dans le métronome.
- **Interface** : barre de navigation fixe en bas sur mobile, en-tête compact, bouton « Installer » (PWA), bandeau défilant avec les vrais chiffres en 3 langues, finitions (curseurs, survols, mouvement réduit respecté).
- **Fichiers** : 25 → 9 (CSS, JS, icônes, configuration et documentation regroupés).

## Règles Firestore (à coller dans Firebase > Firestore > Règles)
Version stricte : chaque collection n'accepte que les champs prévus. **Je n'ai pas pu les tester avec l'émulateur Firebase** : colle-les puis passe par le « Simulateur de règles » avant l'ouverture au public.
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() { return request.auth != null; }
    function owner(uid) { return signedIn() && request.auth.uid == uid; }
    function isAdmin() { return signedIn() && exists(/databases/$(database)/documents/admins/$(request.auth.uid)); }
    function optMap(d, k) { return !(k in d) || d[k] is map; }

    // Administrateurs : créés à la main dans la console (document dont l'ID est l'UID).
    match /admins/{uid} {
      allow read: if owner(uid);
      allow write: if false;
    }

    // Tarifs et coordonnées de paiement.
    match /config/{id} {
      allow read: if signedIn();
      allow write: if isAdmin();
    }

    match /users/{uid} {
      allow read: if signedIn() && request.auth.uid == uid;
      allow create, update: if signedIn() && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['name','email','photo','completedCourses','xp','quizProgress','streak','arcade','songs','culture','updatedAt'])
        && request.resource.data.name is string && request.resource.data.name.size() <= 120
        && request.resource.data.xp is number
        && request.resource.data.completedCourses is list && request.resource.data.completedCourses.size() <= 500
        && request.resource.data.songs is list && request.resource.data.songs.size() <= 200
        && request.resource.data.culture is list && request.resource.data.culture.size() <= 200
        && optMap(request.resource.data, 'quizProgress') && optMap(request.resource.data, 'streak') && optMap(request.resource.data, 'arcade')
        && (!('quizProgress' in request.resource.data) || request.resource.data.quizProgress.size() <= 300)
        && (!('arcade' in request.resource.data) || request.resource.data.arcade.size() <= 100);
      allow delete: if signedIn() && request.auth.uid == uid;
    }

    match /posts/{postId} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['uid','author','name','role','text','likedBy','ts','createdAt'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.author is string && request.resource.data.author.size() <= 80
        && request.resource.data.name is string && request.resource.data.name.size() <= 80
        && request.resource.data.role == 'Membre'
        && request.resource.data.text is string
        && request.resource.data.text.size() > 0 && request.resource.data.text.size() <= 1000
        && request.resource.data.likedBy == []
        && request.resource.data.ts is number
        && request.resource.data.createdAt == request.time;

      allow update: if signedIn()
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likedBy'])
        && request.resource.data.likedBy.toSet().difference(resource.data.likedBy.toSet()).hasOnly([request.auth.uid])
        && resource.data.likedBy.toSet().difference(request.resource.data.likedBy.toSet()).hasOnly([request.auth.uid]);

      allow delete: if signedIn() && resource.data.uid == request.auth.uid;
    }

    match /songs/{songId} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['title','artist','style','genre','chords','lyrics','desc','uid','author','ts','createdAt'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.author is string && request.resource.data.author.size() <= 80
        && request.resource.data.title is string && request.resource.data.title.size() > 0 && request.resource.data.title.size() <= 150
        && request.resource.data.artist is string && request.resource.data.artist.size() > 0 && request.resource.data.artist.size() <= 150
        && request.resource.data.style is string && request.resource.data.style.size() <= 80
        && request.resource.data.genre is string && request.resource.data.genre.size() <= 80
        && request.resource.data.chords is string && request.resource.data.chords.size() <= 300
        && request.resource.data.lyrics is string && request.resource.data.lyrics.size() <= 5000
        && request.resource.data.desc is string && request.resource.data.desc.size() <= 5000
        && request.resource.data.ts is number
        && request.resource.data.createdAt == request.time;

      allow delete: if signedIn() && resource.data.uid == request.auth.uid;
    }

    match /scores/{scoreId} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['title','bpm','signature','notes','uid','author','ts','createdAt'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.author is string && request.resource.data.author.size() <= 80
        && request.resource.data.title is string && request.resource.data.title.size() > 0 && request.resource.data.title.size() <= 150
        && request.resource.data.bpm is number && request.resource.data.bpm >= 40 && request.resource.data.bpm <= 220
        && request.resource.data.signature is string && request.resource.data.signature.size() <= 10
        && request.resource.data.notes is list && request.resource.data.notes.size() > 0 && request.resource.data.notes.size() <= 100
        && request.resource.data.ts is number
        && request.resource.data.createdAt == request.time;

      allow delete: if signedIn() && resource.data.uid == request.auth.uid;
    }

    // ---------------- BOUTIQUES ----------------
    // Le propriétaire ne peut ni se valider, ni prolonger son abonnement, ni changer son lien.
    match /stores/{sid} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['name','city','phone','whatsapp','address','hours','about','cats','logo','cover','ownerUid','ownerName','slug','status','paidUntil','ts'])
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status == 'pending' && request.resource.data.paidUntil == 0
        && request.resource.data.name is string && request.resource.data.name.size() >= 2 && request.resource.data.name.size() <= 80
        && request.resource.data.about.size() <= 2000
        && request.resource.data.cats is list && request.resource.data.cats.size() <= 9
        && (!('logo' in request.resource.data) || request.resource.data.logo.size() <= 200000)
        && (!('cover' in request.resource.data) || request.resource.data.cover.size() <= 450000);

      allow update: if isAdmin() || (owner(resource.data.ownerUid)
        && request.resource.data.keys().hasOnly(['name','city','phone','whatsapp','address','hours','about','cats','logo','cover','ownerUid','ownerName','slug','status','paidUntil','ts'])
        && request.resource.data.ownerUid == resource.data.ownerUid
        && request.resource.data.status == resource.data.status
        && request.resource.data.paidUntil == resource.data.paidUntil
        && request.resource.data.slug == resource.data.slug
        && request.resource.data.name.size() <= 80 && request.resource.data.about.size() <= 2000);

      allow delete: if isAdmin();

      // Publications : seulement si la boutique est validée et l'abonnement en cours.
      match /posts/{pid} {
        allow read: if signedIn();
        allow create: if signedIn()
          && request.resource.data.keys().hasOnly(['ownerUid','type','title','price','text','images','videoUrl','ts'])
          && request.resource.data.ownerUid == request.auth.uid
          && request.resource.data.title is string && request.resource.data.title.size() <= 150
          && request.resource.data.text.size() <= 3000
          && request.resource.data.images is list && request.resource.data.images.size() <= 4
          && get(/databases/$(database)/documents/stores/$(sid)).data.ownerUid == request.auth.uid
          && get(/databases/$(database)/documents/stores/$(sid)).data.status == 'approved'
          && get(/databases/$(database)/documents/stores/$(sid)).data.paidUntil > request.time.toMillis();
        allow update, delete: if isAdmin() || (signedIn() && resource.data.ownerUid == request.auth.uid);
      }
    }

    // ---------------- MARCHÉ ----------------
    // Le quota de 3 annonces gratuites est appliqué par l'application, pas par ces règles.
    match /market/{id} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['ownerUid','ownerName','title','category','price','city','phone','whatsapp','desc','images','status','ts'])
        && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status == 'active'
        && request.resource.data.title is string && request.resource.data.title.size() >= 3 && request.resource.data.title.size() <= 120
        && request.resource.data.desc.size() <= 3000
        && request.resource.data.price is number && request.resource.data.price >= 0
        && request.resource.data.images is list && request.resource.data.images.size() <= 4;

      allow update: if isAdmin() || (owner(resource.data.ownerUid)
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status'])
        && request.resource.data.status in ['active','sold','removed']);

      allow delete: if isAdmin();
    }

    match /quotas/{uid} {
      allow read: if owner(uid) || isAdmin();
      allow create: if owner(uid)
        && request.resource.data.keys().hasOnly(['used','premiumUntil'])
        && request.resource.data.used == 1 && request.resource.data.premiumUntil == 0;
      allow update: if isAdmin() || (owner(uid)
        && request.resource.data.keys().hasOnly(['used','premiumUntil'])
        && request.resource.data.premiumUntil == resource.data.premiumUntil
        && request.resource.data.used == resource.data.used + 1);
    }

    // ---------------- PAIEMENTS (virement manuel, validé par l'administrateur) ----------------
    match /payments/{id} {
      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['uid','userName','kind','refId','amount','title','ref','proof','status','ts','storeName','teacherUid','teacherName'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.kind in ['store','market','course']
        && request.resource.data.amount is number && request.resource.data.amount >= 0
        && request.resource.data.ref is string && request.resource.data.ref.size() >= 3 && request.resource.data.ref.size() <= 120
        && request.resource.data.proof.size() <= 450000;
      allow read: if isAdmin() || (signedIn() && resource.data.uid == request.auth.uid);
      allow update, delete: if isAdmin();
    }

    // ---------------- FORMATIONS ----------------
    match /teachers/{uid} {
      allow read: if owner(uid) || isAdmin();
      allow create: if owner(uid)
        && request.resource.data.keys().hasOnly(['uid','name','phone','bio','proof','status','ts'])
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.bio.size() <= 3000;
      allow update: if isAdmin() || (owner(uid) && request.resource.data.status == resource.data.status);
    }

    match /courses/{cid} {
      allow read: if signedIn();

      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['teacherUid','teacherName','title','category','level','price','desc','cover','previewUrl','status','lessonTitles','lessonsCount','ts'])
        && request.resource.data.teacherUid == request.auth.uid
        && request.resource.data.status == 'pending'
        && request.resource.data.price is number && request.resource.data.price >= 0
        && request.resource.data.title.size() <= 150 && request.resource.data.desc.size() <= 4000
        && request.resource.data.cover.size() <= 450000
        && exists(/databases/$(database)/documents/teachers/$(request.auth.uid))
        && get(/databases/$(database)/documents/teachers/$(request.auth.uid)).data.status == 'approved';

      allow update: if isAdmin() || (owner(resource.data.teacherUid)
        && request.resource.data.teacherUid == resource.data.teacherUid
        && request.resource.data.status == resource.data.status);

      allow delete: if isAdmin();

      // Leçons : visibles par l'enseignant, l'administrateur, les acheteurs, ou pour tous si la formation est gratuite.
      match /lessons/{lid} {
        allow read: if signedIn() && (isAdmin()
          || get(/databases/$(database)/documents/courses/$(cid)).data.teacherUid == request.auth.uid
          || get(/databases/$(database)/documents/courses/$(cid)).data.price == 0
          || exists(/databases/$(database)/documents/access/$(request.auth.uid + '_' + cid)));
        allow create, update, delete: if signedIn() && (isAdmin()
          || get(/databases/$(database)/documents/courses/$(cid)).data.teacherUid == request.auth.uid);
      }
    }

    // Accès achetés et ventes : écrits uniquement par l'administrateur (après confirmation du paiement).
    match /access/{aid} {
      allow read: if isAdmin()
        || (signedIn() && aid.matches(request.auth.uid + '_.*'))
        || (signedIn() && resource != null && resource.data.uid == request.auth.uid);
      allow write: if isAdmin();
    }

    match /sales/{id} {
      allow read: if isAdmin() || (signedIn() && resource.data.teacherUid == request.auth.uid);
      allow write: if isAdmin();
    }

    // Signalements.
    match /reports/{id} {
      allow create: if signedIn()
        && request.resource.data.keys().hasOnly(['targetType','targetId','reason','note','byUid','status','ts'])
        && request.resource.data.byUid == request.auth.uid
        && request.resource.data.status == 'open'
        && request.resource.data.note.size() <= 1000;
      allow read, update, delete: if isAdmin();
    }
  }
}
```

## v8 : Boutiques, Marché, Formations et Administration
Tout est dans l'application (onglets **Boutiques & Marché**, **Formations**, **Admin**). Sans Firebase, un **mode démo** garde les données dans le navigateur pour tout essayer.

**Mise en route (une seule fois)**
1. Colle les règles ci-dessus (Firestore > Règles) et teste-les dans le simulateur.
2. Crée ton compte DZ Music, copie ton **UID** (Firebase > Authentication), puis dans Firestore crée la collection `admins` avec un document dont l'**ID est ton UID** (contenu libre). L'onglet **Admin** apparaît alors pour toi.
3. Admin > Paramètres : prix de la boutique (4 000 DA/an par défaut), prix Premium du marché (1 000 DA par défaut, à décider), commission (20 %), nombre d'annonces gratuites (3) et **tes coordonnées de paiement** (CCP, BaridiMob, Edahabia) : elles s'affichent aux clients.
4. Publicité : renseigne `adsClient` et `adsSlot` en haut du bloc « boutiques, marché » de `js/app.js` (variable `PCFG`) après l'approbation de ton compte AdSense. Tant que c'est vide, aucune pub ne s'affiche. Elles ne sont prévues que dans les zones gratuites (liste du marché), jamais dans les formations ni les pages de boutique.

**Comment ça marche**
- **Boutique** : le magasin remplit sa vitrine, le prix annuel s'affiche, il envoie la référence de son virement. Tu **confirmes** dans Admin > Paiements : la boutique devient visible et peut publier (photos, vidéos, promos, actualités) pendant 12 mois. À l'expiration, la vitrine disparaît jusqu'au renouvellement.
- **Marché** : 3 annonces gratuites par membre, puis Premium (même circuit de paiement). Les annonces se signalent ; tu les retires dans Admin > Signalements. Le contact se fait par téléphone ou WhatsApp, sans panier.
- **Formations** : un professeur candidate, tu le valides, il crée ses formations (prix libre, aperçu gratuit) et ajoute des leçons par **liens vidéo** (YouTube non répertorié, Vimeo, Bunny). Tu valides la formation. L'élève envoie sa référence de paiement ; à ta confirmation il accède aux leçons et une **vente** est enregistrée avec la part du professeur (80 % par défaut). Admin > Ventes & versements te dit combien verser à chacun.

**Limites à connaître**
- Les paiements sont **manuels** (virement + validation). Le paiement en ligne automatique (Chargily / SATIM) demande un serveur : non inclus.
- Les images sont compressées puis stockées dans Firestore (pas de Firebase Storage). C'est suffisant pour démarrer ; pour beaucoup de contenu, prévois Cloudinary ou Bunny.
- Les **vidéos ne sont pas verrouillées techniquement** : le lien d'une leçon n'est visible que des acheteurs, mais un acheteur peut le partager. Pour une vraie protection, il faut un hébergeur vidéo à liens signés (serveur).
- Le quota de 3 annonces est appliqué par l'application, pas par les règles : un utilisateur technique pourrait le contourner. Pour le verrouiller, il faut un serveur.
- Le site exige toujours une connexion : les boutiques et le marché ne sont donc pas visibles des moteurs de recherche.
- Les textes légaux (bouton en bas de page) sont des **modèles** : fais-les relire par un juriste. Tu encaisses de l'argent pour des tiers : renseigne-toi sur le statut d'activité et la fiscalité en Algérie avant d'ouvrir les paiements.

## v9 : structure, polices, animations
- **Navigation** en 5 entrées : Accueil · Apprendre (Académie, Théorie, Maqâmât, Formations) · Pratiquer (Instruments, Jeux, Quiz) · Découvrir (Chansons, Communauté) · Boutiques & Marché. Sur mobile : barre fixe en bas et menu qui monte du bas. L'entrée **Admin** n'apparaît que pour les administrateurs.
- **Polices embarquées** dans `css/style.css` (Atkinson Hyperlegible, Lexend, Tajawal pour l'arabe) : plus aucune dépendance à Google Fonts, le site s'affiche pareil hors ligne. Le bouton « Aa » règle toujours la taille du texte.
- **Compteur d'XP** dans l'en-tête avec rang ; il s'anime quand tu gagnes des XP, avec confettis à chaque nouveau rang.
- **Effets** (`DZFX` à la fin de `js/app.js`) : confettis, sons d'interface (bouton haut-parleur de l'en-tête pour les couper), ondulation au clic, reflet qui suit la souris sur les cartes, apparition en cascade, barre de progression des jeux. Tout est coupé automatiquement si l'appareil demande « réduire les animations ».

## Traduction : état
L'interface, le Laboratoire des Maqâmât et l'Arcade sont en FR / EN / AR. Les corps de cours ajoutés en v6/v7 et la banque de quiz restent à relire et traduire en anglais et en arabe (aucune traduction automatique n'est envoyée à un service externe).

## v10 : couleurs
- **Mode clair** : fond crème chaud, surfaces ivoire, textes plus foncés et vert émeraude / or plus profonds (meilleur contraste), bandeau et pages d'accueil en vert profond. **Mode sombre** : bleu nuit plus profond, moins de néon (le magenta disparaît au profit de l'émeraude et de l'or).
- **Reflet de la souris** sur les cartes réduit de plus des deux tiers (rayon et intensité). Pour le supprimer : retirer les règles `::after` du bloc « Lumière de la souris » à la fin de `css/style.css`.

## Feuille de route (à faire ensuite, demande un serveur)
- Paiement en ligne automatique (Edahabia / CIB) et versements aux professeurs.
- Vidéos protégées par liens signés.
- Quota du marché verrouillé côté serveur, vitrines publiques indexables, notifications.
- Traductions complètes des cours et des quiz.
