import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    rollupOptions: {
      input: {
        index: `${rootDir}index.html`,
        analytics: `${rootDir}analytics.html`,
        profile: `${rootDir}assets/pages/profile.html`,
        accountSettings: `${rootDir}assets/pages/account-settings.html`,
        users: `${rootDir}assets/pages/users.html`,
        settings: `${rootDir}assets/pages/settings.html`,
        components: `${rootDir}assets/pages/components.html`,
        iconList: `${rootDir}assets/pages/icon-list.html`,
        breadcrumb: `${rootDir}assets/pages/breadcrumb.html`,
        alerts: `${rootDir}assets/pages/alerts.html`,
        datepicker: `${rootDir}assets/pages/datepicker.html`,
        datatable: `${rootDir}assets/pages/datatable.html`,
        upload: `${rootDir}assets/pages/upload.html`,
        flashMessage: `${rootDir}assets/pages/flash-message.html`,
        sweetAlert: `${rootDir}assets/pages/sweet-alert.html`,
        calendar: `${rootDir}assets/pages/calendar.html`,
        database: `${rootDir}assets/pages/database.html`,
        invoice: `${rootDir}assets/pages/invoice.html`,
        chat: `${rootDir}assets/pages/chat.html`,
        modal: `${rootDir}assets/pages/modal.html`,
        blank: `${rootDir}assets/pages/blank.html`,
        login: `${rootDir}assets/pages/auth/login.html`,
        registration: `${rootDir}assets/pages/auth/registration.html`,
        error404: `${rootDir}assets/pages/errors/404.html`,
      },
    },
  },
});
