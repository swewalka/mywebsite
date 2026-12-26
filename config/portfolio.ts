export type ProjectImage = {
  type: "image";
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type ProjectVideo = {
  type: "video";
  src: string;
  width: number;
  height: number;
  caption: string;
};

export type ProjectSection = {
  heading: string;
  paragraphs: string[];
  landscapePair?: boolean;
  media?: (ProjectImage | ProjectVideo)[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  planet: string;
  planetSize: "medium" | "large" | "wide";
  projectUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  status?: string;
  sections: ProjectSection[];
  gallery?: ProjectImage[];
};

function projectImage(
  projectId: string,
  filename: string,
  width: number,
  height: number,
  alt: string,
  caption?: string,
): ProjectImage {
  return {
    type: "image",
    src: `/assets/optimized/projects/${projectId}/${filename}.webp`,
    width,
    height,
    alt,
    caption,
  };
}

export type Poster = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  medium: string;
  placeholder?: boolean;
};

export const portfolio = {
  name: "Simon Wewalka",
  monogram: "SW",
  location: "Vienna, Austria",
  role: "Engineering · Software · Product",
  metadata: {
    title: "Simon Wewalka",
    description:
      "Mechanical engineering student working across technology, product development, and ambitious side projects.",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Arts / Posters", href: "#arts" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    title: ["Simon", "Wewalka."],
    description:
      "I study mechanical engineering at TU Wien. Outside university, I work on rockets, motorcycles, software, and whatever else catches my interest.",
    primaryCta: { label: "View selected work", href: "#work" },
    secondaryCta: { label: "Contact", href: "#contact" },
  },
  projects: [
    {
      id: "suzuki-bandit-cafe-racer",
      title: "Custom Motorcycle Build",
      status: "In development",
      description:
        "I’m rebuilding a 1997 Suzuki Bandit 600 into a café racer, with new electronics, lighting, and adjustments to the frame. It’s a hands-on project that brings together mechanical work, electrical systems, and the challenge of giving an old motorcycle a new character.",
      planet: "/assets/optimized/planet-6.webp",
      planetSize: "wide",
      sections: [
        {
          heading: "The starting point",
          paragraphs: [
            "The base for this project is a 1997 Suzuki Bandit 600. My goal is to rebuild it into a café racer, taking inspiration from the proportions and character of the motorcycle shown alongside the original Bandit.",
            "The transformation involves changes to the frame, lighting and electronics. It's a way to bring my interests in mechanical engineering and electrical systems together in a very hands-on project.",
          ],
          media: [
            projectImage("suzuki-bandit-cafe-racer", "original-bike", 1080, 720, "The original Suzuki Bandit 600 before the rebuild", "The original bike"),
            projectImage("suzuki-bandit-cafe-racer", "inspiration", 750, 500, "Reference motorcycle used as inspiration for the café racer build", "Design inspiration"),
          ],
        },
        {
          heading: "From container to garage",
          landscapePair: true,
          paragraphs: [
            "I started the build in a shipping container, which I turned into a cozy little workshop of my own. With winter setting in, the container became too cold to work in comfortably, so I recently moved the project into my garage.",
          ],
          media: [
            projectImage("suzuki-bandit-cafe-racer", "process-6", 1280, 960, "The container workshop viewed from outside", "My container workshop"),
            projectImage("suzuki-bandit-cafe-racer", "garage-workshop", 960, 1280, "The motorcycle on a mat inside the garage", "The new setup in my garage"),
          ],
        },
        {
          heading: "The first engine start",
          paragraphs: [
            "One of the biggest milestones so far was getting the engine to start for the first time after completely rewiring the motorcycle. Hearing it run again was an important moment in the rebuild.",
          ],
          media: [
            {
              type: "video",
              src: "/assets/optimized/projects/suzuki-bandit-cafe-racer/first-engine-start.mp4",
              width: 544,
              height: 960,
              caption: "First engine start after the complete rewiring",
            },
          ],
        },
      ],
      gallery: [
        projectImage("suzuki-bandit-cafe-racer", "process-2", 964, 1280, "Exposed wiring inside the motorcycle's headlight housing"),
        projectImage("suzuki-bandit-cafe-racer", "process-3", 964, 1280, "Partially stripped motorcycle in the container"),
        projectImage("suzuki-bandit-cafe-racer", "process-4", 960, 1280, "Front view of the motorcycle in the garage"),
        projectImage("suzuki-bandit-cafe-racer", "container-workshop", 964, 1280, "The motorcycle in the warmly lit container workshop"),
      ],
    },
    {
      id: "first-model-rocket",
      title: "First Model Rocket",
      description:
        "I built this model rocket with three other students and took on the role of team captain. It was our FIRST project, the introductory rocket-building project completed by new members of the TU Wien Space Team.",
      planet: "/assets/optimized/planet-4.webp",
      planetSize: "medium",
      githubUrl: "https://github.com/swewalka/FIRST-Space-Team-project",
      sections: [
        {
          heading: "The team",
          paragraphs: [
            "FIRST is the introductory rocket-building project at the TU Wien Space Team. As team captain, I worked with three other students to build our model rocket and prepare it for launch.",
          ],
          media: [
            projectImage("first-model-rocket", "team-photo", 1280, 964, "The four members of our FIRST model rocket team", "Our FIRST team"),
          ],
        },
        {
          heading: "From build to launch rail",
          paragraphs: [
            "Seeing the finished rocket on the launch rail marked the culmination of our work on the ground.",
          ],
          media: [
            projectImage("first-model-rocket", "final-rocket", 960, 1280, "The completed model rocket", "The finished rocket"),
            projectImage("first-model-rocket", "launch-rail", 964, 1280, "The model rocket positioned on the launch rail", "Ready for launch"),
          ],
        },
        {
          heading: "The flight",
          paragraphs: [
            "Launch day was the opportunity to see our work in flight. These two moments from the launch footage show the journey from liftoff to the landing phase.",
          ],
          media: [
            projectImage("first-model-rocket", "liftoff", 810, 1440, "Model rocket rising above the launch rail, leaving a smoke trail", "Liftoff"),
            projectImage("first-model-rocket", "landing", 810, 1440, "Model rocket descending beneath its orange parachute", "Parachute descent"),
          ],
        },
        {
          heading: "Recovery",
          paragraphs: [
            "After the parachute descent, we recovered our rocket. Completing FIRST together was our first experience of building and launching a model rocket as a team.",
          ],
          media: [
            projectImage("first-model-rocket", "recovered-rocket", 1280, 964, "The model rocket after recovery", "Recovered rocket"),
          ],
        },
      ],
      gallery: [
        projectImage("first-model-rocket", "process-2", 964, 1280, "Model rocket build process, photograph 1"),
        projectImage("first-model-rocket", "process-4", 964, 1280, "Model rocket build process, photograph 2"),
        projectImage("first-model-rocket", "process-5", 720, 1280, "Model rocket build process, photograph 3"),
        projectImage("first-model-rocket", "process-6", 720, 1280, "Model rocket build process, photograph 4"),
      ],
    },
    {
      id: "eduplanner",
      title: "EduPlanner",
      description:
        "EduPlanner began as a student-led initiative to support self-organized learning at the TGM in Vienna. As part of the four-person founding team, I helped launch a prototype that reached approximately 500 users and secure €25,000 in public funding. In 2026, we decided to discontinue the project.",
      planet: "/assets/optimized/planet-3.webp",
      planetSize: "large",
      sections: [
        {
          heading: "How it started",
          paragraphs: [
            "EduPlanner, formerly known as LB Planner, started as a student-led initiative at the TGM in Vienna. Having experienced the challenges of self-organized learning firsthand, we set out to develop a digital solution that would give students more control over their education while reducing the administrative workload for teachers.",
          ],
        },
        {
          heading: "From planning tool to platform",
          paragraphs: [
            "What began as a simple planning tool evolved into a comprehensive platform for open learning environments, combining individual learning schedules, task management, learning space reservations and integrations with existing educational infrastructure such as Moodle. In autumn 2025, we launched a functional prototype at the TGM, reaching approximately 500 users.",
          ],
        },
        {
          heading: "My role and business development",
          paragraphs: [
            "As part of the four-person founding team, I was primarily responsible for project management, product strategy, business development and communication with educational institutions. Beyond software development, we explored the commercial potential of the product, developed a business model and successfully secured €25,000 in public funding to support the project's further development.",
          ],
        },
        {
          heading: "The decision to move on",
          paragraphs: [
            "In 2026, we collectively decided to discontinue the project. Several factors contributed to this decision, including a highly specialized market that proved too small to sustain a viable business, structural barriers within the public education sector, and the rapid advancement of AI-assisted software development, which increasingly enables institutions to build their own tailored solutions at significantly lower costs.",
          ],
        },
        {
          heading: "What I learned",
          paragraphs: [
            "Although EduPlanner did not become a commercial venture, it remains a valuable experience in building a product from the ground up, securing funding, working with real users and navigating the intersection of technology, education and entrepreneurship.",
            "Perhaps the most important lesson was understanding that solving a genuine problem and building a sustainable business around it are two fundamentally different challenges.",
          ],
        },
      ],
    },
  ] satisfies Project[],
  arts: {
    eyebrow: "Arts / Posters",
    title: "Ideas, in another medium.",
    description: "Art and posters coming soon. For now, a preview of the gallery with placeholder prints.",
    posters: [
      {
        id: "in-motion",
        title: "In motion",
        src: "/assets/optimized/poster-in-motion.svg",
        width: 720,
        height: 960,
        alt: "Placeholder poster with bold black typography and concentric circles on a vermilion background.",
        medium: "Typography / Form",
        placeholder: true,
      },
      {
        id: "simple-forms",
        title: "Simple forms",
        src: "/assets/optimized/poster-simple-forms.svg",
        width: 720,
        height: 960,
        alt: "Placeholder poster arranging black and terracotta geometric shapes on warm ivory paper.",
        medium: "Shape / Composition",
        placeholder: true,
      },
      {
        id: "blue-hour",
        title: "Blue hour",
        src: "/assets/optimized/poster-blue-hour.svg",
        width: 720,
        height: 960,
        alt: "Placeholder poster with cream italic lettering, a pale sun, and fine flowing lines on cobalt blue.",
        medium: "Colour / Rhythm",
        placeholder: true,
      },
    ] satisfies Poster[],
  },
  about: {
    eyebrow: "About",
    title: "About me.",
    body:
      "I study mechanical engineering at TU Wien and am part of the TU Wien Space Team. Most of what interests me involves designing, testing, and improving real things, whether it’s a university project, a prototype, or something I’m making simply because I want to see if it works.",
  },
  contact: {
    eyebrow: "Contact",
    prompt: "Want to work together?",
    cta: "Let’s talk.",
    email: "contact@simonwewalka.at",
    links: [
      { label: "GitHub", href: "https://github.com/swewalka" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/simon-wewalka-3ba327338/" },
    ],
  },
} as const;
