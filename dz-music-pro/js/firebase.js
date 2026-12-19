import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
const provider = new GoogleAuthProvider();

export async function loginWithGoogle() {
  try {
    await signInWithPopup(auth, provider);
    DZCore.toast("Connecté avec succès !", "ok");
  } catch (e) {
    console.error(e);
    DZCore.toast("Erreur de connexion : " + e.message, "err");
  }
}

export async function logoutUser() {
  await signOut(auth);
  DZCore.toast("Déconnecté.", "info");
}

export async function syncXP(user) {
  if (!user) return;
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const localXP = DZCore.getXP();

  if (snap.exists()) {
    const cloudXP = snap.data().xp || 0;
    const bestXP = Math.max(localXP, cloudXP);
    DZCore.lsSet("dz_music_xp", String(bestXP));
    if (bestXP !== cloudXP) await setDoc(ref, { xp: bestXP }, { merge: true });
    const el = document.getElementById("dz-xp-badge");
    if (el) el.textContent = `${bestXP} XP`;
  } else {
    await setDoc(ref, {
      name: user.displayName || "Musicien",
      xp: localXP,
      updatedAt: Date.now()
    });
  }
}

onAuthStateChanged(auth, (user) => {
  window.DZUser = user;
  if (user) syncXP(user);
});