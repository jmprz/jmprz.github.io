import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { SectionHeading } from "../components/SectionHeading";
import { FeaturedProjectCard, ProjectCard } from "../components/ProjectCard";
export function FeaturedProjects() {
  return (
    <section id="projects" className="section-shell section-space">
      <div className="section-heading-row">
        <SectionHeading
          eyebrow="Selected work"
          title="Built with purpose."
          description="Systems that connect people, simplify workflows, and make everyday work a little easier."
        />
        <a
          className="text-link"
          href="https://github.com/jmprz"
          target="_blank"
          rel="noopener noreferrer"
        >
          More on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="featured-list">
        {projects
          .filter((project) => project.featured)
          .map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
      </div>
    </section>
  );
}
export function OtherProjects() {
  return (
    <section id="other-projects" className="section-shell section-space">
      <SectionHeading
        eyebrow="More things I’ve built"
        title="A growing collection."
        description="From student communities to mobile experiments, each project is another opportunity to learn."
      />
      <div className="other-projects">
        {projects
          .filter((project) => !project.featured)
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
    </section>
  );
}
