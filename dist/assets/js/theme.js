(function () {
  try {
    var m = localStorage.getItem('mm-mode3');
    if (m !== 'dark' && m !== 'light') m = 'light';
    document.documentElement.setAttribute('data-mode', m);
  } catch (e) {
    document.documentElement.setAttribute('data-mode', 'light');
  }
})();
