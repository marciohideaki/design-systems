/* ============================================
   C6 BANK - Shared Interactions & Handlers
   ============================================ */

(function() {
  'use strict';

  // --- Login Flow (data-action buttons) ---
  function setupLoginFlow() {
    document.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      switch (action) {
        case 'go-senha':
          C6Router.navigateTo('senha');
          break;
        case 'go-codigo':
          C6Router.navigateTo('codigo');
          break;
        case 'go-inicio':
          C6Router.navigateTo('inicio');
          break;
        case 'go-login':
          C6Router.navigateTo('login');
          break;
        case 'go-landing':
          C6Router.navigateTo('landing');
          break;
        case 'scroll-features':
          var features = document.getElementById('features');
          if (features) features.scrollIntoView({ behavior: 'smooth' });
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
      C6Router.navigateTo(navItem.dataset.page);
    });
  }

  // --- Senha Keyboard ---
  function setupSenhaKeyboard() {
    let filledDots = 0;

    document.addEventListener('click', function(e) {
      const key = e.target.closest('.senha-key');
      if (!key) return;

      const dots = document.querySelectorAll('.senha-dot');
      if (dots.length === 0) return;

      if (filledDots < dots.length) {
        dots[filledDots].classList.add('senha-dot--filled');
        filledDots++;
      }

      if (filledDots >= dots.length) {
        setTimeout(function() {
          C6Router.navigateTo('codigo');
          filledDots = 0;
        }, 500);
      }
    });

    // Reset dots when senha page loads
    document.addEventListener('page:loaded', function(e) {
      if (e.detail.page === 'senha') {
        filledDots = 0;
      }
    });
  }

  // --- Security Code Input ---
  function setupCodigoInputs() {
    document.addEventListener('input', function(e) {
      const digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      digit.value = digit.value.replace(/[^0-9]/g, '').slice(0, 1);

      if (digit.value && digit.nextElementSibling && digit.nextElementSibling.classList.contains('codigo-digit')) {
        digit.nextElementSibling.focus();
      }
    });

    document.addEventListener('keydown', function(e) {
      const digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      if (e.key === 'Backspace' && !digit.value && digit.previousElementSibling && digit.previousElementSibling.classList.contains('codigo-digit')) {
        digit.previousElementSibling.focus();
      }
    });
  }

  // --- Toggle Buttons (shared across pages) ---
  function setupToggles() {
    document.addEventListener('click', function(e) {
      const toggle = e.target.closest('.extrato-toggle');
      if (!toggle) return;
      const group = toggle.parentElement;
      group.querySelectorAll('.extrato-toggle').forEach(function(t) { t.classList.remove('extrato-toggle--active'); });
      toggle.classList.add('extrato-toggle--active');
    });

    document.addEventListener('click', function(e) {
      const toggle = e.target.closest('.c6-toggle-btn');
      if (!toggle) return;
      const group = toggle.parentElement;
      group.querySelectorAll('.c6-toggle-btn').forEach(function(t) { t.classList.remove('c6-toggle-btn--active'); });
      toggle.classList.add('c6-toggle-btn--active');
    });

    document.addEventListener('click', function(e) {
      const pill = e.target.closest('.c6-pill-tab');
      if (!pill) return;
      const group = pill.parentElement;
      group.querySelectorAll('.c6-pill-tab').forEach(function(t) { t.classList.remove('c6-pill-tab--active'); });
      pill.classList.add('c6-pill-tab--active');
    });

    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.c6-tab');
      if (!tab) return;
      const group = tab.parentElement;
      group.querySelectorAll('.c6-tab').forEach(function(t) { t.classList.remove('c6-tab--active'); });
      tab.classList.add('c6-tab--active');
    });

    document.addEventListener('click', function(e) {
      const chip = e.target.closest('.c6-chip');
      if (!chip) return;
      chip.classList.toggle('c6-chip--active');
    });

    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.invest-tab');
      if (!tab) return;
      var group = tab.parentElement;
      group.querySelectorAll('.invest-tab').forEach(function(t) { t.classList.remove('c6-pill-tab--active'); });
      tab.classList.add('c6-pill-tab--active');
    });

    document.addEventListener('click', function(e) {
      const item = e.target.closest('.c6pay-submenu-item');
      if (!item) return;
      const group = item.parentElement;
      group.querySelectorAll('.c6pay-submenu-item').forEach(function(i) { i.classList.remove('c6pay-submenu-item--active'); });
      item.classList.add('c6pay-submenu-item--active');
    });
  }

  // --- Currency Tabs ---
  function setupCurrencyTabs() {
    document.addEventListener('click', function(e) {
      const tab = e.target.closest('.c6-currency-tab');
      if (!tab) return;
      const group = tab.parentElement;
      group.querySelectorAll('.c6-currency-tab').forEach(function(t) { t.classList.remove('c6-currency-tab--active'); });
      tab.classList.add('c6-currency-tab--active');
    });
  }

  // --- Session Timer ---
  function setupSessionTimer() {
    let minutes = 60;
    let seconds = 0;

    setInterval(function() {
      if (!C6Router.isAuthenticated()) return;
      const timerEl = document.querySelector('.topbar__session');
      if (!timerEl) return;

      if (seconds === 0) {
        if (minutes === 0) return;
        minutes--;
        seconds = 59;
      } else {
        seconds--;
      }
      timerEl.textContent = 'Tempo restante da sessao - ' + String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    }, 1000);
  }

  // --- Date/Time ---
  function setupDateTime() {
    function update() {
      const el = document.querySelector('.topbar__datetime');
      if (!el) return;

      const now = new Date();
      const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
      const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      el.textContent = days[now.getDay()] + ', ' + String(now.getDate()).padStart(2, '0') + ' de ' + months[now.getMonth()] + ' - ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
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
      document.querySelectorAll('.favorecido-item').forEach(function(i) { i.style.borderColor = ''; });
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
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
