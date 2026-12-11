import { test, expect } from "@playwright/test";

test.describe("3D Engineering Universe (WebGL, Physics, Tour, Mini-Map & Fallbacks)", () => {
  test("initializes 3D WebGL canvas, plays cinematic intro, and skips cleanly", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/");

    const canvas = page.locator("canvas").first();
    await expect(canvas).toBeVisible({ timeout: 15_000 });
    const box = await canvas.boundingBox();
    expect(box?.width).toBeGreaterThan(300);
    expect(box?.height).toBeGreaterThan(300);

    // Intro overlay appears initially
    const skipBtn = page.getByRole("button", { name: /skip intro/i });
    await expect(skipBtn).toBeVisible();
    await skipBtn.click();

    // After skipping, interactive HUD + test API confirm complete state
    await expect(skipBtn).toBeHidden();
    const state = await page.evaluate(() =>
      (
        window as unknown as {
          __UNIVERSE_TEST_API__: {
            getState: () => { introPhase: string; webglStatus: string };
          };
        }
      ).__UNIVERSE_TEST_API__.getState()
    );
    expect(state.webglStatus).toBe("supported");
    expect(state.introPhase).toBe("complete");

    // Reload remembers skip preference in localStorage
    await page.reload();
    await expect(page.locator("canvas").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /skip intro/i })).toBeHidden();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("drives the electric pickup truck manually with keyboard, respawns, and updates telemetry", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("rashmi-universe-intro-seen-v3", "1");
    });

    await page.goto("/");
    await expect(page.locator("canvas").first()).toBeVisible();

    const startState = await page.evaluate(() =>
      (
        window as unknown as {
          __UNIVERSE_TEST_API__: { getState: () => { x: number; z: number } };
        }
      ).__UNIVERSE_TEST_API__.getState()
    );

    // Hold W + Shift to drive forward reliably even under software SwiftShader rasterizer
    await page.waitForTimeout(350);
    await page.keyboard.down("KeyW");
    await page.keyboard.down("ShiftLeft");
    await expect
      .poll(
        async () =>
          page.evaluate(() =>
            (
              window as unknown as {
                __UNIVERSE_TEST_API__: { getState: () => { z: number } };
              }
            ).__UNIVERSE_TEST_API__.getState().z
          ),
        { timeout: 6000 }
      )
      .toBeLessThan(startState.z - 1.5);
    await page.keyboard.up("ShiftLeft");
    await page.keyboard.up("KeyW");

    // Respawn resets back to Central Avenue (0, 16)
    await page.keyboard.press("KeyR");
    await page.waitForTimeout(200);
    const respawned = await page.evaluate(() =>
      (
        window as unknown as {
          __UNIVERSE_TEST_API__: { getState: () => { x: number; z: number } };
        }
      ).__UNIVERSE_TEST_API__.getState()
    );
    expect(Math.abs(respawned.x)).toBeLessThan(0.5);
    expect(Math.abs(respawned.z - 16)).toBeLessThan(0.5);
  });

  test("runs Guided Tour, fast-travels via Mini-Map, and operates Zone Simulators", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("rashmi-universe-intro-seen-v3", "1");
    });

    await page.goto("/");
    await expect(page.locator("canvas").first()).toBeVisible();

    // Start Guided Tour
    await page.getByRole("button", { name: /start guided tour/i }).click();
    await expect(page.getByTestId("guided-tour-bar")).toBeVisible();
    await page.getByRole("button", { name: /next tour stop/i }).click();
    await expect(page.getByText(/STOP 2 \/ 7/i)).toBeVisible();
    await page.getByRole("button", { name: /drive manually/i }).click();
    await expect(page.getByTestId("guided-tour-bar")).toBeHidden();

    // Open World Map & Fast Travel to StreamAlpha + test Backpressure Simulator
    await page.getByRole("button", { name: /open world map/i }).click();
    await page.getByRole("button", { name: /StreamAlpha Data Factory/i }).click();
    await page.getByRole("button", { name: /Enter \/ Open/i }).click();
    await expect(
      page.getByRole("dialog", { name: /StreamAlpha Data Factory/i })
    ).toBeVisible();
    await expect(
      page.getByText(/Interactive Backpressure & Bounded Queue Simulator/i)
    ).toBeVisible();
    await page.getByRole("button", { name: /close destination panel/i }).click();

    // Fast Travel to MCPShield + test Policy Simulator
    await page.getByRole("button", { name: /open world map/i }).click();
    await page.getByRole("button", { name: /MCPShield Security Fortress/i }).click();
    await page.getByRole("button", { name: /Enter \/ Open/i }).click();
    await page.getByRole("button", { name: /Block SSRF \/ Restricted/i }).click();
    await expect(page.getByText(/DENY \(-32003\)/i)).toBeVisible();
    await page.getByRole("button", { name: /close destination panel/i }).click();

    // Day/Night & Quality toggle
    await page.getByRole("button", { name: /switch to day lighting/i }).click();
    await expect(
      page.getByRole("button", { name: /switch to night lighting/i })
    ).toBeVisible();
    await page.getByLabel("Graphics quality").selectOption("medium");
  });

  test("renders mobile touch controls with zero horizontal overflow", async ({ page }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("rashmi-universe-intro-seen-v3", "1");
    });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator("canvas").first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Accelerate" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Steer left" })).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });

  test("skips cinematic motion when prefers-reduced-motion is reduce", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("canvas").first()).toBeVisible();
    await expect(page.getByRole("button", { name: /skip intro/i })).toBeHidden();
  });

  test("renders accessible 2D fallback map cleanly when WebGL is unsupported", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;
    });

    await page.goto("/");
    await expect(page.getByTestId("webgl-fallback-view")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Recruiter Mode/i }).first()
    ).toHaveAttribute("href", "/hire");
  });
});
