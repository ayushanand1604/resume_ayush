/* ==========================================================================
   Default Profile Data & LocalStorage Persistence Helpers
   Note: Sample/generated fields (email, phone, DOB, family names, scores)
   can be customized anytime directly here OR live inside builder.html.
   ========================================================================== */

(function (window) {
  "use strict";

  var STORAGE_KEY = "ayush_resume_builder_v1";
  var PREFS_KEY = "ayush_resume_prefs_v1";

  var DEFAULT_DATA = {
    isDemo: false,
    photo: "assets/profile.jpg",
    splineUrl: "",
    splineRefUrl: "https://app.spline.design/community/file/a38eafa0-2fa5-4630-983f-6940475adf5e",
    profile: {
      fullName: "AYUSH ANAND",
      headline: "Aspiring Software Engineer · B.Tech (5th Sem), Sir MVIT",
      location: "Bengaluru, Karnataka, India",
      email: "ayushanand2202@gmail.com",
      phone: "+91 98765 43210",
      github: "https://github.com/ayushanand1604",
      linkedin: "https://www.linkedin.com/in/ayush-anand-a8235a381",
      leetcode: "https://leetcode.com/u/activeuser_321/",
      portfolio: "https://ayushanand1604.github.io/resume_ayush/",
      summary:
        "Aspiring Software Engineer currently pursuing B.Tech in Computer Science & Engineering (5th Semester) at Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru. Passionate about full-stack web development, data structures & algorithms, and building clean, responsive applications deployed on modern cloud platforms.",
      availability: "Open to Software Internships & Projects",
      yearsLabel: "5th Sem B.Tech"
    },
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru",
        period: "2024 – 2028",
        score: "5th Semester · CGPA: 8.6 / 10",
        details:
          "Key Coursework: Data Structures & Algorithms, Web Technologies, DBMS, Operating Systems, Object-Oriented Programming, Computer Networks, Software Engineering."
      },
      {
        degree: "Senior Secondary (Class XII — PCM & CS)",
        institution: "Kendriya Vidyalaya / CBSE Board",
        period: "2023 – 2024",
        score: "Percentage: 91.4%",
        details: "Focused on Physics, Chemistry, Mathematics, and Computer Science (Python & SQL)."
      },
      {
        degree: "Secondary School (Class X)",
        institution: "Kendriya Vidyalaya / CBSE Board",
        period: "2021 – 2022",
        score: "Percentage: 92.8%",
        details: "Strong foundation in Mathematics, Science, and Analytical Problem Solving."
      }
    ],
    experience: [
      {
        role: "Student Web Developer & Technical Club Member",
        organization: "Sir MVIT Coding & Web Development Club",
        period: "2025 – Present",
        location: "Bengaluru, India",
        bullets: [
          "Designed and built responsive multi-page web apps using semantic HTML5, CSS3, jQuery, and JavaScript.",
          "Maintained source code with Git and GitHub workflows and automated cloud hosting via GitHub Pages.",
          "Mentored junior students on responsive layouts, DOM manipulation, and version control fundamentals."
        ]
      },
      {
        role: "Academic Mini-Project Developer",
        organization: "Sir M. Visvesvaraya Institute of Technology",
        period: "2024 – Present",
        location: "Bengaluru, India",
        bullets: [
          "Developed interactive frontend prototypes and relational database schemas for semester lab projects.",
          "Applied clean code structure, form validation, and cross-device testing across desktop and mobile."
        ]
      }
    ],
    projects: [
      {
        title: "Personal Resume, Bio-Data & Interactive Builder",
        stack: "HTML5 · CSS3 · jQuery · JavaScript · GitHub Pages",
        description:
          "A multi-page responsive website featuring a switchable-template Resume, formal HTML table Bio-Data, live Resume Builder with localStorage autosave, photo upload, JSON export/import, and A4 PDF printing.",
        link: "https://github.com/ayushanand1604/resume_ayush"
      },
      {
        title: "Campus Event & Attendance Tracker",
        stack: "HTML5 · CSS3 · JavaScript · SQL",
        description:
          "Web-based portal designed for student clubs to schedule workshops, register participants, and track attendance summaries with filterable views.",
        link: "https://github.com/ayushanand1604"
      },
      {
        title: "DSA Practice & Study Planner",
        stack: "JavaScript · LocalStorage · Responsive CSS",
        description:
          "Interactive tracker for organizing Data Structures & Algorithms topics, daily coding streaks, revision notes, and semester exam schedules.",
        link: "https://github.com/ayushanand1604"
      }
    ],
    skills: [
      { name: "HTML5 & Semantic Markup", level: 92 },
      { name: "CSS3 / Flexbox / Grid", level: 88 },
      { name: "JavaScript (ES6+)", level: 84 },
      { name: "jQuery & DOM Manipulation", level: 82 },
      { name: "C++ / Java & DSA", level: 80 },
      { name: "Git, GitHub & Cloud Hosting", level: 86 },
      { name: "SQL & DBMS", level: 78 },
      { name: "Python Fundamentals", level: 74 }
    ],
    tools: [
      "VS Code",
      "Git & GitHub",
      "GitHub Pages",
      "MySQL",
      "Chrome DevTools",
      "Postman",
      "Linux CLI",
      "Figma"
    ],
    certifications: [
      "Responsive Web Design Certification (HTML5 & CSS3)",
      "JavaScript Algorithms & Data Structures Fundamentals",
      "Version Control with Git, GitHub & Cloud Deployment",
      "Database Management Systems & SQL Basics"
    ],
    achievements: [
      "Built and cloud-deployed a multi-page Resume & Bio-Data Builder website on GitHub Pages.",
      "Solved 250+ Data Structures & Algorithms problems across coding practice platforms.",
      "Active participant in hackathons, coding contests, and technical workshops at Sir MVIT."
    ],
    biodata: {
      fatherName: "Anil Kumar Singh",
      motherName: "Anita Singh",
      dob: "28 February 2006",
      gender: "Male",
      nationality: "Indian",
      maritalStatus: "Unmarried",
      languages: "English, Hindi, Kannada (Basic)",
      bloodGroup: "O+",
      religion: "Hindu",
      hobbies: "Software Development, Problem Solving, Web Design, Cricket, Music, Reading Tech Blogs",
      permanentAddress: "Bengaluru, Karnataka – 560064, India",
      currentAddress: "Near Sir MVIT Campus, Krishnadevaraya Nagar, Yelahanka, Bengaluru, Karnataka – 560064",
      declaration:
        "I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.",
      place: "Bengaluru, Karnataka",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })
    }
  };

  var DEFAULT_PREFS = {
    theme: "light",
    accent: "navy",
    template: "aurora",
    viewMode: "auto"
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeObjects(base, override) {
    if (!override || typeof override !== "object") return deepClone(base);
    var out = deepClone(base);
    Object.keys(override).forEach(function (key) {
      if (
        override[key] !== null &&
        typeof override[key] === "object" &&
        !Array.isArray(override[key]) &&
        base[key] &&
        typeof base[key] === "object"
      ) {
        out[key] = mergeObjects(base[key], override[key]);
      } else if (override[key] !== undefined) {
        out[key] = override[key];
      }
    });
    return out;
  }

  function loadData() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_DATA);
      var merged = mergeObjects(DEFAULT_DATA, JSON.parse(raw));
      if (merged.profile && merged.profile.email === "harshsharma2802@gmail.com") {
        merged.profile.email = DEFAULT_DATA.profile.email;
      }
      return merged;
    } catch (e) {
      return deepClone(DEFAULT_DATA);
    }
  }

  function saveData(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetData() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore storage errors
    }
    return deepClone(DEFAULT_DATA);
  }

  function loadPrefs() {
    try {
      var raw = window.localStorage.getItem(PREFS_KEY);
      if (!raw) return deepClone(DEFAULT_PREFS);
      return mergeObjects(DEFAULT_PREFS, JSON.parse(raw));
    } catch (e) {
      return deepClone(DEFAULT_PREFS);
    }
  }

  function savePrefs(prefs) {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (!url) return "";
    var trimmed = String(url).trim();
    if (/^(https?:\/\/|mailto:|tel:)/i.test(trimmed)) return trimmed;
    if (/^[\w.-]+\.[a-z]{2,}/i.test(trimmed)) return "https://" + trimmed;
    return "#";
  }

  function shortUrl(url) {
    return String(url || "")
      .replace(/^https?:\/\/(www\.)?/i, "")
      .replace(/\/$/, "");
  }

  window.ResumeStore = {
    DEFAULT_DATA: DEFAULT_DATA,
    DEFAULT_PREFS: DEFAULT_PREFS,
    loadData: loadData,
    saveData: saveData,
    resetData: resetData,
    loadPrefs: loadPrefs,
    savePrefs: savePrefs,
    escapeHtml: escapeHtml,
    safeUrl: safeUrl,
    shortUrl: shortUrl,
    deepClone: deepClone
  };
})(window);
