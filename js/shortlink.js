// Short links: cgk.sh/x<id> is not a real page, so GitHub Pages serves 404.html,
// which loads this and forwards to s.cgk.sh/<id>. Fastly answers that from its
// "shortlinks" dictionary (see the cgk-shortener repo); unknown ids 404 there.
(function () {
  var BACKEND = 'https://s.cgk.sh/';
  var PATTERN = /^\/x([^\/]+)\/?$/;

  function target(pathname, search, hash) {
    var m = PATTERN.exec(pathname);
    return m ? BACKEND + m[1] + search + hash : null;
  }

  if (typeof module !== 'undefined') {
    module.exports = { target: target };
  } else {
    var to = target(location.pathname, location.search, location.hash);
    if (to) location.replace(to);
  }
})();
