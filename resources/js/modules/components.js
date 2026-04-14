const accordionGroups = new Set();
const multiselectRoots = new Set();
const textEditors = new Set();
const editorToggleCommands = new Set([
  'bold',
  'italic',
  'underline',
  'strikeThrough',
  'insertUnorderedList',
  'insertOrderedList',
  'justifyLeft',
  'justifyCenter',
  'justifyRight',
]);

const setAccordionState = (item, isOpen) => {
  if (!(item instanceof HTMLElement)) {
    return;
  }

  const trigger = item.querySelector('[data-accordion-trigger]');
  const panel = item.querySelector('[data-accordion-panel]');

  if (!(trigger instanceof HTMLElement) || !(panel instanceof HTMLElement)) {
    return;
  }

  item.classList.toggle('is-open', isOpen);
  trigger.setAttribute('aria-expanded', String(isOpen));
  panel.setAttribute('aria-hidden', String(!isOpen));
  panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
};

const syncAccordionGroup = (group) => {
  if (!(group instanceof HTMLElement)) {
    return;
  }

  group.querySelectorAll('.accordion-item').forEach((item) => {
    setAccordionState(item, item.classList.contains('is-open'));
  });
};

const closeAccordionSiblings = (group, activeItem) => {
  group.querySelectorAll('.accordion-item.is-open').forEach((item) => {
    if (item !== activeItem) {
      setAccordionState(item, false);
    }
  });
};

const getSelectedOptions = (root) => {
  return Array.from(root.querySelectorAll('.multi-select-option input:checked')).map((input) => {
    const option = input.closest('.multi-select-option');
    const title = option?.querySelector('.multi-select-option-title')?.textContent?.trim() || input.value;

    return {
      label: title,
      value: input.value,
    };
  });
};

const syncMultiselectDropdownLayout = (root) => {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const trigger = root.querySelector('[data-multiselect-trigger]');
  const dropdown = root.querySelector('[data-multiselect-dropdown]');

  if (!(trigger instanceof HTMLElement) || !(dropdown instanceof HTMLElement)) {
    return;
  }

  root.classList.remove('open-upwards');
  dropdown.style.removeProperty('--multi-select-dropdown-max-height');

  if (window.matchMedia('(max-width: 767.98px)').matches) {
    return;
  }

  const viewportPadding = 16;
  const triggerRect = trigger.getBoundingClientRect();
  const spaceBelow = window.innerHeight - triggerRect.bottom - viewportPadding;
  const spaceAbove = triggerRect.top - viewportPadding;
  const preferredHeight = Math.min(dropdown.scrollHeight || 0, 416);
  const shouldOpenUpwards = spaceBelow < preferredHeight && spaceAbove > spaceBelow && spaceAbove > 180;
  const availableSpace = shouldOpenUpwards ? spaceAbove : spaceBelow;
  const maxHeight = Math.min(Math.max(availableSpace, 180), 416);

  root.classList.toggle('open-upwards', shouldOpenUpwards);
  dropdown.style.setProperty('--multi-select-dropdown-max-height', `${maxHeight}px`);
};

const closeMultiselect = (root) => {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const trigger = root.querySelector('[data-multiselect-trigger]');
  const dropdown = root.querySelector('[data-multiselect-dropdown]');

  root.classList.remove('open', 'open-upwards');

  if (trigger instanceof HTMLElement) {
    trigger.setAttribute('aria-expanded', 'false');
  }

  if (dropdown instanceof HTMLElement) {
    dropdown.style.removeProperty('--multi-select-dropdown-max-height');
  }
};

const openMultiselect = (root) => {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  multiselectRoots.forEach((entry) => {
    if (entry !== root) {
      closeMultiselect(entry);
    }
  });

  const trigger = root.querySelector('[data-multiselect-trigger]');

  root.classList.add('open');

  if (trigger instanceof HTMLElement) {
    trigger.setAttribute('aria-expanded', 'true');
  }

  syncMultiselectDropdownLayout(root);
};

const syncMultiselect = (root) => {
  if (!(root instanceof HTMLElement)) {
    return;
  }

  const label = root.querySelector('[data-multiselect-label]');
  const meta = root.querySelector('[data-multiselect-meta]');
  const tags = root.nextElementSibling;
  const placeholder = root.dataset.placeholder || 'Select one or more options';
  const selected = getSelectedOptions(root);

  if (label instanceof HTMLElement) {
    if (selected.length === 0) {
      label.textContent = placeholder;
    } else if (selected.length <= 2) {
      label.textContent = selected.map((item) => item.label).join(', ');
    } else {
      label.textContent = `${selected.length} segments selected`;
    }
  }

  if (meta instanceof HTMLElement) {
    meta.textContent = selected.length === 1 ? '1 selected' : `${selected.length} selected`;
  }

  if (tags instanceof HTMLElement && tags.matches('[data-multiselect-tags]')) {
    if (selected.length === 0) {
      tags.innerHTML = '<span class="multi-select-empty">No segments selected yet.</span>';
      return;
    }

    tags.innerHTML = selected
      .map((item) => {
        return `<span class="multi-select-tag">${item.label}<button type="button" data-multiselect-remove="${item.value}" aria-label="Remove ${item.label}">x</button></span>`;
      })
      .join('');
  }
};

const filterMultiselectOptions = (root, term) => {
  root.querySelectorAll('[data-multiselect-option]').forEach((option) => {
    const text = option.textContent?.toLowerCase() || '';
    option.hidden = !text.includes(term);
  });
};

const normalizeEditorSurface = (surface) => {
  if (!(surface instanceof HTMLElement)) {
    return;
  }

  if (!surface.textContent?.trim()) {
    surface.innerHTML = '';
  }
};

const getEditorContentMetrics = (editor) => {
  const surface = editor.querySelector('[data-editor-surface]');
  const code = editor.querySelector('[data-editor-code]');
  let source = '';

  if (editor.classList.contains('is-source-mode') && code instanceof HTMLTextAreaElement) {
    source = code.value;
  } else if (surface instanceof HTMLElement) {
    source = surface.innerHTML;
  }

  const buffer = document.createElement('div');
  buffer.innerHTML = source;

  const text = buffer.textContent?.replace(/\s+/g, ' ').trim() || '';
  const wordCount = text ? text.split(' ').length : 0;

  return {
    characters: text.length,
    words: wordCount,
  };
};

const normalizeFormatValue = (value) => {
  return value.replace(/[<>]/g, '').toLowerCase();
};

const isSelectionInside = (element) => {
  if (!(element instanceof HTMLElement)) {
    return false;
  }

  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) {
    return false;
  }

  const range = selection.getRangeAt(0);

  return element.contains(range.startContainer) || element.contains(range.endContainer);
};

const syncEditorToolbarState = (editor) => {
  if (!(editor instanceof HTMLElement)) {
    return;
  }

  const surface = editor.querySelector('[data-editor-surface]');
  const blockSelect = editor.querySelector('[data-editor-block]');
  const isSourceMode = editor.classList.contains('is-source-mode');
  const isSelectionActive = isSelectionInside(surface);

  editor.querySelectorAll('[data-editor-command], [data-editor-action]').forEach((control) => {
    if (!(control instanceof HTMLButtonElement)) {
      return;
    }

    const isSourceToggle = control.dataset.editorAction === 'source';
    control.disabled = isSourceMode && !isSourceToggle;
    control.classList.toggle('is-active', isSourceToggle && isSourceMode);

    const command = control.dataset.editorCommand;
    if (!command || isSourceMode || !isSelectionActive || !(surface instanceof HTMLElement) || typeof document.queryCommandState !== 'function') {
      if (control.dataset.editorAction !== 'source') {
        control.classList.remove('is-active');
      }
      return;
    }

    if (editorToggleCommands.has(command)) {
      try {
        control.classList.toggle('is-active', Boolean(document.queryCommandState(command)));
      } catch {
        control.classList.remove('is-active');
      }
    } else if (control.dataset.editorAction !== 'source') {
      control.classList.remove('is-active');
    }
  });

  if (!(blockSelect instanceof HTMLSelectElement)) {
    return;
  }

  blockSelect.disabled = isSourceMode;

  if (isSourceMode || !isSelectionActive || typeof document.queryCommandValue !== 'function') {
    blockSelect.value = 'p';
    return;
  }

  try {
    const currentBlock = normalizeFormatValue(document.queryCommandValue('formatBlock') || 'p');
    blockSelect.value = ['p', 'h2', 'h3', 'blockquote'].includes(currentBlock) ? currentBlock : 'p';
  } catch {
    blockSelect.value = 'p';
  }
};

const syncEditor = (editor) => {
  if (!(editor instanceof HTMLElement)) {
    return;
  }

  const surface = editor.querySelector('[data-editor-surface]');
  const code = editor.querySelector('[data-editor-code]');
  const counter = editor.querySelector('[data-editor-count]');
  const wordCounter = editor.querySelector('[data-editor-word-count]');
  const status = editor.querySelector('[data-editor-status]');

  if (!(surface instanceof HTMLElement) || !(counter instanceof HTMLElement) || !(wordCounter instanceof HTMLElement) || !(status instanceof HTMLElement)) {
    return;
  }

  if (editor.classList.contains('is-source-mode')) {
    if (code instanceof HTMLTextAreaElement) {
      status.textContent = 'HTML source mode. Edit markup directly and click HTML to return to visual mode.';
    }
  } else {
    normalizeEditorSurface(surface);
    status.textContent = 'Visual mode with headings, lists, links, alignment, undo, and HTML view.';
  }

  const metrics = getEditorContentMetrics(editor);
  counter.textContent = String(metrics.characters);
  wordCounter.textContent = String(metrics.words);
  syncEditorToolbarState(editor);
};

const syncEditorCodeView = (editor, enableSourceMode) => {
  if (!(editor instanceof HTMLElement)) {
    return;
  }

  const surface = editor.querySelector('[data-editor-surface]');
  const code = editor.querySelector('[data-editor-code]');

  if (!(surface instanceof HTMLElement) || !(code instanceof HTMLTextAreaElement)) {
    return;
  }

  if (enableSourceMode) {
    code.value = surface.innerHTML.trim();
    editor.classList.add('is-source-mode');
    surface.hidden = true;
    code.hidden = false;
    code.focus();
  } else {
    surface.innerHTML = code.value.trim() || '<p></p>';
    editor.classList.remove('is-source-mode');
    code.hidden = true;
    surface.hidden = false;
    surface.focus();
  }

  syncEditor(editor);
};

const insertEditorLink = (button) => {
  if (!(button instanceof HTMLElement)) {
    return;
  }

  const editor = button.closest('[data-text-editor]');
  const surface = editor?.querySelector('[data-editor-surface]');

  if (!(editor instanceof HTMLElement) || !(surface instanceof HTMLElement) || editor.classList.contains('is-source-mode')) {
    return;
  }

  if (document.activeElement !== surface) {
    surface.focus();
  }

  const url = window.prompt('Enter a URL', 'https://');
  if (!url) {
    return;
  }

  const normalizedUrl = /^(https?:|mailto:|tel:)/i.test(url) ? url : `https://${url}`;

  if (typeof document.execCommand !== 'function') {
    return;
  }

  document.execCommand('createLink', false, normalizedUrl);
  syncEditor(editor);
};

const runEditorCommand = (button) => {
  if (!(button instanceof HTMLElement)) {
    return;
  }

  const editor = button.closest('[data-text-editor]');
  const surface = editor?.querySelector('[data-editor-surface]');

  if (!(editor instanceof HTMLElement) || !(surface instanceof HTMLElement) || editor.classList.contains('is-source-mode')) {
    return;
  }

  if (document.activeElement !== surface) {
    surface.focus();
  }

  const { editorCommand: command, editorValue: value } = button.dataset;

  if (!command || typeof document.execCommand !== 'function') {
    return;
  }

  document.execCommand(command, false, value || null);
  syncEditor(editor);
};

const initAccordions = () => {
  document.querySelectorAll('[data-accordion]').forEach((group) => {
    if (!(group instanceof HTMLElement)) {
      return;
    }

    accordionGroups.add(group);
    syncAccordionGroup(group);
  });
};

const initMultiselects = () => {
  document.querySelectorAll('[data-multiselect]').forEach((root) => {
    if (!(root instanceof HTMLElement)) {
      return;
    }

    root.dataset.placeholder = root.querySelector('[data-multiselect-label]')?.textContent?.trim() || 'Select one or more options';
    multiselectRoots.add(root);
    syncMultiselect(root);
  });
};

const initTextEditors = () => {
  document.querySelectorAll('[data-text-editor]').forEach((editor) => {
    if (!(editor instanceof HTMLElement)) {
      return;
    }

    const code = editor.querySelector('[data-editor-code]');
    if (code instanceof HTMLTextAreaElement) {
      code.hidden = true;
    }

    textEditors.add(editor);
    syncEditor(editor);
  });
};

let eventsBound = false;

const bindEvents = () => {
  if (eventsBound) {
    return;
  }

  eventsBound = true;

  document.addEventListener('click', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    const accordionTrigger = target.closest('[data-accordion-trigger]');
    if (accordionTrigger instanceof HTMLElement) {
      const item = accordionTrigger.closest('.accordion-item');
      const group = accordionTrigger.closest('[data-accordion]');

      if (!(item instanceof HTMLElement) || !(group instanceof HTMLElement)) {
        return;
      }

      const nextState = !item.classList.contains('is-open');

      if (group.dataset.accordionSingle === 'true' && nextState) {
        closeAccordionSiblings(group, item);
      }

      setAccordionState(item, nextState);
      return;
    }

    const multiselectTrigger = target.closest('[data-multiselect-trigger]');
    if (multiselectTrigger instanceof HTMLElement) {
      const root = multiselectTrigger.closest('[data-multiselect]');

      if (!(root instanceof HTMLElement)) {
        return;
      }

      if (root.classList.contains('open')) {
        closeMultiselect(root);
      } else {
        openMultiselect(root);
      }

      return;
    }

    const removeButton = target.closest('[data-multiselect-remove]');
    if (removeButton instanceof HTMLElement) {
      const tags = removeButton.closest('.multi-select-tags');
      const root = tags?.previousElementSibling;
      const value = removeButton.dataset.multiselectRemove;
      const input = root?.querySelector(`input[value="${value}"]`);

      if (input instanceof HTMLInputElement) {
        input.checked = false;
      }

      if (root instanceof HTMLElement) {
        syncMultiselect(root);
      }

      return;
    }

    const editorButton = target.closest('[data-editor-command]');
    if (editorButton instanceof HTMLElement) {
      runEditorCommand(editorButton);
      return;
    }

    const editorAction = target.closest('[data-editor-action]');
    if (editorAction instanceof HTMLElement) {
      const editor = editorAction.closest('[data-text-editor]');

      if (!(editor instanceof HTMLElement)) {
        return;
      }

      if (editorAction.dataset.editorAction === 'link') {
        insertEditorLink(editorAction);
        return;
      }

      if (editorAction.dataset.editorAction === 'source') {
        syncEditorCodeView(editor, !editor.classList.contains('is-source-mode'));
        return;
      }
    }

    if (!target.closest('[data-multiselect]')) {
      multiselectRoots.forEach((root) => {
        closeMultiselect(root);
      });
    }
  });

  document.addEventListener('mousedown', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (target.closest('[data-editor-command]')) {
      event.preventDefault();
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (target.matches('[data-editor-block]')) {
      const editor = target.closest('[data-text-editor]');
      const surface = editor?.querySelector('[data-editor-surface]');

      if (!(editor instanceof HTMLElement) || !(surface instanceof HTMLElement) || !(target instanceof HTMLSelectElement)) {
        return;
      }

      if (document.activeElement !== surface) {
        surface.focus();
      }

      if (typeof document.execCommand === 'function') {
        document.execCommand('formatBlock', false, `<${target.value}>`);
        syncEditor(editor);
      }

      return;
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    if (target.closest('[data-multiselect]')) {
      const root = target.closest('[data-multiselect]');

      if (root instanceof HTMLElement) {
        syncMultiselect(root);
      }
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    if (target.matches('[data-multiselect-search]')) {
      const root = target.closest('[data-multiselect]');

      if (root instanceof HTMLElement && target instanceof HTMLInputElement) {
        filterMultiselectOptions(root, target.value.trim().toLowerCase());
      }

      return;
    }

    const editor = target.closest('[data-text-editor]');

    if (editor instanceof HTMLElement) {
      syncEditor(editor);
    }
  });

  document.addEventListener('blur', (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const editor = target.closest('[data-text-editor]');

    if (editor instanceof HTMLElement) {
      syncEditor(editor);
    }
  }, true);

  document.addEventListener('selectionchange', () => {
    textEditors.forEach((editor) => {
      syncEditorToolbarState(editor);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }

    multiselectRoots.forEach((root) => {
      closeMultiselect(root);
    });
  });

  window.addEventListener('resize', () => {
    accordionGroups.forEach((group) => {
      syncAccordionGroup(group);
    });

    multiselectRoots.forEach((root) => {
      if (root.classList.contains('open')) {
        syncMultiselectDropdownLayout(root);
      }
    });
  });
};

const AppComponents = {
  init() {
    initAccordions();
    initMultiselects();
    initTextEditors();
    bindEvents();
  },
};

export default AppComponents;
