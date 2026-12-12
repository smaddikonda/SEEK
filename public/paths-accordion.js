// Open the roadmap accordion that a jump link or URL hash points to, then scroll to it.
(function () {
  function openFromHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id ? document.getElementById(id) : null;
    var box = el && el.closest ? el.closest('details.path-accordion') : null;
    if (box) { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
