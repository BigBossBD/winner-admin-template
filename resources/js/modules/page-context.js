export const pageKeyByPath = {
  'index.html': 'dashboard',
  'analytics.html': 'analytics',
  'assets/pages/users.html': 'users',
  'assets/pages/profile.html': 'profile',
  'assets/pages/account-settings.html': 'account-settings',
  'assets/pages/calendar.html': 'calendar',
  'assets/pages/database.html': 'database',
  'assets/pages/settings.html': 'settings',
  'assets/pages/blank.html': 'blank',
  'assets/pages/components.html': 'components-overview',
  'assets/pages/icon-list.html': 'icon-list',
  'assets/pages/breadcrumb.html': 'breadcrumb',
  'assets/pages/datatable.html': 'datatable',
  'assets/pages/invoice.html': 'invoice',
  'assets/pages/chat.html': 'chat',
  'assets/pages/modal.html': 'modal',
  'assets/pages/datepicker.html': 'datepicker',
  'assets/pages/upload.html': 'upload',
  'assets/pages/alerts.html': 'alerts',
  'assets/pages/flash-message.html': 'flash-message',
  'assets/pages/sweet-alert.html': 'sweet-alert',
  'assets/pages/auth/login.html': 'login',
  'assets/pages/auth/registration.html': 'registration',
  'assets/pages/errors/404.html': 'error-404',
};

const componentHashKeys = {
  '#buttons': 'buttons',
  '#cards': 'cards',
  '#forms': 'forms',
  '#accordion': 'accordion',
  '#multiselect': 'multiselect',
  '#editor': 'editor',
  '#tooltip': 'tooltip',
  '#tables': 'tables',
};

export const resolveNavRoot = () => {
  const explicitRoot = document.body.dataset.navRoot;

  if (explicitRoot) {
    return explicitRoot;
  }

  return window.location.pathname.includes('/assets/pages/') ? '../../' : './';
};

export const resolvePageKeyFromPath = () => {
  if (window.location.pathname === '/' || window.location.pathname === '') {
    return 'dashboard';
  }

  const pathname = window.location.pathname.replace(/^\/+/, '');

  for (const [pathFragment, key] of Object.entries(pageKeyByPath)) {
    if (pathname.endsWith(pathFragment)) {
      return key;
    }
  }

  return document.body.dataset.pageKey || '';
};

export const resolveActiveKey = () => {
  const baseKey = resolvePageKeyFromPath();

  if (baseKey === 'components-overview') {
    return componentHashKeys[window.location.hash] || baseKey;
  }

  return baseKey;
};
