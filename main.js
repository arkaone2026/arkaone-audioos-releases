// Feature-detect native Popover API and load polyfill only when missing
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

(() => {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('themeToggleBtn');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getRenderedScheme() {
    const val = meta?.getAttribute('content') || 'light dark';
    if (val === 'dark' || val === 'light') return val;
    return systemDark.matches ? 'dark' : 'light';
  }

  function applyStoredScheme(value) {
    if (!meta) return;
    meta.setAttribute('content', value || 'light dark');
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = getRenderedScheme();
      const target = current === 'dark' ? 'light' : 'dark';
      const systemVal = systemDark.matches ? 'dark' : 'light';
      try {
        if (target === systemVal) {
          localStorage.removeItem('color-scheme');
          applyStoredScheme('light dark');
        } else {
          localStorage.setItem('color-scheme', target);
          applyStoredScheme(target);
        }
      } catch {
        applyStoredScheme(target);
      }
    });
  }

  window.addEventListener('storage', (ev) => {
    if (ev.key === 'color-scheme') {
      applyStoredScheme(ev.newValue);
    }
  });

  // Responsive navigation bar measurement (wide inline vs. collapsed popover)
  const header = document.querySelector('.site-header');
  const headerInner = document.querySelector('.header-inner');
  const siteMenu = document.getElementById('site-menu');
  let lastCollapsedWidth = 0;

  function syncNavLayout() {
    if (!header || !headerInner || !siteMenu) return;
    const isCurrentlyWide = header.classList.contains('is-wide');
    const currentWidth = header.clientWidth;

    if (!isCurrentlyWide && currentWidth <= lastCollapsedWidth) {
      return;
    }

    const wasOpen = !isCurrentlyWide && siteMenu.matches(':popover-open');
    header.classList.add('is-measuring', 'is-wide');
    siteMenu.removeAttribute('popover');
    const fits = headerInner.scrollWidth <= headerInner.clientWidth;

    if (!fits) {
      header.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof siteMenu.showPopover === 'function') {
        try { siteMenu.showPopover(); } catch {}
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  if (header && siteMenu && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => syncNavLayout());
    ro.observe(header);
    ro.observe(siteMenu);
    syncNavLayout();
  }

  // Close mobile popover when clicking an anchor link
  if (siteMenu) {
    siteMenu.addEventListener('click', (ev) => {
      const link = ev.target.closest('a[href^="#"]');
      if (link && !header?.classList.contains('is-wide') && typeof siteMenu.hidePopover === 'function') {
        try { siteMenu.hidePopover(); } catch {}
      }
    });
  }

  // Board architecture filter
  const filterBtns = document.querySelectorAll('.filter-btn:not(.gallery-filter-btn)');
  const boardCards = document.querySelectorAll('.board-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const arch = btn.dataset.arch || 'all';
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      boardCards.forEach((card) => {
        card.hidden = arch !== 'all' && card.dataset.arch !== arch;
      });
    });
  });

  // Gallery stage filter & native <dialog> lightbox
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');
  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stage = btn.dataset.stage || 'all';
      galleryFilterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      galleryCards.forEach((card) => {
        card.hidden = stage !== 'all' && card.dataset.stage !== stage;
      });
    });
  });

  const lightbox = document.getElementById('galleryLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('.gallery-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lightboxImg.src = btn.dataset.full || '';
        lightboxImg.alt = btn.dataset.caption || '';
        lightboxCaption.textContent = btn.dataset.caption || 'Screenshot Preview';
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
      });
    });
    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener('click', () => lightbox.close());
    }
    lightbox.addEventListener('click', (ev) => {
      if (ev.target === lightbox) lightbox.close();
    });
  }

  // Scrollspy active section indicator
  const navLinks = Array.from(document.querySelectorAll('.site-menu .nav-link'));
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  if (sections.length && typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach((l) => {
              if (l.getAttribute('href') === id) {
                l.setAttribute('aria-current', 'true');
              } else {
                l.removeAttribute('aria-current');
              }
            });
          }
        }
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((sec) => io.observe(sec));
  }
  // Embedded GitHub Release Downloader
  // Set DOWNLOAD_PROXY_BASE (e.g., 'https://dl.arkaone.net') to route private-repo downloads through your own proxy/Worker.
  const RELEASE_REPO = 'arkaone2026/arkaone-audioos-releases';
  const DOWNLOAD_PROXY_BASE = '';
  const releaseVersionText = document.getElementById('releaseVersionText');
  const boardSelect = document.getElementById('boardSelect');
  const downloadImageBtn = document.getElementById('downloadImageBtn');
  const releaseAssetInfo = document.getElementById('releaseAssetInfo');
  let releaseAssets = [];
  let releaseTag = '';

  function updateDownloadButton() {
    if (!boardSelect || !downloadImageBtn || !releaseAssetInfo) return;
    const board = boardSelect.value;
    if (DOWNLOAD_PROXY_BASE) {
      downloadImageBtn.href = `${DOWNLOAD_PROXY_BASE}/download/${encodeURIComponent(board)}`;
      const match = releaseAssets.find((a) => a.board === board);
      if (match) {
        downloadImageBtn.textContent = `Download ${board} (.img.xz)`;
        const mb = (match.size / (1024 * 1024)).toFixed(1);
        releaseAssetInfo.textContent = `${match.name} (${mb} MB) — ${releaseTag}`;
      } else {
        downloadImageBtn.textContent = `Download ${board} Image`;
        releaseAssetInfo.textContent = releaseTag
          ? `Ready to download ${board} (${releaseTag}).`
          : `Routed via ${DOWNLOAD_PROXY_BASE} for ${board}.`;
      }
      return;
    }
    const match = releaseAssets.find(
      (a) => a.name && a.name.includes(board) && a.name.endsWith('.img.xz')
    );
    if (match) {
      downloadImageBtn.href = match.browser_download_url;
      downloadImageBtn.textContent = `Download ${board} (.img.xz)`;
      const mb = (match.size / (1024 * 1024)).toFixed(1);
      releaseAssetInfo.textContent = `${match.name} (${mb} MB) — ${releaseTag}`;
    } else {
      downloadImageBtn.href = `https://github.com/${RELEASE_REPO}/releases/latest`;
      downloadImageBtn.textContent = 'Open GitHub Releases ↗';
      releaseAssetInfo.textContent = releaseTag
        ? `Select ${board} on GitHub Releases (${releaseTag}).`
        : 'Select your board to download the latest compressed .img.xz image.';
    }
  }

  if (boardSelect && downloadImageBtn) {
    boardSelect.addEventListener('change', updateDownloadButton);
    if (!DOWNLOAD_PROXY_BASE) {
      fetch(`https://api.github.com/repos/${RELEASE_REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status))))
        .then((data) => {
          releaseTag = data.tag_name || '';
          releaseAssets = Array.isArray(data.assets) ? data.assets : [];
          if (releaseVersionText) {
            releaseVersionText.textContent = releaseTag
              ? `Latest Release: ${releaseTag}`
              : 'Latest Release on GitHub';
          }
          updateDownloadButton();
        })
        .catch(() => {
          if (releaseVersionText) {
            releaseVersionText.textContent = 'Latest Release available on GitHub Releases';
          }
          updateDownloadButton();
        });
    } else {
      fetch(`${DOWNLOAD_PROXY_BASE}/latest`)
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status))))
        .then((data) => {
          releaseTag = data.tag || '';
          releaseAssets = Array.isArray(data.boards) ? data.boards : [];
          if (releaseVersionText) {
            releaseVersionText.textContent = releaseTag
              ? `Latest Release: ${releaseTag}`
              : 'Managed Download Gateway';
          }
          updateDownloadButton();
        })
        .catch(() => {
          if (releaseVersionText) releaseVersionText.textContent = 'Managed Download Gateway';
          updateDownloadButton();
        });
    }
  }
})();
