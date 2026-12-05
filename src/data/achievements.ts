import type { Achievement } from "../types/portfolio";
export const achievements: Achievement[] = [
  // Add only reviewed, public-safe certificate references here.
  // Leave issuingOrganization unset until the exact issuer is confirmed.
  {
    title: "TOPCIT 2026",
    certificateUrl: "https://drive.google.com/file/d/1TNq_Om-7Tj5dXlR9YL_b982TI2Si_Qen/view?usp=sharing", // TOPCIT: sanitized Google Drive viewing URL.
    recognition: "Level 4",
    date: "July 23, 2026",
    description: "Test of Practical Competency in ICT",
    score: "700 / 1000",
    detail: "Data Management · 88.7%",
  },
  {
    title: "NASA International Space Apps Challenge 2026",
    certificateUrl: "https://drive.google.com/file/d/1rmnO23D1Ti8Bcc4il42aU1Mn0-V9oQQv/view?usp=sharing", // NASA Space Apps: Google Drive viewing URL.
    recognition: "Participant",
    date: "2026",
    description: "BioTelemetry",
    detail: "Collaborated on an astronaut health-monitoring software solution.",
  },
  {
    title: "NDC Breaking Enigma 2025 Hackathon",
    certificateUrl: "https://drive.google.com/file/d/1oC-0dNbN_hllaYuVyFcie35TQW9ujwP7/view?usp=sharing", // NDC Breaking Enigma: Google Drive viewing URL.
    recognition: "Top 15 Finalist",
    date: "December 2025",
    description: "GigDaddy · Frontend Developer",
    detail:
      "Built a responsive service-booking interface with Next.js, TypeScript, and Tailwind CSS.",
  },
];
