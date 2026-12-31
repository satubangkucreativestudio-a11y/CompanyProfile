document.querySelectorAll('.portfolio-project-gallery, .portfolio-project-dual').forEach(gallery => {
  const images = [...gallery.querySelectorAll(':scope > img')];
  if (images.length < 2) return;
  const imageButton = gallery.querySelector('.portfolio-image-open-trigger');

  const visual = gallery.closest('.portfolio-project-visual');
  const projectTitle = gallery.closest('.portfolio-project')?.querySelector('h2')?.textContent.trim()
    || gallery.closest('section')?.querySelector('h2')?.textContent.trim();
  gallery.classList.add('photo-slideshow');
  gallery.setAttribute('role', 'region');
  gallery.setAttribute('aria-roledescription', 'carousel');
  gallery.setAttribute('aria-label', projectTitle ? `Galeri foto: ${projectTitle}` : 'Galeri foto proyek');

  const track = document.createElement('div');
  track.className = 'photo-slideshow-track';
  const slides = images.map((image, index) => {
    const slide = document.createElement('div');
    slide.className = 'photo-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} dari ${images.length}`);
    slide.setAttribute('aria-hidden', 'true');
    slide.style.setProperty('--slide-image', `url("${image.src}")`);
    image.loading = 'lazy';
    slide.append(image);
    track.append(slide);
    return slide;
  });
  gallery.replaceChildren(track);
  if (imageButton) gallery.append(imageButton);

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const phoneImage = gallery.closest('.website-showcase')?.querySelector('.website-phone img');
  let activeIndex = 0;
  let timer = 0;
  let inView = false;
  let paused = false;

  // Dock compact prev / counter / next bar cleanly on the visual stage (outside phone/laptop bezels)
  const mountTarget = visual || gallery;
  mountTarget.classList.add('has-slideshow');

  const bar = document.createElement('div');
  bar.className = 'stage-slideshow-bar';

  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'slideshow-btn slideshow-prev';
  prevBtn.setAttribute('aria-label', 'Foto sebelumnya');
  prevBtn.textContent = '‹';

  const counter = document.createElement('span');
  counter.className = 'slideshow-counter';
  counter.setAttribute('aria-hidden', 'true');

  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'slideshow-btn slideshow-next';
  nextBtn.setAttribute('aria-label', 'Foto berikutnya');
  nextBtn.textContent = '›';

  bar.append(prevBtn, counter, nextBtn);
  mountTarget.append(bar);

  const render = () => {
    slides.forEach((slide, index) => {
      const active = index === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    counter.textContent = `${activeIndex + 1} / ${images.length}`;
    const activeImage = slides[activeIndex].querySelector('img');
    if (phoneImage && activeImage) phoneImage.src = activeImage.currentSrc || activeImage.src;
  };
  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };
  const start = () => {
    stop();
    if (!inView || paused || document.hidden || reducedMotion.matches) return;
    timer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % slides.length;
      render();
    }, 4200);
  };
  const goTo = index => {
    activeIndex = (index + slides.length) % slides.length;
    render();
    start();
  };

  prevBtn.addEventListener('click', event => {
    event.stopPropagation();
    goTo(activeIndex - 1);
  });
  nextBtn.addEventListener('click', event => {
    event.stopPropagation();
    goTo(activeIndex + 1);
  });

  const hoverTarget = gallery.closest('.portfolio-project') || gallery;
  hoverTarget.addEventListener('pointerenter', () => { paused = true; stop(); });
  hoverTarget.addEventListener('pointerleave', () => { paused = false; start(); });
  hoverTarget.addEventListener('focusin', () => { paused = true; stop(); });
  hoverTarget.addEventListener('focusout', event => {
    if (!hoverTarget.contains(event.relatedTarget)) {
      paused = false;
      start();
    }
  });

  reducedMotion.addEventListener('change', start);
  document.addEventListener('visibilitychange', start);

  render();
  const observer = new IntersectionObserver(entries => {
    inView = entries.some(entry => entry.isIntersecting);
    start();
  });
  observer.observe(gallery);
});
