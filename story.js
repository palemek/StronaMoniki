const languageButtons = document.querySelectorAll('[data-language]');

function setLanguage(language) {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-pl][data-en]').forEach(element => { element.textContent = element.dataset[language]; });
  languageButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  document.title = document.querySelector('h1').textContent + ' | Monika Orlińska';
  try { localStorage.setItem('language', language); } catch (error) { }
}

languageButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
try { if (localStorage.getItem('language') === 'en') setLanguage('en'); } catch (error) { }