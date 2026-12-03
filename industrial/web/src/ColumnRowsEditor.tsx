// Structured typed-column editor. Target is the database column, Source the
// file field; aliases cover header generations and occurrence selects
// duplicate headers. The JSON shape is the same FileColumnDefinition the
// runtime consumes.

import { Button, Input, InputNumber, Select, Space, Typography } from "./facade-antd";

export interface ColumnRow {
  target: string;
  source: string;
  type: string;
  required: boolean;
  optional: boolean;
  aliases: string;
  occurrence: number;
}

const types = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];

export function ColumnRowsEditor({ value, onChange }: {
  value: ColumnRow[]; onChange: (next: ColumnRow[]) => void;
}) {
  const update = (index: number, patch: Partial<ColumnRow>) =>
    onChange(value.map((row, position) => position === index ? { ...row, ...patch } : row));
  return (
    <div data-testid="profile-columns" className="industrial-kv-editor">
      {value.map((row, index) => (
        <Space key={index} wrap size={4}>
          <Input aria-label={`目标字段 ${index + 1}`} placeholder="目标列" value={row.target}
            onChange={(event: any) => update(index, { target: event.target.value })} />
          <Input aria-label={`来源字段 ${index + 1}`} placeholder="文件字段" value={row.source}
            onChange={(event: any) => update(index, { source: event.target.value })} />
          <Select aria-label={`字段类型 ${index + 1}`} value={row.type} options={types.map((type) => ({ value: type, label: type }))}
            onChange={(type: string) => update(index, { type })} />
          <Select aria-label={`字段必填 ${index + 1}`} value={row.required ? "true" : "false"}
            options={[{ value: "true", label: "必填" }, { value: "false", label: "可选" }]}
            onChange={(required: string) => update(index, { required: required === "true" })} />
          <Select aria-label={`字段豁免 ${index + 1}`} value={row.optional ? "true" : "false"}
            options={[{ value: "true", label: "缺列豁免" }, { value: "false", label: "缺列告警" }]}
            onChange={(optional: string) => update(index, { optional: optional === "true" })} />
          <Input aria-label={`字段别名 ${index + 1}`} placeholder="别名，逗号分隔" value={row.aliases}
            onChange={(event: any) => update(index, { aliases: event.target.value })} />
          <InputNumber aria-label={`重名列序号 ${index + 1}`} min={0} value={row.occurrence}
            onChange={(occurrence: number | null) => update(index, { occurrence: Number(occurrence) || 0 })} />
          <Button size="small" type="text" danger aria-label={`删除字段 ${index + 1}`}
            onClick={() => onChange(value.filter((_, position) => position !== index))}>删</Button>
        </Space>
      ))}
      <Button size="small" type="dashed" block onClick={() => onChange([...value, {
        target: "", source: "", type: "text", required: false, optional: false,
        aliases: "", occurrence: 0,
      }])}>
        添加字段定义
      </Button>
      {value.some((row) => (!row.target.trim() || !row.source.trim())) && (
        <Typography.Text type="danger" className="industrial-editor-error">
          每个字段都需要目标列和来源字段
        </Typography.Text>
      )}
    </div>
  );
}
