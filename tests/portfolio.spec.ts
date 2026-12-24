import { test, expect } from "@playwright/test";
test("career timeline and anchored navigation survive the migration", async ({
  page,
}) => {
  await page.goto("/#experience");
  const roles = page.locator("#experience article");
  await expect(roles.first()).toBeInViewport();
  await expect(roles.locator(".tag")).toHaveText([
    "Sep 2026 – Present",
    "Aug 2025 – Aug 2026",
    "Jun 2023 – Sep 2023",
    "Jul 2021 – Jun 2023",
    "Jan 2018 – Jul 2021",
  ]);
  await expect(roles.locator("h4")).toHaveCount(5);
  await page.getByRole("link", { name: "AI workflow" }).click();
  await expect(page.locator("#ai")).toBeInViewport();
  for (const term of ["Grill Me With Docs", "Playwright", "regression"])
    await expect(page.locator("#ai")).toContainText(term);
  await page.getByRole("link", { name: "Skills", exact: true }).click();
  await expect(page.locator("#skills")).toBeInViewport();
  await expect(page.locator("#skills")).toContainText("Playwright");
});
test("projects are separate, filterable and link to public repositories", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("navigation").getByText("Projects").click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await page.reload();
  await expect(page.locator("#experience")).toHaveCount(0);
  const cards = page.getByRole("article");
  const repos = await cards
    .locator('a[href^="https://github.com/bhavishyatr/"]')
    .evaluateAll((links) =>
      links.map((l) => l.getAttribute("href")?.split("/").pop()).sort(),
    );
  expect(repos).toEqual([
    "bhavishyatr.github.io",
    "code-challenges",
    "kfp",
    "personal-fitness",
    "personal-fitness-native",
  ]);
  for (const [filter, count] of [
    ["Mobile", 2],
    ["Build tools", 1],
    ["Web", 2],
    ["All", 5],
  ] as const) {
    const button = page.getByRole("button", { name: filter, exact: true });
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(count);
    if (filter !== "All")
      await expect(cards.locator(".tag")).toHaveText(Array(count).fill(filter));
  }
  await page.getByText("Try demo →").click();
  await expect(page.locator("#demo")).toBeInViewport();
});
test("late responses, retry and reset preserve the latest selection", async ({
  page,
}) => {
  await page.goto("/#demo");
  const button = page.locator("#simulate"),
    order = page.getByRole("checkbox");
  await button.click();
  await expect(order).toBeDisabled();
  await expect(button).toBeDisabled();
  await expect(page.locator("#plain")).toHaveText("All items");
  await expect(page.locator("#guarded")).toHaveText("Low stock");
  await button.click();
  await expect(button).toBeEnabled();
  await expect(page.locator("#plain")).toHaveText("All items");
  await order.check();
  await expect(page.locator("#plain")).toHaveText("Ready");
  await expect(page.locator("#guarded")).toHaveText("Ready");
  await button.click();
  await expect(page.locator("#plain")).toHaveText("All items");
  await expect(page.locator("#guarded")).toHaveText("Loading…");
  await expect(button).toBeEnabled();
  await expect(page.locator(".results strong")).toHaveText([
    "Low stock",
    "Low stock",
  ]);
});
test("both pages fit the viewport without runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of ["/", "/projects/"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});
test("education is a standalone destination from either page", async ({
  page,
}) => {
  for (const path of ["/", "/projects/"]) {
    await page.goto(path);
    await page.getByRole("link", { name: "Education", exact: true }).click();
    await expect(page).toHaveURL(/\/#education$/);
    const education = page.getByRole("region", { name: "Education" });
    await expect(education).toBeInViewport();
    await expect(education.getByRole("heading", { level: 3 })).toHaveText(
      "Bachelor of Technology in Computer Science",
    );
    await expect(education.locator("time")).toHaveText("2017");
    await expect(page.getByText(/Bachelor of Technology/)).toHaveCount(1);
  }
});
