/* ==========================================================================
   AI Engineer Portfolio — Rendering & Interactive Behavior
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA not found. Ensure data.js loads before script.js.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[ch]));
  }

  function safeUrl(url) {
    const raw = String(url ?? "").trim();
    if (!raw) return "";
    if (/^(https?:|mailto:|#)/i.test(raw) || /^[a-zA-Z0-9._/-]+$/.test(raw)) {
      return raw;
    }
    return "";
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     1. Populate Profile, Resume Links, Stats, About, Skills, Career, Contact
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — ${p.headline}`;

    $("#nav-brand-mark").textContent = p.initials;
    $("#nav-brand-name").textContent = p.name;
    $("#hero-status-text").textContent = p.statusText;
    $("#hero-name").textContent = p.name;
    $("#hero-tagline").textContent = p.tagline;

    $("#console-title").textContent = p.consoleTitle;
    $("#card-headline").textContent = p.headline;
    $("#card-location").textContent = p.location;
    $("#contact-email").textContent = p.email;
    $("#footer-brand-mark").textContent = p.initials;
    $("#footer-name").textContent = p.name;
    $("#footer-year").textContent = String(new Date().getFullYear());

    // Avatar image or initials fallback
    const avatarBox = $("#profile-avatar-box");
    const safeAvatar = safeUrl(p.avatarImage);
    if (safeAvatar) {
      const img = document.createElement("img");
      img.src = safeAvatar;
      img.alt = p.name;
      img.onerror = () => {
        avatarBox.innerHTML = `<span class="avatar-initials">${escapeHtml(p.initials)}</span>`;
      };
      avatarBox.innerHTML = "";
      avatarBox.appendChild(img);
    } else {
      $("#profile-initials").textContent = p.initials;
    }

    // Resume links (custom PDF if provided, else built-in printable resume.html)
    const resumeHref = safeUrl(p.customResumePdf) || "resume.html";
    const isCustomPdf = Boolean(safeUrl(p.customResumePdf));
    ["#nav-resume-btn", "#mobile-resume-btn", "#hero-resume-btn", "#contact-resume-btn"].forEach(
      (sel) => {
        const el = $(sel);
        if (!el) return;
        el.href = resumeHref;
        if (isCustomPdf) {
          el.setAttribute("download", "");
        } else {
          el.removeAttribute("download");
        }
      }
    );

    // Hero Console Telemetry & Domains
    const telemetry = [
      { key: "focus", val: p.currentFocus },
      { key: "experience", val: p.experienceLevel },
      { key: "availability", val: p.availability },
    ];
    $("#card-telemetry").innerHTML = telemetry
      .map(
        (row) => `
        <div class="telemetry-row">
          <span class="telemetry-key">${escapeHtml(row.key)}</span>
          <span class="telemetry-val">${escapeHtml(row.val)}</span>
        </div>`
      )
      .join("");

    $("#card-domains").innerHTML = (p.domains || [])
      .map((d) => `<span class="focus-chip">${escapeHtml(d)}</span>`)
      .join("");

    // Stack JSON panel
    const stackPreview = {
      engineer: p.name,
      role: p.headline,
      core_ml: ["PyTorch", "Transformers", "XGBoost", "Scikit-learn"],
      genai_serving: ["LangGraph", "vLLM", "Qdrant", "RAGAS"],
      mlops: ["Docker", "Kubernetes", "MLflow", "FastAPI"],
      status: "ready_for_inference",
    };
    $("#console-json").textContent = JSON.stringify(stackPreview, null, 2);

    // Social links in Hero & Contact
    const heroSocials = $("#hero-socials");
    const contactSocials = $("#contact-socials");
    const validSocials = (DATA.socials || []).filter((s) => safeUrl(s.url));

    heroSocials.innerHTML = validSocials
      .map(
        (s) => `
        <a href="${escapeHtml(safeUrl(s.url))}" class="social-pill" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(s.label)}</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </a>`
      )
      .join("");

    contactSocials.innerHTML = validSocials
      .map(
        (s) => `
        <a href="${escapeHtml(safeUrl(s.url))}" class="social-card-link" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(s.label)}</span>
          <span class="mono" style="font-size: 0.75rem; color: var(--text-muted);">${escapeHtml(s.handle || "Open")}</span>
        </a>`
      )
      .join("");
  }

  function renderStats() {
    $("#hero-stats").innerHTML = (DATA.stats || [])
      .map(
        (st) => `
        <div class="stat-card">
          <div class="stat-value">${escapeHtml(st.value)}</div>
          <div class="stat-label">${escapeHtml(st.label)}</div>
        </div>`
      )
      .join("");
  }

  function renderAbout() {
    const about = DATA.about;
    $("#about-bio").innerHTML = (about.paragraphs || [])
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    $("#about-highlights").innerHTML = (about.highlights || [])
      .map(
        (h) => `
        <div class="highlight-item">
          <span class="highlight-label">${escapeHtml(h.label)}</span>
          <span class="highlight-val">${escapeHtml(h.value)}</span>
        </div>`
      )
      .join("");

    $("#about-pillars").innerHTML = (about.pillars || [])
      .map(
        (pil, idx) => `
        <div class="pillar-card reveal" style="--delay: ${idx * 80}ms">
          <div class="pillar-top">
            <span class="pillar-num">${escapeHtml(pil.num)}</span>
            <h3 class="pillar-title">${escapeHtml(pil.title)}</h3>
          </div>
          <p class="pillar-desc">${escapeHtml(pil.desc)}</p>
        </div>`
      )
      .join("");
  }

  function getSkillIconSvg(kind) {
    const icons = {
      brain: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>`,
      sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>`,
      layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      terminal: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    };
    return icons[kind] || icons.terminal;
  }

  function renderSkills() {
    $("#skills-grid").innerHTML = (DATA.skills || [])
      .map(
        (cat, idx) => `
        <article class="skill-card reveal" style="--delay: ${idx * 75}ms">
          <div class="skill-card-head">
            <div>
              <h3 class="skill-title">${escapeHtml(cat.title)}</h3>
              <p class="skill-desc">${escapeHtml(cat.description)}</p>
            </div>
            <div class="skill-icon-box" aria-hidden="true">${getSkillIconSvg(cat.icon)}</div>
          </div>
          <div class="skill-chips">
            ${(cat.items || [])
              .map(
                (item) => `
                <span class="skill-chip">
                  <span>${escapeHtml(item.name)}</span>
                  ${item.tier ? `<span class="skill-tier">${escapeHtml(item.tier)}</span>` : ""}
                </span>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     2. Projects Grid, Filter Tabs, SVG Visual Headers & Architecture Modal
     ------------------------------------------------------------------------ */
  let activeCategory = "All";
  let lastFocusedEl = null;

  function buildBannerSvg(accent, seedIndex) {
    const palettes = {
      cyan: { c1: "#38bdf8", c2: "#0284c7", bg: "#081426" },
      indigo: { c1: "#818cf8", c2: "#4f46e5", bg: "#0d1028" },
      emerald: { c1: "#34d399", c2: "#059669", bg: "#071a18" },
    };
    const pal = palettes[accent] || palettes.cyan;
    const shift = (seedIndex % 3) * 28;
    return `
      <svg class="project-banner-svg" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="proj-grad-${seedIndex}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${pal.c1}" stop-opacity="0.22" />
            <stop offset="100%" stop-color="${pal.c2}" stop-opacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="400" height="140" fill="${pal.bg}" />
        <rect width="400" height="140" fill="url(#proj-grad-${seedIndex})" />
        <path d="M0 ${95 + (shift % 18)} Q 110 ${35 + shift}, 210 ${82} T 400 ${52 + (shift % 22)}" fill="none" stroke="${pal.c1}" stroke-opacity="0.4" stroke-width="1.6" />
        <path d="M0 ${118} Q 140 ${70}, 260 ${102} T 400 ${80}" fill="none" stroke="${pal.c2}" stroke-opacity="0.35" stroke-width="1.2" />
        <circle cx="${82 + shift}" cy="62" r="3" fill="${pal.c1}" fill-opacity="0.75" />
        <circle cx="${210}" cy="82" r="4" fill="${pal.c1}" fill-opacity="0.9" />
        <circle cx="${328 - shift / 2}" cy="58" r="3.5" fill="${pal.c2}" fill-opacity="0.85" />
      </svg>`;
  }

  function renderProjectFilters() {
    const categories = ["All", ...new Set((DATA.projects || []).map((p) => p.category))];
    const container = $("#project-filters");
    container.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${cat === activeCategory}"
        >
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    $$(".filter-btn", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderProjectFilters();
        renderProjectsGrid();
      });
    });
  }

  function renderProjectsGrid() {
    const grid = $("#projects-grid");
    const items = (DATA.projects || []).filter(
      (p) => activeCategory === "All" || p.category === activeCategory
    );

    if (!items.length) {
      grid.innerHTML = `<p style="color: var(--text-secondary);">No projects found in this category.</p>`;
      return;
    }

    grid.innerHTML = items
      .map((proj, idx) => {
        const gh = safeUrl(proj.githubUrl);
        const demo = safeUrl(proj.demoUrl);
        return `
          <article class="project-card">
            <div class="project-banner">
              ${buildBannerSvg(proj.accent, idx)}
              <div class="project-banner-top">
                <span class="project-cat">${escapeHtml(proj.category)}</span>
                <span class="project-year">${escapeHtml(proj.year)}</span>
              </div>
            </div>

            <div class="project-body">
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-summary">${escapeHtml(proj.summary)}</p>

              <div class="project-metrics">
                ${(proj.metrics || [])
                  .slice(0, 2)
                  .map(
                    (m) => `
                    <div class="metric-box">
                      <span class="metric-val">${escapeHtml(m.value)}</span>
                      <span class="metric-lbl">${escapeHtml(m.label)}</span>
                    </div>`
                  )
                  .join("")}
              </div>

              <div class="project-tags">
                ${(proj.tags || [])
                  .slice(0, 5)
                  .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
                  .join("")}
              </div>

              <div class="project-footer">
                <button type="button" class="btn btn-outline btn-sm open-modal-btn" data-project-id="${escapeHtml(proj.id)}">
                  Architecture Details
                </button>
                <div class="project-links">
                  ${
                    gh
                      ? `<a href="${escapeHtml(gh)}" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository for ${escapeHtml(proj.title)}" title="GitHub">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                        </a>`
                      : ""
                  }
                  ${
                    demo
                      ? `<a href="${escapeHtml(demo)}" class="icon-link" target="_blank" rel="noopener noreferrer" aria-label="Live demo for ${escapeHtml(proj.title)}" title="Live Demo">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </a>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    $$(".open-modal-btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId, btn));
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const project = (DATA.projects || []).find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedEl = triggerEl || document.activeElement;
    $("#modal-category").textContent = `${project.category} • ${project.year}`;
    $("#modal-title").textContent = project.title;

    const metricsHtml = (project.metrics || [])
      .map(
        (m) => `
        <div class="metric-box">
          <span class="metric-val">${escapeHtml(m.value)}</span>
          <span class="metric-lbl">${escapeHtml(m.label)}</span>
        </div>`
      )
      .join("");

    $("#modal-body").innerHTML = `
      <div class="project-metrics">${metricsHtml}</div>
      <div class="modal-block">
        <h4>Problem Statement</h4>
        <p>${escapeHtml(project.problem)}</p>
      </div>
      <div class="modal-block">
        <h4>System Architecture &amp; Modeling</h4>
        <p>${escapeHtml(project.architecture)}</p>
      </div>
      <div class="modal-block">
        <h4>Evaluation &amp; Impact</h4>
        <p>${escapeHtml(project.results)}</p>
      </div>
      <div class="modal-block">
        <h4>Tech Stack</h4>
        <div class="project-tags" style="margin-bottom: 0;">
          ${(project.tags || []).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </div>
    `;

    const gh = safeUrl(project.githubUrl);
    const demo = safeUrl(project.demoUrl);
    $("#modal-footer").innerHTML = `
      ${
        gh
          ? `<a href="${escapeHtml(gh)}" class="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">View Code on GitHub</a>`
          : ""
      }
      ${
        demo
          ? `<a href="${escapeHtml(demo)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Open Live Demo</a>`
          : ""
      }
      <button type="button" class="btn btn-ghost btn-sm" id="modal-done-btn">Close</button>
    `;

    const modal = $("#project-modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close-btn").focus();
    $("#modal-done-btn").addEventListener("click", closeProjectModal);
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function setupModalEvents() {
    const modal = $("#project-modal");
    $("#modal-close-btn").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Experience & Education
     ------------------------------------------------------------------------ */
  function renderCareer() {
    $("#experience-timeline").innerHTML = (DATA.experience || [])
      .map(
        (item) => `
        <article class="timeline-item">
          <div class="timeline-top">
            <h4 class="timeline-role">${escapeHtml(item.role)}</h4>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <p class="timeline-org">${escapeHtml(item.organization)}${item.location ? ` • ${escapeHtml(item.location)}` : ""}</p>
          <ul class="timeline-bullets">
            ${(item.highlights || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    $("#education-list").innerHTML = (DATA.education || [])
      .map(
        (edu) => `
        <article class="edu-card">
          <span class="edu-badge">${escapeHtml(edu.badge)}</span>
          <h4 class="edu-title">${escapeHtml(edu.title)}</h4>
          <p class="edu-org">${escapeHtml(edu.organization)}</p>
          <span class="edu-meta">${escapeHtml(edu.period)}</span>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. Interactive Console Card & CLI Terminal
     ------------------------------------------------------------------------ */
  function setupConsole() {
    const tabs = $$(".console-tab");
    const panels = {
      overview: $("#panel-overview"),
      stack: $("#panel-stack"),
      terminal: $("#panel-terminal"),
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const isMatch = t === tab;
          t.classList.toggle("active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        Object.entries(panels).forEach(([key, panel]) => {
          const show = key === target;
          panel.classList.toggle("active", show);
          panel.hidden = !show;
        });
      });
    });

    const out = $("#terminal-output");
    const p = DATA.profile;
    const responses = {
      whoami: `${p.name} — ${p.headline}\nLocation: ${p.location}\nStatus: ${p.statusText}`,
      skills: (DATA.skills || [])
        .map((c) => `• ${c.title}: ${c.items.slice(0, 4).map((i) => i.name).join(", ")}`)
        .join("\n"),
      impact: (DATA.stats || []).map((s) => `• ${s.value} — ${s.label}`).join("\n"),
      contact: `Email: ${p.email}\nTip: Scroll to #contact or click "View / Save CV" for the full resume.`,
    };

    function appendCmd(cmdName) {
      const cmdLabel = cmdName === "skills" ? "skills --top" : cmdName === "impact" ? "impact --metrics" : cmdName;
      const line = document.createElement("div");
      line.className = "term-line";
      line.innerHTML = `<div class="term-cmd">$ ${escapeHtml(cmdLabel)}</div><div class="term-out">${escapeHtml(
        responses[cmdName] || "Command not found."
      )}</div>`;
      out.appendChild(line);
      out.scrollTop = out.scrollHeight;
    }

    appendCmd("whoami");

    $$(".prompt-chip").forEach((btn) => {
      btn.addEventListener("click", () => appendCmd(btn.dataset.cmd));
    });
  }

  /* ------------------------------------------------------------------------
     5. Typing Role Animation
     ------------------------------------------------------------------------ */
  function setupTypingEffect() {
    const target = $("#typed-role");
    const roles = DATA.profile.typedRoles || [DATA.profile.headline];
    if (!target || !roles.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    target.textContent = roles[0];

    function tick() {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx -= 1;
        target.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 38);
      } else {
        charIdx += 1;
        target.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 68);
      }
    }

    setTimeout(tick, 2000);
  }

  /* ------------------------------------------------------------------------
     6. Contact Actions & Clipboard
     ------------------------------------------------------------------------ */
  function setupContact() {
    const email = DATA.profile.email;

    $("#copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard!");
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    function buildFormattedMessage() {
      const name = $("#sender-name").value.trim();
      const senderEmail = $("#sender-email").value.trim();
      const topic = $("#sender-topic").value;
      const message = $("#sender-message").value.trim();

      if (!name || !senderEmail || !message) {
        return { error: "Please fill in your name, email address, and message." };
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
        return { error: "Please enter a valid email address." };
      }

      const subject = `[Portfolio] ${topic} — ${name}`;
      const body = `Hi ${DATA.profile.name},\n\n${message}\n\nBest,\n${name}\n(${senderEmail})`;
      return { subject, body };
    }

    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const feedback = $("#form-feedback");
      const res = buildFormattedMessage();

      if (res.error) {
        feedback.textContent = res.error;
        feedback.style.color = "#fca5a5";
        return;
      }

      feedback.style.color = "var(--accent-emerald)";
      feedback.textContent = "Opening your default email client with the formatted message...";

      const mailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
        res.subject
      )}&body=${encodeURIComponent(res.body)}`;
      window.location.href = mailto;
    });

    $("#copy-message-btn").addEventListener("click", async () => {
      const feedback = $("#form-feedback");
      const res = buildFormattedMessage();
      if (res.error) {
        feedback.textContent = res.error;
        feedback.style.color = "#fca5a5";
        return;
      }
      const full = `To: ${email}\nSubject: ${res.subject}\n\n${res.body}`;
      try {
        await navigator.clipboard.writeText(full);
        feedback.style.color = "var(--accent-emerald)";
        feedback.textContent = "Formatted message copied! You can paste it directly into Gmail or LinkedIn.";
        showToast("Message copied to clipboard!");
      } catch {
        feedback.textContent = "Clipboard access unavailable — please use 'Open in Email Client'.";
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Navigation, Mobile Drawer & Scroll Reveal
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const navbar = $("#navbar");
    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");

    function updateNavbar() {
      navbar.classList.toggle("scrolled", window.scrollY > 18);
    }
    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();

    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      drawer.hidden = isOpen;
    });

    $$("a", drawer).forEach((link) => {
      link.addEventListener("click", () => {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.hidden = true;
      });
    });

    // Active section highlight
    const sections = ["about", "skills", "projects", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".nav-link");

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
              );
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  function setupRevealAnimations() {
    const targets = $$(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Lightweight Neural Particle Mesh Background
     ------------------------------------------------------------------------ */
  function setupNeuralCanvas() {
    const canvas = $("#neural-canvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;

    function initSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 24 : 44;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.5 + 1,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 145;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.14 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    initSize();
    draw();

    window.addEventListener("resize", initSize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(draw);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize Everything
     ------------------------------------------------------------------------ */
  renderProfile();
  renderStats();
  renderAbout();
  renderSkills();
  renderProjectFilters();
  renderProjectsGrid();
  renderCareer();
  setupConsole();
  setupTypingEffect();
  setupModalEvents();
  setupContact();
  setupNavigation();
  setupRevealAnimations();
  setupNeuralCanvas();
})();
