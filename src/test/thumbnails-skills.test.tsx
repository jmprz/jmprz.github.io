import { describe, it, expect, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProjectImage } from "../components/ProjectCard";
import { SkillCategory, SkillChip } from "../components/SkillCategory";
import { projects } from "../data/projects";
import { skillCategories } from "../data/skills";

afterEach(() => {
  delete document.documentElement.dataset.theme;
});

describe("project thumbnails", () => {
  it.each(projects)(
    "$id has a real WebP at its configured path and renders without a placeholder",
    (project) => {
      expect(project.image).toBe(
        `/images/projects/${project.id}/overview.webp`,
      );
      const bytes = readFileSync(resolve("public", project.image!.slice(1)));
      expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
      expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
      render(<ProjectImage project={project} />);
      const image = screen.getByRole("img", { name: project.imageAlt });
      expect(image).toHaveAttribute("src", project.image);
      expect(image).toHaveAttribute("loading", "lazy");
      fireEvent.load(image);
      expect(
        screen.queryByLabelText(/project preview pending/),
      ).not.toBeInTheDocument();
    },
  );
  it("keeps a genuine image failure accessible and recovers when the source changes", () => {
    const view = render(<ProjectImage project={projects[0]} />);
    fireEvent.error(screen.getByRole("img"));
    expect(
      screen.getByLabelText(`${projects[0].name}: project preview pending`),
    ).toBeInTheDocument();
    view.rerender(<ProjectImage project={projects[1]} />);
    expect(screen.getByRole("img")).toHaveAttribute("src", projects[1].image);
  });
});

describe("technical skill icons", () => {
  it.each(["light", "dark"])(
    "renders an SVG and readable label for every skill in %s theme",
    (theme) => {
      document.documentElement.dataset.theme = theme;
      const { container } = render(
        <>
          {skillCategories.map((category) => (
            <SkillCategory key={category.label} category={category} />
          ))}
        </>,
      );
      const skills = skillCategories.flatMap((category) => category.skills);
      expect(container.querySelectorAll(".skill-chip")).toHaveLength(
        skills.length,
      );
      expect(skillCategories).toHaveLength(6);
      for (const skill of skills) {
        expect(skill.icon).toBeDefined();
        const chip = screen.getByText(skill.name).closest("li")!;
        const svg = chip.querySelector("svg")!;
        expect(svg).not.toBeNull();
        expect(svg).toHaveAttribute("aria-hidden", "true");
        expect(svg).toHaveAttribute("focusable", "false");
        expect(svg).toHaveAttribute("width", "17");
        expect(
          svg.querySelector(
            "path, circle, rect, line, polyline, polygon, ellipse",
          ),
        ).not.toBeNull();
      }
    },
  );
  it("uses a shared semantic icon for a skill without a configured brand icon", () => {
    const { container } = render(
      <SkillChip skill={{ name: "Fallback test skill" }} />,
    );
    expect(screen.getByText("Fallback test skill")).toBeInTheDocument();
    expect(container.querySelector("svg")).toHaveClass("lucide-code-xml");
  });
});
