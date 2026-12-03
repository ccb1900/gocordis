import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { e2eRoot, e2eSource } from "./fixtures";

// Packaged-host full chain for the leading key-value block: a real profile,
// published workflow, binding and SQLite target. The delivery count and the
// file-check row triple (file/parsed/database) prove the preamble metadata
// survived read -> validation -> mapping -> sink; a dropped metadata column
// would leave zero delivered rows.
test("packaged full chain: preamble metadata reaches the target sink", async ({ page }) => {
  test.setTimeout(120_000);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const pad = (value: number) => String(value).padStart(2, "0");
  const stamp = `${yesterday.getFullYear()}${pad(yesterday.getMonth() + 1)}${pad(yesterday.getDate())}`;
  fs.mkdirSync(e2eSource, { recursive: true });
  fs.writeFileSync(path.join(e2eSource, `${stamp}.csv`),
    "工单号：WO-E2E-9\n设备：CNC-09\n\nrecord_id,reading\n1,42\n2,43\n");
  // Discovery needs two observations bracketed by the 200 ms quiet period;
  // on an idle machine the command chain below can beat that window, so
  // outwait it or the binding runs empty.
  await page.waitForTimeout(400);

  const command = (name: string, data: unknown) =>
    page.request.post(`/api/command/industrial/${name}`, { data });

  expect((await command("save-machine", {
    id: "preamble-machine", name: "Preamble machine", endpoint: "", enabled: true,
  })).ok()).toBe(true);
  expect((await command("save-resource", {
    id: "preamble-target", name: "Preamble target", type: "sqlite", provider: "local",
    config: { database: path.join(e2eRoot, "preamble-target.db") }, enabled: true,
  })).ok()).toBe(true);
  expect((await command("save-file-profile", {
    id: "fp-preamble-e2e", name: "Preamble E2E", fileNamePattern: "*.csv",
    format: "csv", delimiter: ",", hasHeader: true, encoding: "utf-8", enabled: true,
    table: "preamble_records",
    columns: [
      { target: "work_order", source: "work_order", type: "text", required: true },
      { target: "machine", source: "machine", type: "text", required: true },
      { target: "reading", source: "reading", type: "int", required: true },
    ],
    // Forces EnsureProfileStages to insert the validation node; a missing
    // preamble field would drop both records and the delivery count would be 0.
    required: ["work_order"],
    reader: {
      preamble: {
        enabled: true,
        keyMap: { "工单号": "work_order", "设备": "machine" },
        required: ["work_order"],
      },
    },
  })).ok()).toBe(true);

  expect((await command("save-workflow", {
    workflowId: "preamble-flow", name: "Preamble flow", version: 1,
    nodes: [
      { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 0, y: 0 },
      { id: "read", type: "industrial.reader.csv", config: {}, x: 100, y: 0 },
      { id: "store", type: "industrial.sink.sqlite", config: { targetResourceId: "preamble-target" }, x: 200, y: 0 },
    ],
    edges: [
      { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
      { source: "read", sourcePort: "records", target: "store", targetPort: "records" },
    ],
    trigger: { kind: "manual", cron: null, eventName: null, config: {} },
    resourceReferences: ["source-1", "preamble-target"],
    layout: {},
  })).ok()).toBe(true);
  expect((await command("publish-workflow", { workflowId: "preamble-flow" })).ok()).toBe(true);
  // The binding declares its business timezone: the file is named by the
  // LOCAL yesterday, and the business-date planner defaults to UTC —
  // without the parameter the run targets UTC's yesterday and finds
  // nothing between local midnight and 08:00 (+08:00).
  expect((await command("import-bindings", {
    csv: "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
         "sourceResourceId,targetResourceIds,triggerKind,cron,parameters\n" +
         "preamble-binding,Preamble binding,preamble-machine," +
         "preamble-flow,1,fp-preamble-e2e,source-1,preamble-target,manual,," +
         "timezone=Asia/Shanghai\n",
  })).ok()).toBe(true);
  expect((await command("run-binding", {
    bindingId: "preamble-binding", lookbackDays: 1,
  })).ok()).toBe(true);

  await expect.poll(async () => {
    const response = await page.request.get("/api/query/industrial/execution-center");
    const deliveries = (await response.json()).data.deliveries;
    return deliveries.some((delivery: any) =>
      delivery.targetId === "preamble-target" &&
      delivery.status === "Succeeded" &&
      delivery.records === 2);
  }, { timeout: 30_000 }).toBe(true);

  await expect.poll(async () => {
    const response = await page.request.get("/api/query/industrial/file-checks");
    const checks = (await response.json()).data;
    return checks.some((check: any) =>
      check.targetId === "preamble-target" &&
      check.status === "OK" &&
      check.fileRows === 2 &&
      check.parsedRows === 2 &&
      check.databaseRows === 2 &&
      (check.unmapped ?? []).length === 0);
  }, { timeout: 30_000 }).toBe(true);
});
