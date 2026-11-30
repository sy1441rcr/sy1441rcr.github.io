# Survey 1441 — Civic Issues Website

A public, animated, multi-page website built by residents of SBH Colony, Survey No.
1441, Raichur, Karnataka to document civic issues affecting the colony — each with
its own set of original documents and a public comments section. Currently covers:

- **Public Park** (`/issues/park/`) — the decades-long fight to protect the park
  land reserved in 1976.
- **Groundwater Complaint** (`/issues/groundwater/`) — unauthorized commercial
  tanker extraction from public open space between the colony's two parks.
- **Stray Dogs** — parked for now; a page will be added once documentation is ready.

**Live site:** `https://sy1441rcr.github.io/`

---

## 1. What's in this repo

```
sy1441rcr.github.io/
├── index.html              Hub/home page — links out to each campaign
├── css/style.css           Hub styling (charcoal + amber palette; see §7)
├── js/main.js              Hub-only nav + animation init
├── js/translate.js         Kannada translation toggle (see §6)
├── assets/                 Hub favicons (each page's favicon matches its nav icon)
│
└── issues/                 All civic-issue campaigns live under here. Non-issue
    │                       content (if any is added later) stays outside this folder.
    ├── park/               Campaign 1: Public Park (green palette)
    │   ├── index.html
    │   ├── css/style.css
    │   ├── js/ (data.js, main.js, firebase-config.js, comments.js, translate.js)
    │   ├── documents/      Public PDFs for this campaign
    │   └── assets/         Images + favicons for this campaign
    │
    └── groundwater/        Campaign 2: Groundwater Complaint (blue palette)
        ├── index.html
        ├── css/style.css
        ├── js/ (data.js, main.js, firebase-config.js, comments.js, translate.js)
        ├── documents/
        └── assets/ (images/, videos/)
```

> **Editing content:** You almost never need to touch the `index.html` or CSS files
> to update facts. Add or edit timeline events and document cards in each campaign's
> `js/data.js`. To add a new campaign, copy the `issues/groundwater/` folder as a
> template, replace its content/documents, give it its own
> `window.COMMENTS_COLLECTION` name (see §3 below), and add a card for it to the
> root `index.html`.
>
> **Document status badges:** each entry in a campaign's `DOCUMENTS` array (in
> `js/data.js`) can set `status: "submitted"`, `"pending"`, or `"reference"` to show
> a small badge on its card (e.g. a letter drafted but not yet posted). Omit the
> field for no badge.
>
> **Video evidence:** a campaign can define a `VIDEOS` array in `js/data.js`
> (date, title, desc, src, poster) and add a `<div id="videoGrid">` section to its
> `index.html` to show a video gallery — see `issues/groundwater/` for a working
> example. Strip audio before publishing any video unless you've deliberately
> decided to keep it (see §4).

## 2. Publish it on GitHub Pages (free)

1. Create a new **empty public repository** on GitHub named exactly
   `<your-org-or-username>.github.io` (no README/.gitignore) — this special name
   serves the site at the clean root URL with no repo-name suffix.
2. From this folder, push it:
   ```powershell
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-org>/<your-org>.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch → `main` / `(root)`** → Save.
4. Your site will be live in 1–2 minutes at the URL GitHub shows you.

## 3. Enable public comments (Google sign-in, ~10 minutes, free)

The comments box uses **Firebase** (Google's own backend-as-a-service) so that anyone
with a Google account can sign in and post — no separate account needed, no ads,
no tracking widgets. **One Firebase project serves every campaign page** — each
page's comments are kept separate by writing to its own Firestore *collection*
(set via `window.COMMENTS_COLLECTION` near the bottom of each page's HTML, just
before `comments.js` loads):

| Campaign      | Collection name          |
|---------------|---------------------------|
| Public Park   | `comments` (default)       |
| Groundwater   | `comments_groundwater`     |
| Stray Dogs (future) | `comments_straydogs` (rule pre-provisioned below) |

1. Go to **https://console.firebase.google.com** → **Add project** (any name, e.g.
   `sbh-colony-park`) → disable Google Analytics if you don't need it → Create.
2. In the project: **Build → Authentication → Get started → Sign-in method → Google
   → Enable** → Save.
3. **Build → Firestore Database → Create database → Start in production mode** →
   pick a location close to India (e.g. `asia-south1`) → Enable.
4. Go to **Project settings (gear icon) → General → Your apps → Add app → Web (`</>`)**,
   give it a nickname, and copy the `firebaseConfig` object it shows you.
5. Paste those values into **every campaign's `js/firebase-config.js`** in this repo
   (they're all identical copies of the same config), then commit and push.
6. In **Firestore Database → Rules**, replace the contents with the rules below and
   click **Publish**. This authorizes the park and groundwater collections now, and
   pre-provisions the stray-dogs collection so no further rules change is needed
   when that page is added later:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {

       function isValidComment() {
         return request.auth != null
           && request.resource.data.uid == request.auth.uid
           && request.resource.data.text is string
           && request.resource.data.text.size() > 0
           && request.resource.data.text.size() <= 1000
           && request.resource.data.address is string
           && request.resource.data.address.size() <= 100;
       }

       match /comments/{commentId} {
         allow read: if true;
         allow create: if isValidComment();
         allow update: if false;
         allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
       }

       match /comments_groundwater/{commentId} {
         allow read: if true;
         allow create: if isValidComment();
         allow update: if false;
         allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
       }

       match /comments_straydogs/{commentId} {
         allow read: if true;
         allow create: if isValidComment();
         allow update: if false;
         allow delete: if request.auth != null && request.auth.uid == resource.data.uid;
       }
     }
   }
   ```

7. Back in **Authentication → Settings → Authorized domains**, add your GitHub
   Pages domain (e.g. `sy1441rcr.github.io`) if it isn't listed automatically.

That's it — reload the live site and the "Sign in with Google" button will work on
every campaign page. You (the project owner) can moderate/delete any comment
directly from the **Firestore Database** console if needed, even without being
its author.

## 4. Content & safety notes

- **Legal-strategy documents are deliberately excluded from every campaign.** The
  Public Park campaign excludes its "Brief to Counsel" and "Meeting Brief / Talking
  Points"; the Groundwater campaign excludes its `BRIEF-TO-COUNSEL.pdf`. These
  documents discuss legal strategy and negotiation tactics — publishing them would
  hand the opposing side a preview of your arguments. Keep those private.
- **Personal safety / privacy exclusions:** the Groundwater campaign's
  `7-Police-Complaint-SHO.pdf` is deliberately **not** published — it names the
  complainant and describes a personal home-intimidation incident. Source
  documents like this should stay off the public site even if referenced
  internally. Review any new campaign's documents for similar personal details
  (phone numbers, home addresses, named individuals in unresolved safety
  situations) before publishing.
- **Unproven accusations naming a specific individual are also excluded.** The
  Groundwater campaign's Lokayukta complaint names a specific ex-councillor and
  accuses him of misusing public office — an accusation the Lokayukta's office
  never actually ruled on (it declined on jurisdictional grounds, since he no
  longer holds elected office). That letter is kept off the public site for this
  reason; the outcome is described in the timeline without naming him. Apply the
  same bar before publishing any document that names and accuses a specific
  person: has it actually been adjudicated, or is it still just an allegation?
- **Video evidence has its audio stripped before publishing** (see
  `issues/groundwater/assets/videos/`) as a precaution — visual evidence doesn't
  need an audio track, and it removes any risk of voices/conversation being
  inadvertently published. Keep original recordings with audio privately if
  needed; only publish the muted version.
- **The optional "House No. / Street" field on comments** is stored as a plain
  `address` string alongside each comment and is fully public once posted (same
  as the comment text itself) — commenters choose to add it voluntarily to lend
  their comment more credibility. It is not required, and nothing in the UI
  nudges anonymous or sensitive disclosures.
- **Personal phone numbers:** several of the scanned letters/notices across
  campaigns contain residents' personal mobile numbers (visible in the scanned
  image itself). Consider redacting these (e.g. with any PDF editor or
  `pypdf`/image blur) before or after publishing, if you'd prefer not to expose them.
- **Stick to verifiable facts.** Everything on each page is drawn from official
  documents. Keep new additions factual and cite the source document — this both
  protects you legally and makes the page more persuasive.

## 5. Local preview

No build step is required — open `index.html` directly in a browser, or serve the
whole repo locally for the most accurate preview (campaign pages use relative
links, so serve from the repo root, not from inside `issues/park/` or
`issues/groundwater/`):

```powershell
python -m http.server 8000
# then visit http://localhost:8000 (hub), http://localhost:8000/issues/park/, http://localhost:8000/issues/groundwater/
```

## 6. Kannada translation toggle

Every page has an "EN / ಕನ್ನಡ" button in the nav (`js/translate.js` in each
campaign + the hub). It uses Google's free **Website Translator** — the same
technology behind the old Google Translate website widget. Clicking "ಕನ್ನಡ"
sets a `googtrans=/en/kn` cookie and reloads the page; Google's script then
auto-translates the whole DOM. Clicking "EN" clears the cookie and reloads to
restore the original text.

**Important caveats:**
- This is built on a **legacy, officially-unsupported Google feature** (Google
  discontinued formal support for this widget in Dec 2019, but it still works
  as of this writing). It could stop working if Google removes it — there's no
  SLA or guarantee.
- Translation quality is automated/machine-translated, not human-reviewed —
  fine for general understanding, but don't rely on it for legally-precise
  wording. The original English (the authoritative version) is always one
  click away via the "EN" button.
- No separate Kannada content needs to be maintained — it translates whatever
  is currently in `js/data.js`/the HTML automatically, so new timeline entries
  or documents are translated immediately without extra work.

## 7. Color palette per campaign

Each page has its own, independent color identity, implemented by giving each
campaign's `css/style.css` its own `:root` variable values — the rest of the
stylesheet (hundreds of rules) reads from `var(--green-700)` etc. and never
needs to change:

| Page | Palette | Primary accent (`--green-700`) |
|------|---------|-------------------------------|
| Hub (`/`) | Charcoal + amber | `#b45309` |
| Public Park | Green | `#2e7d32` |
| Groundwater | Blue | `#1565c0` |

To theme a new campaign, copy an existing campaign's `css/style.css` and edit
only the `:root { ... }` block at the top (the `--green-*` variable *names*
stay the same everywhere — only their hex *values* change) plus the
`--ink-rgb` value (used for the mobile nav backdrop and hero photo overlay)
and the `--shadow-*` rgba tint. `--amber`, `--red`, and `--grey` are kept
consistent across all campaigns since they carry fixed meaning (highlights,
problems, neutral text).

## 8. Optional next steps

- Add a custom domain (GitHub Pages → Settings → Pages → Custom domain).
- Add an analytics snippet (e.g. GoPlausible/Umami) to see how many people visit.
- Build the Stray Dogs campaign page once documentation is ready — copy
  `issues/groundwater/` as a starting template, set its own `COMMENTS_COLLECTION`
  (`comments_straydogs`, already pre-provisioned in the Firestore rules above),
  pick a palette per §7, and replace the "Coming Soon" card on the hub
  `index.html` with a live link.
