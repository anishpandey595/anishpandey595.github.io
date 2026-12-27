/* ==========================================================================
   Portfolio App — Draft 2 (Deep Hash Dossiers · Lightbox · Voice Chapters
   · Theme-Synced SVGs · Scroll-Spy · IST Clock · Command Palette)
   ========================================================================== */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  const root = document.documentElement;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  /* ------------------------------------------------------------------------
     Theme Engine (swaps CSS tokens + ALL dual-mode animated SVGs)
     ------------------------------------------------------------------------ */
  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem("akp-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  };

  const syncThemedImages = (theme) => {
    document.querySelectorAll("img[data-src-dark][data-src-light]").forEach((img) => {
      const next = theme === "dark" ? img.dataset.srcDark : img.dataset.srcLight;
      if (next && img.getAttribute("src") !== next) {
        img.setAttribute("src", next);
      }
    });
  };

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("akp-theme", theme); } catch {}
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "Light" : "Dark";
      btn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} theme`);
    }
    syncThemedImages(theme);
  };

  const toggleTheme = () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  };

  applyTheme(getInitialTheme());
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  /* ------------------------------------------------------------------------
     Live New Delhi (IST) Clock
     ------------------------------------------------------------------------ */
  const clockEl = document.getElementById("istClock");
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      clockEl.textContent = `DEL · ${fmt.format(new Date())} IST`;
    } catch {
      clockEl.textContent = "DEL · IST";
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  /* ------------------------------------------------------------------------
     Toast + 1-Click Copy Email
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DATA.owner.email);
      showToast(`Copied: ${DATA.owner.email}`);
    } catch {
      showToast(DATA.owner.email);
    }
  };

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", copyEmail);
  });

  /* ------------------------------------------------------------------------
     Scroll Progress Hairline & Scroll-Spy
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById("progressBar");
  const updateProgress = () => {
    if (!progressBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  ["work", "workshop", "about", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spyObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
     Mobile Nav Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  const closeDrawer = () => {
    if (!drawer || !menuBtn) return;
    drawer.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
  };
  menuBtn?.addEventListener("click", () => {
    const opening = drawer.hidden;
    drawer.hidden = !opening;
    menuBtn.setAttribute("aria-expanded", opening ? "true" : "false");
    menuBtn.textContent = opening ? "Close" : "Menu";
  });
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => closeDrawer());
  });

  /* ------------------------------------------------------------------------
     Render Homepage Sections
     ------------------------------------------------------------------------ */
  const telemetryEl = document.getElementById("telemetryStrip");
  if (telemetryEl) {
    telemetryEl.innerHTML = DATA.metrics.map((m) => `
      <div class="telemetry-cell">
        <span class="telemetry-label">${esc(m.label)}</span>
        <strong class="telemetry-value">${esc(m.value)}</strong>
        <span class="telemetry-sub">${esc(m.sub)}</span>
      </div>
    `).join("");
  }

  const flagshipsEl = document.getElementById("flagshipGrid");
  const flagships = DATA.projects.filter((p) => p.group === "flagship");
  if (flagshipsEl) {
    flagshipsEl.innerHTML = flagships.map((p) => {
      const mediaBadge = p.video
        ? (p.video.hasAudio ? `VOICE DEMO · ${p.video.durationLabel}` : `VIDEO DEMO · ${p.video.durationLabel}`)
        : `${p.gallery.length} PLATES`;
      return `
        <article class="flagship-card" data-slug="${esc(p.slug)}">
          <div class="card-media" data-open-project="${esc(p.slug)}" role="link" tabindex="0" aria-label="Open ${esc(p.title)} case study">
            <img src="${esc(p.heroImage)}" alt="${esc(p.heroAlt)}" loading="lazy" />
            <span class="card-media-badge">${esc(mediaBadge)}</span>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-num">${esc(p.id)} · ${esc(p.categoryLabel.toUpperCase())}</span>
              <span class="card-status">${esc(p.status)}</span>
            </div>
            <h3 class="card-title">${esc(p.title)}</h3>
            <p class="card-hook">${esc(p.hook)}</p>
            <div class="tag-row">
              ${p.stack.slice(0, 5).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            <div class="card-footer">
              <a class="btn btn-primary" href="#project/${esc(p.slug)}">Open Full Case Study &rarr;</a>
              <div class="card-links">
                ${p.links.slice(0, 2).map((l) => `<a class="text-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &nearr;</a>`).join("")}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  const ledgerEl = document.getElementById("workshopLedger");
  const workshop = DATA.projects.filter((p) => p.group === "workshop");
  if (ledgerEl) {
    ledgerEl.innerHTML = workshop.map((p) => `
      <button type="button" class="ledger-row" data-category="${esc(p.category)}" data-open-project="${esc(p.slug)}">
        <span class="ledger-num">${esc(p.id)}</span>
        <div>
          <h3 class="ledger-title">${esc(p.title)}</h3>
          <span class="ledger-kpi">${esc(p.kpi)}</span>
        </div>
        <p class="ledger-summary">${esc(p.hook)}</p>
        <span class="ledger-cta">Case Study &rarr;</span>
      </button>
    `).join("");
  }

  // Filter Pills
  document.querySelectorAll("[data-filter]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const f = pill.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === pill));
      document.querySelectorAll(".ledger-row").forEach((row) => {
        row.hidden = f !== "all" && row.dataset.category !== f;
      });
    });
  });

  /* ------------------------------------------------------------------------
     Keyboard Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCaption = document.getElementById("lightboxCaption");
  const lbCounter = document.getElementById("lightboxCounter");
  let lbItems = [];
  let lbIdx = 0;
  let lbLastFocus = null;
  let touchStartX = null;

  const renderLightbox = () => {
    const item = lbItems[lbIdx];
    if (!item || !lbImg || !lbCaption || !lbCounter) return;
    lbImg.src = item.src;
    lbImg.alt = item.caption || "Project screenshot";
    lbCaption.textContent = item.caption || "";
    lbCounter.textContent = `${lbIdx + 1} / ${lbItems.length}`;
  };

  const openLightbox = (items, startIdx = 0) => {
    if (!lightbox || !items || !items.length) return;
    lbLastFocus = document.activeElement;
    lbItems = items;
    lbIdx = Math.max(0, Math.min(items.length - 1, startIdx));
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("no-scroll");
    document.getElementById("lightboxClose")?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lbLastFocus && typeof lbLastFocus.focus === "function") lbLastFocus.focus();
  };

  const stepLightbox = (delta) => {
    if (!lbItems.length) return;
    lbIdx = (lbIdx + delta + lbItems.length) % lbItems.length;
    renderLightbox();
  };

  document.getElementById("lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => stepLightbox(1));
  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  lightbox?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });
  lightbox?.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    touchStartX = null;
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowRight") stepLightbox(1);
    else if (e.key === "ArrowLeft") stepLightbox(-1);
  });

  /* ------------------------------------------------------------------------
     Hash-Routed Deep Case Study Dossier (#project/<slug>)
     ------------------------------------------------------------------------ */
  const portfolioView = document.getElementById("portfolioView");
  const dossierView = document.getElementById("dossierView");
  let videoObserver = null;

  const stopActiveVideo = () => {
    if (videoObserver) {
      videoObserver.disconnect();
      videoObserver = null;
    }
    const v = dossierView?.querySelector("video");
    if (v) {
      v.pause();
      v.muted = true;
    }
  };

  const renderDossier = (slug) => {
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    if (idx === -1) return false;
    const p = DATA.projects[idx];
    const prevP = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextP = DATA.projects[(idx + 1) % DATA.projects.length];
    const theme = root.getAttribute("data-theme") || "dark";

    stopActiveVideo();
    closeDrawer();

    // Hero Media Stage
    let mediaStageHtml = "";
    if (p.video) {
      const chaptersHtml = (p.video.chapters || []).map((ch, i) => `
        <button type="button" class="chapter-btn${i === 0 ? " is-active" : ""}" data-seek="${ch.time}">
          ${esc(ch.label)} [${esc(ch.hint)}]
        </button>
      `).join("");

      const audioBtnHtml = p.video.hasAudio
        ? `<button type="button" class="audio-cta-btn" id="voiceUnmuteBtn" aria-pressed="false">Listen with Voice (EN + HI)</button>`
        : `<button type="button" class="icon-btn" id="playPauseBtn">Pause / Play</button>`;

      mediaStageHtml = `
        <div class="media-stage reg-frame">
          <video id="dossierVideo" src="${esc(p.video.src)}" poster="${esc(p.video.poster)}"
                 playsinline muted loop preload="metadata" controls></video>
          <div class="media-controls-bar">
            <div class="media-controls-left">
              ${audioBtnHtml}
              ${chaptersHtml}
            </div>
            <div class="media-controls-right">
              <span class="card-num">${esc(p.video.durationLabel)} · 1280×720</span>
            </div>
          </div>
        </div>
        <p class="media-caption">${esc(p.video.caption)}</p>
      `;
    } else if (p.heroImage) {
      mediaStageHtml = `
        <div class="media-stage reg-frame">
          <img src="${esc(p.heroImage)}" alt="${esc(p.heroAlt || p.title)}" data-open-lb="0" style="cursor:zoom-in;" />
        </div>
      `;
    }

    // Interactive Hybrid RAG Comparator
    const ragHtml = p.ragCompare ? `
      <div class="dossier-section">
        <span class="dossier-section-title">Interactive Gate Comparison</span>
        <div class="rag-compare">
          <div class="rag-tabs" role="tablist">
            <button type="button" class="rag-tab is-active" data-rag-mode="grounded" role="tab" aria-selected="true">01 Grounded Answer (Citations)</button>
            <button type="button" class="rag-tab" data-rag-mode="abstain" role="tab" aria-selected="false">02 Abstention Gate (Refusal)</button>
          </div>
          <div class="rag-compare-body">
            <div>
              <span id="ragStatusPill" class="rag-status-pill is-ok">${esc(p.ragCompare.grounded.badge)}</span>
              <p id="ragQueryText" style="margin:0 0 10px;font-weight:600;color:var(--ink);">"${esc(p.ragCompare.grounded.query)}"</p>
              <p id="ragRespText" style="margin:0;color:var(--ink-secondary);font-size:14.5px;">${esc(p.ragCompare.grounded.response)}</p>
            </div>
            <img id="ragCompareImg" class="rag-compare-img" src="${esc(p.ragCompare.grounded.image)}" alt="Hybrid RAG comparison view" />
          </div>
        </div>
      </div>
    ` : "";

    // Interactive ExpenseFlow Sample Parser
    const sampleHtml = p.sampleParser ? `
      <div class="dossier-section">
        <span class="dossier-section-title">Try Sample Hinglish Parse (Client-Side Preview)</span>
        <div class="sample-parser">
          <p style="margin:0 0 12px;color:var(--ink-muted);font-size:13px;">${esc(p.sampleParser.note)}</p>
          <div class="sample-buttons">
            ${p.sampleParser.samples.map((s, i) => `
              <button type="button" class="filter-pill${i === 0 ? " is-active" : ""}" data-sample-idx="${i}">
                "${esc(s.input.length > 36 ? s.input.slice(0, 36) + "…" : s.input)}"
              </button>
            `).join("")}
          </div>
          <pre id="sampleJsonOut" class="sample-json">${esc(JSON.stringify(p.sampleParser.samples[0].output, null, 2))}</pre>
        </div>
      </div>
    ` : "";

    // Gallery Thumbnail Strip
    const galleryHtml = (p.gallery && p.gallery.length) ? `
      <div class="dossier-section">
        <span class="dossier-section-title">Screenshot Plates (${p.gallery.length}) — Click for Fullscreen Lightbox</span>
        <div class="gallery-strip">
          ${p.gallery.map((g, i) => `
            <button type="button" class="thumb-btn" data-open-lb="${i}">
              <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" />
              <span class="thumb-caption">${esc(g.caption)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    ` : "";

    // Animated Theme-Synced Architecture SVG
    const archHtml = p.archSvg ? `
      <div class="dossier-section">
        <span class="dossier-section-title">System Architecture Diagram (Live Theme-Synced)</span>
        <div class="arch-frame">
          <img src="${esc(theme === "dark" ? p.archSvg.dark : p.archSvg.light)}"
               data-src-dark="${esc(p.archSvg.dark)}"
               data-src-light="${esc(p.archSvg.light)}"
               alt="${esc(p.archSvg.alt)}" />
        </div>
        <span class="diagram-pan-hint">&larr; Swipe horizontally to pan architecture diagram &rarr;</span>
      </div>
    ` : "";

    dossierView.innerHTML = `
      <div class="container">
        <div class="dossier-topbar">
          <a href="#work" class="btn btn-ghost" id="backToPortfolio">&larr; Back to Portfolio</a>
          <span class="card-num">DOSSIER ${esc(p.id)} / 0${DATA.projects.length} · ${esc(p.status.toUpperCase())}</span>
        </div>

        <header class="dossier-header">
          <div class="dossier-header-main">
            <span class="section-index">${esc(p.id)} · ${esc(p.categoryLabel)}</span>
            <h1 class="dossier-title">${esc(p.title)}</h1>
            <p class="dossier-subtitle">${esc(p.subtitle)}</p>
          </div>
          <div class="dossier-links">
            ${p.links.map((l) => `<a class="btn${l.primary ? " btn-primary" : ""}" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} &nearr;</a>`).join("")}
          </div>
        </header>

        ${mediaStageHtml}
        ${ragHtml}
        ${sampleHtml}
        ${galleryHtml}
        ${archHtml}

        <div class="dossier-body-grid">
          <div>
            <div class="writeup-block">
              <span class="dossier-section-title">01 · Problem &amp; Motivation</span>
              <p>${esc(p.dossier.problem)}</p>
            </div>
            <div class="writeup-block">
              <span class="dossier-section-title">02 · System Architecture &amp; Key Decisions</span>
              <p>${esc(p.dossier.architecture)}</p>
            </div>
            <div class="writeup-block">
              <span class="dossier-section-title">03 · Verified Capabilities</span>
              <ul class="writeup-list">
                ${p.dossier.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <aside>
            <div class="writeup-block tradeoff-box">
              <span class="dossier-section-title">04 · Honest Tradeoffs &amp; Limits</span>
              <ul class="writeup-list">
                ${p.dossier.tradeoffs.map((t) => `<li>${esc(t)}</li>`).join("")}
              </ul>
            </div>
            <div class="panel">
              <span class="dossier-section-title">05 · Stack &amp; Tooling</span>
              <div class="tag-row">
                ${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
              </div>
              <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line);">
                <span class="telemetry-label">KEY FACT</span>
                <strong style="font-family:var(--font-mono);font-size:13px;color:var(--ink);">${esc(p.kpi)}</strong>
              </div>
            </div>
          </aside>
        </div>

        <nav class="dossier-nav-footer" aria-label="Adjacent projects">
          <a class="dossier-nav-card" href="#project/${esc(prevP.slug)}">
            <span class="dossier-nav-dir">&larr; Previous Project</span>
            <span class="dossier-nav-title">${esc(prevP.id)} · ${esc(prevP.title)}</span>
          </a>
          <a class="dossier-nav-card align-right" href="#project/${esc(nextP.slug)}">
            <span class="dossier-nav-dir">Next Project &rarr;</span>
            <span class="dossier-nav-title">${esc(nextP.id)} · ${esc(nextP.title)}</span>
          </a>
        </nav>
      </div>
    `;

    // Wire video lazy IntersectionObserver + Mia voice / chapter controls
    const videoEl = document.getElementById("dossierVideo");
    if (videoEl) {
      if ("IntersectionObserver" in window) {
        videoObserver = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              videoEl.play().catch(() => {});
            } else {
              videoEl.pause();
            }
          });
        }, { threshold: 0.25 });
        videoObserver.observe(videoEl);
      }

      const unmuteBtn = document.getElementById("voiceUnmuteBtn");
      unmuteBtn?.addEventListener("click", () => {
        const willUnmute = videoEl.muted;
        videoEl.muted = !willUnmute;
        if (willUnmute) {
          videoEl.volume = 1.0;
          videoEl.play().catch(() => {});
          unmuteBtn.classList.add("is-unmuted");
          unmuteBtn.setAttribute("aria-pressed", "true");
          unmuteBtn.textContent = "Voice Active · Mute";
        } else {
          unmuteBtn.classList.remove("is-unmuted");
          unmuteBtn.setAttribute("aria-pressed", "false");
          unmuteBtn.textContent = "Listen with Voice (EN + HI)";
        }
      });

      const playPauseBtn = document.getElementById("playPauseBtn");
      playPauseBtn?.addEventListener("click", () => {
        if (videoEl.paused) videoEl.play().catch(() => {});
        else videoEl.pause();
      });

      const chapterBtns = [...dossierView.querySelectorAll(".chapter-btn")];
      chapterBtns.forEach((cb) => {
        cb.addEventListener("click", () => {
          const t = parseFloat(cb.dataset.seek || "0");
          videoEl.currentTime = t;
          videoEl.play().catch(() => {});
          chapterBtns.forEach((b) => b.classList.toggle("is-active", b === cb));
        });
      });
    }

    // Wire Hybrid RAG Interactive Compare
    if (p.ragCompare) {
      const tabs = [...dossierView.querySelectorAll("[data-rag-mode]")];
      const pill = document.getElementById("ragStatusPill");
      const qTxt = document.getElementById("ragQueryText");
      const rTxt = document.getElementById("ragRespText");
      const img = document.getElementById("ragCompareImg");
      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const mode = tab.dataset.ragMode;
          const entry = p.ragCompare[mode];
          if (!entry) return;
          tabs.forEach((t) => {
            const act = t === tab;
            t.classList.toggle("is-active", act);
            t.setAttribute("aria-selected", act ? "true" : "false");
          });
          if (pill) {
            pill.textContent = entry.badge;
            pill.className = "rag-status-pill " + (mode === "grounded" ? "is-ok" : "is-refused");
          }
          if (qTxt) qTxt.textContent = `"${entry.query}"`;
          if (rTxt) rTxt.textContent = entry.response;
          if (img) img.src = entry.image;
        });
      });
      img?.addEventListener("click", () => {
        if (p.gallery) {
          const found = p.gallery.findIndex((g) => img.getAttribute("src") === g.src);
          openLightbox(p.gallery, found >= 0 ? found : 0);
        }
      });
    }

    // Wire ExpenseFlow Sample Parser
    if (p.sampleParser) {
      const sBtns = [...dossierView.querySelectorAll("[data-sample-idx]")];
      const out = document.getElementById("sampleJsonOut");
      sBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.sampleIdx || "0", 10);
          const item = p.sampleParser.samples[i];
          if (!item || !out) return;
          sBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          out.textContent = JSON.stringify(item.output, null, 2);
        });
      });
    }

    // Wire Gallery Lightbox Triggers
    dossierView.querySelectorAll("[data-open-lb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.openLb || "0", 10);
        openLightbox(p.gallery || [], i);
      });
    });

    portfolioView.hidden = true;
    dossierView.hidden = false;
    document.title = `${p.title} — Anish Kumar Pandey`;
    window.scrollTo({ top: 0, behavior: "auto" });
    updateProgress();
    return true;
  };

  const showHome = (targetId = null) => {
    stopActiveVideo();
    dossierView.hidden = true;
    portfolioView.hidden = false;
    document.title = "Anish Kumar Pandey — AI Systems & Automation Engineer";
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 20);
      }
    }
    updateProgress();
  };

  const routeFromHash = () => {
    const raw = window.location.hash || "";
    if (raw.startsWith("#project/")) {
      const slug = raw.slice("#project/".length).trim();
      if (!renderDossier(slug)) {
        showHome("work");
        showToast("Project not found — showing Selected Works.");
      }
      return;
    }
    const sec = raw.replace("#", "");
    showHome(sec && ["work", "workshop", "about", "contact", "top"].includes(sec) ? sec : null);
  };

  window.addEventListener("hashchange", routeFromHash);

  document.addEventListener("click", (e) => {
    const cardTrigger = e.target.closest("[data-open-project]");
    if (cardTrigger) {
      window.location.hash = `#project/${cardTrigger.dataset.openProject}`;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.matches(".card-media[data-open-project]")) {
      window.location.hash = `#project/${e.target.dataset.openProject}`;
    }
  });

  // Wire Command Palette
  if (typeof window.initCommandPalette === "function") {
    window.initCommandPalette({
      toggleTheme,
      copyEmail,
      jumpToSection: (id) => {
        if (!dossierView.hidden) {
          window.location.hash = `#${id}`;
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  }

  // Subtle GPU-only reveal on scroll (elements already in view stay immediately visible)
  const revealEls = [...document.querySelectorAll(".flagship-card, .ledger-row, .panel")];
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "40px 0px 40px 0px" });
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal");
        revObs.observe(el);
      }
    });
  }

  // Initial route check (supports direct link refresh on #project/mia-desktop)
  routeFromHash();
})();
