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
Ces règles couvrent la communauté, les chansons, les scores **et** les boutiques, le marché et les formations. **Je n'ai pas pu les tester avec l'émulateur Firebase** : colle-les, puis utilise « Simulateur de règles » avant l'ouverture au public.
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    function owner(uid) { return signedIn() && request.auth.uid == uid; }
    function isAdmin() { return signedIn() && exists(/databases/$(database)/documents/admins/$(request.auth.uid)); }

    match /users/{uid} { allow read, create, update, delete: if owner(uid); }
    match /admins/{uid} { allow read: if owner(uid); allow write: if false; }   // créer les administrateurs à la main dans la console
    match /config/{id} { allow read: if signedIn(); allow write: if isAdmin(); }

    match /posts/{postId} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid
        && request.resource.data.text is string && request.resource.data.text.size() <= 2000;
      allow update: if signedIn() && (
        (resource.data.uid == request.auth.uid && request.resource.data.uid == request.auth.uid)
        || (request.resource.data.diff(resource.data).affectedKeys().hasOnly(['likedBy'])
          && request.resource.data.likedBy is list
          && ((request.resource.data.likedBy.hasAll(resource.data.likedBy)
              && request.resource.data.likedBy.size() == resource.data.likedBy.size() + 1
              && request.resource.data.likedBy.hasAny([request.auth.uid])
              && !resource.data.likedBy.hasAny([request.auth.uid]))
            || (resource.data.likedBy.hasAll(request.resource.data.likedBy)
              && resource.data.likedBy.size() == request.resource.data.likedBy.size() + 1
              && resource.data.likedBy.hasAny([request.auth.uid])
              && !request.resource.data.likedBy.hasAny([request.auth.uid])))));
      allow delete: if signedIn() && resource.data.uid == request.auth.uid;
    }
    match /songs/{songId} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid
        && request.resource.data.title is string && request.resource.data.title.size() <= 160;
      allow update, delete: if signedIn() && resource.data.uid == request.auth.uid;
    }
    match /scores/{scoreId} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid;
      allow update, delete: if signedIn() && resource.data.uid == request.auth.uid;
    }

    // ---- Boutiques : le propriétaire ne peut ni se valider ni prolonger son abonnement ----
    match /stores/{sid} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status == 'pending' && request.resource.data.paidUntil == 0
        && request.resource.data.name is string && request.resource.data.name.size() <= 80;
      allow update: if isAdmin() || (owner(resource.data.ownerUid)
        && request.resource.data.ownerUid == resource.data.ownerUid
        && request.resource.data.status == resource.data.status
        && request.resource.data.paidUntil == resource.data.paidUntil
        && request.resource.data.slug == resource.data.slug);
      allow delete: if isAdmin();
      match /posts/{pid} {
        allow read: if signedIn();
        allow create: if signedIn() && request.resource.data.ownerUid == request.auth.uid
          && get(/databases/$(database)/documents/stores/$(sid)).data.ownerUid == request.auth.uid
          && get(/databases/$(database)/documents/stores/$(sid)).data.status == 'approved'
          && get(/databases/$(database)/documents/stores/$(sid)).data.paidUntil > request.time.toMillis();
        allow update, delete: if isAdmin() || (signedIn() && resource.data.ownerUid == request.auth.uid);
      }
    }

    // ---- Marché (le quota de 3 annonces gratuites est contrôlé par l'application, pas par ces règles) ----
    match /market/{id} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.ownerUid == request.auth.uid
        && request.resource.data.status == 'active'
        && request.resource.data.title is string && request.resource.data.title.size() <= 120;
      allow update: if isAdmin() || (owner(resource.data.ownerUid)
        && request.resource.data.ownerUid == resource.data.ownerUid
        && request.resource.data.status in ['active', 'sold', 'removed']);
      allow delete: if isAdmin();
    }
    match /quotas/{uid} {
      allow read: if owner(uid) || isAdmin();
      allow create: if owner(uid) && request.resource.data.used == 1 && request.resource.data.premiumUntil == 0;
      allow update: if isAdmin() || (owner(uid)
        && request.resource.data.premiumUntil == resource.data.premiumUntil
        && request.resource.data.used == resource.data.used + 1);
    }

    // ---- Paiements (virement manuel, validés par l'administrateur) ----
    match /payments/{id} {
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid && request.resource.data.status == 'pending';
      allow read: if isAdmin() || (signedIn() && resource.data.uid == request.auth.uid);
      allow update, delete: if isAdmin();
    }

    // ---- Formations ----
    match /teachers/{uid} {
      allow read: if owner(uid) || isAdmin();
      allow create: if owner(uid) && request.resource.data.status == 'pending';
      allow update: if isAdmin() || (owner(uid) && request.resource.data.status == resource.data.status);
    }
    match /courses/{cid} {
      allow read: if signedIn();
      allow create: if signedIn() && request.resource.data.teacherUid == request.auth.uid
        && request.resource.data.status == 'pending'
        && exists(/databases/$(database)/documents/teachers/$(request.auth.uid))
        && get(/databases/$(database)/documents/teachers/$(request.auth.uid)).data.status == 'approved';
      allow update: if isAdmin() || (owner(resource.data.teacherUid)
        && request.resource.data.teacherUid == resource.data.teacherUid
        && request.resource.data.status == resource.data.status);
      allow delete: if isAdmin();
      match /lessons/{lid} {
        allow read: if signedIn() && (isAdmin()
          || get(/databases/$(database)/documents/courses/$(cid)).data.teacherUid == request.auth.uid
          || get(/databases/$(database)/documents/courses/$(cid)).data.price == 0
          || exists(/databases/$(database)/documents/access/$(request.auth.uid + '_' + cid)));
        allow create, update, delete: if signedIn() && (isAdmin()
          || get(/databases/$(database)/documents/courses/$(cid)).data.teacherUid == request.auth.uid);
      }
    }
    match /access/{aid} {
      allow read: if isAdmin() || (signedIn() && aid.matches(request.auth.uid + '_.*'))
        || (signedIn() && resource != null && resource.data.uid == request.auth.uid);
      allow write: if isAdmin();
    }
    match /sales/{id} {
      allow read: if isAdmin() || (signedIn() && resource.data.teacherUid == request.auth.uid);
      allow write: if isAdmin();
    }
    match /reports/{id} {
      allow create: if signedIn() && request.resource.data.byUid == request.auth.uid;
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

## Traduction : état
L'interface, le Laboratoire des Maqâmât et l'Arcade sont en FR / EN / AR. Les corps de cours ajoutés en v6/v7 et la banque de quiz restent à relire et traduire en anglais et en arabe (aucune traduction automatique n'est envoyée à un service externe).

## Feuille de route (à faire ensuite, demande un serveur)
- Paiement en ligne automatique (Edahabia / CIB) et versements aux professeurs.
- Vidéos protégées par liens signés.
- Quota du marché verrouillé côté serveur, vitrines publiques indexables, notifications.
- Traductions complètes des cours et des quiz.
