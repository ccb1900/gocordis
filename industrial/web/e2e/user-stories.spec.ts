import { expect, test } from "@playwright/test";
import fs from "node:fs";
import { e2eRoot, e2eSource } from "./fixtures";
import { bindingStep, chooseAntd, chooseAntdByTyping, chooseAntdMany, openBindingAdvanced, openBindingImports } from "./selectors";

const flow = {
  workflowId: "browser-user-flow",
  name: "Browser user flow",
  version: 1,
  nodes: [
    { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 80, y: 120 },
    { id: "read", type: "industrial.reader.csv", config: {}, x: 280, y: 120 },
    { id: "store", type: "industrial.sink.sqlite", config: {}, x: 480, y: 120 },
  ],
  edges: [
    { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
    { source: "read", sourcePort: "records", target: "store", targetPort: "records" },
  ],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: ["source-1"],
  layout: { lookbackDays: 1 },
};

test("a user configures a schedule and sees its next run", async ({ page }) => {
  const seed = await page.request.post("/api/command/industrial/save-workflow", {
    data: {
      ...flow,
      workflowId: "browser-schedule-flow",
      name: "Browser schedule",
      trigger: { kind: "schedule", cron: "*/5 * * * *", eventName: null, config: { resourceId: "source-1" } },
    },
  });
  expect(seed.ok(), await seed.text()).toBe(true);
  await page.goto("/industrial/designer?workflowId=browser-schedule-flow");
  await expect(page.locator(".industrial-title")).toContainText(/Browser schedule|browser-schedule-flow/);
  await page.getByTestId("open-trigger").click();
  await expect(page.getByLabel("Cron 表达式")).toHaveValue("*/5 * * * *");
  await page.getByRole("button", { name: "保存触发器" }).click();
  await expect(page.getByRole("button", { name: "保存触发器" })).toHaveCount(0);
  const saveRequest = page.waitForRequest(request =>
    request.method() === "POST" &&
    request.url().includes("/api/command/industrial/save-workflow"));
  const saved = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/save-workflow"));
  await page.getByRole("button", { name: /保\s*存/ }).click();
  const payload = JSON.parse((await saveRequest).postData() ?? "{}");
  expect(payload.trigger.kind).toBe("schedule");
  await saved;
  const published = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/publish-workflow"));
  await page.getByRole("button", { name: /发\s*布/ }).click();
  await published;

  const response = await page.request.get("/api/query/industrial/trigger-status");
  const rows = (await response.json()).data.triggers;
  const row = rows.find((item: { workflowId: string }) => item.workflowId === "browser-schedule-flow");
  expect(row.kind).toBe("schedule");
  expect(row.cron).toBe("*/5 * * * *");
  expect(row.nextRun).toBeTruthy();
});

test("a user previews a backfill before running it", async ({ page }) => {
  const sourceDir = "/tmp/gocordis-backfill-preview-source";
  fs.mkdirSync(sourceDir, { recursive: true });
  fs.writeFileSync(`${sourceDir}/recent.csv`, "record_id,reading\n1,42\n");
  expect((await page.request.post("/api/command/industrial/save-resource", { data: {
    id: "backfill-source", name: "Backfill source", type: "filesystem.local",
    provider: "local", config: { root: sourceDir }, enabled: true,
  } })).ok()).toBe(true);
  const previewFlow = {
    ...flow,
    nodes: flow.nodes.map((node) => node.id === "src"
      ? { ...node, config: { resourceId: "backfill-source" } } : node),
    resourceReferences: ["backfill-source"],
  };
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: previewFlow })).ok()).toBe(true);
  await page.goto("/industrial/designer?workflowId=browser-user-flow");
  await chooseAntd(page, "运行资源", "backfill-source");
  await page.getByTestId("open-backfill-preview").click();
  await page.getByRole("button", { name: /扫描最近 1 天/ }).click();
  await expect(page.getByText(/发现 \d+ 个文件/)).toBeVisible();
  await expect.poll(async () => page.getByText(/recent\.csv/).count()).toBeGreaterThan(0);
});

test("a user sees per-file processing details and classified failures", async ({ page }) => {
  await page.request.post("/api/command/industrial/save-workflow", { data: flow });
  await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: flow.workflowId },
  });
  await page.request.post("/api/command/industrial/run-workflow", {
    data: { workflowId: flow.workflowId, resourceId: "source-1" },
  });

  await page.goto("/industrial/files");
  await expect(page.getByText("文件处理详情", { exact: true })).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "运行 ID" })).toBeVisible();
  await expect(page.getByText(/recent\.csv/).first()).toBeVisible();
  await page.locator(".ant-table-row-expand-icon").first().click();
  await expect(page.getByText("原因与下一步", { exact: true })).toBeVisible();
});

test("a published cron trigger runs without manual action", async ({ page }) => {
  test.setTimeout(120_000);
  const scheduled = {
    ...flow,
    workflowId: "browser-cron-run",
    name: "Browser cron run",
    trigger: { kind: "schedule", cron: "*/1 * * * *", eventName: null, config: { resourceId: "source-1" } },
  };
  await page.request.post("/api/command/industrial/save-workflow", { data: scheduled });
  await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: scheduled.workflowId },
  });

  await expect.poll(async () => {
    const response = await page.request.get("/api/query/industrial/execution-center");
    const data = (await response.json()).data;
    return data.runs.some((run: { workflowId: string }) => run.workflowId === scheduled.workflowId);
  }, { timeout: 90_000 }).toBe(true);
});

test("a user creates a named workflow from the list and lands in the designer", async ({ page }) => {
  await page.goto("/industrial/workflows");
  await page.getByRole("button", { name: "新建工作流" }).click();
  await page.getByLabel("工作流名称").fill("浏览器新建工作流");
  await page.getByRole("button", { name: /创\s*建/ }).click();

  await expect(page).toHaveURL(/\/industrial\/designer\?workflowId=workflow-/);
  await expect(page.getByText("Industrial Workflow", { exact: true })).toBeVisible();
});

test("a user creates a source resource and tests its connection", async ({ page }) => {
  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill("browser-source");
  await page.getByLabel("资源名称").fill("Browser source");
  // The default type is the local directory, so no select interaction is needed.
  await page.getByLabel("目录路径").fill(e2eSource);
  await page.getByRole("button", { name: "保存资源" }).click();

  await expect(page.getByText("browser-source", { exact: true })).toBeVisible();
  const row = page.getByText("browser-source", { exact: true }).locator("xpath=ancestor::tr");
  await row.getByRole("button", { name: "测试连接" }).click();
  await expect(page.getByText(/目录可访问|目录存在/)).toBeVisible();
});

test("a user creates a credential without exposing its secret in the list", async ({ page }) => {
  await page.goto("/industrial/credentials");
  await page.getByRole("button", { name: "新建凭证" }).click();
  await page.getByLabel("凭证 ID").fill("browser-credential");
  await page.getByLabel("凭证名称").fill("Browser credential");
  await expect(page.getByLabel("凭证内容")).toHaveAttribute("type", "password");
  await page.getByLabel("凭证内容").fill("browser-secret-value");
  await page.getByRole("button", { name: "保存凭证" }).click();

  await expect(page.getByText("browser-credential", { exact: true })).toBeVisible();
  await expect(page.getByText("browser-secret-value")).toHaveCount(0);
});

test("the execution center shows real runs and per-target retry actions", async ({ page }) => {
  await page.request.post("/api/command/industrial/save-workflow", { data: flow });
  await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: flow.workflowId },
  });
  const run = await page.request.post("/api/command/industrial/run-workflow", {
    data: { workflowId: flow.workflowId, resourceId: "source-1" },
  });
  expect(run.ok()).toBe(true);

  await page.goto("/industrial/executions");
  await expect(page.getByText("采集运行", { exact: true })).toBeVisible();
  await expect(page.getByText("交付目标", { exact: true })).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "运行 ID" }).first()).toBeVisible();
  await expect(page.getByRole("columnheader", { name: "文件 ID" })).toBeVisible();
  await expect(page.getByRole("button", { name: "下一页" })).toBeVisible();
  await expect(page.getByText(flow.workflowId, { exact: true }).first()).toBeVisible();
  await expect.poll(async () => {
    const center = await (await page.request.get("/api/query/industrial/execution-center")).json();
    return (center.data?.runs ?? []).some((item: any) =>
      item.workflowId === flow.workflowId);
  }).toBe(true);
  const center = await (await page.request.get("/api/query/industrial/execution-center")).json();
  const runId = center.data.runs.find((item: any) => item.workflowId === flow.workflowId).runId;
  const ownRows = page.getByRole("row")
    .filter({ has: page.getByRole("cell", { name: runId, exact: true }) });
  const retryButtons = ownRows.getByRole("button", { name: "重试此目标" });
  for (let index = 0; index < await retryButtons.count(); index++)
    await expect(retryButtons.nth(index)).toBeDisabled();
  const delivery = center.data.deliveries[0];
  expect(delivery).toBeTruthy();
  await page.goto(`/industrial/files?runId=${encodeURIComponent(delivery.runId)}`
    + `&fileId=${encodeURIComponent(delivery.collectionFileId)}`);
  await expect(page.getByRole("heading", { name: "文件处理详情" })).toBeVisible();
  await expect(page.getByRole("cell", { name: delivery.runId, exact: true }).first()).toBeVisible();
});

test("a user edits a resource without losing its connection configuration", async ({ page }) => {
  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill("edit-source");
  await page.getByLabel("资源名称").fill("Before rename");
  await page.getByLabel("目录路径").fill(e2eSource);
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect(page.getByText("edit-source", { exact: true })).toBeVisible();

  const readConfig = async () => {
    const response = await page.request.get("/api/query/industrial/resources");
    const rows = (await response.json()).data;
    return rows.find((row: { id: string }) => row.id === "edit-source");
  };
  const before = await readConfig();
  expect(before.config.root).toBe(e2eSource);

  const row = page.getByRole("row").filter({ hasText: "edit-source" });
  await row.getByRole("button", { name: /编\s*辑/ }).click();
  await page.getByLabel("资源名称").fill("After rename");
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect(page.getByText("After rename", { exact: true })).toBeVisible();

  const after = await readConfig();
  expect(after.name).toBe("After rename");
  expect(after.config.root).toBe(before.config.root);
});

test("a user repairs a failed target and retries only that delivery", async ({ page }) => {
  // A directory is not a valid SQLite database file; opening it fails inside
  // the sink after the delivery has been claimed.
  const broken = e2eSource;
  const fixed = `${e2eRoot}/fixed.db`;
  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill("repair-target");
  await page.getByLabel("资源名称").fill("Broken target");
  await page.getByRole("button", { name: "SQLite", exact: true }).click();
  await page.getByLabel("数据库文件").fill(broken);
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect(page.getByText("repair-target", { exact: true })).toBeVisible();

  const retryFlow = {
    ...flow,
    workflowId: "browser-retry-flow",
    name: "Browser retry flow",
    nodes: [
      { id: "src", type: "industrial.filesystem.local", config: { resourceId: "source-1" }, x: 80, y: 120 },
      { id: "read", type: "industrial.reader.csv", config: {}, x: 280, y: 120 },
      { id: "store", type: "industrial.sink.sqlite",
        config: { targetResourceId: "repair-target" }, x: 480, y: 120 },
    ],
    edges: [
      { source: "src", sourcePort: "files", target: "read", targetPort: "input" },
      { source: "read", sourcePort: "records", target: "store", targetPort: "records" },
    ],
  };
  await page.request.post("/api/command/industrial/save-workflow", { data: retryFlow });
  await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: retryFlow.workflowId },
  });
  await page.request.post("/api/command/industrial/run-workflow", {
    data: { workflowId: retryFlow.workflowId, resourceId: "source-1" },
  });

  // Wait at the API layer first: under a loaded gate the Elsa run can lag
  // the accepted command by seconds, and the UI row only appears after the
  // delivery has actually failed.
  await expect.poll(async () => {
    const center = await (await page.request.get("/api/query/industrial/execution-center")).json();
    return (center.data?.deliveries ?? []).some((delivery: { targetId: string; status: string }) =>
      delivery.targetId === "repair-target" && delivery.status === "Failed");
  }, { timeout: 30_000 }).toBe(true);

  await page.goto("/industrial/executions");
  // The resource is scoped to this spec, so the failed row is unique even
  // when other deliveries share the execution center page.
  const brokenRow = page.getByRole("row").filter({ hasText: "repair-target" })
    .filter({ hasText: "Failed" }).first();
  const retryButton = brokenRow.getByRole("button", { name: "重试此目标" });
  await expect(retryButton).toBeEnabled({ timeout: 15_000 });

  await page.goto("/industrial/resources");
  const targetRow = page.getByRole("row").filter({ hasText: "repair-target" });
  await targetRow.getByRole("button", { name: /编\s*辑/ }).click();
  await page.getByLabel("数据库文件").fill(fixed);
  await page.getByRole("button", { name: "保存资源" }).click();
  const repaired = (await (await page.request.get("/api/query/industrial/resources")).json()).data
    .find((row: { id: string }) => row.id === "repair-target");
  expect(repaired.config.database).toBe(fixed);

  await page.goto("/industrial/executions");
  await page.getByRole("row").filter({ hasText: "repair-target" })
    .filter({ hasText: "Failed" }).first()
    .getByRole("button", { name: "重试此目标" }).click();
  await expect.poll(async () => {
    const response = await page.request.get("/api/query/industrial/execution-center");
    const deliveries = (await response.json()).data.deliveries;
    return deliveries.some((delivery: { targetId: string; status: string }) =>
      delivery.targetId === "repair-target" && delivery.status === "Succeeded");
  }, { timeout: 30_000 }).toBe(true);
});

test("a user manages machines and binds resources to a machine", async ({ page }) => {
  await page.goto("/industrial/machines");
  await page.getByRole("button", { name: "新增设备" }).click();
  await page.getByLabel("设备名称").fill("line-1");
  await page.getByLabel("设备地址").fill("10.0.0.1");
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText("line-1", { exact: true }).first()).toBeVisible();

  const resources = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
  const source = resources.find((row: { type: string }) => row.type === "filesystem.local");
  expect(source).toBeTruthy();
  const saveRequest = page.waitForRequest(request =>
    request.method() === "POST" && request.url().includes("/api/command/industrial/save-resource"));
  await chooseAntd(page, `资源 ${source.name} 的设备`, "line-1");
  const saved = JSON.parse((await saveRequest).postData() ?? "{}");
  expect(saved.machineId).toMatch(/^machine-/);
  const machines = (await (await page.request.get("/api/query/industrial/machines")).json()).data;
  expect(machines.find((row: { name: string }) => row.name === "line-1")).toBeTruthy();

  // A bound machine cannot be deleted until the resource is unbound.
  const blocked = await page.request.post("/api/command/industrial/delete-machine", {
    data: { id: saved.machineId },
  });
  expect(blocked.ok()).toBe(false);

  // Clearing the binding sends an explicit null, which must remove the link.
  const cleared = await page.request.post("/api/command/industrial/save-resource", {
    data: { id: source.id, machineId: null },
  });
  expect(cleared.ok()).toBe(true);
  const afterUnbind = (await (await page.request.get("/api/query/industrial/resources")).json()).data
    .find((row: { id: string }) => row.id === source.id);
  expect(afterUnbind.machineId).toBeNull();
});

test("Chinese machine names get distinct ids", async ({ page }) => {
  await page.goto("/industrial/machines");
  await page.getByRole("button", { name: "新增设备" }).click();
  await page.getByLabel("设备名称").fill("一号机台");
  await page.getByLabel("设备地址").fill("10.0.0.2");
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText("一号机台", { exact: true }).first()).toBeVisible();
  await page.getByRole("button", { name: "新增设备" }).click();
  await page.getByLabel("设备名称").fill("二号机台");
  await page.getByLabel("设备地址").fill("10.0.0.3");
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText("二号机台", { exact: true }).first()).toBeVisible();
  const machines = (await (await page.request.get("/api/query/industrial/machines")).json()).data;
  expect(machines.filter((row: { name: string }) => row.name.startsWith("号")).length).toBe(0);
  expect(machines.filter((row: { name: string }) => row.name.includes("机台")).length).toBe(2);
});

test("a quick wizard creates and publishes a standard workflow", async ({ page }) => {
  expect((await page.request.post("/api/command/industrial/save-resource", { data: {
    id: "wizard-target", name: "Wizard target", type: "sqlite", provider: "local",
    config: { database: "/tmp/gocordis-wizard-target.db" }, enabled: true,
  } })).ok()).toBe(true);
  await page.goto("/industrial/wizard");
  await expect(page.getByText("快速创建采集任务", { exact: true })).toBeVisible();
  const resources = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
  const source = resources.find((row: { type: string }) => row.type === "filesystem.local");
  const target = resources.find((row: { type: string }) => row.type === "sqlite");
  expect(source && target).toBeTruthy();
  await page.getByLabel("任务名称").fill("Wizard flow");
  await page.getByLabel("目标表名").fill("wizard_records");
  await page.getByLabel("业务分组").fill("wizard");
  await chooseAntd(page, "数据来源", `${source.name} (${source.type})`);
  await chooseAntdMany(page, "目标资源 ID 列表", [`${target.name} (${target.type})`]);
  const savedRequest = page.waitForRequest(request =>
    request.method() === "POST" && request.url().includes("/api/command/industrial/save-workflow"));
  const publishedResponse = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/publish-workflow"));
  await page.getByRole("button", { name: "创建并发布" }).click();
  const saved = JSON.parse((await savedRequest).postData() ?? "{}");
  expect(saved.name).toBe("Wizard flow");
  expect(saved.nodes).toHaveLength(5);
  expect(saved.edges).toHaveLength(4);
  expect(saved.nodes.map((node: any) => node.type)).toEqual(expect.arrayContaining([
    "industrial.transform.mapping", "industrial.transform.validate",
  ]));
  expect((await publishedResponse).ok()).toBe(true);
  await expect(page).toHaveURL(/\/industrial\/bindings\?workflowId=quick-.*fileProfileId=quick-profile-/);
  await expect(page.getByText(saved.workflowId, { exact: false }).first()).toBeVisible();
  const profiles = (await (await page.request.get("/api/query/industrial/file-profiles")).json()).data;
  const createdProfile = profiles.find((row: any) => row.name === "Wizard flow 文件配置");
  expect(createdProfile.targetTable).toBe("wizard_records");
  expect(createdProfile.businessGroup).toBe("wizard");
});

test("a user manages machines end to end and credentials by type", async ({ page }) => {
  await page.goto("/industrial/credentials");
  await page.getByRole("button", { name: "新建凭证" }).click();
  await page.getByLabel("凭证 ID").fill("machine-credential");
  await page.getByLabel("凭证名称").fill("Machine credential");
  await chooseAntd(page, "凭证类型", "用户名密码");
  await page.getByLabel("用户名", { exact: true }).fill("operator");
  await page.getByLabel("密码", { exact: true }).fill("structured-secret");
  await page.getByRole("button", { name: "保存凭证" }).click();
  await expect(page.getByText("machine-credential", { exact: true })).toBeVisible();
  await expect(page.getByText("structured-secret")).toHaveCount(0);

  await page.goto("/industrial/machines");
  await page.getByRole("button", { name: "新增设备" }).click();
  await page.getByLabel("设备名称").fill("managed-line");
  await page.getByLabel("设备地址").fill("10.1.2.3");
  await chooseAntd(page, "设备凭证", "Machine credential (用户名密码)");
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText("managed-line", { exact: true }).first()).toBeVisible();

  const row = page.getByRole("row").filter({ hasText: "managed-line" });
  await row.getByRole("button", { name: /编\s*辑/ }).click();
  await page.getByLabel("设备名称").fill("managed-line-2");
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText("managed-line-2", { exact: true }).first()).toBeVisible();

  const machinesBefore = (await (await page.request.get("/api/query/industrial/machines")).json()).data;
  expect(machinesBefore.some((machine: { name: string }) => machine.name === "managed-line-2")).toBe(true);

  const credentials = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
  const credential = credentials.find((row: { id: string }) => row.id === "machine-credential");
  expect(credential.version).toBe(1);
  await page.goto("/industrial/credentials");
  const credentialRow = page.getByRole("row").filter({ hasText: "machine-credential" });
  await credentialRow.getByRole("button", { name: /轮\s*换/ }).click();
  await page.getByLabel("用户名", { exact: true }).fill("operator2");
  await page.getByLabel("密码", { exact: true }).fill("rotated-secret");
  await page.getByRole("dialog").getByRole("button", { name: /轮\s*换/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
    return rows.find((row: { id: string }) => row.id === "machine-credential")?.version;
  }).toBe(2);
  await expect(page.getByText("rotated-secret")).toHaveCount(0);

  await page.goto("/industrial/machines");
  await page.getByRole("row").filter({ hasText: "managed-line-2" })
    .getByRole("button", { name: /删\s*除/ }).click();
  await expect(page.getByRole("dialog", { name: "确认删除机台" }))
    .toContainText("managed-line-2");
  await page.getByRole("dialog", { name: "确认删除机台" })
    .getByRole("button", { name: /删\s*除/ }).click();
  await expect(page.getByText("managed-line-2", { exact: true })).toHaveCount(0);
});

test("a user upgrades bindings only to a published template version", async ({ page }) => {
  const workflowId = "version-impact-template";
  const saveTemplate = (version: number) => page.request.post("/api/command/industrial/save-workflow", {
    data: {
      workflowId, name: "Version impact template", version, nodes: [], edges: [],
      trigger: { kind: "manual", cron: null, eventName: null, config: {} },
      resourceReferences: [], layout: {},
    },
  });
  expect((await saveTemplate(1)).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId },
  })).ok()).toBe(true);

  // CSV import through the browser is covered by the scale story; seed these
  // three rows through the same commands so this story stays focused on
  // version impact control.
  const seed = async (name: string, csv: string) => {
    const response = await page.request.post(`/api/command/industrial/${name}`, { data: { csv } });
    expect(response.ok(), await response.text()).toBe(true);
  };
  await seed("import-machines", "id,name,endpoint\nversion-machine,Version machine,10.0.0.9\n");
  await seed("import-file-profiles",
    "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n" +
    "version-profile,Version profile,*.csv,csv,,true,utf-8,value=reading,value\n");
  await seed("import-bindings",
    "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron\n" +
    "version-binding,Version binding,version-machine,version-impact-template,1,version-profile," +
    "resource-version-machine,version-target,schedule,0 3 * * *\n");
  await page.goto("/industrial/bindings");

  const readBinding = async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.find((row: { id: string }) => row.id === "version-binding");
  };
  await expect.poll(async () => (await readBinding())?.workflowVersion).toBe(1);
  expect((await readBinding()).trigger.kind).toBe("schedule");
  // Let the console's initial load finish before triggering a mutation: its
  // load clears the error alert, which could otherwise race the diagnostic.
  // Filter first because earlier stories create hundreds of bindings and the
  // table is paginated.
  await bindingStep(page, "4 已建立绑定");
  await page.getByLabel("绑定筛选").fill("Version binding");
  await expect(page.getByText("Version binding")).toBeVisible();

  await bindingStep(page, "1 配置与关系");
  await openBindingAdvanced(page);
  await page.getByLabel("工作流 ID").fill(workflowId);
  await bindingStep(page, "4 已建立绑定");
  await page.getByLabel("升级到模板版本").fill("2");
  await page.getByRole("button", { name: "升级当前工作流绑定版本" }).click();
  // The command endpoint must surface its own diagnostic, not a flat HTTP 500,
  // and no binding may be moved to an unpublished version.
  await expect(page.getByRole("alert").getByText(/v2 is not published/)).toBeVisible();
  await expect.poll(async () => (await readBinding())?.workflowVersion).toBe(1);

  expect((await saveTemplate(2)).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId },
  })).ok()).toBe(true);
  const upgrade = await page.request.post("/api/command/industrial/upgrade-binding-version", {
    data: { ids: ["version-binding"], version: 2 },
  });
  expect(upgrade.ok(), await upgrade.text()).toBe(true);
  await expect.poll(async () => (await readBinding())?.workflowVersion).toBe(2);
  expect((await readBinding()).trigger.cron).toBe("0 3 * * *");

  // The impact is visible in the user's table after a fresh navigation too.
  await page.goto("/industrial/bindings");
  await bindingStep(page, "4 已建立绑定");
  await page.getByLabel("绑定筛选").fill("Version binding");
  const row = page.getByRole("row").filter({ hasText: "Version binding" }).first();
  await expect(row).toContainText("2");
  await expect(row).toContainText(/最近运行|暂无运行/);
});

test("a user generates bulk bindings instead of copying workflows", async ({ page }) => {
  await page.request.post("/api/command/industrial/save-workflow", { data: {
    workflowId: "bulk-template", name: "Bulk template", version: 1, nodes: [], edges: [],
    trigger: { kind: "manual", cron: null, eventName: null, config: {} },
    resourceReferences: [], layout: {},
  } });
  await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: "bulk-template" },
  });
  await page.goto("/industrial/bindings");
  await bindingStep(page, "3 批量导入");
  const csv = ["id,name,endpoint", "bulk-1,Bulk 1,10.0.0.1", "bulk-2,Bulk 2,10.0.0.2"].join("\n");
  await page.getByLabel("机台 CSV").fill(csv);
  await page.getByRole("button", { name: "导入机台" }).click();
  for (const machine of ["bulk-1", "bulk-2"]) {
    await page.request.post("/api/command/industrial/save-resource", { data: {
      id: `resource-${machine}`, name: `Source ${machine}`, type: "filesystem.local",
      provider: "local", config: { root: "/tmp" }, enabled: true,
    } });
  }

  for (const profile of ["Profile A", "Profile B"]) {
    await page.goto("/industrial/file-profiles");
    await page.getByRole("button", { name: "新建文件配置" }).click();
    await page.getByLabel("配置名称").fill(profile);
    await page.getByRole("button", { name: "保存配置" }).click();
    await expect(page.getByText(profile, { exact: true }).first()).toBeVisible();
  }

  await page.goto("/industrial/bindings");
  const profiles = (await (await page.request.get("/api/query/industrial/file-profiles")).json()).data;
  const selectedProfiles = ["Profile A", "Profile B"]
    .map((name) => profiles.find((row: { name: string }) => row.name === name)?.id);
  expect(selectedProfiles.every(Boolean)).toBe(true);
  await bindingStep(page, "1 配置与关系");
  await openBindingAdvanced(page);
  await page.getByLabel("工作流 ID").fill("bulk-template");
  await page.getByLabel("机台 ID 列表").fill("bulk-1,bulk-2");
  await page.getByLabel("文件配置 ID 列表").fill(selectedProfiles.join(","));
  const available = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
  const target = available.find((row: { type: string }) => row.type === "sqlite") ?? available[0];
  await page.getByLabel("目标资源 ID 列表").fill(target.id);
  await bindingStep(page, "2 预览并创建");
  await page.getByRole("button", { name: "预览绑定" }).click();
  await expect(page.getByTestId("binding-preview-report")).toContainText("4 组合");
  await bindingStep(page, "3 批量导入");
  await openBindingImports(page);
  await page.getByLabel("资源 ID 映射").fill("old-source=resource-bulk-1");
  await page.getByLabel("凭证别名映射").fill("old-cred=machine-credential");
  await bindingStep(page, "2 预览并创建");
  await page.getByRole("button", { name: "生成绑定" }).click();
  await page.getByRole("button", { name: "确认创建" }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.filter((row: { id: string }) => row.id.startsWith("binding:bulk-template:v1:")).length;
  }).toBe(4);
  const workflows = (await (await page.request.get("/api/query/industrial/workflows")).json()).data;
  // Batch bindings reuse one template: exactly one bulk-template workflow,
  // regardless of how many workflows the whole spec session has created.
  expect(workflows.filter((row: { workflowId: string }) =>
    row.workflowId === "bulk-template").length).toBe(1);

  await bindingStep(page, "4 已建立绑定");
  const bindingsNow = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
  const firstBinding = bindingsNow.find((row: { id: string }) =>
    row.id.startsWith("binding:bulk-template:v1:bulk-1:"));
  await page.getByRole("row").filter({ hasText: "bulk-1 /" }).first()
    .getByRole("button", { name: /暂\s*停/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.find((row: { id: string }) => row.id === firstBinding.id)?.enabled;
  }).toBe(false);
  await page.getByRole("row").filter({ hasText: "bulk-1 /" }).first()
    .getByRole("button", { name: /恢\s*复/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.find((row: { id: string }) => row.id === firstBinding.id)?.enabled;
  }).toBe(true);

  const exported = await (await page.request.get("/api/query/industrial/export-config")).text();
  expect(exported).toContain("gocordis-industrial-config-v1");
  expect(exported).not.toContain("blank-secret");
  await bindingStep(page, "3 批量导入");
  await openBindingImports(page);
  await page.getByLabel("配置包").fill(exported);
  await page.getByRole("button", { name: "导入配置" }).click();
  await expect(page.getByRole("heading", { level: 4, name: /采集绑定/ })).toBeVisible();
});
