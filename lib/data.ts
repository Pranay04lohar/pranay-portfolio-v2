export const meta = {
  name: "Pranay Lohar",
  title: "AI Systems Engineer",
  tagline: "I build production AI systems — not demos.",
  positioning:
    "SDE building LLM pipelines, RAG systems, and agentic architectures that ship to production.",
  email: "loharpranay10@gmail.com",
  github: "https://github.com/Pranay04lohar",
  linkedin: "https://www.linkedin.com/in/pranay-lohar-2230b8249/",
  twitter: "https://x.com/PranayLohar04",
  resume:
    "https://drive.google.com/file/d/1hez5PwC4AilPT7bBtaAPPkUDpshJ9n1t/view?usp=drive_link",
};

export const stats = [
  { value: "40%", label: "LLM reliability improvement" },
  { value: "80%", label: "Inference latency reduction" },
  { value: "100+", label: "Leads automated per day" },
  { value: "3", label: "Live production deployments" },
];

export const experience = [
  {
    company: "Bespoke Technology",
    client: "Nurix AI",
    role: "Software Development Engineer Intern",
    period: "Jan 2026 – Present",
    location: "Bengaluru, India",
    bullets: [
      "Architected end-to-end conversational AI voice agents integrating STT, LLM, and TTS pipelines across 4 production APIs (Deepgram, ElevenLabs, GPT-4.1 mini, MS Dynamics 365) for fully autonomous outbound call workflows.",
      "Designed and deployed serverless Python automation pipelines on AWS Lambda, handling pre-call lead enrichment and post-call CRM updates with sub-second trigger latency.",
      "Improved LLM agent reliability by ~40% through systematic prompt optimization and API integration testing across multi-turn voice interaction scenarios.",
      "Delivered a fully automated outreach pipeline eliminating 100% of manual sales data entry, processing 100+ outbound leads/day over 3 months.",
    ],
    tags: ["LLM Orchestration", "AWS Lambda", "Deepgram", "ElevenLabs", "GPT-4.1", "CRM Automation"],
  },
];

export const projects = [
  {
    id: "geollm",
    name: "GeoLLM",
    tagline: "Natural language → satellite maps + geospatial analysis",
    period: "Aug 2025",
    status: "live" as const,
    liveUrl: "https://geo-llm-eosin.vercel.app/",
    githubUrl: "https://github.com/Pranay04lohar/geo_llm",
    stack: [
      "FastAPI", "Next.js", "SentenceTransformers", "FAISS",
      "Redis", "Google Earth Engine", "MapLibre", "Azure Container Apps",
    ],
    metrics: [
      { value: "<30s", label: "Query to map (city-scale ROI)" },
      { value: "4", label: "GEE analysis types" },
      { value: "35k km²", label: "Max supported ROI" },
    ],
    problem:
      "Satellite analysis (NDVI, LST, land-cover, water) requires GIS skills and Earth Engine code. Environmental reports live in separate PDFs. Two disjoint workflows for non-GIS analysts.",
    approach:
      "Single FastAPI monolith with 4 internal modules communicating via direct Python imports (zero inter-service HTTP). A Core LLM Agent runs hierarchical intent classification — top-level GEE vs Search, then GEE sub-classifier for NDVI/LST/LULC/Water. Results stream live via SSE with chain-of-thought steps.",
    architecture: `User Query
    └─ LocationParser (LLM NER + Nominatim geocoding)
         └─ IntentClassifier
              ├─ Top-level: GEE vs SEARCH (LLM + keyword fallback)
              └─ GEE sub-classifier: NDVI / LST / LULC / Water
                   └─ ServiceDispatcher
                        ├─ GEE Service → tile URL + stats (Google Earth Engine)
                        ├─ RAG Store → FAISS IndexFlatIP + Redis TTL
                        └─ Search → Nominatim + Tavily fallback`,
    tradeoffs: [
      {
        decision: "Monolith over microservices",
        why: "Zero inter-service HTTP latency; direct Python imports. Shared app state (RAGStore, GEE client) initialized once. Single deploy unit.",
        cost: "Can't independently scale GPU-bound RAG from I/O-bound GEE path.",
      },
      {
        decision: "SSE over WebSockets",
        why: "One-way stream; simpler auth and CORS; built-in reconnection; works through proxies with anti-buffering headers.",
        cost: "Azure buffering required explicit X-Accel-Buffering: no + periodic heartbeats + partial-chunk reassembly on client.",
      },
      {
        decision: "FAISS IndexFlatIP per session",
        why: "Per-user data is small; exact search is fast; no training step. Privacy: uploads stay scoped to their session.",
        cost: "Doesn't scale to shared corpora. Mitigated with Redis TTL + background eviction every 5 min.",
      },
    ],
    codeSnippet: {
      label: "Hierarchical intent routing with deterministic fallback",
      lang: "python",
      code: `# Two-stage classification: cheap top-level first, GEE sub-class only when needed
class IntentClassifier:
    async def classify_intent(self, query: str) -> IntentResult:
        try:
            # LLM call with strict JSON schema, temperature=0.1
            result = await self._llm_classify(query, schema=TOP_LEVEL_SCHEMA)
            intent = TopLevelIntent(result["intent"])
        except (JSONDecodeError, LLMError):
            # Deterministic fallback — keyword list never fails
            intent = self._keyword_fallback(query)

        if intent == TopLevelIntent.GEE:
            gee_intent = await self._gee_subclassifier(query)
            return IntentResult(intent, gee_intent)
        return IntentResult(intent)`,
    },
  },
  {
    id: "prompt2shell",
    name: "Prompt2Shell",
    tagline: "Fine-tuned Phi-3-mini that converts plain English to shell commands",
    period: "Jul 2025",
    status: "live" as const,
    liveUrl: "https://prompt2shell.vercel.app/",
    githubUrl: "https://github.com/Pranay04lohar/CLI-Agent",
    stack: [
      "FastAPI", "Phi-3-mini (3.8B)", "QLoRA", "Hugging Face",
      "Modal (GPU)", "llama.cpp / GGUF", "React", "Vite", "Render",
    ],
    metrics: [
      { value: "30%", label: "Shell command accuracy over baseline" },
      { value: "80%", label: "Inference latency reduction" },
      { value: "3.8B", label: "Parameter model, QLoRA fine-tuned" },
    ],
    problem:
      "People remember what they want ('find files >100MB') not the exact CLI syntax. Generic LLMs return explanations and multi-command blocks. The product needs one clean, copy-ready command.",
    approach:
      "Fine-tuned Phi-3-mini via QLoRA (frozen base weights + low-rank adapters, quantized VRAM footprint). Served as GGUF via llama.cpp on Modal GPU autoscaling. FastAPI backend either proxies to Modal or falls back to local HF model + LoRA adapter for dev.",
    architecture: `React UI (Vercel)
    └─ POST /generate → FastAPI Backend (Render)
         ├─ Remote path: proxy to Modal GPU endpoint
         │    └─ llama.cpp GGUF inference
         │         └─ strict system prompt: "Output ONLY the command"
         │         └─ first-line extraction + strip fences/backticks
         └─ Local fallback: HF model + LoRA adapter
              └─ chat template + extraction pipeline`,
    tradeoffs: [
      {
        decision: "Modal + GGUF over Transformers in backend",
        why: "GPU autoscaling isolates heavy inference from API server. GGUF + llama.cpp is fast and resource-efficient.",
        cost: "Cold start ~40-60s on first request. Mitigated with frontend 'warming up' hint.",
      },
      {
        decision: "QLoRA over full fine-tuning",
        why: "Frozen base weights + low-rank adapters; quantized base reduces VRAM needs massively. Same task performance at a fraction of compute.",
        cost: "Adapter merging complexity; inference path differs from vanilla transformers.",
      },
      {
        decision: "One command output constraint",
        why: "Product goal is predictability: one clean command, low friction, copy-ready. LLM verbosity is the enemy here.",
        cost: "Multi-step tasks can't fit the format. Acknowledged limitation — scoped as a suggestion tool, not an executor.",
      },
    ],
    codeSnippet: {
      label: "Modal GPU inference with strict output contract",
      lang: "python",
      code: `@modal.web_endpoint(method="POST")
def generate(item: dict) -> dict:
    prompt = item["prompt"]
    response = llm.create_chat_completion(
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},  # "Output ONLY the command..."
            {"role": "user", "content": prompt},
        ],
        temperature=0.1,
        max_tokens=128,
    )
    raw = response["choices"][0]["message"]["content"]
    # Deterministic extraction: first non-empty line, strip fences/backticks
    command = raw.strip().splitlines()[0].strip().lstrip("\`").rstrip("\`")
    return {"response": command}`,
    },
  },
  {
    id: "rezscan",
    name: "RezScan",
    tagline: "Semantic ATS — SBERT-powered resume ranking vs job descriptions",
    period: "2025",
    status: "live" as const,
    liveUrl: "https://rezscan.vercel.app/",
    githubUrl: "https://github.com/Pranay04lohar/RezScan",
    stack: [
      "Flask", "Sentence-BERT (all-MiniLM-L6-v2)", "spaCy", "NLTK",
      "React", "TypeScript", "Docker", "Azure Container Apps",
    ],
    metrics: [
      { value: "384-dim", label: "SBERT embedding space" },
      { value: "2", label: "Similarity metrics (cosine + euclidean)" },
      { value: "1–3", label: "Azure Container App replicas (autoscale)" },
    ],
    problem:
      "Traditional ATS is keyword-based — it fails when JD and resume use different wording for the same concept ('built REST APIs' vs 'developed RESTful services'). False negatives and false positives at scale.",
    approach:
      "Encode JD once, batch-encode all resumes with SBERT all-MiniLM-L6-v2 (384-dim). Rank by average of cosine similarity (angle) and euclidean-based similarity (1/(1+L2)) for robust scoring. Skill extraction combines spaCy NER (PRODUCT/ORG/LANGUAGE entities) with a curated keyword dictionary.",
    architecture: `POST /api/match (multipart: JD + N resumes)
    └─ FileHandler → temp dir (cleaned in finally)
    └─ DocumentParser → PDF (PyPDF2) / DOCX
         └─ _fix_spaced_text heuristic (>70% single-char lines → rejoin)
    └─ BatchProcessor → lowercase, strip URLs/emails, POS-aware WordNet lemmatize
    └─ SimilarityEngine → SBERT encode → cosine + euclidean → combined rank
    └─ SkillExtractor → spaCy NER + keyword dict → matching/missing/extra skills
    └─ JSON: ranking_summary + matches[] + skill_match + stats`,
    tradeoffs: [
      {
        decision: "SBERT over TF-IDF or vanilla BERT",
        why: "SBERT is fine-tuned on NLI/STS with a siamese network — embeddings are semantically meaningful under cosine similarity. Vanilla BERT [CLS] isn't optimized for this.",
        cost: "Heavier than TF-IDF. Mitigated: all-MiniLM-L6-v2 is ~80MB, fast on CPU.",
      },
      {
        decision: "Average cosine + euclidean as ranking score",
        why: "Cosine ignores magnitude (good for topic direction); euclidean is magnitude-aware. Averaging smooths over-/under-estimation from either metric alone.",
        cost: "Pragmatic heuristic — could be formalized with a learned linear model over both.",
      },
      {
        decision: "PyPDF2 + spaced-text heuristic",
        why: "PyPDF2 occasionally extracts glyphs as single-char tokens. Heuristic: if >70% of tokens on a line are single chars, rejoin them.",
        cost: "Known weakness. pdfplumber or PyMuPDF would be the v2 upgrade.",
      },
    ],
    codeSnippet: {
      label: "Dual-metric similarity with semantic explanations",
      lang: "python",
      code: `def compute_similarity(self, jd_embedding, resume_embeddings):
    cosine_scores = cosine_similarity([jd_embedding], resume_embeddings)[0]
    euclidean_dists = euclidean_distances([jd_embedding], resume_embeddings)[0]
    euclidean_scores = 1 / (1 + euclidean_dists)  # map to (0, 1]
    combined = (cosine_scores + euclidean_scores) / 2

    results = []
    for i, score in enumerate(combined):
        results.append({
            "rank": 0,  # filled after sort
            "cosine": round(float(cosine_scores[i]), 4),
            "euclidean": round(float(euclidean_scores[i]), 4),
            "combined": round(float(score), 4),
            "explanation": self._explain(score),
        })
    return sorted(results, key=lambda x: x["combined"], reverse=True)`,
    },
  },
];

export const skills = [
  {
    category: "LLM & Agentic Systems",
    depth: "core",
    items: [
      "LLM Orchestration", "LangChain", "RAG pipelines",
      "Prompt Engineering", "Intent Classification", "SSE Streaming",
      "Multi-turn Agents", "QLoRA fine-tuning",
    ],
  },
  {
    category: "ML & Embeddings",
    depth: "core",
    items: [
      "SentenceTransformers (SBERT)", "FAISS", "Hugging Face",
      "PyTorch", "Scikit-learn", "spaCy", "NLTK", "NLP (BERT/SBERT)",
    ],
  },
  {
    category: "Backend & APIs",
    depth: "core",
    items: [
      "Python", "FastAPI", "Flask", "REST APIs",
      "PostgreSQL", "Redis", "Docker",
    ],
  },
  {
    category: "Cloud & Infra",
    depth: "applied",
    items: [
      "AWS Lambda", "Azure Container Apps", "Modal (GPU Serverless)",
      "Vercel", "Render", "Git",
    ],
  },
  {
    category: "Frontend",
    depth: "familiar",
    items: [
      "React", "Next.js", "TypeScript", "Tailwind CSS", "MapLibre GL",
    ],
  },
];

export const terminalCommands: Record<string, string> = {
  help: `Available commands:
  whoami        — who is Pranay
  experience    — current role + impact
  projects      — list all projects
  project <id>  — detail for geollm | prompt2shell | rezscan
  skills        — tech stack by category
  contact       — get in touch
  clear         — clear terminal`,

  whoami: `Pranay Lohar
  Role    : SDE Intern @ Bespoke Technology (client: Nurix AI)
  Focus   : LLM pipelines, RAG systems, agentic AI
  Location: Bengaluru, India
  Motto   : Ship production systems, not demos.`,

  experience: `Bespoke Technology / Nurix AI  [Jan 2026 – Present]
  ─ Voice AI agent: STT + LLM + TTS across 4 production APIs
  ─ AWS Lambda pipelines: sub-second trigger latency
  ─ LLM reliability: +40% via prompt optimization
  ─ Outreach automation: 100+ leads/day, 0 manual data entry`,

  projects: `ID            Name          Status   Stack highlight
  ──────────────────────────────────────────────────────
  geollm        GeoLLM        live     FastAPI, FAISS, GEE, SSE
  prompt2shell  Prompt2Shell  live     QLoRA, Modal GPU, Phi-3-mini
  rezscan       RezScan       live     SBERT, spaCy, Azure`,

  "project geollm": `GeoLLM — Geospatial Analytics REST API Platform
  Problem : Satellite analysis locked behind GIS code + separate PDF workflows
  Approach: Hierarchical LLM intent routing → GEE | RAG | Search
  Key tech: FastAPI monolith, FAISS+Redis per-session RAG, SSE streaming
  Metrics : <30s query→map (city ROI), 35k km² max, 4 GEE analysis types
  Live    : https://geo-llm-eosin.vercel.app/`,

  "project prompt2shell": `Prompt2Shell — NLP-to-Shell Command API
  Problem : People know what they want, not the exact CLI syntax
  Approach: QLoRA fine-tuned Phi-3-mini, GGUF on Modal GPU, strict output contract
  Key tech: FastAPI + Modal GPU + llama.cpp, multi-platform deploy
  Metrics : +30% shell accuracy over baseline, -80% inference latency
  Live    : https://prompt2shell.vercel.app/`,

  "project rezscan": `RezScan — Semantic ATS
  Problem : Keyword ATS misses semantically equivalent phrasing
  Approach: SBERT embeddings, dual-metric ranking, spaCy skill extraction
  Key tech: Flask, all-MiniLM-L6-v2, Docker, Azure Container Apps
  Metrics : 384-dim embedding space, autoscale 1–3 replicas
  Live    : https://rezscan.vercel.app/`,

  skills: `LLM & Agentic   : LLM Orchestration, LangChain, RAG, Prompt Eng, QLoRA
  ML & Embeddings : SBERT, FAISS, Hugging Face, PyTorch, spaCy, NLTK
  Backend & APIs  : Python, FastAPI, Flask, Redis, PostgreSQL, Docker
  Cloud & Infra   : AWS Lambda, Azure Container Apps, Modal, Vercel
  Frontend        : React, Next.js, TypeScript, Tailwind, MapLibre`,

  contact: `Email   : loharpranay10@gmail.com
  GitHub  : https://github.com/Pranay04lohar
  LinkedIn: https://www.linkedin.com/in/pranay-lohar-2230b8249/
  Twitter : https://x.com/PranayLohar04`,
};
