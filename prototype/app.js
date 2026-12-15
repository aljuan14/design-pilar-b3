(() => {
  const html = document.documentElement;
  const pages = document.querySelectorAll('.page-view');
  const navTriggers = document.querySelectorAll('[data-nav]');
  const breadcrumbEl = document.getElementById('topbarBreadcrumb');
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const toastEl = document.getElementById('toast');

  const PAGE_META = {
    dasbor: ['Dasbor'],
    perusahaan: ['Data Master', 'Perusahaan'],
    kendaraan: ['Data Master', 'Kendaraan'],
    pengangkutan: ['Pelaporan', 'Pengangkutan B3'],
    produksi: ['Pelaporan', 'Produksi B3'],
    stok: ['Stok B3', 'Daftar Stok'],
    konsultasi: ['Bantuan', 'Konsultasi']
  };

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
  }

  function renderBreadcrumb(pageId) {
    const parts = PAGE_META[pageId] || ['Dasbor'];
    breadcrumbEl.innerHTML = parts
      .map((label, idx) =>
        idx === parts.length - 1
          ? `<span class="crumb-current">${label}</span>`
          : `<span>${label}</span><span>&rsaquo;</span>`
      )
      .join('');
  }

  function navigateTo(pageId, updateHash = true) {
    if (!PAGE_META[pageId]) pageId = 'dasbor';
    pages.forEach((p) => p.classList.toggle('active', p.id === `page-${pageId}`));

    document.querySelectorAll('.nav-item, .nav-subitem').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === pageId);
    });

    renderBreadcrumb(pageId);
    if (updateHash && window.location.hash !== `#${pageId}`) {
      history.replaceState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  navTriggers.forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
  });

  // Sidebar group accordions
  document.querySelectorAll('.nav-group-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const group = toggle.closest('.nav-group');
      const isOpen = group.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  });

  sidebarToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });

  // Tabs
  document.querySelectorAll('.tabs-bar').forEach((bar) => {
    const buttons = bar.querySelectorAll('.tab-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const targetId = btn.dataset.tab;
        const card = bar.closest('.section-card');
        const panels = card ? card.querySelectorAll('.tab-panel') : [];
        if (panels.length > 0 && targetId) {
          panels.forEach((p) => p.classList.toggle('active', p.id === targetId));
        }
      });
    });
  });

  // Filter chips
  document.querySelectorAll('.filter-strip').forEach((strip) => {
    const chips = strip.querySelectorAll('.filter-chip');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
    });
  });

  // Dismissible banner on Perusahaan
  const dismissBannerBtn = document.getElementById('dismissBannerBtn');
  const stokReminderBanner = document.getElementById('stokReminderBanner');
  if (dismissBannerBtn && stokReminderBanner) {
    dismissBannerBtn.addEventListener('click', () => {
      stokReminderBanner.classList.add('hidden');
      showToast('Banner pengingat disembunyikan');
    });
  }

  // Toggle Filled vs Empty state on Kendaraan
  const toggleKendaraanBtn = document.getElementById('toggleKendaraanState');
  const kendaraanFilled = document.getElementById('kendaraanFilled');
  const kendaraanEmpty = document.getElementById('kendaraanEmpty');
  if (toggleKendaraanBtn && kendaraanFilled && kendaraanEmpty) {
    let showingEmpty = false;
    toggleKendaraanBtn.addEventListener('click', () => {
      showingEmpty = !showingEmpty;
      kendaraanFilled.classList.toggle('hidden', showingEmpty);
      kendaraanEmpty.classList.toggle('hidden', !showingEmpty);
      toggleKendaraanBtn.textContent = showingEmpty ? 'Lihat Data Terisi' : 'Lihat Empty State';
    });
  }

  // ==========================================================
  // THEME & COLOR STUDIO
  // ==========================================================
  const PRESET_VALUES = {
    'klh-rapi': { primary: '#14594b', accent: '#d97706', bg: '#f6f8f7', table: '#14594b', accentMode: 'hemat' },
    'figma-asli': { primary: '#135547', accent: '#f28c28', bg: '#f7f9f8', table: '#135547', accentMode: 'figma' },
    'emerald-slate': { primary: '#0f6d58', accent: '#ea580c', bg: '#f8fafc', table: '#0f6d58', accentMode: 'hemat' },
    'forest-sand': { primary: '#1b4d3e', accent: '#c27803', bg: '#faf9f6', table: '#1b4d3e', accentMode: 'hemat' },
    'sage-minimal': { primary: '#2d6a4f', accent: '#b45309', bg: '#f4f7f5', table: '#2d6a4f', accentMode: 'hemat' },
    'ocean-teal': { primary: '#0e5a6d', accent: '#d97706', bg: '#f4f8fa', table: '#0e5a6d', accentMode: 'hemat' },
    'navy-klasik': { primary: '#1e3a5f', accent: '#d97706', bg: '#f5f7fa', table: '#1e3a5f', accentMode: 'hemat' },
    'moss-olive': { primary: '#3f6212', accent: '#ca8a04', bg: '#f9faf5', table: '#3f6212', accentMode: 'hemat' },
    'mono-hijau': { primary: '#14594b', accent: '#0d9488', bg: '#f8fafa', table: '#14594b', accentMode: 'hemat' },
    'nordic-clean': { primary: '#1f2937', accent: '#0f766e', bg: '#f8fafc', table: '#1f2937', accentMode: 'hemat' },
    'dark-forest': { primary: '#22a085', accent: '#f59e0b', bg: '#0b1311', table: '#153a32', accentMode: 'hemat' },
    'dark-slate': { primary: '#10b981', accent: '#fb923c', bg: '#0f172a', table: '#163c35', accentMode: 'hemat' },
    'dark-ocean': { primary: '#14b8a6', accent: '#f59e0b', bg: '#09131a', table: '#123a47', accentMode: 'hemat' },
    'dark-charcoal': { primary: '#2eb886', accent: '#fbbf24', bg: '#121214', table: '#1c3830', accentMode: 'hemat' }
  };

  const themeStudio = document.getElementById('themeStudio');
  const studioToggle = document.getElementById('studioToggle');
  const studioPanel = document.getElementById('studioPanel');
  const studioClose = document.getElementById('studioClose');
  const resetCustomBtn = document.getElementById('resetCustomBtn');

  const colorPickers = Array.from(document.querySelectorAll('input[type="color"][data-var]'));
  const CUSTOM_VARS = colorPickers.map((el) => el.dataset.var);

  function toHexColor(raw) {
    const val = (raw || '').trim();
    if (/^#[0-9a-f]{6}$/i.test(val)) return val.toLowerCase();
    if (/^#[0-9a-f]{3}$/i.test(val)) {
      return (
        '#' +
        val
          .slice(1)
          .split('')
          .map((c) => c + c)
          .join('')
          .toLowerCase()
      );
    }
    const match = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    if (!match) return '#000000';
    return (
      '#' +
      [match[1], match[2], match[3]]
        .map((n) => Number(n).toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function setCustomVar(name, val) {
    html.style.setProperty(name, val);
    const hexLabel = document.querySelector(`code[data-hex="${name}"]`);
    if (hexLabel) hexLabel.textContent = val.toUpperCase();
  }

  function clearCustomVars() {
    CUSTOM_VARS.forEach((v) => html.style.removeProperty(v));
  }

  function syncPickersFromComputed() {
    const computed = getComputedStyle(html);
    colorPickers.forEach((picker) => {
      const varName = picker.dataset.var;
      const hex = toHexColor(computed.getPropertyValue(varName));
      picker.value = hex;
      const hexLabel = document.querySelector(`code[data-hex="${varName}"]`);
      if (hexLabel) hexLabel.textContent = hex.toUpperCase();
    });
  }

  function setAccentMode(mode) {
    html.setAttribute('data-accent-mode', mode);
    document.querySelectorAll('[data-accent-pick]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accentPick === mode);
    });
  }

  function applyPreset(presetKey) {
    const cfg = PRESET_VALUES[presetKey];
    if (!cfg) return;
    clearCustomVars();
    html.setAttribute('data-preset', presetKey);
    setAccentMode(cfg.accentMode);
    document.querySelectorAll('[data-preset-pick]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.presetPick === presetKey);
    });
    syncPickersFromComputed();
  }

  studioToggle.addEventListener('click', () => {
    const open = studioPanel.classList.toggle('hidden') === false;
    studioToggle.setAttribute('aria-expanded', String(open));
  });

  studioClose.addEventListener('click', () => {
    studioPanel.classList.add('hidden');
    studioToggle.setAttribute('aria-expanded', 'false');
  });

  document.querySelectorAll('[data-preset-pick]').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.presetPick));
  });

  document.querySelectorAll('[data-accent-pick]').forEach((btn) => {
    btn.addEventListener('click', () => setAccentMode(btn.dataset.accentPick));
  });

  colorPickers.forEach((picker) => {
    picker.addEventListener('input', (e) => {
      setCustomVar(picker.dataset.var, e.target.value);
    });
  });

  if (resetCustomBtn) {
    resetCustomBtn.addEventListener('click', () => {
      clearCustomVars();
      syncPickersFromComputed();
      showToast('Warna custom direset ke preset aktif');
    });
  }

  document.getElementById('copyHexBtn').addEventListener('click', async () => {
    const lines = [
      `PILAR Color Tokens (${html.getAttribute('data-preset')} / aksen: ${html.getAttribute('data-accent-mode')})`
    ];
    colorPickers.forEach((picker) => {
      const label = picker.closest('.picker-row')?.querySelector('span')?.textContent || picker.dataset.var;
      lines.push(`${label.padEnd(20, ' ')}: ${picker.value.toUpperCase()}`);
    });
    const summary = lines.join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast('Semua kode HEX berhasil disalin untuk Figma!');
    } catch {
      showToast('Kode HEX siap disalin dari panel Studio Warna');
    }
  });

  // Sync initial color pickers on load
  syncPickersFromComputed();

  document.getElementById('screenshotModeBtn').addEventListener('click', () => {
    studioPanel.classList.add('hidden');
    themeStudio.classList.add('hidden');
    showToast('Mode Screenshot aktif — tekan Esc untuk memunculkan Studio Warna lagi');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && themeStudio.classList.contains('hidden')) {
      themeStudio.classList.remove('hidden');
      showToast('Studio Warna ditampilkan kembali');
    }
  });

  // Initial route from hash
  const initialHash = window.location.hash.replace('#', '');
  navigateTo(initialHash || 'dasbor', false);
})();
