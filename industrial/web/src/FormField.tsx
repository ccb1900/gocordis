import { Typography } from "./facade-antd";

export function Field({ label, hint, required, full, children }: {
  label: string; hint?: string; required?: boolean; full?: boolean; children: any;
}) {
  return (
    <div style={full ? { gridColumn: "1 / -1" } : undefined}>
      <div style={{ marginBottom: 4 }}>
        <Typography.Text strong>{label}</Typography.Text>
        {required && <Typography.Text type="danger"> *</Typography.Text>}
      </div>
      {children}
      {hint && (
        <Typography.Text type="secondary" style={{ display: "block", fontSize: 12, marginTop: 2 }}>
          {hint}
        </Typography.Text>
      )}
    </div>
  );
}
