// Execution history from the ledger, not from in-memory _lastExecution. Runs,
// files and per-target deliveries answer the questions users actually ask.

import { Alert, Button, Empty, Space, Table, Tag, Typography } from "./facade-antd";
import { useCallback, useEffect, useState } from "react";
import { parseExecutionCenter } from "./dto";
import { PageControls, pagedQuery } from "./PageControls";
import type { DeliveryRow, ExecutionRunRow } from "./types";

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  hubCommand: (name: string, body: unknown) => Promise<void>;
  navigate?: (route: string) => void;
}

const STATUS_LABELS: Record<string, string> = {
  Succeeded: "成功", Failed: "失败", Running: "运行中", Pending: "等待",
  Interrupted: "已中断", NoData: "无数据", Maintenance: "维护",
  Completed: "完成", Claimed: "已认领", Superseded: "已作废",
};
const statusLabel = (status: string) => STATUS_LABELS[status] ?? status;
const statusColor = (status: string) => status === "Succeeded" || status === "Completed"
  ? "success"
  : status === "Failed" || status === "PartialFailure" ? "error"
    : status === "Running" || status === "Interrupted" ? "processing" : "default";

export function ExecutionCenter({ block, ctx }: { block?: { query?: string }; ctx: Context }) {
  const [runs, setRuns] = useState<ExecutionRunRow[]>([]);
  const [deliveries, setDeliveries] = useState<DeliveryRow[]>([]);
  const [workflowFilter, setWorkflowFilter] = useState(() =>
    new URLSearchParams(window.location.search).get("workflowId") ?? "");
  const [page, setPage] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const query = pagedQuery(block?.query ?? "industrial/execution-center", page);
      const view = parseExecutionCenter(await ctx.hubQuery(query));
      setRuns(view.runs);
      setDeliveries(view.deliveries);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [block?.query, ctx, page]);

  useEffect(() => { void load(); }, [load]);

  const retry = useCallback(async (row: DeliveryRow) => {
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await ctx.hubCommand("industrial/retry-failed", {
        deliveryId: row.id, targetId: row.targetId,
      });
      setNotice(`已提交目标 ${row.targetId} 的重试`);
      await load();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setBusy(false);
    }
  }, [ctx, load]);

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Typography.Title level={4} style={{ margin: 0 }}>执行记录</Typography.Title>
      <PageControls page={page} hasNext={runs.length > 0 || deliveries.length > 0}
        onPage={setPage} />
      {error && <Alert type="error" showIcon message={error} />}
      {notice && <Alert type="success" showIcon message={notice} />}
      {workflowFilter && (
        <Space>
          <Typography.Text type="secondary">来自采集配置：仅显示工作流 {workflowFilter} 的运行</Typography.Text>
          <Button size="small" onClick={() => setWorkflowFilter("")}>显示全部运行</Button>
        </Space>
      )}
      <Table
        rowKey="id"
        dataSource={workflowFilter
          ? runs.filter((run) => run.workflowId === workflowFilter)
          : runs}
        pagination={false}
        locale={{ emptyText: (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="还没有运行记录">
            <Button type="primary" size="small"
              onClick={() => ctx.navigate?.("/industrial/workflows")}>打开采集工作流</Button>
          </Empty>
        ) }}
        title={() => "采集运行"}
        columns={[
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", width: 96, render: (v: string) => <Tag color={statusColor(v)}>{statusLabel(v)}</Tag> },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (v: string | null) => v ?? "—" },
          { title: "错误", dataIndex: "error", render: (v: string | null) => v ?? "—" },
        ]}
      />
      <Table
        rowKey="id"
        dataSource={deliveries}
        pagination={false}
        locale={{ emptyText: (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="还没有交付记录">
            <Button type="primary" size="small"
              onClick={() => ctx.navigate?.("/industrial/bindings")}>打开采集绑定</Button>
          </Empty>
        ) }}
        title={() => "交付目标"}
        columns={[
          {
            title: "运行 ID", dataIndex: "runId", width: 120,
            render: (v: string) => (
              <Typography.Text code copyable={false} style={{ fontSize: 12 }}>
                {(v ?? "").startsWith("run-") ? v.slice(4, 12) : v}
              </Typography.Text>
            ),
          },
          {
            title: "文件 ID", dataIndex: "collectionFileId", width: 110,
            render: (v: string) => (
              <Typography.Text code style={{ fontSize: 12 }}>
                {(v ?? "").startsWith("file-") ? v.slice(5, 13) : v}
              </Typography.Text>
            ),
          },
          { title: "目标", dataIndex: "targetId", ellipsis: true },
          {
            title: "状态", dataIndex: "status", width: 96,
            render: (v: string) => <Tag color={statusColor(v)}>{statusLabel(v)}</Tag>,
          },
          { title: "记录数", dataIndex: "records", width: 80 },
          { title: "尝试", dataIndex: "attempts", width: 60 },
          {
            title: "原因与下一步",
            key: "diagnosis",
            width: 360,
            render: (_: unknown, row: DeliveryRow) => row.diagnosis ? (
              <Space direction="vertical" size={0}>
                <Typography.Text>{row.diagnosis.message}</Typography.Text>
                <Typography.Text type="secondary">{row.diagnosis.action}</Typography.Text>
              </Space>
            ) : (row.error ?? "—"),
          },
          {
            title: "操作",
            key: "actions",
            render: (_: unknown, row: DeliveryRow) => (
              <Space size={4}>
                <Button size="small" disabled={!row.runId || !row.collectionFileId}
                  onClick={() => {
                    const params = new URLSearchParams({
                      runId: row.runId, fileId: row.collectionFileId,
                    });
                    window.location.href = `/industrial/files?${params.toString()}`;
                  }}>
                  查看文件
                </Button>
                <Button
                  size="small"
                  disabled={busy || (row.status !== "Failed" && row.status !== "Interrupted")}
                  onClick={() => void retry(row)}
                >
                  重试此目标
                </Button>
              </Space>
            ),
          },
        ]}
      />
    </Space>
  );
}
