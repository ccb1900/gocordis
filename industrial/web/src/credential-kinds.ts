export const KIND_LABELS: Record<string, string> = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号",
};

export const kindLabel = (kind: string) => KIND_LABELS[kind] ?? kind;
