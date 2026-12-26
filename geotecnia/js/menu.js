// menu.js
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
    const parentLi = parentLink.parentElement;
    const href = parentLink.getAttribute('href');
    if (!href || href === '#') {
      e.preventDefault();
      parentLi.classList.toggle('active');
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

const resaltarActivo = setInterval(() => {
  const links = document.querySelectorAll('.nav-menu a');
  if (!links.length) return;
  clearInterval(resaltarActivo);

  const currentPath = window.location.pathname;
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href && href !== '#' && currentPath.includes(href.replace(/^\//, ''))) {
      link.style.color = '#2A6DFF';
      const parent = link.closest('.menu-item-has-children');
      if (parent) {
        const topLink = parent.querySelector(':scope > a');
        if (topLink) topLink.style.color = '#2A6DFF';
      }
    }
  });
}, 300);