(function () {
  var root = document.documentElement;
  document.querySelector('.tema').addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  });
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu');
  function abrir(aberto) {
    botao.setAttribute('aria-expanded', String(aberto));
    menu.classList.toggle('aberto', aberto);
  }
  botao.addEventListener('click', function () {
    abrir(botao.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrir(false); botao.focus(); }
  });
})();
