document.addEventListener("DOMContentLoaded", () => {
  // Navbar scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // Menu mobile
  const toggle = document.getElementById('nav-toggle');
  const menu   = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => menu.classList.remove('open'));
    });
  }

  // Botão topo
  const btnTopo = document.getElementById('btn-topo');
  if (btnTopo) {
    window.addEventListener('scroll', () => {
      btnTopo.style.display = window.scrollY > 400 ? 'flex' : 'none';
    });
    btnTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Loader vídeo
  const video  = document.getElementById('video-bg');
  const loader = document.getElementById('loader');
  if (video && loader) {
    video.addEventListener('canplaythrough', () => loader.style.display = 'none');
    setTimeout(() => loader.style.display = 'none', 8000);
  }
});

function scrollDown() {
  window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
}
