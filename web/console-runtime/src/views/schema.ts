// Declarative view schema: a page/panel is an ordered list of view blocks.
// Plugins contribute data (TOML/JSON declarations); the generic renderers
// interpret them. A new kind is a new renderer registration — plugins never
// ship frontend code.

export interface ViewBlock {
  kind: string;
  title?: string;
  query?: string;
  params?: Record<string, string>;
  columns?: Array<{ key: string; title: string; format?: string; href?: string }>;
  rowActions?: Array<{ label: string; command: string; args?: Record<string, string> }>;
  items?: Array<{
    label: string;
    query?: string;
    op?: "count" | "sum";
    field?: string;
    warn?: boolean;
    filter?: Filter;
  }>;
  dateKey?: string;
  series?: Array<{ key: string; label: string }>;
  fields?: Array<{ key: string; label: string }>;
  filters?: Array<{
    key: string;
    label: string;
    /** Initial value; "$today" / "$yesterday" resolve at render time. */
    default?: string;
    optionsQuery?: string;
    optionKey?: string;
    optionLabel?: string;
    type?: "date";
    required?: boolean;
  }>;
  titleKey?: string;
  pageSize?: number;
  empty?: { text: string; label?: string; route?: string };
  selectFocus?: boolean;
  expand?: string;
  /** Render nothing (not even an empty state) while the query returns no
   * rows — auxiliary detail tables stay quiet instead of showing large
   * empty boxes for sources that simply have no such records. */
  hideWhenEmpty?: boolean;
  /** Client-side row filter after fetch. A clause is exact membership
   * ({key, in}) or a numeric comparison ({key, gt}); {anyOf} unions its
   * clauses. Lets one query serve several presentations (e.g. "needs
   * attention" = failed/pending rows OR rows with failed files) without a
   * new backend query per slice. */
  filter?: Filter;
  /** master-detail: nested views rendered beside the list, with the
   * selected row exposed as $focus (sourceId = row[focusKey]). */
  detailViews?: ViewBlock[];
  focusKey?: string;
  /** Interest domain for invalidation: "collection" (default), "composition",
   * "source:<id>", or "all". The block re-queries only when this moves. */
  domain?: string;
  /** form: declarative input row → hub command (uses the shared `fields`
   * shape as its inputs). Values post as a flat object {fieldKey: stringValue}. */
  command?: string;
  submitLabel?: string;
  /** json: power edit — fetch `query`, render the JSON in an editable text
   * area, submit the parsed object as {jsonKey: parsed} to `command`. */
  jsonKey?: string;
}

export interface PageAction {
  label: string;
  command: string;
  datePicker?: boolean;
}

export interface Focus {
  sourceId: string;
  date: string;
}

// $focus.sourceId / $focus.date resolve from the shell's selection state.
// Unresolved references omit the key so dependent views stay dormant until
// a row is selected.
// resolveParams 把 $focus 引用解析为查询参数。任一 $focus 引用无法解析
//（未选行，或选了源但没选日期）时返回 null——依赖方保持休眠，绝不带
// 半截参数发查询（空 date 会被后端判 invalid_request）。
export function resolveParams(
  params: Record<string, string> | undefined,
  focus: Focus | null
): Record<string, string> | null {
  const out: Record<string, string> = {};
  let needsFocus = false;
  for (const [k, v] of Object.entries(params ?? {})) {
    if (v === "$focus.sourceId") {
      needsFocus = true;
      if (!focus || !focus.sourceId) return null;
      out[k] = focus.sourceId;
    } else if (v === "$focus.date") {
      needsFocus = true;
      if (!focus || !focus.date) return null;
      out[k] = focus.date;
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function needsFocus(params: Record<string, string> | undefined): boolean {
  return Object.values(params ?? {}).some((v) => v.startsWith("$focus."));
}

// "{a}/{b}" column templates interpolate row fields.
export function formatRow(format: string, row: Record<string, unknown>): string {
  return format.replace(/\{(\w+)\}/g, (_, key: string) =>
    row[key] === undefined || row[key] === null ? "—" : String(row[key])
  );
}

// Row-filter clauses, declarative and composable: {key, in} membership,
// {key, gt} numeric threshold, {anyOf} union.
export type Filter =
  | { key: string; in: string[] }
  | { key: string; gt: number }
  | { anyOf: Filter[] };

export function matchFilter(f: Filter, row: Record<string, unknown>): boolean {
  if ("anyOf" in f) return f.anyOf.some((clause) => matchFilter(clause, row));
  if ("in" in f) return f.in.includes(String(row[f.key] ?? ""));
  return Number(row[f.key] ?? 0) > f.gt;
}
