/**
 * Shared Navigation Component
 * Injects the navigation bar and footer into every page.
 */

(function () {
  'use strict';

  const PAGES = [
    { href: 'index.html', label: 'Home', icon: '🏠' },
    { href: 'concepts.html', label: 'Concepts', icon: '📚' },
    { href: 'prices.html', label: 'Live Prices', icon: '📊' },
    { href: 'simulator.html', label: 'Block Simulator', icon: '⛏️' },
  ];

  // Determine current page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  // Build nav HTML
  function buildNav() {
    const navLinksHTML = PAGES.map(p => {
      const isActive = currentPath === p.href || (currentPath === '' && p.href === 'index.html');
      return `<a href="${p.href}" class="navbar__link${isActive ? ' navbar__link--active' : ''}" id="nav-${p.href.replace('.html', '')}">${p.label}</a>`;
    }).join('');

    return `
      <nav class="navbar" id="navbar">
        <div class="navbar__inner">
          <a href="index.html" class="navbar__logo">
            <div class="navbar__logo-icon">⟠</div>
            Arbitrum Explorer
          </a>
          <div class="navbar__links" id="navLinks">
            ${navLinksHTML}
          </div>
          <button class="navbar__toggle" id="navToggle" aria-label="Toggle navigation menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    `;
  }

  // Build footer HTML
  function buildFooter() {
    return `
      <footer class="footer">
        <div class="footer__brand">
          Built with 💜 — <span>Arbitrum Builder Labs by LamprosDAO</span>
        </div>
        <ul class="footer__links">
          <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://arbitrum.io" target="_blank" rel="noopener noreferrer">Arbitrum.io</a></li>
          <li><a href="https://ethereum.org" target="_blank" rel="noopener noreferrer">Ethereum.org</a></li>
        </ul>
      </footer>
    `;
  }

  // Inject background elements
  function injectBackground() {
    const bgGrid = document.createElement('div');
    bgGrid.className = 'bg-grid';
    document.body.prepend(bgGrid);

    const orbPurple = document.createElement('div');
    orbPurple.className = 'bg-orb bg-orb--purple';
    document.body.prepend(orbPurple);

    const orbBlue = document.createElement('div');
    orbBlue.className = 'bg-orb bg-orb--blue';
    document.body.prepend(orbBlue);
  }

  // Inject nav at top of body
  document.body.insertAdjacentHTML('afterbegin', buildNav());

  // Inject footer before closing body
  document.body.insertAdjacentHTML('beforeend', buildFooter());

  // Inject background
  injectBackground();

  // Hamburger toggle
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = window.scrollY;
  }, { passive: true });

})();
