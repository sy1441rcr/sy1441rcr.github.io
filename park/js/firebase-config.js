/* ==========================================================================
   Firebase configuration — PASTE YOUR OWN PROJECT CONFIG HERE.
   This is safe to be public: it is a client identifier, not a secret.
   Security is enforced by the Firestore rules (see README.md), not by
   hiding this object.

   How to get these values:
   1. Go to https://console.firebase.google.com → Create a project (free).
   2. Project settings → General → "Your apps" → Add app → Web (</>).
   3. Copy the firebaseConfig object it gives you and paste it below.
   4. Enable Authentication → Sign-in method → Google.
   5. Create a Firestore Database (production mode) and paste the
      security rules from README.md into Firestore → Rules.
   ========================================================================== */

const firebaseConfig = {
  apiKey: "AIzaSyB6TlKWUHuUcndSKiwvqfPml0BageKLbKk",
  authDomain: "sbh-colony-park.firebaseapp.com",
  projectId: "sbh-colony-park",
  storageBucket: "sbh-colony-park.firebasestorage.app",
  messagingSenderId: "331114696457",
  appId: "1:331114696457:web:745f0ee5cb62d899398dd8",
};

// Do not edit below this line.
if (typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
}
