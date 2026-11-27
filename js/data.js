/* All website content is in this file.
   Check every line and change anything that is not true for you.
   A link left as "" is not shown. */
const portfolio = {
  name: "Ali Akbar",
  headline: "6th semester IT student exploring cloud computing and web development",
  intro: "I study at the University of Sindh. I am learning how websites are built, version-controlled with Git and published on the cloud.",
  photo: "assets/avatar.svg",   // add assets/profile.jpg and write that path here

  about: {
    bio: "I am Ali Akbar, a 6th semester Information Technology student at the University of Sindh. My current focus is web development and the basics of cloud computing.",
    motivation: "I like the idea that something written on one computer can be published online and used from anywhere. That is why I want to understand both how applications are built and how they are deployed.",
    interests: ["Cloud computing", "Web development", "Git and GitHub", "Learning new technologies"],
    strengths: ["Willing to learn", "Curiosity about how things work", "Step-by-step problem solving", "Open to feedback"],
    direction: "I want to build a strong base in web development and grow toward cloud and DevOps work."
  },

  objective: "To get an internship or entry-level opportunity where I can apply my IT studies, improve my web development skills and gain practical experience in cloud computing.",
  specialization: "Cloud computing, with web development as my foundation",

  education: [{
    title: "BS Information Technology",
    place: "Department of Information Technology, University of Sindh, Jamshoro",
    date: "Currently in 6th semester",
    points: ["Studying Cloud Computing", "Publishing a portfolio with GitHub and cloud hosting as an additional course activity"]
  }],

  skillsNote: "These are areas I am currently learning.",
  skills: {
    "Programming and web": ["HTML (learning)", "CSS (learning)", "JavaScript (learning)"],
    "Frameworks": ["Responsive layout with CSS Grid and Flexbox (learning)"],
    "Databases": ["SQL basics (learning)"],
    "Cloud technologies": ["Cloud service models (learning)", "Vercel deployment (learning)"],
    "Operating systems": ["Windows (learning)", "Linux basics (learning)"],
    "Developer tools": ["Git (learning)", "GitHub (learning)", "VS Code (learning)"]
  },

  projects: [
    {
      title: "Study Task Planner",
      // tag: "Demo project, built with AI assistance",
      problem: "Study tasks and due dates are easy to lose track of.",
      solution: "A small web app to add tasks with due dates, mark them done and delete them. Tasks are saved in the browser.",
      stack: ["HTML", "CSS", "JavaScript", "localStorage"],
      image: "assets/shot-task-planner.png", alt: "Study Task Planner with a list of study tasks",
      demo: "demos/task-planner.html", code: "", live: ""
    },
    {
      title: "GPA Calculator",
      // tag: "Demo project, built with AI assistance",
      problem: "Calculating a credit-weighted GPA by hand takes time and invites mistakes.",
      solution: "A calculator that accepts any number of courses and weights each grade point by its credit hours.",
      stack: ["HTML", "CSS", "JavaScript"],
      image: "assets/shot-gpa-calculator.png", alt: "GPA Calculator showing course rows and a result",
      demo: "demos/gpa-calculator.html", code: "", live: ""
    },
    {
      title: "Cloud Service Model Quiz",
      // tag: "Demo project, built with AI assistance",
      problem: "IaaS, PaaS and SaaS can be easy to confuse when revising.",
      solution: "A six-question quiz with instant feedback, a short explanation for each answer and a final score.",
      stack: ["HTML", "CSS", "JavaScript"],
      image: "assets/shot-cloud-quiz.png", alt: "Cloud quiz showing a question with three answer buttons",
      demo: "demos/cloud-quiz.html", code: "", live: ""
    }
  ],

  caseStudy: {
    project: "Study Task Planner (demo project)",
    role: "I am presenting this demo in my portfolio. Its first version was written with an AI assistant (Claude).",
    process: "The app was defined around four actions: add a task, mark it done, delete it and keep the list after a page reload.",
    choices: "It uses plain JavaScript with no server or database. Tasks are stored in localStorage. Task text is inserted with textContent, so typed HTML is shown as text and is not run.",
    challenges: "Saved data may be unavailable or unreadable, for example when browser storage is blocked. The app wraps storage access in try/catch so it can still run.",
    outcome: "A working planner that runs in the browser. Its limit is that tasks stay on one device and browser. A possible next step is a cloud database for syncing."
  },

  experienceTitle: "Academic experience",
  experience: [{
    title: "Cloud Computing portfolio activity",
    place: "University of Sindh",
    date: "6th semester",
    points: ["Working on a responsive portfolio website", "Learning the workflow from GitHub repository to cloud deployment"]
  }],

  certifications: [],   // { title: "", place: "", date: "", link: "" }
  noCertifications: "I will add courses and certificates here as I complete them.",
  achievements: [],
  noAchievements: "I will add achievements here as I earn them. My current focus is learning and building.",

  cv: "assets/cv.pdf",

  email: "[sarkarcr12@gmail.com]",   // put your real email here
  contactInvite: "Have an internship, a student project or advice to share? I would be glad to hear from you.",
  profiles: [
    { label: "GitHub", url: "https://github.com/sarkarcr12-max" },     // "https://github.com/your-username"
    { label: "LinkedIn", url: "" }
  ],

  optional: [
    { id: "process", title: "Tools and working process", items: [] },
    { id: "availability", title: "Availability", items: ["I am interested in internships and student collaboration in web development and cloud computing."] }
  ]
};
