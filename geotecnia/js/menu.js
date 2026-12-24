// menu.js
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('navMenu');
  
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
      });
    });
  }

  // Resaltar página activa en el menú
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if(href && href !== '#' && currentPath.includes(href.replace(/^\//, ''))) {
      link.style.color = '#2A6DFF';
      if(link.closest('.sub-menu')) {
        const parent = link.closest('.menu-item-has-children');
        if(parent) parent.querySelector('> a').style.color = '#2A6DFF';
      }
    }
  });
});