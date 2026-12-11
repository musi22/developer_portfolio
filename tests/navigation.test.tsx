import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

vi.mock("next/navigation", () => ({
  usePathname: () => "/hire",
}));

describe("SiteHeader Navigation & Theme Toggle", () => {
  it("renders all primary desktop navigation links and Resume CTA", () => {
    render(
      <ThemeProvider>
        <SiteHeader />
      </ThemeProvider>
    );

    expect(screen.getByRole("link", { name: /3d world/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /recruiter mode/i })).toHaveAttribute(
      "href",
      "/hire"
    );
    expect(screen.getByRole("link", { name: /projects/i })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: /open source/i })).toHaveAttribute(
      "href",
      "/open-source"
    );
    expect(screen.getByRole("link", { name: /writing/i })).toHaveAttribute("href", "/writing");
    expect(screen.getByRole("link", { name: /about/i })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: /contact/i })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: /resume/i })).toHaveAttribute("href", "/resume.pdf");
  });

  it("toggles mobile drawer and switches dark/light theme", () => {
    render(
      <ThemeProvider>
        <SiteHeader />
      </ThemeProvider>
    );

    const menuButton = screen.getByRole("button", { name: /open menu/i });
    fireEvent.click(menuButton);
    expect(screen.getByRole("button", { name: /close menu/i })).toBeInTheDocument();

    const themeButton = screen.getByRole("button", { name: /switch to light mode/i });
    fireEvent.click(themeButton);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(
      screen.getByRole("button", { name: /switch to dark mode/i })
    ).toBeInTheDocument();
  });
});
