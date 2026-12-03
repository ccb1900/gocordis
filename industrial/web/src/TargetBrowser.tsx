// Read-only browser for a database target: table list (including the file
// registry) and a bounded page of rows. The host owns the connection string;
// the browser never sees credentials.

import { Alert, Button, Empty, Select, Space, Table, Typography } from "./facade-antd";
import { useCallback, useEffect, useRef, useState } from "react";
import { parseResourceOptions } from "./dto";
import type { ResourceOption } from "./types";

interface Context {
  hubQuery: <T = unknown>(name: string, params?: Record<string, string>) => Promise<T>;
  hubCommand: (name: string, body: unknown) => Promise<void>;
  navigate?: (route: string) => void;
}

const databaseTypes = ["sqlite", "sqlserver", "postgresql", "mysql", "oracle"];

export function TargetBrowser({ ctx }: { ctx: Context }) {
  const [resources, setResources] = useState<ResourceOption[]>([]);
  const [resourceId, setResourceId] = useState("");
  const [tables, setTables] = useState<string[]>([]);
  const [table, setTable] = useState("");
  const [columns, setColumns] = useState<Array<{ key: string; title: string }>>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const parsed = parseResourceOptions(await ctx.hubQuery("industrial/resources"))
          .filter((resource) => databaseTypes.includes(resource.type));
        setResources(parsed);
        setResourceId((current) => current || parsed[0]?.id || "");
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : String(cause));
      }
    })();
  }, [ctx]);

  const browse = useCallback(async (nextResource: string, nextTable: string, nextOffset: number) => {
    if (!nextResource) return;
    setBusy(true); setError(null);
    try {
      const requestId = typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID() : `target-${Date.now()}`;
      await ctx.hubCommand("industrial/target-browse", {
        requestId, resourceId: nextResource, table: nextTable, offset: nextOffset,
      });
      const raw = await ctx.hubQuery(`industrial/preview-result/${requestId}`);
      const report = (raw as any)?.data ?? raw;
      setTables(Array.isArray(report.tables) ? report.tables : []);
      setColumns(Array.isArray(report.columns) ? report.columns : []);
      setRows(Array.isArray(report.rows) ? report.rows : []);
      setOffset(nextOffset);
      if (nextTable) setTable(nextTable);
      else if (report.tables?.length) {
        const first = report.tables.includes("records") ? "records" : report.tables[0];
        setTable(first);
        await browse(nextResource, first, 0);
      }
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause);
      // A superseded request (StrictMode double effect / resource switch)
      // must not leave a stale "Failed to fetch" banner over loaded data.
      if (!message.includes("Failed to fetch") && message !== "The operation was aborted.")
        setError(message);
    } finally {
      setBusy(false);
    }
  }, [ctx]);

  const browseRef = useRef(browse);
  browseRef.current = browse;
  useEffect(() => {
    // Run once per selected resource; depending on browse would re-run every
    // time the page context identity changes and clear the table in a loop.
    if (resourceId) void browseRef.current(resourceId, "", 0);
  }, [resourceId]);

  return (
    <Space direction="vertical" size={12} style={{ width: "100%" }}>
      {error && <Alert type="error" showIcon message={error} />}
      {resources.length === 0 ? (
        <Alert type="warning" showIcon message="还没有可浏览的数据库目标"
          description="先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。"
          action={<Button size="small" onClick={() => ctx.navigate?.("/industrial/resources")}>
            打开资源管理
          </Button>} />
      ) : (
        <>
          <Space wrap>
            <Typography.Text strong>目标资源</Typography.Text>
            <Select aria-label="目标资源" style={{ minWidth: 260 }} showSearch
              optionFilterProp="label" value={resourceId || undefined}
              onChange={(value: string) => setResourceId(value)}
              options={resources.map((resource) => ({
                value: resource.id, label: `${resource.name} (${resource.type})`,
              }))} />
            <Typography.Text strong>数据表</Typography.Text>
            <Select aria-label="数据表" style={{ minWidth: 260 }} showSearch
              optionFilterProp="label" value={table || undefined} placeholder="选择数据表"
              onChange={(value: string) => void browse(resourceId, value, 0)}
              options={tables.map((name) => ({ value: name, label: name }))} />
            <Button loading={busy} onClick={() => void browse(resourceId, table, offset)}>
              刷新
            </Button>
          </Space>
          <Space wrap>
            <Button size="small" disabled={offset === 0}
              onClick={() => void browse(resourceId, table, Math.max(0, offset - 200))}>
              上一页
            </Button>
            <Typography.Text type="secondary">
              第 {Math.floor(offset / 200) + 1} 页 · {rows.length} 行
            </Typography.Text>
            <Button size="small" disabled={rows.length < 200}
              onClick={() => void browse(resourceId, table, offset + 200)}>
              下一页
            </Button>
          </Space>
          <Table rowKey={(_: unknown, index?: number) => String(index)} size="small" loading={busy}
            dataSource={rows} pagination={false} scroll={{ x: "max-content" }}
            locale={{ emptyText: (
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={table ? "该表还没有数据" : "请选择数据表"} />
            ) }}
            columns={columns.map((column) => ({
              title: column.title, dataIndex: column.key, key: column.key,
              render: (value: unknown) => value === null || value === undefined
                ? "—" : String(value),
            }))} />
        </>
      )}
    </Space>
  );
}
