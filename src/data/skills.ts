import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiBootstrap,
  SiTailwindcss,
  SiPhp,
  SiLaravel,
  SiPython,
  SiFastapi,
  SiNodedotjs,
  SiFlutter,
  SiKotlin,
  SiMysql,
  SiPostgresql,
  SiSqlite,
  SiFirebase,
  SiSupabase,
  SiScikitlearn,
  SiGooglegemini,
  SiGit,
  SiGithub,
  SiWordpress,
  SiFigma,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { BrainCircuit, Network, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
export interface Skill {
  name: string;
  icon?: IconType | LucideIcon;
}
export interface SkillGroup {
  title: string;
  label: string;
  skills: Skill[];
}
export const skillCategories: SkillGroup[] = [
  {
    title: "Frontend development",
    label: "01",
    skills: [
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Bootstrap", icon: SiBootstrap },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend development",
    label: "02",
    skills: [
      { name: "PHP", icon: SiPhp },
      { name: "Laravel", icon: SiLaravel },
      { name: "Python", icon: SiPython },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Java", icon: FaJava },
      { name: "REST APIs", icon: Network },
    ],
  },
  {
    title: "Mobile development",
    label: "03",
    skills: [
      { name: "Flutter", icon: SiFlutter },
      { name: "React Native", icon: SiReact },
      { name: "Kotlin", icon: SiKotlin },
    ],
  },
  {
    title: "Databases & services",
    label: "04",
    skills: [
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },
      { name: "Firebase", icon: SiFirebase },
      { name: "Supabase", icon: SiSupabase },
    ],
  },
  {
    title: "AI & machine learning",
    label: "05",
    skills: [
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "Machine Learning", icon: BrainCircuit },
      { name: "AI/ML API Integration", icon: Workflow },
      { name: "Gemini API", icon: SiGooglegemini },
    ],
  },
  {
    title: "Development tools",
    label: "06",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "WordPress", icon: SiWordpress },
      { name: "VS Code", icon: VscVscode },
      { name: "Figma", icon: SiFigma },
    ],
  },
];
