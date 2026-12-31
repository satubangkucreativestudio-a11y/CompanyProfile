const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
const bar = document.querySelector('.bar');
const up = document.querySelector('.up');
document.getElementById('y').textContent = new Date().getFullYear();

const filters = [...document.querySelectorAll('.portfolio-filter')];
const projects = [...document.querySelectorAll('.portfolio-project')];
const grid = document.querySelector('.portfolio-grid');
const emptyState = document.getElementById('portfolio-empty');
const emptyText = document.getElementById('portfolio-empty-text');
const resetBtn = document.getElementById('portfolio-reset');
const resultCount = document.getElementById('portfolio-result-count');
const desktopNotice = document.getElementById('desktop-notice');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Clean, instant lightbox dialog with caption + prev/next gallery navigation
const imagePreview = document.createElement('dialog');
imagePreview.className = 'portfolio-image-preview';
imagePreview.setAttribute('aria-label', 'Pratinjau gambar penuh');
imagePreview.innerHTML = `
  <button class="portfolio-image-preview-close" type="button" aria-label="Tutup preview">×</button>
  <div class="portfolio-preview-stage">
    <button class="portfolio-preview-nav portfolio-preview-prev" type="button" aria-label="Gambar sebelumnya" hidden>‹</button>
    <img alt="">
    <button class="portfolio-preview-nav portfolio-preview-next" type="button" aria-label="Gambar berikutnya" hidden>›</button>
  </div>
  <div class="portfolio-preview-meta">
    <div class="portfolio-preview-text">
      <strong class="portfolio-preview-title"></strong>
      <span class="portfolio-preview-caption"></span>
    </div>
    <span class="portfolio-preview-count" hidden></span>
  </div>
`;
document.body.append(imagePreview);

const previewImage = imagePreview.querySelector('img');
const previewTitle = imagePreview.querySelector('.portfolio-preview-title');
const previewCaption = imagePreview.querySelector('.portfolio-preview-caption');
const previewCount = imagePreview.querySelector('.portfolio-preview-count');
const previewPrev = imagePreview.querySelector('.portfolio-preview-prev');
const previewNext = imagePreview.querySelector('.portfolio-preview-next');

let previewList = [];
let previewIndex = 0;
let previewProjectTitle = '';

const renderPreview = () => {
  const item = previewList[previewIndex];
  if (!item) return;
  previewImage.src = item.currentSrc || item.src;
  previewImage.alt = item.alt || previewProjectTitle;
  previewTitle.textContent = previewProjectTitle || 'Pratinjau Karya';
  previewCaption.textContent = item.alt || '';
  const hasMultiple = previewList.length > 1;
  previewPrev.hidden = !hasMultiple;
  previewNext.hidden = !hasMultiple;
  previewCount.hidden = !hasMultiple;
  if (hasMultiple) previewCount.textContent = `${previewIndex + 1} / ${previewList.length}`;
};

const openImagePreview = (images, startIndex = 0, title = '') => {
  previewList = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);
  if (!previewList.length) return;
  previewIndex = Math.max(0, Math.min(startIndex, previewList.length - 1));
  previewProjectTitle = title;
  renderPreview();
  if (!imagePreview.open) imagePreview.showModal();
};

const closeImagePreview = () => {
  if (imagePreview.open) imagePreview.close();
};

const stepPreview = delta => {
  if (previewList.length < 2) return;
  previewIndex = (previewIndex + delta + previewList.length) % previewList.length;
  renderPreview();
};

previewPrev.addEventListener('click', event => {
  event.stopPropagation();
  stepPreview(-1);
});

const storePreviewDialog = document.createElement('dialog');
storePreviewDialog.className = 'store-preview-dialog';
storePreviewDialog.setAttribute('aria-label', 'Pratinjau penuh aplikasi pesan-antar Masakan Padang');
storePreviewDialog.innerHTML = `
  <button class="store-preview-close" type="button" aria-label="Tutup pratinjau penuh">×</button>
  <div class="store-preview-phone">
    <div class="store-preview-speaker" aria-hidden="true"></div>
    <div class="store-preview-laptop-camera" aria-hidden="true"></div>
    <div class="store-preview-laptop-base" aria-hidden="true"></div>
    <div class="store-preview-screen">
      <img alt="">
    </div>
  </div>
  <div class="store-preview-controls">
    <button class="store-preview-prev" type="button" aria-label="Pratinjau sebelumnya">‹</button>
    <span class="store-preview-count" aria-live="polite"></span>
    <button class="store-preview-next" type="button" aria-label="Pratinjau berikutnya">›</button>
  </div>
`;
document.body.append(storePreviewDialog);

const storePreviewImage = storePreviewDialog.querySelector('img');
const storePreviewCount = storePreviewDialog.querySelector('.store-preview-count');
const storePreviewPrev = storePreviewDialog.querySelector('.store-preview-prev');
const storePreviewNext = storePreviewDialog.querySelector('.store-preview-next');
const storePreviewFrame = storePreviewDialog.querySelector('.store-preview-phone');
let storePreviewList = [];
let storePreviewIndex = 0;
let storePreviewTimer = 0;

const renderStorePreview = (direction = 1) => {
  const item = storePreviewList[storePreviewIndex];
  if (!item) return;
  storePreviewImage.classList.remove('is-entering-left', 'is-entering-right');
  void storePreviewImage.offsetWidth;
  storePreviewImage.src = item.currentSrc || item.src;
  storePreviewImage.alt = item.alt || 'Pratinjau aplikasi pesan-antar Masakan Padang';
  storePreviewImage.classList.add(direction > 0 ? 'is-entering-right' : 'is-entering-left');
  storePreviewCount.textContent = `${storePreviewIndex + 1} / ${storePreviewList.length}`;
};

const stopStorePreview = () => {
  window.clearInterval(storePreviewTimer);
  storePreviewTimer = 0;
};

const startStorePreview = () => {
  stopStorePreview();
  if (!storePreviewDialog.open || storePreviewList.length < 2 || calm) return;
  storePreviewTimer = window.setInterval(() => {
    storePreviewIndex = (storePreviewIndex + 1) % storePreviewList.length;
    renderStorePreview(1);
  }, 4200);
};

const stepStorePreview = delta => {
  if (storePreviewList.length < 2) return;
  storePreviewIndex = (storePreviewIndex + delta + storePreviewList.length) % storePreviewList.length;
  renderStorePreview(delta);
  startStorePreview();
};

const openStorePreview = (images, startIndex = 0, frameType = 'phone', fit = 'contain') => {
  storePreviewList = Array.isArray(images) ? images.filter(Boolean) : [images].filter(Boolean);
  if (!storePreviewList.length) return;
  storePreviewIndex = Math.max(0, Math.min(startIndex, storePreviewList.length - 1));
  storePreviewDialog.dataset.frame = frameType;
  storePreviewDialog.dataset.fit = fit;
  storePreviewFrame.classList.toggle('is-laptop', frameType === 'laptop');
  renderStorePreview(1);
  if (!storePreviewDialog.open) storePreviewDialog.showModal();
  startStorePreview();
};

const closeStorePreview = () => {
  stopStorePreview();
  if (storePreviewDialog.open) storePreviewDialog.close();
};

storePreviewPrev.addEventListener('click', () => stepStorePreview(-1));
storePreviewNext.addEventListener('click', () => stepStorePreview(1));
storePreviewDialog.querySelector('.store-preview-close').addEventListener('click', closeStorePreview);
storePreviewDialog.addEventListener('close', stopStorePreview);
storePreviewDialog.addEventListener('click', event => {
  if (event.target === storePreviewDialog) closeStorePreview();
});
storePreviewDialog.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeStorePreview();
  } else if (event.key === 'ArrowRight') {
    stepStorePreview(1);
  } else if (event.key === 'ArrowLeft') {
    stepStorePreview(-1);
  }
});
previewNext.addEventListener('click', event => {
  event.stopPropagation();
  stepPreview(1);
});

imagePreview.addEventListener('close', () => {
  previewImage.removeAttribute('src');
});

document.querySelectorAll('.social-preview-trigger').forEach(button => {
  const image = button.querySelector('img');
  const title = button.closest('.portfolio-project')?.querySelector('h2')?.textContent.trim() || '';
  button.addEventListener('click', event => {
    event.stopPropagation();
    const visual = button.closest('.portfolio-project-visual');
    if (visual?.classList.contains('social-media-visual')) {
      openStorePreview([image], 0, 'phone', 'contain');
    } else {
      openImagePreview([image], 0, title);
    }
  });
});

// Clean card badges (featured only), subtle zoom hint, and reliable lightbox trigger
projects.forEach(project => {
  const visual = project.querySelector('.portfolio-project-visual');
  if (!visual) return;

  if (project.classList.contains('is-featured')) {
    const stageBadge = document.createElement('span');
    stageBadge.className = 'portfolio-stage-badge';
    stageBadge.setAttribute('aria-hidden', 'true');
    stageBadge.textContent = 'Unggulan';
    visual.append(stageBadge);
  }

  if (visual.classList.contains('portfolio-video')) return;

  const zoomHint = document.createElement('span');
  zoomHint.className = 'portfolio-zoom-hint';
  zoomHint.setAttribute('aria-hidden', 'true');
  zoomHint.textContent = 'Perbesar ⤢';
  visual.append(zoomHint);

  if (visual.classList.contains('social-media-visual')) return;
  if (!visual.querySelector('img')) return;

  const directImages = visual.querySelectorAll(':scope > img');
  if (directImages.length === 1) {
    visual.classList.add('portfolio-image-backdrop');
    visual.style.setProperty('--visual-image', `url("${directImages[0].src}")`);
  }

  const projectTitle = project.querySelector('h2')?.textContent.trim() || '';
  const imageButton = document.createElement('button');
  imageButton.type = 'button';
  imageButton.className = 'portfolio-image-open-trigger';
  imageButton.setAttribute('aria-label', `Buka gambar proyek: ${projectTitle || 'gambar proyek'}`);
  imageButton.addEventListener('click', () => {
    const galleryImages = [...visual.querySelectorAll('img')].filter(img => !img.closest('.website-phone'));
    const activeImage = visual.querySelector('.photo-slide.is-active img') || galleryImages[0];
    const startIdx = Math.max(0, galleryImages.indexOf(activeImage));
    if (visual.classList.contains('store-preview-gallery')) {
      openStorePreview(galleryImages, startIdx, 'phone', 'cover');
    } else if (visual.classList.contains('website-showcase')) {
      openStorePreview(galleryImages, startIdx, 'laptop', 'contain');
    } else if (visual.classList.contains('iot-phone-showcase') ||
      visual.classList.contains('social-phone-showcase')) {
      openStorePreview(galleryImages, startIdx, 'phone', 'contain');
    } else {
      openImagePreview(galleryImages, startIdx, projectTitle);
    }
  });
  visual.append(imageButton);
});

imagePreview.querySelector('.portfolio-image-preview-close').addEventListener('click', closeImagePreview);
imagePreview.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeImagePreview();
  } else if (event.key === 'ArrowRight') {
    stepPreview(1);
  } else if (event.key === 'ArrowLeft') {
    stepPreview(-1);
  }
});
imagePreview.addEventListener('click', event => {
  if (event.target === imagePreview || event.target.classList.contains('portfolio-preview-stage')) {
    closeImagePreview();
  }
});

// Lazy YouTube embed
document.querySelectorAll('.video-play').forEach(button => {
  button.addEventListener('click', () => {
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${button.dataset.videoId}?autoplay=1`;
    player.title = button.dataset.videoTitle;
    player.loading = 'eager';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.allowFullscreen = true;
    if (button.closest('.portfolio-video-short')) player.classList.add('short-player');
    button.closest('.portfolio-video').replaceChildren(player);
  });
});

// Filter counts & smooth filtering
const isEn = () => document.documentElement.lang === 'en';
const updateResultCount = (visible, label, isAll) => {
  if (!resultCount) return;
  if (isEn()) {
    if (isAll) {
      resultCount.innerHTML = `Showing all <strong>${visible} projects</strong> · Click any image for full preview`;
    } else if (visible > 0) {
      resultCount.innerHTML = `Showing <strong>${visible} projects</strong> in <strong>${label}</strong>`;
    } else {
      resultCount.innerHTML = `No projects yet in <strong>${label}</strong>`;
    }
    return;
  }
  if (isAll) {
    resultCount.innerHTML = `Menampilkan semua <strong>${visible} karya</strong> · Klik gambar untuk pratinjau penuh`;
  } else if (visible > 0) {
    resultCount.innerHTML = `Menampilkan <strong>${visible} karya</strong> di kategori <strong>${label}</strong>`;
  } else {
    resultCount.innerHTML = `Belum ada karya di kategori <strong>${label}</strong>`;
  }
};

filters.forEach(filter => {
  const label = filter.textContent.trim();
  const count = filter.dataset.filter === 'all'
    ? projects.length
    : projects.filter(project => project.dataset.category.split(/\s+/).includes(filter.dataset.filter)).length;
  const badge = document.createElement('span');
  badge.className = 'filter-count';
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = count;
  filter.append(badge);
  filter.dataset.label = label;
  filter.classList.toggle('is-empty', count === 0);
  filter.setAttribute('aria-label', `${label}, ${count} proyek`);
});

const applyFilter = filter => {
  const category = filter.dataset.filter;
  grid.dataset.filter = category;
  let visible = 0;
  projects.forEach(project => {
    const matches = category === 'all' || project.dataset.category.split(/\s+/).includes(category);
    project.hidden = !matches;
    project.classList.remove('is-entering', 'rv', 'in');
    project.style.transitionDelay = '';
    if (matches) {
      if (!calm) {
        void project.offsetWidth;
        project.style.setProperty('--card-order', Math.min(visible, 6));
        project.classList.add('is-entering');
      }
      visible++;
    }
  });
  filters.forEach(button => button.setAttribute('aria-pressed', button === filter));
  emptyState.hidden = visible > 0;
  if (!visible && emptyText) {
    emptyText.textContent = isEn()
      ? `No ${filter.dataset.label} projects yet in the gallery. Send project documentation to add it.`
      : `Belum ada karya ${filter.dataset.label} di galeri. Kirimkan dokumentasi proyek untuk ditambahkan.`;
  }
  updateResultCount(visible, filter.dataset.label, category === 'all');
};

addEventListener('sb-lang-change', () => {
  const activeFilter = filters.find(btn => btn.getAttribute('aria-pressed') === 'true') || filters[0];
  if (!activeFilter) return;
  const visible = projects.filter(p => !p.hidden).length;
  updateResultCount(visible, activeFilter.dataset.label, activeFilter.dataset.filter === 'all');
  if (!visible && emptyText) {
    emptyText.textContent = isEn()
      ? `No ${activeFilter.dataset.label} projects yet in the gallery. Send project documentation to add it.`
      : `Belum ada karya ${activeFilter.dataset.label} di galeri. Kirimkan dokumentasi proyek untuk ditambahkan.`;
  }
});

filters.forEach(filter => filter.addEventListener('click', () => applyFilter(filter)));
resetBtn?.addEventListener('click', () => {
  const allBtn = filters.find(btn => btn.dataset.filter === 'all');
  if (allBtn) applyFilter(allBtn);
});

// Support deep-link category filtering from homepage promo links (e.g. portfolio.html?kategori=sistem)
const initialCategory = new URLSearchParams(location.search).get('kategori');
const initialFilter = initialCategory && filters.find(btn => btn.dataset.filter === initialCategory);
if (initialFilter) {
  applyFilter(initialFilter);
} else {
  updateResultCount(projects.length, 'Semua karya', true);
}

projects.forEach(project => project.addEventListener('animationend', e => {
  if (e.animationName === 'portfolio-fade-in') project.classList.remove('is-entering');
}));

// Subtle spotlight glow follows pointer on portfolio cards
projects.forEach(card => card.addEventListener('pointermove', e => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', e.clientX - r.left + 'px');
  card.style.setProperty('--my', e.clientY - r.top + 'px');
}));

// Scroll progress bar & back-to-top button
const onScroll = () => {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const progress = Math.min(1, Math.max(0, scrollY / max));
  if (bar) bar.style.transform = `scaleX(${progress})`;
  if (up) {
    up.classList.toggle('show', scrollY > 420);
    up.style.setProperty('--p', progress);
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

desktopNotice?.querySelector('.desktop-notice-close')?.addEventListener('click', () => {
  desktopNotice.hidden = true;
});

const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
};

menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('pointerdown', e => {
  if (!nav.contains(e.target)) setMenu(false);
});
