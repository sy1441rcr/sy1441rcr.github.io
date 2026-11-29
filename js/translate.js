/* ==========================================================================
   Survey 1441 — translate.js
   Kannada translation toggle, powered by the free (legacy, unsupported)
   Google Website Translator. Default language is English; clicking
   "ಕನ್ನಡ" sets the googtrans cookie and reloads the page so Google's own
   script can translate it. This is the documented-reliable pattern for a
   custom translate button — directly driving Google's injected dropdown
   is not reliable across browsers.
   ========================================================================== */

(function () {
  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement(
      {
        pageLanguage: "en",
        includedLanguages: "kn",
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
        autoDisplay: false,
      },
      "google_translate_element"
    );
  };

  function loadGoogleTranslateScript() {
    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(s);
  }

  function getCookieLang() {
    const match = document.cookie.match(/googtrans=\/en\/(\w+)/);
    return match ? match[1] : "en";
  }

  function setLanguage(lang) {
    const hostname = window.location.hostname;
    if (lang === "en") {
      document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";
      document.cookie = `googtrans=; path=/; domain=${hostname}; expires=Thu, 01 Jan 1970 00:00:00 UTC`;
    } else {
      document.cookie = `googtrans=/en/${lang}; path=/; max-age=${60 * 60 * 24 * 365}`;
    }
    location.reload();
  }

  function updateButtons(lang) {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadGoogleTranslateScript();
    updateButtons(getCookieLang());
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("active")) return;
        setLanguage(btn.dataset.lang);
      });
    });
  });
})();
