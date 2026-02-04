export type NavItem = {
  readonly href: string;
  readonly label: string;
};

export type SocialLink = {
  readonly label: "LinkedIn" | "GitHub";
  readonly href: string;
};

export type ProjectLink = {
  readonly label: string;
  readonly href: string;
};

export type Project = {
  readonly name: string;
  readonly description: string;
  readonly techStack: readonly string[];
  readonly links: readonly ProjectLink[];
};

export type EmphasisTextPart = {
  readonly text: string;
  readonly emphasis?: boolean;
};

export type ExperienceRoadmapItem = {
  readonly company: string;
  readonly position: string;
  readonly timeline: string;
};

export type SkillCategory = {
  readonly category: string;
  readonly skills: readonly string[];
};

export type FeaturedProject = {
  readonly name: string;
  readonly techStack: readonly string[];
};

export type Profile = {
  readonly fullName: string;
  readonly professionalTitle: string;
  readonly currentCompany: string;
  readonly location: string;
  readonly email: string;
  readonly github: string;
  readonly linkedin: string;
  readonly tagline: string;
  readonly resumeUrl: string;
  readonly availability: string;
  readonly primaryTechStack: readonly string[];
};

const profile = {
  fullName: "Joseph M V",
  professionalTitle: "Software Developer",
  currentCompany: "Ealsuite",
  location: "Kerala, India",
  email: "josephmv43@gmail.com",
  github: "https://github.com/joseph-mv",
  linkedin: "https://linkedin.com/in/josephmv",
  tagline: "",
  resumeUrl: "/Joseph_M_V_Resume.pdf",
  availability: "Open to opportunities",
  primaryTechStack: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Python"],
} as const satisfies Profile;

export const siteContent = {
  profile,
  global: {
    siteTitle: "Software Developer | Full-Stack JavaScript & Python",
    siteDescription:
      "Software developer with real-world experience building scalable, reliable web applications and workflow systems using JavaScript, Python, React, and Next.js.",
    primaryCtaText: "View Projects",
    secondaryCtaText: "Contact Me",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ] satisfies readonly NavItem[],
  home: {
    heroHeadline: `Hi, I'm ${profile.fullName}`,
    heroSubheadline:
      "Software Developer building scalable web applications, workflow systems, and production-ready frontend architectures.",
    introParts: [
      {
        text: "I'm a software developer with hands-on experience working on production systems at ",
      },
      { text: profile.currentCompany, emphasis: true },
      {
        text: ". I contribute to ",
      },
      { text: "Axle", emphasis: true },
      {
        text: ", a no-code workflow platform, where I build reliable workflow builders, validation systems, and scalable frontend architecture using React, Next.js, and Redux.",
      },
    ] satisfies readonly EmphasisTextPart[],
    experienceRoadmap: [
      {
        company: "Ealsuite",
        position: "Software Developer",
        timeline: "Oct 2022 – Feb 2024",
      },
      {
        company: "Chegg India & Photomath",
        position: "Problem Solver",
        timeline: "Oct 2022 – Feb 2024",
      },
    ] satisfies readonly ExperienceRoadmapItem[],
    skillsCategories: [
      {
        category: "Frontend",
        skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS"],
      },
      {
        category: "Backend",
        skills: ["Node.js", "Express.js", "Python", "Django", "FastAPI"],
      },
      {
        category: "Database",
        skills: ["MongoDB", "SQL / MySQL"],
      },
      {
        category: "Mobile",
        skills: ["React Native", "Flutter"],
      },
      {
        category: "Tools & Others",
        skills: ["Redux", "REST APIs", "Git & GitHub", "AWS", "Firebase"],
      },
    ] satisfies readonly SkillCategory[],
    featuredProjects: [
      {
        name: "TripTide",
        techStack: ["React", "Node.js", "MongoDB", "Redux"],
      },
      {
        name: "DailyDo",
        techStack: ["React", "TypeScript", "IndexedDB"],
      },
      {
        name: "Habit Tracker",
        techStack: ["React Native"],
      },
    ] satisfies readonly FeaturedProject[],
  },
  about: {
    heading: "About Me",
    description: [
      "I'm a software developer with strong experience building and maintaining complex, real-world web applications. At Ealsuite, I worked on Axle, a no-code workflow platform, and Ealsuite Relay, a Flutter-based production application.",
      "I architected a config-driven workflow builder that dynamically generates nodes, edges, and workflow JSON, reducing workflow errors by nearly 95% and significantly improving build reliability. I led frontend architecture improvements using Redux, refactors, and validation systems to ensure long-term scalability and maintainability.",
      "My work includes dynamic node and edge generation, workflow validation, and scalable state management using Redux. I regularly debug and improve existing code, refactor components for long-term maintainability, and optimize performance, usability, and configuration stability.",
      "As an engineer, I enjoy working across the stack on features such as API integrations, workflow import/export, execution logging, and custom UI tooling. I bring a curiosity-driven learning mindset and continuously strengthen my skills in JavaScript, React, Node.js, and Python, focusing on practical solutions that deliver real product value.",
    ] as const,
    skillsHeading: "Skills & Technologies",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "Node.js",
      "Express.js",
      "Python",
      "Django",
      "FastAPI",
      "MongoDB",
      "SQL / MySQL",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Flutter",
      "React Native",
      "REST APIs",
      "AWS",
      "Firebase",
      "Git & GitHub",
      "Data Structures & Algorithms",
    ] as const,
    experience: [
      {
        title: "Software Developer — Ealsuite",
        duration: "Oct 2022 – Feb 2024",
        product: "Axle (No-Code Workflow Platform), Ealsuite Relay (Flutter Application)",
        responsibilities: [
          "Architected a config-driven workflow builder generating nodes, edges, and JSON, reducing workflow errors by ~95%",
          "Led frontend architecture using Redux and large-scale refactors to improve state consistency and scalability",
          "Delivered end-to-end workflow reliability through validation, migrations, and import/export flows",
          "Improved long-term maintainability and performance across the frontend codebase",
          "Owned production stability for Ealsuite Relay (Flutter), diagnosing and resolving critical production issues",
        ] as const,
      },
      {
        title: "Problem Solver — Chegg India & Photomath",
        duration: "Oct 2022 – Feb 2024",
        product: "",
        responsibilities: [
          "Solved complex mathematics and mechanical engineering problems with accuracy",
          "Delivered solutions within strict deadlines while managing time efficiently",
        ] as const,
      },
    ] as const,
  },
  projects: {
    heading: "Projects",
    intro:
      "A selection of personal projects and real-world systems demonstrating my experience building scalable applications, workflow tools, and performance-focused web products.",
    items: [
      {
        name: "TripTide — Travel Planning for Road Travelers",
        description:
          "A full-stack travel planning platform offering route-based location suggestions and personalized itinerary management. Impact: reduced trip planning time by ~30% and built a custom MongoDB database with 400,000+ location documents.",
        techStack: [
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Redux",
          "Mapbox API",
          "Unsplash API",
          "Wikidata API",
        ],
        links: [
          { label: "GitHub", href: "https://github.com/joseph-mv/TripTide.git" },
          { label: "Live", href: "https://trip-tide.vercel.app/" },
        ],
      },
      {
        name: "DailyDo — To-Do List Application",
        description:
          "A productivity-focused to-do application built with performance, offline support, and maintainability in mind. Impact: improved user productivity and experience by ~40% and reduced bugs by ~30% through clean architecture and unit testing.",
        techStack: ["React.js", "TypeScript", "Tailwind CSS", "IndexedDB", "Vitest"],
        links: [
          { label: "GitHub", href: "https://github.com/joseph-mv/daily_do" },
          { label: "Live", href: "https://daily-do-yo3f.vercel.app/" },
        ],
      },
      {
        name: "Habit Tracker — Mobile Application",
        description:
          "A React Native habit tracking app supporting daily streaks, progress visualization, and offline persistence.",
        techStack: ["React Native"],
        links: [],
      },
    ] satisfies readonly Project[],
  },
  contact: {
    heading: "Get In Touch",
    description:
      "I'm open to full-time roles, freelance opportunities, and collaborations on interesting engineering problems. Feel free to reach out.",
    formLabels: {
      name: "Name",
      email: "Email",
      message: "Message",
    },
    formSubmitText: "Send Message",
    formErrors: {
      required: "This field is required",
      invalidEmail: "Please enter a valid email address",
    },
    emailLabel: "Email",
    emailAddress: profile.email,
    socialLinks: [
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
    ] satisfies readonly SocialLink[],
  },
  footer: {
    textTemplate: "© {YEAR} Joseph M V. All rights reserved.",
    note: "Built with Next.js, TypeScript, and Tailwind CSS.",
  },
  seo: {
    defaultMetaTitle: "Joseph M V — Software Developer | Full-Stack JavaScript & Python",
    defaultMetaDescription:
      "Portfolio of Joseph M V, a software developer experienced in building scalable web applications, workflow systems, and production-ready frontend architectures using React, Next.js, JavaScript, and Python.",
  },
} as const;

