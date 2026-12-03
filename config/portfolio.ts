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
};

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
      id: "eduplanner",
      title: "EduPlanner",
      description:
        "EduPlanner is the biggest project I have worked on so far. Over two years, I helped develop the platform to support students and teachers in schools with open learning systems, and we raised €30,000. It is still used at TGM, one of Vienna’s largest schools, but the project is now being wound down because the market proved too small. Along the way, I learned a great deal about building a real product, working with users, and entrepreneurship.",
      planet: "/assets/optimized/planet-3.webp",
      planetSize: "large",
    },
    {
      id: "first-model-rocket",
      title: "First Model Rocket",
      description:
        "I built this model rocket with three other students and took on the role of team captain. It was our FIRST project, the introductory rocket-building project completed by new members of the TU Wien Space Team.",
      planet: "/assets/optimized/planet-4.webp",
      planetSize: "medium",
      githubUrl: "https://github.com/swewalka/FIRST-Space-Team-project",
    },
    {
      id: "suzuki-bandit-cafe-racer",
      title: "Custom Motorcycle Build",
      status: "In development",
      description:
        "I’m rebuilding a 1997 Suzuki Bandit 600 into a café racer, with new electronics, lighting, and adjustments to the frame. It’s a hands-on project that brings together mechanical work, electrical systems, and the challenge of giving an old motorcycle a new character.",
      planet: "/assets/optimized/planet-6.webp",
      planetSize: "wide",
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
