document.addEventListener('click', (e) => {
  const toggle = e.target.closest('#mobileToggle, .mobile-toggle');
  const navMenu = document.getElementById('navMenu');

  if (toggle && navMenu) {
    e.preventDefault();
    navMenu.classList.toggle('active');
    return;
  }

  const parentLink = e.target.closest('.menu-item-has-children > a');
  if (parentLink && window.innerWidth <= 1024) {
    const href = parentLink.getAttribute('href');
    if (!href || href === '#') {
      e.preventDefault();
      parentLink.parentElement.classList.toggle('active');
      return;
    }
  }

  const link = e.target.closest('.nav-menu a');
  if (link && navMenu) {
    const href = link.getAttribute('href');
    if (href && href !== '#') {
      navMenu.classList.remove('active');
    }
  }
});