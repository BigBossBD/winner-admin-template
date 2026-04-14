import { resolveNavRoot, resolvePageKeyFromPath } from './page-context.js';

const searchPlaceholderByPage = {
  dashboard: 'Search anything...',
  analytics: 'Search anything...',
  'components-overview': 'Search components or patterns...',
  'icon-list': 'Search icons by name or use case...',
  breadcrumb: 'Search breadcrumbs, paths, and hierarchy...',
  profile: 'Search profile activity, details, and shared links...',
  'account-settings': 'Search account security, sessions, and preferences...',
  users: 'Search users, teams, roles...',
  chat: 'Search conversations, teammates, and keywords...',
  settings: 'Search settings, billing, security...',
  database: 'Search tables, migrations, queries...',
  calendar: 'Search events, rooms, teammates...',
  blank: 'Search page assets...',
  alerts: 'Search alerts, channels, severity...',
  modal: 'Search modal patterns...',
  datatable: 'Search rows, owners, pipelines...',
  invoice: 'Search invoices, clients, and payment status...',
  datepicker: 'Search dates, slots, schedules...',
  upload: 'Search files, imports, formats...',
  'flash-message': 'Search flash messages or feedback...',
  'sweet-alert': 'Search confirmation states...',
};

const renderTopbar = (navRoot, pageKey) => {
  const searchPlaceholder = searchPlaceholderByPage[pageKey] || 'Search anything...';

  return `
    <header class="topbar" role="banner">
      <div class="topbar-left">
        <button class="sidebar-toggle" id="sidebarToggle" aria-label="Toggle sidebar"><span class="icon" data-icon="menu"></span></button>
        <a href="${navRoot}index.html" class="brand"><span class="icon" data-icon="badge-check"></span><span>Winner TAM</span></a>
        <div class="topbar-search"><span class="icon search-icon" data-icon="search"></span><input type="text" placeholder="${searchPlaceholder}" aria-label="Search"></div>
      </div>
      <div class="topbar-right">
        <div class="dropdown-wrap">
          <button class="topbar-btn" data-dropdown="notifications" aria-label="Notifications"><span class="icon" data-icon="bell"></span><span class="badge-count">4</span></button>
          <div class="dropdown-menu-custom" id="dropdown-notifications" role="menu">
            <div class="dropdown-header-custom"><h6>Notifications</h6><a href="#">Mark all read</a></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:rgba(34,197,94,0.1);color:#16a34a;"><span class="icon" data-icon="user-plus"></span></div><div class="dropdown-item-content"><p>New workspace member invited</p><span>4 minutes ago</span></div></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:rgba(13,148,136,0.1);color:#0d9488;"><span class="icon" data-icon="credit-card"></span></div><div class="dropdown-item-content"><p>Billing sync completed successfully</p><span>19 minutes ago</span></div></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:rgba(239,68,68,0.1);color:#dc2626;"><span class="icon" data-icon="triangle-alert"></span></div><div class="dropdown-item-content"><p>1 integration needs attention</p><span>58 minutes ago</span></div></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:rgba(245,158,11,0.1);color:#d97706;"><span class="icon" data-icon="file-text"></span></div><div class="dropdown-item-content"><p>Weekly summary is ready</p><span>2 hours ago</span></div></div>
            <div class="dropdown-footer-custom"><a href="#">View All Notifications</a></div>
          </div>
        </div>

        <div class="dropdown-wrap">
          <button class="topbar-btn" data-dropdown="messages" aria-label="Messages"><span class="icon" data-icon="mail"></span><span class="badge-count">3</span></button>
          <div class="dropdown-menu-custom" id="dropdown-messages" role="menu">
            <div class="dropdown-header-custom"><h6>Messages</h6><a href="#">View All</a></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:linear-gradient(135deg,#f472b6,#ec4899);color:#fff;font-size:12px;font-weight:700;">SJ</div><div class="dropdown-item-content"><p>Sarah Johnson</p><span>Navigation groups look much clearer now.</span></div></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:linear-gradient(135deg,#60a5fa,#3b82f6);color:#fff;font-size:12px;font-weight:700;">MC</div><div class="dropdown-item-content"><p>Mike Chen</p><span>Vite build completed without regressions.</span></div></div>
            <div class="dropdown-item-custom"><div class="dropdown-item-icon" style="background:linear-gradient(135deg,#a78bfa,#7c3aed);color:#fff;font-size:12px;font-weight:700;">ED</div><div class="dropdown-item-content"><p>Emily Davis</p><span>Need the release candidate ready for review.</span></div></div>
            <div class="dropdown-footer-custom"><a href="#">View All Messages</a></div>
          </div>
        </div>

        <div class="dropdown-wrap">
          <button class="topbar-btn" data-dropdown="language" aria-label="Language"><span class="icon" data-icon="globe"></span></button>
          <div class="dropdown-menu-custom lang-dropdown" id="dropdown-language" role="menu">
            <div class="dropdown-header-custom"><h6>Language</h6></div>
            <div class="lang-item active" data-lang="en"><span class="icon item-icon lang-check" data-icon="check"></span> English</div>
            <div class="lang-item" data-lang="es"><span class="icon item-icon lang-check" data-icon="check"></span> Spanish</div>
            <div class="lang-item" data-lang="fr"><span class="icon item-icon lang-check" data-icon="check"></span> French</div>
            <div class="lang-item" data-lang="de"><span class="icon item-icon lang-check" data-icon="check"></span> German</div>
          </div>
        </div>

        <button class="topbar-btn" id="darkModeToggle" aria-label="Toggle dark mode"><span class="icon" id="darkModeToggleIcon" data-icon="moon"></span></button>
        <button class="topbar-btn" id="fullscreenToggle" aria-label="Toggle fullscreen"><span class="icon" id="fullscreenToggleIcon" data-icon="maximize"></span></button>

        <div class="dropdown-wrap">
          <button class="profile-btn" data-dropdown="profile" aria-label="Profile menu"><div class="profile-avatar">M</div><div class="profile-info"><strong>Minhaj</strong><small>Admin Lead</small></div></button>
          <div class="dropdown-menu-custom profile-dropdown" id="dropdown-profile" role="menu">
            <div class="profile-summary"><div class="profile-avatar">M</div><div class="profile-summary-info"><strong>Minhaj Rahman</strong><span>minhaje@winner.io</span></div></div>
            <a class="dropdown-item-link" href="${navRoot}assets/pages/profile.html"><span class="icon item-icon" data-icon="user"></span> My Profile</a>
            <a class="dropdown-item-link" href="${navRoot}assets/pages/account-settings.html"><span class="icon item-icon" data-icon="settings"></span> Account Settings</a>
            <a class="dropdown-item-link" href="${navRoot}assets/pages/components.html"><span class="icon item-icon" data-icon="life-buoy"></span> Help Center</a>
            <div class="dropdown-divider-custom"></div>
            <a class="dropdown-item-link text-danger" href="${navRoot}assets/pages/auth/login.html"><span class="icon item-icon text-danger" data-icon="log-out"></span> Logout</a>
          </div>
        </div>

        <button class="topbar-btn" id="settingsToggle" aria-label="Open settings panel"><span class="icon" data-icon="sliders-horizontal"></span></button>
      </div>
    </header>

    <div class="sidebar-overlay" id="sidebarOverlay"></div>

    <aside class="sidebar" id="sidebar" role="navigation" aria-label="Main navigation">
      <nav class="sidebar-nav" data-sidebar-nav></nav>
      <div class="sidebar-footer">
        <div class="sidebar-user"><div class="sidebar-user-avatar">M</div><div class="sidebar-user-info"><strong>Minhaj</strong><span>Admin Lead</span></div></div>
      </div>
    </aside>
  `;
};

const renderAppearanceSection = () => `
  <div class="settings-section">
    <div class="settings-section-title">Appearance</div>
    <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="moon"></span><span>Dark Mode</span></div><div class="toggle-switch" id="offcanvasDarkMode" role="switch" aria-label="Dark mode"></div></div>
    <div class="mt-3.5"><div class="settings-row-label mb-2.5"><span class="icon settings-icon" data-icon="palette"></span><span>Accent Color</span></div>
      <div class="color-swatches">
        <div class="color-swatch active" style="background:#0d9488;" data-color="teal"></div>
        <div class="color-swatch" style="background:#3b82f6;" data-color="blue"></div>
        <div class="color-swatch" style="background:#8b5cf6;" data-color="violet"></div>
        <div class="color-swatch" style="background:#ec4899;" data-color="pink"></div>
        <div class="color-swatch" style="background:#f59e0b;" data-color="amber"></div>
        <div class="color-swatch" style="background:#ef4444;" data-color="red"></div>
      </div>
    </div>
  </div>
`;

const renderNotificationSection = () => `
  <div class="settings-section">
    <div class="settings-section-title">Notifications</div>
    <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="mail"></span><span>Email Notifications</span></div><div class="toggle-switch active" role="switch" aria-label="Email"></div></div>
    <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="bell"></span><span>Push Notifications</span></div><div class="toggle-switch active" role="switch" aria-label="Push"></div></div>
  </div>
`;

const settingsExtraByPage = {
  alerts: `
    <div class="settings-section">
      <div class="settings-section-title">Alert Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="bell"></span><span>Persistent Banner</span></div><div class="toggle-switch active" role="switch" aria-label="Persistent banner"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="triangle-alert"></span><span>Elevated Severity Mode</span></div><div class="toggle-switch" role="switch" aria-label="Elevated severity mode"></div></div>
    </div>
  `,
  breadcrumb: `
    <div class="settings-section">
      <div class="settings-section-title">Breadcrumb Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="house"></span><span>Show Home Node</span></div><div class="toggle-switch active" role="switch" aria-label="Show home node"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="chevron-right"></span><span>Compact Separators</span></div><div class="toggle-switch active" role="switch" aria-label="Compact separators"></div></div>
    </div>
  `,
  profile: `
    <div class="settings-section">
      <div class="settings-section-title">Profile Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="user"></span><span>Show Public Contact Card</span></div><div class="toggle-switch active" role="switch" aria-label="Show public contact card"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="bell"></span><span>Display Activity Feed</span></div><div class="toggle-switch active" role="switch" aria-label="Display activity feed"></div></div>
    </div>
  `,
  'account-settings': `
    <div class="settings-section">
      <div class="settings-section-title">Account Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="shield"></span><span>Require Re-auth on Save</span></div><div class="toggle-switch active" role="switch" aria-label="Require re-auth on save"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="key-round"></span><span>Show Active Sessions</span></div><div class="toggle-switch active" role="switch" aria-label="Show active sessions"></div></div>
    </div>
  `,
  calendar: `
    <div class="settings-section">
      <div class="settings-section-title">Calendar Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="bell"></span><span>Event Reminders</span></div><div class="toggle-switch active" role="switch" aria-label="Event reminders"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="users"></span><span>Shared Availability</span></div><div class="toggle-switch active" role="switch" aria-label="Shared availability"></div></div>
    </div>
  `,
  chat: `
    <div class="settings-section">
      <div class="settings-section-title">Chat Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="message-square-text"></span><span>Typing Indicators</span></div><div class="toggle-switch active" role="switch" aria-label="Typing indicators"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="bell"></span><span>Desktop Alerts</span></div><div class="toggle-switch active" role="switch" aria-label="Desktop alerts"></div></div>
    </div>
  `,
  datatable: `
    <div class="settings-section">
      <div class="settings-section-title">Table Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="file-text"></span><span>Sticky Header</span></div><div class="toggle-switch active" role="switch" aria-label="Sticky header"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="users"></span><span>Compact Density</span></div><div class="toggle-switch" role="switch" aria-label="Compact density"></div></div>
    </div>
  `,
  datepicker: `
    <div class="settings-section">
      <div class="settings-section-title">Date Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="calendar-days"></span><span>Use ISO Format</span></div><div class="toggle-switch active" role="switch" aria-label="Use ISO format"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="clock-3"></span><span>24 Hour Time</span></div><div class="toggle-switch active" role="switch" aria-label="24 hour time"></div></div>
    </div>
  `,
  'flash-message': `
    <div class="settings-section">
      <div class="settings-section-title">Flash Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="badge-check"></span><span>Auto Hide Success</span></div><div class="toggle-switch active" role="switch" aria-label="Auto hide success"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="triangle-alert"></span><span>Keep Errors Visible</span></div><div class="toggle-switch active" role="switch" aria-label="Keep errors visible"></div></div>
    </div>
  `,
  'icon-list': `
    <div class="settings-section">
      <div class="settings-section-title">Icon Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="boxes"></span><span>Show Name Labels</span></div><div class="toggle-switch active" role="switch" aria-label="Show name labels"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="sliders-horizontal"></span><span>18px Preview Size</span></div><div class="toggle-switch active" role="switch" aria-label="18px preview size"></div></div>
    </div>
  `,
  invoice: `
    <div class="settings-section">
      <div class="settings-section-title">Invoice Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="receipt-text"></span><span>Auto Attach PDF</span></div><div class="toggle-switch active" role="switch" aria-label="Auto attach PDF"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="wallet"></span><span>Show Payment Terms</span></div><div class="toggle-switch active" role="switch" aria-label="Show payment terms"></div></div>
    </div>
  `,
  'sweet-alert': `
    <div class="settings-section">
      <div class="settings-section-title">Dialog Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="badge-check"></span><span>Show Success Prompt</span></div><div class="toggle-switch active" role="switch" aria-label="Show success prompt"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="triangle-alert"></span><span>Require Error Acknowledgement</span></div><div class="toggle-switch active" role="switch" aria-label="Require error acknowledgement"></div></div>
    </div>
  `,
  upload: `
    <div class="settings-section">
      <div class="settings-section-title">Upload Defaults</div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="arrow-up"></span><span>Allow Multiple Files</span></div><div class="toggle-switch active" role="switch" aria-label="Allow multiple files"></div></div>
      <div class="settings-row"><div class="settings-row-label"><span class="icon settings-icon" data-icon="file-text"></span><span>Show File Preview</span></div><div class="toggle-switch active" role="switch" aria-label="Show file preview"></div></div>
    </div>
  `,
};

const renderOffcanvas = (pageKey) => `
  <div class="offcanvas-overlay" id="offcanvasOverlay"></div>

  <aside class="offcanvas-panel" id="offcanvasPanel" role="complementary" aria-label="Settings panel">
    <div class="offcanvas-header"><h5>Settings</h5><button class="offcanvas-close" id="offcanvasClose" aria-label="Close settings"><span class="icon" data-icon="x"></span></button></div>
    <div class="offcanvas-body">
      ${renderAppearanceSection()}
      ${renderNotificationSection()}
      ${settingsExtraByPage[pageKey] || ''}
    </div>
  </aside>
`;

const renderFooter = () => `
  <span>2026 Winner TAM Dashboard. Crafted with purpose.</span>
  <span>v1.4.0</span>
`;

const AppShell = {
  init() {
    const shellMount = document.querySelector('[data-app-shell]');
    const offcanvasMount = document.querySelector('[data-shell-offcanvas]');
    const footerMount = document.querySelector('[data-shell-footer]');

    if (!(shellMount instanceof HTMLElement) && !(offcanvasMount instanceof HTMLElement) && !(footerMount instanceof HTMLElement)) {
      return;
    }

    const navRoot = resolveNavRoot();
    const pageKey = resolvePageKeyFromPath();

    if (shellMount instanceof HTMLElement) {
      shellMount.innerHTML = renderTopbar(navRoot, pageKey);
    }

    if (offcanvasMount instanceof HTMLElement) {
      offcanvasMount.innerHTML = renderOffcanvas(pageKey);
    }

    if (footerMount instanceof HTMLElement) {
      footerMount.innerHTML = renderFooter();
    }
  },
};

export default AppShell;
