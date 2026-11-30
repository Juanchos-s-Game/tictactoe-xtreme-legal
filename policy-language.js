(() => {
  const selector = document.querySelector('[data-languages]');
  const params = new URLSearchParams(window.location.search);
  let lang = (params.get('lang') || '').trim().toLowerCase().replace(/_/g, '-').split('-')[0];
  if (lang === 'in') lang = 'id';
  if (lang === 'tl') lang = 'fil';
  const links = Array.from(selector.querySelectorAll('a[hreflang]'));
  const target = links.find(link => link.hreflang === lang);
  if (document.documentElement.lang === 'es' && lang !== 'es' && target) {
    window.location.replace(target.href + window.location.hash);
    return;
  }
  const syncSectionLinks = () => {
    const section = window.location.hash === '#eliminacion' ? '#eliminacion' : '';
    for (const link of links) link.hash = section;
  };
  syncSectionLinks();
  window.addEventListener('hashchange', syncSectionLinks);
})();