// Editable rule table shared by FileProfile metadata and content-metadata
// fields. The wire shape stays unchanged; only the editor becomes structured.

import { Button, Input, Select, Space, Typography } from "./facade-antd";

export interface RuleRow {
  from?: string;
  pattern: string;
  key: string;
  required: boolean;
}

export function RuleRowsEditor({ value, onChange, includeFrom = false, testId, label }: {
  value: RuleRow[];
  onChange: (next: RuleRow[]) => void;
  includeFrom?: boolean;
  testId?: string;
  label: string;
}) {
  const update = (index: number, patch: Partial<RuleRow>) =>
    onChange(value.map((row, position) => position === index ? { ...row, ...patch } : row));

  return (
    <div data-testid={testId} className="industrial-kv-editor">
      {value.map((row, index) => (
        <Space key={index} wrap size={4}>
          {includeFrom && (
            <Input aria-label={`${label} 来源 ${index + 1}`} placeholder="来源"
              value={row.from ?? ""}
              onChange={(event: any) => update(index, { from: event.target.value })} />
          )}
          <Input aria-label={`${label} 正则 ${index + 1}`} placeholder="正则，命名组用 value"
            value={row.pattern}
            onChange={(event: any) => update(index, { pattern: event.target.value })} />
          <Input aria-label={`${label} 字段 ${index + 1}`} placeholder="字段名"
            value={row.key}
            onChange={(event: any) => update(index, { key: event.target.value })} />
          <Select aria-label={`${label} 必填 ${index + 1}`}
            value={row.required ? "true" : "false"}
            options={[{ value: "true", label: "必填" }, { value: "false", label: "可选" }]}
            onChange={(required: string) => update(index, { required: required === "true" })} />
          <Button size="small" type="text" danger aria-label={`删除${label} ${index + 1}`}
            onClick={() => onChange(value.filter((_, position) => position !== index))}>删</Button>
        </Space>
      ))}
      <Button size="small" type="dashed" block onClick={() =>
        onChange([...value, { from: "", pattern: "", key: "", required: true }])}>
        添加{label}
      </Button>
      {value.some((row) => row.pattern.trim() && !row.key.trim()) && (
        <Typography.Text type="danger" className="industrial-editor-error">
          每条规则都需要字段名
        </Typography.Text>
      )}
    </div>
  );
}
