import { expect, test } from "@playwright/test";
import fs from "node:fs";
import { chooseAntd } from "./selectors";

const flow = {
  workflowId: "designer-failure-flow",
  name: "Designer failure flow",
  version: 1,
  nodes: [
    { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 80, y: 120 },
    { id: "read", type: "industrial.reader.csv", config: {}, x: 280, y: 120 },
    { id: "store", type: "industrial.sink.sqlite",
      config: { targetResourceId: "broken-target" }, x: 480, y: 120 },
  ],
  edges: [
    { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
    { source: "read", sourcePort: "records", target: "store", targetPort: "records" },
  ],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: ["source-1", "broken-target"],
  layout: {},
};

const graphNodes = (page: any) => page.evaluate(() => {
  const el = document.querySelector('[data-testid="industrial-graph"]') as any;
  return (el?.__industrialGraph?.getNodeData() ?? []).map((node: any) => ({
    id: String(node.id),
    states: node.states ?? [],
    stroke: node.style?.stroke,
    lineWidth: node.style?.lineWidth,
  }));
});

test("designer marks the failed node and locates it after an in-page run", async ({ page }) => {
  test.setTimeout(120_000);
  const brokenDir = `/tmp/gocordis-designer-failure-${Date.now().toString(36)}`;
  fs.mkdirSync(brokenDir, { recursive: true });
  expect((await page.request.post("/api/command/industrial/save-resource", { data: {
    id: "broken-target", name: "Broken target", type: "sqlite", provider: "local",
    config: { database: brokenDir }, enabled: true,
  } })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: flow })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: flow.workflowId },
  })).ok()).toBe(true);

  await page.goto(`/industrial/designer?workflowId=${flow.workflowId}`);
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-testid="industrial-graph"]') as any;
    return el?.__industrialGraph?.getNodeData()?.length === 3;
  });
  const locate = page.getByTestId("designer-locate-failure");
  await expect(locate).toBeDisabled();

  await chooseAntd(page, "运行资源", "source-1");
  await page.getByRole("button", { name: /运\s*行/ }).click();
  await expect.poll(async () => {
    const center = await (await page.request.get("/api/query/industrial/execution-center")).json();
    return (center.data?.runs ?? []).some((run: any) =>
      run.workflowId === flow.workflowId && run.status === "Failed");
  }, { timeout: 30_000 }).toBe(true);
  // Save + publish refresh the designer's execution view without clearing it.
  await page.getByRole("button", { name: /保\s*存/ }).click();
  await page.getByRole("button", { name: /发\s*布/ }).click();
  await expect.poll(async () => (await graphNodes(page)).some((node: any) =>
    node.stroke === "#ff4d4f" && node.lineWidth === 3)).toBe(true);
  await expect(locate).toBeEnabled();

  await locate.click();
  const selected = (await graphNodes(page)).find((node: any) =>
    node.states.includes("__industrial_selected__"));
  expect(selected?.stroke).toBe("#ff4d4f");
});
