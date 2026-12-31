(() => {
  const THEME_KEY = 'sb-theme';
  const LANG_KEY = 'sb-lang';
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-switch');
  const langBtns = [...document.querySelectorAll('.lang-btn')];

  const getLang = () => (root.lang === 'en' ? 'en' : 'id');
  const getTheme = () => (root.dataset.theme === 'dark' ? 'dark' : 'light');

  // Snapshot original Indonesian text so switching back is 100% lossless
  const originals = new WeakMap();
  const setText = (el, text, lang) => {
    if (!el || text == null) return;
    if (!originals.has(el)) originals.set(el, el.textContent);
    el.textContent = lang === 'en' ? text : originals.get(el);
  };
  const setHTML = (el, html, lang) => {
    if (!el || html == null) return;
    if (!originals.has(el)) originals.set(el, el.innerHTML);
    el.innerHTML = lang === 'en' ? html : originals.get(el);
  };
  const setAttr = (el, attr, val, lang) => {
    if (!el || val == null) return;
    const key = `__orig_${attr}`;
    if (!(key in el)) el[key] = el.getAttribute(attr);
    el.setAttribute(attr, lang === 'en' ? val : el[key]);
  };

  // Shared UI labels (Navbar, Notice, Footer)
  const navMap = {
    Layanan: 'Services',
    Tentang: 'About',
    Portofolio: 'Portfolio',
    'Alur kerja': 'Process',
    Tim: 'Team'
  };

  // Homepage (index.html) English translations
  const homeProjects = {
    heroH1: 'Every creative need, on one bench.',
    heroP: 'Satu Bangku handles websites, photography, video, design, branding, and ads. Tell us your story once, and everything stays consistent across every medium.',
    heroBtn1: 'Pick services',
    heroBtn2: 'Consult first',
    sitters: ['Website', 'Photography', 'Videography', 'Graphic Design', 'Brand & Ads'],
    layananH2: '48 services, one cohesive team.',
    layananP: 'Tap the services you need. Your selections are added automatically to the form below.',
    cards: {
      website: { h3: 'Website', p: 'From company profiles to systems connected directly to field hardware.' },
      foto: { h3: 'Photography', p: 'Personal moments, official events, and product shoots.' },
      video: { h3: 'Videography', p: 'Filming, live streaming, and big-screen visuals.' },
      desain: { h3: 'Graphic Design', p: 'Everything printed, displayed, packaged, and shared.' },
      branding: { h3: 'Branding', p: 'A recognizable identity kept consistent across social media.' },
      iklan: { h3: 'Advertising', p: 'From concept and headlines to media placement plans.' }
    },
    chips: {
      'Website: Custom website: company profile & brand identity': 'Custom website: company profile & brand identity',
      'Website: Website sekolah': 'School website',
      'Website: Sistem stok, penjualan & rekap terintegrasi': 'Integrated stock, sales & reporting system',
      'Website: Internet of Things (software & hardware)': 'Internet of Things (software & hardware)',
      'Website: UI design': 'UI design',
      'Fotografi: Wedding': 'Wedding',
      'Fotografi: Wisuda': 'Graduation',
      'Fotografi: Engagement': 'Engagement',
      'Fotografi: Gender reveal': 'Gender reveal',
      'Fotografi: Corporate': 'Corporate',
      'Fotografi: Yearbook': 'Yearbook',
      'Fotografi: Produk': 'Product',
      'Fotografi: Sport': 'Sports',
      'Videografi: Profil sekolah': 'School profile',
      'Videografi: Company profile': 'Company profile',
      'Videografi: Dokumentasi acara': 'Event coverage',
      'Videografi: UMKM': 'SME / UMKM',
      'Videografi: WCC': 'WCC',
      'Videografi: Backdrop videotron': 'Videotron backdrop',
      'Videografi: Live streaming': 'Live streaming',
      'Videografi: Video produk': 'Product video',
      'Videografi: Drone': 'Drone',
      'Desain Grafis: Banner UMKM': 'SME banner',
      'Desain Grafis: E-commerce': 'E-commerce',
      'Desain Grafis: Poster': 'Poster',
      'Desain Grafis: Brosur': 'Brochure',
      'Desain Grafis: Desain wedding': 'Wedding design',
      'Desain Grafis: Packaging': 'Packaging',
      'Desain Grafis: Flyer': 'Flyer',
      'Desain Grafis: Backdrop acara': 'Event backdrop',
      'Desain Grafis: ID card, lanyard & kartu nama': 'ID card, lanyard & business card',
      'Desain Grafis: Kupon': 'Coupon',
      'Desain Grafis: Kalender': 'Calendar',
      'Desain Grafis: Stempel': 'Stamp',
      'Desain Grafis: Katalog': 'Catalog',
      'Desain Grafis: Infografis': 'Infographic',
      'Branding: Visual identity & desain logo': 'Visual identity & logo design',
      'Branding: Social media management: feed, reels, story & sorotan': 'Social media management: feed, reels, stories & highlights',
      'Periklanan: Digital advertising': 'Digital advertising',
      'Periklanan: Social media advertising': 'Social media advertising',
      'Periklanan: Advertising campaign': 'Advertising campaign',
      'Periklanan: Commercial advertising': 'Commercial advertising',
      'Periklanan: Outdoor advertising': 'Outdoor advertising',
      'Periklanan: Billboard & baliho': 'Billboard & signage',
      'Periklanan: Promotional campaign': 'Promotional campaign',
      'Periklanan: Copywriting & headline iklan': 'Ad copywriting & headlines',
      'Periklanan: Media planning': 'Media planning',
      'Periklanan: Advertising creative production': 'Advertising creative production'
    },
    promoKicker: 'OUR WORK',
    promoH2: 'From ideas, into real work.',
    promoP: 'Websites, IoT & ERP systems, social media content, video, and graphic design — all built to one consistent standard.',
    promoTags: ['ERP', 'IoT', 'Website', 'Social Media', 'Graphic Design', 'Video'],
    promoShots: ['Website', 'Business System'],
    promoBtn: 'View portfolio <span aria-hidden="true">↗</span>',
    aboutKicker: 'THE SATU BANGKU STORY',
    aboutOriginLabel: 'Where it started',
    aboutOriginH3: 'Vocational high school classmates.',
    aboutOriginNote: 'Sharing ideas, learning together, and building side by side.',
    aboutH2: 'Sit together first, then build.',
    aboutP1: 'Satu Bangku started when we were classmates in vocational high school (SMK). That sparked a habit of trading ideas, learning from one another, and creating together.',
    aboutP2: 'Today, we help schools, SMEs, companies, and families with cohesive websites, documentation, and promotional materials.',
    aboutLink: 'Meet our team <span aria-hidden="true">↗</span>',
    alurH2: 'From first chat to handover.',
    steps: [
      { h3: 'Chat', p: 'Tell us your needs, timeline, and budget.' },
      { h3: 'Plan', p: 'We prepare a concept and proposal for your approval.' },
      { h3: 'Build', p: 'Production moves forward while you share feedback.' },
      { h3: 'Handover', p: 'Files, footage, or systems are delivered ready to use.' }
    ],
    timH2: 'Meet our team.',
    timP: 'The three people sitting on the same bench with you. Try dragging the ID cards, then let go.',
    kontakH2: 'Have a project? Pull up a seat.',
    kontakP: 'Fill out this short form. Your message is assembled automatically and ready to send.',
    formLabels: ['Name', 'Phone / Email', 'School / Business / Organization', 'Tell us what you need'],
    placeholders: {
      nama: 'Your name',
      contact: '08xx or email@example.com',
      org: 'Optional',
      cerita: 'Example: graduation photo & video coverage in June'
    },
    waBtn: 'Send via WhatsApp',
    copyBtn: 'Copy message'
  };

  // Portfolio (portfolio.html) English translations keyed by article aria-labelledby
  const portfolioCards = {
    'project-title-erp': {
      label: 'INFORMATION SYSTEM · ERP',
      title: 'Satu Bangku Studio Workspace — Studio Management System (ERP)',
      desc: 'An all-in-one workspace to manage projects, quotations, orders, clients, invoices, and payments.',
      tags: ['Dashboard', 'Work board', 'Quotes & orders', 'Invoices & payments']
    },
    'project-title': {
      label: 'IOT · WATER METER MONITORING',
      title: 'Development of an IoT-Based Water Meter Monitoring System for PDAM',
      desc: 'Enabling real-time monitoring, data visualization, and automated reporting.',
      tags: ['IoT', 'Real-time monitoring', 'Data visualization', 'Automated reporting']
    },
    'project-title-kayu': {
      label: 'IOT · WOOD & CONVEYOR MONITORING',
      title: 'Development of an IoT-Based Real-Time Wood Length & Conveyor Monitoring System',
      desc: 'An IoT dashboard for real-time wood length measurement and conveyor tracking.',
      tags: ['IoT', 'Real-time monitoring', 'Wood length', 'Conveyor']
    },
    'project-title-counter': {
      label: 'IOT · PRODUCTION LINE MONITORING',
      title: 'Development of an IoT-Based Production Line Item Counting System',
      desc: 'Automated counting, reject detection, and real-time monitoring for production lines.',
      tags: ['IoT', 'Automated counting', 'Reject detection', 'Real-time monitoring']
    },
    'project-title-auto': {
      label: 'IOT · AUTOMATIC WATER FILLING',
      title: 'Development of an IoT-Based Automatic Water Filling Control System',
      desc: 'Real-time monitoring and smart control features for automatic water-filling operations.',
      tags: ['IoT', 'Automatic water filling', 'Smart control', 'Real-time monitoring']
    },
    'project-title-motor': {
      label: 'IOT · AC MOTOR SPEED CONTROL',
      title: 'Development of an IoT-Based AC Motor Speed Control System with Real-Time Monitoring and PID Control',
      desc: 'Real-time monitoring and PID-based control for an AC motor speed system.',
      tags: ['IoT', 'AC motor', 'Speed control', 'Real-time monitoring', 'PID control']
    },
    'project-title-invitation': {
      label: 'WEBSITE · DIGITAL INVITATION',
      title: 'Custom Wedding Invitation Website',
      desc: 'Personalized digital invitation with RSVP responses synced automatically to spreadsheets, curated photos, and custom music.',
      tags: ['Custom design', 'Online RSVP', 'Spreadsheet sync', 'Curated photos', 'Custom music']
    },
    'project-title-personal': {
      label: 'WEBSITE · PERSONAL PORTFOLIO',
      title: 'Personal Portfolio Website — Electronics & IoT Engineering',
      desc: 'A personal portfolio website highlighting engineering profile, IoT & PLC experience, and completed projects.',
      tags: ['Website', 'Personal portfolio', 'IoT', 'PLC']
    },
    'project-title-depo': {
      label: 'WEBSITE · DEPO OPERATIONS',
      title: 'Water Depot Operations & Bookkeeping Website — Tirta Fresh',
      desc: 'An operations dashboard tracking sales, expenses, cash flow, inventory, suppliers, and depot reports.',
      tags: ['Website', 'Sales tracking', 'Inventory management', 'Reports']
    },
    'project-title-phl-champions': {
      label: 'BRANDING & SOCIAL MEDIA · PHL',
      title: 'Pasuruan Hockey League — Champions & Winners Content',
      desc: 'Dedicated tournament results and champions visuals created for the @pasuruanhockeyleague Instagram account.',
      tags: ['Branding', 'Instagram', 'Social media management', 'Tournament content']
    },
    'project-title-fhi': {
      label: 'BRANDING & GRAPHIC DESIGN · FHI',
      title: 'Indoor Hockey Graphic Design — FHI Kota Pasuruan',
      desc: 'A series of match and team visuals covering match-day posters, schedules, final scores, and achievement highlights.',
      tags: ['Branding', 'Graphic design', 'Match posters', 'Schedule', 'Sports content']
    },
    'project-title-phl-results': {
      label: 'BRANDING & SOCIAL MEDIA · PHL',
      title: 'Pasuruan Hockey League — Match Results & Standings',
      desc: 'Structured match schedules, final scores, and standings managed for @pasuruanhockeyleague.',
      tags: ['Branding', 'Instagram', 'Social media management', 'Match results']
    },
    'project-title-phl-2025': {
      label: 'BRANDING & SOCIAL MEDIA · PHL 2025',
      title: 'PHL 2025 — Instagram Feed & Highlights',
      desc: 'Profile refresh, season highlights, and 2025 championship visuals for @pasuruanhockeyleague.',
      tags: ['Branding', 'Instagram', 'Social media management', 'Championship content']
    },
    'project-title-fhi-social': {
      label: 'BRANDING & SOCIAL MEDIA · FHI KOTA PASURUAN',
      title: 'FHI Kota Pasuruan — Instagram Content & Coverage',
      desc: 'A cohesive Instagram feed featuring match announcements, team portraits, results, and indoor hockey event coverage.',
      tags: ['Branding', 'Instagram', 'Match content', 'Event coverage']
    },
    'project-title-ppdb': {
      label: 'GRAPHIC DESIGN · EDUCATION',
      title: 'Student Admission Brochures — SMKS Dharma Wirawan Pasuruan',
      desc: 'A series of admission brochures and promotional flyers showcasing study programs, facilities, and registration info.',
      tags: ['Graphic design', 'Admission brochure', 'Promo materials', 'Education']
    },
    'project-title-drone': {
      label: 'VIDEO · DRONE FOOTAGE',
      title: 'Drone Footage — Haul Akbar KH Abdul Hamid Pasuruan',
      desc: 'Aerial documentation capturing Haul Akbar KH Abdul Hamid Pasuruan.',
      tags: ['Videography', 'Drone', 'Event coverage']
    },
    'project-title-stan': {
      label: 'GRAPHIC DESIGN · SCHOOL EVENT',
      title: 'Gebyar Karya Exhibition Booth Design — SMKS Dharma Wirawan',
      desc: 'A unified exhibition booth visual kit combining a main centerpiece banner, welcome banner, and two activity photo banners.',
      tags: ['Booth design', 'Event banner', 'Gebyar Karya', 'Education']
    }
  };

  const filterLabelsEn = {
    all: 'All work',
    iot: 'IoT',
    sistem: 'Systems & ERP',
    website: 'Website',
    fotografi: 'Photography',
    videografi: 'Videography',
    'media-sosial': 'Social Media',
    desain: 'Graphic Design',
    branding: 'Branding',
    iklan: 'Advertising'
  };

  const applyTheme = theme => {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    if (themeBtn) {
      const isDark = next === 'dark';
      const lang = getLang();
      themeBtn.setAttribute('aria-pressed', String(isDark));
      const label = lang === 'en'
        ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
        : (isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
      themeBtn.setAttribute('aria-label', label);
      themeBtn.title = label;
    }
  };

  const applyLang = lang => {
    const next = lang === 'en' ? 'en' : 'id';
    root.lang = next;
    try { localStorage.setItem(LANG_KEY, next); } catch {}

    langBtns.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === next));
    });

    // Update theme button tooltip/aria-label for active language
    applyTheme(getTheme());

    // Navbar links & button
    document.querySelectorAll('nav ul a').forEach(a => {
      if (!originals.has(a)) originals.set(a, a.textContent.trim());
      const orig = originals.get(a);
      a.textContent = next === 'en' ? (navMap[orig] || orig) : orig;
    });
    setText(document.querySelector('nav .btn'), 'Start project', next);

    // Desktop notice
    const isPortfolio = Boolean(document.querySelector('.portfolio-gallery'));
    setText(
      document.querySelector('#desktop-notice p'),
      isPortfolio
        ? 'For the best portfolio viewing experience, desktop is recommended.'
        : 'For the best portfolio preview experience, desktop view is recommended.',
      next
    );

    // Back-to-top aria-label
    setAttr(document.querySelector('.up'), 'aria-label', 'Back to top', next);

    if (isPortfolio) {
      document.title = next === 'en' ? 'Portfolio — Satu Bangku' : 'Portofolio — Satu Bangku';
      setText(document.querySelector('.portfolio-kicker'), 'SATU BANGKU PORTFOLIO', next);
      setHTML(document.querySelector('.portfolio-hero h1'), 'From a chat, into <span>work.</span>', next);
      setText(
        document.querySelector('.portfolio-hero-desc'),
        'Every project here started with a simple conversation. From IoT and ERP systems to websites, social media content, event coverage, and promotional design.',
        next
      );

      // Filter buttons (preserve count badge inside)
      document.querySelectorAll('.portfolio-filter').forEach(btn => {
        const badge = btn.querySelector('.filter-count');
        if (!btn.__origLabel) btn.__origLabel = btn.dataset.label || btn.childNodes[0]?.textContent?.trim() || btn.textContent.trim();
        const label = next === 'en' ? (filterLabelsEn[btn.dataset.filter] || btn.__origLabel) : btn.__origLabel;
        btn.dataset.label = label;
        if (badge) {
          btn.replaceChildren(label, badge);
          btn.setAttribute('aria-label', next === 'en' ? `${label}, ${badge.textContent} projects` : `${label}, ${badge.textContent} proyek`);
        } else {
          btn.textContent = label;
        }
      });

      // Portfolio cards
      document.querySelectorAll('.portfolio-project').forEach(card => {
        const key = card.getAttribute('aria-labelledby');
        const tr = portfolioCards[key];
        if (tr) {
          setText(card.querySelector('.portfolio-label'), tr.label, next);
          setText(card.querySelector('h2'), tr.title, next);
          setText(card.querySelector('.portfolio-copy > p'), tr.desc, next);
          card.querySelectorAll('.project-tags li').forEach((li, idx) => {
            if (tr.tags[idx]) setText(li, tr.tags[idx], next);
          });
        }
        setText(card.querySelector('.portfolio-copy .btn'), 'Discuss project', next);
        setText(card.querySelector('.video-source'), 'Watch on YouTube ↗', next);
        setText(card.querySelector('.portfolio-stage-badge'), 'Featured', next);
        setText(card.querySelector('.portfolio-zoom-hint'), 'Zoom ⤢', next);
      });

      // Empty state + reset
      setText(document.getElementById('portfolio-reset'), 'Show all work', next);

      // Closing CTA
      setText(document.querySelector('.portfolio-cta-kicker'), 'START COLLABORATING', next);
      setText(document.getElementById('portfolio-cta-title'), 'Have an idea or similar project?', next);
      setText(
        document.querySelector('.portfolio-cta p'),
        'Tell us what you need for your website, IoT system, documentation, branding, or promo materials. We sit together first, then build.',
        next
      );
      setHTML(document.querySelector('.portfolio-cta-primary'), 'Start project <span aria-hidden="true">↗</span>', next);
      setText(document.querySelector('.portfolio-cta-secondary'), 'View services', next);
      setHTML(document.querySelector('.footer-home'), '<span aria-hidden="true">←</span>Back to home', next);
    } else {
      // Homepage translations
      setText(document.querySelector('.hero h1'), homeProjects.heroH1, next);
      setText(document.querySelector('.hero > p'), homeProjects.heroP, next);
      const heroBtns = document.querySelectorAll('.hero .actions .btn');
      setText(heroBtns[0], homeProjects.heroBtn1, next);
      setText(heroBtns[1], homeProjects.heroBtn2, next);
      document.querySelectorAll('.sit b').forEach((el, i) => setText(el, homeProjects.sitters[i], next));

      setText(document.querySelector('#layanan .head h2'), homeProjects.layananH2, next);
      setText(document.querySelector('#layanan .head p'), homeProjects.layananP, next);
      Object.entries(homeProjects.cards).forEach(([id, data]) => {
        const card = document.getElementById(id);
        if (!card) return;
        setText(card.querySelector('h3'), data.h3, next);
        setText(card.querySelector('p'), data.p, next);
      });
      document.querySelectorAll('.chip').forEach(chip => {
        const key = chip.dataset.s;
        if (homeProjects.chips[key]) setText(chip, homeProjects.chips[key], next);
      });

      setText(document.querySelector('.portfolio-promo-kicker'), homeProjects.promoKicker, next);
      setText(document.querySelector('.portfolio-promo h2'), homeProjects.promoH2, next);
      setText(document.querySelector('.portfolio-promo-copy p'), homeProjects.promoP, next);
      document.querySelectorAll('.portfolio-promo-tags a').forEach((a, i) => setText(a, homeProjects.promoTags[i], next));
      document.querySelectorAll('.promo-mini-meta b').forEach((b, i) => setText(b, homeProjects.promoShots[i], next));
      setHTML(document.querySelector('.portfolio-promo-button'), homeProjects.promoBtn, next);

      setText(document.querySelector('.about-kicker'), homeProjects.aboutKicker, next);
      setText(document.querySelector('.about-origin > div p'), homeProjects.aboutOriginLabel, next);
      setText(document.querySelector('.about-origin h3'), homeProjects.aboutOriginH3, next);
      setText(document.querySelector('.about-origin-note'), homeProjects.aboutOriginNote, next);
      setText(document.querySelector('.about-copy h2'), homeProjects.aboutH2, next);
      const aboutPs = document.querySelectorAll('.about-copy p');
      setText(aboutPs[0], homeProjects.aboutP1, next);
      setText(aboutPs[1], homeProjects.aboutP2, next);
      setHTML(document.querySelector('.about-team-link'), homeProjects.aboutLink, next);

      setText(document.querySelector('#alur h2'), homeProjects.alurH2, next);
      document.querySelectorAll('.steps li').forEach((li, idx) => {
        if (!homeProjects.steps[idx]) return;
        setText(li.querySelector('h3'), homeProjects.steps[idx].h3, next);
        setText(li.querySelector('p'), homeProjects.steps[idx].p, next);
      });

      setText(document.querySelector('#tim > h2'), homeProjects.timH2, next);
      setText(document.querySelector('#tim > p'), homeProjects.timP, next);
      setText(document.querySelector('.team-swipe-hint'), 'Swipe sideways to see the whole team →', next);

      setText(document.querySelector('#kontak > div > h2'), homeProjects.kontakH2, next);
      setText(document.querySelector('#kontak > div > p'), homeProjects.kontakP, next);
      document.querySelectorAll('#f label').forEach((label, idx) => {
        const node = label.firstChild;
        if (!node || node.nodeType !== Node.TEXT_NODE) return;
        if (!label.__origLabel) label.__origLabel = node.textContent;
        node.textContent = next === 'en' ? (homeProjects.formLabels[idx] || label.__origLabel) : label.__origLabel;
      });
      Object.entries(homeProjects.placeholders).forEach(([id, text]) => {
        setAttr(document.getElementById(id), 'placeholder', text, next);
      });
      setText(document.getElementById('wa'), homeProjects.waBtn, next);
      setText(document.getElementById('copy'), homeProjects.copyBtn, next);
    }

    window.dispatchEvent(new CustomEvent('sb-lang-change', { detail: { lang: next } }));
  };

  themeBtn?.addEventListener('click', () => {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  // Apply persisted preferences immediately on load
  applyTheme(getTheme());
  applyLang(getLang());
})();
