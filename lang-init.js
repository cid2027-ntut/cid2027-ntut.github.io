(() => {
  const key = "cid2027_lang";
  let language = null;
  try {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "zh" || requested === "en") {
      language = requested;
      window.localStorage.setItem(key, language);
    } else {
      const saved = window.localStorage.getItem(key);
      if (saved === "zh" || saved === "en") language = saved;
    }
  } catch (_) {
    // Continue with the page's existing default when storage is unavailable.
  }

  window.CID2027_INITIAL_LANG = language;
  if (language) {
    document.documentElement.lang = language === "en" ? "en" : "zh-Hant";
    document.documentElement.style.visibility = "hidden";
    document.documentElement.dataset.cidLangPending = "true";
  }
})();
