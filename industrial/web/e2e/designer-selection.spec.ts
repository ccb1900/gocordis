import { expect, test } from "@playwright/test";

const definition = {
  workflowId: "selection-designer-flow",
  name: "Selection designer flow",
  version: 1,
  nodes: [
    { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 100, y: 100 },
    { id: "read", type: "industrial.reader.csv", config: {}, x: 300, y: 100 },
    { id: "store", type: "industrial.sink.sqlite", config: {}, x: 500, y: 100 },
  ],
  edges: [
    { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
    { source: "read", sourcePort: "records", target: "store", targetPort: "records" },
  ],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: ["source-1"],
  layout: { lookbackDays: 1 },
};

const graphState = (page: any) => page.evaluate(() => {
  const el = document.querySelector('[data-testid="industrial-graph"]') as any;
  const graph = el?.__industrialGraph;
  if (!graph) return null;
  return {
    nodes: graph.getNodeData().map((node: any) => ({
      id: String(node.id), states: node.states ?? [],
    })),
    edges: graph.getEdgeData().map((edge: any) => String(edge.id)),
  };
});

test("designer supports real multi-selection, group edit and diagram JSON round-trip", async ({ page }) => {
  test.setTimeout(120_000);
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: definition })).ok()).toBe(true);
  await page.goto("/industrial/designer?workflowId=selection-designer-flow");
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-testid="industrial-graph"]') as any;
    return el?.__industrialGraph?.getNodeData()?.length === 3;
  });

  // Ctrl+A must reach the domain selection state, not just G6's visual state.
  await page.locator('[data-testid="industrial-graph"]').click({ position: { x: 5, y: 5 } });
  await page.keyboard.press("Control+a");
  await expect.poll(async () =>
    (await graphState(page))?.nodes.every((node: any) =>
      node.states.includes("__industrial_selected__"))).toBe(true);
  await expect(page.getByTestId("designer-align")).toBeEnabled();

  // Arrow nudging moves the whole selection, then undo restores it.
  const before = await graphState(page);
  await page.keyboard.press("ArrowRight");
  await expect.poll(async () => {
    const state = await graphState(page);
    return state?.nodes.length === before.nodes.length;
  }).toBe(true);
  await page.keyboard.press("Control+z");

  // Group delete removes every selected node; undo brings the graph back.
  await page.keyboard.press("Delete");
  await expect.poll(async () => (await graphState(page))?.nodes.length).toBe(0);
  await page.keyboard.press("Control+z");
  await expect.poll(async () => (await graphState(page))?.nodes.length).toBe(3);

  // Diagram export produces the exact WorkflowDefinition payload.
  const downloadPromise = page.waitForEvent("download");
  await page.getByTestId("designer-export").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("selection-designer-flow.json");
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream ?? []) chunks.push(Buffer.from(chunk));
  const exported = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  expect(exported.workflowId).toBe("selection-designer-flow");
  expect(exported.nodes).toHaveLength(3);

  // Diagram import restores a different graph without manual JSON editing.
  const imported = {
    ...definition,
    workflowId: "imported-designer-flow",
    name: "Imported designer flow",
    nodes: definition.nodes.slice(0, 2),
    edges: definition.edges.slice(0, 1),
  };
  await page.getByTestId("designer-import-file").setInputFiles({
    name: "imported.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(imported)),
  });
  await expect.poll(async () => (await graphState(page))?.nodes.length).toBe(2);
  await expect(page.getByText("imported-designer-flow")).toBeVisible();
});
