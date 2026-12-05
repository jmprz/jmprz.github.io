import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { AchievementCard } from "../components/AchievementCard";
import { achievements } from "../data/achievements";
import * as credentials from "../utils/credentials";
import { Hero } from "../sections/Hero";
import { profile } from "../data/profile";
const originalResumeDescriptor = Object.getOwnPropertyDescriptor(
  profile,
  "resumeGoogleDriveUrl",
)!;
const achievement = {
  ...achievements[0],
  certificateUrl: undefined,
  credentialVerificationUrl: undefined,
  certificateThumbnail: undefined,
};
afterEach(() => {
  Object.defineProperty(
    profile,
    "resumeGoogleDriveUrl",
    originalResumeDescriptor,
  );
});

describe("achievement credentials", () => {
  it("retains the priority order and separates scores from descriptions", () => {
    expect(achievements.map((item) => item.title)).toEqual([
      "TOPCIT 2026",
      "NASA International Space Apps Challenge 2026",
      "NDC Breaking Enigma 2025 Hackathon",
    ]);
    render(<AchievementCard achievement={achievement} index={0} />);
    expect(screen.getByLabelText("Score: 700 / 1000")).toBeInTheDocument();
    expect(
      screen.getByText("Test of Practical Competency in ICT"),
    ).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
  it("renders safe Drive viewing and official verification actions independently", () => {
    const certificate = "https://drive.google.com/file/d/test-fixture/view";
    const verification = "https://issuer.example/verify/test-fixture";
    const view = render(
      <AchievementCard
        achievement={{
          ...achievement,
          issuingOrganization: "Test issuer",
          certificateUrl: certificate,
          credentialVerificationUrl: verification,
        }}
        index={0}
      />,
    );
    expect(screen.getByText("Test issuer")).toBeInTheDocument();
    for (const [name, href] of [
      ["View Certificate", certificate],
      ["Verify Credential", verification],
    ]) {
      const link = screen.getByRole("link", { name: new RegExp(name) });
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
    view.rerender(
      <AchievementCard
        achievement={{
          ...achievement,
          credentialVerificationUrl: verification,
        }}
        index={0}
      />,
    );
    expect(
      screen.queryByRole("link", { name: /View Certificate/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Verify Credential/ }),
    ).toBeInTheDocument();
  });
  it("rejects local PDFs, untrusted hosts, malformed Drive links, and unsafe schemes", () => {
    const local = "/certificates/test-fixture.pdf";
    expect(credentials.googleDriveDocumentUrl(local)).toBeUndefined();
    for (const url of [
      "javascript:alert(1)",
      "data:application/pdf,test",
      "//example.com/file.pdf",
      "http://example.com/file.pdf",
      "https:example.com/file.pdf",
      "https://user:password@example.com/",
      "https://drive.google.com.evil.example/file/d/test/view",
      "https://example.com/file/d/test/view",
      "https://drive.google.com/file/d/test/edit",
      "https://drive.google.com/file/d//view",
      "https://drive.google.com:8443/file/d/test/view",
      "https://drive.google.com/drive/folders/test",
    ]) {
      expect(credentials.googleDriveDocumentUrl(url)).toBeUndefined();
    }
    render(
      <AchievementCard
        achievement={{
          ...achievement,
          certificateUrl: local,
          credentialVerificationUrl: "javascript:alert(1)",
        }}
        index={0}
      />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
  it("opens a Drive certificate and gracefully removes a failed reviewed thumbnail", () => {
    // Fixtures are mocked registry results; no nonexistent files are published.
    const document =
      "https://drive.google.com/file/d/test-fixture/view?usp=sharing";
    const thumbnail = "/images/achievements/test-fixture.webp";
    vi.spyOn(credentials, "certificateThumbnail").mockReturnValue(thumbnail);
    render(
      <AchievementCard
        achievement={{
          ...achievement,
          certificateUrl: document,
          certificateThumbnail: thumbnail,
        }}
        index={0}
      />,
    );
    expect(
      screen.getByRole("link", { name: /View Certificate/ }),
    ).toHaveAttribute("href", document);
    const image = screen.getByRole("img", {
      name: /Redacted certificate preview/,
    });
    expect(image).toHaveAttribute("loading", "lazy");
    fireEvent.error(image);
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /View Certificate/ }),
    ).toBeInTheDocument();
  });
  it("does not load unreviewed external or missing thumbnails", () => {
    expect(
      credentials.certificateThumbnail(
        "https://example.com/private-preview.png",
      ),
    ).toBeUndefined();
    expect(
      credentials.certificateThumbnail("/images/achievements/missing.webp"),
    ).toBeUndefined();
  });
});

describe("external resume", () => {
  it("renders a secure document viewing link without download behavior", () => {
    const url =
      "https://drive.google.com/file/d/test-resume/view?usp=sharing&resourcekey=test";
    Object.defineProperty(profile, "resumeGoogleDriveUrl", {
      value: url,
      writable: true,
      configurable: true,
    });
    render(<Hero />);
    const link = screen.getByRole("link", { name: /View Resume/ });
    expect(link).toHaveAttribute("href", url);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).not.toHaveAttribute("download");
    expect(
      screen.queryByRole("button", { name: /Resume/ }),
    ).not.toBeInTheDocument();
  });
  it.each([
    undefined,
    "",
    "/resume/local.pdf",
    "javascript:alert(1)",
    "https://example.com/resume.pdf",
    "http://drive.google.com/file/d/test/view",
    "https://drive.google.com/",
  ])("hides missing or invalid resume URL: %s", (url) => {
    Object.defineProperty(profile, "resumeGoogleDriveUrl", {
      value: url,
      writable: true,
      configurable: true,
    });
    render(<Hero />);
    expect(
      screen.queryByRole("link", { name: /View Resume/ }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Resume/ }),
    ).not.toBeInTheDocument();
  });
  it.each([
    undefined,
    "",
    "https://example.com/certificate.pdf",
    "https://drive.google.com/file/d/test/edit",
  ])("hides missing or invalid certificate URL: %s", (url) => {
    render(
      <AchievementCard
        achievement={{ ...achievement, certificateUrl: url }}
        index={0}
      />,
    );
    expect(
      screen.queryByRole("link", { name: /View Certificate/ }),
    ).not.toBeInTheDocument();
  });
});
