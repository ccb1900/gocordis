import { expect, test } from "@playwright/test";
import { chooseAntdMany } from "./selectors";

// Windows-only E2E: the SMB share, accounts and packaged host are provisioned
// by e2e-unc-browser.ps1. Nothing here uses a seeded resource or a fake native
// seam; every action starts in the browser.
const path = process.env.GOCORDIS_UNC_PATH ?? "";
const userA = process.env.GOCORDIS_UNC_USER ?? "";
const passwordA = process.env.GOCORDIS_UNC_PASSWORD ?? "";
const userB = process.env.GOCORDIS_UNC_ROTATED_USER ?? "";
const passwordB = process.env.GOCORDIS_UNC_ROTATED_PASSWORD ?? "";
const wrongPassword = process.env.GOCORDIS_UNC_WRONG_PASSWORD ?? "";
const database = process.env.GOCORDIS_UNC_BROWSER_DB ?? "";

test.skip(!path || !userA || !userB || !database, "Windows UNC browser fixture is not configured");

async function choose(page: any, label: string, option: string) {
  await page.getByLabel(label).click();
  await page.locator(".ant-select-item-option").filter({ hasText: option }).last()
    .evaluate((element: HTMLElement) => element.click());
  await page.keyboard.press("Escape");
}

test("blank environment: UI creates UNC machine, credential and resource, reads a file and rotates the credential", async ({ page }, testInfo) => {
  test.setTimeout(180_000);
  // Both viewport projects share the same packaged host and database. Isolate
  // their persisted product records so each project starts at credential v1.
  const suffix = testInfo.project.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const credentialId = `unc-credential-${suffix}`;
  const sourceId = `unc-source-${suffix}`;
  const targetId = `unc-target-${suffix}`;
  const machineName = `UNC machine ${suffix}`;
  const credentialName = `UNC credential ${suffix}`;
  const sourceName = `UNC source ${suffix}`;
  const targetName = `UNC target ${suffix}`;

  await page.goto("/industrial/credentials");
  await page.getByRole("button", { name: "新建凭证" }).click();
  await page.getByLabel("凭证 ID").fill(credentialId);
  await page.getByLabel("凭证名称").fill(credentialName);
  // The select renders localized labels ("域账号"), not the raw kind value.
  await choose(page, "凭证类型", "域账号");
  await page.getByLabel("用户名", { exact: true }).fill(userA);
  await page.getByLabel("密码", { exact: true }).fill(passwordA);
  const credentialSaved = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/save-credential"));
  await page.getByRole("button", { name: "保存凭证" }).click();
  const credentialResponse = await credentialSaved;
  expect(credentialResponse.ok(), await credentialResponse.text()).toBe(true);
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
    return rows.some((row: { id: string }) => row.id === credentialId);
  }).toBe(true);
  await expect(page.getByText(credentialId, { exact: true })).toBeVisible();
  await expect(page.getByText(passwordA)).toHaveCount(0);

  await page.goto("/industrial/machines");
  await page.getByRole("button", { name: "新增设备" }).click();
  await page.getByLabel("设备名称").fill(machineName);
  await page.getByLabel("设备地址").fill(path);
  await page.getByRole("button", { name: "保存设备" }).click();
  await expect(page.getByText(machineName, { exact: true }).first()).toBeVisible();

  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill(sourceId);
  await page.getByLabel("资源名称").fill(sourceName);
  await page.getByRole("button", { name: "Windows UNC 共享", exact: true }).click();
  await page.getByLabel("目录路径").fill(path);
  await choose(page, "凭证", credentialName);
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect(page.getByText(sourceId, { exact: true })).toBeVisible();

  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill(targetId);
  await page.getByLabel("资源名称").fill(targetName);
  await page.getByRole("button", { name: "SQLite", exact: true }).click();
  await page.getByLabel("数据库文件").fill(database);
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect(page.getByText(targetId, { exact: true })).toBeVisible();

  const sourceRow = page.getByRole("row").filter({ hasText: sourceId });
  await sourceRow.getByRole("button", { name: "测试连接" }).click();
  await expect(sourceRow).toContainText(/目录可访问|目录存在/);

  await page.goto("/industrial/wizard");
  await page.getByLabel("任务名称").fill(`UNC browser flow ${suffix}`);
  await choose(page, "数据来源", `${sourceName} (filesystem.unc)`);
  await chooseAntdMany(page, "目标资源 ID 列表", [`${targetName} (sqlite)`]);
  await page.getByRole("button", { name: "创建并发布" }).click();
  // The wizard lands on the binding page with the workflow and profile
  // preselected (PR-09 semantics); the designer remains the debug path.
  await expect(page).toHaveURL(/\/industrial\/bindings\?workflowId=quick-/);
  const wizardWorkflowId = new URL(page.url()).searchParams.get("workflowId");
  expect(wizardWorkflowId).toBeTruthy();
  await page.goto(`/industrial/designer?workflowId=${encodeURIComponent(wizardWorkflowId!)}`);
  // The designer run is a synchronous command: wait for its response so a
  // rejected command reports its diagnostic instead of surfacing as an empty
  // collection poll.
  const runResponse = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/run-workflow"), { timeout: 120_000 });
  await page.getByRole("button", { name: /运\s*行/ }).click();
  const runResult = await runResponse;
  expect(runResult.ok(), await runResult.text()).toBe(true);

  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/collections")).json()).data;
    return rows.filter((row: { sourceResourceId: string; path: string }) =>
      row.sourceResourceId === sourceId && row.path.includes("recent.csv")).length;
  }, { timeout: 30_000 }).toBeGreaterThan(0);
  await expect.poll(async () => {
    const deliveries = (await (await page.request.get("/api/query/industrial/execution-center")).json())
      .data.deliveries;
    return deliveries.some((delivery: { targetId: string; status: string; records: number }) =>
      delivery.targetId === targetId && delivery.status === "Succeeded" && delivery.records >= 1);
  }, { timeout: 30_000 }).toBe(true);

  // Rotate to a wrong password: the next connection must fail with the NEW
  // credential, proving the vault rotation reached the real SMB session.
  await page.goto("/industrial/credentials");
  const credentialRow = page.getByRole("row").filter({ hasText: credentialId });
  await credentialRow.getByRole("button", { name: /轮\s*换/ }).click();
  await page.getByLabel("用户名", { exact: true }).fill(userB);
  await page.getByLabel("密码", { exact: true }).fill(wrongPassword);
  await page.getByRole("dialog").getByRole("button", { name: /轮\s*换/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
    return rows.find((row: { id: string }) => row.id === credentialId)?.version;
  }).toBe(2);

  await page.goto("/industrial/resources");
  const badTest = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/test-resource"));
  await sourceRow.getByRole("button", { name: "测试连接" }).click();
  // A failed connection test is reported as a rejected command with an
  // actionable diagnostic; the detailed result is still stored for the page.
  expect((await badTest).ok()).toBe(false);
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/resource-tests")).json()).data;
    return rows.find((row: { resourceId: string }) => row.resourceId === sourceId)?.ok;
  }).toBe(false);

  // Correct secret for the same rotated identity: the next connection succeeds.
  await page.goto("/industrial/credentials");
  await credentialRow.getByRole("button", { name: /轮\s*换/ }).click();
  await page.getByLabel("用户名", { exact: true }).fill(userB);
  await page.getByLabel("密码", { exact: true }).fill(passwordB);
  await page.getByRole("dialog").getByRole("button", { name: /轮\s*换/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
    return rows.find((row: { id: string }) => row.id === credentialId)?.version;
  }).toBe(3);
  await expect(page.getByText(passwordB)).toHaveCount(0);

  await page.goto("/industrial/resources");
  const goodTest = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/test-resource"));
  await sourceRow.getByRole("button", { name: "测试连接" }).click();
  expect((await goodTest).ok()).toBe(true);
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/resource-tests")).json()).data;
    return rows.find((row: { resourceId: string }) => row.resourceId === sourceId)?.ok;
  }).toBe(true);
  await expect(sourceRow).toContainText(/目录可访问|目录存在/);

  // Windows allows one credential per server per logon session (error 1219).
  // Both viewport projects share this host and logon session, so leave the
  // final identity on the account the next project starts from. Without this
  // the second project's resource test can pass against the cached session and
  // its first real run then fails at WNetAddConnection2.
  await page.goto("/industrial/credentials");
  await credentialRow.getByRole("button", { name: /轮\s*换/ }).click();
  await page.getByLabel("用户名", { exact: true }).fill(userA);
  await page.getByLabel("密码", { exact: true }).fill(passwordA);
  await page.getByRole("dialog").getByRole("button", { name: /轮\s*换/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/credentials")).json()).data;
    return rows.find((row: { id: string }) => row.id === credentialId)?.version;
  }).toBe(4);

  await page.goto("/industrial/resources");
  const restoredTest = page.waitForResponse(response =>
    response.request().method() === "POST" &&
    response.url().includes("/api/command/industrial/test-resource"));
  await sourceRow.getByRole("button", { name: "测试连接" }).click();
  expect((await restoredTest).ok()).toBe(true);

  // The workflow still references this resource: deletion must be refused.
  await sourceRow.getByRole("button", { name: /删\s*除/ }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
    return rows.some((row: { id: string }) => row.id === sourceId);
  }).toBe(true);
});
