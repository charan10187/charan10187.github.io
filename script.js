/* ==========================================================================
   PORTFOLIO ENGINE (script.js)
   --------------------------------------------------------------------------
   Reads all content from config.js and powers:
   1. Reusable SVG Icons (including the official-color Zoho 4-tile logo)
   2. Dynamic Page Rendering from PORTFOLIO_CONFIG
   3. Dark/Light Theme Switcher + Lazy-Loaded GitHub & LeetCode Stat Cards
   4. On-Demand Tech Stack Scroll-Scatter Physics (0% idle CPU)
   5. Ultra-Lightweight Live Wallpaper Particle Canvas
   6. Scroll Progress Bar, Active Nav Highlight, Project Filters & Copy Email
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const CFG = window.PORTFOLIO_CONFIG;
  if (!CFG) {
    console.error("config.js was not loaded before script.js!");
    return;
  }

  /* ========================================================================
     1. REUSABLE SVG ICON LIBRARY
     ======================================================================== */
  const ICONS = {
    // Official Zoho 4-Tile Logo (#E42527, #089949, #226DB4, #F9B21D)
    zohoLogo: (width, height) => `
      <svg viewBox="0 0 132 40" width="${width}" height="${height}" role="img" aria-label="Zoho Corporation Logo">
        <g transform="translate(18, 20) rotate(-7)">
          <rect x="-13" y="-13" width="26" height="26" rx="5" fill="none" stroke="#E42527" stroke-width="2.6"/>
          <text x="0" y="6" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="16" fill="#E42527">Z</text>
        </g>
        <g transform="translate(49, 21) rotate(5)">
          <rect x="-13" y="-13" width="26" height="26" rx="5" fill="none" stroke="#089949" stroke-width="2.6"/>
          <text x="0" y="6" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="16" fill="#089949">O</text>
        </g>
        <g transform="translate(80, 19) rotate(-5)">
          <rect x="-13" y="-13" width="26" height="26" rx="5" fill="none" stroke="#226DB4" stroke-width="2.6"/>
          <text x="0" y="6" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="16" fill="#226DB4">H</text>
        </g>
        <g transform="translate(111, 21) rotate(6)">
          <rect x="-13" y="-13" width="26" height="26" rx="5" fill="none" stroke="#F9B21D" stroke-width="2.6"/>
          <text x="0" y="6" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-weight="800" font-size="16" fill="#F9B21D">O</text>
        </g>
      </svg>`,

    github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V23h-4v-7.92c0-1.89-.03-4.32-2.63-4.32-2.64 0-3.04 2.06-3.04 4.18V23h-4V8z"/></svg>`,
    leetcode: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>`,
    email: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    graduation: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
    briefcase: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    ai: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"></path></svg>`,
    web: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
    database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    pulse: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>`,
    eye: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`,
    monitor: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    sun: `<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>`,
    moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`
  };

  // Safe text helper: escapes HTML and converts **bold** into <strong>bold</strong>
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatBold(str) {
    return escapeHTML(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  /* ========================================================================
     2. RENDER PAGE CONTENT FROM config.js
     ======================================================================== */
  function renderPortfolio() {
    const { personal, links, orbitTechBadges, about, journey, skills, projectFilters, projects, codingProgress, contact } = CFG;

    // Navbar & Hero
    document.getElementById("brandName").textContent = personal.firstName;
    document.getElementById("heroName").textContent = personal.fullName;
    document.getElementById("heroRole").textContent = personal.roleLine;
    document.getElementById("heroDesc").textContent = personal.heroSummary;

    const resumeBtn = document.getElementById("heroResumeBtn");
    resumeBtn.href = personal.resumeFile;
    resumeBtn.setAttribute("download", personal.resumeDownloadName);

    document.getElementById("heroStatusPill").innerHTML = `
      <span class="status-dot"></span>
      <span>${escapeHTML(personal.statusText)}</span>
      ${personal.showZohoLogoInHero ? `<span class="zoho-pill-logo">${ICONS.zohoLogo(76, 23)}</span>` : ""}
    `;

    // Social Row Icons
    document.getElementById("heroSocials").innerHTML = `
      <a href="${links.github}" target="_blank" rel="noopener" class="social-link" aria-label="GitHub" title="GitHub">${ICONS.github}</a>
      <a href="${links.linkedin}" target="_blank" rel="noopener" class="social-link" aria-label="LinkedIn" title="LinkedIn">${ICONS.linkedin}</a>
      <a href="${links.leetcode}" target="_blank" rel="noopener" class="social-link" aria-label="LeetCode" title="LeetCode">${ICONS.leetcode}</a>
      <a href="mailto:${links.email}" class="social-link" aria-label="Email" title="Email">${ICONS.email}</a>
    `;

    // Profile Photo Stage + Orbiting Tech Stack Badges
    const badgesHTML = orbitTechBadges
      .map(
        (b) => `
        <div class="scatter-item ${b.pos}" data-dx="${b.dx}" data-dy="${b.dy}" data-rot="${b.rot}">
          <div class="tech-float-badge ${b.float}">
            <span class="tech-dot" style="background: ${b.color};"></span>
            <span>${escapeHTML(b.label)}</span>
          </div>
        </div>`
      )
      .join("");

    document.getElementById("avatarStage").innerHTML = `
      <div class="orbit-ring orbit-ring-1"></div>
      <div class="orbit-ring orbit-ring-2"></div>
      ${badgesHTML}
      <div class="avatar-wrapper" id="avatarCenter">
        <div class="avatar-inner">
          <img
            src="${personal.photoFile}"
            alt="${escapeHTML(personal.fullName)}"
            width="208"
            height="208"
            decoding="async"
            fetchpriority="high"
            onerror="this.style.display='none'; document.getElementById('avatarFallback').style.display='flex';"
          />
          <div class="avatar-fallback" id="avatarFallback">
            <div class="avatar-initials gradient-text">${escapeHTML(personal.initials)}</div>
            <div class="avatar-hint">${escapeHTML(personal.firstName)}</div>
          </div>
        </div>
      </div>
    `;

    // About Section
    document.getElementById("aboutHeading").textContent = about.heading;
    document.getElementById("aboutParagraphs").innerHTML = about.paragraphs
      .map((p) => `<p>${formatBold(p)}</p>`)
      .join("");

    document.getElementById("aboutHighlights").innerHTML = about.highlights
      .map((item) => {
        const isZoho = item.icon === "zoho";
        const iconMarkup = isZoho ? ICONS.zohoLogo(76, 24) : (ICONS[item.icon] || ICONS.code);
        return `
          <div class="glass-card highlight-item">
            <div class="highlight-icon ${isZoho ? "zoho-box" : ""}">${iconMarkup}</div>
            <div>
              <div class="highlight-label">${escapeHTML(item.label)}</div>
              <div class="highlight-value">${escapeHTML(item.value)}</div>
            </div>
          </div>`;
      })
      .join("");

    // Experience & Education
    document.getElementById("journeyGrid").innerHTML = journey
      .map(
        (j) => `
        <div class="glass-card journey-card">
          <div class="journey-meta">
            <span class="badge ${j.badgeStyle === "sky" ? "badge-sky" : ""}">${escapeHTML(j.type)}</span>
            <span class="journey-date">${escapeHTML(j.date)}</span>
          </div>
          <div class="org-header">
            <div>
              <h3 class="journey-role">${escapeHTML(j.role)}</h3>
              <div class="journey-org">${escapeHTML(j.organization)}</div>
            </div>
            ${j.showZohoLogo ? `<div class="zoho-card-logo" title="Zoho Corporation">${ICONS.zohoLogo(98, 30)}</div>` : ""}
          </div>
          <ul class="journey-list">
            ${j.points.map((pt) => `<li>${escapeHTML(pt)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");

    // Skills Section
    document.getElementById("skillsGrid").innerHTML = skills
      .map(
        (group) => `
        <div class="glass-card skill-card">
          <div class="skill-card-head">
            <div class="skill-icon">${ICONS[group.icon] || ICONS.code}</div>
            <h3>${escapeHTML(group.category)}</h3>
          </div>
          <div class="pill-group">
            ${group.items.map((skill) => `<span class="skill-pill">${escapeHTML(skill)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");

    // Project Filter Tabs
    document.getElementById("filterTabs").innerHTML = projectFilters
      .map(
        (f, i) =>
          `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${escapeHTML(f.id)}">${escapeHTML(f.label)}</button>`
      )
      .join("");

    // Project Cards
    document.getElementById("projectsGrid").innerHTML = projects
      .map(
        (proj) => `
        <article class="glass-card project-card" data-category="${proj.categories.join(" ")}">
          <div class="project-banner ${proj.bannerStyle || "banner-1"}">
            <div class="project-banner-top">
              <div class="project-icon-box ${proj.badgeStyle === "sky" ? "sky" : ""}">
                ${ICONS[proj.icon] || ICONS.code}
              </div>
              <span class="badge ${proj.badgeStyle === "sky" ? "badge-sky" : ""}">${escapeHTML(proj.badge)}</span>
            </div>
            <span class="mono project-subtitle">${escapeHTML(proj.subtitle)}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHTML(proj.title)}</h3>
            <p class="project-desc">${escapeHTML(proj.description)}</p>
            <div class="project-tech">
              ${proj.tech.map((t) => `<span class="tech-chip">${escapeHTML(t)}</span>`).join("")}
            </div>
            <div class="project-links">
              ${proj.links
                .map(
                  (lnk) => `
                  <a href="${lnk.url}" target="_blank" rel="noopener" class="btn ${lnk.primary ? "btn-primary" : "btn-secondary"} btn-sm">
                    <span>${escapeHTML(lnk.label)}</span>
                    ${lnk.primary ? ICONS.external : ""}
                  </a>`
                )
                .join("")}
            </div>
          </div>
        </article>`
      )
      .join("");

    // Coding Progress Headers & Links
    document.getElementById("ghProgressIcon").innerHTML = ICONS.github;
    document.getElementById("lcProgressIcon").innerHTML = ICONS.leetcode;
    document.getElementById("ghHandle").textContent = `@${codingProgress.githubUsername}`;
    document.getElementById("lcHandle").textContent = `@${codingProgress.leetcodeUsername}`;
    document.getElementById("ghProfileBtn").href = links.github;
    document.getElementById("lcProfileBtn").href = links.leetcode;
    document.getElementById("lcCardLink").href = links.leetcode;
    document.getElementById("ghFallback1").href = links.github;
    document.getElementById("ghFallback2").href = links.github;
    document.getElementById("ghFallback3").href = links.github;
    document.getElementById("lcFallback").href = links.leetcode;

    // Contact Section
    document.getElementById("contactHeading").textContent = contact.heading;
    document.getElementById("contactDesc").textContent = contact.description;
    document.getElementById("contactEmailText").textContent = links.email;

    document.getElementById("contactTiles").innerHTML = `
      <a href="${links.linkedin}" target="_blank" rel="noopener" class="contact-tile">
        <div class="skill-icon">${ICONS.linkedin}</div>
        <div>
          <div class="contact-tile-title">LinkedIn</div>
          <div class="contact-tile-sub">Let's connect</div>
        </div>
      </a>
      <a href="${links.github}" target="_blank" rel="noopener" class="contact-tile">
        <div class="skill-icon">${ICONS.github}</div>
        <div>
          <div class="contact-tile-title">GitHub</div>
          <div class="contact-tile-sub">${escapeHTML(links.githubHandle)}</div>
        </div>
      </a>
      <a href="${links.leetcode}" target="_blank" rel="noopener" class="contact-tile">
        <div class="skill-icon">${ICONS.leetcode}</div>
        <div>
          <div class="contact-tile-title">LeetCode</div>
          <div class="contact-tile-sub">DSA &amp; Problem Solving</div>
        </div>
      </a>
      <a href="mailto:${links.email}" class="contact-tile">
        <div class="skill-icon">${ICONS.email}</div>
        <div>
          <div class="contact-tile-title">Send Email</div>
          <div class="contact-tile-sub">Direct message</div>
        </div>
      </a>
    `;

    // Footer Copyright Year
    document.getElementById("footerCopy").textContent =
      `© ${new Date().getFullYear()} ${personal.fullName}. Crafted with care.`;
  }

  /* ========================================================================
     3. THEME SWITCHER + TRUE LAZY-LOADED STAT CARDS
     ======================================================================== */
  function initThemeAndStats() {
    const html = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const { githubUsername, leetcodeUsername } = CFG.codingProgress;

    const statImages = [
      document.getElementById("ghStatsImg"),
      document.getElementById("ghLangsImg"),
      document.getElementById("ghStreakImg"),
      document.getElementById("lcCardImg")
    ];

    let statsLoaded = false;

    statImages.forEach((img) => {
      const box = img.closest(".stat-img-box");
      const fallback = box.querySelector(".stat-fallback");
      img.addEventListener("load", () => {
        img.classList.add("loaded");
        box.classList.remove("is-loading");
        if (fallback) fallback.style.display = "none";
      });
      img.addEventListener("error", () => {
        box.classList.remove("is-loading");
        img.style.display = "none";
        if (fallback) fallback.style.display = "block";
      });
    });

    function getStatUrls(theme) {
      return theme === "dark"
        ? [
            `https://github-stats-extended.vercel.app/api?username=${githubUsername}&show_icons=true&hide_border=true&bg_color=00000000&title_color=5eead4&icon_color=38bdf8&text_color=cbd5e1&ring_color=2dd4bf`,
            `https://github-stats-extended.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&hide_border=true&bg_color=00000000&title_color=5eead4&text_color=cbd5e1`,
            `https://streak-stats.demolab.com/?user=${githubUsername}&hide_border=true&background=00000000&ring=2dd4bf&fire=38bdf8&currStreakLabel=5eead4&sideLabels=cbd5e1&currStreakNum=f1f5f9&sideNums=f1f5f9&dates=94a3b8&stroke=1e293b`,
            `https://leetcard.jacoblin.cool/${leetcodeUsername}?theme=nord&ext=heatmap`
          ]
        : [
            `https://github-stats-extended.vercel.app/api?username=${githubUsername}&show_icons=true&hide_border=true&bg_color=00000000&title_color=0f766e&icon_color=0369a1&text_color=334155&ring_color=0f766e`,
            `https://github-stats-extended.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&hide_border=true&bg_color=00000000&title_color=0f766e&text_color=334155`,
            `https://streak-stats.demolab.com/?user=${githubUsername}&hide_border=true&background=00000000&ring=0f766e&fire=0369a1&currStreakLabel=0f766e&sideLabels=334155&currStreakNum=0b1324&sideNums=0b1324&dates=64748b&stroke=e2e8f0`,
            `https://leetcard.jacoblin.cool/${leetcodeUsername}?theme=light&ext=heatmap`
          ];
    }

    function loadStatCards(theme) {
      const urls = getStatUrls(theme);
      statImages.forEach((img, idx) => {
        const box = img.closest(".stat-img-box");
        img.style.display = "block";
        img.classList.remove("loaded");
        box.classList.add("is-loading");
        img.src = urls[idx];
      });
      statsLoaded = true;
    }

    function applyTheme(theme) {
      html.setAttribute("data-theme", theme);
      themeIcon.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      localStorage.setItem("sc-theme-v4", theme);
      if (statsLoaded) loadStatCards(theme);
    }

    // Default theme: "dark" (Change to "light" if you prefer light mode first)
    const savedTheme = localStorage.getItem("sc-theme-v4") || "dark";
    applyTheme(savedTheme);

    themeToggle.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    // Only fetch external GitHub & LeetCode SVGs when scrolling near #progress
    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !statsLoaded) {
          loadStatCards(html.getAttribute("data-theme"));
          statsObserver.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );
    statsObserver.observe(document.getElementById("progress"));
  }

  /* ========================================================================
     4. ON-DEMAND SCROLL SCATTER FOR TECH STACK BADGES (0% IDLE CPU)
     ======================================================================== */
  function initTechScatter() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const SCATTER_SCROLL_RANGE = 460; // Pixels of scroll for full scatter
    const SPRING_SPEED = 0.14;        // Higher = snappier, lower = softer glide

    const items = Array.from(document.querySelectorAll(".scatter-item")).map((el) => ({
      el,
      dx: parseFloat(el.dataset.dx),
      dy: parseFloat(el.dataset.dy),
      rot: parseFloat(el.dataset.rot)
    }));
    const avatarCenter = document.getElementById("avatarCenter");

    let currentProgress = 0;
    let targetProgress = 0;
    let rafId = null;

    function render() {
      const diff = targetProgress - currentProgress;
      currentProgress += diff * SPRING_SPEED;
      if (Math.abs(diff) < 0.001) currentProgress = targetProgress;

      const eased = 1 - Math.pow(1 - currentProgress, 2.2);
      const mobileScale = window.innerWidth < 720 ? 0.55 : 1;
      const opacity = Math.max(0, 1 - Math.max(0, (currentProgress - 0.55) / 0.45));
      const pointer = opacity < 0.15 ? "none" : "auto";
      const scale = (1 - eased * 0.18).toFixed(3);

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const x = (item.dx * eased * mobileScale).toFixed(1);
        const y = (item.dy * eased * mobileScale).toFixed(1);
        const r = (item.rot * eased).toFixed(1);
        item.el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${r}deg) scale(${scale})`;
        item.el.style.opacity = opacity.toFixed(3);
        item.el.style.pointerEvents = pointer;
      }

      if (avatarCenter) {
        avatarCenter.style.transform = `scale(${(1 - eased * 0.04).toFixed(3)})`;
      }

      if (currentProgress !== targetProgress) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null; // Stops automatically once settled!
      }
    }

    function onScroll() {
      targetProgress = Math.min(Math.max(window.scrollY / SCATTER_SCROLL_RANGE, 0), 1);
      if (!rafId) rafId = requestAnimationFrame(render);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     5. ULTRA-LIGHTWEIGHT LIVE WALLPAPER PARTICLE CANVAS
     ======================================================================== */
  function initLiveWallpaper() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.getElementById("liveCanvas");
    const ctx = canvas.getContext("2d", { alpha: true });
    const html = document.documentElement;

    // Tweakable Settings
    const MAX_PARTICLES = 40;
    const PARTICLE_SPEED = 0.42;
    const LINK_DISTANCE_SQ = 130 * 130;
    const MOUSE_LINK_DIST_SQ = 145 * 145;

    let width = 0;
    let height = 0;
    let particles = [];
    let animId = null;
    let isPaused = false;
    const mouse = { x: -9999, y: -9999 };
    const isTouch = window.matchMedia("(pointer: coarse)").matches;

    function getPalette() {
      const isDark = html.getAttribute("data-theme") === "dark";
      return isDark
        ? {
            nodes: ["rgba(45, 212, 191, 0.50)", "rgba(56, 189, 248, 0.44)", "rgba(148, 163, 184, 0.36)"],
            lineColor: "rgba(45, 212, 191, 0.11)",
            mouseColor: "rgba(56, 189, 248, 0.20)"
          }
        : {
            nodes: ["rgba(13, 148, 136, 0.46)", "rgba(2, 132, 199, 0.42)", "rgba(71, 85, 105, 0.30)"],
            lineColor: "rgba(13, 148, 136, 0.13)",
            mouseColor: "rgba(2, 132, 199, 0.22)"
          };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      const count = Math.max(20, Math.min(MAX_PARTICLES, Math.floor((width * height) / 34000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * PARTICLE_SPEED,
        vy: (Math.random() - 0.5) * PARTICLE_SPEED,
        r: Math.random() * 1.4 + 1.1,
        c: Math.floor(Math.random() * 3)
      }));
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    if (!isTouch) {
      window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });
      window.addEventListener("mouseleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    // Automatically pause animation when switching browser tabs to save battery
    document.addEventListener("visibilitychange", () => {
      isPaused = document.hidden;
      if (!isPaused && !animId) animate();
    });

    function animate() {
      if (isPaused) {
        animId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const palette = getPalette();
      const len = particles.length;

      // Single batched path for connecting lines
      ctx.beginPath();
      ctx.strokeStyle = palette.lineColor;
      ctx.lineWidth = 1;

      for (let i = 0; i < len; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx = -p.vx;
        if (p.y < 0 || p.y > height) p.vy = -p.vy;

        for (let j = i + 1; j < len; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          if (dx * dx + dy * dy < LINK_DISTANCE_SQ) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      ctx.stroke();

      // Single batched path for mouse pointer connections (desktop only)
      if (!isTouch && mouse.x > -1000) {
        ctx.beginPath();
        ctx.strokeStyle = palette.mouseColor;
        ctx.lineWidth = 1;
        for (let i = 0; i < len; i++) {
          const p = particles[i];
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          if (dx * dx + dy * dy < MOUSE_LINK_DIST_SQ) {
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
          }
        }
        ctx.stroke();
      }

      // Draw particles
      for (let i = 0; i < len; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = palette.nodes[p.c];
        ctx.fill();
      }

      animId = requestAnimationFrame(animate);
    }

    resize();
    animate();
  }

  /* ========================================================================
     6. INTERACTIVE UI HELPERS (Progress Bar, Nav, Filters, Toast, Reveal)
     ======================================================================== */
  function initUIHelpers() {
    // GPU Scroll Progress Bar
    const scrollProgress = document.getElementById("scrollProgress");
    let progressTicking = false;
    window.addEventListener("scroll", () => {
      if (!progressTicking) {
        progressTicking = true;
        requestAnimationFrame(() => {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const ratio = docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0;
          scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
          progressTicking = false;
        });
      }
    }, { passive: true });

    // Active Nav Highlight via IntersectionObserver
    const navLinkMap = {};
    document.querySelectorAll(".nav-links a[href^='#']").forEach((a) => {
      navLinkMap[a.getAttribute("href").slice(1)] = a;
    });

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            Object.values(navLinkMap).forEach((link) => link.classList.remove("active"));
            const active = navLinkMap[entry.target.id];
            if (active) active.classList.add("active");
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((sec) => navObserver.observe(sec));

    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    // Project Category Filters
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.dataset.filter;
        projectCards.forEach((card) => {
          const categories = card.dataset.category.split(" ");
          card.classList.toggle("hidden", !(filter === "all" || categories.includes(filter)));
        });
      });
    });

    // Copy Email Button + Toast
    const copyBtn = document.getElementById("copyEmailBtn");
    const toast = document.getElementById("toast");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CFG.links.email);
        toast.textContent = `Email copied: ${CFG.links.email}`;
      } catch {
        toast.textContent = `Email: ${CFG.links.email}`;
      }
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2600);
    });

    // Scroll Reveal Animations
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     BOOT EVERYTHING IN ORDER (Render content FIRST, then wire animations!)
     ======================================================================== */
  renderPortfolio();
  initThemeAndStats();
  initTechScatter();
  initLiveWallpaper();
  initUIHelpers();
});