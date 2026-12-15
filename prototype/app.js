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

  const pickPrimary = document.getElementById('pickPrimary');
  const pickAccent = document.getElementById('pickAccent');
  const pickBg = document.getElementById('pickBg');
  const pickTable = document.getElementById('pickTable');

  const hexPrimary = document.getElementById('hexPrimary');
  const hexAccent = document.getElementById('hexAccent');
  const hexBg = document.getElementById('hexBg');
  const hexTable = document.getElementById('hexTable');

  function setCustomVar(name, val) {
    html.style.setProperty(name, val);
  }

  function clearCustomVars() {
    ['--brand-primary', '--accent-color', '--bg-page', '--table-header-bg'].forEach((v) =>
      html.style.removeProperty(v)
    );
  }

  function syncPickerUI(cfg) {
    pickPrimary.value = cfg.primary;
    pickAccent.value = cfg.accent;
    pickBg.value = cfg.bg;
    pickTable.value = cfg.table;
    hexPrimary.textContent = cfg.primary.toUpperCase();
    hexAccent.textContent = cfg.accent.toUpperCase();
    hexBg.textContent = cfg.bg.toUpperCase();
    hexTable.textContent = cfg.table.toUpperCase();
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
    syncPickerUI(cfg);
    document.querySelectorAll('[data-preset-pick]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.presetPick === presetKey);
    });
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

  pickPrimary.addEventListener('input', (e) => {
    setCustomVar('--brand-primary', e.target.value);
    hexPrimary.textContent = e.target.value.toUpperCase();
  });

  pickAccent.addEventListener('input', (e) => {
    setCustomVar('--accent-color', e.target.value);
    hexAccent.textContent = e.target.value.toUpperCase();
  });

  pickBg.addEventListener('input', (e) => {
    setCustomVar('--bg-page', e.target.value);
    hexBg.textContent = e.target.value.toUpperCase();
  });

  pickTable.addEventListener('input', (e) => {
    setCustomVar('--table-header-bg', e.target.value);
    hexTable.textContent = e.target.value.toUpperCase();
  });

  document.getElementById('copyHexBtn').addEventListener('click', async () => {
    const summary = [
      `PILAR Color Tokens (${html.getAttribute('data-preset')} / aksen: ${html.getAttribute('data-accent-mode')})`,
      `Primary Green : ${hexPrimary.textContent}`,
      `Accent Orange : ${hexAccent.textContent}`,
      `Page Surface  : ${hexBg.textContent}`,
      `Table Header  : ${hexTable.textContent}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast('Kode HEX berhasil disalin untuk Figma!');
    } catch {
      showToast(`Primary ${hexPrimary.textContent} · Accent ${hexAccent.textContent}`);
    }
  });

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
