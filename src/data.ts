export interface Project {
  id: string;
  title: string;
  client: string;
  category: "Web Development" | "E-Commerce" | "UI/UX Design" | "Full-Stack App";
  description: string;
  image: string;
  tags: string[];
  metrics: string;
  demoUrl: string;
  year: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  iconName: string;
  deliverables: string[];
  startingPrice: string;
  timeframe: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
}

export const siteData = {
  // Real Developer Identity
  name: "Yacine Silem",
  title: "Full-Stack Web Developer",
  tagline: "I build fast, responsive websites and modern web applications from scratch.",
  description: "I build fast, responsive websites and modern web applications from scratch.",
  bio: "Hi, I'm Yacine Silem — a passionate full-stack web developer based in Boumerdes, Algeria. With 2-3+ years of hands-on experience, I specialize in crafting performant, responsive web applications using React, Next.js, Node.js, Express, and Tailwind CSS. I help founders, businesses, and clients turn ideas into clean, reliable, and user-centric digital products.",
  availability: "Available for freelance projects & contracts",
  email: "yacine.silem.dev@gmail.com",
  phone: "", // Email-only as requested
  whatsapp: "", // Email-only as requested
  address: "Boumerdes, Algeria",
  workingHours: "Sunday - Thursday: 9:00 AM - 6:00 PM (GMT+1)",
  avatar: "/yacine.jpg",
  resumeUrl: "#",
  
  socials: {
    github: "https://github.com/enicays",
    linkedin: "https://github.com/enicays",
    twitter: "https://github.com/enicays",
    instagram: "https://instagram.com",
    dribbble: "https://github.com/enicays",
  },

  stats: [
    { label: "Delivered Web Projects", value: "25+", change: "Solo full-stack" },
    { label: "Client Satisfaction", value: "100%", change: "Dedicated delivery" },
    { label: "Years Experience", value: "2-3+", change: "Modern web stack" },
    { label: "Performance & SEO Score", value: "98+", change: "Lighthouse average" },
  ],

  clients: [
    { name: "Apex Digital", logo: "APEX" },
    { name: "Nova Media", logo: "NOVA" },
    { name: "Vertex Tech", logo: "VERTEX" },
    { name: "Lumina Labs", logo: "LUMINA" },
    { name: "Kinetix Studio", logo: "KINETIX" },
    { name: "Aetheria", logo: "AETHERIA" },
  ],

  skills: {
    frontend: [
      "React.js",
      "Next.js (App Router)",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5 / Semantic Markup",
      "Responsive Web Design"
    ],
    backend: [
      "Node.js",
      "Express.js",
      "RESTful API Architecture",
      "MongoDB / Mongoose",
      "PostgreSQL",
      "Authentication & JWT",
      "Database Modeling"
    ],
    tools: [
      "Git & GitHub (@enicays)",
      "VS Code",
      "Postman",
      "Hostinger / cPanel",
      "Vercel Deployment",
      "npm / package ecosystems",
      "Performance & SEO Audits"
    ],
  },

  experiences: [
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

  services: [
    {
      id: "bespoke-web-development",
      title: "Full-Stack Web Development",
      shortDesc: "Clean, ultra-fast websites and web applications built from scratch with Next.js and Tailwind CSS.",
      description: "I write clean, modular, and maintainable code. No slow page-builders, no bloated plugins — just custom-crafted code tailored to your exact business needs.",
      iconName: "Code2",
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
      iconName: "Palette",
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
      iconName: "Sparkles",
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
      iconName: "ShoppingBag",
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
      iconName: "TrendingUp",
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
      iconName: "ShieldCheck",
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

  projects: [
    {
      id: "fintech-dashboard",
      title: "Lumina Asset Management Platform",
      client: "Fintech Client",
      category: "Full-Stack App",
      description: "Full-stack dashboard built with Next.js, Node.js, and PostgreSQL featuring real-time financial telemetry, responsive charts, and dark mode.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
      metrics: "+240% Engagement",
      demoUrl: "https://github.com/enicays",
      year: "2024",
    },
    {
      id: "ecommerce-botanica",
      title: "Atelier Botanica Storefront",
      client: "Boutique Brand",
      category: "E-Commerce",
      description: "Modern digital shop featuring animated catalog filters, responsive cart drawer, and optimized checkout flow built in React and Tailwind.",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
      tags: ["React", "Next.js", "Tailwind CSS", "REST API"],
      metrics: "0.4s Fast Checkout",
      demoUrl: "https://github.com/enicays",
      year: "2024",
    },
    {
      id: "architecture-studio",
      title: "Prism Architecture Vitrine",
      client: "Prism Studio",
      category: "UI/UX Design",
      description: "Minimalist visual portfolio showcasing architectural case studies with smooth image transitions and clean responsive layouts.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      tags: ["Next.js", "Tailwind CSS", "TypeScript", "Responsive"],
      metrics: "100 Lighthouse Speed",
      demoUrl: "https://github.com/enicays",
      year: "2023",
    },
    {
      id: "developer-saas",
      title: "Pulsar Workflow Automation",
      client: "Tech Startup",
      category: "Web Development",
      description: "Modern product landing page and interactive sandbox for developer automation tools engineered with clean component hierarchy.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      tags: ["Next.js", "Tailwind CSS", "Node.js", "Express"],
      metrics: "38% Inquiries Boost",
      demoUrl: "https://github.com/enicays",
      year: "2024",
    },
    {
      id: "culinary-showcase",
      title: "Kura Modern Culinary Showcase",
      client: "Hospitality Client",
      category: "Web Development",
      description: "Atmospheric multi-page restaurant vitrine featuring reservation inquiry form, interactive menus, and Google Maps location.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
      tags: ["React", "Tailwind CSS", "SEO Engine", "Mobile UX"],
      metrics: "+190% Bookings",
      demoUrl: "https://github.com/enicays",
      year: "2023",
    },
    {
      id: "kinetic-fitness",
      title: "Zenith Training Hub",
      client: "Fitness Brand",
      category: "Full-Stack App",
      description: "Interactive training portal with customized workout routines, progress tracking, and clean mobile responsiveness.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
      tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
      metrics: "Sub-second TTFB",
      demoUrl: "https://github.com/enicays",
      year: "2023",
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
};
