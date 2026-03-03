/* ============================================
   XP INVESTIMENTOS - Shared Interactions & Handlers
   ============================================ */

(function() {
  'use strict';

  // --- Header Nav: navigate via data-page attribute ---
  function setupHeaderNav() {
    document.addEventListener('click', function(e) {
      var link = e.target.closest('.xp-header-nav a[data-page]');
      if (!link) return;
      e.preventDefault();
      XPRouter.navigateTo(link.dataset.page);
    });
  }

  // --- Type Tabs (Completo / Entradas / Saídas, etc.) ---
  function setupTypeTabs() {
    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.type-tab');
      if (!tab) return;
      tab.parentElement.querySelectorAll('.type-tab').forEach(function(t) {
        t.classList.remove('active');
      });
      tab.classList.add('active');
    });
  }

  // --- Filter Tabs (Últimos / 15 dias / 30 dias / etc.) ---
  function setupFilterTabs() {
    document.addEventListener('click', function(e) {
      var filterTab = e.target.closest('.filter-tab');
      if (!filterTab) return;
      filterTab.parentElement.querySelectorAll('.filter-tab').forEach(function(t) {
        t.classList.remove('active');
      });
      filterTab.classList.add('active');
    });
  }

  // --- Chips (single select within group) ---
  function setupChips() {
    document.addEventListener('click', function(e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var grp = chip.closest('[data-chip-group]') || chip.parentElement;
      grp.querySelectorAll('.chip').forEach(function(c) {
        c.classList.remove('chip-selected');
        c.classList.add('chip-default');
      });
      chip.classList.remove('chip-default');
      chip.classList.add('chip-selected');
    });
  }

  // --- Page Tabs (INÍCIO / CARTEIRA / EVOLUÇÃO) ---
  function setupPageTabs() {
    document.addEventListener('click', function(e) {
      var tab = e.target.closest('.xp-page-tabs a');
      if (!tab) return;
      tab.parentElement.querySelectorAll('a').forEach(function(t) {
        t.classList.remove('active');
      });
      tab.classList.add('active');
    });
  }

  // --- Sub Nav tabs ---
  function setupSubNav() {
    document.addEventListener('click', function(e) {
      var link = e.target.closest('.xp-subnav a');
      if (!link) return;
      e.preventDefault();
      link.parentElement.querySelectorAll('a').forEach(function(a) {
        a.classList.remove('active');
      });
      link.classList.add('active');
    });
  }

  // --- Init ---
  function init() {
    setupHeaderNav();
    setupTypeTabs();
    setupFilterTabs();
    setupChips();
    setupPageTabs();
    setupSubNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
