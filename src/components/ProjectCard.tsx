import { useId, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  ExternalLink,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import type { Project } from "../types/portfolio";
export function ImagePlaceholder({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const Icon =
    project.id === "lmms-ccs"
      ? BookOpen
      : project.id === "wds"
        ? LayoutDashboard
        : Code2;
  return (
    <div
      className={`image-placeholder ${compact ? "compact" : ""} placeholder-${project.id}`}
      aria-label={`${project.name}: project preview pending`}
    >
      <div className="placeholder-mark">
        <Icon strokeWidth={1.25} />
      </div>
      <span className="placeholder-name">
        {project.id === "wds" ? "WDS" : project.name}
      </span>
      <span className="placeholder-caption">
        {project.category} <span aria-hidden="true">/</span> Preview coming soon
      </span>
    </div>
  );
}
export function ProjectImage({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const [failedImage, setFailedImage] = useState<string>();
  return project.image && failedImage !== project.image ? (
    <div className="project-image-frame">
      <img
        className="project-image"
        src={project.image}
        alt={project.imageAlt || `${project.name} application screenshot`}
        loading="lazy"
        width="960"
        height="540"
        onError={() => setFailedImage(project.image)}
      />
    </div>
  ) : (
    <ImagePlaceholder project={project} compact={compact} />
  );
}
export function TechnologyChips({ items }: { items: string[] }) {
  return (
    <ul className="chips" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a
        href={project.repository}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.name} GitHub repository (opens in a new tab)`}
      >
        <SiGithub size={17} />
        <span>View repository</span>
        <ArrowUpRight size={17} />
      </a>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.name} live demo (opens in a new tab)`}
        >
          Live demo <ExternalLink size={16} />
        </a>
      )}
    </div>
  );
}
export function FeaturedProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const toggleId = `${detailsId}-toggle`;
  const detailsLabel =
    project.id === "lmms-ccs"
      ? "Project scope & research status"
      : "Explore key features";
  return (
    <article className={`featured-project featured-${project.id}`}>
      <div className="featured-summary">
        <div className="featured-visual">
          <span className="project-number">0{index + 1} / SELECTED WORK</span>
          <ProjectImage project={project} />
        </div>
        <div className="featured-copy">
          <div className="project-meta">
            <span>{project.category}</span>
            <time>{project.date}</time>
          </div>
          <h3>{project.name}</h3>
          {project.id === "lmms-ccs" && (
            <p className="project-subtitle">
              Learning & Monitoring Management System
            </p>
          )}
          {project.id === "wds" && (
            <p className="project-subtitle">
              Management System · EARIST Manila
            </p>
          )}
          <p>{project.description}</p>
          <TechnologyChips items={project.technologies} />
          <button
            type="button"
            className="project-details-toggle"
            id={toggleId}
            aria-expanded={expanded}
            aria-controls={detailsId}
            aria-label={`${detailsLabel} for ${project.name}`}
            onClick={() => setExpanded((value) => !value)}
          >
            <span>{detailsLabel}</span>
            <ChevronDown size={17} aria-hidden="true" />
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
      <div
        className="project-details-panel"
        id={detailsId}
        role="region"
        aria-labelledby={toggleId}
        hidden={!expanded}
      >
        <ul>
          {project.features?.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <p className="project-note">{project.note}</p>
      </div>
    </article>
  );
}
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="small-project-visual">
        <ProjectImage project={project} compact />
      </div>
      <div className="small-project-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <TechnologyChips items={project.technologies} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
