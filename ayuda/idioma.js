(() => {
  const params = new URLSearchParams(location.search);
  let language = (params.get('lang') || '').trim().toLowerCase().replace(/_/g,'-').split('-')[0];
  if (language === 'in') language = 'id';
  if (language === 'tl') language = 'fil';
  const links = [...document.querySelectorAll('[data-languages] a')];
  const target = links.find(link => link.hreflang === language);
  if (document.documentElement.lang === 'es' && target && language !== 'es') {
    location.replace(target.href + location.hash);
    return;
  }
  const update = () => {
    for (const link of links) link.hash = location.hash;
  };
  update();
  window.addEventListener('hashchange', update);
})();