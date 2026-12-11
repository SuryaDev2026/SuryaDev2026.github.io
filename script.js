/* =========================================================
   ✏️  EDIT YOUR CONTENT HERE: no HTML changes needed.
   Skill status: "done" | "learning" | "soon"
   Project status: "soon" | "building" | "live"
   ========================================================= */

const SKILLS = [
  {
    icon: "☕", title: "Languages",
    items: [["Java", "learning"], ["Python", "soon"], ["SQL", "soon"], ["JavaScript", "soon"]],
  },
  {
    icon: "🧩", title: "DSA & CS Core",
    items: [["Data Structures", "learning"], ["Algorithms", "learning"], ["OOP", "soon"], ["DBMS", "soon"], ["OS", "soon"], ["System Design", "soon"]],
  },
  {
    icon: "🌱", title: "Backend",
    items: [["Spring Boot", "soon"], ["Spring Security / JWT", "soon"], ["Hibernate / JPA", "soon"], ["REST APIs", "soon"], ["Microservices", "soon"], ["Kafka", "soon"]],
  },
  {
    icon: "⚛️", title: "Frontend",
    items: [["HTML / CSS", "soon"], ["React", "soon"], ["Tailwind", "soon"]],
  },
  {
    icon: "🤖", title: "AI Engineering",
    items: [["ML Fundamentals", "soon"], ["PyTorch", "soon"], ["Transformers", "soon"], ["LLMs & Prompting", "soon"], ["RAG", "soon"], ["LangGraph / Agents", "soon"], ["MCP", "soon"], ["Evals", "soon"]],
  },
  {
    icon: "🛠️", title: "Tools & Cloud",
    items: [["Git / GitHub", "learning"], ["Docker", "soon"], ["AWS", "soon"], ["Linux", "soon"], ["Postgres / pgvector", "soon"]],
  },
];

const PROJECTS = [
  {
    title: "Full Stack Application",
    desc: "A production-grade web app with authentication, REST APIs, and a modern React UI. Deployed and live.",
    tags: ["Spring Boot", "React", "MySQL", "JWT", "Docker"],
    status: "soon", link: "",
  },
  {
    title: "Production RAG System",
    desc: "A chat-with-your-documents system using hybrid search, reranking, citations, and measured evaluation scores.",
    tags: ["Python", "LangChain", "pgvector", "FastAPI", "Ragas"],
    status: "soon", link: "",
  },
  {
    title: "AI Support Agent",
    desc: "A multi-agent system that triages production support tickets, reads logs, and suggests fixes. Inspired by real enterprise support work.",
    tags: ["LangGraph", "MCP", "Agents", "Evals"],
    status: "soon", link: "",
  },
  {
    title: "Mini-GPT from Scratch",
    desc: "A transformer language model built from first principles in PyTorch, with a write-up explaining the internals.",
    tags: ["PyTorch", "Transformers", "Attention"],
    status: "soon", link: "",
  },
];

const TIMELINE = [
  { date: "2022 – 2026", title: "B.Tech in Computer Science & Engineering", text: "Graphic Era University, Dehradun.", type: "" },
  { date: "Jul 2026 – Dec 2026", title: "Associate Software Engineer @ Accenture", text: "Worked on an enterprise application support project and saw how large production systems run.", type: "" },
  { date: "Dec 2026 – Present", title: "Full-time upskilling: AI + Java Full Stack", text: "Daily DSA, Spring Boot, React and AI engineering. Building in public.", type: "current" },
  { date: "Coming soon", title: "Next chapter loading…", text: "🚀", type: "future" },
];

/* ================= Rendering (no edits needed below) ================= */

const STATUS_LABEL = { soon: "🚧 Coming Soon", building: "🔨 In Progress", live: "✅ Live" };

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.insertAdjacentHTML("beforebegin", `
    <div class="legend">
      <span><span class="chip done">●</span> Proficient</span>
      <span><span class="chip learning">●</span> Learning now</span>
      <span><span class="chip soon">●</span> Coming soon</span>
    </div>`);
  grid.innerHTML = SKILLS.map(cat => `
    <div class="skill-cat reveal">
      <h4><span>${cat.icon}</span>${cat.title}</h4>
      <div class="chips">
        ${cat.items.map(([name, st]) => `<span class="chip ${st}" title="${st === "soon" ? "Coming soon" : st}">${name}</span>`).join("")}
      </div>
    </div>`).join("");
}

function renderProjects() {
  document.getElementById("projects-grid").innerHTML = PROJECTS.map((p, i) => {
    const inner = `
      <p class="p-num">Project ${String(i + 1).padStart(2, "0")}</p>
      <h4>${p.title}</h4>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
      <span class="soon-badge">${STATUS_LABEL[p.status]}</span>`;
    return p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener" class="project reveal ${p.status}">${inner}</a>`
      : `<div class="project reveal ${p.status}">${inner}</div>`;
  }).join("");
}

function renderTimeline() {
  document.getElementById("timeline").innerHTML = TIMELINE.map(t => `
    <div class="t-item reveal ${t.type}">
      <p class="t-date">${t.date}</p>
      <h4>${t.title}</h4>
      <p>${t.text}</p>
    </div>`).join("");
}

function typeRoles() {
  const roles = ["an AI Engineer", "a Java Full Stack Developer", "a Problem Solver", "a Lifelong Learner"];
  const el = document.getElementById("typed");
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
    else { deleting = false; r = (r + 1) % roles.length; }
    setTimeout(tick, deleting ? 45 : 90);
  })();
}

function setupReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal, .section-title, .about-grid").forEach(el => {
    el.classList.add("reveal"); io.observe(el);
  });
}

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
  document.querySelectorAll(".soon-link").forEach(a => a.addEventListener("click", e => e.preventDefault()));
}

function updateStats() {
  const nums = document.querySelectorAll(".stat .num[data-target]");
  const live = PROJECTS.filter(p => p.status === "live").length;
  nums[0].dataset.target = live;
  nums.forEach(n => (n.textContent = n.dataset.target));
}

renderSkills();
renderProjects();
renderTimeline();
typeRoles();
setupNav();
updateStats();
setupReveal();
document.getElementById("year").textContent = new Date().getFullYear();
