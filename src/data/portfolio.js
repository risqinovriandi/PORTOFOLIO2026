/**
 * Single source of truth for the ATS-friendly portfolio content.
 *
 * Only verified facts are stated as facts. Fields that still need confirmation
 * are left empty and rendered with an explicit "Not yet confirmed." message
 * instead of invented data, dates, links, or results.
 */

export const profile = {
  name: "Risqi Novriandi",
  professionalIdentity: "Informatics Student | Expected Graduate — January 2027",
  headline: "Exploring technology. Building solutions. Creating impact.",
  intro:
    "An Informatics student with an interest in technology, software development, information systems, and digital innovation. Passionate about learning, problem-solving, and developing practical solutions through technology.",
  summary: [
    "Risqi Novriandi is an Informatics student at Universitas Singaperbangsa Karawang (UNSIKA), expected to graduate in January 2027.",
    "His project work includes an Internet of Things system that monitors growing-media conditions and supports plant recommendations through a web dashboard, and a web-based information system for a private workshop.",
    "He took part in a six-month volunteer program with Pertamina Foundation (Sobat Bumi) and a six-month Independent Study program in Internet of Things organized by MySkill.",
    "He is interested in software development, information systems, databases, data processing, and the Internet of Things.",
  ],
  focusAreas: [
    "Software Development",
    "Information Systems",
    "Database Management",
    "Networking",
    "Data Processing",
    "Internet of Things",
    "Technology and Digital Innovation",
  ],
  cv: "/assets/documents/risqi-novriandi-cv.pdf",
  email: "risqinovriandi03@gmail.com",
  whatsappUrl: "https://wa.me/6288210719644",
  contactChannels: [
    {
      label: "Email",
      value: "risqinovriandi03@gmail.com",
      href: "mailto:risqinovriandi03@gmail.com",
    },
    {
      label: "WhatsApp",
      value: "+62 882-1071-9644",
      href: "https://wa.me/6288210719644",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/risqi-novriandi",
      href: "https://linkedin.com/in/risqi-novriandi",
    },
    {
      label: "GitHub",
      value: "github.com/risqinovriandi",
      href: "https://github.com/risqinovriandi",
    },
  ],
};

export const education = {
  university: "Universitas Singaperbangsa Karawang (UNSIKA)",
  program: "S1 Informatika",
  status: "Prospective graduate — not yet graduated",
  expectedGraduation: "January 2027",
};

export const skillGroups = [
  {
    title: "Internet of Things",
    items: [
      "ESP32",
      "NPK Sensor",
      "Soil Moisture Sensor SEN0308",
      "DHT22",
      "MAX485 / RS485",
    ],
  },
  {
    title: "Web Development",
    items: ["Web-based information system development", "Web dashboard development"],
  },
  {
    title: "Database Management",
    items: ["Firebase Realtime Database"],
  },
  {
    title: "Methods",
    items: ["Rule Based Matching"],
  },
  {
    title: "Soft Skills",
    items: ["Teamwork", "Research"],
  },
  {
    title: "Programming Languages",
    items: [],
  },
  {
    title: "Data Analytics",
    items: [],
  },
  {
    title: "Tools & Technologies",
    items: [],
  },
];

export const projects = [
  {
    id: "bengkel-web-information-system",
    title: "Sistem Informasi Web Bengkel Pribadi",
    category: "Web Development",
    role: "Owner and Project Developer",
    period: "",
    description:
      "Web-based information system project to support the management and daily operations of a private workshop.",
    responsibilities: [
      "Initiated the system development based on the workshop's operational needs.",
      "Identified user requirements from the perspective of the workshop owner.",
      "Developed the web system to support workshop management.",
    ],
    technologies: [],
    outcome: "",
    repository: "",
  },
  {
    id: "iot-home-gardening-monitoring",
    title: "IoT-Based Home Gardening Monitoring and Plant Recommendation System",
    category: "Internet of Things / Academic Project",
    role: "Final Project Developer",
    period: "",
    description:
      "Designed an Internet of Things system that monitors growing-media conditions and integrates with a web dashboard to support plant recommendations.",
    responsibilities: [
      "Designed the integration between the ESP32 and multiple sensors.",
      "Read NPK, soil moisture, temperature, and air humidity parameters.",
      "Sent sensor data to Firebase Realtime Database.",
      "Developed the web dashboard for displaying monitoring data.",
      "Applied Rule Based Matching to recommend plants based on environmental parameters.",
    ],
    technologies: [
      "ESP32",
      "NPK Sensor",
      "Soil Moisture Sensor SEN0308",
      "DHT22",
      "MAX485 / RS485",
      "Firebase Realtime Database",
      "Web Dashboard",
      "Rule Based Matching",
    ],
    outcome: "",
    repository: "",
  },
];

export const experiences = [
  {
    id: "sobat-bumi-pertamina-foundation",
    type: "Volunteer Program",
    title: "Sobat Bumi",
    organization: "Pertamina Foundation",
    role: "Staff",
    employmentType: "Internship (Magang)",
    period: "July 2025 – December 2025",
    duration: "6 months",
    location: "Indonesia — On-site",
    description:
      "Designed, built, and developed a garden watering automation system project based on the Internet of Things.",
    skills: ["Teamwork", "Research"],
    note: "Additional skills not yet confirmed.",
  },
  {
    id: "independent-study-myskill",
    type: "Independent Study",
    title: "Independent Study Program — Internet of Things",
    organization: "MySkill",
    role: "Participant",
    employmentType: "Independent Study (Studi Independen)",
    period: "July 2024 – December 2024",
    duration: "6 months",
    location: "Indonesia — Remote",
    description:
      "Participated in an Internet of Things Independent Study program organized by MySkill.",
    skills: [],
    note: "Learning topics and detailed program content are not yet confirmed.",
  },
];

export const certifications = [
  {
    id: "assistant-web-developer",
    title: "Assistant Web Developer",
    program: "Digital Talent Academy",
    issuer: "Digital Talent Scholarship",
    issued: "December 2026",
    validUntil: "",
    credentialId: "21211988840-11801",
  },
  {
    id: "fundamental-associate-network-administrator",
    title: "Fundamental of Associate Network Administrator – Nasional",
    issuer: "Digital Talent Scholarship",
    issued: "December 2026",
    validUntil: "December 2029",
    credentialId: "",
  },
];
