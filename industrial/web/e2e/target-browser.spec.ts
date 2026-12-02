import { expect, test } from "@playwright/test";
import { clickAntdOption } from "./selectors";
import { e2eRoot } from "./fixtures";

async function pickTable(page: any, name: string) {
  const input = page.getByLabel("数据表");
  await input.click();
  await input.fill(name);
  await page.locator(".ant-select-dropdown:visible .ant-select-item-option")
    .filter({ hasText: name }).last()
    .evaluate((element: HTMLElement) => element.click());
}

test("a user browses target data and the file registry", async ({ page }) => {
  const database = `${e2eRoot}/target-browser.db`;
  expect((await page.request.post("/api/command/industrial/save-resource", { data: {
    id: "browser-target", name: "Browser target", type: "sqlite", provider: "local",
    config: { database, table: "t_browser", fileTable: "t_browser_files" },
    enabled: true,
  } })).ok()).toBe(true);
  const definition = {
    workflowId: "target-browser-flow", name: "Target browser flow", version: 1,
    nodes: [
      { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 80, y: 120 },
      { id: "read", type: "industrial.reader.csv", config: {}, x: 280, y: 120 },
      { id: "sink", type: "industrial.sink.sqlite",
        config: { targetResourceId: "browser-target" }, x: 480, y: 120 },
    ],
    edges: [
      { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
      { source: "read", sourcePort: "records", target: "sink", targetPort: "records" },
    ],
    trigger: { kind: "manual", cron: null, eventName: null, config: {} },
    resourceReferences: ["source-1"], layout: { lookbackDays: 1 },
  };
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: definition })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: definition.workflowId },
  })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/run-workflow", {
    data: { workflowId: definition.workflowId, resourceId: "source-1" },
  })).ok()).toBe(true);
  await expect.poll(async () => {
    const center = await (await page.request.get("/api/query/industrial/execution-center")).json();
    return center.data.deliveries.some((delivery: any) =>
      delivery.targetId === "browser-target" && delivery.status === "Succeeded");
  }, { timeout: 30_000 }).toBe(true);

  await page.goto("/industrial/targets");
  await expect(page.getByText("目标数据", { exact: true }).first()).toBeVisible();
  await clickAntdOption(page, "目标资源", "Browser target (sqlite)");
  await expect(page.getByRole("cell", { name: "42", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "file_key", exact: true })).toBeVisible();

  await pickTable(page, "t_browser_files");
  await expect(page.getByRole("cell", { name: "record_id,reading", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("cell", { name: "1", exact: true }).first()).toBeVisible();
});
