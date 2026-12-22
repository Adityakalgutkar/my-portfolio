/**
 * Portfolio content. Everything visitors read lives here, so it can be
 * edited without touching layout code.
 *
 * Case studies were drafted from what's known about each project. Lines
 * marked `TODO(aditya)` are worth confirming or expanding before launch.
 * Nothing in a TODO is shown differently on the site, so check them.
 */

export const SITE = {
  name: "Aditya Kalgutkar",
  role: "Frontend & website developer",
  url: "https://adityakalgutkar.com",
  email: "projects@adityakalgutkar.com",
  location: "India",
  timezone: "Asia/Kolkata",
  github: "https://github.com/Adityakalgutkar",
  linkedin: "https://linkedin.com/in/aditya-kalgutkar",
  /** Flip to false when you're fully booked; the contact page updates. */
  available: true,
  /** A short "what I'm working on" note on the home page. Set to null to hide. */
  now: "Currently building a website for Ente Keralam, a Kerala restaurant in Goa." as string | null,
  title: "Aditya Kalgutkar — Frontend & Website Developer",
  description:
    "Freelance frontend and website developer. I build and look after websites, online stores and redesigns for businesses, charities and events.",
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
  /** Who it was for */
  client: string;
  year: string;
  /** Two or three sentences used on cards and at the top of the case study */
  summary: string;
  /** One line used on cards: what I did */
  role: string;
  stack: string[];
  /** Short bullet points used by the Chess site */
  highlights: string[];
  /** Homepage screenshot; leave out until the site is live */
  image?: string;
  url: string | null;
  /** true when url is a page on this site */
  internal?: boolean;

  /* Case study */
  objective?: string;
  responsibilities?: string[];
  approach?: string[];
  challenges?: { title: string; body: string }[];
  outcome?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "goa-marathon",
    name: "Goa Marathon",
    kind: "Event website",
    client: "Putzmeister Goa Marathon",
    year: "2026",
    summary:
      "A new website for Putzmeister Goa Marathon, a charity race in Panjim now in its 15th edition. Runners use it to choose a race, check fees and rules, and register, mostly on their phones.",
    role: "Design, build, launch, hosting move and ongoing updates.",
    stack: ["HTML", "CSS", "JavaScript"],
    highlights: [
      "Race cards with fees, prizes, flag-off times and route maps",
      "Fast static build with smaller images for phones, no WordPress",
      "Event structured data, sitemap and redirects from the old site's links",
    ],
    image: "/images/projects/goa-marathon.jpg",
    url: "https://goamarathon.org",
    objective:
      "The race needed one clear place for runners to compare the four distances, read the official rules and get to registration quickly, while giving the title sponsor and partners the visibility they expect. Most visitors arrive on a phone, often from a social post, so the important details had to be readable without hunting.",
    responsibilities: [
      "Planned the pages and content with the organising team",
      "Designed and built the site in the event's logo colours",
      "Set up search basics: structured data, sitemap and redirects",
      "Moved hosting and the domain to the organisers' own account and launched",
      "Ongoing content and design updates in the run-up to race day",
    ],
    approach: [
      "I built the site as plain HTML, CSS and a little JavaScript rather than WordPress. An event site changes a few times a season and needs to load fast on a weak mobile signal, so a static build was simpler to host, quicker to load and had nothing to patch.",
      "The home page leads with the race date, venue and a Register button, followed by a card for each distance with the entry fee, T-shirt, winner's prize, flag-off time and route map. Rules are reproduced word for word from the organisers' documents, and a race-photos section links each past edition to the photographer's gallery.",
      "Partners are grouped by their role, from title sponsor to timing, hydration and media partners. A simple 'Can't run? Give.' section with a UPI QR code gives supporters a way to donate.",
    ],
    challenges: [
      {
        title: "Replacing the old site without losing visitors",
        body: "The previous WordPress site had pages that people and search engines already linked to. I mapped the old addresses to their new pages with permanent redirects and added a sitemap and canonical URLs, so existing links kept working after the switch.",
      },
      {
        title: "Switching the domain without breaking email",
        body: "The domain also carried the organisers' email. When the site moved to new hosting and nameservers, I recreated the website records and left the mail and verification records exactly as they were, so email kept working through the move.",
      },
      {
        title: "Fitting a photo-led hero onto a phone",
        body: "A full-screen photo slider looked right on desktop but pushed the buttons below the fold on phones. On small screens the photo now sits on top, with the date, headline and Register button directly below it, all in the first screen.",
      },
    ],
    outcome:
      "The new site went live on goamarathon.org in December 2026, ahead of the January 2027 race, and is hosted on the organisers' existing plan at no extra cost. Every race card and call to action leads straight to registration.",
  },
  {
    slug: "child-rescue",
    name: "El Shaddai Charitable Trust",
    kind: "Charity website",
    client: "El Shaddai Charitable Trust",
    year: "2026",
    summary:
      "The main website for a children's charity in Goa that has run homes, schools, meals and community centres since 1995. It needs to earn a donor's trust quickly and make giving straightforward.",
    // TODO(aditya): adjust if you want to name specific pages or features you built.
    role: "Ongoing development, content updates, security and performance.",
    stack: ["WordPress", "PHP", "JavaScript", "CSS"],
    highlights: [
      "Registrations and accreditation shown up front to build donor trust",
      "Clear routes to give: education, sponsor a child, a meal or a skill",
      "Security checks and regular updates",
    ],
    image: "/images/projects/child-rescue.jpg",
    url: "https://childrescue.net",
    objective:
      "Donors, sponsors and volunteers need to understand what the trust does and believe it's well run within a few seconds of arriving. The site also has to stay secure and up to date, because a charity's website is often the first thing a new donor checks.",
    responsibilities: [
      "Monthly maintenance, updates and security checks",
      "Page and content updates for the trust's programmes and news",
      "Improvements to the home page and trust signals",
      "Performance checks and fixes",
    ],
    // TODO(aditya): confirm these describe your work on the site.
    approach: [
      "The trust wanted to improve its existing WordPress site rather than start again, so the work focuses on making what's there clearer and more reliable.",
      "The home page puts the charity's registrations and accreditation in one place, each linking to the certificate itself, so donors can check them without asking. Ways to help are laid out as simple choices: donate to education, sponsor a child, sponsor a meal or sponsor a skill.",
    ],
    challenges: [
      {
        title: "Improving a site without rebuilding it",
        body: "With a recent site already paid for, a redesign wasn't the right call. Changes are made section by section inside the existing theme, so the site gets steadily better without disrupting the team that updates it.",
      },
      {
        // TODO(aditya): keep or remove depending on how much you want to say about security work.
        title: "Keeping an older WordPress install safe",
        body: "Years of themes, plugins and backups build up on a long-running WordPress site. Regular checks, updates and clean-ups keep the site secure and its search listings tidy.",
      },
    ],
    // TODO(aditya): add a concrete result if you have one (e.g. faster load time, more enquiries).
    outcome:
      "The site is maintained month to month, with improvements made as the trust's priorities change.",
  },
  {
    slug: "overstitch",
    name: "Overstitch",
    kind: "Shopify store",
    client: "Overstitch",
    // TODO(aditya): confirm the year.
    year: "2026",
    summary:
      "A streetwear label selling direct on Shopify. The store needed to feel like the brand on a phone screen, where most of its customers shop.",
    role: "Theme customisation, UI improvements and performance work.",
    stack: ["Shopify", "Liquid", "JavaScript", "SCSS"],
    highlights: [
      "Responsive theme customisation across collection and product pages",
      "Campaign-style hero for new drops",
      "Performance tuning on a media-heavy storefront",
    ],
    image: "/images/projects/overstitch.png",
    url: "https://overstitch.store",
    objective:
      "Streetwear sells on mood and drops. The store had to present each new collection with the same impact as the brand's photography, and stay quick on phones despite being built almost entirely from large images.",
    responsibilities: [
      "Theme customisation in Liquid",
      "Collection and product page layouts",
      "Campaign hero for new drops",
      "Performance improvements",
    ],
    // TODO(aditya): add specifics (sections built, apps integrated, results).
    approach: [
      "I customised the store's Shopify theme rather than replacing it, so the brand team could keep managing products and collections in the Shopify admin as before.",
      "Each drop gets a full-width campaign image with one line of copy and a single 'Shop now' button, followed by the collection grid. Collection and product pages were adjusted to work first on a phone.",
    ],
    challenges: [
      {
        title: "Large images, small screens",
        body: "A store built from big campaign photos can feel slow on mobile data. Images are served at sizes suited to each screen and loaded as they're needed, so the first screen appears quickly.",
      },
    ],
    outcome: "The store is live at overstitch.store.",
  },
  {
    slug: "shanti-niketan",
    name: "Shanti Niketan",
    kind: "School website",
    client: "Shanti Niketan International School",
    year: "2026",
    summary:
      "The website for an international school in Assagao, Goa. It needs to build parents' trust and turn visits into admission enquiries.",
    // TODO(aditya): confirm your part (redesign / maintenance).
    role: "Redesign and ongoing maintenance.",
    stack: ["WordPress", "PHP", "CSS"],
    highlights: [
      "Programmes laid out by age, from toddlers to Grade 4",
      "Admission enquiry form on the home page",
      "Campus gallery",
    ],
    image: "/images/projects/shanti-niketan.jpg",
    url: "https://shantiniketangoa.org",
    objective:
      "Parents choosing a school want to know what their child will learn, who will teach them and whether the school is the real thing. The site has to answer that clearly, highlight the Cambridge curriculum and make an admission enquiry easy.",
    // TODO(aditya): confirm these describe your work on the site.
    responsibilities: [
      "Page structure and content layout",
      "Design and build updates",
      "Admission enquiry form",
      "Ongoing maintenance",
    ],
    approach: [
      "The home page introduces the school in one line, then gives parents the key numbers, why families choose the school, and a card for each programme with the age range and a short description.",
      "Every section ends with a way to apply, and the enquiry form asks only for what the school needs to call back: the parent's details, the child's age and the grade they're applying for.",
    ],
    outcome:
      "The school's website is live at shantiniketangoa.org.",
  },
  {
    slug: "chess",
    name: "Chess",
    kind: "Personal project",
    client: "Personal project",
    year: "2026",
    summary:
      "An experiment: a portfolio told as a game of chess. As you scroll, a real board plays Scholar's Mate, and at the end the final move is yours.",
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
    objective:
      "I wanted to try telling a portfolio as a sequence rather than a page of sections, and to build something with real logic behind the animation instead of a canned effect.",
    responsibilities: ["Concept", "Design", "Chess rules engine", "Front-end development"],
    approach: [
      "Each section of the page is one move of Scholar's Mate. As you scroll, the board plays the next move and the copy beside it changes, so the story and the game move forward together. At the end the board hands you the last move.",
      "Behind the board is a small chess engine I wrote in TypeScript: legal moves with pins and checks, castling, en passant, promotion, checkmate and stalemate detection, plus standard notation.",
    ],
    challenges: [
      {
        title: "Keeping the board in step with the scroll",
        body: "Moves are tied to scroll position rather than timers, so scrolling back rewinds the game and fast scrolling never skips a move or leaves the board out of sync with the text.",
      },
      {
        title: "Respecting reduced motion",
        body: "For visitors who turn off animations, the pieces jump straight to their squares instead of sliding, and the page still reads from top to bottom.",
      },
    ],
    outcome: "The Chess site lives at adityakalgutkar.com/chess.",
  },
  {
    slug: "stylebu",
    name: "StyleBU",
    kind: "WooCommerce store",
    client: "StyleBU",
    year: "2026",
    summary:
      "An online store for a Goa tailoring and couture label selling suits, sherwanis and gowns, with bookings for a travelling tailor.",
    role: "Store maintenance, updates and support.",
    stack: ["WordPress", "WooCommerce", "PHP"],
    highlights: [],
    image: "/images/projects/stylebu.jpg",
    url: "https://stylebu.in",
    responsibilities: ["Store updates and maintenance", "Plugin and theme updates", "Support"],
    outcome: "The store is live at stylebu.in.",
  },
  {
    slug: "ente-keralam",
    name: "Ente Keralam",
    kind: "Restaurant website",
    client: "Ente Keralam",
    year: "2026",
    summary:
      "A website for a Kerala restaurant in Mapusa, Goa, for locals and travellers looking for South Indian food nearby.",
    role: "Design and custom build, in progress.",
    stack: ["Custom build"],
    highlights: [],
    // TODO(aditya): add a screenshot and the live URL once the site launches.
    url: null,
  },
];

/** The projects shown on the home page, in this order. */
export const FEATURED = ["goa-marathon", "child-rescue", "overstitch", "shanti-niketan", "chess"];

/* ------------------------------------------------------------- services */

export const SERVICES = [
  {
    title: "Frontend development",
    body: "Interfaces built in HTML, CSS and JavaScript or React and Next.js, with clean, readable code that the next developer can pick up.",
    includes: ["React & Next.js", "Interactive components", "Accessibility"],
  },
  {
    title: "Responsive websites",
    body: "Business websites and landing pages that work properly on every screen, from a small phone to a wide monitor, and load quickly on mobile data.",
    includes: ["Business websites", "Landing pages", "Event sites"],
  },
  {
    title: "Figma to website",
    body: "You bring the design, I build it faithfully: spacing, type and states matched to the file, with sensible behaviour for the screen sizes the design doesn't show.",
    includes: ["Figma handoff", "Design systems", "Pixel-accurate builds"],
  },
  {
    title: "WordPress development",
    body: "Custom themes, WooCommerce stores and changes to existing WordPress sites, set up so your team can publish and update content without help.",
    includes: ["Custom themes", "WooCommerce", "Plugin integrations"],
  },
  {
    title: "Shopify customisation",
    body: "Theme changes in Liquid, new sections, store setup and app integration, so your store looks and feels like your brand rather than a template.",
    includes: ["Liquid themes", "Store setup", "App integration"],
  },
  {
    title: "Maintenance and optimisation",
    body: "Updates, backups, security checks, speed and search fixes, and someone to call when something breaks. Available monthly or as needed.",
    includes: ["Updates & security", "Core Web Vitals", "Technical SEO"],
  },
];

/* -------------------------------------------------------------- process */

export const PROCESS = [
  {
    title: "Understand the requirements",
    body: "We talk through what the site needs to do, who it's for and when you need it. You get a written scope, price and timeline before anything starts.",
  },
  {
    title: "Plan the structure",
    body: "I map out the pages, content and how visitors will move through the site, so we agree on what's being built before any design work.",
  },
  {
    title: "Design and develop",
    body: "I design the key screens for phone and desktop, then build the site on a private preview link that you can review as it comes together.",
  },
  {
    title: "Test and optimise",
    body: "Every page is checked on real devices for layout, speed, forms, links and accessibility, and fixed before you see the final version.",
  },
  {
    title: "Launch and support",
    body: "I handle the move to your domain and hosting, check search basics, and stay on for fixes, updates and ongoing care if you want it.",
  },
];

/* ----------------------------------------------------------- experience */

/** Freelance experience only. Newest first. */
export const EXPERIENCE = [
  {
    period: "Oct 2026 – Present",
    title: "Website developer and maintenance partner",
    org: "El Shaddai Charitable Trust, Goa",
    body: "Look after the trust's websites, including its main charity site, Goa Marathon, Shanti Niketan school and the StyleBU store. Work covers updates, security and performance, new builds such as the Goa Marathon site, and moving the sites onto the trust's own hosting.",
  },
  {
    // TODO(aditya): add the years you've been freelancing.
    period: "Freelance",
    title: "Freelance web developer",
    org: "Independent",
    body: "Websites and stores for small businesses, including Shopify theme work for Overstitch and a custom website for Ente Keralam, a restaurant in Mapusa.",
  },
  {
    period: "2026",
    title: "Chess, a personal project",
    org: "adityakalgutkar.com/chess",
    body: "A portfolio told as a game of chess, with a rules engine written from scratch in TypeScript.",
  },
];

/* --------------------------------------------------------------- skills */

export const SKILLS = [
  { group: "Frontend", items: ["HTML", "CSS", "SCSS", "JavaScript", "TypeScript", "React", "Next.js", "Angular"] },
  { group: "Styling", items: ["Tailwind CSS", "Bootstrap"] },
  { group: "CMS & e-commerce", items: ["WordPress", "WooCommerce", "Shopify", "Liquid"] },
  { group: "Backend & databases", items: ["Node.js", "Express", "Python", "SQL", "PostgreSQL", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "Figma", "GSAP", "Framer Motion", "Vercel"] },
];

/* ------------------------------------------------------------------ FAQ */

export const FAQS = [
  {
    q: "What kinds of projects do you take on?",
    a: "Business websites, landing pages, Shopify and WooCommerce stores, redesigns, Figma-to-website builds and ongoing maintenance. If you're not sure your project fits, send it over and I'll tell you honestly.",
  },
  {
    q: "Can you redesign the site I already have?",
    a: "Yes. I start from what's working today, such as your content, search rankings and integrations, and decide with you whether it needs a refresh or a rebuild.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page or small site usually takes one to two weeks. Larger builds take several weeks depending on scope. You'll get a timeline before we start.",
  },
  {
    q: "How is pricing worked out?",
    a: "Per project, based on scope, or monthly for ongoing maintenance. Send a short brief and I'll reply with a clear quote and what it includes.",
  },
  {
    q: "Can you connect the tools we already use?",
    a: "Usually, yes: payment gateways, analytics, WhatsApp chat, booking systems and CRMs. If it has an API or an embed, it can be wired in.",
  },
  {
    q: "What happens after launch?",
    a: "I stay available for fixes and small changes. If you'd like someone to look after updates, backups, security and speed every month, I offer that too.",
  },
];

export const PROJECT_TYPES = [
  "New website",
  "Online store",
  "Redesign",
  "Figma to website",
  "Maintenance",
  "Something else",
];
