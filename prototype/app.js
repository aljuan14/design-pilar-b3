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
  // LOCKED PALETTE INFO & SCREENSHOT GALLERY
  // ==========================================================
  const LOCKED_TOKENS = [
    ['Design System', 'KLH/BPLH v2.1 (Terkunci)'],
    ['Hijau KLH (Primer)', '#005952'],
    ['Hijau Hover (700)', '#00453F'],
    ['Oranye KLH (Aksen)', '#F97910'],
    ['Biru KLH (Sekunder)', '#147DEF'],
    ['Background Utama', '#F2F6F5'],
    ['Background Card', '#FFFFFF'],
    ['Teks Utama (Ink)', '#10201D'],
    ['Border & Garis', '#E1E8E6'],
    ['Font Display', 'Plus Jakarta Sans'],
    ['Font Body', 'Inter'],
    ['Font Mono', 'JetBrains Mono']
  ];

  const SCREENSHOTS = [
    { id: 'dasbor', num: '01', title: 'Dasbor', file: 'screenshots/01-dasbor.png' },
    { id: 'perusahaan', num: '02', title: 'Perusahaan', file: 'screenshots/02-perusahaan.png' },
    { id: 'kendaraan', num: '03', title: 'Kendaraan', file: 'screenshots/03-kendaraan.png' },
    { id: 'pengangkutan', num: '04', title: 'Pengangkutan B3', file: 'screenshots/04-pengangkutan-b3.png' },
    { id: 'produksi', num: '05', title: 'Produksi B3', file: 'screenshots/05-produksi-b3.png' },
    { id: 'stok', num: '06', title: 'Stok B3', file: 'screenshots/06-stok-b3.png' },
    { id: 'konsultasi', num: '07', title: 'Konsultasi', file: 'screenshots/07-konsultasi.png' }
  ];

  const themeStudio = document.getElementById('themeStudio');
  const studioToggle = document.getElementById('studioToggle');
  const studioPanel = document.getElementById('studioPanel');
  const studioClose = document.getElementById('studioClose');
  const openScreenshotGallery = document.getElementById('openScreenshotGallery');
  const screenshotDialog = document.getElementById('screenshotDialog');
  const screenshotGrid = document.getElementById('screenshotGrid');

  if (new URLSearchParams(window.location.search).get('capture') === '1') {
    themeStudio.classList.add('hidden');
  }

  studioToggle.addEventListener('click', () => {
    const open = studioPanel.classList.toggle('hidden') === false;
    studioToggle.setAttribute('aria-expanded', String(open));
  });

  studioClose.addEventListener('click', () => {
    studioPanel.classList.add('hidden');
    studioToggle.setAttribute('aria-expanded', 'false');
  });

  document.getElementById('copyHexBtn').addEventListener('click', async () => {
    const lines = ['PILAR Design Tokens (Design System KLH/BPLH v2.1 — Terkunci)'];
    LOCKED_TOKENS.forEach(([label, val]) => {
      lines.push(`${label.padEnd(20, ' ')}: ${val}`);
    });
    const summary = lines.join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast('Token warna & font KLH/BPLH v2.1 berhasil disalin!');
    } catch {
      showToast('Token siap disalin dari panel Palet Terkunci');
    }
  });

  document.getElementById('screenshotModeBtn').addEventListener('click', () => {
    studioPanel.classList.add('hidden');
    themeStudio.classList.add('hidden');
    showToast('Mode Bersih aktif — tekan Esc untuk menampilkan tombol lagi');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !screenshotDialog.open && themeStudio.classList.contains('hidden')) {
      themeStudio.classList.remove('hidden');
      showToast('Tombol Galeri & Palet ditampilkan kembali');
    }
  });

  // Render Screenshot Gallery Cards
  if (screenshotGrid) {
    screenshotGrid.innerHTML = SCREENSHOTS.map(
      (shot) => `
      <article class="shot-card">
        <a class="shot-thumb-link" href="${shot.file}" target="_blank" rel="noopener" title="Buka gambar penuh ${shot.title}">
          <span class="shot-index">${shot.num}</span>
          <img src="${shot.file}" alt="Screenshot halaman ${shot.title} — PILAR KLH Rapi" loading="lazy" />
        </a>
        <div class="shot-meta">
          <div>
            <div class="shot-title">${shot.title}</div>
            <div class="shot-file">${shot.file.replace('screenshots/', '')}</div>
          </div>
          <div class="shot-actions">
            <a class="btn btn-primary btn-sm" href="${shot.file}" download="${shot.file.replace('screenshots/', '')}">Download PNG</a>
            <a class="btn btn-outline btn-sm" href="${shot.file}" target="_blank" rel="noopener">Lihat Penuh</a>
            <button type="button" class="btn btn-outline btn-sm" data-jump-page="${shot.id}">Buka</button>
          </div>
        </div>
      </article>`
    ).join('');

    screenshotGrid.addEventListener('click', (e) => {
      const jumpBtn = e.target.closest('[data-jump-page]');
      if (!jumpBtn) return;
      navigateTo(jumpBtn.dataset.jumpPage);
      screenshotDialog.close();
    });
  }

  openScreenshotGallery.addEventListener('click', () => {
    studioPanel.classList.add('hidden');
    studioToggle.setAttribute('aria-expanded', 'false');
    screenshotDialog.showModal();
  });

  // Fallback for browsers without native <dialog closedby="any"> support
  if (!('closedBy' in HTMLDialogElement.prototype) && screenshotDialog) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    screenshotDialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e, screenshotDialog);
    });
    screenshotDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e, screenshotDialog)) {
        screenshotDialog.close();
      }
    });
  }

  // Initial route from hash
  const initialHash = window.location.hash.replace('#', '');
  navigateTo(initialHash || 'dasbor', false);
})();
