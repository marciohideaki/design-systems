/* ============================================
   C6 BANK - SPA Navigation & Interactions
   ============================================ */

(function() {
  'use strict';

  // --- State ---
  let currentPage = 'login';
  let isAuthenticated = false;

  // --- DOM References ---
  const allPages = () => document.querySelectorAll('.page-view');
  const preAuthPages = ['login', 'senha', 'codigo'];
  const mainAppLayout = () => document.getElementById('main-app');
  const navItems = () => document.querySelectorAll('.nav-item[data-page]');

  // --- Navigation ---
  function navigateTo(page) {
    currentPage = page;

    // Hide all pages
    allPages().forEach(p => p.classList.remove('page-view--active'));

    // Show target page
    const target = document.querySelector(`.page-view[data-page="${page}"]`);
    if (target) target.classList.add('page-view--active');

    // Toggle main app layout visibility
    const app = mainAppLayout();
    if (app) {
      if (preAuthPages.includes(page)) {
        app.classList.remove('main-app--visible');
      } else {
        app.classList.add('main-app--visible');
        isAuthenticated = true;
      }
    }

    // Update sidebar active state
    navItems().forEach(item => {
      item.classList.toggle('nav-item--active', item.dataset.page === page);
    });

    // Update page title in search
    updateSearchPlaceholder(page);

    // Scroll content to top
    const content = document.querySelector('.content');
    if (content) content.scrollTop = 0;
    const mainScroll = document.querySelector('.main-scroll');
    if (mainScroll) mainScroll.scrollTop = 0;
  }

  function updateSearchPlaceholder(page) {
    const input = document.querySelector('.search-bar__input');
    if (input) {
      input.placeholder = `Diga o que voce procura. Exemplo "Pix"`;
    }
  }

  // --- Login Flow ---
  function setupLoginFlow() {
    // Login page -> Senha
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      switch (action) {
        case 'go-senha':
          navigateTo('senha');
          break;
        case 'go-codigo':
          navigateTo('codigo');
          break;
        case 'go-inicio':
          navigateTo('inicio');
          break;
        case 'go-login':
          navigateTo('login');
          break;
      }
    });
  }

  // --- Sidebar Navigation ---
  function setupSidebar() {
    document.addEventListener('click', function(e) {
      const navItem = e.target.closest('.nav-item[data-page]');
      if (!navItem) return;
      e.preventDefault();
      navigateTo(navItem.dataset.page);
    });
  }

  // --- Senha Keyboard ---
  function setupSenhaKeyboard() {
    let filledDots = 0;

    document.addEventListener('click', function(e) {
      const key = e.target.closest('.senha-key');
      if (!key) return;

      const dots = document.querySelectorAll('.senha-dot');
      if (filledDots < dots.length) {
        dots[filledDots].classList.add('senha-dot--filled');
        filledDots++;
      }

      // Auto-advance after all dots filled
      if (filledDots >= dots.length) {
        setTimeout(() => {
          navigateTo('codigo');
          // Reset dots
          filledDots = 0;
          dots.forEach(d => d.classList.remove('senha-dot--filled'));
        }, 500);
      }
    });
  }

  // --- Security Code Input ---
  function setupCodigoInputs() {
    document.addEventListener('input', function(e) {
      const digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      // Only allow single digit
      digit.value = digit.value.replace(/[^0-9]/g, '').slice(0, 1);

      // Auto-focus next input
      if (digit.value && digit.nextElementSibling && digit.nextElementSibling.classList.contains('codigo-digit')) {
        digit.nextElementSibling.focus();
      }
    });

    document.addEventListener('keydown', function(e) {
      const digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      // Backspace -> focus previous
      if (e.key === 'Backspace' && !digit.value && digit.previousElementSibling && digit.previousElementSibling.classList.contains('codigo-digit')) {
        digit.previousElementSibling.focus();
      }
    });
  }

  // --- Toggle Buttons ---
  function setupToggles() {
    document.addEventListener('click', function(e) {
      const toggle = e.target.closest('.extrato-toggle');
      if (!toggle) return;
      const group = toggle.parentElement;
      group.querySelectorAll('.extrato-toggle').forEach(t => t.classList.remove('extrato-toggle--active'));
      toggle.classList.add('extrato-toggle--active');
    });

    document.addEventListener('click', function(e) {
      const toggle = e.target.closest('.c6-toggle-btn');
      if (!toggle) return;
      const group = toggle.parentElement;
      group.querySelectorAll('.c6-toggle-btn').forEach(t => t.classList.remove('c6-toggle-btn--active'));
      toggle.classList.add('c6-toggle-btn--active');
    });

    document.addEventListener('click', function(e) {
      const pill = e.target.closest('.c6-pill-tab');
      if (!pill) return;
      const group = pill.parentElement;
      group.querySelectorAll('.c6-pill-tab').forEach(t => t.classList.remove('c6-pill-tab--active'));
      pill.classList.add('c6-pill-tab--active');
    });

    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.c6-tab');
      if (!tab) return;
      const group = tab.parentElement;
      group.querySelectorAll('.c6-tab').forEach(t => t.classList.remove('c6-tab--active'));
      tab.classList.add('c6-tab--active');
    });

    document.addEventListener('click', function(e) {
      const chip = e.target.closest('.c6-chip');
      if (!chip) return;
      chip.classList.toggle('c6-chip--active');
    });

    // Invest tabs
    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.invest-tab');
      if (!tab) return;
      const group = tab.parentElement;
      group.querySelectorAll('.invest-tab').forEach(t => t.classList.remove('c6-pill-tab--active'));
      tab.classList.add('c6-pill-tab--active');
    });

    // C6 Pay submenu
    document.addEventListener('click', function(e) {
      const item = e.target.closest('.c6pay-submenu-item');
      if (!item) return;
      const group = item.parentElement;
      group.querySelectorAll('.c6pay-submenu-item').forEach(i => i.classList.remove('c6pay-submenu-item--active'));
      item.classList.add('c6pay-submenu-item--active');
    });
  }

  // --- Currency Tabs ---
  function setupCurrencyTabs() {
    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.c6-currency-tab');
      if (!tab) return;
      const group = tab.parentElement;
      group.querySelectorAll('.c6-currency-tab').forEach(t => t.classList.remove('c6-currency-tab--active'));
      tab.classList.add('c6-currency-tab--active');
    });
  }

  // --- Session Timer ---
  function setupSessionTimer() {
    let minutes = 60;
    let seconds = 0;
    const timerEl = document.querySelector('.topbar__session');
    if (!timerEl) return;

    setInterval(() => {
      if (!isAuthenticated) return;
      if (seconds === 0) {
        if (minutes === 0) return;
        minutes--;
        seconds = 59;
      } else {
        seconds--;
      }
      timerEl.textContent = `Tempo restante da sessao - ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, 1000);
  }

  // --- Date/Time ---
  function setupDateTime() {
    const el = document.querySelector('.topbar__datetime');
    if (!el) return;

    function update() {
      const now = new Date();
      const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
      const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      const day = days[now.getDay()];
      const date = String(now.getDate()).padStart(2, '0');
      const month = months[now.getMonth()];
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      el.textContent = `${day}, ${date} de ${month} - ${hours}:${mins}`;
    }

    update();
    setInterval(update, 30000);
  }

  // --- Balance Toggle ---
  function setupBalanceToggle() {
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('.sidebar__balance-toggle');
      if (!btn) return;
      const isExpanded = btn.textContent.includes('Reduzir');
      btn.innerHTML = isExpanded
        ? 'Expandir saldos &#9662;'
        : 'Reduzir saldos &#9652;';
    });
  }

  // --- Favorecido Selection ---
  function setupFavorecidos() {
    document.addEventListener('click', function(e) {
      const item = e.target.closest('.favorecido-item');
      if (!item) return;
      document.querySelectorAll('.favorecido-item').forEach(i => i.style.borderColor = '');
      item.style.borderColor = 'var(--c6-blue-500)';
    });
  }

  // --- Init ---
  function init() {
    setupLoginFlow();
    setupSidebar();
    setupSenhaKeyboard();
    setupCodigoInputs();
    setupToggles();
    setupCurrencyTabs();
    setupSessionTimer();
    setupDateTime();
    setupBalanceToggle();
    setupFavorecidos();

    // Start at login
    navigateTo('login');
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
