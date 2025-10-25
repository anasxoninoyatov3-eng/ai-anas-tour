function changeLang(lang) {
    document.querySelectorAll('.translate').forEach(el => {
      el.textContent = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('.translate-placeholder').forEach(el => {
      el.placeholder = el.getAttribute('data-' + lang);
    });
  }