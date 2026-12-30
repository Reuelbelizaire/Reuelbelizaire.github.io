// ============================================================
// 1. PROJECT DATA (Add future projects right here!)
// ============================================================
const PROJECTS = [
  {
    id: "k12",
    featured: true,
    category: "sql",
    badge: "SQL · 3D WebGL",
    accent: "#38bdf8",
    title: "K-12 Spatial Education Observatory",
    hook: "7,726+ school districts linked to test if spending drives scores.",
    summary: "Normalized 3NF PostgreSQL database in Supabase joining federal NCES F-33 finance records with EDFacts assessments, paired with a FastAPI + Three.js 3D U.S. map and ROI scatter cube.",
    receipt: "Key finding: ~52.2% of total district expenditure reaches direct classroom instruction ($9,760/pupil), and classroom budget share correlates more strongly with proficiency than raw total spending alone.",
    stack: ["PostgreSQL (3NF)", "Supabase", "FastAPI", "Three.js", "SQLAlchemy", "Python"],
    repo: "https://github.com/Reuelbelizaire/k12-district",
    images: [
      { src: "assets/k12/Screenshot%202026-12-23%20011743.png", caption: "3D National U.S. Map" },
      { src: "assets/k12/Screenshot%202026-12-23%20011808.png", caption: "State Drill-Down View" },
      { src: "assets/k12/Screenshot%202026-12-23%20011838.png", caption: "3D ROI Scatter Cube" },
      { src: "assets/k12/Screenshot%202026-12-23%20011901.png", caption: "ROI Cluster Orbit" }
    ]
  },
  {
    id: "sanctuary",
    featured: false,
    category: "ai",
    badge: "Applied AI · Local-First",
    accent: "#10b981",
    title: "The Sanctuary — Senior DS Mentor LLM",
    hook: "A fine-tuned mentor LLM that runs locally first.",
    summary: "Custom Qwen open-weight model fine-tuned with Unsloth (QLoRA SFT + DPO), served via FastAPI with 3-tier routing (Local RTX 3060 → OpenRouter Free → DeepSeek) and persistent Supabase memory inside an interactive 2D pixel-art workspace.",
    receipt: "Architecture: Hybrid local-first fallback eliminates downtime when the local GPU is offline while keeping conversation memory synced across devices in Supabase.",
    stack: ["Unsloth", "QLoRA + DPO", "llama.cpp", "FastAPI", "Supabase", "HTML5 Canvas"],
    repo: "https://github.com/Reuelbelizaire/unsloth-mentor-llm",
    images: [
      { src: "assets/sanctuary/Screenshot%202026-12-23%20004900.png", caption: "Spring / Normal Theme" },
      { src: "assets/sanctuary/Screenshot%202026-12-23%20005023.png", caption: "Autumn Theme" },
      { src: "assets/sanctuary/Screenshot%202026-12-23%20005049.png", caption: "Winter Theme" }
    ]
  },
  {
    id: "wildtrack",
    featured: false,
    category: "ai",
    badge: "Python · Geospatial",
    accent: "#34d399",
    title: "WildTrack Biodiversity Explorer",
    hook: "Live global wildlife telemetry with AI field briefings.",
    summary: "Ingests live GPS-tagged occurrences from the GBIF REST API into Supabase, surfacing a 3D orthographic globe with density halos, biome/trophic treemaps, and DeepSeek conservation briefings.",
    receipt: "Data pipeline: Paginated Supabase queries handle growing sighting counts while resolving common names to canonical taxonomic keys and deduplicating observations.",
    stack: ["Python", "Streamlit", "Plotly 3D", "Supabase", "GBIF API", "DeepSeek SDK"],
    repo: "https://github.com/Reuelbelizaire/biodiversity_explorer",
    images: [
      { src: "assets/wildtrack/Screenshot%202026-12-23%20011113.png", caption: "Global Telemetry Map" },
      { src: "assets/wildtrack/Screenshot%202026-12-23%20011402.png", caption: "Biome & Habitat Treemap" },
      { src: "assets/wildtrack/Screenshot%202026-12-23%20011438.png", caption: "Field Report & Photo Profile" }
    ]
  },
  {
    id: "nfl",
    featured: false,
    category: "stats",
    badge: "R · Econometrics",
    accent: "#f59e0b",
    title: "NFL Crowd Bias & Referee Econometrics",
    hook: "Using empty 2020 stadiums as a natural experiment on refs.",
    summary: "Modeled 2018–2022 nflverse play-by-play data in R, splitting fouls into discretionary judgment calls versus procedural crowd-noise penalties across 265 games.",
    receipt: "Key finding: Visiting teams averaged +0.57 extra penalties in packed stadiums (p = 0.0192), while the empty-stadium shift in 2020 was indistinguishable from zero.",
    stack: ["R", "nflverse", "Linear Regression", "ggplot2", "Econometrics"],
    repo: "https://github.com/Reuelbelizaire",
    images: [
      { src: "assets/nfl-bias/Screenshot%202026-12-23%20005339.png", caption: "Penalty Distribution Boxplot" },
      { src: "assets/nfl-bias/Screenshot%202026-12-23%20005412.png", caption: "Crowd Bias Trend Plot" },
      { src: "assets/nfl-bias/Screenshot%202026-12-23%20005435.png", caption: "Regression Output Table" }
    ]
  },
  {
    id: "ai-threat",
    featured: false,
    category: "stats",
    badge: "R · Data Wrangling",
    accent: "#fb7185",
    title: "AI Career Threat & Wage Interaction",
    hook: "Does higher pay actually insulate workers from automation?",
    summary: "Joined the AI Career Threat Index with the federal SOC crosswalk in R to model how industry sector, wage tier, and job classification interact to drive automation exposure.",
    receipt: "Key finding: 248 matched occupations with 0 lost rows; interaction regression explains 59.5% of variance (R² = 0.595, ANOVA interaction p = 4.86 × 10⁻⁶).",
    stack: ["R", "tidyverse", "Regression (lm)", "ANOVA", "ggplot2"],
    repo: "https://github.com/Reuelbelizaire",
    images: [
      { src: "assets/ai-threat/question-slide.png", caption: "Research Question Slide" },
      { src: "assets/ai-threat/Screenshot%202026-12-23%20005511.png", caption: "Sector Risk Heatmap" },
      { src: "assets/ai-threat/Screenshot%202026-12-23%20005530.png", caption: "Risk Distribution Plot" }
    ]
  }
];

// ============================================================
// 2. TECHNICAL STACK WITH PROFICIENCY LABELS
// ============================================================
const STACK = [
  {
    group: "Languages & Querying",
    skills: [
      { name: "SQL (PostgreSQL)", level: "Upper-Int.", tier: "high" },
      { name: "Python", level: "Intermediate", tier: "mid" },
      { name: "R", level: "Intermediate", tier: "mid" },
      { name: "HTML / CSS / JS", level: "Fundamentals", tier: "mid" }
    ]
  },
  {
    group: "Data Engineering & DBs",
    skills: [
      { name: "Supabase / 3NF Design", level: "Upper-Int.", tier: "high" },
      { name: "Pandas & ETL Cleaning", level: "Intermediate", tier: "mid" },
      { name: "SQLAlchemy", level: "Intermediate", tier: "mid" },
      { name: "Git / GitHub Pages", level: "Intermediate", tier: "mid" }
    ]
  },
  {
    group: "Applied AI & LLMs",
    skills: [
      { name: "LLM APIs (DeepSeek/OpenRouter)", level: "Intermediate", tier: "mid" },
      { name: "Unsloth (QLoRA / DPO)", level: "Intermediate", tier: "mid" },
      { name: "llama.cpp (GGUF)", level: "Working", tier: "mid" },
      { name: "FastAPI Inference", level: "Intermediate", tier: "mid" }
    ]
  },
  {
    group: "Stats & Visualization",
    skills: [
      { name: "Regression & ANOVA", level: "Intermediate", tier: "mid" },
      { name: "Plotly / Streamlit", level: "Intermediate", tier: "mid" },
      { name: "ggplot2 / tidyverse", level: "Intermediate", tier: "mid" },
      { name: "Three.js (WebGL)", level: "Working", tier: "mid" }
    ]
  }
];

// ============================================================
// 3. RENDER PROJECTS & STACK
// ============================================================
const grid = document.getElementById("projects-grid");
const stackGrid = document.getElementById("stack-grid");

PROJECTS.forEach((p, idx) => {
  const card = document.createElement("article");
  card.className = `tile spotlight-card project-tile ${p.featured ? "featured" : ""}`;
  card.dataset.category = p.category;
  card.style.setProperty("--accent", p.accent);
  card.style.animationDelay = `${idx * 70}ms`;
  card.onclick = () => openModal(p);

  const thumbSrc = p.images[0]?.src || "";
  card.innerHTML = `
    <div class="proj-thumb">
      <img src="${thumbSrc}" alt="${p.title}" loading="lazy" />
      <span class="proj-badge mono">${p.badge}</span>
    </div>
    <div class="proj-content">
      <h3>${p.title}</h3>
      <p class="proj-hook">${p.hook}</p>
      <p class="proj-desc">${p.summary}</p>
      <div class="tags">
        ${p.stack.map(t => `<span class="tag mono">${t}</span>`).join("")}
      </div>
    </div>
  `;
  grid.appendChild(card);
});

STACK.forEach(group => {
  const box = document.createElement("div");
  box.className = "stack-group";
  box.innerHTML = `
    <h3>${group.group}</h3>
    ${group.skills.map(s => `
      <div class="skill-row">
        <span>${s.name}</span>
        <span class="skill-level mono ${s.tier === "mid" ? "mid" : ""}">${s.level}</span>
      </div>
    `).join("")}
  `;
  stackGrid.appendChild(box);
});

// ============================================================
// 4. INTERACTIVITY: FILTERS, SPOTLIGHT, MODAL, EMAIL, KEYS
// ============================================================
// Category filter pills
document.querySelectorAll("#filter-pills .pill").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#filter-pills .pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-tile").forEach(tile => {
      const match = filter === "all" || tile.dataset.category === filter;
      tile.classList.toggle("dimmed", !match);
    });
  });
});

// Cursor-reactive spotlight
document.addEventListener("mousemove", e => {
  document.querySelectorAll(".spotlight-card").forEach(card => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });
});

// Expandable modal
const modal = document.getElementById("project-modal");
const modalBody = document.getElementById("modal-body");

function openModal(p) {
  modalBody.innerHTML = `
    <span class="mono" style="color:${p.accent}; font-size:0.75rem;">${p.badge}</span>
    <h2 style="font-size:1.8rem; margin:0.3rem 0;">${p.title}</h2>
    <p style="color:${p.accent}; font-weight:500; margin-bottom:0.9rem;">${p.hook}</p>
    <p style="color:#cbd5e1; font-size:0.95rem;">${p.summary}</p>
    <div class="receipt-box">${p.receipt}</div>
    <div class="modal-gallery">
      ${p.images.map(img => `
        <figure>
          <img src="${img.src}" alt="${img.caption}" />
          <figcaption class="mono">${img.caption}</figcaption>
        </figure>
      `).join("")}
    </div>
    <div class="tags" style="margin-bottom:1.4rem;">
      ${p.stack.map(t => `<span class="tag mono">${t}</span>`).join("")}
    </div>
    <a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn-primary">View Repository on GitHub ↗</a>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});

// Keyboard shortcuts: Esc to close, 1-5 to open project
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
  const idx = parseInt(e.key, 10) - 1;
  if (!modal.classList.contains("open") && idx >= 0 && idx < PROJECTS.length) {
    openModal(PROJECTS[idx]);
  }
});

// One-click email copy + toast
function copyEmail() {
  navigator.clipboard.writeText("cborneus.cb@gmail.com").then(() => {
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  });
}
