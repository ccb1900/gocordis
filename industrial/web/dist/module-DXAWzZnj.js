let st = null;
function jv(e) {
  st = e;
}
function lr() {
  if (!st && typeof globalThis < "u" && (st = globalThis.__CORDIS_CONSOLE ?? null), !st)
    throw new Error("[industrial-designer] console facade is not available");
  return st;
}
const u = (...e) => lr().jsxRuntime.jsx(...e), C = (...e) => lr().jsxRuntime.jsxs(...e), Sr = (e) => lr().jsxRuntime.jsx(lr().jsxRuntime.Fragment, e), ml = (...e) => lr().React.createElement(...e), G = (...e) => lr().React.useCallback(...e), De = (...e) => lr().React.useEffect(...e), $r = (...e) => lr().React.useMemo(...e), Je = (...e) => lr().React.useRef(...e), _ = (...e) => lr().React.useState(...e), Pe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], lr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return ml(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, je = Pe("Alert"), E = Pe("Button"), mu = Pe("Checkbox"), yu = Pe("Collapse"), bu = Pe("Divider"), zv = Pe("Drawer"), Bv = Pe("Dropdown"), br = Pe("Empty"), yl = Object.assign(Pe("Form"), {
  Item: Pe("Form.Item"),
  useForm: (...e) => lr().antd.Form.useForm(...e)
}), V = Object.assign(Pe("Input"), {
  Number: Pe("InputNumber"),
  TextArea: Pe("Input.TextArea"),
  Password: Pe("Input.Password")
}), zr = Pe("InputNumber"), Uv = Object.assign(Pe("Layout"), {
  Header: Pe("Layout.Header"),
  Content: Pe("Layout.Content")
}), Tr = Pe("Modal"), he = Pe("Select"), K = Pe("Space"), Kp = Pe("Spin"), gt = Pe("Switch"), Ke = Pe("Table"), ar = Pe("Tag"), wu = Pe("Tooltip"), ot = Pe("Upload"), N = Object.assign(Pe("Typography"), {
  Title: Pe("Typography.Title"),
  Text: Pe("Typography.Text"),
  Paragraph: Pe("Typography.Paragraph")
}), Gv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = lr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Vp = 148, Hp = 46, _u = {
  trigger: "#52c41a",
  Trigger: "#52c41a",
  filesystem: "#1677ff",
  Filesystem: "#1677ff",
  source: "#1677ff",
  parsing: "#722ed1",
  Parsing: "#722ed1",
  transform: "#fa8c16",
  Transform: "#fa8c16",
  delivery: "#13a8a8",
  Delivery: "#13a8a8",
  sink: "#13a8a8"
}, Iu = (e) => _u[e] ?? _u[e.split(".")[0]] ?? "#4d6bfe";
function Wp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Kv(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), s = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((i) => !!i.error || /fail|error|interrupted/i.test(i.status ?? "")).map((i) => i.nodeId));
  return {
    nodes: e.nodes.map((i) => {
      const o = r.get(i.type), l = (o == null ? void 0 : o.category) ?? "General", d = a.has(i.id);
      return {
        id: i.id,
        states: d ? ["__industrial_selected__"] : [],
        data: {
          label: (o == null ? void 0 : o.name) ?? i.type,
          nodeTypeId: i.type,
          category: l,
          icon: (o == null ? void 0 : o.icon) ?? "AppstoreOutlined",
          config: { ...i.config }
        },
        style: {
          x: i.x,
          y: i.y,
          fill: Iu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : Iu(l),
          lineWidth: s.has(i.id) || d ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((c, f, p) => ({
              key: `in:${c.name}`,
              placement: [0, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: c.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((c, f, p) => ({
              key: `out:${c.name}`,
              placement: [1, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: c.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((i) => ({
      id: Wp(i),
      source: i.source,
      sourcePort: `out:${i.sourcePort}`,
      target: i.target,
      targetPort: `in:${i.targetPort}`,
      data: {
        label: `${i.sourcePort} → ${i.targetPort}`,
        sourcePort: i.sourcePort,
        targetPort: i.targetPort
      },
      style: { stroke: "#8a93a6", lineWidth: 1.5, endArrow: !0 }
    }))
  };
}
const lt = 20;
function Qp(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / lt) * lt,
      y: Math.round(o / lt) * lt
    });
  }
  return a;
}
function Vv(e, r) {
  return {
    container: r,
    autoFit: "view",
    data: e,
    node: {
      type: "rect",
      style: {
        labelText: (t) => {
          var n;
          return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.label) ?? "";
        },
        labelPlacement: "bottom",
        size: [Vp, Hp],
        radius: 10,
        fill: "#f8fbff",
        stroke: "#4d6bfe",
        lineWidth: 1.5,
        labelFill: "#1f1f1f",
        labelFontSize: 11
      }
    },
    edge: {
      style: {
        labelText: (t) => {
          var n;
          return ((n = t == null ? void 0 : t.data) == null ? void 0 : n.label) ?? "";
        },
        labelFontSize: 10,
        stroke: "#8a93a6",
        endArrow: !0,
        // Orthogonal routing keeps edges out of node bodies and reduces
        // crossings in left-to-right industrial pipelines.
        router: { type: "orth" }
      }
    },
    plugins: [
      { type: "grid-line", size: lt, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Yp()
  };
}
const Hv = "__industrial_drag_target__", Wv = "__industrial_connect_source__", gn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Cu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Vp / 2) <= 14 && d <= Hp / 2 + 10;
};
function Yp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = Qp(
      { nodes: i },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set(),
      s
    );
    e.onPositions(o);
  };
  return [
    "zoom-canvas",
    {
      type: "click-select",
      multiple: !0,
      trigger: ["shift"],
      state: "__industrial_selected__",
      onSelect: (n) => {
        var a;
        return (a = e.onSelectIds) == null ? void 0 : a.call(e, Object.keys(n ?? {}));
      }
    },
    {
      type: "brush-select",
      trigger: ["shift"],
      state: "__industrial_selected__",
      onSelect: (n) => {
        var a;
        return (a = e.onSelectIds) == null ? void 0 : a.call(e, Object.keys(n ?? {}));
      }
    },
    {
      type: "drag-canvas",
      enable: (n) => n.targetType === "canvas" || gn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Hv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Cu(e, n) && !gn(e, n),
      onFinish: t
    },
    {
      type: "drag-element",
      state: "__industrial_selected__",
      enable: (n) => n.targetType === "node" && n.shiftKey === !0,
      onFinish: t
    },
    {
      type: "create-edge",
      trigger: "drag",
      state: Wv,
      enable: (n) => gn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Cu(e, n) ? (r.armed = !0, !0) : !1,
      onCreate: (n) => {
        var o;
        r.armed = !1;
        const a = String(n.source ?? ""), s = String(n.target ?? "");
        if (!a || !s || a === s) return;
        const i = (o = e.onCreateEdge) == null ? void 0 : o.call(e, a, s);
        if (i)
          return {
            ...n,
            sourcePort: `out:${i.sourcePort}`,
            targetPort: `in:${i.targetPort}`
          };
      }
    }
  ];
}
const Qv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Yv(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: s,
    onSelect: i,
    onDropNode: o,
    onCreateEdge: l,
    onPositions: d,
    onSelectIds: c,
    onGraphReady: f,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: m,
    onDeleteEdgeById: g
  } = e, y = Je(null), P = Je(null), k = Je(!1), F = Je(!1), U = Je({ armed: !1 }), S = Je(null), [b, q] = _(null), $ = Je({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  $.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const J = a.length ? a : n ? [n] : [], H = $r(
    () => Kv(r, t, J, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), z = Je(H);
  z.current = H;
  const ne = Je(/* @__PURE__ */ new Set());
  ne.current = new Set(r.nodes.map((M) => M.id)), De(() => {
    const M = (ge) => {
      ge.code === "Space" && !ge.repeat && (F.current = !0);
    }, Z = (ge) => {
      ge.code === "Space" && (F.current = !1);
    }, ue = () => {
      F.current = !1;
    };
    return window.addEventListener("keydown", M), window.addEventListener("keyup", Z), window.addEventListener("blur", ue), () => {
      window.removeEventListener("keydown", M), window.removeEventListener("keyup", Z), window.removeEventListener("blur", ue);
    };
  }, []), De(() => {
    const M = y.current;
    if (!M || k.current) return;
    let Z = !1;
    return import("./esm-CkohjpUr.js").then(({ Graph: ue }) => {
      if (Z || !y.current || k.current) return;
      const ge = Vv(z.current, M), j = new ue({
        ...ge,
        behaviors: Yp({
          graph: {
            getNodeData: () => {
              var R;
              return ((R = P.current) == null ? void 0 : R.getNodeData()) ?? [];
            },
            getCanvasByClient: (R) => {
              var Y;
              const T = ((Y = P.current) == null ? void 0 : Y.getCanvasByClient(R)) ?? R;
              return [T[0], T[1]];
            }
          },
          isPanModifier: () => F.current,
          gestureOrigin: () => S.current,
          connectionState: U.current,
          allowedIds: () => ne.current,
          onPositions: (R) => $.current.onPositions(R),
          onSelectIds: (R) => c == null ? void 0 : c(R),
          onCreateEdge: (R, T) => $.current.onCreateEdge(R, T)
        })
      });
      j.on("node:click", (R) => {
        const T = Qv(R);
        T && $.current.onSelect(T);
      }), j.on("edge:click", (R) => {
        var Y, Te, le;
        const T = R;
        (le = (Te = $.current).onSelectEdge) == null || le.call(Te, ((Y = T.target) == null ? void 0 : Y.id) ?? null);
      }), j.on("node:contextmenu", (R) => {
        var Y, Te, le;
        const T = R;
        (Y = T.target) != null && Y.id && q({
          x: ((Te = T.client) == null ? void 0 : Te.x) ?? 0,
          y: ((le = T.client) == null ? void 0 : le.y) ?? 0,
          type: "node",
          id: T.target.id
        });
      }), j.on("edge:contextmenu", (R) => {
        var Y, Te, le;
        const T = R;
        (Y = T.target) != null && Y.id && q({
          x: ((Te = T.client) == null ? void 0 : Te.x) ?? 0,
          y: ((le = T.client) == null ? void 0 : le.y) ?? 0,
          type: "edge",
          id: T.target.id
        });
      }), j.on("canvas:click", () => $.current.onSelect(null)), j.on("pointerdown", (R) => {
        const T = R;
        S.current = T.client ? { x: T.client.x, y: T.client.y } : null;
      }), j.on("pointerup", () => {
        queueMicrotask(() => {
          U.current.armed = !1, S.current = null;
        });
      }), P.current = j, M.__industrialGraph = j, f == null || f(j), k.current = !0, j.render();
    }), () => {
      Z = !0;
    };
  }, []), De(() => {
    const M = P.current;
    !M || !k.current || (M.setData(H), M.draw());
  }, [H]), De(() => () => {
    var M;
    (M = P.current) == null || M.destroy(), P.current = null, k.current = !1;
  }, []);
  const pe = () => {
    const M = P.current;
    if (!M) return;
    const Z = M.getNodeData().map((ge) => ({
      id: String(ge.id),
      data: ge.data ?? {},
      style: ge.style ?? {}
    })), ue = Qp({ nodes: Z }, ne.current);
    $.current.onPositions(ue);
  };
  return /* @__PURE__ */ u("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ C("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ u(
      "div",
      {
        ref: y,
        className: "industrial-graph-host",
        onDragOver: (M) => M.preventDefault(),
        onDrop: (M) => {
          M.preventDefault();
          const Z = M.dataTransfer.getData("application/x-industrial-node") || M.dataTransfer.getData("text/plain");
          if (!Z) return;
          const ue = P.current, ge = y.current;
          if (!ue || !ge) return;
          const j = ge.getBoundingClientRect(), R = ue.getCanvasByViewport([
            M.clientX - j.left,
            M.clientY - j.top
          ]);
          $.current.onDropNode(Z, R[0], R[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ C(Sr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            m == null || m(b.id), q(null);
          },
          children: "复制节点"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            v == null || v(b.id), q(null);
          },
          children: "删除节点"
        }
      )
    ] }) : /* @__PURE__ */ C(Sr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            p == null || p(b.id), q(null);
          },
          children: "编辑连线"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            g == null || g(b.id), q(null);
          },
          children: "删除连线"
        }
      )
    ] }) }),
    /* @__PURE__ */ C("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-snap", onClick: pe, children: "对齐到网格" })
    ] })
  ] }) });
}
function Jv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ C("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u(N.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u(Kp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u(N.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(br, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ C("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ C(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (d) => s(d, l),
          onClick: () => n == null ? void 0 : n(l.nodeTypeId),
          onKeyDown: (d) => {
            (d.key === "Enter" || d.key === " ") && (n == null || n(l.nodeTypeId));
          },
          title: l.description || l.nodeTypeId,
          children: [
            /* @__PURE__ */ u("div", { className: "industrial-palette-node-title", children: l.name }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ u(ar, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ C(ar, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ C(ar, { bordered: !1, color: "green", children: [
                "out ",
                d.name,
                ": ",
                d.type
              ] }, `out-${d.name}`))
            ] })
          ]
        },
        l.nodeTypeId
      ))
    ] }, i))
  ] });
}
const Dt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Xv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function vn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Xv(e), x: t, y: n };
}
function vr(e, r) {
  return e.get(r);
}
function Ft(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function ql(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Et(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (ql(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const or = (e, r, t) => ({ path: e, code: r, message: t });
function Jp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Zv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: or(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Jp(c, r)))
    return { definition: e };
  const i = vr(t, a.type), o = vr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: or(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Ft(i, r.sourcePort, "outputs"), d = Ft(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: or(n, "PORT_MISSING", "declared port does not exist") } : ql(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: or(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function mn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function yn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function em(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function rm(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function bn(e, r) {
  return {
    ...e,
    nodes: e.nodes.map((t) => {
      const n = r[t.id];
      return n ? { ...t, x: n.x, y: n.y } : t;
    }),
    // One canonical layout field: the domain ships positions with the
    // definition, never as a separate browser-only cache.
    layout: { ...e.layout, positions: { ...r } }
  };
}
function tm(e) {
  var s;
  const r = /* @__PURE__ */ new Map();
  for (const i of e.nodes) r.set(i.id, []);
  for (const i of e.edges)
    (s = r.get(i.source)) == null || s.push(i.target);
  const t = /* @__PURE__ */ new Map(), n = [], a = (i) => {
    t.set(i, 1), n.push(i);
    for (const o of r.get(i) ?? []) {
      if (t.get(o) === 1)
        return [...n.slice(n.indexOf(o)), o];
      if (t.get(o) !== 2) {
        const l = a(o);
        if (l) return l;
      }
    }
    return n.pop(), t.set(i, 2), null;
  };
  for (const i of e.nodes)
    if (t.get(i.id) !== 2) {
      const o = a(i.id);
      if (o) return o;
    }
  return null;
}
function Su(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(or("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(or("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(or(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = vr(r, o.type);
    if (!l) {
      n.push(or(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    s.set(o.id, l);
    const d = l.configurationSchema.required ?? [];
    for (const c of d) {
      const f = o.config[c];
      (f == null || f === "") && n.push(or(
        `nodes.${o.id}.config.${c}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${c}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(or(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const d = a.get(o.source), c = a.get(o.target);
    if (!d || !c) {
      n.push(or(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Ft(f, o.sourcePort, "outputs"), m = Ft(p, o.targetPort, "inputs");
    if (!v || !m) {
      n.push(or(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    ql(v.type, m.type) || n.push(or(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${m.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const d of l.inputs.filter((c) => c.required))
        e.edges.some((c) => c.target === o.id && c.targetPort === d.name && a.has(c.source)) || n.push(or(
          `nodes.${o.id}.inputs.${d.name}`,
          "MISSING_INPUT",
          `required input '${d.name}' is not connected`
        ));
  }
  const i = tm(e);
  return i && n.push(or(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const bl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function nm(e) {
  const r = bl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Xp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && bl(e.items).type === "string" ? "string-list" : e.type === "object" && bl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function wl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function qu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function Rt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function am(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Xp(a) === "key-value")
      for (const s of wl(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function Mt({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = _(() => wl(e)), [d, c] = _(i);
  De(() => {
    i !== d && (l(wl(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(qu(v).record);
  }, { duplicateKeys: p } = qu(o);
  return /* @__PURE__ */ C("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ C("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, m) => /* @__PURE__ */ C("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `${n} ${m + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((y, P) => P === m ? { ...y, key: g.target.value } : y))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        he,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((y, P) => P === m ? { ...y, value: g ?? "" } : y))
        }
      ) : /* @__PURE__ */ u(
        V,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((y, P) => P === m ? { ...y, value: g.target.value } : y))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${m + 1}`,
          onClick: () => f(o.filter((g, y) => y !== m)),
          children: "删"
        }
      )
    ] }, m)),
    /* @__PURE__ */ u(
      E,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ C(N.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function im({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(Rt(e)), [s, i] = _(() => Rt(e)), [o, l] = _(a);
  De(() => {
    a !== o && (i(Rt(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(Rt(c));
  };
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ C("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(s.map((v, m) => m === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${f + 1}`,
          onClick: () => d(s.filter((p, v) => v !== f)),
          children: "删"
        }
      )
    ] }, f)),
    /* @__PURE__ */ u(E, { size: "small", type: "dashed", block: !0, onClick: () => d([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function sm({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = _(t), [s, i] = _(null);
  De(() => {
    a(t), i(null);
  }, [t]);
  const o = (l) => {
    a(l);
    try {
      const d = JSON.parse(l);
      i(null), r == null || r(d);
    } catch (d) {
      i(d.message);
    }
  };
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ u(V.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function om({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ u(
      he,
      {
        "aria-label": a,
        allowClear: !0,
        placeholder: "未选择",
        showSearch: !0,
        optionFilterProp: "label",
        value: e || void 0,
        onChange: (l) => r == null ? void 0 : r(l || void 0),
        options: i
      }
    ),
    o && /* @__PURE__ */ C(
      N.Text,
      {
        type: o.enabled === !1 ? "danger" : "success",
        "data-testid": "resource-picker-status",
        style: { fontSize: 11, display: "block" },
        children: [
          o.name,
          " · ",
          o.type,
          " · ",
          o.enabled === !1 ? "已停用" : "已启用",
          o.credentialId ? ` · 凭证 ${o.credentialName ?? o.credentialId}` : ""
        ]
      }
    ),
    /* @__PURE__ */ u(E, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function lm({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, d = "value";
  switch (Xp(r)) {
    case "resource":
      l = /* @__PURE__ */ u(
        om,
        {
          resources: n,
          resourceType: a,
          label: String(r.title ?? e),
          onCreate: o
        }
      );
      break;
    case "enum":
      l = /* @__PURE__ */ u(
        he,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((c) => ({ label: String(c), value: c }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ u(zr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(gt, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        Mt,
        {
          testId: `field-${e}`,
          valueOptions: nm(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(im, { testId: `field-${e}`, suggestions: am(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ u(sm, {});
      break;
    default:
      l = /* @__PURE__ */ u(V, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    yl.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const c = r.examples, f = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(c) && c.length > 0 ? `示例：${c.map((p) => String(p)).join("、")}` : null
        ].filter((p) => typeof p == "string" && p.length > 0);
        return f.length > 0 ? /* @__PURE__ */ u("span", { "data-testid": `field-hint-${e}`, children: f.join(" · ") }) : void 0;
      })(),
      valuePropName: d,
      rules: t && d === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: l
    },
    e
  );
}
function um(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: s,
    resources: i,
    issues: o,
    onApplyConfig: l,
    onDeleteNode: d,
    onDeleteEdge: c,
    onCreateEdge: f,
    onUpdateEdge: p,
    onSelectNode: v,
    onCreateResource: m,
    selectedEdgeId: g,
    sampleLines: y
  } = e, [P] = yl.useForm(), [k, F] = _("{}"), [U, S] = _(null), [b, q] = _(), [$, J] = _(), [H, z] = _(!1), [ne, pe] = _(!1);
  De(() => {
    P.setFieldsValue((r == null ? void 0 : r.config) ?? {}), F(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), S(null);
  }, [P, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const Ie = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), M = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Z = () => {
    if (M.length > 0) {
      P.validateFields().then((R) => l(em((r == null ? void 0 : r.config) ?? {}, R)));
      return;
    }
    try {
      const R = JSON.parse(k);
      if (R === null || typeof R != "object" || Array.isArray(R))
        throw new Error("配置必须是 JSON 对象");
      S(null), l(R);
    } catch (R) {
      S(R.message);
    }
  }, ge = (r && !H ? a.map((R, T) => ({ edge: R, index: T })).filter(({ edge: R }) => R.source === r.id || R.target === r.id) : a.map((R, T) => ({ edge: R, index: T }))).map(({ edge: R, index: T }) => ({
    ...R,
    index: T,
    key: `${T}:${R.source}->${R.target}`
  })), j = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (R, T) => /* @__PURE__ */ u(
        he,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${T.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: T.source,
          onChange: (Y) => p(T.index, { ...T, source: Y }),
          options: n.map((Y) => ({ value: Y.id, label: Y.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (R, T) => /* @__PURE__ */ u(
        he,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${T.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: T.target,
          onChange: (Y) => p(T.index, { ...T, target: Y }),
          options: n.map((Y) => ({ value: Y.id, label: Y.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (R, T) => {
        const Y = s.get(T.source), Te = s.get(T.target);
        return /* @__PURE__ */ C("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            he,
            {
              size: "small",
              value: T.sourcePort,
              style: { width: 110 },
              onChange: (le) => p(T.index, { ...T, sourcePort: le }),
              options: ((Y == null ? void 0 : Y.outputs) ?? []).map((le) => ({ label: `${le.name} (${le.type})`, value: le.name }))
            }
          ),
          /* @__PURE__ */ u(
            he,
            {
              size: "small",
              value: T.targetPort,
              style: { width: 110 },
              onChange: (le) => p(T.index, { ...T, targetPort: le }),
              options: ((Te == null ? void 0 : Te.inputs) ?? []).map((le) => ({ label: `${le.name} (${le.type})`, value: le.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (R, T) => /* @__PURE__ */ u(E, { danger: !0, size: "small", type: "text", onClick: () => c(T.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ C("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(br, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ C(Sr, { children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u(N.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ C(K, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(ar, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ C(ar, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((R) => /* @__PURE__ */ C(ar, { color: R.required ? "red" : "default", children: [
          "输入 ",
          R.name,
          " · ",
          R.type
        ] }, `in-${R.name}`)),
        t == null ? void 0 : t.outputs.map((R) => /* @__PURE__ */ C(ar, { color: "green", children: [
          "输出 ",
          R.name,
          " · ",
          R.type
        ] }, `out-${R.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && y && y.length > 0 && /* @__PURE__ */ C(Sr, { children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: y.join(`
`) })
      ] }),
      /* @__PURE__ */ u(yl, { form: P, layout: "vertical", size: "small", style: { marginTop: 12 }, children: M.map(([R, T]) => /* @__PURE__ */ u(
        lm,
        {
          name: R,
          schema: T,
          required: Ie.has(R),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: m
        },
        R
      )) }),
      M.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => pe((R) => !R), children: ne ? "收起高级配置" : "高级配置" }),
      ne && /* @__PURE__ */ C(Sr, { children: [
        /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          V.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (R) => F(R.target.value)
          }
        ),
        U && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 12 }, children: U }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ C(N.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(E, { type: "primary", block: !0, onClick: Z, children: "应用配置" }),
      /* @__PURE__ */ u(E, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const R = a.findIndex((Y) => `e:${Y.source}:${Y.sourcePort}>${Y.target}:${Y.targetPort}` === g);
      if (R < 0) return null;
      const T = a[R];
      return /* @__PURE__ */ u(
        je,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${T.source}.${T.sourcePort} → ${T.target}.${T.targetPort}`,
          description: /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => c(R), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ C(bu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      ge.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => z((R) => !R), children: H ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ C(K, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (R) => q(R || void 0),
          options: n.map((R) => ({ value: R.id, label: R.id }))
        }
      ),
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: $ || void 0,
          onChange: (R) => J(R || void 0),
          options: n.map((R) => ({ value: R.id, label: R.id }))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          disabled: !b || !$ || b === $,
          onClick: () => {
            b && $ && f(b, $);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(Ke, { size: "small", columns: j, dataSource: ge, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ C(Sr, { children: [
      /* @__PURE__ */ C(bu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((R, T) => /* @__PURE__ */ C("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(ar, { color: "red", children: R.code }),
        /* @__PURE__ */ C(
          N.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const Y = /^nodes\.([^.]+)/.exec(R.path);
              Y && v(Y[1]);
            },
            children: [
              R.path,
              ": ",
              R.message
            ]
          }
        )
      ] }, `${R.path}-${T}`))
    ] })
  ] });
}
const cm = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class dm extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const qe = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ue = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Ne = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, I = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Xe(e) {
  const r = qe(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new dm(`${r.code}: ${r.message}`);
  return e;
}
function fm(e) {
  const r = D(e).trim().toLowerCase();
  return cm.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function hm(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = qe(e), t = D(I(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: fm(I(r, "type", "portType", "dataType")),
    required: I(r, "required", "isRequired") === !0
  } : null;
}
function ku(e) {
  const r = Ue(e).map(hm).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const pm = (e) => {
  const r = qe(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function gm(e) {
  const r = qe(e), t = D(I(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(I(r, "name", "title"), t),
    description: D(I(r, "description", "desc")),
    category: D(I(r, "category", "group"), "General"),
    icon: D(I(r, "icon"), "AppstoreOutlined"),
    version: D(I(r, "version"), "1.0.0"),
    inputs: ku(I(r, "inputs", "inputPorts", "input_ports")),
    outputs: ku(I(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: pm(I(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(I(r, "activityType", "activity_type")),
    dependencies: Ue(I(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function Zp(e) {
  const r = Xe(e), t = Array.isArray(r) ? r : Ue(I(qe(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(gm).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function kl(e) {
  const r = Xe(e), t = Array.isArray(r) ? r : Ue(I(qe(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = qe(a), i = D(I(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: D(I(s, "name"), i),
      type: D(I(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function eg(e) {
  const r = qe(e), t = D(I(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(I(r, "name", "title"), t),
    version: Ne(I(r, "version"), 1)
  } : null;
}
function rg(e) {
  const r = Xe(e);
  return (Array.isArray(r) ? r : Ue(I(qe(r), "workflows", "items"))).map(eg).filter((n) => n !== null);
}
function Lt(e) {
  const r = qe(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function vm(e) {
  const r = qe(e), t = D(I(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = qe(I(r, "position", "layout"));
  return {
    id: t,
    type: D(I(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Lt(I(r, "config", "configuration")),
    x: Ne(I(r, "x") ?? I(n, "x"), 0),
    y: Ne(I(r, "y") ?? I(n, "y"), 0)
  };
}
function mm(e) {
  const r = qe(e), t = D(I(r, "source", "from", "sourceId")).trim(), n = D(I(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(I(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(I(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Tu(e) {
  const r = Xe(e), t = qe(r), n = eg(t) ?? { workflowId: "", name: "", version: 1 }, a = Ue(I(t, "nodes")).map(vm).filter((l) => l !== null), s = Ue(I(t, "edges")).map(mm).filter((l) => l !== null), i = qe(I(t, "trigger")), o = {
    kind: D(I(i, "kind", "type"), "manual"),
    cron: I(i, "cron") === void 0 ? null : D(i.cron),
    eventName: I(i, "eventName", "event_name") === void 0 ? null : D(I(i, "eventName", "event_name")),
    config: Lt(I(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Ue(I(t, "resourceReferences", "resource_references")).map((l) => D(l)).filter(Boolean),
    layout: Lt(I(t, "layout"))
  };
}
const Jr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function ym(e) {
  const r = Xe(e);
  return (Array.isArray(r) ? r : Ue(I(qe(r), "resources", "items"))).map((n) => {
    const a = qe(n), s = I(a, "credentialId", "credential_id");
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      type: D(I(a, "type"), "—"),
      provider: D(I(a, "provider"), "—"),
      enabled: Jr(I(a, "enabled")),
      credentialId: s == null ? null : D(s),
      credentialName: I(a, "credentialName") == null ? null : D(I(a, "credentialName")),
      config: Lt(I(a, "config", "configuration"))
    };
  });
}
function tg(e) {
  const r = Xe(e);
  return (Array.isArray(r) ? r : Ue(I(qe(r), "credentials", "items"))).map((n) => {
    const a = qe(n);
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      kind: D(I(a, "kind"), "—"),
      version: Ne(I(a, "version"))
    };
  });
}
function bm(e) {
  const r = Xe(e);
  return (Array.isArray(r) ? r : Ue(I(qe(r), "tests", "items"))).map((n) => {
    const a = qe(n);
    return {
      resourceId: D(I(a, "resourceId", "resource_id"), "—"),
      ok: Jr(I(a, "ok")),
      detail: D(I(a, "detail"), "")
    };
  });
}
const ng = (e) => {
  if (e == null) return null;
  const r = qe(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(I(r, "code"), "OTHER"),
    message: D(I(r, "message"), ""),
    action: D(I(r, "action"), "")
  };
};
function wm(e) {
  const r = Xe(e);
  return Ue(I(qe(r), "triggers", "items")).map((n) => {
    const a = qe(n), s = (i) => I(a, i) == null ? null : D(I(a, i));
    return {
      workflowId: D(I(a, "workflowId", "workflow_id"), "—"),
      version: Ne(I(a, "version")),
      kind: D(I(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: I(a, "lastFireAttempts") == null ? null : Ne(I(a, "lastFireAttempts")),
      skippedFires: I(a, "skippedFires") == null ? null : Ne(I(a, "skippedFires")),
      backlogTruncated: I(a, "backlogTruncated") == null ? null : I(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function _m(e) {
  if (e == null) return null;
  const r = Xe(e), t = qe(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ue(I(t, "files")).map((s) => {
    const i = qe(s);
    return {
      path: D(I(i, "path"), "—"),
      sourceDate: D(I(i, "sourceDate"), ""),
      inLedger: Jr(I(i, "inLedger")),
      expectedTargets: Ne(I(i, "expectedTargets")),
      succeededTargets: Ne(I(i, "succeededTargets")),
      incompleteTargets: Ne(I(i, "incompleteTargets")),
      missingTargets: D(I(i, "missingTargets"), ""),
      wouldSkip: Jr(I(i, "wouldSkip")),
      wouldCollect: Jr(I(i, "wouldCollect")),
      duplicateRisk: Jr(I(i, "duplicateRisk"))
    };
  }), a = qe(I(t, "summary"));
  return {
    resourceId: D(I(t, "resourceId"), "—"),
    from: D(I(t, "from"), ""),
    to: D(I(t, "to"), ""),
    files: n,
    summary: {
      discovered: Ne(I(a, "discovered")),
      alreadyComplete: Ne(I(a, "alreadyComplete")),
      needsCollection: Ne(I(a, "needsCollection")),
      duplicateRisk: Ne(I(a, "duplicateRisk"))
    }
  };
}
function Im(e) {
  const r = Xe(e);
  return (Array.isArray(r) ? r : Ue(I(qe(r), "files", "items"))).map((n) => {
    const a = qe(n);
    return {
      id: D(I(a, "id"), "—"),
      collectionId: D(I(a, "collectionId", "runId"), ""),
      runId: D(I(a, "runId", "collectionId"), ""),
      path: D(I(a, "path"), "—"),
      identityKey: D(I(a, "identityKey"), ""),
      sourceResourceId: D(I(a, "sourceResourceId"), ""),
      length: Ne(I(a, "length")),
      sourceDate: D(I(a, "sourceDate"), ""),
      collectedAt: D(I(a, "collectedAt"), ""),
      status: D(I(a, "status"), "—"),
      deliveries: Ue(I(a, "deliveries")).map((s) => {
        const i = qe(s);
        return {
          id: D(I(i, "id"), "—"),
          collectionFileId: D(I(i, "collectionFileId"), ""),
          runId: D(I(i, "runId"), ""),
          collectionId: D(I(i, "collectionId", "runId"), ""),
          targetId: D(I(i, "targetId"), "—"),
          targetKind: D(I(i, "targetKind"), "record"),
          status: D(I(i, "status"), "—"),
          attempts: Ne(I(i, "attempts")),
          records: Ne(I(i, "records")),
          error: I(i, "error") == null ? null : D(I(i, "error")),
          accepted: Ne(I(i, "accepted")),
          rejected: Ne(I(i, "rejected")),
          warnings: Ne(I(i, "warnings")),
          diagnosis: ng(I(i, "diagnosis"))
        };
      }),
      checks: Ue(I(a, "checks")).map((s) => {
        const i = qe(s);
        return {
          id: D(I(i, "id"), "—"),
          targetId: D(I(i, "targetId"), "—"),
          status: D(I(i, "status"), "—"),
          fileRows: Ne(I(i, "fileRows")),
          parsedRows: Ne(I(i, "parsedRows")),
          databaseRows: Ne(I(i, "databaseRows")),
          fileColumns: Ne(I(i, "fileColumns")),
          storedColumns: Ne(I(i, "storedColumns")),
          raggedRows: Ne(I(i, "raggedRows")),
          unmapped: Ue(I(i, "unmapped")).map((o) => D(o, "")).filter(Boolean),
          note: D(I(i, "note"), ""),
          checkedAt: D(I(i, "checkedAt"), "")
        };
      })
    };
  });
}
function Cm(e) {
  const r = Xe(e), t = qe(r), n = Ue(I(t, "runs")).map((s) => {
    const i = qe(s);
    return {
      id: D(I(i, "id"), "—"),
      runId: D(I(i, "runId", "id"), "—"),
      collectionId: D(I(i, "collectionId", "id"), "—"),
      workflowId: D(I(i, "workflowId", "workflow_id"), "—"),
      status: D(I(i, "status"), "—"),
      startedAt: D(I(i, "startedAt", "started_at"), ""),
      finishedAt: I(i, "finishedAt", "finished_at") == null ? null : D(I(i, "finishedAt", "finished_at")),
      error: I(i, "error") == null ? null : D(I(i, "error"))
    };
  }), a = Ue(I(t, "deliveries")).map((s) => {
    const i = qe(s);
    return {
      id: D(I(i, "id"), "—"),
      collectionFileId: D(I(i, "collectionFileId", "collection_file_id"), ""),
      runId: D(I(i, "runId"), ""),
      collectionId: D(I(i, "collectionId", "runId"), ""),
      targetId: D(I(i, "targetId", "target_id"), "—"),
      targetKind: D(I(i, "targetKind", "target_kind"), "record"),
      status: D(I(i, "status"), "—"),
      attempts: Ne(I(i, "attempts")),
      records: Ne(I(i, "records")),
      error: I(i, "error") == null ? null : D(I(i, "error")),
      diagnosis: ng(I(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Sm(e) {
  if (e == null) return null;
  const r = Xe(e), t = qe(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ue(I(t, "nodes")).slice(0, 64).map((a) => {
    const s = qe(a);
    return {
      nodeId: D(I(s, "nodeId", "node_id"), "—"),
      status: D(I(s, "status"), "—"),
      records: Ne(I(s, "records")),
      files: Ne(I(s, "files")),
      error: I(s, "error") == null ? null : D(I(s, "error"), void 0),
      samples: Ue(I(s, "samples")).slice(0, 3).map((i) => D(i))
    };
  });
  return {
    status: D(I(t, "status"), "—"),
    error: I(t, "error") == null ? null : D(I(t, "error"), void 0),
    executed: Ue(I(t, "executed")).map((a) => D(a)),
    instanceId: I(t, "instanceId") == null ? null : D(I(t, "instanceId"), void 0),
    definitionId: I(t, "definitionId") == null ? null : D(I(t, "definitionId"), void 0),
    nodes: n
  };
}
const qm = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], km = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function Tm({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = _(t), [d, c] = _([]), [f, p] = _(null);
  De(() => {
    l(t);
  }, [t]), De(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => c(wm(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = d.find((g) => g.workflowId === i);
  return /* @__PURE__ */ u(
    Tr,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var g, y;
        if (o.kind === "schedule" && !((g = o.cron) != null && g.trim())) {
          p("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((y = o.eventName) != null && y.trim())) {
          p("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !Eu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(K, { wrap: !0, children: qm.map((g) => /* @__PURE__ */ u(
            E,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(K, { wrap: !0, children: /* @__PURE__ */ u(
          he,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Eu(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ C(K, { wrap: !0, children: [
            /* @__PURE__ */ u(N.Text, { children: "常用" }),
            km.map((g) => /* @__PURE__ */ u(
              E,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: Em(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
          Ke,
          {
            rowKey: "workflowId",
            dataSource: [v],
            pagination: !1,
            columns: [
              { title: "时区", dataIndex: "timezone", render: (g) => g ?? "UTC" },
              { title: "状态", dataIndex: "lastStatus", render: (g) => g ?? "未运行" },
              { title: "上次运行", dataIndex: "lastStartedAt", render: (g) => g ?? "—" },
              {
                title: "触发点",
                dataIndex: "lastFireStatus",
                render: (g, y) => y.lastFireStatus ? `${y.lastFireStatus} · ${y.lastFireDueAt ?? "—"} · ${y.lastFireAttempts ?? 0} 次` + (y.skippedFires ? ` · 跳过≥${y.skippedFires}` : "") + (y.backlogTruncated ? " · 积压扫描截断" : "") : "—"
              },
              { title: "错误", dataIndex: "lastError", render: (g) => g ?? "—" }
            ]
          }
        ),
        f && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function Eu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Em(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Rm({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = _(null), [l, d] = _(null), [c, f] = _(!1), p = G(async () => {
    f(!0), d(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(_m(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      d(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ u(
    Tr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(E, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(E, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(K, { children: [
          /* @__PURE__ */ C(E, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ C(Sr, { children: [
          /* @__PURE__ */ C(N.Text, { children: [
            "发现 ",
            i.summary.discovered,
            " 个文件；已完成 ",
            i.summary.alreadyComplete,
            "； 待采集 ",
            i.summary.needsCollection,
            "；重复风险 ",
            i.summary.duplicateRisk,
            "。"
          ] }),
          /* @__PURE__ */ u(
            Ke,
            {
              rowKey: "path",
              dataSource: i.files,
              pagination: !1,
              size: "small",
              columns: [
                { title: "文件", dataIndex: "path" },
                { title: "源日期", dataIndex: "sourceDate" },
                { title: "账本", dataIndex: "inLedger", render: (v) => v ? "已登记" : "新文件" },
                { title: "当前目标", dataIndex: "expectedTargets" },
                { title: "成功目标", dataIndex: "succeededTargets" },
                { title: "待补目标", dataIndex: "missingTargets", render: (v) => v || "—" },
                { title: "未完成目标", dataIndex: "incompleteTargets" },
                {
                  title: "预计动作",
                  render: (v, m) => m.wouldSkip ? "跳过" : m.duplicateRisk ? "仅补缺失目标" : "采集"
                }
              ]
            }
          )
        ] })
      ] })
    }
  );
}
var xt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function xm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Tl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var wn, Ru;
function Pm() {
  if (Ru) return wn;
  Ru = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return wn = e, wn;
}
var _n, xu;
function Xr() {
  if (xu) return _n;
  xu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return _n = e, _n;
}
var In, Pu;
function Gt() {
  if (Pu) return In;
  Pu = 1;
  var e = Xr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return In = r, In;
}
var Cn, Au;
function Am() {
  if (Au) return Cn;
  Au = 1;
  var e = Gt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return Cn = n, Cn;
}
var Sn, Ou;
function Om() {
  if (Ou) return Sn;
  Ou = 1;
  var e = Gt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return Sn = r, Sn;
}
var qn, Nu;
function Nm() {
  if (Nu) return qn;
  Nu = 1;
  var e = Gt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return qn = r, qn;
}
var kn, $u;
function $m() {
  if ($u) return kn;
  $u = 1;
  var e = Gt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return kn = r, kn;
}
var Tn, Mu;
function Kt() {
  if (Mu) return Tn;
  Mu = 1;
  var e = Pm(), r = Am(), t = Om(), n = Nm(), a = $m();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Tn = s, Tn;
}
var En, Du;
function Mm() {
  if (Du) return En;
  Du = 1;
  var e = Kt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return En = r, En;
}
var Rn, Fu;
function Dm() {
  if (Fu) return Rn;
  Fu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return Rn = e, Rn;
}
var xn, Lu;
function Fm() {
  if (Lu) return xn;
  Lu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return xn = e, xn;
}
var Pn, ju;
function Lm() {
  if (ju) return Pn;
  ju = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Pn = e, Pn;
}
var An, zu;
function ag() {
  if (zu) return An;
  zu = 1;
  var e = typeof xt == "object" && xt && xt.Object === Object && xt;
  return An = e, An;
}
var On, Bu;
function mr() {
  if (Bu) return On;
  Bu = 1;
  var e = ag(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return On = t, On;
}
var Nn, Uu;
function Zr() {
  if (Uu) return Nn;
  Uu = 1;
  var e = mr(), r = e.Symbol;
  return Nn = r, Nn;
}
var $n, Gu;
function jm() {
  if (Gu) return $n;
  Gu = 1;
  var e = Zr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function s(i) {
    var o = t.call(i, a), l = i[a];
    try {
      i[a] = void 0;
      var d = !0;
    } catch {
    }
    var c = n.call(i);
    return d && (o ? i[a] = l : delete i[a]), c;
  }
  return $n = s, $n;
}
var Mn, Ku;
function zm() {
  if (Ku) return Mn;
  Ku = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Mn = t, Mn;
}
var Dn, Vu;
function Ur() {
  if (Vu) return Dn;
  Vu = 1;
  var e = Zr(), r = jm(), t = zm(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return Dn = i, Dn;
}
var Fn, Hu;
function pr() {
  if (Hu) return Fn;
  Hu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Fn = e, Fn;
}
var Ln, Wu;
function yt() {
  if (Wu) return Ln;
  Wu = 1;
  var e = Ur(), r = pr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Ln = i, Ln;
}
var jn, Qu;
function Bm() {
  if (Qu) return jn;
  Qu = 1;
  var e = mr(), r = e["__core-js_shared__"];
  return jn = r, jn;
}
var zn, Yu;
function Um() {
  if (Yu) return zn;
  Yu = 1;
  var e = Bm(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return zn = t, zn;
}
var Bn, Ju;
function ig() {
  if (Ju) return Bn;
  Ju = 1;
  var e = Function.prototype, r = e.toString;
  function t(n) {
    if (n != null) {
      try {
        return r.call(n);
      } catch {
      }
      try {
        return n + "";
      } catch {
      }
    }
    return "";
  }
  return Bn = t, Bn;
}
var Un, Xu;
function Gm() {
  if (Xu) return Un;
  Xu = 1;
  var e = yt(), r = Um(), t = pr(), n = ig(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : s;
    return v.test(n(p));
  }
  return Un = f, Un;
}
var Gn, Zu;
function Km() {
  if (Zu) return Gn;
  Zu = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Gn = e, Gn;
}
var Kn, ec;
function Gr() {
  if (ec) return Kn;
  ec = 1;
  var e = Gm(), r = Km();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Kn = t, Kn;
}
var Vn, rc;
function El() {
  if (rc) return Vn;
  rc = 1;
  var e = Gr(), r = mr(), t = e(r, "Map");
  return Vn = t, Vn;
}
var Hn, tc;
function Vt() {
  if (tc) return Hn;
  tc = 1;
  var e = Gr(), r = e(Object, "create");
  return Hn = r, Hn;
}
var Wn, nc;
function Vm() {
  if (nc) return Wn;
  nc = 1;
  var e = Vt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Wn = r, Wn;
}
var Qn, ac;
function Hm() {
  if (ac) return Qn;
  ac = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Qn = e, Qn;
}
var Yn, ic;
function Wm() {
  if (ic) return Yn;
  ic = 1;
  var e = Vt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Yn = a, Yn;
}
var Jn, sc;
function Qm() {
  if (sc) return Jn;
  sc = 1;
  var e = Vt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Jn = n, Jn;
}
var Xn, oc;
function Ym() {
  if (oc) return Xn;
  oc = 1;
  var e = Vt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Xn = t, Xn;
}
var Zn, lc;
function Jm() {
  if (lc) return Zn;
  lc = 1;
  var e = Vm(), r = Hm(), t = Wm(), n = Qm(), a = Ym();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Zn = s, Zn;
}
var ea, uc;
function Xm() {
  if (uc) return ea;
  uc = 1;
  var e = Jm(), r = Kt(), t = El();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return ea = n, ea;
}
var ra, cc;
function Zm() {
  if (cc) return ra;
  cc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return ra = e, ra;
}
var ta, dc;
function Ht() {
  if (dc) return ta;
  dc = 1;
  var e = Zm();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return ta = r, ta;
}
var na, fc;
function ey() {
  if (fc) return na;
  fc = 1;
  var e = Ht();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return na = r, na;
}
var aa, hc;
function ry() {
  if (hc) return aa;
  hc = 1;
  var e = Ht();
  function r(t) {
    return e(this, t).get(t);
  }
  return aa = r, aa;
}
var ia, pc;
function ty() {
  if (pc) return ia;
  pc = 1;
  var e = Ht();
  function r(t) {
    return e(this, t).has(t);
  }
  return ia = r, ia;
}
var sa, gc;
function ny() {
  if (gc) return sa;
  gc = 1;
  var e = Ht();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return sa = r, sa;
}
var oa, vc;
function Rl() {
  if (vc) return oa;
  vc = 1;
  var e = Xm(), r = ey(), t = ry(), n = ty(), a = ny();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, oa = s, oa;
}
var la, mc;
function ay() {
  if (mc) return la;
  mc = 1;
  var e = Kt(), r = El(), t = Rl(), n = 200;
  function a(s, i) {
    var o = this.__data__;
    if (o instanceof e) {
      var l = o.__data__;
      if (!r || l.length < n - 1)
        return l.push([s, i]), this.size = ++o.size, this;
      o = this.__data__ = new t(l);
    }
    return o.set(s, i), this.size = o.size, this;
  }
  return la = a, la;
}
var ua, yc;
function Wt() {
  if (yc) return ua;
  yc = 1;
  var e = Kt(), r = Mm(), t = Dm(), n = Fm(), a = Lm(), s = ay();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ua = i, ua;
}
var ca, bc;
function xl() {
  if (bc) return ca;
  bc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ca = e, ca;
}
var da, wc;
function sg() {
  if (wc) return da;
  wc = 1;
  var e = Gr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return da = r, da;
}
var fa, _c;
function Qt() {
  if (_c) return fa;
  _c = 1;
  var e = sg();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return fa = r, fa;
}
var ha, Ic;
function Yt() {
  if (Ic) return ha;
  Ic = 1;
  var e = Qt(), r = Xr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ha = a, ha;
}
var pa, Cc;
function bt() {
  if (Cc) return pa;
  Cc = 1;
  var e = Yt(), r = Qt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = i ? i(s[c], n[c], c, s, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(s, c, f) : e(s, c, f);
    }
    return s;
  }
  return pa = t, pa;
}
var ga, Sc;
function iy() {
  if (Sc) return ga;
  Sc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ga = e, ga;
}
var va, qc;
function _r() {
  if (qc) return va;
  qc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return va = e, va;
}
var ma, kc;
function sy() {
  if (kc) return ma;
  kc = 1;
  var e = Ur(), r = _r(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ma = n, ma;
}
var ya, Tc;
function wt() {
  if (Tc) return ya;
  Tc = 1;
  var e = sy(), r = _r(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ya = s, ya;
}
var ba, Ec;
function We() {
  if (Ec) return ba;
  Ec = 1;
  var e = Array.isArray;
  return ba = e, ba;
}
var ut = { exports: {} }, wa, Rc;
function oy() {
  if (Rc) return wa;
  Rc = 1;
  function e() {
    return !1;
  }
  return wa = e, wa;
}
ut.exports;
var xc;
function et() {
  return xc || (xc = 1, function(e, r) {
    var t = mr(), n = oy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(ut, ut.exports)), ut.exports;
}
var _a, Pc;
function Jt() {
  if (Pc) return _a;
  Pc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return _a = t, _a;
}
var Ia, Ac;
function Pl() {
  if (Ac) return Ia;
  Ac = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return Ia = r, Ia;
}
var Ca, Oc;
function ly() {
  if (Oc) return Ca;
  Oc = 1;
  var e = Ur(), r = Pl(), t = _r(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", m = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", P = "[object DataView]", k = "[object Float32Array]", F = "[object Float64Array]", U = "[object Int8Array]", S = "[object Int16Array]", b = "[object Int32Array]", q = "[object Uint8Array]", $ = "[object Uint8ClampedArray]", J = "[object Uint16Array]", H = "[object Uint32Array]", z = {};
  z[k] = z[F] = z[U] = z[S] = z[b] = z[q] = z[$] = z[J] = z[H] = !0, z[n] = z[a] = z[y] = z[s] = z[P] = z[i] = z[o] = z[l] = z[d] = z[c] = z[f] = z[p] = z[v] = z[m] = z[g] = !1;
  function ne(pe) {
    return t(pe) && r(pe.length) && !!z[e(pe)];
  }
  return Ca = ne, Ca;
}
var Sa, Nc;
function Xt() {
  if (Nc) return Sa;
  Nc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return Sa = e, Sa;
}
var ct = { exports: {} };
ct.exports;
var $c;
function Al() {
  return $c || ($c = 1, function(e, r) {
    var t = ag(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ct, ct.exports)), ct.exports;
}
var qa, Mc;
function _t() {
  if (Mc) return qa;
  Mc = 1;
  var e = ly(), r = Xt(), t = Al(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return qa = a, qa;
}
var ka, Dc;
function og() {
  if (Dc) return ka;
  Dc = 1;
  var e = iy(), r = wt(), t = We(), n = et(), a = Jt(), s = _t(), i = Object.prototype, o = i.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), m = !f && !p && !v && s(d), g = f || p || v || m, y = g ? e(d.length, String) : [], P = y.length;
    for (var k in d)
      (c || o.call(d, k)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      m && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      a(k, P))) && y.push(k);
    return y;
  }
  return ka = l, ka;
}
var Ta, Fc;
function Zt() {
  if (Fc) return Ta;
  Fc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return Ta = r, Ta;
}
var Ea, Lc;
function lg() {
  if (Lc) return Ea;
  Lc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return Ea = e, Ea;
}
var Ra, jc;
function uy() {
  if (jc) return Ra;
  jc = 1;
  var e = lg(), r = e(Object.keys, Object);
  return Ra = r, Ra;
}
var xa, zc;
function Ol() {
  if (zc) return xa;
  zc = 1;
  var e = Zt(), r = uy(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return xa = a, xa;
}
var Pa, Bc;
function Rr() {
  if (Bc) return Pa;
  Bc = 1;
  var e = yt(), r = Pl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Pa = t, Pa;
}
var Aa, Uc;
function Lr() {
  if (Uc) return Aa;
  Uc = 1;
  var e = og(), r = Ol(), t = Rr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Aa = n, Aa;
}
var Oa, Gc;
function cy() {
  if (Gc) return Oa;
  Gc = 1;
  var e = bt(), r = Lr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Oa = t, Oa;
}
var Na, Kc;
function dy() {
  if (Kc) return Na;
  Kc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Na = e, Na;
}
var $a, Vc;
function fy() {
  if (Vc) return $a;
  Vc = 1;
  var e = pr(), r = Zt(), t = dy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return $a = s, $a;
}
var Ma, Hc;
function Kr() {
  if (Hc) return Ma;
  Hc = 1;
  var e = og(), r = fy(), t = Rr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ma = n, Ma;
}
var Da, Wc;
function hy() {
  if (Wc) return Da;
  Wc = 1;
  var e = bt(), r = Kr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Da = t, Da;
}
var dt = { exports: {} };
dt.exports;
var Qc;
function ug() {
  return Qc || (Qc = 1, function(e, r) {
    var t = mr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(dt, dt.exports)), dt.exports;
}
var Fa, Yc;
function cg() {
  if (Yc) return Fa;
  Yc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Fa = e, Fa;
}
var La, Jc;
function dg() {
  if (Jc) return La;
  Jc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return La = e, La;
}
var ja, Xc;
function fg() {
  if (Xc) return ja;
  Xc = 1;
  function e() {
    return [];
  }
  return ja = e, ja;
}
var za, Zc;
function Nl() {
  if (Zc) return za;
  Zc = 1;
  var e = dg(), r = fg(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return za = s, za;
}
var Ba, ed;
function py() {
  if (ed) return Ba;
  ed = 1;
  var e = bt(), r = Nl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ba = t, Ba;
}
var Ua, rd;
function $l() {
  if (rd) return Ua;
  rd = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Ua = e, Ua;
}
var Ga, td;
function en() {
  if (td) return Ga;
  td = 1;
  var e = lg(), r = e(Object.getPrototypeOf, Object);
  return Ga = r, Ga;
}
var Ka, nd;
function hg() {
  if (nd) return Ka;
  nd = 1;
  var e = $l(), r = en(), t = Nl(), n = fg(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Ka = s, Ka;
}
var Va, ad;
function gy() {
  if (ad) return Va;
  ad = 1;
  var e = bt(), r = hg();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Va = t, Va;
}
var Ha, id;
function pg() {
  if (id) return Ha;
  id = 1;
  var e = $l(), r = We();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ha = t, Ha;
}
var Wa, sd;
function gg() {
  if (sd) return Wa;
  sd = 1;
  var e = pg(), r = Nl(), t = Lr();
  function n(a) {
    return e(a, t, r);
  }
  return Wa = n, Wa;
}
var Qa, od;
function vy() {
  if (od) return Qa;
  od = 1;
  var e = pg(), r = hg(), t = Kr();
  function n(a) {
    return e(a, t, r);
  }
  return Qa = n, Qa;
}
var Ya, ld;
function my() {
  if (ld) return Ya;
  ld = 1;
  var e = Gr(), r = mr(), t = e(r, "DataView");
  return Ya = t, Ya;
}
var Ja, ud;
function yy() {
  if (ud) return Ja;
  ud = 1;
  var e = Gr(), r = mr(), t = e(r, "Promise");
  return Ja = t, Ja;
}
var Xa, cd;
function vg() {
  if (cd) return Xa;
  cd = 1;
  var e = Gr(), r = mr(), t = e(r, "Set");
  return Xa = t, Xa;
}
var Za, dd;
function by() {
  if (dd) return Za;
  dd = 1;
  var e = Gr(), r = mr(), t = e(r, "WeakMap");
  return Za = t, Za;
}
var ei, fd;
function rt() {
  if (fd) return ei;
  fd = 1;
  var e = my(), r = El(), t = yy(), n = vg(), a = by(), s = Ur(), i = ig(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), m = i(r), g = i(t), y = i(n), P = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != d || n && k(new n()) != c || a && k(new a()) != f) && (k = function(F) {
    var U = s(F), S = U == l ? F.constructor : void 0, b = S ? i(S) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case m:
          return o;
        case g:
          return d;
        case y:
          return c;
        case P:
          return f;
      }
    return U;
  }), ei = k, ei;
}
var ri, hd;
function wy() {
  if (hd) return ri;
  hd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return ri = t, ri;
}
var ti, pd;
function mg() {
  if (pd) return ti;
  pd = 1;
  var e = mr(), r = e.Uint8Array;
  return ti = r, ti;
}
var ni, gd;
function Ml() {
  if (gd) return ni;
  gd = 1;
  var e = mg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return ni = r, ni;
}
var ai, vd;
function _y() {
  if (vd) return ai;
  vd = 1;
  var e = Ml();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return ai = r, ai;
}
var ii, md;
function Iy() {
  if (md) return ii;
  md = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return ii = r, ii;
}
var si, yd;
function Cy() {
  if (yd) return si;
  yd = 1;
  var e = Zr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return si = n, si;
}
var oi, bd;
function yg() {
  if (bd) return oi;
  bd = 1;
  var e = Ml();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return oi = r, oi;
}
var li, wd;
function Sy() {
  if (wd) return li;
  wd = 1;
  var e = Ml(), r = _y(), t = Iy(), n = Cy(), a = yg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", m = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", P = "[object Int8Array]", k = "[object Int16Array]", F = "[object Int32Array]", U = "[object Uint8Array]", S = "[object Uint8ClampedArray]", b = "[object Uint16Array]", q = "[object Uint32Array]";
  function $(J, H, z) {
    var ne = J.constructor;
    switch (H) {
      case v:
        return e(J);
      case s:
      case i:
        return new ne(+J);
      case m:
        return r(J, z);
      case g:
      case y:
      case P:
      case k:
      case F:
      case U:
      case S:
      case b:
      case q:
        return a(J, z);
      case o:
        return new ne();
      case l:
      case f:
        return new ne(J);
      case d:
        return t(J);
      case c:
        return new ne();
      case p:
        return n(J);
    }
  }
  return li = $, li;
}
var ui, _d;
function bg() {
  if (_d) return ui;
  _d = 1;
  var e = pr(), r = Object.create, t = /* @__PURE__ */ function() {
    function n() {
    }
    return function(a) {
      if (!e(a))
        return {};
      if (r)
        return r(a);
      n.prototype = a;
      var s = new n();
      return n.prototype = void 0, s;
    };
  }();
  return ui = t, ui;
}
var ci, Id;
function wg() {
  if (Id) return ci;
  Id = 1;
  var e = bg(), r = en(), t = Zt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ci = n, ci;
}
var di, Cd;
function qy() {
  if (Cd) return di;
  Cd = 1;
  var e = rt(), r = _r(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return di = n, di;
}
var fi, Sd;
function ky() {
  if (Sd) return fi;
  Sd = 1;
  var e = qy(), r = Xt(), t = Al(), n = t && t.isMap, a = n ? r(n) : e;
  return fi = a, fi;
}
var hi, qd;
function Ty() {
  if (qd) return hi;
  qd = 1;
  var e = rt(), r = _r(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return hi = n, hi;
}
var pi, kd;
function Ey() {
  if (kd) return pi;
  kd = 1;
  var e = Ty(), r = Xt(), t = Al(), n = t && t.isSet, a = n ? r(n) : e;
  return pi = a, pi;
}
var gi, Td;
function _g() {
  if (Td) return gi;
  Td = 1;
  var e = Wt(), r = xl(), t = Yt(), n = cy(), a = hy(), s = ug(), i = cg(), o = py(), l = gy(), d = gg(), c = vy(), f = rt(), p = wy(), v = Sy(), m = wg(), g = We(), y = et(), P = ky(), k = pr(), F = Ey(), U = Lr(), S = Kr(), b = 1, q = 2, $ = 4, J = "[object Arguments]", H = "[object Array]", z = "[object Boolean]", ne = "[object Date]", pe = "[object Error]", Ie = "[object Function]", M = "[object GeneratorFunction]", Z = "[object Map]", ue = "[object Number]", ge = "[object Object]", j = "[object RegExp]", R = "[object Set]", T = "[object String]", Y = "[object Symbol]", Te = "[object WeakMap]", le = "[object ArrayBuffer]", Ze = "[object DataView]", Ce = "[object Float32Array]", Qe = "[object Float64Array]", Ee = "[object Int8Array]", Re = "[object Int16Array]", tr = "[object Int32Array]", Ir = "[object Uint8Array]", Me = "[object Uint8ClampedArray]", Fe = "[object Uint16Array]", er = "[object Uint32Array]", ye = {};
  ye[J] = ye[H] = ye[le] = ye[Ze] = ye[z] = ye[ne] = ye[Ce] = ye[Qe] = ye[Ee] = ye[Re] = ye[tr] = ye[Z] = ye[ue] = ye[ge] = ye[j] = ye[R] = ye[T] = ye[Y] = ye[Ir] = ye[Me] = ye[Fe] = ye[er] = !0, ye[pe] = ye[Ie] = ye[Te] = !1;
  function Ve(ve, He, nr, cr, Ye, ce) {
    var $e, ke = He & b, ir = He & q, O = He & $;
    if (nr && ($e = Ye ? nr(ve, cr, Ye, ce) : nr(ve)), $e !== void 0)
      return $e;
    if (!k(ve))
      return ve;
    var de = g(ve);
    if (de) {
      if ($e = p(ve), !ke)
        return i(ve, $e);
    } else {
      var ee = f(ve), be = ee == Ie || ee == M;
      if (y(ve))
        return s(ve, ke);
      if (ee == ge || ee == J || be && !Ye) {
        if ($e = ir || be ? {} : m(ve), !ke)
          return ir ? l(ve, a($e, ve)) : o(ve, n($e, ve));
      } else {
        if (!ye[ee])
          return Ye ? ve : {};
        $e = v(ve, ee, ke);
      }
    }
    ce || (ce = new e());
    var Ge = ce.get(ve);
    if (Ge)
      return Ge;
    ce.set(ve, $e), F(ve) ? ve.forEach(function(Be) {
      $e.add(Ve(Be, He, nr, Be, ve, ce));
    }) : P(ve) && ve.forEach(function(Be, re) {
      $e.set(re, Ve(Be, He, nr, re, ve, ce));
    });
    var B = O ? ir ? c : d : ir ? S : U, Le = de ? void 0 : B(ve);
    return r(Le || ve, function(Be, re) {
      Le && (re = Be, Be = ve[re]), t($e, re, Ve(Be, He, nr, re, ve, ce));
    }), $e;
  }
  return gi = Ve, gi;
}
var vi, Ed;
function Ry() {
  if (Ed) return vi;
  Ed = 1;
  var e = _g(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return vi = t, vi;
}
var mi, Rd;
function Dl() {
  if (Rd) return mi;
  Rd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return mi = e, mi;
}
var yi, xd;
function xy() {
  if (xd) return yi;
  xd = 1;
  function e(r) {
    return function(t, n, a) {
      for (var s = -1, i = Object(t), o = a(t), l = o.length; l--; ) {
        var d = o[r ? l : ++s];
        if (n(i[d], d, i) === !1)
          break;
      }
      return t;
    };
  }
  return yi = e, yi;
}
var bi, Pd;
function Fl() {
  if (Pd) return bi;
  Pd = 1;
  var e = xy(), r = e();
  return bi = r, bi;
}
var wi, Ad;
function Ll() {
  if (Ad) return wi;
  Ad = 1;
  var e = Fl(), r = Lr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return wi = t, wi;
}
var _i, Od;
function Py() {
  if (Od) return _i;
  Od = 1;
  var e = Rr();
  function r(t, n) {
    return function(a, s) {
      if (a == null)
        return a;
      if (!e(a))
        return t(a, s);
      for (var i = a.length, o = n ? i : -1, l = Object(a); (n ? o-- : ++o < i) && s(l[o], o, l) !== !1; )
        ;
      return a;
    };
  }
  return _i = r, _i;
}
var Ii, Nd;
function rn() {
  if (Nd) return Ii;
  Nd = 1;
  var e = Ll(), r = Py(), t = r(e);
  return Ii = t, Ii;
}
var Ci, $d;
function Vr() {
  if ($d) return Ci;
  $d = 1;
  function e(r) {
    return r;
  }
  return Ci = e, Ci;
}
var Si, Md;
function Ig() {
  if (Md) return Si;
  Md = 1;
  var e = Vr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return Si = r, Si;
}
var qi, Dd;
function Cg() {
  if (Dd) return qi;
  Dd = 1;
  var e = xl(), r = rn(), t = Ig(), n = We();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return qi = a, qi;
}
var ki, Fd;
function Sg() {
  return Fd || (Fd = 1, ki = Cg()), ki;
}
var Ti, Ld;
function Ay() {
  if (Ld) return Ti;
  Ld = 1;
  var e = rn();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return Ti = r, Ti;
}
var Ei, jd;
function Oy() {
  if (jd) return Ei;
  jd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return Ei = r, Ei;
}
var Ri, zd;
function Ny() {
  if (zd) return Ri;
  zd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Ri = e, Ri;
}
var xi, Bd;
function qg() {
  if (Bd) return xi;
  Bd = 1;
  var e = Rl(), r = Oy(), t = Ny();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, xi = n, xi;
}
var Pi, Ud;
function $y() {
  if (Ud) return Pi;
  Ud = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Pi = e, Pi;
}
var Ai, Gd;
function kg() {
  if (Gd) return Ai;
  Gd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ai = e, Ai;
}
var Oi, Kd;
function Tg() {
  if (Kd) return Oi;
  Kd = 1;
  var e = qg(), r = $y(), t = kg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, m = o.length;
    if (v != m && !(p && m > v))
      return !1;
    var g = f.get(i), y = f.get(o);
    if (g && y)
      return g == o && y == i;
    var P = -1, k = !0, F = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++P < v; ) {
      var U = i[P], S = o[P];
      if (d)
        var b = p ? d(S, U, P, o, i, f) : d(U, S, P, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        k = !1;
        break;
      }
      if (F) {
        if (!r(o, function(q, $) {
          if (!t(F, $) && (U === q || c(U, q, l, d, f)))
            return F.push($);
        })) {
          k = !1;
          break;
        }
      } else if (!(U === S || c(U, S, l, d, f))) {
        k = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), k;
  }
  return Oi = s, Oi;
}
var Ni, Vd;
function My() {
  if (Vd) return Ni;
  Vd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ni = e, Ni;
}
var $i, Hd;
function jl() {
  if (Hd) return $i;
  Hd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return $i = e, $i;
}
var Mi, Wd;
function Dy() {
  if (Wd) return Mi;
  Wd = 1;
  var e = Zr(), r = mg(), t = Xr(), n = Tg(), a = My(), s = jl(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", m = "[object Set]", g = "[object String]", y = "[object Symbol]", P = "[object ArrayBuffer]", k = "[object DataView]", F = e ? e.prototype : void 0, U = F ? F.valueOf : void 0;
  function S(b, q, $, J, H, z, ne) {
    switch ($) {
      case k:
        if (b.byteLength != q.byteLength || b.byteOffset != q.byteOffset)
          return !1;
        b = b.buffer, q = q.buffer;
      case P:
        return !(b.byteLength != q.byteLength || !z(new r(b), new r(q)));
      case l:
      case d:
      case p:
        return t(+b, +q);
      case c:
        return b.name == q.name && b.message == q.message;
      case v:
      case g:
        return b == q + "";
      case f:
        var pe = a;
      case m:
        var Ie = J & i;
        if (pe || (pe = s), b.size != q.size && !Ie)
          return !1;
        var M = ne.get(b);
        if (M)
          return M == q;
        J |= o, ne.set(b, q);
        var Z = n(pe(b), pe(q), J, H, z, ne);
        return ne.delete(b), Z;
      case y:
        if (U)
          return U.call(b) == U.call(q);
    }
    return !1;
  }
  return Mi = S, Mi;
}
var Di, Qd;
function Fy() {
  if (Qd) return Di;
  Qd = 1;
  var e = gg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, m = e(i), g = m.length;
    if (v != g && !f)
      return !1;
    for (var y = v; y--; ) {
      var P = p[y];
      if (!(f ? P in i : n.call(i, P)))
        return !1;
    }
    var k = c.get(s), F = c.get(i);
    if (k && F)
      return k == i && F == s;
    var U = !0;
    c.set(s, i), c.set(i, s);
    for (var S = f; ++y < v; ) {
      P = p[y];
      var b = s[P], q = i[P];
      if (l)
        var $ = f ? l(q, b, P, i, s, c) : l(b, q, P, s, i, c);
      if (!($ === void 0 ? b === q || d(b, q, o, l, c) : $)) {
        U = !1;
        break;
      }
      S || (S = P == "constructor");
    }
    if (U && !S) {
      var J = s.constructor, H = i.constructor;
      J != H && "constructor" in s && "constructor" in i && !(typeof J == "function" && J instanceof J && typeof H == "function" && H instanceof H) && (U = !1);
    }
    return c.delete(s), c.delete(i), U;
  }
  return Di = a, Di;
}
var Fi, Yd;
function Ly() {
  if (Yd) return Fi;
  Yd = 1;
  var e = Wt(), r = Tg(), t = Dy(), n = Fy(), a = rt(), s = We(), i = et(), o = _t(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function m(g, y, P, k, F, U) {
    var S = s(g), b = s(y), q = S ? c : a(g), $ = b ? c : a(y);
    q = q == d ? f : q, $ = $ == d ? f : $;
    var J = q == f, H = $ == f, z = q == $;
    if (z && i(g)) {
      if (!i(y))
        return !1;
      S = !0, J = !1;
    }
    if (z && !J)
      return U || (U = new e()), S || o(g) ? r(g, y, P, k, F, U) : t(g, y, q, P, k, F, U);
    if (!(P & l)) {
      var ne = J && v.call(g, "__wrapped__"), pe = H && v.call(y, "__wrapped__");
      if (ne || pe) {
        var Ie = ne ? g.value() : g, M = pe ? y.value() : y;
        return U || (U = new e()), F(Ie, M, P, k, U);
      }
    }
    return z ? (U || (U = new e()), n(g, y, P, k, F, U)) : !1;
  }
  return Fi = m, Fi;
}
var Li, Jd;
function Eg() {
  if (Jd) return Li;
  Jd = 1;
  var e = Ly(), r = _r();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Li = t, Li;
}
var ji, Xd;
function jy() {
  if (Xd) return ji;
  Xd = 1;
  var e = Wt(), r = Eg(), t = 1, n = 2;
  function a(s, i, o, l) {
    var d = o.length, c = d, f = !l;
    if (s == null)
      return !c;
    for (s = Object(s); d--; ) {
      var p = o[d];
      if (f && p[2] ? p[1] !== s[p[0]] : !(p[0] in s))
        return !1;
    }
    for (; ++d < c; ) {
      p = o[d];
      var v = p[0], m = s[v], g = p[1];
      if (f && p[2]) {
        if (m === void 0 && !(v in s))
          return !1;
      } else {
        var y = new e();
        if (l)
          var P = l(m, g, v, s, i, y);
        if (!(P === void 0 ? r(g, m, t | n, l, y) : P))
          return !1;
      }
    }
    return !0;
  }
  return ji = a, ji;
}
var zi, Zd;
function Rg() {
  if (Zd) return zi;
  Zd = 1;
  var e = pr();
  function r(t) {
    return t === t && !e(t);
  }
  return zi = r, zi;
}
var Bi, ef;
function zy() {
  if (ef) return Bi;
  ef = 1;
  var e = Rg(), r = Lr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Bi = t, Bi;
}
var Ui, rf;
function xg() {
  if (rf) return Ui;
  rf = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ui = e, Ui;
}
var Gi, tf;
function By() {
  if (tf) return Gi;
  tf = 1;
  var e = jy(), r = zy(), t = xg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Gi = n, Gi;
}
var Ki, nf;
function tt() {
  if (nf) return Ki;
  nf = 1;
  var e = Ur(), r = _r(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ki = n, Ki;
}
var Vi, af;
function zl() {
  if (af) return Vi;
  af = 1;
  var e = We(), r = tt(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Vi = a, Vi;
}
var Hi, sf;
function Uy() {
  if (sf) return Hi;
  sf = 1;
  var e = Rl(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var s = function() {
      var i = arguments, o = a ? a.apply(this, i) : i[0], l = s.cache;
      if (l.has(o))
        return l.get(o);
      var d = n.apply(this, i);
      return s.cache = l.set(o, d) || l, d;
    };
    return s.cache = new (t.Cache || e)(), s;
  }
  return t.Cache = e, Hi = t, Hi;
}
var Wi, of;
function Gy() {
  if (of) return Wi;
  of = 1;
  var e = Uy(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Wi = t, Wi;
}
var Qi, lf;
function Ky() {
  if (lf) return Qi;
  lf = 1;
  var e = Gy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return Qi = n, Qi;
}
var Yi, uf;
function tn() {
  if (uf) return Yi;
  uf = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Yi = e, Yi;
}
var Ji, cf;
function Vy() {
  if (cf) return Ji;
  cf = 1;
  var e = Zr(), r = tn(), t = We(), n = tt(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
  function i(o) {
    if (typeof o == "string")
      return o;
    if (t(o))
      return r(o, i) + "";
    if (n(o))
      return s ? s.call(o) : "";
    var l = o + "";
    return l == "0" && 1 / o == -1 / 0 ? "-0" : l;
  }
  return Ji = i, Ji;
}
var Xi, df;
function Pg() {
  if (df) return Xi;
  df = 1;
  var e = Vy();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Xi = r, Xi;
}
var Zi, ff;
function nn() {
  if (ff) return Zi;
  ff = 1;
  var e = We(), r = zl(), t = Ky(), n = Pg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Zi = a, Zi;
}
var es, hf;
function It() {
  if (hf) return es;
  hf = 1;
  var e = tt();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return es = r, es;
}
var rs, pf;
function an() {
  if (pf) return rs;
  pf = 1;
  var e = nn(), r = It();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return rs = t, rs;
}
var ts, gf;
function Hy() {
  if (gf) return ts;
  gf = 1;
  var e = an();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return ts = r, ts;
}
var ns, vf;
function Wy() {
  if (vf) return ns;
  vf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return ns = e, ns;
}
var as, mf;
function Ag() {
  if (mf) return as;
  mf = 1;
  var e = nn(), r = wt(), t = We(), n = Jt(), a = Pl(), s = It();
  function i(o, l, d) {
    l = e(l, o);
    for (var c = -1, f = l.length, p = !1; ++c < f; ) {
      var v = s(l[c]);
      if (!(p = o != null && d(o, v)))
        break;
      o = o[v];
    }
    return p || ++c != f ? p : (f = o == null ? 0 : o.length, !!f && a(f) && n(v, f) && (t(o) || r(o)));
  }
  return as = i, as;
}
var is, yf;
function Og() {
  if (yf) return is;
  yf = 1;
  var e = Wy(), r = Ag();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return is = t, is;
}
var ss, bf;
function Qy() {
  if (bf) return ss;
  bf = 1;
  var e = Eg(), r = Hy(), t = Og(), n = zl(), a = Rg(), s = xg(), i = It(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return ss = d, ss;
}
var os, wf;
function Ng() {
  if (wf) return os;
  wf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return os = e, os;
}
var ls, _f;
function Yy() {
  if (_f) return ls;
  _f = 1;
  var e = an();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return ls = r, ls;
}
var us, If;
function Jy() {
  if (If) return us;
  If = 1;
  var e = Ng(), r = Yy(), t = zl(), n = It();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return us = a, us;
}
var cs, Cf;
function xr() {
  if (Cf) return cs;
  Cf = 1;
  var e = By(), r = Qy(), t = Vr(), n = We(), a = Jy();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return cs = s, cs;
}
var ds, Sf;
function $g() {
  if (Sf) return ds;
  Sf = 1;
  var e = dg(), r = Ay(), t = xr(), n = We();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ds = a, ds;
}
var fs, qf;
function Xy() {
  if (qf) return fs;
  qf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return fs = t, fs;
}
var hs, kf;
function Mg() {
  if (kf) return hs;
  kf = 1;
  var e = Xy(), r = Ag();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return hs = t, hs;
}
var ps, Tf;
function Zy() {
  if (Tf) return ps;
  Tf = 1;
  var e = Ol(), r = rt(), t = wt(), n = We(), a = Rr(), s = et(), i = Zt(), o = _t(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var m = r(v);
    if (m == l || m == d)
      return !v.size;
    if (i(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return ps = p, ps;
}
var gs, Ef;
function Dg() {
  if (Ef) return gs;
  Ef = 1;
  function e(r) {
    return r === void 0;
  }
  return gs = e, gs;
}
var vs, Rf;
function Fg() {
  if (Rf) return vs;
  Rf = 1;
  var e = rn(), r = Rr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return vs = t, vs;
}
var ms, xf;
function Lg() {
  if (xf) return ms;
  xf = 1;
  var e = tn(), r = xr(), t = Fg(), n = We();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ms = a, ms;
}
var ys, Pf;
function eb() {
  if (Pf) return ys;
  Pf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return ys = e, ys;
}
var bs, Af;
function rb() {
  if (Af) return bs;
  Af = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return bs = e, bs;
}
var ws, Of;
function jg() {
  if (Of) return ws;
  Of = 1;
  var e = eb(), r = rn(), t = xr(), n = rb(), a = We();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return ws = s, ws;
}
var _s, Nf;
function tb() {
  if (Nf) return _s;
  Nf = 1;
  var e = Ur(), r = We(), t = _r(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return _s = a, _s;
}
var Is, $f;
function nb() {
  if ($f) return Is;
  $f = 1;
  var e = Ng(), r = e("length");
  return Is = r, Is;
}
var Cs, Mf;
function ab() {
  if (Mf) return Cs;
  Mf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return Cs = l, Cs;
}
var Ss, Df;
function ib() {
  if (Df) return Ss;
  Df = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", m = d + "?", g = "[" + s + "]?", y = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + m + ")*", P = g + m + y, k = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", F = RegExp(l + "(?=" + l + ")|" + k + P, "g");
  function U(S) {
    for (var b = F.lastIndex = 0; F.test(S); )
      ++b;
    return b;
  }
  return Ss = U, Ss;
}
var qs, Ff;
function sb() {
  if (Ff) return qs;
  Ff = 1;
  var e = nb(), r = ab(), t = ib();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return qs = n, qs;
}
var ks, Lf;
function ob() {
  if (Lf) return ks;
  Lf = 1;
  var e = Ol(), r = rt(), t = Rr(), n = tb(), a = sb(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return ks = o, ks;
}
var Ts, jf;
function lb() {
  if (jf) return Ts;
  jf = 1;
  var e = xl(), r = bg(), t = Ll(), n = xr(), a = en(), s = We(), i = et(), o = yt(), l = pr(), d = _t();
  function c(f, p, v) {
    var m = s(f), g = m || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var y = f && f.constructor;
      g ? v = m ? new y() : [] : l(f) ? v = o(y) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(P, k, F) {
      return p(v, P, k, F);
    }), v;
  }
  return Ts = c, Ts;
}
var Es, zf;
function ub() {
  if (zf) return Es;
  zf = 1;
  var e = Zr(), r = wt(), t = We(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return Es = a, Es;
}
var Rs, Bf;
function Bl() {
  if (Bf) return Rs;
  Bf = 1;
  var e = $l(), r = ub();
  function t(n, a, s, i, o) {
    var l = -1, d = n.length;
    for (s || (s = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && s(c) ? a > 1 ? t(c, a - 1, s, i, o) : e(o, c) : i || (o[o.length] = c);
    }
    return o;
  }
  return Rs = t, Rs;
}
var xs, Uf;
function cb() {
  if (Uf) return xs;
  Uf = 1;
  function e(r, t, n) {
    switch (n.length) {
      case 0:
        return r.call(t);
      case 1:
        return r.call(t, n[0]);
      case 2:
        return r.call(t, n[0], n[1]);
      case 3:
        return r.call(t, n[0], n[1], n[2]);
    }
    return r.apply(t, n);
  }
  return xs = e, xs;
}
var Ps, Gf;
function zg() {
  if (Gf) return Ps;
  Gf = 1;
  var e = cb(), r = Math.max;
  function t(n, a, s) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var i = arguments, o = -1, l = r(i.length - a, 0), d = Array(l); ++o < l; )
        d[o] = i[a + o];
      o = -1;
      for (var c = Array(a + 1); ++o < a; )
        c[o] = i[o];
      return c[a] = s(d), e(n, this, c);
    };
  }
  return Ps = t, Ps;
}
var As, Kf;
function db() {
  if (Kf) return As;
  Kf = 1;
  var e = Dl(), r = sg(), t = Vr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return As = n, As;
}
var Os, Vf;
function fb() {
  if (Vf) return Os;
  Vf = 1;
  var e = 800, r = 16, t = Date.now;
  function n(a) {
    var s = 0, i = 0;
    return function() {
      var o = t(), l = r - (o - i);
      if (i = o, l > 0) {
        if (++s >= e)
          return arguments[0];
      } else
        s = 0;
      return a.apply(void 0, arguments);
    };
  }
  return Os = n, Os;
}
var Ns, Hf;
function Bg() {
  if (Hf) return Ns;
  Hf = 1;
  var e = db(), r = fb(), t = r(e);
  return Ns = t, Ns;
}
var $s, Wf;
function sn() {
  if (Wf) return $s;
  Wf = 1;
  var e = Vr(), r = zg(), t = Bg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return $s = n, $s;
}
var Ms, Qf;
function Ug() {
  if (Qf) return Ms;
  Qf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Ms = e, Ms;
}
var Ds, Yf;
function hb() {
  if (Yf) return Ds;
  Yf = 1;
  function e(r) {
    return r !== r;
  }
  return Ds = e, Ds;
}
var Fs, Jf;
function pb() {
  if (Jf) return Fs;
  Jf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Fs = e, Fs;
}
var Ls, Xf;
function gb() {
  if (Xf) return Ls;
  Xf = 1;
  var e = Ug(), r = hb(), t = pb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Ls = n, Ls;
}
var js, Zf;
function vb() {
  if (Zf) return js;
  Zf = 1;
  var e = gb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return js = r, js;
}
var zs, eh;
function mb() {
  if (eh) return zs;
  eh = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return zs = e, zs;
}
var Bs, rh;
function yb() {
  if (rh) return Bs;
  rh = 1;
  function e() {
  }
  return Bs = e, Bs;
}
var Us, th;
function bb() {
  if (th) return Us;
  th = 1;
  var e = vg(), r = yb(), t = jl(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Us = a, Us;
}
var Gs, nh;
function wb() {
  if (nh) return Gs;
  nh = 1;
  var e = qg(), r = vb(), t = mb(), n = kg(), a = bb(), s = jl(), i = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, m = !0, g = [], y = g;
    if (c)
      m = !1, p = t;
    else if (v >= i) {
      var P = d ? null : a(l);
      if (P)
        return s(P);
      m = !1, p = n, y = new e();
    } else
      y = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var k = l[f], F = d ? d(k) : k;
        if (k = c || k !== 0 ? k : 0, m && F === F) {
          for (var U = y.length; U--; )
            if (y[U] === F)
              continue e;
          d && y.push(F), g.push(k);
        } else p(y, F, c) || (y !== g && y.push(F), g.push(k));
      }
    return g;
  }
  return Gs = o, Gs;
}
var Ks, ah;
function Gg() {
  if (ah) return Ks;
  ah = 1;
  var e = Rr(), r = _r();
  function t(n) {
    return r(n) && e(n);
  }
  return Ks = t, Ks;
}
var Vs, ih;
function _b() {
  if (ih) return Vs;
  ih = 1;
  var e = Bl(), r = sn(), t = wb(), n = Gg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Vs = a, Vs;
}
var Hs, sh;
function Ib() {
  if (sh) return Hs;
  sh = 1;
  var e = tn();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Hs = r, Hs;
}
var Ws, oh;
function Kg() {
  if (oh) return Ws;
  oh = 1;
  var e = Ib(), r = Lr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ws = t, Ws;
}
var Qs, lh;
function gr() {
  if (lh) return Qs;
  lh = 1;
  var e;
  if (typeof Tl == "function")
    try {
      e = {
        clone: Ry(),
        constant: Dl(),
        each: Sg(),
        filter: $g(),
        has: Mg(),
        isArray: We(),
        isEmpty: Zy(),
        isFunction: yt(),
        isUndefined: Dg(),
        keys: Lr(),
        map: Lg(),
        reduce: jg(),
        size: ob(),
        transform: lb(),
        union: _b(),
        values: Kg()
      };
    } catch {
    }
  return e || (e = window._), Qs = e, Qs;
}
var Ys, uh;
function Ul() {
  if (uh) return Ys;
  uh = 1;
  var e = gr();
  Ys = a;
  var r = "\0", t = "\0", n = "";
  function a(c) {
    this._isDirected = e.has(c, "directed") ? c.directed : !0, this._isMultigraph = e.has(c, "multigraph") ? c.multigraph : !1, this._isCompound = e.has(c, "compound") ? c.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  a.prototype._nodeCount = 0, a.prototype._edgeCount = 0, a.prototype.isDirected = function() {
    return this._isDirected;
  }, a.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, a.prototype.isCompound = function() {
    return this._isCompound;
  }, a.prototype.setGraph = function(c) {
    return this._label = c, this;
  }, a.prototype.graph = function() {
    return this._label;
  }, a.prototype.setDefaultNodeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultNodeLabelFn = c, this;
  }, a.prototype.nodeCount = function() {
    return this._nodeCount;
  }, a.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, a.prototype.sources = function() {
    var c = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(c._in[f]);
    });
  }, a.prototype.sinks = function() {
    var c = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(c._out[f]);
    });
  }, a.prototype.setNodes = function(c, f) {
    var p = arguments, v = this;
    return e.each(c, function(m) {
      p.length > 1 ? v.setNode(m, f) : v.setNode(m);
    }), this;
  }, a.prototype.setNode = function(c, f) {
    return e.has(this._nodes, c) ? (arguments.length > 1 && (this._nodes[c] = f), this) : (this._nodes[c] = arguments.length > 1 ? f : this._defaultNodeLabelFn(c), this._isCompound && (this._parent[c] = t, this._children[c] = {}, this._children[t][c] = !0), this._in[c] = {}, this._preds[c] = {}, this._out[c] = {}, this._sucs[c] = {}, ++this._nodeCount, this);
  }, a.prototype.node = function(c) {
    return this._nodes[c];
  }, a.prototype.hasNode = function(c) {
    return e.has(this._nodes, c);
  }, a.prototype.removeNode = function(c) {
    var f = this;
    if (e.has(this._nodes, c)) {
      var p = function(v) {
        f.removeEdge(f._edgeObjs[v]);
      };
      delete this._nodes[c], this._isCompound && (this._removeFromParentsChildList(c), delete this._parent[c], e.each(this.children(c), function(v) {
        f.setParent(v);
      }), delete this._children[c]), e.each(e.keys(this._in[c]), p), delete this._in[c], delete this._preds[c], e.each(e.keys(this._out[c]), p), delete this._out[c], delete this._sucs[c], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(c, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = t;
    else {
      f += "";
      for (var p = f; !e.isUndefined(p); p = this.parent(p))
        if (p === c)
          throw new Error("Setting " + f + " as parent of " + c + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(c), this._removeFromParentsChildList(c), this._parent[c] = f, this._children[f][c] = !0, this;
  }, a.prototype._removeFromParentsChildList = function(c) {
    delete this._children[this._parent[c]][c];
  }, a.prototype.parent = function(c) {
    if (this._isCompound) {
      var f = this._parent[c];
      if (f !== t)
        return f;
    }
  }, a.prototype.children = function(c) {
    if (e.isUndefined(c) && (c = t), this._isCompound) {
      var f = this._children[c];
      if (f)
        return e.keys(f);
    } else {
      if (c === t)
        return this.nodes();
      if (this.hasNode(c))
        return [];
    }
  }, a.prototype.predecessors = function(c) {
    var f = this._preds[c];
    if (f)
      return e.keys(f);
  }, a.prototype.successors = function(c) {
    var f = this._sucs[c];
    if (f)
      return e.keys(f);
  }, a.prototype.neighbors = function(c) {
    var f = this.predecessors(c);
    if (f)
      return e.union(f, this.successors(c));
  }, a.prototype.isLeaf = function(c) {
    var f;
    return this.isDirected() ? f = this.successors(c) : f = this.neighbors(c), f.length === 0;
  }, a.prototype.filterNodes = function(c) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var p = this;
    e.each(this._nodes, function(g, y) {
      c(y) && f.setNode(y, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, p.edge(g));
    });
    var v = {};
    function m(g) {
      var y = p.parent(g);
      return y === void 0 || f.hasNode(y) ? (v[g] = y, y) : y in v ? v[y] : m(y);
    }
    return this._isCompound && e.each(f.nodes(), function(g) {
      f.setParent(g, m(g));
    }), f;
  }, a.prototype.setDefaultEdgeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultEdgeLabelFn = c, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(c, f) {
    var p = this, v = arguments;
    return e.reduce(c, function(m, g) {
      return v.length > 1 ? p.setEdge(m, g, f) : p.setEdge(m, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var c, f, p, v, m = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (c = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], m = !0)) : (c = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], m = !0)), c = "" + c, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var y = o(this._isDirected, c, f, p);
    if (e.has(this._edgeLabels, y))
      return m && (this._edgeLabels[y] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(c), this.setNode(f), this._edgeLabels[y] = m ? v : this._defaultEdgeLabelFn(c, f, p);
    var P = l(this._isDirected, c, f, p);
    return c = P.v, f = P.w, Object.freeze(P), this._edgeObjs[y] = P, s(this._preds[f], c), s(this._sucs[c], f), this._in[f][y] = P, this._out[c][y] = P, this._edgeCount++, this;
  }, a.prototype.edge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p), m = this._edgeObjs[v];
    return m && (c = m.v, f = m.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], c), i(this._sucs[c], f), delete this._in[f][v], delete this._out[c][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(c, f) {
    var p = this._in[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(c, f) {
    var p = this._out[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.w === f;
      }) : v;
    }
  }, a.prototype.nodeEdges = function(c, f) {
    var p = this.inEdges(c, f);
    if (p)
      return p.concat(this.outEdges(c, f));
  };
  function s(c, f) {
    c[f] ? c[f]++ : c[f] = 1;
  }
  function i(c, f) {
    --c[f] || delete c[f];
  }
  function o(c, f, p, v) {
    var m = "" + f, g = "" + p;
    if (!c && m > g) {
      var y = m;
      m = g, g = y;
    }
    return m + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function l(c, f, p, v) {
    var m = "" + f, g = "" + p;
    if (!c && m > g) {
      var y = m;
      m = g, g = y;
    }
    var P = { v: m, w: g };
    return v && (P.name = v), P;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Ys;
}
var Js, ch;
function Cb() {
  return ch || (ch = 1, Js = "2.1.8"), Js;
}
var Xs, dh;
function Sb() {
  return dh || (dh = 1, Xs = {
    Graph: Ul(),
    version: Cb()
  }), Xs;
}
var Zs, fh;
function qb() {
  if (fh) return Zs;
  fh = 1;
  var e = gr(), r = Ul();
  Zs = {
    write: t,
    read: s
  };
  function t(i) {
    var o = {
      options: {
        directed: i.isDirected(),
        multigraph: i.isMultigraph(),
        compound: i.isCompound()
      },
      nodes: n(i),
      edges: a(i)
    };
    return e.isUndefined(i.graph()) || (o.value = e.clone(i.graph())), o;
  }
  function n(i) {
    return e.map(i.nodes(), function(o) {
      var l = i.node(o), d = i.parent(o), c = { v: o };
      return e.isUndefined(l) || (c.value = l), e.isUndefined(d) || (c.parent = d), c;
    });
  }
  function a(i) {
    return e.map(i.edges(), function(o) {
      var l = i.edge(o), d = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (d.name = o.name), e.isUndefined(l) || (d.value = l), d;
    });
  }
  function s(i) {
    var o = new r(i.options).setGraph(i.value);
    return e.each(i.nodes, function(l) {
      o.setNode(l.v, l.value), l.parent && o.setParent(l.v, l.parent);
    }), e.each(i.edges, function(l) {
      o.setEdge({ v: l.v, w: l.w, name: l.name }, l.value);
    }), o;
  }
  return Zs;
}
var eo, hh;
function kb() {
  if (hh) return eo;
  hh = 1;
  var e = gr();
  eo = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return eo;
}
var ro, ph;
function Vg() {
  if (ph) return ro;
  ph = 1;
  var e = gr();
  ro = r;
  function r() {
    this._arr = [], this._keyIndices = {};
  }
  return r.prototype.size = function() {
    return this._arr.length;
  }, r.prototype.keys = function() {
    return this._arr.map(function(t) {
      return t.key;
    });
  }, r.prototype.has = function(t) {
    return e.has(this._keyIndices, t);
  }, r.prototype.priority = function(t) {
    var n = this._keyIndices[t];
    if (n !== void 0)
      return this._arr[n].priority;
  }, r.prototype.min = function() {
    if (this.size() === 0)
      throw new Error("Queue underflow");
    return this._arr[0].key;
  }, r.prototype.add = function(t, n) {
    var a = this._keyIndices;
    if (t = String(t), !e.has(a, t)) {
      var s = this._arr, i = s.length;
      return a[t] = i, s.push({ key: t, priority: n }), this._decrease(i), !0;
    }
    return !1;
  }, r.prototype.removeMin = function() {
    this._swap(0, this._arr.length - 1);
    var t = this._arr.pop();
    return delete this._keyIndices[t.key], this._heapify(0), t.key;
  }, r.prototype.decrease = function(t, n) {
    var a = this._keyIndices[t];
    if (n > this._arr[a].priority)
      throw new Error("New priority is greater than current priority. Key: " + t + " Old: " + this._arr[a].priority + " New: " + n);
    this._arr[a].priority = n, this._decrease(a);
  }, r.prototype._heapify = function(t) {
    var n = this._arr, a = 2 * t, s = a + 1, i = t;
    a < n.length && (i = n[a].priority < n[i].priority ? a : i, s < n.length && (i = n[s].priority < n[i].priority ? s : i), i !== t && (this._swap(t, i), this._heapify(i)));
  }, r.prototype._decrease = function(t) {
    for (var n = this._arr, a = n[t].priority, s; t !== 0 && (s = t >> 1, !(n[s].priority < a)); )
      this._swap(t, s), t = s;
  }, r.prototype._swap = function(t, n) {
    var a = this._arr, s = this._keyIndices, i = a[t], o = a[n];
    a[t] = o, a[n] = i, s[o.key] = t, s[i.key] = n;
  }, ro;
}
var to, gh;
function Hg() {
  if (gh) return to;
  gh = 1;
  var e = gr(), r = Vg();
  to = n;
  var t = e.constant(1);
  function n(s, i, o, l) {
    return a(
      s,
      String(i),
      o || t,
      l || function(d) {
        return s.outEdges(d);
      }
    );
  }
  function a(s, i, o, l) {
    var d = {}, c = new r(), f, p, v = function(m) {
      var g = m.v !== f ? m.v : m.w, y = d[g], P = o(m), k = p.distance + P;
      if (P < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + m + " Weight: " + P);
      k < y.distance && (y.distance = k, y.predecessor = f, c.decrease(g, k));
    };
    for (s.nodes().forEach(function(m) {
      var g = m === i ? 0 : Number.POSITIVE_INFINITY;
      d[m] = { distance: g }, c.add(m, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return to;
}
var no, vh;
function Tb() {
  if (vh) return no;
  vh = 1;
  var e = Hg(), r = gr();
  no = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return no;
}
var ao, mh;
function Wg() {
  if (mh) return ao;
  mh = 1;
  var e = gr();
  ao = r;
  function r(t) {
    var n = 0, a = [], s = {}, i = [];
    function o(l) {
      var d = s[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(l), t.successors(l).forEach(function(p) {
        e.has(s, p) ? s[p].onStack && (d.lowlink = Math.min(d.lowlink, s[p].index)) : (o(p), d.lowlink = Math.min(d.lowlink, s[p].lowlink));
      }), d.lowlink === d.index) {
        var c = [], f;
        do
          f = a.pop(), s[f].onStack = !1, c.push(f);
        while (l !== f);
        i.push(c);
      }
    }
    return t.nodes().forEach(function(l) {
      e.has(s, l) || o(l);
    }), i;
  }
  return ao;
}
var io, yh;
function Eb() {
  if (yh) return io;
  yh = 1;
  var e = gr(), r = Wg();
  io = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return io;
}
var so, bh;
function Rb() {
  if (bh) return so;
  bh = 1;
  var e = gr();
  so = t;
  var r = e.constant(1);
  function t(a, s, i) {
    return n(
      a,
      s || r,
      i || function(o) {
        return a.outEdges(o);
      }
    );
  }
  function n(a, s, i) {
    var o = {}, l = a.nodes();
    return l.forEach(function(d) {
      o[d] = {}, o[d][d] = { distance: 0 }, l.forEach(function(c) {
        d !== c && (o[d][c] = { distance: Number.POSITIVE_INFINITY });
      }), i(d).forEach(function(c) {
        var f = c.v === d ? c.w : c.v, p = s(c);
        o[d][f] = { distance: p, predecessor: d };
      });
    }), l.forEach(function(d) {
      var c = o[d];
      l.forEach(function(f) {
        var p = o[f];
        l.forEach(function(v) {
          var m = p[d], g = c[v], y = p[v], P = m.distance + g.distance;
          P < y.distance && (y.distance = P, y.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return so;
}
var oo, wh;
function Qg() {
  if (wh) return oo;
  wh = 1;
  var e = gr();
  oo = r, r.CycleException = t;
  function r(n) {
    var a = {}, s = {}, i = [];
    function o(l) {
      if (e.has(s, l))
        throw new t();
      e.has(a, l) || (s[l] = !0, a[l] = !0, e.each(n.predecessors(l), o), delete s[l], i.push(l));
    }
    if (e.each(n.sinks(), o), e.size(a) !== n.nodeCount())
      throw new t();
    return i;
  }
  function t() {
  }
  return t.prototype = new Error(), oo;
}
var lo, _h;
function xb() {
  if (_h) return lo;
  _h = 1;
  var e = Qg();
  lo = r;
  function r(t) {
    try {
      e(t);
    } catch (n) {
      if (n instanceof e.CycleException)
        return !1;
      throw n;
    }
    return !0;
  }
  return lo;
}
var uo, Ih;
function Yg() {
  if (Ih) return uo;
  Ih = 1;
  var e = gr();
  uo = r;
  function r(n, a, s) {
    e.isArray(a) || (a = [a]);
    var i = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], l = {};
    return e.each(a, function(d) {
      if (!n.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      t(n, d, s === "post", l, i, o);
    }), o;
  }
  function t(n, a, s, i, o, l) {
    e.has(i, a) || (i[a] = !0, s || l.push(a), e.each(o(a), function(d) {
      t(n, d, s, i, o, l);
    }), s && l.push(a));
  }
  return uo;
}
var co, Ch;
function Pb() {
  if (Ch) return co;
  Ch = 1;
  var e = Yg();
  co = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return co;
}
var fo, Sh;
function Ab() {
  if (Sh) return fo;
  Sh = 1;
  var e = Yg();
  fo = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return fo;
}
var ho, qh;
function Ob() {
  if (qh) return ho;
  qh = 1;
  var e = gr(), r = Ul(), t = Vg();
  ho = n;
  function n(a, s) {
    var i = new r(), o = {}, l = new t(), d;
    function c(p) {
      var v = p.v === d ? p.w : p.v, m = l.priority(v);
      if (m !== void 0) {
        var g = s(p);
        g < m && (o[v] = d, l.decrease(v, g));
      }
    }
    if (a.nodeCount() === 0)
      return i;
    e.each(a.nodes(), function(p) {
      l.add(p, Number.POSITIVE_INFINITY), i.setNode(p);
    }), l.decrease(a.nodes()[0], 0);
    for (var f = !1; l.size() > 0; ) {
      if (d = l.removeMin(), e.has(o, d))
        i.setEdge(d, o[d]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + a);
        f = !0;
      }
      a.nodeEdges(d).forEach(c);
    }
    return i;
  }
  return ho;
}
var po, kh;
function Nb() {
  return kh || (kh = 1, po = {
    components: kb(),
    dijkstra: Hg(),
    dijkstraAll: Tb(),
    findCycles: Eb(),
    floydWarshall: Rb(),
    isAcyclic: xb(),
    postorder: Pb(),
    preorder: Ab(),
    prim: Ob(),
    tarjan: Wg(),
    topsort: Qg()
  }), po;
}
var go, Th;
function $b() {
  if (Th) return go;
  Th = 1;
  var e = Sb();
  return go = {
    Graph: e.Graph,
    json: qb(),
    alg: Nb(),
    version: e.version
  }, go;
}
var jt;
if (typeof Tl == "function")
  try {
    jt = $b();
  } catch {
  }
jt || (jt = window.graphlib);
var yr = jt, vo, Eh;
function Mb() {
  if (Eh) return vo;
  Eh = 1;
  var e = _g(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return vo = n, vo;
}
var mo, Rh;
function on() {
  if (Rh) return mo;
  Rh = 1;
  var e = Xr(), r = Rr(), t = Jt(), n = pr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return mo = a, mo;
}
var yo, xh;
function Db() {
  if (xh) return yo;
  xh = 1;
  var e = sn(), r = Xr(), t = on(), n = Kr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), m = -1, g = v.length; ++m < g; ) {
        var y = v[m], P = o[y];
        (P === void 0 || r(P, a[y]) && !s.call(o, y)) && (o[y] = p[y]);
      }
    return o;
  });
  return yo = i, yo;
}
var bo, Ph;
function Fb() {
  if (Ph) return bo;
  Ph = 1;
  var e = xr(), r = Rr(), t = Lr();
  function n(a) {
    return function(s, i, o) {
      var l = Object(s);
      if (!r(s)) {
        var d = e(i, 3);
        s = t(s), i = function(f) {
          return d(l[f], f, l);
        };
      }
      var c = a(s, i, o);
      return c > -1 ? l[d ? s[c] : c] : void 0;
    };
  }
  return bo = n, bo;
}
var wo, Ah;
function Lb() {
  if (Ah) return wo;
  Ah = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return wo = r, wo;
}
var _o, Oh;
function jb() {
  if (Oh) return _o;
  Oh = 1;
  var e = Lb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return _o = t, _o;
}
var Io, Nh;
function zb() {
  if (Nh) return Io;
  Nh = 1;
  var e = jb(), r = pr(), t = tt(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
  function l(d) {
    if (typeof d == "number")
      return d;
    if (t(d))
      return n;
    if (r(d)) {
      var c = typeof d.valueOf == "function" ? d.valueOf() : d;
      d = r(c) ? c + "" : c;
    }
    if (typeof d != "string")
      return d === 0 ? d : +d;
    d = e(d);
    var f = s.test(d);
    return f || i.test(d) ? o(d.slice(2), f ? 2 : 8) : a.test(d) ? n : +d;
  }
  return Io = l, Io;
}
var Co, $h;
function Jg() {
  if ($h) return Co;
  $h = 1;
  var e = zb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return Co = n, Co;
}
var So, Mh;
function Bb() {
  if (Mh) return So;
  Mh = 1;
  var e = Jg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return So = r, So;
}
var qo, Dh;
function Ub() {
  if (Dh) return qo;
  Dh = 1;
  var e = Ug(), r = xr(), t = Bb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return qo = a, qo;
}
var ko, Fh;
function Gb() {
  if (Fh) return ko;
  Fh = 1;
  var e = Fb(), r = Ub(), t = e(r);
  return ko = t, ko;
}
var To, Lh;
function Xg() {
  if (Lh) return To;
  Lh = 1;
  var e = Bl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return To = r, To;
}
var Eo, jh;
function Kb() {
  if (jh) return Eo;
  jh = 1;
  var e = Fl(), r = Ig(), t = Kr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return Eo = n, Eo;
}
var Ro, zh;
function Vb() {
  if (zh) return Ro;
  zh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return Ro = e, Ro;
}
var xo, Bh;
function Hb() {
  if (Bh) return xo;
  Bh = 1;
  var e = Qt(), r = Ll(), t = xr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return xo = n, xo;
}
var Po, Uh;
function Gl() {
  if (Uh) return Po;
  Uh = 1;
  var e = tt();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return Po = r, Po;
}
var Ao, Gh;
function Wb() {
  if (Gh) return Ao;
  Gh = 1;
  function e(r, t) {
    return r > t;
  }
  return Ao = e, Ao;
}
var Oo, Kh;
function Qb() {
  if (Kh) return Oo;
  Kh = 1;
  var e = Gl(), r = Wb(), t = Vr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Oo = n, Oo;
}
var No, Vh;
function Zg() {
  if (Vh) return No;
  Vh = 1;
  var e = Qt(), r = Xr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return No = t, No;
}
var $o, Hh;
function Yb() {
  if (Hh) return $o;
  Hh = 1;
  var e = Ur(), r = en(), t = _r(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return $o = d, $o;
}
var Mo, Wh;
function ev() {
  if (Wh) return Mo;
  Wh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Mo = e, Mo;
}
var Do, Qh;
function Jb() {
  if (Qh) return Do;
  Qh = 1;
  var e = bt(), r = Kr();
  function t(n) {
    return e(n, r(n));
  }
  return Do = t, Do;
}
var Fo, Yh;
function Xb() {
  if (Yh) return Fo;
  Yh = 1;
  var e = Zg(), r = ug(), t = yg(), n = cg(), a = wg(), s = wt(), i = We(), o = Gg(), l = et(), d = yt(), c = pr(), f = Yb(), p = _t(), v = ev(), m = Jb();
  function g(y, P, k, F, U, S, b) {
    var q = v(y, k), $ = v(P, k), J = b.get($);
    if (J) {
      e(y, k, J);
      return;
    }
    var H = S ? S(q, $, k + "", y, P, b) : void 0, z = H === void 0;
    if (z) {
      var ne = i($), pe = !ne && l($), Ie = !ne && !pe && p($);
      H = $, ne || pe || Ie ? i(q) ? H = q : o(q) ? H = n(q) : pe ? (z = !1, H = r($, !0)) : Ie ? (z = !1, H = t($, !0)) : H = [] : f($) || s($) ? (H = q, s(q) ? H = m(q) : (!c(q) || d(q)) && (H = a($))) : z = !1;
    }
    z && (b.set($, H), U(H, $, F, S, b), b.delete($)), e(y, k, H);
  }
  return Fo = g, Fo;
}
var Lo, Jh;
function Zb() {
  if (Jh) return Lo;
  Jh = 1;
  var e = Wt(), r = Zg(), t = Fl(), n = Xb(), a = pr(), s = Kr(), i = ev();
  function o(l, d, c, f, p) {
    l !== d && t(d, function(v, m) {
      if (p || (p = new e()), a(v))
        n(l, d, m, c, o, f, p);
      else {
        var g = f ? f(i(l, m), v, m + "", l, d, p) : void 0;
        g === void 0 && (g = v), r(l, m, g);
      }
    }, s);
  }
  return Lo = o, Lo;
}
var jo, Xh;
function ew() {
  if (Xh) return jo;
  Xh = 1;
  var e = sn(), r = on();
  function t(n) {
    return e(function(a, s) {
      var i = -1, o = s.length, l = o > 1 ? s[o - 1] : void 0, d = o > 2 ? s[2] : void 0;
      for (l = n.length > 3 && typeof l == "function" ? (o--, l) : void 0, d && r(s[0], s[1], d) && (l = o < 3 ? void 0 : l, o = 1), a = Object(a); ++i < o; ) {
        var c = s[i];
        c && n(a, c, i, l);
      }
      return a;
    });
  }
  return jo = t, jo;
}
var zo, Zh;
function rw() {
  if (Zh) return zo;
  Zh = 1;
  var e = Zb(), r = ew(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return zo = t, zo;
}
var Bo, ep;
function rv() {
  if (ep) return Bo;
  ep = 1;
  function e(r, t) {
    return r < t;
  }
  return Bo = e, Bo;
}
var Uo, rp;
function tw() {
  if (rp) return Uo;
  rp = 1;
  var e = Gl(), r = rv(), t = Vr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Uo = n, Uo;
}
var Go, tp;
function nw() {
  if (tp) return Go;
  tp = 1;
  var e = Gl(), r = xr(), t = rv();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Go = n, Go;
}
var Ko, np;
function aw() {
  if (np) return Ko;
  np = 1;
  var e = mr(), r = function() {
    return e.Date.now();
  };
  return Ko = r, Ko;
}
var Vo, ap;
function iw() {
  if (ap) return Vo;
  ap = 1;
  var e = Yt(), r = nn(), t = Jt(), n = pr(), a = It();
  function s(i, o, l, d) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var c = -1, f = o.length, p = f - 1, v = i; v != null && ++c < f; ) {
      var m = a(o[c]), g = l;
      if (m === "__proto__" || m === "constructor" || m === "prototype")
        return i;
      if (c != p) {
        var y = v[m];
        g = d ? d(y, m, v) : void 0, g === void 0 && (g = n(y) ? y : t(o[c + 1]) ? [] : {});
      }
      e(v, m, g), v = v[m];
    }
    return i;
  }
  return Vo = s, Vo;
}
var Ho, ip;
function sw() {
  if (ip) return Ho;
  ip = 1;
  var e = an(), r = iw(), t = nn();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Ho = n, Ho;
}
var Wo, sp;
function ow() {
  if (sp) return Wo;
  sp = 1;
  var e = sw(), r = Og();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Wo = t, Wo;
}
var Qo, op;
function lw() {
  if (op) return Qo;
  op = 1;
  var e = Xg(), r = zg(), t = Bg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Qo = n, Qo;
}
var Yo, lp;
function uw() {
  if (lp) return Yo;
  lp = 1;
  var e = ow(), r = lw(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Yo = t, Yo;
}
var Jo, up;
function cw() {
  if (up) return Jo;
  up = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Jo = t, Jo;
}
var Xo, cp;
function dw() {
  if (cp) return Xo;
  cp = 1;
  var e = cw(), r = on(), t = Jg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Xo = n, Xo;
}
var Zo, dp;
function fw() {
  if (dp) return Zo;
  dp = 1;
  var e = dw(), r = e();
  return Zo = r, Zo;
}
var el, fp;
function hw() {
  if (fp) return el;
  fp = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return el = e, el;
}
var rl, hp;
function pw() {
  if (hp) return rl;
  hp = 1;
  var e = tt();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, s = t === null, i = t === t, o = e(t), l = n !== void 0, d = n === null, c = n === n, f = e(n);
      if (!d && !f && !o && t > n || o && l && c && !d && !f || s && l && c || !a && c || !i)
        return 1;
      if (!s && !o && !f && t < n || f && a && i && !s && !o || d && a && i || !l && i || !c)
        return -1;
    }
    return 0;
  }
  return rl = r, rl;
}
var tl, pp;
function gw() {
  if (pp) return tl;
  pp = 1;
  var e = pw();
  function r(t, n, a) {
    for (var s = -1, i = t.criteria, o = n.criteria, l = i.length, d = a.length; ++s < l; ) {
      var c = e(i[s], o[s]);
      if (c) {
        if (s >= d)
          return c;
        var f = a[s];
        return c * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return tl = r, tl;
}
var nl, gp;
function vw() {
  if (gp) return nl;
  gp = 1;
  var e = tn(), r = an(), t = xr(), n = Fg(), a = hw(), s = Xt(), i = gw(), o = Vr(), l = We();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(y) {
        return r(y, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var m = n(c, function(g, y, P) {
      var k = e(f, function(F) {
        return F(g);
      });
      return { criteria: k, index: ++v, value: g };
    });
    return a(m, function(g, y) {
      return i(g, y, p);
    });
  }
  return nl = d, nl;
}
var al, vp;
function mw() {
  if (vp) return al;
  vp = 1;
  var e = Bl(), r = vw(), t = sn(), n = on(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return al = a, al;
}
var il, mp;
function yw() {
  if (mp) return il;
  mp = 1;
  var e = Pg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return il = t, il;
}
var sl, yp;
function bw() {
  if (yp) return sl;
  yp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return sl = e, sl;
}
var ol, bp;
function ww() {
  if (bp) return ol;
  bp = 1;
  var e = Yt(), r = bw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return ol = t, ol;
}
var zt;
if (typeof Tl == "function")
  try {
    zt = {
      cloneDeep: Mb(),
      constant: Dl(),
      defaults: Db(),
      each: Sg(),
      filter: $g(),
      find: Gb(),
      flatten: Xg(),
      forEach: Cg(),
      forIn: Kb(),
      has: Mg(),
      isUndefined: Dg(),
      last: Vb(),
      map: Lg(),
      mapValues: Hb(),
      max: Qb(),
      merge: rw(),
      min: tw(),
      minBy: nw(),
      now: aw(),
      pick: uw(),
      range: fw(),
      reduce: jg(),
      sortBy: mw(),
      uniqueId: yw(),
      values: Kg(),
      zipObject: ww()
    };
  } catch {
  }
zt || (zt = window._);
var ze = zt, _w = ln;
function ln() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
ln.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return tv(r), r;
};
ln.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && tv(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
ln.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Iw)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function tv(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Iw(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var qr = ze, Cw = yr.Graph, Sw = _w, qw = Tw, kw = qr.constant(1);
function Tw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Rw(e, r || kw), n = Ew(t.graph, t.buckets, t.zeroIdx);
  return qr.flatten(qr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Ew(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      ll(e, r, t, i);
    for (; i = a.dequeue(); )
      ll(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(ll(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function ll(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return qr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, _l(r, t, l);
  }), qr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, _l(r, t, d);
  }), e.removeNode(n.v), s;
}
function Rw(e, r) {
  var t = new Cw(), n = 0, a = 0;
  qr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), qr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = qr.range(a + n + 3).map(function() {
    return new Sw();
  }), i = n + 1;
  return qr.forEach(t.nodes(), function(o) {
    _l(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function _l(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Br = ze, xw = qw, Pw = {
  run: Aw,
  undo: Nw
};
function Aw(e) {
  var r = e.graph().acyclicer === "greedy" ? xw(e, t(e)) : Ow(e);
  Br.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Br.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function Ow(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Br.has(n, s) || (n[s] = !0, t[s] = !0, Br.forEach(e.outEdges(s), function(i) {
      Br.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Br.forEach(e.nodes(), a), r;
}
function Nw(e) {
  Br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var xe = ze, nv = yr.Graph, ur = {
  addDummyNode: av,
  simplify: $w,
  asNonCompoundGraph: Mw,
  successorWeights: Dw,
  predecessorWeights: Fw,
  intersectRect: Lw,
  buildLayerMatrix: jw,
  normalizeRanks: zw,
  removeEmptyRanks: Bw,
  addBorderNode: Uw,
  maxRank: iv,
  partition: Gw,
  time: Kw,
  notime: Vw
};
function av(e, r, t, n) {
  var a;
  do
    a = xe.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function $w(e) {
  var r = new nv().setGraph(e.graph());
  return xe.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), xe.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function Mw(e) {
  var r = new nv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return xe.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), xe.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Dw(e) {
  var r = xe.map(e.nodes(), function(t) {
    var n = {};
    return xe.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return xe.zipObject(e.nodes(), r);
}
function Fw(e) {
  var r = xe.map(e.nodes(), function(t) {
    var n = {};
    return xe.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return xe.zipObject(e.nodes(), r);
}
function Lw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function jw(e) {
  var r = xe.map(xe.range(iv(e) + 1), function() {
    return [];
  });
  return xe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    xe.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function zw(e) {
  var r = xe.min(xe.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  xe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    xe.has(n, "rank") && (n.rank -= r);
  });
}
function Bw(e) {
  var r = xe.min(xe.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  xe.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  xe.forEach(t, function(s, i) {
    xe.isUndefined(s) && i % a !== 0 ? --n : n && xe.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Uw(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), av(e, "border", a, r);
}
function iv(e) {
  return xe.max(xe.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!xe.isUndefined(t))
      return t;
  }));
}
function Gw(e, r) {
  var t = { lhs: [], rhs: [] };
  return xe.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Kw(e, r) {
  var t = xe.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (xe.now() - t) + "ms");
  }
}
function Vw(e, r) {
  return r();
}
var sv = ze, Hw = ur, Ww = {
  run: Qw,
  undo: Jw
};
function Qw(e) {
  e.graph().dummyChains = [], sv.forEach(e.edges(), function(r) {
    Yw(e, r);
  });
}
function Yw(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, s = e.node(a).rank, i = r.name, o = e.edge(r), l = o.labelRank;
  if (s !== n + 1) {
    e.removeEdge(r);
    var d, c, f;
    for (f = 0, ++n; n < s; ++f, ++n)
      o.points = [], c = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, d = Hw.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function Jw(e) {
  sv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Pt = ze, un = {
  longestPath: Xw,
  slack: Zw
};
function Xw(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (Pt.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = Pt.min(Pt.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  Pt.forEach(e.sources(), t);
}
function Zw(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Bt = ze, e_ = yr.Graph, Ut = un.slack, ov = r_;
function r_(e) {
  var r = new e_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; t_(r, e) < n; )
    a = n_(r, e), s = r.hasNode(a.v) ? Ut(e, a) : -Ut(e, a), a_(r, e, s);
  return r;
}
function t_(e, r) {
  function t(n) {
    Bt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Ut(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Bt.forEach(e.nodes(), t), e.nodeCount();
}
function n_(e, r) {
  return Bt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Ut(r, t);
  });
}
function a_(e, r, t) {
  Bt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Er = ze, i_ = ov, s_ = un.slack, o_ = un.longestPath, l_ = yr.alg.preorder, u_ = yr.alg.postorder, c_ = ur.simplify, d_ = Hr;
Hr.initLowLimValues = Vl;
Hr.initCutValues = Kl;
Hr.calcCutValue = lv;
Hr.leaveEdge = cv;
Hr.enterEdge = dv;
Hr.exchangeEdges = fv;
function Hr(e) {
  e = c_(e), o_(e);
  var r = i_(e);
  Vl(r), Kl(r, e);
  for (var t, n; t = cv(r); )
    n = dv(r, e, t), fv(r, e, t, n);
}
function Kl(e, r) {
  var t = u_(e, e.nodes());
  t = t.slice(0, t.length - 1), Er.forEach(t, function(n) {
    f_(e, r, n);
  });
}
function f_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = lv(e, r, t);
}
function lv(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, Er.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === s, p = r.edge(l).weight;
      if (o += f ? p : -p, p_(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Vl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), uv(e, {}, 1, r);
}
function uv(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, Er.forEach(e.neighbors(n), function(o) {
    Er.has(r, o) || (t = uv(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function cv(e) {
  return Er.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function dv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = Er.filter(r.edges(), function(c) {
    return l === wp(e, e.node(c.v), o) && l !== wp(e, e.node(c.w), o);
  });
  return Er.minBy(d, function(c) {
    return s_(r, c);
  });
}
function fv(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Vl(e), Kl(e, r), h_(e, r);
}
function h_(e, r) {
  var t = Er.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = l_(e, t);
  n = n.slice(1), Er.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function p_(e, r, t) {
  return e.hasEdge(r, t);
}
function wp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var g_ = un, hv = g_.longestPath, v_ = ov, m_ = d_, y_ = b_;
function b_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      _p(e);
      break;
    case "tight-tree":
      __(e);
      break;
    case "longest-path":
      w_(e);
      break;
    default:
      _p(e);
  }
}
var w_ = hv;
function __(e) {
  hv(e), v_(e);
}
function _p(e) {
  m_(e);
}
var Il = ze, I_ = C_;
function C_(e) {
  var r = q_(e);
  Il.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = S_(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, d = i[l], c = !0; t !== a.w; ) {
      if (n = e.node(t), c) {
        for (; (d = i[l]) !== o && e.node(d).maxRank < n.rank; )
          l++;
        d === o && (c = !1);
      }
      if (!c) {
        for (; l < i.length - 1 && e.node(d = i[l + 1]).minRank <= n.rank; )
          l++;
        d = i[l];
      }
      e.setParent(t, d), t = e.successors(t)[0];
    }
  });
}
function S_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: d };
}
function q_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    Il.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return Il.forEach(e.children(), n), r;
}
var kr = ze, Cl = ur, k_ = {
  run: T_,
  cleanup: x_
};
function T_(e) {
  var r = Cl.addDummyNode(e, "root", {}, "_root"), t = E_(e), n = kr.max(kr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, kr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = R_(e) + 1;
  kr.forEach(e.children(), function(i) {
    pv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function pv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = Cl.addBorderNode(e, "_bt"), d = Cl.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, kr.forEach(o, function(f) {
    pv(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, m = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, y = v !== m ? 1 : a - s[i] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    }), e.setEdge(m, d, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, l, { weight: 0, minlen: a + s[i] });
}
function E_(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && kr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return kr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function R_(e) {
  return kr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function x_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, kr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var ul = ze, P_ = ur, A_ = O_;
function O_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && ul.forEach(n, r), ul.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        Ip(e, "borderLeft", "_bl", t, a, s), Ip(e, "borderRight", "_br", t, a, s);
    }
  }
  ul.forEach(e.children(), r);
}
function Ip(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = P_.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var wr = ze, N_ = {
  adjust: $_,
  undo: M_
};
function $_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && gv(e);
}
function M_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && D_(e), (r === "lr" || r === "rl") && (F_(e), gv(e));
}
function gv(e) {
  wr.forEach(e.nodes(), function(r) {
    Cp(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    Cp(e.edge(r));
  });
}
function Cp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function D_(e) {
  wr.forEach(e.nodes(), function(r) {
    cl(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    wr.forEach(t.points, cl), wr.has(t, "y") && cl(t);
  });
}
function cl(e) {
  e.y = -e.y;
}
function F_(e) {
  wr.forEach(e.nodes(), function(r) {
    dl(e.node(r));
  }), wr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    wr.forEach(t.points, dl), wr.has(t, "x") && dl(t);
  });
}
function dl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Cr = ze, L_ = j_;
function j_(e) {
  var r = {}, t = Cr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Cr.max(Cr.map(t, function(o) {
    return e.node(o).rank;
  })), a = Cr.map(Cr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!Cr.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), Cr.forEach(e.successors(o), s);
    }
  }
  var i = Cr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Cr.forEach(i, s), a;
}
var Nr = ze, z_ = B_;
function B_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += U_(e, r[n - 1], r[n]);
  return t;
}
function U_(e, r, t) {
  for (var n = Nr.zipObject(
    t,
    Nr.map(t, function(d, c) {
      return c;
    })
  ), a = Nr.flatten(Nr.map(r, function(d) {
    return Nr.sortBy(Nr.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Nr.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return Nr.forEach(a.forEach(function(d) {
    var c = d.pos + s;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var Sp = ze, G_ = K_;
function K_(e, r) {
  return Sp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Sp.reduce(n, function(s, i) {
        var o = e.edge(i), l = e.node(i.v);
        return {
          sum: s.sum + o.weight * l.order,
          weight: s.weight + o.weight
        };
      }, { sum: 0, weight: 0 });
      return {
        v: t,
        barycenter: a.sum / a.weight,
        weight: a.weight
      };
    } else
      return { v: t };
  });
}
var fr = ze, V_ = H_;
function H_(e, r) {
  var t = {};
  fr.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    fr.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), fr.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !fr.isUndefined(s) && !fr.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = fr.filter(t, function(a) {
    return !a.indegree;
  });
  return W_(n);
}
function W_(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (fr.isUndefined(i.barycenter) || fr.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Q_(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), fr.forEach(a.in.reverse(), t(a)), fr.forEach(a.out, n(a));
  }
  return fr.map(
    fr.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return fr.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Q_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ft = ze, Y_ = ur, J_ = X_;
function X_(e, r) {
  var t = Y_.partition(e, function(c) {
    return ft.has(c, "barycenter");
  }), n = t.lhs, a = ft.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(Z_(!!r)), l = qp(s, a, l), ft.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = qp(s, a, l);
  });
  var d = { vs: ft.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function qp(e, r, t) {
  for (var n; r.length && (n = ft.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Z_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Mr = ze, e1 = G_, r1 = V_, t1 = J_, n1 = vv;
function vv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Mr.filter(a, function(m) {
    return m !== i && m !== o;
  }));
  var d = e1(e, a);
  Mr.forEach(d, function(m) {
    if (e.children(m.v).length) {
      var g = vv(e, m.v, t, n);
      l[m.v] = g, Mr.has(g, "barycenter") && i1(m, g);
    }
  });
  var c = r1(d, t);
  a1(c, l);
  var f = t1(c, n);
  if (i && (f.vs = Mr.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Mr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function a1(e, r) {
  Mr.forEach(e, function(t) {
    t.vs = Mr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function i1(e, r) {
  Mr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ht = ze, s1 = yr.Graph, o1 = l1;
function l1(e, r, t) {
  var n = u1(e), a = new s1({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ht.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ht.forEach(e[t](s), function(l) {
      var d = l.v === s ? l.w : l.v, c = a.edge(d, s), f = ht.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, s, { weight: e.edge(l).weight + f });
    }), ht.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function u1(e) {
  for (var r; e.hasNode(r = ht.uniqueId("_root")); ) ;
  return r;
}
var c1 = ze, d1 = f1;
function f1(e, r, t) {
  var n = {}, a;
  c1.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Dr = ze, h1 = L_, p1 = z_, g1 = n1, v1 = o1, m1 = d1, y1 = yr.Graph, kp = ur, b1 = w1;
function w1(e) {
  var r = kp.maxRank(e), t = Tp(e, Dr.range(1, r + 1), "inEdges"), n = Tp(e, Dr.range(r - 1, -1, -1), "outEdges"), a = h1(e);
  Ep(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    _1(o % 2 ? t : n, o % 4 >= 2), a = kp.buildLayerMatrix(e);
    var d = p1(e, a);
    d < s && (l = 0, i = Dr.cloneDeep(a), s = d);
  }
  Ep(e, i);
}
function Tp(e, r, t) {
  return Dr.map(r, function(n) {
    return v1(e, n, t);
  });
}
function _1(e, r) {
  var t = new y1();
  Dr.forEach(e, function(n) {
    var a = n.graph().root, s = g1(n, a, t, r);
    Dr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), m1(n, t, s.vs);
  });
}
function Ep(e, r) {
  Dr.forEach(r, function(t) {
    Dr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var oe = ze, I1 = yr.Graph, C1 = ur, S1 = {
  positionX: $1
};
function q1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = oe.last(s);
    return oe.forEach(s, function(c, f) {
      var p = T1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (oe.forEach(s.slice(o, f + 1), function(m) {
        oe.forEach(e.predecessors(m), function(g) {
          var y = e.node(g), P = y.order;
          (P < i || v < P) && !(y.dummy && e.node(m).dummy) && mv(t, g, m);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return oe.reduce(r, n), t;
}
function k1(e, r) {
  var t = {};
  function n(s, i, o, l, d) {
    var c;
    oe.forEach(oe.range(i, o), function(f) {
      c = s[f], e.node(c).dummy && oe.forEach(e.predecessors(c), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > d) && mv(t, p, c);
      });
    });
  }
  function a(s, i) {
    var o = -1, l, d = 0;
    return oe.forEach(i, function(c, f) {
      if (e.node(c).dummy === "border") {
        var p = e.predecessors(c);
        p.length && (l = e.node(p[0]).order, n(i, d, f, o, l), d = f, o = l);
      }
      n(i, d, i.length, l, s.length);
    }), i;
  }
  return oe.reduce(r, a), t;
}
function T1(e, r) {
  if (e.node(r).dummy)
    return oe.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function mv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function E1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return oe.has(e[r], t);
}
function R1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return oe.forEach(r, function(o) {
    oe.forEach(o, function(l, d) {
      a[l] = l, s[l] = l, i[l] = d;
    });
  }), oe.forEach(r, function(o) {
    var l = -1;
    oe.forEach(o, function(d) {
      var c = n(d);
      if (c.length) {
        c = oe.sortBy(c, function(g) {
          return i[g];
        });
        for (var f = (c.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var m = c[p];
          s[d] === d && l < i[m] && !E1(t, d, m) && (s[m] = d, s[d] = a[d] = a[m], l = i[m]);
        }
      }
    });
  }), { root: a, align: s };
}
function x1(e, r, t, n, a) {
  var s = {}, i = P1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = i.nodes(), m = v.pop(), g = {}; m; )
      g[m] ? f(m) : (g[m] = !0, v.push(m), v = v.concat(p(m))), m = v.pop();
  }
  function d(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function c(f) {
    var p = i.outEdges(f).reduce(function(m, g) {
      return Math.min(m, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return l(d, i.predecessors.bind(i)), l(c, i.successors.bind(i)), oe.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function P1(e, r, t, n) {
  var a = new I1(), s = e.graph(), i = M1(s.nodesep, s.edgesep, n);
  return oe.forEach(r, function(o) {
    var l;
    oe.forEach(o, function(d) {
      var c = t[d];
      if (a.setNode(c), l) {
        var f = t[l], p = a.edge(f, c);
        a.setEdge(f, c, Math.max(i(e, d, l), p || 0));
      }
      l = d;
    });
  }), a;
}
function A1(e, r) {
  return oe.minBy(oe.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return oe.forIn(t, function(s, i) {
      var o = D1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function O1(e, r) {
  var t = oe.values(r), n = oe.min(t), a = oe.max(t);
  oe.forEach(["u", "d"], function(s) {
    oe.forEach(["l", "r"], function(i) {
      var o = s + i, l = e[o], d;
      if (l !== r) {
        var c = oe.values(l);
        d = i === "l" ? n - oe.min(c) : a - oe.max(c), d && (e[o] = oe.mapValues(l, function(f) {
          return f + d;
        }));
      }
    });
  });
}
function N1(e, r) {
  return oe.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = oe.sortBy(oe.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function $1(e) {
  var r = C1.buildLayerMatrix(e), t = oe.merge(
    q1(e, r),
    k1(e, r)
  ), n = {}, a;
  oe.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : oe.values(r).reverse(), oe.forEach(["l", "r"], function(o) {
      o === "r" && (a = oe.map(a, function(f) {
        return oe.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), d = R1(e, a, t, l), c = x1(
        e,
        a,
        d.root,
        d.align,
        o === "r"
      );
      o === "r" && (c = oe.mapValues(c, function(f) {
        return -f;
      })), n[i + o] = c;
    });
  });
  var s = A1(e, n);
  return O1(n, s), N1(n, e.graph().align);
}
function M1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), l = 0, d;
    if (l += i.width / 2, oe.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          d = -i.width / 2;
          break;
        case "r":
          d = i.width / 2;
          break;
      }
    if (d && (l += t ? d : -d), d = 0, l += (i.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, oe.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          d = o.width / 2;
          break;
        case "r":
          d = -o.width / 2;
          break;
      }
    return d && (l += t ? d : -d), d = 0, l;
  };
}
function D1(e, r) {
  return e.node(r).width;
}
var pt = ze, yv = ur, F1 = S1.positionX, L1 = j1;
function j1(e) {
  e = yv.asNonCompoundGraph(e), z1(e), pt.forEach(F1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function z1(e) {
  var r = yv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  pt.forEach(r, function(a) {
    var s = pt.max(pt.map(a, function(i) {
      return e.node(i).height;
    }));
    pt.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var _e = ze, Rp = Pw, xp = Ww, B1 = y_, U1 = ur.normalizeRanks, G1 = I_, K1 = ur.removeEmptyRanks, Pp = k_, V1 = A_, Ap = N_, H1 = b1, W1 = L1, Fr = ur, Q1 = yr.Graph, Y1 = J1;
function J1(e, r) {
  var t = r && r.debugTiming ? Fr.time : Fr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return lI(e);
    });
    t("  runLayout", function() {
      X1(n, t);
    }), t("  updateInputGraph", function() {
      Z1(e, n);
    });
  });
}
function X1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    uI(e);
  }), r("    removeSelfEdges", function() {
    yI(e);
  }), r("    acyclic", function() {
    Rp.run(e);
  }), r("    nestingGraph.run", function() {
    Pp.run(e);
  }), r("    rank", function() {
    B1(Fr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    cI(e);
  }), r("    removeEmptyRanks", function() {
    K1(e);
  }), r("    nestingGraph.cleanup", function() {
    Pp.cleanup(e);
  }), r("    normalizeRanks", function() {
    U1(e);
  }), r("    assignRankMinMax", function() {
    dI(e);
  }), r("    removeEdgeLabelProxies", function() {
    fI(e);
  }), r("    normalize.run", function() {
    xp.run(e);
  }), r("    parentDummyChains", function() {
    G1(e);
  }), r("    addBorderSegments", function() {
    V1(e);
  }), r("    order", function() {
    H1(e);
  }), r("    insertSelfEdges", function() {
    bI(e);
  }), r("    adjustCoordinateSystem", function() {
    Ap.adjust(e);
  }), r("    position", function() {
    W1(e);
  }), r("    positionSelfEdges", function() {
    wI(e);
  }), r("    removeBorderNodes", function() {
    mI(e);
  }), r("    normalize.undo", function() {
    xp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    gI(e);
  }), r("    undoCoordinateSystem", function() {
    Ap.undo(e);
  }), r("    translateGraph", function() {
    hI(e);
  }), r("    assignNodeIntersects", function() {
    pI(e);
  }), r("    reversePoints", function() {
    vI(e);
  }), r("    acyclic.undo", function() {
    Rp.undo(e);
  });
}
function Z1(e, r) {
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), _e.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, _e.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var eI = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], rI = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, tI = ["acyclicer", "ranker", "rankdir", "align"], nI = ["width", "height"], aI = { width: 0, height: 0 }, iI = ["minlen", "weight", "width", "height", "labeloffset"], sI = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, oI = ["labelpos"];
function lI(e) {
  var r = new Q1({ multigraph: !0, compound: !0 }), t = hl(e.graph());
  return r.setGraph(_e.merge(
    {},
    rI,
    fl(t, eI),
    _e.pick(t, tI)
  )), _e.forEach(e.nodes(), function(n) {
    var a = hl(e.node(n));
    r.setNode(n, _e.defaults(fl(a, nI), aI)), r.setParent(n, e.parent(n));
  }), _e.forEach(e.edges(), function(n) {
    var a = hl(e.edge(n));
    r.setEdge(n, _e.merge(
      {},
      sI,
      fl(a, iI),
      _e.pick(a, oI)
    ));
  }), r;
}
function uI(e) {
  var r = e.graph();
  r.ranksep /= 2, _e.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function cI(e) {
  _e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Fr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function dI(e) {
  var r = 0;
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = _e.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function fI(e) {
  _e.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function hI(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(d) {
    var c = d.x, f = d.y, p = d.width, v = d.height;
    r = Math.min(r, c - p / 2), t = Math.max(t, c + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  _e.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), _e.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    _e.has(c, "x") && l(c);
  }), r -= i, n -= o, _e.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), _e.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    _e.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), _e.has(c, "x") && (c.x -= r), _e.has(c, "y") && (c.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function pI(e) {
  _e.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Fr.intersectRect(n, s)), t.points.push(Fr.intersectRect(a, i));
  });
}
function gI(e) {
  _e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (_e.has(t, "x"))
      switch ((t.labelpos === "l" || t.labelpos === "r") && (t.width -= t.labeloffset), t.labelpos) {
        case "l":
          t.x -= t.width / 2 + t.labeloffset;
          break;
        case "r":
          t.x += t.width / 2 + t.labeloffset;
          break;
      }
  });
}
function vI(e) {
  _e.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function mI(e) {
  _e.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(_e.last(t.borderLeft)), i = e.node(_e.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), _e.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function yI(e) {
  _e.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function bI(e) {
  var r = Fr.buildLayerMatrix(e);
  _e.forEach(r, function(t) {
    var n = 0;
    _e.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, _e.forEach(i.selfEdges, function(o) {
        Fr.addDummyNode(e, "selfedge", {
          width: o.label.width,
          height: o.label.height,
          rank: i.rank,
          order: s + ++n,
          e: o.e,
          label: o.label
        }, "_se");
      }), delete i.selfEdges;
    });
  });
}
function wI(e) {
  _e.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    if (t.dummy === "selfedge") {
      var n = e.node(t.e.v), a = n.x + n.width / 2, s = n.y, i = t.x - a, o = n.height / 2;
      e.setEdge(t.e, t.label), e.removeNode(r), t.label.points = [
        { x: a + 2 * i / 3, y: s - o },
        { x: a + 5 * i / 6, y: s - o },
        { x: a + i, y: s },
        { x: a + 5 * i / 6, y: s + o },
        { x: a + 2 * i / 3, y: s + o }
      ], t.label.x = t.x, t.label.y = t.y;
    }
  });
}
function fl(e, r) {
  return _e.mapValues(_e.pick(e, r), Number);
}
function hl(e) {
  var r = {};
  return _e.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var At = ze, _I = ur, II = yr.Graph, CI = {
  debugOrdering: SI
};
function SI(e) {
  var r = _I.buildLayerMatrix(e), t = new II({ compound: !0, multigraph: !0 }).setGraph({});
  return At.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), At.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), At.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), At.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var qI = "0.8.5", kI = {
  graphlib: yr,
  layout: Y1,
  debug: CI,
  util: {
    time: ur.time,
    notime: ur.notime
  },
  version: qI
};
const Op = /* @__PURE__ */ xm(kI), vt = 148, mt = 46, Hl = 80, Wl = 44;
function TI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Op.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: vt, height: mt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Op.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - vt / 2), y: Math.round(a.y - mt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const bv = (e, r) => Math.abs(e.x - r.x) < vt + Hl && Math.abs(e.y - r.y) < mt + Wl;
function Np(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => bv({ x: s, y: i }, l)) && o++ < 200; )
      s += vt + Hl, s > 2400 && (s = 80, i += mt + Wl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function pl(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => bv(n, s)) && a++ < 200; )
    n = { x: n.x + vt + Hl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + mt + Wl });
  return n;
}
const { Header: EI, Content: RI } = Uv;
function xI({ ctx: e }) {
  var ie, sr;
  const [r, t] = Gv.useMessage(), [n, a] = _([]), [s, i] = _([]), [o, l] = _([]), [d, c] = _([]), [f, p] = _(""), [v, m] = _(!1), [g, y] = _(1), [P, k] = _(!0), [F, U] = _([]), [S, b] = _(() => Dt()), [q, $] = _([]), J = q[0] ?? null, [H, z] = _(null), [ne, pe] = _([]), [Ie, M] = _(!1), [Z, ue] = _(!0), [ge, j] = _(!1), [R, T] = _(!1), [Y, Te] = _(0), le = Je([]), Ze = Je([]), Ce = Je(null), Qe = Je([]), Ee = Je(null), [Re, tr] = _(null), [Ir, Me] = _({}), [Fe, er] = _(0), [ye, Ve] = _(!1), [ve, He] = _(!1), nr = Je(1), cr = Je(e);
  cr.current = e;
  const Ye = Je(S.trigger);
  De(() => {
    Ye.current = S.trigger;
  }, [S.trigger]), De(() => {
    let w = !0;
    const x = cr.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([te, ae, X]) => {
      var Ae;
      if (!w) return;
      const we = [];
      if (te.status === "fulfilled" ? a(Zp(te.value)) : we.push(`节点描述: ${String(te.reason)}`), ae.status === "fulfilled") {
        const me = rg(ae.value);
        i(me);
        const fe = new URLSearchParams(window.location.search).get("workflowId"), Se = fe && me.some((hr) => hr.workflowId === fe) ? fe : (Ae = me[0]) == null ? void 0 : Ae.workflowId;
        Se && O(Se);
      } else we.push(`工作流: ${String(ae.reason)}`);
      if (X.status === "fulfilled") {
        const me = kl(X.value);
        c(me);
        const fe = me.map((Se) => Se.id);
        l(fe), p((Se) => Se || fe[0] || "");
      } else we.push(`资源: ${String(X.reason)}`);
      U(we);
      try {
        const me = await cr.current.hubQuery("industrial/file-samples");
        w && Me((me == null ? void 0 : me.data) ?? me ?? {});
      } catch {
      }
    }).finally(() => {
      w && k(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const ce = $r(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), $e = S.nodes.find((w) => w.id === J) ?? null, ke = G((w) => {
    const x = w.filter(Boolean);
    $(x), z(null), x.length && j(!0);
  }, []), ir = G(async (w, x, te) => {
    M(!0);
    try {
      return await lr().api.hubCommand(w, x), r.success(te), !0;
    } catch (ae) {
      return r.error(`${w} failed: ${ae instanceof Error ? ae.message : String(ae)}`), !1;
    } finally {
      M(!1);
    }
  }, [r]), O = G(async (w) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), ae = (Xe(x) ?? []).find((me) => {
        const fe = me;
        return String((fe == null ? void 0 : fe.workflowId) ?? "") === w;
      }), X = ae === void 0 ? { ...Dt(w), name: w } : Tu(ae), we = Np(X);
      b(we), le.current = [], Ze.current = [], Te((me) => me + 1), y(Number(we.layout.lookbackDays ?? 1) || 1);
      const Ae = X.nodes.map((me) => /^n(\d+)$/.exec(me.id)).filter(Boolean).reduce((me, fe) => Math.max(me, Number(fe[1])), 0);
      nr.current = Ae + 1, $([]), z(null), tr(null), j(!1), pe([]), T(!1);
      try {
        const me = await e.hubQuery("industrial/bindings-query", {
          workflowId: w,
          page: "0",
          pageSize: "1"
        }), fe = Xe(me) ?? {};
        er(Number((fe == null ? void 0 : fe.total) ?? 0));
      } catch {
        er(0);
      }
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  De(() => {
    S.workflowId && pe(Su(S, ce, new Set(d.map((w) => w.id))));
  }, [ce, S, d]);
  const de = G(async () => {
    try {
      const w = Sm(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      tr(w);
    } catch {
    }
  }, [e]), ee = G(async () => {
    var te;
    const w = new Set(S.resourceReferences ?? []);
    for (const ae of S.nodes)
      for (const X of ["resourceId", "targetResourceId"]) {
        const we = (te = ae.config) == null ? void 0 : te[X];
        typeof we == "string" && we.trim() && w.add(we.trim());
      }
    const x = {
      ...S,
      trigger: Ye.current,
      resourceReferences: [...w],
      layout: { ...S.layout, lookbackDays: g }
    };
    await ir("industrial/save-workflow", x, "已保存") && (b(x), T(!1));
  }, [ir, S, g]), be = G(async () => {
    if (R) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await ir("industrial/publish-workflow", { workflowId: S.workflowId }, "已发布") && await de();
  }, [ir, S.workflowId, R, r, de]), Ge = G(async () => {
    if (R) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await ir(
      "industrial/run-workflow",
      { workflowId: S.workflowId, resourceId: f },
      "调试运行已启动"
    ) && await de();
  }, [ir, S.workflowId, R, r, de, f]), B = G((w) => {
    w !== S && (le.current.length >= 50 && le.current.shift(), le.current.push(S), Ze.current = [], Te((x) => x + 1), b(w), T(!0));
  }, [S]), Le = G(() => {
    const w = le.current.pop();
    w && (Ze.current.push(S), b(w), T(!0), Te((x) => x + 1));
  }, [S]), Be = G(() => {
    const w = Ze.current.pop();
    w && (le.current.push(S), b(w), T(!0), Te((x) => x + 1));
  }, [S]), re = G(() => {
    if (H) {
      const w = S.edges.findIndex((x) => Wp(x) === H);
      w >= 0 && B(yn(S, w)), z(null);
      return;
    }
    q.length && (B(q.reduce((w, x) => mn(w, x), S)), ke([]));
  }, [B, S, ke, H, q]), rr = G((w) => {
    const x = w === "duplicate" ? S.nodes.filter((X) => q.includes(X.id)) : Qe.current;
    if (!x.length) return;
    let te = S;
    const ae = [];
    for (const X of x) {
      const we = vr(ce, X.type);
      if (!we) continue;
      const Ae = `n${nr.current++}`, me = pl(te, X.x + 40, X.y + 40);
      te = { ...te, nodes: [
        ...te.nodes,
        { ...vn(we, Ae, me.x, me.y), config: { ...X.config } }
      ] }, ae.push(Ae);
    }
    ae.length && (B(te), ke(ae));
  }, [ce, B, S, ke, q]);
  De(() => {
    const w = (x) => {
      const te = x.target;
      if (te && /INPUT|TEXTAREA|SELECT/.test(te.tagName)) return;
      const ae = x.key.toLowerCase(), X = x.ctrlKey || x.metaKey;
      if (X && ae === "z") {
        x.preventDefault(), x.shiftKey ? Be() : Le();
        return;
      }
      if (X && ae === "y") {
        x.preventDefault(), Be();
        return;
      }
      if (x.key === "Escape") {
        ke([]), z(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), re();
        return;
      }
      if (X && ae === "a") {
        x.preventDefault(), ke(S.nodes.map((we) => we.id));
        return;
      }
      if (X && ae === "c") {
        Qe.current = S.nodes.filter((we) => q.includes(we.id));
        return;
      }
      if (X && ae === "d") {
        x.preventDefault(), rr("duplicate");
        return;
      }
      if (X && ae === "v") {
        x.preventDefault(), rr("paste");
        return;
      }
      if (q.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const we = X ? 10 : 1, Ae = x.key === "ArrowLeft" ? -we : x.key === "ArrowRight" ? we : 0, me = x.key === "ArrowUp" ? -we : x.key === "ArrowDown" ? we : 0, fe = Object.fromEntries(S.nodes.filter((Se) => q.includes(Se.id)).map((Se) => [Se.id, { x: Se.x + Ae, y: Se.y + me }]));
        B(bn(S, fe));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [rr, B, S, re, Be, ke, q, Le]);
  const dr = G(() => {
    var x, te;
    const w = Re == null ? void 0 : Re.nodes.find((ae) => !!ae.error || /fail|error|interrupted/i.test(ae.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!S.nodes.some((ae) => ae.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (te = (x = Ce.current) == null ? void 0 : x.focusElement) == null || te.call(x, w.nodeId), ke([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [S.nodes, Re, r, ke]), nt = G(() => {
    B(TI(S)), requestAnimationFrame(() => {
      var w, x;
      return (x = (w = Ce.current) == null ? void 0 : w.fitView) == null ? void 0 : x.call(w, { when: "always" });
    });
  }, [B, S]), jr = G((w, x, te) => {
    const ae = vr(ce, w);
    if (!ae) return;
    const X = `n${nr.current++}`, we = pl(S, x, te);
    B({ ...S, nodes: [...S.nodes, vn(ae, X, we.x, we.y)] }), ke([X]), pe([]);
  }, [ce, B, S, ke]), Ct = G((w) => {
    const x = nr.current - 1;
    jr(w, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [jr]), Pr = G((w, x) => {
    const te = S.nodes.find((hr) => hr.id === w), ae = S.nodes.find((hr) => hr.id === x);
    if (!te || !ae)
      return r.warning("连线失败：端点不在画布上"), null;
    const X = vr(ce, te.type), we = vr(ce, ae.type);
    if (!X || !we) return null;
    let Ae = te, me = ae, fe = Et(X, we);
    if (!fe) {
      const hr = Et(we, X);
      if (!hr)
        return r.warning(`端口类型不兼容：${X.name} → ${we.name}`), null;
      Ae = ae, me = te, fe = hr;
    }
    const Se = Zv(S, {
      source: Ae.id,
      sourcePort: fe.sourcePort,
      target: me.id,
      targetPort: fe.targetPort
    }, ce);
    return Se.issue ? (r.warning(`${Se.issue.code}: ${Se.issue.message}`), pe((hr) => [...hr, Se.issue]), null) : Se.definition === S ? (r.info("这条连线已经存在"), null) : (B(Se.definition), fe);
  }, [ce, B, S, r]), St = G(() => {
    const w = Su(S, ce, new Set(o));
    pe(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), j(!0));
  }, [S, ce, o, r]), Wr = G((w) => {
    B(mn(S, w)), q.includes(w) && ke(q.filter((x) => x !== w));
  }, [B, S, ke, q]), cn = G((w) => {
    const x = S.nodes.find((we) => we.id === w);
    if (!x) return;
    const te = vr(ce, x.type);
    if (!te) return;
    const ae = `n${nr.current++}`, X = pl(S, x.x + 40, x.y + 40);
    B({ ...S, nodes: [
      ...S.nodes,
      { ...vn(te, ae, X.x, X.y), config: { ...x.config } }
    ] }), ke([ae]);
  }, [ce, B, S, ke]), Qr = G((w) => {
    const x = S.edges.findIndex((te) => `e:${te.source}:${te.sourcePort}>${te.target}:${te.targetPort}` === w);
    x >= 0 && B(yn(S, x));
  }, [B, S]), dn = G((w, x) => {
    const te = S.nodes.find((fe) => fe.id === x.source), ae = S.nodes.find((fe) => fe.id === x.target), X = te && vr(ce, te.type), we = ae && vr(ce, ae.type);
    if (!X || !we) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ae = x;
    const me = Et(X, we);
    if (me)
      Ae = { ...x, sourcePort: me.sourcePort, targetPort: me.targetPort };
    else {
      const fe = Et(we, X);
      if (!fe) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ae = {
        source: x.target,
        sourcePort: fe.sourcePort,
        target: x.source,
        targetPort: fe.targetPort
      };
    }
    if (S.edges.some((fe, Se) => Se !== w && Jp(fe, Ae))) {
      r.info("这条连线已经存在");
      return;
    }
    B({
      ...S,
      edges: S.edges.map((fe, Se) => Se === w ? Ae : fe)
    });
  }, [ce, B, S, r]), at = G(() => {
    if (q.length < 2) return;
    const w = S.nodes.find((x) => x.id === J);
    w && B(bn(
      S,
      Object.fromEntries(q.map((x) => [x, { x: w.x, y: w.y }]))
    ));
  }, [B, S, J, q]), fn = G(() => {
    const w = {
      ...S,
      trigger: Ye.current,
      resourceReferences: S.resourceReferences ?? [],
      layout: { ...S.layout, lookbackDays: g }
    }, x = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), te = document.createElement("a");
    te.href = x, te.download = `${S.workflowId || "workflow"}.json`, te.click(), URL.revokeObjectURL(x), r.success("设计图 JSON 已导出");
  }, [g, S, r]), qt = G(async (w) => {
    if (w)
      try {
        const x = Np(Tu(JSON.parse(await w.text())));
        Ye.current = x.trigger, b(x), le.current = [], Ze.current = [], Te((te) => te + 1), y(Number(x.layout.lookbackDays ?? 1) || 1), ke([]), z(null), pe([]), T(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, ke]);
  return P ? /* @__PURE__ */ u(Kp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ C("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ C(EI, { className: "industrial-header", children: [
      /* @__PURE__ */ C("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          E,
          {
            type: "link",
            size: "small",
            "data-testid": "designer-back-to-workflows",
            onClick: () => {
              var w;
              return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/workflows");
            },
            children: "返回工作流"
          }
        ),
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u(N.Text, { type: "secondary", children: S.name || S.workflowId }),
        R && /* @__PURE__ */ u(ar, { color: "orange", children: "未保存" }),
        Re && /* @__PURE__ */ u(ar, { color: Re.error ? "error" : "success", children: Re.status })
      ] }),
      /* @__PURE__ */ C("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Z,
            onClick: () => ue((w) => !w),
            children: Z ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => j((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "open-trigger", onClick: () => Ve(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => He(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: le.current.length === 0,
            onClick: Le,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: Ze.current.length === 0,
            onClick: Be,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: q.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: at,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Re != null && Re.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: dr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-auto-layout", onClick: nt, children: "自动布局" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-export", onClick: fn, children: "导出图" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = Ee.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Ee,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var x;
              qt((x = w.target.files) == null ? void 0 : x[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          Bv,
          {
            open: v,
            onOpenChange: m,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ u(
                    E,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, x;
                        (x = (w = Ce.current) == null ? void 0 : w.fitView) == null || x.call(w, { when: "always" }), m(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ u(
                    E,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, x;
                        (x = (w = Ce.current) == null ? void 0 : w.fitCenter) == null || x.call(w), m(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ u("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ C(K, { size: 4, children: [
          /* @__PURE__ */ u(E, { size: "small", loading: Ie, onClick: () => void ee(), children: "保存" }),
          /* @__PURE__ */ u(E, { size: "small", onClick: St, children: "校验" }),
          /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-publish", loading: Ie, onClick: () => void be(), children: "发布" }),
          /* @__PURE__ */ u(wu, { title: "调试运行：直接按模板运行一次，用于验证图结构与节点配置；生产运行请在采集绑定中执行（含机台、文件配置与业务日期语义）。", children: /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: "primary",
              loading: Ie,
              onClick: () => void Ge(),
              children: "调试运行"
            }
          ) })
        ] }),
        Fe > 0 && /* @__PURE__ */ u(wu, { title: "该模板已被采集绑定引用。绑定运行会应用绑定自身的 FileProfile 映射/校验/目标表配置并覆盖节点同名配置；这里的调试运行不应用 FileProfile。", children: /* @__PURE__ */ C(ar, { "data-testid": "designer-binding-usage", color: "blue", style: { cursor: "help" }, children: [
          "被 ",
          Fe,
          " 条绑定引用"
        ] }) }),
        /* @__PURE__ */ u(
          he,
          {
            className: "industrial-resource-select",
            size: "small",
            "aria-label": "运行资源",
            placeholder: "运行资源",
            allowClear: !0,
            showSearch: !0,
            optionFilterProp: "label",
            value: f || void 0,
            onChange: (w) => p(w ?? ""),
            options: o.map((w) => ({ value: w, label: w }))
          }
        ),
        /* @__PURE__ */ u(
          zr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              y(Number(w) || 1), T(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ C(RI, { className: `industrial-body${Z ? "" : " industrial-body--collapsed"}`, children: [
      Z ? /* @__PURE__ */ C("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          he,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: S.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void O(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ u(Jv, { descriptors: n, loading: !1, onAdd: Ct })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(E, { type: "text", size: "small", onClick: () => ue(!0), children: "节点库" }) }),
      /* @__PURE__ */ C("section", { className: "industrial-center", children: [
        F.length > 0 && /* @__PURE__ */ u(
          je,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: F.join("；")
          }
        ),
        /* @__PURE__ */ u(
          Yv,
          {
            definition: S,
            catalog: ce,
            selectedId: J,
            selectedIds: q,
            execution: Re,
            onSelect: (w) => ke(w ? [w] : []),
            onDropNode: jr,
            onCreateEdge: Pr,
            onPositions: (w) => B(bn(S, w)),
            onSelectIds: (w) => ke(w),
            onGraphReady: (w) => {
              Ce.current = w;
            },
            onSelectEdge: (w) => z(w),
            onDeleteNodeById: Wr,
            onDuplicateNode: cn,
            onDeleteEdgeById: Qr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ C(
      zv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: ge,
        mask: !1,
        getContainer: !1,
        onClose: () => j(!1),
        children: [
          Re && /* @__PURE__ */ u(
            je,
            {
              style: { marginBottom: 12 },
              type: Re.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Re.status}`,
              description: /* @__PURE__ */ C(K, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Re.error && /* @__PURE__ */ u("span", { children: Re.error }),
                Re.executed.length > 0 && /* @__PURE__ */ C("span", { children: [
                  "已执行节点: ",
                  Re.executed.join(", ")
                ] }),
                Re.nodes.length > 0 && /* @__PURE__ */ u(
                  Ke,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Re.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (w, x) => x.error ?? (x.samples.length > 0 ? x.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ u(
            um,
            {
              node: $e,
              descriptor: $e ? vr(ce, $e.type) ?? null : null,
              nodes: S.nodes,
              edges: S.edges,
              catalog: ce,
              resources: d,
              issues: ne,
              onApplyConfig: (w) => {
                J && B(rm(S, J, w));
              },
              onDeleteNode: () => {
                J && B(mn(S, J)), ke([]);
              },
              onDeleteEdge: (w) => B(yn(S, w)),
              onCreateEdge: (w, x) => void Pr(w, x),
              onUpdateEdge: dn,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: H,
              sampleLines: $e ? Ir[String(((ie = $e.config) == null ? void 0 : ie.resourceId) ?? ((sr = $e.config) == null ? void 0 : sr.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => ke([w])
            }
          )
        ]
      }
    ),
    ye && /* @__PURE__ */ u(
      Tm,
      {
        open: ye,
        onClose: () => Ve(!1),
        trigger: S.trigger,
        resourceIds: o,
        workflowId: S.workflowId,
        ctx: e,
        onSave: (w) => {
          Ye.current = w, B({ ...S, trigger: w });
        }
      }
    ),
    ve && /* @__PURE__ */ u(
      Rm,
      {
        open: ve,
        onClose: () => He(!1),
        ctx: e,
        workflowId: S.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function PI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(!1), [i, o] = _(""), [l, d] = _(null), [c, f] = _(!1), p = G(async () => {
    try {
      n(rg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    p();
  }, [p]);
  const v = G(async () => {
    var y;
    const g = i.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const k = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Dt(k),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(k)}`);
    } catch (P) {
      d(P instanceof Error ? P.message : String(P));
    } finally {
      f(!1);
    }
  }, [r, p, i]), m = G((g) => {
    var y;
    (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(K, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(E, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ u(E, { type: "link", style: { padding: 0 }, onClick: () => m(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, y) => /* @__PURE__ */ u(
              E,
              {
                size: "small",
                "data-testid": "workflow-open-designer",
                onClick: () => m(y.workflowId),
                children: "设计"
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function Q({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ C("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ C("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u(N.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
const it = {
  id: "",
  name: "",
  type: "filesystem.local",
  provider: "local",
  root: "",
  host: "",
  database: "",
  port: "",
  table: "",
  fileTable: "",
  fileKeyNode: "",
  credentialId: "",
  enabled: !0,
  config: {}
}, AI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "oracle", label: "Oracle" },
  { value: "sqlite", label: "SQLite" }
], Ot = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  oracle: "oracle",
  sqlite: "sqlite"
}, $p = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" },
  oracle: { port: "1521" }
};
function OI(e) {
  const r = { ...e.config }, t = (n, a) => {
    r[n] = a.trim();
  };
  switch (e.type) {
    case "filesystem.local":
    case "filesystem.unc":
      t("root", e.root);
      break;
    case "sqlserver":
      t("server", e.host), t("host", e.host), t("database", e.database), t("table", e.table || "records"), t("fileTable", e.fileTable), t("fileKeyNode", e.fileKeyNode);
      break;
    case "postgresql":
    case "mysql":
    case "oracle":
      t("host", e.host), t("database", e.database), t("port", e.port), t("table", e.table || "records"), t("fileTable", e.fileTable), t("fileKeyNode", e.fileKeyNode);
      break;
    case "ftp":
      t("host", e.host), t("port", e.port || (e.config.encryption === "implicit" ? "990" : "21")), t("root", e.root), t("encryption", String(e.config.encryption ?? "explicit")), t("allowInvalidCertificate", e.config.allowInvalidCertificate === "true" ? "true" : "false");
      break;
    case "sqlite":
      t("database", e.database), t("table", e.table || "records"), t("fileTable", e.fileTable), t("fileKeyNode", e.fileKeyNode);
      break;
  }
  return r;
}
function NI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _([]), [l, d] = _(it), [c, f] = _(!1), [p, v] = _(null), [m, g] = _(!1), y = G(async () => {
    try {
      const [b, q, $] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(ym(b)), s(tg(q)), o(bm($));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    y();
  }, [y]);
  const P = G((b) => {
    const q = (...$) => {
      for (const J of $) {
        const H = b.config[J];
        if (H != null && String(H).trim()) return String(H);
      }
      return "";
    };
    d({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: Ot[b.type] ?? b.provider,
      root: q("root", "path"),
      host: q("server", "host", "dataSource", "data_source"),
      database: q("database", "initialCatalog", "initial_catalog", "path"),
      port: q("port"),
      table: q("table"),
      fileTable: q("fileTable"),
      fileKeyNode: q("fileKeyNode"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), f(!0);
  }, []), k = G(async () => {
    const b = l.id.trim();
    if (!b) {
      v("请输入资源 ID");
      return;
    }
    g(!0), v(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: b,
        name: l.name || b,
        type: l.type,
        provider: Ot[l.type] ?? "manual",
        config: OI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((q) => q.filter(($) => $.resourceId !== b)), f(!1), d(it), await y();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    } finally {
      g(!1);
    }
  }, [r, l, y]), F = G(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
    await y();
  }, [r, y]), U = G(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await y();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
  }, [r, y]), S = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(K, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ C(K, { children: [
        /* @__PURE__ */ u(E, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => {
          const b = $p[it.type] ?? {};
          d({ ...it, ...b, provider: Ot[it.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "type" },
          { title: "凭证", dataIndex: "credentialName", render: (b) => b ?? "—" },
          {
            title: "连接测试",
            key: "test",
            render: (b, q) => {
              const $ = S.get(q.id);
              return $ ? /* @__PURE__ */ u(N.Text, { type: $.ok ? "success" : "danger", children: $.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, q) => /* @__PURE__ */ C(K, { size: 4, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void F(q.id), children: "测试连接" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => P(q), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void U(q.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: m,
        onCancel: () => f(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "资源名称", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(N.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(K, { wrap: !0, children: AI.map((b) => /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const q = $p[b.value] ?? {};
                d({
                  ...l,
                  type: b.value,
                  provider: Ot[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...q
                });
              },
              children: b.label
            },
            b.value
          )) }),
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(Q, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "FTP 主机", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "远端目录", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(Q, { label: "加密方式", children: /* @__PURE__ */ u(
              he,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (b) => {
                  const q = b === "implicit" && (!l.port || l.port === "21") ? "990" : b !== "implicit" && l.port === "990" ? "21" : l.port;
                  d({
                    ...l,
                    port: q,
                    config: { ...l.config, encryption: b }
                  });
                },
                options: [
                  { value: "explicit", label: "显式 FTPS（推荐）" },
                  { value: "implicit", label: "隐式 FTPS" },
                  { value: "none", label: "明文 FTP（不安全）" }
                ]
              }
            ) }),
            /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(
                gt,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (b) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u(N.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql" || l.type === "oracle") && /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(Q, { label: "数据库", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "数据库文件", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ u(Q, { label: "凭证", hint: "可选；数据库账号和密码保存在凭证库", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "凭证",
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: l.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => d({ ...l, credentialId: b ?? "" })
            }
          ) }),
          /* @__PURE__ */ C(K, { children: [
            /* @__PURE__ */ u(
              gt,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => d({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ u(N.Text, { children: "启用资源" })
          ] })
        ] })
      }
    )
  ] });
}
const $I = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, Sl = (e) => $I[e] ?? e, gl = ["username-password", "domain-account", "api-token"];
function MI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(gl), [i, o] = _(!1), [l, d] = _(""), [c, f] = _(""), [p, v] = _(gl[0]), [m, g] = _(""), [y, P] = _(""), [k, F] = _(""), [U, S] = _(""), [b, q] = _(""), [$, J] = _(!1), [H, z] = _(null), [ne, pe] = _(!1), Ie = G(async () => {
    try {
      n(tg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const T = await r.hubQuery("industrial/credential-types"), Y = Array.isArray(T) ? T : Array.isArray(T == null ? void 0 : T.data) ? T.data : [];
      Y.length && s(Y.map((Te) => Te.kind));
    } catch (T) {
      z(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    Ie();
  }, [Ie]);
  const M = G(() => {
    d(""), f(""), v(gl[0]), g(""), P(""), F(""), S(""), q(""), J(!1), z(null);
  }, []), Z = G(() => {
    M(), o(!0);
  }, [M]), ue = G((T) => {
    M(), d(T.id), f(T.name), a.includes(T.kind) && v(T.kind), J(!0), o(!0);
  }, [a, M]), ge = G(() => b.trim() ? b.trim() : p === "api-token" ? U.trim() ? JSON.stringify({ token: U.trim() }) : null : !m.trim() || !y.trim() ? null : JSON.stringify(p === "domain-account" ? { username: m.trim(), password: y.trim(), domain: k.trim() } : { username: m.trim(), password: y.trim() }), [k, p, y, b, U, m]), j = G(async () => {
    if (!l.trim()) {
      z("请输入凭证 ID");
      return;
    }
    const T = ge();
    if (!T) {
      z("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    pe(!0), z(null);
    try {
      $ ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: T }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: T }), o(!1), await Ie();
    } catch (Y) {
      z(Y instanceof Error ? Y.message : String(Y));
    } finally {
      pe(!1);
    }
  }, [ge, r, l, p, Ie, c, $, b]), R = G(async (T) => {
    z(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: T.id }), await Ie();
    } catch (Y) {
      z(Y instanceof Error ? Y.message : String(Y));
    }
  }, [r, Ie]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(K, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: Z, children: "新建凭证" })
    ] }),
    H && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: H }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (T) => Sl(T) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (T, Y) => /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => ue(Y), children: "轮换" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void R(Y), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: i,
        title: $ ? "轮换凭证" : "新建凭证",
        okText: $ ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ne,
        onCancel: () => o(!1),
        onOk: () => void j(),
        children: /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: $,
              onChange: (T) => d(T.target.value)
            }
          ) }),
          !$ && /* @__PURE__ */ u(Q, { label: "凭证名称", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (T) => f(T.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "凭证类型", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (T) => v(T),
              options: a.map((T) => ({ value: T, label: Sl(T) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(Q, { label: "令牌", children: /* @__PURE__ */ u(
            V.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: U,
              onChange: (T) => S(T.target.value)
            }
          ) }) : /* @__PURE__ */ C(Sr, { children: [
            /* @__PURE__ */ u(Q, { label: "用户名", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: m,
                onChange: (T) => g(T.target.value)
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "密码", children: /* @__PURE__ */ u(
              V.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: y,
                onChange: (T) => P(T.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(Q, { label: "域", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (T) => F(T.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            V.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (T) => q(T.target.value)
            }
          ) }),
          H && /* @__PURE__ */ u(N.Text, { type: "danger", children: H })
        ] })
      }
    )
  ] });
}
const DI = 20;
function wv({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ C(K, { size: 8, children: [
    /* @__PURE__ */ u(E, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      E,
      {
        size: "small",
        disabled: !r || e >= DI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const _v = (e, r) => `${e}/page/${r}`, FI = {
  Succeeded: "成功",
  Failed: "失败",
  Running: "运行中",
  Pending: "等待",
  Interrupted: "已中断",
  NoData: "无数据",
  Maintenance: "维护",
  Completed: "完成",
  Claimed: "已认领",
  Superseded: "已作废"
}, Mp = (e) => FI[e] ?? e, Dp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function LI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = _(0), [c, f] = _(null), [p, v] = _(null), [m, g] = _(!1), y = G(async () => {
    try {
      const k = _v((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), F = Cm(await r.hubQuery(k));
      n(F.runs), s(F.deliveries);
    } catch (k) {
      f(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  De(() => {
    y();
  }, [y]);
  const P = G(async (k) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), v(`已提交目标 ${k.targetId} 的重试`), await y();
    } catch (F) {
      f(F instanceof Error ? F.message : String(F));
    } finally {
      g(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      wv,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(je, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ C(K, { children: [
      /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var k;
              return (k = r.navigate) == null ? void 0 : k.call(r, "/industrial/workflows");
            },
            children: "打开采集工作流"
          }
        ) }) },
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", width: 96, render: (k) => /* @__PURE__ */ u(ar, { color: Dp(k), children: Mp(k) }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有交付记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var k;
              return (k = r.navigate) == null ? void 0 : k.call(r, "/industrial/bindings");
            },
            children: "打开采集绑定"
          }
        ) }) },
        title: () => "交付目标",
        columns: [
          {
            title: "运行 ID",
            dataIndex: "runId",
            width: 120,
            render: (k) => /* @__PURE__ */ u(N.Text, { code: !0, copyable: !1, style: { fontSize: 12 }, children: (k ?? "").startsWith("run-") ? k.slice(4, 12) : k })
          },
          {
            title: "文件 ID",
            dataIndex: "collectionFileId",
            width: 110,
            render: (k) => /* @__PURE__ */ u(N.Text, { code: !0, style: { fontSize: 12 }, children: (k ?? "").startsWith("file-") ? k.slice(5, 13) : k })
          },
          { title: "目标", dataIndex: "targetId", ellipsis: !0 },
          {
            title: "状态",
            dataIndex: "status",
            width: 96,
            render: (k) => /* @__PURE__ */ u(ar, { color: Dp(k), children: Mp(k) })
          },
          { title: "记录数", dataIndex: "records", width: 80 },
          { title: "尝试", dataIndex: "attempts", width: 60 },
          {
            title: "原因与下一步",
            key: "diagnosis",
            width: 360,
            render: (k, F) => F.diagnosis ? /* @__PURE__ */ C(K, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: F.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: F.diagnosis.action })
            ] }) : F.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, F) => /* @__PURE__ */ C(K, { size: 4, children: [
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: !F.runId || !F.collectionFileId,
                  onClick: () => {
                    const U = new URLSearchParams({
                      runId: F.runId,
                      fileId: F.collectionFileId
                    });
                    window.location.href = `/industrial/files?${U.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: m || F.status !== "Failed" && F.status !== "Interrupted",
                  onClick: () => void P(F),
                  children: "重试此目标"
                }
              )
            ] })
          }
        ]
      }
    )
  ] });
}
const Fp = {
  Mismatch: 5,
  Error: 4,
  Warning: 3,
  Skipped: 2,
  OK: 1
}, Lp = {
  OK: "green",
  Warning: "orange",
  Mismatch: "red",
  Error: "volcano",
  Skipped: "default"
};
function jI(e) {
  return e.checks.reduce((r, t) => r === null || (Fp[t.status] ?? 0) > (Fp[r.status] ?? 0) ? t : r, null);
}
function zI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(0), [i, o] = _(() => {
    const m = new URLSearchParams(window.location.search);
    return { runId: m.get("runId") ?? "", fileId: m.get("fileId") ?? "" };
  }), [l, d] = _(null), c = G(async () => {
    try {
      const g = !!(i.runId || i.fileId) ? await r.hubQuery("industrial/file-details-query", {
        runId: i.runId,
        fileId: i.fileId
      }) : await r.hubQuery(_v((e == null ? void 0 : e.query) ?? "industrial/file-details", a));
      n(Im(g));
    } catch (m) {
      d(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, i.fileId, i.runId, r, a]);
  De(() => {
    c();
  }, [c]);
  const f = t, p = !!(i.runId || i.fileId), v = (m) => /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: "一致性校验（文件是唯一真源，不改变采集状态）" }),
    m.checks.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", children: "该文件尚未产生校验证据。" }) : /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: m.checks,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          {
            title: "判定",
            dataIndex: "status",
            render: (g) => /* @__PURE__ */ u(ar, { color: Lp[g] ?? "default", children: g })
          },
          {
            title: "行（文件/台账/库）",
            key: "rows",
            render: (g, y) => `${y.fileRows} / ${y.parsedRows || "—"} / ${y.databaseRows}`
          },
          {
            title: "列（文件/入库）",
            key: "columns",
            render: (g, y) => `${y.fileColumns} / ${y.storedColumns}`
          },
          { title: "残缺行", dataIndex: "raggedRows" },
          {
            title: "说明",
            dataIndex: "note",
            render: (g) => g || "—"
          }
        ]
      }
    ),
    /* @__PURE__ */ u(N.Text, { strong: !0, children: "目标交付" }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: m.deliveries,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(ar, { children: g }) },
          { title: "记录", dataIndex: "records" },
          {
            title: "接受/拒绝/警告",
            key: "counts",
            render: (g, y) => `${y.accepted} / ${y.rejected} / ${y.warnings}`
          },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, y) => y.diagnosis ? /* @__PURE__ */ C(K, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: y.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.diagnosis.action }),
              y.error && /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.error })
            ] }) : y.error ?? "—"
          }
        ]
      }
    )
  ] });
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    !p && /* @__PURE__ */ u(wv, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ C(K, { children: [
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "来自执行记录：仅显示指定文件" }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => {
        o({ runId: "", fileId: "" }), s(0);
      }, children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(br, { image: br.PRESENTED_IMAGE_SIMPLE, description: "还没有文件处理记录", children: /* @__PURE__ */ u(
          E,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var m;
              return (m = r.navigate) == null ? void 0 : m.call(r, "/industrial/workflows");
            },
            children: "打开采集工作流"
          }
        ) }) },
        expandable: { expandedRowRender: v },
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件", dataIndex: "path" },
          { title: "源日期", dataIndex: "sourceDate" },
          { title: "状态", dataIndex: "status" },
          { title: "大小", dataIndex: "length", render: (m) => `${m} B` },
          {
            title: "一致性",
            key: "checks",
            render: (m, g) => {
              const y = jI(g);
              return y ? /* @__PURE__ */ u(ar, { color: Lp[y.status] ?? "default", children: y.status }) : "—";
            }
          },
          {
            title: "目标数",
            key: "targets",
            render: (m, g) => g.deliveries.length
          }
        ]
      }
    )
  ] });
}
const vl = (e) => {
  const r = Xe(e);
  return Array.isArray(r) ? r : [];
}, BI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function UI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _([]), [l, d] = _(null), [c, f] = _(""), [p, v] = _(""), [m, g] = _(), [y, P] = _(""), [k, F] = _(!0), [U, S] = _(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, q] = _(null), $ = G(async () => {
    try {
      n(vl(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(vl(await r.hubQuery("industrial/resources"))), o(vl(await r.hubQuery("industrial/credentials")));
    } catch (M) {
      q(M instanceof Error ? M.message : String(M));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    $();
  }, [$]);
  const J = G(() => {
    d({ id: BI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), P(""), F(!0), q(null);
  }, []), H = G((M) => {
    d(M), f(M.name), v(M.endpoint), g(M.credentialId ?? void 0), P(M.group ?? ""), F(M.enabled), q(null);
  }, []), z = G(async () => {
    if (l) {
      if (!c.trim()) {
        q("请输入设备名称");
        return;
      }
      q(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: c.trim(),
          endpoint: p.trim(),
          credentialId: m ?? null,
          enabled: k,
          group: y.trim() || null
        }), d(null), await $();
      } catch (M) {
        q(M instanceof Error ? M.message : String(M));
      }
    }
  }, [r, m, l, p, k, y, $, c]), ne = G(async (M) => {
    q(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: M.id }), await $();
    } catch (Z) {
      q(Z instanceof Error ? Z.message : String(Z));
    }
  }, [r, $]), pe = G(async (M, Z) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: M.id,
        name: M.name,
        endpoint: M.endpoint,
        credentialId: M.credentialId,
        enabled: Z
      }), await $();
    } catch (ue) {
      q(ue instanceof Error ? ue.message : String(ue));
    }
  }, [r, $]), Ie = G(async (M, Z) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: M.id,
        machineId: Z || null
      }), await $();
    } catch (ue) {
      q(ue instanceof Error ? ue.message : String(ue));
    }
  }, [r, $]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(K, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: J, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: b }),
    U && /* @__PURE__ */ C(K, { children: [
      /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        U
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => S(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: U ? t.filter((M) => M.id === U) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (M) => M || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (M) => {
              var Z;
              return ((Z = i.find((ue) => ue.id === M)) == null ? void 0 : Z.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (M, Z) => /* @__PURE__ */ u(
              gt,
              {
                "aria-label": `设备 ${Z.name} 启用`,
                checked: M,
                onChange: (ue) => void pe(Z, ue)
              }
            )
          },
          { title: "操作", key: "actions", render: (M, Z) => /* @__PURE__ */ C(K, { children: [
            /* @__PURE__ */ u(E, { size: "small", onClick: () => H(Z), children: "编辑" }),
            /* @__PURE__ */ u(
              E,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Z.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => void ne(Z), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        columns: [
          { title: "资源", dataIndex: "name" },
          { title: "类型", dataIndex: "type" },
          {
            title: "所属设备",
            key: "machineId",
            render: (M, Z) => /* @__PURE__ */ u(
              he,
              {
                "aria-label": `资源 ${Z.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Z.machineId ?? void 0,
                allowClear: !0,
                onChange: (ue) => void Ie(Z, ue ?? ""),
                options: t.map((ue) => ({ value: ue.id, label: ue.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void z(),
        children: /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (M) => f(M.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: y,
              onChange: (M) => P(M.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (M) => v(M.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: m,
              onChange: (M) => g(M),
              options: i.map((M) => ({
                value: M.id,
                label: `${M.name} (${Sl(M.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const jp = ["filesystem.local", "filesystem.unc"], zp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql", "sink.oracle"];
function GI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _(""), [l, d] = _(""), [c, f] = _("csv"), [p, v] = _([]), [m, g] = _([]), [y, P] = _(""), [k, F] = _("*.csv"), [U, S] = _("records"), [b, q] = _(""), [$, J] = _(""), [H, z] = _(null), [ne, pe] = _(!1);
  De(() => {
    (async () => {
      try {
        const [j, R, T] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), Y = kl(j);
        n(Y), s(Zp(R));
        const Te = (T == null ? void 0 : T.data) ?? T;
        g(Array.isArray(Te) ? Te : []);
        const le = Y.filter((Ce) => jp.includes(Ce.type));
        d((Ce) => {
          var Qe;
          return Ce || ((Qe = le[0]) == null ? void 0 : Qe.id) || "";
        });
        const Ze = Y.filter((Ce) => zp.some((Qe) => Ce.type === Qe.split(".")[1]));
        v((Ce) => Ce.length > 0 ? Ce : Ze.length === 1 ? [Ze[0].id] : []);
      } catch (j) {
        z(j instanceof Error ? j.message : String(j));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const Ie = t.filter((j) => jp.includes(j.type)), M = t.filter((j) => zp.some((R) => j.type === R.split(".")[1])), Z = $r(
    () => new Map(a.map((j) => [j.nodeTypeId, j])),
    [a]
  ), ue = G(async () => {
    var j;
    if (!i.trim()) {
      z("请输入任务名称");
      return;
    }
    if (!l) {
      z("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      z("请至少选择一个目标");
      return;
    }
    pe(!0), z(null);
    try {
      const R = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), T = `quick-${R}`;
      let Y = y;
      Y || (Y = `quick-profile-${R}`, await r.hubCommand("industrial/save-file-profile", {
        id: Y,
        name: `${i.trim()} 文件配置`,
        fileNamePattern: k.trim() || "*.csv",
        format: c,
        delimiter: c === "csv" ? "," : "",
        hasHeader: !0,
        encoding: "utf-8",
        enabled: !0,
        mapping: {},
        required: [],
        directoryPattern: "",
        datePattern: "",
        flat: !1,
        metadataRules: [],
        table: U.trim() || "records",
        businessGroup: b.trim(),
        fileTable: $.trim()
      }));
      const le = `industrial.${t.find((Me) => Me.id === l).type}`, Ze = `industrial.reader.${c}`, Ce = (Me, Fe, er, ye, Ve) => ({ id: Me, type: Fe, config: Ve, x: er, y: ye }), Qe = (Me, Fe) => {
        var Ve, ve;
        const er = Z.get(Re[Me]), ye = Z.get(Re[Fe]);
        return {
          source: Me,
          sourcePort: ((Ve = er.outputs[0]) == null ? void 0 : Ve.name) ?? "output",
          target: Fe,
          targetPort: ((ve = ye.inputs[0]) == null ? void 0 : ve.name) ?? "input"
        };
      }, Ee = [
        Ce("src", le, 80, 120, { resourceId: l }),
        Ce("read", Ze, 260, 120, {}),
        Ce(
          "map",
          "industrial.transform.mapping",
          420,
          120,
          { mapping: {}, dropUnmapped: !0 }
        ),
        Ce(
          "check",
          "industrial.transform.validate",
          540,
          120,
          { required: [], types: {}, onInvalid: "drop" }
        ),
        ...p.map((Me, Fe) => Ce(
          `sink${Fe + 1}`,
          `industrial.sink.${t.find((er) => er.id === Me).type}`,
          680,
          80 + Fe * 120,
          { targetResourceId: Me }
        ))
      ], Re = Object.fromEntries(Ee.map((Me) => [Me.id, Me.type])), tr = [
        Qe("src", "read"),
        Qe("read", "map"),
        Qe("map", "check"),
        ...p.map((Me, Fe) => Qe("check", `sink${Fe + 1}`))
      ], Ir = {
        ...Dt(T),
        name: i.trim(),
        nodes: Ee,
        edges: tr,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", Ir), await r.hubCommand("industrial/publish-workflow", { workflowId: T }), (j = r.navigate) == null || j.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(T)}&fileProfileId=${encodeURIComponent(Y)}`);
    } catch (R) {
      z(R instanceof Error ? R.message : String(R));
    } finally {
      pe(!1);
    }
  }, [
    b,
    r,
    k,
    $,
    c,
    Z,
    i,
    y,
    t,
    l,
    p,
    U
  ]), ge = (j, R, T) => /* @__PURE__ */ C("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: j }),
    T,
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: R })
  ] });
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    H && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: H }),
    Ie.length === 0 && /* @__PURE__ */ u(
      je,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var j;
          return (j = r.navigate) == null ? void 0 : j.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    M.length === 0 && /* @__PURE__ */ u(
      je,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var j;
          return (j = r.navigate) == null ? void 0 : j.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ C("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      ge(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ u(
          V,
          {
            "aria-label": "任务名称",
            placeholder: "例如：一号线日报采集",
            value: i,
            onChange: (j) => o(j.target.value)
          }
        )
      ),
      ge(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "数据格式",
            value: c,
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (j) => {
              f(j), F(j === "excel" ? "*.xlsx" : j === "json" ? "*.json" : "*.csv");
            },
            options: ["csv", "excel", "json"].map((j) => ({ value: j, label: j.toUpperCase() }))
          }
        )
      ),
      ge(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: (j) => d(j),
            options: Ie.map((j) => ({ value: j.id, label: `${j.name} (${j.type})` }))
          }
        )
      ),
      ge(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          V,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: k,
            onChange: (j) => F(j.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ C("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      ge(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: (j) => v(j),
            options: M.map((j) => ({ value: j.id, label: `${j.name} (${j.type})` }))
          }
        )
      ),
      ge(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: y || void 0,
            onChange: (j) => P(j ?? ""),
            options: m.map((j) => ({
              value: j.id,
              label: `${j.name} (v${j.version})`
            }))
          }
        )
      ),
      !y && ge(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          V,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: U,
            onChange: (j) => S(j.target.value)
          }
        )
      ),
      !y && ge(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          V,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: (j) => q(j.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ C(K, { children: [
      /* @__PURE__ */ u(E, { type: "primary", loading: ne, onClick: () => void ue(), children: "创建并发布" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
const KI = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];
function VI({ value: e, onChange: r }) {
  const t = (n, a) => r(e.map((s, i) => i === n ? { ...s, ...a } : s));
  return /* @__PURE__ */ C("div", { "data-testid": "profile-columns", className: "industrial-kv-editor", children: [
    e.map((n, a) => /* @__PURE__ */ C(K, { wrap: !0, size: 4, children: [
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `目标字段 ${a + 1}`,
          placeholder: "目标列",
          value: n.target,
          onChange: (s) => t(a, { target: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `来源字段 ${a + 1}`,
          placeholder: "文件字段",
          value: n.source,
          onChange: (s) => t(a, { source: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": `字段类型 ${a + 1}`,
          value: n.type,
          options: KI.map((s) => ({ value: s, label: s })),
          onChange: (s) => t(a, { type: s })
        }
      ),
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": `字段必填 ${a + 1}`,
          value: n.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (s) => t(a, { required: s === "true" })
        }
      ),
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": `字段豁免 ${a + 1}`,
          value: n.optional ? "true" : "false",
          options: [{ value: "true", label: "缺列豁免" }, { value: "false", label: "缺列告警" }],
          onChange: (s) => t(a, { optional: s === "true" })
        }
      ),
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `字段别名 ${a + 1}`,
          placeholder: "别名，逗号分隔",
          value: n.aliases,
          onChange: (s) => t(a, { aliases: s.target.value })
        }
      ),
      /* @__PURE__ */ u(
        zr,
        {
          "aria-label": `重名列序号 ${a + 1}`,
          min: 0,
          value: n.occurrence,
          onChange: (s) => t(a, { occurrence: Number(s) || 0 })
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除字段 ${a + 1}`,
          onClick: () => r(e.filter((s, i) => i !== a)),
          children: "删"
        }
      )
    ] }, a)),
    /* @__PURE__ */ u(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, {
      target: "",
      source: "",
      type: "text",
      required: !1,
      optional: !1,
      aliases: "",
      occurrence: 0
    }]), children: "添加字段定义" }),
    e.some((n) => !n.target.trim() || !n.source.trim()) && /* @__PURE__ */ u(N.Text, { type: "danger", className: "industrial-editor-error", children: "每个字段都需要目标列和来源字段" })
  ] });
}
function Bp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ C(K, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ u(
        V,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        he,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除${a} ${o + 1}`,
          onClick: () => r(e.filter((l, d) => d !== o)),
          children: "删"
        }
      )
    ] }, o)),
    /* @__PURE__ */ C(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u(N.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const HI = [
  { value: ":", label: "冒号 :" },
  { value: "：", label: "中文冒号 ：" },
  { value: "=", label: "等号 =" },
  { value: "	", label: "制表符" },
  { value: ",", label: "逗号 ,（仅已映射键）" }
], WI = (e) => {
  const r = Xe(e);
  return Array.isArray(r) ? r : [];
}, Nt = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function Yr({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ C("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(gt, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ C("div", { children: [
      /* @__PURE__ */ u(N.Text, { children: e }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const QI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup,fileTable", YI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser,laser_files", JI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Up = () => ({
  id: `profile-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`,
  name: "",
  version: 0,
  fileNamePattern: "*.csv",
  format: "csv",
  delimiter: ",",
  hasHeader: !0,
  encoding: "utf-8",
  enabled: !0,
  mapping: {},
  requiredFields: [],
  directoryPattern: "",
  datePattern: "",
  flat: !1,
  targetTable: "records",
  businessGroup: "",
  fileTable: "",
  columns: [],
  headerCheck: "warn",
  autoColumns: !1,
  metadataRules: []
});
function XI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(null), [i, o] = _({}), [l, d] = _([]), [c, f] = _("warn"), [p, v] = _(!1), [m, g] = _(""), [y, P] = _([]), [k, F] = _(""), [U, S] = _("0"), [b, q] = _(""), [$, J] = _({}), [H, z] = _([]), [ne, pe] = _(!1), [Ie, M] = _("20"), [Z, ue] = _([":", "：", "=", "	"]), [ge, j] = _(""), [R, T] = _({}), [Y, Te] = _(""), [le, Ze] = _(!0), [Ce, Qe] = _(""), [Ee, Re] = _(null), [tr, Ir] = _(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [Me, Fe] = _(null), [er, ye] = _(null), [Ve, ve] = _(!1), He = G(async () => {
    try {
      n(WI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (O) {
      Fe(O instanceof Error ? O.message : String(O));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    He();
  }, [He]);
  const nr = G(() => {
    const O = `${QI}
${YI}
`, de = URL.createObjectURL(new Blob(["\uFEFF", O], { type: "text/csv;charset=utf-8" })), ee = document.createElement("a");
    ee.href = de, ee.download = "file-profile-template.csv", ee.click(), URL.revokeObjectURL(de);
  }, []), cr = G(async (O) => {
    if (O) {
      ve(!0), Fe(null), ye(null);
      try {
        O.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await JI(O) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await O.text()).replace(/^\uFEFF/, "")
        }), await He(), ye(`已导入 ${O.name}`);
      } catch (de) {
        Fe(de instanceof Error ? de.message : String(de));
      } finally {
        ve(!1);
      }
    }
  }, [r, He]), Ye = G((O) => {
    var Ge;
    const de = O ? {
      ...O,
      targetTable: O.targetTable || "records",
      businessGroup: O.businessGroup || "",
      fileTable: O.fileTable || ""
    } : Up();
    s(de), Re(null), o({ ...de.mapping ?? {} }), d((de.columns ?? []).map((B) => ({
      target: B.target,
      source: B.source,
      type: B.type || "text",
      required: !!B.required,
      optional: !!B.optional,
      aliases: (B.aliases ?? []).join(","),
      occurrence: B.occurrence ?? 0
    }))), f(de.headerCheck || "warn"), v(!!de.autoColumns), g((de.requiredFields ?? []).join(",")), P((de.metadataRules ?? []).map((B) => ({ ...B })));
    const ee = de.readerOptions;
    F(((ee == null ? void 0 : ee.extensions) ?? []).join(",")), S(String((ee == null ? void 0 : ee.skipLines) ?? 0)), q((ee == null ? void 0 : ee.commentPrefix) ?? ""), J({ ...(ee == null ? void 0 : ee.columnMap) ?? {} }), z(((ee == null ? void 0 : ee.contentMetadataRules) ?? []).map((B) => ({ ...B })));
    const be = ee == null ? void 0 : ee.preamble;
    pe(!!(be != null && be.enabled)), M(String((be == null ? void 0 : be.maxLines) ?? 20)), ue((Ge = be == null ? void 0 : be.separators) != null && Ge.length ? [...be.separators] : [":", "：", "=", "	"]), j((be == null ? void 0 : be.endPattern) ?? ""), T({ ...(be == null ? void 0 : be.keyMap) ?? {} }), Te(((be == null ? void 0 : be.required) ?? []).join(",")), Ze((be == null ? void 0 : be.keepUnmapped) ?? !0), Fe(null);
  }, []), ce = G(() => {
    Ye({
      ...Up(),
      name: "示例：每日 CSV",
      fileNamePattern: "*.csv",
      format: "csv",
      delimiter: ",",
      hasHeader: !0,
      encoding: "utf-8",
      mapping: { reading: "record_value" },
      requiredFields: ["reading"],
      targetTable: "records",
      businessGroup: "laser",
      fileTable: "laser_files",
      metadataRules: [
        { from: "filename", pattern: "(?<value>\\d{8})", key: "date", required: !1 }
      ]
    });
  }, [Ye]), $e = G(() => {
    const O = {};
    for (const [ee, be] of Object.entries(R))
      if (!(!ee.trim() && !be.trim())) {
        if (!ee.trim() || !be.trim())
          throw new Error("前置键值段：每个键都需要对应的字段名");
        O[ee.trim()] = be.trim();
      }
    const de = ge.trim();
    if (de)
      try {
        new RegExp(de);
      } catch (ee) {
        throw new Error(`前置键值段结束正则无效：${ee instanceof Error ? ee.message : String(ee)}`);
      }
    if (ne && Z.length === 0)
      throw new Error("前置键值段至少需要一个分隔符");
    return {
      enabled: ne,
      maxLines: Math.max(1, Math.min(1e3, Number.parseInt(Ie, 10) || 20)),
      separators: Z,
      keyMap: O,
      required: Y.split(/[,;]/).map((ee) => ee.trim()).filter(Boolean),
      keepUnmapped: le,
      endPattern: de
    };
  }, [
    ne,
    ge,
    le,
    R,
    Ie,
    Y,
    Z
  ]), ke = G(async () => {
    if (a) {
      if (!a.name.trim()) {
        Fe("请输入配置名称");
        return;
      }
      Fe(null);
      try {
        const O = $e(), de = {};
        for (const [B, Le] of Object.entries(i))
          B.trim() && Le.trim() && (de[B.trim()] = Le.trim());
        const ee = y.map((B, Le) => ({
          from: (B.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: B.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: B.key.trim(),
          required: B.required
        })).filter((B) => B.from && B.pattern && B.key);
        ee.forEach((B, Le) => {
          try {
            new RegExp(B.pattern);
          } catch (Be) {
            throw new Error(`元数据规则第 ${Le + 1} 行正则无效：${Be instanceof Error ? Be.message : String(Be)}`);
          }
        });
        const be = {};
        for (const [B, Le] of Object.entries($))
          B.trim() && Le.trim() && (be[B.trim()] = Le.trim());
        const Ge = H.map((B) => ({
          pattern: B.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: B.key.trim(),
          required: B.required
        })).filter((B) => B.pattern && B.key);
        Ge.forEach((B, Le) => {
          try {
            new RegExp(B.pattern);
          } catch (Be) {
            throw new Error(`内容元数据规则第 ${Le + 1} 行正则无效：${Be instanceof Error ? Be.message : String(Be)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          table: a.targetTable || "records",
          businessGroup: a.businessGroup,
          fileTable: a.fileTable,
          columns: l.filter((B) => B.target.trim() && B.source.trim()).map((B) => ({
            target: B.target.trim(),
            source: B.source.trim(),
            type: B.type,
            required: B.required,
            optional: B.optional,
            aliases: B.aliases.split(/[,;]/).map((Le) => Le.trim()).filter(Boolean),
            occurrence: B.occurrence
          })),
          headerCheck: c,
          autoColumns: p,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: de,
          required: m.split(/[,;]/).map((B) => B.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: ee,
          reader: {
            extensions: k.split(/[,;]/).map((B) => B.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(U, 10) || 0),
            commentPrefix: b,
            columnMap: be,
            contentMetadataRules: Ge,
            preamble: O
          }
        }), s(null), await He();
      } catch (O) {
        Fe(O instanceof Error ? O.message : String(O));
      }
    }
  }, [
    p,
    $e,
    $,
    l,
    b,
    H,
    r,
    a,
    k,
    c,
    He,
    i,
    y,
    m,
    U
  ]), ir = G(async () => {
    if (a) {
      Fe(null), Re(null);
      try {
        const O = H.map((ee) => ({
          pattern: ee.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: ee.key.trim(),
          required: ee.required
        })).filter((ee) => ee.pattern && ee.key);
        O.forEach((ee) => {
          try {
            new RegExp(ee.pattern);
          } catch (be) {
            throw new Error(`内容元数据规则正则无效：${be instanceof Error ? be.message : String(be)}`);
          }
        });
        const de = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: de,
          sample: Ce,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(U, 10) || 0),
          commentPrefix: b,
          columnMap: $,
          contentMetadataRules: O,
          preamble: $e()
        }), Re(await r.hubQuery(`industrial/preview-result/${de}`));
      } catch (O) {
        Fe(O instanceof Error ? O.message : String(O));
      }
    }
  }, [$e, $, b, H, r, a, Ce, U]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(K, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { onClick: ce, children: "示例配置" }),
        /* @__PURE__ */ u(E, { onClick: nr, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          ot,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (O) => (cr(O), !1),
            children: /* @__PURE__ */ u(E, { loading: Ve, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => Ye(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    Me && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: Me }),
    er && /* @__PURE__ */ u(
      je,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: er,
        onClose: () => ye(null)
      }
    ),
    tr && /* @__PURE__ */ C(K, { children: [
      /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        tr
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => Ir(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      Ke,
      {
        rowKey: "id",
        dataSource: tr ? t.filter((O) => O.id === tr) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "业务分组", dataIndex: "businessGroup" },
          { title: "文件登记表", dataIndex: "fileTable", render: (O) => O || "目标资源默认" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (O, de) => /* @__PURE__ */ u(E, { size: "small", onClick: () => Ye(de), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void ke(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ C(K, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ C("div", { style: Nt, children: [
              /* @__PURE__ */ u(Q, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (O) => s({ ...a, name: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                he,
                {
                  "aria-label": "文件格式",
                  value: a.format,
                  showSearch: !0,
                  optionFilterProp: "label",
                  onChange: (O) => s({ ...a, format: O }),
                  options: [
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" }
                  ]
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (O) => s({ ...a, fileNamePattern: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (O) => s({ ...a, delimiter: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (O) => s({ ...a, encoding: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (O) => s({ ...a, targetTable: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (O) => s({ ...a, businessGroup: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "不同业务请使用不同表；留空则用目标资源默认", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files",
                  value: a.fileTable,
                  onChange: (O) => s({ ...a, fileTable: O.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ C("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (O) => s({ ...a, hasHeader: O })
                }
              ),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (O) => s({ ...a, flat: O })
                }
              ),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: (O) => s({ ...a, enabled: O })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "前置键值段（可选）" }),
            /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "表格前的工单号、设备、班次等键值行。键值段在空行、第一条非键值行、 结束标记或读取上限处结束；表格首行原样交给解析器，不会被吞掉。" }),
            /* @__PURE__ */ u(
              Yr,
              {
                label: "启用前置键值段",
                hint: "关闭时整段文件按普通 CSV 解析",
                checked: ne,
                onChange: pe
              }
            ),
            ne && /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%", marginTop: 12 }, children: [
              /* @__PURE__ */ C("div", { style: Nt, children: [
                /* @__PURE__ */ u(Q, { label: "最多读取行数", hint: "防止异常文件把数据行当成键值", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "前置键值段最多行数",
                    value: Ie,
                    onChange: (O) => M(O.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "结束标记正则", hint: "可选；匹配的行会被消费，例如 ^\\\\[数据\\\\]$", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "前置键值段结束正则",
                    placeholder: "^\\\\[数据\\\\]$",
                    value: ge,
                    onChange: (O) => j(O.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "必填字段", hint: "映射后的字段名，逗号或分号分隔；缺失只告警", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "前置键值段必填字段",
                    placeholder: "work_order,machine",
                    value: Y,
                    onChange: (O) => Te(O.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(
                  Q,
                  {
                    label: "分隔符",
                    hint: "与 CSV 分隔符相同的字符会被忽略；逗号仅对已映射键生效",
                    full: !0,
                    children: /* @__PURE__ */ u(
                      he,
                      {
                        mode: "multiple",
                        "aria-label": "前置键值段分隔符",
                        value: Z,
                        options: HI,
                        onChange: (O) => ue(O)
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ u(Q, { label: "键映射", hint: "左：文件中的键；右：记录字段名。未映射键默认保留", children: /* @__PURE__ */ u(
                Mt,
                {
                  value: R,
                  onChange: T,
                  keyTitle: "文件中的键",
                  valueTitle: "字段名",
                  testId: "profile-preamble-map"
                }
              ) }),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "保留未映射键",
                  hint: "关闭后只保留键映射表中的键",
                  checked: le,
                  onChange: Ze
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ C("div", { style: Nt, children: [
              /* @__PURE__ */ u(Q, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (O) => s({ ...a, directoryPattern: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (O) => s({ ...a, datePattern: O.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
                V,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: k,
                  onChange: (O) => F(O.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "结构化列定义（优先）" }),
            /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。" }),
            /* @__PURE__ */ u(VI, { value: l, onChange: d }),
            /* @__PURE__ */ C(K, { wrap: !0, style: { margin: "8px 0 14px" }, children: [
              /* @__PURE__ */ u(Q, { label: "表头校验", hint: "strict 阻断未声明列，warn 只记录", children: /* @__PURE__ */ u(
                he,
                {
                  "aria-label": "表头校验",
                  value: c,
                  options: [{ value: "warn", label: "warn" }, { value: "strict", label: "strict" }],
                  onChange: (O) => f(O)
                }
              ) }),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "自动补列",
                  hint: "未声明字段按表头保留为文本列",
                  checked: p,
                  onChange: v
                }
              )
            ] }),
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射（兼容）" }),
            /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                Mt,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (Ee == null ? void 0 : Ee.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ C("div", { style: Nt, children: [
                /* @__PURE__ */ u(Q, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: m,
                    onChange: (O) => g(O.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: U,
                    onChange: (O) => S(O.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  V,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: b,
                    onChange: (O) => q(O.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(Q, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                Mt,
                {
                  value: $,
                  onChange: J,
                  testId: "profile-column-map",
                  valueOptions: (Ee == null ? void 0 : Ee.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Bp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: y,
                  onChange: P,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Bp,
                {
                  label: "内容元数据规则",
                  value: H,
                  onChange: z,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ C(K, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                V.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: Ce,
                  onChange: (O) => Qe(O.target.value)
                }
              ),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void ir(), children: "试解析样本" }),
              Ee && /* @__PURE__ */ C("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ C(K, { wrap: !0, children: [
                  /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    Ee.count,
                    " 行，告警 ",
                    Ee.warnings
                  ] }),
                  /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
                    "推荐列：",
                    (Ee.columns ?? []).join("、") || "未识别"
                  ] }),
                  Object.keys(Ee.preamble ?? {}).length > 0 && /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
                    "前置键值：",
                    Object.entries(Ee.preamble).map(([O, de]) => `${O}=${de}`).join("、")
                  ] }),
                  (Ee.preambleMissing ?? []).length > 0 && /* @__PURE__ */ C(N.Text, { type: "danger", children: [
                    "缺少前置字段：",
                    Ee.preambleMissing.join("、")
                  ] }),
                  Ee.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(E, { size: "small", onClick: () => s({ ...a, hasHeader: !!Ee.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  Ke,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (Ee.records ?? []).map((O, de) => ({ ...O, __index: de })),
                    columns: [...new Set((Ee.records ?? []).flatMap((O) => Object.keys(O)))].filter((O) => O !== "__index").map((O) => ({ title: O, dataIndex: O, key: O }))
                  }
                )
              ] })
            ] })
          ] })
        ] })
      }
    )
  ] });
}
const $t = (e) => {
  const r = Xe(e);
  return Array.isArray(r) ? r : [];
}, ZI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Gp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function eC({ block: e, ctx: r }) {
  var Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu, cu, du, fu, hu, pu, gu, vu;
  const [t, n] = _([]), [a, s] = _(0), [i, o] = _(0), [l, d] = _({}), [c, f] = _([]), [p, v] = _([]), [m, g] = _([]), [y, P] = _([]), [k, F] = _([]), [U, S] = _([]), [b, q] = _([]), [$, J] = _(), [H, z] = _(1), [ne, pe] = _("resource-{machine}"), [Ie, M] = _([]), [Z, ue] = _(""), [ge, j] = _(""), [R, T] = _(null), [Y, Te] = _(""), [le, Ze] = _(""), [Ce, Qe] = _(null), [Ee, Re] = _("manual"), [tr, Ir] = _(""), [Me, Fe] = _(""), [er, ye] = _(""), [Ve, ve] = _(""), [He, nr] = _(""), [cr, Ye] = _(""), [ce, $e] = _(null), [ke, ir] = _(null), [O, de] = _(null), [ee, be] = _(1), [Ge, B] = _(0), [Le, Be] = _(""), [re, rr] = _(null), [dr, nt] = _(null), [jr, Ct] = _(""), [Pr, St] = _(""), [Wr, cn] = _(), [Qr, dn] = _(""), [at, fn] = _("设备维护"), [qt, ie] = _(null), [sr, w] = _(!1), x = Je(null), te = G(async () => {
    try {
      const h = $t(await r.hubQuery("industrial/machines"));
      v(h), S((A) => A.filter((L) => h.some((W) => W.id === L))), g($t(await r.hubQuery("industrial/file-profiles"))), P($t(await r.hubQuery("industrial/workflows"))), F($t(await r.hubQuery("industrial/resources")));
      try {
        Qe(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    }
  }, [r]), ae = G(async (h, A) => {
    try {
      const L = await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings-query", {
        page: String(Math.max(0, h)),
        pageSize: "20",
        filter: A
      }), W = Xe(L), Oe = Array.isArray(W) ? W : (W == null ? void 0 : W.items) ?? [];
      n(Array.isArray(Oe) ? Oe : []), s(Number((W == null ? void 0 : W.total) ?? Oe.length ?? 0)), o(Number((W == null ? void 0 : W.page) ?? h)), d((W == null ? void 0 : W.summary) ?? {});
    } catch (L) {
      ie(L instanceof Error ? L.message : String(L));
    }
  }, [e == null ? void 0 : e.query, r]), X = G(async () => {
    await Promise.all([te(), ae(0, Le)]);
  }, [Le, ae, te]);
  De(() => {
    te();
  }, [te]), De(() => {
    const h = window.setTimeout(() => {
      ae(0, Le);
    }, 250);
    return () => window.clearTimeout(h);
  }, [Le, ae]);
  const we = G(async (h) => {
    try {
      const A = await r.hubQuery("industrial/bindings-query", {
        page: "0",
        pageSize: "50",
        filter: h
      }), L = Xe(A);
      f(Array.isArray(L == null ? void 0 : L.items) ? L.items : []);
    } catch {
    }
  }, [r]);
  De(() => {
    const h = new URLSearchParams(window.location.search), A = h.get("workflowId");
    A && J(A);
    const L = h.get("fileProfileId");
    L && q([L]);
    const W = h.get("machineId");
    W && S((Oe) => Oe.includes(W) ? Oe : [...Oe, W]);
  }, []);
  const Ae = (h, A) => `${h}:${A}`, me = $r(
    () => U.flatMap((h) => b.map((A) => Ae(h, A))),
    [U, b]
  ), fe = $r(
    () => new Set(cr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [cr]
  ), Se = $r(
    () => new Set(me.filter((h) => !fe.has(h))),
    [me, fe]
  ), hr = $r(
    () => [...new Set(p.map((h) => h.group).filter(Boolean))].sort(),
    [p]
  ), Ar = $r(
    () => p.filter((h) => U.includes(h.id) && (!Pr || h.group === Pr)),
    [Pr, U, p]
  ), Or = G((h) => {
    const A = [...fe].filter((W) => !me.includes(W)), L = me.filter((W) => !h.has(W));
    Ye([.../* @__PURE__ */ new Set([...A, ...L])].join(","));
  }, [me, fe]), Iv = G((h, A) => {
    const L = new Set(Se), W = Ae(h, A);
    L.has(W) ? L.delete(W) : L.add(W), Or(L);
  }, [Se, Or]), Cv = G((h) => {
    const A = new Set(Se), L = b.every((W) => A.has(Ae(h, W)));
    for (const W of b)
      L ? A.delete(Ae(h, W)) : A.add(Ae(h, W));
    Or(A);
  }, [b, Se, Or]), Sv = G((h) => {
    const A = new Set(Se), L = Ar.every((W) => A.has(Ae(W.id, h)));
    for (const W of Ar)
      L ? A.delete(Ae(W.id, h)) : A.add(Ae(W.id, h));
    Or(A);
  }, [Se, Or, Ar]), hn = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, qv = G((h) => {
    rr({ ...h }), Ct(Object.entries(h.parameters ?? {}).map(([A, L]) => `${A}=${L}`).join(";")), ie(null);
  }, []), kv = G(async () => {
    var h, A, L, W, Oe;
    if (re) {
      w(!0), ie(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: re.id,
          name: re.name,
          workflowId: re.workflowId,
          workflowVersion: Number(re.workflowVersion) || 1,
          machineId: re.machineId,
          fileProfileId: re.fileProfileId,
          fileProfileVersion: Number(re.fileProfileVersion) || 0,
          sourceResourceId: re.sourceResourceId,
          targetResourceIds: re.targetResourceIds ?? [],
          triggerKind: ((h = re.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((A = re.trigger) == null ? void 0 : A.cron) ?? null,
          eventName: ((L = re.trigger) == null ? void 0 : L.eventName) ?? null,
          timezone: ((Oe = (W = re.trigger) == null ? void 0 : W.config) == null ? void 0 : Oe.timezone) ?? null,
          parameters: Object.fromEntries(jr.split(";").map((se) => se.split("=")).filter((se) => se.length === 2 && se[0].trim() && se[1].trim()).map((se) => [se[0].trim(), se[1].trim()])),
          enabled: re.enabled
        }), rr(null), await X();
      } catch (se) {
        ie(se instanceof Error ? se.message : String(se));
      } finally {
        w(!1);
      }
    }
  }, [jr, r, re, X]), Ql = G(async (h) => {
    if (!Wr || !/^\d{4}-\d{2}-\d{2}$/.test(Qr)) {
      ie("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    w(!0), ie(null);
    try {
      await r.hubCommand(h, {
        bindingId: Wr,
        date: Qr,
        reason: at
      }), await X();
    } catch (A) {
      ie(A instanceof Error ? A.message : String(A));
    } finally {
      w(!1);
    }
  }, [r, X, Wr, Qr, at]), Yl = () => {
    if (Ee !== "schedule") return null;
    const h = tr.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      Me.trim() && new Intl.DateTimeFormat("en-US", { timeZone: Me.trim() });
    } catch {
      return `无效的时区：${Me}`;
    }
    return null;
  }, kt = G(() => ({
    machineIds: U,
    fileProfileIds: b,
    workflowId: $,
    workflowVersion: H,
    sourceResourcePattern: ne,
    targetResourceIds: Ie,
    triggerKind: Ee,
    cron: tr || null,
    timezone: Me || null,
    parameters: Object.fromEntries(He.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: cr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...Se].map((h) => {
      const [A, L] = h.split(":");
      return { machineId: A, fileProfileId: L };
    })
  }), [
    tr,
    cr,
    U,
    b,
    He,
    Se,
    ne,
    Ie,
    Me,
    Ee,
    H,
    $
  ]), Tt = G(async (h, A = !1) => {
    var se;
    const L = JSON.stringify(h);
    if (A && ((se = x.current) == null ? void 0 : se.signature) === L)
      return $e(x.current.report), x.current.report;
    const W = hn();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: W });
    const Oe = await r.hubQuery(`industrial/preview-result/${W}`);
    return x.current = { signature: L, report: Oe }, $e(Oe), Oe;
  }, [r]), Tv = G(async () => {
    var L, W, Oe;
    if (!$ || U.length === 0 || b.length === 0 || Ie.length === 0) {
      ie("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Yl();
    if (h) {
      ie(h);
      return;
    }
    const A = kt();
    w(!0), ie(null);
    try {
      const se = await Tt(A, !0);
      if ((((L = se == null ? void 0 : se.errors) == null ? void 0 : L.length) ?? 0) > 0 || (((W = se == null ? void 0 : se.missing) == null ? void 0 : W.length) ?? 0) > 0 || (((Oe = se == null ? void 0 : se.conflicts) == null ? void 0 : Oe.length) ?? 0) > 0) {
        ie("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((se == null ? void 0 : se.create) ?? 0) === 0) {
        ie("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      nt({ payload: A, report: se });
    } catch (se) {
      ie(se instanceof Error ? se.message : String(se));
    } finally {
      w(!1);
    }
  }, [kt, U, b, Tt, Ie, $]), Ev = G(async () => {
    if (dr) {
      w(!0), ie(null);
      try {
        await r.hubCommand("industrial/create-combinations", dr.payload), nt(null), await X();
      } catch (h) {
        ie(h instanceof Error ? h.message : String(h));
      } finally {
        w(!1);
      }
    }
  }, [r, X, dr]), Rv = G(async (h, A) => {
    w(!0), ie(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: A }), await X();
    } catch (L) {
      ie(L instanceof Error ? L.message : String(L));
    } finally {
      w(!1);
    }
  }, [r, X]), Jl = G(async (h, A) => {
    w(!0), ie(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: A
      }), Qe(await r.hubQuery("industrial/binding-status"));
    } catch (L) {
      ie(L instanceof Error ? L.message : String(L));
    } finally {
      w(!1);
    }
  }, [r]), xv = G(async () => {
    w(!0), ie(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: er }), ye(""), await X();
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, er]), Pv = G(async () => {
    w(!0), ie(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Ve }), ve(""), await X();
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, Ve]), pn = G(async (h, A) => {
    if (A) {
      w(!0), ie(null);
      try {
        const L = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(L, { xlsx: await ZI(A) }), await X();
      } catch (L) {
        ie(L instanceof Error ? L.message : String(L));
      } finally {
        w(!1);
      }
    }
  }, [r, X]), Av = G(async () => {
    const h = Yl();
    if (h) {
      ie(h);
      return;
    }
    w(!0), ie(null);
    try {
      await Tt(kt(), !0);
    } catch (A) {
      ie(A instanceof Error ? A.message : String(A));
    } finally {
      w(!1);
    }
  }, [kt, Tt]), Ov = G(async () => {
    w(!0), ie(null);
    try {
      const h = hn();
      await r.hubCommand("industrial/preview-import", { csv: Ve, requestId: h }), ir(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, Ve]), Nv = G(async () => {
    if (!$) {
      ie("请先选择工作流");
      return;
    }
    w(!0), ie(null);
    try {
      await r.hubCommand(
        "industrial/upgrade-binding-version",
        { workflowId: $, version: ee }
      ), await X();
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, X, ee, $]), $v = G(async () => {
    w(!0), ie(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: Z }), ue(""), await X();
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, Z, X]), Mv = G(async () => {
    ie(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), A = (h == null ? void 0 : h.data) ?? h, L = JSON.stringify(A, null, 2);
      j(L), T(A);
      const W = new Blob([L], { type: "application/json" }), Oe = window.URL.createObjectURL(W), se = document.createElement("a");
      se.href = Oe, se.download = `gocordis-industrial-config-v${(A == null ? void 0 : A.formatVersion) ?? 1}.json`, se.click(), window.URL.revokeObjectURL(Oe);
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Xl = (h) => {
    const A = {};
    for (const L of h.split(/[\n,;]/)) {
      const [W, Oe] = L.split("=").map((se) => se == null ? void 0 : se.trim());
      W && Oe && (A[W] = Oe);
    }
    return A;
  }, Dv = G(async (h) => {
    if (h) {
      ie(null);
      try {
        const A = await h.text();
        j(A), T(JSON.parse(A));
      } catch (A) {
        ie(A instanceof Error ? A.message : String(A));
      }
    }
  }, []), Fv = G(async () => {
    w(!0), ie(null), de(null);
    try {
      const h = JSON.parse(ge), A = Xl(Y), L = Xl(le);
      Object.keys(A).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...A }), Object.keys(L).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...L });
      const W = hn();
      await r.hubCommand("industrial/import-config", { ...h, requestId: W }), de(await r.hubQuery(`industrial/preview-result/${W}`)), await X();
    } catch (h) {
      ie(h instanceof Error ? h.message : String(h));
    } finally {
      w(!1);
    }
  }, [r, le, X, ge, Y]);
  return /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(N.Title, { level: 4, style: { margin: 0 }, children: [
      "采集绑定",
      /* @__PURE__ */ u(E, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    qt && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: qt }),
    /* @__PURE__ */ C(K, { wrap: !0, children: [
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 0 ? "primary" : "default",
          onClick: () => B(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 1 ? "primary" : "default",
          onClick: () => B(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 2 ? "primary" : "default",
          onClick: () => B(2),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 3 ? "primary" : "default",
          onClick: () => B(3),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 4 ? "primary" : "default",
          onClick: () => B(4),
          children: "5 业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ C("div", { hidden: Ge !== 0, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: $ || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              J(h);
              const A = y.find((L) => L.workflowId === h);
              A && z(Number(A.version) || 1);
            },
            options: y.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "选择机台",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择机台",
            value: U,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => S(h),
            options: p.map((h) => ({ value: h.id, label: h.name }))
          }
        ),
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: b,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => q(h),
            options: m.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ C(N.Text, { type: "secondary", style: { display: "block" }, children: [
        "影响范围：工作流 ",
        $ || "未选择",
        " 当前被 ",
        Number(((Zl = l == null ? void 0 : l.byWorkflow) == null ? void 0 : Zl[$ ?? ""]) ?? 0),
        " 条绑定引用； 文件格式 ",
        b.length ? b.join(", ") : "未选择",
        " 当前被 ",
        b.reduce(
          (h, A) => {
            var L;
            return h + Number(((L = l == null ? void 0 : l.byFileProfile) == null ? void 0 : L[A]) ?? 0);
          },
          0
        ),
        " 条绑定使用。"
      ] }),
      (() => {
        const h = b.map((L) => m.find((W) => W.id === L)).filter((L) => L ? Array.isArray(L.requiredFields) && L.requiredFields.length > 0 || Array.isArray(L.columns) && L.columns.length > 0 || L.mapping && Object.keys(L.mapping).length > 0 : !1);
        if (h.length === 0) return null;
        const A = h.map((L) => L.name).join("、");
        return /* @__PURE__ */ u(
          je,
          {
            type: "info",
            showIcon: !0,
            "data-testid": "profile-override-notice",
            message: `绑定运行时「${A}」的映射/校验/目标表/登记表配置会覆盖工作流节点同名配置`,
            description: "设计器里的同名节点配置仅用于调试运行；生产语义以 FileProfile 为准。如需更改请在文件配置中修改。"
          }
        );
      })(),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Pr || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => St(h ?? ""),
            options: hr.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", disabled: !Pr, onClick: () => St(""), children: "清除分组" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Or(new Set(me)), children: "全选关系" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Or(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        Ke,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: Ar,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, A) => /* @__PURE__ */ C(K, { size: 4, children: [
                /* @__PURE__ */ u(
                  E,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${A.name} 整行切换`,
                    onClick: () => Cv(A.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: A.name }),
                /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
                  "(",
                  A.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...b.map((h) => {
              var A, L;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ C(K, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    mu,
                    {
                      "aria-label": `全选文件格式 ${((A = m.find((W) => W.id === h)) == null ? void 0 : A.name) ?? h}`,
                      checked: Ar.length > 0 && Ar.every((W) => Se.has(Ae(W.id, h))),
                      indeterminate: Ar.some((W) => Se.has(Ae(W.id, h))) && !Ar.every((W) => Se.has(Ae(W.id, h))),
                      onChange: () => Sv(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((L = m.find((W) => W.id === h)) == null ? void 0 : L.name) ?? h })
                ] }),
                render: (W, Oe) => {
                  var se;
                  return /* @__PURE__ */ u(
                    mu,
                    {
                      "aria-label": `${Oe.name} 使用 ${((se = m.find((Lv) => Lv.id === h)) == null ? void 0 : se.name) ?? h}`,
                      checked: Se.has(Ae(Oe.id, h)),
                      onChange: () => Iv(Oe.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(yu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ C(K, { wrap: !0, children: [
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: $ ?? "",
              onChange: (h) => J(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            zr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: H,
              onChange: (h) => z(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: U.join(","),
              onChange: (h) => S(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => q(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: Ie.join(","),
              onChange: (h) => M(h.target.value.split(",").map((A) => A.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            he,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: Ee,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: Re,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: tr,
              onChange: (h) => Ir(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: Me,
              onChange: (h) => Fe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: ne,
              onChange: (h) => pe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: He,
              onChange: (h) => nr(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: cr,
              onChange: (h) => Ye(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: Ge !== 1, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 预览并创建" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          S(p.map((h) => h.id)), q(m.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          Ye([...fe].filter((h) => !me.includes(h)).join(",")), S([]), q([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { type: "primary", loading: sr, onClick: () => void Tv(), children: "生成绑定" }),
        /* @__PURE__ */ u(E, { loading: sr, onClick: () => void Av(), children: "预览绑定" })
      ] }),
      ce && /* @__PURE__ */ u(
        je,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${ce.total} 组合，创建 ${ce.create}`,
          description: `冲突 ${((eu = ce.conflicts) == null ? void 0 : eu.length) ?? 0}；缺失 ${((ru = ce.missing) == null ? void 0 : ru.length) ?? 0}；错误 ${((tu = ce.errors) == null ? void 0 : tu.length) ?? 0}`
        }
      ),
      ((nu = ce == null ? void 0 : ce.items) == null ? void 0 : nu.length) > 0 && /* @__PURE__ */ u(
        Ke,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: ce.items,
          columns: Gp
        }
      ),
      ke && /* @__PURE__ */ u(
        je,
        {
          type: (au = ke.errors) != null && au.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ke.valid ?? 0}/${ke.total ?? 0} 行有效`,
          description: (ke.errors ?? []).map((h, A) => /* @__PURE__ */ C("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, A))
        }
      )
    ] }),
    /* @__PURE__ */ C("div", { hidden: Ge !== 2, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        V.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: Z,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => ue(h.target.value)
        }
      ),
      /* @__PURE__ */ u(E, { loading: sr, onClick: () => void $v(), children: "导入机台" }),
      /* @__PURE__ */ u(yu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ C(K, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            V.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: er,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => ye(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: sr, onClick: () => void xv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            V.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: Ve,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => ve(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: sr, onClick: () => void Ov(), children: "预览导入" }),
          /* @__PURE__ */ u(E, { loading: sr, onClick: () => void Pv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ C(K, { wrap: !0, children: [
            /* @__PURE__ */ u(
              ot,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (pn("machines", h), !1),
                children: /* @__PURE__ */ u(E, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              ot,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (pn("profiles", h), !1),
                children: /* @__PURE__ */ u(E, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              ot,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (pn("bindings", h), !1),
                children: /* @__PURE__ */ u(E, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ C(K, { wrap: !0, children: [
            /* @__PURE__ */ u(E, { onClick: () => void Mv(), children: "导出配置" }),
            /* @__PURE__ */ u(E, { loading: sr, onClick: () => void Fv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              ot,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Dv(h), !1),
                children: /* @__PURE__ */ u(E, { children: "上传配置文件" })
              }
            )
          ] }),
          O && /* @__PURE__ */ u(
            je,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${O.workflows ?? 0} · 机台 ${O.machines ?? 0} · 资源 ${O.resources ?? 0} · 绑定 ${O.bindings ?? 0}`,
              description: O.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : O.message
            }
          ),
          (R == null ? void 0 : R.dependencies) && /* @__PURE__ */ u(
            je,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${R.formatVersion ?? 1} · ${R.dependencies.length} 项依赖`,
              description: R.dependencies.map((h, A) => /* @__PURE__ */ C("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, A))
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: Y,
              onChange: (h) => Te(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: le,
              onChange: (h) => Ze(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            V.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: ge,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => j(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: Ge !== 3, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(
          zr,
          {
            "aria-label": "升级到模板版本",
            min: 1,
            value: ee,
            onChange: (h) => be(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ u(E, { loading: sr, onClick: () => void Nv(), children: "升级当前工作流绑定版本" })
      ] }),
      /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((iu = Ce == null ? void 0 : Ce.runs) == null ? void 0 : iu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((Ce == null ? void 0 : Ce.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        V,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: Le,
          onChange: (h) => Be(h.target.value)
        }
      ),
      /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
        "共 ",
        a,
        " 条绑定；当前显示第 ",
        i + 1,
        " 页（每页 20 条），筛选由服务端执行。"
      ] }),
      /* @__PURE__ */ u(
        Ke,
        {
          rowKey: "id",
          dataSource: t,
          pagination: {
            current: i + 1,
            pageSize: 20,
            total: a,
            showSizeChanger: !1,
            onChange: (h) => void ae(h - 1, Le)
          },
          columns: [
            { title: "绑定", dataIndex: "name" },
            { title: "机台", dataIndex: "machineId" },
            { title: "文件配置", dataIndex: "fileProfileId" },
            {
              title: "格式版本",
              dataIndex: "fileProfileVersion",
              render: (h) => h > 0 ? `v${h}` : "跟随当前"
            },
            { title: "模板版本", dataIndex: "workflowVersion" },
            { title: "触发", key: "trigger", render: (h, A) => {
              var W;
              const L = A.trigger;
              if (!L) return "—";
              if (L.kind === "schedule") {
                const Oe = (W = L.config) == null ? void 0 : W.timezone;
                return `定时 ${L.cron ?? ""}`.trim() + (Oe ? `（${Oe}）` : "（主机时区）");
              }
              return L.kind === "file" ? "监听文件" : "手动";
            } },
            { title: "运行参数", key: "parameters", render: (h, A) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${A.id}`, children: Object.entries(A.parameters ?? {}).map(([L, W]) => `${L}=${W}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, A) => /* @__PURE__ */ C(K, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => qv(A), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Rv(A, !A.enabled), children: A.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Jl(A, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void Jl(A, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, A) => /* @__PURE__ */ C(K, { size: 2, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(A.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(A.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(A.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, A) => {
              const L = ((Ce == null ? void 0 : Ce.runs) ?? []).filter((W) => W.workflowId === A.workflowId);
              return /* @__PURE__ */ u(N.Text, { style: { fontSize: 11 }, children: L.length ? `最近运行 ${L[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      Tr,
      {
        open: dr !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => nt(null),
        onOk: () => void Ev(),
        width: 880,
        confirmLoading: sr,
        children: dr && /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            je,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((su = dr.report) == null ? void 0 : su.create) ?? 0} 条绑定，共 ${((ou = dr.report) == null ? void 0 : ou.total) ?? 0} 个组合`,
              description: `冲突 ${((uu = (lu = dr.report) == null ? void 0 : lu.conflicts) == null ? void 0 : uu.length) ?? 0}；缺失 ${((du = (cu = dr.report) == null ? void 0 : cu.missing) == null ? void 0 : du.length) ?? 0}；错误 ${((hu = (fu = dr.report) == null ? void 0 : fu.errors) == null ? void 0 : hu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            Ke,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((pu = dr.report) == null ? void 0 : pu.items) ?? [],
              columns: Gp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      Tr,
      {
        open: re !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => rr(null),
        onOk: () => void kv(),
        width: 720,
        confirmLoading: sr,
        children: re && /* @__PURE__ */ C(K, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "绑定名称",
              value: re.name ?? "",
              onChange: (h) => rr({ ...re, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ C(K, { children: [
            /* @__PURE__ */ u(Q, { label: "工作流", children: /* @__PURE__ */ u(
              he,
              {
                "aria-label": "编辑工作流",
                value: re.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => rr({ ...re, workflowId: h }),
                options: y.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "工作流版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(re.workflowVersion) || 1,
                onChange: (h) => rr({
                  ...re,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "机台", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "编辑机台",
              value: re.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: p.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...re, machineId: h })
            }
          ) }),
          /* @__PURE__ */ C(K, { children: [
            /* @__PURE__ */ u(Q, { label: "文件配置", children: /* @__PURE__ */ u(
              he,
              {
                "aria-label": "编辑文件格式",
                value: re.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: m.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => rr({ ...re, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(re.fileProfileVersion) || 0,
                onChange: (h) => rr({
                  ...re,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "来源资源", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "编辑来源资源",
              value: re.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: k.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...re, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            he,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: re.targetResourceIds ?? [],
              options: k.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...re, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ C(K, { children: [
            /* @__PURE__ */ u(Q, { label: "触发策略", hint: "调度器处理手动与定时；事件/文件触发已并入绑定的业务日期与迟到探测", children: /* @__PURE__ */ u(
              he,
              {
                "aria-label": "编辑触发策略",
                value: ((gu = re.trigger) == null ? void 0 : gu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => rr({
                  ...re,
                  trigger: { ...re.trigger, kind: h }
                }),
                options: [
                  { value: "manual", label: "手动" },
                  { value: "schedule", label: "定时" }
                ]
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "Cron", children: /* @__PURE__ */ u(
              V,
              {
                "aria-label": "编辑 Cron",
                value: ((vu = re.trigger) == null ? void 0 : vu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => rr({
                  ...re,
                  trigger: { ...re.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            V,
            {
              "aria-label": "编辑运行参数",
              value: jr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Ct(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ C("div", { hidden: Ge !== 4, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "5. 业务日期（维护与重开）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(Q, { label: "绑定", children: /* @__PURE__ */ u(
          he,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "搜索绑定（服务端按名称/ID）",
            value: Wr,
            style: { minWidth: 220 },
            showSearch: !0,
            filterOption: !1,
            onSearch: (h) => void we(h),
            onChange: (h) => cn(h ?? void 0),
            options: Array.from(new Map(
              [...t, ...c].map((h) => [h.id, h])
            ).values()).map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "业务日期", children: /* @__PURE__ */ u(
          V,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Qr,
            onChange: (h) => dn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "原因", children: /* @__PURE__ */ u(
          V,
          {
            "aria-label": "维护原因",
            value: at,
            onChange: (h) => fn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ C(K, { align: "end", children: [
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: sr,
              onClick: () => void Ql("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: sr,
              onClick: () => void Ql("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const rC = ["sqlite", "sqlserver", "postgresql", "mysql", "oracle"];
function tC({ ctx: e }) {
  const [r, t] = _([]), [n, a] = _(""), [s, i] = _([]), [o, l] = _(""), [d, c] = _([]), [f, p] = _([]), [v, m] = _(0), [g, y] = _(null), [P, k] = _(!1);
  De(() => {
    (async () => {
      try {
        const S = kl(await e.hubQuery("industrial/resources")).filter((b) => rC.includes(b.type));
        t(S), a((b) => {
          var q;
          return b || ((q = S[0]) == null ? void 0 : q.id) || "";
        });
      } catch (S) {
        y(S instanceof Error ? S.message : String(S));
      }
    })();
  }, [e]);
  const F = G(async (S, b, q) => {
    var $;
    if (S) {
      k(!0), y(null);
      try {
        const J = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: J,
          resourceId: S,
          table: b,
          offset: q
        });
        const H = await e.hubQuery(`industrial/preview-result/${J}`), z = (H == null ? void 0 : H.data) ?? H;
        if (i(Array.isArray(z.tables) ? z.tables : []), c(Array.isArray(z.columns) ? z.columns : []), p(Array.isArray(z.rows) ? z.rows : []), m(q), b) l(b);
        else if (($ = z.tables) != null && $.length) {
          const ne = z.tables.includes("records") ? "records" : z.tables[0];
          l(ne), await F(S, ne, 0);
        }
      } catch (J) {
        const H = J instanceof Error ? J.message : String(J);
        !H.includes("Failed to fetch") && H !== "The operation was aborted." && y(H);
      } finally {
        k(!1);
      }
    }
  }, [e]), U = Je(F);
  return U.current = F, De(() => {
    n && U.current(n, "", 0);
  }, [n]), /* @__PURE__ */ C(K, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(je, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      je,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可浏览的数据库目标",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var S;
          return (S = e.navigate) == null ? void 0 : S.call(e, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ) : /* @__PURE__ */ C(Sr, { children: [
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "目标资源" }),
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "目标资源",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: n || void 0,
            onChange: (S) => a(S),
            options: r.map((S) => ({
              value: S.id,
              label: `${S.name} (${S.type})`
            }))
          }
        ),
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "数据表" }),
        /* @__PURE__ */ u(
          he,
          {
            "aria-label": "数据表",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: o || void 0,
            placeholder: "选择数据表",
            onChange: (S) => void F(n, S, 0),
            options: s.map((S) => ({ value: S, label: S }))
          }
        ),
        /* @__PURE__ */ u(E, { loading: P, onClick: () => void F(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ C(K, { wrap: !0, children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void F(n, o, Math.max(0, v - 200)),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ C(N.Text, { type: "secondary", children: [
          "第 ",
          Math.floor(v / 200) + 1,
          " 页 · ",
          f.length,
          " 行"
        ] }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: f.length < 200,
            onClick: () => void F(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        Ke,
        {
          rowKey: (S, b) => String(b),
          size: "small",
          loading: P,
          dataSource: f,
          pagination: !1,
          scroll: { x: "max-content" },
          locale: { emptyText: /* @__PURE__ */ u(
            br,
            {
              image: br.PRESENTED_IMAGE_SIMPLE,
              description: o ? "该表还没有数据" : "请选择数据表"
            }
          ) },
          columns: d.map((S) => ({
            title: S.title,
            dataIndex: S.key,
            key: S.key,
            render: (b) => b == null ? "—" : String(b)
          }))
        }
      )
    ] })
  ] });
}
const nC = `
.industrial-designer{display:flex;flex-direction:column;width:100%;height:calc(100vh - 152px);min-height:520px;background:transparent;overflow:hidden}
.industrial-header{height:auto;min-height:52px;padding:8px 14px;background:#102542;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:nowrap;line-height:normal;border-radius:10px}
.industrial-title{display:flex;align-items:center;gap:8px;min-width:0;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.industrial-title .ant-typography{color:#fff!important}
.industrial-title .ant-typography-secondary{color:#9db2d0!important}
.industrial-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;row-gap:6px;min-width:0}
@media (min-width:1500px){.industrial-toolbar{flex-wrap:nowrap}}
.industrial-toolbar-divider{width:1px;height:20px;background:rgba(255,255,255,.24);flex:none}
.industrial-resource-select{width:132px;flex:none}
.industrial-backfill-input{width:128px;flex:none}
.industrial-body{display:grid;grid-template-columns:264px minmax(0,1fr);gap:0;flex:1;min-height:0;margin-top:8px;background:transparent}
.industrial-body--collapsed{grid-template-columns:44px minmax(0,1fr)}
.industrial-palette{height:100%;overflow:auto;padding:12px;background:#fff;border-radius:10px;border:1px solid #e8edf4}
.industrial-palette-rail{height:100%;display:flex;align-items:flex-start;justify-content:center;padding-top:12px;background:#fff;border-radius:10px;border:1px solid #e8edf4;writing-mode:vertical-rl}
.industrial-palette-rail .ant-btn{writing-mode:vertical-rl;height:auto;padding:8px 2px}
.industrial-workflow-select{width:100%;margin-bottom:10px}
.industrial-center{display:flex;flex-direction:column;min-width:0;min-height:0;padding:0;background:transparent}
.industrial-palette-group{margin-top:12px}
.industrial-palette-group>.ant-typography{display:block;margin-bottom:5px;color:#5c6b80;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.industrial-palette-node{margin-top:7px;padding:8px 10px;border:1px solid #dae3f0;border-radius:9px;background:#f9fbff;cursor:grab;transition:border-color .12s ease,box-shadow .12s ease,transform .12s ease}
.industrial-palette-node:hover{border-color:#4d6bfe;box-shadow:0 3px 12px rgba(77,107,254,.14);transform:translateY(-1px)}
.industrial-palette-node-title{font-size:13px;font-weight:600;color:#1f2b3d}
.industrial-palette-node-meta,.industrial-palette-node-ports{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.industrial-canvas-wrap{position:relative;flex:1;min-width:0;min-height:0;border:1px solid #dfe7f2;border-radius:10px;background:#fff;overflow:hidden}
.industrial-graph{position:relative;width:100%;height:100%}
.industrial-graph-host{width:100%;height:100%;cursor:grab}
.industrial-graph-hint{position:absolute;left:10px;top:10px;z-index:2;pointer-events:none;padding:3px 9px;border-radius:999px;background:rgba(16,37,66,.78);color:#fff;font-size:11px}
.industrial-graph-hint button{pointer-events:auto;margin-left:8px;border:0;border-radius:999px;background:#fff;color:#102548;padding:1px 8px;font-size:11px;cursor:pointer}
.industrial-properties-drawer .ant-drawer-body{padding:14px 18px}
.industrial-properties-body{min-width:0}
.industrial-edge-ports{display:flex;flex-direction:column;gap:4px}
.industrial-issue{display:flex;flex-direction:column;gap:2px;margin-bottom:8px;font-size:12px}
.industrial-kv-editor,.industrial-list-editor{display:flex;flex-direction:column;gap:5px}
.industrial-kv-row,.industrial-list-row{display:flex;align-items:center;gap:6px}
.industrial-kv-row>*:first-child,.industrial-list-row>*:first-child{flex:1;min-width:0}
.industrial-kv-row>*:nth-child(2){flex:1;min-width:0}
.industrial-kv-row>:last-child{flex:0 0 auto}
.industrial-kv-header{display:flex;gap:6px;padding:0 2px;color:#8c8c8c;font-size:11px}
.industrial-kv-header span{flex:1;min-width:0}
.industrial-kv-header span:last-child{flex:0 0 30px}
.industrial-editor-error{display:block;font-size:11px}
@media(max-width:1180px){.industrial-body{grid-template-columns:224px minmax(0,1fr)}.industrial-resource-select{width:104px}.industrial-backfill-input{width:104px}}
.industrial-context-menu{position:absolute;z-index:30;display:flex;flex-direction:column;min-width:120px;padding:4px;background:#fff;border:1px solid #dfe7f2;border-radius:8px;box-shadow:0 6px 18px rgba(20,40,80,.16)}
.industrial-context-menu button{border:0;background:transparent;padding:6px 8px;text-align:left;font-size:12px;color:#1f2b3d;cursor:pointer;border-radius:4px}
.industrial-context-menu button:hover{background:#f0f4ff}
.industrial-sample-preview{max-height:110px;overflow:auto;padding:6px 8px;background:#f7f9fc;border:1px solid #e8edf4;border-radius:6px;font-size:11px;margin:4px 0 8px}
`;
function aC(e) {
  jv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = nC, document.head.appendChild(r));
  const t = ({ ctx: s }) => ml(xI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => ml(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", PI),
    n("industrial-resource-console", NI),
    n("industrial-credential-console", MI),
    n("industrial-execution-center", LI),
    n("industrial-file-details", zI),
    n("industrial-machine-console", UI),
    n("industrial-collection-wizard", GI),
    n("industrial-file-profiles", XI),
    n("industrial-binding-console", eC),
    n("industrial-target-browser", tC)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  xm as g,
  aC as r
};
