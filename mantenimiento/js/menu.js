(() => {
  if (window.__zemcoMenuBound) return;
  window.__zemcoMenuBound = true;

  function getMenuEls() {
    return {
      toggle: document.querySelector('#mobileToggle, .mobile-toggle'),
      navMenu: document.querySelector('#navMenu, .nav-menu')
    };
  }

  document.addEventListener('click', (e) => {
    const { toggle, navMenu } = getMenuEls();
    if (!navMenu) return;

    const clickedToggle = e.target.closest('#mobileToggle, .mobile-toggle');
    if (clickedToggle) {
      e.preventDefault();
      e.stopPropagation();
      navMenu.classList.toggle('active');
      document.body.classList.toggle('menu-open', navMenu.classList.contains('active'));
      return;
    }

    const parentLink = e.target.closest('.menu-item-has-children > a');
    if (parentLink && window.innerWidth <= 1024) {
      const parentLi = parentLink.parentElement;
      const href = (parentLink.getAttribute('href') || '').trim();
      const isOpen = parentLi.classList.contains('active');

      if (!href || href === '#' || !isOpen) {
        e.preventDefault();
        e.stopPropagation();
        document.querySelectorAll('.menu-item-has-children.active').forEach((li) => {
          if (li !== parentLi) li.classList.remove('active');
        });
        parentLi.classList.toggle('active');
        return;
      }
    }

    const link = e.target.closest('.nav-menu a');
    if (link) {
      const href = (link.getAttribute('href') || '').trim();
      if (href && href !== '#') {
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
      return;
    }

    if (navMenu.classList.contains('active') && !e.target.closest('.nav-menu')) {
      navMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    }
  }, true);

  const highlightTimer = setInterval(() => {
    const links = document.querySelectorAll('.nav-menu a');
    if (!links.length) return;
    clearInterval(highlightTimer);

    const currentPath = window.location.pathname.replace(/\/+$/, '');
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '').replace(/\/+$/, '');
      if (href && href !== '#' && currentPath.endsWith(href)) {
        link.style.color = '#2A6DFF';
        const parent = link.closest('.menu-item-has-children');
        const topLink = parent && parent.querySelector(':scope > a');
        if (topLink) topLink.style.color = '#2A6DFF';
      }
    });
  }, 250);
})();