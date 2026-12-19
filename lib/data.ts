/**
 * Portfolio content. Everything visitors read lives here so it can be
 * edited without touching layout code.
 *
 * Project facts come from the previous version of this site and the
 * screenshots in /public/images/projects. Anything marked `TODO(aditya)`
 * is worth confirming or expanding before launch.
 */

export const SITE = {
  name: "Aditya Kalgutkar",
  url: "https://adityakalgutkar.com",
  email: "projects@adityakalgutkar.com",
  location: "India",
  github: "https://github.com/Adityakalgutkar",
  linkedin: "https://linkedin.com/in/aditya-kalgutkar",
  /** Flip to false when you're fully booked; the nav and contact update. */
  available: true,
  /** A short "what I'm working on" note on the home page. Set to null to hide. */
  now: "Currently building a website for Ente Keralam, a Kerala restaurant in Goa." as string | null,
  title: "Aditya Kalgutkar — Freelance Web Developer",
  description:
    "Freelance web developer building Shopify stores, WordPress and WooCommerce sites, and React / Next.js front ends for businesses that care how their website works.",
};

export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------- projects */

export type Project = {
  slug: string;
  name: string;
  /** One line: what the thing is */
  kind: string;
  summary: string;
  role: string;
  stack: string[];
  highlights: string[];
  /** Homepage screenshot; leave out until the site is live */
  image?: string;
  url: string | null;
  /** internal links open in the same tab */
  internal?: boolean;

};

export const PROJECTS: Project[] = [
  {
    slug: "goa-marathon",
    name: "Goa Marathon",
    kind: "Event website for a city marathon",
    summary:
      "The new site for Putzmeister Goa Marathon, a charity race in Panjim now in its 15th edition. Runners come to it to choose a race, check fees and rules, and register, mostly from their phones.",
    role: "Redesign and rebuild from scratch, launch, hosting move and ongoing updates.",
    stack: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Race cards with fees, prizes, flag-off times and route maps",
      "Fast static build with smaller images for phones, no WordPress",
      "Event structured data, sitemap and redirects from the old site's links",
    ],
    image: "/images/projects/goa-marathon.jpg",
    url: "https://goamarathon.org",
  },
  {
    slug: "overstitch",
    name: "Overstitch",
    kind: "Shopify fashion store",
    summary:
      "A streetwear label selling direct on Shopify. The store needed to feel like the brand on a phone screen, where most of its customers shop.",
    role: "Theme customisation, UI enhancements and performance work on the live store.",
    stack: ["Shopify", "Liquid", "JavaScript", "SCSS"],
    highlights: [
      "Responsive theme customisation across collection and product pages",
      "Campaign-style hero for new drops",
      "Performance tuning on a media-heavy storefront",
    ],
    image: "/images/projects/overstitch.png",
    url: "https://overstitch.store",
  },
  {
    slug: "child-rescue",
    name: "El Shaddai Charitable Trust",
    kind: "NGO website",
    summary:
      "The main site for a children's charity in Goa that runs homes, schools, meals and community centres. It has to earn a donor's trust quickly and make giving straightforward.",
    // TODO(aditya): adjust if you want to name specific pages or features you built.
    role: "Ongoing development and maintenance: page and content updates, the trust and accreditation section, security checks and performance.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS"],
    highlights: [
      "Registrations and accreditation shown up front to build donor trust",
      "Security checks and regular updates",
    ],
    image: "/images/projects/child-rescue.jpg",
    url: "https://childrescue.net",
  },
  {
    slug: "chess",
    name: "Chess",
    kind: "Interactive chess-inspired site",
    summary:
      "A personal project: a portfolio told as a game of chess. As you scroll, a real board plays Scholar's Mate, and at the end the final move is yours.",
    role: "Concept, design and development.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "GSAP"],
    highlights: [
      "A small rules engine written from scratch: castling, en passant, promotion, checkmate",
      "Scroll-driven board that plays the game move by move",
      "Custom vector piece set",
    ],
    image: "/images/projects/chess.png",
    url: "/chess",
    internal: true,
  },
  {
    slug: "shanti-niketan",
    name: "Shanti Niketan",
    kind: "School website",
    summary:
      "The site for an international school in Assagao, Goa, built to win parents' trust and bring in admission enquiries.",
    // TODO(aditya): confirm your part (redesign / maintenance).
    role: "Redesign and ongoing maintenance.",
    stack: ["WordPress", "PHP", "CSS"],
    highlights: [],
    image: "/images/projects/shanti-niketan.jpg",
    url: "https://shantiniketangoa.org",
  },
  {
    slug: "stylebu",
    name: "StyleBU",
    kind: "WooCommerce fashion store",
    summary:
      "An online store for a Goa tailoring and couture label selling suits, sherwanis and gowns, with home-tailor bookings.",
    role: "Store maintenance, updates and support.",
    stack: ["WordPress", "WooCommerce", "PHP"],
    highlights: [],
    image: "/images/projects/stylebu.jpg",
    url: "https://stylebu.in",
  },
  {
    slug: "ente-keralam",
    name: "Ente Keralam",
    kind: "Restaurant website",
    summary:
      "A website for a Kerala restaurant in Mapusa, Goa, aimed at locals and travellers looking for South Indian food nearby.",
    role: "Custom build, in progress.",
    stack: ["Custom build"],
    highlights: [],
    // TODO(aditya): add a screenshot and the live URL once the site launches.
    url: null,
  },
];

/** The four projects shown on the home page, in this order. */
export const FEATURED = ["goa-marathon", "overstitch", "child-rescue", "chess"];

/* ------------------------------------------------------------- services */

export const SERVICES = [
  {
    title: "Custom websites",
    body: "Business sites and landing pages designed around what you need visitors to do, then built cleanly from scratch.",
    includes: ["Business websites", "Landing pages", "Design to code"],
  },
  {
    title: "WordPress & WooCommerce",
    body: "Custom themes, block-friendly editing, WooCommerce stores and plugin integrations your team can manage day to day.",
    includes: ["Custom themes", "WooCommerce", "Integrations"],
  },
  {
    title: "Shopify",
    body: "Theme customisation in Liquid, new store setup, app integration and the small details that make a store feel like the brand.",
    includes: ["Liquid themes", "Store setup", "App integration"],
  },
  {
    title: "React & Next.js",
    body: "Front ends and web apps in React, Next.js and Angular with TypeScript, structured so the next developer can find their way around.",
    includes: ["Next.js sites", "Web apps", "Angular & TypeScript"],
  },
  {
    title: "Redesigns",
    body: "Bringing an existing site up to date without losing what already works: content, search rankings and the integrations you rely on.",
    includes: ["Audits", "Rebuilds", "Migrations"],
  },
  {
    title: "Performance, SEO & care",
    body: "Core Web Vitals, technical SEO, accessibility fixes, updates and backups, plus someone to call when something breaks.",
    includes: ["Core Web Vitals", "Technical SEO", "Maintenance"],
  },
];

/* --------------------------------------------------------- capabilities */

export const CAPABILITIES = [
  { group: "Commerce", items: ["Shopify", "Liquid", "WooCommerce"] },
  { group: "Content sites", items: ["WordPress", "PHP", "Custom themes"] },
  {
    group: "Applications",
    items: ["React", "Next.js", "Angular", "TypeScript", "Node.js"],
  },
  { group: "Interface", items: ["Tailwind CSS", "SCSS", "GSAP", "Framer Motion"] },
  {
    group: "Quality",
    items: ["Core Web Vitals", "Technical SEO", "Accessibility"],
  },
];

/* -------------------------------------------------------------- process */

export const PROCESS = [
  {
    title: "Conversation and quote",
    body: "We talk through what the site needs to do, who it's for and when you need it. You get a written scope, price and timeline before anything starts.",
  },
  {
    title: "Plan and design",
    body: "I map out the pages and content, then design the key screens for phone and desktop so you can see how it will look and work.",
  },
  {
    title: "Build and review",
    body: "I build the site on a private preview link. You review it as it comes together, and changes happen before launch, not after.",
  },
  {
    title: "Launch and care",
    body: "I handle the move to your domain, check speed and search basics, and stay on for fixes, updates and ongoing maintenance if you want it.",
  },
];

/* ----------------------------------------------------------- principles */

export const PRINCIPLES = [
  {
    title: "You always know where things stand",
    body: "A clear scope before work starts, regular progress updates, and honest answers when something will take longer than planned.",
  },
  {
    title: "Delivery you can plan around",
    body: "Timelines agreed up front and broken into milestones you can review, so launch day isn't a surprise.",
  },
  {
    title: "Built for phones first",
    body: "Layouts are designed and tested on small screens before large ones, because that's where most visitors arrive.",
  },
  {
    title: "Code someone else can maintain",
    body: "Readable structure, sensible naming and no clever shortcuts, so your site doesn't depend on one person to keep running.",
  },
  {
    title: "Details get checked",
    body: "Spacing, states, broken links, slow images and keyboard access are reviewed before handover, not left for you to find.",
  },
  {
    title: "Still here after launch",
    body: "Fixes, updates and small changes after go-live, with ongoing maintenance available if you want it.",
  },
];

/* ------------------------------------------------------------------ FAQ */

export const FAQS = [
  {
    q: "What kinds of projects do you take on?",
    a: "Business websites, Shopify and WooCommerce stores, landing pages, redesigns and React or Next.js front ends. If you're not sure your project fits, send it over and I'll tell you honestly.",
  },
  {
    q: "Can you redesign the site I already have?",
    a: "Yes. I start from what's working today — content, rankings, integrations — and decide with you whether it needs a refresh or a rebuild.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page or small site usually takes one to two weeks. Larger builds take several weeks depending on scope. You'll get a timeline before we start.",
  },
  {
    q: "How is pricing worked out?",
    a: "Per project, based on scope. Send a short brief and I'll reply with a clear quote and what it includes.",
  },
  {
    q: "Can you connect the tools we already use?",
    a: "Usually, yes: payment gateways, analytics and Meta Pixel, WhatsApp chat, CRMs and booking systems. If it has an API or an embed, it can be wired in.",
  },
];

export const PROJECT_TYPES = [
  "Business website",
  "Online store",
  "Redesign",
  "Web app",
  "Landing page",
  "Something else",
];
