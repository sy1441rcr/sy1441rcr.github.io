# SBH Colony Public Park — Case Website

A public, animated, single-page website documenting the decades-long fight to protect
the public park reserved in 1976 in SBH (Mohiuddin) Colony, Survey No. 1441, Raichur,
Karnataka — with the full set of original documents and a public comments section.

**Live goal:** `https://<your-github-username>.github.io/sbh-colony-park/`

---

## 1. What's in this repo

```
sbh-colony-park/
├── index.html              Main page (all sections)
├── css/style.css           All styling + animations
├── js/data.js              Timeline + documents content — EDIT THIS to update facts
├── js/main.js              Nav, counters, timeline/document rendering
├── js/firebase-config.js   PASTE your Firebase project config here
├── js/comments.js          Google sign-in + Firestore comments logic
├── documents/              Public PDFs (source evidence, orders, correspondence)
└── assets/images/          Site photos and layout images
```

> **Editing content:** You almost never need to touch `index.html` or the CSS to
> update facts. Add or edit timeline events and document cards in `js/data.js`.

## 2. Publish it on GitHub Pages (free)

1. Create a new **empty public repository** on GitHub (no README/.gitignore) —
   e.g. `sbh-colony-park` — under your account.
2. From this folder, push it:
   ```powershell
   git init
   git add .
   git commit -m "Initial site: SBH Colony Public Park"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sbh-colony-park.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch → `main` / `(root)`** → Save.
4. Your site will be live in 1–2 minutes at the URL GitHub shows you.

## 3. Enable public comments (Google sign-in, ~10 minutes, free)

The comments box uses **Firebase** (Google's own backend-as-a-service) so that anyone
with a Google account can sign in and post — no separate account needed, no ads,
no tracking widgets.

1. Go to **https://console.firebase.google.com** → **Add project** (any name, e.g.
   `sbh-colony-park`) → disable Google Analytics if you don't need it → Create.
2. In the project: **Build → Authentication → Get started → Sign-in method → Google
   → Enable** → Save.
3. **Build → Firestore Database → Create database → Start in production mode** →
   pick a location close to India (e.g. `asia-south1`) → Enable.
4. Go to **Project settings (gear icon) → General → Your apps → Add app → Web (`</>`)**,
   give it a nickname, and copy the `firebaseConfig` object it shows you.
5. Paste those values into **`js/firebase-config.js`** in this repo (replace the
   placeholder values), then commit and push.
6. In **Firestore Database → Rules**, replace the contents with the rules below and
   click **Publish**:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /comments/{commentId} {
         allow read: if true;
         allow create: if request.auth != null
                       && request.resource.data.uid == request.auth.uid
                       && request.resource.data.text is string
                       && request.resource.data.text.size() > 0
                       && request.resource.data.text.size() <= 1000;
         allow update: if false;
         allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
       }
     }
   }
   ```

7. Back in **Authentication → Settings → Authorized domains**, add your GitHub
   Pages domain (e.g. `<your-username>.github.io`) if it isn't listed automatically.

That's it — reload the live site and the "Sign in with Google" button will work.
You (the project owner) can moderate/delete any comment directly from the
**Firestore Database** console if needed, even without being its author.

## 4. Content & safety notes

- **Legal-strategy documents are deliberately excluded.** The "Brief to Counsel"
  and the "Meeting Brief / Talking Points" are *not* included in `documents/`
  because they discuss legal strategy and negotiation tactics — publishing them
  would hand the opposing side a preview of your arguments. Keep those private.
- **Personal phone numbers:** several of the scanned letters/notices in
  `documents/` contain residents' personal mobile numbers (visible in the scanned
  image itself). Consider redacting these (e.g. with any PDF editor or
  `pypdf`/image blur) before or after publishing, if you'd prefer not to expose them.
- **Stick to verifiable facts.** Everything on the page is drawn from official
  documents (court orders are public record). Keep new additions factual and
  cite the source document — this both protects you legally and makes the page
  more persuasive.

## 5. Local preview

No build step is required — open `index.html` directly in a browser, or serve it
locally for the most accurate preview:

```powershell
python -m http.server 8000
# then visit http://localhost:8000
```

## 6. Optional next steps

- Add a custom domain (GitHub Pages → Settings → Pages → Custom domain).
- Add a Kannada-language toggle for local residents and officials.
- Add an analytics snippet (e.g. GoPlausible/Umami) to see how many people visit.
