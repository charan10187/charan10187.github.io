/* ==========================================================================
   PORTFOLIO CONFIGURATION FILE — SRI CHARAN SUREPALLI
   ==========================================================================
   HOW TO USE THIS FILE:
   - Edit any text inside quotes ("...") to update your website instantly.
   - To add a new skill, project, or experience item, just copy an existing
     block { ... }, paste it below with a comma, and edit the text.
   - Use **word** inside About paragraphs to make text BOLD automatically.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  /* ------------------------------------------------------------------------
     1. PERSONAL INFO, PHOTO & RESUME
     ------------------------------------------------------------------------ */
  personal: {
    firstName: "Sri Charan",                  // Shown in the top-left navbar
    fullName: "Sri Charan Surepalli",         // Shown in the Hero headline & footer
    initials: "SC",                           // Fallback avatar if photo.jpg is missing
    photoFile: "photo.jpg",                   // Keep photo.jpg in the same folder
    resumeFile: "resume.pdf",                 // Keep resume.pdf in the same folder
    resumeDownloadName: "Sri_Charan_Surepalli_Resume.pdf",
    roleLine: "Python & AI Enthusiast  ·  Full-Stack Developer",
    heroSummary:
      "B.Tech CSE (Data Science) undergraduate building practical machine learning applications, real-time computer vision systems, and clean, scalable web products.",

    // Status pill above your name in the Hero section
    statusText: "Incubation Intern at",
    showZohoLogoInHero: true                  // Set false if you want text only
  },

  /* ------------------------------------------------------------------------
     2. SOCIAL LINKS & CONTACT DETAILS
     ------------------------------------------------------------------------ */
  links: {
    email: "charan10187@gmail.com",
    github: "https://github.com/charan10187",
    githubHandle: "@charan10187",
    linkedin: "https://www.linkedin.com/in/sri-charan-surepalli/",
    leetcode: "https://leetcode.com/u/surepalli_sri_charan/",
    leetcodeHandle: "@surepalli_sri_charan"
  },

  /* ------------------------------------------------------------------------
     3. FLOATING TECH STACK BADGES AROUND YOUR PROFILE PICTURE
     ------------------------------------------------------------------------
     - Keep up to 8 items so they sit cleanly in orbit without overlapping.
     - "color" changes the small signature dot next to each tech name.
     - "dx", "dy", "rot" control where each badge scatters when you scroll!
     ------------------------------------------------------------------------ */
  orbitTechBadges: [
    { label: "Python",     color: "#3776AB", pos: "pos-1", float: "float-a", dx: -440, dy: -260, rot: -28 },
    { label: "Java",       color: "#f97316", pos: "pos-2", float: "float-b", dx:  450, dy: -240, rot:  26 },
    { label: "JavaScript", color: "#eab308", pos: "pos-3", float: "float-c", dx: -560, dy:  -70, rot: -34 },
    { label: "MySQL",      color: "#0284c7", pos: "pos-4", float: "float-d", dx:  540, dy:  -60, rot:  32 },
    { label: "Flask",      color: "#14b8a6", pos: "pos-5", float: "float-b", dx: -500, dy:  190, rot: -24 },
    { label: "HTML & CSS", color: "#ef4444", pos: "pos-6", float: "float-a", dx:  520, dy:  180, rot:  28 },
    { label: "Git",        color: "#f05032", pos: "pos-7", float: "float-d", dx: -370, dy:  350, rot: -30 },
    { label: "REST APIs",  color: "#0ea5e9", pos: "pos-8", float: "float-c", dx:  390, dy:  340, rot:  25 }
  ],

  /* ------------------------------------------------------------------------
     4. ABOUT SECTION (Use **text** for bold highlights)
     ------------------------------------------------------------------------ */
  about: {
    heading: "Bridging AI Intelligence with Scalable Software",
    paragraphs: [
      "I'm **Sri Charan Surepalli**, currently an **Incubation Intern at Zoho Corporation** and a Computer Science & Engineering (Data Science) undergraduate at **Rajeev Gandhi Memorial College of Engineering and Technology**.",
      "My focus lies at the intersection of **Python, Machine Learning, and Full-Stack Development**. Whether it's deploying a pulmonology antibiotic predictor powered by scikit-learn and Flask, building real-time deep learning face recognition pipelines, or engineering responsive web interfaces, I love turning ideas into practical, dependable software.",
      "Alongside building projects, I consistently practice Data Structures & Algorithms on **LeetCode** and continuously strengthen my engineering skills to design clean, scalable applications."
    ],
    // 3 quick highlight cards shown on the right side of About Me
    // icon options: "zoho", "graduation", "code", "briefcase"
    highlights: [
      { label: "Current Role", value: "Incubation Intern @ Zoho", icon: "zoho" },
      { label: "Degree",       value: "B.Tech CSE (Data Science)", icon: "graduation" },
      { label: "Core Focus",   value: "AI / ML & Scalable Full-Stack", icon: "code" }
    ]
  },

  /* ------------------------------------------------------------------------
     5. EXPERIENCE & EDUCATION CARDS
     ------------------------------------------------------------------------
     - badgeStyle: "teal" (Experience) or "sky" (Education)
     - showZohoLogo: true displays the official-color Zoho 4-tile SVG logo
     ------------------------------------------------------------------------ */
  journey: [
    {
      type: "Experience",
      badgeStyle: "teal",
      date: "Present",
      role: "Incubation Intern",
      organization: "Zoho Corporation",
      showZohoLogo: true,
      points: [
        "Working across core technical stacks to strengthen full-stack engineering fundamentals.",
        "Learning and applying software architecture practices to design and build scalable projects.",
        "Writing clean, maintainable code with focus on problem-solving and system reliability."
      ]
    },
    {
      type: "Education",
      badgeStyle: "sky",
      date: "2022 – 2026",
      role: "B.Tech in CSE (Data Science)",
      organization: "Rajeev Gandhi Memorial College of Engineering and Technology",
      showZohoLogo: false,
      points: [
        "Specializing in Computer Science & Engineering with a strong focus on Data Science and Machine Learning.",
        "Built hands-on projects spanning predictive healthcare analytics, deep learning computer vision, and responsive web development.",
        "Actively developing strong DSA, API design, and database engineering skills."
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     6. SKILLS & TECHNOLOGIES
     ------------------------------------------------------------------------
     - icon options: "code", "ai", "web", "database"
     - Add or remove strings inside "items" anytime!
     ------------------------------------------------------------------------ */
  skills: [
    {
      category: "Languages",
      icon: "code",
      items: ["Python", "Java", "JavaScript", "HTML5", "CSS3"]
    },
    {
      category: "AI & Data",
      icon: "ai",
      items: ["scikit-learn", "Pandas", "OpenCV", "Deep Learning"]
    },
    {
      category: "Web & APIs",
      icon: "web",
      items: ["Flask", "Tailwind CSS", "REST APIs", "Responsive UI"]
    },
    {
      category: "Database & Tools",
      icon: "database",
      items: ["MySQL", "Git", "GitHub", "Render"]
    }
  ],

  /* ------------------------------------------------------------------------
     7. FEATURED PROJECTS & FILTER TABS
     ------------------------------------------------------------------------
     HOW TO ADD A NEW PROJECT:
     Copy one object inside "projects", paste it at the bottom, and edit!
     - categories: Must match the "id" values in "projectFilters" (e.g., ["ai"], ["web"], or ["ai", "web"])
     - bannerStyle: "banner-1", "banner-2", or "banner-3"
     - icon: "pulse", "eye", "monitor", "code", or "ai"
     - badgeStyle: "teal" or "sky"
     ------------------------------------------------------------------------ */
  projectFilters: [
    { id: "all", label: "All" },
    { id: "ai",  label: "AI / ML" },
    { id: "web", label: "Web / UI" }
  ],

  projects: [
    {
      title: "MediPredict Pro",
      subtitle: "Healthcare ML Web App",
      badge: "AI + Full-Stack",
      badgeStyle: "teal",
      bannerStyle: "banner-1",
      icon: "pulse",
      categories: ["ai", "web"],
      description:
        "Pulmonology antibiotic predictor web app that predicts the most suitable antibiotic treatment based on patient age, gender, diagnosis, resistance test, complications, and comorbidities.",
      tech: ["Python", "Flask", "scikit-learn", "Pandas", "Tailwind CSS"],
      links: [
        { label: "Live Demo", url: "https://drug-predictor-by-s-sri-charan-8gxf.onrender.com/", primary: true },
        { label: "GitHub",    url: "https://github.com/charan10187", primary: false }
      ]
    },
    {
      title: "Face & Gender Recognition System",
      subtitle: "Real-Time Computer Vision",
      badge: "Deep Learning",
      badgeStyle: "sky",
      bannerStyle: "banner-2",
      icon: "eye",
      categories: ["ai"],
      description:
        "Real-time face detection, identification, and gender classification system using deep learning facial encoding and comparison — suited for security, attendance, and access control.",
      tech: ["Python", "OpenCV", "Deep Learning"],
      links: [
        { label: "Source Code", url: "https://github.com/charan10187/FACE-GENDER-DETECTION-using-DL-", primary: true }
      ]
    },
    {
      title: "Swiggy Homepage Clone",
      subtitle: "Responsive Web Interface",
      badge: "Frontend UI",
      badgeStyle: "teal",
      bannerStyle: "banner-3",
      icon: "monitor",
      categories: ["web"],
      description:
        "Clean, responsive frontend recreation of Swiggy's homepage featuring structured layouts, modern styling, and interactive UI components built from scratch.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      links: [
        { label: "View on GitHub", url: "https://github.com/charan10187?tab=repositories", primary: false }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     8. LIVE CODING PROGRESS USERNAMES (GitHub & LeetCode)
     ------------------------------------------------------------------------ */
  codingProgress: {
    githubUsername: "charan10187",
    leetcodeUsername: "surepalli_sri_charan"
  },

  /* ------------------------------------------------------------------------
     9. CONTACT SECTION TEXT
     ------------------------------------------------------------------------ */
  contact: {
    heading: "Let's Connect & Build Something Great",
    description:
      "Interested in collaborating on Python, AI/ML, or full-stack web projects — or just want to say hello? My inbox is always open."
  }
};