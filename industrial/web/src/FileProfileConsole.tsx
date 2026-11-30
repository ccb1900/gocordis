// Reusable file format configuration. Normal users configure parsing, mapping
// and validation through business fields; no workflow JSON is exposed.

import { Alert, Button, Input, Modal, Space, Switch, Table, Typography } from "./facade-antd";
import { useCallback, useEffect, useState } from "react";
import { unwrapData } from "./dto";
import { KeyValueEditor } from "./KeyValueEditor";
import { RuleRowsEditor, type RuleRow } from "./RuleRowsEditor";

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
  metadataRules: Array<{ from: string; pattern: string; key: string; required: boolean }>;
  readerOptions?: {
    extensions?: string[]; skipLines?: number; commentPrefix?: string;
    columnMap?: Record<string, string>;
    contentMetadataRules?: Array<{ pattern: string; key: string; required: boolean }>;
  };
}

const rows = (raw: unknown): any[] => {
  const data = unwrapData(raw) as unknown;
  return Array.isArray(data) ? data : [];
};

const empty = (): ProfileRow => ({
  id: `profile-${typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`,
  name: "", version: 0, fileNamePattern: "*.csv", format: "csv", delimiter: ",",
  hasHeader: true, encoding: "utf-8", enabled: true, mapping: {}, requiredFields: [],
  directoryPattern: "", datePattern: "", flat: false, metadataRules: [],
});

export function FileProfileConsole({ block, ctx }: { block?: { query?: string }; ctx: Context }) {
  const [items, setItems] = useState<ProfileRow[]>([]);
  const [draft, setDraft] = useState<ProfileRow | null>(null);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [required, setRequired] = useState("");
  const [metadataRules, setMetadataRules] = useState<RuleRow[]>([]);
  const [extensions, setExtensions] = useState("");
  const [skipLines, setSkipLines] = useState("0");
  const [commentPrefix, setCommentPrefix] = useState("");
  const [columnMap, setColumnMap] = useState<Record<string, string>>({});
  const [contentRules, setContentRules] = useState<RuleRow[]>([]);
  const [sampleText, setSampleText] = useState("");
  const [trialReport, setTrialReport] = useState<any>(null);
  const [focusId, setFocusId] = useState(() =>
    new URLSearchParams(window.location.search).get("profileId") ?? "");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try { setItems(rows(await ctx.hubQuery(block?.query ?? "industrial/file-profiles")) as ProfileRow[]); }
    catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [block?.query, ctx]);
  useEffect(() => { void load(); }, [load]);

  const open = useCallback((row?: ProfileRow) => {
    const value = row ? { ...row } : empty();
    setDraft(value);
    setTrialReport(null);
    setMapping({ ...(value.mapping ?? {}) });
    setRequired((value.requiredFields ?? []).join(","));
    setMetadataRules((value.metadataRules ?? []).map((rule) => ({ ...rule })));
    const reader = value.readerOptions;
    setExtensions((reader?.extensions ?? []).join(","));
    setSkipLines(String(reader?.skipLines ?? 0));
    setCommentPrefix(reader?.commentPrefix ?? "");
    setColumnMap({ ...(reader?.columnMap ?? {}) });
    setContentRules((reader?.contentMetadataRules ?? []).map((rule) => ({ ...rule })));
    setError(null);
  }, []);

  const save = useCallback(async () => {
    if (!draft) return;
    if (!draft.name.trim()) { setError("请输入配置名称"); return; }
    setError(null);
    try {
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
        },
      });
      setDraft(null); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [columnMap, commentPrefix, contentRules, ctx, draft, extensions, load, mapping,
    metadataRules, required, skipLines]);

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
        columnMap, contentMetadataRules: rules,
      });
      setTrialReport(await ctx.hubQuery(`industrial/preview-result/${requestId}`));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [columnMap, commentPrefix, contentRules, ctx, draft, sampleText, skipLines]);

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Space style={{ width: "100%", justifyContent: "space-between" }}>
        <Typography.Title level={4} style={{ margin: 0 }}>文件格式配置</Typography.Title>
        <Button type="primary" onClick={() => open()}>新建文件配置</Button>
      </Space>
      {error && <Alert type="error" showIcon message={error} />}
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
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (_: unknown, row: ProfileRow) =>
            <Button size="small" onClick={() => open(row)}>编辑</Button> },
        ]} />
      <Modal open={draft !== null} title={draft?.version ? "编辑文件配置" : "新建文件配置"}
        okText="保存配置" cancelText="取消" onCancel={() => setDraft(null)} onOk={() => void save()}>
        {draft && <Space direction="vertical" style={{ width: "100%" }}>
          <Input aria-label="配置名称" placeholder="配置名称" value={draft.name}
            onChange={(e: any) => setDraft({ ...draft, name: e.target.value })} />
          <Input aria-label="文件匹配规则" placeholder="文件匹配，例如 *.csv" value={draft.fileNamePattern}
            onChange={(e: any) => setDraft({ ...draft, fileNamePattern: e.target.value })} />
          <Input aria-label="文件格式" placeholder="csv / excel / json" value={draft.format}
            onChange={(e: any) => setDraft({ ...draft, format: e.target.value })} />
          <Input aria-label="分隔符" placeholder="分隔符" value={draft.delimiter}
            onChange={(e: any) => setDraft({ ...draft, delimiter: e.target.value })} />
          <Input aria-label="编码" placeholder="编码" value={draft.encoding}
            onChange={(e: any) => setDraft({ ...draft, encoding: e.target.value })} />
          <Switch aria-label="首行为表头" checked={draft.hasHeader}
            onChange={(next: boolean) => setDraft({ ...draft, hasHeader: next })} />
          <Typography.Text>字段映射</Typography.Text>
          <KeyValueEditor value={mapping} onChange={setMapping} testId="profile-mapping"
            valueOptions={trialReport?.columns ?? []} />
          <Input aria-label="必填字段" placeholder="必填字段，逗号分隔" value={required}
            onChange={(e: any) => setRequired(e.target.value)} />
          <Input aria-label="日期目录模板" placeholder="YYYY-MM-DD / 留空按递归扫描" value={draft.directoryPattern}
            onChange={(e: any) => setDraft({ ...draft, directoryPattern: e.target.value })} />
          <Input aria-label="日期文件模板" placeholder="yyyyMMdd-*.csv / 留空按文件名解析" value={draft.datePattern}
            onChange={(e: any) => setDraft({ ...draft, datePattern: e.target.value })} />
          <Switch aria-label="单文件模式" checked={draft.flat}
            onChange={(next: boolean) => setDraft({ ...draft, flat: next })} />
          <Typography.Text>元数据规则</Typography.Text>
          <RuleRowsEditor label="元数据规则" includeFrom
            value={metadataRules} onChange={setMetadataRules} testId="profile-metadata-rules" />
          <Typography.Text type="secondary">文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据</Typography.Text>
          <Input aria-label="扩展名" placeholder=".log,.txt（逗号分隔）" value={extensions}
            onChange={(e: any) => setExtensions(e.target.value)} />
          <Input aria-label="跳过行数" placeholder="跳过文件头部行数" value={skipLines}
            onChange={(e: any) => setSkipLines(e.target.value)} />
          <Input aria-label="注释前缀" placeholder="注释行前缀，例如 #" value={commentPrefix}
            onChange={(e: any) => setCommentPrefix(e.target.value)} />
          <Typography.Text>无表头列映射</Typography.Text>
          <KeyValueEditor value={columnMap} onChange={setColumnMap} testId="profile-column-map"
            valueOptions={trialReport?.columns ?? []} />
          <Typography.Text>内容元数据规则</Typography.Text>
          <RuleRowsEditor label="内容元数据规则"
            value={contentRules} onChange={setContentRules} testId="profile-content-rules" />
          <Typography.Text type="secondary">配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果</Typography.Text>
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
        </Space>}
      </Modal>
    </Space>
  );
}
