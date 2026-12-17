export const portfolioData = {
  personal: {
    name: "Shaik Abdul Muqeem",
    displayName: "Abdul Muqeem",
    tagline: "CODING WITH 🔥 PASSION, CREATING WITH PURPOSE",
    role: "Full Stack Web Developer & QA Engineer",
    badge: "Available for Hire",
    location: "Hyderabad, India",
    email: "abdulmuqeemshaik04@gmail.com",
    phone: "+91 9849539733",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    resumeUrl: "",
    yearsExperience: "Learning & Building",
    bioIntro:
      "Hello! I'm Shaik Abdul Muqeem; — a passionate full-stack web developer and QA engineer. I thrive on turning imaginative ideas into robust digital realities, constantly seeking innovative ways to blend design, performance, and software reliability.",
    bioHighlights:
      "I possess a strong foundation in FRONT-END (React, JavaScript, HTML/CSS) and BACK-END (Python, Django, SQL) development, alongside a disciplined methodology in MANUAL TESTING and the SOFTWARE DEVELOPMENT LIFE CYCLE (SDLC).",
  },

  socials: [
    { name: "GitHub", url: "https://github.com", icon: "Github" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
    { name: "Email", url: "mailto:abdulmuqeemshaik04@gmail.com", icon: "Mail" },
  ],

  // 6 Skill Categories matching the 3x2 grid in the reference image
  specializedSkills: [
    {
      id: "frontend",
      title: "Frontend Development",
      description:
        "React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Responsive Design",
      icon: "Code2",
      isHighlighted: false,
    },
    {
      id: "backend",
      title: "Backend Development",
      description:
        "Python, Django Framework, RESTful APIs, MVC/MVT Architecture, CRUD Logic",
      icon: "Server",
      isHighlighted: true, // Highlights with bright neon lime like in screenshot!
    },
    {
      id: "database",
      title: "Database Management",
      description:
        "SQL, Relational DB Design, Complex Joins, Normalization, Query Tuning",
      icon: "Database",
      isHighlighted: false,
    },
    {
      id: "qa-testing",
      title: "Software QA & Testing",
      description:
        "Manual Testing, SDLC & STLC, Test Case Design, Bug Reporting, Defect Life Cycle",
      icon: "ShieldCheck",
      isHighlighted: false,
    },
    {
      id: "version-control",
      title: "Version Control & Tools",
      description:
        "Git, GitHub Collaboration, Branching Workflows, VS Code Environment",
      icon: "GitBranch",
      isHighlighted: false,
    },
    {
      id: "documentation",
      title: "Process & Documentation",
      description:
        "MS Office Suite (Excel, Word), Agile & Scrum Concepts, Requirement Traceability",
      icon: "FileSpreadsheet",
      isHighlighted: false,
    },
  ],

  // Categories for filter tabs
  categories: [
    { id: "all", label: "All Projects" },
    { id: "fullstack", label: "Python & Django" },
    { id: "react", label: "React.js" },
    { id: "testing", label: "Manual QA & Testing" },
    { id: "sql", label: "SQL & Databases" },
    { id: "htmlcss", label: "HTML5 & CSS3" },
  ],

  // Modular project templates for Shaik Abdul Muqeem
  projects: [
    {
      id: "proj-1",
      title: "Full-Stack Portal with Python & Django",
      category: "fullstack",
      stackType: "Python & Django",
      shortDescription:
        "End-to-end full stack web application featuring custom authentication, MVT architecture, relational SQL database, and dynamic templates.",
      tags: ["Python", "Django", "SQL", "HTML5", "CSS3"],
      previewType: "app",
      previewBg: "bg-slate-900 border-slate-700",
      accentColor: "#d4ff00",
      highlights: [
        "Architected complete MVT structure with secure Django auth & CSRF",
        "Normalized relational database models with foreign keys & indexes",
        "Configured clean REST endpoints for seamless frontend communication",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "https://example.com",
    },
    {
      id: "proj-2",
      title: "Modern React Analytics & Workflow Dashboard",
      category: "react",
      stackType: "React.js",
      shortDescription:
        "Interactive single-page application built with modern React hooks, state management, customizable data filters, and Tailwind styling.",
      tags: ["React.js", "JavaScript", "Tailwind CSS", "Hooks"],
      previewType: "dashboard",
      previewBg: "bg-emerald-950/60 border-emerald-800/40",
      accentColor: "#10b981",
      highlights: [
        "Modular functional components utilizing custom React hooks",
        "Real-time search, filter, and dynamic item state toggling",
        "Client-side state caching using browser LocalStorage APIs",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "https://example.com",
    },
    {
      id: "proj-3",
      title: "Comprehensive Web App QA & Testing Suite",
      category: "testing",
      stackType: "Manual Testing & SDLC",
      shortDescription:
        "Rigorous manual testing documentation covering 50+ Test Cases, Boundary Value Analysis, Bug Severity Reports, and Traceability Matrix.",
      tags: ["Manual Testing", "SDLC", "STLC", "Bug Reports", "Excel"],
      previewType: "qa",
      previewBg: "bg-amber-950/50 border-amber-800/40",
      accentColor: "#f59e0b",
      highlights: [
        "Designed comprehensive test scenarios covering functional & security flows",
        "Applied Boundary Value Analysis (BVA) & Equivalence Partitioning (EP)",
        "Documented defect reports with reproduction steps & severity classification",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "#",
    },
    {
      id: "proj-4",
      title: "E-Commerce Database Schema & SQL Analytics",
      category: "sql",
      stackType: "SQL & Databases",
      shortDescription:
        "Relational database model normalized to 3NF with multi-table queries, stored procedures, revenue analytics, and performance indexing.",
      tags: ["SQL", "Relational DB", "Joins", "Aggregation"],
      previewType: "database",
      previewBg: "bg-indigo-950/60 border-indigo-800/40",
      accentColor: "#6366f1",
      highlights: [
        "Designed normalized 3NF ER schema for customers, orders, and inventory",
        "Wrote complex analytical queries using INNER, LEFT, and FULL joins",
        "Implemented Aggregate functions, GROUP BY, and Subqueries",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "#",
    },
    {
      id: "proj-5",
      title: "Python Data Automation & Web Extractor",
      category: "fullstack",
      stackType: "Python Scripting",
      shortDescription:
        "Automated Python utility script for data collection, file manipulation, and formatted export to Excel spreadsheets and CSV reports.",
      tags: ["Python", "Automation", "File I/O", "Data Extraction"],
      previewType: "terminal",
      previewBg: "bg-slate-900 border-slate-700",
      accentColor: "#38bdf8",
      highlights: [
        "Automated repetitive data processing workflows using Python",
        "Structured exception handling and logging pipelines",
        "Exported clean formatted datasets to MS Excel spreadsheets",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "https://example.com",
    },
    {
      id: "proj-6",
      title: "Pixel-Perfect Responsive Landing Page",
      category: "htmlcss",
      stackType: "HTML5 & CSS3",
      shortDescription:
        "High-performance semantic HTML5 and modern CSS3 layout featuring CSS Grid, Flexbox, smooth keyframe animations, and mobile accessibility.",
      tags: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Grid"],
      previewType: "landing",
      previewBg: "bg-rose-950/50 border-rose-800/40",
      accentColor: "#f43f5e",
      highlights: [
        "100% semantic HTML structure adhering to web accessibility standards",
        "Advanced CSS Grid and Flexbox layouts without heavy framework bloat",
        "Cross-browser tested across modern mobile, tablet, and desktop screens",
      ],
      githubUrl: "https://github.com",
      liveDemoUrl: "https://example.com",
    },
  ],

  // Wall of Certifications (Option 3: Developer Credential Vault)
  certifications: [
    {
      id: "cert-1",
      title: "Full Stack Web Development & QA Engineering",
      category: "fullstack",
      issuer: "10,000 Coders Academy",
      credentialId: "10KC-FSQA-2026-SAM",
      issueDate: "2026",
      status: "Active & Verified",
      skills: ["Python", "Django", "React", "SQL", "Manual Testing", "Git"],
      verificationUrl: "#",
      pdfUrl: "#",
      description:
        "Comprehensive professional training covering frontend, backend, relational database architecture, and end-to-end SDLC/STLC test design.",
    },
    {
      id: "cert-2",
      title: "Python & Django Backend Architecture",
      category: "backend",
      issuer: "Python Software Development Institute",
      credentialId: "PY-DJ-8924-SAM",
      issueDate: "2026",
      status: "Active & Verified",
      skills: ["Python 3", "Django", "REST APIs", "CRUD Operations", "MVC/MVT"],
      verificationUrl: "#",
      pdfUrl: "#",
      description:
        "Validation of object-oriented Python, Django web application frameworks, database ORM, and secure RESTful endpoint creation.",
    },
    {
      id: "cert-3",
      title: "Manual Testing, SDLC & Defect Lifecycle Management",
      category: "testing",
      issuer: "QA & Software Testing Standards",
      credentialId: "QA-STLC-9031-SAM",
      issueDate: "2026",
      status: "Active & Verified",
      skills: [
        "Manual Testing",
        "Test Case Design",
        "BVA / EP",
        "Bug Tracking",
        "SDLC/STLC",
      ],
      verificationUrl: "#",
      pdfUrl: "#",
      description:
        "Accreditation in black-box testing methodologies, boundary value analysis, test plan creation, and bug reporting with zero defect leakages.",
    },
    {
      id: "cert-4",
      title: "Relational Database Schema Design & SQL Optimization",
      category: "sql",
      issuer: "Database Engineering Society",
      credentialId: "SQL-REL-5512-SAM",
      issueDate: "2026",
      status: "Active & Verified",
      skills: [
        "SQL",
        "Relational Schemas",
        "Complex Joins",
        "Normalization 3NF",
        "Indexing",
      ],
      verificationUrl: "#",
      pdfUrl: "#",
      description:
        "Rigorous testing of database normalization, relational entity modeling, aggregate reporting queries, subqueries, and performance tuning.",
    },
    {
      id: "cert-5",
      title: "Modern Frontend Development with React.js & JavaScript",
      category: "frontend",
      issuer: "Frontend Developers Certification Board",
      credentialId: "REACT-JS-7740-SAM",
      issueDate: "2026",
      status: "Active & Verified",
      skills: [
        "React.js",
        "JavaScript ES6+",
        "Tailwind CSS",
        "Component Architecture",
        "Hooks",
      ],
      verificationUrl: "#",
      pdfUrl: "#",
      description:
        "Single-page application (SPA) architecture, state management, reactive DOM manipulation, and responsive UI engineering.",
    },
  ],

  // Accomplishments matching the black section with glowing stars in screenshot
  accomplishments: [
    {
      icon: "✦",
      iconColor: "#d4ff00",
      title: "10,000 Coders Intensive Fellowship Completion",
      description:
        "Mastered end-to-end full stack development (Python, Django, React, SQL) alongside rigorous software testing and SDLC standards.",
    },
    {
      icon: "✦",
      iconColor: "#818cf8",
      title: "Architected Scalable Full-Stack Web Solutions",
      description:
        "Engineered responsive web applications combining React interfaces with Django backend services and normalized database models.",
    },
    {
      icon: "✦",
      iconColor: "#d4ff00",
      title: "Authored 50+ Manual Test Cases & Zero Defect Standards",
      description:
        "Implemented industry-standard STLC protocols, defect traceability matrices, and edge-case testing methodologies.",
    },
  ],
};
