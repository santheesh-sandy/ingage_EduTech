// InGage EduTech - Master Search Index & Query Engine
// Aggregates real data across Courses, Careers, Projects, Internships, Hackathons, Webinars, and CoE

export const SEARCH_CATEGORIES = {
  COURSES: "Courses",
  CAREERS: "Careers",
  PROJECTS: "Projects",
  INTERNSHIPS: "Internships",
  HACKATHONS: "Hackathons",
  WEBINARS: "Webinars",
  COE: "Centre of Excellence",
};

export const MASTER_SEARCH_INDEX = [
  // 1. Google & InGage Certified Courses
  {
    id: "course-gce",
    title: "Google Cloud Engineering (GCE)",
    category: SEARCH_CATEGORIES.COURSES,
    categoryKey: "COURSES",
    badge: "Cloud",
    path: "/courses/google-cloud-engineering",
    keywords: ["google cloud engineering", "gce", "gcp", "cloud engineer", "cloud architecture", "compute engine", "vpc", "iam", "cloud"],
    desc: "Hands-on GCP infrastructure, networking, Compute Engine, and cloud systems engineering.",
  },
  {
    id: "course-gccf",
    title: "Google Cloud Computing Foundation (GCCF)",
    category: SEARCH_CATEGORIES.COURSES,
    categoryKey: "COURSES",
    badge: "Cloud Foundation",
    path: "/courses/google-cloud-computing-foundation",
    keywords: ["google cloud computing foundation", "gccf", "cloud fundamentals", "google cloud", "virtualization", "storage", "networking"],
    desc: "Core cloud computing concepts, virtualization, Google Cloud services, and infrastructure basics.",
  },
  {
    id: "course-gen-ai",
    title: "Generative AI (GEN AI)",
    category: SEARCH_CATEGORIES.COURSES,
    categoryKey: "COURSES",
    badge: "Generative AI",
    path: "/courses/generative-ai",
    keywords: ["generative ai", "gen ai", "vertex ai", "llm", "prompt engineering", "gemini", "ai models", "neural networks", "transformer"],
    desc: "Vertex AI workflows, LLMs, prompt engineering, fine-tuning, and enterprise Gen AI applications.",
  },
  {
    id: "course-cyber-security",
    title: "Google Cyber Security",
    category: SEARCH_CATEGORIES.COURSES,
    categoryKey: "COURSES",
    badge: "Cybersecurity",
    path: "/courses/google-cyber-security",
    keywords: ["google cyber security", "cyber security", "soc", "siem", "network defense", "threat intelligence", "ethical hacking", "infosec"],
    desc: "Enterprise network defense, SIEM, threat monitoring, vulnerability analysis, and incident response.",
  },
  {
    id: "course-data-analytics",
    title: "Google Data Analytics",
    category: SEARCH_CATEGORIES.COURSES,
    categoryKey: "COURSES",
    badge: "Data & Analytics",
    path: "/courses/google-data-analytics",
    keywords: ["google data analytics", "data analytics", "bigquery", "sql", "data analysis", "looker", "business intelligence", "spreadsheets", "data visualization"],
    desc: "SQL, Google BigQuery, data cleaning, statistical modeling, and Looker dashboards.",
  },

  // 2. Career / Job Role Based Courses
  {
    id: "career-network-engineer",
    title: "Network Engineer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["network engineer", "networking", "cisco", "routing", "switching", "tcp/ip", "firewalls", "infrastructure"],
    desc: "Design, configure, and maintain high-performance enterprise network infrastructure and protocols.",
  },
  {
    id: "career-game-development",
    title: "Game Development",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["game development", "game developer", "unity", "unreal engine", "c++", "c#", "3d games", "game physics"],
    desc: "Build immersive 2D/3D games, real-time physics, graphics rendering, and interactive gameplay mechanics.",
  },
  {
    id: "career-devops-engineer",
    title: "DevOps Engineer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["devops engineer", "devops", "ci/cd", "docker", "kubernetes", "terraform", "cloud automation", "pipeline"],
    desc: "Streamline CI/CD deployment pipelines, containerization, cloud orchestration, and automated infrastructure.",
  },
  {
    id: "career-data-scientist",
    title: "Data Scientist",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["data scientist", "data science", "machine learning", "python", "statistical modeling", "ai", "deep learning"],
    desc: "Apply predictive modeling, advanced analytics, machine learning algorithms, and data insights.",
  },
  {
    id: "career-software-testing",
    title: "Software Testing Engineer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["software testing engineer", "qa engineer", "automation testing", "selenium", "cypress", "unit testing", "quality assurance"],
    desc: "Automate testing suites, ensure software quality, conduct performance stress tests, and eliminate bugs.",
  },
  {
    id: "career-ai-app-developer",
    title: "AI Application Developer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["ai application developer", "ai developer", "generative ai", "llm apps", "langchain", "prompt engineering", "vertex ai"],
    desc: "Create intelligent applications powered by large language models, generative AI APIs, and neural networks.",
  },
  {
    id: "career-master-drive",
    title: "Master Drive",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["master drive", "master drive program", "leadership track", "fast-track career", "placement drive"],
    desc: "Accelerated career enablement track with focused mentorship, industry readiness, and placement preparation.",
  },
  {
    id: "career-data-analyst",
    title: "Data Analyst",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["data analyst", "bi analyst", "sql analyst", "data specialist", "analyst jobs", "business data", "looker", "tableau"],
    desc: "Explore high-demand data analytics roles, statistical visualization, and business intelligence.",
  },
  {
    id: "career-db-administrator",
    title: "DB Administrator",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["db administrator", "database administrator", "dba", "sql", "postgresql", "mysql", "mongodb", "database tuning"],
    desc: "Manage database integrity, query optimization, high availability replication, and security architectures.",
  },
  {
    id: "career-fullstack-dev",
    title: "Full Stack Developer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["full stack developer", "fullstack", "frontend", "backend", "web developer", "react developer", "node developer"],
    desc: "End-to-end full-stack development, modern web architectures, REST APIs, and cloud microservices.",
  },
  {
    id: "career-iot-embedded-dev",
    title: "IoT & Embedded System Developer",
    category: SEARCH_CATEGORIES.CAREERS,
    categoryKey: "CAREERS",
    badge: "Job Role",
    path: "/careers",
    keywords: ["iot & embedded system developer", "iot developer", "embedded systems", "microcontrollers", "arduino", "raspberry pi", "firmware"],
    desc: "Design connected smart hardware, edge computing nodes, firmware programming, and sensor telemetry networks.",
  },

  // 3. Project-Based Learning (19 Courses)
  {
    id: "project-pcb-design",
    title: "PCB Design",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/pcb-design",
    keywords: ["pcb design", "schematic", "pcb layout", "gerber", "altium", "kicad", "circuit design", "hardware project"],
    desc: "Schematic design, component selection, multi-layer PCB layout, high-speed routing, and Gerber generation.",
  },
  {
    id: "project-industrial-robot-programming",
    title: "Industrial Robot Programming",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/industrial-robot-programming",
    keywords: ["industrial robot programming", "robotics", "robot arm", "abb", "kuka", "fanuc", "urscript", "palletizing", "automation"],
    desc: "6-axis robot kinematics, TCP calibration, motion trajectory programming, and automated robotic workcell integration.",
  },
  {
    id: "project-embedded-systems",
    title: "Embedded Systems",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/embedded-systems",
    keywords: ["embedded systems", "firmware", "arm cortex", "stm32", "freertos", "microcontroller", "i2c", "spi", "bare-metal c"],
    desc: "ARM microcontroller programming, peripheral drivers, hardware interrupts, timers, and FreeRTOS multi-threading.",
  },
  {
    id: "project-network-essentials",
    title: "Network Essentials",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/network-essentials",
    keywords: ["network essentials", "networking", "cisco", "subnetting", "vlsm", "vlans", "dhcp", "nat", "wireshark"],
    desc: "Enterprise networking fundamentals, VLSM subnetting, switch VLANs, inter-VLAN routing, and packet diagnostics.",
  },
  {
    id: "project-network-cabling",
    title: "Network Cabling",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/network-cabling",
    keywords: ["network cabling", "structured cabling", "cat6", "patch panel", "fiber optic", "tia 568", "rj45", "server rack"],
    desc: "ANSI/TIA structured cabling installation, Cat6/Cat6A termination, 24-port patch panel punch-down, and certifier testing.",
  },
  {
    id: "project-ev-technology",
    title: "EV Technology",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/ev-technology",
    keywords: ["ev technology", "electric vehicles", "bms", "battery management system", "bldc motor", "can bus", "ev powertrain"],
    desc: "Lithium battery pack modeling, BMS cell balancing, BLDC motor FOC control, and automotive CAN bus telemetry.",
  },
  {
    id: "project-it-network-administration",
    title: "IT Network Administration",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/it-network-administration",
    keywords: ["it network administration", "sysadmin", "active directory", "gpo", "windows server", "pfsense", "openvpn", "zabbix"],
    desc: "Active Directory Domain Services, Linux server administration, pfSense firewall rules, OpenVPN, and Zabbix monitoring.",
  },
  {
    id: "project-3d-modelling-lidar",
    title: "3D Modelling Using LiDAR",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/3d-modelling-lidar",
    keywords: ["3d modelling using lidar", "lidar", "point cloud", "scan to bim", "cloudcompare", "dem", "dtm", "3d laser scanning"],
    desc: "LiDAR point cloud cleaning, ICP multi-scan registration, classification, surface reconstruction, and Scan-to-BIM modeling.",
  },
  {
    id: "project-digital-marketing",
    title: "Digital Marketing",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/digital-marketing",
    keywords: ["digital marketing", "seo", "google ads", "meta ads", "ga4", "google tag manager", "conversion optimization"],
    desc: "Technical SEO audits, Google Ads search & Performance Max campaigns, Meta Ads targeting, and GA4 Looker Studio dashboards.",
  },
  {
    id: "project-computer-networking",
    title: "Computer Networking",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/computer-networking",
    keywords: ["computer networking", "ospf", "rstp", "lacp etherchannel", "hsrp", "ipsec vpn", "network automation", "python netmiko"],
    desc: "Multi-area OSPF routing, Rapid Spanning Tree, LACP EtherChannel bundling, HSRP gateway failover, and IPsec VPNs.",
  },
  {
    id: "project-mobile-app-development",
    title: "Mobile App Development",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/mobile-app-development",
    keywords: ["mobile app development", "react native", "flutter", "ios", "android", "redux", "sqlite", "mobile dev"],
    desc: "Cross-platform mobile apps for iOS and Android: responsive UI, state management, REST APIs, camera/GPS, and offline sync.",
  },
  {
    id: "project-digital-twin",
    title: "Digital Twin",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/digital-twin",
    keywords: ["digital twin", "three.js", "webgl", "mqtt", "opc-ua", "iot digital twin", "industrial digital twin", "predictive maintenance"],
    desc: "Interactive 3D digital twins: CAD optimization, real-time MQTT telemetry bindings, thermal shaders, and historical replay.",
  },
  {
    id: "project-industry-5",
    title: "Industry 5.0",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/industry-5",
    keywords: ["industry 5.0", "cobots", "collaborative robotics", "edge ai", "computer vision", "smart manufacturing", "green manufacturing"],
    desc: "Human-robot collaborative manufacturing, cobot hand-guiding, edge AI defect inspection, and factory energy telemetry.",
  },
  {
    id: "project-industrial-metaverse",
    title: "Industrial Metaverse",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/industrial-metaverse",
    keywords: ["industrial metaverse", "openusd", "omniverse", "unreal engine 5", "vr training", "spatial computing", "factory simulation"],
    desc: "Multi-user industrial simulations: OpenUSD asset pipelines, real-time physics, VR operator training, and spatial collaboration.",
  },
  {
    id: "project-data-warehousing",
    title: "Data Warehousing",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/data-warehousing",
    keywords: ["data warehousing", "dimensional modeling", "star schema", "dbt", "snowflake", "bigquery", "scd type 2", "elt pipeline"],
    desc: "Dimensional data modeling, SCD Type 2 tracking, analytical SQL, dbt transformation pipelines, and BI data marts.",
  },
  {
    id: "project-ui-ux-design",
    title: "UI/UX Design",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/ui-ux-design",
    keywords: ["ui/ux design", "ui design", "ux design", "figma", "wireframing", "design systems", "prototyping", "usability testing"],
    desc: "User research, user journey flows, atomic Figma design systems, interactive prototypes, and usability test validation.",
  },
  {
    id: "project-graphic-design",
    title: "Graphic Design",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/graphic-design",
    keywords: ["graphic design", "illustrator", "photoshop", "indesign", "brand identity", "logo design", "packaging", "typography"],
    desc: "Vector logo creation, photo retouching/composites, typography systems, corporate brand manuals, and packaging dielines.",
  },
  {
    id: "project-architectural-visualization",
    title: "Architectural Visualization",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/architectural-visualization",
    keywords: ["architectural visualization", "archviz", "3d architectural rendering", "lumion", "unreal engine archviz", "blender archviz", "ies lighting"],
    desc: "3D CAD/BIM import, realistic PBR architectural materials, HDRI daylighting & IES fixtures, 4K renders, and walkthroughs.",
  },
  {
    id: "project-augmented-virtual-reality",
    title: "Augmented & Virtual Reality",
    category: SEARCH_CATEGORIES.PROJECTS,
    categoryKey: "PROJECTS",
    badge: "Project-Based",
    path: "/courses/project-based/augmented-virtual-reality",
    keywords: ["augmented and virtual reality", "ar vr", "unity xr", "openxr", "arfoundation", "meta quest", "6dof", "spatial computing"],
    desc: "Interactive AR/VR applications: OpenXR standard, 6DoF hand tracking, mobile AR plane detection, and 3D spatial UI.",
  },

  // 4. Structured Internships
  {
    id: "internship-vr-ar",
    title: "VR / AR Immersive Technology Internship",
    category: SEARCH_CATEGORIES.INTERNSHIPS,
    categoryKey: "INTERNSHIPS",
    badge: "Internship",
    path: "/internships",
    keywords: ["vr internship", "ar internship", "immersive tech internship", "unity internship", "unreal engine", "spatial computing internship"],
    desc: "Hands-on engineering in enterprise Virtual Reality simulations and spatial computing applications.",
  },
  {
    id: "internship-ai-vision",
    title: "AI & Computer Vision Internship",
    category: SEARCH_CATEGORIES.INTERNSHIPS,
    categoryKey: "INTERNSHIPS",
    badge: "Internship",
    path: "/internships",
    keywords: ["ai internship", "computer vision internship", "deep learning internship", "python ai internship", "machine learning internship"],
    desc: "Production machine learning models, edge computer vision, and deep learning algorithms.",
  },
  {
    id: "internship-cloud-fullstack",
    title: "Cloud & Full-Stack Engineering Internship",
    category: SEARCH_CATEGORIES.INTERNSHIPS,
    categoryKey: "INTERNSHIPS",
    badge: "Internship",
    path: "/internships",
    keywords: ["cloud internship", "full stack internship", "react internship", "gcp internship", "web dev internship"],
    desc: "Deploy modern React cloud web applications with scalable serverless architectures.",
  },

  // 5. National Hackathons
  {
    id: "hackathon-immersive",
    title: "National Immersive Tech Hackathon",
    category: SEARCH_CATEGORIES.HACKATHONS,
    categoryKey: "HACKATHONS",
    badge: "Hackathon",
    path: "/hackathons",
    keywords: ["hackathon", "national hackathon", "immersive tech hackathon", "coding competition", "vr hackathon", "cash prizes"],
    desc: "36-hour inter-college innovation hackathon with industry mentors, prizes, and hiring opportunities.",
  },
  {
    id: "hackathon-genai",
    title: "Gen AI & Vertex AI Innovation Challenge",
    category: SEARCH_CATEGORIES.HACKATHONS,
    categoryKey: "HACKATHONS",
    badge: "Hackathon",
    path: "/hackathons",
    keywords: ["gen ai hackathon", "ai innovation challenge", "vertex ai hackathon", "prompt contest", "ai challenge"],
    desc: "Build next-generation Generative AI prototypes, LLM agents, and multimodal solutions.",
  },

  // 6. Live Webinars & Masterclasses
  {
    id: "webinar-cloud-ai",
    title: "Google Cloud & Gen AI Career Masterclass",
    category: SEARCH_CATEGORIES.WEBINARS,
    categoryKey: "WEBINARS",
    badge: "Live Webinar",
    path: "/webinar",
    keywords: ["webinar", "career masterclass", "live workshop", "google cloud webinar", "gen ai webinar", "free masterclass"],
    desc: "Live interactive masterclass on career pathways, certifications, and high-growth tech roles.",
  },
  {
    id: "webinar-cybersecurity",
    title: "Cybersecurity & Threat Defense Live Session",
    category: SEARCH_CATEGORIES.WEBINARS,
    categoryKey: "WEBINARS",
    badge: "Live Webinar",
    path: "/webinar",
    keywords: ["cybersecurity webinar", "security workshop", "infosec live", "defense webinar"],
    desc: "Instructor-led cybersecurity live walkthrough analyzing modern attack vectors and mitigations.",
  },

  // 7. Centre of Excellence (CoE) Labs
  {
    id: "coe-labs",
    title: "Centre of Excellence (CoE) Campus Labs",
    category: SEARCH_CATEGORIES.COE,
    categoryKey: "COE",
    badge: "Campus Labs",
    path: "/center-of-excellence",
    keywords: ["center of excellence", "coe", "coe labs", "campus technology labs", "lab setup", "college partner", "university lab", "mou"],
    desc: "Turnkey state-of-the-art campus technology laboratories equipped for experiential learning.",
  },
];

// Search ranking and filtering algorithm
export function searchSiteContent(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) {
    return { results: [], grouped: {} };
  }

  // Tokenize query words
  const queryTokens = q.split(/\s+/).filter(Boolean);

  const scoredResults = MASTER_SEARCH_INDEX.map((item) => {
    let score = 0;
    const titleLower = item.title.toLowerCase();
    const descLower = item.desc.toLowerCase();
    const categoryLower = item.category.toLowerCase();
    const keywords = item.keywords || [];

    // Exact title match gets highest score
    if (titleLower === q) {
      score += 120;
    } else if (titleLower.startsWith(q)) {
      score += 80;
    } else if (titleLower.includes(q)) {
      score += 50;
    }

    // Keyword exact/prefix match
    for (const kw of keywords) {
      const kwLower = kw.toLowerCase();
      if (kwLower === q) {
        score += 90;
      } else if (kwLower.startsWith(q)) {
        score += 60;
      } else if (kwLower.includes(q)) {
        score += 40;
      }
    }

    // Category match
    if (categoryLower.includes(q)) {
      score += 30;
    }

    // Description match
    if (descLower.includes(q)) {
      score += 20;
    }

    // Multi-token match bonus
    if (queryTokens.length > 1) {
      const allTokensMatch = queryTokens.every(
        (token) =>
          titleLower.includes(token) ||
          keywords.some((k) => k.includes(token)) ||
          descLower.includes(token)
      );
      if (allTokensMatch) {
        score += 45;
      }
    }

    return { item, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  // Group matching results by category in desired display order
  const categoryOrder = [
    SEARCH_CATEGORIES.COURSES,
    SEARCH_CATEGORIES.CAREERS,
    SEARCH_CATEGORIES.PROJECTS,
    SEARCH_CATEGORIES.INTERNSHIPS,
    SEARCH_CATEGORIES.HACKATHONS,
    SEARCH_CATEGORIES.WEBINARS,
    SEARCH_CATEGORIES.COE,
  ];

  const grouped = {};
  for (const cat of categoryOrder) {
    const items = scoredResults.filter((item) => item.category === cat);
    if (items.length > 0) {
      grouped[cat] = items;
    }
  }

  return {
    results: scoredResults,
    grouped,
  };
}
