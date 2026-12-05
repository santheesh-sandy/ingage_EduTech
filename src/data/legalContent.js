import { COMPANY } from "../config/site";

// ==========================================
// SHARED LEGAL DETAILS
// Company identity comes from src/config/site.js (COMPANY) so every policy,
// footer and the Contact page show exactly the same business details.
// ==========================================
export const LAST_UPDATED_DATE = "25 September 2026";
// The Privacy Policy page also carries the InGage Trainer app terms, so it has its own date
const TRAINER_APP_TERMS_UPDATED = "19 November 2026";

const OPERATOR = `${COMPANY.legalName}, operating as ${COMPANY.brandName}`;
const ENTITY = `${COMPANY.legalName} (${COMPANY.brandName})`;

export const legalContactDetails = {
  name: COMPANY.brandName,
  legalName: COMPANY.legalName,
  email: COMPANY.email,
  phone: COMPANY.phone,
  phoneDisplay: COMPANY.phoneDisplay,
  address: COMPANY.address,
  supportHours: COMPANY.supportHours,
  location: `${COMPANY.city}, India`,
};

// Section numbers are generated from their order, so adding a section never breaks the numbering
const numbered = (sections) => sections.map((s, i) => ({ ...s, number: String(i + 1).padStart(2, "0") }));

// ==========================================
// PRIVACY POLICY MASTER CONTENT (12 SECTIONS)
// ==========================================
export const privacyPolicyData = {
  title: "Privacy Policy",
  subtitle:
    "Learn how InGage EduTech collects, uses, protects, and manages information when you use our website, services, and the InGage Trainer app.",
  lastUpdated: TRAINER_APP_TERMS_UPDATED,
  entity: ENTITY,
  sections: numbered([
    {
      id: "introduction",
      number: "01",
      navLabel: "Introduction",
      title: "Introduction",
      lead: "InGage EduTech is committed to transparent, lawful, and ethical management of personal information.",
      paragraphs: [
        `This website is owned and operated by ${OPERATOR} ("InGage," "we," "us," or "our"). We respect your privacy and are dedicated to protecting the personal data collected through our official website, digital portals, academic platforms, and related educational services.`,
        "This Privacy Policy outlines the principles, methods, and practices we adhere to regarding the collection, processing, storage, sharing, and safeguarding of information when you browse our website, explore courses, apply for internships or job openings, register for Centre of Excellence (CoE) programs, or connect with our academic and admissions teams.",
        "By accessing or using our website and services, you acknowledge having read and understood the provisions set forth in this Privacy Policy.",
      ],
    },
    {
      id: "information-we-collect",
      number: "02",
      navLabel: "Information We Collect",
      title: "Information We Collect",
      lead: "We gather only data necessary, proportionate, and directly relevant to delivering our educational and career programs.",
      subsections: [
        {
          title: "Information You Voluntarily Provide",
          text: "When you interact with our forms, admissions advisors, or application portals, you may provide:",
          items: [
            "Contact Details: Full name, email address, telephone number, and residential city/location.",
            "Academic & Career Background: College/university name, degree or specialization, year of graduation, current role, years of professional experience, and technical skill competencies.",
            "Application Materials: Key projects, LinkedIn profile links, portfolios, resumes, and curriculum vitae submitted through our career and internship portals.",
            "Program Registration Details: University registration number, year of study, and department when you register for a program.",
            "Payment Records: Transaction reference, order ID, amount, payment status, and payment method type received from our payment gateway partner when you pay for a program (see Payment Information below).",
            "Communications & Inquiries: Messages, feedback, inquiries, and correspondence exchanged with our academic advisors and support representatives.",
          ],
        },
        {
          title: "Information Collected Automatically",
          text: "When navigating our website, standard technical information may be automatically logged to ensure platform reliability and security:",
          items: [
            "Device & Browser Specifications: Browser type, operating system version, device category, screen resolution, and preferred language settings.",
            "Network & Log Data: IP address, general approximate geographic location (city/region level), referring URLs, access timestamps, and session diagnostics.",
            "Interaction Metrics: Page navigation flow, time spent on specific educational tracks, button interactions, and error logs for diagnostic optimization.",
          ],
        },
      ],
      note: "We do not intentionally solicit or collect sensitive personal data, religious affiliations, biometric identifiers, or financial credit/debit card numbers directly through this public website.",
    },
    {
      id: "how-we-use-information",
      number: "03",
      navLabel: "How We Use Information",
      title: "How We Use Information",
      lead: "Information is utilized exclusively for legitimate educational, operational, and institutional purposes.",
      paragraphs: [
        "InGage EduTech uses the information collected from visitors, students, educators, and institutional partners for the following defined purposes:",
      ],
      items: [
        "Processing inquiries, consultation requests, and institutional partnership proposals.",
        "Evaluating candidate applications for Google Career Certificates, technical training tracks, internship cohorts, and employment openings.",
        "Delivering curriculum schedules, batch announcements, technical advisement, and credential verification.",
        "Operating, maintaining, troubleshooting, and enhancing website performance, accessibility, and navigation experience.",
        "Fulfilling institutional collaboration commitments with universities, colleges, and authorized partner enterprises.",
        "Ensuring cybersecurity compliance, detecting unauthorized activities, preventing spam, and protecting system integrity.",
        "Complying with applicable legal, statutory, regulatory, and educational accreditation obligations.",
      ],
    },
    {
      id: "cookies-and-tracking",
      number: "04",
      navLabel: "Cookies & Tracking",
      title: "Cookies & Tracking Technologies",
      lead: "We use essential and functional cookies to ensure platform reliability, security, and preference retention.",
      paragraphs: [
        "Cookies are small data files placed on your device by your web browser. They allow our website to recognize your device, remember preferences (such as language selection), and facilitate smooth navigation.",
        "Our website utilizes the following categories of cookies:",
      ],
      subsections: [
        {
          title: "Essential Technical Cookies",
          text: "Strictly necessary for core website operations, routing, session security, and load distribution. The site cannot function properly without these cookies.",
        },
        {
          title: "Preference & Localization Cookies",
          text: "Store user preferences such as chosen language (e.g., English, Tamil, Hindi) or active opportunity filters to maintain consistency across visits.",
        },
        {
          title: "Aggregate Performance & Diagnostic Cookies",
          text: "Assist us in measuring aggregate page visits, load speeds, and popular educational tracks to improve website usability without personally identifying individuals.",
        },
      ],
      paragraphsAfter: [
        "You can configure or disable cookies at any time via your browser settings. Please note that disabling essential cookies may impact the functionality or accessibility of certain website features.",
      ],
    },
    {
      id: "sharing-information",
      number: "05",
      navLabel: "Sharing Information",
      title: "How We Share Information",
      lead: "We do not sell, rent, or trade your personal data to third parties or marketing brokers.",
      paragraphs: [
        "InGage EduTech maintains strict confidentiality standards. Personal data is disclosed only on a need-to-know basis under appropriate contractual safeguards with:",
      ],
      items: [
        "Authorized Service Providers: Trusted infrastructure, cloud hosting, email dispatch, and technical support vendors who operate under binding confidentiality obligations.",
        "Academic & Certification Partners: Recognized partner universities, state skill missions (such as Naan Mudhalvan), and global certification bodies (including Google, Oracle, and IBM) solely to the extent required to process enrollments, verify assessments, and issue official credentials.",
        "Payment Gateway Partners: Our authorised payment gateway and its partner banks, solely to process payments, refunds, and chargebacks and to prevent fraud.",
        "Statutory & Legal Authorities: Law enforcement agencies, regulatory bodies, or judicial authorities when required to comply with applicable laws, legal processes, court orders, or governmental directives.",
      ],
    },
    {
      id: "payment-information",
      navLabel: "Payment Information",
      title: "Payment Information",
      lead: "Online payments are processed by an authorised, PCI-DSS compliant payment gateway. We never see or store your card or bank credentials.",
      paragraphs: [
        "When you pay for a program on our website, you are securely redirected to, or shown, the checkout of our authorised third-party payment gateway. The payment gateway collects and processes your payment details (such as card number, expiry date, CVV, UPI ID, or net-banking login) under its own privacy policy and the Payment Card Industry Data Security Standard (PCI-DSS).",
        "InGage does not collect, store, or have access to your full card number, CVV, UPI PIN, or banking passwords. From the payment gateway we receive only the information required to confirm and account for your payment:",
      ],
      items: [
        "Transaction ID, order reference, amount, currency, date, and payment status.",
        "Payment method type (for example, UPI, card, or net banking) and, where provided by the gateway, the last four digits of a card.",
        "Your name, email address, and phone number as entered at checkout, to match the payment to your registration.",
      ],
      paragraphsAfter: [
        "This information is used only to confirm your enrolment, issue receipts and GST invoices, process refunds in line with our Cancellation & Refund Policy, handle disputes or chargebacks, prevent fraud, and meet accounting and tax obligations.",
      ],
      links: [{ label: "Cancellation & Refund Policy", path: "/cancellation-and-refund-policy" }],
    },
    {
      id: "data-security",
      number: "06",
      navLabel: "Data Security",
      title: "Data Security",
      lead: "We apply industry-aligned technical and organizational measures to safeguard your information.",
      paragraphs: [
        "We implement robust technical and procedural safeguards designed to protect personal information against unauthorized access, alteration, disclosure, accidental loss, or destruction.",
        "Key security safeguards include:",
      ],
      items: [
        "Transport Layer Security (TLS/HTTPS) encryption for all data transmitted across our web interfaces.",
        "Role-based access controls limiting access to applicant information exclusively to authorized admissions and HR personnel.",
        "Secure cloud infrastructure hosted within compliant, monitored enterprise data centers.",
        "Periodic administrative and technological reviews of our data collection, storage, and processing practices.",
      ],
      note: "While we employ stringent industry-standard protective measures, no electronic storage system or transmission over the internet is completely impenetrable. Consequently, we cannot guarantee absolute, infallible security.",
    },
    {
      id: "data-retention",
      number: "07",
      navLabel: "Data Retention",
      title: "Data Retention",
      lead: "Personal information is retained only for as long as necessary to fulfill its legitimate operational and legal purposes.",
      paragraphs: [
        "InGage EduTech retains user data in accordance with the following criteria:",
      ],
      items: [
        "Student & Certification Records: Maintained for the duration required to verify credentials, provide alumni transcript assistance, and satisfy academic partner requirements.",
        "Job & Internship Applications: Retained during the active evaluation cycle and for consideration in upcoming talent cohort opportunities, unless deletion is requested.",
        "General Inquiries: Retained for the duration necessary to resolve the inquiry and maintain continuity of advisory communication.",
        "Legal & Regulatory Requirements: Retained where mandated to satisfy statutory limitation periods, audit standards, or dispute resolution processes.",
      ],
      paragraphsAfter: [
        "When personal information is no longer needed, it is securely deleted, anonymized, or isolated from further processing.",
      ],
    },
    {
      id: "third-party-services",
      number: "08",
      navLabel: "Third-Party Services",
      title: "Third-Party Links & Services",
      lead: "External links and partner portals are governed by their respective independent privacy terms.",
      paragraphs: [
        "Our website may contain links to external third-party websites, including global certification platforms, enterprise partner portals, institutional partner pages, or social media networks (such as LinkedIn, YouTube, and Instagram).",
        "InGage EduTech is not responsible for the content, security measures, or privacy practices of external third-party entities. We encourage visitors to review the independent privacy policies and terms of any external website they visit.",
      ],
    },
    {
      id: "your-privacy-rights",
      number: "09",
      navLabel: "Your Privacy Rights",
      title: "Your Privacy Rights",
      lead: "You possess rights regarding the review, update, or deletion of personal data you have provided.",
      paragraphs: [
        "Subject to applicable data protection laws in your jurisdiction, you may exercise the following rights regarding your personal information:",
      ],
      items: [
        "Right to Access: Request confirmation and copies of the personal data we hold about you.",
        "Right to Rectification: Request correction or completion of inaccurate, outdated, or incomplete details.",
        "Right to Erasure: Request deletion of your personal data when it is no longer required for legitimate educational or statutory retention purposes.",
        "Right to Withdraw Consent: Opt out of non-essential informational notifications or marketing advisories at any time.",
      ],
      paragraphsAfter: [
        "To exercise any of these rights, please submit a written request to our privacy team using the contact details provided below.",
      ],
    },
    {
      id: "student-eligibility",
      number: "10",
      navLabel: "Student Eligibility",
      title: "Student Eligibility & Age Requirements",
      lead: "All InGage EduTech courses and programs are designed for students — college students, graduates, working professionals, and academic institutions.",
      paragraphs: [
        "InGage EduTech's public website, courses, and internship initiatives are directed toward college students, graduates, working professionals, and educational institutions. Students registering with us are expected to be at least 18 years of age. Where a student under 18 enrolls through their college or institution, we process their information only with the consent of their institution or guardian.",
        "If you believe personal information has been submitted through our website without appropriate authorization, please notify us immediately so we can take prompt corrective action.",
      ],
    },
    {
      id: "grievance-officer",
      navLabel: "Grievance Officer",
      title: "Grievance Officer",
      lead: "In accordance with the Information Technology Act, 2000 and the rules made under it, we have appointed a Grievance Officer.",
      paragraphs: [
        "If you have any concern or complaint about how your personal information is handled, or about any content on this website, you may contact our Grievance Officer. We acknowledge complaints within 48 hours and aim to resolve them within 30 days of receipt.",
      ],
      isGrievanceSection: true,
    },
    {
      id: "ingage-trainer-app",
      navLabel: "InGage Trainer App",
      title: "InGage Trainer App – Terms and Conditions",
      lead: `These terms apply to the InGage Trainer mobile app. Last updated: ${TRAINER_APP_TERMS_UPDATED}.`,
      paragraphs: [
        `These Terms and Conditions ("Terms") govern your use of the InGage Trainer mobile application ("the App"), operated by ${OPERATOR}. By logging in to or using the App, you confirm that you have read, understood and agree to these Terms. If you do not agree, please do not use the App.`,
      ],
      subsections: [
        {
          title: "1. About the App",
          text: "InGage Trainer is a work tool used to run and monitor training sessions at colleges. Trainers upload session photos, student photos, attendance sheets and intervention reports. Team Leads and Coordinators use the App to monitor these uploads, as well as schedules, colleges, courses and trainers, in real time.",
        },
        {
          title: "2. Eligibility and Accounts",
          paragraphs: [
            "Accounts are created and managed by your Coordinator or administrator. You cannot sign up on your own.",
            "You must use the App only with the account issued to you. You are responsible for keeping your username and password confidential and for all activity under your account. Tell your Coordinator immediately if you think your account has been misused.",
          ],
        },
        {
          title: "3. Roles and Coordinator Monitoring",
          paragraphs: [
            "The App has three main roles: Trainer, Team Lead and Coordinator. Coordinators (and administrators) can create and manage colleges, courses, trainers and mappings, set schedules, and view and monitor the uploads, attendance and progress of all trainers assigned to them.",
            "By using the App as a Trainer, you understand and agree that your Coordinator and Team Lead can view your uploads, upload status, timings, location stamps and related activity, for the purpose of monitoring session delivery, attendance and quality.",
          ],
        },
        {
          title: "4. Information We Collect",
          text: "To provide the App, we collect and process:",
          items: [
            "Your name, username, mobile number and role.",
            "Photos and documents you upload (session photos, student photos, attendance sheets and reports).",
            "The time of each upload.",
            "Your device location (GPS coordinates, address and map image) at the moment you take a geo-tagged photo.",
          ],
          textAfter: "Location is used only to stamp photos and to verify that a session took place at the right place and time. The App does not track your location in the background.",
        },
        {
          title: "5. Permissions",
          text: "The App may ask for access to your camera (to take photos), location (to geo-tag photos), storage or files (to choose attendance documents) and notifications (to remind you of upload windows). You can change these permissions in your device settings, but some features will not work without them.",
        },
        {
          title: "6. Acceptable Use",
          text: "You agree to use the App honestly and only for its intended work purpose. You must not:",
          items: [
            "Upload false, edited, misleading or unrelated photos or documents.",
            "Use fake or mock GPS locations, or otherwise tamper with location, time or attendance data.",
            "Share your login with anyone or log in as another person.",
            "Upload content that is unlawful or offensive, or that infringes anyone's rights.",
            "Attempt to access data you are not authorised to see, or interfere with the App or its servers.",
          ],
        },
        {
          title: "7. Photos of Students and Third Parties",
          text: "You must take photos of students and college staff only as needed for the training programme, and only with the permission required by the college and by law. You must not use or share these photos for any other purpose.",
        },
        {
          title: "8. Content and Ownership",
          text: "Photos, documents and data you upload are made available to the organisation that runs the training programme and may be used for reporting, auditing and quality purposes. The App, its design and its software remain the property of its owner. You may not copy, modify or reverse engineer the App.",
        },
        {
          title: "9. Privacy and Data Retention",
          text: "We handle your information as described in this Privacy Policy, which is also available from the App's login screen. We keep data for as long as it is needed for the training programme and for legal or audit requirements. You may request deletion of your account and data using the \"Request account deletion\" link on the login screen.",
        },
        {
          title: "10. Reminders and Notifications",
          text: "The App can send reminders about upload windows. These are a convenience only; you remain responsible for completing your uploads on time.",
        },
        {
          title: "11. Availability and Changes to the App",
          text: "We try to keep the App available and accurate, but we do not guarantee that it will always be uninterrupted or error-free. Features may be changed, suspended or withdrawn at any time.",
        },
        {
          title: "12. Suspension and Termination",
          text: "Your Coordinator or administrator may suspend or remove your access at any time, including if you break these Terms or if your engagement with the programme ends.",
        },
        {
          title: "13. Limitation of Liability",
          text: "To the extent permitted by law, the owner of the App is not liable for indirect or consequential loss, for loss of data caused by device or network failures, or for uploads that fail or are delayed because of poor connectivity or location signal.",
        },
        {
          title: "14. Changes to These Terms",
          text: "We may update these Terms from time to time. The latest version is always available in the App and on this page. Continuing to use the App after a change means you accept the updated Terms.",
        },
        {
          title: "15. Governing Law",
          text: "These Terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the courts at the registered location of the organisation that operates the App.",
        },
        {
          title: "16. Contact",
          text: `For questions about these Terms, contact your Coordinator or write to us at ${COMPANY.email}.`,
        },
      ],
      note: "By ticking \"I agree to the Terms and Conditions\" on the login screen and logging in, the user accepts these Terms.",
    },
    {
      id: "changes-to-policy",
      number: "11",
      navLabel: "Changes to This Policy",
      title: "Changes to This Privacy Policy",
      lead: "We periodically update this policy to reflect operational, technological, or legal developments.",
      paragraphs: [
        "InGage EduTech reserves the right to modify or update this Privacy Policy from time to time.",
        "When revisions occur, the updated policy will be published directly on this page with an updated \"Last Updated\" date. We recommend checking this page periodically to remain informed about our data protection practices.",
        "Your continued use of our website or services following any policy modifications constitutes your acknowledgment of the updated terms.",
      ],
    },
    {
      id: "contact-us",
      number: "12",
      navLabel: "Contact Us",
      title: "Contact Us",
      lead: "Reach out to our privacy and administrative team for any inquiries or requests regarding your personal information.",
      paragraphs: [
        "If you have questions, feedback, or requests regarding this Privacy Policy or wish to exercise your data rights, please contact InGage EduTech:",
      ],
      isContactSection: true,
    },
  ]),
};

// ==========================================
// TERMS & CONDITIONS MASTER CONTENT
// ==========================================
export const termsConditionsData = {
  title: "Terms & Conditions",
  subtitle:
    "Please read these Terms & Conditions carefully before using the InGage EduTech website and services.",
  lastUpdated: LAST_UPDATED_DATE,
  entity: ENTITY,
  sections: numbered([
    {
      id: "acceptance-of-terms",
      number: "01",
      navLabel: "Acceptance of Terms",
      title: "Acceptance of Terms",
      lead: "By accessing and using this website, you agree to comply with and be bound by these Terms & Conditions.",
      paragraphs: [
        `Welcome to InGage EduTech. This website is owned and operated by ${OPERATOR} ("InGage," "we," "us," or "our"), having its registered office at ${COMPANY.address}. These Terms & Conditions ("Terms") constitute a legally binding agreement between you ("User," "you," or "your") and ${COMPANY.legalName} regarding your access to and use of our website, educational offerings, portals, and related services.`,
        "By accessing, browsing, registering on, or utilizing any portion of this website, you acknowledge that you have read, understood, and agreed to be bound by these Terms, as well as our Privacy Policy. If you do not agree with any part of these Terms, you must immediately discontinue use of this website.",
      ],
    },
    {
      id: "about-our-services",
      number: "02",
      navLabel: "About Our Services",
      title: "About Our Services",
      lead: "InGage EduTech provides multi-domain skill transformation, physical lab setups, and global certification tracks.",
      paragraphs: [
        "InGage EduTech acts as an industry-academia integration platform offering comprehensive workforce development programs, including but not limited to:",
      ],
      items: [
        "Delivery of official Google Career Certificates, Oracle, and IBM technical training tracks.",
        "Turnkey Centre of Excellence (CoE) laboratory deployments across Drone Tech, Agri Tech, IoT, Robotics, AR/VR, and Embedded Systems.",
        "Structured semester-long industrial internship modules and project cohorts.",
        "National-level innovation hackathons, technical bootcamps, and Faculty Development Programs (FDPs).",
        "Campus-to-corporate talent recruitment facilitation and placement enablement pipelines.",
      ],
      paragraphsAfter: [
        "Program availability, batch schedules, syllabus modules, admission prerequisites, and specific institutional terms may vary based on particular cohorts or memorandums of understanding (MoUs). InGage reserves the right to modify or adjust offering details as educational standards require.",
      ],
    },
    {
      id: "website-use",
      number: "03",
      navLabel: "Website Use",
      title: "Website Use & User Conduct",
      lead: "Users agree to utilize this website exclusively for lawful, legitimate educational and professional purposes.",
      paragraphs: [
        "When using this website, you expressly agree not to engage in any of the following prohibited activities:",
      ],
      items: [
        "Unauthorized Access: Attempting to gain unauthorized access to any accounts, computer systems, or networks connected to our servers.",
        "System Interference: Deploying automated scrapers, crawlers, robots, or data-mining tools without prior explicit written permission.",
        "Malicious Code: Introducing viruses, trojans, worms, logic bombs, or other technologically harmful materials.",
        "Misrepresentation: Impersonating another person, student, academic advisor, or entity, or providing false background details in application forms.",
        "Disruption: Engaging in any conduct that restricts, inhibits, or degrades any other user's ability to use or enjoy the website.",
        "Unlawful Purpose: Utilizing the platform for any fraudulent, deceptive, or unlawful purpose in violation of applicable laws.",
      ],
    },
    {
      id: "user-information",
      number: "04",
      navLabel: "User Information",
      title: "User Information & Applications",
      lead: "Users are responsible for ensuring that all submitted information is accurate, truthful, and authentic.",
      paragraphs: [
        "When submitting forms, career applications, internship registrations, or consultation inquiries through our website, you warrant that all information, academic credentials, and contact details provided are accurate, truthful, current, and complete.",
        "Submission of an application, resume, or inquiry through the website does not constitute a binding guarantee of admission, cohort selection, internship placement, or employment. All selections remain subject to eligibility verification, assessment criteria, and batch seat availability.",
      ],
    },
    {
      id: "courses-and-training",
      number: "05",
      navLabel: "Courses & Training",
      title: "Courses, Training & Certification Programs",
      lead: "Course information, syllabi, duration, and prerequisites are published for educational guidance.",
      paragraphs: [
        "Course details displayed on our website, including curriculum outlines, project descriptions, batch timelines, instructional formats, and certification pathways, are provided for general informational guidance.",
        "InGage EduTech reserves the right to update curriculum frameworks, reschedule lecture batches, adjust instructional staff, or revise lab sandbox parameters to align with emerging industry technologies and partner certification updates.",
        "Official certification credentials (such as Google Career Certificates) are awarded subject to the candidate successfully completing all mandatory course milestones, lab assessments, and partner evaluation criteria.",
      ],
    },
    {
      id: "pricing-and-payments",
      navLabel: "Pricing & Payments",
      title: "Pricing, Payments & Taxes",
      lead: "Fees are shown in Indian Rupees and are payable online through our authorised payment gateway.",
      items: [
        "All fees are listed in Indian Rupees (INR) and, unless stated otherwise, include applicable Goods and Services Tax (GST).",
        "Payments are processed securely by our authorised third-party payment gateway using UPI, debit or credit cards, net banking, or wallets. InGage does not store your card or bank credentials.",
        "Your registration is confirmed only after we receive a successful payment confirmation from the payment gateway. A confirmation is sent to the email address or phone number you provide.",
        "If money is debited but the payment is not confirmed (a failed or pending transaction), it is either confirmed or automatically reversed by the payment gateway or your bank in line with their timelines. Please contact us with your transaction reference if you need help.",
        "Complimentary courses offered with a paid program have no cash value and cannot be exchanged, refunded, or transferred.",
        "Prices and offers may change from time to time; the price shown at the time of payment applies to your registration. If a registration is made at an obviously incorrect price, we may cancel it and refund the amount paid in full.",
        "Fees for third-party certification exams (for example, Google certification exams) are not included in the program fee unless explicitly stated.",
      ],
    },
    {
      id: "cancellations-and-refunds",
      navLabel: "Cancellations & Refunds",
      title: "Cancellations & Refunds",
      lead: "Cancellations and refunds are governed by our Cancellation & Refund Policy.",
      paragraphs: [
        "Our Cancellation & Refund Policy, which forms part of these Terms, explains when a registration can be cancelled, which amounts are refundable, and how long refunds take to reach you.",
      ],
      links: [{ label: "Cancellation & Refund Policy", path: "/cancellation-and-refund-policy" }],
    },
    {
      id: "delivery-of-services",
      navLabel: "Delivery of Services",
      title: "Delivery of Services",
      lead: "Our programs are educational services delivered online or in person. No physical goods are shipped.",
      paragraphs: [
        "Program access details, schedules, and learning resources are delivered electronically to the email address and phone number provided during registration. Our Shipping & Delivery Policy explains delivery timelines and what to do if you have not received your access details.",
      ],
      links: [{ label: "Shipping & Delivery Policy", path: "/shipping-and-delivery-policy" }],
    },
    {
      id: "internships-and-careers",
      number: "06",
      navLabel: "Internships & Careers",
      title: "Internships & Career Opportunities",
      lead: "Career listings and internship pathways are provided for informational and application purposes.",
      paragraphs: [
        "Opportunities listed on our career and internship portals are intended for candidate consideration and talent network registration.",
        "Submitting an application or expressing interest in a position does not guarantee an interview, shortlisting, internship allocation, compensation, or job placement.",
        "Candidate progression is determined based on individual merit, technical evaluation, project portfolio review, background verification, and institutional partner requirements.",
      ],
    },
    {
      id: "intellectual-property",
      number: "07",
      navLabel: "Intellectual Property",
      title: "Intellectual Property Rights",
      lead: "All proprietary materials, logos, course frameworks, and media are protected under intellectual property laws.",
      paragraphs: [
        "All content, visual interfaces, graphics, brand identifiers, logos, text, course syllabi, curriculum materials, software code, videos, and documentation published on this website are the exclusive property of InGage EduTech, its affiliates, or its authorized licensing partners.",
        "Except as explicitly permitted in writing, you may not copy, reproduce, modify, republish, distribute, sell, license, reverse engineer, or commercially exploit any website content or proprietary assets.",
        "Third-party trademarks and logos (such as Google, Oracle, IBM, Skill India, and Naan Mudhalvan) referenced on the website are the property of their respective owners and used solely to denote authorized training partnerships and ecosystem affiliations.",
      ],
    },
    {
      id: "user-submitted-content",
      number: "08",
      navLabel: "User-Submitted Content",
      title: "User-Submitted Content & Submissions",
      lead: "You retain ownership of your submitted materials while granting InGage authorization to process your applications.",
      paragraphs: [
        "By transmitting or submitting materials (including project repositories, portfolio files, feedback, or resumes) through our website:",
      ],
      items: [
        "You warrant that you own or have obtained all necessary licenses, permissions, and rights to submit such content.",
        "You grant InGage EduTech a non-exclusive license to process, review, store, and utilize the submission strictly for evaluation, admission, certification, or recruitment purposes.",
        "You agree that submissions shall not contain unlawful, defamatory, obscene, infringing, or objectionable content.",
      ],
    },
    {
      id: "third-party-services",
      number: "09",
      navLabel: "Third-Party Services",
      title: "Third-Party Links & Partner Platforms",
      lead: "Our website may link to third-party tools, certification portals, and enterprise platforms.",
      paragraphs: [
        "The InGage EduTech website may contain hyperlinks to third-party platforms, certification assessment engines, or enterprise partner portals.",
        "InGage EduTech does not control, endorse, or assume responsibility for the content, privacy practices, terms, or availability of third-party platforms. Your interactions with third-party websites are governed exclusively by their respective terms.",
      ],
    },
    {
      id: "website-accuracy",
      number: "10",
      navLabel: "Website Accuracy",
      title: "Accuracy of Information",
      lead: "We strive to maintain accurate, up-to-date information across all portal sections.",
      paragraphs: [
        "While InGage EduTech makes reasonable efforts to ensure the accuracy and reliability of all information presented on this website, occasional typographic errors, inaccuracies, or delays in curriculum updates may occur.",
        "We reserve the right to correct, update, modify, or remove content at any time without prior notice. We do not warrant that all website information will be completely error-free or uninterrupted at all times.",
      ],
    },
    {
      id: "disclaimer",
      number: "11",
      navLabel: "Disclaimer",
      title: "Disclaimer of Warranties",
      lead: "Website content and educational guidance are provided on an 'as is' and 'as available' basis.",
      paragraphs: [
        "All information, materials, and services provided through this website are made available on an \"as is\" and \"as available\" basis without warranties of any kind, whether express, implied, or statutory.",
        "InGage EduTech expressly disclaims all implied warranties, including warranties of merchantability, fitness for a particular purpose, non-infringement, and accuracy.",
        "Descriptions of career certificates, internship pathways, or skill training do not constitute a representation, warranty, or guarantee of employment, specific compensation, or examination outcomes. Individual results depend upon student dedication, performance, and external hiring market dynamics.",
      ],
    },
    {
      id: "limitation-of-liability",
      number: "12",
      navLabel: "Limitation of Liability",
      title: "Limitation of Liability",
      lead: "To the maximum extent permitted by law, InGage EduTech disclaims liability for indirect or consequential damages.",
      paragraphs: [
        "To the maximum extent permitted under applicable law, InGage EduTech, its directors, officers, employees, advisors, and affiliates shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising out of or in connection with:",
      ],
      items: [
        "Your access to, use of, or inability to access or use this website or its services.",
        "Any temporary interruption, suspension, or termination of website availability.",
        "Any reliance placed on information or content made available on the website.",
        "Any unauthorized access to or alteration of transmissions or data.",
      ],
      paragraphsAfter: [
        "Nothing in these Terms shall limit or exclude liability where such limitation or exclusion is prohibited by applicable statutory law.",
      ],
    },
    {
      id: "privacy",
      number: "13",
      navLabel: "Privacy",
      title: "Privacy & Data Protection",
      lead: "Your use of this website is also governed by our comprehensive Privacy Policy.",
      paragraphs: [
        "Your privacy is important to us. Please review our Privacy Policy, which is incorporated into these Terms by reference, to understand how we collect, use, and protect your personal information.",
        "By using this website, you consent to the data collection and handling practices detailed in our Privacy Policy.",
      ],
      hasPrivacyLink: true,
    },
    {
      id: "changes-to-terms",
      number: "14",
      navLabel: "Changes to Terms",
      title: "Changes to These Terms",
      lead: "We reserve the right to revise or modify these Terms & Conditions as necessary.",
      paragraphs: [
        "InGage EduTech may revise, amend, or update these Terms & Conditions from time to time to reflect modifications in our offerings, legal requirements, or operational procedures.",
        "Any revisions will be posted directly on this page with an updated \"Last Updated\" date. Your continued access to or use of the website following the posting of updated Terms constitutes your binding acceptance of the revisions.",
      ],
    },
    {
      id: "suspension-or-termination",
      number: "15",
      navLabel: "Suspension or Termination",
      title: "Suspension or Termination of Access",
      lead: "We reserve the right to restrict or terminate access in cases of misuse or policy violations.",
      paragraphs: [
        "InGage EduTech reserves the right, in its sole discretion and without prior notice, to suspend, restrict, or terminate your access to the website or specific portal modules if we determine that you have violated these Terms, engaged in fraudulent activities, or compromised platform security.",
      ],
    },
    {
      id: "governing-law",
      number: "16",
      navLabel: "Governing Law",
      title: "Governing Law & Jurisdiction",
      lead: "These Terms are governed by the laws of India.",
      paragraphs: [
        `These Terms & Conditions and any disputes, claims, or controversies arising out of or related to your use of this website or our services shall be governed by and construed in accordance with the laws of India. Subject to the grievance redressal process below, the courts at ${COMPANY.jurisdiction} shall have exclusive jurisdiction.`,
      ],
      callout: {
        label: "Applicable Jurisdiction",
        text: `Laws of India · Courts at ${COMPANY.jurisdiction}`,
      },
    },
    {
      id: "grievance-redressal",
      navLabel: "Grievance Redressal",
      title: "Grievance Redressal",
      lead: "Complaints about our services, payments, or this website can be raised with our Grievance Officer.",
      paragraphs: [
        "In accordance with the Consumer Protection (E-Commerce) Rules, 2020 and the Information Technology Act, 2000, you may contact our Grievance Officer with any complaint. We acknowledge complaints within 48 hours and aim to resolve them within 30 days of receipt.",
      ],
      isGrievanceSection: true,
    },
    {
      id: "contact-us",
      number: "17",
      navLabel: "Contact Us",
      title: "Questions About These Terms?",
      lead: "Contact our administration and legal compliance team for any inquiries regarding these Terms.",
      paragraphs: [
        "If you have questions, feedback, or concerns regarding these Terms & Conditions, please contact InGage EduTech through our official communication channels:",
      ],
      isContactSection: true,
    },
  ]),
};

// ==========================================
// CANCELLATION & REFUND POLICY
// ==========================================
export const refundPolicyData = {
  title: "Cancellation & Refund Policy",
  subtitle:
    "How to cancel a program registration, which payments are refundable, and how long refunds take to reach you.",
  lastUpdated: LAST_UPDATED_DATE,
  entity: ENTITY,
  sections: numbered([
    {
      id: "scope",
      navLabel: "Scope",
      title: "Scope of This Policy",
      lead: "This policy applies to fees paid online on this website.",
      paragraphs: [
        `This Cancellation & Refund Policy applies to payments made on this website to ${COMPANY.legalName} for Google Certified Career Programs, courses, workshops, and other paid training programs ("Programs").`,
        "Services provided to colleges and institutions under a separate agreement, memorandum of understanding (MoU), or purchase order — such as Centre of Excellence (CoE) lab setups and Faculty Development Programs — are governed by the cancellation and refund terms of that agreement.",
      ],
    },
    {
      id: "cancellation-by-you",
      navLabel: "Cancellation by You",
      title: "Cancellation by You",
      lead: "You can cancel for a full refund within 7 days of payment, as long as your program has not started.",
      items: [
        "Full refund: if you request cancellation within 7 days of payment and before your program access is activated or your first session begins, whichever is earlier.",
        "After your program access is activated, learning materials are shared, or you have attended your first session, the fee is not refundable, except in the situations described in Cancellation by InGage and Failed or Duplicate Payments below.",
        "Batch transfer: instead of cancelling, you may request a one-time transfer to a later batch of the same program at no extra cost, at least 48 hours before your batch starts, subject to seat availability.",
      ],
    },
    {
      id: "non-refundable",
      navLabel: "Non-Refundable Items",
      title: "Non-Refundable Items",
      lead: "Some items cannot be refunded once they have been provided.",
      items: [
        "Complimentary (free) courses included with a paid program.",
        "Third-party certification exam vouchers or exam fees once the voucher has been issued to you.",
        "Programs that have been completed, or sessions that have already been delivered.",
      ],
    },
    {
      id: "cancellation-by-ingage",
      navLabel: "Cancellation by InGage",
      title: "Cancellation or Rescheduling by InGage",
      lead: "If we cancel your program, you will not lose your money.",
      paragraphs: [
        "If InGage cancels a program, or postpones its start by more than 30 days, you may choose either a full refund or a free transfer to another batch or program of equal value.",
      ],
    },
    {
      id: "failed-or-duplicate-payments",
      navLabel: "Failed or Duplicate Payments",
      title: "Failed or Duplicate Payments",
      lead: "Money debited without a confirmed registration is always returned.",
      items: [
        "Failed transactions: if your account is debited but the payment fails, the amount is usually reversed automatically by the payment gateway or your bank within 5–7 working days. If it is not, contact us with your transaction reference and we will help trace it.",
        "Duplicate payments: if you are charged more than once for the same registration, the extra amount is refunded in full within 7 working days of it being identified.",
      ],
    },
    {
      id: "how-to-request",
      navLabel: "How to Request a Refund",
      title: "How to Request a Cancellation or Refund",
      lead: "Email us with your payment details and we will respond within 2 working days.",
      paragraphs: [
        `Send your request to ${COMPANY.email} with the subject "Cancellation / Refund Request", including:`,
      ],
      items: [
        "Your full name, registered email address, and phone number.",
        "The program name and batch.",
        "Your payment transaction ID or order reference.",
        "The reason for cancellation (optional, but it helps us improve).",
      ],
      paragraphsAfter: [
        "We acknowledge requests within 2 working days and confirm the outcome within 5 working days of receiving all required details.",
      ],
    },
    {
      id: "refund-timeline",
      navLabel: "Refund Timeline",
      title: "Refund Method & Timeline",
      lead: "Approved refunds go back to your original payment method.",
      items: [
        "Approved refunds are initiated within 5–7 working days of approval.",
        "Refunds are credited only to the original payment method (UPI, card, net banking, or wallet) used for the payment. We do not make cash refunds.",
        "Once initiated, the time for the amount to appear in your account depends on your bank or card issuer, typically 5–10 working days.",
      ],
    },
    {
      id: "contact-us",
      navLabel: "Contact Us",
      title: "Questions About Refunds?",
      lead: "Our team is available to help with cancellations and refunds.",
      paragraphs: [
        `For any question about cancellations or refunds, contact us during our working hours (${COMPANY.supportHours}):`,
      ],
      isContactSection: true,
    },
  ]),
};

// ==========================================
// SHIPPING & DELIVERY POLICY
// ==========================================
export const deliveryPolicyData = {
  title: "Shipping & Delivery Policy",
  subtitle:
    "Our programs are educational services delivered online or in person. Here is how and when you receive access after payment.",
  lastUpdated: LAST_UPDATED_DATE,
  entity: ENTITY,
  sections: numbered([
    {
      id: "nature-of-services",
      navLabel: "Nature of Services",
      title: "Nature of Our Services",
      lead: "We provide educational and training services. No physical products are shipped.",
      paragraphs: [
        `${COMPANY.legalName} (${COMPANY.brandName}) offers training programs, courses, workshops, and certification preparation. These are delivered as live online sessions, self-paced online content and labs, or in-person sessions at partner colleges where stated in the program details.`,
        "Because we do not sell physical goods, there is no physical shipping and no shipping charge.",
      ],
    },
    {
      id: "delivery-timeline",
      navLabel: "Delivery Timeline",
      title: "When You Receive Access",
      lead: "Access details are sent to you electronically after your payment is confirmed.",
      items: [
        "Payment confirmation: sent to your registered email address or phone number (SMS/WhatsApp) immediately, and in any case within 24 hours of successful payment.",
        "Program access: login details for the learning platform, the class schedule, session links, and the student community group are shared within 48 hours of payment confirmation, and at least 24 hours before your batch starts.",
        "Registrations made less than 48 hours before a batch starts receive access before the first session, or are moved to the next batch with your consent.",
      ],
    },
    {
      id: "mode-of-delivery",
      navLabel: "Mode of Delivery",
      title: "Mode of Delivery",
      lead: "All access details and materials are delivered digitally.",
      items: [
        "Live sessions are conducted online (via a video-conferencing platform) or in person, as stated in the program details.",
        "Hands-on labs and skill badges are accessed through partner learning platforms such as Google Cloud Skills Boost.",
        "Course materials, recordings (where offered), and announcements are shared through our learning platform, email, or the official student community group.",
      ],
    },
    {
      id: "certificates",
      navLabel: "Certificates",
      title: "Certificates & Credentials",
      lead: "Certificates and badges are issued digitally.",
      paragraphs: [
        "Course completion certificates and digital skill badges are issued electronically within 15 working days of your meeting the completion criteria. Certificates for third-party certification exams are issued by the respective certification body according to its own timelines.",
      ],
    },
    {
      id: "service-area",
      navLabel: "Service Area",
      title: "Service Area",
      lead: "Our online programs are available to students across India.",
      paragraphs: [
        "Online programs can be attended from anywhere with a stable internet connection. In-person sessions take place at the venue stated in the program details.",
      ],
    },
    {
      id: "non-receipt",
      navLabel: "Not Received Access?",
      title: "If You Have Not Received Access",
      lead: "Contact us and we will fix it within 2 working days.",
      paragraphs: [
        `If you have not received your confirmation or access details within 48 hours of payment, please check your spam folder and then email ${COMPANY.email} or call ${COMPANY.phoneDisplay} with your transaction ID. We will resolve delivery issues within 2 working days. If we are unable to deliver the program you paid for, you will receive a full refund under our Cancellation & Refund Policy.`,
      ],
      links: [{ label: "Cancellation & Refund Policy", path: "/cancellation-and-refund-policy" }],
    },
    {
      id: "contact-us",
      navLabel: "Contact Us",
      title: "Contact Us",
      lead: "Reach our support team for any delivery-related question.",
      paragraphs: [
        `Our team is available ${COMPANY.supportHours}:`,
      ],
      isContactSection: true,
    },
  ]),
};
