export const projects = [
  {
    id: "nebula-dex",
    title: "Nebula DEX",
    category: "Web3",
    tagline: "A permissionless decentralized exchange on Arbitrum",
    description:
      "Built a full-stack DEX with concentrated liquidity pools, flash-loan arbitrage protection, and a 250ms order book. Handled $4.2M in TVV within the first 60 days.",
    tech: ["Next.js", "Solidity", "Ethers.js", "The Graph", "Tailwind"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    emoji: "🌌",
  },
  {
    id: "finch-crm",
    title: "Finch CRM",
    category: "Web App",
    tagline: "AI-powered CRM for freelance agencies",
    description:
      "SaaS platform with GPT-4 lead qualification, automated follow-ups, and revenue forecasting. 12k+ active users and a 38% reduction in response time for clients.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "OpenAI", "Stripe"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    emoji: "🦜",
  },
  {
    id: "kairo-nft",
    title: "Kairo Marketplace",
    category: "Web3",
    tagline: "Creator-first NFT marketplace with royalties",
    description:
      "Designed the smart contract architecture for a gas-optimized marketplace with on-chain royalties, lazy minting, and creator-governed fee structures.",
    tech: ["Solidity", "Foundry", "React", "IPFS", "Wagmi"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-fuchsia-600 via-pink-600 to-rose-600",
    emoji: "🪙",
  },
  {
    id: "voxel-ai",
    title: "Voxel AI Assistant",
    category: "AI",
    tagline: "Voice-first assistant for remote teams",
    description:
      "Real-time voice assistant powered by Whisper + GPT-4. Summarizes meetings, auto-files action items into Linear, and speaks back in 22 languages.",
    tech: ["LangChain", "FastAPI", "Whisper", "React", "WebRTC"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-amber-500 via-orange-500 to-red-500",
    emoji: "🤖",
  },
  {
    id: "harbor-ecom",
    title: "Harbor Commerce",
    category: "Website",
    tagline: "Headless commerce for a DTC apparel brand",
    description:
      "Rebuilt a Shopify store as a headless Next.js + Shopify Hydrogen storefront. Cut TTI by 62%, lifted conversion by 19%, and shipped a custom product configurator.",
    tech: ["Next.js", "Shopify", "Tailwind", "Sanity", "Vercel"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-sky-500 via-blue-500 to-indigo-600",
    emoji: "🛍️",
  },
  {
    id: "pulse-dash",
    title: "Pulse Analytics",
    category: "Web App",
    tagline: "Real-time analytics dashboard for SaaS teams",
    description:
      "Streaming dashboard processing 1.2M events/sec with ClickHouse + WebSockets. Cohort analysis, funnel builder, and SQL explorer in a single pane of glass.",
    tech: ["React", "TypeScript", "ClickHouse", "WebSocket", "D3"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-violet-600 via-purple-600 to-indigo-700",
    emoji: "📊",
  },
  {
    id: "mint-flow",
    title: "MintFlow Studio",
    category: "Web3",
    tagline: "No-code smart contract deployer",
    description:
      "Drag-and-drop builder for Solidity contracts. Deployed 800+ contracts across Ethereum, Polygon, and Base with a 99.98% deployment success rate.",
    tech: ["Solidity", "Next.js", "Thirdweb", "MongoDB", "Tailwind"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-lime-500 via-green-500 to-emerald-600",
    emoji: "⛓️",
  },
  {
    id: "orion-landing",
    title: "Orion Landing Page",
    category: "Website",
    tagline: "Awwwards-style launch page for a fintech startup",
    description:
      "A motion-rich marketing site with WebGL hero, custom cursor, and scroll-linked animations. Lighthouse score: 100/100 across all categories.",
    tech: ["Next.js", "GSAP", "Three.js", "Framer Motion"],
    live: "https://example.com",
    github: "https://github.com",
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
    emoji: "🚀",
  },
];

export const categories = ["All", "Website", "Web App", "Web3", "AI"];

export const testimonials = [
  {
    name: "Maya Okafor",
    role: "CTO",
    company: "Ledgr Finance",
    site: "https://example.com",
    avatar: "MO",
    text: "Adejax delivered our DEX front-end in 6 weeks with cleaner architecture than our previous team could in 6 months. His Solidity skills are elite — our audit came back spotless.",
  },
  {
    name: "Daniel Reyes",
    role: "Founder",
    company: "Finch AI",
    site: "https://example.com",
    avatar: "DR",
    text: "Working with Adejax felt like hiring a co-founder. He pushed back on bad ideas, shipped the MVP in 4 weeks, and helped us close our seed round on the back of the product.",
  },
  {
    name: "Linh Nguyen",
    role: "Head of Product",
    company: "Kairo Studios",
    site: "https://example.com",
    avatar: "LN",
    text: "We'd bounced between three agencies. Adejax rebuilt our NFT marketplace in half the time and cut our gas costs by 71%. The best technical hire we've made.",
  },
  {
    name: "Samuel Adebayo",
    role: "CEO",
    company: "Harbor Apparel",
    site: "https://example.com",
    avatar: "SA",
    text: "Conversion up 19%, page speed doubled, and our designers finally got a developer who cared about motion. I'd hire Adejax again in a heartbeat.",
  },
  {
    name: "Priya Shah",
    role: "Engineering Lead",
    company: "Pulse SaaS",
    site: "https://example.com",
    avatar: "PS",
    text: "He rebuilt our analytics pipeline and cut latency by 8x. Adejax doesn't just write code — he writes code that scales, ships fast, and doesn't break at 2 AM.",
  },
  {
    name: "Jonas Weber",
    role: "Founder",
    company: "MintFlow",
    site: "https://example.com",
    avatar: "JW",
    text: "Adejax shipped our entire no-code smart contract platform solo. The UX is buttery, the contracts are secure, and our users love it. Unreal value for the price.",
  },
];

export const services = [
  {
    title: "Website Development",
    icon: "🌐",
    items: ["Business websites", "Landing pages", "E-commerce", "Marketing sites"],
    description: "Conversion-focused websites with stunning motion, 100 Lighthouse scores, and CMS you can actually edit.",
  },
  {
    title: "Web Applications",
    icon: "⚡",
    items: ["Dashboards", "SaaS platforms", "Custom tools", "Admin panels"],
    description: "Full-stack apps built with React, Next.js, and scalable backends. From MVP to production in weeks.",
  },
  {
    title: "AI Solutions",
    icon: "🤖",
    items: ["AI chatbots", "AI assistants", "Automation", "RAG systems"],
    description: "Production-ready AI integrations with OpenAI, LangChain, and custom fine-tuned models that ship value.",
  },
  {
    title: "Blockchain Development",
    icon: "⛓️",
    items: ["Smart contracts", "DApps", "Web3 integrations", "Audits"],
    description: "Secure, gas-optimized Solidity contracts and polished dApp frontends across EVM chains.",
  },
];

export const skills = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Three.js"],
  Backend: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "GraphQL"],
  Web3: ["Solidity", "Foundry", "Ethers.js", "Wagmi", "Hardhat", "IPFS"],
  AI: ["OpenAI", "LangChain", "Whisper", "RAG", "Python", "FastAPI"],
  Tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "Linear"],
};

export const stats = [
  { value: 80, suffix: "+", label: "Projects Delivered" },
  { value: 45, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 99, suffix: "%", label: "On-Time Delivery" },
];

export const blogPosts = [
  {
    title: "Why Most Smart Contracts Fail — and How to Write Ones That Don't",
    excerpt: "The 7 security patterns I wish every Solidity developer learned on day one, after auditing 40+ contracts.",
    date: "Mar 14, 2026",
    readTime: "8 min",
    tag: "Web3",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Building a Production RAG System: Lessons from 12 Months in the Trenches",
    excerpt: "Chunking, embeddings, and reranking — the stuff nobody warns you about until your demo embarrasses you in front of investors.",
    date: "Feb 28, 2026",
    readTime: "12 min",
    tag: "AI",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    title: "The Freelancer's Stack: How I Ship 3x Faster Than a Team",
    excerpt: "My exact tooling, project template, and automation playbook for delivering SaaS products solo at agency speed.",
    date: "Feb 03, 2026",
    readTime: "6 min",
    tag: "Workflow",
    gradient: "from-emerald-500 to-teal-600",
  },
];
