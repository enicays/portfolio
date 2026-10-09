export type Language = 'en' | 'fr' | 'ar';

export interface TranslationData {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    contact: string;
    hireMe: string;
    contactForm: string;
  };
  common: {
    developerName: string;
    developerTitle: string;
    address: string;
    availability: string;
    workingHours: string;
    emailLabel: string;
    repliesWithin: string;
    exploreRepos: string;
    sourceCodeTitle: string;
    status: string;
    quickEmail: string;
    quickGithub: string;
    allRightsReserved: string;
    hostingerBadge: string;
    navigation: string;
    capabilities: string;
    getInTouch: string;
    hireMe: string;
    viewProjects: string;
    inquire: string;
    directContact: string;
    downloadResume: string;
  };
  home: {
    heroGreeting: string;
    heroSubtitle: string;
    heroTagline: string;
    exploreProjectsBtn: string;
    hireMeBtn: string;
    techStackHeading: string;
    techStackSub: string;
    meetBadge: string;
    meetHeading: string;
    meetBio1: string;
    meetBio2: string;
    meetStoryBtn: string;
    servicesBadge: string;
    servicesHeading: string;
    servicesSub: string;
    servicesExploreAll: string;
    projectsBadge: string;
    projectsHeading: string;
    projectsSub: string;
    projectsViewAll: string;
    projectsViewGithub: string;
    workflowBadge: string;
    workflowHeading: string;
    workflowSub: string;
    testimonialsBadge: string;
    testimonialsHeading: string;
    testimonialsSub: string;
    ctaBadge: string;
    ctaHeading: string;
    ctaSub: string;
    ctaEmailBtn: string;
    ctaFormBtn: string;
  };
  about: {
    badge: string;
    heading: string;
    bioParagraph1: string;
    bioParagraph2: string;
    quickStats: string;
    philosophyBadge: string;
    philosophyTitle: string;
    philosophySub: string;
    skillsBadge: string;
    skillsTitle: string;
    skillsSub: string;
    frontendTitle: string;
    backendTitle: string;
    toolsTitle: string;
    timelineBadge: string;
    timelineTitle: string;
    timelineSub: string;
    ctaTitle: string;
    ctaSub: string;
    ctaButton: string;
  };
  services: {
    badge: string;
    heading: string;
    sub: string;
    whatsIncluded: string;
    investment: string;
    inquireBtn: string;
    customNeedsTitle: string;
    customNeedsSub: string;
    customNeedsBtn: string;
    pricingBadge: string;
    pricingTitle: string;
    pricingSub: string;
    faqBadge: string;
    faqTitle: string;
    faqSub: string;
  };
  projects: {
    badge: string;
    heading: string;
    sub: string;
    allFilter: string;
    viewCode: string;
    ctaTitle: string;
    ctaSub: string;
    ctaBtn: string;
  };
  contact: {
    badge: string;
    heading: string;
    sub: string;
    directChannels: string;
    primaryInquiries: string;
    replies24h: string;
    reposLabel: string;
    reposSub: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    projectTypeLabel: string;
    selectTypeOption: string;
    budgetLabel: string;
    selectBudgetOption: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submitting: string;
    successMessage: string;
    faqTitle: string;
    faqSub: string;
    projectTypes: string[];
    budgetOptions: string[];
  };
  stats: Array<{ label: string; value: string; change: string }>;
  servicesList: Array<{
    id: string;
    title: string;
    shortDesc: string;
    description: string;
    deliverables: string[];
    startingPrice: string;
    timeframe: string;
  }>;
  projectsList: Array<{
    id: string;
    title: string;
    client: string;
    category: string;
    description: string;
    metrics: string;
    tags: string[];
    year: string;
  }>;
  experiencesList: Array<{
    year: string;
    role: string;
    company: string;
    description: string;
  }>;
  philosophies: Array<{
    title: string;
    desc: string;
  }>;
  processSteps: Array<{
    step: string;
    title: string;
    description: string;
  }>;
  pricingPlans: Array<{
    name: string;
    badge: string;
    price: string;
    description: string;
    features: string[];
    ctaText: string;
    popular: boolean;
  }>;
  faqs: Array<{
    q: string;
    a: string;
  }>;
  testimonials: Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
    company: string;
    avatar: string;
    rating: number;
  }>;
}

export const translations: Record<Language, TranslationData> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Portfolio",
      contact: "Contact",
      hireMe: "Hire Me",
      contactForm: "Hire Me / Contact Form",
    },
    common: {
      developerName: "Yacine Silem",
      developerTitle: "Full-Stack Web Developer",
      address: "Boumerdes, Algeria",
      availability: "Available for freelance projects & contracts",
      workingHours: "Sunday - Thursday: 9:00 AM - 6:00 PM (GMT+1)",
      emailLabel: "yacine.silem.dev@gmail.com",
      repliesWithin: "Replies within 24 hours",
      exploreRepos: "Explore repositories & commits",
      sourceCodeTitle: "Source Code & Repos",
      status: "Status",
      quickEmail: "Email Yacine",
      quickGithub: "GitHub (@enicays)",
      allRightsReserved: "All rights reserved.",
      hostingerBadge: "Hostinger-Optimized • 100% Static Secure Architecture",
      navigation: "Navigation",
      capabilities: "Core Capabilities",
      getInTouch: "Get In Touch",
      hireMe: "Hire Me",
      viewProjects: "Explore My Projects",
      inquire: "Inquire",
      directContact: "Direct Contact Channels",
      downloadResume: "Download Resume",
    },
    home: {
      heroGreeting: "Hi, I'm",
      heroSubtitle: "Full-Stack Web Developer",
      heroTagline: "I design and build fast, responsive, and conversion-focused web applications from scratch using React, Next.js, Node.js, and Tailwind CSS.",
      exploreProjectsBtn: "Explore My Projects",
      hireMeBtn: "Hire Me / Get In Touch",
      techStackHeading: "Core Technology Stack",
      techStackSub: "Modern, scalable tools I use to build robust web products.",
      meetBadge: "About The Developer",
      meetHeading: "Crafting purposeful digital experiences with clean code.",
      meetBio1: "I'm Yacine Silem, a full-stack web developer based in Boumerdes, Algeria. With 2-3+ years of dedicated web development experience, I bridge the gap between creative visual interfaces and robust backend logic.",
      meetBio2: "I build high-performance vitrine websites, single-page applications, and custom web tools that load in milliseconds and deliver measurable business value.",
      meetStoryBtn: "View Full Story & Journey",
      servicesBadge: "What I Can Build For You",
      servicesHeading: "Tailored Web Solutions For Your Business",
      servicesSub: "From lightweight vitrine websites to full-stack platforms, every project is engineered with speed, security, and responsiveness.",
      servicesExploreAll: "Explore All 6 Services & Pricing",
      projectsBadge: "Selected Works",
      projectsHeading: "Recent Projects & Case Studies",
      projectsSub: "A snapshot of responsive web apps and websites I've engineered.",
      projectsViewAll: "View Full Portfolio (Filter by Category)",
      projectsViewGithub: "View on GitHub",
      workflowBadge: "How I Work",
      workflowHeading: "A Streamlined 4-Step Process",
      workflowSub: "From initial idea to production launch on Hostinger, here is how we collaborate.",
      testimonialsBadge: "Client Feedback",
      testimonialsHeading: "Trusted by Founders & Businesses",
      testimonialsSub: "What clients say about working directly with me.",
      ctaBadge: "Start A Project",
      ctaHeading: "Have a project in mind? Let's build it together.",
      ctaSub: "Whether you need a high-converting vitrine website, a web application, or a complete digital overhaul, I'm ready to help.",
      ctaEmailBtn: "Email Me Directly",
      ctaFormBtn: "Fill Out Contact Form",
    },
    about: {
      badge: "Independent Web Developer & UI Engineer",
      heading: "Hey, I'm Yacine Silem. I craft websites that make businesses look exceptional.",
      bioParagraph1: "Hi, I'm Yacine Silem — a passionate full-stack web developer based in Boumerdes, Algeria. With 2-3+ years of hands-on experience, I specialize in crafting performant, responsive web applications using React, Next.js, Node.js, Express, and Tailwind CSS.",
      bioParagraph2: "I help founders, businesses, and clients turn ideas into clean, reliable, and user-centric digital products. Over the past few years, I've focused on replacing sluggish templates with bespoke Next.js architectures that load instantaneously and convert visitors into clients.",
      quickStats: "Quick Metrics",
      philosophyBadge: "Core Principles",
      philosophyTitle: "How I Approach Web Development",
      philosophySub: "My core engineering principles for every project I take on.",
      skillsBadge: "Technical Stack",
      skillsTitle: "Technologies & Tooling",
      skillsSub: "The modern stack I use to build scalable web products.",
      frontendTitle: "Frontend & UI Design",
      backendTitle: "Backend & Databases",
      toolsTitle: "Deployment & Tooling",
      timelineBadge: "Career Milestones",
      timelineTitle: "My Development Journey",
      timelineSub: "The milestones and growth that shaped my development expertise.",
      ctaTitle: "Ready to work together on your next project?",
      ctaSub: "Let's discuss your timeline, tech stack, and goals.",
      ctaButton: "Get in Touch with Yacine",
    },
    services: {
      badge: "End-to-End Capabilities",
      heading: "High-Performance Digital Engineering",
      sub: "From initial project planning to production Next.js deployment, I deliver bespoke digital products engineered to load fast and capture client inquiries.",
      whatsIncluded: "What's Included:",
      investment: "Investment",
      inquireBtn: "Inquire",
      customNeedsTitle: "Need a custom solution or ongoing contract?",
      customNeedsSub: "I also provide custom backend integrations, technical consulting, and ongoing developer retainers tailored to your roadmap.",
      customNeedsBtn: "Discuss Custom Scope",
      pricingBadge: "Transparent Packages",
      pricingTitle: "Investment & Deliverable Packages",
      pricingSub: "Predictable, transparent project pricing with no hidden surprises.",
      faqBadge: "Got Questions?",
      faqTitle: "Frequently Asked Questions",
      faqSub: "Common questions about my process, turnaround times, and hosting.",
    },
    projects: {
      badge: "Showcase & Case Studies",
      heading: "Our Work Speaks For Itself",
      sub: "A selection of modern web applications, bespoke digital storefronts, and conversion-optimized vitrines delivered for clients worldwide.",
      allFilter: "All",
      viewCode: "View on GitHub",
      ctaTitle: "Want a bespoke solution built for your business?",
      ctaSub: "I'll help you architect, design, and deploy a responsive web project from scratch.",
      ctaBtn: "Start A Project With Yacine",
    },
    contact: {
      badge: "Direct Developer Communication • Fast Reply Guaranteed",
      heading: "Let's Discuss Your Project",
      sub: "Have a project in mind, need a new website, or want to collaborate? Send me a message and I'll get back to you with clear technical recommendations and turnaround estimates.",
      directChannels: "Direct Contact Channels",
      primaryInquiries: "Primary Inquiries",
      replies24h: "Replies within 24 hours",
      reposLabel: "Source Code & Repos",
      reposSub: "Explore repositories & commits",
      formTitle: "Send A Project Inquiry",
      formSub: "Fill in the details below and I'll review your project requirements within 24 hours.",
      nameLabel: "Your Name *",
      namePlaceholder: "e.g. Karim B.",
      emailLabel: "Your Email Address *",
      emailPlaceholder: "e.g. karim@example.com",
      subjectLabel: "Subject / Project Name *",
      subjectPlaceholder: "e.g. Modern Vitrine Website for My Business",
      projectTypeLabel: "Project Type",
      selectTypeOption: "Select a project category...",
      budgetLabel: "Estimated Budget",
      selectBudgetOption: "Select budget range...",
      messageLabel: "Project Details & Requirements *",
      messagePlaceholder: "Briefly describe your goals, required pages, timeline, and any reference websites...",
      submitBtn: "Send Project Inquiry",
      submitting: "Sending Inquiry...",
      successMessage: "Thank you! Your inquiry has been sent successfully. I will get back to you within 24 hours.",
      faqTitle: "Frequently Asked Questions",
      faqSub: "Quick answers to help you get started.",
      projectTypes: [
        "Vitrine Website (Up to 5 Pages)",
        "Full-Stack Web Application",
        "E-Commerce Storefront",
        "Technical SEO & Speed Optimization",
        "Website Redesign / Modernization",
        "Ongoing Maintenance & Retainer",
        "Other Inquiries",
      ],
      budgetOptions: [
        "$300 - $600 (Starter Vitrine)",
        "$600 - $1,200 (Custom Web App)",
        "$1,200 - $2,500+ (Full-Stack Platform)",
        "Ongoing Retainer / Hourly",
        "Flexible / To Be Discussed",
      ],
    },
    stats: [
      { label: "Delivered Web Projects", value: "25+", change: "Solo full-stack" },
      { label: "Client Satisfaction", value: "100%", change: "Dedicated delivery" },
      { label: "Years Experience", value: "2-3+", change: "Modern web stack" },
      { label: "Performance & SEO Score", value: "98+", change: "Lighthouse average" },
    ],
    servicesList: [
      {
        id: "bespoke-web-development",
        title: "Full-Stack Web Development",
        shortDesc: "Clean, ultra-fast websites and web applications built from scratch with Next.js and Tailwind CSS.",
        description: "I write clean, modular, and maintainable code. No slow page-builders, no bloated plugins — just custom-crafted code tailored to your exact business needs.",
        deliverables: [
          "Pixel-perfect responsive implementation",
          "Next.js App Router & modern React",
          "Sub-second page load times",
          "Mobile-first design optimization",
          "Production deployment & hosting setup"
        ],
        startingPrice: "From $800",
        timeframe: "1 - 3 weeks",
      },
      {
        id: "vitrine-websites",
        title: "Showcase & Vitrine Websites",
        shortDesc: "High-converting, multi-page business vitrines designed to present services and drive client inquiries.",
        description: "Turn casual visitors into loyal clients. I build elegant vitrine websites with custom contact forms, interactive maps, and SEO optimization.",
        deliverables: [
          "Up to 5 custom-designed responsive pages",
          "Direct email & contact form integration",
          "Interactive Google Maps location embed",
          "SEO metadata & social media previews",
          "Hostinger static deployment setup"
        ],
        startingPrice: "From $500",
        timeframe: "1 - 2 weeks",
      },
      {
        id: "backend-api",
        title: "Backend APIs & Database Integration",
        shortDesc: "Robust Node.js and Express REST APIs paired with MongoDB or PostgreSQL databases.",
        description: "Need a database, user authentication, or data endpoints? I build scalable server-side architectures with clean documentation.",
        deliverables: [
          "Node.js & Express RESTful endpoints",
          "MongoDB or PostgreSQL data storage",
          "Authentication & secure password hashing",
          "Form submission & email forwarding",
          "API testing with Postman"
        ],
        startingPrice: "From $700",
        timeframe: "1 - 3 weeks",
      },
      {
        id: "ecommerce-storefronts",
        title: "E-Commerce & Digital Storefronts",
        shortDesc: "Custom product catalogs and checkout flows designed for speed and seamless purchasing.",
        description: "I engineer streamlined e-commerce storefronts with fast mobile checkouts, inventory displays, and frictionless user flows.",
        deliverables: [
          "Product catalog with search & filtering",
          "Mobile-optimized shopping cart flow",
          "Payment integration (Stripe / custom)",
          "Order email confirmations",
          "Clean, responsive product pages"
        ],
        startingPrice: "From $1,200",
        timeframe: "2 - 4 weeks",
      },
      {
        id: "seo-speed-optimization",
        title: "Technical SEO & Speed Optimization",
        shortDesc: "Achieve top Lighthouse performance and structure your site for maximum Google search visibility.",
        description: "A website is useless if customers can't find it or if it takes 5 seconds to load. I tune your metadata, schema markup, and Core Web Vitals.",
        deliverables: [
          "95+ Google PageSpeed score target",
          "Structured Schema JSON-LD markup",
          "XML Sitemap & robots.txt generation",
          "OpenGraph image previews for social media",
          "Semantic HTML5 hierarchy"
        ],
        startingPrice: "From $400",
        timeframe: "3 - 7 days",
      },
      {
        id: "maintenance-support",
        title: "Website Maintenance & Updates",
        shortDesc: "Ongoing maintenance, content updates, security monitoring, and direct developer communication.",
        description: "Work directly with me whenever you need updates, new features, or technical troubleshooting, without dealing with agency ticket queues.",
        deliverables: [
          "Direct communication with Yacine via Email",
          "Regular dependency & security patches",
          "Content, text, and image updates",
          "Uptime monitoring & backup verification",
          "Hosting & DNS management"
        ],
        startingPrice: "From $150/mo",
        timeframe: "Monthly",
      },
    ],
    projectsList: [
      {
        id: "fintech-dashboard",
        title: "Lumina Asset Management Platform",
        client: "Fintech Client",
        category: "Full-Stack App",
        description: "Full-stack dashboard built with Next.js, Node.js, and PostgreSQL featuring real-time financial telemetry, responsive charts, and dark mode.",
        metrics: "+240% Engagement",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
        year: "2024",
      },
      {
        id: "ecommerce-botanica",
        title: "Atelier Botanica Storefront",
        client: "Boutique Brand",
        category: "E-Commerce",
        description: "Modern digital shop featuring animated catalog filters, responsive cart drawer, and optimized checkout flow built in React and Tailwind.",
        metrics: "0.4s Fast Checkout",
        tags: ["React", "Next.js", "Tailwind CSS", "REST API"],
        year: "2024",
      },
      {
        id: "architecture-studio",
        title: "Prism Architecture Vitrine",
        client: "Prism Studio",
        category: "UI/UX Design",
        description: "Minimalist visual portfolio showcasing architectural case studies with smooth image transitions and clean responsive layouts.",
        metrics: "100 Lighthouse Speed",
        tags: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive"],
        year: "2023",
      },
      {
        id: "developer-saas",
        title: "Pulsar Workflow Automation",
        client: "Tech Startup",
        category: "Web Development",
        description: "Modern product landing page and interactive sandbox for developer automation tools engineered with clean component hierarchy.",
        metrics: "38% Inquiries Boost",
        tags: ["Next.js", "Tailwind CSS", "Node.js", "Express"],
        year: "2024",
      },
      {
        id: "culinary-showcase",
        title: "Kura Modern Culinary Showcase",
        client: "Hospitality Client",
        category: "Web Development",
        description: "Atmospheric multi-page restaurant vitrine featuring reservation inquiry form, interactive menus, and Google Maps location.",
        metrics: "+190% Bookings",
        tags: ["React", "Tailwind CSS", "SEO Engine", "Mobile UX"],
        year: "2023",
      },
      {
        id: "kinetic-fitness",
        title: "Zenith Training Hub",
        client: "Fitness Brand",
        category: "Full-Stack App",
        description: "Interactive training portal with customized workout routines, progress tracking, and clean mobile responsiveness.",
        metrics: "Sub-second TTFB",
        tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        year: "2023",
      },
    ],
    experiencesList: [
      {
        year: "2023 - Present",
        role: "Freelance Full-Stack Web Developer",
        company: "Independent Practice",
        description: "Designing and engineering tailored vitrine websites, single-page applications, and responsive web platforms for clients using Next.js, React, Node.js, and Tailwind CSS.",
      },
      {
        year: "2022 - 2023",
        role: "Frontend & Web Application Developer",
        company: "Contract Projects",
        description: "Built modular user interfaces, integrated third-party REST APIs, optimized loading performance, and delivered mobile-first responsive web layouts.",
      },
      {
        year: "2021 - 2022",
        role: "Full-Stack Development Immersion",
        company: "Independent Projects & Open Source",
        description: "Focused on deep mastery of the JavaScript/TypeScript ecosystem, MongoDB/PostgreSQL database structures, and backend API engineering.",
      },
    ],
    philosophies: [
      {
        title: "Speed & Performance First",
        desc: "I believe speed is a feature. I optimize images, eliminate bloated libraries, and aim for 95+ Google PageSpeed scores on every project.",
      },
      {
        title: "Clean, Maintainable Code",
        desc: "I write clean, modular React and Next.js code that is easy to extend, well-documented, and completely free of technical debt.",
      },
      {
        title: "Direct 1-on-1 Communication",
        desc: "When you work with me, you communicate directly with the engineer writing your code. No account managers, no misunderstandings, no delays.",
      },
      {
        title: "Full Ownership & Transparency",
        desc: "You own 100% of your code, designs, and assets. I provide upfront pricing, transparent timelines, and clear progress milestones.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Discovery & Planning",
        description: "We discuss your project goals, audience, required pages, and features. I provide a clear roadmap and estimated turnaround.",
      },
      {
        step: "02",
        title: "Design & Structure",
        description: "I structure the layout, typography, and visual hierarchy to ensure an intuitive user experience across mobile and desktop.",
      },
      {
        step: "03",
        title: "Full-Stack Development",
        description: "I code the website using Next.js, React, Node.js, and Tailwind CSS, focusing on speed, responsiveness, and clean code.",
      },
      {
        step: "04",
        title: "Testing & Deployment",
        description: "Cross-device validation, SEO metadata tuning, and deployment directly to your Hostinger or preferred hosting provider.",
      },
    ],
    pricingPlans: [
      {
        name: "Starter Vitrine",
        badge: "Quick Delivery",
        price: "$500",
        description: "Ideal for independent professionals, local businesses, and personal brands needing a modern showcase website.",
        features: [
          "Up to 5 custom-designed responsive pages",
          "Mobile-first responsive architecture",
          "Direct Email Contact Form with spam filtering",
          "Interactive Google Maps location embed",
          "Basic SEO setup & metadata tags",
          "GitHub repository & clean source code",
          "14 days post-launch developer support",
        ],
        ctaText: "Choose Starter Vitrine",
        popular: false,
      },
      {
        name: "Custom Web Application",
        badge: "Most Popular",
        price: "$1,100",
        description: "Tailored for businesses needing dynamic capabilities, interactive filtering, or database integration.",
        features: [
          "Custom responsive Next.js application",
          "Interactive Project Gallery with filterable tags",
          "Backend API integration (Node.js / Express)",
          "Database integration (MongoDB or PostgreSQL)",
          "Advanced Core Web Vitals (95+ score target)",
          "Structured Schema JSON-LD & SEO optimization",
          "Google Analytics setup",
          "30 days post-launch direct support",
        ],
        ctaText: "Choose Custom App",
        popular: true,
      },
      {
        name: "Full-Stack Solution",
        badge: "Comprehensive",
        price: "$1,800+",
        description: "Complete custom digital product with authentication, custom APIs, and tailored business logic.",
        features: [
          "Unlimited custom layouts & component systems",
          "Custom RESTful APIs & database architecture",
          "Authentication & user flows",
          "E-Commerce storefront or custom dashboard",
          "Performance optimization & security hardening",
          "Direct 1-on-1 email & project communication",
          "60 days priority support",
        ],
        ctaText: "Let's Discuss Project",
        popular: false,
      },
    ],
    faqs: [
      {
        q: "Why work with Yacine as an independent developer?",
        a: "You communicate directly with the engineer writing your code. There are no middlemen, account managers, or junior staff handed your project. You get high-quality development, fast turnaround, and transparent communication.",
      },
      {
        q: "Can I easily update text, services, or add new projects later?",
        a: "Yes! Everything is controlled through my clean centralized data configuration. You can edit text, swap image links, or add new portfolio projects in seconds without touching complex layout code.",
      },
      {
        q: "Can this website be hosted on Hostinger shared hosting?",
        a: "Yes, 100%. The site compiles to static HTML/CSS/JS with zero server dependencies, allowing you to run it on Hostinger's most affordable shared hosting without monthly cloud server fees.",
      },
      {
        q: "How do we communicate throughout the project?",
        a: "I communicate directly through Email (yacine.silem.dev@gmail.com) with regular progress updates and live preview links as the build progresses.",
      },
    ],
    testimonials: [
      {
        id: "1",
        quote: "Yacine transformed our online presence. The site is clean, incredibly fast, and he communicated with clarity every step of the way.",
        author: "Elena Rostova",
        role: "Product Manager",
        company: "Nova Digital",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "2",
        quote: "Working with Yacine was effortless. Clean code, punctual delivery, and no technical headaches. Our new site performs with a 99 Lighthouse score.",
        author: "Marcus Vance",
        role: "Startup Founder",
        company: "Apex Tech",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "3",
        quote: "Yacine is a reliable and skilled developer. He built our showcase website exactly to specifications and made sure it deployed smoothly on our host.",
        author: "Sophie Chen",
        role: "Creative Director",
        company: "Atelier Studio",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
    ],
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      projects: "Portfolio",
      contact: "Contact",
      hireMe: "Me recruter",
      contactForm: "Me contacter / Devis",
    },
    common: {
      developerName: "Yacine Silem",
      developerTitle: "Développeur Web Full-Stack",
      address: "Boumerdès, Algérie",
      availability: "Disponible pour projets freelance & contrats",
      workingHours: "Dimanche - Jeudi : 09h00 - 18h00 (GMT+1)",
      emailLabel: "yacine.silem.dev@gmail.com",
      repliesWithin: "Réponse sous 24 heures",
      exploreRepos: "Explorer mes dépôts & commits",
      sourceCodeTitle: "Code Source & GitHub",
      status: "Statut",
      quickEmail: "Envoyer un e-mail à Yacine",
      quickGithub: "GitHub (@enicays)",
      allRightsReserved: "Tous droits réservés.",
      hostingerBadge: "Optimisé Hostinger • Architecture Statique 100% Sécurisée",
      navigation: "Navigation",
      capabilities: "Compétences Clés",
      getInTouch: "Contactez-moi",
      hireMe: "Me recruter",
      viewProjects: "Découvrir mes projets",
      inquire: "Demander un devis",
      directContact: "Canaux de contact directs",
      downloadResume: "Télécharger mon CV",
    },
    home: {
      heroGreeting: "Bonjour, je suis",
      heroSubtitle: "Développeur Web Full-Stack",
      heroTagline: "Je conçois et développe des applications web rapides, réactives et orientées conversion de zéro avec React, Next.js, Node.js et Tailwind CSS.",
      exploreProjectsBtn: "Découvrir mes projets",
      hireMeBtn: "Me contacter / Démarrer un projet",
      techStackHeading: "Stack Technologique Principale",
      techStackSub: "Des outils modernes et performants pour bâtir des produits solides.",
      meetBadge: "À propos du développeur",
      meetHeading: "Créer des expériences digitales avec un code propre et soigné.",
      meetBio1: "Je m'appelle Yacine Silem, développeur web full-stack basé à Boumerdès, Algérie. Avec 2 à 3 ans d'expérience ciblée, je fais le pont entre interfaces soignées et logique backend robuste.",
      meetBio2: "Je conçois des sites vitrines à haut impact, des applications web modernes et des outils sur mesure qui s'affichent en quelques millisecondes et apportent une réelle valeur commerciale.",
      meetStoryBtn: "Voir mon parcours complet",
      servicesBadge: "Ce que je peux créer pour vous",
      servicesHeading: "Solutions Web Sur Mesure Pour Votre Activité",
      servicesSub: "Du site vitrine élégant à la plateforme web complète, chaque projet est pensé pour la vitesse, la sécurité et l'adaptabilité mobile.",
      servicesExploreAll: "Explorer les 6 services & tarifs",
      projectsBadge: "Projets Réalisés",
      projectsHeading: "Projets Récents & Études de Cas",
      projectsSub: "Un aperçu des applications et sites web réactifs que j'ai conçus.",
      projectsViewAll: "Voir tout le portfolio (Filtrer par catégorie)",
      projectsViewGithub: "Voir sur GitHub",
      workflowBadge: "Méthode de travail",
      workflowHeading: "Un Processus Simple En 4 Étapes",
      workflowSub: "De l'idée initiale au déploiement final sur Hostinger, voici comment nous collaborons.",
      testimonialsBadge: "Retours Clients",
      testimonialsHeading: "Recommandé par des Fondateurs et Entreprises",
      testimonialsSub: "Ce que mes clients disent de notre collaboration directe.",
      ctaBadge: "Démarrer un projet",
      ctaHeading: "Vous avez un projet en tête ? Réalisons-le ensemble.",
      ctaSub: "Que vous ayez besoin d'un site vitrine sur mesure, d'une application web ou d'une refonte moderne, je suis prêt à vous accompagner.",
      ctaEmailBtn: "M'envoyer un e-mail direct",
      ctaFormBtn: "Remplir le formulaire de contact",
    },
    about: {
      badge: "Développeur Web Indépendant & Ingénieur UI",
      heading: "Bonjour, je suis Yacine Silem. Je crée des sites web qui valorisent votre activité.",
      bioParagraph1: "Bonjour, je suis Yacine Silem — développeur web full-stack passionné basé à Boumerdès, Algérie. Fort de 2 à 3 ans d'expérience pratique, je suis spécialisé dans le développement d'applications web réactives et fluides avec React, Next.js, Node.js, Express et Tailwind CSS.",
      bioParagraph2: "J'aide les créateurs d'entreprise, les professionnels et les PME à transformer leurs idées en produits digitaux fiables et centrés sur l'utilisateur. Je privilégie une architecture moderne Next.js sur mesure qui se charge instantanément.",
      quickStats: "Chiffres Clés",
      philosophyBadge: "Principes Fondamentaux",
      philosophyTitle: "Ma Vision Du Développement Web",
      philosophySub: "Mes principes d'ingénierie appliqués à chaque projet.",
      skillsBadge: "Stack Technique",
      skillsTitle: "Technologies & Outils",
      skillsSub: "L'écosystème moderne que j'utilise pour concevoir des produits fiables.",
      frontendTitle: "Frontend & Design d'Interface",
      backendTitle: "Backend & Bases de Données",
      toolsTitle: "Déploiement & Outils",
      timelineBadge: "Parcours Professionnel",
      timelineTitle: "Mon Évolution De Développeur",
      timelineSub: "Les étapes clés qui ont forgé mon expertise technique.",
      ctaTitle: "Prêt à concrétiser votre prochain projet web ?",
      ctaSub: "Discutons de vos besoins, de vos délais et de vos objectifs.",
      ctaButton: "Contacter Yacine",
    },
    services: {
      badge: "Prestations Complètes",
      heading: "Ingénierie Digitale Haute Performance",
      sub: "De la conception initiale à la mise en ligne sur Next.js, je livre des produits sur mesure pensés pour charger vite et générer des prises de contact.",
      whatsIncluded: "Ce qui est inclus :",
      investment: "Investissement",
      inquireBtn: "Demander",
      customNeedsTitle: "Besoin d'une solution spécifique ou d'un contrat continu ?",
      customNeedsSub: "Je propose également des intégrations API personnalisées, du conseil technique et des forfaits de maintenance adaptés.",
      customNeedsBtn: "Discuter d'un projet sur mesure",
      pricingBadge: "Formules Claires",
      pricingTitle: "Tarifs & Formules Clés en Main",
      pricingSub: "Une tarification transparente et prévisible, sans mauvaise surprise.",
      faqBadge: "Questions Fréquentes",
      faqTitle: "Foire Aux Questions",
      faqSub: "Réponses claires sur mon mode de fonctionnement, les délais et l'hébergement.",
    },
    projects: {
      badge: "Réalisations & Cas Clients",
      heading: "La Qualité De Mon Travail En Images",
      sub: "Une sélection d'applications web modernes, de vitrines soignées et de boutiques en ligne conçues pour convertir.",
      allFilter: "Tous",
      viewCode: "Voir sur GitHub",
      ctaTitle: "Envie d'un projet web personnalisé pour votre activité ?",
      ctaSub: "Je vous accompagne de la conception à la mise en ligne avec un code propre.",
      ctaBtn: "Démarrer un projet avec Yacine",
    },
    contact: {
      badge: "Échange Direct Avec Le Développeur • Réponse Rapide",
      heading: "Parlons De Votre Projet",
      sub: "Vous avez une idée, besoin d'un nouveau site ou souhaitez collaborer ? Envoyez-moi un message et je vous répondrai avec des conseils techniques précis et une estimation.",
      directChannels: "Canaux de contact directs",
      primaryInquiries: "Demandes Générales",
      replies24h: "Réponse sous 24 heures",
      reposLabel: "Code Source & GitHub",
      reposSub: "Explorez mes dépôts et réalisations",
      formTitle: "Envoyer Une Demande De Projet",
      formSub: "Remplissez les informations ci-dessous et j'analyserai vos besoins sous 24 heures.",
      nameLabel: "Votre Nom *",
      namePlaceholder: "ex. Karim B.",
      emailLabel: "Votre Adresse E-mail *",
      emailPlaceholder: "ex. karim@exemple.com",
      subjectLabel: "Sujet / Nom du Projet *",
      subjectPlaceholder: "ex. Création de site vitrine pour mon entreprise",
      projectTypeLabel: "Type de Projet",
      selectTypeOption: "Sélectionnez une catégorie...",
      budgetLabel: "Budget Estimé",
      selectBudgetOption: "Sélectionnez une tranche budgétaire...",
      messageLabel: "Détails & Besoins Du Projet *",
      messagePlaceholder: "Décrivez brièvement vos objectifs, le nombre de pages souhaité, vos délais et des exemples de sites...",
      submitBtn: "Envoyer ma demande",
      submitting: "Envoi en cours...",
      successMessage: "Merci ! Votre demande a été envoyée avec succès. Je vous répondrai sous 24 heures.",
      faqTitle: "Questions Fréquentes",
      faqSub: "Informations pratiques pour bien démarrer.",
      projectTypes: [
        "Site Vitrine (Jusqu'à 5 pages)",
        "Application Web Full-Stack",
        "Boutique E-Commerce",
        "Optimisation SEO & Vitesse",
        "Refonte / Modernisation de site",
        "Maintenance & Support continu",
        "Autre demande",
      ],
      budgetOptions: [
        "300 $ - 600 $ (Site Vitrine Starter)",
        "600 $ - 1 200 $ (Application Web Sur Mesure)",
        "1 200 $ - 2 500 $+ (Plateforme Full-Stack)",
        "Forfait Mensuel / À l'heure",
        "Flexible / À discuter ensemble",
      ],
    },
    stats: [
      { label: "Projets Web Réalisés", value: "25+", change: "Développement complet" },
      { label: "Satisfaction Client", value: "100%", change: "Livraison soignée" },
      { label: "Années d'Expérience", value: "2-3+", change: "Stack moderne" },
      { label: "Score Performance & SEO", value: "98+", change: "Moyenne Lighthouse" },
    ],
    servicesList: [
      {
        id: "bespoke-web-development",
        title: "Développement Web Full-Stack",
        shortDesc: "Sites et applications web ultra-rapides et modulaires conçus sur mesure avec Next.js et Tailwind CSS.",
        description: "J'écris un code propre, modulaire et évolutif. Pas de constructeurs de pages lents ni d'extensions superflues — uniquement du code sur mesure adapté à vos besoins réels.",
        deliverables: [
          "Intégration responsive au pixel près",
          "Next.js App Router & React moderne",
          "Temps de chargement inférieur à la seconde",
          "Optimisation mobile-first avancée",
          "Déploiement en production et configuration d'hébergement"
        ],
        startingPrice: "À partir de 800 $",
        timeframe: "1 - 3 semaines",
      },
      {
        id: "vitrine-websites",
        title: "Sites Vitrines Professionnels",
        shortDesc: "Sites vitrines multi-pages à fort taux de conversion conçus pour valoriser vos services et attirer des clients.",
        description: "Transformez vos visiteurs en clients. Je conçois des sites vitrines élégants avec formulaires de contact, carte interactive et optimisation SEO.",
        deliverables: [
          "Jusqu'à 5 pages responsives sur mesure",
          "Intégration de formulaire de contact direct par e-mail",
          "Intégration de carte Google Maps interactive",
          "Balises SEO & prévisualisations réseaux sociaux",
          "Déploiement statique optimisé pour Hostinger"
        ],
        startingPrice: "À partir de 500 $",
        timeframe: "1 - 2 semaines",
      },
      {
        id: "backend-api",
        title: "APIs Backend & Bases de Données",
        shortDesc: "APIs REST solides avec Node.js et Express connectées à MongoDB ou PostgreSQL.",
        description: "Besoin d'une base de données, d'une authentification sécurisée ou d'endpoints de données ? Je crée des architectures serveur fiables et bien documentées.",
        deliverables: [
          "Endpoints RESTful avec Node.js & Express",
          "Stockage de données MongoDB ou PostgreSQL",
          "Authentification et hachage sécurisé des mots de passe",
          "Traitement de formulaires & notifications par e-mail",
          "Tests d'API rigoureux avec Postman"
        ],
        startingPrice: "À partir de 700 $",
        timeframe: "1 - 3 semaines",
      },
      {
        id: "ecommerce-storefronts",
        title: "E-Commerce & Boutiques Digitales",
        shortDesc: "Catalogues de produits fluides et parcours d'achat optimisés pour une conversion maximale.",
        description: "Je développe des boutiques e-commerce épurées avec panier d'achat réactif, gestion d'articles et parcours utilisateur sans friction.",
        deliverables: [
          "Catalogue avec recherche et filtrage dynamique",
          "Panier d'achat optimisé pour smartphone",
          "Intégration de paiement sécurisé",
          "E-mails de confirmation de commande",
          "Fiches produits claires et responsives"
        ],
        startingPrice: "À partir de 1 200 $",
        timeframe: "2 - 4 semaines",
      },
      {
        id: "seo-speed-optimization",
        title: "SEO Technique & Optimisation de Vitesse",
        shortDesc: "Atteignez les meilleurs scores Lighthouse et propulsez votre visibilité sur Google.",
        description: "Un site web ne sert à rien si vos clients ne peuvent pas le trouver ou s'il met 5 secondes à charger. J'optimise les Core Web Vitals et les données structurées.",
        deliverables: [
          "Objectif de score Google PageSpeed de 95+",
          "Balisage de données structurées Schema JSON-LD",
          "Génération de Sitemap XML & robots.txt",
          "Images OpenGraph pour le partage sur les réseaux sociaux",
          "Structure sémantique HTML5 irréprochable"
        ],
        startingPrice: "À partir de 400 $",
        timeframe: "3 - 7 jours",
      },
      {
        id: "maintenance-support",
        title: "Maintenance & Évolution de Site",
        shortDesc: "Support technique continu, mises à jour, surveillance de sécurité et contact direct.",
        description: "Travaillez en direct avec moi dès que vous avez besoin d'une mise à jour, d'une nouveauté ou d'une correction, sans passer par des intermédiaires.",
        deliverables: [
          "Communication directe avec Yacine par e-mail",
          "Mises à jour de sécurité et de dépendances",
          "Mises à jour de contenus, textes et images",
          "Surveillance de la disponibilité et sauvegardes",
          "Gestion de l'hébergement et des DNS"
        ],
        startingPrice: "À partir de 150 $/mois",
        timeframe: "Mensuel",
      },
    ],
    projectsList: [
      {
        id: "fintech-dashboard",
        title: "Plateforme Financière Lumina",
        client: "Client Fintech",
        category: "Full-Stack App",
        description: "Tableau de bord full-stack développé avec Next.js, Node.js et PostgreSQL intégrant télémétrie financière, graphiques réactifs et mode sombre.",
        metrics: "+240% d'Engagement",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
        year: "2024",
      },
      {
        id: "ecommerce-botanica",
        title: "Boutique Atelier Botanica",
        client: "Marque Déco & Plantes",
        category: "E-Commerce",
        description: "Boutique digitale moderne avec filtres animés, panier latéral réactif et tunnel de commande ultra-rapide conçu en React et Tailwind.",
        metrics: "Commande en 0,4s",
        tags: ["React", "Next.js", "Tailwind CSS", "REST API"],
        year: "2024",
      },
      {
        id: "architecture-studio",
        title: "Vitrine Prism Architecture",
        client: "Studio Prism",
        category: "UI/UX Design",
        description: "Portfolio visuel minimaliste présentant des projets d'architecture avec transitions soignées et disposition responsive épurée.",
        metrics: "Score 100 Lighthouse",
        tags: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive"],
        year: "2023",
      },
      {
        id: "developer-saas",
        title: "Automatisation Pulsar SaaS",
        client: "Startup Tech",
        category: "Web Development",
        description: "Page de présentation moderne et environnement interactif pour outils d'automatisation des développeurs avec une architecture claire.",
        metrics: "+38% de Demandes",
        tags: ["Next.js", "Tailwind CSS", "Node.js", "Express"],
        year: "2024",
      },
      {
        id: "culinary-showcase",
        title: "Vitrine Gastronomique Kura",
        client: "Client Restauration",
        category: "Web Development",
        description: "Site vitrine multi-pages élégant avec module de réservation, menus interactifs et localisation Google Maps intégrée.",
        metrics: "+190% de Réservations",
        tags: ["React", "Tailwind CSS", "Moteur SEO", "UX Mobile"],
        year: "2023",
      },
      {
        id: "kinetic-fitness",
        title: "Portail Sportif Zenith",
        client: "Marque Fitness",
        category: "Full-Stack App",
        description: "Portail d'entraînement interactif avec programmes personnalisés, suivi des performances et parfaite ergonomie mobile.",
        metrics: "TTFB < 1 seconde",
        tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        year: "2023",
      },
    ],
    experiencesList: [
      {
        year: "2023 - Présent",
        role: "Développeur Web Full-Stack Indépendant",
        company: "Activité Freelance",
        description: "Conception et réalisation de sites vitrines sur mesure, d'applications web réactives et de plateformes performantes avec Next.js, React, Node.js et Tailwind CSS.",
      },
      {
        year: "2022 - 2023",
        role: "Développeur Frontend & Applications Web",
        company: "Missions Contractuelles",
        description: "Création d'interfaces modulaires, intégration d'APIs REST tierces, optimisation des temps de chargement et conception mobile-first.",
      },
      {
        year: "2021 - 2022",
        role: "Immersion Développement Full-Stack",
        company: "Projets Indépendants & Open Source",
        description: "Perfectionnement approfondi de l'écosystème JavaScript/TypeScript, modélisation de bases de données MongoDB/PostgreSQL et conception d'APIs.",
      },
    ],
    philosophies: [
      {
        title: "Vitesse & Performance Avant Tout",
        desc: "La rapidité est une fonctionnalité clé. J'optimise les images, élimine les librairies lourdes et vise un score PageSpeed de 95+ sur chaque projet.",
      },
      {
        title: "Code Propre & Évolutif",
        desc: "J'écris du code React et Next.js modulaire, facile à maintenir, bien documenté et dénué de toute dette technique.",
      },
      {
        title: "Communication Directe Sans Intermédiaire",
        desc: "Vous échangez directement avec le développeur qui code votre site. Pas de chefs de projet inutiles, pas de malentendus ni de retards.",
      },
      {
        title: "Pleine Propriété & Transparence",
        desc: "Vous possédez 100% de votre code et de vos assets. Tarifs transparents, délais clairs et jalons précis dès le premier jour.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Découverte & Cadrage",
        description: "Nous échangeons sur vos objectifs, votre cible, vos pages requises et vos fonctionnalités. Je vous fournis un plan d'action clair.",
      },
      {
        step: "02",
        title: "Design & Structure",
        description: "Je structure l'ergonomie, la typographie et la hiérarchie visuelle pour garantir une expérience fluide sur smartphone et ordinateur.",
      },
      {
        step: "03",
        title: "Développement Full-Stack",
        description: "Je développe votre site avec Next.js, React, Node.js et Tailwind CSS, en me concentrant sur la vitesse et la qualité du code.",
      },
      {
        step: "04",
        title: "Tests & Déploiement",
        description: "Vérifications multi-écrans, optimisation des balises SEO et déploiement direct sur votre hébergement Hostinger.",
      },
    ],
    pricingPlans: [
      {
        name: "Site Vitrine Starter",
        badge: "Livraison Rapide",
        price: "500 $",
        description: "Idéal pour les indépendants, commerces locaux et artisans souhaitant une présence en ligne élégante et moderne.",
        features: [
          "Jusqu'à 5 pages responsives sur mesure",
          "Architecture mobile-first rapide",
          "Formulaire de contact direct par e-mail avec anti-spam",
          "Carte Google Maps interactive intégrée",
          "Configuration SEO de base et balises meta",
          "Dépôt GitHub & code source propre",
          "14 jours d'assistance technique post-lancement",
        ],
        ctaText: "Choisir le Site Vitrine",
        popular: false,
      },
      {
        name: "Application Web Sur Mesure",
        badge: "Le Plus Populaire",
        price: "1 100 $",
        description: "Pensé pour les entreprises ayant besoin d'interactivité, de filtrage dynamique ou d'une base de données.",
        features: [
          "Application Next.js sur mesure et ultra-rapide",
          "Galerie de projets interactive avec filtres",
          "Intégration d'API backend (Node.js / Express)",
          "Connexion base de données (MongoDB ou PostgreSQL)",
          "Score Core Web Vitals élevé (objectif 95+)",
          "Balisage Schema JSON-LD & optimisation SEO",
          "Configuration Google Analytics",
          "30 jours de support direct post-lancement",
        ],
        ctaText: "Choisir l'Application Sur Mesure",
        popular: true,
      },
      {
        name: "Solution Full-Stack Complète",
        badge: "Clé en Main",
        price: "1 800 $+",
        description: "Produit digital complet avec authentification, APIs personnalisées et logique métier sur mesure.",
        features: [
          "Pages et composants sur mesure illimités",
          "APIs RESTful personnalisées et base de données",
          "Gestion des utilisateurs et authentification sécurisée",
          "Boutique e-commerce ou tableau de bord sur mesure",
          "Optimisation des performances et renforcement sécurité",
          "Communication directe prioritaire avec Yacine",
          "60 jours d'assistance prioritaire",
        ],
        ctaText: "Discuter du Projet",
        popular: false,
      },
    ],
    faqs: [
      {
        q: "Pourquoi collaborer avec Yacine en tant que développeur indépendant ?",
        a: "Vous dialoguez directement avec la personne qui code votre projet. Aucun intermédiaire, chef de projet ou stagiaire. Vous bénéficiez d'une exécution soignée, de délais tenus et d'une grande réactivité.",
      },
      {
        q: "Pourrai-je facilement modifier mes textes, services ou ajouter des projets plus tard ?",
        a: "Absolument ! Tout est géré via un fichier de configuration centralisé et clair. Vous pouvez mettre à jour vos contenus en quelques secondes sans risque d'altérer la mise en page.",
      },
      {
        q: "Ce site peut-il être hébergé sur un hébergement mutualisé Hostinger ?",
        a: "Oui, à 100%. Le site est compilé en HTML/CSS/JS statique ultra-léger sans dépendance serveur, ce qui le rend compatible avec l'hébergement mutualisé le plus économique de Hostinger.",
      },
      {
        q: "Comment se déroulent les échanges pendant la réalisation ?",
        a: "Nous communiquons directement par e-mail (yacine.silem.dev@gmail.com) avec des rapports d'avancement réguliers et des liens de prévisualisation en direct.",
      },
    ],
    testimonials: [
      {
        id: "1",
        quote: "Yacine a transformé notre visibilité sur le web. Le site est clair, incroyablement rapide, et la communication a été exemplaire tout au long du projet.",
        author: "Elena Rostova",
        role: "Chef de Produit",
        company: "Nova Digital",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "2",
        quote: "Collaborer avec Yacine a été un vrai plaisir. Code propre, livraison dans les délais et aucun souci technique. Notre site affiche un score de 99 sur Google.",
        author: "Marcus Vance",
        role: "Fondateur Startup",
        company: "Apex Tech",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "3",
        quote: "Yacine est un développeur rigoureux et talentueux. Il a bâti notre site vitrine exactement selon nos attentes et a assuré un déploiement fluide.",
        author: "Sophie Chen",
        role: "Directrice Artistique",
        company: "Atelier Studio",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
    ],
  },
  ar: {
    nav: {
      home: "الرئيسية",
      about: "عني",
      services: "الخدمات",
      projects: "أعمالي",
      contact: "اتصل بي",
      hireMe: "وظفني",
      contactForm: "طلب مشروع / تواصل معي",
    },
    common: {
      developerName: "ياسين سيلم",
      developerTitle: "مطور ويب متكامل (Full-Stack)",
      address: "بومرداس، الجزائر",
      availability: "متاح للمشاريع الحرة والتعاقد",
      workingHours: "الأحد - الخميس: 9:00 صباحاً - 6:00 مساءً (GMT+1)",
      emailLabel: "yacine.silem.dev@gmail.com",
      repliesWithin: "الرد خلال أقل من 24 ساعة",
      exploreRepos: "تصفح المستودعات والأكواد البرمجية",
      sourceCodeTitle: "الكود المصدري على GitHub",
      status: "الحالة",
      quickEmail: "مراسلة ياسين عبر البريد",
      quickGithub: "GitHub (@enicays)",
      allRightsReserved: "جميع الحقوق محفوظة.",
      hostingerBadge: "مهيأ للاستضافة على Hostinger • بنية سريعة وآمنة 100%",
      navigation: "روابط سريعة",
      capabilities: "الخدمات والقدرات",
      getInTouch: "تواصل معي",
      hireMe: "وظفني",
      viewProjects: "استكشف أعمالي",
      inquire: "طلب استشارة",
      directContact: "وسائل التواصل المباشرة",
      downloadResume: "تحميل السيرة الذاتية",
    },
    home: {
      heroGreeting: "مرحباً، أنا",
      heroSubtitle: "مطور ويب متكامل (Full-Stack)",
      heroTagline: "أقوم بتصميم وتطوير مواقع وتطبيقات ويب سريعة، متجاوبة وموجهة لتحقيق النتائج من الصفر باستخدام React، Next.js، Node.js و Tailwind CSS.",
      exploreProjectsBtn: "استكشف أعمالي السابقة",
      hireMeBtn: "تواصل معي / طلب مشروع",
      techStackHeading: "التقنيات الأساسية",
      techStackSub: "أحدث الأدوات والتقنيات لبناء تطبيقات ومواقع موثوقة وعالية الأداء.",
      meetBadge: "نبذة عن المطور",
      meetHeading: "بناء تجارب رقمية استثنائية بكود منظم وأداء فائق.",
      meetBio1: "أنا ياسين سيلم، مطور ويب متكامل مقيم في بومرداس، الجزائر. بخبرة عملية تزيد عن سنتين إلى ثلاث سنوات، أجمع بين براعة تصميم واجهات المستخدم وهندسة الخوادم والأنظمة الخلفية المتينة.",
      meetBio2: "أبني مواقع تعريفية متميزة (Vitrine) وتطبيقات ويب مخصصة وسريعة التحميل توفر تجربة مستخدم سلسة وتضيف قيمة حقيقية لأعمالك.",
      meetStoryBtn: "عرض تفاصيل مسيرتي المهنية",
      servicesBadge: "ما يمكنني تقديمه لك",
      servicesHeading: "حلول ويب مصممة خصيصاً لنمو مشروعك",
      servicesSub: "من المواقع التعريفية البسيطة والاحترافية إلى المنصات الرقمية المتكاملة، كل مشروع يتم بناؤه وفق أعلى معايير السرعة والتجاوب والأمان.",
      servicesExploreAll: "استعراض كافة الخدمات والأسعار الـ 6",
      projectsBadge: "نماذج من أعمالي",
      projectsHeading: "أحدث المشاريع ودراسات الحالة",
      projectsSub: "لمحة عن بعض التطبيقات والمواقع المتجاوبة التي قمت بتطويرها مؤخراً.",
      projectsViewAll: "عرض كامل معرض الأعمال (تصفية حسب المجال)",
      projectsViewGithub: "مشاهدة الكود على GitHub",
      workflowBadge: "منهجية العمل",
      workflowHeading: "مسار عمل سلس ومدروس في 4 خطوات",
      workflowSub: "من الفكرة الأولية حتى الإطلاق النهائي على الاستضافة، هكذا ندير العمل معاً بوضوح وشفافية.",
      testimonialsBadge: "آراء العملاء",
      testimonialsHeading: "محل ثقة أصحاب المشاريع والشركات",
      testimonialsSub: "ما يقوله العملاء عن تجربة العمل المباشر معي.",
      ctaBadge: "ابدأ مشروعك الآن",
      ctaHeading: "هل لديك فكرة أو مشروع؟ دعنا نحولها إلى حقيقة معاً.",
      ctaSub: "سواء كنت تحتاج إلى موقع تعريفي احترافي، تطبيق ويب خاص، أو تجديد لموقعك الحالي، أنا هنا لمساعدتك على النجاح.",
      ctaEmailBtn: "راسلني مباشرة عبر البريد",
      ctaFormBtn: "تعبئة نموذج التواصل",
    },
    about: {
      badge: "مطور ويب مستقل ومهندس واجهات أمامية",
      heading: "مرحباً، أنا ياسين سيلم. أصمم مواقع وتطبيقات تمنح أعمالك مظهراً استثنائياً.",
      bioParagraph1: "أنا ياسين سيلم — مطور ويب متكامل شغوف مقيم في ولاية بومرداس، الجزائر. بخبرة تفوق سنتين إلى ثلاث سنوات من العمل الفعلي، أتخصص في إنشاء تطبيقات ومواقع ويب عالية الكفاءة وسريعة الاستجابة باستخدام React، Next.js، Node.js، Express و Tailwind CSS.",
      bioParagraph2: "أساعد رواد الأعمال، أصحاب الأنشطة التجارية والعملاء في تحويل أفكارهم إلى منتجات رقمية نقية، مستقرة وسهلة الاستخدام. أركز على استبدال القوالب البطيئة والمكدسة بأنظمة برمجية مخصصة ومبنية من الصفر تعمل بسرعة البرق.",
      quickStats: "أرقام وإحصائيات سريعة",
      philosophyBadge: "مبادئ العمل الأساسية",
      philosophyTitle: "فلسفتي في تطوير الويب",
      philosophySub: "المبادئ الهندسية التي ألتزم بها في كل مشروع أقوم بتنفيذه.",
      skillsBadge: "المهارات والتقنيات",
      skillsTitle: "التقنيات والأدوات المستخدمة",
      skillsSub: "المجموعة التقنية الحديثة التي أعتمد عليها لبناء منتجات رقمية قابلة للتوسع.",
      frontendTitle: "تطوير الواجهات الأمامية وتجربة المستخدم",
      backendTitle: "الأنظمة الخلفية وقواعد البيانات",
      toolsTitle: "النشر، الاستضافة وأدوات التطوير",
      timelineBadge: "المسيرة المهنية",
      timelineTitle: "رحلتي في عالم البرمجة",
      timelineSub: "المحطات الرئيسية التي صقلت خبرتي العملية كمطور برمجيات.",
      ctaTitle: "هل ترغب في بدء العمل على مشروعك القادم؟",
      ctaSub: "دعنا نناقش متطلباتك، جدول العمل الزمني وأهدافك التقنية.",
      ctaButton: "تواصل مع ياسين الآن",
    },
    services: {
      badge: "إمكانيات وحلول شاملة",
      heading: "هندسة رقمية فائقة السرعة والأداء",
      sub: "من التخطيط الأولي للمشروع حتى الإطلاق والتشغيل النهائي، أقدم منتجات رقمية مخصصة تضمن سرعة فائقة وجذب المزيد من العملاء المحتملين.",
      whatsIncluded: "ما تشمله الخدمة:",
      investment: "التكلفة التقديرية",
      inquireBtn: "طلب استفسار",
      customNeedsTitle: "هل تبحث عن حل برمجي مخصص أو تعاقد مستمر؟",
      customNeedsSub: "أقدم أيضاً خدمات ربط وتطوير واجهات برمجة التطبيقات (APIs)، استشارات تقنية، وعقود صيانة دورية حسب احتياجاتك.",
      customNeedsBtn: "مناقشة متطلبات خاصة",
      pricingBadge: "باقات واضحة ومدروسة",
      pricingTitle: "باقات الاستثمار والمخرجات",
      pricingSub: "أسعار محددة وشفافة دون أي رسوم أو تكاليف غير متوقعة.",
      faqBadge: "الأسئلة الشائعة",
      faqTitle: "إجابات على أكثر الأسئلة تكراراً",
      faqSub: "كل ما تحتاج معرفته حول طريقة العمل، مدة التسليم والاستضافة.",
    },
    projects: {
      badge: "معرض الأعمال ودراسات الحالة",
      heading: "أعمال تتحدث عن جودتها ودقتها",
      sub: "مجموعة مختارة من تطبيقات الويب الحديثة، والمواقع التعريفية السريعة والمتاجر الرقمية التي تم تسليمها بنجاح.",
      allFilter: "الكل",
      viewCode: "مشاهدة الكود على GitHub",
      ctaTitle: "هل تريد موقعاً أو تطبيقاً مخصصاً لعملك؟",
      ctaSub: "سأساعدك في تصميم، بناء ونشر مشروعك الرقمي من الصفر بأفضل المعايير.",
      ctaBtn: "ابدأ مشروعك مع ياسين",
    },
    contact: {
      badge: "تواصل مباشر مع المطور • رد سريع ومضمون",
      heading: "دعنا نتحدث حول مشروعك",
      sub: "هل لديك فكرة مشروع، تحتاج إلى موقع جديد، أو ترغب في تعاون تقني؟ أرسل لي رسالتك وسأوافيك بالتوصيات التقنية والتقدير الزمني والتكلفة.",
      directChannels: "وسائل التواصل المباشرة",
      primaryInquiries: "الاستفسارات الرئيسية",
      replies24h: "الرد خلال 24 ساعة كحد أقصى",
      reposLabel: "الكود المصدري على GitHub",
      reposSub: "تصفح المشاريع والمستودعات البرمجية",
      formTitle: "إرسال طلب مشروع أو استشارة",
      formSub: "املأ البيانات أدناه وسأقوم بمراجعة متطلباتك والرد عليك سريعاً.",
      nameLabel: "الاسم الكامل *",
      namePlaceholder: "مثال: كريم ب.",
      emailLabel: "البريد الإلكتروني *",
      emailPlaceholder: "مثال: karim@example.com",
      subjectLabel: "موضوع الرسالة / اسم المشروع *",
      subjectPlaceholder: "مثال: إنشاء موقع تعريفي احترافي لمشروعي",
      projectTypeLabel: "نوع المشروع",
      selectTypeOption: "اختر تصنيف المشروع...",
      budgetLabel: "الميزانية التقديرية",
      selectBudgetOption: "حدد الميزانية المقدرة...",
      messageLabel: "تفاصيل ومتطلبات المشروع *",
      messagePlaceholder: "اشرح باختصار فكرتك، عدد الصفحات المطلوبة، المدة الزمنية وأي مواقع مشابهة تنال إعجابك...",
      submitBtn: "إرسال طلب المشروع",
      submitting: "جاري الإرسال...",
      successMessage: "شكراً لك! تم إرسال رسالتك بنجاح. سأتواصل معك خلال أقل من 24 ساعة.",
      faqTitle: "الأسئلة الشائعة",
      faqSub: "إجابات سريعة لمساعدتك على بدء مشروعك.",
      projectTypes: [
        "موقع تعريفي للشركة أو النشاط (حتى 5 صفحات)",
        "تطبيق ويب متكامل (Full-Stack Web App)",
        "متجر إلكتروني رقمي",
        "تحسين سرعة الموقع ومحركات البحث (SEO)",
        "تجديد وتطوير موقع حالي",
        "صيانة دورية ودعم تقني مستمر",
        "استفسارات عامة أخرى",
      ],
      budgetOptions: [
        "300 $ - 600 $ (موقع تعريفي أولي)",
        "600 $ - 1,200 $ (تطبيق ويب مخصص)",
        "1,200 $ - 2,500 $+ (منصة رقمية شاملة)",
        "عقد شهري / أجر بالساعة",
        "مرن / يتم الاتفاق عليه لاحقاً",
      ],
    },
    stats: [
      { label: "مشاريع ويب منجزة", value: "25+", change: "تطوير شامل ومستقل" },
      { label: "نسبة رضا العملاء", value: "100%", change: "تسليم دقيق ومتميز" },
      { label: "سنوات الخبرة العملية", value: "2-3+", change: "تقنيات برمجية حديثة" },
      { label: "معدل فحص الأداء والسيو", value: "98+", change: "متوسط تقييم Lighthouse" },
    ],
    servicesList: [
      {
        id: "bespoke-web-development",
        title: "تطوير ويب متكامل (Full-Stack)",
        shortDesc: "مواقع وتطبيقات ويب سريعة جداً ونقية مبنية من الصفر باستخدام Next.js و Tailwind CSS.",
        description: "أكتب كوداً نظيفاً، قابلاً للتوسع وسهل الصيانة. لا أستخدم أدوات بناء بطيئة أو إضافات معقدة تعطل الأداء — فقط برمجة نقية مخصصة لاحتياجاتك بدقة.",
        deliverables: [
          "تطبيق متجاوب ودقيق 100% مع كافة الشاشات",
          "Next.js App Router مع أحدث إصدارات React",
          "سرعة تحميل فائقة في أجزاء من الثانية",
          "تصميم موجه للهواتف الذكية أولاً",
          "إعداد النشر النهائي والاستضافة على الخادم"
        ],
        startingPrice: "ابتداءً من 800 $",
        timeframe: "1 - 3 أسابيع",
      },
      {
        id: "vitrine-websites",
        title: "مواقع تعريفية للشركات (Vitrine)",
        shortDesc: "مواقع متعددة الصفحات ذات مظهر احترافي ومصممة لعرض خدماتك وجلب عملاء جدد.",
        description: "حوّل الزوار إلى عملاء حقيقيين. أصمم مواقع تعريفية راقية ومزودة بنماذج اتصال ذكية، خريطة تفاعلية وضبط كامل لمحركات البحث.",
        deliverables: [
          "حتى 5 صفحات مخصصة ومتجاوبة بالكامل",
          "نموذج اتصال مباشر يرسل إلى بريدك الإلكتروني",
          "تضمين تفاعلي لخريطة Google Maps",
          "تهيئة كاملة للبيانات الوصفية ومعاينة منصات التواصل",
          "إعداد ونشر الموقع المباشر على استضافة Hostinger"
        ],
        startingPrice: "ابتداءً من 500 $",
        timeframe: "1 - 2 أسابيع",
      },
      {
        id: "backend-api",
        title: "برمجة الأنظمة الخلفية وقواعد البيانات",
        shortDesc: "واجهات برمجية REST APIs سريعة وآمنة باستخدام Node.js و Express مع MongoDB أو PostgreSQL.",
        description: "تحتاج إلى قاعدة بيانات، نظام تسجيل دخول ومصادقة، أو نقاط ربط برمجية؟ أصمم هياكل خادم قابلة للنمو مع توثيق تقني دقيق.",
        deliverables: [
          "نقاط ربط RESTful باستخدام Node.js و Express",
          "قواعد بيانات متينة عبر MongoDB أو PostgreSQL",
          "نظام أمان وتشفير كلمات المرور وحماية الرموز",
          "استقبال النماذج وإرسال الإشعارات البريدية",
          "فحص وتجربة الواجهات البرمجية عبر Postman"
        ],
        startingPrice: "ابتداءً من 700 $",
        timeframe: "1 - 3 أسابيع",
      },
      {
        id: "ecommerce-storefronts",
        title: "متاجر إلكترونية رقمية",
        shortDesc: "كتالوج منتجات سريع وسلة مشتريات سلسة لزيادة عمليات الشراء دون تعقيد.",
        description: "أقوم ببناء متاجر إلكترونية خفيفة وسريعة توفر تصفحاً ممتازاً على الهواتف، وسلة تسوق مريحة، وعرضاً واضحاً للمنتجات.",
        deliverables: [
          "كتالوج منتجات مع بحث وفلاتر تفاعلية",
          "سلة مشتريات متوافقة بشكل رائع مع الهواتف",
          "ربط بوابات الدفع الإلكتروني المعتمدة",
          "رسائل تأكيد الطلب التلقائية عبر البريد",
          "صفحات تفاصيل منتج جذابة وسهلة الاستخدام"
        ],
        startingPrice: "ابتداءً من 1,200 $",
        timeframe: "2 - 4 أسابيع",
      },
      {
        id: "seo-speed-optimization",
        title: "تحسين سرعة الموقع ومحركات البحث (SEO)",
        shortDesc: "الحصول على أعلى نتائج فحص Lighthouse وتجهيز موقعك لتصدر نتائج بحث Google.",
        description: "الموقع لا يفيد إذا لم يعثر عليه عملاؤك أو إذا استغرق 5 ثوانٍ للتحميل. أعمل على ضبط البيانات الهيكلية وسرعة الاستجابة بأعلى المقاييس.",
        deliverables: [
          "استهداف نتيجة 95+ في مقياس Google PageSpeed",
          "ترميز البيانات المنظمة Schema JSON-LD",
          "إنشاء وتجهيز ملفات sitemap.xml و robots.txt",
          "معاينة بطاقات وصور المشاركة عبر الشبكات الاجتماعية",
          "هيكلة كود سيمانتيك HTML5 دقيقة"
        ],
        startingPrice: "ابتداءً من 400 $",
        timeframe: "3 - 7 أيام",
      },
      {
        id: "maintenance-support",
        title: "صيانة وتحديثات دورية للموقع",
        shortDesc: "دعم فني مستمر، تحديثات نصوص وصور، مراقبة الحماية وتواصل مباشر وسريع مع المطور.",
        description: "تواصل معي مباشرة متى احتجت إلى تحديث في موقعك أو إضافة ميزات جديدة، دون الحاجة للانتظار في قوائم الدعم الفني الطويلة.",
        deliverables: [
          "تواصل مباشر مع ياسين عبر البريد الإلكتروني",
          "تحديثات دورية للحزم والحماية البرمجية",
          "تعديل المحتوى، الصور والنصوص بطلب منك",
          "مراقبة استقرار الخادم وعمل نسخ احتياطية",
          "إدارة وتوجيه إعدادات الاستضافة والنطاق (DNS)"
        ],
        startingPrice: "ابتداءً من 150 $/شهرياً",
        timeframe: "شهري",
      },
    ],
    projectsList: [
      {
        id: "fintech-dashboard",
        title: "منصة لومينا لإدارة الأصول المالية",
        client: "عميل في التكنولوجيا المالية",
        category: "Full-Stack App",
        description: "لوحة تحكم تفاعلية متكاملة بنيت باستخدام Next.js، Node.js و PostgreSQL مع رسوم بيانية ومؤشرات فورية والوضع الليلي.",
        metrics: "+240% تفاعل المستخدمين",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
        year: "2024",
      },
      {
        id: "ecommerce-botanica",
        title: "متجر أتيليه بوتانيكا الرقمي",
        client: "علامة تجارية متخصصة",
        category: "E-Commerce",
        description: "متجر إلكتروني عصري يتميز بفلاتر تصفية سريعة وسلة تسوق جانبية سلسة وتجربة شراء مبنية بتقنيات React و Tailwind.",
        metrics: "إتمام الطلب في 0.4 ثانية",
        tags: ["React", "Next.js", "Tailwind CSS", "REST API"],
        year: "2024",
      },
      {
        id: "architecture-studio",
        title: "موقع استوديو بريزم للهندسة المعمارية",
        client: "استوديو Prism",
        category: "UI/UX Design",
        description: "معرض أعمال معماري ذو تصميم بصري هادئ وبسيط يعرض المشاريع بتنقلات أنيقة وعرض متجاوب فائق الجودة.",
        metrics: "100 في مقياس Lighthouse",
        tags: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive"],
        year: "2023",
      },
      {
        id: "developer-saas",
        title: "منصة بولسار لأتمتة سير العمل",
        client: "شركة برمجيات ناشئة",
        category: "Web Development",
        description: "صفحة هبوط تسويقية حديثة وبيئة تجريبية لأدوات المطورين طُوِّرت بهيكل مكونات منظم وسريع.",
        metrics: "+38% زيادة في الاستفسارات",
        tags: ["Next.js", "Tailwind CSS", "Node.js", "Express"],
        year: "2024",
      },
      {
        id: "culinary-showcase",
        title: "موقع مطعم كورا العصري",
        client: "قطاع الضيافة والمطاعم",
        category: "Web Development",
        description: "موقع تعريفي جذاب ومتعدد الصفحات يشتمل على نظام طلب حجز الطاولات، قوائم طعام تفاعلية وخريطة الموقع.",
        metrics: "+190% في طلبات الحجز",
        tags: ["React", "Tailwind CSS", "SEO Engine", "Mobile UX"],
        year: "2023",
      },
      {
        id: "kinetic-fitness",
        title: "منصة زينيث للتدريب واللياقة",
        client: "مركز تدريب رياضي",
        category: "Full-Stack App",
        description: "بوابة تفاعلية للتمارين الرياضية توفر جداول تدريب مخصصة، متابعة التطور وتجربة ممتازة على شاشات الهواتف.",
        metrics: "استجابة أولية أقل من ثانية",
        tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
        year: "2023",
      },
    ],
    experiencesList: [
      {
        year: "2023 - حتى الآن",
        role: "مطور ويب متكامل مستقل (Freelance)",
        company: "مشاريع مستقلة وتعاقدية",
        description: "تصميم وتطوير مواقع تعريفية مخصصة، تطبيقات ويب متجاوبة ومنصات رقمية متكاملة للعملاء باستخدام Next.js، React، Node.js و Tailwind CSS.",
      },
      {
        year: "2022 - 2023",
        role: "مطور واجهات أمامية وتطبيقات ويب",
        company: "مشاريع تعاقدية",
        description: "بناء واجهات مستخدم معيارية، ربط واجهات برمجة التطبيقات REST APIs الخارجية، تحسين سرعة العرض واعتماد منهجية التصميم للهواتف أولاً.",
      },
      {
        year: "2021 - 2022",
        role: "تعمق مكثف في تطوير الويب الشامل",
        company: "مشاريع ذاتية ومساهمات مفتوحة المصدر",
        description: "التركيز والتمكن العميق من بيئة عمل JavaScript/TypeScript، تصميم قواعد البيانات MongoDB و PostgreSQL وبرمجة الأنظمة الخلفية.",
      },
    ],
    philosophies: [
      {
        title: "السرعة والأداء الفائق أولاً",
        desc: "أؤمن بأن السرعة ميزة أساسية وليست خياراً ثانوياً. أقوم بتحسين الصور، والتخلص من المكتبات الثقيلة، واستهداف نتيجة 95+ في اختبارات Google PageSpeed.",
      },
      {
        title: "كود نظيف، منظم وقابل للتطوير",
        desc: "أكتب كوداً معيارياً باستخدام React و Next.js يسهل التعديل عليه وتوسيعه لاحقاً وموثقاً بوضوح دون أي أخطاء أو ديون برمجية متراكمة.",
      },
      {
        title: "تواصل مباشر وبدون وسطاء",
        desc: "عندما تعمل معي، فأنت تتواصل مباشرة مع المهندس الذي يكتب كود موقعك. لا توجد إدارة وسيطة، ولا سوء فهم، ولا تأخير في اتخاذ القرارات.",
      },
      {
        title: "ملكية كاملة وشفافية مطلقة",
        desc: "أنت تمتلك 100% من الكود المصدري، التصاميم والملفات الخاصة بك. أقدم أسعاراً وجداول زمنية واضحة ومحددة منذ اليوم الأول.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "الاستكشاف والتخطيط",
        description: "نناقش أهداف مشروعك، الفئة المستهدفة، الصفحات المطلوبة والميزات. أقدم خطة عمل واضحة مع تقدير دقيق للمدة الزمنية.",
      },
      {
        step: "02",
        title: "التصميم وهيكلة الواجهة",
        description: "أقوم بتنسيق المخطط وتجربة المستخدم والتسلسل البصري لضمان تصفح مريح وسهل على الهواتف وأجهزة الكمبيوتر.",
      },
      {
        step: "03",
        title: "التطوير البرمجي الشامل",
        description: "أقوم ببرمجة الموقع باستخدام Next.js، React، Node.js و Tailwind CSS، مع التركيز التام على السرعة، التجاوب ونقاء الكود.",
      },
      {
        step: "04",
        title: "الفحص والإطلاق النهائي",
        description: "اختبار توافق الموقع على مختلف الشاشات، ضبط إعدادات السيو والبيانات الوصفية، ثم النشر المباشر على استضافة Hostinger الخاصة بك.",
      },
    ],
    pricingPlans: [
      {
        name: "موقع تعريفي أولي (Starter)",
        badge: "تسليم سريع",
        price: "500 $",
        description: "مثالي للمهنيين المستقلين، الشركات الناشئة والمحلات المحلية التي تحتاج موقعاً تعريفياً أنيقاً وعصرياً.",
        features: [
          "حتى 5 صفحات مخصصة ومتجاوبة مع الهواتف",
          "بنية حديثة وسريعة متوافقة مع الهواتف الذكية",
          "نموذج اتصال مباشر يرسل للبريد مع تصفية الرسائل المزعجة",
          "خريطة Google Maps تفاعلية لتحديد الموقع",
          "تهيئة سيو أساسية مع وسوم البيانات الوصفية",
          "مستودع GitHub مع الكود المصدري النظيف",
          "دعم فني واستشارات لمدة 14 يوماً بعد الإطلاق",
        ],
        ctaText: "اختيار الموقع التعريفي",
        popular: false,
      },
      {
        name: "تطبيق ويب مخصص (Custom App)",
        badge: "الأكثر طلباً",
        price: "1,100 $",
        description: "مخصص للأنشطة التي تحتاج إلى ميزات تفاعلية، فلاتر بحث أو ربط مع قواعد البيانات.",
        features: [
          "تطبيق مخصص وسريع مبني بأحدث تقنيات Next.js",
          "معرض أعمال تفاعلي مع إمكانية التصفية والفلاتر",
          "ربط الواجهات الخلفية (Node.js / Express)",
          "ربط قاعدة بيانات (MongoDB أو PostgreSQL)",
          "معدل أداء استثنائي في Core Web Vitals (هدف 95+)",
          "تهيئة Schema JSON-LD وتحسين السيو المتقدم",
          "إعداد وربط إحصائيات Google Analytics",
          "دعم فني ومتابعة مباشرة لمدة 30 يوماً بعد الإطلاق",
        ],
        ctaText: "اختيار التطبيق المخصص",
        popular: true,
      },
      {
        name: "حل برمجي متكامل وشامل",
        badge: "شامل ومتكامل",
        price: "1,800 $+",
        description: "منتج رقمي متكامل يشمل أنظمة المصادقة، واجهات برمجية خاصة ومنطق عمل متقدم حسب الطلب.",
        features: [
          "عدد صفحات ومكونات برمجية مخصصة بدون قيود",
          "واجهات برمجية RESTful وهندسة قواعد بيانات مخصصة",
          "نظام تسجيل دخول ومصادقة مستخدمين آمن",
          "متجر إلكتروني أو لوحة تحكم وإدارة مخصصة",
          "تحسين فائق للسرعة وحماية متقدمة للبيانات",
          "تواصل وتحديثات أسبوعية مباشرة مع ياسين",
          "دعم فني ذو أولوية لمدة 60 يوماً",
        ],
        ctaText: "دعنا نناقش تفاصيل المشروع",
        popular: false,
      },
    ],
    faqs: [
      {
        q: "لماذا تختار العمل مع ياسين كمطور مستقل؟",
        a: "تتواصل مباشرة مع المهندس الذي يكتب كود موقعك دون أي وسطاء أو مدراء حسابات أو تدريب مبتدئين على حساب مشروعك. تحصل على جودة عالية، التزام بالوقت، وتواصل واضح ومريح.",
      },
      {
        q: "هل يمكنني تعديل النصوص أو إضافة مشاريع جديدة بسهولة لاحقاً؟",
        a: "نعم بالتأكيد! كل محتوى الموقع منظم في ملف بيانات مركزي وواضح. يمكنك تعديل النصوص أو استبدال الصور أو إضافة مشاريع جديدة في ثوانٍ دون لمس الكود البرمجي المعقد.",
      },
      {
        q: "هل يمكن تشغيل هذا الموقع على استضافة هوستينجر (Hostinger) المشتركة؟",
        a: "نعم بنسبة 100%. يتم تصدير الموقع كملفات HTML/CSS/JS ثابتة وسريعة بدون الحاجة لخوادم معقدة، مما يجعله يعمل بكفاءة تامة على أرخص خطط الاستضافة المشتركة من Hostinger دون تكاليف سحابية إضافية.",
      },
      {
        q: "كيف نتواصل ونتابع العمل طوال فترة المشروع؟",
        a: "نتواصل مباشرة عبر البريد الإلكتروني (yacine.silem.dev@gmail.com) مع تحديثات منتظمة وروابط معاينة حية أثناء تقدم العمل خطوة بخطوة.",
      },
    ],
    testimonials: [
      {
        id: "1",
        quote: "قام ياسين بتغيير حضورنا الرقمي بالكامل. الموقع أنيق، فائق السرعة، وكان تواصله معنا في غاية الوضوح والاحترافية.",
        author: "إيلينا روستوفا",
        role: "مديرة منتج",
        company: "نوفا ديجيتال",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "2",
        quote: "العمل مع ياسين كان سلساً ومريحاً للغاية. كود نظيف، تسليم في الوقت المحدد، ودون أي تعقيدات تقنية. موقعنا الجديد يحقق 99 في فحص Google.",
        author: "ماركوس فانس",
        role: "مؤسس شركة ناشئة",
        company: "أبكس تك",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
      {
        id: "3",
        quote: "ياسين مطور ماهر وموثوق. بنى موقعنا التعريفي بدقة متناهية وفق المواصفات وحرص على تشغيله بسلاسة على استضافتنا.",
        author: "صوفي تشين",
        role: "مديرة إبداعية",
        company: "أتيليه ستوديو",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
        rating: 5,
      },
    ],
  },
};
