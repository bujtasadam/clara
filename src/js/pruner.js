window.CLARA_Pruner = (storage) => {
  const SEL = 'div[data-container-id="main-col"]';
  let scheduled = false;
  let onUpdateCallback = null;

  function prune() {
    scheduled = false;
    const keepCount = storage.getKeep();
    const nodes = document.querySelectorAll(SEL);
    const cutoff = nodes.length - keepCount;

    nodes.forEach((el, i) => {
      if (i < cutoff) {
        if (el.style.display !== 'none') el.style.display = 'none';
      } else {
        if (el.style.display === 'none') el.style.display = '';
      }
    });

    if (typeof onUpdateCallback === 'function') {
      onUpdateCallback(keepCount, nodes.length);
    }
  }

  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(prune);
    }
  }

  function start(onUpdate) {
    onUpdateCallback = onUpdate;
    new MutationObserver(schedule).observe(document.body, {
      childList: true,
      subtree: true
    });
    prune();
  }

  return { prune, start };
};

