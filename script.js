var AN_TRANG_LOI_HUA = false;

var AN_MUC_CO_VAN = false;

(function () {
  var goc = document.documentElement;
  if (AN_TRANG_LOI_HUA) {
    goc.setAttribute('data-hide-loi-hua', 'true');
  }
  if (AN_MUC_CO_VAN) {
    goc.setAttribute('data-hide-co-van', 'true');
  }
  if (goc.getAttribute('data-hide-loi-hua') === 'true' &&
      goc.getAttribute('data-trang') === 'loi-hua') {
    window.location.replace('index.html');
  }
})();
