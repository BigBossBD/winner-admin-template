import { resolveActiveKey, resolveNavRoot } from './page-context.js';

const navigationSections = [
  {
    label: 'Overview',
    items: [
      { type: 'link', key: 'dashboard', label: 'Dashboard', icon: 'house', href: 'index.html' },
      { type: 'link', key: 'analytics', label: 'Analytics', icon: 'chart-column-big', href: 'analytics.html' },
    ],
  },
  {
    label: 'Workspace',
    items: [
      {
        type: 'dropdown',
        key: 'operations',
        label: 'Operations',
        icon: 'users',
        children: [
          { key: 'profile', label: 'Profile', href: 'assets/pages/profile.html' },
          { key: 'account-settings', label: 'Account Settings', href: 'assets/pages/account-settings.html' },
          { key: 'users', label: 'Users', href: 'assets/pages/users.html' },
          { key: 'chat', label: 'Chat', href: 'assets/pages/chat.html' },
          { key: 'calendar', label: 'Calendar', href: 'assets/pages/calendar.html' },
          { key: 'database', label: 'Database', href: 'assets/pages/database.html' },
          { key: 'settings', label: 'Settings', href: 'assets/pages/settings.html' },
        ],
      },
      {
        type: 'dropdown',
        key: 'page-samples',
        label: 'Page Samples',
        icon: 'layout-template',
        children: [
          { key: 'blank', label: 'Blank Page', href: 'assets/pages/blank.html' },
          { key: 'invoice', label: 'Invoice', href: 'assets/pages/invoice.html' },
          { key: 'login', label: 'Login', href: 'assets/pages/auth/login.html' },
          { key: 'registration', label: 'Registration', href: 'assets/pages/auth/registration.html' },
          { key: 'error-404', label: '404 Page', href: 'assets/pages/errors/404.html' },
        ],
      },
    ],
  },
  {
    label: 'Components',
    items: [
      {
        type: 'dropdown',
        key: 'ui-kit',
        label: 'UI Kit',
        icon: 'boxes',
        children: [
          { key: 'components-overview', label: 'Component Library', href: 'assets/pages/components.html' },
          { key: 'buttons', label: 'Buttons', href: 'assets/pages/components.html#buttons' },
          { key: 'cards', label: 'Cards', href: 'assets/pages/components.html#cards' },
          { key: 'accordion', label: 'Accordion', href: 'assets/pages/components.html#accordion' },
          { key: 'tooltip', label: 'Tooltip', href: 'assets/pages/components.html#tooltip' },
          { key: 'breadcrumb', label: 'Breadcrumb', href: 'assets/pages/breadcrumb.html' },
          { key: 'icon-list', label: 'Icon List', href: 'assets/pages/icon-list.html' },
          { key: 'tables', label: 'Tables', href: 'assets/pages/components.html#tables' },
          { key: 'datatable', label: 'Data Table', href: 'assets/pages/datatable.html' },
          { key: 'modal', label: 'Modals', href: 'assets/pages/modal.html#modal-examples' },
        ],
      },
      {
        type: 'dropdown',
        key: 'form-inputs',
        label: 'Forms & Inputs',
        icon: 'sliders-horizontal',
        children: [
          { key: 'forms', label: 'Forms', href: 'assets/pages/components.html#forms' },
          { key: 'multiselect', label: 'Multiselect', href: 'assets/pages/components.html#multiselect' },
          { key: 'editor', label: 'Text Editor', href: 'assets/pages/components.html#editor' },
          { key: 'datepicker', label: 'Datepicker', href: 'assets/pages/datepicker.html' },
          { key: 'upload', label: 'Drag & Drop Upload', href: 'assets/pages/upload.html' },
        ],
      },
      {
        type: 'dropdown',
        key: 'feedback',
        label: 'Feedback',
        icon: 'bell',
        children: [
          { key: 'alerts', label: 'Alerts', href: 'assets/pages/alerts.html' },
          { key: 'flash-message', label: 'Flash Message', href: 'assets/pages/flash-message.html' },
          { key: 'sweet-alert', label: 'Sweet Alert', href: 'assets/pages/sweet-alert.html' },
        ],
      },
    ],
  },
];

const buildHref = (navRoot, href) => `${navRoot}${href}`;

const renderLink = (item, navRoot, activeKey, isSubLink = false) => {
  const isActive = activeKey === item.key;
  const href = buildHref(navRoot, item.href);
  const className = isSubLink ? 'sidebar-sub-link' : 'sidebar-link';
  const activeClassName = isActive ? ' active' : '';
  const currentAttribute = isActive ? ' aria-current="page"' : '';

  if (isSubLink) {
    return `<a class="${className}${activeClassName}" data-page="${item.key}" href="${href}"${currentAttribute}>${item.label}</a>`;
  }

  return `<a class="${className}${activeClassName}" data-page="${item.key}" href="${href}"${currentAttribute}><span class="icon nav-icon" data-icon="${item.icon}"></span><span class="link-text">${item.label}</span></a>`;
};

const renderDropdown = (item, navRoot, activeKey) => {
  const hasActiveChild = item.children.some((child) => child.key === activeKey);
  const openClassName = hasActiveChild ? ' open has-active-child' : '';
  const subClassName = hasActiveChild ? 'sidebar-sub open' : 'sidebar-sub';

  return `
    <button class="sidebar-link${openClassName}" type="button" data-sidebar-dropdown="${item.key}" aria-expanded="${hasActiveChild}">
      <span class="icon nav-icon" data-icon="${item.icon}"></span>
      <span class="link-text">${item.label}</span>
      <span class="sidebar-meta">${item.children.length}</span>
      <span class="icon dropdown-arrow" data-icon="chevron-right"></span>
    </button>
    <div class="${subClassName}" id="sub-${item.key}">
      ${item.children.map((child) => renderLink(child, navRoot, activeKey, true)).join('')}
    </div>
  `;
};

const renderItem = (item, navRoot, activeKey) => {
  if (item.type === 'dropdown') {
    return renderDropdown(item, navRoot, activeKey);
  }

  return renderLink(item, navRoot, activeKey);
};

const renderSection = (section, navRoot, activeKey) => {
  return `
    <div class="sidebar-label">${section.label}</div>
    ${section.items.map((item) => renderItem(item, navRoot, activeKey)).join('')}
  `;
};

const AppNavigation = {
  init() {
    const nav = document.querySelector('.sidebar-nav[data-sidebar-nav]');

    if (!(nav instanceof HTMLElement)) {
      return;
    }

    const navRoot = resolveNavRoot();
    const activeKey = resolveActiveKey();

    nav.innerHTML = navigationSections
      .map((section) => renderSection(section, navRoot, activeKey))
      .join('');
  },
};

export default AppNavigation;
