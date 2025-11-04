fetch('data/translations.json')
  .then(response => response.json())
  .then(translations => {
    let language = 'mk';
    const startBtn = document.getElementById('startBtn');
    const langBtn = document.getElementById('langBtn');
    const mainTextTop = document.getElementById('mainTextTop');
    const descText = document.getElementById('descText');

    function updateLanguage() {
      const texts = translations[language];
      mainTextTop.textContent = texts.mainTextTop;
      descText.textContent = texts.descText;
      startBtn.textContent = texts.startBtn;
      langBtn.textContent = texts.langBtn;
    }

    updateLanguage();

    langBtn.addEventListener('click', () => {
      language = language === 'en' ? 'mk' : 'en';
      localStorage.setItem('language', language);
      updateLanguage();
    });

    startBtn.addEventListener('click', () => {
      localStorage.setItem('language', language); 
      window.location.href = 'categories.html';
    });

  })
  .catch(error => console.error('Error loading translations:', error));
