// Quick collection wizard. It produces the SAME WorkflowDefinition the designer
// edits and delegates persistence/execution to the existing commands; there is
// no second workflow model or execution path.

import { Alert, Button, Input, Select, Space, Typography } from "./facade-antd";
import { useCallback, useEffect, useMemo, useState } from "react";
import { parseNodeDescriptors, parseResourceOptions } from "./dto";
import { emptyWorkflow } from "./workflow-model";
import type { NodeDescriptor, ResourceOption, WorkflowDefinition, WorkflowEdge, WorkflowNode } from "./types";

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  hubCommand: (name: string, body: unknown) => Promise<void>;
  navigate?: (route: string) => void;
}

const sourceTypes = ["filesystem.local", "filesystem.unc"];
const readerTypes = ["reader.csv", "reader.excel", "reader.json"];
const sinkTypes = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql", "sink.oracle"];

export function CollectionWizard({ block, ctx }: {
  block?: { query?: string; nodesQuery?: string }; ctx: Context;
}) {
  const [resources, setResources] = useState<ResourceOption[]>([]);
  const [descriptors, setDescriptors] = useState<NodeDescriptor[]>([]);
  const [name, setName] = useState("");
  const [sourceId, setSourceId] = useState("");
  const [format, setFormat] = useState("csv");
  const [targetIds, setTargetIds] = useState<string[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [profileId, setProfileId] = useState("");
  const [fileNamePattern, setFileNamePattern] = useState("*.csv");
  const [targetTable, setTargetTable] = useState("records");
  const [businessGroup, setBusinessGroup] = useState("");
  const [fileTable, setFileTable] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const [resourceRows, nodeRows, profileRows] = await Promise.all([
          ctx.hubQuery(block?.query ?? "industrial/resources"),
          ctx.hubQuery(block?.nodesQuery ?? "industrial/nodes"),
          ctx.hubQuery("industrial/file-profiles"),
        ]);
        const parsedResources = parseResourceOptions(resourceRows);
        setResources(parsedResources);
        setDescriptors(parseNodeDescriptors(nodeRows));
        const profileData = (profileRows as any)?.data ?? profileRows;
        setProfiles(Array.isArray(profileData) ? profileData : []);
        const sourceRows = parsedResources.filter((resource) => sourceTypes.includes(resource.type));
        setSourceId((current) => current || sourceRows[0]?.id || "");
        const targetRows = parsedResources.filter((resource) =>
          sinkTypes.some((sink) => resource.type === sink.split(".")[1]));
        setTargetIds((current) => current.length > 0 ? current
          : targetRows.length === 1 ? [targetRows[0].id] : []);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : String(cause));
      }
    })();
  }, [block?.nodesQuery, block?.query, ctx]);

  const sources = resources.filter((resource) => sourceTypes.includes(resource.type));
  const targets = resources.filter((resource) => sinkTypes.some((sink) => resource.type === sink.split(".")[1]));
  const lookup = useMemo(
    () => new Map(descriptors.map((descriptor) => [descriptor.nodeTypeId, descriptor])),
    [descriptors]);

  const create = useCallback(async () => {
    if (!name.trim()) { setError("请输入任务名称"); return; }
    if (!sourceId) { setError("请选择数据来源"); return; }
    if (targetIds.length === 0) { setError("请至少选择一个目标"); return; }
    setBusy(true); setError(null);
    try {
      const suffix = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID().replace(/-/g, "").slice(0, 10)
        : Date.now().toString(36);
      const workflowId = `quick-${suffix}`;
      let bindProfileId = profileId;
      if (!bindProfileId) {
        bindProfileId = `quick-profile-${suffix}`;
        await ctx.hubCommand("industrial/save-file-profile", {
          id: bindProfileId,
          name: `${name.trim()} 文件配置`,
          fileNamePattern: fileNamePattern.trim() || "*.csv",
          format,
          delimiter: format === "csv" ? "," : "",
          hasHeader: true,
          encoding: "utf-8",
          enabled: true,
          mapping: {},
          required: [],
          directoryPattern: "",
          datePattern: "",
          flat: false,
          metadataRules: [],
          table: targetTable.trim() || "records",
          businessGroup: businessGroup.trim(),
          fileTable: fileTable.trim(),
        });
      }
      const sourceResource = resources.find((resource) => resource.id === sourceId)!;
      const sourceType = `industrial.${sourceResource.type}`;
      const readerType = `industrial.reader.${format}`;
      const node = (id: string, type: string, x: number, y: number, config: Record<string, unknown>): WorkflowNode =>
        ({ id, type, config, x, y });
      const edge = (from: string, to: string): WorkflowEdge => {
        const fromDescriptor = lookup.get(nodeMap[from])!;
        const toDescriptor = lookup.get(nodeMap[to])!;
        return { source: from, sourcePort: fromDescriptor.outputs[0]?.name ?? "output",
          target: to, targetPort: toDescriptor.inputs[0]?.name ?? "input" };
      };
      const nodes: WorkflowNode[] = [
        node("src", sourceType, 80, 120, { resourceId: sourceId }),
        node("read", readerType, 260, 120, {}),
        node("map", "industrial.transform.mapping", 420, 120,
          { mapping: {}, dropUnmapped: true }),
        node("check", "industrial.transform.validate", 540, 120,
          { required: [], types: {}, onInvalid: "drop" }),
        ...targetIds.map((targetId, index) =>
          node(`sink${index + 1}`, `industrial.sink.${resources.find((r) => r.id === targetId)!.type}`,
            680, 80 + index * 120, { targetResourceId: targetId })),
      ];
      const nodeMap: Record<string, string> = Object.fromEntries(nodes.map((item) => [item.id, item.type]));
      const edges: WorkflowEdge[] = [
        edge("src", "read"), edge("read", "map"), edge("map", "check"),
        ...targetIds.map((_, index) => edge("check", `sink${index + 1}`)),
      ];
      const definition: WorkflowDefinition = {
        ...emptyWorkflow(workflowId),
        name: name.trim(),
        nodes, edges,
        resourceReferences: [sourceId, ...targetIds],
        layout: { lookbackDays: 1 },
      };
      await ctx.hubCommand("industrial/save-workflow", definition);
      await ctx.hubCommand("industrial/publish-workflow", { workflowId });
      // The wizard publishes the reusable template; the binding page is the
      // next configuration step. The designer remains reachable from there.
      ctx.navigate?.(`/industrial/bindings?workflowId=${encodeURIComponent(workflowId)}`
        + `&fileProfileId=${encodeURIComponent(bindProfileId)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusy(false);
    }
  }, [businessGroup, ctx, fileNamePattern, fileTable, format, lookup, name, profileId, resources,
    sourceId, targetIds, targetTable]);

  const field = (label: string, hint: string, children: any) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <Typography.Text strong>{label}</Typography.Text>
      {children}
      <Typography.Text type="secondary" style={{ fontSize: 12 }}>{hint}</Typography.Text>
    </div>
  );

  return (
    <Space direction="vertical" size={14} style={{ width: "100%" }}>
      <Typography.Title level={4} style={{ margin: 0 }}>快速创建采集任务</Typography.Title>
      <Typography.Text type="secondary">
        选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。
      </Typography.Text>
      {error && <Alert type="error" showIcon message={error} />}
      {sources.length === 0 && (
        <Alert type="warning" showIcon message="还没有可用的数据来源"
          description="先创建本地目录或 Windows UNC 来源资源，再回来创建任务。"
          action={<Button size="small" onClick={() => ctx.navigate?.("/industrial/resources")}>
            打开资源管理
          </Button>} />
      )}
      {targets.length === 0 && (
        <Alert type="warning" showIcon message="还没有可用的目标数据库"
          description="先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。"
          action={<Button size="small" onClick={() => ctx.navigate?.("/industrial/resources")}>
            打开资源管理
          </Button>} />
      )}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }}>
        {field("任务名称", "用于生成工作流和基础文件配置的名称",
          <Input aria-label="任务名称" placeholder="例如：一号线日报采集" value={name}
            onChange={(event: { target: { value: string } }) => setName(event.target.value)} />)}
        {field("数据格式", "决定使用哪个读取器",
          <Select aria-label="数据格式" value={format} showSearch optionFilterProp="label"
            onChange={(value: string) => {
              setFormat(value);
              setFileNamePattern(value === "excel" ? "*.xlsx" : value === "json" ? "*.json" : "*.csv");
            }}
            options={["csv", "excel", "json"].map((value) => ({ value, label: value.toUpperCase() }))} />)}
        {field("数据来源", "来源资源必须已创建并启用",
          <Select aria-label="数据来源" placeholder="请选择来源资源" showSearch optionFilterProp="label"
            value={sourceId || undefined}
            onChange={(value: string) => setSourceId(value)}
            options={sources.map((resource) => ({ value: resource.id, label: `${resource.name} (${resource.type})` }))} />)}
        {field("文件匹配规则", "支持通配符，例如 *.csv、aaa_*.log",
          <Input aria-label="文件匹配规则" placeholder="*.csv" value={fileNamePattern}
            onChange={(event: { target: { value: string } }) => setFileNamePattern(event.target.value)} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
        {field("目标资源", "可以同时选择多个目标；每个目标都会收到同一批记录",
          <Select aria-label="目标资源 ID 列表" mode="multiple" allowClear
            placeholder="请选择目标数据库" value={targetIds} optionFilterProp="label"
            onChange={(values: string[]) => setTargetIds(values)}
            options={targets.map((resource) => ({ value: resource.id, label: `${resource.name} (${resource.type})` }))} />)}
        {field("文件配置（可选）", "留空时自动创建基础配置；已有映射配置请直接选择",
          <Select aria-label="文件配置" allowClear placeholder="自动创建基础配置" showSearch
            optionFilterProp="label" value={profileId || undefined}
            onChange={(value: string | undefined) => setProfileId(value ?? "")}
            options={profiles.map((profile: any) => ({ value: profile.id,
              label: `${profile.name} (v${profile.version})` }))} />)}
        {!profileId && field("目标表名", "每种格式独立表，例如 t_collector_laser_aaa",
          <Input aria-label="目标表名" placeholder="records" value={targetTable}
            onChange={(event: { target: { value: string } }) => setTargetTable(event.target.value)} />)}
        {!profileId && field("业务分组", "写入文件登记表，用于区分不同业务",
          <Input aria-label="业务分组" placeholder="例如：laser" value={businessGroup}
            onChange={(event: { target: { value: string } }) => setBusinessGroup(event.target.value)} />)}
      </div>
      <Space>
        <Button type="primary" loading={busy} onClick={() => void create()}>创建并发布</Button>
        <Typography.Text type="secondary">
          创建后进入绑定页，选择机台即可开始采集。
        </Typography.Text>
      </Space>
    </Space>
  );
}
