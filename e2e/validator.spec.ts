import { test, expect } from "@playwright/test";

test.describe("FileSure CIN / LLPIN Checker E2E", () => {
  test("validates mixed batch, filters, expands details, and resets", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /validate company identifiers with clarity/i,
      })
    ).toBeVisible();

    const textarea = page.getByLabel(/cin and llpin identifiers/i);
    await textarea.fill(
      [
        "L17110MH1973PLC019786",
        "U12345OR1995PTC001234",
        "AAA-1234",
        "ABC1234",
        "INVALID123",
      ].join("\n")
    );

    await page
      .getByRole("button", { name: /validate identifiers/i })
      .click();

    await expect(page.getByText("Showing 5 of 5")).toBeVisible();

    // Filter by Review required
    await page.getByRole("button", { name: /review required/i }).click();
    await expect(page.getByText("Showing 1 of 5")).toBeVisible();

    // Reset filter to All
    await page.getByRole("button", { name: /^all$/i }).click();
    await expect(page.getByText("Showing 5 of 5")).toBeVisible();

    // Expand details on first desktop row
    await page.getByRole("button", { name: /^view$/i }).first().click();
    await expect(
      page
        .getByRole("table")
        .getByText(/live mca verification was not performed/i)
    ).toBeVisible();

    // Reset workspace
    await page.getByRole("button", { name: /^reset$/i }).click();
    await page.getByRole("button", { name: /yes, clear all/i }).click();
    await expect(
      page.getByText(/ready to validate cin and llpin batches/i)
    ).toBeVisible();
  });

  test("exports only filtered results and marks edited input stale", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /load sample batch/i }).click();
    await page.getByRole("button", { name: /validate identifiers/i }).click();
    await page.getByRole("button", { name: /^invalid$/i }).click();
    await expect(page.getByText(/showing 2 of 8/i)).toBeVisible();

    const csvDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: /export csv/i }).click();
    const csv = await csvDownload;
    expect(csv.suggestedFilename()).toBe("filesure-validation-results.csv");

    const jsonDownload = page.waitForEvent("download");
    await page.getByRole("button", { name: /export json/i }).click();
    const json = await jsonDownload;
    expect(json.suggestedFilename()).toBe("filesure-validation-results.json");

    await page
      .getByRole("textbox", { name: /cin and llpin identifiers/i })
      .fill("AAA-1234");
    await expect(
      page.getByText(/results are from the previous validation/i)
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /export csv/i })).toBeDisabled();
    await expect(page.getByRole("button", { name: /export json/i })).toBeDisabled();

    await page.getByRole("button", { name: /^all$/i }).click();
    await page
      .getByRole("textbox", { name: /cin and llpin identifiers/i })
      .press("Control+Enter");
    await expect(page.getByText(/showing 1 of 1/i)).toBeVisible();
  });

  test("has no horizontal overflow at 320px and blocks over-limit validation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 760 });
    await page.goto("/");

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);

    await page
      .getByRole("textbox", { name: /cin and llpin identifiers/i })
      .fill("A".repeat(101));
    await expect(page.getByText(/exceeds 100 characters/i)).toBeVisible();
    await expect(
      page.getByRole("button", { name: /validate identifiers/i })
    ).toBeDisabled();
  });
});
