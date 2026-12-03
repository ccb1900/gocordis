// Per-file processing detail: what happened to each discovered file and each
// target delivery, with a user-actionable diagnosis instead of raw exceptions.

import { Alert, Button, Empty, Space, Table, Tag, Typography } from "./facade-antd";
import { useCallback, useEffect, useState } from "react";
import { parseFileDetails } from "./dto";
import { PageControls, pagedQuery } from "./PageControls";
import type { FileCheckRow, FileDeliveryDetail, FileDetailRow } from "./types";

const checkRank: Record<string, number> = {
  Mismatch: 5, Error: 4, Warning: 3, Skipped: 2, OK: 1,
};

const checkColor: Record<string, string> = {
  OK: "green", Warning: "orange", Mismatch: "red", Error: "volcano", Skipped: "default",
};

function worstCheck(row: FileDetailRow): FileCheckRow | null {
  return row.checks.reduce<FileCheckRow | null>((worst, check) =>
    worst === null || (checkRank[check.status] ?? 0) > (checkRank[worst.status] ?? 0)
      ? check : worst, null);
}

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  navigate?: (route: string) => void;
}

export function FileDetails({ block, ctx }: { block?: { query?: string }; ctx: Context }) {
  const [rows, setRows] = useState<FileDetailRow[]>([]);
  const [page, setPage] = useState(0);
  const [chain, setChain] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return { runId: params.get("runId") ?? "", fileId: params.get("fileId") ?? "" };
  });
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      // Deep links filter on the server: the hub passes runId/fileId as query
      // parameters and the ledger resolves exact rows. The browser never loads
      // the whole projection to locate one file.
      const linked = Boolean(chain.runId || chain.fileId);
      const raw = linked
        ? await ctx.hubQuery("industrial/file-details-query", {
            runId: chain.runId,
            fileId: chain.fileId,
          })
        : await ctx.hubQuery(pagedQuery(block?.query ?? "industrial/file-details", page));
      setRows(parseFileDetails(raw));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    }
  }, [block?.query, chain.fileId, chain.runId, ctx, page]);

  useEffect(() => { void load(); }, [load]);

  // The server already applied runId/fileId; rows are the visible set.
  const visible = rows;
  const filtered = Boolean(chain.runId || chain.fileId);

  const expanded = (row: FileDetailRow) => (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Typography.Text strong>一致性校验（文件是唯一真源，不改变采集状态）</Typography.Text>
      {row.checks.length === 0 ? (
        <Typography.Text type="secondary">该文件尚未产生校验证据。</Typography.Text>
      ) : (
        <Table
          rowKey="id"
          dataSource={row.checks}
          pagination={false}
          size="small"
          columns={[
            { title: "目标", dataIndex: "targetId" },
            {
              title: "判定", dataIndex: "status",
              render: (value: string) => (
                <Tag color={checkColor[value] ?? "default"}>{value}</Tag>
              ),
            },
            {
              title: "行（文件/台账/库）", key: "rows",
              render: (_: unknown, check: FileCheckRow) =>
                `${check.fileRows} / ${check.parsedRows || "—"} / ${check.databaseRows}`,
            },
            {
              title: "列（文件/入库）", key: "columns",
              render: (_: unknown, check: FileCheckRow) =>
                `${check.fileColumns} / ${check.storedColumns}`,
            },
            { title: "残缺行", dataIndex: "raggedRows" },
            {
              title: "说明", dataIndex: "note",
              render: (value: string) => value || "—",
            },
          ]}
        />
      )}
      <Typography.Text strong>目标交付</Typography.Text>
      <Table
        rowKey="id"
        dataSource={row.deliveries}
        pagination={false}
        size="small"
        columns={[
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (v: string) => <Tag>{v}</Tag> },
          { title: "记录", dataIndex: "records" },
          { title: "接受/拒绝/警告", key: "counts",
            render: (_: unknown, d: FileDeliveryDetail) =>
              `${d.accepted} / ${d.rejected} / ${d.warnings}` },
          {
            title: "原因与下一步", key: "diagnosis",
            render: (_: unknown, d: FileDeliveryDetail) => d.diagnosis ? (
              <Space direction="vertical" size={0}>
                <Typography.Text>{d.diagnosis.message}</Typography.Text>
                <Typography.Text type="secondary">{d.diagnosis.action}</Typography.Text>
                {d.error && <Typography.Text type="secondary">{d.error}</Typography.Text>}
              </Space>
            ) : (d.error ?? "—"),
          },
        ]}
      />
    </Space>
  );

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      <Typography.Title level={4} style={{ margin: 0 }}>文件处理详情</Typography.Title>
      {!filtered && <PageControls page={page} hasNext={rows.length > 0} onPage={setPage} />}
      {error && <Alert type="error" showIcon message={error} />}
      {filtered && (
        <Space>
          <Typography.Text type="secondary">来自执行记录：仅显示指定文件</Typography.Text>
          <Button size="small" onClick={() => { setChain({ runId: "", fileId: "" }); setPage(0); }}>
            显示全部文件
          </Button>
        </Space>
      )}
      <Table rowKey="id" dataSource={visible} pagination={false}
        locale={{ emptyText: (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="还没有文件处理记录">
            <Button type="primary" size="small"
              onClick={() => ctx.navigate?.("/industrial/workflows")}>打开采集工作流</Button>
          </Empty>
        ) }}
        expandable={{ expandedRowRender: expanded }}
        columns={[
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件", dataIndex: "path" },
          { title: "源日期", dataIndex: "sourceDate" },
          { title: "状态", dataIndex: "status" },
          { title: "大小", dataIndex: "length", render: (v: number) => `${v} B` },
          {
            title: "一致性", key: "checks",
            render: (_: unknown, row: FileDetailRow) => {
              const check = worstCheck(row);
              return check
                ? <Tag color={checkColor[check.status] ?? "default"}>{check.status}</Tag>
                : "—";
            },
          },
          { title: "目标数", key: "targets",
            render: (_: unknown, row: FileDetailRow) => row.deliveries.length },
        ]}
      />
    </Space>
  );
}
