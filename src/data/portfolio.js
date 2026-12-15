/**
 * Single source of truth for the ATS-friendly portfolio content.
 * Only verified facts are stated as facts; missing information is explicitly
 * marked with the shared placeholder string below.
 */
export const placeholder = "Not yet provided — add verified information.";

export const profile = {
  name: "Risqi Novriandi",
  initials: "RN",
  professionalIdentity: "Informatics Student | Expected Graduate — January 2027",
  headline:
    "Exploring technology, building practical solutions, and growing through real-world projects.",
  summary: [
    "Risqi Novriandi is an Informatics student at Universitas Singaperbangsa Karawang (UNSIKA), expected to graduate in January 2027.",
    "Interested in information technology across software development, information systems, databases, data processing, and the Internet of Things.",
    "Has worked on academic and independent projects that developed technical knowledge, analytical thinking, problem-solving abilities, and collaboration skills.",
    "Focused on understanding problems clearly and creating solutions that provide practical value.",
  ],
  focusAreas: [
    "Software development",
    "Information systems",
    "Databases",
    "Data processing",
    "Internet of Things",
  ],
  photo: "",
  cv: "/assets/documents/risqi-novriandi-cv.pdf",
  email: "",
  socials: [
    { label: "Email", url: "" },
    { label: "GitHub", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "WhatsApp", url: "" },
  ],
};

export const education = {
  university: "Universitas Singaperbangsa Karawang (UNSIKA)",
  program: "S1 Informatika",
  status: "Prospective graduate — not yet graduated",
  expectedGraduation: "January 2027",
  details: [
    "Formal education in Informatics at the undergraduate level.",
    "Expected graduation date: January 2027. Status must be updated only after the degree is officially conferred.",
  ],
};

export const skillGroups = [
  { title: "Programming Languages", items: [placeholder] },
  { title: "Web Development", items: [placeholder] },
  { title: "Database Management", items: [placeholder] },
  { title: "Data Analytics", items: [placeholder] },
  { title: "Internet of Things", items: [placeholder] },
  { title: "Tools & Technologies", items: [placeholder] },
];

export const projects = [
  {
    id: "project-placeholder",
    title: "Project title to be added",
    category: "Academic or independent project",
    role: placeholder,
    period: placeholder,
    description:
      "Placeholder entry showing the project format. Replace with a factual description of a project actually completed by Risqi.",
    responsibilities: [placeholder],
    technologies: [placeholder],
    outcome: placeholder,
    repository: "",
    isPlaceholder: true,
  },
];

export const experiences = [
  {
    id: "volunteer-pertamina",
    type: "Volunteer Program",
    title: "Desa Energi Berdikari",
    organization: "Pertamina",
    role: "Volunteer — Energy Division",
    period: placeholder,
    description:
      "Participated in the Desa Energi Berdikari volunteer program organized by Pertamina, within the Energy division.",
    contributions: [placeholder],
    isPlaceholder: false,
  },
  {
    id: "independent-study-myskill",
    type: "Independent Study",
    title: "Independent Study Program",
    organization: "MySkill",
    role: "Independent study participant",
    period: placeholder,
    description:
      "Joined an independent study program organized by MySkill. Learning topics and program details are not yet confirmed.",
    contributions: [placeholder],
    isPlaceholder: false,
  },
  {
    id: "organizational-placeholder",
    type: "Academic & Organizational Activities",
    title: "Organizational or committee experience",
    organization: placeholder,
    role: placeholder,
    period: placeholder,
    description:
      "Placeholder entry for verified campus organization, committee, or academic activities.",
    contributions: [placeholder],
    isPlaceholder: true,
  },
];

export const certifications = [
  {
    id: "certification-placeholder",
    title: "Certification name to be added",
    issuer: placeholder,
    year: placeholder,
    description:
      "Placeholder entry. Add a certification only when the issuer, year, and credential details are verified.",
    credential: "",
    isPlaceholder: true,
  },
];
