// InGage EduTech - Job Role Based Courses Detailed Modules, Projects, Career Paths & FAQs
// Powers the full Course Detail Flow for all 11 Job Role Based Tracks

export const JOB_ROLE_COURSE_DETAILS = {
  // 1. Network Engineer
  "network-engineer": {
    id: "network-engineer",
    slug: "network-engineer",
    title: "Network Engineering",
    shortName: "NET",
    category: "Network Infrastructure",
    badgeCode: "NET",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description:
      "Master enterprise networking, TCP/IP, Cisco routing & switching, firewall architectures, VPNs, VLANs, and automated cloud network infrastructure.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "Follow a structured learning journey from networking fundamentals to enterprise network engineering.",
      modules: [
        { number: "01", title: "Network Fundamentals & Architecture", description: "Explore the OSI 7-layer model, TCP/IP protocol suite, frame structure, ARP, DNS, DHCP, and packet transmission lifecycles.", duration: "1.5 Weeks", topics: ["OSI & TCP/IP Model", "Packet Transmission & Encapsulation", "IPv4 / IPv6 Subnetting & CIDR"] },
        { number: "02", title: "Cisco Routing & Protocols", description: "Configure static routes, default gateways, dynamic routing with single-area and multi-area OSPF, and BGP routing policies.", duration: "2 Weeks", topics: ["Cisco IOS CLI Configuration", "OSPFv2 & OSPFv3 Topologies", "BGP Peering & Autonomous Systems"] },
        { number: "03", title: "Enterprise Switching & VLANs", description: "Layer 2 switching, Spanning Tree Protocols (STP/RSTP), 802.1Q trunking, inter-VLAN routing, and port security mitigation.", duration: "2 Weeks", topics: ["VLANs & 802.1Q Trunking", "STP & EtherChannel Aggregation", "Layer 3 Switch Inter-VLAN Routing"] },
        { number: "04", title: "Network Security & Firewalls", description: "Design stateful firewall rules, Network Address Translation (NAT/PAT), Access Control Lists (ACLs), and AAA authentication.", duration: "2 Weeks", topics: ["Extended Access Control Lists (ACLs)", "Stateful Firewalls & NAT/PAT", "AAA Security & TACACS+/RADIUS"] },
        { number: "05", title: "VPNs, WAN & Cloud Interconnect", description: "Configure site-to-site IPsec VPN tunnels, remote access SSL VPNs, WAN topologies, and hybrid cloud network connectivity.", duration: "2 Weeks", topics: ["Site-to-Site IPsec VPN Tunnels", "Remote Access SSL VPNs", "Cloud VPC Interconnect & Direct Peering"] },
        { number: "06", title: "Network Automation & Capstone Lab", description: "Automate network device provisioning using Python Netmiko, Ansible playbooks, Wireshark packet capture analysis, and enterprise capstone.", duration: "2.5 Weeks", topics: ["Python Netmiko & Paramiko Automation", "Ansible Network Playbooks", "End-to-End Enterprise Network Capstone"] },
      ],
    },
    skills: ["TCP/IP & OSI Architecture", "IPv4/IPv6 Subnetting (CIDR/VLSM)", "Cisco IOS Command Line", "OSPF & BGP Routing", "VLANs & 802.1Q Trunking", "Spanning Tree Protocol (STP)", "Stateful Firewalls & NAT", "IPsec & SSL VPN Tunnels", "Wireshark Packet Analysis", "Network Automation with Python", "Ansible Configuration", "Cloud VPC Networking"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, configure, and maintain as a certified Network Engineer:",
      items: ["Architect and maintain high-performance enterprise LAN/WAN topologies", "Configure Cisco routers, Layer 3 switches, and wireless access points", "Implement robust firewall ACLs, DMZ subnets, and zero-trust policies", "Diagnose packet drops, latency bottlenecks, and network anomalies with Wireshark", "Automate repetitive network configuration tasks using Python and Ansible", "Connect corporate on-premises datacenters securely to cloud VPCs via VPNs"],
    },
    projects: [
      { title: "Enterprise Multi-Branch Network Design", difficulty: "Intermediate", type: "Architecture Project", description: "Design and simulate an enterprise network connecting HQ and 3 branch offices with OSPF routing, redundant links, and VLANs.", tools: ["Cisco Packet Tracer", "GNS3", "OSPF", "VLANs"] },
      { title: "Secure Site-to-Site IPsec VPN Gateway", difficulty: "Intermediate", type: "Security Lab", description: "Configure AES-256 encrypted IPsec tunnels between corporate offices with stateful firewall inspection and NAT traversal.", tools: ["Cisco ASA", "IPsec", "NAT", "ACLs"] },
      { title: "Automated Network Provisioning Pipeline", difficulty: "Advanced", type: "Automation Lab", description: "Develop Python Netmiko and Ansible scripts to push standardized VLAN and security configurations across 20+ switches simultaneously.", tools: ["Python", "Netmiko", "Ansible", "Git"] },
      { title: "Wireshark Network Forensics & Optimization", difficulty: "Intermediate", type: "Troubleshooting Project", description: "Capture and analyze live packet captures to isolate TCP retransmissions, DNS lookup failures, and unauthorized port scans.", tools: ["Wireshark", "TCP/IP", "ICMP", "Syslog"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "Move from learning to practical skills, network labs, credentials, and career opportunities.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "Network Engineer", description: "Define your specialization in enterprise routing, switching, and security." },
        { number: "02", label: "Build Hands-on Skills", title: "Network Lab Sandbox", description: "Configure real Cisco routers and switches in virtual labs." },
        { number: "03", label: "Build Your Portfolio", title: "Production Topologies", description: "Document and publish multi-site network designs on GitHub." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized verifiable credential upon completion." },
      ],
      ctaText: "Start Learning Now",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-growth career roles aligned with the skills developed through this program.",
      roles: [
        { title: "Network Engineer", type: "Full-Time / On-Site", description: "Design, configure, and maintain enterprise routing, switching, and wireless network systems.", skills: ["Cisco IOS", "OSPF", "BGP", "VLANs", "Firewalls"], salary: "₹5.5 - 12 LPA", growth: "+18% YoY" },
        { title: "Network Security Specialist", type: "Full-Time / Hybrid", description: "Protect corporate perimeter defenses, configure Next-Gen Firewalls, and audit secure VPN tunnels.", skills: ["Firewalls", "IPsec VPN", "ACLs", "Wireshark"], salary: "₹6.5 - 14 LPA", growth: "+22% YoY" },
        { title: "NOC Operations Engineer", type: "Full-Time / 24x7 Shifts", description: "Monitor critical network uptime, resolve incident alerts, and perform root-cause analysis.", skills: ["Monitoring", "Troubleshooting", "SNMP", "TCP/IP"], salary: "₹4.5 - 9 LPA", growth: "+15% YoY" },
        { title: "Cloud Network Engineer", type: "Full-Time / Remote", description: "Architect cloud virtual networks (VPCs), hybrid interconnects, load balancers, and DNS zones.", skills: ["Cloud VPC", "Direct Connect", "Transit Gateway"], salary: "₹8.0 - 18 LPA", growth: "+26% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with industry-standard network simulation, security, and automation software.",
      categories: [
        { name: "Simulation & Emulation", icon: "Layers", tools: ["Cisco Packet Tracer", "GNS3", "EVE-NG", "VirtualBox"] },
        { name: "Protocols & Traffic", icon: "Activity", tools: ["TCP/IP", "OSPF", "BGP", "VLANs (802.1Q)", "NAT/PAT", "DHCP/DNS"] },
        { name: "Security & Analysis", icon: "ShieldCheck", tools: ["Wireshark", "Cisco ASA", "pfSense", "IPsec VPN", "Extended ACLs"] },
        { name: "Automation & Scripting", icon: "Code", tools: ["Python", "Netmiko", "Ansible", "SSH", "Linux CLI"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended background knowledge to maximize your success in this program.",
      required: ["Basic computer literacy and understanding of how the internet works", "Curiosity for hardware connectivity, protocols, and terminal interfaces"],
      recommended: ["Familiarity with basic command prompt or terminal commands", "Foundational knowledge of binary or hexadecimal numbering systems"],
    },
    certificationDetails: {
      heading: "Earn an Industry-Recognized Credential",
      subtitle: "Validate your technical expertise with a verifiable course certificate aligned with global networking standards.",
      title: "Certified Network Engineering Specialist",
      description: "Upon completing all modules and capstone labs, receive a cryptographically signed credential showcasing your hands-on mastery of enterprise network design, security, and automation.",
      badgeTitle: "VERIFIED NETWORK ENGINEER",
      benefits: ["Verifiable digital badge ready for LinkedIn & resumes", "Aligned with CCNA 200-301 core exam knowledge domains", "Comprehensive lab portfolio reviewing real configuration scripts", "Direct access to InGage hiring partner referral network"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore organizations and enterprise networks actively hiring certified Network & Security Engineers.",
        "companies": [
            {
                "name": "Cisco Systems",
                "industry": "Enterprise Networking",
                "initials": "CSCO"
            },
            {
                "name": "Amazon AWS",
                "industry": "Cloud Infrastructure & VPC",
                "initials": "AWS"
            },
            {
                "name": "Tata Communications",
                "industry": "Telecom & Cloud Networks",
                "initials": "TCL"
            },
            {
                "name": "Wipro",
                "industry": "Network Operations & SRE",
                "initials": "WIT"
            },
            {
                "name": "Infosys",
                "industry": "Enterprise Infrastructure",
                "initials": "INFY"
            },
            {
                "name": "Cognizant",
                "industry": "IT Infrastructure Services",
                "initials": "CTS"
            },
            {
                "name": "IBM Infrastructure",
                "industry": "Hybrid Cloud Systems",
                "initials": "IBM"
            },
            {
                "name": "Accenture",
                "industry": "Network Transformation",
                "initials": "ACN"
            }
        ]
    },
    faqItems: [
      { question: "Do I need physical Cisco hardware to complete this course?", answer: "No! All practical exercises run on industry-standard virtualized simulation platforms including Cisco Packet Tracer and GNS3, providing 1:1 parity with real-world Cisco IOS switches and routers." },
      { question: "Does this course help me prepare for the Cisco CCNA exam?", answer: "Yes. The curriculum covers foundational and intermediate networking topics aligned directly with the official CCNA 200-301 exam blueprint, including routing, switching, security, and network automation." },
      { question: "What kind of projects will I have in my portfolio?", answer: "You will build a multi-branch corporate network architecture, an automated Python network provisioning suite, a secure IPsec VPN gateway, and Wireshark forensics reports." },
      { question: "Are live instructors available to help troubleshoot lab issues?", answer: "Yes! You have direct access to experienced network practitioners during live sessions and dedicated Q&A hours for resolving configuration and routing challenges." },
    ],
  },

  // 2. Game Development
  "game-development": {
    id: "game-development",
    slug: "game-development",
    title: "Game Development",
    shortName: "GAME",
    category: "Game Dev & Interactive 3D",
    badgeCode: "GAME",
    themeColor: "#10b981",
    bgTint: "rgba(16, 185, 129, 0.08)",
    description: "Build captivating 2D and 3D games from scratch using Unity, Unreal Engine 5, C#, C++, shaders, physics systems, and multiplayer networking.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "Follow a structured learning journey from game engine fundamentals to multiplayer 3D game releases.",
      modules: [
        { number: "01", title: "Game Design & Engine Foundations", description: "Core game loops, coordinate systems, Unity Editor interface, asset importing, game objects, and transformation math.", duration: "1.5 Weeks", topics: ["Unity & Unreal Engine Workflows", "Coordinate Systems & Vector Math", "Asset Pipelines & Scene Architecture"] },
        { number: "02", title: "C# Scripting & 2D Game Mechanics", description: "C# for game development, player controllers, 2D physics, tilemaps, sprite animation, audio managers, and score states.", duration: "2 Weeks", topics: ["C# OOP for Games", "2D Rigidbody & Colliders", "Tilemaps & State Management"] },
        { number: "03", title: "3D Worlds, Lighting & Shaders", description: "3D player movement, camera rigging, materials, Shader Graph, dynamic lighting, post-processing, and particle effects.", duration: "2 Weeks", topics: ["3D Kinematic Controllers", "Shader Graph & VFX Graph", "Post-Processing & Dynamic Lighting"] },
        { number: "04", title: "Unreal Engine 5 & C++ Blueprints", description: "Unreal Engine 5 architecture, visual scripting with Blueprints, C++ gameplay classes, and Chaos physics.", duration: "2.5 Weeks", topics: ["Unreal Engine 5 Core Systems", "Blueprints vs C++ Architecture", "Lumen & Nanite Technology"] },
        { number: "05", title: "Game AI & Character Animation", description: "NavMesh pathfinding, state machines, behavior trees, inverse kinematics, blend trees, and responsive combat loops.", duration: "2 Weeks", topics: ["NavMesh Pathfinding & AI", "Behavior Trees & Perception", "Blend Trees & Root Motion Animation"] },
        { number: "06", title: "Multiplayer Networking & Publishing", description: "Client-server replication, Photon Unity Networking, lobby systems, save serialization, mobile/PC optimization, and publishing.", duration: "2 Weeks", topics: ["Photon Multiplayer & Lag Compensation", "Performance Profiling & Draw Calls", "Steam & WebGL Publishing Capstone"] },
      ],
    },
    skills: ["Unity 3D Engine", "Unreal Engine 5", "C# Gameplay Programming", "C++ Game Architecture", "Shader Graph & Visual VFX", "3D Physics & Collision Systems", "Character Animation & Blend Trees", "Enemy AI & Behavior Trees", "Multiplayer Networking (Photon)", "Audio & Particle Design", "Game Optimization", "Cross-Platform Publishing"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, program, and release as a professional Game Developer:",
      items: ["Program responsive player character controllers with smooth physics and inputs", "Design dynamic 3D levels with atmospheric lighting, shaders, and particle VFX", "Implement tactical enemy AI using NavMesh pathfinding and behavior trees", "Build networked multiplayer lobbies with real-time state synchronization", "Profile and optimize frame rates, memory allocations, and asset draw calls", "Publish fully functional games to Steam, itch.io, WebGL, and mobile app stores"],
    },
    projects: [
      { title: "2D Precision Platformer Game", difficulty: "Beginner", type: "2D Game Project", description: "Create a 2D physics platformer with wall-jumps, dynamic hazards, animated sprites, sound effects, and level progression.", tools: ["Unity", "C#", "2D Tilemaps", "Cinemachine"] },
      { title: "3D Action-Adventure Combat Arena", difficulty: "Intermediate", type: "3D Game Lab", description: "Build a third-person 3D game featuring combo melee attacks, lock-on camera targeting, enemy AI behavior trees, and VFX particle bursts.", tools: ["Unreal Engine 5", "Blueprints", "Niagara VFX", "Chaos Physics"] },
      { title: "Multiplayer Online Duel Game", difficulty: "Advanced", type: "Networked Game Lab", description: "Develop a real-time multiplayer arena with room matchmaking, client prediction, synced projectile physics, and scoreboard.", tools: ["Unity", "Photon Fusion / PUN", "C#", "WebGL"] },
      { title: "Spatial VR Interactive Experience", difficulty: "Intermediate", type: "Immersive VR Project", description: "Create a VR exploration world with spatial physics grab interactions, teleports, 3D audio, and immersive environment triggers.", tools: ["Unity XR Interaction Toolkit", "OpenXR", "Blender Assets"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From game design concepts to playable portfolio titles, credentials, and game studio roles.",
      steps: [
        { number: "01", label: "Choose Your Path", title: "Game Developer", description: "Select your engine focus in Unity, Unreal Engine 5, or general 3D tech." },
        { number: "02", label: "Build Practical Skills", title: "Game Studio Labs", description: "Write clean C# and C++ gameplay scripts and shader graphs." },
        { number: "03", label: "Build Your Portfolio", title: "Playable Games", description: "Publish 3 functional games with gameplay videos to your portfolio." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized Game Developer certification." },
      ],
      ctaText: "Start Developing Games",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-demand career roles in gaming studios, VR/AR companies, and interactive simulations.",
      roles: [
        { title: "Unity Game Developer", type: "Full-Time / Hybrid", description: "Program core gameplay mechanics, UI systems, and cross-platform mobile/PC titles.", skills: ["Unity", "C#", "Gameplay Math", "Optimization"], salary: "₹5.0 - 12 LPA", growth: "+20% YoY" },
        { title: "Unreal Engine Technical Developer", type: "Full-Time / On-Site", description: "Develop high-fidelity 3D interactive applications, game physics, and Blueprints/C++.", skills: ["Unreal Engine 5", "C++", "Blueprints", "Niagara"], salary: "₹6.5 - 15 LPA", growth: "+24% YoY" },
        { title: "Gameplay Programmer", type: "Full-Time / Remote", description: "Focus on combat systems, player movement feel, animation blend trees, and responsive controls.", skills: ["C#", "C++", "State Machines", "Physics"], salary: "₹6.0 - 14 LPA", growth: "+19% YoY" },
        { title: "AR/VR Interactive Developer", type: "Full-Time / Hybrid", description: "Build spatial computing experiences, training simulations, and virtual metaverse applications.", skills: ["OpenXR", "Unity XR", "Spatial UI", "3D Math"], salary: "₹7.0 - 16 LPA", growth: "+28% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with industry-leading game engines, scripting languages, and creative suites.",
      categories: [
        { name: "Game Engines", icon: "Layers", tools: ["Unity 6", "Unreal Engine 5.4", "Godot", "XR Interaction Toolkit"] },
        { name: "Programming & Logic", icon: "Code", tools: ["C# Scripting", "C++ Architecture", "Visual Blueprints", "Shader Graph"] },
        { name: "Visuals & Physics", icon: "Zap", tools: ["Niagara VFX", "Chaos Physics", "Lumen Lighting", "Blender 3D", "Cinemachine"] },
        { name: "Networking & Build", icon: "Activity", tools: ["Photon PUN/Fusion", "Git & LFS", "Steamworks SDK", "WebGL Exporter"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Helpful background to make the most of your game development journey.",
      required: ["A passion for video games and desire to understand interactive mechanics", "A laptop or desktop capable of running Unity or Unreal Engine"],
      recommended: ["Basic familiarity with any programming language (C#, C++, Python, or Java)", "Understanding of basic high-school 2D/3D geometry and coordinate math"],
    },
    certificationDetails: {
      heading: "Earn a Verified Game Developer Credential",
      subtitle: "Validate your creative programming depth with a verifiable credential recognized by game studios.",
      title: "Certified Game Development Specialist",
      description: "Upon delivering your capstone 3D game project, receive a verified digital certificate validating your production skills across Unity, Unreal Engine, gameplay architecture, and multiplayer networking.",
      badgeTitle: "VERIFIED GAME DEVELOPER",
      benefits: ["Verifiable digital badge ready for LinkedIn & ArtStation portfolios", "Complete portfolio of 3 playable game titles with source code on GitHub", "Code review from industry game engineers and technical artists", "Direct connection to interactive media and gaming hiring partners"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore premier game studios, interactive 3D media firms, and VR/AR enterprises hiring Game Developers.",
        "companies": [
            {
                "name": "Electronic Arts (EA)",
                "industry": "AAA Game Studios",
                "initials": "EA"
            },
            {
                "name": "Ubisoft",
                "industry": "Open World & 3D Interactive",
                "initials": "UBI"
            },
            {
                "name": "Unity Technologies",
                "industry": "Game Engine & Real-Time 3D",
                "initials": "U3D"
            },
            {
                "name": "Epic Games",
                "industry": "Unreal Engine & Metaverse",
                "initials": "EPIC"
            },
            {
                "name": "Rockstar Games",
                "industry": "Immersive World Systems",
                "initials": "R*"
            },
            {
                "name": "Sony Interactive",
                "industry": "PlayStation Studios",
                "initials": "SONY"
            },
            {
                "name": "Gameloft",
                "industry": "Mobile & Cross-Platform Games",
                "initials": "GL"
            },
            {
                "name": "Krafton",
                "industry": "Multiplayer Battle Arenas",
                "initials": "KRF"
            }
        ]
    },
    faqItems: [
      { question: "Which game engine will we focus on — Unity or Unreal?", answer: "You will gain hands-on proficiency in BOTH! We cover Unity (C#) for rapid 2D/3D and mobile/web development, and Unreal Engine 5 (C++ / Blueprints) for high-fidelity AAA 3D graphics and physics." },
      { question: "Do I need artistic 3D modeling skills to succeed in this course?", answer: "No. The program focuses on gameplay programming, logic, physics, and engine architecture. We provide high-quality 3D models, textures, animations, and sound assets for all course projects." },
      { question: "Will the games I build run on my portfolio?", answer: "Yes! All games are built to be playable directly in the browser via WebGL or downloadable as standalone PC/Mac builds with gameplay trailers recorded for your portfolio." },
      { question: "What are the hardware requirements for this course?", answer: "A Windows or Mac computer with at least 8GB RAM (16GB recommended) and a dedicated or modern integrated GPU capable of running Unity 6 and Unreal Engine." },
    ],
  },

  // 3. DevOps Engineer
  "devops-engineer": {
    id: "devops-engineer",
    slug: "devops-engineer",
    title: "DevOps Engineering",
    shortName: "DEVOPS",
    category: "DevOps & Cloud Automation",
    badgeCode: "DEVOPS",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description: "Master automated CI/CD deployment pipelines, Docker containers, Kubernetes orchestration, Terraform Infrastructure as Code, Helm, and Prometheus observability.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A practical learning path from Linux fundamentals and containerization to automated multi-cloud CI/CD pipelines.",
      modules: [
        { number: "01", title: "Linux Systems & Shell Automation", description: "Master Linux administration, process control, file permissions, Bash shell scripting, SSH key management, and Cron jobs.", duration: "1.5 Weeks", topics: ["Linux Administration & Sysadmin", "Bash Scripting & Automation", "Process Management & Systemd"] },
        { number: "02", title: "Docker Containerization", description: "Multi-stage Dockerfiles, caching strategies, Docker Compose orchestration, volume management, and image vulnerability scanning.", duration: "2 Weeks", topics: ["Multi-Stage Docker Builds", "Docker Compose Multi-Service Stacks", "Image Scanning with Trivy & Snyk"] },
        { number: "03", title: "Kubernetes Cluster Architecture", description: "Pods, Deployments, ReplicaSets, Services (ClusterIP, NodePort, LoadBalancer), Ingress NGINX, and ConfigMaps/Secrets.", duration: "2.5 Weeks", topics: ["K8s Architecture & Control Plane", "Ingress Controllers & TLS Certs", "StatefulSets & Persistent Volumes"] },
        { number: "04", title: "CI/CD Pipelines (GitHub Actions & Jenkins)", description: "Automated linting, testing, Docker image packaging, artifact registries, and rolling staging/production deployments.", duration: "2 Weeks", topics: ["GitHub Actions Matrix Workflows", "Jenkins Declarative Pipelines", "Automated Quality Gates & Webhooks"] },
        { number: "05", title: "Infrastructure as Code with Terraform", description: "Provisioning AWS/GCP resources, state file locking with S3/DynamoDB, reusable Terraform modules, and Ansible provisioning.", duration: "2 Weeks", topics: ["Terraform HCL & State Management", "Modular Cloud Provisioning", "Ansible Configuration Playbooks"] },
        { number: "06", title: "GitOps, SRE & Monitoring Capstone", description: "Continuous GitOps deployment with ArgoCD, Prometheus metrics, Alertmanager, Grafana dashboards, and zero-downtime capstone.", duration: "2 Weeks", topics: ["GitOps Workflows with ArgoCD", "Prometheus Metrics & Grafana", "Zero-Downtime Microservice Capstone"] },
      ],
    },
    skills: ["Linux Sysadmin & Bash", "Docker & Multi-Stage Builds", "Kubernetes (K8s)", "Helm Package Management", "CI/CD (GitHub Actions / Jenkins)", "Terraform (IaC)", "Ansible Automation", "GitOps with ArgoCD", "Prometheus & Grafana", "DevSecOps Security Scanning", "Cloud Infrastructure (AWS/GCP)", "Site Reliability Engineering (SRE)"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will architect, automate, and monitor as a working DevOps Engineer:",
      items: ["Containerize distributed multi-tier applications and orchestrate them on Kubernetes", "Design fault-tolerant CI/CD pipelines with automated unit testing and security gates", "Automate complete multi-cloud infrastructure provisioning using Terraform IaC", "Implement GitOps release pipelines with declarative sync via ArgoCD", "Configure real-time cluster telemetry, custom Grafana dashboards, and alert triggers", "Troubleshoot container crashes, high memory footprint, and network latency bottlenecks"],
    },
    projects: [
      { title: "Zero-Downtime Blue/Green CI/CD Pipeline", difficulty: "Advanced", type: "CI/CD Pipeline", description: "Build an automated GitHub Actions pipeline that tests, builds, and deploys microservices to Kubernetes with blue/green traffic shifting.", tools: ["GitHub Actions", "Docker", "Kubernetes", "Helm"] },
      { title: "Multi-Tier Cloud Infrastructure with Terraform", difficulty: "Intermediate", type: "IaC Project", description: "Automate VPCs, subnets, managed databases, and Kubernetes clusters across cloud providers using modular Terraform scripts.", tools: ["Terraform", "AWS / GCP", "S3 State Locking", "Ansible"] },
      { title: "GitOps Continuous Delivery with ArgoCD", difficulty: "Intermediate", type: "GitOps Lab", description: "Setup a GitOps release workflow where repository commits automatically trigger verified Kubernetes cluster synchronizations.", tools: ["ArgoCD", "Kubernetes", "Git", "Kustomize"] },
      { title: "Full-Stack SRE Observability Suite", difficulty: "Intermediate", type: "Monitoring Lab", description: "Deploy Prometheus, Node Exporter, and Grafana to track CPU/RAM utilization, HTTP request rates, and automated PagerDuty alerts.", tools: ["Prometheus", "Grafana", "Alertmanager", "Loki"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From container scripts to enterprise cloud deployment pipelines and high-paying DevOps careers.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "DevOps Engineer", description: "Target roles in cloud automation, SRE, and container orchestration." },
        { number: "02", label: "Build Hands-on Skills", title: "Cloud Sandbox Labs", description: "Deploy production clusters and write real Terraform & Docker code." },
        { number: "03", label: "Build Your Portfolio", title: "Production Pipelines", description: "Showcase automated GitHub Actions and Kubernetes architectures." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive a verified DevOps & Cloud Automation certification." },
      ],
      ctaText: "Start DevOps Mastery",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-paying career roles across startups and enterprise tech organizations.",
      roles: [
        { title: "DevOps Engineer", type: "Full-Time / Remote", description: "Build and maintain automated deployment pipelines, container clusters, and cloud environments.", skills: ["Docker", "Kubernetes", "CI/CD", "Terraform", "AWS/GCP"], salary: "₹7.5 - 18 LPA", growth: "+25% YoY" },
        { title: "Site Reliability Engineer (SRE)", type: "Full-Time / Hybrid", description: "Ensure 99.99% system availability, automate incident remediation, and monitor cluster latency.", skills: ["Linux", "Prometheus", "Kubernetes", "Python/Go"], salary: "₹9.0 - 22 LPA", growth: "+28% YoY" },
        { title: "Cloud Infrastructure Engineer", type: "Full-Time / Hybrid", description: "Design scalable cloud compute, networking, and automated Terraform infrastructure architectures.", skills: ["Terraform", "Ansible", "Cloud VPC", "IAM"], salary: "₹7.0 - 16 LPA", growth: "+22% YoY" },
        { title: "DevSecOps Specialist", type: "Full-Time / Remote", description: "Embed automated security scanning, container vulnerability audits, and compliance into CI/CD.", skills: ["Snyk", "Trivy", "SonarQube", "K8s Security"], salary: "₹8.5 - 20 LPA", growth: "+30% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete modern cloud and automation engineering stack.",
      categories: [
        { name: "Containers & Orchestration", icon: "Layers", tools: ["Docker", "Kubernetes", "Helm", "Kustomize", "Docker Compose"] },
        { name: "CI/CD & GitOps", icon: "Activity", tools: ["GitHub Actions", "Jenkins", "ArgoCD", "GitLab CI", "SonarQube"] },
        { name: "Infrastructure as Code", icon: "Code", tools: ["Terraform", "Ansible", "AWS CloudFormation", "Bash Scripting"] },
        { name: "Observability & SRE", icon: "ShieldCheck", tools: ["Prometheus", "Grafana", "Alertmanager", "Loki", "ELK Stack"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to ensure a smooth transition into DevOps engineering.",
      required: ["Basic familiarity with software development concepts or IT administration", "Comfortable running basic terminal/command-line instructions"],
      recommended: ["Basic knowledge of any programming or scripting language (Python, JavaScript, or Bash)", "Understanding of basic web server architecture (HTTP, APIs, DNS)"],
    },
    certificationDetails: {
      heading: "Earn a Verified DevOps Engineer Credential",
      subtitle: "Validate your automation and container orchestration mastery with an industry-recognized certificate.",
      title: "Certified DevOps & Cloud Automation Specialist",
      description: "Upon completing all container labs and deploying the automated capstone pipeline, receive a verified digital certificate aligned with CKA (Certified Kubernetes Administrator) and enterprise DevOps standards.",
      badgeTitle: "VERIFIED DEVOPS ENGINEER",
      benefits: ["Verifiable digital credential for LinkedIn and technical resumes", "Aligned with Certified Kubernetes Administrator (CKA) practical domains", "Complete production portfolio with live CI/CD repositories on GitHub", "Direct corporate referrals to high-growth tech hiring partners"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore top tech companies, cloud providers, and enterprise firms hiring DevOps & SRE Engineers.",
        "companies": [
            {
                "name": "Amazon AWS",
                "industry": "Cloud & Container Platforms",
                "initials": "AWS"
            },
            {
                "name": "Google Cloud",
                "industry": "Kubernetes & SRE",
                "initials": "GCP"
            },
            {
                "name": "Microsoft Azure",
                "industry": "Enterprise Cloud Pipelines",
                "initials": "MSFT"
            },
            {
                "name": "Red Hat",
                "industry": "Linux & OpenShift Automation",
                "initials": "RH"
            },
            {
                "name": "Accenture",
                "industry": "DevOps Consulting & Cloud",
                "initials": "ACN"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Cloud Native Engineering",
                "initials": "TCS"
            },
            {
                "name": "Capgemini",
                "industry": "Continuous Integration & SRE",
                "initials": "CAP"
            },
            {
                "name": "Cognizant",
                "industry": "DevSecOps & Automation",
                "initials": "CTS"
            }
        ]
    },
    faqItems: [
      { question: "Is this course suitable for developers wanting to learn operations?", answer: "Absolutely! The course bridges the gap between software development and IT operations, teaching developers how to containerize, automate testing, and deploy workloads smoothly." },
      { question: "Do we work with real cloud platforms like AWS or Google Cloud?", answer: "Yes. All students provision real cloud resources, deploy managed Kubernetes clusters (EKS/GKE), and automate infrastructure using Terraform on live sandboxes." },
      { question: "Will I learn Kubernetes from scratch?", answer: "Yes! We start with container basics in Docker, moving systematically to Kubernetes pods, deployments, services, ingress, Helm packaging, and production GitOps." },
      { question: "What projects will I build for my portfolio?", answer: "You will build a full blue/green CI/CD pipeline, an automated Terraform multi-tier cloud infrastructure, a GitOps ArgoCD delivery system, and an SRE observability stack." },
    ],
  },

  // 4. Data Scientist
  "data-scientist": {
    id: "data-scientist",
    slug: "data-scientist",
    title: "Data Science & Machine Learning",
    shortName: "DS",
    category: "Data Science & AI",
    badgeCode: "DS",
    themeColor: "#8b5cf6",
    bgTint: "rgba(139, 92, 246, 0.08)",
    description: "Master statistical data modeling, supervised/unsupervised machine learning, deep learning with TensorFlow & PyTorch, NLP, and model deployment pipelines with Python.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A rigorous journey from exploratory data analysis and statistics to deep learning models and MLOps deployment.",
      modules: [
        { number: "01", title: "Python for Data Science & Numerical Computing", description: "NumPy arrays, vectorization, Pandas DataFrames, data cleaning, datetime parsing, and Seaborn/Matplotlib visualization.", duration: "1.5 Weeks", topics: ["Vectorized NumPy Operations", "Pandas Data Manipulation", "Seaborn Data Visualization"] },
        { number: "02", title: "Applied Statistics & Exploratory Data Analysis", description: "Probability distributions, central limit theorem, hypothesis testing (t-test, ANOVA), correlation, and feature distribution profiling.", duration: "2 Weeks", topics: ["Hypothesis Testing & p-values", "Outlier Detection & IQR", "Feature Engineering & Scaling"] },
        { number: "03", title: "Supervised Machine Learning Algorithms", description: "Linear and Logistic Regression, Decision Trees, Random Forests, Support Vector Machines (SVM), and Gradient Boosting (XGBoost).", duration: "2.5 Weeks", topics: ["Regression & Classification Metrics", "Random Forest & XGBoost Ensembles", "Hyperparameter Tuning with GridSearch"] },
        { number: "04", title: "Unsupervised Learning & Dimensionality Reduction", description: "K-Means clustering, hierarchical clustering, DBSCAN, Principal Component Analysis (PCA), and t-SNE visualization.", duration: "1.5 Weeks", topics: ["K-Means & Elbow Method", "Principal Component Analysis (PCA)", "Customer Segmentation Models"] },
        { number: "05", title: "Deep Learning (TensorFlow & PyTorch)", description: "Feedforward neural networks, backpropagation, Convolutional Neural Networks (CNNs) for vision, and Transfer Learning.", duration: "2.5 Weeks", topics: ["PyTorch / TensorFlow Architecture", "CNNs & Image Classification", "Transfer Learning with ResNet/VGG"] },
        { number: "06", title: "NLP, MLOps & Production Inference", description: "Text tokenization, embeddings, Hugging Face Transformers, FastAPI REST API packaging, Docker containers, and MLflow tracking.", duration: "2 Weeks", topics: ["Hugging Face NLP Pipelines", "Model Serving with FastAPI", "End-to-End MLOps Capstone Project"] },
      ],
    },
    skills: ["Python (NumPy, Pandas)", "Applied Statistics & Probability", "Exploratory Data Analysis (EDA)", "Supervised Machine Learning", "Ensemble Methods (XGBoost)", "Unsupervised Clustering & PCA", "Deep Learning with PyTorch", "Computer Vision (CNNs)", "Natural Language Processing (NLP)", "MLflow Experiment Tracking", "Model Serving with FastAPI", "Docker Containerization"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will analyze, build, and deploy as a professional Data Scientist:",
      items: ["Cleanse complex real-world datasets, impute missing values, and engineer predictive features", "Formulate data-driven hypotheses and validate them using rigorous statistical significance tests", "Train, evaluate, and tune high-accuracy machine learning and deep learning models", "Build NLP sentiment pipelines and computer vision image classifiers", "Package trained model artifacts into lightweight, high-throughput REST APIs using FastAPI", "Monitor model drift, log hyperparameter experiments, and maintain reproducibility with MLflow"],
    },
    projects: [
      { title: "Predictive Customer Churn & Retention Engine", difficulty: "Intermediate", type: "Classification Project", description: "Build an end-to-end classification pipeline using XGBoost and feature importance analysis to predict customer churn with 92% precision.", tools: ["Python", "Pandas", "Scikit-Learn", "XGBoost"] },
      { title: "Medical Image Diagnostic Classifier", difficulty: "Advanced", type: "Computer Vision Lab", description: "Train a Convolutional Neural Network (CNN) in PyTorch using transfer learning to detect anomalies in X-ray scans with high sensitivity.", tools: ["PyTorch", "Torchvision", "CNNs", "Transfer Learning"] },
      { title: "Financial Market Time-Series Forecaster", difficulty: "Intermediate", type: "Forecasting Lab", description: "Implement ARIMA, Prophet, and LSTM recurrent networks to forecast multi-period asset demand and volatility trends.", tools: ["Python", "Statsmodels", "LSTM", "Prophet"] },
      { title: "Production MLOps Pipeline & Model API", difficulty: "Advanced", type: "MLOps Capstone", description: "Package a trained NLP transformer model into a containerized FastAPI service with automated MLflow experiment tracking.", tools: ["FastAPI", "Docker", "MLflow", "Hugging Face"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From data wrangling and statistical modeling to high-impact Data Science and AI careers.",
      steps: [
        { number: "01", label: "Choose Your Path", title: "Data Scientist", description: "Target roles in machine learning, AI research, and predictive analytics." },
        { number: "02", label: "Build Hands-on Skills", title: "Jupyter Model Labs", description: "Write production Python code, train neural nets, and tune models." },
        { number: "03", label: "Build Your Portfolio", title: "Predictive AI Models", description: "Publish complete ML notebooks and interactive model APIs to GitHub." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive a verified Data Science & Machine Learning certification." },
      ],
      ctaText: "Start Learning Data Science",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-growth career tracks across AI labs, enterprise tech, finance, and healthcare.",
      roles: [
        { title: "Data Scientist", type: "Full-Time / Hybrid", description: "Apply statistical modeling and machine learning algorithms to solve complex business problems.", skills: ["Python", "Scikit-Learn", "Statistics", "Machine Learning"], salary: "₹8.0 - 18 LPA", growth: "+26% YoY" },
        { title: "Machine Learning Engineer", type: "Full-Time / Remote", description: "Engineer scalable training pipelines, optimize deep learning models, and deploy production APIs.", skills: ["PyTorch", "FastAPI", "Docker", "MLOps", "MLflow"], salary: "₹9.5 - 22 LPA", growth: "+32% YoY" },
        { title: "AI Research Associate", type: "Full-Time / On-Site", description: "Explore novel neural network architectures, NLP transformers, and generative modeling.", skills: ["Deep Learning", "NLP", "PyTorch", "Research Math"], salary: "₹8.5 - 20 LPA", growth: "+28% YoY" },
        { title: "Decision Science Analyst", type: "Full-Time / Hybrid", description: "Translate algorithmic predictions into strategic product decisions and executive business insights.", skills: ["Statistics", "A/B Testing", "SQL", "Data Storytelling"], salary: "₹7.0 - 15 LPA", growth: "+20% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete modern Data Science and Machine Learning ecosystem.",
      categories: [
        { name: "Core Python & Data", icon: "Code", tools: ["Python 3.11", "NumPy", "Pandas", "JupyterLab", "SciPy"] },
        { name: "Machine Learning", icon: "Layers", tools: ["Scikit-Learn", "XGBoost", "LightGBM", "Statsmodels", "Optuna"] },
        { name: "Deep Learning & AI", icon: "Bot", tools: ["PyTorch", "TensorFlow", "Keras", "Hugging Face Transformers"] },
        { name: "MLOps & Deployment", icon: "Activity", tools: ["MLflow", "FastAPI", "Docker", "Streamlit", "Git"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to excel in this Data Science program.",
      required: ["Basic programming familiarity in any language (Python preferred)", "High-school level algebra and basic mathematics comprehension"],
      recommended: ["Familiarity with basic statistics concepts (mean, median, standard deviation)", "Experience writing basic Python scripts or working in Jupyter Notebooks"],
    },
    certificationDetails: {
      heading: "Earn a Verified Data Science Credential",
      subtitle: "Validate your predictive modeling and machine learning depth with an industry-recognized certificate.",
      title: "Certified Data Science & Machine Learning Specialist",
      description: "Upon completing all hands-on modeling milestones and deploying your capstone MLOps pipeline, receive a verified digital credential showcasing your practical data science depth.",
      badgeTitle: "VERIFIED DATA SCIENTIST",
      benefits: ["Verifiable digital credential for LinkedIn and portfolio resumes", "Complete portfolio of 4 end-to-end ML projects published on GitHub", "Direct code reviews and feedback from senior data scientists", "Placement access to InGage's network of AI & analytics recruiters"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore AI research labs, Fortune 500 tech companies, and financial enterprises hiring Data Scientists.",
        "companies": [
            {
                "name": "Google AI & Research",
                "industry": "Machine Learning & AI",
                "initials": "GOOG"
            },
            {
                "name": "Microsoft Research",
                "industry": "Deep Learning & NLP",
                "initials": "MSFT"
            },
            {
                "name": "NVIDIA",
                "industry": "AI Compute & Deep Learning",
                "initials": "NVDA"
            },
            {
                "name": "Amazon",
                "industry": "Predictive ML & Recommendation",
                "initials": "AMZN"
            },
            {
                "name": "Meta AI",
                "industry": "Foundation Models & Vision",
                "initials": "META"
            },
            {
                "name": "IBM Watson",
                "industry": "Enterprise Data Science",
                "initials": "IBM"
            },
            {
                "name": "Deloitte",
                "industry": "AI & Decision Science",
                "initials": "DEL"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Enterprise Predictive AI",
                "initials": "TCS"
            }
        ]
    },
    faqItems: [
      { question: "Do I need a strong advanced mathematics background to take this course?", answer: "No advanced math degree is needed! We teach the essential practical statistics, linear algebra, and calculus concepts intuitively with real code examples and visual explanations." },
      { question: "Will we learn both classic Machine Learning and Deep Learning?", answer: "Yes! The curriculum covers classic ML (Regression, Trees, XGBoost, Clustering) followed by deep learning (Neural Networks, CNNs for computer vision, and NLP Transformers)." },
      { question: "How will I deploy the machine learning models I build?", answer: "You will package your trained models into high-speed REST APIs using FastAPI, containerize them with Docker, and deploy interactive demo web apps on Streamlit." },
      { question: "What tools and software will I need to install?", answer: "All code runs on standard Python environments, VS Code, and cloud Jupyter environments (Google Colab / Kaggle) requiring no expensive hardware." },
    ],
  },

  // 5. Software Testing Engineer
  "software-testing-engineer": {
    id: "software-testing-engineer",
    slug: "software-testing-engineer",
    title: "Software Testing & QA Automation",
    shortName: "QA",
    category: "Software Quality Assurance",
    badgeCode: "QA",
    themeColor: "#10b981",
    bgTint: "rgba(16, 185, 129, 0.08)",
    description: "Master modern software quality assurance, Selenium WebDriver, Cypress, Playwright, API automation with Postman, performance testing with JMeter, and CI/CD testing pipelines.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A comprehensive journey from manual testing and test design to modern web, API, and load automation frameworks.",
      modules: [
        { number: "01", title: "Manual Testing, SDLC & Agile Quality Assurance", description: "SDLC vs STLC, test planning, test case authoring, boundary value analysis, equivalence partitioning, and Jira bug tracking.", duration: "1.5 Weeks", topics: ["STLC Lifecycle & Test Case Design", "Defect Logging & Severity Matrix", "Jira & Agile Sprint Quality"] },
        { number: "02", title: "Java/Python Programming for Automation", description: "OOP concepts, classes, inheritance, polymorphism, collections, exception handling, and file I/O for test scripting.", duration: "2 Weeks", topics: ["OOP for Test Frameworks", "Collections & Data Structures", "Exception Handling in Test Loops"] },
        { number: "03", title: "Selenium WebDriver & TestNG Frameworks", description: "Locator strategies (XPath, CSS), dynamic waits, Page Object Model (POM), data-driven testing with Apache POI, and TestNG assertions.", duration: "2.5 Weeks", topics: ["Selenium WebDriver Locators", "Page Object Model (POM) Design", "Data-Driven Testing & TestNG"] },
        { number: "04", title: "Modern Web Testing (Cypress & Playwright)", description: "Next-gen headless test runners, component testing, auto-waiting, network intercepting/stubbing, and cross-browser execution.", duration: "2 Weeks", topics: ["Playwright Multi-Browser Suites", "Cypress Component Testing", "Network Mocking & Intercepts"] },
        { number: "05", title: "REST API Testing & Postman Automation", description: "HTTP request methods, status code assertions, JSON Schema validation, auth tokens, Newman CLI, and RestAssured frameworks.", duration: "2 Weeks", topics: ["Postman API Test Scripts", "JSON Schema Validation", "RestAssured Java API Framework"] },
        { number: "06", title: "Performance Testing & CI/CD Quality Gates", description: "Apache JMeter load testing, thread groups, response timers, Cucumber BDD framework, and GitHub Actions test pipelines.", duration: "2 Weeks", topics: ["JMeter Load & Stress Testing", "Cucumber BDD & Gherkin Syntax", "CI/CD Test Automation Capstone"] },
      ],
    },
    skills: ["Manual Test Case Design", "Selenium WebDriver", "Cypress & Playwright", "Page Object Model (POM)", "REST API Testing (Postman)", "RestAssured Framework", "Performance Testing (JMeter)", "Behavior-Driven Development (Cucumber)", "TestNG & JUnit", "Defect Tracking in Jira", "CI/CD Test Integration (Jenkins)", "SQL for Database Verification"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, automate, and execute as a certified Software Testing Engineer:",
      items: ["Design comprehensive manual test matrices, positive/negative test vectors, and edge cases", "Build robust, maintainable UI automation frameworks using Selenium and Playwright", "Validate backend microservices and REST APIs with automated Postman and RestAssured suites", "Execute high-concurrency performance benchmarks and isolate latency bottlenecks with JMeter", "Write Gherkin feature files and step definitions using Cucumber BDD frameworks", "Integrate automated regression suites into CI/CD pipelines to block defect leakage into production"],
    },
    projects: [
      { title: "Enterprise E-Commerce UI Automation Suite", difficulty: "Intermediate", type: "UI Automation", description: "Develop a complete Page Object Model automation framework covering registration, shopping cart, checkout, and payments.", tools: ["Playwright", "TypeScript", "TestNG", "Page Object Model"] },
      { title: "Banking REST API Automation Framework", difficulty: "Intermediate", type: "API Testing Lab", description: "Author automated API test suites validating JWT authorization, account transfers, input sanitization, and response payloads.", tools: ["Postman", "Newman", "RestAssured", "JSON Schema"] },
      { title: "High-Volume Black Friday Load & Stress Test", difficulty: "Advanced", type: "Performance Lab", description: "Simulate 5,000 concurrent user sessions on a web portal using Apache JMeter to diagnose CPU spikes and database lock contention.", tools: ["Apache JMeter", "Thread Groups", "Grafana", "HTTP Metrics"] },
      { title: "BDD Cucumber Regression Testing Pipeline", difficulty: "Intermediate", type: "BDD Automation", description: "Create human-readable Gherkin feature scenarios linked to automated step definitions integrated into GitHub Actions CI.", tools: ["Cucumber", "Selenium", "Java", "GitHub Actions"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From manual test methodologies to high-demand Automation Testing and QA Lead positions.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "QA Automation Engineer", description: "Target high-growth roles in software quality engineering and automation." },
        { number: "02", label: "Build Hands-on Skills", title: "Automation Framework Labs", description: "Write robust Selenium, Playwright, and Postman test scripts." },
        { number: "03", label: "Build Your Portfolio", title: "Enterprise Test Suites", description: "Publish structured POM test frameworks and CI workflows on GitHub." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized Software Testing & QA credential." },
      ],
      ctaText: "Start Learning Testing",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-demand career roles in software quality engineering, automation, and performance testing.",
      roles: [
        { title: "Software Development Engineer in Test (SDET)", type: "Full-Time / Hybrid", description: "Develop advanced test automation architectures, CI pipelines, and mock services.", skills: ["Playwright", "Selenium", "Java/Python", "API Testing"], salary: "₹6.5 - 15 LPA", growth: "+24% YoY" },
        { title: "QA Automation Engineer", type: "Full-Time / Remote", description: "Build and maintain automated web and API regression test suites across agile sprints.", skills: ["Selenium", "Cypress", "Postman", "TestNG"], salary: "₹5.5 - 12 LPA", growth: "+20% YoY" },
        { title: "API & Performance Testing Specialist", type: "Full-Time / Hybrid", description: "Execute high-throughput load tests, diagnose server bottlenecks, and validate API reliability.", skills: ["JMeter", "Postman", "RestAssured", "SQL"], salary: "₹6.0 - 14 LPA", growth: "+18% YoY" },
        { title: "Quality Assurance Lead", type: "Full-Time / On-Site", description: "Establish quality standards, manage test coverage strategies, and lead release sign-offs.", skills: ["Agile QA", "Test Strategy", "Jira", "CI/CD"], salary: "₹10.0 - 22 LPA", growth: "+22% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete modern testing and automation software toolkit.",
      categories: [
        { name: "Web UI Automation", icon: "Layers", tools: ["Selenium WebDriver", "Playwright", "Cypress", "Appium"] },
        { name: "API & Performance", icon: "Activity", tools: ["Postman", "Newman", "RestAssured", "Apache JMeter"] },
        { name: "Frameworks & BDD", icon: "Code", tools: ["TestNG", "JUnit", "Cucumber BDD", "Page Object Model"] },
        { name: "Management & CI", icon: "ShieldCheck", tools: ["Jira", "GitHub Actions", "Jenkins", "Git"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to ensure success in software testing and automation.",
      required: ["Basic computer usage and familiarity with standard web browser workflows", "Attention to detail and an analytical mindset for identifying software defects"],
      recommended: ["Basic knowledge of any programming language (Java, Python, or JavaScript)", "Familiarity with basic HTML tags and webpage elements"],
    },
    certificationDetails: {
      heading: "Earn a Verified Software Testing Credential",
      subtitle: "Validate your test automation depth with an industry-recognized certificate.",
      title: "Certified Software Testing & QA Automation Specialist",
      description: "Upon completing all web UI, API, and performance testing capstones, receive a cryptographically signed credential showcasing your comprehensive QA engineering proficiency.",
      badgeTitle: "VERIFIED QA AUTOMATION ENGINEER",
      benefits: ["Verifiable digital credential for LinkedIn and tech resumes", "Aligned with ISTQB Foundation Level knowledge domains", "Complete portfolio of 4 automated test repositories on GitHub", "Direct corporate placement opportunities across enterprise hiring partners"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore global digital consulting firms and tech enterprises hiring QA Automation Engineers & SDETs.",
        "companies": [
            {
                "name": "Cognizant",
                "industry": "Quality Engineering & Assurance",
                "initials": "CTS"
            },
            {
                "name": "Infosys",
                "industry": "Automated Testing & QA Labs",
                "initials": "INFY"
            },
            {
                "name": "Wipro",
                "industry": "Test Automation & Performance QA",
                "initials": "WIT"
            },
            {
                "name": "Capgemini",
                "industry": "Continuous Testing Solutions",
                "initials": "CAP"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Enterprise Quality Systems",
                "initials": "TCS"
            },
            {
                "name": "Accenture",
                "industry": "Digital Quality Assurance",
                "initials": "ACN"
            },
            {
                "name": "Qualcomm",
                "industry": "Systems Validation & Testing",
                "initials": "QCOM"
            },
            {
                "name": "IBM Systems",
                "industry": "Enterprise Test Engineering",
                "initials": "IBM"
            }
        ]
    },
    faqItems: [
      { question: "Is this course only for beginners or does it cover advanced automation?", answer: "The course starts with essential manual testing foundations, then rapidly transitions into advanced modern automation with Playwright, Selenium POM, API automation, and JMeter performance testing." },
      { question: "Do I need coding experience before taking this course?", answer: "No prior coding background is required. We teach Java/Python from the ground up with a dedicated focus on test automation scripting and OOP patterns." },
      { question: "Will I learn both Web and API automation?", answer: "Yes! You will automate web interfaces using Playwright/Selenium and backend REST APIs using Postman and RestAssured." },
      { question: "How does this course prepare me for SDET interviews?", answer: "You build 4 real-world test automation frameworks, practice locator writing on complex web apps, and undergo mock technical interviews reviewing testing algorithms and framework architecture." },
    ],
  },

  // 6. AI Application Developer
  "ai-application-developer": {
    id: "ai-application-developer",
    slug: "ai-application-developer",
    title: "AI Application Developer",
    shortName: "AI-DEV",
    category: "Generative AI & LLM Apps",
    badgeCode: "AI-DEV",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description: "Build intelligent enterprise applications powered by Generative AI, LLM chains with LangChain, Vector databases (Pinecone/Chroma), RAG pipelines, and autonomous AI agents.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A modern developer path from prompt engineering and LLM APIs to production RAG systems and autonomous AI agents.",
      modules: [
        { number: "01", title: "Foundation Models & LLM APIs", description: "LLM tokenization, temperature, top-p, context windows, OpenAI GPT-4o, and Google Gemini API integration.", duration: "1.5 Weeks", topics: ["Tokenization & Cost Optimization", "Gemini & OpenAI API Integration", "Streaming Responses & JSON Mode"] },
        { number: "02", title: "Prompt Engineering & Structured Outputs", description: "Few-shot prompting, chain-of-thought, system message design, Pydantic data validation, and function calling.", duration: "2 Weeks", topics: ["Few-Shot & Chain-of-Thought Prompts", "Pydantic Structured Output Parsers", "Function Calling & Tool Declarations"] },
        { number: "03", title: "LangChain & LlamaIndex Frameworks", description: "Composing prompt chains, LCEL (LangChain Expression Language), document loaders, text splitters, and indexes.", duration: "2 Weeks", topics: ["LangChain Expression Language (LCEL)", "Document Chunking Strategies", "LlamaIndex Knowledge Graphs"] },
        { number: "04", title: "Vector Databases & Semantic Search", description: "Dense text embeddings, cosine similarity, Pinecone, ChromaDB, hybrid BM25 + dense search, and contextual reranking.", duration: "2 Weeks", topics: ["Pinecone & ChromaDB Vector Stores", "Embedding Models (text-embedding-3)", "Hybrid Search & Cross-Encoder Reranking"] },
        { number: "05", title: "Production RAG (Retrieval Augmented Generation)", description: "Building multi-document Q&A systems, source citations, conversational memory, hallucination mitigation, and evaluation.", duration: "2.5 Weeks", topics: ["End-to-End RAG Pipelines", "Conversational Memory & State", "RAG Triad Evaluation with Ragas"] },
        { number: "06", title: "Autonomous AI Agents & Cloud Deployment", description: "ReAct framework, multi-agent collaboration (CrewAI/LangGraph), FastAPI microservices, and Streamlit interfaces.", duration: "2 Weeks", topics: ["LangGraph Multi-Agent Workflows", "FastAPI AI Microservice Deployment", "Enterprise AI Application Capstone"] },
      ],
    },
    skills: ["Prompt Engineering", "Google Gemini & OpenAI APIs", "LangChain & LCEL", "LlamaIndex", "Vector DBs (Pinecone, Chroma)", "Retrieval Augmented Generation (RAG)", "Autonomous Agents (LangGraph)", "Tool Execution & Function Calling", "FastAPI AI Microservices", "Streamlit UI Development", "Guardrails & Safety", "RAG Evaluation (Ragas)"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will architect, build, and deploy as a certified AI Application Developer:",
      items: ["Design robust prompt chains that reliably output structured, validated JSON data", "Build production Retrieval Augmented Generation (RAG) knowledge assistants with citations", "Implement autonomous multi-agent systems that coordinate to solve complex workflows", "Index enterprise documents into high-performance vector databases with hybrid retrieval", "Package LLM pipelines into scalable FastAPI microservices with streaming SSE support", "Enforce safety guardrails to eliminate prompt injections and hallucinated responses"],
    },
    projects: [
      { title: "Enterprise Knowledge Base RAG Assistant", difficulty: "Advanced", type: "RAG System", description: "Build an enterprise document search assistant with PDF chunking, Pinecone vector indexing, hybrid search, and exact page source citations.", tools: ["LangChain", "Pinecone", "Gemini 1.5", "FastAPI"] },
      { title: "Autonomous Research & Report Agent", difficulty: "Advanced", type: "AI Agent", description: "Develop a multi-agent system using LangGraph that searches the web, synthesizes findings, verifies facts, and exports structured reports.", tools: ["LangGraph", "Tavily Search API", "Python", "Streamlit"] },
      { title: "Customer Support AI with Function Calling", difficulty: "Intermediate", type: "Interactive AI", description: "Create an AI customer agent capable of checking order statuses and triggering database updates via validated tool function calls.", tools: ["OpenAI API", "Pydantic", "SQLite", "FastAPI"] },
      { title: "Multimodal Voice & Vision Analyzer", difficulty: "Intermediate", type: "Multimodal AI", description: "Build an application that accepts image and audio inputs, performing real-time visual inspection and speech transcription.", tools: ["Gemini 1.5 Flash", "Whisper", "Python", "Streamlit"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From prompt scripts to building production Generative AI applications and lucrative AI engineer roles.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "AI Application Developer", description: "Target high-demand engineering roles building Generative AI applications." },
        { number: "02", label: "Build Hands-on Skills", title: "LLM Framework Labs", description: "Write production LangChain, LangGraph, and RAG pipelines." },
        { number: "03", label: "Build Your Portfolio", title: "AI SaaS Applications", description: "Deploy full-stack AI assistants and agent workflows live on the cloud." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive a verified AI Application Developer certification." },
      ],
      ctaText: "Start Building AI Apps",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-paying career roles across Generative AI startups and enterprise innovation labs.",
      roles: [
        { title: "AI Application Developer", type: "Full-Time / Remote", description: "Build intelligent apps, LLM workflows, and vector search systems for enterprise products.", skills: ["LangChain", "OpenAI / Gemini", "Python", "RAG", "FastAPI"], salary: "₹9.0 - 22 LPA", growth: "+35% YoY" },
        { title: "Generative AI Engineer", type: "Full-Time / Hybrid", description: "Design multi-agent systems, prompt pipelines, and document intelligence architectures.", skills: ["LangGraph", "Vector DBs", "LlamaIndex", "FastAPI"], salary: "₹10.0 - 25 LPA", growth: "+38% YoY" },
        { title: "RAG & Search Engineer", type: "Full-Time / Hybrid", description: "Optimize dense vector indexing, hybrid search algorithms, and contextual document retrieval.", skills: ["Pinecone", "ChromaDB", "Embeddings", "Information Retrieval"], salary: "₹8.5 - 20 LPA", growth: "+30% YoY" },
        { title: "AI Product Engineer", type: "Full-Time / Remote", description: "Prototype and deploy user-facing AI applications with full-stack interfaces and cloud APIs.", skills: ["React", "FastAPI", "LLM APIs", "Streamlit"], salary: "₹8.0 - 18 LPA", growth: "+28% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete modern Generative AI and LLM developer ecosystem.",
      categories: [
        { name: "LLM APIs & Models", icon: "Bot", tools: ["Google Gemini 1.5", "OpenAI GPT-4o", "Anthropic Claude", "Ollama (Local LLMs)"] },
        { name: "Orchestration & Agents", icon: "Layers", tools: ["LangChain", "LlamaIndex", "LangGraph", "CrewAI"] },
        { name: "Vector Databases", icon: "Code", tools: ["Pinecone", "ChromaDB", "Qdrant", "pgvector"] },
        { name: "Deployment & UI", icon: "Activity", tools: ["FastAPI", "Streamlit", "Docker", "Pydantic"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to maximize your success in AI Application Development.",
      required: ["Working knowledge of Python programming (functions, data structures, APIs)", "Understanding of basic HTTP requests and JSON data formats"],
      recommended: ["Familiarity with basic web frameworks like FastAPI, Flask, or Express", "Basic understanding of what machine learning and language models do"],
    },
    certificationDetails: {
      heading: "Earn a Verified AI Application Developer Credential",
      subtitle: "Validate your Generative AI development capability with an industry-recognized certificate.",
      title: "Certified AI Application Developer Specialist",
      description: "Upon completing all RAG and multi-agent capstone projects, receive a cryptographically signed credential validating your ability to build production-grade Generative AI software.",
      badgeTitle: "VERIFIED AI APPLICATION DEVELOPER",
      benefits: ["Verifiable digital credential for LinkedIn and engineering resumes", "Portfolio of 4 production-grade GenAI projects published on GitHub", "Code reviews and architectural feedback from senior AI practitioners", "Direct placement opportunities across high-growth AI startups and enterprises"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore high-growth GenAI startups, product unicorns, and enterprise labs hiring AI Application Developers.",
        "companies": [
            {
                "name": "Microsoft",
                "industry": "Copilot & OpenAI Ecosystem",
                "initials": "MSFT"
            },
            {
                "name": "Google Cloud",
                "industry": "Gemini & Vertex AI Systems",
                "initials": "GCP"
            },
            {
                "name": "NVIDIA",
                "industry": "Generative AI & Inference",
                "initials": "NVDA"
            },
            {
                "name": "Amazon AWS",
                "industry": "Bedrock & Cloud GenAI",
                "initials": "AWS"
            },
            {
                "name": "Meta",
                "industry": "LLMs & Open AI Architectures",
                "initials": "META"
            },
            {
                "name": "Zoho",
                "industry": "AI Product Suite & SaaS",
                "initials": "ZOHO"
            },
            {
                "name": "IBM watsonx",
                "industry": "Enterprise LLM Solutions",
                "initials": "IBM"
            },
            {
                "name": "Accenture",
                "industry": "Generative AI Innovation",
                "initials": "ACN"
            }
        ]
    },
    faqItems: [
      { question: "Do I need to train my own AI models from scratch?", answer: "No. This course focuses on applied Generative AI — using state-of-the-art Foundation Models (Gemini, GPT-4o, open-source models) via APIs and frameworks like LangChain to build practical applications." },
      { question: "Will I learn how to build RAG (Retrieval Augmented Generation)?", answer: "Yes! RAG is a central focus. You will learn text chunking, embedding generation, vector indexing in Pinecone/Chroma, and hybrid retrieval with citations." },
      { question: "What is the difference between this and traditional machine learning?", answer: "Traditional ML focuses on training models from tabular data. AI Application Development focuses on leveraging LLMs, multi-agent frameworks, and vector search to build generative software products." },
      { question: "Do I get access to LLM API credits during the course?", answer: "Yes! You receive access to cloud sandboxes and API endpoints needed to run and test all course labs without additional out-of-pocket costs." },
    ],
  },

  // 7. Master Drive
  "master-drive": {
    id: "master-drive",
    slug: "master-drive",
    title: "Master Drive Career Acceleration",
    shortName: "DRIVE",
    category: "Career Acceleration & Placement",
    badgeCode: "DRIVE",
    themeColor: "#10b981",
    bgTint: "rgba(16, 185, 129, 0.08)",
    description: "Elite tech career accelerator covering advanced DSA problem solving, System Design (HLD/LLD), full-stack project architecture, resume engineering, and simulated technical hiring drives.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "An intensive bootcamp preparing candidates for technical hiring rounds at top product and service enterprises.",
      modules: [
        { number: "01", title: "DSA Core & Algorithmic Patterns", description: "Two pointers, sliding window, fast/slow pointers, binary search variations, recursion, and linked lists.", duration: "2 Weeks", topics: ["Sliding Window & Two Pointers", "Binary Search Variations", "Recursion & Backtracking"] },
        { number: "02", title: "Advanced Trees, Graphs & Dynamic Programming", description: "Binary Search Trees, Trie prefix trees, BFS/DFS graph traversals, Dijkstra, 1D and 2D dynamic programming.", duration: "2.5 Weeks", topics: ["Graph BFS/DFS & Shortest Path", "Trie & Disjoint Set Union", "1D & 2D Dynamic Programming"] },
        { number: "03", title: "High-Level System Design (HLD)", description: "Load balancing, distributed caching (Redis), database sharding, CAP theorem, message queues (Kafka), and CDN architectures.", duration: "2 Weeks", topics: ["Horizontal vs Vertical Scaling", "Redis Caching & Eviction Policies", "Kafka Event Streams & Message Queues"] },
        { number: "04", title: "Low-Level Design (LLD) & Clean Architecture", description: "SOLID design principles, Factory, Singleton, Observer patterns, schema design, and UML class diagrams.", duration: "2 Weeks", topics: ["SOLID Design Principles", "Creational & Behavioral Patterns", "Schema Normalization & Indexing"] },
        { number: "05", title: "Full-Stack Project Refactoring & Code Reviews", description: "Refactoring existing projects into enterprise-grade production architectures with CI/CD and unit testing.", duration: "1.5 Weeks", topics: ["Production Code Cleanups", "API Security & JWT Architecture", "GitHub Portfolio Polish"] },
        { number: "06", title: "Live Mock Technical Interviews & Placement Drives", description: "Timed coding assessments, 1-on-1 whiteboard interviews, STAR behavioral method, and direct corporate referral drives.", duration: "2 Weeks", topics: ["Live Coding Mock Rounds", "STAR Behavioral Framework", "Master Drive Placement Review"] },
      ],
    },
    skills: ["Data Structures & Algorithms (DSA)", "High-Level System Design (HLD)", "Low-Level Design (LLD)", "SOLID Principles & Patterns", "Live Coding Under Pressure", "Distributed Caching (Redis)", "Database Optimization & SQL", "Full-Stack Architecture", "Resume & LinkedIn Engineering", "Whiteboard Technical Communication", "Behavioral Interview Mastery", "Direct Placement Acumen"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will master and demonstrate as a Master Drive graduate:",
      items: ["Solve complex algorithmic challenges across arrays, strings, trees, graphs, and dynamic programming", "Architect distributed systems capable of handling millions of requests with low latency", "Design maintainable object-oriented software following clean architecture and SOLID principles", "Communicate technical solutions clearly and confidently during live whiteboard interview rounds", "Showcase an ATS-optimized technical resume and high-impact GitHub portfolio", "Ace corporate technical assessments and secure premium engineering job offers"],
    },
    projects: [
      { title: "Scalable URL Shortener Distributed System (HLD)", difficulty: "Advanced", type: "System Design Lab", description: "Architect a URL shortening system handling 100M daily clicks with base62 encoding, Redis caching, and database partitioning.", tools: ["System Design", "Redis", "Load Balancer", "PostgreSQL"] },
      { title: "Parking Lot Management System (LLD)", difficulty: "Intermediate", type: "Object-Oriented Design", description: "Implement a complete object-oriented low-level design in Java/Python using Strategy, Factory, and Observer design patterns.", tools: ["Java / Python", "Design Patterns", "SOLID", "UML"] },
      { title: "150+ Curated LeetCode DSA Portfolio", difficulty: "Advanced", type: "Algorithmic Showcase", description: "Complete and document clean solutions for 150 top-tier interview coding patterns with time/space complexity analyses.", tools: ["DSA", "LeetCode", "Git", "Markdown"] },
      { title: "Production Full-Stack SaaS Portfolio Showcase", difficulty: "Advanced", type: "Capstone Project", description: "Refactor and deploy a full-stack SaaS platform with authentication, automated tests, and Docker containerization ready for hiring panels.", tools: ["React", "Node.js", "Docker", "PostgreSQL"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From algorithmic preparation to clearing technical interviews and landing top engineering offers.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "Software Engineer", description: "Target premier product and technology companies." },
        { number: "02", label: "Build Hands-on Skills", title: "DSA & System Design Labs", description: "Solve live coding challenges and architect distributed systems." },
        { number: "03", label: "Build Your Portfolio", title: "Verified Codebases", description: "Showcase polished full-stack projects and design blueprints." },
        { number: "04", label: "Earn Your Credential", title: "Master Drive Credential", description: "Receive verified placement readiness certification." },
      ],
      ctaText: "Accelerate Your Career",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-paying software engineering positions across top tier tech companies.",
      roles: [
        { title: "Software Development Engineer (SDE I / II)", type: "Full-Time / On-Site", description: "Build scalable software features, optimize database queries, and write reliable production code.", skills: ["DSA", "Java/Python/C++", "System Design", "OOP"], salary: "₹8.0 - 20 LPA", growth: "+25% YoY" },
        { title: "Full Stack Engineer", type: "Full-Time / Remote", description: "Deliver end-to-end web applications, microservices, and interactive responsive user interfaces.", skills: ["React", "Node.js", "SQL", "Cloud Deployment"], salary: "₹7.5 - 18 LPA", growth: "+22% YoY" },
        { title: "Backend Systems Engineer", type: "Full-Time / Hybrid", description: "Design high-throughput APIs, distributed caching layers, and database transaction engines.", skills: ["System Design", "PostgreSQL", "Redis", "Kafka"], salary: "₹9.0 - 22 LPA", growth: "+28% YoY" },
        { title: "Technical Solutions Architect", type: "Full-Time / Hybrid", description: "Translate business requirements into scalable cloud architectures and engineering roadmaps.", skills: ["System Design", "Cloud Architecture", "HLD/LLD"], salary: "₹12.0 - 28 LPA", growth: "+24% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete technical problem solving and system design toolkit.",
      categories: [
        { name: "DSA & Problem Solving", icon: "Code", tools: ["LeetCode", "HackerRank", "Java / C++ / Python", "Complexity Profilers"] },
        { name: "System Design & Architecture", icon: "Layers", tools: ["Miro / Excalidraw", "Redis", "Kafka", "PostgreSQL Sharding"] },
        { name: "OOP & Clean Code", icon: "ShieldCheck", tools: ["SOLID Patterns", "Design Patterns", "SonarQube", "JUnit"] },
        { name: "Portfolio & Deployment", icon: "Activity", tools: ["GitHub Portfolios", "Docker", "AWS / Vercel", "ATS Resumes"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to make the most of the Master Drive program.",
      required: ["Basic programming ability in any language (Java, C++, Python, or JavaScript)", "Eagerness to participate in intensive problem solving and mock interviews"],
      recommended: ["Basic understanding of data structures like arrays, strings, and linked lists", "Final year students, fresh graduates, or working engineers seeking career advancement"],
    },
    certificationDetails: {
      heading: "Earn the InGage Master Drive Credential",
      subtitle: "Validate your engineering placement readiness with a verified credential recognized by corporate recruiters.",
      title: "Master Drive Technical Readiness Specialist",
      description: "Upon clearing the comprehensive coding assessment, system design presentation, and mock interview rounds, receive the prestigious InGage Master Drive Credential.",
      badgeTitle: "VERIFIED MASTER DRIVE GRADUATE",
      benefits: ["Verified digital credential recognized by top hiring partners", "Direct referrals into campus-to-corporate recruitment drives", "1-on-1 interview feedback and personalized resume review", "Access to InGage exclusive tech hiring network and alumni pool"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore premier technology enterprises and product innovators actively hiring Master Drive candidates.",
        "companies": [
            {
                "name": "Tata Consultancy Services",
                "industry": "Global Tech Hiring Drives",
                "initials": "TCS"
            },
            {
                "name": "Infosys",
                "industry": "Digital Engineering Drives",
                "initials": "INFY"
            },
            {
                "name": "Cognizant",
                "industry": "Software Product Engineering",
                "initials": "CTS"
            },
            {
                "name": "Wipro",
                "industry": "Technology Transformation",
                "initials": "WIT"
            },
            {
                "name": "Accenture",
                "industry": "Technology Strategy & Build",
                "initials": "ACN"
            },
            {
                "name": "Capgemini",
                "industry": "Digital Consulting & Delivery",
                "initials": "CAP"
            },
            {
                "name": "Amazon",
                "industry": "Software Development Hiring",
                "initials": "AMZN"
            },
            {
                "name": "Zoho",
                "industry": "SaaS Product Engineering",
                "initials": "ZOHO"
            }
        ]
    },
    faqItems: [
      { question: "Is this course only for experienced engineers or can freshers join?", answer: "Both! Freshers and final-year students gain the competitive edge needed for campus/off-campus placements, while working engineers prepare for career pivots and salary upgrades." },
      { question: "How many mock interviews are included?", answer: "Students participate in multiple 1-on-1 live mock technical interviews covering algorithmic coding, system design, and behavioral questions with seasoned tech leads." },
      { question: "Will my resume and GitHub portfolio be reviewed?", answer: "Yes! Every student receives personalized resume optimization for ATS filters and code review on their GitHub portfolio repositories." },
      { question: "What programming languages can I use for DSA?", answer: "You are free to use your preferred language of choice — Java, C++, Python, or JavaScript." },
    ],
  },

  // 8. Data Analyst
  "data-analyst": {
    id: "data-analyst",
    slug: "data-analyst",
    title: "Data Analyst & Business Intelligence",
    shortName: "DA",
    category: "Data Analytics & BI",
    badgeCode: "DA",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description: "Master business analytics, SQL data querying, Advanced Excel modeling, interactive Power BI & Tableau dashboards, and cloud analytics with Google BigQuery.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A practical learning path from SQL extraction and data cleaning to executive dashboards and cloud analytics.",
      modules: [
        { number: "01", title: "Business Analytics & Advanced Excel", description: "Formulas, XLOOKUP, pivot tables, data cleaning, What-If analysis, and Power Query ETL pipelines.", duration: "1.5 Weeks", topics: ["Advanced Excel Formulas & XLOOKUP", "Power Query ETL Automation", "Pivot Tables & Dynamic Charts"] },
        { number: "02", title: "SQL for Data Analysis & Extraction", description: "SELECT queries, multi-table JOINs, GROUP BY aggregations, subqueries, and window functions.", duration: "2.5 Weeks", topics: ["Multi-Table Relational JOINs", "Window Functions (RANK, LEAD, LAG)", "Common Table Expressions (CTEs)"] },
        { number: "03", title: "Exploratory Data Analysis with Python", description: "Pandas DataFrames, missing value imputation, outlier detection, and data visualization with Seaborn.", duration: "2 Weeks", topics: ["Pandas Data Wrangling", "Statistical Summary Metrics", "Seaborn & Matplotlib Plots"] },
        { number: "04", title: "Microsoft Power BI Dashboarding & DAX", description: "Star schema data modeling, calculated columns, DAX measures, time-intelligence formulas, and interactive reports.", duration: "2 Weeks", topics: ["Star Schema Data Modeling", "DAX Calculated Measures", "Interactive Visual Reports & Filters"] },
        { number: "05", title: "Tableau Enterprise Visual Analytics", description: "Calculated fields, parameters, Level of Detail (LOD) expressions, dual-axis charts, and visual storytelling.", duration: "2 Weeks", topics: ["LOD Expressions (FIXED, INCLUDE)", "Interactive Filters & Actions", "Executive Dashboard Storyboards"] },
        { number: "06", title: "Cloud Analytics with BigQuery & Capstone", description: "Petabyte-scale querying in Google BigQuery, partitioned tables, Looker Studio reporting, and end-to-end business capstone.", duration: "2 Weeks", topics: ["Google BigQuery Cloud SQL", "Looker Studio Live Dashboards", "End-to-End Business BI Capstone"] },
      ],
    },
    skills: ["SQL (PostgreSQL / MySQL)", "Advanced Excel & Power Query", "Microsoft Power BI", "DAX Formulas & Data Modeling", "Tableau Visual Analytics", "Python for EDA (Pandas)", "Google BigQuery Cloud SQL", "Looker Studio", "Business Metrics (CAC, LTV, Churn)", "Data Cleaning & Preprocessing", "Executive Storytelling", "A/B Testing Analysis"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will analyze, visualize, and present as a certified Data Analyst:",
      items: ["Extract and transform multi-table transactional data using complex SQL queries and window functions", "Cleanse raw messy datasets, handle null values, and standardize data pipelines with Power Query", "Build interactive, auto-refreshing executive dashboards in Microsoft Power BI and Tableau", "Calculate essential SaaS and e-commerce KPIs including churn rate, customer lifetime value, and cohort retention", "Execute petabyte-scale cloud analytics queries inside Google BigQuery", "Present data-driven recommendations and visual narratives directly to executive stakeholders"],
    },
    projects: [
      { title: "Executive Sales & Revenue KPI Dashboard", difficulty: "Intermediate", type: "Power BI Project", description: "Build an interactive Power BI dashboard tracking monthly recurring revenue, regional margins, and product sales with DAX measures.", tools: ["Power BI", "DAX", "Power Query", "Excel"] },
      { title: "Customer Lifetime Value (LTV) SQL Pipeline", difficulty: "Intermediate", type: "SQL Analytics Lab", description: "Write advanced PostgreSQL queries with CTEs and window functions to segment customer cohorts and calculate repurchase frequency.", tools: ["PostgreSQL", "SQL Window Functions", "CTEs"] },
      { title: "Healthcare Operational Analytics in Tableau", difficulty: "Intermediate", type: "Tableau Dashboard", description: "Design a Tableau storyboard visualizing patient wait times, bed occupancy rates, and treatment efficacy using LOD expressions.", tools: ["Tableau", "LOD Expressions", "Parameters"] },
      { title: "BigQuery Cloud E-Commerce Analytics Capstone", difficulty: "Advanced", type: "Cloud BI Capstone", description: "Analyze millions of e-commerce clickstream events in Google BigQuery and build live reporting dashboards in Looker Studio.", tools: ["Google BigQuery", "Looker Studio", "Cloud SQL"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From raw spreadsheets to enterprise business intelligence dashboards and data analyst careers.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "Data Analyst", description: "Target high-demand business intelligence and analytics roles." },
        { number: "02", label: "Build Hands-on Skills", title: "SQL & BI Tool Labs", description: "Write production SQL queries and design interactive Power BI dashboards." },
        { number: "03", label: "Build Your Portfolio", title: "Executive Dashboards", description: "Publish 4 real-world business case studies and interactive dashboards." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized Data Analytics certification." },
      ],
      ctaText: "Start Learning Analytics",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-growth career roles across finance, tech, healthcare, and retail sectors.",
      roles: [
        { title: "Data Analyst", type: "Full-Time / Hybrid", description: "Query enterprise databases, analyze operational metrics, and generate strategic reports.", skills: ["SQL", "Power BI", "Excel", "Data Cleaning"], salary: "₹5.5 - 12 LPA", growth: "+22% YoY" },
        { title: "Business Intelligence (BI) Developer", type: "Full-Time / Remote", description: "Architect star-schema data models, build enterprise Power BI dashboards, and maintain ETLs.", skills: ["Power BI", "DAX", "Tableau", "SQL Data Modeling"], salary: "₹6.5 - 14 LPA", growth: "+25% YoY" },
        { title: "Product Growth Analyst", type: "Full-Time / Hybrid", description: "Analyze user funnels, cohort retention, and feature engagement to guide product roadmaps.", skills: ["BigQuery", "A/B Testing", "Python", "Looker"], salary: "₹7.0 - 15 LPA", growth: "+24% YoY" },
        { title: "Financial Data Analyst", type: "Full-Time / On-Site", description: "Model financial forecasts, variance analysis, and cash flow projections for leadership.", skills: ["Advanced Excel", "SQL", "Tableau", "Forecasting"], salary: "₹6.0 - 13 LPA", growth: "+18% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete modern Business Intelligence and Analytics stack.",
      categories: [
        { name: "SQL & Databases", icon: "Layers", tools: ["PostgreSQL", "MySQL", "Google BigQuery", "Snowflake"] },
        { name: "BI & Visualization", icon: "Activity", tools: ["Microsoft Power BI", "Tableau", "Looker Studio", "Excel Charts"] },
        { name: "Spreadsheets & ETL", icon: "Code", tools: ["Advanced Excel", "Power Query", "DAX", "VBA Basics"] },
        { name: "Python & Analysis", icon: "ShieldCheck", tools: ["Python", "Pandas", "NumPy", "Seaborn"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to ensure success in Data Analytics.",
      required: ["Basic computer literacy and comfort working with numbers and spreadsheets", "Curiosity to explore business problems and discover trends in data"],
      recommended: ["Familiarity with basic Excel functions (SUM, AVERAGE, basic formulas)", "No prior programming experience required — we teach SQL and Python from scratch"],
    },
    certificationDetails: {
      heading: "Earn a Verified Data Analyst Credential",
      subtitle: "Validate your data querying and visualization proficiency with an industry-recognized certificate.",
      title: "Certified Data Analyst & Business Intelligence Specialist",
      description: "Upon delivering all business case study dashboards and passing the capstone review, receive a verifiable digital credential recognized by corporate recruiters.",
      badgeTitle: "VERIFIED DATA ANALYST",
      benefits: ["Verifiable digital credential for LinkedIn and professional resumes", "Complete portfolio of 4 interactive dashboards hosted online", "Hands-on experience across both Microsoft Power BI and Tableau", "Direct access to InGage's hiring partner recruitment network"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore top consulting, tech, e-commerce, and financial institutions hiring Data Analysts & BI Developers.",
        "companies": [
            {
                "name": "Deloitte",
                "industry": "Business Analytics & BI",
                "initials": "DEL"
            },
            {
                "name": "Amazon",
                "industry": "Operations & Business Analytics",
                "initials": "AMZN"
            },
            {
                "name": "Google",
                "industry": "Product & Growth Analytics",
                "initials": "GOOG"
            },
            {
                "name": "Microsoft",
                "industry": "Power BI & Cloud Analytics",
                "initials": "MSFT"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Enterprise Business Intelligence",
                "initials": "TCS"
            },
            {
                "name": "Accenture",
                "industry": "Data Strategy & Analytics",
                "initials": "ACN"
            },
            {
                "name": "Infosys",
                "industry": "Enterprise Analytics Solutions",
                "initials": "INFY"
            },
            {
                "name": "Wipro",
                "industry": "Data Operations & Insights",
                "initials": "WIT"
            }
        ]
    },
    faqItems: [
      { question: "Do I need coding experience to become a Data Analyst?", answer: "No! Data analytics focuses primarily on SQL, Advanced Excel, Power BI, and Tableau. We teach SQL and introductory Python from absolute basics with practical examples." },
      { question: "Will I learn both Power BI and Tableau in this course?", answer: "Yes! You will build complete real-world dashboards in both Microsoft Power BI (including DAX modeling) and Tableau (including LOD expressions)." },
      { question: "How will my portfolio dashboards be showcased to employers?", answer: "You will publish live interactive Power BI and Tableau Public dashboard links along with documented SQL case studies on your GitHub portfolio." },
      { question: "Is this course aligned with any industry certifications?", answer: "Yes, the curriculum aligns directly with the knowledge domains of the Microsoft PL-300 Power BI Data Analyst certification and Google Data Analytics standards." },
    ],
  },

  // 9. DB Administrator
  "db-administrator": {
    id: "db-administrator",
    slug: "db-administrator",
    title: "Database Administration (DBA)",
    shortName: "DBA",
    category: "Database Engineering & Administration",
    badgeCode: "DBA",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description: "Master enterprise database administration, SQL query tuning, PostgreSQL & MySQL clustering, MongoDB NoSQL, high-availability replication, backup/recovery, and cloud database architectures.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A deep technical path from relational internals and query optimization to high-availability clustering and disaster recovery.",
      modules: [
        { number: "01", title: "RDBMS Architecture & Engine Internals", description: "Write-Ahead Logging (WAL), buffer pool allocation, page structures, ACID concurrency controls, and transaction isolation levels.", duration: "1.5 Weeks", topics: ["WAL Logs & Buffer Pool Management", "ACID & MVCC Concurrency", "Page Layout & Storage Structures"] },
        { number: "02", title: "PostgreSQL & MySQL Server Administration", description: "Server deployment, configuration tuning (postgresql.conf / my.cnf), connection pooling (pgBouncer), and security hardening.", duration: "2 Weeks", topics: ["PostgreSQL & MySQL Configuration", "Connection Pooling with pgBouncer", "User Privileges, Roles & SSL"] },
        { number: "03", title: "Query Optimization & Advanced Indexing", description: "EXPLAIN ANALYZE execution plan breakdown, B-Tree, GIN, GiST, BRIN index types, query rewriting, and vacuuming maintenance.", duration: "2.5 Weeks", topics: ["EXPLAIN ANALYZE Execution Plans", "B-Tree, GIN & Partial Indexes", "Autovacuum & Table Bloat Management"] },
        { number: "04", title: "High Availability & Replication Topologies", description: "Streaming replication, master-standby setups, synchronous vs asynchronous replication, read replicas, and Patroni failover.", duration: "2 Weeks", topics: ["Streaming Physical Replication", "Read Replicas & Load Distribution", "Automatic Failover with Patroni"] },
        { number: "05", title: "Backup, Restore & Disaster Recovery", description: "Logical backups (pg_dump), physical binary snapshots, WAL archiving, Point-in-Time Recovery (PITR), and disaster recovery drills.", duration: "2 Weeks", topics: ["Point-in-Time Recovery (PITR)", "WAL Archiving & Basebackups", "Disaster Recovery Drill Protocols"] },
        { number: "06", title: "Cloud Databases, NoSQL & Capstone", description: "Managing Cloud SQL, Amazon RDS, MongoDB replica sets, Redis caching tiers, and enterprise database capstone deployment.", duration: "2 Weeks", topics: ["Cloud SQL & Amazon RDS Management", "MongoDB NoSQL Replica Sets", "High-Availability DBA Capstone Project"] },
      ],
    },
    skills: ["PostgreSQL Administration", "MySQL Server Management", "Query Plan Tuning (EXPLAIN)", "Advanced Indexing (B-Tree, GIN)", "High Availability & Replication", "Point-in-Time Recovery (PITR)", "Connection Pooling (pgBouncer)", "MongoDB Replica Sets", "Redis In-Memory Caching", "Cloud DBs (Cloud SQL / RDS)", "Database Security & Hardening", "Disaster Recovery Planning"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, configure, and maintain as an enterprise Database Administrator:",
      items: ["Install, configure, and patch production PostgreSQL, MySQL, and MongoDB server instances", "Diagnose slow queries using EXPLAIN ANALYZE and implement optimal index strategies", "Architect master-standby streaming replication clusters with automatic failover", "Configure continuous WAL archiving and execute Point-in-Time Recovery (PITR) during incidents", "Implement strict role-based access control, data encryption at rest, and audit logging", "Migrate on-prem database workloads to managed cloud databases like Cloud SQL and Amazon RDS"],
    },
    projects: [
      { title: "High-Availability PostgreSQL Cluster with Failover", difficulty: "Advanced", type: "HA Cluster Lab", description: "Deploy a multi-node PostgreSQL cluster with streaming replication, pgBouncer connection pooling, and automatic Patroni failover.", tools: ["PostgreSQL", "Patroni", "pgBouncer", "Linux"] },
      { title: "Production Slow Query Diagnostics & Index Tuning", difficulty: "Intermediate", type: "Performance Lab", description: "Profile a 50GB database workload with pg_stat_statements, optimize execution plans, and reduce query latency by 80%.", tools: ["EXPLAIN ANALYZE", "GIN Indexes", "pg_stat_statements"] },
      { title: "Automated Point-in-Time Recovery (PITR) Pipeline", difficulty: "Intermediate", type: "Backup & DR Lab", description: "Configure automated WAL archiving to S3/Cloud Storage and execute a timed disaster recovery restoration to an exact second.", tools: ["WAL-G", "pg_dump", "AWS S3 / GCP Storage"] },
      { title: "Cloud Database Migration to Managed Cloud SQL", difficulty: "Intermediate", type: "Cloud DB Lab", description: "Perform a zero-downtime database migration from an on-premise PostgreSQL instance to managed Google Cloud SQL.", tools: ["Google Cloud SQL", "Database Migration Service", "SSL"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From database fundamentals to enterprise database administration and cloud data infrastructure roles.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "Database Administrator", description: "Target mission-critical database administration and data infrastructure roles." },
        { number: "02", label: "Build Hands-on Skills", title: "Database Cluster Labs", description: "Configure real PostgreSQL clusters, write index optimizations, and run failover drills." },
        { number: "03", label: "Build Your Portfolio", title: "Production Architectures", description: "Document high-availability database cluster blueprints on GitHub." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized Database Administration certification." },
      ],
      ctaText: "Start DBA Mastery",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-paying database administration and data infrastructure roles across enterprise tech.",
      roles: [
        { title: "Database Administrator (DBA)", type: "Full-Time / On-Site", description: "Manage database integrity, uptime, replication, security, and disaster recovery.", skills: ["PostgreSQL", "MySQL", "Replication", "PITR", "Linux"], salary: "₹6.5 - 15 LPA", growth: "+18% YoY" },
        { title: "Cloud Database Engineer", type: "Full-Time / Remote", description: "Architect and automate managed database instances on Google Cloud SQL, Amazon RDS, and Aurora.", skills: ["Cloud SQL", "RDS", "Terraform", "PostgreSQL"], salary: "₹8.0 - 18 LPA", growth: "+24% YoY" },
        { title: "Database Performance Tuning Specialist", type: "Full-Time / Hybrid", description: "Analyze query bottlenecks, optimize storage indexes, and resolve database concurrency issues.", skills: ["EXPLAIN", "Index Tuning", "pgBouncer", "SQL"], salary: "₹8.5 - 19 LPA", growth: "+20% YoY" },
        { title: "NoSQL & Data Infrastructure Engineer", type: "Full-Time / Remote", description: "Administer high-throughput MongoDB clusters, Redis caching layers, and distributed key-value stores.", skills: ["MongoDB", "Redis", "Cassandra", "Sharding"], salary: "₹7.5 - 16 LPA", growth: "+22% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the complete enterprise database administration toolkit.",
      categories: [
        { name: "Relational Engines", icon: "Layers", tools: ["PostgreSQL 16", "MySQL 8", "Oracle DB Basics", "SQLite"] },
        { name: "NoSQL & Caching", icon: "Activity", tools: ["MongoDB", "Redis", "Elasticsearch", "Cassandra Basics"] },
        { name: "Management & HA", icon: "Code", tools: ["pgAdmin 4", "pgBouncer", "Patroni", "DataGrip", "DBeaver"] },
        { name: "Cloud & Backup", icon: "ShieldCheck", tools: ["Google Cloud SQL", "Amazon RDS", "WAL-G", "pg_dump"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to ensure success in Database Administration.",
      required: ["Basic familiarity with SQL queries (SELECT, INSERT, UPDATE, DELETE)", "Comfortable using basic terminal / command-line instructions"],
      recommended: ["Basic understanding of Linux operating system concepts and file systems", "Foundational knowledge of client-server software architectures"],
    },
    certificationDetails: {
      heading: "Earn a Verified Database Administrator Credential",
      subtitle: "Validate your database reliability and optimization expertise with an industry-recognized certificate.",
      title: "Certified Database Administrator & Engineering Specialist",
      description: "Upon completing all database clustering, query tuning, and disaster recovery capstones, receive a cryptographically signed credential showcasing your DBA engineering capabilities.",
      badgeTitle: "VERIFIED DATABASE ADMINISTRATOR",
      benefits: ["Verifiable digital credential for LinkedIn and technical resumes", "Aligned with PostgreSQL Certified Engineer and Cloud DBA standards", "Complete portfolio of 4 database administration architectures on GitHub", "Direct placement connections to enterprise data infrastructure teams"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore enterprise tech providers, cloud databases, and financial systems hiring Database Administrators.",
        "companies": [
            {
                "name": "Oracle",
                "industry": "Enterprise Database Systems",
                "initials": "ORCL"
            },
            {
                "name": "Microsoft Azure",
                "industry": "SQL Server & Cloud Databases",
                "initials": "MSFT"
            },
            {
                "name": "Amazon AWS",
                "industry": "RDS, Aurora & DynamoDB",
                "initials": "AWS"
            },
            {
                "name": "IBM",
                "industry": "Db2 & Cloud Data Management",
                "initials": "IBM"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Enterprise DBA & High Availability",
                "initials": "TCS"
            },
            {
                "name": "Cognizant",
                "industry": "Cloud DB Migrations & SRE",
                "initials": "CTS"
            },
            {
                "name": "Wipro",
                "industry": "Data Infrastructure Operations",
                "initials": "WIT"
            },
            {
                "name": "Infosys",
                "industry": "Database Optimization & Clustering",
                "initials": "INFY"
            }
        ]
    },
    faqItems: [
      { question: "Which databases are covered in this course?", answer: "We focus heavily on PostgreSQL (the industry standard open-source enterprise database), MySQL, and modern NoSQL engines like MongoDB and Redis." },
      { question: "Will I learn how to tune slow SQL queries?", answer: "Yes! Query plan optimization with EXPLAIN ANALYZE, indexing strategies (B-Tree, GIN, Partial), and memory parameter tuning are core modules of the program." },
      { question: "Do we practice real disaster recovery scenarios?", answer: "Yes. You will simulate server outages, perform Point-in-Time Recovery (PITR) to recover from simulated data corruption, and test automated cluster failover." },
      { question: "Does the course cover cloud databases?", answer: "Yes! You will deploy and administer Google Cloud SQL, Amazon RDS, configure read replicas, and perform cloud database migrations." },
    ],
  },

  // 10. Full Stack Developer
  "full-stack-developer": {
    id: "full-stack-developer",
    slug: "full-stack-developer",
    title: "Full Stack Web Development",
    shortName: "FSD",
    category: "Full Stack Web Development",
    badgeCode: "FSD",
    themeColor: "#2563eb",
    bgTint: "rgba(37, 99, 235, 0.08)",
    description: "Build production-grade full-stack web applications using React, TypeScript, Node.js, Express, PostgreSQL, MongoDB, REST/GraphQL APIs, and cloud deployments.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A modern full-stack journey from frontend React interfaces and TypeScript to Node.js microservices and cloud deployments.",
      modules: [
        { number: "01", title: "Modern JavaScript (ES6+) & TypeScript Core", description: "Async/await, promises, closures, destructuring, TypeScript types, interfaces, generics, and type narrowing.", duration: "1.5 Weeks", topics: ["ES6+ Modern Syntax & Closures", "TypeScript Types & Interfaces", "Generics & Utility Types"] },
        { number: "02", title: "React Architecture, Hooks & State", description: "Component composition, useState, useEffect, custom hooks, context API, and Zustand / Redux Toolkit state management.", duration: "2.5 Weeks", topics: ["React Hooks & Custom Hooks", "Zustand State Management", "TailwindCSS & Responsive UI"] },
        { number: "03", title: "Node.js & Express REST API Architecture", description: "Node event loop, Express routing, middleware, request validation with Zod, error handling, and API security headers.", duration: "2 Weeks", topics: ["Express Routing & Middleware", "Zod Request Validation", "REST API Design Best Practices"] },
        { number: "04", title: "Databases with PostgreSQL, MongoDB & Prisma", description: "Relational data modeling with PostgreSQL, Prisma ORM, migrations, transactions, and MongoDB NoSQL with Mongoose.", duration: "2 Weeks", topics: ["PostgreSQL Schema Modeling", "Prisma ORM & Migrations", "MongoDB Document Collections"] },
        { number: "05", title: "Authentication, WebSockets & Security", description: "JWT tokens with HTTP-only cookies, OAuth2 Google login, bcrypt password hashing, and real-time Socket.io communication.", duration: "2 Weeks", topics: ["JWT Auth & Refresh Tokens", "OAuth2 Social Login", "Real-Time WebSockets (Socket.io)"] },
        { number: "06", title: "Testing, Docker & Cloud Deployment Capstone", description: "Unit testing with Jest, React Testing Library, Docker containerization, Vercel/Render deployments, and SaaS capstone.", duration: "2 Weeks", topics: ["Jest & React Testing Library", "Docker Containerization", "Full-Stack SaaS Capstone Project"] },
      ],
    },
    skills: ["React & Component Architecture", "TypeScript Type Safety", "TailwindCSS Responsive UI", "State Management (Zustand/Redux)", "Node.js & Express APIs", "PostgreSQL & Prisma ORM", "MongoDB & Mongoose", "JWT & OAuth2 Authentication", "Real-Time WebSockets", "Jest & Integration Testing", "Docker Containerization", "Cloud Deployment (Vercel/Render)"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, code, and deploy as a certified Full Stack Developer:",
      items: ["Build responsive, accessible user interfaces in React and TypeScript with TailwindCSS", "Architect scalable REST and real-time WebSocket backend microservices in Node.js", "Design normalized PostgreSQL database schemas and execute safe Prisma migrations", "Implement secure authentication with JWT refresh tokens, bcrypt, and OAuth2", "Write comprehensive unit and integration tests using Jest and React Testing Library", "Containerize full-stack applications with Docker and deploy them to production cloud environments"],
    },
    projects: [
      { title: "Collaborative Project Workspace & Task Board", difficulty: "Advanced", type: "Full Stack Project", description: "Build a Trello/Notion clone with drag-and-drop task boards, real-time WebSocket updates, user roles, and team workspaces.", tools: ["React", "TypeScript", "Node.js", "Socket.io", "PostgreSQL"] },
      { title: "Multi-Tenant E-Commerce SaaS with Stripe Payments", difficulty: "Advanced", type: "Production SaaS", description: "Create an e-commerce platform with product catalogs, shopping cart, Stripe payment checkout, and merchant order management.", tools: ["Next.js", "Prisma ORM", "Stripe API", "TailwindCSS"] },
      { title: "Real-Time Chat & Direct Messaging Application", difficulty: "Intermediate", type: "WebSockets Lab", description: "Develop an instant messaging application with room channels, typing indicators, read receipts, and file attachments.", tools: ["React", "Express", "Socket.io", "MongoDB"] },
      { title: "Developer Portfolio & Blog Platform with Markdown", difficulty: "Intermediate", type: "Content Platform", description: "Create a fast, SEO-optimized developer blog platform with dynamic MDX parsing, syntax highlighting, and comment threads.", tools: ["React", "Node.js", "PostgreSQL", "Docker"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From frontend components and backend APIs to full-stack web applications and software engineering careers.",
      steps: [
        { number: "01", label: "Choose Your Path", title: "Full Stack Developer", description: "Target versatile software development roles across frontend and backend." },
        { number: "02", label: "Build Hands-on Skills", title: "Full Stack Labs", description: "Write clean React, TypeScript, Node.js, and SQL codebases." },
        { number: "03", label: "Build Your Portfolio", title: "Production SaaS Apps", description: "Deploy 4 full-stack applications live on production cloud domains." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized Full Stack Web Developer certification." },
      ],
      ctaText: "Start Full Stack Mastery",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-demand career roles across tech startups, digital agencies, and enterprise software firms.",
      roles: [
        { title: "Full Stack Developer", type: "Full-Time / Remote", description: "Build end-to-end web applications, scalable backend APIs, and interactive frontend interfaces.", skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Docker"], salary: "₹6.5 - 16 LPA", growth: "+25% YoY" },
        { title: "Frontend Engineer (React / TypeScript)", type: "Full-Time / Hybrid", description: "Specialize in crafting fast, accessible, and responsive user experiences with modern state libraries.", skills: ["React", "TypeScript", "TailwindCSS", "Next.js"], salary: "₹6.0 - 14 LPA", growth: "+22% YoY" },
        { title: "Backend API Engineer (Node.js)", type: "Full-Time / Remote", description: "Design high-performance REST APIs, database schemas, authentication, and microservices.", skills: ["Node.js", "Express", "Prisma", "PostgreSQL", "Redis"], salary: "₹7.0 - 15 LPA", growth: "+24% YoY" },
        { title: "Software Engineer (Product)", type: "Full-Time / Hybrid", description: "Ship production features end-to-end for fast-growing SaaS products and consumer applications.", skills: ["Full Stack", "Testing", "Git", "CI/CD"], salary: "₹7.5 - 18 LPA", growth: "+26% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the modern Full Stack developer ecosystem.",
      categories: [
        { name: "Frontend Stack", icon: "Layers", tools: ["React 18", "TypeScript", "TailwindCSS", "Zustand", "Vite"] },
        { name: "Backend Stack", icon: "Code", tools: ["Node.js", "Express", "Zod", "Socket.io", "GraphQL Basics"] },
        { name: "Databases & ORM", icon: "Activity", tools: ["PostgreSQL", "MongoDB", "Prisma ORM", "Mongoose", "Redis"] },
        { name: "DevOps & Testing", icon: "ShieldCheck", tools: ["Docker", "Jest", "Git & GitHub", "Vercel", "Render"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended background to ensure a smooth learning journey.",
      required: ["Basic understanding of HTML, CSS, and general programming logic", "Curiosity and commitment to building real web applications"],
      recommended: ["Familiarity with basic JavaScript syntax (variables, functions, loops)", "No prior backend or database experience required — taught from fundamentals"],
    },
    certificationDetails: {
      heading: "Earn a Verified Full Stack Developer Credential",
      subtitle: "Validate your end-to-end web engineering capability with an industry-recognized certificate.",
      title: "Certified Full Stack Web Development Specialist",
      description: "Upon building and deploying all full-stack applications and passing the capstone code review, receive a verifiable digital credential showcasing your engineering proficiency.",
      badgeTitle: "VERIFIED FULL STACK DEVELOPER",
      benefits: ["Verifiable digital credential for LinkedIn and engineering portfolios", "Complete portfolio of 4 full-stack applications deployed live on the web", "Code reviews and architectural guidance from senior full-stack engineers", "Direct access to InGage's network of startup and enterprise hiring partners"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore product unicorns, software leaders, and SaaS companies hiring Full Stack Web Developers.",
        "companies": [
            {
                "name": "Microsoft",
                "industry": "Full Stack Web & Cloud Services",
                "initials": "MSFT"
            },
            {
                "name": "Amazon",
                "industry": "E-Commerce & Scalable Web Apps",
                "initials": "AMZN"
            },
            {
                "name": "Google",
                "industry": "Web Technologies & Platforms",
                "initials": "GOOG"
            },
            {
                "name": "Zoho",
                "industry": "SaaS Web Applications",
                "initials": "ZOHO"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "Full Stack Digital Solutions",
                "initials": "TCS"
            },
            {
                "name": "Infosys",
                "industry": "Modern React & Node Services",
                "initials": "INFY"
            },
            {
                "name": "Cognizant",
                "industry": "Digital Engineering & APIs",
                "initials": "CTS"
            },
            {
                "name": "Accenture",
                "industry": "Custom Web Application Build",
                "initials": "ACN"
            }
        ]
    },
    faqItems: [
      { question: "Is this course up to date with modern industry standards?", answer: "Yes! We teach the modern 2026 tech stack: React with TypeScript, Vite, TailwindCSS, Zustand state management, Node.js with Zod validation, and Prisma ORM with PostgreSQL." },
      { question: "Will I learn both frontend and backend development?", answer: "Yes! You learn to build responsive user interfaces on the frontend, robust REST APIs on the backend, and integrate database persistence and authentication." },
      { question: "Will my projects be deployed live on the internet?", answer: "Yes! Every single project is deployed live on cloud hosting platforms (Vercel, Render, Railway) with working live links to include in your resume." },
      { question: "How does this course prepare me for developer job interviews?", answer: "You will practice live coding rounds, review JavaScript event loop and TypeScript nuances, and walk through real full-stack architecture interview questions." },
    ],
  },

  // 11. IoT & Embedded System Developer
  "iot-embedded-system-developer": {
    id: "iot-embedded-system-developer",
    slug: "iot-embedded-system-developer",
    title: "IoT & Embedded System Development",
    shortName: "IOT",
    category: "Embedded Systems & IoT",
    badgeCode: "IOT",
    themeColor: "#10b981",
    bgTint: "rgba(16, 185, 129, 0.08)",
    description: "Design connected smart devices, firmware in Embedded C/C++, ARM Cortex & ESP32 programming, sensor telemetry, FreeRTOS task scheduling, MQTT protocols, and IoT cloud platforms.",
    modulesSection: {
      heading: "Programs & Learning Paths",
      subtitle: "A hands-on journey from microcontroller firmware and sensor buses to real-time OS multitasking and IoT cloud connectivity.",
      modules: [
        { number: "01", title: "Embedded C & Microcontroller Architecture", description: "Registers, memory mapping, bit manipulation, pointers, compilation toolchains, and GPIO digital input/output.", duration: "1.5 Weeks", topics: ["Embedded C & Bitwise Operations", "Microcontroller Memory & Registers", "GPIO Pin Control & Interrupts"] },
        { number: "02", title: "Hardware Peripherals & Communication Buses", description: "Analog-to-Digital Converters (ADC), hardware timers, PWM motor control, I2C, SPI, and UART serial communication.", duration: "2.5 Weeks", topics: ["I2C & SPI Serial Protocols", "Hardware Timers & PWM Generation", "ADC Sampling & Analog Sensors"] },
        { number: "03", title: "ESP32 & ARM Cortex Programming", description: "ESP-IDF and Arduino frameworks, dual-core architecture, flash memory partitioning, and low-power sleep modes.", duration: "2 Weeks", topics: ["ESP32 Dual-Core Architecture", "Deep Sleep & Power Optimization", "Flash Storage & NVS Parameters"] },
        { number: "04", title: "Real-Time Operating Systems (FreeRTOS)", description: "Multitasking, task priorities, queues, semaphores, mutexes, software timers, and deterministic scheduling.", duration: "2 Weeks", topics: ["FreeRTOS Tasks & Priorities", "Queues & Inter-Task Messaging", "Mutexes & Resource Protection"] },
        { number: "05", title: "Wireless IoT Protocols & Telemetry (MQTT/BLE)", description: "WiFi networking on microcontrollers, Bluetooth Low Energy (BLE) GATT servers, MQTT brokers, and JSON payloads.", duration: "2 Weeks", topics: ["MQTT Publish-Subscribe Architecture", "BLE Services, Characteristics & GATT", "TLS Encrypted IoT Payloads"] },
        { number: "06", title: "IoT Cloud Dashboards, Edge AI & Capstone", description: "Connecting hardware to AWS IoT Core / GCP IoT, building telemetry dashboards, TinyML edge inference, and industrial capstone.", duration: "2 Weeks", topics: ["AWS IoT Core / GCP IoT Integration", "Real-Time Telemetry Dashboards", "Industrial Smart IoT Capstone"] },
      ],
    },
    skills: ["Embedded C & C++", "Microcontroller Registers & GPIO", "I2C, SPI & UART Protocols", "ESP32 & ARM Cortex", "FreeRTOS Task Scheduling", "MQTT & HTTP IoT Protocols", "Bluetooth Low Energy (BLE)", "Sensor & Actuator Interfacing", "Power Optimization & Sleep Modes", "AWS IoT / GCP IoT Integration", "Edge Computing with Raspberry Pi", "Hardware Debugging & Oscilloscopes"],
    responsibilitiesSection: {
      heading: "Key Responsibilities & Outcomes",
      subtitle: "What you will design, program, and deploy as a certified IoT & Embedded Systems Developer:",
      items: ["Write memory-efficient firmware in Embedded C for ARM Cortex and ESP32 microcontrollers", "Interface digital sensors and actuators using standard I2C, SPI, and UART communication buses", "Implement deterministic multitasking applications using FreeRTOS tasks, queues, and mutexes", "Develop wireless telemetry transmission over WiFi and BLE using lightweight MQTT protocols", "Connect physical devices securely to AWS IoT Core and build real-time cloud monitoring dashboards", "Optimize hardware power consumption using deep sleep modes for battery-powered smart sensors"],
    },
    projects: [
      { title: "Industrial Environmental Sensor Telemetry Node", difficulty: "Intermediate", type: "Hardware Project", description: "Design an ESP32 firmware node reading temperature, humidity, and gas sensors over I2C, streaming live data via MQTT over WiFi.", tools: ["ESP32", "Embedded C", "I2C Sensors", "MQTT"] },
      { title: "FreeRTOS Smart Vehicle Telematics Controller", difficulty: "Advanced", type: "RTOS Lab", description: "Implement a multitasking FreeRTOS system handling speed sensor inputs, motor PWM control, and emergency brake interrupts.", tools: ["FreeRTOS", "STM32 / ESP32", "PWM", "Semaphores"] },
      { title: "BLE Smart Health Tracker Peripheral", difficulty: "Intermediate", type: "Wireless Lab", description: "Create a Bluetooth Low Energy (BLE) wearable peripheral advertising heart-rate GATT services to smartphone companion apps.", tools: ["ESP32 BLE", "GATT Server", "Embedded C++"] },
      { title: "Cloud-Connected Smart Energy Monitoring Gateway", difficulty: "Advanced", type: "IoT Cloud Capstone", description: "Build an industrial smart energy monitoring gateway transmitting encrypted power metrics to AWS IoT Core with dashboard alerts.", tools: ["AWS IoT Core", "ESP32", "FreeRTOS", "Cloud Dashboards"] },
    ],
    careerFlow: {
      heading: "COMPLETE YOUR CAREER FLOW",
      subtitle: "From circuit schematics and firmware programming to connected smart hardware and IoT careers.",
      steps: [
        { number: "01", label: "Choose Your Goal", title: "IoT / Embedded Developer", description: "Target roles in smart hardware, automotive electronics, and IoT engineering." },
        { number: "02", label: "Build Hands-on Skills", title: "Hardware Firmware Labs", description: "Write real Embedded C code and FreeRTOS tasks on microcontrollers." },
        { number: "03", label: "Build Your Portfolio", title: "Connected IoT Devices", description: "Document functional firmware codebases and hardware schematics on GitHub." },
        { number: "04", label: "Earn Your Credential", title: "InGage Credential", description: "Receive an industry-recognized IoT & Embedded Systems certification." },
      ],
      ctaText: "Start Learning IoT",
      ctaLink: "#pricing-section",
    },
    careerOpportunities: {
      heading: "Target Career Opportunities",
      subtitle: "Explore high-growth career roles across automotive, smart consumer electronics, industrial IoT, and robotics.",
      roles: [
        { title: "Embedded Firmware Engineer", type: "Full-Time / On-Site", description: "Write low-level firmware in C/C++, configure microcontroller peripherals, and debug hardware.", skills: ["Embedded C", "ARM Cortex", "I2C/SPI", "FreeRTOS"], salary: "₹6.0 - 14 LPA", growth: "+22% YoY" },
        { title: "IoT Solutions Developer", type: "Full-Time / Hybrid", description: "Design connected smart device ecosystems, wireless sensor networks, and cloud telemetry gateways.", skills: ["ESP32", "MQTT", "AWS IoT Core", "Python"], salary: "₹6.5 - 15 LPA", growth: "+25% YoY" },
        { title: "Automotive Embedded Software Engineer", type: "Full-Time / On-Site", description: "Develop deterministic firmware for vehicle electronic control units (ECUs) and sensor buses.", skills: ["Embedded C", "CAN Bus", "RTOS", "Microcontrollers"], salary: "₹7.5 - 18 LPA", growth: "+24% YoY" },
        { title: "Hardware & Edge Systems Architect", type: "Full-Time / Hybrid", description: "Architect end-to-end edge hardware nodes, sensor integration, and industrial IoT solutions.", skills: ["Raspberry Pi", "Linux", "IoT Protocols", "PCB Design"], salary: "₹8.5 - 20 LPA", growth: "+26% YoY" },
      ],
    },
    toolsAndTech: {
      heading: "Tools & Technologies You'll Master",
      subtitle: "Hands-on experience with the modern Embedded Systems and IoT hardware-software stack.",
      categories: [
        { name: "Hardware & Chips", icon: "Layers", tools: ["ESP32 Dual-Core", "ARM Cortex-M (STM32)", "Raspberry Pi", "Arduino"] },
        { name: "Firmware & Languages", icon: "Code", tools: ["Embedded C", "C++", "FreeRTOS", "ESP-IDF / PlatformIO"] },
        { name: "Protocols & Wireless", icon: "Activity", tools: ["I2C / SPI / UART", "MQTT Broker", "Bluetooth Low Energy", "HTTP REST"] },
        { name: "Cloud & Debugging", icon: "ShieldCheck", tools: ["AWS IoT Core", "Logic Analyzers", "Oscilloscopes", "Wireshark"] },
      ],
    },
    prerequisites: {
      heading: "Prerequisites & Requirements",
      subtitle: "Recommended knowledge to ensure success in IoT and Embedded Systems.",
      required: ["Basic understanding of programming fundamentals (variables, loops, conditions)", "Interest in physical electronics, circuit boards, and smart devices"],
      recommended: ["Basic knowledge of C or C++ programming syntax", "Understanding of basic electrical concepts like voltage, current, and ground"],
    },
    certificationDetails: {
      heading: "Earn a Verified IoT & Embedded Developer Credential",
      subtitle: "Validate your firmware and smart device capability with an industry-recognized certificate.",
      title: "Certified IoT & Embedded Systems Developer Specialist",
      description: "Upon delivering all firmware milestones, FreeRTOS tasks, and cloud telemetry capstone projects, receive a verified credential showcasing your hands-on IoT engineering proficiency.",
      badgeTitle: "VERIFIED IOT & EMBEDDED DEVELOPER",
      benefits: ["Verifiable digital credential for LinkedIn and engineering resumes", "Complete portfolio of 4 firmware repositories with schematics on GitHub", "Direct code reviews and circuit guidance from experienced hardware engineers", "Placement access to automotive, robotics, and smart consumer electronics recruiters"],
    },
    hiringCompanies: {
        "heading": "Companies Hiring for Related Skills",
        "subtitle": "Explore top automotive, smart electronics, semiconductor, and industrial automation firms hiring IoT Developers.",
        "companies": [
            {
                "name": "Bosch",
                "industry": "Automotive & Industrial IoT",
                "initials": "BOSCH"
            },
            {
                "name": "Siemens",
                "industry": "Smart Infrastructure & Embedded",
                "initials": "SIEM"
            },
            {
                "name": "Qualcomm",
                "industry": "Embedded Systems & Wireless",
                "initials": "QCOM"
            },
            {
                "name": "Texas Instruments",
                "industry": "Microcontrollers & Embedded",
                "initials": "TI"
            },
            {
                "name": "Samsung",
                "industry": "Smart Devices & IoT Ecosystems",
                "initials": "SMSNG"
            },
            {
                "name": "Intel",
                "industry": "Embedded Edge Computing",
                "initials": "INTC"
            },
            {
                "name": "Tata Consultancy Services",
                "industry": "IoT & Engineering Services",
                "initials": "TCS"
            },
            {
                "name": "Schneider Electric",
                "industry": "Industrial IoT & Smart Energy",
                "initials": "SE"
            }
        ]
    },
    faqItems: [
      { question: "Do I need physical hardware boards to take this course?", answer: "All exercises are designed to work both with physical boards (ESP32 / Arduino / Raspberry Pi) and with modern cloud hardware simulators (such as Wokwi and QEMU) allowing 100% completion anywhere." },
      { question: "Will I learn Real-Time Operating Systems (RTOS)?", answer: "Yes! FreeRTOS is a major pillar of the program. You will learn multitasking, task scheduling, semaphores, queues, and mutex synchronization." },
      { question: "How do we connect devices to cloud platforms?", answer: "You will configure WiFi and lightweight MQTT protocols to stream live telemetry to cloud IoT message brokers (AWS IoT Core / HiveMQ) and visual dashboards." },
      { question: "What careers can I pursue after completing this course?", answer: "Graduates are equipped for roles as Embedded Firmware Engineers, IoT Developers, Automotive Software Engineers, and Hardware Edge Specialists." },
    ],
  },
};
