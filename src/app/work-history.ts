export type Role = {
  title: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, omitted for the current role */
  end?: string;
  highlights?: string[];
  tech?: string[];
};

export type Job = {
  company: string;
  location: string;
  /** Newest first. More than one role means a promotion within the company. */
  roles: Role[];
};

/** Newest first. */
export const workHistory: Job[] = [
  {
    company: "MOO",
    location: "Remote",
    roles: [
      {
        title: "Senior Software Engineer",
        start: "2024-03",
        highlights: [
          "Led the development of a new frontend web application for a design experience tool that allows users to visualise and customise their artwork on top of a product, such as a water bottle or business card",
          "Worked in a team that owned the domain for user design and customisation",
          "Took ownership of a legacy design experience application",
        ],
        tech: [
          "Claude Code",
          "React",
          "TypeScript",
          "Next.js",
          "Node.js",
          "HTML",
          "CSS",
          "Playwright",
        ],
      },
      {
        title: "Software Engineer",
        start: "2022-06",
        end: "2024-03",
      },
    ],
  },
  {
    company: "Juno Ecommerce",
    location: "Remote",
    roles: [
      {
        title: "Frontend Developer",
        start: "2022-02",
        end: "2022-06",
        highlights: [
          "Built a headless ecommerce website with GraphCMS and Shopify using Next.js",
          "Contributed to building out a custom React component library",
        ],
        tech: [
          "React",
          "JavaScript/TypeScript",
          "Next.js",
          "HTML",
          "CSS",
          "Liquid",
          "Shopify",
        ],
      },
    ],
  },
  {
    company: "Deskpro",
    location: "Remote",
    roles: [
      {
        title: "Full Stack Developer",
        start: "2021-10",
        end: "2022-01",
        highlights: [
          "Contributed to the development of new UI components, features, bug fixes and automated tests for their proprietary help desk software",
        ],
        tech: [
          "TypeScript",
          "React",
          "GraphQL",
          "Node.js",
          "Jest",
          "React Testing Library",
          "Styled Components",
          "Storybook",
          "PHP",
          "MySQL",
        ],
      },
    ],
  },
  {
    company: "KaFe Rocks Group",
    location: "Remote",
    roles: [
      {
        title: "Full Stack Developer",
        start: "2020-04",
        end: "2021-09",
        highlights: [
          "Led the development of the company’s proprietary headless CMS",
        ],
        tech: [
          "JavaScript",
          "TypeScript",
          "React",
          "Gatsby",
          "PHP",
          "Laravel",
          "GraphQL",
          "MySQL",
          "DigitalOcean",
          "Bitbucket Pipelines for CI/CD",
        ],
      },
    ],
  },
  {
    company: "Purr Digital",
    location: "London, hybrid",
    roles: [
      {
        title: "Full Stack Developer",
        start: "2018-03",
        end: "2020-03",
        highlights: [
          "Led the development of a business management system, a fundraising platform and a mass unique video generator web app",
        ],
        tech: [
          "JavaScript",
          "Vue.js",
          "PHP",
          "Laravel",
          "APIs",
          "AWS",
          "DigitalOcean",
          "Bash",
          "Linux",
        ],
      },
    ],
  },
  {
    company: "Design Thing Ltd",
    location: "Southend-on-Sea, on-site",
    roles: [
      {
        title: "Web Developer",
        start: "2016-02",
        end: "2018-02",
        highlights: ["Built multiple WordPress websites for clients"],
        tech: ["JavaScript", "WordPress", "PHP", "jQuery", "Linux"],
      },
    ],
  },
  {
    company: "Purr Digital",
    location: "London, on-site",
    roles: [
      {
        title: "Junior Developer",
        start: "2015-04",
        end: "2015-12",
        highlights: [
          "Built full stack web applications for clients from scratch, including a CRM system, a stock inventory application and a patent web portal",
        ],
        tech: ["PHP", "CodeIgniter", "JavaScript", "jQuery", "Linux"],
      },
    ],
  },
];
