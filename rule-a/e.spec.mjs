import { expect, test } from "@playwright/test";
import path from "node:path";
import { pathToFileURL } from "node:url";

test("Rule A heading on a live app @disco:tc-7d8f91a9", async ({ page }) => {
  await page.goto("/e/index.html");
  await expect(page.getByRole("heading", { name: "Rule A heading on a live app" })).toBeVisible();
});
