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
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Do not edit below this line.
if (typeof firebase !== "undefined") {
  firebase.initializeApp(firebaseConfig);
}
