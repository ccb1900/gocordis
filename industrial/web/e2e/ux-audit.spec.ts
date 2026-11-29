import { expect, test } from "@playwright/test";
import { chooseAntd } from "./selectors";

const template = {
  workflowId: "ux-audit-template",
  name: "UX audit template",
  version: 1,
  nodes: [{ id: "src", type: "industrial.filesystem.local",
    config: { resourceId: "ux-source" }, x: 80, y: 120 }],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: ["ux-source"],
  layout: {},
};

test("relation matrix expresses non-Cartesian bindings through the UI", async ({ page }) => {
  expect((await page.request.post("/api/command/industrial/save-workflow", { data: template })).ok()).toBe(true);
  for (const resource of [
    { id: "ux-source", type: "filesystem.local", config: { root: "/tmp" } },
    { id: "ux-target", type: "sqlite", config: { database: "/tmp/ux-audit.db" } },
  ]) {
    expect((await page.request.post("/api/command/industrial/save-resource", { data: {
      ...resource, name: resource.id, provider: "local", enabled: true,
    } })).ok()).toBe(true);
  }
  expect((await page.request.post("/api/command/industrial/publish-workflow", {
    data: { workflowId: template.workflowId },
  })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-machines", { data: {
    csv: "id,name,endpoint,group\nux-m1,UX M1,10.0.0.1,A\nux-m2,UX M2,10.0.0.2,A\n" +
         "ux-m3,UX M3,10.0.0.3,B\n",
  } })).ok()).toBe(true);
  expect((await page.request.post("/api/command/industrial/import-file-profiles", { data: {
    csv: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n" +
         "ux-pa,Profile A,*.csv,csv,,true,utf-8,value=reading,value\n" +
         "ux-pb,Profile B,*.log,csv,,true,utf-8,value=reading,value\n",
  } })).ok()).toBe(true);
  await page.goto("/industrial/bindings");
  await page.getByLabel("工作流 ID").fill("ux-audit-template");
  await page.getByLabel("机台 ID 列表").fill("ux-m1,ux-m2,ux-m3");
  await page.getByLabel("文件配置 ID 列表").fill("ux-pa,ux-pb");
  await page.getByLabel("目标资源 ID 列表").fill("ux-target");
  await page.getByLabel("来源资源模板").fill("ux-source");

  const matrix = page.getByTestId("binding-relation-matrix");
  await expect(matrix.getByRole("row")).toHaveCount(4); // header + 3 machines
  await page.getByLabel("UX M2 使用 Profile B").uncheck();
  await page.getByLabel("UX M3 使用 Profile A").uncheck();
  await expect(page.getByLabel("例外规则")).toHaveValue(/ux-m2:ux-pb/);

  await chooseAntd(page, "设备分组筛选", "A");
  await expect(matrix.getByRole("row")).toHaveCount(3); // header + 2 A-group machines

  await page.getByRole("button", { name: "预览绑定" }).click();
  await expect(page.getByTestId("binding-preview-report")).toContainText("4 组合");

  await chooseAntd(page, "复制来源设备", "UX M1");
  await chooseAntd(page, "复制目标设备", "UX M2");
  await page.getByRole("button", { name: "复制设备关系" }).click();
  await expect(page.getByLabel("UX M2 使用 Profile B")).toBeChecked();

  await page.getByRole("button", { name: "生成绑定" }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/bindings")).json()).data;
    return rows.filter((row: { id: string }) =>
      row.id.startsWith("binding:ux-audit-template:v1:ux-m")).length;
  }).toBe(5); // copy restored M2/PB, only M3/PA remains excluded
});

test("file profile trial run parses a real sample with the production reader", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  await page.getByRole("button", { name: "新建文件配置" }).click();
  await page.getByLabel("配置名称").fill("Trial profile");
  await page.getByLabel("字段映射").fill("reading=value");
  await page.getByLabel("文件样本").fill("record_id,reading\n1,42\n2,43\n");
  await page.getByRole("button", { name: "试解析样本" }).click();

  const result = page.getByTestId("profile-trial-result");
  await expect(result).toContainText("解析 2 行");
  await expect(result.getByRole("cell", { name: "42", exact: true })).toBeVisible();
  await expect(result.getByRole("cell", { name: "43", exact: true })).toBeVisible();
});
