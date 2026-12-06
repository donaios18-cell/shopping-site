/* Language picker: remembers a language chosen by hand, closes the menu on
   an outside click, and sends a first-time visitor on the English home page
   to their browser's language when the site has it. Legal pages never
   redirect: the stores link to the English ones. */
(function () {
  // language (as in the picker's lang attribute) -> its folder
  var folders = { en: '', es: 'es', de: 'de', fr: 'fr', ru: 'ru', pt: 'pt',
                  it: 'it', tr: 'tr', pl: 'pl', 'zh-Hant': 'zh-hant' };
  var key = 'site.lang';

  var links = document.querySelectorAll('.lang-pick a[lang]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function () {
      try { localStorage.setItem(key, this.getAttribute('lang')); } catch (e) {}
    });
  }
  document.addEventListener('click', function (e) {
    var open = document.querySelectorAll('.lang-pick[open]');
    for (var j = 0; j < open.length; j++) {
      if (!open[j].contains(e.target)) open[j].removeAttribute('open');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.lang-pick[open]');
    if (open) { open.removeAttribute('open'); open.querySelector('summary').focus(); }
  });

  var root = document.documentElement;
  if (root.lang !== 'en' || !root.hasAttribute('data-home')) return;

  // Chinese: only Traditional (Hong Kong, Macao, Taiwan); Simplified stays in English.
  function fromBrowser(tag) {
    var t = String(tag).toLowerCase();
    if (t.slice(0, 2) === 'zh') {
      return /^zh-(hant|hk|mo|tw)\b/.test(t) ? 'zh-Hant' : null;
    }
    var code = t.slice(0, 2);
    return folders.hasOwnProperty(code) ? code : null;
  }

  var wanted = null;
  try { wanted = localStorage.getItem(key); } catch (e) {}
  if (!wanted) {
    var prefs = navigator.languages || [navigator.language || 'en'];
    for (var k = 0; k < prefs.length && !wanted; k++) wanted = fromBrowser(prefs[k]);
  }
  if (wanted && wanted !== 'en' && folders.hasOwnProperty(wanted)) {
    location.replace(folders[wanted] + '/' + location.hash);
  }
})();
