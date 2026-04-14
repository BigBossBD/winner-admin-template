import AppTheme from './modules/theme.js';
import AppUI from './modules/ui.js';
import AppComponents from './modules/components.js';
import AppFullscreen from './modules/fullscreen.js';
import AppCharts from './modules/charts.js';
import AppModals from './modules/modals.js';
import AppNavigation from './modules/navigation.js';
import AppShell from './modules/shell.js';
import AppToasts from './modules/toasts.js';
import AppUploads from './modules/uploads.js';
import { renderIcons } from './modules/icons.js';

const initWinnerTam = () => {
  AppShell.init();
  AppNavigation.init();
  renderIcons();
  AppTheme.init();
  AppUI.syncSidebarDropdownHeights();
  AppUI.initResize();
  AppComponents.init();
  AppFullscreen.init();
  AppCharts.init();
  AppModals.init();
  AppToasts.init();
  AppUploads.init();

  const sidebar = document.getElementById('sidebar');
  const mainWrap = document.getElementById('mainWrap');

  if (window.innerWidth >= 992 && sidebar && mainWrap) {
    sidebar.style.transform = 'translateX(0)';
    mainWrap.style.marginLeft = 'var(--sidebar-width)';
  }

  document.querySelectorAll('.animate-in').forEach((element, index) => {
    element.style.animationDelay = `${0.05 + index * 0.06}s`;
  });

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (target.closest('#darkModeToggle')) {
      AppTheme.applyDarkMode(localStorage.getItem('winnerTAM-dark') !== 'true');
      return;
    }

    if (target.closest('#offcanvasDarkMode')) {
      AppTheme.applyDarkMode(localStorage.getItem('winnerTAM-dark') !== 'true');
      return;
    }

    if (target.closest('#fullscreenToggle')) {
      AppFullscreen.toggle();
      return;
    }

    if (target.closest('#sidebarToggle')) {
      AppUI.toggleSidebar();
      return;
    }

    if (target.closest('#sidebarOverlay')) {
      AppUI.closeSidebarMobile();
      return;
    }

    if (target.closest('#settingsToggle')) {
      AppUI.openOffcanvas();
      return;
    }

    if (target.closest('#offcanvasClose') || target.closest('#offcanvasOverlay')) {
      AppUI.closeOffcanvas();
      return;
    }

    const modalTrigger = target.closest('[data-modal-open]');
    if (modalTrigger) {
      AppModals.open(modalTrigger.dataset.modalOpen, modalTrigger);
      return;
    }

    if (target.closest('[data-modal-close]') || target.closest('#modalOverlay')) {
      AppModals.close();
      return;
    }

    const toastTrigger = target.closest('[data-toast-trigger]');
    if (toastTrigger) {
      AppToasts.triggerFromElement(toastTrigger);
      return;
    }

    const toastClose = target.closest('[data-toast-close]');
    if (toastClose) {
      AppToasts.dismiss(toastClose.closest('.toast-card'));
      return;
    }

    const dismissButton = target.closest('[data-dismiss-message]');
    if (dismissButton) {
      const message = dismissButton.closest('.dismissible-message');

      if (message instanceof HTMLElement) {
        message.classList.add('is-dismissing');
        window.setTimeout(() => {
          message.remove();
        }, 220);
      }

      return;
    }

    const dropdownButton = target.closest('[data-dropdown]');
    if (dropdownButton) {
      event.stopPropagation();
      AppUI.toggleDropdown(dropdownButton.dataset.dropdown);
      return;
    }

    const sidebarDropdown = target.closest('[data-sidebar-dropdown]');
    if (sidebarDropdown) {
      AppUI.toggleSidebarDropdown(sidebarDropdown.dataset.sidebarDropdown);
      return;
    }

    const sidebarLink = target.closest('.sidebar-link[data-page]');
    if (sidebarLink) {
      document.querySelectorAll('.sidebar-link').forEach((link) => {
        link.classList.remove('active');
      });
      sidebarLink.classList.add('active');
      AppUI.closeSidebarMobile();
      return;
    }

    const subLink = target.closest('.sidebar-sub-link');
    if (subLink) {
      document.querySelectorAll('.sidebar-sub-link').forEach((link) => {
        link.classList.remove('active');
      });
      subLink.classList.add('active');
      AppUI.closeSidebarMobile();
      return;
    }

    const langItem = target.closest('.lang-item');
    if (langItem) {
      document.querySelectorAll('.lang-item').forEach((item) => {
        item.classList.remove('active');
      });

      langItem.classList.add('active');
      return;
    }

    const swatch = target.closest('.color-swatch');
    if (swatch) {
      AppTheme.setAccentColor(swatch.dataset.color);
      return;
    }

    const fontSizeButton = target.closest('[data-fs]');
    if (fontSizeButton) {
      document.querySelectorAll('[data-fs]').forEach((button) => {
        button.classList.remove('active');
      });
      fontSizeButton.classList.add('active');
      document.body.style.fontSize = { small: '13px', medium: '14px', large: '16px' }[fontSizeButton.dataset.fs];
      return;
    }

    const chartButton = target.closest('[data-chart-range]');
    if (chartButton) {
      AppCharts.renderChart(chartButton.dataset.chartRange);
      return;
    }

    const toggleSwitch = target.closest('.toggle-switch:not(#offcanvasDarkMode)');
    if (toggleSwitch) {
      toggleSwitch.classList.toggle('active');
      return;
    }

    if (!target.closest('.dropdown-wrap')) {
      AppUI.closeAllDropdowns();
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initWinnerTam, { once: true });
} else {
  initWinnerTam();
}
