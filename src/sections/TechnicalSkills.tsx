import { skillCategories } from "../data/skills";
import { SkillCategory } from "../components/SkillCategory";
import { SectionHeading } from "../components/SectionHeading";
export function TechnicalSkills() {
  return (
    <section id="skills" className="section-shell section-space">
      <SectionHeading
        eyebrow="My toolkit"
        title="The tools behind the work."
        description="Technologies I’ve worked with across projects, research, and continuous learning."
      />
      <div className="skills-grid">
        {skillCategories.map((category) => (
          <SkillCategory key={category.title} category={category} />
        ))}
      </div>
    </section>
  );
}
