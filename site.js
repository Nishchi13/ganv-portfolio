    // ===== DATA =====
    // ===== ICONS (inline SVG: brand logos from Simple Icons, line icons drawn in the Lucide style) =====
    const BRAND = {
      python: ['M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z', '#5BA0D8'],
      html5: ['M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z', '#F06529'],
      css3: ['M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z', '#2D8FD9'],
      js: ['M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z', '#F7DF1E'],
      git: ['M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187', '#F05032'],
      github: ['M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12', '#F4F0D8'],
    };
    const LINE = {
      cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
      userplus: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M19 8v6M22 11h-6"/>',
      users: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
      check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
      trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.6-2 2-2 3.8"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.6 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M20 9h2M20 15h2M2 9h2M2 15h2"/>',
      globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
      code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
      ai: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2.4"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 6.6l2.8 3.6M7 17.4l2.8-3.6M14.2 10.8l3-2.6M14.2 13.2l3 2.6"/>',
      network: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'
    };
    function ic(k) {
      if (BRAND[k]) return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="' + BRAND[k][1] + '" d="' + BRAND[k][0] + '"/></svg>';
      return LINE[k] ? '<svg class="ic ic-line" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + LINE[k] + '</svg>' : '';
    }
    const TAG_ICON = { 'Python': 'python', 'Git': 'git', 'GitHub': 'github', 'Unit testing': 'check', 'HTML': 'html5', 'CSS': 'css3', 'JavaScript': 'js', 'Web development': 'code', 'Research paper': 'file', 'AI': 'cpu', 'AI/ML': 'ai' };

    const TILES_1 = [
      ['Python', '#3A3204', '#120D02', 0, ['python']], ['HTML &amp; CSS', '#4A2A05', '#120D02', 0, ['html5', 'css3']],
      ['JavaScript', '#5D5618', '#1A1601', 0, ['js']], ['Git &amp; GitHub', '#3A1F05', '#120D02', 0, ['git', 'github']],
      ['AI/ML', '#4A2A05', '#1A1601', 0, ['ai']]
    ];
    const TILES_2 = [
      ['Campus recruitment', '', '', 1, ['cap']], ['Intern onboarding', '', '', 1, ['userplus']], ['Team &amp; schedule coordination', '', '', 1, ['calendar']],
      ['Deliverable follow-up', '#4A2A05', '#120D02', 0, ['check']], ['TrustNet', '#2B2F14', '#1A1601', 0, ['shield']], ['Katte by Rasphera', '#5D5618', '#1A1601', 0, ['users']],
      ['Hoot &amp; Howl', '#3A1F05', '#120D02', 0, ['globe']], ['LexGuard AI', '#3A3204', '#1A1601', 0, ['file']], ['Smart India Hackathon', '#4A2A05', '#1A1601', 0, ['trophy']],
      ['Networking', '#2B2F14', '#120D02', 0, ['network']], ['Machine learning', '#5D5618', '#120D02', 0, ['cpu']]
    ];

    const SERVICES = [
      { number:'01', name:'Software development', description:'Python backends and responsive web interfaces, across TrustNet, Katte by Rasphera, the Hoot &amp; Howl website and LexGuard AI.' },
      { number:'02', name:'Team coordination', description:'Led TrustNet development, reviewed pull requests and mentored developers.' },
      { number:'03', name:'Operations', description:'As Operations Head at Crawl Corp India: coordinating campus recruitment drives, onboarding interns, managing teams and schedules, and following up on deliverables.' },
      { number:'04', name:'Interface design', description:'Designed interface flows in Figma during a robotics internship, and build responsive interfaces in HTML, CSS and JavaScript.' },
      { number:'05', name:'Research', description:'Submitted &ldquo;LexGuard AI&rdquo;, a document risk analyzer, as a research paper.' },
    ];

    const PROJECTS = [
      { number:'01', category:'TrustNet', name:'Software Associate Intern, Crawl Corp India', role:'Led development', tags:['Python','Git','GitHub','Unit testing'],
        desc:'Led TrustNet development, built Python backend components, wrote unit tests, and reviewed pull requests.', a:'#3A3204', b:'#120D02' },
      { number:'02', category:'Katte by Rasphera', name:'Web Application Development Intern, Rasphera', role:'Responsive interfaces', tags:['HTML','CSS','JavaScript'],
        desc:'Built responsive interfaces for Katte, a platform for neighbourhood communities of senior citizens.', live:'https://nishchi13.github.io/katte-by-rasphera/', repo:'https://github.com/Nishchi13/katte-by-rasphera', a:'#4A2A05', b:'#120D02' },
      { number:'03', category:'Hoot &amp; Howl website', name:'Web Development Intern, Hoot &amp; Howl Learning LLP', role:'Official website', tags:['Web development'],
        desc:'Developed the official website for an educational and tutoring platform.', live:'https://nishchi13.github.io/hoot-and-howl/', repo:'https://github.com/Nishchi13/hoot-and-howl', a:'#2B2F14', b:'#120D02' },
      { number:'04', category:'LexGuard AI', name:'Python project', role:'Document risk analyzer', tags:['Python','AI/ML','Research paper'],
        desc:'A Python document risk analyzer that uses AI, also submitted as a research paper.', live:'https://lexguard-ai-bjll.onrender.com/', repo:'https://github.com/Nishchi13/LexGuard-AI-Public', a:'#5D5618', b:'#1A1601' },
    ];

    const EXPERIENCE = [
      { date:'Sep &ndash; Dec 2026', role:'Operations Head', org:'Crawl Corp India Pvt. Ltd.', feature:true, bullets:['Coordinated campus recruitment drives and onboarded interns.','Managed teams and schedules.','Followed up on deliverables and tracked milestones.','Coordinated cross-functional projects.','Recruitment and onboarding covered more than 50 hires.'] },
      { date:'Jul &ndash; Sep 2026', role:'Software Associate Intern', org:'Crawl Corp India Pvt. Ltd.', desc:'Led TrustNet development, built Python backend components, wrote unit tests, and reviewed pull requests.' },
      { date:'Oct &ndash; Dec 2025', role:'Web Application Development Intern', org:'Rasphera', desc:'Built responsive interfaces for Katte, a platform for neighbourhood communities of senior citizens.' },
      { date:'May &ndash; Jul 2025', role:'Web Development Intern', org:'Hoot &amp; Howl Learning LLP', desc:'Developed the official website for an educational and tutoring platform.' },
      { date:'Feb 2024', role:'Intern', org:'Younity', desc:'Strengthened negotiation and communication skills and completed an Excel fundamentals course. Received the Rising Star recognition.' },
      { date:'Aug &ndash; Oct 2023', role:'Robotics Intern', org:'ComedKares', desc:'Built a working bot in a team of interns and designed interface flows in Figma. Runner-Up Award.' },
    ];

    const ABOUT_PARAS = [
      "I think like an engineer, lead like a strategist, and execute like an entrepreneur.",
      "I am a Computer Science Engineering undergraduate with hands-on experience in frontend and backend development, business operations, and team leadership. My journey extends beyond conventional engineering, combining technical expertise with operational excellence and strategic decision-making.",
      "From developing digital solutions to managing cross-functional teams, driving recruitment initiatives, and overseeing business operations, I thrive in environments where innovation meets execution.",
      "Curiosity drives me, challenges shape me, and ambition keeps me moving forward. I believe in taking ownership, embracing complexity, and turning ideas into tangible outcomes.",
      "I don't limit myself to a single role. I build, lead, innovate, and deliver."
    ];
    const ABOUT_TEXT = ABOUT_PARAS.join(" ");

    // ===== MARQUEE =====
    const row1El = document.getElementById('marqueeRow1');
    const row2El = document.getElementById('marqueeRow2');
    // seamless loop: one set of tiles is repeated until it fills the screen, and the offset wraps by exactly one set width
    const rows = [{ el: row1El, list: TILES_1, dir: 1 }, { el: row2El, list: TILES_2, dir: -1 }];
    function makeTile(t) {
      const d = document.createElement('div');
      d.className = 'marquee-tile' + (t[3] ? ' em' : '');
      if (t[1]) { d.style.setProperty('--a', t[1]); d.style.setProperty('--b', t[2]); }
      const icons = (t[4] || []).map(ic).join('');
      d.innerHTML = (icons ? '<i class="ics">' + icons + '</i>' : '') + '<span>' + t[0] + '</span>';
      return d;
    }
    function layoutRows() {
      rows.forEach(r => {
        if (!r.el) return;
        r.el.textContent = '';
        r.list.forEach(t => r.el.appendChild(makeTile(t)));
        const gap = parseFloat(getComputedStyle(r.el).columnGap) || 10;
        let w = 0; Array.from(r.el.children).forEach(c => { w += c.getBoundingClientRect().width + gap; });
        r.setW = w;
        const copies = Math.ceil((window.innerWidth + w) / w) + 1;
        for (let k = 1; k < copies; k++) r.list.forEach(t => r.el.appendChild(makeTile(t)));
      });
    }
    layoutRows();
    const relayout = () => { layoutRows(); handleMarqueeScroll(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
    window.addEventListener('load', relayout);

    // ===== ANIMATED TEXT =====
    const textContainer = document.getElementById('animatedText');
    if (textContainer) ABOUT_PARAS.forEach((para, pi) => {
      const p = document.createElement('p');
      p.className = 'about-para' + (pi === 0 ? ' lead' : '');
      para.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { p.appendChild(document.createTextNode(' ')); return; }
        const word = document.createElement('span');
        word.style.display = 'inline-block';
        tok.split('').forEach(ch => {
          const span = document.createElement('span'); span.className = 'char';
          const ph = document.createElement('span'); ph.className = 'char-placeholder'; ph.textContent = ch;
          const vis = document.createElement('span'); vis.className = 'char-visible'; vis.textContent = ch;
          span.appendChild(ph); span.appendChild(vis); word.appendChild(span);
        });
        p.appendChild(word);
      });
      textContainer.appendChild(p);
    });
    if (textContainer) { textContainer.setAttribute('role', 'text'); textContainer.setAttribute('aria-label', ABOUT_PARAS.join(' ')); }
    const charEls = textContainer ? textContainer.querySelectorAll('.char-visible') : [];
    if (textContainer) textContainer.querySelectorAll('.char').forEach(c => c.setAttribute('aria-hidden', 'true'));

    // ===== SERVICES =====
    const servicesList = document.getElementById('servicesList');
    if (servicesList) SERVICES.forEach((s, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'service-item-wrap fade-in';
      wrap.style.setProperty('--fade-y', '30px');
      wrap.dataset.delay = String(i * 100);
      wrap.innerHTML = (i > 0 ? '<div class="service-divider"></div>' : '') +
        `<div class="service-item"><span class="service-number">${s.number}</span>
          <div class="service-info"><span class="service-name">${s.name}</span><span class="service-desc">${s.description}</span></div></div>`;
      servicesList.appendChild(wrap);
    });

    // ===== PROJECT CARDS =====
    const projectCardsContainer = document.getElementById('projectCards');
    if (projectCardsContainer) PROJECTS.forEach((p, index) => {
      const c = document.createElement('div');
      c.className = 'project-card-container';
      c.innerHTML = `
        <div class="project-card" style="top:${index * 18}px;" data-project-index="${index}">
          <div class="project-card-header">
            <div class="project-card-meta">
              <span class="project-card-number">${p.number}</span>
              <div class="project-card-info">
                <span class="project-card-category">${p.category}</span>
                <span class="project-card-name">${p.name}</span>
              </div>
            </div>
            <div class="project-links">
              ${p.live ? '<a href="' + p.live + '" class="live-project-btn live-demo" target="_blank" rel="noopener noreferrer">Live demo</a>' : ''}
              <a href="${p.repo || 'https://github.com/Nishchi13'}" class="live-project-btn" target="_blank" rel="noopener noreferrer">${'View code'}</a>
            </div>
          </div>
          <div class="project-card-images">
            <div class="project-card-col1">
              <div class="panel p1" style="--a:${p.a};--b:${p.b}"><small>Role</small><span class="big">${p.role}</span></div>
              <div class="panel p2" style="--a:${p.b};--b:${p.a}"><small>Built with</small><div class="tags">${p.tags.map(t => '<span>' + (TAG_ICON[t] ? ic(TAG_ICON[t]) : '') + t + '</span>').join('')}</div></div>
            </div>
            <div class="project-card-col2">
              <div class="panel p3" style="--a:${p.a};--b:${p.b}"><span class="ghost">${p.number}</span><small>What it is</small><p>${p.desc}</p></div>
            </div>
          </div>
        </div>`;
      projectCardsContainer.appendChild(c);
    });

    // ===== EXPERIENCE =====
    const expList = document.getElementById('expList');
    if (expList) EXPERIENCE.forEach((e, i) => {
      const d = document.createElement('div');
      d.className = 'exp fade-in' + (e.feature ? ' feature' : '');
      d.style.setProperty('--fade-y', '30px');
      d.dataset.delay = String(Math.min(i, 2) * 80);
      d.innerHTML = `<div class="exp-date">${e.date}</div><div>
        <div class="exp-role">${e.role}</div><div class="exp-org">${e.org}</div>
        ${e.bullets ? '<ul>' + e.bullets.map(b => '<li>' + b + '</li>').join('') + '</ul>' : '<p class="exp-desc">' + e.desc + '</p>'}</div>`;
      expList.appendChild(d);
    });

    // ===== FADE-IN =====
    const fadeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = parseInt(entry.target.dataset.delay || '0', 10);
          setTimeout(() => entry.target.classList.add('visible'), delay);
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '50px', threshold: 0 });
    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

    // ===== SCROLL EFFECTS =====
    const marqueeSection = document.getElementById('marqueeSection');
    function handleMarqueeScroll() {
      if (!marqueeSection) return;
      const rect = marqueeSection.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      rows.forEach(r => {
        if (!r.setW) return;
        const m = ((offset % r.setW) + r.setW) % r.setW;
        r.el.style.transform = `translateX(${r.dir > 0 ? m - r.setW : -m}px)`;
      });
    }
    function handleTextScroll() {
      if (!textContainer) return;
      const rect = textContainer.getBoundingClientRect();
      const viewH = window.innerHeight;
      const start = viewH * 0.8, end = viewH * 0.2;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height + (start - end))));
      const total = charEls.length;
      charEls.forEach((el, i) => {
        const cp = i / total, cs = Math.max(0, cp - 0.1), ce = Math.min(1, cp + 0.05);
        let o;
        if (progress <= cs) o = 0.2; else if (progress >= ce) o = 1; else o = 0.2 + 0.8 * (progress - cs) / (ce - cs);
        el.style.opacity = o;
      });
    }
    const projectsSection = document.getElementById('projects');
    const cards = document.querySelectorAll('.project-card');
    const cardBoxes = document.querySelectorAll('.project-card-container');
    // each box is as tall as its card plus a small gap, so the cards stack closely on desktop and flow naturally on phones
    function sizeCards() {
      const desk = window.innerWidth >= 768;
      cardBoxes.forEach(c => { c.style.height = desk ? (c.firstElementChild.offsetHeight + 16) + 'px' : ''; });
      handleProjectScale();
    }
    if (window.ResizeObserver) cards.forEach(c => new ResizeObserver(sizeCards).observe(c));
    function handleProjectScale() {
      if (!projectsSection) return;
      const rect = projectsSection.getBoundingClientRect();
      const denom = projectsSection.scrollHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / (denom > 0 ? denom : 1)));
      const n = PROJECTS.length;
      cards.forEach(card => {
        if (window.innerWidth < 768) { card.style.transform = ''; return; }
        const i = parseInt(card.dataset.projectIndex, 10);
        const rs = i / n, target = 1 - (n - 1 - i) * 0.03;
        let s = progress <= rs ? 1 : 1 - (1 - target) * ((progress - rs) / (1 - rs));
        s = Math.max(target, Math.min(1, s));
        card.style.transform = `scale(${s})`;
      });
    }

    // ===== THEME TOGGLE =====
    (function () {
      const root = document.documentElement, btn = document.getElementById('themeToggle');
      const meta = document.querySelector('meta[name="theme-color"]');
      const apply = (t) => {
        if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
        const light = t === 'light';
        btn.setAttribute('aria-pressed', String(light));
        btn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
        if (meta) meta.setAttribute('content', light ? '#F8F4E4' : '#120D02');
      };
      apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
      btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        apply(next);
        try { localStorage.setItem('gv-theme', next); } catch (e) {}
      });
    })();

    // ===== AT-A-GLANCE COUNTERS =====
    (function () {
      const els = document.querySelectorAll('.glance b[data-count]');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fmt = (el, v) => (el.dataset.dec ? v.toFixed(1) : Math.round(v)) + (el.dataset.suffix || '');
      if (reduce || !('IntersectionObserver' in window)) return;
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return; io.unobserve(en.target);
          const el = en.target; if (el.dataset.plain) return;
          const to = parseFloat(el.dataset.count), t0 = performance.now(), d = 1100;
          const step = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(el, to * e); if (k < 1) requestAnimationFrame(step); else el.textContent = fmt(el, to); };
          requestAnimationFrame(step);
        });
      }, { threshold: .6 });
      els.forEach((el) => io.observe(el));
    })();

    // ===== ABOUT BACKGROUND: interactive circuit board =====
    (function () {
      const sec = document.getElementById('about'), cv = document.getElementById('techBg');
      if (!sec || !cv || !cv.getContext) return;
      const ctx = cv.getContext('2d'), reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const CELL = 36;
      let W = 0, H = 0, traces = [], chips = [], pulses = [], ripples = [], mouse = { x: -999, y: -999 }, running = false, frame = 0;
      let seed = 7; const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
      const ri = (a, b) => a + Math.floor(rand() * (b - a + 1));
      const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

      function build() {
        seed = 7; traces = []; chips = []; pulses = [];
        const cols = Math.floor(W / CELL), rows = Math.floor(H / CELL), occ = new Set(), key = (x, y) => x + ',' + y;
        // chips (IC packages), mostly in the side bands so they stay clear of the text
        const labels = ['CPU', 'MEM', 'I/O', 'NET', 'GPU'], nChips = W < 600 ? 0 : 4;
        for (let n = 0; n < nChips; n++) {
          const cw = ri(3, 4), ch = ri(2, 3);
          for (let tries = 0; tries < 30; tries++) {
            const left = rand() < 0.5, band = W < 600 ? cols : Math.max(3, Math.floor(cols * 0.26));
            const cx = left ? ri(1, Math.max(1, band - cw)) : ri(Math.max(1, cols - band), Math.max(1, cols - cw - 1)), cy = ri(1, Math.max(1, rows - ch - 1));
            let ok = true; for (let x = cx - 1; x <= cx + cw; x++) for (let y = cy - 1; y <= cy + ch; y++) if (occ.has(key(x, y))) ok = false;
            if (!ok) continue;
            for (let x = cx; x < cx + cw; x++) for (let y = cy; y < cy + ch; y++) occ.add(key(x, y));
            chips.push({ x: cx * CELL, y: cy * CELL, w: cw * CELL, h: ch * CELL, label: labels[n % labels.length] }); break;
          }
        }
        // traces: PCB-style routes with 45 and 90 degree turns
        const want = Math.round(cols * rows / 16);
        for (let t = 0; t < want * 3 && traces.length < want; t++) {
          let x = ri(0, cols), y = ri(0, rows); if (occ.has(key(x, y))) continue;
          let d = ri(0, 3) * 2; const pts = [[x, y]]; occ.add(key(x, y)); let len = 0;
          for (let seg = 0; seg < ri(2, 5); seg++) {
            const L = ri(2, 6); let moved = 0;
            for (let k = 0; k < L; k++) {
              const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
              if (nx < 0 || ny < 0 || nx > cols || ny > rows || occ.has(key(nx, ny))) break;
              x = nx; y = ny; occ.add(key(x, y)); moved++;
            }
            if (!moved) break;
            pts.push([x, y]); len += moved;
            d = (d + (rand() < 0.5 ? 1 : 7) + (rand() < 0.35 ? (rand() < 0.5 ? 1 : 7) : 0)) % 8;
          }
          if (len < 4) continue;
          const poly = pts.map(p => [p[0] * CELL, p[1] * CELL]), cum = [0];
          for (let i = 1; i < poly.length; i++) cum.push(cum[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]));
          const total = cum[cum.length - 1], samples = [];
          for (let p = 0; p <= total; p += 14) samples.push(at({ poly, cum }, p));
          traces.push({ poly, cum, total, samples });
        }
      }
      function at(tr, p) {
        const { poly, cum } = tr; p = Math.max(0, Math.min(cum[cum.length - 1], p));
        let i = 1; while (i < cum.length - 1 && cum[i] < p) i++;
        const f = (p - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1);
        return [poly[i - 1][0] + (poly[i][0] - poly[i - 1][0]) * f, poly[i - 1][1] + (poly[i][1] - poly[i - 1][1]) * f];
      }
      function size() {
        const r = sec.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build(); draw();
      }
      function spawn(tr, dir, from) { pulses.push({ tr, p: from === undefined ? (dir > 0 ? 0 : tr.total) : from, dir, sp: 2 + Math.random() * 1.6 }); }
      function step() {
        frame++;
        if (!reduce && frame % 22 === 0 && pulses.length < 16 && traces.length) { const tr = traces[Math.floor(Math.random() * traces.length)], d = Math.random() < 0.5 ? 1 : -1; spawn(tr, d); }
        pulses.forEach(q => { q.p += q.dir * q.sp; });
        pulses = pulses.filter(q => q.p >= -4 && q.p <= q.tr.total + 4);
        ripples.forEach(rp => { rp.r += 5; rp.a -= 0.016; }); ripples = ripples.filter(rp => rp.a > 0);
      }
      function draw() {
        ctx.clearRect(0, 0, W, H);
        const R = W < 600 ? 120 : 160;
        // chips
        chips.forEach(c => {
          const dx = Math.max(c.x - mouse.x, 0, mouse.x - (c.x + c.w)), dy = Math.max(c.y - mouse.y, 0, mouse.y - (c.y + c.h)), near = Math.max(0, 1 - Math.hypot(dx, dy) / R);
          ctx.strokeStyle = 'rgba(' + (near ? '237,233,81,' + (0.22 + near * 0.6) : '244,240,216,0.2') + ')'; ctx.lineWidth = 1.4;
          ctx.fillStyle = 'rgba(244,240,216,' + (0.025 + near * 0.05) + ')';
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(c.x, c.y, c.w, c.h, 5) : ctx.rect(c.x, c.y, c.w, c.h); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(c.x + 10, c.y + 4); ctx.arc(c.x + 10, c.y + 10, 3, 0, 6.2832); ctx.stroke();
          for (let x = c.x + CELL / 2; x < c.x + c.w; x += CELL / 2) { ctx.beginPath(); ctx.moveTo(x, c.y); ctx.lineTo(x, c.y - 7); ctx.moveTo(x, c.y + c.h); ctx.lineTo(x, c.y + c.h + 7); ctx.stroke(); }
          for (let y = c.y + CELL / 2; y < c.y + c.h; y += CELL / 2) { ctx.beginPath(); ctx.moveTo(c.x, y); ctx.lineTo(c.x - 7, y); ctx.moveTo(c.x + c.w, y); ctx.lineTo(c.x + c.w + 7, y); ctx.stroke(); }
          ctx.fillStyle = 'rgba(244,240,216,' + (0.35 + near * 0.5) + ')'; ctx.font = '600 11px ui-monospace, Menlo, Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(c.label, c.x + c.w / 2, c.y + c.h / 2);
        });
        // traces
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        traces.forEach(tr => {
          ctx.strokeStyle = 'rgba(244,240,216,0.16)'; ctx.lineWidth = 1.5; ctx.beginPath();
          tr.poly.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
          [tr.poly[0], tr.poly[tr.poly.length - 1]].forEach(p => { ctx.strokeStyle = 'rgba(244,240,216,0.3)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(p[0], p[1], 3.6, 0, 6.2832); ctx.stroke(); ctx.fillStyle = 'rgba(244,240,216,0.3)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.1, 0, 6.2832); ctx.fill(); });
          // cursor light
          if (mouse.x > -100) for (let i = 1; i < tr.samples.length; i++) {
            const a = tr.samples[i - 1], b = tr.samples[i], d = Math.hypot((a[0] + b[0]) / 2 - mouse.x, (a[1] + b[1]) / 2 - mouse.y);
            if (d < R) { ctx.strokeStyle = 'rgba(237,233,81,' + ((1 - d / R) * 0.85).toFixed(3) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
          }
        });
        // data pulses
        pulses.forEach(q => {
          for (let k = 9; k >= 0; k--) { const pt = at(q.tr, q.p - q.dir * k * 5); ctx.fillStyle = 'rgba(250,246,165,' + ((1 - k / 10) * 0.55).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(pt[0], pt[1], 2.6 - k * 0.15, 0, 6.2832); ctx.fill(); }
          const h = at(q.tr, q.p); ctx.fillStyle = 'rgba(237,233,81,0.18)'; ctx.beginPath(); ctx.arc(h[0], h[1], 7, 0, 6.2832); ctx.fill(); ctx.fillStyle = '#FFFCD0'; ctx.beginPath(); ctx.arc(h[0], h[1], 2.6, 0, 6.2832); ctx.fill();
        });
        ripples.forEach(rp => { ctx.strokeStyle = 'rgba(237,233,81,' + Math.max(0, rp.a).toFixed(3) + ')'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, 6.2832); ctx.stroke(); });
        if (mouse.x > -100) { ctx.strokeStyle = 'rgba(250,246,165,.55)'; ctx.lineWidth = 1; ctx.strokeRect(mouse.x - 6, mouse.y - 6, 12, 12); }
      }
      function loop() { if (!running) return; step(); draw(); requestAnimationFrame(loop); }
      function setRun(v) { if (v && !running) { running = true; requestAnimationFrame(loop); } else if (!v) running = false; }
      const pos = e => { const r = sec.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
      {
        sec.addEventListener('pointermove', pos, { passive: true });
        sec.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
        // click or tap: send data pulses outward along every nearby trace
        sec.addEventListener('pointerdown', e => {
          pos(e); ripples.push({ x: mouse.x, y: mouse.y, r: 0, a: 0.7 });
          traces.forEach(tr => {
            let best = 1e9, bi = 0; tr.samples.forEach((p, i) => { const d = Math.hypot(p[0] - mouse.x, p[1] - mouse.y); if (d < best) { best = d; bi = i; } });
            if (best < 240) { spawn(tr, 1, bi * 14); spawn(tr, -1, bi * 14); }
          });
          if (pulses.length > 60) pulses.splice(0, pulses.length - 60);
        });
      }
      new IntersectionObserver(es => setRun(es[0].isIntersecting)).observe(sec);
      new ResizeObserver(size).observe(sec);
      size();
    })();

    // ===== COPY EMAIL =====
    const copyBtn = document.getElementById('copyMail');
    if (copyBtn) copyBtn.addEventListener('click', () => {
      const t = 'nishchithavarsha@gmail.com';
      const done = () => { copyBtn.textContent = 'Copied'; setTimeout(() => copyBtn.textContent = 'Copy email', 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, done); else done();
    });


    // ===== FEATURED GALLERY (home): cards slide in from the right and overlap half over each other =====
    (function () {
      const sec = document.getElementById('featured'); if (!sec) return;
      const track = document.getElementById('hgTrack'), pin = sec.querySelector('.hg-pin'), bar = sec.querySelector('.hg-progress i');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const GH = 'https://github.com/Nishchi13';
      PROJECTS.forEach((p, i) => {
        const a = document.createElement('article');
        a.className = 'hg-card'; a.style.setProperty('--a', p.a); a.style.setProperty('--b', p.b); a.style.zIndex = String(i + 1);
        const firstIcon = (p.tags || []).map(t => TAG_ICON[t]).find(Boolean);
        a.innerHTML = `<span class="hg-ghost" aria-hidden="true">${p.number}</span>
          ${firstIcon ? '<span class="hg-bigicon" aria-hidden="true">' + ic(firstIcon) + '</span>' : ''}
          <span class="hg-num">${p.number}</span>
          <h3 class="hg-name">${p.category}</h3>
          <p class="hg-sub">${p.name}</p>
          <p class="hg-role"><b>Role</b> ${p.role}</p>
          <p class="hg-desc">${p.desc}</p>
          <div class="tags">${p.tags.map(t => '<span>' + (TAG_ICON[t] ? ic(TAG_ICON[t]) : '') + t + '</span>').join('')}</div>
          <div class="project-links">
            ${p.live ? '<a href="' + p.live + '" class="live-project-btn live-demo" target="_blank" rel="noopener noreferrer">Live demo</a>' : ''}
            <a href="${p.repo || GH}" class="live-project-btn" target="_blank" rel="noopener noreferrer">${'View code'}</a>
          </div>`;
        track.appendChild(a);
      });
      const cardsEl = Array.from(track.children), N = cardsEl.length;
      const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
      const ease = t => 1 - Math.pow(1 - t, 3);
      let pinH = 0, geo = null;
      const mq = window.matchMedia('(max-width: 767px), (max-aspect-ratio: 1/1)');
      function stackMode() {
        const on = mq.matches;
        sec.classList.toggle('hg-stack', on);
        if (on) {
          sec.style.height = '';
          cardsEl.forEach(c => { c.style.opacity = ''; c.style.visibility = ''; c.style.transform = ''; });
          if (bar) bar.style.width = '';
        }
        return on;
      }
      function measure() {
        if (stackMode()) { geo = null; return; }
        pinH = pin.offsetHeight;
        const cw = cardsEl[0].offsetWidth, ov = parseFloat(getComputedStyle(sec).getPropertyValue('--ov')) || .5;
        const vw = track.clientWidth, step = cw * (1 - ov), total = cw + (N - 1) * step, pad = Math.min(24, vw * .05);
        const fits = total <= vw - pad * 2;
        geo = { cw, vw, step, startX: fits ? (vw - total) / 2 : pad, shift: fits ? 0 : total - (vw - pad * 2) };
        sec.style.height = Math.round(pinH + (N - 1) * Math.max(Math.min(innerHeight, 900) * .7, 360)) + 'px';
      }
      function render() {
        if (!geo) return;
        const rect = sec.getBoundingClientRect(), span = Math.max(1, sec.offsetHeight - pinH);
        const P = clamp(-rect.top / span, 0, 1), Q = clamp((P - .04) / .92, 0, 1);
        const tx = -geo.shift * Q;
        cardsEl.forEach((c, i) => {
          const t = i === 0 ? 1 : clamp(Q * (N - 1) - (i - 1), 0, 1), e = ease(t);
          const x = geo.startX + i * geo.step + tx + (reduce ? 0 : (1 - e) * (geo.vw * .9));
          c.style.opacity = i === 0 ? 1 : String(reduce ? e : clamp(e * 4, 0, 1));
          c.style.visibility = (i > 0 && e <= 0.01) ? 'hidden' : 'visible';
          c.style.transform = `translate3d(${x}px,0,0) scale(${reduce ? 1 : .94 + .06 * e})`;
        });
        if (bar) bar.style.width = (P * 100) + '%';
      }
      const refresh = () => { measure(); render(); };
      refresh();
      window.addEventListener('scroll', render, { passive: true });
      window.addEventListener('resize', refresh);
      window.addEventListener('load', refresh);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
      if (window.ResizeObserver) new ResizeObserver(refresh).observe(cardsEl[0]);
    })();

    // ===== PORTFOLIO ASSISTANT (all pages): answers questions from the details on this site =====
    (function () {
      if (document.getElementById('gvChat')) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const MAIL = 'nishchithavarsha@gmail.com', GH = 'https://github.com/Nishchi13';
      const a = (href, label, ext) => '<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + label + '</a>';
      const CHIPS = ['Projects', 'Experience', 'Skills', 'Education', 'Resume', 'Contact'];
      const KB = [
        { k: ['hi', 'hello', 'hey', 'namaste', 'hola', 'good morning', 'good evening'], r: 'Hi! I can tell you about Nishchitha&rsquo;s projects, experience, skills and how to reach her. What would you like to know?' },
        { k: ['who', 'who is', 'introduce', 'yourself', 'nishchitha', 'varsha', 'about her', 'about you', 'about nishchitha', 'summary'], r: 'G A Nishchitha Varsha is a final-year Computer Science and Engineering student in Bangalore. She builds software, coordinates teams and runs operations, and is open to software development roles and internships. ' + a('about.html', 'More on the About page') + '.' },
        { k: ['project', 'projects', 'work', 'built', 'portfolio', 'made'], r: 'Four featured projects:<ul><li><b>TrustNet</b>: Python backend, unit tests, code reviews</li><li><b>Katte by Rasphera</b>: responsive web app for senior-citizen communities</li><li><b>Hoot &amp; Howl</b>: official website for a tutoring platform</li><li><b>LexGuard AI</b>: Python document risk analyzer, also a research paper</li></ul>' + a('projects.html', 'See all projects') + '. Ask about any of them by name.', c: ['TrustNet', 'Katte', 'Hoot & Howl', 'LexGuard AI'] },
        { w: 3, k: ['trustnet', 'trust net'], r: '<b>TrustNet</b>: Nishchitha led its development as a Software Associate Intern at Crawl Corp India. She built Python backend components, wrote unit tests and reviewed pull requests.', c: ['Experience', 'Skills'] },
        { w: 3, k: ['katte', 'rasphera'], r: '<b>Katte by Rasphera</b>: a platform for neighbourhood communities of senior citizens. She built its responsive interfaces in HTML, CSS and JavaScript during her internship. ' + a('https://nishchi13.github.io/katte-by-rasphera/', 'Live demo', 1) + ' &middot; ' + a('https://github.com/Nishchi13/katte-by-rasphera', 'View code', 1), c: ['Experience', 'Projects'] },
        { w: 3, k: ['hoot', 'howl', 'tutoring'], r: '<b>Hoot &amp; Howl</b>: she developed the official website for this educational and tutoring platform as a web development intern. ' + a('https://nishchi13.github.io/hoot-and-howl/', 'Live demo', 1) + ' &middot; ' + a('https://github.com/Nishchi13/hoot-and-howl', 'View code', 1), c: ['Experience', 'Projects'] },
        { w: 3, k: ['lexguard', 'lex guard', 'risk', 'analyzer', 'analyser', 'research', 'paper', 'ai', 'ml', 'machine learning'], r: '<b>LexGuard AI</b>: a Python document risk analyzer that uses AI. It was also submitted as a research paper. ' + a('https://lexguard-ai-bjll.onrender.com/', 'Live demo', 1) + ' &middot; ' + a('https://github.com/Nishchi13/LexGuard-AI-Public', 'View code', 1), c: ['Skills', 'Projects'] },
        { k: ['experience', 'internship', 'internships', 'intern', 'job', 'jobs', 'career', 'worked', 'company', 'crawl', 'cci'], r: 'Recent roles:<ul><li><b>Operations Head</b>, Crawl Corp India (Sep&ndash;Dec 2026)</li><li><b>Software Associate Intern</b>, Crawl Corp India (Jul&ndash;Sep 2026)</li><li><b>Web Application Development Intern</b>, Rasphera (Oct&ndash;Dec 2025)</li><li><b>Web Development Intern</b>, Hoot &amp; Howl Learning LLP (May&ndash;Jul 2025)</li><li>Younity (Feb 2024) and ComedKares robotics (Aug&ndash;Oct 2023)</li></ul>' + a('experience.html', 'Full experience page') + '.', c: ['Operations', 'Projects'] },
        { k: ['operations', 'recruit', 'recruitment', 'hiring', 'hires', 'hr', 'manage', 'lead', 'leadership', 'team', 'teams'], r: 'As Operations Head at Crawl Corp India, she coordinated campus recruitment drives, handled more than 50 hires, onboarded interns, managed teams and schedules, and followed up on deliverables.', c: ['Experience', 'Skills'] },
        { k: ['skill', 'skills', 'tech', 'stack', 'technologies', 'language', 'languages', 'code', 'coding', 'programming', 'tools', 'python', 'javascript', 'html', 'css', 'git', 'figma'], r: 'Tech: <b>Python</b>, <b>HTML &amp; CSS</b>, <b>JavaScript</b>, <b>Git &amp; GitHub</b>, <b>AI/ML</b>, unit testing and <b>Figma</b> for interface design.', c: ['Projects', 'Experience'] },
        { k: ['education', 'study', 'studying', 'college', 'university', 'degree', 'btech', 'be', 'cse', 'vtu', 'cgpa', 'graduate', 'graduation', 'student'], r: '<b>B.E. Computer Science and Engineering</b> at T. John Institute of Technology (VTU), Bangalore, 2023&ndash;2027. CGPA 8.0.', c: ['Skills', 'Experience'] },
        { k: ['speak', 'spoken', 'kannada', 'hindi', 'telugu', 'tamil', 'english', 'communicate'], r: 'She speaks English, Kannada, Hindi, Telugu and Tamil.' },
        { k: ['hackathon', 'sih', 'smart india', 'sports', 'activities', 'extracurricular', 'club'], r: 'Beyond coursework, she took part in the Smart India Hackathon, is a member of the college sports club, and submitted a research paper on LexGuard AI.' },
        { k: ['resume', 'cv', 'download', 'pdf'], r: 'Here is her one-page resume: ' + a('./Nishchitha_Varsha_Resume.pdf', 'Download Resume (PDF)') + '.', c: ['Contact', 'Projects'] },
        { k: ['contact', 'email', 'mail', 'reach', 'phone', 'connect', 'hire', 'hiring me', 'available', 'availability', 'opportunity', 'opportunities', 'collaborate', 'message'], r: 'She is open to software development roles and internships. Email ' + a('mailto:' + MAIL, MAIL) + ' or see the ' + a('contact.html', 'Contact page') + '. Code is on ' + a(GH, 'GitHub', 1) + '.', c: ['Resume', 'Projects'] },
        { k: ['github', 'repo', 'repository', 'source'], r: 'Her code lives on ' + a(GH, 'github.com/Nishchi13', 1) + '. Each project card has its own &ldquo;View code&rdquo; link.', c: ['Projects'] },
        { k: ['location', 'located', 'based', 'city', 'bangalore', 'bengaluru', 'live', 'relocate'], r: 'She is based in Bangalore, India.' },
        { k: ['thanks', 'thank', 'thank you', 'great', 'awesome', 'cool', 'nice'], r: 'You&rsquo;re welcome! Anything else you&rsquo;d like to know?', c: CHIPS.slice(0, 4) },
        { k: ['bye', 'goodbye', 'later'], r: 'Thanks for stopping by! You can reach her any time at ' + a('mailto:' + MAIL, MAIL) + '.' }
      ];
      const ALIAS = { 'hoot & howl': 'hoot', 'lexguard ai': 'lexguard', 'trustnet': 'trustnet', 'katte': 'katte' };
      function answer(q) {
        const t = ' ' + q.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9+/ ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
        let best = null, score = 0;
        KB.forEach(e => {
          let s = 0;
          e.k.forEach(w => { if (t.indexOf(' ' + w + ' ') > -1) s += w.indexOf(' ') > -1 ? 2 : 1; });
          if (s > 0) s += e.w || 0; if (s > score) { score = s; best = e; }
        });
        if (!best) return { r: 'I can only answer questions about Nishchitha&rsquo;s work and background. Try one of the topics below, or email ' + a('mailto:' + MAIL, MAIL) + '.', c: CHIPS };
        return best;
      }
      const root = document.createElement('div'); root.id = 'gvChat';
      root.innerHTML =
        '<button type="button" class="gv-fab" id="gvFab" aria-expanded="false" aria-controls="gvPanel" aria-label="Open chat assistant">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="9" cy="9.5" r="1.1" fill="currentColor"/><circle cx="12" cy="9.5" r="1.1" fill="currentColor"/><circle cx="15" cy="9.5" r="1.1" fill="currentColor"/></svg></button>' +
        '<section class="gv-panel" id="gvPanel" role="dialog" aria-label="Portfolio assistant" hidden>' +
        '<header class="gv-head"><span class="gv-dot" aria-hidden="true"></span><div><b>Ask about Nishchitha</b><small>Quick answers from this portfolio</small></div><button type="button" class="gv-x" id="gvX" aria-label="Close chat">&times;</button></header>' +
        '<div class="gv-log" id="gvLog" role="log" aria-live="polite"></div>' +
        '<div class="gv-chips" id="gvChips"></div>' +
        '<form class="gv-form" id="gvForm" autocomplete="off"><input id="gvIn" type="text" maxlength="200" placeholder="Ask about projects, skills, contact&hellip;" aria-label="Your question"><button type="submit" aria-label="Send">&#10148;</button></form></section>';
      document.body.appendChild(root);
      const fab = root.querySelector('#gvFab'), panel = root.querySelector('#gvPanel'), log = root.querySelector('#gvLog'), chips = root.querySelector('#gvChips'), form = root.querySelector('#gvForm'), input = root.querySelector('#gvIn');
      let started = false, busy = false;
      const scroll = () => { log.scrollTop = log.scrollHeight; };
      function bubble(html, who) { const d = document.createElement('div'); d.className = 'gv-m ' + who; if (who === 'me') d.textContent = html; else d.innerHTML = html; log.appendChild(d); scroll(); return d; }
      function setChips(list) { chips.innerHTML = ''; (list || CHIPS).forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', () => ask(c)); chips.appendChild(b); }); }
      function ask(q) {
        q = q.trim(); if (!q || busy) return; busy = true;
        bubble(q, 'me'); chips.innerHTML = '';
        const typing = bubble('<i></i><i></i><i></i>', 'bot typing');
        const res = answer(q);
        setTimeout(() => { typing.remove(); bubble(res.r, 'bot'); setChips(res.c || CHIPS); busy = false; }, reduce ? 0 : 520);
      }
      function open(v) {
        panel.hidden = !v; root.classList.toggle('open', v); fab.setAttribute('aria-expanded', String(v));
        fab.setAttribute('aria-label', v ? 'Close chat assistant' : 'Open chat assistant');
        if (v) {
          if (!started) { started = true; bubble('Hi, I&rsquo;m her digital twin &#128075; Ask me what she&rsquo;s built, what she&rsquo;s worked on, or how to get in touch.', 'bot'); setChips(); }
          setTimeout(() => input.focus(), 50);
        } else fab.focus();
      }
      fab.addEventListener('click', () => open(panel.hidden));
      root.querySelector('#gvX').addEventListener('click', () => open(false));
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !panel.hidden) open(false); });
      form.addEventListener('submit', e => { e.preventDefault(); const v = input.value; input.value = ''; ask(v); });
    })();

    window.addEventListener('scroll', () => { handleMarqueeScroll(); handleTextScroll(); handleProjectScale(); }, { passive: true });
    window.addEventListener('resize', () => { relayout(); sizeCards(); handleTextScroll(); });
    sizeCards(); handleMarqueeScroll(); handleTextScroll(); handleProjectScale();
  
