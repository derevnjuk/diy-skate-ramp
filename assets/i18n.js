(function () {
  var code = new URLSearchParams(location.search).get('lang');
  if (!code || code === 'be') return;
  window.i18n = function (lang, texts) {
    var i = 0;
    function put(node) {
      if (node.nodeType === 3) {
        var m = node.data.match(/^(\s*)([\s\S]*?)(\s*)$/);
        if (m[2]) node.data = m[1] + texts[i++] + m[3];
        return;
      }
      if (node.nodeType !== 1 || /^(STYLE|SCRIPT|NAV)$/.test(node.tagName)) return;
      if (node.hasAttribute('alt')) node.setAttribute('alt', texts[i++]);
      for (var c = node.firstChild; c; c = c.nextSibling) put(c);
    }
    document.title = texts[i++];
    put(document.body);
    document.documentElement.lang = lang;
  };
  var s = document.createElement('script');
  s.src = './lang/' + code + '.js';
  document.body.appendChild(s);
})();
