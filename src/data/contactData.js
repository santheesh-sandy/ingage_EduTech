/**
 * InGage EduTech - Master Contact & Institutional Enquiry Data
 */

import { COMPANY } from "../config/site";

export const contactData = {
  hero: {
    kicker: "GET IN TOUCH",
    title: "Contact InGage EduTech",
    subtitle: "Partner with InGage to transform your campus ecosystem.",
    description:
      "Whether you are a student aspiring for industry certification, an institution planning a Center of Excellence setup, or a corporate partner looking for vetted engineering talent, our academic integration team is here to assist.",
  },

  directCommunication: {
    title: "Prefer Direct Communication?",
    text: "For any specific administrative queries, institutional tie-ups, or urgent executive requests, bypass the terminal and drop a direct email to our core management.",
    email: "info@ingageedutech.com",
    buttonText: "Email info@ingageedutech.com →",
  },

  contactBlocks: [
    {
      id: "visit",
      icon: "map-pin",
      title: "Visit Us",
      subtitle: "Corporate Headquarters",
      detail: COMPANY.address,
      actionText: "Get Directions",
      actionHref: "https://maps.google.com/?q=KG360+Degree+MGR+Salai+Perungudi+Chennai+600096",
    },
    {
      id: "phone",
      icon: "phone",
      title: "Contact Us 24/7",
      subtitle: "Direct Skilling Hotline",
      detail: COMPANY.phoneDisplay,
      phoneRaw: COMPANY.phone,
      actionText: "Call Now",
      actionHref: `tel:${COMPANY.phone}`,
    },
    {
      id: "email",
      icon: "mail",
      title: "Mail Us 24/7",
      subtitle: "Executive Communication",
      detail: "info@ingageedutech.com",
      actionText: "Send Email",
      actionHref: "mailto:info@ingageedutech.com",
    },
  ],

  enquiryTypes: [
    "Student Enquiry",
    "Institution / College Partnership",
    "Corporate Placement Tie-up",
    "Centre of Excellence (CoE) Lab Setup",
    "Google Career Certificate Track",
    "Hackathon & Bootcamps Enquiry",
    "General Enquiry",
  ],

  academicYears: [
    "1st Year (Fresher)",
    "2nd Year (Sophomore)",
    "3rd Year (Pre-Final)",
    "4th Year (Final Year)",
    "Postgraduate (M.E / M.Tech / MCA)",
    "Faculty / Head of Department (HOD)",
    "College Principal / Trustee",
  ],

  coursesOfInterest: [
    "Google Cloud Engineering (ACE)",
    "Google Data Analytics",
    "Google AI & Machine Learning",
    "Google Cybersecurity Specialization",
    "Google IT Automation with Python",
    "Google UX / Spatial Interaction Design",
    "Drone Tech Center of Excellence",
    "Agri Tech Center of Excellence",
    "Metaverse & Spatial Computing CoE",
    "Robotics & Automation CoE",
    "Embedded Systems & FreeRTOS CoE",
    "Edge & IoT Telemetry CoE",
    "Other Custom Training Program",
  ],

  officeLocation: {
    title: "Visit Our Office",
    fullAddress: COMPANY.address,
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8931169656116!2d80.24278437599023!3d12.978680214728512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d625d57b2ab%3A0x6b801b63eecbdf99!2sKG%20360%20IT%20Park!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
    landmark: "Located at KG 360 Degree IT Park, OMR Perungudi Tech Corridor",
    timings: COMPANY.supportHours,
  },
};
