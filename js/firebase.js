    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
    import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
    import { getFirestore, doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, arrayUnion, arrayRemove, onSnapshot, query, limit, serverTimestamp, getDocs, where } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
    // Configuration du projet Firebase « dz-music » (valeurs publiques : la protection vient des règles Firestore, voir README.md).
    const firebaseConfig = {
      apiKey: "AIzaSyBf-2lGEGc-wmY-Pt1n2iWx2VJERBSFmQo",
      authDomain: "dz-music-f4d24.firebaseapp.com",
      projectId: "dz-music-f4d24",
      storageBucket: "dz-music-f4d24.firebasestorage.app",
      messagingSenderId: "86108853141",
      appId: "1:86108853141:web:092e7ec73de3842c5fdc9c"
    };
    const cfg = firebaseConfig;
    const $ = id => document.getElementById(id);
    const L = {
      fr:{tLogin:'Bienvenue sur DZ Music',tSign:'Créer un compte',dLogin:'Connecte-toi avec ton nom d’utilisateur.',dSign:'Choisis un nom d’utilisateur unique et un mot de passe.',bLogin:'Se connecter',bSign:'Créer mon compte',toSign:'Pas encore de compte ? Créer un compte',toLogin:'Déjà un compte ? Se connecter',phUser:'Nom d’utilisateur (lettres, chiffres, _)',phPass:'Mot de passe (min. 6 caractères)',phPass2:'Confirmer le mot de passe',note:'Nom d’utilisateur : 3 à 20 caractères (a-z, 0-9, . _ -). Mot de passe : 6 caractères minimum.',
        err:{username:"Nom d'utilisateur invalide (3 à 20 caractères : a-z, 0-9, . _ -).",weak:'Mot de passe trop court (6 min).',mismatch:'Les mots de passe sont différents.',taken:'Ce nom est déjà utilisé.',bad:'Identifiants incorrects.',disabled:'Connexion par e-mail/mot de passe désactivée dans Firebase.',many:'Trop de tentatives, réessaie plus tard.',network:'Erreur réseau.',other:'Erreur, réessaie.'}},
      en:{tLogin:'Welcome to DZ Music',tSign:'Create an account',dLogin:'Sign in with your username.',dSign:'Pick a unique username and password.',bLogin:'Sign in',bSign:'Create account',toSign:'No account yet? Create one',toLogin:'Already have an account? Sign in',phUser:'Username (letters, numbers, _)',phPass:'Password (min. 6 chars)',phPass2:'Confirm password',note:'Username: 3–20 chars (a-z, 0-9, . _ -). Password: 6+ chars.',
        err:{username:'Invalid username (3–20 chars: a-z, 0-9, . _ -).',weak:'Password too short (6 min).',mismatch:'Passwords do not match.',taken:'Username already taken.',bad:'Wrong credentials.',disabled:'Email/password sign-in is disabled in Firebase.',many:'Too many attempts, try later.',network:'Network error.',other:'Error, please retry.'}},
      ar:{tLogin:'مرحباً بك في DZ Music',tSign:'إنشاء حساب جديد',dLogin:'سجّل الدخول باسم المستخدم الخاص بك.',dSign:'اختر اسم مستخدم فريداً وكلمة مرور.',bLogin:'تسجيل الدخول',bSign:'إنشاء الحساب',toSign:'ليس لديك حساب؟ أنشئ حساباً',toLogin:'لديك حساب؟ سجّل الدخول',phUser:'اسم المستخدم (حروف إنجليزية، أرقام، _)',phPass:'كلمة المرور (6 أحرف على الأقل)',phPass2:'تأكيد كلمة المرور',note:'اسم المستخدم: 3 إلى 20 حرفاً. كلمة المرور: 6 أحرف على الأقل.',
        err:{username:'اسم مستخدم غير صالح.',weak:'كلمة المرور قصيرة (6 أحرف على الأقل).',mismatch:'كلمتا المرور غير متطابقتين.',taken:'الاسم مستعمل.',bad:'بيانات الدخول خاطئة.',disabled:'تسجيل الدخول بالبريد وكلمة المرور معطّل في Firebase.',many:'محاولات كثيرة، حاول لاحقاً.',network:'خطأ في الشبكة.',other:'حدث خطأ، أعد المحاولة.'}}
    };
    // Les anciens comptes utilisent @dzmusic.local, les comptes créés récemment @dzmusic.app : on essaie les deux.
    const DOMAINS = ['@dzmusic.local', '@dzmusic.app'];
    let mode = 'login', busy = false, errKey = '', errCode = '', auth, db, unsubPosts, unsubSongs, unsubScores;

    function gateText() {
      const m = L[window.currentLang] || L.fr;
      $('gate-title').textContent = mode === 'login' ? m.tLogin : m.tSign;
      $('gate-desc').textContent = mode === 'login' ? m.dLogin : m.dSign;
      $('gate-btn').textContent = mode === 'login' ? m.bLogin : m.bSign;
      $('gate-switch').textContent = mode === 'login' ? m.toSign : m.toLogin;
      $('gate-user').placeholder = m.phUser; $('gate-pass').placeholder = m.phPass; $('gate-pass2').placeholder = m.phPass2;
      $('gate-pass2').classList.toggle('hidden', mode !== 'signup'); $('gate-note').textContent = m.note;
      const msg = errKey ? m.err[errKey] + (errKey === 'other' && errCode ? ' (' + errCode + ')' : '') : '';
      $('gate-msg').textContent = msg; $('gate-msg').classList.toggle('hidden', !msg);
    }
    window.dzGateText = gateText;
    window.dzSwitchMode = () => { mode = mode === 'login' ? 'signup' : 'login'; errKey = ''; gateText(); };

    const app = initializeApp(cfg); auth = getAuth(app); db = getFirestore(app);
    window.dzFS = { db, doc, getDoc, getDocs, setDoc, addDoc, updateDoc, deleteDoc, collection, query, where, limit };
    let currentUser = null, loaded = false, lastSaved = '', timer = null;

    async function saveNow(force) {
      if (!currentUser || (!loaded && !force)) return;
      const d = window.dzGetData(), snap = JSON.stringify(d);
      if (!force && snap === lastSaved) return;
      lastSaved = snap;
      await setDoc(doc(db, 'users', currentUser.uid), { ...d, updatedAt: serverTimestamp() }, { merge: true });
    }
    window.dzSaveCloud = () => { clearTimeout(timer); timer = setTimeout(() => saveNow().catch(() => {}), 800); };
    window.dzLogout = async () => { if (unsubPosts) unsubPosts(); if (unsubSongs) unsubSongs(); if (unsubScores) unsubScores(); await signOut(auth); location.reload(); };

    const who = () => (window.dzUser?.name || 'Musicien DZ').slice(0, 80);
    window.dzAddPost = text => currentUser && addDoc(collection(db, 'posts'), { uid: currentUser.uid, author: who(), name: who(), role: 'Membre', text, likedBy: [], ts: Date.now(), createdAt: serverTimestamp() });
    window.dzToggleLike = (id, liked) => updateDoc(doc(db, 'posts', id), { likedBy: liked ? arrayRemove(currentUser.uid) : arrayUnion(currentUser.uid) });
    window.dzDeletePost = id => deleteDoc(doc(db, 'posts', id));
    window.dzAddSong = sg => currentUser && addDoc(collection(db, 'songs'), { ...sg, style: sg.genre, lyrics: sg.desc || '', uid: currentUser.uid, author: who(), ts: Date.now(), createdAt: serverTimestamp() });
    window.dzDeleteSong = id => deleteDoc(doc(db, 'songs', id));
    window.dzAddScore = sc => currentUser && addDoc(collection(db, 'scores'), { ...sc, uid: currentUser.uid, author: who(), ts: Date.now(), createdAt: serverTimestamp() });
    window.dzDeleteScore = id => deleteDoc(doc(db, 'scores', id));

    window.dzSubmit = async ev => {
      ev.preventDefault(); if (busy) return;
      const u = $('gate-user').value.trim().toLowerCase(), p = $('gate-pass').value;
      errKey = ''; errCode = '';
      if (!/^[a-z0-9._-]{3,20}$/.test(u)) { errKey = 'username'; return gateText(); }
      if (p.length < 6) { errKey = 'weak'; return gateText(); }
      if (mode === 'signup' && p !== $('gate-pass2').value) { errKey = 'mismatch'; return gateText(); }
      busy = true; const btn = $('gate-btn'); btn.disabled = true; btn.classList.add('opacity-60');
      try {
        if (mode === 'signup') {
          const cred = await createUserWithEmailAndPassword(auth, u + DOMAINS[0], p);
          await updateProfile(cred.user, { displayName: u });
        } else {
          let lastErr = null;
          for (const dom of DOMAINS) {
            try { await signInWithEmailAndPassword(auth, u + dom, p); lastErr = null; break; }
            catch (e) { lastErr = e; if (!['auth/invalid-credential', 'auth/user-not-found', 'auth/wrong-password', 'auth/invalid-email'].includes(e.code)) break; }
          }
          if (lastErr) throw lastErr;
        }
      } catch (e) {
        errKey = { 'auth/email-already-in-use': 'taken', 'auth/invalid-credential': 'bad', 'auth/user-not-found': 'bad', 'auth/wrong-password': 'bad', 'auth/weak-password': 'weak', 'auth/operation-not-allowed': 'disabled', 'auth/too-many-requests': 'many', 'auth/network-request-failed': 'network' }[e.code] || 'other';
        errCode = e.code || '';
      }
      btn.disabled = false; btn.classList.remove('opacity-60'); busy = false; gateText();
    };

    const msOf = d => d.ts || (d.createdAt && d.createdAt.toMillis ? d.createdAt.toMillis() : 0);
    const norm = d => ({ ...d, ts: msOf(d), name: d.name || d.author, genre: d.genre || d.style, desc: d.desc || d.lyrics });
    const byTs = (a, b) => (b.ts || 0) - (a.ts || 0);
    const onErr = what => err => { console.error('Firestore ' + what, err); if (window.showToast) showToast('Erreur Firestore (' + what + ') : ' + (err.code || err.message)); };

    onAuthStateChanged(auth, async user => {
      if (!user) {
        if (unsubPosts) { unsubPosts(); unsubPosts = null; }
        if (unsubSongs) { unsubSongs(); unsubSongs = null; }
        if (unsubScores) { unsubScores(); unsubScores = null; }
        currentUser = null; loaded = false; window.dzUid = null;
        $('login-gate').classList.remove('hidden'); $('gate-form').classList.remove('hidden'); gateText(); return;
      }
      try {
        currentUser = user; window.dzUid = user.uid;
        const snap = await getDoc(doc(db, 'users', user.uid));
        const base = snap.exists() ? snap.data() : {};
        const name = user.displayName || base.name || (user.email || '').split('@')[0] || 'Musicien DZ';
        window.dzApplyData({ name, completedCourses: base.completedCourses, xp: base.xp, quizProgress: base.quizProgress, streak: base.streak, arcade: base.arcade, songs: base.songs, culture: base.culture }, { uid: user.uid, email: '', photoURL: '' });
        lastSaved = JSON.stringify(window.dzGetData());
        if (!snap.exists()) await saveNow(true);
        loaded = true;
        unsubPosts = onSnapshot(query(collection(db, 'posts'), limit(200)), s => window.dzSetPosts(s.docs.map(d => norm({ id: d.id, ...d.data() })).sort(byTs).slice(0, 50)), onErr('posts'));
        unsubSongs = onSnapshot(query(collection(db, 'songs'), limit(300)), s => window.dzSetSongs(s.docs.map(d => norm({ id: d.id, ...d.data() })).sort(byTs)), onErr('songs'));
        unsubScores = onSnapshot(query(collection(db, 'scores'), limit(200)), s => window.dzSetScores(s.docs.map(d => norm({ id: d.id, ...d.data() })).sort(byTs)), onErr('scores'));
        $('login-gate').classList.add('hidden'); document.dispatchEvent(new Event('dz-auth')); $('gate-pass').value = ''; $('gate-pass2').value = '';
        if (window.showToast) showToast('Bienvenue sur DZ Music Pro, ' + name + ' !');
      } catch (e) {
        errKey = 'other'; errCode = e.code || ''; await signOut(auth).catch(() => {});
        $('login-gate').classList.remove('hidden'); $('gate-form').classList.remove('hidden'); gateText();
      }
    });
