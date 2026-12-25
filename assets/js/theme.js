(function () {
  try {
    var m = localStorage.getItem('mm-mode');
    if (m !== 'dark' && m !== 'light') {
      m = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-mode', m);
  } catch (e) {
    document.documentElement.setAttribute('data-mode', 'light');
  }
})();
