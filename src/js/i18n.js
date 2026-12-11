window.CLARA_I18n = (storage, dictionaries) => {
  const supported = Object.keys(dictionaries);

  function detectInitialLang() {
    const saved = storage.getLang();
    if (saved && supported.includes(saved)) return saved;

    const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return supported.includes(browserLang) ? browserLang : 'en';
  }

  let currentLang = detectInitialLang();

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (!supported.includes(lang)) return;
    currentLang = lang;
    storage.setLang(lang);
  }

  function toggleLang() {
    const nextIdx = (supported.indexOf(currentLang) + 1) % supported.length;
    setLang(supported[nextIdx]);
    return currentLang;
  }

  function t(key) {
    const dict = dictionaries[currentLang] || dictionaries.en || {};
    return dict[key] || key;
  }

  return { getLang, setLang, toggleLang, t };
};

