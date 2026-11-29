// Shared bounded-page navigation. The console hub exposes named page variants
// instead of query-string parameters, so each list owns only its page index.

import { Button, Space, Typography } from "./facade-antd";

const MAX_PAGE = 20; // matches the host's registered `/page/N` variants

export function PageControls({ page, hasNext, onPage }: {
  page: number;
  hasNext: boolean;
  onPage: (page: number) => void;
}) {
  return (
    <Space size={8}>
      <Button size="small" disabled={page === 0} onClick={() => onPage(page - 1)}>上一页</Button>
      <Typography.Text type="secondary">第 {page + 1} 页</Typography.Text>
      <Button size="small" disabled={!hasNext || page >= MAX_PAGE}
        onClick={() => onPage(page + 1)}>下一页</Button>
    </Space>
  );
}

export const pagedQuery = (name: string, page: number) => `${name}/page/${page}`;
