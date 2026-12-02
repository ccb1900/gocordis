import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { e2eRoot } from "./fixtures";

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
