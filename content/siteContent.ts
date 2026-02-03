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

export const siteContent = {
  global: {
    siteTitle: "Software Developer | Full‑Stack JavaScript & Python",
    siteDescription:
      "Software developer specializing in full‑stack development with JavaScript and Python, building reliable, user‑friendly systems and modern web applications.",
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
    heroHeadline: "Hi, I’m a Software Developer",
    heroSubheadline:
      "I build reliable, user‑friendly web applications and workflow systems using JavaScript, Python, React, and Next.js.",
    introParts: [
      {
        text: "I’m a full‑stack software developer currently working at ",
      },
      { text: "Ealsuite", emphasis: true },
      { text: ", contributing to " },
      { text: "Axle", emphasis: true },
      {
        text: ", a no‑code workflow platform. I focus on building systems that help users design, manage, and execute complex workflows with confidence.",
      },
    ] satisfies readonly EmphasisTextPart[],
  },
  about: {
    heading: "About Me",
    description: [
      "I’m a software developer with hands‑on experience building and maintaining real‑world production systems. At Ealsuite, I work on Axle — a no‑code workflow platform built with Next.js and React Flow — where I contribute across the workflow builder, validation logic, and platform reliability.",
      "My work includes dynamic node and edge generation, workflow validation, and scalable state management using Redux. I regularly debug and improve existing code, refactor components for long‑term maintainability, and optimize performance, usability, and configuration stability.",
      "As an engineer, I enjoy working across the stack on features such as API integrations, workflow import/export, execution logging, and custom UI tooling. I bring a curiosity‑driven learning mindset and continuously strengthen my skills in JavaScript, React, Node.js, and Python, focusing on practical solutions that deliver real product value.",
    ] as const,
    skillsHeading: "Skills & Technologies",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "React Flow",
      "Redux",
      "Node.js",
      "Python",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "REST APIs",
      "Git & GitHub",
    ] as const,
    experience: {
      currentRoleTitle: "Software Developer — Ealsuite",
      product: "Axle (No‑Code Workflow Platform)",
      responsibilities: [
        "Build and maintain workflow builder features using Next.js and React Flow",
        "Implement dynamic node and edge generation for complex workflows",
        "Develop workflow validation logic to ensure correctness and reliability",
        "Manage scalable application state using Redux",
        "Refactor existing components for maintainability and performance",
        "Identify and resolve bugs across the codebase",
        "Improve usability, performance, and configuration stability",
      ] as const,
    },
  },
  projects: {
    heading: "Projects",
    intro:
      "A selection of projects and real‑world features that demonstrate my experience building scalable systems, workflow tools, and modern web applications.",
    items: [
      {
        name: "Axle — Workflow Builder Features",
        description:
          "Selected real‑world workflow builder features and reliability improvements I contributed to, including validation, configuration stability, and workflow tooling.",
        techStack: ["Next.js", "React", "TypeScript", "JavaScript"],
        links: [
          { label: "LinkedIn", href: "https://www.linkedin.com/in/josephmv/" },
        ],
      },
      {
        name: "Personal Website (This Portfolio)",
        description:
          "A fast, content-first portfolio site built with Next.js App Router, TypeScript, and Tailwind CSS, focused on accessibility and clean UI.",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
        links: [
          {
            label: "GitHub",
            href: "https://github.com/yourusername",
          },
        ],
      },
    ] satisfies readonly Project[],
  },
  contact: {
    heading: "Get In Touch",
    description:
      "I’m open to new opportunities, collaborations, and interesting engineering problems. Feel free to reach out if you’d like to work together or have a question.",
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
    emailAddress: "your.email@example.com",
    socialLinks: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/josephmv/" },
      { label: "GitHub", href: "https://github.com/yourusername" },
    ] satisfies readonly SocialLink[],
  },
  footer: {
    textTemplate: "© {YEAR} Your Name. All rights reserved.",
    note: "Built with Next.js, TypeScript, and Tailwind CSS.",
  },
  seo: {
    defaultMetaTitle: "Software Developer | Full‑Stack JavaScript & Python",
    defaultMetaDescription:
      "Personal website showcasing experience, projects, and skills as a full‑stack software developer working with JavaScript, Python, React, and Next.js.",
  },
} as const;

