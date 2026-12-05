import type { Skill, SkillGroup } from "../data/skills";
import { CodeXml } from "lucide-react";
export function SkillChip({ skill }: { skill: Skill }) {
  const Icon = skill.icon ?? CodeXml;
  return (
    <li className="skill-chip">
      <Icon aria-hidden="true" focusable="false" size={17} />
      <span>{skill.name}</span>
    </li>
  );
}
export function SkillCategory({ category }: { category: SkillGroup }) {
  return (
    <div className="skill-category">
      <div className="skill-title">
        <span>{category.label}</span>
        <h3>{category.title}</h3>
      </div>
      <ul className="skill-list">
        {category.skills.map((skill) => (
          <SkillChip key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );
}
