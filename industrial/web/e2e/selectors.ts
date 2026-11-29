async function pick(page: any, label: string, value: string) {
  await page.getByLabel(label).click();
  const option = page.locator(".ant-select-dropdown:visible .ant-select-item-option").filter({ hasText: value }).last();
  for (let attempt = 0; attempt < 40; attempt++) {
    if ((await option.count()) > 0 && (await option.isVisible())) {
      await option.evaluate((element: HTMLElement) => element.click());
      return;
    }
    await page.mouse.wheel(0, 160);
  }
  throw new Error(`option ${value} not found in ${label}`);
}

export async function chooseAntd(page: any, label: string, value: string) {
  await pick(page, label, value);
  await page.keyboard.press("Escape");
}

export async function chooseAntdMany(page: any, label: string, values: string[]) {
  for (const value of values) await pick(page, label, value);
  await page.keyboard.press("Escape");
}

export async function chooseAntdByFilter(page: any, label: string, filter: string) {
  await page.getByLabel(label).click();
  await page.keyboard.type(filter);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
}

export async function bindingStep(page: any, name: string) {
  await page.getByRole("button", { name }).click();
}

async function openDetails(page: any, summary: string) {
  const summaryLocator = page.locator("summary").filter({ hasText: summary }).first();
  const details = page.locator("details").filter({ has: summaryLocator }).first();
  if (await details.count() === 0) return;
  if (!(await details.evaluate((element: HTMLDetailsElement) => element.open)))
    await summaryLocator.click();
}

export async function openBindingAdvanced(page: any) {
  await openDetails(page, "高级：原始 ID 与批量字段（兼容/粘贴）");
}

export async function openBindingImports(page: any) {
  await openDetails(page, "更多批量导入：文件格式、采集绑定、Excel 与配置包");
}

export async function chooseAntdByTyping(page: any, label: string, value: string) {
  await page.getByLabel(label).click();
  await page.keyboard.type(value);
  await page.locator(".ant-select-dropdown:visible .ant-select-item-option")
    .filter({ hasText: value }).last()
    .evaluate((element: HTMLElement) => element.click());
  await page.keyboard.press("Escape");
}
