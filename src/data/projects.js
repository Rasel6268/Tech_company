export const PROJECT_CATEGORIES = [
  "All",
  "Web Application",
  "Mobile Application",
  "Enterprise Software",
  "AI/ML Solutions",
];

export const CLIENT_PROJECTS = [
  {
    id: "raipur-club",
    title: "Raipur Club Ltd.",
    client: "Raipur Club Ltd.",
    category: "Web Application",
    delivered: true,
    description:
      "Modern community platform featuring membership management, event registration, online applications, payments, and organizational directory.",
    challenge:
      "Raipur Club needed a centralized digital hub to digitize member records, online applications, event registrations, and bilingual community information.",
    solution:
      "Built a full-stack Next.js and Node.js/Express platform backed by MongoDB Atlas with JWT/NextAuth authentication, member portal, and online payment flows.",
    techStack: ["Next.js", "React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    stackDetails: {
      frontend: ["Next.js", "React.js", "JavaScript", "Tailwind CSS", "Lucide React / React Icons"],
      backend: ["Node.js", "Express.js / Next.js API", "JWT / NextAuth.js"],
      database: ["MongoDB", "Mongoose", "MongoDB Atlas"],
    },
    thumbnail: "/images/projects/raipur-club/mission-vision.jpg",
    isScreenshot: true,
    gallery: [
      {
        src: "/images/projects/raipur-club/mission-vision.jpg",
        label: "Mission & Vision",
      },
      {
        src: "/images/projects/raipur-club/member-portal.jpg",
        label: "Member Portal & Login",
      },
      {
        src: "/images/projects/raipur-club/founding-members.jpg",
        label: "Founding Members Directory",
      },
    ],
    liveUrl: "https://www.raipurclub.com",
    features: [
      "Membership Management & Directory",
      "Online Applications & Payments",
      "Event Registration & Community Hub",
      "JWT / NextAuth Member Authentication",
    ],
  },
  {
    id: "telehealth-ai",
    title: "Telehealth AI Diagnostic Platform",
    client: "MediCare Global",
    category: "AI/ML Solutions",
    delivered: false,
    description:
      "HIPAA-compliant telemedicine suite combining secure video consultations with an intelligent patient triage assistant and EHR interoperability.",
    challenge:
      "Clinical intake teams were overwhelmed by manual pre-screening workflows across fragmented hospital record systems.",
    solution:
      "Engineered a compliant React and Python triage platform integrated with HL7/FHIR standards on hardened AWS infrastructure.",
    techStack: ["React", "Python", "TensorFlow", "AWS Cloud"],
    thumbnail:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Interactive Video Telemedicine",
      "AI Patient Symptom Triage",
      "EHR Integration (HL7 / FHIR)",
      "HIPAA & GDPR Compliant",
    ],
  },
  {
    id: "omnichannel-commerce",
    title: "Omnichannel E-Commerce Engine",
    client: "Aura Luxury Retail",
    category: "Web Application",
    delivered: false,
    description:
      "High-volume headless commerce storefront processing global multi-currency transactions with personalized product merchandising.",
    challenge:
      "Monolithic storefront architecture slowed international launches and caused checkout abandonment on mobile devices.",
    solution:
      "Delivered a headless Next.js storefront backed by GraphQL, Redis edge caching, and a streamlined Stripe multi-currency checkout.",
    techStack: ["Next.js", "GraphQL", "Stripe", "Redis"],
    thumbnail:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Dynamic Product Merchandising",
      "Sub-second Checkout Funnel",
      "Multi-Currency & Tax Engine",
      "Headless CMS Architecture",
    ],
  },
  {
    id: "logistics-companion",
    title: "Cross-Platform Logistics Companion",
    client: "SwiftTrack Logistics",
    category: "Mobile Application",
    delivered: false,
    description:
      "Real-time fleet dispatch and driver companion app with predictive route planning, proof-of-delivery capture, and offline synchronization.",
    challenge:
      "Field drivers frequently lost connectivity in rural corridors, causing lost delivery logs and dispatch blind spots.",
    solution:
      "Built an offline-first React Native mobile application with background queue synchronization and live telematics mapping.",
    techStack: ["React Native", "Firebase", "Google Maps", "Docker"],
    thumbnail:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Real-time Telematics Tracking",
      "Driver Delivery Proof Capture",
      "Offline Database Sync",
      "Push Alerts & Incident Logs",
    ],
  },
  {
    id: "enterprise-cloud-core",
    title: "Enterprise Cloud Microservices Core",
    client: "Nexus Enterprise SaaS",
    category: "Enterprise Software",
    delivered: false,
    description:
      "Containerized cloud platform migration enabling multi-region failover, automated observability, and SOC2-ready operational controls.",
    challenge:
      "A tightly coupled legacy monolith created deployment bottlenecks and risky maintenance windows for enterprise customers.",
    solution:
      "Decomposed core billing and reporting domains into Go microservices orchestrated on Kubernetes with zero-downtime release pipelines.",
    techStack: ["Kubernetes", "Go", "PostgreSQL", "Azure"],
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Zero-Downtime Migration",
      "Automated Failover System",
      "SOC2 Compliance Controls",
      "Prometheus & Grafana Monitoring",
    ],
  },
];
