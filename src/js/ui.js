window.CLARA_UI = (storage, pruner, i18n, assets) => {
  if (document.getElementById('clara-hud')) return null;

  const style = document.createElement('style');
  style.textContent = assets.css;
  document.head.appendChild(style);

  const wrapper = document.createElement('div');
  wrapper.innerHTML = assets.html.trim();
  const hud = wrapper.firstElementChild;
  document.body.appendChild(hud);

  const btnMinus = hud.querySelector('#clara-btn-minus');
  const btnPlus = hud.querySelector('#clara-btn-plus');
  const btnReset = hud.querySelector('#clara-btn-reset');
  const btnLang = hud.querySelector('#clara-btn-lang');
  const label = hud.querySelector('#clara-keep-val');
  const verBadge = hud.querySelector('#clara-version');

  function applyTranslations() {
    hud.title = i18n.t('hudTooltip');
    btnMinus.title = i18n.t('btnMinusTitle');
    btnPlus.title = i18n.t('btnPlusTitle');
    btnReset.title = i18n.t('btnResetTitle');
    btnLang.title = i18n.t('btnLangTitle');
    btnLang.textContent = i18n.t('langCode');
    verBadge.title = i18n.t('versionTitle');
  }

  applyTranslations();

  storage.fetchVersionFromReadme(assets.readmeUrl, i18n.t('versionOffline')).then((ver) => {
    verBadge.textContent = ver;
    window.CLARA_VERSION = ver;
  });

  btnMinus.onclick = () => {
    const cur = storage.getKeep();
    if (cur > 1) {
      storage.setKeep(cur - 1);
      pruner.prune();
    }
  };

  btnPlus.onclick = () => {
    storage.setKeep(storage.getKeep() + 1);
    pruner.prune();
  };

  btnReset.onclick = () => {
    storage.setKeep(2);
    pruner.prune();
  };

  btnLang.onclick = () => {
    i18n.toggleLang();
    applyTranslations();
  };

  // Húzható (draggable) működés
  let dragging = false;
  let offsetX = 0;
  let offsetY = 0;

  const savedPos = storage.getPos();
  if (savedPos) {
    hud.style.left = Math.min(Math.max(0, savedPos.left), window.innerWidth - 180) + 'px';
    hud.style.top = Math.min(Math.max(0, savedPos.top), window.innerHeight - 40) + 'px';
    hud.style.right = 'auto';
    hud.style.bottom = 'auto';
  }

  hud.addEventListener('pointerdown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    dragging = true;
    const rect = hud.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    hud.style.right = 'auto';
    hud.style.bottom = 'auto';
    hud.style.left = rect.left + 'px';
    hud.style.top = rect.top + 'px';
    hud.style.cursor = 'grabbing';
    hud.setPointerCapture(e.pointerId);
  });

  hud.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const maxX = window.innerWidth - hud.offsetWidth;
    const maxY = window.innerHeight - hud.offsetHeight;
    hud.style.left = Math.min(Math.max(0, e.clientX - offsetX), maxX) + 'px';
    hud.style.top = Math.min(Math.max(0, e.clientY - offsetY), maxY) + 'px';
  });

  const stopDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    hud.style.cursor = 'grab';
    if (hud.hasPointerCapture(e.pointerId)) {
      hud.releasePointerCapture(e.pointerId);
    }
    storage.setPos(parseInt(hud.style.left, 10), parseInt(hud.style.top, 10));
  };

  hud.addEventListener('pointerup', stopDrag);
  hud.addEventListener('pointercancel', stopDrag);

  return {
    updateCount(keep, total) {
      label.textContent = `${keep} / ${total}`;
    }
  };
};

