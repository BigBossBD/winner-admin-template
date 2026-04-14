import { renderIcons } from './icons.js';

const AppUploads = {
  escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  },

  formatSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) {
      return '0 KB';
    }

    if (bytes >= 1024 * 1024) {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  },

  renderFiles(list, files) {
    if (!(list instanceof Element)) {
      return;
    }

    if (!files.length) {
      list.innerHTML = `
        <div class="surface-card">
          <div class="text-[11px] uppercase tracking-[0.16em] text-muted">No files selected</div>
          <div class="mt-2 text-[13px] leading-6 text-text">Drag files into the dropzone or use the browse button to see uploaded items here.</div>
        </div>
      `;
      return;
    }

    list.innerHTML = files.map((file) => `
      <div class="upload-file-row">
        <div class="upload-file-icon"><span class="icon" data-icon="file-text"></span></div>
        <div class="upload-file-meta">
          <strong>${this.escapeHtml(file.name)}</strong>
          <span>${this.formatSize(file.size)} • ${this.escapeHtml(file.type || 'Unknown type')}</span>
        </div>
        <div class="upload-file-status">Ready</div>
      </div>
    `).join('');

    renderIcons(list);
  },

  syncZoneLabel(zone, files) {
    const label = zone.querySelector('[data-upload-label]');

    if (!(label instanceof Element)) {
      return;
    }

    label.textContent = files.length ? `${files.length} file${files.length > 1 ? 's' : ''} ready to import` : 'CSV, XLSX, ZIP, PDF up to 25MB';
  },

  updateZone(zone, files) {
    const targetId = zone.dataset.uploadTarget;
    const list = targetId ? document.getElementById(targetId) : null;

    this.syncZoneLabel(zone, files);
    this.renderFiles(list, files);
  },

  bindZone(zone) {
    const input = zone.querySelector('input[type="file"]');

    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    zone.addEventListener('click', (event) => {
      const target = event.target;

      if (target instanceof Element && target.closest('[data-upload-browse]')) {
        event.preventDefault();
        input.click();
        return;
      }

      if (target instanceof Element && !target.closest('button, input, a')) {
        input.click();
      }
    });

    ['dragenter', 'dragover'].forEach((eventName) => {
      zone.addEventListener(eventName, (event) => {
        event.preventDefault();
        zone.classList.add('dragover');
      });
    });

    ['dragleave', 'dragend', 'drop'].forEach((eventName) => {
      zone.addEventListener(eventName, (event) => {
        event.preventDefault();
        zone.classList.remove('dragover');
      });
    });

    zone.addEventListener('drop', (event) => {
      const files = Array.from(event.dataTransfer?.files ?? []);
      this.updateZone(zone, files);
    });

    input.addEventListener('change', () => {
      const files = Array.from(input.files ?? []);
      this.updateZone(zone, files);
    });
  },

  init() {
    document.querySelectorAll('[data-upload-dropzone]').forEach((zone) => {
      this.bindZone(zone);
    });
  },
};

export default AppUploads;
