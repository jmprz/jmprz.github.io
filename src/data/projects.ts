import type { Project } from "../types/portfolio";
export const projects: Project[] = [
  {
    id: "lmms-ccs",
    image: "/images/projects/lmms-ccs/overview.webp",
    imageAlt:
      "LMMS-CCS sign-in screen for the EARIST College of Computing Studies",
    name: "LMMS-CCS",
    category: "Thesis project",
    date: "November 2026",
    featured: true,
    description:
      "A learning and monitoring management system designed to support early academic intervention, bringing learning activities and student engagement into one place.",
    repository: "https://github.com/jmprz/LMMS-CCS",
    technologies: ["Laravel", "PHP", "MySQL", "Python", "Scikit-learn"],
    features: [
      "Learning material management",
      "Quiz and task management",
      "Session-based attendance",
      "Engagement and assessment analytics",
    ],
    note: "Research in progress: academic risk detection and personalized recommendations are intended capabilities. Implementation of these and the learning modules has not been independently verified.",
  },
  {
    id: "wds",
    image: "/images/projects/wds/overview.webp",
    imageAlt:
      "EARIST Web Development Services posting request form with requester and scheduling fields",
    name: "Web Development Services",
    category: "Institutional project",
    date: "March 2026",
    featured: true,
    description:
      "A centralized administrative management system for institutional requests, office workflows, and documentation.",
    repository: "https://github.com/jmprz/Web-Development-Services",
    technologies: ["Laravel", "Tailwind CSS", "Alpine.js", "MySQL"],
    features: [
      "Administrative dashboard",
      "Request and task management",
      "Status tracking & deadline alerts",
      "PDF document generation",
    ],
    note: "Core features and stack are documented in the public project README.",
  },
  {
    id: "sop-alumni",
    image: "/images/projects/sop-alumni/overview.webp",
    imageAlt: "EARIST SOP Alumni Portal sign-in and registration screen",
    name: "SOP-Alumni",
    category: "Information management",
    description:
      "Alumni tracking and information management for the Special Opportunity Program of EARIST Manila.",
    repository: "https://github.com/jmprz/SOP-Alumni",
    technologies: ["PHP", "MySQL", "CSS"],
  },
  {
    id: "petspector",
    image: "/images/projects/petspector/overview.webp",
    imageAlt:
      "PetSpector login and mobile dashboard with breed and mood detection activity",
    name: "PetSpector",
    category: "AI-integrated mobile app",
    description:
      "Pet breed identification and potential health and behavioral insights through image and video analysis.",
    repository: "https://github.com/jmprz/PetSpector",
    technologies: ["Flutter", "Firebase", "Gemini API"],
  },
  {
    id: "comsa-tracker",
    image: "/images/projects/comsa-tracker/overview.webp",
    imageAlt:
      "COMSA-Tracker dashboard with event overview, task status, and upcoming deadlines",
    name: "COMSA-Tracker",
    category: "Event management",
    description:
      "An event and task management system for the Computer Science Student Association at EARIST Manila.",
    repository: "https://github.com/jmprz/COMSA-Tracker",
    technologies: ["PHP", "MySQL", "Bootstrap"],
  },
  {
    id: "comsa-now",
    name: "COMSA-NOW",
    category: "Student community",
    description:
      "A platform connecting Computer Science students at EARIST Manila.",
    repository: "https://github.com/jmprz/COMSA-NOW",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    image: "/images/projects/comsa-now/overview.webp",
    imageAlt: "COMSA-NOW public landing page with community mission and events",
  },
  {
    id: "fintrack",
    image: "/images/projects/fintrack/overview.webp",
    imageAlt:
      "FinTrack sales management interface with accounting summaries and sales entries",
    name: "FinTrack",
    category: "Business application",
    description:
      "An accounting management system for eCLICK Business Solutions.",
    repository: "https://github.com/jmprz/fintrack_php",
    technologies: ["PHP", "MySQL", "Tailwind CSS"],
  },
  {
    id: "seeknfind",
    name: "SeekNFind",
    category: "Information management",
    description:
      "A lost and found information management system that helps reconnect people with their belongings.",
    repository: "https://github.com/jmprz/seeknfind",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    image: "/images/projects/seeknfind/overview.webp",
    imageAlt:
      "SeekNFind lost and found application displaying demonstration items",
  },
];
