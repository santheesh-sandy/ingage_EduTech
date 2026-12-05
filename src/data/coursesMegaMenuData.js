// InGage EduTech - Courses Mega Menu Data Source
// Structured 3-column architecture matching user layout and domain data

import { coursesList } from "./coursesData";

export const coursesMegaMenuData = {
  // Column 1: Job Role Based Courses
  jobReadyTraining: {
    heading: "Job Role Based Courses",
    subheading: "Career-focused programs designed to build practical, industry-relevant skills.",
    iconName: "Briefcase",
    cta: {
      label: "View All Job Roles →",
      path: "/careers",
      accent: "green",
    },
    items: [
      { id: "network-engineer", title: "Network Engineer", isHot: true, path: "/courses/network-engineer" },
      { id: "game-development", title: "Game Development", isHot: true, path: "/courses/game-development" },
      { id: "devops-engineer", title: "DevOps Engineer", isHot: true, path: "/courses/devops-engineer" },
      { id: "data-scientist", title: "Data Scientist", isHot: false, path: "/courses/data-scientist" },
      { id: "software-testing", title: "Software Testing Engineer", isHot: false, path: "/courses/software-testing-engineer" },
      { id: "ai-app-developer", title: "AI Application Developer", isHot: true, path: "/courses/ai-application-developer" },
      { id: "master-drive", title: "Master Drive", isHot: false, path: "/courses/master-drive" },
      { id: "data-analyst", title: "Data Analyst", isHot: true, path: "/courses/data-analyst" },
      { id: "db-administrator", title: "DB Administrator", isHot: false, path: "/courses/db-administrator" },
      { id: "fullstack-dev", title: "Full Stack Developer", isHot: true, path: "/courses/full-stack-developer" },
      { id: "iot-embedded-dev", title: "IoT & Embedded System Developer", isHot: false, path: "/courses/iot-embedded-system-developer" },
    ],
  },

// Column 2: Project-Based Learning (19 Hands-on Technical Tracks)
  projectBasedLearning: {
    heading: "Project-Based Learning",
    subheading: "Build real-world projects and strengthen your practical portfolio.",
    iconName: "FolderGit2",
    cta: {
      label: "Browse All Projects →",
      path: "/courses",
      accent: "navy",
    },
    items: [
      { id: "pcb-design", title: "PCB Design", categoryBadge: "Hardware", path: "/courses/project-based/pcb-design" },
      { id: "industrial-robot-programming", title: "Industrial Robot Programming", categoryBadge: "Robotics", path: "/courses/project-based/industrial-robot-programming" },
      { id: "embedded-systems", title: "Embedded Systems", categoryBadge: "Firmware", path: "/courses/project-based/embedded-systems" },
      { id: "network-essentials", title: "Network Essentials", categoryBadge: "Networking", path: "/courses/project-based/network-essentials" },
      { id: "network-cabling", title: "Network Cabling", categoryBadge: "Infrastructure", path: "/courses/project-based/network-cabling" },
      { id: "ev-technology", title: "EV Technology", categoryBadge: "Automotive", path: "/courses/project-based/ev-technology" },
      { id: "it-network-administration", title: "IT Network Administration", categoryBadge: "SysAdmin", path: "/courses/project-based/it-network-administration" },
      { id: "3d-modelling-lidar", title: "3D Modelling Using LiDAR", categoryBadge: "Geospatial", path: "/courses/project-based/3d-modelling-lidar" },
      { id: "digital-marketing", title: "Digital Marketing", categoryBadge: "Growth", path: "/courses/project-based/digital-marketing" },
      { id: "computer-networking", title: "Computer Networking", categoryBadge: "Networking", path: "/courses/project-based/computer-networking" },
      { id: "mobile-app-development", title: "Mobile App Development", categoryBadge: "Mobile", path: "/courses/project-based/mobile-app-development" },
      { id: "digital-twin", title: "Digital Twin", categoryBadge: "Industry 4.0", path: "/courses/project-based/digital-twin" },
      { id: "industry-5", title: "Industry 5.0", categoryBadge: "Automation", path: "/courses/project-based/industry-5" },
      { id: "industrial-metaverse", title: "Industrial Metaverse", categoryBadge: "Simulation", path: "/courses/project-based/industrial-metaverse" },
      { id: "data-warehousing", title: "Data Warehousing", categoryBadge: "Data", path: "/courses/project-based/data-warehousing" },
      { id: "ui-ux-design", title: "UI/UX Design", categoryBadge: "Design", path: "/courses/project-based/ui-ux-design" },
      { id: "graphic-design", title: "Graphic Design", categoryBadge: "Branding", path: "/courses/project-based/graphic-design" },
      { id: "architectural-visualization", title: "Architectural Visualization", categoryBadge: "3D ArchViz", path: "/courses/project-based/architectural-visualization" },
      { id: "augmented-virtual-reality", title: "Augmented & Virtual Reality", categoryBadge: "AR/VR", path: "/courses/project-based/augmented-virtual-reality" },
    ],
  },

  // Column 3: Google Certified Courses (ONLY the 6 approved tracks)
  googleCertifiedCourses: {
    heading: "Google Certified Courses",
    badgeLabel: "GOOGLE COURSES",
    subheading: "Career-focused Google courses for building skills in cloud, data, AI, and cybersecurity.",
    iconName: "Award",
    cta: {
      label: "Browse All Google Courses →",
      path: "/courses",
      accent: "blue",
    },
    items: [
      {
        id: "google-cloud-engineering",
        slug: "google-cloud-engineering",
        title: "Google Cloud Engineering (GCE)",
        categoryBadge: "Cloud",
        path: "/courses/google-cloud-engineering",
      },
      {
        id: "google-cloud-computing-foundation",
        slug: "google-cloud-computing-foundation",
        title: "Google Cloud Computing Foundation (GCCF)",
        categoryBadge: "Cloud",
        path: "/courses/google-cloud-computing-foundation",
      },
      {
        id: "generative-ai",
        slug: "generative-ai",
        title: "Generative AI (GEN AI)",
        categoryBadge: "Generative AI",
        path: "/courses/generative-ai",
      },
      {
        id: "google-cyber-security",
        slug: "google-cyber-security",
        title: "Google Cyber Security",
        categoryBadge: "Cybersecurity",
        path: "/courses/google-cyber-security",
      },
      {
        id: "google-data-analytics",
        slug: "google-data-analytics",
        title: "Google Data Analytics",
        categoryBadge: "Data & Analytics",
        path: "/courses/google-data-analytics",
      },
    ],
  },
};
