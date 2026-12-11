(() => {
  // Enable after the English copy is approved. Translations remain in the HTML.
  const englishEnabled = false;
  document.querySelectorAll(".language-switch").forEach(nav => { nav.hidden = !englishEnabled; });
  const translated = Array.from(document.querySelectorAll('[data-en]'));
  const labels = Array.from(document.querySelectorAll('[data-label-en]'));
  const buttons = Array.from(document.querySelectorAll('[data-lang]'));
  translated.forEach(element => { element.dataset.zh = element.textContent; });
  labels.forEach(element => { element.dataset.labelZh = element.getAttribute('aria-label'); });
  const title = document.querySelector('title');
  const description = document.querySelector('meta[name="description"]');
  const metadata = {
    zh: { title: title.textContent, description: description.content },
    en: { title: title.dataset.titleEn, description: description.dataset.contentEn }
  };
  function setLanguage(language) {
    const lang = englishEnabled && language === 'en' ? 'en' : 'zh';
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    translated.forEach(element => { element.textContent = element.dataset[lang]; });
    labels.forEach(element => { element.setAttribute('aria-label', element.dataset[lang === 'en' ? 'labelEn' : 'labelZh']); });
    buttons.forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === lang)); });
    const heroTranslation = document.querySelector('.hero-translation');
    if (heroTranslation) heroTranslation.lang = lang === 'en' ? 'zh-CN' : 'en';
    document.title = metadata[lang].title;
    description.content = metadata[lang].description;
    try { localStorage.setItem('particleworld-language', lang); } catch { /* Storage may be unavailable in private contexts. */ }
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  let preferred = 'zh';
  try { preferred = localStorage.getItem('particleworld-language') || 'zh'; } catch { /* Chinese remains the default. */ }
  setLanguage(preferred);
  document.getElementById('year').textContent = new Date().getFullYear();
})();
