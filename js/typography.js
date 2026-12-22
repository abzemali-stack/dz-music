/* DZ Music — réglage de la taille du texte (bouton « Aa » de l'en-tête), mémorisé sur l'appareil. */
(function () {
  const SIZES = [16, 17, 19, 21], LABELS = ['100 %', '106 %', '119 %', '131 %'];
  let i = parseInt(lsGet('dz_fs'), 10); if (!(i >= 0 && i < SIZES.length)) i = 1;
  const apply = () => { document.documentElement.style.fontSize = SIZES[i] + 'px'; };
  apply();
  window.cycleFontSize = function () {
    i = (i + 1) % SIZES.length; lsSet('dz_fs', String(i)); apply();
    if (typeof showToast === 'function') showToast('Aa ' + LABELS[i]);
  };
})();
