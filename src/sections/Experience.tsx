import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";
import { experience } from "../data/experience";
import { SectionHeading } from "../components/SectionHeading";
import { TechnologyChips } from "../components/ProjectCard";
export function Experience() {
  return (
    <section id="experience" className="section-shell section-space">
      <SectionHeading
        eyebrow="Where I contribute"
        title="Real work. Real responsibility."
      />
      <article className="experience">
        <div className="experience-aside">
          <span className="experience-icon">
            <BriefcaseBusiness size={26} />
          </span>
          <p>{experience.date}</p>
          <span className="current-badge">
            <span />
            Current role
          </span>
        </div>
        <div className="experience-copy">
          <div className="experience-title">
            <div>
              <h3>{experience.title}</h3>
              <p>{experience.organization}</p>
              <span>{experience.institution}</span>
            </div>
            <ArrowUpRight size={25} aria-hidden="true" />
          </div>
          <ul>
            {experience.responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <TechnologyChips items={experience.technologies} />
        </div>
      </article>
    </section>
  );
}
