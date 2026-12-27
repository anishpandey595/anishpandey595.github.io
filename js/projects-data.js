/* ==========================================================================
   Verified Portfolio Data — Grounded 100% in staged READMEs & live audits.
   ZERO hallucinated metrics, zero private/closed-source repository links.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  owner: {
    name: "Anish Kumar Pandey",
    monogram: "AKP",
    role: "AI Systems & Automation Engineer — Python, FastAPI & Flutter",
    email: "anishpandey595@gmail.com",
    github: "https://github.com/anishpandey595",
    linkedin: "https://www.linkedin.com/in/anishpandey04",
    huggingface: "https://huggingface.co/anish595/expenseflow-qwen2.5-3b-upi-hinglish",
    askjimmy: "https://askjimmy.me",
    expenseflow: "https://expenseflow.askjimmy.me",
    ragLive: "https://hybrid-abstention-rag.onrender.com",
    location: "New Delhi, India",
    status: "Open to AI/ML & Python/Backend Internships · 2027 Grad"
  },

  metrics: [
    { label: "AUTOMATED TESTS", value: "2,190+", sub: "Flutter · Kotlin · pytest" },
    { label: "LIVE DEPLOYMENTS", value: "4", sub: "Web · Render · HF · Pages" },
    { label: "SHIPPED SYSTEMS", value: "8", sub: "4 Flagships · 4 Workshop" },
    { label: "SECRET / PII LEAKS", value: "0", sub: "Audit-gated & BYOK" }
  ],

  projects: [
    {
      id: "01",
      slug: "askjimmy",
      group: "flagship",
      category: "ai-agents",
      categoryLabel: "AI & Agents",
      title: "AskJimmy",
      subtitle: "Uncensored Multi-Model AI Workspace",
      status: "Live Web App",
      kpi: "BYOK · Dual-T4 GPU",
      hook: "One clean bring-your-own-key workspace replacing five tabs—fast math and code rendering, client-side PDF export, Cloudflare Worker proxy, and optional Kaggle Dual-T4 open-weight GPU models.",
      stack: ["React 19", "TypeScript", "Vite 6", "Tailwind 4", "Cloudflare Workers", "Kaggle Dual-T4"],
      heroImage: "assets/media/askjimmy/askjimmy-hero.png",
      heroAlt: "AskJimmy multi-model AI chat workspace interface",
      video: {
        src: "assets/media/askjimmy/askjimmy-demo.mp4",
        poster: "assets/media/askjimmy/askjimmy-hero.png",
        hasAudio: false,
        durationLabel: "0:17",
        caption: "Live workspace walkthrough: structured code, math rendering, model switching, and PDF export."
      },
      gallery: [
        { src: "assets/media/askjimmy/askjimmy-hero.png", caption: "Main AskJimmy workspace with calm dark reading ergonomics" },
        { src: "assets/media/askjimmy/askjimmy-structured-output.png", caption: "Structured SQL and technical code output with syntax highlighting" },
        { src: "assets/media/askjimmy/askjimmy-actions-export.png", caption: "Client-side PDF reading/export actions and response toolbar" },
        { src: "assets/media/askjimmy/askjimmy-model-switcher.png", caption: "Instant provider & model switching without losing conversation history" }
      ],
      archSvg: {
        dark: "assets/svg/askjimmy-arch-dark.svg",
        light: "assets/svg/askjimmy-arch-light.svg",
        alt: "AskJimmy architecture flow from React 19 client through Cloudflare Worker to multi-provider API and Kaggle Dual-T4 GPU"
      },
      links: [
        { label: "Live App", url: "https://askjimmy.me", primary: true },
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/jimmy-website-chatbot" }
      ],
      dossier: {
        problem: "Switching between AI providers usually means juggling tabs, losing chat history, or paying for wrappers that hide how prompts and keys are routed. AskJimmy puts cloud APIs and self-hosted open-weight models behind one transparent BYOK workspace.",
        architecture: "A React 19 + TypeScript + Vite 6 single-page app talks through a lightweight Cloudflare Worker proxy (Wrangler 4) for clean CORS and streaming without storing user prompts. Optional self-hosted scripts under kaggle/jimmy-uncensored-gpu/ spin up an open-weight Dual-T4 GPU backend.",
        capabilities: [
          "First-class technical rendering with highlight.js syntax highlighting, KaTeX math, and GitHub-flavored tables (remark-gfm).",
          "Client-side PDF reading and clean document export via pdfjs-dist and jspdf.",
          "Bring-Your-Own-Key security: keys remain in local browser settings, and sanitizeBackupPayload() strips BYOK and tunnel keys before Google Drive backup.",
          "Mid-chat switching between cloud BYOK providers and remote Kaggle Dual-T4 open-weight sessions."
        ],
        tradeoffs: [
          "BYOK required: users supply their own provider keys or Kaggle GPU session—no hosted paid billing layer.",
          "Kaggle T4 sessions are ephemeral and require a quick restart after idle timeout."
        ]
      }
    },
    {
      id: "02",
      slug: "mia-desktop",
      group: "flagship",
      category: "desktop-cli",
      categoryLabel: "Desktop & CLI",
      title: "Mia Desktop",
      subtitle: "Bilingual Hindi & English Voice Companion",
      status: "Windows 10/11 Release",
      kpi: "WebRTC AEC3 · EN + HI Voice",
      hook: "A lightweight local-first 2D Windows companion that hears you clearly over music or YouTube, switches smoothly between English and Hindi, and controls Windows apps safely with an instant Esc kill-switch.",
      stack: ["Python", "PySide6 Fluent UI", "Gemini Live", "WebRTC AEC3", "Sherpa-ONNX", "Windows UIA", "DPAPI"],
      heroImage: "assets/media/mia-desktop/mia-desktop-hero.png",
      heroAlt: "Mia Desktop Studio and 2D voice companion on Windows",
      video: {
        src: "assets/media/mia-desktop/mia-desktop-demo.mp4",
        poster: "assets/media/mia-desktop/mia-desktop-hero.png",
        hasAudio: true,
        durationLabel: "0:22",
        caption: "Real recorded session with clean English & Hindi voice audio — click Listen with Voice to unmute.",
        chapters: [
          { label: "01 English → Notepad", time: 0.0, hint: "0:00" },
          { label: "02 Hindi Conversation", time: 8.1, hint: "0:08" }
        ]
      },
      gallery: [
        { src: "assets/media/mia-desktop/mia-desktop-hero.png", caption: "Mia Desktop Studio (PySide6 Fluent UI) and floating 2D companion" },
        { src: "assets/media/mia-desktop/mia-desktop-control.png", caption: "Voice-commanded Windows Notepad automation via guarded UI Automation" },
        { src: "assets/media/mia-desktop/mia-desktop-bilingual.png", caption: "Natural Hindi + English code-switching conversation mid-session" }
      ],
      archSvg: {
        dark: "assets/svg/mia-desktop-arch-dark.svg",
        light: "assets/svg/mia-desktop-arch-light.svg",
        alt: "Mia Desktop pipeline: Mic + WASAPI AEC3 to Sherpa-ONNX wake word to Gemini Live bilingual stream to guarded Windows UI Automation"
      },
      links: [
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/mia-desktop", primary: true },
        { label: "Releases", url: "https://github.com/anishpandey595/mia-desktop/releases" }
      ],
      dossier: {
        problem: "Most desktop voice assistants break the moment music plays on your speakers or when you code-switch naturally between English and Hindi. Mia solves acoustic echo locally and wraps Windows UI control behind strict safety guards.",
        architecture: "WASAPI loopback feeds speaker reference audio into real-time WebRTC AEC3 before reaching a local int8 Sherpa-ONNX 'Hey Mia' keyword spotter. Bidirectional Gemini Live streaming handles EN/HI speech and barge-in, dispatching validated actions to Windows UI Automation with DPAPI-encrypted key storage.",
        capabilities: [
          "Hands-free voice without headphones using system-wide WebRTC AEC3 + WASAPI loopback echo cancellation.",
          "Natural bilingual English + Hindi voice conversation with instant barge-in and local 'Hey Mia' wake word.",
          "Guarded desktop actions: opens apps, types notes, navigates #32770 Save/Open dialogs, and renders numbered UI overlays.",
          "Safety-first control: instant Esc kill-switch, mouse-takeover protection, and per-user Windows DPAPI vault (secrets.bin)."
        ],
        tradeoffs: [
          "Windows 10/11 only because it binds directly to WASAPI loopback, Windows UI Automation, and DPAPI.",
          "Wake word and AEC3 run locally, while bidirectional voice streaming requires your own Gemini API key.",
          "Portable .exe release is unsigned (Windows SmartScreen prompts once on first launch; source build script included)."
        ]
      }
    },
    {
      id: "03",
      slug: "expenseflow",
      group: "flagship",
      category: "mobile-edge",
      categoryLabel: "Mobile & Edge",
      title: "ExpenseFlow AI & Edge SLM",
      subtitle: "Voice-First Hinglish Personal Finance + Qwen2.5-3B QLoRA",
      status: "Private Beta · SLM Open",
      kpi: "78.0% Exact (+61.5 pp) · 97.0% Amount",
      hook: "Parses Indian bank/UPI notifications locally in Kotlin and logs casual Hinglish voice entries ('metro 200 aur chai 20') with an editable preview. Mobile app stays in private beta; the 1.93 GB Qwen2.5-3B GGUF model is open on Hugging Face.",
      stack: ["Flutter", "Kotlin", "Qwen2.5-3B QLoRA", "GGUF q4_k_m", "Pydantic v2", "Cloudflare Workers", "Firebase"],
      heroImage: "assets/media/expenseflow/expenseflow-showcase-trio.png",
      heroAlt: "ExpenseFlow AI mobile interface showcase trio",
      video: {
        src: "assets/media/expenseflow/expenseflow-demo.mp4",
        poster: "assets/media/expenseflow/expenseflow-showcase-trio.png",
        hasAudio: false,
        durationLabel: "0:12",
        caption: "Voice-to-ledger walkthrough: Hinglish voice input parsed into an editable preview before commit."
      },
      gallery: [
        { src: "assets/media/expenseflow/expenseflow-showcase-trio.png", caption: "ExpenseFlow AI v2.3 overview — voice capture, editable preview, and cycle dashboard" },
        { src: "assets/media/expenseflow/expenseflow-voice-input.png", caption: "Natural Hinglish voice expense capture screen" },
        { src: "assets/media/expenseflow/expenseflow-editable-preview.png", caption: "Editable structured preview before anything touches your ledger" },
        { src: "assets/media/expenseflow/expenseflow-cycle-dashboard.png", caption: "Salary-cycle budget dashboard with calm visual pacing" },
        { src: "assets/media/expenseflow/expenseflow-category-split.png", caption: "Category breakdown across everyday Indian spending" },
        { src: "assets/media/expenseflow/expenseflow-velocity-feed.png", caption: "Recent spending velocity and transaction ledger feed" },
        { src: "assets/media/expenseflow/benchmark_comparison.png", caption: "Held-out eval (n=200): Regex baseline vs fine-tuned Qwen2.5-3B QLoRA" }
      ],
      archSvg: {
        dark: "assets/svg/expenseflow-arch-dark.svg",
        light: "assets/svg/expenseflow-arch-light.svg",
        alt: "ExpenseFlow Edge SLM pipeline: UPI SMS/Voice to deterministic regex trap guard to Qwen2.5-3B QLoRA GGUF to Pydantic v2 strict JSON"
      },
      links: [
        { label: "App Preview", url: "https://expenseflow.askjimmy.me", primary: true },
        { label: "Hugging Face Model", url: "https://huggingface.co/anish595/expenseflow-qwen2.5-3b-upi-hinglish" },
        { label: "Public SLM Repo", url: "https://github.com/anishpandey595/expenseflow-slm-finetune" }
      ],
      sampleParser: {
        note: "Interactive client-side sample preview illustrating ExpenseExtraction schema output (no live LLM request).",
        samples: [
          {
            input: "kal raat zomato pe 450 uda diye gpay se",
            output: { is_transaction: true, type: "debit", amount: 450.0, currency: "INR", merchant: "Zomato", category: "Food", payment_mode: "UPI", confidence: 0.96 }
          },
          {
            input: "metro 200 aur chai 20",
            output: [
              { is_transaction: true, type: "debit", amount: 200.0, currency: "INR", merchant: "Metro", category: "Transport", payment_mode: "UPI", confidence: 0.94 },
              { is_transaction: true, type: "debit", amount: 20.0, currency: "INR", merchant: "Chai", category: "Food", payment_mode: "Cash/UPI", confidence: 0.91 }
            ]
          },
          {
            input: "Your OTP for Rs. 1,499 purchase is 482910. Do not share.",
            output: { is_transaction: false, type: "ignore", reason: "Deterministic OTP/promo trap guard (0.12 ms)", confidence: 1.0 }
          }
        ]
      },
      dossier: {
        problem: "Manual expense trackers fail within days because typing every ₹20 chai or UPI debit feels like homework. At the same time, sending personal bank SMS text straight to cloud LLMs creates privacy and latency costs.",
        architecture: "The mobile app (private beta, 969 Flutter + 180 Kotlin JUnit tests) parses bank notifications locally via Kotlin NotificationListenerService and a 6h WorkManager watchdog. The open-source SLM pipeline pairs a 0.12 ms regex trap pre-filter with a 4-bit Unsloth QLoRA Qwen2.5-3B model (1.93 GB q4_k_m GGUF) and Pydantic v2 JSON repairer.",
        capabilities: [
          "Held-out eval (n=200): 100.0% JSON validity, 78.0% Exact Match (+61.5 pp vs 16.5% regex), 97.0% Amount Accuracy, 85.83% Merchant F1, 79.54% Category F1.",
          "Published LoRA adapter (120 MB), q4_k_m GGUF (1.93 GB), and Ollama Modelfile on Hugging Face.",
          "Explicitly trained to ignore OTPs, promotional alerts ('@ Rs. 69'), and balance checks.",
          "155 automated pytest cases covering schema repair, dataset leakage checks, evaluator, and notebook AST."
        ],
        tradeoffs: [
          "Core mobile app source remains in Private Beta / closed-source; only the SLM fine-tuning pipeline and weights are public.",
          "Dataset of 1,400 train/eval rows is synthetically generated to remain 100% PII-free; rare regional bank templates may need extra examples.",
          "Deterministic regex rules still outperform the 3B model on pure OTP traps at 0.12 ms—always keep the rule guard in front."
        ]
      }
    },
    {
      id: "04",
      slug: "hybrid-abstention-rag",
      group: "flagship",
      category: "ai-agents",
      categoryLabel: "AI & Agents",
      title: "Hybrid Abstention RAG",
      subtitle: "Citation-Grounded Q&A Engine with 2-Layer Gate",
      status: "Live Render API",
      kpi: "0.0% Hallucination · 100% F1",
      hook: "Combines BM25 lexical matching, FAISS/NumPy dense search, RRF fusion, and a two-layer abstention gate so it cites exact passages when evidence is solid—and refuses cleanly when the answer isn't there.",
      stack: ["FastAPI", "BM25", "FAISS / NumPy", "RRF", "Docker CI", "pytest"],
      heroImage: "assets/media/hybrid-rag/hybrid-rag-01-grounded-query.png",
      heroAlt: "Hybrid Abstention RAG grounded answer with exact citations",
      gallery: [
        { src: "assets/media/hybrid-rag/hybrid-rag-01-grounded-query.png", caption: "Grounded query returning exact cited passages from the knowledge base" },
        { src: "assets/media/hybrid-rag/hybrid-rag-03-abstention-gate.png", caption: "Abstention gate cleanly refusing an unsupported out-of-scope query" },
        { src: "assets/media/hybrid-rag/hybrid-rag-02-overview.png", caption: "Multi-chunk specification retrieval overview interface" },
        { src: "assets/media/hybrid-rag/hallucination_vs_abstention.png", caption: "Hallucination vs abstention rate comparison across 64 evaluation queries" },
        { src: "assets/media/hybrid-rag/confusion_matrix.png", caption: "Abstention gate confusion matrix (zero false answers on unanswerable set)" }
      ],
      archSvg: {
        dark: "assets/svg/hybrid-rag-arch-dark.svg",
        light: "assets/svg/hybrid-rag-arch-light.svg",
        alt: "Hybrid Abstention RAG pipeline: Injection filter to BM25 + FAISS RRF to 2-layer abstention gate to cited answer or clean refusal"
      },
      ragCompare: {
        grounded: {
          badge: "ANSWER · CITATIONS VERIFIED",
          query: "What is the abstention behavior when a query lacks supporting evidence?",
          response: "Layer 1 checks rerank confidence, term coverage, and score gaps before generation. Layer 2 verifies numeric fidelity and sentence overlap, returning a clean refusal instead of guessing when evidence falls short.",
          image: "assets/media/hybrid-rag/hybrid-rag-01-grounded-query.png"
        },
        abstain: {
          badge: "ABSTAIN_UNGROUNDED · REFUSED",
          query: "Out-of-scope or unsupported question not present in the indexed corpus",
          response: "No answer fabricated. The 2-layer gate flags insufficient retrieval coverage / ungrounded claims and returns an explicit abstention with transparent diagnostic scores.",
          image: "assets/media/hybrid-rag/hybrid-rag-03-abstention-gate.png"
        }
      },
      links: [
        { label: "Live Render API", url: "https://hybrid-abstention-rag.onrender.com", primary: true },
        { label: "Swagger /docs", url: "https://hybrid-abstention-rag.onrender.com/docs" },
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/hybrid-abstention-rag" }
      ],
      dossier: {
        problem: "Naive RAG always returns top-k chunks even for completely off-topic questions—and the LLM cheerfully invents a plausible answer. This engine refuses to guess when evidence isn't in the corpus.",
        architecture: "Queries pass through a prompt-injection pre-gate before parallel BM25 + FAISS/NumPy bigram TF-IDF retrieval fused via Reciprocal Rank Fusion (RRF). Layer 1 verifies top-1 coverage and dense score floors; Layer 2 checks numeric fidelity and sentence overlap before returning cited extractive synthesis or clean refusal.",
        capabilities: [
          "0.0% hallucination rate and 100.0% abstention F1 across 64 evaluation queries.",
          "2.95 ms P50 / 5.26 ms P95 local retrieval latency with zero heavy neural embedding downloads.",
          "Runs 100% zero-key out of the box via extractive citation synthesis; optional GROQ_API_KEY / GEMINI_API_KEY with automatic extractive fallback.",
          "Dockerized FastAPI service on Render with 162 pytest cases and GitHub Actions container health CI."
        ],
        tradeoffs: [
          "Render free-tier instance sleeps when idle (~30s cold start on first request).",
          "Uses lightweight bigram TF-IDF + FAISS/NumPy instead of heavy neural embedding models to boot fast on low-RAM hardware, trading deep paraphrase recall for predictable sub-6 ms latency."
        ]
      }
    },
    {
      id: "05",
      slug: "langgraph-mcp-career-agent",
      group: "workshop",
      category: "ai-agents",
      categoryLabel: "AI & Agents",
      title: "LangGraph + MCP Career Agent",
      subtitle: "Stateful MCP JSON-RPC 2.0 + HITL Interrupts",
      status: "Docker CI Green",
      kpi: "5 MCP Tools · 159 pytest",
      hook: "Custom Python MCP JSON-RPC 2.0 server paired with a stateful LangGraph StateGraph featuring bounded retries, confidence routing, and human-in-the-loop approval interrupts.",
      stack: ["LangGraph", "MCP JSON-RPC 2.0", "FastAPI", "Docker", "pytest"],
      archSvg: {
        dark: "assets/svg/langgraph-mcp-arch-dark.svg",
        light: "assets/svg/langgraph-mcp-arch-light.svg",
        alt: "LangGraph MCP Career Agent workflow with confidence routing and HITL interrupt"
      },
      links: [
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/langgraph-mcp-career-agent", primary: true }
      ],
      dossier: {
        problem: "Agentic demos often suffer from runaway loops or invent candidate qualifications when fit scores are borderline. This workflow separates deterministic MCP tools from bounded stateful orchestration.",
        architecture: "mcp_server/server.py exposes 5 deterministic ATS tools over both stdio and POST /mcp/call. agent/graph.py routes >=75% matches to AUTO_DRAFT, 45–74% matches to bounded keyword enrichment (max 2) + interrupt(thread_id) human review, and <45% matches to REJECT_LOW_FIT.",
        capabilities: [
          "5 clean MCP tools: parse_job_description, score_resume_fit, tailor_resume_bullets, audit_ats_compliance, draft_outreach_note.",
          "Stateful LangGraph MemorySaver checkpoints with /agent/resume/{thread_id} HITL gate.",
          "Runs zero-key on CPU; optional Groq/Gemini key only for outreach polish.",
          "159 automated pytest cases + GitHub Actions Docker build & smoke test."
        ],
        tradeoffs: [
          "Uses in-memory MemorySaver checkpoints by default, so paused HITL threads reset on restart.",
          "Deterministic skill matching favors transparency over fuzzy semantic synonyms."
        ]
      }
    },
    {
      id: "06",
      slug: "career-autopilot",
      group: "workshop",
      category: "ai-agents",
      categoryLabel: "AI & Agents",
      title: "Career Autopilot",
      subtitle: "Automated Job Radar & ATS Matching Pipeline",
      status: "8:00 AM Automated",
      kpi: "24+ ATS Feeds · 578 pytest",
      hook: "Local-first career cockpit automating 90% of daily job prep while keeping 100% of final applications human—ATS/RSS scraping, locked-fact 1-page PDFs, and Sheets/Gmail sync.",
      stack: ["Python", "SQLite", "Pydantic v2", "Google Apps Script", "rclone"],
      gallery: [
        { src: "assets/media/workshop/career-autopilot-mindmap.png", caption: "Career Autopilot end-to-end local-first pipeline mindmap" }
      ],
      links: [
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/career-autopilot-jobscraper", primary: true }
      ],
      dossier: {
        problem: "Reckless auto-apply bots spam recruiters and fabricate resume claims. Career Autopilot focuses on free-to-apply direct ATS boards, frozen verified facts, and zero-RAM cloud tracking.",
        architecture: "Polls Himalayas, Remotive, Jobicy, Working Nomads, Arbeitnow, plus 24 Greenhouse/Lever/Ashby feeds into SQLite. Frozen Pydantic v2 LockedFacts guarantees zero invented bullets while headless Edge + pypdf verify 1-page PDF output. Unified Google Apps Script syncs a 4-tab master sheet with Drive and Gmail.",
        capabilities: [
          "Filters out paywalled boards automatically and deduplicates in SQLite.",
          "578 automated pytest cases across matching, radar, LinkedIn drafter, and Gmail bridges.",
          "Automated 8:00 AM Windows Task Scheduler pipeline with lockfile protection."
        ],
        tradeoffs: [
          "Headless PDF rendering expects Microsoft Edge and Task Scheduler targets Windows (core Python scraper runs cross-platform).",
          "Requires one-time rclone + Apps Script setup for live two-way Google Drive & Sheets sync."
        ]
      }
    },
    {
      id: "07",
      slug: "quick-shot",
      group: "workshop",
      category: "desktop-cli",
      categoryLabel: "Desktop & CLI",
      title: "QuickShot",
      subtitle: "Instant ~32 KB Native Windows Screenshot Utility",
      status: "v1.0.0 Release",
      kpi: "~32 KB Native · Alt+Q",
      hook: "Pure C# .NET Framework 4 Windows screenshot tool—zero Python, zero Electron, zero bloat. One taskbar click or Alt+Q copies a crisp PNG to clipboard and Pictures\\Screenshots.",
      stack: ["C#", ".NET Framework 4", "WinForms", "Win32 Global Hotkey"],
      links: [
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/quick-shot", primary: true },
        { label: "Releases", url: "https://github.com/anishpandey595/quick-shot/releases" }
      ],
      dossier: {
        problem: "Heavy screenshot suites keep background services running and eat RAM on 8 GB laptops when all you need is an instant full-screen capture.",
        architecture: "Single-file C# WinForms utility compiled with Windows' built-in .NET Framework 4 csc.exe into an ~32 KB executable supporting both 1-click taskbar capture and --tray single-instance Alt+Q hotkey mode.",
        capabilities: [
          "DPI-aware PNG saved as QuickShot_yyyyMMdd_HHmmss.png and copied to clipboard immediately.",
          "Synthesizes a subtle shutter sound in memory and flashes a click-through tint after the frame is saved.",
          "Compiles from source in ~1 second via build.bat."
        ],
        tradeoffs: [
          "Windows 10/11 only and full-screen capture only (intentionally omits annotation editors to stay ~32 KB).",
          "Unsigned binary; compile directly from QuickShot.cs to bypass SmartScreen prompt."
        ]
      }
    },
    {
      id: "08",
      slug: "ram-guard",
      group: "workshop",
      category: "desktop-cli",
      categoryLabel: "Desktop & CLI",
      title: "RAM Guard",
      subtitle: "Lightweight Windows Memory Monitor & Guard",
      status: "v1.0.0 Release",
      kpi: "3-Mode Guard · Zero Telemetry",
      hook: "Offline Windows GUI and system-tray memory watchdog for low-RAM laptops—trims idle background launchers while strictly protecting editors, browsers, and system processes.",
      stack: ["Python", "Tkinter", "Win32 Tray", "PyInstaller"],
      links: [
        { label: "Source (GitHub)", url: "https://github.com/anishpandey595/ram-guard", primary: true },
        { label: "Releases", url: "https://github.com/anishpandey595/ram-guard/releases" }
      ],
      dossier: {
        problem: "On an 8 GB laptop, idle game launchers and background updaters silently consume memory right when you're compiling or running local inference.",
        architecture: "Local Python + Tkinter desktop watchdog with Win32 tray integration, saving preferences in config.json (plus git-ignored config.local.json overrides) with --minimized startup support.",
        capabilities: [
          "3-mode setup wizard: Minimal / Safe (82% threshold), AI & Dev (75%, protects editors/browsers/AI runtimes), or Fully Custom.",
          "Tray controls for instant Clean RAM Now and Pause / Resume.",
          "Zero login, zero network calls, zero telemetry."
        ],
        tradeoffs: [
          "Windows-only due to Win32 tray integration and .exe process matching.",
          "Unsigned PyInstaller build prompts SmartScreen once; running python ram_guard.py runs cleanly from source."
        ]
      }
    }
  ]
};
