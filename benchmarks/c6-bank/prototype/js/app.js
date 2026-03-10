/* ============================================
   C6 BANK - Shared Interactions & Handlers
   ============================================ */

(function() {
  'use strict';

  // --- Submenu Data ---
  var SUBMENU_DATA = {
    pix: {
      title: 'Pix',
      desc: 'Pagamentos e transferencias instantaneas',
      items: [
        { label: 'Pagar Pix Copia e Cola', desc: 'Cole o codigo e pague na hora', badge: 'novo', icon: 'clipboard', page: 'pagar' },
        { label: 'Transferir', desc: 'Envie Pix para qualquer pessoa', icon: 'send', page: 'pix' },
        { label: 'Gerar QR Code', desc: 'Crie um QR Code para receber', icon: 'qr', page: 'cobrar' },
        { label: 'Receber', desc: 'Veja seus recebimentos via Pix', icon: 'download' },
        { label: 'Minhas chaves', desc: 'Gerencie suas chaves Pix', icon: 'key' },
        { label: 'Limites para transacoes', desc: 'Configure seus limites Pix', icon: 'sliders' }
      ]
    },
    pagar: {
      title: 'Pagar',
      desc: 'Pague as contas da sua empresa',
      items: [
        { label: 'Boletos e Tributos', desc: 'Pague boletos, contas e impostos', icon: 'file', page: 'pagar' },
        { label: 'Pix copia e cola', desc: 'Cole o codigo Pix e pague', icon: 'clipboard', page: 'pagar' },
        { label: 'DARF', desc: 'Pagamento de tributos federais', icon: 'file' },
        { label: 'Debito automatico', desc: 'Configure pagamentos recorrentes', badge: 'novo', icon: 'refresh' },
        { label: 'Central de Boletos', desc: 'Gerencie todos os seus boletos', icon: 'archive' }
      ]
    },
    cartoes: {
      title: 'Cartoes',
      desc: 'Gerencie seus cartoes C6',
      items: [
        { label: 'Ver cartao', desc: 'Dados e fatura do cartao', icon: 'card', page: 'cartoes' },
        { label: 'Limites', desc: 'Ajuste os limites do cartao', icon: 'sliders' },
        { label: 'Ver senha', desc: 'Consulte a senha do cartao', icon: 'eye' },
        { label: 'Bloquear cartao', desc: 'Bloqueie temporariamente', icon: 'lock' }
      ]
    },
    cobrar: {
      title: 'Cobrar',
      desc: 'Receba pagamentos dos seus clientes',
      items: [
        { label: 'QR Code', desc: 'Gere um QR Code para receber', icon: 'qr', page: 'cobrar' },
        { label: 'Link de cobranca', desc: 'Envie um link para cobranca', icon: 'link' },
        { label: 'Pix cobranca', desc: 'Cobre via Pix com vencimento', badge: 'novo', icon: 'calendar' }
      ]
    },
    c6pay: {
      title: 'Gestao C6 Pay',
      desc: 'Produtos C6 Pay para o seu negocio',
      items: [
        { label: 'Liquidacao de pagamento', desc: 'Acompanhe suas liquidacoes', icon: 'dollar', page: 'c6pay' },
        { label: 'Minhas vendas C6 Pay', desc: 'Historico de vendas', icon: 'chart', page: 'c6pay' },
        { label: 'Meus recebiveis C6 Pay', desc: 'Recebiveis em aberto', icon: 'inbox', page: 'c6pay' }
      ]
    },
    seguranca: {
      title: 'Seguranca',
      desc: 'Proteja sua conta',
      items: [
        { label: 'Codigo web banking', desc: 'Gere codigos de acesso', icon: 'shield', page: 'seguranca' },
        { label: 'Locais seguros', desc: 'Gerencie dispositivos confiaveis', icon: 'map' },
        { label: 'Alterar senha', desc: 'Troque sua senha de acesso', icon: 'key' },
        { label: 'Configuracoes', desc: 'Ajustes de seguranca', icon: 'settings' }
      ]
    }
  };

  var SVG_ICONS = {
    clipboard: '<path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    qr: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 7h.01M7 12h.01M12 7h.01"/>',
    download: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    key: '<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.78 7.78 5.5 5.5 0 017.78-7.78z"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>',
    file: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>',
    refresh: '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>',
    archive: '<polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/>',
    card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
    link: '<path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>',
    chart: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    map: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>'
  };

  // --- Active flow state ---
  var activeFlowData = {};

  // --- Login Flow (data-action buttons) ---
  function setupLoginFlow() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;

      var action = btn.dataset.action;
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
      var navItem = e.target.closest('.nav-item[data-page]');
      if (!navItem) return;
      e.preventDefault();

      var page = navItem.dataset.page;
      var hasChevron = navItem.querySelector('.nav-item__chevron');

      // If item has a submenu, toggle it
      if (hasChevron && SUBMENU_DATA[page]) {
        toggleSubmenu(page);
        return;
      }

      // Otherwise navigate and close submenu
      closeSubmenu();
      C6Router.navigateTo(page);
    });
  }

  // --- Sidebar Submenu ---
  var currentSubmenu = null;

  function toggleSubmenu(page) {
    var submenuEl = document.getElementById('sidebar-submenu');
    var overlayEl = document.getElementById('submenu-overlay');
    if (!submenuEl || !overlayEl) return;

    if (currentSubmenu === page) {
      closeSubmenu();
      return;
    }

    var data = SUBMENU_DATA[page];
    if (!data) return;

    var html = '<div class="sidebar-submenu__header">';
    html += '<div class="sidebar-submenu__title">' + data.title + '</div>';
    html += '<div class="sidebar-submenu__desc">' + data.desc + '</div>';
    html += '</div>';

    data.items.forEach(function(item) {
      var iconSvg = SVG_ICONS[item.icon] || '';
      html += '<div class="submenu-item"' + (item.page ? ' data-submenu-page="' + item.page + '"' : '') + '>';
      html += '<div class="submenu-item__icon"><svg viewBox="0 0 24 24">' + iconSvg + '</svg></div>';
      html += '<div class="submenu-item__content">';
      html += '<div class="submenu-item__label">' + item.label;
      if (item.badge) {
        html += ' <span class="submenu-badge submenu-badge--novo">' + item.badge.toUpperCase() + '</span>';
      }
      html += '</div>';
      html += '<div class="submenu-item__sublabel">' + item.desc + '</div>';
      html += '</div></div>';
    });

    submenuEl.innerHTML = html;
    submenuEl.classList.add('sidebar-submenu--open');
    overlayEl.classList.add('submenu-overlay--visible');
    currentSubmenu = page;

    // Highlight the sidebar item
    document.querySelectorAll('.nav-item[data-page]').forEach(function(item) {
      item.classList.toggle('nav-item--active', item.dataset.page === page);
    });
  }

  function closeSubmenu() {
    var submenuEl = document.getElementById('sidebar-submenu');
    var overlayEl = document.getElementById('submenu-overlay');
    if (submenuEl) submenuEl.classList.remove('sidebar-submenu--open');
    if (overlayEl) overlayEl.classList.remove('submenu-overlay--visible');
    currentSubmenu = null;
  }

  function setupSubmenu() {
    // Close on overlay click
    document.addEventListener('click', function(e) {
      if (e.target.id === 'submenu-overlay') {
        closeSubmenu();
      }
    });

    // Navigate on submenu item click
    document.addEventListener('click', function(e) {
      var item = e.target.closest('.submenu-item[data-submenu-page]');
      if (!item) return;
      var page = item.dataset.submenuPage;
      closeSubmenu();
      C6Router.navigateTo(page);
    });
  }

  // --- Sidebar Collapse ---
  function setupSidebarCollapse() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.sidebar__collapse');
      if (!btn) return;

      var sidebar = document.querySelector('.sidebar');
      if (!sidebar) return;

      var isCollapsed = sidebar.classList.toggle('sidebar--collapsed');
      btn.innerHTML = isCollapsed ? '&#8250; Expandir menu' : '&#8249; Reduzir menu';

      // Update submenu position if open
      closeSubmenu();
    });
  }

  // --- Senha Keyboard ---
  function setupSenhaKeyboard() {
    var filledDots = 0;

    document.addEventListener('click', function(e) {
      var key = e.target.closest('.senha-key');
      if (!key) return;

      var dots = document.querySelectorAll('.senha-dot');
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
      var digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      digit.value = digit.value.replace(/[^0-9]/g, '').slice(0, 1);

      if (digit.value && digit.nextElementSibling && digit.nextElementSibling.classList.contains('codigo-digit')) {
        digit.nextElementSibling.focus();
      }
    });

    document.addEventListener('keydown', function(e) {
      var digit = e.target.closest('.codigo-digit');
      if (!digit) return;

      if (e.key === 'Backspace' && !digit.value && digit.previousElementSibling && digit.previousElementSibling.classList.contains('codigo-digit')) {
        digit.previousElementSibling.focus();
      }
    });
  }

  // --- Token Modal Inputs ---
  function setupTokenModalInputs() {
    document.addEventListener('input', function(e) {
      var digit = e.target.closest('.token-modal__digit');
      if (!digit) return;

      digit.value = digit.value.replace(/[^0-9]/g, '').slice(0, 1);

      if (digit.value && digit.nextElementSibling && digit.nextElementSibling.classList.contains('token-modal__digit')) {
        digit.nextElementSibling.focus();
      }
    });

    document.addEventListener('keydown', function(e) {
      var digit = e.target.closest('.token-modal__digit');
      if (!digit) return;

      if (e.key === 'Backspace' && !digit.value && digit.previousElementSibling && digit.previousElementSibling.classList.contains('token-modal__digit')) {
        digit.previousElementSibling.focus();
      }
    });
  }

  // --- Toggle Buttons (shared across pages) ---
  function setupToggles() {
    document.addEventListener('click', function(e) {
      var toggle = e.target.closest('.extrato-toggle');
      if (!toggle) return;
      var group = toggle.parentElement;
      group.querySelectorAll('.extrato-toggle').forEach(function(t) { t.classList.remove('extrato-toggle--active'); });
      toggle.classList.add('extrato-toggle--active');
    });

    document.addEventListener('click', function(e) {
      var toggle = e.target.closest('.c6-toggle-btn');
      if (!toggle) return;
      var group = toggle.parentElement;
      group.querySelectorAll('.c6-toggle-btn').forEach(function(t) { t.classList.remove('c6-toggle-btn--active'); });
      toggle.classList.add('c6-toggle-btn--active');
    });

    document.addEventListener('click', function(e) {
      var pill = e.target.closest('.c6-pill-tab');
      if (!pill) return;
      var group = pill.parentElement;
      group.querySelectorAll('.c6-pill-tab').forEach(function(t) { t.classList.remove('c6-pill-tab--active'); });
      pill.classList.add('c6-pill-tab--active');
    });

    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.c6-tab');
      if (!tab) return;
      var group = tab.parentElement;
      group.querySelectorAll('.c6-tab').forEach(function(t) { t.classList.remove('c6-tab--active'); });
      tab.classList.add('c6-tab--active');
    });

    document.addEventListener('click', function(e) {
      var chip = e.target.closest('.c6-chip');
      if (!chip) return;
      chip.classList.toggle('c6-chip--active');
    });

    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.invest-tab');
      if (!tab) return;
      var group = tab.parentElement;
      group.querySelectorAll('.invest-tab').forEach(function(t) { t.classList.remove('c6-pill-tab--active'); });
      tab.classList.add('c6-pill-tab--active');
    });

    document.addEventListener('click', function(e) {
      var item = e.target.closest('.c6pay-submenu-item');
      if (!item) return;
      var group = item.parentElement;
      group.querySelectorAll('.c6pay-submenu-item').forEach(function(i) { i.classList.remove('c6pay-submenu-item--active'); });
      item.classList.add('c6pay-submenu-item--active');
    });
  }

  // --- Currency Tabs ---
  function setupCurrencyTabs() {
    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.c6-currency-tab');
      if (!tab) return;
      var group = tab.parentElement;
      group.querySelectorAll('.c6-currency-tab').forEach(function(t) { t.classList.remove('c6-currency-tab--active'); });
      tab.classList.add('c6-currency-tab--active');
    });
  }

  // --- Transfer Flow (Pix, TED, DOC) ---
  function setupTransferFlow() {
    // Favorecido selection - navigate to detalhes step
    document.addEventListener('click', function(e) {
      var item = e.target.closest('.favorecido-item');
      if (!item) return;

      // Find which flow we're in
      var page = C6Router.getCurrentPage();
      if (page !== 'pix' && page !== 'ted' && page !== 'doc') {
        // Just highlight for non-flow pages
        document.querySelectorAll('.favorecido-item').forEach(function(i) { i.style.borderColor = ''; });
        item.style.borderColor = 'var(--c6-blue-500)';
        return;
      }

      // Store selection data
      activeFlowData = {
        flow: page,
        name: item.dataset.name || '',
        bank: item.dataset.bank || '',
        ag: item.dataset.ag || '',
        conta: item.dataset.conta || '',
        cpf: item.dataset.cpf || ''
      };

      // Highlight selected
      document.querySelectorAll('.favorecido-item').forEach(function(i) { i.style.borderColor = ''; });
      item.style.borderColor = 'var(--c6-blue-500)';

      // Navigate to detalhes step
      setTimeout(function() {
        goToStep(page, 'detalhes');
        fillRecipientData(page);
      }, 300);
    });

    // Flow action buttons
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('[data-flow-action]');
      if (!btn) return;

      var action = btn.dataset.flowAction;
      var flow = btn.dataset.flow;

      switch (action) {
        case 'back-favorecido':
          goToStep(flow, 'favorecido');
          break;
        case 'go-token':
          showTokenModal(flow);
          break;
        case 'new-transfer':
          goToStep(flow, 'favorecido');
          activeFlowData = {};
          break;
      }
    });

    // Flow tab clicks
    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.transfer-flow-tab');
      if (!tab) return;

      var step = tab.dataset.step;
      var page = C6Router.getCurrentPage();
      if (page === 'pix' || page === 'ted' || page === 'doc') {
        goToStep(page, step);
      }
    });
  }

  function goToStep(flow, step) {
    var steps = ['favorecido', 'detalhes', 'comprovante'];
    var stepIndex = steps.indexOf(step);

    // Update tabs
    var tabContainer = document.getElementById(flow + '-tabs');
    if (tabContainer) {
      tabContainer.querySelectorAll('.transfer-flow-tab').forEach(function(tab, i) {
        tab.classList.remove('transfer-flow-tab--active', 'transfer-flow-tab--completed');
        if (i < stepIndex) tab.classList.add('transfer-flow-tab--completed');
        if (i === stepIndex) tab.classList.add('transfer-flow-tab--active');
      });
    }

    // Show/hide steps
    steps.forEach(function(s) {
      var el = document.getElementById(flow + '-step-' + s);
      if (el) {
        el.classList.toggle('transfer-step--active', s === step);
      }
    });

    // Scroll to top
    var mainScroll = document.querySelector('.main-scroll');
    if (mainScroll) mainScroll.scrollTop = 0;
  }

  function fillRecipientData(flow) {
    var prefix = flow === 'pix' ? 'pix' : flow;
    var setVal = function(id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val || '--';
    };

    setVal(prefix + '-dest-nome', activeFlowData.name);
    setVal(prefix + '-dest-cpf', activeFlowData.cpf);
    setVal(prefix + '-dest-banco', activeFlowData.bank);
    setVal(prefix + '-dest-ag', activeFlowData.ag);
    setVal(prefix + '-dest-conta', activeFlowData.conta);
  }

  // --- Token Modal ---
  function showTokenModal(flow) {
    var modal = document.getElementById('token-modal');
    if (!modal) return;
    modal.classList.add('token-modal--visible');
    modal.dataset.flow = flow;

    // Clear and focus first digit
    modal.querySelectorAll('.token-modal__digit').forEach(function(d) { d.value = ''; });
    var first = modal.querySelector('.token-modal__digit');
    if (first) setTimeout(function() { first.focus(); }, 100);
  }

  function hideTokenModal() {
    var modal = document.getElementById('token-modal');
    if (modal) {
      modal.classList.remove('token-modal--visible');
      modal.querySelectorAll('.token-modal__digit').forEach(function(d) { d.value = ''; });
    }
  }

  function setupTokenModal() {
    // Confirm button
    document.addEventListener('click', function(e) {
      if (e.target.id === 'token-confirm-btn' || e.target.closest('#token-confirm-btn')) {
        var modal = document.getElementById('token-modal');
        var flow = modal ? modal.dataset.flow : null;
        hideTokenModal();

        if (flow) {
          // Fill comprovante data
          var setVal = function(id, val) {
            var el = document.getElementById(id);
            if (el) el.textContent = val || '--';
          };
          setVal('comp-' + flow + '-nome', activeFlowData.name);
          setVal('comp-' + flow + '-cpf', activeFlowData.cpf);
          setVal('comp-' + flow + '-banco', activeFlowData.bank);

          goToStep(flow, 'comprovante');
        }
      }
    });

    // Cancel button
    document.addEventListener('click', function(e) {
      if (e.target.id === 'token-cancel-btn' || e.target.closest('#token-cancel-btn')) {
        hideTokenModal();
      }
    });

    // Close on modal backdrop click
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('token-modal--visible')) {
        hideTokenModal();
      }
    });
  }

  // --- Session Timer ---
  function setupSessionTimer() {
    var minutes = 60;
    var seconds = 0;

    setInterval(function() {
      if (!C6Router.isAuthenticated()) return;
      var timerEl = document.querySelector('.topbar__session');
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
      var el = document.querySelector('.topbar__datetime');
      if (!el) return;

      var now = new Date();
      var days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
      var months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
      el.textContent = days[now.getDay()] + ', ' + String(now.getDate()).padStart(2, '0') + ' de ' + months[now.getMonth()] + ' - ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }

    update();
    setInterval(update, 30000);
  }

  // --- Balance Toggle ---
  function setupBalanceToggle() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.sidebar__balance-toggle');
      if (!btn) return;
      var isExpanded = btn.textContent.includes('Reduzir');
      btn.innerHTML = isExpanded
        ? 'Expandir saldos &#9662;'
        : 'Reduzir saldos &#9652;';
    });
  }

  // --- Close submenu on page load ---
  function setupPageChangeHandlers() {
    document.addEventListener('page:loaded', function() {
      closeSubmenu();
    });
  }

  // --- Init ---
  function init() {
    setupLoginFlow();
    setupSidebar();
    setupSubmenu();
    setupSidebarCollapse();
    setupSenhaKeyboard();
    setupCodigoInputs();
    setupTokenModalInputs();
    setupToggles();
    setupCurrencyTabs();
    setupTransferFlow();
    setupTokenModal();
    setupSessionTimer();
    setupDateTime();
    setupBalanceToggle();
    setupPageChangeHandlers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
