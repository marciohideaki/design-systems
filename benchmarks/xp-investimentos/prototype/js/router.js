/* ============================================
   XP INVESTIMENTOS - Hash Router + Dynamic Page Loader
   ============================================ */

(function() {
  'use strict';

  // --- Page Registry ---
  const PAGE_REGISTRY = {
    login:     { path: 'pages/login.html' },
    dashboard: { path: 'pages/dashboard.html' },
    extrato:   { path: 'pages/extrato.html' },
    carteira:  { path: 'pages/carteira.html' },
    transfer:  { path: 'pages/transfer.html' },
    fundos:    { path: 'pages/fundos.html' },
    ds:        { path: 'pages/ds.html' },
  };

  // --- State ---
  const pageCache = {};
  let currentPage = null;

  // --- DOM References ---
  const getContainer = () => document.getElementById('screen-container');

  // --- Page Loader ---
  async function navigateTo(pageId) {
    const config = PAGE_REGISTRY[pageId];
    if (!config) return;

    // Fetch template (with cache)
    if (!pageCache[pageId]) {
      try {
        const response = await fetch(config.path);
        if (!response.ok) throw new Error('Failed to load ' + config.path);
        pageCache[pageId] = await response.text();
      } catch (err) {
        console.error('XPRouter: failed to load page', pageId, err);
        return;
      }
    }

    const container = getContainer();
    container.innerHTML = pageCache[pageId];

    // Scroll to top
    window.scrollTo(0, 0);

    // Update hash without triggering hashchange
    const newHash = '#' + pageId;
    if (window.location.hash !== newHash) {
      history.pushState(null, '', newHash);
    }

    currentPage = pageId;

    // Update header nav active state
    document.querySelectorAll('.xp-header-nav a[data-page]').forEach(function(link) {
      link.classList.toggle('active', link.dataset.page === pageId);
    });

    // Dispatch event for page-specific JS
    document.dispatchEvent(new CustomEvent('page:loaded', { detail: { page: pageId } }));
  }

  // --- Hash Change Listener ---
  window.addEventListener('hashchange', function() {
    var page = window.location.hash.slice(1) || 'login';
    if (page !== currentPage) {
      navigateTo(page);
    }
  });

  // --- Handle browser back/forward ---
  window.addEventListener('popstate', function() {
    var page = window.location.hash.slice(1) || 'login';
    if (page !== currentPage) {
      navigateTo(page);
    }
  });

  // --- Public API ---
  window.XPRouter = {
    navigateTo: navigateTo,
    getCurrentPage: function() { return currentPage; }
  };

  // --- Initial Load ---
  function init() {
    var initialPage = window.location.hash.slice(1) || 'login';
    navigateTo(initialPage);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
