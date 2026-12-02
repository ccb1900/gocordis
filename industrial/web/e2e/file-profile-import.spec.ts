import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { e2eRoot } from "./fixtures";

test("plugin pages follow the console theme", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  await page.locator(".ant-table").first().waitFor();
  const colors = await page.evaluate(() => {
    const table = document.querySelector(".ant-table") as HTMLElement;
    return {
      table: getComputedStyle(table).backgroundColor,
      text: getComputedStyle(table).color,
      body: getComputedStyle(document.body).backgroundColor,
    };
  });
  expect(colors.body).not.toBe("rgb(255, 255, 255)");
  expect(colors.table).not.toBe("rgb(255, 255, 255)");
  expect(colors.text).not.toContain("0, 0, 0");
});

test("file profile page downloads a CSV template", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "下载 CSV 模板" }).click();
  const filePath = await (await downloadPromise).path();
  expect(filePath).toBeTruthy();
  const template = fs.readFileSync(filePath!, "utf8");
  expect(template).toContain("id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required");
  expect(template).toContain("daily-csv,示例：每日 CSV");
});

test("file profile and target resource expose Go table fields", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  await page.getByRole("button", { name: "新建文件配置" }).click();
  await page.getByLabel("配置名称").fill("Go table profile");
  await expect(page.getByText("目标表名", { exact: true })).toBeVisible();
  await page.getByLabel("目标表名").fill("t_collector_laser_aaa");
  await page.getByLabel("业务分组").fill("laser");
  await page.getByRole("button", { name: "保存配置" }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/file-profiles")).json()).data;
    return rows.find((row: any) => row.name === "Go table profile");
  }).toMatchObject({ targetTable: "t_collector_laser_aaa", businessGroup: "laser" });

  await page.goto("/industrial/resources");
  await page.getByRole("button", { name: "新建资源" }).click();
  await page.getByLabel("资源 ID").fill("go-target");
  await page.getByLabel("资源名称").fill("Go target");
  await page.getByRole("button", { name: "SQLite", exact: true }).click();
  await page.getByLabel("数据库文件").fill("/tmp/gocordis-go-target.db");
  await page.getByLabel("数据表").fill("records");
  await page.getByLabel("文件登记表").fill("t_collector_laser_files");
  await page.getByRole("button", { name: "保存资源" }).click();
  await expect.poll(async () => {
    const rows = (await (await page.request.get("/api/query/industrial/resources")).json()).data;
    return rows.find((row: any) => row.id === "go-target")?.config;
  }).toMatchObject({ table: "records", fileTable: "t_collector_laser_files" });
});

test("file profile page imports a CSV through the browser upload", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  const csvPath = path.join(e2eRoot, "profile-import-e2e.csv");
  fs.writeFileSync(csvPath, "\ufeffid,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required\n"
    + "import-e2e,导入示例,*.csv,csv,,true,utf-8,reading=record_value,reading\n");
  await page.locator('input[type="file"]').setInputFiles(csvPath);
  await expect(page.getByText("导入示例", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/已导入 profile-import-e2e\.csv/)).toBeVisible();
  const rows = (await (await page.request.get("/api/query/industrial/file-profiles")).json()).data;
  const imported = rows.find((row: any) => row.id === "import-e2e");
  expect(imported.mapping.reading).toBe("record_value");
  expect(imported.requiredFields).toEqual(["reading"]);
});

test("file profile example opens a pre-filled editable draft", async ({ page }) => {
  await page.goto("/industrial/file-profiles");
  await page.getByRole("button", { name: "示例配置" }).click();
  await expect(page.getByLabel("配置名称")).toHaveValue("示例：每日 CSV");
  await expect(page.getByLabel("目标字段 1")).toHaveValue("reading");
  await expect(page.getByLabel("来源字段 1")).toHaveValue("record_value");
  await page.getByRole("button", { name: "保存配置" }).click();
  await expect(page.getByText("示例：每日 CSV", { exact: true }).first()).toBeVisible();
});
