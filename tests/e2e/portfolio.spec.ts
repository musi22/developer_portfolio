import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test.describe("Portfolio V2 End-to-End Verification", () => {
  test("homepage renders verified hero, highlights, upstream PRs, projects, and zero console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("requestfailed", (req) => {
      failedRequests.push(`${req.url()} (${req.failure()?.errorText ?? "failed"})`);
    });

    await page.goto("/");

    await expect(page).toHaveTitle(/Rashmi Shaw/i);
    await expect(
      page.getByRole("heading", {
        name: /Building reliable systems for an AI-driven world/i,
        level: 1,
      })
    ).toBeVisible();

    await expect(page.getByText(/NVIDIA · Model-Optimizer/i)).toBeVisible();
    await expect(page.getByText(/OpenEnv · OpenEnv/i)).toBeVisible();
    await expect(page.getByText(/Temporal · samples-python/i)).toBeVisible();
    await expect(page.getByRole("heading", { name: "StreamAlpha" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "MCPShield" })).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  });

  test("theme toggle switches between dark and light mode cleanly", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");

    await page.getByRole("button", { name: /switch to light mode/i }).click();
    await expect(html).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: /switch to dark mode/i }).click();
    await expect(html).toHaveAttribute("data-theme", "dark");
  });

  test("open-source dashboard filters work across status, organization, and search", async ({
    page,
  }) => {
    await page.goto("/open-source");
    await expect(
      page.getByRole("heading", { name: /Open-Source Contributions/i, level: 1 })
    ).toBeVisible();

    await page.getByLabel("PR Status").selectOption("credited_upstream");
    await expect(page.getByText(/PR #3009/i).first()).toBeVisible();
    await expect(page.getByText(/PR #1325/i).first()).toBeVisible();

    await page.getByRole("button", { name: /reset/i }).click();
    await page.getByLabel("Search PRs").fill("42210");
    await expect(page.getByText(/OAuth token forwarding/i)).toBeVisible();
  });

  test("navigates through projects, case studies, journey, writing, about, and contact", async ({
    page,
  }) => {
    await page.goto("/projects");
    await expect(
      page.getByRole("heading", { name: /Engineering Projects & Case Studies/i, level: 1 })
    ).toBeVisible();

    await page.goto("/projects/streamalpha");
    await expect(
      page.getByRole("heading", { name: /StreamAlpha/i, level: 1 })
    ).toBeVisible();
    await expect(page.getByText(/05\. System Architecture/i)).toBeVisible();

    await page.goto("/projects/mcpshield");
    await expect(
      page.getByRole("heading", { name: /MCPShield/i, level: 1 })
    ).toBeVisible();

    await page.goto("/projects/enterprise-agent-trust-platform");
    await expect(
      page.getByRole("heading", { name: /Enterprise Agent Trust Platform/i, level: 1 })
    ).toBeVisible();
    await expect(page.getByText(/Synthetic Evaluation Notice/i)).toBeVisible();

    await page.goto("/journey");
    await expect(
      page.getByRole("heading", { name: /The Open Source Journey/i, level: 1 })
    ).toBeVisible();

    await page.goto("/writing");
    await page.getByRole("link", { name: /Building Secure MCP Gateways/i }).click();
    await expect(
      page.getByRole("heading", { name: /Building Secure MCP Gateways/i, level: 1 })
    ).toBeVisible();

    await page.goto("/about");
    await expect(page.getByText(/NIT Kurukshetra|National Institute of Technology, Kurukshetra/i).first()).toBeVisible();

    await page.goto("/contact");
    await expect(page.getByText("shawrashmi7@gmail.com").first()).toBeVisible();
  });

  test("serves valid resume.pdf, handles legacy /work redirect, and renders 404 page", async ({
    request,
    page,
  }) => {
    const resumeRes = await request.get("/resume.pdf");
    expect(resumeRes.status()).toBe(200);
    expect(resumeRes.headers()["content-type"]).toContain("application/pdf");

    await page.goto("/work/streamalpha");
    await expect(page).toHaveURL(/\/projects\/streamalpha$/);

    const notFoundRes = await page.goto("/non-existent-route-xyz");
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /Page not found/i })).toBeVisible();
  });

  test("has zero horizontal overflow across 360px to 1440px viewports and mobile nav works", async ({
    page,
  }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow, `Horizontal overflow at ${vp.name}`).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: /open menu/i }).click();
    await expect(page.getByRole("navigation", { name: /mobile navigation/i })).toBeVisible();
    await page.getByRole("button", { name: /close menu/i }).click();
  });
});
