import type { SiteContent } from './types';

const englishCv = {
  label: 'Download CV',
  note: 'PDF · English',
  file: 'cv/Yauheni_Mianitski_QA_CV_EN.pdf',
};

export const en = {
  meta: {
    title: 'Yauheni Mianitski — Full Stack QA Engineer',
    description:
      'Full Stack QA Engineer with 10+ years of experience across manual QA, test automation and QA leadership. Based in Vitebsk, Belarus.',
    ogImageAlt: 'Yauheni Mianitski — Full Stack QA Engineer',
  },
  ui: {
    skipToContent: 'Skip to content',
    mainNavigation: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menuTitle: 'Site navigation',
    navItems: [
      { id: 'about', label: 'About' },
      { id: 'expertise', label: 'Expertise' },
      { id: 'experience', label: 'Experience' },
      { id: 'skills', label: 'Skills' },
      { id: 'education', label: 'Education' },
      { id: 'contact', label: 'Contact' },
    ],
    languageLabel: 'Language',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    brandMark: 'YM',
    cvShort: 'CV',
    copyEmail: 'Copy email',
    copied: 'Copied',
    copyError: 'Copy failed',
    backToTop: 'Back to top',
    opensInNewTab: 'opens in a new tab',
    profileCardLabel: 'QA profile at a glance',
    metricsLabel: 'Selected QA outcomes',
  },
  cv: {
    primary: englishCv,
    alternate: {
      label: 'Russian version',
      note: 'PDF · Russian',
      file: 'cv/Yauheni_Mianitski_QA_CV_RU.pdf',
    },
  },
  hero: {
    eyebrow: 'Full Stack QA Engineer · 10+ years',
    firstName: 'Yauheni',
    lastName: 'Mianitski',
    headline: 'Quality that ships with confidence.',
    description:
      'I cover the full QA cycle — strategy, documentation, automation, CI/CD and team leadership — so risks surface earlier and releases become more predictable.',
    contactCta: "Let's talk",
    location: 'Vitebsk, Belarus',
    report: {
      eyebrow: 'QA / Profile',
      status: 'Since 2016',
      title: 'Quality, end to end.',
      checks: [
        'Test strategy & documentation',
        'Automation architecture',
        'UI, API & backend testing',
        'CI/CD & test environments',
        'QA leadership & mentoring',
        'AI-assisted quality workflows',
      ],
      scopeLabel: 'Scope',
      scopeValue: 'Full QA cycle',
      scopeNote: 'Manual · Automation · AI',
    },
    metrics: [
      { value: '10+', label: 'Years in QA' },
      { value: '−70%', label: 'Manual regression effort' },
      { value: '3d → 10h', label: 'Feedback loop' },
      { value: '4–5', label: 'QA engineers led' },
    ],
    metricsNote: 'Selected outcomes from the experience below.',
  },
  about: {
    eyebrow: '01 — About',
    title: 'A decade of owning quality.',
    paragraphs: [
      'I am a Full Stack QA Engineer with 10+ years of experience on projects of different complexity across finance, investment, e-commerce, telecom, advertising and insurance. I have worked in different QA roles, which lets me cover the full QA cycle — from planning and test documentation to automation and release readiness.',
      'Alongside manual testing, I build test automation in Python, Java and JavaScript for UI and backend testing. I also lead small QA teams, mentor engineers, act as a technical examiner for internal training courses, and use AI tools to make testing and defect analysis faster.',
    ],
    domainsLabel: 'Domains',
    domains: ['Finance', 'Investment', 'E-commerce', 'Telecom', 'Advertising', 'Insurance'],
    factsTitle: 'At a glance',
    facts: [
      { label: 'Based in', value: 'Vitebsk, Belarus' },
      { label: 'Experience', value: '10+ years in QA' },
      { label: 'Languages', value: 'English B2 · Russian C2' },
      { label: 'Education', value: 'MSc & BSc, Polotsk State University' },
    ],
  },
  expertise: {
    eyebrow: '02 — Expertise',
    title: 'What I bring to a QA team.',
    intro:
      'Three connected areas of ownership — making quality visible, making automation useful and making the team stronger.',
    items: [
      {
        number: '01',
        kicker: 'Quality engineering',
        title: 'Test strategy & quality ownership',
        description:
          'I make quality visible and measurable — from requirements and test strategy to release readiness.',
        points: [
          'Test strategy, plans, cases and traceability',
          'Functional and non-functional testing across web and mobile',
          'DB/API validation, log analysis and system monitoring',
        ],
      },
      {
        number: '02',
        kicker: 'Test automation',
        title: 'Automation architecture',
        description:
          'I design automation that stays useful: layered, maintainable and connected to the delivery pipeline.',
        points: [
          'Frameworks from scratch in Python, Java and JavaScript',
          'UI, API, integration and contract testing',
          'CI/CD, Docker, cloud and virtual environments',
        ],
      },
      {
        number: '03',
        kicker: 'Leadership & AI',
        title: 'Teams, mentoring & AI-assisted QA',
        description:
          'I grow people and use AI where it removes real work — not where it adds noise.',
        points: [
          'QA teams of 4–5 engineers; mentoring and technical exams',
          'Quality audits, code reviews and process improvement',
          'AI-assisted test generation, self-healing and visual regression',
        ],
      },
    ],
  },
  experience: {
    eyebrow: '03 — Experience',
    title: 'One role. Full-cycle ownership.',
    intro:
      'A long-running role at Itransition: from manual testing and documentation to automation architecture, test environments and team leadership.',
    role: 'Full Stack QA Engineer',
    company: 'Itransition',
    period: 'Dec 2016 — Present',
    summary:
      'Full QA cycle on projects of different complexity and focus areas, including finance, investment, e-commerce, telecom, advertising and insurance.',
    responsibilities: [
      {
        title: 'End-to-end testing & system reliability',
        description:
          'Drive functional and non-functional testing, validate DB and API data integrity, analyze logs and monitor system health to catch critical issues before release and prevent production incidents.',
      },
      {
        title: 'Test planning & quality documentation',
        description:
          'Establish structured test plans, strategies, reports and detailed documentation that give stakeholders clear visibility into release readiness and quality risks.',
      },
      {
        title: 'Quality audits & process improvement',
        description:
          'Run quality audits and regression cycles, deliver actionable improvement plans and introduce standardized QA processes that make releases more stable and predictable.',
      },
      {
        title: 'Test automation architecture',
        description:
          'Architect and build automation frameworks from scratch in Python, Java and JavaScript for UI, API, integration and contract testing; reduced manual regression effort by 70%.',
      },
      {
        title: 'CI/CD & test environment management',
        description:
          'Integrate automated suites into CI/CD pipelines and manage containerized (Docker), virtual and cloud test environments across multiple stages; cut feedback loops from 3 days to 10 hours and stabilized test runs.',
      },
      {
        title: 'Team leadership, code quality & mentorship',
        description:
          'Lead QA teams of 4–5 engineers, assign tasks and ownership, enforce automation code reviews, and mentor and examine candidates and students to accelerate new-hire ramp-up and raise team-wide engineering standards.',
      },
    ],
    coreLabel: 'Core stack',
    coreStack: ['Python', 'Java', 'JavaScript', 'Playwright', 'API & DB', 'CI/CD', 'Docker'],
  },
  skills: {
    eyebrow: '04 — Skills & tools',
    title: 'Capabilities & toolbox.',
    intro:
      'The practical toolkit I use to plan, automate and support quality — from test authoring to system monitoring.',
    capabilitiesTitle: 'Core capabilities',
    capabilities: [
      {
        title: 'Software quality assurance',
        items: [
          'Test planning, strategy, cases, checklists and traceability',
          'Manual, regression, functional, GUI and usability testing',
          'Cross-browser, cross-platform and mobile testing',
          'DB and API data validation, logs and system monitoring',
          'Quality audits, regression cycles and process improvement',
          'Agile: Scrum, FDD, Kanban, XP',
        ],
      },
      {
        title: 'Automation quality assurance',
        items: [
          'Frameworks from scratch in Python, Java and JavaScript',
          'UI, API, integration and contract testing',
          'Automation across all tiers of Enterprise Identity Management',
          'Playwright, Selenium, Cypress, Appium; JUnit, TestNG, Pytest, Cucumber',
          'Load testing with JMeter, Locust and LoadRunner',
          'CI/CD integration; Docker, virtual and cloud environments',
        ],
      },
      {
        title: 'AI in quality assurance',
        items: [
          'Test case and autotest generation',
          'Self-healing tests and visual regression with Applitools and Percy',
          'AI agents in CI/CD via MCP servers and agent skills',
          'Fault analysis and defect triage',
          'Risk prioritization and automatic test generation',
          'QA process optimization with AI',
        ],
      },
    ],
    toolsTitle: 'Key tools',
    toolsIntro: 'Grouped by where they sit in the delivery cycle.',
    toolGroups: [
      {
        label: 'Languages',
        items: ['Java', 'Python', 'JavaScript', 'TypeScript'],
      },
      {
        label: 'UI automation',
        items: ['Playwright', 'Selenium', 'Cypress', 'Appium'],
      },
      {
        label: 'Test frameworks',
        items: [
          'JUnit',
          'TestNG',
          'Pytest',
          'Jest/Mocha',
          'Robot Framework',
          'jBehave',
          'Cucumber',
          'behave',
        ],
      },
      {
        label: 'API & data',
        items: [
          'REST',
          'SOAP',
          'GraphQL',
          'Postman',
          'SoapUI',
          'SQL',
          'NoSQL',
          'PostgreSQL',
          'MySQL',
          'MSSQL',
          'Oracle',
          'MongoDB',
        ],
      },
      {
        label: 'CI/CD & infrastructure',
        items: ['Jenkins', 'GitLab CI', 'GitHub', 'Bamboo CI', 'Docker', 'AWS'],
      },
      {
        label: 'Test management',
        items: [
          'Jira',
          'Redmine',
          'YouTrack',
          'TestRail',
          'TestLink',
          'Jira Zephyr',
          'Test IT',
          'Allure',
          'ReportPortal',
        ],
      },
      {
        label: 'Monitoring & load',
        items: [
          'Grafana',
          'Kibana',
          'Prometheus',
          'Elasticsearch',
          'Apache JMeter',
          'Locust',
          'LoadRunner',
        ],
      },
      {
        label: 'AI for QA',
        items: [
          'Claude Code',
          'Codex AI',
          'GitHub Copilot',
          'DeepSeek',
          'Qwen',
          'Ollama',
          'MCP',
          'Applitools',
          'Percy',
        ],
      },
      {
        label: 'Ways of working',
        items: ['Agile', 'Scrum', 'Kanban', 'XP', 'FDD'],
      },
    ],
  },
  education: {
    eyebrow: '05 — Education & languages',
    title: 'A foundation in information technology.',
    degrees: [
      {
        degree: "Master's degree in Information Technology",
        field: 'Web programming and Internet technologies',
        school: 'Polotsk State University',
        period: 'Sep 2017 — Jun 2020',
      },
      {
        degree: "Bachelor's degree in Information Technology",
        field: 'Information technology software',
        school: 'Polotsk State University',
        period: 'Sep 2013 — Jun 2017',
      },
    ],
    languagesTitle: 'Languages',
    languages: [
      { name: 'English', level: 'Upper-intermediate · B2' },
      { name: 'Russian', level: 'Native · C2' },
    ],
  },
  contact: {
    eyebrow: '06 — Contact',
    title: "Let's talk quality.",
    description:
      "I'm happy to talk about QA challenges, automation architecture or building a test process from scratch. Email is the quickest way to reach me.",
    email: {
      label: 'Email',
      value: 'evgeni.menitsky@gmail.com',
      href: 'mailto:evgeni.menitsky@gmail.com',
    },
    phone: {
      label: 'Phone',
      value: '+375 29 215-31-19',
      href: 'tel:+375292153119',
    },
    linkedin: {
      label: 'LinkedIn',
      value: 'linkedin.com/in/evgeni-menitsky',
      href: 'https://www.linkedin.com/in/evgeni-menitsky',
    },
    location: {
      label: 'Location',
      value: 'Vitebsk, Belarus',
    },
    note: 'Replies are fastest by email.',
  },
  footer: {
    name: 'Yauheni Mianitski',
    tagline: 'Full Stack QA Engineer · Vitebsk, Belarus',
  },
} satisfies SiteContent;
