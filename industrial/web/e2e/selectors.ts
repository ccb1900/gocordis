async function pick(page: any, label: string, value: string) {
  const input = page.getByLabel(label);
  await input.click();
  // Searchable selects (all long-list resource/machine/workflow pickers) take
  // a keyboard path: typing filters the virtualized list and Enter commits
  // the first match without depending on dropdown coordinates or scroll.
  const searchable = await input.evaluate((element: HTMLInputElement) =>
    element.tagName === "INPUT" && !element.readOnly && !element.disabled
  ).catch(() => false);
  if (searchable) {
    await input.fill(value);
    const dropdown = page.locator(".ant-select-dropdown:visible").last();
    // Options may still be loading when the select opens (credentials,
    // resources). Wait for the filtered match before committing.
    await dropdown.locator(".ant-select-item-option")
      .filter({ hasText: value }).last()
      .waitFor({ state: "attached", timeout: 15_000 });
    await page.keyboard.press("Enter");
    return;
  }
  const dropdown = page.locator(".ant-select-dropdown:visible").last();
  await dropdown.waitFor({ state: "visible" });
  for (let attempt = 0; attempt < 60; attempt++) {
    const option = dropdown.locator(".ant-select-item-option")
      .filter({ hasText: value }).last();
    if ((await option.count()) > 0) {
      // DOM click avoids viewport-dependent mouse clicks; Ant Design listens
      // for the bubbled click on the option itself.
      await option.evaluate((element: HTMLElement) => element.click());
      return;
    }
    // Short lists still virtualize once they grow; scroll the dropdown's own
    // holder rather than the page.
    const moved = await dropdown.locator(".rc-virtual-list-holder")
      .evaluate((element: HTMLElement) => {
        const before = element.scrollTop;
        element.scrollTop = before + 140;
        return element.scrollTop !== before;
      }).catch(() => false);
    if (!moved) break;
    await page.evaluate(() => new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  }
  throw new Error(`option ${value} not found in ${label}`);
}

async function waitSelected(page: any, label: string, value: string) {
  await page.getByLabel(label)
    .locator("xpath=ancestor::div[contains(@class,'ant-select')]")
    .filter({ hasText: value }).first().waitFor({ state: "visible" });
}

export async function chooseAntd(page: any, label: string, value: string) {
  await pick(page, label, value);
  await waitSelected(page, label, value);
  await page.keyboard.press("Escape");
}

// For edits the product is expected to reject (for example an incompatible
// port type), the controlled value intentionally stays unchanged.
export async function clickAntdOption(page: any, label: string, value: string) {
  await pick(page, label, value);
  await page.keyboard.press("Escape");
}

export async function chooseAntdMany(page: any, label: string, values: string[]) {
  for (const value of values) {
    await pick(page, label, value);
    await waitSelected(page, label, value);
  }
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

async function openCollapse(page: any, label: string) {
  const header = page.locator(".ant-collapse-header").filter({ hasText: label }).first();
  const item = header.locator("xpath=ancestor::div[contains(@class,'ant-collapse-item')]").first();
  if (!(await item.evaluate((element: HTMLElement) =>
    element.classList.contains("ant-collapse-item-active"))))
    await header.click();
}

export async function openBindingAdvanced(page: any) {
  await openCollapse(page, "高级：原始 ID 与批量字段（兼容/粘贴）");
}

export async function openBindingImports(page: any) {
  await openCollapse(page, "更多批量导入：文件格式、采集绑定、Excel 与配置包");
}

export async function fillKeyValueEditor(
  page: any, testId: string, entries: Array<[string, string]>) {
  const scope = page.getByTestId(testId);
  for (let index = 0; index < entries.length; index++) {
    await scope.getByRole("button", { name: "添加字段" }).click();
    await scope.getByLabel(`目标字段 ${index + 1}`).fill(entries[index][0]);
    await scope.getByLabel(`来源字段 ${index + 1}`).fill(entries[index][1]);
  }
}

export async function fillRuleRows(
  page: any, testId: string, label: string,
  rows: Array<{ from?: string; pattern: string; key: string }>) {
  const scope = page.getByTestId(testId);
  for (let index = 0; index < rows.length; index++) {
    await scope.getByRole("button", { name: `添加${label}` }).click();
    const row = rows[index];
    if (row.from !== undefined)
      await scope.getByLabel(`${label} 来源 ${index + 1}`).fill(row.from);
    await scope.getByLabel(`${label} 正则 ${index + 1}`).fill(row.pattern);
    await scope.getByLabel(`${label} 字段 ${index + 1}`).fill(row.key);
  }
}

export async function chooseAntdByTyping(page: any, label: string, value: string) {
  await page.getByLabel(label).click();
  await page.keyboard.type(value);
  await page.locator(".ant-select-dropdown:visible .ant-select-item-option")
    .filter({ hasText: value }).last()
    .evaluate((element: HTMLElement) => element.click());
  await page.keyboard.press("Escape");
}
