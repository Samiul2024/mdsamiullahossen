export const projects = [
  {
    id: 1,

    name: "SamNex",

    category: "Web Agency Management Platform",

    description:
      "A full-stack platform that runs a web agency end to end: a public site with products and licensing, lead and client management, quotations, invoices with manual payment tracking, a referral and commission program, 20-minute session booking, team onboarding, and an admin dashboard with role-based access and reports.",

    liveLink: "https://samnex.vercel.app/",

    techStack: [
      "React",
      "Vite",
      "TailwindCSS",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "JWT Authentication",
      "Zod Validation",
      "Socket.io",
      "Cloudinary",
      "Nodemailer",
      "PDFKit",
      "Vercel",
      "Render",
    ],

    features: [
      "Public agency website with product catalog",
      "Software products with packages and license keys",
      "Lead, client and quotation management",
      "Invoices with manual (cash) payment tracking",
      "Stackable promo codes with server-side validation",
      "Referral program with automatic commissions",
      "20-minute session booking with admin scheduling",
      "Team onboarding checklist and invitation letters (PDF and email)",
      "Public team and careers pages with testimonials",
      "Role-based access control (5 roles, permission-based)",
      "Admin dashboard with reports and CSV export",
      "Real-time admin chat",
      "Mobile-friendly responsive dashboard",
    ],
  },

  {
    id: 4,

    name: "SamShift",

    category: "Parcel Delivery & Logistics System",

    description:
      "A production-ready full-stack parcel delivery and logistics management system with rider workflow, admin analytics, real-time tracking, Stripe payments, and withdrawal system.",

    liveLink: "https://sam-shift-client.vercel.app/",

    github: {
      client: "https://github.com/Samiul2024/samShift-client.git",
      server: "https://github.com/Samiul2024/samShift-server.git",
    },

    techStack: [
      "React",
      "Vite",
      "TailwindCSS",
      "DaisyUI",
      "React Router",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase Auth",
      "Firebase Admin SDK",
      "JWT Security",
      "Stripe API",
      "Vercel",
      "SEO Optimization",
    ],

    features: [
      "Full parcel lifecycle system",
      "Secure Firebase JWT authentication",
      "Stripe payment integration",
      "Dynamic rider assignment",
      "Real-time parcel tracking",
      "Rider earnings system",
      "Withdrawal request system",
      "Admin analytics dashboard",
      "Top riders leaderboard",
      "Failed parcel management",
      "Protected backend APIs",
      "SEO-ready frontend",
      "Fully deployed using Vercel",
    ],
  },

  {
    id: 3,

    name: "Bongsho",

    category: "Interactive Family Tree Platform",

    description:
      "A modern genealogy and ancestry platform for visualizing family lineage using interactive family tree systems.",

    liveLink: "https://bongsho.vercel.app/",

    techStack: [
      "React",
      "React Flow",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT Authentication",
      "TailwindCSS",
      "Dagre Graph Layout",
      "Vercel",
      "Railway",
      "SEO Optimization",
    ],

    features: [
      "Interactive family tree rendering",
      "Relationship graph generation",
      "JWT protected admin dashboard",
      "Role-based access control",
      "Zoomable family graph",
      "Dynamic DAG node positioning",
      "SEO optimized architecture",
    ],
  },

  {
    id: 2,

    name: "BLCZAA",

    category: "Alumni Association Platform",

    aiAssisted: true,

    description:
      "A production alumni platform for the Zoology Department Alumni Association of Govt. Brajalal College, Khulna: member registration with admin approval, searchable directory with privacy controls, events and a reunion registration system with bKash/Nagad transaction verification and QR-secured ID cards, posts and moments, and a bulk member import from Excel or Google Sheets. Built with AI assistance (Claude) and designed to be white-labelled for other departments and universities.",

    liveLink: "https://zoology-alumni-association.vercel.app/",

    techStack: [
      "React 18",
      "Vite",
      "TailwindCSS",
      "TanStack Query",
      "React Hook Form",
      "Zod Validation",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "Firebase Authentication",
      "Firebase Admin SDK",
      "Cloudinary",
      "Nodemailer",
      "Helmet & CORS",
      "Rate Limiting",
      "Vercel",
      "Render",
      "SEO Optimization",
    ],

    features: [
      "Member registration with admin approval and correction workflow",
      "Role-based access (member, admin, super admin) read from the database",
      "Searchable alumni directory with batch, district and blood group filters",
      "Member privacy controls and unique alumni IDs (AID)",
      "Events with RSVP and reunion registration",
      "bKash and Nagad payment with transaction ID verification",
      "Bulk verification and payment statement matching for admins",
      "QR-secured reunion ID cards drawn in the browser (nothing stored)",
      "Gate check-in and CSV export",
      "Member import from Excel (.xlsx) or Google Sheets with auto-matching on sign-up",
      "Posts, moments, spotlight and committee pages",
      "In-app help centre for members, admins and super admins",
      "Audit log and free-tier usage limits",
      "Free-tier reliability: health checks, retries and wake-up banner",
      "AI-assisted development (Claude)",
    ],
  },

  {
    id: 6,

    name: "AamBari",

    category: "Mango Business Platform",

    description:
      "A modern SEO-optimized mango business platform for selling fresh chemical-free mangoes directly from Satkhira gardens across Bangladesh.",

    liveLink: "https://aam-bari.vercel.app/",

    techStack: [
      "React",
      "Vite",
      "TailwindCSS",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Vercel",
      "Framer Motion",
      "SEO Optimization",
    ],

    features: [
      "Responsive business landing page",
      "SEO-ready architecture",
      "Facebook Reel embed gallery",
      "Fullscreen image preview",
      "WhatsApp ordering integration",
      "Messenger chat integration",
      "Mobile-first design",
      "Smooth animations",
    ],
  },

  {
    id: 7,

    name: "Sam Cafe",

    category: "SEO Optimized Cafe Website",

    description:
      "A modern SEO-focused cafe and restaurant website built for Sam Cafe in Khulna, Bangladesh.",

    liveLink: "https://sam-cafe.vercel.app/",

    techStack: [
      "React",
      "Vite",
      "Tailwind CSS v4",
      "Node.js",
      "Express.js",
      "MongoDB",
      "React Helmet Async",
      "Vercel",
      "SEO Optimization",
    ],

    features: [
      "Responsive cafe UI",
      "Scalable multi-theme architecture",
      "SEO optimized pages",
      "Google Search Console ready",
      "robots.txt & sitemap support",
      "Local SEO optimization",
      "Future-ready admin dashboard",
    ],
  },

  {
    id: 8,

    name: "Mithu Vaier Shahi Chatpati & Fuska",

    category: "Local Food Business Platform",

    description:
      "A premium SEO-optimized local food business website for showcasing Shahi Chatpati and Fuska with Facebook reel embeds, WhatsApp ordering, local SEO, and conversion-focused UI.",

    liveLink:
      "https://mithu-vaiyer-shahi-chatpati-and-fus.vercel.app/",

    techStack: [
      "React",
      "Vite",
      "TailwindCSS",
      "Framer Motion",
      "React Helmet Async",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT Authentication",
      "Cloudinary",
      "Vercel",
      "Railway",
      "SEO Optimization",
    ],

    features: [
      "Premium mobile-first food landing page",
      "WhatsApp ordering integration",
      "Direct phone call integration",
      "Facebook page integration",
      "Facebook Reel style embeds",
      "Local SEO optimization for Boyra Khulna",
      "Google indexing ready setup",
      "robots.txt & sitemap.xml support",
      "Reusable scalable frontend architecture",
      "Animated modern UI",
      "Delivery information system",
      "Customer review section with ratings",
      "Production-ready MERN architecture",
    ],
  },

  {
    id: 9,

    name: "CareerCode",

    category: "Full Stack MERN Platform",

    description:
      "A full-stack career guidance and practice platform with secure authentication, social login, and protected backend APIs built using the MERN stack.",

    liveLink: "https://career-code-dd759.web.app/",

    github: {
      client:
        "https://github.com/Samiul2024/CareerCodeClient-practice-",
      server:
        "https://github.com/Samiul2024/CareerCodeServer-practice-",
    },

    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Firebase Authentication",
      "Firebase Hosting",
      "Vercel",
    ],

    features: [
      "User Registration & Login system",
      "Secure JWT-based authentication",
      "Google Social Login integration",
      "Logout functionality with token handling",
      "Protected API routes",
      "Full MERN architecture",
      "RESTful backend API with MongoDB",
      "Frontend deployed on Firebase Hosting",
      "Backend deployed on Vercel",
    ],
  },

  {
    id: 10,

    name: "Coffee Store App",

    category: "Full Stack CRUD App",

    description:
      "Full CRUD app for managing coffee products with separate admin dashboard and product management system.",

    liveLink: "https://coffee-store-app-59ed4.web.app/",

    github: {
      client:
        "https://github.com/Samiul2024/coffee-store-client.git",
      server:
        "https://github.com/Samiul2024/coffee-store-server.git",
    },

    techStack: ["React", "Firebase", "TailwindCSS"],

    features: [
      "Full CRUD operations",
      "Admin dashboard",
      "Add/Edit/Delete products",
    ],
  },

  {
    id: 11,

    name: "Study Tracker App",

    category: "Study Planner",

    description:
      "A spaced-repetition-based study planner designed to improve memory retention with auto-scheduled review cycles.",

    liveLink:
      "https://study-tracker-by-samiul.netlify.app/",

    github:
      "https://github.com/Samiul2024/my-personal-study-tracker-app",

    techStack: ["React", "Firebase", "Netlify"],

    features: [
      "Spaced repetition algorithm",
      "Auto review scheduling",
      "Responsive mobile + web design",
    ],
  },

  {
    id: 12,

    name: "Awake Me",

    category: "Alarm PWA",

    description:
      "A progressive web application alarm clock with audio preview and daily repeat functionality.",

    liveLink: "https://awake-me.netlify.app/",

    github: "https://github.com/Samiul2024/awake-me",

    techStack: ["React", "PWA", "HTML5 Audio API"],

    features: [
      "Audio preview system",
      "Silence button",
      "Daily repeat functionality",
    ],
  },

  {
    id: 13,

    name: "Bills Payment & Management",

    category: "Finance Management Platform",

    description:
      "A secure platform for users to add, track, and manage bill payments using Firebase Authentication.",

    liveLink:
      "https://bill-payment-app-by-samiul.netlify.app/",

    github:
      "https://github.com/Samiul2024/bills-management",

    techStack: [
      "React",
      "Firebase Auth",
      "React Router",
      "Framer Motion",
    ],

    features: [
      "Google Authentication",
      "Protected routes",
      "Animated UI",
      "Bill payment tracking",
    ],
  },

  {
    id: 14,

    name: "The Dragon News Portal",

    category: "News Platform",

    description:
      "A dynamic category-based news portal with modular React components and nested routing.",

    liveLink:
      "https://the-dragon-news-ddc3f.web.app",

    github:
      "https://github.com/Samiul2024/dragon-news-portal",

    techStack: [
      "React",
      "React Router",
      "TailwindCSS",
      "Firebase",
    ],

    features: [
      "Category based filtering",
      "Nested routing",
      "Responsive layout",
    ],
  },

  {
    id: 15,

    name: "Lawyer Booking App",

    category: "Appointment Booking Platform",

    description:
      "An appointment booking platform connecting clients with lawyers including booking management and admin controls.",

    liveLink:
      "https://lawyer-booking-website.netlify.app/",

    github:
      "https://github.com/Samiul2024/lawyer-booking-app",

    techStack: [
      "React",
      "Firebase",
      "Redux",
      "Material-UI",
    ],

    features: [
      "User authentication",
      "Appointment booking",
      "Admin dashboard",
      "Responsive UI",
    ],
  },
]