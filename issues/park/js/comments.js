/* ==========================================================================
   SBH Colony Public Park — comments.js
   Public comments, authenticated via "Sign in with Google" (Firebase Auth),
   stored in Firestore. No login = read only. Signed-in users can post and
   delete their own comments.
   ========================================================================== */

(function () {
  const PLACEHOLDER_KEY = "YOUR_API_KEY";
  const configured = typeof firebaseConfig !== "undefined" && firebaseConfig.apiKey !== PLACEHOLDER_KEY;
  const COLLECTION = window.COMMENTS_COLLECTION || "comments";

  const signInBtn   = document.getElementById("signInBtn");
  const signOutBtn  = document.getElementById("signOutBtn");
  const userArea    = document.getElementById("userArea");
  const userPhoto   = document.getElementById("userPhoto");
  const userName    = document.getElementById("userName");
  const commentForm = document.getElementById("commentForm");
  const commentInput= document.getElementById("commentInput");
  const commentAddress = document.getElementById("commentAddress");
  const commentList = document.getElementById("commentList");

  if (!configured) {
    commentList.innerHTML = `<p class="comment-empty">
      Comments aren't set up yet. Add your Firebase project config in
      <code>js/firebase-config.js</code> to enable public comments.
    </p>`;
    signInBtn.disabled = true;
    signInBtn.title = "Comments are not configured yet";
    return;
  }

  const auth = firebase.auth();
  const db   = firebase.firestore();
  const provider = new firebase.auth.GoogleAuthProvider();

  let currentUser = null;

  signInBtn.addEventListener("click", () => {
    auth.signInWithPopup(provider).catch(err => {
      console.error(err);
      alert("Sign-in failed: " + err.message);
    });
  });

  signOutBtn.addEventListener("click", () => auth.signOut());

  auth.onAuthStateChanged((user) => {
    currentUser = user;
    if (user) {
      signInBtn.classList.add("hidden");
      userArea.classList.remove("hidden");
      commentForm.classList.remove("hidden");
      userPhoto.src = user.photoURL || "";
      userName.textContent = user.displayName || "Anonymous";
    } else {
      signInBtn.classList.remove("hidden");
      userArea.classList.add("hidden");
      commentForm.classList.add("hidden");
    }
  });

  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = commentInput.value.trim();
    const address = commentAddress.value.trim().slice(0, 100);
    if (!text || !currentUser) return;

    db.collection(COLLECTION).add({
      uid: currentUser.uid,
      name: currentUser.displayName || "Anonymous",
      photoURL: currentUser.photoURL || "",
      text: text.slice(0, 1000),
      address: address,
      createdAt: firebase.firestore.FieldValue.serverTimestamp(),
    }).then(() => {
      commentInput.value = "";
      commentAddress.value = "";
    }).catch(err => {
      console.error(err);
      alert("Could not post your comment: " + err.message);
    });
  });

  db.collection(COLLECTION).orderBy("createdAt", "desc").limit(200)
    .onSnapshot((snapshot) => {
      if (snapshot.empty) {
        commentList.innerHTML = `<p class="comment-empty">No comments yet — be the first to share an update.</p>`;
        return;
      }
      commentList.innerHTML = snapshot.docs.map(doc => {
        const c = doc.data();
        const when = c.createdAt ? c.createdAt.toDate().toLocaleString(undefined, {
          year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
        }) : "just now";
        const canDelete = currentUser && currentUser.uid === c.uid;
        const photo = c.photoURL
          ? `<img src="${c.photoURL}" alt="">`
          : `<div class="avatar-fallback"><i class="fa-solid fa-user"></i></div>`;
        const addressLine = c.address
          ? `<span class="comment-address"><i class="fa-solid fa-location-dot"></i>${escapeHtml(c.address)}</span>`
          : "";
        return `
          <div class="comment" data-id="${doc.id}">
            ${photo}
            <div class="comment-body">
              <div class="comment-meta"><strong>${escapeHtml(c.name)}</strong><span>${when}</span></div>
              ${addressLine}
              <p>${escapeHtml(c.text)}</p>
              ${canDelete ? `<button class="comment-delete" data-id="${doc.id}"><i class="fa-solid fa-trash"></i> Delete</button>` : ""}
            </div>
          </div>`;
      }).join("");
    }, (err) => {
      console.error(err);
      commentList.innerHTML = `<p class="comment-empty">Comments are temporarily unavailable.</p>`;
    });

  commentList.addEventListener("click", (e) => {
    const btn = e.target.closest(".comment-delete");
    if (!btn) return;
    db.collection(COLLECTION).doc(btn.dataset.id).delete().catch(err => {
      alert("Could not delete: " + err.message);
    });
  });

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
})();
