window.CLARA_Storage = (() => {
  const KEEP_KEY = 'clara_keep_count';
  const POS_KEY = 'clara_hud_pos';
  const LANG_KEY = 'clara_lang';

  function getKeep() {
    const val = parseInt(localStorage.getItem(KEEP_KEY) || '2', 10);
    return isNaN(val) || val < 1 ? 2 : val;
  }

  function setKeep(val) {
    localStorage.setItem(KEEP_KEY, String(val));
  }

  function getPos() {
    try {
      const saved = JSON.parse(localStorage.getItem(POS_KEY));
      if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
        return saved;
      }
    } catch (_) {}
    return null;
  }

  function setPos(left, top) {
    localStorage.setItem(POS_KEY, JSON.stringify({ left, top }));
  }

  function getLang() {
    return localStorage.getItem(LANG_KEY);
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang);
  }

  async function fetchVersionFromReadme(readmeUrl, fallbackText = 'offline') {
    try {
      const res = await fetch(readmeUrl, { cache: 'no-cache' });
      if (!res.ok) return 'v?.?';
      const text = await res.text();
      const match = text.match(/CURRENT_VERSION:\s*(v[0-9]+\.[0-9]+(?:\.[0-9]+)?)/i);
      return match ? match[1] : 'v?.?';
    } catch (_) {
      return fallbackText;
    }
  }

  return { getKeep, setKeep, getPos, setPos, getLang, setLang, fetchVersionFromReadme };
})();

