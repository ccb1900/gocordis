// Reusable file format configuration. Normal users configure parsing, mapping
// and validation through business fields; no workflow JSON is exposed.

import { Alert, Button, Input, Modal, Select, Space, Switch, Table, Typography, Upload } from "./facade-antd";
import { useCallback, useEffect, useState } from "react";
import { unwrapData } from "./dto";
import { KeyValueEditor } from "./KeyValueEditor";
import { ColumnRowsEditor, type ColumnRow } from "./ColumnRowsEditor";
import { RuleRowsEditor, type RuleRow } from "./RuleRowsEditor";
import { Field } from "./FormField";

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  hubCommand: (name: string, body: unknown) => Promise<void>;
}

interface ProfileRow {
  id: string; name: string; version: number;
  fileNamePattern: string; format: string; delimiter: string;
  hasHeader: boolean; encoding: string; enabled: boolean;
  mapping: Record<string, string>; requiredFields: string[];
  directoryPattern: string; datePattern: string; flat: boolean;
  targetTable: string;
  businessGroup: string;
  fileTable: string;
  columns?: Array<{
    target: string; source: string; type: string; required: boolean;
    optional: boolean; aliases?: string[]; occurrence?: number;
  }>;
  headerCheck?: string;
  autoColumns?: boolean;
  metadataRules: Array<{ from: string; pattern: string; key: string; required: boolean }>;
  readerOptions?: {
    extensions?: string[]; skipLines?: number; commentPrefix?: string;
    columnMap?: Record<string, string>;
    contentMetadataRules?: Array<{ pattern: string; key: string; required: boolean }>;
    preamble?: {
      enabled?: boolean; maxLines?: number; separators?: string[];
      keyMap?: Record<string, string>; required?: string[];
      keepUnmapped?: boolean; endPattern?: string;
    };
  };
}

export const preambleSeparatorOptions = [
  { value: ":", label: "冒号 :" },
  { value: "：", label: "中文冒号 ：" },
  { value: "=", label: "等号 =" },
  { value: "\t", label: "制表符" },
  { value: ",", label: "逗号 ,（仅已映射键）" },
];

const rows = (raw: unknown): any[] => {
  const data = unwrapData(raw) as unknown;
  return Array.isArray(data) ? data : [];
};

const formGrid = {
  display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12,
} as const;

function SwitchField({ label, hint, checked, onChange }: {
  label: string; hint: string; checked: boolean; onChange: (next: boolean) => void;
}) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <Switch aria-label={label} checked={checked} onChange={onChange} />
      <div>
        <Typography.Text>{label}</Typography.Text>
        <Typography.Text type="secondary" style={{ display: "block", fontSize: 12 }}>{hint}</Typography.Text>
      </div>
    </div>
  );
}

const templateHeader = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,"
  + "directoryPattern,datePattern,flat,metadataRules,table,businessGroup,fileTable";
const templateRow = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,"
  + ",,false,filename|(?<value>\\d{8})|date|false,records,laser,laser_files";

const fileBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

const empty = (): ProfileRow => ({
  id: `profile-${typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`,
  name: "", version: 0, fileNamePattern: "*.csv", format: "csv", delimiter: ",",
  hasHeader: true, encoding: "utf-8", enabled: true, mapping: {}, requiredFields: [],
  directoryPattern: "", datePattern: "", flat: false, targetTable: "records",
  businessGroup: "", fileTable: "", columns: [], headerCheck: "strict", autoColumns: false,
  metadataRules: [],
});

export function FileProfileConsole({ block, ctx }: { block?: { query?: string }; ctx: Context }) {
  const [items, setItems] = useState<ProfileRow[]>([]);
  const [draft, setDraft] = useState<ProfileRow | null>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [columnRows, setColumnRows] = useState<ColumnRow[]>([]);
  const [headerCheck, setHeaderCheck] = useState("strict");
  const [autoColumns, setAutoColumns] = useState(false);
  const [required, setRequired] = useState("");
  const [metadataRules, setMetadataRules] = useState<RuleRow[]>([]);
  const [extensions, setExtensions] = useState("");
  const [skipLines, setSkipLines] = useState("0");
  const [commentPrefix, setCommentPrefix] = useState("");
  const [columnMap, setColumnMap] = useState<Record<string, string>>({});
  const [contentRules, setContentRules] = useState<RuleRow[]>([]);
  const [preambleEnabled, setPreambleEnabled] = useState(false);
  const [preambleMaxLines, setPreambleMaxLines] = useState("20");
  const [preambleSeparators, setPreambleSeparators] =
    useState<string[]>([":", "：", "=", "\t"]);
  const [preambleEndPattern, setPreambleEndPattern] = useState("");
  const [preambleKeyMap, setPreambleKeyMap] = useState<Record<string, string>>({});
  const [preambleRequired, setPreambleRequired] = useState("");
  const [preambleKeepUnmapped, setPreambleKeepUnmapped] = useState(true);
  const [sampleText, setSampleText] = useState("");
  const [trialReport, setTrialReport] = useState<any>(null);
  const [focusId, setFocusId] = useState(() =>
    new URLSearchParams(window.location.search).get("profileId") ?? "");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try { setItems(rows(await ctx.hubQuery(block?.query ?? "industrial/file-profiles")) as ProfileRow[]); }
    catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [block?.query, ctx]);
  useEffect(() => { void load(); }, [load]);

  const downloadTemplate = useCallback(() => {
    const csv = `${templateHeader}\n${templateRow}\n`;
    // The BOM keeps Chinese names readable when Excel opens the template.
    const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "file-profile-template.csv";
    link.click();
    URL.revokeObjectURL(url);
  }, []);

  const importProfiles = useCallback(async (file?: File) => {
    if (!file) return;
    setBusy(true); setError(null); setNotice(null);
    try {
      if (file.name.toLocaleLowerCase().endsWith(".xlsx"))
        await ctx.hubCommand("industrial/import-file-profiles", { xlsx: await fileBase64(file) });
      else
        await ctx.hubCommand("industrial/import-file-profiles", {
          csv: (await file.text()).replace(/^\uFEFF/, ""),
        });
      await load();
      setNotice(`已导入 ${file.name}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally { setBusy(false); }
  }, [ctx, load]);

  const open = useCallback((row?: ProfileRow) => {
    const value = row
      ? { ...row, targetTable: row.targetTable || "records", businessGroup: row.businessGroup || "",
          fileTable: row.fileTable || "" }
      : empty();
    setDraft(value);
    setTrialReport(null);
    setMapping({ ...(value.mapping ?? {}) });
    setColumnRows((value.columns ?? []).map((column) => ({
      target: column.target, source: column.source, type: column.type || "text",
      required: Boolean(column.required), optional: Boolean(column.optional),
      aliases: (column.aliases ?? []).join(","), occurrence: column.occurrence ?? 0,
    })));
    setHeaderCheck(value.headerCheck || "strict");
    setAutoColumns(Boolean(value.autoColumns));
    setRequired((value.requiredFields ?? []).join(","));
    setMetadataRules((value.metadataRules ?? []).map((rule) => ({ ...rule })));
    const reader = value.readerOptions;
    setExtensions((reader?.extensions ?? []).join(","));
    setSkipLines(String(reader?.skipLines ?? 0));
    setCommentPrefix(reader?.commentPrefix ?? "");
    setColumnMap({ ...(reader?.columnMap ?? {}) });
    setContentRules((reader?.contentMetadataRules ?? []).map((rule) => ({ ...rule })));
    const preamble = reader?.preamble;
    setPreambleEnabled(Boolean(preamble?.enabled));
    setPreambleMaxLines(String(preamble?.maxLines ?? 20));
    setPreambleSeparators(preamble?.separators?.length
      ? [...preamble.separators] : [":", "：", "=", "\t"]);
    setPreambleEndPattern(preamble?.endPattern ?? "");
    setPreambleKeyMap({ ...(preamble?.keyMap ?? {}) });
    setPreambleRequired((preamble?.required ?? []).join(","));
    setPreambleKeepUnmapped(preamble?.keepUnmapped ?? true);
    setError(null);
  }, []);

  const openSample = useCallback(() => {
    open({
      ...empty(),
      name: "示例：每日 CSV",
      fileNamePattern: "*.csv",
      format: "csv",
      delimiter: ",",
      hasHeader: true,
      encoding: "utf-8",
      mapping: { reading: "record_value" },
      requiredFields: ["reading"],
      targetTable: "records",
      businessGroup: "laser",
      fileTable: "laser_files",
      metadataRules: [
        { from: "filename", pattern: "(?<value>\\d{8})", key: "date", required: false },
      ],
    });
  }, [open]);

  const buildPreamble = useCallback(() => {
    const keyMap: Record<string, string> = {};
    for (const [key, value] of Object.entries(preambleKeyMap)) {
      if (!key.trim() && !value.trim()) continue;
      if (!key.trim() || !value.trim())
        throw new Error("前置键值段：每个键都需要对应的字段名");
      keyMap[key.trim()] = value.trim();
    }
    const endPattern = preambleEndPattern.trim();
    if (endPattern) {
      try { new RegExp(endPattern); }
      catch (cause) {
        throw new Error(`前置键值段结束正则无效：${cause instanceof Error ? cause.message : String(cause)}`);
      }
    }
    if (preambleEnabled && preambleSeparators.length === 0)
      throw new Error("前置键值段至少需要一个分隔符");
    return {
      enabled: preambleEnabled,
      maxLines: Math.max(1, Math.min(1000, Number.parseInt(preambleMaxLines, 10) || 20)),
      separators: preambleSeparators,
      keyMap,
      required: preambleRequired.split(/[,;]/).map((part) => part.trim()).filter(Boolean),
      keepUnmapped: preambleKeepUnmapped,
      endPattern,
    };
  }, [preambleEnabled, preambleEndPattern, preambleKeepUnmapped, preambleKeyMap,
    preambleMaxLines, preambleRequired, preambleSeparators]);

  const save = useCallback(async () => {
    if (!draft) return;
    if (!draft.name.trim()) { setError("请输入配置名称"); return; }
    setError(null);
    try {
      const preamble = buildPreamble();
      const map: Record<string, string> = {};
      for (const [target, source] of Object.entries(mapping)) {
        if (target.trim() && source.trim()) map[target.trim()] = source.trim();
      }
      const rules = metadataRules.map((rule, index) => ({
        from: (rule.from ?? "").trim(),
        // Normalize Python-style named groups before validating and storing.
        pattern: rule.pattern.trim().replace(/\(\?P</g, "(?<"),
        key: rule.key.trim(), required: rule.required,
      })).filter((rule) => rule.from && rule.pattern && rule.key);
      rules.forEach((rule, index) => {
        try { new RegExp(rule.pattern); }
        catch (cause) {
          throw new Error(`元数据规则第 ${index + 1} 行正则无效：${cause instanceof Error ? cause.message : String(cause)}`);
        }
      });
      const readerColumnMap: Record<string, string> = {};
      for (const [target, source] of Object.entries(columnMap)) {
        if (target.trim() && source.trim()) readerColumnMap[target.trim()] = source.trim();
      }
      const contentRulesPayload = contentRules.map((rule) => ({
        pattern: rule.pattern.trim().replace(/\(\?P</g, "(?<"),
        key: rule.key.trim(), required: rule.required,
      })).filter((rule) => rule.pattern && rule.key);
      contentRulesPayload.forEach((rule, index) => {
        try { new RegExp(rule.pattern); }
        catch (cause) {
          throw new Error(`内容元数据规则第 ${index + 1} 行正则无效：${cause instanceof Error ? cause.message : String(cause)}`);
        }
      });
      await ctx.hubCommand("industrial/save-file-profile", {
        id: draft.id, name: draft.name.trim(), fileNamePattern: draft.fileNamePattern,
        table: draft.targetTable || "records",
        businessGroup: draft.businessGroup,
        fileTable: draft.fileTable,
        columns: columnRows.filter((column) => column.target.trim() && column.source.trim())
          .map((column) => ({
            target: column.target.trim(), source: column.source.trim(), type: column.type,
            required: column.required, optional: column.optional,
            aliases: column.aliases.split(/[,;]/).map((value) => value.trim()).filter(Boolean),
            occurrence: column.occurrence,
          })),
        headerCheck,
        autoColumns,
        format: draft.format, delimiter: draft.delimiter, hasHeader: draft.hasHeader,
        encoding: draft.encoding, enabled: draft.enabled, mapping: map,
        required: required.split(/[,;]/).map((part) => part.trim()).filter(Boolean),
        directoryPattern: draft.directoryPattern, datePattern: draft.datePattern,
        flat: draft.flat, metadataRules: rules,
        reader: {
          extensions: extensions.split(/[,;]/).map((part) => part.trim()).filter(Boolean),
          skipLines: Math.max(0, Number.parseInt(skipLines, 10) || 0),
          commentPrefix,
          columnMap: readerColumnMap,
          contentMetadataRules: contentRulesPayload,
          preamble,
        },
      });
      setDraft(null); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [autoColumns, buildPreamble, columnMap, columnRows, commentPrefix, contentRules, ctx, draft,
    extensions, headerCheck, load, mapping, metadataRules, required, skipLines]);

  const trialParse = useCallback(async () => {
    if (!draft) return;
    setError(null);
    setTrialReport(null);
    try {
      const rules = contentRules.map((rule) => ({
        pattern: rule.pattern.trim().replace(/\(\?P</g, "(?<"),
        key: rule.key.trim(), required: rule.required,
      })).filter((rule) => rule.pattern && rule.key);
      rules.forEach((rule) => {
        try { new RegExp(rule.pattern); }
        catch (cause) {
          throw new Error(`内容元数据规则正则无效：${cause instanceof Error ? cause.message : String(cause)}`);
        }
      });
      const requestId = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID() : `trial-${Date.now()}`;
      await ctx.hubCommand("industrial/preview-file-profile", {
        requestId, sample: sampleText, delimiter: draft.delimiter,
        hasHeader: draft.hasHeader, encoding: draft.encoding,
        skipLines: Math.max(0, Number.parseInt(skipLines, 10) || 0), commentPrefix,
        columnMap, contentMetadataRules: rules, preamble: buildPreamble(),
      });
      setTrialReport(await ctx.hubQuery(`industrial/preview-result/${requestId}`));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [buildPreamble, columnMap, commentPrefix, contentRules, ctx, draft, sampleText, skipLines]);

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Space style={{ width: "100%", justifyContent: "space-between" }} wrap>
        <Typography.Title level={4} style={{ margin: 0 }}>文件格式配置</Typography.Title>
        <Space wrap>
          <Button onClick={openSample}>示例配置</Button>
          <Button onClick={downloadTemplate}>下载 CSV 模板</Button>
          <Upload accept=".csv,.xlsx" showUploadList={false} aria-label="导入文件配置"
            beforeUpload={(file: any) => { void importProfiles(file); return false; }}>
            <Button loading={busy}>导入配置</Button>
          </Upload>
          <Button type="primary" onClick={() => open()}>新建文件配置</Button>
        </Space>
      </Space>
      <Typography.Text type="secondary" style={{ display: "block" }}>
        支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。
      </Typography.Text>
      {error && <Alert type="error" showIcon message={error} />}
      {notice && (
        <Alert type="success" showIcon closable message={notice}
          onClose={() => setNotice(null)} />
      )}
      {focusId && (
        <Space>
          <Typography.Text type="secondary">来自采集配置：定位格式 {focusId}</Typography.Text>
          <Button size="small" onClick={() => setFocusId("")}>显示全部格式</Button>
        </Space>
      )}
      <Table rowKey="id"
        dataSource={focusId ? items.filter((item) => item.id === focusId) : items}
        pagination={false}
        columns={[
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "业务分组", dataIndex: "businessGroup" },
          { title: "文件登记表", dataIndex: "fileTable", render: (value: string) => value || "目标资源默认" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (_: unknown, row: ProfileRow) =>
            <Button size="small" onClick={() => open(row)}>编辑</Button> },
        ]} />
      <Modal open={draft !== null} title={draft?.version ? "编辑文件配置" : "新建文件配置"}
        width={900} okText="保存配置" cancelText="取消"
        onCancel={() => setDraft(null)} onOk={() => void save()}
        styles={{ body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } }}>
        {draft && <Space direction="vertical" size={16} style={{ width: "100%" }}>
          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>基本信息</Typography.Title>
            <div style={formGrid}>
              <Field label="配置名称" required>
                <Input aria-label="配置名称" placeholder="例如：一号线日报 CSV" value={draft.name}
                  onChange={(e: any) => setDraft({ ...draft, name: e.target.value })} />
              </Field>
              <Field label="文件格式" hint="选择用哪个读取器解析文件">
                <Select aria-label="文件格式" value={draft.format} showSearch optionFilterProp="label"
                  onChange={(value: string) => setDraft({ ...draft, format: value })}
                  options={[
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" },
                  ]} />
              </Field>
              <Field label="文件匹配规则" hint="支持通配符，例如 *.csv、*.log">
                <Input aria-label="文件匹配规则" placeholder="*.csv" value={draft.fileNamePattern}
                  onChange={(e: any) => setDraft({ ...draft, fileNamePattern: e.target.value })} />
              </Field>
              <Field label="分隔符" hint="CSV 使用；制表符可填 \t">
                <Input aria-label="分隔符" placeholder="," value={draft.delimiter}
                  onChange={(e: any) => setDraft({ ...draft, delimiter: e.target.value })} />
              </Field>
              <Field label="编码" hint="一般保持 utf-8">
                <Input aria-label="编码" placeholder="utf-8" value={draft.encoding}
                  onChange={(e: any) => setDraft({ ...draft, encoding: e.target.value })} />
              </Field>
              <Field label="目标表名" hint="每种格式一张表，例如 laser_aaa、laser_sinsyuku">
                <Input aria-label="目标表名" placeholder="records" value={draft.targetTable}
                  onChange={(e: any) => setDraft({ ...draft, targetTable: e.target.value })} />
              </Field>
              <Field label="业务分组" hint="写入文件登记表，用于区分不同业务，例如 laser">
                <Input aria-label="业务分组" placeholder="laser" value={draft.businessGroup}
                  onChange={(e: any) => setDraft({ ...draft, businessGroup: e.target.value })} />
              </Field>
              <Field label="文件登记表" hint="不同业务请使用不同表；留空则用目标资源默认">
                <Input aria-label="文件登记表" placeholder="laser_files" value={draft.fileTable}
                  onChange={(e: any) => setDraft({ ...draft, fileTable: e.target.value })} />
              </Field>
            </div>
            <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }}>
              <SwitchField label="首行为表头" hint="关闭后按 Column1、Column2 读取"
                checked={draft.hasHeader}
                onChange={(next) => setDraft({ ...draft, hasHeader: next })} />
              <SwitchField label="单文件模式" hint="只处理匹配到的单个文件"
                checked={draft.flat}
                onChange={(next) => setDraft({ ...draft, flat: next })} />
              <SwitchField label="启用配置" hint="停用后绑定不会使用该格式"
                checked={draft.enabled}
                onChange={(next) => setDraft({ ...draft, enabled: next })} />
            </div>
          </div>

          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>前置键值段（可选）</Typography.Title>
            <Typography.Text type="secondary" style={{ display: "block", marginBottom: 6 }}>
              表格前的工单号、设备、班次等键值行。键值段在空行、第一条非键值行、
              结束标记或读取上限处结束；表格首行原样交给解析器，不会被吞掉。
            </Typography.Text>
            <SwitchField label="启用前置键值段" hint="关闭时整段文件按普通 CSV 解析"
              checked={preambleEnabled} onChange={setPreambleEnabled} />
            {preambleEnabled && (
              <Space direction="vertical" size={12} style={{ width: "100%", marginTop: 12 }}>
                <div style={formGrid}>
                  <Field label="最多读取行数" hint="防止异常文件把数据行当成键值">
                    <Input aria-label="前置键值段最多行数" value={preambleMaxLines}
                      onChange={(e: any) => setPreambleMaxLines(e.target.value)} />
                  </Field>
                  <Field label="结束标记正则" hint="可选；匹配的行会被消费，例如 ^\\[数据\\]$">
                    <Input aria-label="前置键值段结束正则" placeholder="^\\[数据\\]$"
                      value={preambleEndPattern}
                      onChange={(e: any) => setPreambleEndPattern(e.target.value)} />
                  </Field>
                  <Field label="必填字段" hint="映射后的字段名，逗号或分号分隔；缺失只告警">
                    <Input aria-label="前置键值段必填字段" placeholder="work_order,machine"
                      value={preambleRequired}
                      onChange={(e: any) => setPreambleRequired(e.target.value)} />
                  </Field>
                  <Field label="分隔符"
                    hint="与 CSV 分隔符相同的字符会被忽略；逗号仅对已映射键生效" full>
                    <Select mode="multiple" aria-label="前置键值段分隔符"
                      value={preambleSeparators} options={preambleSeparatorOptions}
                      onChange={(values: string[]) => setPreambleSeparators(values)} />
                  </Field>
                </div>
                <Field label="键映射" hint="左：文件中的键；右：记录字段名。未映射键默认保留">
                  <KeyValueEditor value={preambleKeyMap} onChange={setPreambleKeyMap}
                    keyTitle="文件中的键" valueTitle="字段名" testId="profile-preamble-map" />
                </Field>
                <SwitchField label="保留未映射键" hint="关闭后只保留键映射表中的键"
                  checked={preambleKeepUnmapped} onChange={setPreambleKeepUnmapped} />
              </Space>
            )}
          </div>

          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>文件定位</Typography.Title>
            <div style={formGrid}>
              <Field label="日期目录模板" hint="留空则递归扫描来源目录">
                <Input aria-label="日期目录模板" placeholder="YYYY-MM-DD" value={draft.directoryPattern}
                  onChange={(e: any) => setDraft({ ...draft, directoryPattern: e.target.value })} />
              </Field>
              <Field label="日期文件模板" hint="留空则按文件名中的日期解析">
                <Input aria-label="日期文件模板" placeholder="yyyyMMdd-*.csv" value={draft.datePattern}
                  onChange={(e: any) => setDraft({ ...draft, datePattern: e.target.value })} />
              </Field>
              <Field label="扩展名" hint="额外识别的扩展名，逗号分隔；例如 .log,.txt" full>
                <Input aria-label="扩展名" placeholder=".log,.txt" value={extensions}
                  onChange={(e: any) => setExtensions(e.target.value)} />
              </Field>
            </div>
          </div>

          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>结构化列定义（优先）</Typography.Title>
            <Typography.Text type="secondary" style={{ display: "block", marginBottom: 6 }}>
              目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。
            </Typography.Text>
            <ColumnRowsEditor value={columnRows} onChange={setColumnRows} />
            <Space wrap style={{ margin: "8px 0 14px" }}>
              <Field label="表头校验" hint="strict 阻断未声明列，warn 只记录">
                <Select aria-label="表头校验" value={headerCheck}
                  options={[{ value: "warn", label: "warn" }, { value: "strict", label: "strict" }]}
                  onChange={(value: string) => setHeaderCheck(value)} />
              </Field>
              <SwitchField label="自动补列" hint="未声明字段按表头保留为文本列"
                checked={autoColumns} onChange={setAutoColumns} />
            </Space>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>解析与字段映射（兼容）</Typography.Title>
            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              <Field label="字段映射" hint="左边填目标字段，右边填文件中的来源字段">
                <KeyValueEditor value={mapping} onChange={setMapping} testId="profile-mapping"
                  valueOptions={trialReport?.columns ?? []} />
              </Field>
              <div style={formGrid}>
                <Field label="必填字段" hint="逗号或分号分隔；缺失时该文件失败">
                  <Input aria-label="必填字段" placeholder="reading,shift" value={required}
                    onChange={(e: any) => setRequired(e.target.value)} />
                </Field>
                <Field label="跳过行数" hint="跳过文件头部的说明行">
                  <Input aria-label="跳过行数" placeholder="0" value={skipLines}
                    onChange={(e: any) => setSkipLines(e.target.value)} />
                </Field>
                <Field label="注释前缀" hint="以此前缀开头的行会被忽略">
                  <Input aria-label="注释前缀" placeholder="#" value={commentPrefix}
                    onChange={(e: any) => setCommentPrefix(e.target.value)} />
                </Field>
              </div>
              <Field label="无表头列映射" hint="没有表头时，把 Column1、Column2 映射到业务字段">
                <KeyValueEditor value={columnMap} onChange={setColumnMap} testId="profile-column-map"
                  valueOptions={trialReport?.columns ?? []} />
              </Field>
            </Space>
          </div>

          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>元数据规则</Typography.Title>
            <Space direction="vertical" size={12} style={{ width: "100%" }}>
              <Field label="路径 / 文件名元数据" hint="从目录或文件名中提取日期、工单号等">
                <RuleRowsEditor label="元数据规则" includeFrom
                  value={metadataRules} onChange={setMetadataRules} testId="profile-metadata-rules" />
              </Field>
              <Field label="内容元数据" hint="从文件内容行中提取元数据">
                <RuleRowsEditor label="内容元数据规则"
                  value={contentRules} onChange={setContentRules} testId="profile-content-rules" />
              </Field>
            </Space>
          </div>

          <div>
            <Typography.Title level={5} style={{ margin: "0 0 8px" }}>试解析样本</Typography.Title>
            <Space direction="vertical" size={8} style={{ width: "100%" }}>
              <Typography.Text type="secondary">
                粘贴真实文件样本，使用生产解析器查看前 20 条结果
              </Typography.Text>
              <Input.TextArea aria-label="文件样本" rows={3} placeholder="粘贴 CSV / log / txt 样本"
                value={sampleText} onChange={(e: any) => setSampleText(e.target.value)} />
              <Button size="small" onClick={() => void trialParse()}>试解析样本</Button>
              {trialReport && (
                <div data-testid="profile-trial-result">
                  <Space wrap>
                    <Typography.Text type="secondary">
                      前 20 行中解析 {trialReport.count} 行，告警 {trialReport.warnings}
                    </Typography.Text>
                    <Typography.Text type="secondary">
                      推荐列：{(trialReport.columns ?? []).join("、") || "未识别"}
                    </Typography.Text>
                    {Object.keys(trialReport.preamble ?? {}).length > 0 && (
                      <Typography.Text type="secondary">
                        前置键值：{Object.entries(trialReport.preamble as Record<string, string>)
                          .map(([key, value]) => `${key}=${value}`).join("、")}
                      </Typography.Text>
                    )}
                    {(trialReport.preambleMissing ?? []).length > 0 && (
                      <Typography.Text type="danger">
                        缺少前置字段：{(trialReport.preambleMissing as string[]).join("、")}
                      </Typography.Text>
                    )}
                    {trialReport.detectedHasHeader !== draft.hasHeader && (
                      <Button size="small" onClick={() =>
                        setDraft({ ...draft, hasHeader: Boolean(trialReport.detectedHasHeader) })}>
                        采用推荐表头
                      </Button>
                    )}
                  </Space>
                  <Table rowKey="__index" size="small" pagination={false}
                    dataSource={(trialReport.records ?? []).map((row: any, index: number) =>
                      ({ ...row, __index: index }))}
                    columns={[...new Set((trialReport.records ?? []).flatMap((row: any) =>
                      Object.keys(row)))].filter((key) => key !== "__index")
                      .map((key) => ({ title: key, dataIndex: key, key }))} />
                </div>
              )}
            </Space>
          </div>
        </Space>}
      </Modal>
    </Space>
  );
}
