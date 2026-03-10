/* ============================================
   C6 BANK - Hash Router + Dynamic Page Loader
   ============================================ */

(function() {
  'use strict';

  // --- Page Registry ---
  const PAGE_REGISTRY = {
    // Pre-auth pages (full-screen, outside app shell)
    landing:    { path: 'pages/pre-auth/landing.html',     type: 'pre-auth' },
    login:      { path: 'pages/pre-auth/login.html',      type: 'pre-auth' },
    senha:      { path: 'pages/pre-auth/senha.html',       type: 'pre-auth' },
    codigo:     { path: 'pages/pre-auth/codigo.html',      type: 'pre-auth' },
    // App pages (inside shell with sidebar + topbar)
    inicio:     { path: 'pages/app/inicio.html',     type: 'app' },
    extrato:    { path: 'pages/app/extrato.html',    type: 'app' },
    pix:        { path: 'pages/app/pix.html',        type: 'app' },
    transferir: { path: 'pages/app/transferir.html',  type: 'app' },
    pagar:      { path: 'pages/app/pagar.html',      type: 'app' },
    cartoes:    { path: 'pages/app/cartoes.html',    type: 'app' },
    invest:     { path: 'pages/app/invest.html',     type: 'app' },
    c6pay:      { path: 'pages/app/c6pay.html',      type: 'app' },
    cobrar:     { path: 'pages/app/cobrar.html',     type: 'app' },
    seguranca:  { path: 'pages/app/seguranca.html',  type: 'app' },
    ted:        { path: 'pages/app/ted.html',       type: 'app' },
    doc:        { path: 'pages/app/doc.html',       type: 'app' },
  };

  // --- State ---
  const pageCache = {};
  let currentPage = null;
  let isAuthenticated = false;

  // --- DOM References ---
  const getPreAuthContainer = () => document.getElementById('pre-auth-container');
  const getAppContainer = () => document.getElementById('app-page-container');
  const getMainApp = () => document.getElementById('main-app');

  // --- Page Loader ---
  async function navigateTo(pageId) {
    const config = PAGE_REGISTRY[pageId];
    if (!config) return;

    // Fetch template (with cache)
    if (!pageCache[pageId]) {
      try {
        const response = await fetch(config.path);
        if (!response.ok) throw new Error(`Failed to load ${config.path}`);
        pageCache[pageId] = await response.text();
      } catch (err) {
        console.error('Router: failed to load page', pageId, err);
        return;
      }
    }

    const preAuthContainer = getPreAuthContainer();
    const appContainer = getAppContainer();
    const mainApp = getMainApp();

    if (config.type === 'pre-auth') {
      // Show pre-auth page full-screen, hide app shell
      preAuthContainer.innerHTML = pageCache[pageId];
      preAuthContainer.style.display = 'block';
      mainApp.classList.remove('main-app--visible');
    } else {
      // Hide pre-auth, show app shell, inject page content
      preAuthContainer.style.display = 'none';
      preAuthContainer.innerHTML = '';
      mainApp.classList.add('main-app--visible');
      appContainer.innerHTML = pageCache[pageId];
      isAuthenticated = true;
    }

    // Update sidebar active state
    document.querySelectorAll('.nav-item[data-page]').forEach(item => {
      item.classList.toggle('nav-item--active', item.dataset.page === pageId);
    });

    // Scroll content to top
    const content = document.querySelector('.content');
    if (content) content.scrollTop = 0;
    const mainScroll = document.querySelector('.main-scroll');
    if (mainScroll) mainScroll.scrollTop = 0;

    // Update hash without triggering hashchange
    const newHash = '#' + pageId;
    if (window.location.hash !== newHash) {
      history.pushState(null, '', newHash);
    }

    currentPage = pageId;

    // Dispatch event for page-specific JS
    document.dispatchEvent(new CustomEvent('page:loaded', { detail: { page: pageId } }));
  }

  // --- Hash Change Listener ---
  window.addEventListener('hashchange', function() {
    const page = window.location.hash.slice(1) || 'landing';
    if (page !== currentPage) {
      navigateTo(page);
    }
  });

  // --- Handle browser back/forward ---
  window.addEventListener('popstate', function() {
    const page = window.location.hash.slice(1) || 'landing';
    if (page !== currentPage) {
      navigateTo(page);
    }
  });

  // --- Public API ---
  window.C6Router = {
    navigateTo: navigateTo,
    getCurrentPage: function() { return currentPage; },
    isAuthenticated: function() { return isAuthenticated; }
  };

  // --- Initial Load ---
  function init() {
    const initialPage = window.location.hash.slice(1) || 'landing';
    navigateTo(initialPage);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
