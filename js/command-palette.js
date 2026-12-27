/* ==========================================================================
   Editorial Command Palette (Ctrl+K / Cmd+K)
   Safe DOM construction — zero innerHTML injection on user query strings.
   ========================================================================== */

(() => {
  function initCommandPalette(api) {
    const palette = document.getElementById("cmdPalette");
    const input = document.getElementById("cmdInput");
    const listEl = document.getElementById("cmdList");
    if (!palette || !input || !listEl) return;

    let selectedIdx = 0;
    let filtered = [];
    let lastFocus = null;

    const getItems = () => {
      const D = window.PORTFOLIO_DATA;
      const projectItems = D.projects.map((p) => ({
        title: `${p.id} · ${p.title}`,
        sub: p.subtitle,
        kind: p.group === "flagship" ? "Case Study" : "Workshop",
        keywords: `${p.title} ${p.subtitle} ${p.hook} ${p.stack.join(" ")} ${p.slug}`.toLowerCase(),
        run: () => { window.location.hash = `#project/${p.slug}`; }
      }));

      const navItems = [
        { title: "Go to Selected Works", sub: "Flagship AI systems", kind: "Section", keywords: "work flagship projects home", run: () => api.jumpToSection("work") },
        { title: "Go to Workshop Ledger", sub: "Agents, automation & utilities", kind: "Section", keywords: "workshop ledger tools cli", run: () => api.jumpToSection("workshop") },
        { title: "Go to Approach & Active Focus", sub: "Engineering principles · Current work", kind: "Section", keywords: "about approach focus active work", run: () => api.jumpToSection("about") },
        { title: "Toggle Dark / Light Theme", sub: "Switch Obsidian Dark & Warm Paper Light", kind: "Action", keywords: "theme dark light obsidian paper mode", run: () => api.toggleTheme() },
        { title: "Copy Email Address", sub: D.owner.email, kind: "Action", keywords: "email contact copy mail", run: () => api.copyEmail() },
        { title: "Open GitHub Profile", sub: "github.com/anishpandey595", kind: "Link", keywords: "github code source repos", run: () => window.open(D.owner.github, "_blank", "noopener,noreferrer") },
        { title: "Open LinkedIn Profile", sub: "linkedin.com/in/anishpandey04", kind: "Link", keywords: "linkedin profile connect", run: () => window.open(D.owner.linkedin, "_blank", "noopener,noreferrer") },
        { title: "Open Hugging Face Model", sub: "expenseflow-qwen2.5-3b-upi-hinglish", kind: "Link", keywords: "huggingface hf model gguf qwen upi hinglish", run: () => window.open(D.owner.huggingface, "_blank", "noopener,noreferrer") },
        { title: "Open AskJimmy Live", sub: "askjimmy.me", kind: "Link", keywords: "askjimmy live chat gpu", run: () => window.open(D.owner.askjimmy, "_blank", "noopener,noreferrer") },
        { title: "Open ExpenseFlow Preview", sub: "expenseflow.askjimmy.me", kind: "Link", keywords: "expenseflow live preview finance", run: () => window.open(D.owner.expenseflow, "_blank", "noopener,noreferrer") },
        { title: "Open Hybrid RAG Live API", sub: "hybrid-abstention-rag.onrender.com", kind: "Link", keywords: "rag api render swagger live", run: () => window.open(D.owner.ragLive, "_blank", "noopener,noreferrer") }
      ];

      return [...projectItems, ...navItems];
    };

    const renderList = () => {
      listEl.textContent = "";
      if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "palette-empty";
        empty.textContent = "No matching commands or projects found.";
        listEl.appendChild(empty);
        return;
      }

      filtered.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "palette-item" + (idx === selectedIdx ? " is-selected" : "");
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", idx === selectedIdx ? "true" : "false");

        const left = document.createElement("div");
        const title = document.createElement("span");
        title.className = "palette-item-title";
        title.textContent = item.title;
        const sub = document.createElement("span");
        sub.className = "palette-item-sub";
        sub.textContent = item.sub;
        left.appendChild(title);
        left.appendChild(sub);

        const kind = document.createElement("span");
        kind.className = "palette-item-kind";
        kind.textContent = item.kind;

        btn.appendChild(left);
        btn.appendChild(kind);

        btn.addEventListener("click", () => {
          close();
          item.run();
        });
        btn.addEventListener("mouseenter", () => {
          selectedIdx = idx;
          updateSelectedClass();
        });
        listEl.appendChild(btn);
      });
    };

    const updateSelectedClass = () => {
      const items = listEl.querySelectorAll(".palette-item");
      items.forEach((el, idx) => {
        const active = idx === selectedIdx;
        el.classList.toggle("is-selected", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
        if (active) el.scrollIntoView({ block: "nearest" });
      });
    };

    const applyFilter = (query) => {
      const q = String(query || "").trim().toLowerCase();
      const all = getItems();
      if (!q) {
        filtered = all;
      } else {
        filtered = all.filter((item) => {
          const hay = `${item.title} ${item.sub} ${item.kind} ${item.keywords}`.toLowerCase();
          return q.split(/\s+/).every((term) => hay.includes(term));
        });
      }
      selectedIdx = 0;
      renderList();
    };

    const open = () => {
      lastFocus = document.activeElement;
      palette.hidden = false;
      document.body.classList.add("no-scroll");
      input.value = "";
      applyFilter("");
      setTimeout(() => input.focus(), 10);
    };

    const close = () => {
      if (palette.hidden) return;
      palette.hidden = true;
      document.body.classList.remove("no-scroll");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    };

    input.addEventListener("input", () => applyFilter(input.value));

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length > 0) {
          selectedIdx = (selectedIdx + 1) % filtered.length;
          updateSelectedClass();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length > 0) {
          selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
          updateSelectedClass();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selectedIdx]) {
          const target = filtered[selectedIdx];
          close();
          target.run();
        }
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.hidden) open();
        else close();
      } else if (e.key === "Escape" && !palette.hidden) {
        close();
      }
    });

    palette.querySelectorAll("[data-close-palette]").forEach((el) => {
      el.addEventListener("click", close);
    });

    document.querySelectorAll("[data-open-palette]").forEach((el) => {
      el.addEventListener("click", open);
    });

    return { open, close };
  }

  window.initCommandPalette = initCommandPalette;
})();
