// Bulk collection binding console. 80 machines x 10 file profiles creates 800
// binding rows, never 800 workflow definitions.

import { Alert, Button, Checkbox, Collapse, Input, InputNumber, Modal, Select, Space, Table, Tag, Typography, Upload } from "./facade-antd";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { parseBindingStatus, unwrapData } from "./dto";
import type { BindingStatusView } from "./types";
import { Field } from "./FormField";

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  hubCommand: (name: string, body: unknown) => Promise<void>;
}

const rows = (raw: unknown): any[] => {
  const data = unwrapData(raw) as unknown;
  return Array.isArray(data) ? data : [];
};

const diagnosticTime = (value: string | null): string => {
  if (!value) return "暂无";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleString();
};

const workbookBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
  reader.onerror = () => reject(reader.error ?? new Error("无法读取 Excel 文件"));
  reader.readAsDataURL(file);
});

const previewColumns = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" },
];

export function BindingConsole({ block, ctx }: { block?: { query?: string }; ctx: Context }) {
  const [bindings, setBindings] = useState<any[]>([]);
  const [bindingTotal, setBindingTotal] = useState(0);
  const [bindingPage, setBindingPage] = useState(0);
  const [bindingSummary, setBindingSummary] = useState<any>({});
  const [bindingSearchOptions, setBindingSearchOptions] = useState<any[]>([]);
  const [machines, setMachines] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [resourceOptions, setResourceOptions] = useState<any[]>([]);
  const [machineIds, setMachineIds] = useState<string[]>([]);
  const [profileIds, setProfileIds] = useState<string[]>([]);
  const [workflowId, setWorkflowId] = useState<string | undefined>();
  const [version, setVersion] = useState(1);
  const [sourcePattern, setSourcePattern] = useState("resource-{machine}");
  const [targetIds, setTargetIds] = useState<string[]>([]);
  const [csv, setCsv] = useState("");
  const [packageText, setPackageText] = useState("");
  const [packageMeta, setPackageMeta] = useState<any>(null);
  const [resourceMap, setResourceMap] = useState("");
  const [credentialMap, setCredentialMap] = useState("");
  const [status, setStatus] = useState<BindingStatusView | null>(null);
  const [triggerKind, setTriggerKind] = useState("manual");
  const [cron, setCron] = useState("");
  const [timezone, setTimezone] = useState("");
  const [profileCsv, setProfileCsv] = useState("");
  const [bindingCsv, setBindingCsv] = useState("");
  const [runParameters, setRunParameters] = useState("");
  const [exclusions, setExclusions] = useState("");
  const [bindingPreviewReport, setBindingPreviewReport] = useState<any>(null);
  const [importPreviewReport, setImportPreviewReport] = useState<any>(null);
  const [importReport, setImportReport] = useState<any>(null);
  const [upgradeVersion, setUpgradeVersion] = useState(1);
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState("");
  const [editingBinding, setEditingBinding] = useState<any>(null);
  const [pendingCreate, setPendingCreate] = useState<{ payload: any; report: any } | null>(null);
  const [bindingParamsText, setBindingParamsText] = useState("");
  const [groupFilter, setGroupFilter] = useState("");
  const [maintenanceBinding, setMaintenanceBinding] = useState<string | undefined>();
  const [maintenanceDate, setMaintenanceDate] = useState("");
  const [maintenanceReason, setMaintenanceReason] = useState("设备维护");
  const [dateCorrections, setDateCorrections] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const previewCache = useRef<{ signature: string; report: any } | null>(null);

  const loadReferences = useCallback(async () => {
    try {
      const loadedMachines = rows(await ctx.hubQuery("industrial/machines"));
      setMachines(loadedMachines);
      setMachineIds((current) =>
        current.filter((id) => loadedMachines.some((machine) => machine.id === id)));
      setProfiles(rows(await ctx.hubQuery("industrial/file-profiles")));
      setWorkflows(rows(await ctx.hubQuery("industrial/workflows")));
      setResourceOptions(rows(await ctx.hubQuery("industrial/resources")));
      try { setStatus(parseBindingStatus(await ctx.hubQuery("industrial/binding-status"))); } catch { /* diagnostics only */ }
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [ctx]);

  const loadBindings = useCallback(async (nextPage: number, nextFilter: string) => {
    try {
      const raw = await ctx.hubQuery(block?.query ?? "industrial/bindings-query", {
        page: String(Math.max(0, nextPage)),
        pageSize: "20",
        filter: nextFilter,
      });
      const data = unwrapData(raw) as any;
      const items = Array.isArray(data) ? data : data?.items ?? [];
      setBindings(Array.isArray(items) ? items : []);
      setBindingTotal(Number(data?.total ?? items.length ?? 0));
      setBindingPage(Number(data?.page ?? nextPage));
      setBindingSummary(data?.summary ?? {});
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [block?.query, ctx]);

  const load = useCallback(async () => {
    await Promise.all([loadReferences(), loadBindings(0, filter)]);
  }, [filter, loadBindings, loadReferences]);
  useEffect(() => { void loadReferences(); }, [loadReferences]);
  useEffect(() => {
    const timer = window.setTimeout(() => { void loadBindings(0, filter); }, 250);
    return () => window.clearTimeout(timer);
  }, [filter, loadBindings]);

  const searchBindings = useCallback(async (needle: string) => {
    try {
      const raw = await ctx.hubQuery("industrial/bindings-query", {
        page: "0", pageSize: "50", filter: needle,
      });
      const data = unwrapData(raw) as any;
      setBindingSearchOptions(Array.isArray(data?.items) ? data.items : []);
    } catch { /* the maintenance picker keeps the current page on failure */ }
  }, [ctx]);

  const loadDateCorrections = useCallback(async (bindingId?: string) => {
    if (!bindingId) {
      setDateCorrections([]);
      return;
    }
    try {
      setDateCorrections(rows(await ctx.hubQuery("industrial/date-corrections-query", {
        bindingId,
        limit: "100",
      })));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [ctx]);

  useEffect(() => { void loadDateCorrections(maintenanceBinding); }, [loadDateCorrections, maintenanceBinding]);

  // Cross-page handoffs preselect the workflow from the quick wizard and the
  // machine row from the machine console.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incomingWorkflow = params.get("workflowId");
    if (incomingWorkflow) setWorkflowId(incomingWorkflow);
    const incomingProfile = params.get("fileProfileId");
    if (incomingProfile) setProfileIds([incomingProfile]);
    const machineId = params.get("machineId");
    if (machineId) setMachineIds((current) => current.includes(machineId) ? current : [...current, machineId]);
  }, []);

  const pair = (machine: string, profile: string) => `${machine}:${profile}`;
  const allPairs = useMemo(
    () => machineIds.flatMap((machine) => profileIds.map((profile) => pair(machine, profile))),
    [machineIds, profileIds]);
  const excludedPairs = useMemo(
    () => new Set(exclusions.split(/[,\n;]/).map((item: string) => item.trim()).filter(Boolean)),
    [exclusions]);
  const selectedRelations = useMemo(
    () => new Set(allPairs.filter((item) => !excludedPairs.has(item))), [allPairs, excludedPairs]);
  const groups = useMemo(
    () => [...new Set(machines.map((machine) => machine.group).filter(Boolean))].sort() as string[],
    [machines]);
  const visibleMachines = useMemo(
    () => machines.filter((machine) => machineIds.includes(machine.id) &&
      (!groupFilter || machine.group === groupFilter)),
    [groupFilter, machineIds, machines]);

  const setRelations = useCallback((next: Set<string>) => {
    // Rules outside the current machine/profile scope are user data: keep them
    // instead of silently dropping them when the matrix rewrites its scope.
    const kept = [...excludedPairs].filter((item) => !allPairs.includes(item));
    const generated = allPairs.filter((item) => !next.has(item));
    setExclusions([...new Set([...kept, ...generated])].join(","));
  }, [allPairs, excludedPairs]);

  const toggleRelation = useCallback((machine: string, profile: string) => {
    const next = new Set(selectedRelations);
    const id = pair(machine, profile);
    if (next.has(id)) next.delete(id); else next.add(id);
    setRelations(next);
  }, [selectedRelations, setRelations]);

  const toggleMachineRow = useCallback((machine: string) => {
    const next = new Set(selectedRelations);
    const allSelected = profileIds.every((profile) => next.has(pair(machine, profile)));
    for (const profile of profileIds) {
      if (allSelected) next.delete(pair(machine, profile));
      else next.add(pair(machine, profile));
    }
    setRelations(next);
  }, [profileIds, selectedRelations, setRelations]);

  const toggleProfileColumn = useCallback((profile: string) => {
    const next = new Set(selectedRelations);
    const allSelected = visibleMachines.every((machine) => next.has(pair(machine.id, profile)));
    for (const machine of visibleMachines) {
      if (allSelected) next.delete(pair(machine.id, profile));
      else next.add(pair(machine.id, profile));
    }
    setRelations(next);
  }, [selectedRelations, setRelations, visibleMachines]);

  const newRequestId = () => typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const openBinding = useCallback((row: any) => {
    setEditingBinding({ ...row });
    setBindingParamsText(Object.entries(row.parameters ?? {})
      .map(([key, value]) => `${key}=${value}`).join(";"));
    setError(null);
  }, []);

  const saveBinding = useCallback(async () => {
    if (!editingBinding) return;
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/save-binding", {
        id: editingBinding.id,
        name: editingBinding.name,
        workflowId: editingBinding.workflowId,
        workflowVersion: Number(editingBinding.workflowVersion) || 1,
        machineId: editingBinding.machineId,
        fileProfileId: editingBinding.fileProfileId,
        fileProfileVersion: Number(editingBinding.fileProfileVersion) || 0,
        sourceResourceId: editingBinding.sourceResourceId,
        targetResourceIds: editingBinding.targetResourceIds ?? [],
        triggerKind: editingBinding.trigger?.kind ?? "manual",
        cron: editingBinding.trigger?.cron ?? null,
        eventName: editingBinding.trigger?.eventName ?? null,
        timezone: editingBinding.trigger?.config?.timezone ?? null,
        parameters: Object.fromEntries(bindingParamsText.split(";").map((pair) => pair.split("="))
          .filter((parts) => parts.length === 2 && parts[0].trim() && parts[1].trim())
          .map((parts) => [parts[0].trim(), parts[1].trim()])),
        enabled: editingBinding.enabled,
      });
      setEditingBinding(null);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally { setBusy(false); }
  }, [bindingParamsText, ctx, editingBinding, load]);

  const changeDateState = useCallback(async (command: string) => {
    if (!maintenanceBinding || !/^\d{4}-\d{2}-\d{2}$/.test(maintenanceDate)) {
      setError("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand(command, {
        bindingId: maintenanceBinding, date: maintenanceDate, reason: maintenanceReason,
      });
      await load();
      await loadDateCorrections(maintenanceBinding);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally { setBusy(false); }
  }, [ctx, load, loadDateCorrections, maintenanceBinding, maintenanceDate, maintenanceReason]);

  const validateSchedule = () => {
    if (triggerKind !== "schedule") return null;
    const fields = cron.trim().split(/\s+/).filter(Boolean);
    if (fields.length < 5 || fields.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      if (timezone.trim()) new Intl.DateTimeFormat("en-US", { timeZone: timezone.trim() });
    } catch {
      return `无效的时区：${timezone}`;
    }
    return null;
  };

  const bindingPayload = useCallback(() => ({
    machineIds, fileProfileIds: profileIds, workflowId, workflowVersion: version,
    sourceResourcePattern: sourcePattern, targetResourceIds: targetIds,
    triggerKind, cron: cron || null, timezone: timezone || null,
    parameters: Object.fromEntries(runParameters.split(";").map((pair) => pair.split("="))
      .filter((parts) => parts.length === 2 && parts[0].trim() && parts[1].trim())
      .map((parts) => [parts[0].trim(), parts[1].trim()])),
    exclusions: exclusions.split(/[,\n;]/).map((item: string) => item.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...selectedRelations].map((value) => {
      const [machineId, fileProfileId] = value.split(":");
      return { machineId, fileProfileId };
    }),
  }), [cron, exclusions, machineIds, profileIds, runParameters, selectedRelations,
    sourcePattern, targetIds, timezone, triggerKind, version, workflowId]);

  const serverPreview = useCallback(async (
    payload: Record<string, unknown>, reuse = false) => {
    const signature = JSON.stringify(payload);
    // Preview and create describe the same payload; reuse the server result
    // instead of issuing a second preview command for the same configuration.
    if (reuse && previewCache.current?.signature === signature) {
      setBindingPreviewReport(previewCache.current.report);
      return previewCache.current.report;
    }
    // The command returns no HTTP body; its per-request query carries the
    // report back. A concurrent tab cannot overwrite this caller's result.
    const requestId = newRequestId();
    await ctx.hubCommand("industrial/preview-combinations", { ...payload, requestId });
    const report = await ctx.hubQuery(`industrial/preview-result/${requestId}`) as any;
    previewCache.current = { signature, report };
    setBindingPreviewReport(report);
    return report;
  }, [ctx]);

  const create = useCallback(async () => {
    if (!workflowId || machineIds.length === 0 || profileIds.length === 0 || targetIds.length === 0) {
      setError("请选择工作流、机台、文件配置和目标资源"); return;
    }
    const scheduleError = validateSchedule();
    if (scheduleError) { setError(scheduleError); return; }
    const payload = bindingPayload();
    setBusy(true); setError(null);
    try {
      const report = await serverPreview(payload, true);
      if ((report?.errors?.length ?? 0) > 0 || (report?.missing?.length ?? 0) > 0 ||
          (report?.conflicts?.length ?? 0) > 0) {
        setError("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if ((report?.create ?? 0) === 0) {
        setError("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      setPendingCreate({ payload, report });
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [bindingPayload, machineIds, profileIds, serverPreview, targetIds, workflowId]);

  const confirmCreate = useCallback(async () => {
    if (!pendingCreate) return;
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/create-combinations", pendingCreate.payload);
      setPendingCreate(null);
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load, pendingCreate]);

  const setEnabled = useCallback(async (binding: any, enabled: boolean) => {
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/set-binding-enabled", { id: binding.id, enabled });
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load]);

  const runBinding = useCallback(async (binding: any, lookbackDays: number) => {
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/run-binding", {
        bindingId: binding.id, lookbackDays,
      });
      setStatus(parseBindingStatus(await ctx.hubQuery("industrial/binding-status")));
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx]);

  const importProfiles = useCallback(async () => {
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/import-file-profiles", { csv: profileCsv });
      setProfileCsv(""); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load, profileCsv]);

  const importBindingRows = useCallback(async () => {
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/import-bindings", { csv: bindingCsv });
      setBindingCsv(""); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load, bindingCsv]);

  const importExcel = useCallback(async (
    kind: "machines" | "profiles" | "bindings", file?: File) => {
    if (!file) return;
    setBusy(true); setError(null);
    try {
      const command = kind === "profiles"
        ? "industrial/import-file-profiles"
        : `industrial/import-${kind}`;
      await ctx.hubCommand(command, { xlsx: await workbookBase64(file) });
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load]);

  const previewBindings = useCallback(async () => {
    const scheduleError = validateSchedule();
    if (scheduleError) { setError(scheduleError); return; }
    setBusy(true); setError(null);
    try { await serverPreview(bindingPayload(), true); }
    catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [bindingPayload, serverPreview]);

  const previewImport = useCallback(async () => {
    setBusy(true); setError(null);
    try {
      const requestId = newRequestId();
      await ctx.hubCommand("industrial/preview-import", { csv: bindingCsv, requestId });
      setImportPreviewReport(await ctx.hubQuery(`industrial/preview-result/${requestId}`));
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, bindingCsv]);

  const upgradeVersionAll = useCallback(async () => {
    if (!workflowId) { setError("请先选择工作流"); return; }
    setBusy(true); setError(null);
    try {
      // The visible table is one server page; the server resolves every
      // binding of this workflow from the registry, not from this page.
      await ctx.hubCommand("industrial/upgrade-binding-version",
        { workflowId, version: upgradeVersion });
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, load, upgradeVersion, workflowId]);

  const importCsv = useCallback(async () => {
    setBusy(true); setError(null);
    try {
      await ctx.hubCommand("industrial/import-machines", { csv });
      setCsv(""); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, csv, load]);

  const exportConfig = useCallback(async () => {
    setError(null);
    try {
      const raw = await ctx.hubQuery("industrial/export-config");
      const payload = (raw as any)?.data ?? raw;
      const text = JSON.stringify(payload, null, 2);
      setPackageText(text);
      setPackageMeta(payload);
      const blob = new Blob([text], { type: "application/json" });
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `gocordis-industrial-config-v${payload?.formatVersion ?? 1}.json`;
      anchor.click();
      window.URL.revokeObjectURL(url);
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
  }, [ctx]);

  const parseMap = (text: string): Record<string, string> => {
    const result: Record<string, string> = {};
    for (const pair of text.split(/[\n,;]/)) {
      const [from, to] = pair.split("=").map((part) => part?.trim());
      if (from && to) result[from] = to;
    }
    return result;
  };

  const loadPackageFile = useCallback(async (file?: File) => {
    if (!file) return;
    setError(null);
    try {
      const text = await file.text();
      setPackageText(text);
      setPackageMeta(JSON.parse(text));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, []);

  const importConfig = useCallback(async () => {
    setBusy(true); setError(null); setImportReport(null);
    try {
      const payload = JSON.parse(packageText);
      // Blank mapping inputs must not erase mappings carried by the package.
      const resources = parseMap(resourceMap);
      const credentials = parseMap(credentialMap);
      if (Object.keys(resources).length > 0)
        payload.resourceMap = { ...(payload.resourceMap ?? {}), ...resources };
      if (Object.keys(credentials).length > 0)
        payload.credentialMap = { ...(payload.credentialMap ?? {}), ...credentials };
      const requestId = newRequestId();
      await ctx.hubCommand("industrial/import-config", { ...payload, requestId });
      setImportReport(await ctx.hubQuery(`industrial/preview-result/${requestId}`));
      await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { setBusy(false); }
  }, [ctx, credentialMap, load, packageText, resourceMap]);

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Typography.Title level={4} style={{ margin: 0 }}>
        采集绑定
        <Button type="link" href="/industrial/wizard" style={{ marginLeft: 12, fontSize: 13 }}>
          快速创建采集任务
        </Button>
      </Typography.Title>
      {error && <Alert type="error" showIcon message={error} />}
      <Space wrap>
        <Button size="small" type={step === 0 ? "primary" : "default"}
          onClick={() => setStep(0)}>1 配置与关系</Button>
        <Button size="small" type={step === 1 ? "primary" : "default"}
          onClick={() => setStep(1)}>2 预览并创建</Button>
        <Button size="small" type={step === 2 ? "primary" : "default"}
          onClick={() => setStep(2)}>3 批量导入</Button>
        <Button size="small" type={step === 3 ? "primary" : "default"}
          onClick={() => setStep(3)}>4 已建立绑定</Button>
        <Button size="small" type={step === 4 ? "primary" : "default"}
          onClick={() => setStep(4)}>5 业务日期</Button>
      </Space>
      <div hidden={step !== 0}>
      <Typography.Title level={5} style={{ margin: 0 }}>1. 选择采集配置</Typography.Title>
      <Space wrap>
        <Select aria-label="选择工作流" placeholder="选择已发布工作流" value={workflowId || undefined}
          style={{ minWidth: 240 }} showSearch optionFilterProp="label"
          onChange={(id: string) => {
            setWorkflowId(id);
            const selected = workflows.find((row) => row.workflowId === id);
            if (selected) setVersion(Number(selected.version) || 1);
          }}
          options={workflows.map((row) => ({
            value: row.workflowId, label: `${row.name} (v${row.version})`,
          }))} />
        <Select aria-label="选择机台" mode="multiple" allowClear placeholder="选择机台"
          value={machineIds} style={{ minWidth: 260 }} optionFilterProp="label"
          onChange={(ids: string[]) => setMachineIds(ids)}
          options={machines.map((machine) => ({ value: machine.id, label: machine.name }))} />
        <Select aria-label="选择文件格式" mode="multiple" allowClear placeholder="选择文件格式"
          value={profileIds} style={{ minWidth: 260 }} optionFilterProp="label"
          onChange={(ids: string[]) => setProfileIds(ids)}
          options={profiles.map((profile) => ({ value: profile.id, label: profile.name }))} />
      </Space>
      <Typography.Text type="secondary" style={{ display: "block" }}>
        日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。
      </Typography.Text>
      <Typography.Text type="secondary" style={{ display: "block" }}>
        影响范围：工作流 {workflowId || "未选择"} 当前被 {Number(bindingSummary?.byWorkflow?.[workflowId ?? ""] ?? 0)} 条绑定引用；
        文件格式 {profileIds.length ? profileIds.join(", ") : "未选择"} 当前被 {profileIds.reduce(
          (sum, profile) => sum + Number(bindingSummary?.byFileProfile?.[profile] ?? 0), 0)} 条绑定使用。
      </Typography.Text>
      {(() => {
        const overrideProfiles = profileIds.map((id) =>
          profiles.find((profile) => profile.id === id)).filter((profile) => {
            if (!profile) return false;
            return (Array.isArray(profile.requiredFields) && profile.requiredFields.length > 0) ||
              (Array.isArray(profile.columns) && profile.columns.length > 0) ||
              (profile.mapping && Object.keys(profile.mapping).length > 0);
          });
        if (overrideProfiles.length === 0) return null;
        const names = overrideProfiles.map((profile) => profile!.name).join("、");
        return (
          <Alert type="info" showIcon data-testid="profile-override-notice"
            message={`绑定运行时「${names}」的映射/校验/目标表/登记表配置会覆盖工作流节点同名配置`}
            description="设计器里的同名节点配置仅用于调试运行；生产语义以 FileProfile 为准。如需更改请在文件配置中修改。" />
        );
      })()}
      <Typography.Title level={5} style={{ margin: 0 }}>2. 设备 × 格式关系（显式组合）</Typography.Title>
      <Typography.Text type="secondary" style={{ display: "block" }}>
        勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。
      </Typography.Text>
      <Space wrap>
        <Select aria-label="设备分组筛选" allowClear placeholder="全部设备分组" value={groupFilter || undefined}
          style={{ width: 200 }} showSearch optionFilterProp="label"
          onChange={(value: string | undefined) => setGroupFilter(value ?? "")}
          options={groups.map((group) => ({ value: group, label: group }))} />
        <Button size="small" disabled={!groupFilter} onClick={() => setGroupFilter("")}>清除分组</Button>
        <Button size="small" onClick={() => setRelations(new Set(allPairs))}>全选关系</Button>
        <Button size="small" onClick={() => setRelations(new Set())}>清空关系</Button>
      </Space>
      <div data-testid="binding-relation-matrix">
        <Table size="small" bordered rowKey="id" pagination={false}
          dataSource={visibleMachines}
          scroll={{ x: "max-content" }}
          onRow={(machine: any) => ({ "data-testid": `relation-row-${machine.id}` })}
          columns={[
            {
              title: "设备 / 格式", key: "machine", width: 260,
              render: (_: unknown, machine: any) => (
                <Space size={4}>
                  <Button size="small" type="text" aria-label={`${machine.name} 整行切换`}
                    onClick={() => toggleMachineRow(machine.id)}>整行</Button>
                  <span>{machine.name}</span>
                  <Typography.Text type="secondary">({machine.group || "未分组"})</Typography.Text>
                </Space>
              ),
            },
            ...profileIds.map((profile) => ({
              key: profile,
              align: "center",
              title: (
                <Space direction="vertical" size={2}>
                  <Checkbox
                    aria-label={`全选文件格式 ${profiles.find((item) => item.id === profile)?.name ?? profile}`}
                    checked={visibleMachines.length > 0 &&
                      visibleMachines.every((machine) => selectedRelations.has(pair(machine.id, profile)))}
                    indeterminate={visibleMachines.some((machine) =>
                      selectedRelations.has(pair(machine.id, profile))) &&
                      !visibleMachines.every((machine) => selectedRelations.has(pair(machine.id, profile)))}
                    onChange={() => toggleProfileColumn(profile)} />
                  <span>{profiles.find((item) => item.id === profile)?.name ?? profile}</span>
                </Space>
              ),
              render: (_: unknown, machine: any) => (
                <Checkbox
                  aria-label={`${machine.name} 使用 ${profiles.find((item) => item.id === profile)?.name ?? profile}`}
                  checked={selectedRelations.has(pair(machine.id, profile))}
                  onChange={() => toggleRelation(machine.id, profile)} />
              ),
            })),
          ]} />
      </div>
      <Typography.Title level={5} style={{ margin: 0 }}>3. 采集流程与参数</Typography.Title>
      <Collapse size="small" items={[{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: (
          <Space wrap>
            <Input aria-label="工作流 ID" placeholder="工作流 ID" value={workflowId ?? ""}
              onChange={(e: any) => setWorkflowId(e.target.value)} />
            <InputNumber aria-label="模板版本" min={1} value={version}
              onChange={(value: number | null) => setVersion(Number(value) || 1)} />
            <Input aria-label="机台 ID 列表" placeholder="机台 ID，逗号分隔"
              value={machineIds.join(",")}
              onChange={(e: any) => setMachineIds(e.target.value.split(",")
                .map((item: string) => item.trim()).filter(Boolean))} />
            <Input aria-label="文件配置 ID 列表" placeholder="文件配置 ID，逗号分隔"
              value={profileIds.join(",")}
              onChange={(e: any) => setProfileIds(e.target.value.split(",")
                .map((item: string) => item.trim()).filter(Boolean))} />
            <Input aria-label="目标资源 ID 列表" placeholder="目标资源 ID，逗号分隔"
              value={targetIds.join(",")}
              onChange={(e: any) => setTargetIds(e.target.value.split(",")
                .map((item: string) => item.trim()).filter(Boolean))} />
            <Select aria-label="绑定触发策略" style={{ width: 120 }} value={triggerKind}
              showSearch optionFilterProp="label"
              onChange={setTriggerKind}
              options={[{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]} />
            <Input aria-label="绑定 Cron" placeholder="cron（定时策略）" value={cron}
              onChange={(e: any) => setCron(e.target.value)} />
            <Input aria-label="绑定时区" placeholder="时区（可选，如 Asia/Shanghai）" value={timezone}
              onChange={(e: any) => setTimezone(e.target.value)} />
            <Input aria-label="来源资源模板" placeholder="来源资源模板，{machine} 占位符" value={sourcePattern}
              onChange={(e: any) => setSourcePattern(e.target.value)} />
            <Input aria-label="运行参数" placeholder="运行参数，如 lookbackDays=7;shift=day" value={runParameters}
              onChange={(e: any) => setRunParameters(e.target.value)} />
            <Input aria-label="例外规则" placeholder="例外规则：机台:文件配置，逗号或换行分隔" value={exclusions}
              onChange={(e: any) => setExclusions(e.target.value)} />
          </Space>
        ),
      }]} />
      </div>
      <div hidden={step !== 1}>
      <Typography.Title level={5} style={{ margin: 0 }}>2. 预览并创建</Typography.Title>
      <Space wrap>
        <Button size="small" onClick={() => {
          setMachineIds(machines.map((item) => item.id));
          setProfileIds(profiles.map((item) => item.id));
        }}>全选范围</Button>
        <Button size="small" onClick={() => {
          setExclusions([...excludedPairs].filter((item) => !allPairs.includes(item)).join(","));
          setMachineIds([]); setProfileIds([]);
        }}>清空范围</Button>
      </Space>
      {/* No client-side preview: conflicts, exclusions and published versions
          are decided by the server's preview command for this request. */}
      <Space wrap>
        <Button type="primary" loading={busy} onClick={() => void create()}>生成绑定</Button>
        <Button loading={busy} onClick={() => void previewBindings()}>预览绑定</Button>
      </Space>
      {bindingPreviewReport && (
        <Alert type="info" showIcon data-testid="binding-preview-report"
          message={`批量预览：${bindingPreviewReport.total} 组合，创建 ${bindingPreviewReport.create}`}
          description={`冲突 ${bindingPreviewReport.conflicts?.length ?? 0}；缺失 ${bindingPreviewReport.missing?.length ?? 0}；错误 ${bindingPreviewReport.errors?.length ?? 0}`} />
      )}
      {bindingPreviewReport?.items?.length > 0 && (
        <Table rowKey="bindingId" size="small" pagination={false}
          data-testid="binding-preview-items"
          dataSource={bindingPreviewReport.items} columns={previewColumns} />
      )}
      {importPreviewReport && (
        <Alert type={importPreviewReport.errors?.length ? "warning" : "success"} showIcon
          data-testid="import-preview-report"
          message={`导入预览：${importPreviewReport.valid ?? 0}/${importPreviewReport.total ?? 0} 行有效`}
          description={(importPreviewReport.errors ?? []).map((error: any, index: number) =>
            <div key={index} data-testid={`import-error-row-${error.row}`}>
              第 {error.row} 行：{error.message}
            </div>)} />
      )}
      </div>
      <div hidden={step !== 2}>
      <Typography.Title level={5} style={{ margin: 0 }}>3. 批量导入机台（CSV）</Typography.Title>
      <Input.TextArea aria-label="机台 CSV" rows={4} value={csv}
        placeholder="id,name,endpoint,credentialId,group" onChange={(e: any) => setCsv(e.target.value)} />
      <Button loading={busy} onClick={() => void importCsv()}>导入机台</Button>
      <Collapse size="small" items={[{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: (
          <Space direction="vertical" size={8} style={{ width: "100%" }}>
            <Input.TextArea aria-label="文件配置 CSV" rows={3} value={profileCsv}
              placeholder="id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required"
              onChange={(e: any) => setProfileCsv(e.target.value)} />
            <Button loading={busy} onClick={() => void importProfiles()}>导入文件配置</Button>
            <Input.TextArea aria-label="绑定 CSV" rows={3} value={bindingCsv}
              placeholder="id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron"
              onChange={(e: any) => setBindingCsv(e.target.value)} />
            <Button loading={busy} onClick={() => void previewImport()}>预览导入</Button>
            <Button loading={busy} onClick={() => void importBindingRows()}>导入采集绑定</Button>
            <Typography.Title level={5} style={{ margin: 0 }}>Excel 批量导入（.xlsx，选择即导入）</Typography.Title>
            <Space wrap>
              <Upload accept=".xlsx" showUploadList={false} aria-label="机台 Excel 文件"
                beforeUpload={(file: any) => { void importExcel("machines", file); return false; }}>
                <Button>机台 Excel</Button>
              </Upload>
              <Upload accept=".xlsx" showUploadList={false} aria-label="文件配置 Excel 文件"
                beforeUpload={(file: any) => { void importExcel("profiles", file); return false; }}>
                <Button>文件配置 Excel</Button>
              </Upload>
              <Upload accept=".xlsx" showUploadList={false} aria-label="绑定 Excel 文件"
                beforeUpload={(file: any) => { void importExcel("bindings", file); return false; }}>
                <Button>采集绑定 Excel</Button>
              </Upload>
            </Space>
            <Typography.Title level={5} style={{ margin: 0 }}>配置包（不含凭证）</Typography.Title>
            <Space wrap>
              <Button onClick={() => void exportConfig()}>导出配置</Button>
              <Button loading={busy} onClick={() => void importConfig()}>导入配置</Button>
              <Upload accept=".json,application/json" showUploadList={false} aria-label="上传配置文件"
                beforeUpload={(file: any) => { void loadPackageFile(file); return false; }}>
                <Button>上传配置文件</Button>
              </Upload>
            </Space>
            {importReport && (
              <Alert type="warning" showIcon data-testid="config-import-report"
                message={`配置导入：工作流 ${importReport.workflows ?? 0} · 机台 ${importReport.machines ?? 0} · 资源 ${importReport.resources ?? 0} · 绑定 ${importReport.bindings ?? 0}`}
                description={importReport.publishRequired
                  ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。"
                  : importReport.message} />
            )}
            {packageMeta?.dependencies && (
              <Alert type="info" showIcon data-testid="package-dependencies"
                message={`配置包 v${packageMeta.formatVersion ?? 1} · ${packageMeta.dependencies.length} 项依赖`}
                description={packageMeta.dependencies.map((item: any, index: number) =>
                  <div key={index}>{item.kind}: {item.id}{item.version ? ` @ ${item.version}` : ""}</div>)} />
            )}
            <Input aria-label="资源 ID 映射" placeholder="旧资源ID=新资源ID，逗号或换行分隔" value={resourceMap}
              onChange={(e: any) => setResourceMap(e.target.value)} />
            <Input aria-label="凭证别名映射" placeholder="旧凭证ID=新凭证ID" value={credentialMap}
              onChange={(e: any) => setCredentialMap(e.target.value)} />
            <Input.TextArea aria-label="配置包" rows={5} value={packageText}
              placeholder="导出后可跨环境导入；资源 ID 需自行映射" onChange={(e: any) => setPackageText(e.target.value)} />
          </Space>
        ),
      }]} />
      </div>
      <div hidden={step !== 3}>
      <Typography.Title level={5} style={{ margin: 0 }}>4. 已建立的采集配置</Typography.Title>
      <Space wrap>
        <InputNumber aria-label="升级到模板版本" min={1} value={upgradeVersion}
          onChange={(value: number | null) => setUpgradeVersion(Number(value) || 1)} />
        <Button loading={busy} onClick={() => void upgradeVersionAll()}>升级当前工作流绑定版本</Button>
      </Space>
      <Typography.Text type="secondary">
        全局诊断：最近 {status?.runs?.length ?? 0} 次运行，
        失败交付 {(status?.deliveries ?? []).filter((delivery: any) =>
          delivery.status === "Failed").length} 条（不按绑定归属拆分）
      </Typography.Text>
      <Input aria-label="绑定筛选" placeholder="按绑定名称/ID筛选" value={filter}
        onChange={(e: any) => setFilter(e.target.value)} />
      <Typography.Text type="secondary">
        共 {bindingTotal} 条绑定；当前显示第 {bindingPage + 1} 页（每页 20 条），筛选由服务端执行。
      </Typography.Text>
      <Table rowKey="id" dataSource={bindings}
        pagination={{
          current: bindingPage + 1,
          pageSize: 20,
          total: bindingTotal,
          showSizeChanger: false,
          onChange: (page: number) => void loadBindings(page - 1, filter),
        }}
        columns={[
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "格式版本", dataIndex: "fileProfileVersion",
            render: (value: number) => value > 0 ? `v${value}` : "跟随当前" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "触发", key: "trigger", render: (_: unknown, row: any) => {
            const trigger = row.trigger;
            if (!trigger) return "—";
            if (trigger.kind === "schedule") {
              const zone = (trigger.config as Record<string, string> | null)?.timezone;
              return `定时 ${trigger.cron ?? ""}`.trim() + (zone ? `（${zone}）` : "（主机时区）");
            }
            if (trigger.kind === "file") return "监听文件";
            return "手动";
          } },
          { title: "运行参数", key: "parameters", render: (_: unknown, row: any) =>
            <span data-testid={`binding-parameters-${row.id}`}>
              {Object.entries(row.parameters ?? {}).map(([key, value]) => `${key}=${value}`).join(";") || "—"}
            </span> },
          { title: "状态", dataIndex: "enabled", render: (value: boolean, row: any) =>
            <Space>
              <Button size="small" onClick={() => openBinding(row)}>编辑</Button>
              <Button size="small" onClick={() => void setEnabled(row, !row.enabled)}>
                {row.enabled ? "暂停" : "恢复"}
              </Button>
              <Button size="small" onClick={() => void runBinding(row, 7)}>补采 7 天</Button>
              <Button size="small" onClick={() => void runBinding(row, 1)}>运行</Button>
            </Space> },
          { title: "关联对象", key: "links", render: (_: unknown, row: any) => (
            <Space size={2}>
              <Button size="small" onClick={() => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(row.workflowId)}`;
              }}>流程</Button>
              <Button size="small" onClick={() => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(row.machineId)}`;
              }}>设备</Button>
              <Button size="small" onClick={() => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(row.fileProfileId)}`;
              }}>格式</Button>
              <Button size="small" onClick={() => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(row.workflowId)}`;
              }}>诊断</Button>
            </Space>
          ) },
          { title: "排障", key: "diagnostics", render: (_: unknown, row: any) => {
            const schedule = status?.scheduleSummary.find((item) => item.bindingId === row.id);
            if (schedule) {
              const failed = schedule.consecutiveFailures > 0;
              const stateLabel = schedule.retryInProgress
                ? failed ? "重试中" : "运行中"
                : failed ? `连续失败 ${schedule.consecutiveFailures} 次` : null;
              const detail = failed
                ? `失败起点 ${diagnosticTime(schedule.failureSinceDueAtUtc)} · 最近成功 ${diagnosticTime(schedule.lastSucceededAtUtc)}`
                : `最近成功 ${diagnosticTime(schedule.lastSucceededAtUtc)}`;
              return (
                <Space direction="vertical" size={0} style={{ maxWidth: 240 }}>
                  {stateLabel && <Tag color={schedule.retryInProgress ? "blue" : "red"}>{stateLabel}</Tag>}
                  <Typography.Text type="secondary" style={{ fontSize: 11 }}>{detail}</Typography.Text>
                  {schedule.lastError && (
                    <Typography.Text type="danger" title={schedule.lastError} style={{
                      display: "block", maxWidth: 220, overflow: "hidden",
                      textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 11,
                    }}>{schedule.lastError}</Typography.Text>
                  )}
                </Space>
              );
            }
            const runs = (status?.runs ?? []).filter((run: any) =>
              run.workflowId === row.workflowId);
            return <Typography.Text style={{ fontSize: 11 }}>
              {runs.length ? `最近运行 ${runs[0].status}` : "暂无运行"}
            </Typography.Text>;
          } },
        ]} />
      </div>
      <Modal open={pendingCreate !== null} data-testid="binding-create-confirm"
        title="确认创建采集绑定" okText="确认创建" cancelText="取消"
        onCancel={() => setPendingCreate(null)} onOk={() => void confirmCreate()}
        width={880} confirmLoading={busy}>
        {pendingCreate && <Space direction="vertical" style={{ width: "100%" }}>
          <Alert type="info" showIcon
            message={`即将创建 ${pendingCreate.report?.create ?? 0} 条绑定，共 ${pendingCreate.report?.total ?? 0} 个组合`}
            description={`冲突 ${pendingCreate.report?.conflicts?.length ?? 0}；缺失 ${pendingCreate.report?.missing?.length ?? 0}；错误 ${pendingCreate.report?.errors?.length ?? 0}`} />
          <Table rowKey="bindingId" size="small" pagination={false}
            data-testid="binding-create-items"
            dataSource={pendingCreate.report?.items ?? []} columns={previewColumns} />
        </Space>}
      </Modal>
      <Modal open={editingBinding !== null} title="编辑采集绑定"
        okText="保存绑定" cancelText="取消" onCancel={() => setEditingBinding(null)}
        onOk={() => void saveBinding()} width={720} confirmLoading={busy}>
        {editingBinding && <Space direction="vertical" style={{ width: "100%" }}>
          <Field label="绑定名称" required>
            <Input aria-label="绑定名称" value={editingBinding.name ?? ""}
              onChange={(e: any) => setEditingBinding({ ...editingBinding, name: e.target.value })} />
          </Field>
          <Space>
            <Field label="工作流">
              <Select aria-label="编辑工作流" value={editingBinding.workflowId || undefined}
                showSearch optionFilterProp="label"
                onChange={(id: string) => setEditingBinding({ ...editingBinding, workflowId: id })}
                options={workflows.map((row) => ({ value: row.workflowId, label: `${row.name} (v${row.version})` }))} />
            </Field>
            <Field label="工作流版本">
              <InputNumber aria-label="编辑工作流版本" min={1}
                value={Number(editingBinding.workflowVersion) || 1}
                onChange={(value: number | null) => setEditingBinding({ ...editingBinding,
                  workflowVersion: Number(value) || 1 })} />
            </Field>
          </Space>
          <Field label="机台">
            <Select aria-label="编辑机台" value={editingBinding.machineId || undefined}
              showSearch optionFilterProp="label"
              options={machines.map((machine) => ({ value: machine.id, label: machine.name }))}
              onChange={(id: string) => setEditingBinding({ ...editingBinding, machineId: id })} />
          </Field>
          <Space>
            <Field label="文件配置">
              <Select aria-label="编辑文件格式" value={editingBinding.fileProfileId || undefined}
                showSearch optionFilterProp="label"
                options={profiles.map((profile) => ({ value: profile.id, label: profile.name }))}
                onChange={(id: string) => setEditingBinding({ ...editingBinding, fileProfileId: id })} />
            </Field>
            <Field label="格式版本锁定" hint="0 表示跟随当前版本">
              <InputNumber aria-label="文件格式版本锁定" min={0}
                value={Number(editingBinding.fileProfileVersion) || 0}
                onChange={(value: number | null) => setEditingBinding({ ...editingBinding,
                  fileProfileVersion: Number(value) || 0 })} />
            </Field>
          </Space>
          <Field label="来源资源">
            <Select aria-label="编辑来源资源" value={editingBinding.sourceResourceId || undefined}
              showSearch optionFilterProp="label"
              options={resourceOptions.map((resource: any) => ({ value: resource.id, label: resource.name }))}
              onChange={(id: string) => setEditingBinding({ ...editingBinding, sourceResourceId: id })} />
          </Field>
          <Field label="目标资源" hint="同一批记录可以交付到多个目标">
            <Select aria-label="编辑目标资源" mode="multiple" optionFilterProp="label"
              value={editingBinding.targetResourceIds ?? []}
              options={resourceOptions.map((resource: any) => ({ value: resource.id, label: resource.name }))}
              onChange={(ids: string[]) => setEditingBinding({ ...editingBinding, targetResourceIds: ids })} />
          </Field>
          <Space>
            <Field label="触发策略" hint="调度器处理手动与定时；事件/文件触发已并入绑定的业务日期与迟到探测">

              <Select aria-label="编辑触发策略" value={editingBinding.trigger?.kind ?? "manual"}
                showSearch optionFilterProp="label"
                onChange={(kind: string) => setEditingBinding({ ...editingBinding,
                  trigger: { ...editingBinding.trigger, kind } })}
                options={[
                  { value: "manual", label: "手动" }, { value: "schedule", label: "定时" },
                ]} />
            </Field>
            <Field label="Cron">
              <Input aria-label="编辑 Cron" value={editingBinding.trigger?.cron ?? ""}
                placeholder="定时策略的 cron" onChange={(e: any) => setEditingBinding({ ...editingBinding,
                  trigger: { ...editingBinding.trigger, cron: e.target.value || null } })} />
            </Field>
          </Space>
          <Field label="运行参数" hint="key=value，多个用分号分隔">
            <Input aria-label="编辑运行参数" value={bindingParamsText}
              placeholder="key=value;key2=value2" onChange={(e: any) => setBindingParamsText(e.target.value)} />
          </Field>
        </Space>}
      </Modal>
      <div hidden={step !== 4}>
        <Typography.Title level={5} style={{ margin: 0 }}>5. 业务日期（维护与重开）</Typography.Title>
        <Typography.Text type="secondary" style={{ display: "block" }}>
          机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。
        </Typography.Text>
        <Space wrap>
          <Field label="绑定">
            <Select aria-label="维护绑定" allowClear placeholder="搜索绑定（服务端按名称/ID）"
              value={maintenanceBinding} style={{ minWidth: 220 }} showSearch filterOption={false}
              onSearch={(value: string) => void searchBindings(value)}
              onChange={(id: string | undefined) => setMaintenanceBinding(id ?? undefined)}
              options={Array.from(new Map(
                [...bindings, ...bindingSearchOptions].map((row) => [row.id, row])).values())
                .map((row) => ({ value: row.id, label: `${row.name} (${row.id})` }))} />
          </Field>
          <Field label="业务日期">
            <Input aria-label="维护日期" placeholder="yyyy-MM-dd" value={maintenanceDate}
              onChange={(e: any) => setMaintenanceDate(e.target.value)} />
          </Field>
          <Field label="原因">
            <Input aria-label="维护原因" value={maintenanceReason}
              onChange={(e: any) => setMaintenanceReason(e.target.value)} />
          </Field>
          <Space align="end">
            <Button size="small" loading={busy}
              onClick={() => void changeDateState("industrial/mark-date-maintenance")}>标记维护日</Button>
            <Button size="small" loading={busy}
              onClick={() => void changeDateState("industrial/reopen-date")}>重开日期</Button>
          </Space>
        </Space>
        <Typography.Title level={5} style={{ margin: "16px 0 0" }}>自动更正审计</Typography.Title>
        <Typography.Text type="secondary" style={{ display: "block" }}>
          定时运行发现已成功日期的同路径文件内容变化后，会重开该日期并记录处理状态。
        </Typography.Text>
        <Table
          rowKey="id"
          size="small"
          pagination={false}
          dataSource={dateCorrections}
          locale={{ emptyText: maintenanceBinding ? "暂无更正记录" : "先选择绑定" }}
          columns={[
            { title: "业务日期", dataIndex: "businessDate", width: 110 },
            { title: "文件路径", dataIndex: "relativePath", ellipsis: true },
            { title: "状态", dataIndex: "status", width: 120,
              render: (value: string) => <Tag color={value === "Reprocessed" ? "green" :
                value === "RetryRequired" ? "red" : "blue"}>{value}</Tag> },
            { title: "发现时间", dataIndex: "detectedAtUtc", width: 180,
              render: (value: string) => diagnosticTime(value) },
            { title: "运行", dataIndex: "runId", width: 150,
              render: (value: string | null) => value || "等待重处理" },
          ]}
        />
      </div>
    </Space>
  );
}
