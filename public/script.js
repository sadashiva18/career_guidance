const CAREERS = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "Technology",
    stream: "Science (PCM) or Any Graduate with Coding Skills",
    entryPath: "B.Tech / B.E. / BCA / MCA or Self-Taught Portfolio",
    outlook: "High Demand · Remote & Global Opportunities",
    summary: "Designs, builds, tests, and maintains applications, backend services, and scalable digital systems.",
    skills: ["Data Structures", "JavaScript / Python", "Git & APIs", "System Design"],
    roadmap: [
      "Master one core programming language (Python, Java, or JavaScript) and fundamental problem-solving.",
      "Build 3–4 full-stack or backend projects and publish clean code on GitHub.",
      "Learn databases (SQL/NoSQL), testing, and cloud deployment basics.",
      "Complete internships or open-source contributions before applying for full-time roles."
    ],
    quizCluster: "tech"
  },
  {
    id: "data-scientist",
    title: "Data Scientist & AI Analyst",
    category: "Technology",
    stream: "Science (PCM) / Commerce with Math / Statistics",
    entryPath: "B.Tech / B.Sc (Stats, Math, CS) + Applied ML Projects",
    outlook: "Very High Growth · Cross-Industry Demand",
    summary: "Extracts actionable insights from large datasets and builds predictive machine learning models.",
    skills: ["Python & SQL", "Statistics", "Machine Learning", "Data Visualization"],
    roadmap: [
      "Strengthen probability, linear algebra, and descriptive/inferential statistics.",
      "Learn Python (pandas, scikit-learn), SQL querying, and BI tools like Power BI or Tableau.",
      "Create end-to-end case studies solving real business or public datasets.",
      "Specialize in ML engineering, NLP, or product analytics through internships."
    ],
    quizCluster: "tech"
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    category: "Technology",
    stream: "Science / Computer Applications",
    entryPath: "B.Tech / B.Sc IT + Security Certifications (Security+, CEH)",
    outlook: "Strong Growth · Critical Enterprise Need",
    summary: "Protects networks, cloud infrastructure, and applications from security threats and breaches.",
    skills: ["Networking", "Linux", "Threat Analysis", "Cloud Security"],
    roadmap: [
      "Learn computer networking (TCP/IP, DNS, firewalls) and Linux administration.",
      "Practice defensive and ethical security labs on platforms like TryHackMe.",
      "Earn an entry certification such as CompTIA Security+ or ISC2 CC.",
      "Target SOC Analyst or Security Operations internships."
    ],
    quizCluster: "tech"
  },
  {
    id: "physician-doctor",
    title: "Medical Doctor (Physician / Specialist)",
    category: "Healthcare",
    stream: "Science (PCB)",
    entryPath: "NEET-UG -> MBBS (5.5 yrs) -> MD/MS Specialization",
    outlook: "Evergreen Demand · High Social Impact",
    summary: "Diagnoses illnesses, prescribes treatments, and guides patients toward long-term physical health.",
    skills: ["Clinical Reasoning", "Biology & Anatomy", "Empathy", "Crisis Calmness"],
    roadmap: [
      "Focus deeply on NCERT Biology, Chemistry, and Physics for NEET-UG.",
      "Complete the 4.5-year MBBS curriculum plus 1-year compulsory rotating internship.",
      "Prepare for postgraduate specialization (NEET-PG / INI-CET) in your chosen clinical branch.",
      "Build patient communication and evidence-based medical practice habits."
    ],
    quizCluster: "health"
  },
  {
    id: "clinical-psychologist",
    title: "Psychologist & Mental Health Counselor",
    category: "Healthcare",
    stream: "Arts / Humanities or Science",
    entryPath: "BA/B.Sc Psychology -> MA/M.Sc -> M.Phil / Licensed Practice",
    outlook: "Rising Awareness · Clinics, Schools & Corporates",
    summary: "Assesses emotional, cognitive, and behavioral challenges and provides evidence-based therapy.",
    skills: ["Active Listening", "Psychological Assessment", "Research Methods", "Ethics"],
    roadmap: [
      "Complete an undergraduate degree in Psychology with strong research and statistics coursework.",
      "Pursue a Master's in Clinical, Counseling, or Organizational Psychology.",
      "Complete supervised clinical hours or RCI-recognized licensure requirements.",
      "Gain practical exposure through mental health clinics, NGOs, or school counseling units."
    ],
    quizCluster: "health"
  },
  {
    id: "biotech-researcher",
    title: "Biotechnologist & Life Sciences Researcher",
    category: "Healthcare",
    stream: "Science (PCB / PCMB)",
    entryPath: "B.Tech / B.Sc Biotechnology -> M.Sc / PhD",
    outlook: "Steady Growth · Pharma, Genetics & Agri-Tech",
    summary: "Applies biological systems and molecular tools to develop medicines, diagnostics, and sustainable products.",
    skills: ["Molecular Biology", "Lab Protocols", "Bioinformatics", "Scientific Writing"],
    roadmap: [
      "Build strong foundations in genetics, biochemistry, and microbiology.",
      "Seek summer laboratory internships at universities or research institutes.",
      "Learn introductory bioinformatics (R/Python for genomic data).",
      "Pursue specialized Master's or PhD programs for R&D leadership roles."
    ],
    quizCluster: "health"
  },
  {
    id: "chartered-accountant",
    title: "Chartered Accountant & Financial Advisor",
    category: "Business & Finance",
    stream: "Commerce (with or without Math)",
    entryPath: "CA Foundation -> Intermediate -> Articleship -> Final",
    outlook: "High Respect · Corporate, Audit & Advisory",
    summary: "Manages auditing, taxation, corporate compliance, and strategic financial planning for organizations.",
    skills: ["Accounting Standards", "Tax Law", "Financial Modeling", "Attention to Detail"],
    roadmap: [
      "Register for CA Foundation after Class 12 (or enter via graduation route).",
      "Clear Intermediate exams while strengthening Excel and accounting software fluency.",
      "Complete mandatory practical Articleship training for real audit and tax experience.",
      "Clear CA Final and consider specialization in corporate valuation or international tax."
    ],
    quizCluster: "business"
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "Business & Finance",
    stream: "Any Stream (Tech, Business, or Design Background)",
    entryPath: "B.Tech / BBA / Economics + Internships or MBA",
    outlook: "High Compensation · Tech & Digital Businesses",
    summary: "Guides what products get built by aligning user needs, business goals, and engineering execution.",
    skills: ["User Research", "Product Strategy", "Data Analytics", "Cross-Team Leadership"],
    roadmap: [
      "Start by understanding user problems, wireframing, and product metrics (retention, funnels).",
      "Write product teardowns of apps you use and propose measurable improvements.",
      "Gain early experience via APM programs, business analyst roles, or startup internships.",
      "Collaborate closely with engineers and designers to ship real features."
    ],
    quizCluster: "business"
  },
  {
    id: "investment-analyst",
    title: "Financial & Investment Analyst",
    category: "Business & Finance",
    stream: "Commerce / Economics / Engineering",
    entryPath: "B.Com / BA Economics / B.Tech + CFA or MBA Finance",
    outlook: "Competitive · Banking, Asset Management & Consulting",
    summary: "Evaluates companies, market trends, and financial risks to guide investment and capital decisions.",
    skills: ["Valuation & DCF", "Excel Modeling", "Macroeconomics", "Report Writing"],
    roadmap: [
      "Master accounting statements, corporate finance, and Excel financial modeling.",
      "Follow earnings reports and write equity research notes on public companies.",
      "Consider CFA Level 1 or NISM certifications to validate domain knowledge.",
      "Apply for equity research, corporate finance, or consulting analyst internships."
    ],
    quizCluster: "business"
  },
  {
    id: "ux-ui-designer",
    title: "UI/UX & Product Designer",
    category: "Design & Media",
    stream: "Any Stream (Arts, Commerce, or Science)",
    entryPath: "B.Des (NID/UCEED) or Portfolio + Design Bootcamps",
    outlook: "Strong Demand · Tech, Agencies & Startups",
    summary: "Researches user behavior and crafts intuitive, accessible interfaces for web and mobile products.",
    skills: ["Figma", "User Research", "Wireframing", "Accessibility & Systems"],
    roadmap: [
      "Learn core design principles: typography, hierarchy, spacing, and usability heuristics.",
      "Master Figma and create 3 detailed UX case studies showing research-to-prototype thinking.",
      "Conduct real usability tests with friends or target users and iterate on feedback.",
      "Build a clean online portfolio and apply for product design internships."
    ],
    quizCluster: "creative"
  },
  {
    id: "digital-media-strategist",
    title: "Digital Media & Brand Strategist",
    category: "Design & Media",
    stream: "Arts / Commerce / Mass Communication",
    entryPath: "BA Journalism/Media / BBA Marketing + Campaign Portfolio",
    outlook: "Dynamic Growth · Brands, Creators & Agencies",
    summary: "Plans content ecosystems, brand storytelling, and performance campaigns across digital platforms.",
    skills: ["Storytelling", "SEO & Content", "Campaign Analytics", "Audience Strategy"],
    roadmap: [
      "Practice writing clear copy, scripts, and visual briefs for real or mock brands.",
      "Learn analytics basics (conversion tracking, engagement metrics, A/B testing).",
      "Run a college club page, newsletter, or small business campaign to show measurable growth.",
      "Intern with creative agencies or in-house brand teams."
    ],
    quizCluster: "creative"
  },
  {
    id: "corporate-policy-lawyer",
    title: "Lawyer & Public Policy Specialist",
    category: "Law & Public Policy",
    stream: "Any Stream (Arts, Commerce, or Science)",
    entryPath: "CLAT/AILET -> 5-Year Integrated LLB or 3-Year LLB after Graduation",
    outlook: "High Prestige · Law Firms, Courts & Policy Think Tanks",
    summary: "Advises individuals, organizations, or governments on legal rights, compliance, contracts, and public policy.",
    skills: ["Legal Research", "Structured Writing", "Oral Advocacy", "Critical Analysis"],
    roadmap: [
      "Prepare for CLAT/AILET (reading comprehension, legal reasoning, current affairs).",
      "Participate actively in moot courts, legal aid clinics, and policy writing during LLB.",
      "Complete internships across litigation chambers, corporate law firms, and think tanks.",
      "Clear the Bar exam for litigation or specialize in tech law, IP, or public policy."
    ],
    quizCluster: "policy"
  }
];

const CLUSTER_INFO = {
  tech: {
    label: "Technology, Engineering & Data",
    summary: "You enjoy logical problem-solving, building digital systems, and working with structured tools or data."
  },
  health: {
    label: "Healthcare, Medicine & Life Sciences",
    summary: "You are motivated by human wellbeing, biological science, empathy, and evidence-based care."
  },
  business: {
    label: "Business, Finance & Strategy",
    summary: "You thrive on organizing people or resources, analyzing markets, and driving measurable impact."
  },
  creative: {
    label: "Design, User Experience & Media",
    summary: "You bring ideas to life through visual craft, storytelling, and deep understanding of people."
  },
  policy: {
    label: "Law, Governance & Public Policy",
    summary: "You value clear argumentation, ethics, research, and shaping fair institutions or societal outcomes."
  }
};

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  navToggle?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Academic Stream Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `panel-${target}`);
      });
    });
  });

  // Career Explorer Filtering & Rendering
  const careerGrid = document.getElementById("careerGrid");
  const careerSearch = document.getElementById("careerSearch");
  const resultsCount = document.getElementById("resultsCount");
  const filterButtons = document.querySelectorAll(".filter-pill");

  let activeCategory = "all";
  let searchQuery = "";

  function getFilteredCareers() {
    const query = searchQuery.trim().toLowerCase();
    return CAREERS.filter((career) => {
      const matchesCategory = activeCategory === "all" || career.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        career.title,
        career.category,
        career.stream,
        career.entryPath,
        career.summary,
        ...career.skills
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }

  function renderCareers() {
    const filtered = getFilteredCareers();
    resultsCount.textContent = `Showing ${filtered.length} of ${CAREERS.length} career profiles`;

    if (filtered.length === 0) {
      careerGrid.innerHTML = `
        <div class="empty-state">
          <h3>No matching careers found</h3>
          <p>Try clearing your search term or selecting "All" categories.</p>
        </div>
      `;
      return;
    }

    careerGrid.innerHTML = filtered
      .map(
        (career) => `
        <article class="career-card">
          <span class="career-badge">${escapeHtml(career.category)}</span>
          <h3>${escapeHtml(career.title)}</h3>
          <p>${escapeHtml(career.summary)}</p>
          <div class="career-meta">
            <div><strong>Eligible Stream:</strong> ${escapeHtml(career.stream)}</div>
            <div><strong>Entry Path:</strong> ${escapeHtml(career.entryPath)}</div>
            <div><strong>Outlook:</strong> ${escapeHtml(career.outlook)}</div>
          </div>
          <div class="tag-row">
            ${career.skills.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
          </div>
          <button type="button" class="card-btn" data-career-id="${escapeHtml(career.id)}">View Step-by-Step Roadmap</button>
        </article>
      `
      )
      .join("");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderCareers();
    });
  });

  careerSearch?.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderCareers();
  });

  // Modal for Career Roadmaps
  const modal = document.getElementById("careerModal");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");
  let lastFocusedElement = null;

  function openCareerModal(careerId) {
    const career = CAREERS.find((item) => item.id === careerId);
    if (!career) return;

    lastFocusedElement = document.activeElement;
    modalBody.innerHTML = `
      <span class="career-badge">${escapeHtml(career.category)}</span>
      <h2 id="modalTitle" style="margin: 0.6rem 0 0.4rem;">${escapeHtml(career.title)}</h2>
      <p style="margin-top: 0; color: var(--ink-muted);">${escapeHtml(career.summary)}</p>

      <div class="career-meta" style="margin-bottom: 1rem;">
        <div><strong>Best School Stream:</strong> ${escapeHtml(career.stream)}</div>
        <div><strong>Typical Education Path:</strong> ${escapeHtml(career.entryPath)}</div>
        <div><strong>Career Outlook:</strong> ${escapeHtml(career.outlook)}</div>
      </div>

      <h3 style="margin-bottom: 0.4rem;">Core Skills to Develop</h3>
      <div class="tag-row" style="margin-bottom: 1.2rem;">
        ${career.skills.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
      </div>

      <h3 style="margin-bottom: 0.4rem;">Step-by-Step Roadmap</h3>
      <ol class="roadmap-steps">
        ${career.roadmap.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
      </ol>
    `;

    modal.classList.remove("hidden");
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-career-id]");
    if (trigger) {
      openCareerModal(trigger.dataset.careerId);
    }
  });

  modalClose?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  renderCareers();

  // Career Quiz Logic
  const quizForm = document.getElementById("careerQuizForm");
  const quizResult = document.getElementById("quizResult");
  const resetQuizBtn = document.getElementById("resetQuizBtn");

  quizForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(quizForm);
    const counts = { tech: 0, health: 0, business: 0, creative: 0, policy: 0 };

    for (const value of formData.values()) {
      if (Object.prototype.hasOwnProperty.call(counts, value)) {
        counts[value] += 1;
      }
    }

    const sortedClusters = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const [topCluster, topScore] = sortedClusters[0];
    const [secondCluster] = sortedClusters[1];
    const info = CLUSTER_INFO[topCluster];

    const recommended = CAREERS.filter(
      (c) => c.quizCluster === topCluster || c.quizCluster === secondCluster
    ).slice(0, 3);

    quizResult.innerHTML = `
      <span class="eyebrow">Your Top Alignment (${topScore}/5 responses)</span>
      <h3>${escapeHtml(info.label)}</h3>
      <p>${escapeHtml(info.summary)}</p>
      <div class="quiz-match-grid">
        ${recommended
          .map(
            (career) => `
          <div class="quiz-match-item">
            <strong>${escapeHtml(career.title)}</strong>
            <p style="font-size: 0.86rem; color: var(--ink-muted); margin: 0.35rem 0 0.75rem;">${escapeHtml(career.entryPath)}</p>
            <button type="button" class="card-btn" data-career-id="${escapeHtml(career.id)}">Open Roadmap</button>
          </div>
        `
          )
          .join("")}
      </div>
    `;
    quizResult.classList.remove("hidden");
    quizResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  resetQuizBtn?.addEventListener("click", () => {
    quizResult.classList.add("hidden");
    quizResult.innerHTML = "";
  });

  // Guidance Checklist Form
  const guidanceForm = document.getElementById("guidanceForm");
  const guidanceConfirmation = document.getElementById("guidanceConfirmation");

  const STAGE_TIPS = {
    "Class 9-10": [
      "Compare Class 11–12 subject combinations against your top 3 career interests.",
      "Take one foundational aptitude or mini-project challenge in your preferred stream.",
      "Avoid picking a stream solely based on peer pressure or one exam score."
    ],
    "Class 11-12": [
      "List target entrance exams, application windows, and backup university options.",
      "Balance board exam fundamentals with timed mock tests for entrance exams.",
      "Explore merit scholarships and fee-waiver deadlines 6–9 months ahead."
    ],
    Undergraduate: [
      "Build 2–3 portfolio projects or research summaries demonstrating real skills.",
      "Apply for summer internships, mentorships, or campus leadership roles.",
      "Refine a crisp 1-page resume and practice STAR-format interview stories."
    ],
    "Graduate / Career Switch": [
      "Audit 10 target job descriptions to identify exact bridge skills to learn.",
      "Complete one measurable portfolio project before applying broadly.",
      "Reach out to 2–3 professionals in your target field for informational chats."
    ]
  };

  guidanceForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    const stage = document.getElementById("studentStage").value;
    const area = document.getElementById("interestArea").value;
    const question = document.getElementById("studentQuestion").value.trim();

    if (!name || !stage || !area) {
      guidanceConfirmation.innerHTML = "<strong>Please complete your name, current stage, and area of interest.</strong>";
      guidanceConfirmation.classList.remove("hidden");
      return;
    }

    const tips = STAGE_TIPS[stage] || STAGE_TIPS.Undergraduate;
    guidanceConfirmation.innerHTML = `
      <strong>Starter Action Plan for ${escapeHtml(name)} (${escapeHtml(stage)} · ${escapeHtml(area)})</strong>
      ${question ? `<p style="margin: 0.4rem 0;"><em>Focus note:</em> "${escapeHtml(question)}"</p>` : ""}
      <ul>
        ${tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
        <li>Browse matching roles in the <strong>Career Explorer</strong> above and bookmark 2 target roadmaps.</li>
      </ul>
    `;
    guidanceConfirmation.classList.remove("hidden");
  });
});
