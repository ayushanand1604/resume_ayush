/* ==========================================================================
   Default Editable Profile Data & LocalStorage Persistence Helpers
   Note: Replace placeholder fields directly here OR use builder.html live.
   ========================================================================== */

(function (window) {
  "use strict";

  var STORAGE_KEY = "harsh_resume_builder_v1";
  var PREFS_KEY = "harsh_resume_prefs_v1";

  var DEFAULT_DATA = {
    isDemo: true,
    photo: "assets/profile.jpg",
    profile: {
      fullName: "Harsh",
      headline: "Computer Science Student & Full-Stack Web Developer",
      location: "India",
      email: "your.email@example.com",
      phone: "+91 00000 00000",
      github: "https://github.com/harshks2802-cyber",
      linkedin: "https://linkedin.com/in/your-username",
      portfolio: "https://harshks2802-cyber.github.io/resume-webiste/",
      summary:
        "Detail-oriented software developer and undergraduate student passionate about building clean, responsive web applications using HTML5, CSS3, JavaScript, and modern cloud platforms. Eager to contribute to impactful engineering teams and solve real-world problems.",
      availability: "Open to Internships & Full-Time Roles",
      yearsLabel: "B.E. / B.Tech"
    },
    education: [
      {
        degree: "Bachelor of Engineering (Computer Science)",
        institution: "Your College / University Name",
        period: "2023 – 2027",
        score: "CGPA: — / 10",
        details: "Coursework: Web Development, Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks."
      },
      {
        degree: "Senior Secondary (Class XII)",
        institution: "Your Higher Secondary School",
        period: "2021 – 2023",
        score: "Percentage: — %",
        details: "Major in Physics, Chemistry, Mathematics & Computer Science."
      },
      {
        degree: "Secondary School (Class X)",
        institution: "Your High School",
        period: "2020 – 2021",
        score: "Percentage: — %",
        details: "Completed with strong foundations in Mathematics and Science."
      }
    ],
    experience: [
      {
        role: "Web Development Intern / Project Lead",
        organization: "Organization / Campus Club",
        period: "2025 – Present",
        location: "Remote / On-site",
        bullets: [
          "Built responsive multi-page web interfaces using semantic HTML5, CSS3, jQuery, and JavaScript.",
          "Collaborated via Git and GitHub workflows and deployed static sites to cloud hosting platforms.",
          "Improved accessibility, mobile responsiveness, and page load performance."
        ]
      }
    ],
    projects: [
      {
        title: "Personal Resume & Bio-Data Website",
        stack: "HTML5 · CSS3 · jQuery · JavaScript",
        description:
          "A multi-page responsive resume, formal bio-data, and live interactive resume builder with print-ready PDF export and GitHub Pages cloud deployment.",
        link: "https://github.com/harshks2802-cyber/resume-webiste"
      },
      {
        title: "Student Task & Study Planner",
        stack: "JavaScript · LocalStorage · CSS Grid",
        description:
          "A browser-based productivity tracker for managing assignments, deadlines, and exam preparation with filterable status views.",
        link: "https://github.com/harshks2802-cyber"
      }
    ],
    skills: [
      { name: "HTML5 & Semantic Markup", level: 92 },
      { name: "CSS3 / Flexbox / Grid", level: 88 },
      { name: "JavaScript (ES6+)", level: 82 },
      { name: "jQuery & DOM Manipulation", level: 80 },
      { name: "Git, GitHub & Cloud Hosting", level: 85 },
      { name: "SQL & Database Basics", level: 74 }
    ],
    tools: ["VS Code", "Git & GitHub", "GitHub Pages", "Chrome DevTools", "Figma", "Linux CLI"],
    certifications: [
      "Responsive Web Design Certification (Update with yours)",
      "JavaScript Algorithms & Data Structures (Update with yours)",
      "Version Control with Git & GitHub Workshop"
    ],
    achievements: [
      "Built and deployed a multi-page Resume Builder web application.",
      "Active participant in coding contests and technical club events."
    ],
    biodata: {
      fatherName: "[Father's Name]",
      motherName: "[Mother's Name]",
      dob: "[DD Month YYYY]",
      gender: "Male",
      nationality: "Indian",
      maritalStatus: "Unmarried",
      languages: "English, Hindi",
      bloodGroup: "[Blood Group]",
      religion: "[Optional]",
      hobbies: "Web Design, Coding, Reading, Music, Traveling",
      permanentAddress: "[House/Street, City, State, PIN Code, India]",
      currentAddress: "[Same as Permanent Address]",
      declaration:
        "I hereby declare that all the information furnished above is true, complete, and correct to the best of my knowledge and belief.",
      place: "[City, State]",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })
    }
  };

  var DEFAULT_PREFS = {
    theme: "light",
    accent: "navy",
    template: "modern"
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
      return mergeObjects(DEFAULT_DATA, JSON.parse(raw));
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
