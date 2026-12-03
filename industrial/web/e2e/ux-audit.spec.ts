import { expect, test } from "@playwright/test";
import { bindingStep, chooseAntd, fillKeyValueEditor, openBindingAdvanced } from "./selectors";

test("relation matrix expresses non-Cartesian bindings through the UI", async ({ page }) => {
  const runId = Date.now().toString(36);
  const workflowId = `ux-audit-${runId}`;
  const m1 = `ux-m1-${runId}`;
  const m2 = `ux-m2-${runId}`;
  const m3 = `ux-m3-${runId}`;
  const pa = `ux-pa-${runId}`;
  const pb = `ux-pb-${runId}`;
  const source = `ux-source-${runId}`;
  const target = `ux-target-${runId}`;
  const template = {
    workflowId,
    name: "UX audit template",
    version: 1,
    nodes: [{ id: "src", type: "industrial.filesystem.local",
      config: { resourceId: source }, x: 80, y: 120 }],
    edges: [],
    trigger: { kind: "manual", cron: null, eventName: null, config: {} },
    resourceReferences: [source],
    layout: {},
  };
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: template })).ok()).toBe(true);
  for (const resource of [
    { id: source, type: "filesystem.local", config: { root: "/tmp" } },
    { id: target, type: "sqlite", config: { database: `/tmp/${target}.db` } },
  ]) {
    expect((await page.request.post("/api/command/industrial/save-resource", { data: {
      ...resource, name: resource.id, provider: "local", enabled: true,
    } })).ok()).toBe(true);
  }
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId },
  })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-machines", { data: {
    csv: `id,name,endpoint,group\n${m1},UX M1-${runId},10.0.0.1,A\n${m2},UX M2-${runId},10.0.0.2,A\n${m3},UX M3-${runId},10.0.0.3,B\n`,
  } })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-file-profiles", { data: {
    csv: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n" +
         `${pa},Profile A,*.csv,csv,,true,utf-8,value=reading,value\n` +
         `${pb},Profile B,*.log,csv,,true,utf-8,value=reading,value\n`,
  } })).ok()).toBe(true);

  await page.goto("/industrial/bindings");
  await openBindingAdvanced(page);
  await page.getByLabel("工作流 ID").fill(workflowId);
  // Only two selected machines: the matrix must scope rows to the selection,
  // not to every machine imported by other tests.
  await page.getByLabel("机台 ID 列表").fill(`${m1},${m2}`);
  await page.getByLabel("文件配置 ID 列表").fill(`${pa},${pb}`);
  await page.getByLabel("目标资源 ID 列表").fill(target);
  await page.getByLabel("来源资源模板").fill(source);
  await page.getByLabel("绑定时区").fill("Asia/Shanghai");

  const matrix = page.getByTestId("binding-relation-matrix");
  await expect(matrix.getByRole("row")).toHaveCount(3); // header + 2 selected machines
  await chooseAntd(page, "设备分组筛选", "A");
  await expect(matrix.getByRole("row")).toHaveCount(3);
  await expect(matrix.getByTestId(`relation-row-${m3}`)).toHaveCount(0);

  await page.getByRole("button", { name: "清除分组" }).click();
  await page.getByLabel("机台 ID 列表").fill(`${m1},${m2},${m3}`);
  await expect(matrix.getByRole("row")).toHaveCount(4);

  await page.getByRole("button", { name: `UX M1-${runId} 整行切换` }).click();
  await expect(page.getByLabel(`UX M1-${runId} 使用 Profile A`)).not.toBeChecked();
  await page.getByRole("button", { name: `UX M1-${runId} 整行切换` }).click();
  await expect(page.getByLabel(`UX M1-${runId} 使用 Profile A`)).toBeChecked();
  await page.getByRole("checkbox", { name: "全选文件格式 Profile B" }).click();
  await expect(page.getByLabel(`UX M2-${runId} 使用 Profile B`)).not.toBeChecked();
  await page.getByRole("checkbox", { name: "全选文件格式 Profile B" }).click();
  await expect(page.getByLabel(`UX M2-${runId} 使用 Profile B`)).toBeChecked();

  await page.getByLabel(`UX M2-${runId} 使用 Profile B`).uncheck();
  await page.getByLabel(`UX M3-${runId} 使用 Profile A`).uncheck();
  await expect(page.getByLabel("例外规则")).toHaveValue(new RegExp(`${m2}:${pb}`));

  await bindingStep(page, "2 预览并创建");
  await page.getByRole("button", { name: "预览绑定" }).click();
  await expect(page.getByTestId("binding-preview-report")).toContainText("4 组合");
  await expect(page.getByTestId("binding-preview-items")).toContainText("pattern");
  await expect(page.getByTestId("binding-preview-items")).toContainText("create");

  await page.getByRole("button", { name: "生成绑定" }).click();
  await expect(page.getByRole("dialog", { name: "确认创建采集绑定" })).toBeVisible();
  await expect(page.getByTestId("binding-create-items")).toContainText("create");
  await page.getByRole("button", { name: "确认创建" }).click();
  await expect(page.getByTestId("binding-preview-report")).toContainText("创建 4");
  await expect(page.getByText(/服务端预览发现问题/)).toHaveCount(0);
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.filter((row: { id: string }) =>
      row.id.startsWith(`binding:${workflowId}:v1:ux-m`)).length;
  }).toBe(4);
  const createdRows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
  AssertEqualTimezone(createdRows, workflowId); // M2/PB and M3/PA remain excluded
});

function AssertEqualTimezone(rows: any[], workflowId: string) {
  const created = rows.filter((row: { id: string }) =>
    row.id.startsWith(`binding:${workflowId}:v1:ux-m`));
  if (created.some((row: any) => row.trigger?.config?.timezone !== "Asia/Shanghai")) {
    throw new Error("created bindings did not persist the selected timezone");
  }
}

test("file profile trial run parses a real sample with the production reader", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  await page.getByRole("button", { name: "新建文件配置" }).click();
  await page.getByLabel("配置名称").fill("Trial profile");
  await fillKeyValueEditor(page, "profile-mapping", [["reading", "value"]]);
  await page.getByLabel("文件样本").fill("record_id,reading\n1,42\n2,43\n");
  await page.getByRole("button", { name: "试解析样本" }).click();

  const result = page.getByTestId("profile-trial-result");
  await expect(result).toContainText("前 20 行中解析 2 行");
  await expect(result).toContainText("推荐列：record_id、reading");
  await expect(result.getByRole("cell", { name: "42", exact: true })).toBeVisible();
  await expect(result.getByRole("cell", { name: "43", exact: true })).toBeVisible();
});

test("FTP resource form configures encryption and a safe default port", async ({ page }) => {
  const id = `ftp-${Date.now().toString(36)}`;
  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill(id);
  await page.getByLabel("资源名称").fill("FTP audit resource");
  await page.getByRole("button", { name: "FTP 服务器" }).click();
  await page.getByLabel("FTP 主机").fill("ftp.example.test");
  await chooseAntd(page, "FTP 加密方式", "隐式 FTPS");
  await page.getByRole("button", { name: "保存资源" }).click();

  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
    return rows.find((row: { id: string }) => row.id === id)?.config?.encryption;
  }).toBe("implicit");
  const rows = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
  const resource = rows.find((row: { id: string }) => row.id === id);
  expect(resource.config.port).toBe("990");
});

test("a single binding can be edited without changing its neighbours", async ({ page }) => {
  const runId = Date.now().toString(36);
  const workflowId = `binding-edit-${runId}`;
  const profileId = `edit-profile-${runId}`;
  const source = `edit-source-${runId}`;
  const target = `edit-target-${runId}`;
  const template = {
    workflowId, name: "Binding edit template", version: 1,
    nodes: [{ id: "src", type: "industrial.filesystem.local",
      config: { resourceId: source }, x: 80, y: 120 }], edges: [],
    trigger: { kind: "manual", cron: null, eventName: null, config: {} },
    resourceReferences: [source], layout: {},
  };
  for (const resource of [
    { id: source, type: "filesystem.local", config: { root: "/tmp" } },
    { id: target, type: "sqlite", config: { database: `/tmp/${target}.db` } },
  ]) {
    expect((await page.request.post("/api/command/industrial/save-resource", { data: {
      ...resource, name: resource.id, provider: "local", enabled: true,
    } })).ok()).toBe(true);
  }
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: template })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId },
  })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-file-profiles", { data: {
    csv: `id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n${profileId},Edit profile,*.csv,csv,,true,utf-8,value=reading,value\n`,
  } })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-machines", { data: {
    csv: `id,name,endpoint\nedit-ma-${runId},Edit MA,10.0.0.1\nedit-mb-${runId},Edit MB,10.0.0.2\n`,
  } })).ok()).toBe(true);
  const bindingCsv = [
    "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
    `edit-a-${runId},Edit A,edit-ma-${runId},${workflowId},1,${profileId},${source},${target},manual,`,
    `edit-b-${runId},Edit B,edit-mb-${runId},${workflowId},1,${profileId},${source},${target},manual,`,
  ].join("\n");
  const imported = await page.request.post("/api/command/industrial/import-bindings", {
    data: { csv: bindingCsv },
  });
  expect(imported.ok(), await imported.text()).toBe(true);

  await page.goto("/industrial/bindings");
  await bindingStep(page, "4 已建立绑定");
  await page.getByLabel("绑定筛选").fill(`edit-a-${runId}`);
  await expect(page.getByRole("row").filter({ hasText: "Edit A" }).first()).toBeVisible();
  await page.getByRole("row").filter({ hasText: "Edit A" })
    .getByRole("button", { name: /编\s*辑/ }).click();
  await page.getByLabel("编辑运行参数").fill("shift=night");
  await page.getByRole("button", { name: "保存绑定" }).click();

  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.find((row: { id: string }) => row.id === `edit-a-${runId}`)?.parameters?.shift;
  }).toBe("night");
  const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
  expect(rows.find((row: { id: string }) => row.id === `edit-b-${runId}`)?.parameters?.shift).toBeUndefined();
});
