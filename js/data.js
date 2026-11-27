/* All website content lives here.
   Change anything that is not true for you.
   A link left as "" is not shown. */
const portfolio = {
  name: "Sajid Arain",
  headlineShort: "IT · 6th semester · cloud & web",
  headline: "6th semester IT student focused on cloud computing and web development",
  intro: "I study at the University of Sindh. I am learning how modern websites are built, version-controlled with Git and deployed on cloud platforms.",

  about: {
    bio: "I am Sajid Arain, a 6th semester Information Technology student at the University of Sindh. My current focus is web development and the fundamentals of cloud computing.",
    motivation: "I like that a project written on my laptop can be published online and used from anywhere in the world. That is why I am learning both how applications are built and how they are deployed on the cloud.",
    interests: ["Cloud computing", "Web development", "Git and GitHub", "Problem solving with code"],
    strengths: ["Curious and self-driven", "Consistent learner", "Step-by-step problem solving", "Open to feedback"],
    direction: "I want to build a strong base in web development and grow toward cloud engineering and DevOps."
  },

  objective: "To get an internship or entry-level opportunity where I can apply my IT studies, improve my web development skills and gain practical experience in cloud computing.",
  specialization: "Cloud computing, with web development as my foundation",

  education: [{
    title: "BS Information Technology",
    place: "Department of Information Technology, University of Sindh, Jamshoro",
    date: "Currently in 6th semester",
    points: [
      "Studying Cloud Computing",
      "Building and publishing a personal portfolio with GitHub and cloud hosting"
    ]
  }],

  skillsNote: "These are areas I am actively learning and practising.",
  skills: {
    "Programming and web": ["HTML (learning)", "CSS (learning)", "JavaScript (learning)"],
    "Layout and frameworks": ["CSS Grid and Flexbox (learning)", "Responsive design (learning)"],
    "Databases": ["SQL basics (learning)"],
    "Cloud technologies": ["Cloud service models (learning)", "Vercel deployment (learning)"],
    "Operating systems": ["Windows", "Linux basics (learning)"],
    "Developer tools": ["Git (learning)", "GitHub (learning)", "VS Code"]
  },

  /* Each project has a `demoId` — the matching inline demo is defined
     in DEMOS below (in this same file) so everything lives on one page. */
  projects: [
    {
      title: "Cloud Cost Estimator",
      tag: "Demo project — cloud computing",
      problem: "Estimating a monthly cloud bill by hand is slow and easy to get wrong.",
      solution: "A small in-browser tool where you pick instances, storage and hours of usage, and it shows an estimated monthly cost.",
      stack: ["HTML", "CSS", "JavaScript"],
      banner: "cloud-cost-estimator",
      demoId: "cloud-cost-estimator",
      code: "",
      live: ""
    },
    {
      title: "Password Strength Analyzer",
      tag: "Demo project — web security",
      problem: "Users often pick weak passwords and do not know how to make them stronger.",
      solution: "A tool that scores a password in real time (length, character variety, common patterns) and gives practical suggestions to improve it.",
      stack: ["HTML", "CSS", "JavaScript"],
      banner: "password-strength",
      demoId: "password-strength",
      code: "",
      live: ""
    },
    {
      title: "Semester CGPA Tracker",
      tag: "Demo project — productivity",
      problem: "Students forget how their GPA from each semester affects the running CGPA.",
      solution: "A tracker that accepts semester GPAs and credit hours, saves them in the browser, and shows the running CGPA live.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      banner: "cgpa-tracker",
      demoId: "cgpa-tracker",
      code: "",
      live: ""
    }
  ],

  caseStudy: {
    project: "Semester CGPA Tracker (demo project)",
    role: "I designed and presented this demo as part of my portfolio. Its first version was drafted with the help of an AI assistant and then refined by me.",
    process: "The tool was scoped around three actions: add a semester (GPA + credit hours), remove a semester, and see the running CGPA update immediately.",
    choices: "Plain JavaScript with no server or database. Data is stored in localStorage. Text input is inserted with textContent so typed HTML is shown as text, not executed.",
    challenges: "Saved data may be unavailable or unreadable (for example, when browser storage is blocked). The app wraps storage access in try/catch so it still runs.",
    outcome: "A working CGPA tracker that runs in the browser. Its limit is that data stays on one device and browser. A next step is cloud sync with a simple backend."
  },

  experienceTitle: "Academic experience",
  experience: [{
    title: "Cloud Computing portfolio activity",
    place: "University of Sindh",
    date: "6th semester",
    points: [
      "Building a responsive portfolio website",
      "Learning the workflow from GitHub repository to cloud deployment"
    ]
  }],

  certifications: [],
  noCertifications: "I will add courses and certificates here as I complete them.",
  achievements: [],
  noAchievements: "I will add achievements here as I earn them. My current focus is learning and building.",

  cv: "assets/cv.pdf",

  email: "sajidli003@gmail.com",
  contactInvite: "Have an internship, a student project or advice to share? I would be glad to hear from you.",
  profiles: [
    { label: "GitHub", url: "https://github.com/Sajid450-cloud" },
    { label: "LinkedIn", url: "" }
  ],

  optional: [
    { id: "process", title: "Tools and working process", items: [] },
    { id: "availability", title: "Availability", items: [
      "I am interested in internships and student collaboration in web development and cloud computing."
    ] }
  ]
};

/* ============================================================
   INLINE DEMOS
   Each demo is a self-contained object:
     - html: string of the demo's markup
     - css:  string of its scoped CSS  (prefixed with .demo-scope)
     - init: function(rootEl) called after the HTML is mounted
   They appear inside the modal on the SAME page — no new files.
   ============================================================ */
const DEMOS = {

  /* ---------- 1. Cloud Cost Estimator ---------- */
  "cloud-cost-estimator": {
    title: "Cloud Cost Estimator",
    html: `
      <div class="demo-scope">
        <p class="demo-note">Rough monthly estimate. Not a real billing quote.</p>
        <label>Instances (small VM)
          <input data-id="instances" type="number" min="0" value="2">
        </label>
        <label>Hours per month (per instance)
          <input data-id="hours" type="number" min="0" max="744" value="720">
        </label>
        <label>Storage (GB)
          <input data-id="storage" type="number" min="0" value="50">
        </label>
        <label>Region / tier
          <select data-id="tier">
            <option value="1">Basic (×1.0)</option>
            <option value="1.4">Standard (×1.4)</option>
            <option value="2">Premium (×2.0)</option>
          </select>
        </label>
        <div class="demo-result" aria-live="polite">
          Estimated monthly cost: <strong data-out>$0.00</strong>
        </div>
      </div>
    `,
    init(root) {
      const RATE_VM = 0.012;
      const RATE_GB = 0.02;
      const ids = ["instances", "hours", "storage", "tier"];
      const get = (id) => root.querySelector(`[data-id="${id}"]`);
      const out = root.querySelector("[data-out]");
      function calc() {
        const n = +get("instances").value || 0;
        const h = +get("hours").value || 0;
        const g = +get("storage").value || 0;
        const tier = +get("tier").value || 1;
        const total = (n * h * RATE_VM + g * RATE_GB) * tier;
        out.textContent = "$" + total.toFixed(2);
      }
      ids.forEach((id) => get(id).addEventListener("input", calc));
      calc();
    }
  },

  /* ---------- 2. Password Strength Analyzer ---------- */
  "password-strength": {
    title: "Password Strength Analyzer",
    html: `
      <div class="demo-scope">
        <label>Type a password
          <input data-id="pw" type="password" autocomplete="off" placeholder="Enter a password…">
        </label>
        <div class="demo-bar" aria-hidden="true"><span data-bar></span></div>
        <p class="demo-score" data-score>Score: 0 / 100</p>
        <ul data-tips class="demo-tips"></ul>
      </div>
    `,
    init(root) {
      const pw = root.querySelector('[data-id="pw"]');
      const bar = root.querySelector("[data-bar]");
      const scoreText = root.querySelector("[data-score]");
      const tips = root.querySelector("[data-tips]");
      const common = ["password", "123456", "qwerty", "admin", "letmein", "welcome"];
      function analyze(v) {
        let score = 0;
        const tipsList = [];
        if (v.length >= 8) score += 20; else tipsList.push("Use at least 8 characters.");
        if (v.length >= 12) score += 15;
        if (v.length >= 16) score += 10;
        if (/[a-z]/.test(v)) score += 10; else tipsList.push("Add lowercase letters.");
        if (/[A-Z]/.test(v)) score += 15; else tipsList.push("Add uppercase letters.");
        if (/\d/.test(v)) score += 15; else tipsList.push("Add digits.");
        if (/[^A-Za-z0-9]/.test(v)) score += 15; else tipsList.push("Add symbols (e.g. ! @ #).");
        if (common.some((c) => v.toLowerCase().includes(c))) {
          score = Math.max(0, score - 30);
          tipsList.push("Avoid common words like 'password' or '123456'.");
        }
        score = Math.min(100, score);
        return { score, tipsList };
      }
      pw.addEventListener("input", () => {
        const { score, tipsList } = analyze(pw.value);
        bar.style.width = score + "%";
        bar.style.background = score < 35 ? "#fb7185" : score < 70 ? "#facc15" : "#2dd4bf";
        scoreText.textContent = `Score: ${score} / 100`;
        tips.innerHTML = tipsList.map((x) => `<li>${x}</li>`).join("")
          || "<li>Good password. Keep it unique to this account.</li>";
      });
    }
  },

  /* ---------- 3. Semester CGPA Tracker ---------- */
  "cgpa-tracker": {
    title: "Semester CGPA Tracker",
    html: `
      <div class="demo-scope">
        <p class="demo-note">Add each semester’s GPA and credit hours. The running CGPA updates automatically.</p>
        <form data-form class="demo-form">
          <input data-id="gpa" type="number" step="0.01" min="0" max="4" placeholder="GPA (0 – 4)" required>
          <input data-id="credits" type="number" step="1" min="1" placeholder="Credit hours" required>
          <button type="submit" class="demo-btn">Add</button>
        </form>
        <ul data-list class="demo-list"></ul>
        <div class="demo-result" aria-live="polite">
          Running CGPA: <strong data-cgpa>—</strong>
        </div>
      </div>
    `,
    init(root) {
      const KEY = "cgpa-tracker-v1";
      const form = root.querySelector("[data-form]");
      const listEl = root.querySelector("[data-list]");
      const cgpaEl = root.querySelector("[data-cgpa]");
      const gpaEl = root.querySelector('[data-id="gpa"]');
      const creditsEl = root.querySelector('[data-id="credits"]');
      let semesters = [];
      try { semesters = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { semesters = []; }
      const save = () => { try { localStorage.setItem(KEY, JSON.stringify(semesters)); } catch (e) {} };
      function render() {
        listEl.innerHTML = semesters.map((s, i) => `
          <li>
            <span>Semester ${i + 1} — GPA ${s.gpa.toFixed(2)} · ${s.credits} credits</span>
            <button type="button" data-i="${i}" class="demo-x" aria-label="Remove semester ${i + 1}">×</button>
          </li>`).join("");
        const totalCredits = semesters.reduce((a, s) => a + s.credits, 0);
        const totalPoints = semesters.reduce((a, s) => a + s.gpa * s.credits, 0);
        cgpaEl.textContent = totalCredits ? (totalPoints / totalCredits).toFixed(2) : "—";
      }
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const gpa = parseFloat(gpaEl.value);
        const credits = parseInt(creditsEl.value, 10);
        if (isNaN(gpa) || isNaN(credits)) return;
        semesters.push({ gpa, credits });
        save(); render();
        form.reset();
        gpaEl.focus();
      });
      listEl.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-i]");
        if (!b) return;
        semesters.splice(+b.dataset.i, 1);
        save(); render();
      });
      render();
    }
  }
};