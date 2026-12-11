// ==UserScript==
// @name         CLARA - Context-Light AI Render Assistant
// @match        https://www.google.com/search*
// @match        https://www.google.hu/search*
// @grant        GM_getResourceText
// @resource     HUD_HTML  https://raw.githubusercontent.com/bujtasadam/clara/main/src/html/hud.html
// @resource     HUD_CSS   https://raw.githubusercontent.com/bujtasadam/clara/main/src/css/hud.css
// @resource     LANG_EN   https://raw.githubusercontent.com/bujtasadam/clara/main/locales/en.json
// @resource     LANG_HU   https://raw.githubusercontent.com/bujtasadam/clara/main/locales/hu.json
// @require      https://raw.githubusercontent.com/bujtasadam/clara/main/src/js/storage.js
// @require      https://raw.githubusercontent.com/bujtasadam/clara/main/src/js/i18n.js
// @require      https://raw.githubusercontent.com/bujtasadam/clara/main/src/js/pruner.js
// @require      https://raw.githubusercontent.com/bujtasadam/clara/main/src/js/ui.js
// @run-at       document-idle
// ==/UserScript==

(() => {
  const README_URL = 'https://raw.githubusercontent.com/bujtasadam/clara/main/README.md';

  const dictionaries = {
    en: JSON.parse(GM_getResourceText('LANG_EN')),
    hu: JSON.parse(GM_getResourceText('LANG_HU'))
  };

  const storage = window.CLARA_Storage;
  const i18n = window.CLARA_I18n(storage, dictionaries);
  const pruner = window.CLARA_Pruner(storage);
  const ui = window.CLARA_UI(storage, pruner, i18n, {
    html: GM_getResourceText('HUD_HTML'),
    css: GM_getResourceText('HUD_CSS'),
    readmeUrl: README_URL
  });

  pruner.start((keep, total) => {
    if (ui) ui.updateCount(keep, total);
  });
})();

