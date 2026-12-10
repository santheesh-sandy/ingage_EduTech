// Courses shown in the header's COURSES hover menu (Navbar.jsx → CoursesHoverMenu.jsx).
// InGage courses come from the learning portal (public/lms): the portal reports its live list whenever /courses is
// open (saved in localStorage "lms-courses"), so courses added or renamed in its Admin appear here. This list is only
// what first-time visitors see before that.
export const LMS_COURSES_DEFAULT = [
  { i: 1, t: "IT Network System Administrator", c: "Networking & Security" },
  { i: 6, t: "Cyber Security Essentials", c: "Networking & Security" },
  { i: 11, t: "Information Network Cabling", c: "Networking & Security" },
  { i: 12, t: "Computer Network through LAN & WAN", c: "Networking & Security" },
  { i: 15, t: "Network Essentials", c: "Networking & Security" },
  { i: 2, t: "PCB Design & Testing", c: "Electronics & EV" },
  { i: 8, t: "EV Technology", c: "Electronics & EV" },
  { i: 23, t: "Embedded System Design, C & Micro Controller Programming", c: "Electronics & EV", soon: true },
  { i: 5, t: "Digital Twin", c: "IoT, Robotics & Industry 4.0" },
  { i: 9, t: "Industrial Robot Programming and Operations", c: "IoT, Robotics & Industry 4.0" },
  { i: 10, t: "Internet of Things", c: "IoT, Robotics & Industry 4.0" },
  { i: 14, t: "Industry 4.0 & 5.0", c: "IoT, Robotics & Industry 4.0" },
  { i: 16, t: "IoT & Sensor Integration, Applications (ESP32)", c: "IoT, Robotics & Industry 4.0" },
  { i: 13, t: "Advanced Data Analytics using Python & Visualization", c: "Data & AI" },
  { i: 22, t: "Data Warehousing", c: "Data & AI" },
  { i: 7, t: "Mobile App Development", c: "Software & Apps" },
  { i: 24, t: "Software Testing & Automation", c: "Software & Apps", soon: true },
  { i: 3, t: "3D Modeling with Lidar, Terrain Lidar", c: "XR, 3D & Gaming", soon: true },
  { i: 4, t: "AR VR Development Training", c: "XR, 3D & Gaming", soon: true },
  { i: 18, t: "Architectural Visualization", c: "XR, 3D & Gaming", soon: true },
  { i: 19, t: "Industrial Metaverse", c: "XR, 3D & Gaming", soon: true },
  { i: 20, t: "Game Development", c: "XR, 3D & Gaming", soon: true },
  { i: 17, t: "Digital Marketing", c: "Design & Marketing" },
  { i: 21, t: "Graphic Design", c: "Design & Marketing", soon: true },
  { i: 25, t: "UI/UX Design", c: "Design & Marketing", soon: true },
];

// InGage + Google programs (their pages are /courses/<slug>)
export const GOOGLE_COURSES = [
  { slug: "google-cloud-engineering", t: "Google Cloud Engineering Program" },
  { slug: "google-cloud-computing-foundation", t: "Google Cloud Computing Foundations (GCCF) Program" },
  { slug: "generative-ai", t: "Google Generative AI Program" },
  { slug: "google-data-analytics", t: "Google Data Analytics Program" },
  { slug: "google-cyber-security", t: "Google Cyber Security Program" },
];

export function readLmsCourses() {
  try {
    const l = JSON.parse(localStorage.getItem("lms-courses") || "null");
    return Array.isArray(l) && l.length ? l : LMS_COURSES_DEFAULT;
  } catch {
    return LMS_COURSES_DEFAULT;
  }
}
