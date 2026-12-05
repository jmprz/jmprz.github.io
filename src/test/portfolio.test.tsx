import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  within,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { ContactForm } from "../components/ContactForm";
import { ProjectImage } from "../components/ProjectCard";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { googleDriveDocumentUrl } from "../utils/credentials";

describe("portfolio", () => {
  it("renders the provided content, featured work, and honest resume state", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Thoughtful code.",
    );
    expect(
      screen.getByRole("heading", { name: "LMMS-CCS" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Web Development Services" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "TOPCIT 2026" }),
    ).toBeInTheDocument();
    const resumeLink = screen.queryByRole("link", { name: /View Resume/ });
    const configuredResume = googleDriveDocumentUrl(
      profile.resumeGoogleDriveUrl,
    );
    if (configuredResume)
      expect(resumeLink).toHaveAttribute("href", configuredResume);
    else expect(resumeLink).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Noteist" }),
    ).not.toBeInTheDocument();
    expect(
      within(document.getElementById("projects")!).getAllByRole("article"),
    ).toHaveLength(2);
    expect(
      within(document.getElementById("other-projects")!).getAllByRole(
        "article",
      ),
    ).toHaveLength(6);
    expect(screen.getByText(/Research in progress:/)).toBeInTheDocument();
  });
  it("uses safe, meaningful repository links and does not claim an unverified live demo", () => {
    render(<App />);
    for (const project of projects) {
      const link = screen.getByRole("link", {
        name: `View ${project.name} GitHub repository (opens in a new tab)`,
      });
      expect(link).toHaveAttribute("href", project.repository);
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    expect(
      screen.queryByRole("link", { name: /live demo/i }),
    ).not.toBeInTheDocument();
  });
  it("switches themes, persists the selection, and restores it on remount", async () => {
    const user = userEvent.setup();
    const view = render(<App />);
    await user.click(screen.getByRole("button", { name: /Theme: system/ }));
    expect(document.documentElement.dataset.theme).toBe("light");
    await user.click(screen.getByRole("button", { name: /Theme: light/ }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("portfolio-theme")).toBe("dark");
    view.unmount();
    render(<App />);
    expect(
      screen.getByRole("button", { name: /Theme: dark/ }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Theme: dark/ }));
    expect(localStorage.getItem("portfolio-theme")).toBe("system");
  });
  it("opens mobile navigation, closes on Escape with focus restored, and closes on selection", async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole("button", { name: "Open navigation" });
    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
    await user.click(button);
    await user.click(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Projects",
      }),
    );
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
  it("falls back safely when a screenshot is missing or fails", () => {
    const project = projects.find((item) => item.id === "comsa-now")!;
    const view = render(<ProjectImage project={project} />);
    fireEvent.error(screen.getByRole("img"));
    expect(
      screen.getByLabelText(/COMSA-NOW: project preview pending/),
    ).toBeInTheDocument();
    view.rerender(<ProjectImage project={projects[0]} />);
    expect(screen.getByRole("img")).toHaveAttribute("src", projects[0].image);
    view.rerender(
      <ProjectImage project={{ ...projects[0], image: undefined }} />,
    );
    expect(
      screen.getByLabelText(/LMMS-CCS: project preview pending/),
    ).toBeInTheDocument();
  });
});

describe("contact form (all network requests mocked)", () => {
  async function fillForm() {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/Your name/), "Test Visitor");
    await user.type(
      screen.getByLabelText(/Email address/),
      "visitor@example.com",
    );
    await user.type(
      screen.getByLabelText(/Your message/),
      "A mocked test message.",
    );
    return user;
  }
  it("validates required fields, whitespace, and email without a request", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    fireEvent.submit(screen.getByRole("form"));
    expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByLabelText(/Your name/)).toHaveFocus();
    fireEvent.change(screen.getByLabelText(/Your name/), {
      target: { value: "   " },
    });
    fireEvent.change(screen.getByLabelText(/Email address/), {
      target: { value: "invalid" },
    });
    fireEvent.submit(screen.getByRole("form"));
    expect(
      screen.getByText("Please enter a valid email address."),
    ).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
  it("announces loading and success, prevents duplicates, and resets the form", async () => {
    let resolve!: (value: { ok: boolean }) => void;
    const fetchMock = vi.fn(
      () =>
        new Promise<{ ok: boolean }>((done) => {
          resolve = done;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<ContactForm />);
    const user = await fillForm();
    await user.click(screen.getByRole("button", { name: /Send message/ }));
    expect(screen.getByRole("button", { name: /Sending/ })).toBeDisabled();
    fireEvent.submit(screen.getByRole("form"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    resolve({ ok: true });
    expect(
      await screen.findByText(/Your message has been sent/),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Your name/)).toHaveValue("");
  });
  it.each(["http", "network"])(
    "handles %s failures and retains the message for retry",
    async (failure) => {
      vi.stubGlobal(
        "fetch",
        failure === "http"
          ? vi.fn().mockResolvedValue({ ok: false })
          : vi.fn().mockRejectedValue(new Error("Offline")),
      );
      render(<ContactForm />);
      const user = await fillForm();
      await user.click(screen.getByRole("button", { name: /Send message/ }));
      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Please try again or email me directly.",
      );
      expect(screen.getByLabelText(/Your message/)).toHaveValue(
        "A mocked test message.",
      );
      await waitFor(() =>
        expect(
          screen.getByRole("button", { name: /Send message/ }),
        ).toBeEnabled(),
      );
    },
  );
});
