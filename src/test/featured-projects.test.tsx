import { afterEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FeaturedProjects } from "../sections/Projects";
import { projects } from "../data/projects";

afterEach(() => {
  delete document.documentElement.dataset.theme;
});

const states = [
  { name: "both collapsed", expanded: [false, false] },
  { name: "LMMS expanded only", expanded: [true, false] },
  { name: "WDS expanded only", expanded: [false, true] },
  { name: "both expanded", expanded: [true, true] },
];

describe.each(["light", "dark"])(
  "featured disclosures in %s theme",
  (theme) => {
    it.each(states)(
      "$name: panels expand independently below the summary",
      async ({ expanded }) => {
        document.documentElement.dataset.theme = theme;
        const user = userEvent.setup();
        render(<FeaturedProjects />);
        const cards = screen.getAllByRole("article");
        const featured = projects.filter((project) => project.featured);
        const imageNodes = cards.map((card, index) =>
          within(card).getByRole("img", { name: featured[index].imageAlt }),
        );
        const summaries = cards.map((card) =>
          card.querySelector(".featured-summary")!,
        );
        const initialSummaryContents = summaries.map(
          (summary) => summary.innerHTML,
        );
        const panels = cards.map((card) =>
          card.querySelector<HTMLElement>(".project-details-panel")!,
        );
        for (const [index, card] of cards.entries()) {
          const button = within(card).getByRole("button");
          expect(button).toHaveAttribute("aria-expanded", "false");
          expect(button).toHaveAttribute("aria-controls", panels[index].id);
          expect(panels[index]).toHaveAttribute("aria-labelledby", button.id);
          expect(panels[index]).not.toBeVisible();
          if (expanded[index]) await user.click(button);
        }
        for (const [index, card] of cards.entries()) {
          const button = within(card).getByRole("button");
          const panel = panels[index];
          expect(button).toHaveAttribute(
            "aria-expanded",
            String(expanded[index]),
          );
          expect(panel.hidden).toBe(!expanded[index]);
          if (expanded[index]) expect(panel).toBeVisible();
          expect(panel.parentElement).toBe(card);
          expect(summaries[index].nextElementSibling).toBe(panel);
          expect(summaries[index]).not.toContainElement(panel);
          expect(
            within(card).getByRole("img", { name: featured[index].imageAlt }),
          ).toBe(imageNodes[index]);
          expect(imageNodes[index]).toHaveAttribute(
            "src",
            featured[index].image,
          );
          // Details never enter the summary grid, whose geometry is left to CSS.
          expect(
            summaries[index].querySelector(".project-details-panel"),
          ).toBeNull();
          if (!expanded[index])
            expect(summaries[index].innerHTML).toBe(
              initialSummaryContents[index],
            );
          for (const feature of featured[index].features ?? [])
            expect(within(panel).getByText(feature)).toBeInTheDocument();
          expect(
            within(panel).getByText(featured[index].note!),
          ).toBeInTheDocument();
          expect(
            within(card).getByRole("link", { name: /GitHub repository/ }),
          ).toHaveAttribute("href", featured[index].repository);
        }
        expect(panels[0].id).not.toBe(panels[1].id);
      },
    );
  },
);

it("supports Enter and Space toggling without losing keyboard focus", async () => {
  const user = userEvent.setup();
  render(<FeaturedProjects />);
  const button = screen.getByRole("button", {
    name: /Project scope & research status for LMMS-CCS/,
  });
  button.focus();
  await user.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-expanded", "true");
  expect(button).toHaveFocus();
  await user.keyboard(" ");
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(button).toHaveFocus();
});
