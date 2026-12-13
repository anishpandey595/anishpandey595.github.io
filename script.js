(() => {
  const ARCH_DETAILS = {
    "hybrid-rag": {
      title: "Hybrid Abstention RAG API — Architecture",
      flow: "Query -> BM25 + FAISS/NumPy -> Reciprocal Rank Fusion (RRF)\n  -> Layer 1 Gate (top-1 coverage + dense floor)\n  -> Layer 2 Gate (evidence sufficiency) -> ANSWER | ABSTAIN",
      highlights: [
        "0.0% hallucination rate & 100.0% abstention F1 across 64 evaluation queries.",
        "2.95 ms P50 / 5.26 ms P95 local retrieval latency.",
        "Dockerized FastAPI on Render with GitHub Actions pytest + container health CI (162 tests)."
      ]
    },
    "langgraph-mcp": {
      title: "LangGraph + Custom MCP Career Agent — Architecture",
      flow: "POST /agent/run -> ingest_jd (MCP) -> call_mcp_matcher (MCP)\n  -> confidence_router:\n     >=75% AUTO_DRAFT -> finalize_packet\n     45-74% RETRY_ENRICH (max 2) -> HUMAN_REVIEW (interrupt)\n     <45% REJECT_LOW_FIT",
      highlights: [
        "Custom JSON-RPC 2.0 MCP Server exposing 5 deterministic career/ATS tools.",
        "Stateful LangGraph MemorySaver checkpoints with /agent/resume/{thread_id} HITL gate.",
        "159 automated pytest cases + GitHub Actions Docker build & /agent/run smoke test."
      ]
    },
    "slm-finetune": {
      title: "UPI & Hinglish SLM Fine-Tuning (Qwen2.5-3B QLoRA)",
      flow: "Synthetic PII-Free Generator (1,200 Train / 200 Hard Eval)\n  -> T4 Unsloth 4-bit QLoRA (r=16, lora_alpha=16)\n  -> HF: anish595/expenseflow-qwen2.5-3b-upi-hinglish (1.93 GB q4_k_m GGUF + LoRA)",
      highlights: [
        "Real eval (n=200): 100.0% JSON validity, 78.0% Exact Match (+61.5 pp vs 16.5% Regex), 97.0% Amount Accuracy, 85.83% Merchant F1, 79.54% Category F1.",
        "Published LoRA (120 MB), q4_k_m GGUF (1.93 GB), and Ollama Modelfile on HuggingFace.",
        "155 automated pytest cases covering schema repair, dataset leakage, evaluator & notebook AST."
      ]
    },
    "expenseflow": {
      title: "ExpenseFlow AI v2.3 — Open-Core Architecture",
      flow: "Android NotificationListenerService -> Kotlin Deterministic Parser\n  -> 6h WorkManager Watchdog -> Flutter Local Ledger\n  -> Cloudflare Worker AI Gatekeeper -> Zero-Secret Drive Sync",
      highlights: [
        "969 Flutter tests + 180 Kotlin JUnit tests verified in CI.",
        "Deterministic local brand/SMS parsing before optional Cloudflare Worker AI escalation.",
        "Core application repository remains strictly private/closed-source."
      ]
    },
    "askjimmy": {
      title: "AskJimmy + Kaggle T4 GPU Backend",
      flow: "React 19 SPA (GitHub Pages) -> Cloudflare Worker Proxy\n  -> BYOK Providers (Gemini / Groq / NIM) or Kaggle Dual-T4 GPU\n  -> Sanitized Google Drive Backup (API Keys Stripped)",
      highlights: [
        "Client-side sanitizeBackupPayload() strips all BYOK & tunnel keys before Drive upload.",
        "Supports remote Kaggle T4 GPU inference servers alongside cloud BYOK APIs."
      ]
    },
    "career-autopilot": {
      title: "Career Autopilot Job Scraper — Architecture",
      flow: "ATS/RSS Job Radar -> SQLite Dedup & Matcher\n  -> Jinja2 + Headless Edge 1-Page ATS PDF Renderer\n  -> Two-Way Google Sheets/Drive Sync + Gmail Classifier",
      highlights: [
        "578 automated pytest cases across resume matching, job radar, LinkedIn & Gmail bridges.",
        "Automated 8:00 AM Windows Task Scheduler pipeline with lockfile protection."
      ]
    },
    "streamclips": {
      title: "StreamClips AI Video Pipeline",
      flow: "Long-Form Video -> faster-whisper Local Transcript\n  -> Audio/Chat Peak Scoring -> FFmpeg CPU libx264 9:16 Crop\n  -> Remotion / HyperFrames Overlays",
      highlights: [
        "Engineered for CPU-only libx264 encoding on 8 GB RAM hardware (zero GPU required).",
        "Generates ready-to-post vertical clips with word-level captions."
      ]
    },
    "win-utils": {
      title: "Windows System Utilities",
      flow: "QuickShot (C# .NET 4 Tray) | RAM Guard (Python Win32 Tray)\n  | C: Drive Cleaner (Python + PowerShell 5.1 Quarantine)",
      highlights: [
        "100% offline deterministic desktop utilities with zero telemetry.",
        "Reversible quarantine and NTFS junction/denylist guardrails in C: Drive Cleaner."
      ]
    }
  };

  // Filter buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        card.hidden = target !== "all" && !cats.includes(target);
      });
    });
  });

  // Copy contact email
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied: " + email;
        setTimeout(() => { copyBtn.textContent = orig; }, 2000);
      } catch {
        window.location.href = "mailto:" + email;
      }
    });
  }

  // Architecture modal
  const modal = document.getElementById("archModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModal = () => { if (modal) modal.hidden = true; };

  document.querySelectorAll("[data-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = ARCH_DETAILS[btn.dataset.arch];
      if (!info || !modal || !modalTitle || !modalBody) return;
      modalTitle.textContent = info.title;
      modalBody.innerHTML =
        "<pre>" + info.flow.replace(/</g, "&lt;") + "</pre>" +
        "<ul>" + info.highlights.map((h) => "<li>" + h + "</li>").join("") + "</ul>";
      modal.hidden = false;
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
