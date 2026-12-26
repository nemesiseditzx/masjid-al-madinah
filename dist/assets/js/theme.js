(function () {
  try {
    var m = localStorage.getItem('mm-mode');
    if (m !== 'dark' && m !== 'light') m = 'dark';
    document.documentElement.setAttribute('data-mode', m);
  } catch (e) {
    document.documentElement.setAttribute('data-mode', 'dark');
  }
})();
