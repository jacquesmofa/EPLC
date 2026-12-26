/* The earlier EPLC site's script. Browsers that still keep the old page load this file: it fetches the new page once and reloads. */
(function () { try { if (sessionStorage.getItem('eplc-new')) return; sessionStorage.setItem('eplc-new', '1'); } catch (e) {}
  fetch(location.pathname, { cache: 'reload' }).catch(function () {}).then(function () { location.reload(); }); })();
