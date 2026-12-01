let tt = null;
function bv(e) {
  tt = e;
}
function We() {
  if (!tt && typeof globalThis < "u" && (tt = globalThis.__CORDIS_CONSOLE ?? null), !tt)
    throw new Error("[industrial-designer] console facade is not available");
  return tt;
}
const d = (...e) => We().jsxRuntime.jsx(...e), E = (...e) => We().jsxRuntime.jsxs(...e), Rr = (e) => We().jsxRuntime.jsx(We().jsxRuntime.Fragment, e), ou = (...e) => We().React.createElement(...e), L = (...e) => We().React.useCallback(...e), Re = (...e) => We().React.useEffect(...e), kr = (...e) => We().React.useMemo(...e), Le = (...e) => We().React.useRef(...e), I = (...e) => We().React.useState(...e), Ie = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], We().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return ou(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, De = Ie("Alert"), O = Ie("Button"), ol = Ie("Checkbox"), ul = Ie("Collapse"), ll = Ie("Divider"), _v = Ie("Drawer"), wv = Ie("Dropdown"), xp = Ie("Empty"), uu = Object.assign(Ie("Form"), {
  Item: Ie("Form.Item"),
  useForm: (...e) => We().antd.Form.useForm(...e)
}), G = Object.assign(Ie("Input"), {
  Number: Ie("InputNumber"),
  TextArea: Ie("Input.TextArea"),
  Password: Ie("Input.Password")
}), Gr = Ie("InputNumber"), Iv = Object.assign(Ie("Layout"), {
  Header: Ie("Layout.Header"),
  Content: Ie("Layout.Content")
}), br = Ie("Modal"), me = Ie("Select"), U = Ie("Space"), Rp = Ie("Spin"), Vr = Ie("Switch"), Me = Ie("Table"), er = Ie("Tag"), wt = Ie("Upload"), j = Object.assign(Ie("Typography"), {
  Title: Ie("Typography.Title"),
  Text: Ie("Typography.Text"),
  Paragraph: Ie("Typography.Paragraph")
}), Cv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = We().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Tp = 148, Pp = 46, cl = {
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
}, dl = (e) => cl[e] ?? cl[e.split(".")[0]] ?? "#4d6bfe";
function Ap(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function qv(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), s = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((i) => !!i.error || /fail|error|interrupted/i.test(i.status ?? "")).map((i) => i.nodeId));
  return {
    nodes: e.nodes.map((i) => {
      const o = r.get(i.type), u = (o == null ? void 0 : o.category) ?? "General", c = a.has(i.id);
      return {
        id: i.id,
        states: c ? ["__industrial_selected__"] : [],
        data: {
          label: (o == null ? void 0 : o.name) ?? i.type,
          nodeTypeId: i.type,
          category: u,
          icon: (o == null ? void 0 : o.icon) ?? "AppstoreOutlined",
          config: { ...i.config }
        },
        style: {
          x: i.x,
          y: i.y,
          fill: dl(u),
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : dl(u),
          lineWidth: s.has(i.id) || c ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((l, f, p) => ({
              key: `in:${l.name}`,
              placement: [0, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: l.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((l, f, p) => ({
              key: `out:${l.name}`,
              placement: [1, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: l.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((i) => ({
      id: Ap(i),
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
const nt = 20;
function Op(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / nt) * nt,
      y: Math.round(o / nt) * nt
    });
  }
  return a;
}
function Sv(e, r) {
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
        size: [Tp, Pp],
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
      { type: "grid-line", size: nt, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Np()
  };
}
const Ev = "__industrial_drag_target__", kv = "__industrial_connect_source__", an = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, fl = (e, r) => {
  var l, f;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(u - Tp / 2) <= 14 && c <= Pp / 2 + 10;
};
function Np(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var u;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((c) => ({
      id: String(c.id),
      data: c.data ?? {},
      style: c.style ?? {}
    })), o = Op(
      { nodes: i },
      ((u = e.allowedIds) == null ? void 0 : u.call(e)) ?? /* @__PURE__ */ new Set(),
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
      enable: (n) => n.targetType === "canvas" || an(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Ev,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !fl(e, n) && !an(e, n),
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
      state: kv,
      enable: (n) => an(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : fl(e, n) ? (r.armed = !0, !0) : !1,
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
const xv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Rv(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: s,
    onSelect: i,
    onDropNode: o,
    onCreateEdge: u,
    onPositions: c,
    onSelectIds: l,
    onGraphReady: f,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: y,
    onDeleteEdgeById: g
  } = e, m = Le(null), T = Le(null), x = Le(!1), F = Le(!1), z = Le({ armed: !1 }), C = Le(null), [b, S] = I(null), N = Le({ onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c });
  N.current = { onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const W = a.length ? a : n ? [n] : [], V = kr(
    () => qv(r, t, W, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), B = Le(V);
  B.current = V;
  const Z = Le(/* @__PURE__ */ new Set());
  Z.current = new Set(r.nodes.map((D) => D.id)), Re(() => {
    const D = (A) => {
      A.code === "Space" && !A.repeat && (F.current = !0);
    }, J = (A) => {
      A.code === "Space" && (F.current = !1);
    }, le = () => {
      F.current = !1;
    };
    return window.addEventListener("keydown", D), window.addEventListener("keyup", J), window.addEventListener("blur", le), () => {
      window.removeEventListener("keydown", D), window.removeEventListener("keyup", J), window.removeEventListener("blur", le);
    };
  }, []), Re(() => {
    const D = m.current;
    if (!D || x.current) return;
    let J = !1;
    return import("./esm-YELHkrSW.js").then(({ Graph: le }) => {
      if (J || !m.current || x.current) return;
      const A = Sv(B.current, D), Y = new le({
        ...A,
        behaviors: Np({
          graph: {
            getNodeData: () => {
              var q;
              return ((q = T.current) == null ? void 0 : q.getNodeData()) ?? [];
            },
            getCanvasByClient: (q) => {
              var M;
              const k = ((M = T.current) == null ? void 0 : M.getCanvasByClient(q)) ?? q;
              return [k[0], k[1]];
            }
          },
          isPanModifier: () => F.current,
          gestureOrigin: () => C.current,
          connectionState: z.current,
          allowedIds: () => Z.current,
          onPositions: (q) => N.current.onPositions(q),
          onSelectIds: (q) => l == null ? void 0 : l(q),
          onCreateEdge: (q, k) => N.current.onCreateEdge(q, k)
        })
      });
      Y.on("node:click", (q) => {
        const k = xv(q);
        k && N.current.onSelect(k);
      }), Y.on("edge:click", (q) => {
        var M, fe, te;
        const k = q;
        (te = (fe = N.current).onSelectEdge) == null || te.call(fe, ((M = k.target) == null ? void 0 : M.id) ?? null);
      }), Y.on("node:contextmenu", (q) => {
        var M, fe, te;
        const k = q;
        (M = k.target) != null && M.id && S({
          x: ((fe = k.client) == null ? void 0 : fe.x) ?? 0,
          y: ((te = k.client) == null ? void 0 : te.y) ?? 0,
          type: "node",
          id: k.target.id
        });
      }), Y.on("edge:contextmenu", (q) => {
        var M, fe, te;
        const k = q;
        (M = k.target) != null && M.id && S({
          x: ((fe = k.client) == null ? void 0 : fe.x) ?? 0,
          y: ((te = k.client) == null ? void 0 : te.y) ?? 0,
          type: "edge",
          id: k.target.id
        });
      }), Y.on("canvas:click", () => N.current.onSelect(null)), Y.on("pointerdown", (q) => {
        const k = q;
        C.current = k.client ? { x: k.client.x, y: k.client.y } : null;
      }), Y.on("pointerup", () => {
        queueMicrotask(() => {
          z.current.armed = !1, C.current = null;
        });
      }), T.current = Y, D.__industrialGraph = Y, f == null || f(Y), x.current = !0, Y.render();
    }), () => {
      J = !0;
    };
  }, []), Re(() => {
    const D = T.current;
    !D || !x.current || (D.setData(V), D.draw());
  }, [V]), Re(() => () => {
    var D;
    (D = T.current) == null || D.destroy(), T.current = null, x.current = !1;
  }, []);
  const ee = () => {
    const D = T.current;
    if (!D) return;
    const J = D.getNodeData().map((A) => ({
      id: String(A.id),
      data: A.data ?? {},
      style: A.style ?? {}
    })), le = Op({ nodes: J }, Z.current);
    N.current.onPositions(le);
  };
  return /* @__PURE__ */ d("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ E("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ d(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (D) => D.preventDefault(),
        onDrop: (D) => {
          D.preventDefault();
          const J = D.dataTransfer.getData("application/x-industrial-node") || D.dataTransfer.getData("text/plain");
          if (!J) return;
          const le = T.current, A = m.current;
          if (!le || !A) return;
          const Y = A.getBoundingClientRect(), q = le.getCanvasByViewport([
            D.clientX - Y.left,
            D.clientY - Y.top
          ]);
          N.current.onDropNode(J, q[0], q[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ d("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            y == null || y(b.id), S(null);
          },
          children: "复制节点"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            v == null || v(b.id), S(null);
          },
          children: "删除节点"
        }
      )
    ] }) : /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            p == null || p(b.id), S(null);
          },
          children: "编辑连线"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            g == null || g(b.id), S(null);
          },
          children: "删除连线"
        }
      )
    ] }) }),
    /* @__PURE__ */ E("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-snap", onClick: ee, children: "对齐到网格" })
    ] })
  ] }) });
}
function Tv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(i), a.set(o, u);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ E("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ d(j.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ d(Rp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ d(j.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ d(xp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ E("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ d(j.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((u) => /* @__PURE__ */ E(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (c) => s(c, u),
          onClick: () => n == null ? void 0 : n(u.nodeTypeId),
          onKeyDown: (c) => {
            (c.key === "Enter" || c.key === " ") && (n == null || n(u.nodeTypeId));
          },
          title: u.description || u.nodeTypeId,
          children: [
            /* @__PURE__ */ d("div", { className: "industrial-palette-node-title", children: u.name }),
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ d(er, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ E("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ E(er, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ E(er, { bordered: !1, color: "green", children: [
                "out ",
                c.name,
                ": ",
                c.type
              ] }, `out-${c.name}`))
            ] })
          ]
        },
        u.nodeTypeId
      ))
    ] }, i))
  ] });
}
const xt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Pv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function sn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Pv(e), x: t, y: n };
}
function sr(e, r) {
  return e.get(r);
}
function Rt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function gu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function It(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (gu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ve = (e, r, t) => ({ path: e, code: r, message: t });
function Dp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Av(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), s = e.nodes.find((l) => l.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Ve(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => Dp(l, r)))
    return { definition: e };
  const i = sr(t, a.type), o = sr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Ve(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Rt(i, r.sourcePort, "outputs"), c = Rt(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ve(n, "PORT_MISSING", "declared port does not exist") } : gu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ve(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function on(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function un(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Ov(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Nv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function ln(e, r) {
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
function Dv(e) {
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
        const u = a(o);
        if (u) return u;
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
function hl(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ve("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ve("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ve(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = sr(r, o.type);
    if (!u) {
      n.push(Ve(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    s.set(o.id, u);
    const c = u.configurationSchema.required ?? [];
    for (const l of c) {
      const f = o.config[l];
      (f == null || f === "") && n.push(Ve(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ve(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ve(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Rt(f, o.sourcePort, "outputs"), y = Rt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(Ve(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    gu(v.type, y.type) || n.push(Ve(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = s.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ve(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = Dv(e);
  return i && n.push(Ve(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const lu = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Mv(e) {
  const r = lu(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Mp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && lu(e.items).type === "string" ? "string-list" : e.type === "object" && lu(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function cu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function pl(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function Ct(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function $v(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Mp(a) === "key-value")
      for (const s of cu(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function du({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, u] = I(() => cu(e)), [c, l] = I(i);
  Re(() => {
    i !== c && (u(cu(e)), l(i));
  }, [i, c, e]);
  const f = (v) => {
    u(v), r == null || r(pl(v).record);
  }, { duplicateKeys: p } = pl(o);
  return /* @__PURE__ */ E("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.map((v, y) => /* @__PURE__ */ E("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ d(
        me,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${y + 1}`,
          onClick: () => f(o.filter((g, m) => m !== y)),
          children: "删"
        }
      )
    ] }, y)),
    /* @__PURE__ */ d(
      O,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ E(j.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Fv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(Ct(e)), [s, i] = I(() => Ct(e)), [o, u] = I(a);
  Re(() => {
    a !== o && (i(Ct(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    i(l), r == null || r(Ct(l));
  };
  return /* @__PURE__ */ E("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ d("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ d("option", { value: l }, l)) }),
    s.map((l, f) => /* @__PURE__ */ E("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `字段 ${f + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(s.map((v, y) => y === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${f + 1}`,
          onClick: () => c(s.filter((p, v) => v !== f)),
          children: "删"
        }
      )
    ] }, f)),
    /* @__PURE__ */ d(O, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ d(j.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Lv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = I(t), [s, i] = I(null);
  Re(() => {
    a(t), i(null);
  }, [t]);
  const o = (u) => {
    a(u);
    try {
      const c = JSON.parse(u);
      i(null), r == null || r(c);
    } catch (c) {
      i(c.message);
    }
  };
  return /* @__PURE__ */ E("div", { children: [
    /* @__PURE__ */ d(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    s && /* @__PURE__ */ d(j.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function jv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ E("div", { children: [
    /* @__PURE__ */ d(
      me,
      {
        "aria-label": a,
        allowClear: !0,
        placeholder: "未选择",
        showSearch: !0,
        optionFilterProp: "label",
        value: e || void 0,
        onChange: (u) => r == null ? void 0 : r(u || void 0),
        options: i
      }
    ),
    o && /* @__PURE__ */ E(
      j.Text,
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
    /* @__PURE__ */ d(O, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function zv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let u, c = "value";
  switch (Mp(r)) {
    case "resource":
      u = /* @__PURE__ */ d(
        jv,
        {
          resources: n,
          resourceType: a,
          label: String(r.title ?? e),
          onCreate: o
        }
      );
      break;
    case "enum":
      u = /* @__PURE__ */ d(
        me,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ d(Gr, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ d(Vr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ d(
        du,
        {
          testId: `field-${e}`,
          valueOptions: Mv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ d(Fv, { testId: `field-${e}`, suggestions: $v(s, i) });
      break;
    case "json":
      u = /* @__PURE__ */ d(Lv, {});
      break;
    default:
      u = /* @__PURE__ */ d(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ d(
    uu.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const l = r.examples, f = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(l) && l.length > 0 ? `示例：${l.map((p) => String(p)).join("、")}` : null
        ].filter((p) => typeof p == "string" && p.length > 0);
        return f.length > 0 ? /* @__PURE__ */ d("span", { "data-testid": `field-hint-${e}`, children: f.join(" · ") }) : void 0;
      })(),
      valuePropName: c,
      rules: t && c === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: u
    },
    e
  );
}
function Bv(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: s,
    resources: i,
    issues: o,
    onApplyConfig: u,
    onDeleteNode: c,
    onDeleteEdge: l,
    onCreateEdge: f,
    onUpdateEdge: p,
    onSelectNode: v,
    onCreateResource: y,
    selectedEdgeId: g,
    sampleLines: m
  } = e, [T] = uu.useForm(), [x, F] = I("{}"), [z, C] = I(null), [b, S] = I(), [N, W] = I(), [V, B] = I(!1), [Z, ee] = I(!1);
  Re(() => {
    T.setFieldsValue((r == null ? void 0 : r.config) ?? {}), F(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), C(null);
  }, [T, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const he = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), D = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), J = () => {
    if (D.length > 0) {
      T.validateFields().then((q) => u(Ov((r == null ? void 0 : r.config) ?? {}, q)));
      return;
    }
    try {
      const q = JSON.parse(x);
      if (q === null || typeof q != "object" || Array.isArray(q))
        throw new Error("配置必须是 JSON 对象");
      C(null), u(q);
    } catch (q) {
      C(q.message);
    }
  }, A = (r && !V ? a.map((q, k) => ({ edge: q, index: k })).filter(({ edge: q }) => q.source === r.id || q.target === r.id) : a.map((q, k) => ({ edge: q, index: k }))).map(({ edge: q, index: k }) => ({
    ...q,
    index: k,
    key: `${k}:${q.source}->${q.target}`
  })), Y = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (q, k) => /* @__PURE__ */ d(
        me,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.source,
          onChange: (M) => p(k.index, { ...k, source: M }),
          options: n.map((M) => ({ value: M.id, label: M.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (q, k) => /* @__PURE__ */ d(
        me,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.target,
          onChange: (M) => p(k.index, { ...k, target: M }),
          options: n.map((M) => ({ value: M.id, label: M.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (q, k) => {
        const M = s.get(k.source), fe = s.get(k.target);
        return /* @__PURE__ */ E("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ d(
            me,
            {
              size: "small",
              value: k.sourcePort,
              style: { width: 110 },
              onChange: (te) => p(k.index, { ...k, sourcePort: te }),
              options: ((M == null ? void 0 : M.outputs) ?? []).map((te) => ({ label: `${te.name} (${te.type})`, value: te.name }))
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              size: "small",
              value: k.targetPort,
              style: { width: 110 },
              onChange: (te) => p(k.index, { ...k, targetPort: te }),
              options: ((fe == null ? void 0 : fe.inputs) ?? []).map((te) => ({ label: `${te.name} (${te.type})`, value: te.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (q, k) => /* @__PURE__ */ d(O, { danger: !0, size: "small", type: "text", onClick: () => l(k.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ E("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ d(xp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ d(j.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ E(U, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ d(er, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ E(er, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((q) => /* @__PURE__ */ E(er, { color: q.required ? "red" : "default", children: [
          "输入 ",
          q.name,
          " · ",
          q.type
        ] }, `in-${q.name}`)),
        t == null ? void 0 : t.outputs.map((q) => /* @__PURE__ */ E(er, { color: "green", children: [
          "输出 ",
          q.name,
          " · ",
          q.type
        ] }, `out-${q.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ E(Rr, { children: [
        /* @__PURE__ */ d(j.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ d("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ d(uu, { form: T, layout: "vertical", size: "small", style: { marginTop: 12 }, children: D.map(([q, k]) => /* @__PURE__ */ d(
        zv,
        {
          name: q,
          schema: k,
          required: he.has(q),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        q
      )) }),
      D.length === 0 && /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ d(O, { type: "link", size: "small", onClick: () => ee((q) => !q), children: Z ? "收起高级配置" : "高级配置" }),
      Z && /* @__PURE__ */ E(Rr, { children: [
        /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ d(
          G.TextArea,
          {
            rows: 8,
            value: x,
            style: { marginTop: 6 },
            onChange: (q) => F(q.target.value)
          }
        ),
        z && /* @__PURE__ */ d(j.Text, { type: "danger", style: { fontSize: 12 }, children: z }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ E(j.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ d(O, { type: "primary", block: !0, onClick: J, children: "应用配置" }),
      /* @__PURE__ */ d(O, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    g && (() => {
      const q = a.findIndex((M) => `e:${M.source}:${M.sourcePort}>${M.target}:${M.targetPort}` === g);
      if (q < 0) return null;
      const k = a[q];
      return /* @__PURE__ */ d(
        De,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${k.source}.${k.sourcePort} → ${k.target}.${k.targetPort}`,
          description: /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => l(q), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ E(ll, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      A.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ d(O, { type: "link", size: "small", onClick: () => B((q) => !q), children: V ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ E(U, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ d(
        me,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (q) => S(q || void 0),
          options: n.map((q) => ({ value: q.id, label: q.id }))
        }
      ),
      /* @__PURE__ */ d(
        me,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: N || void 0,
          onChange: (q) => W(q || void 0),
          options: n.map((q) => ({ value: q.id, label: q.id }))
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          disabled: !b || !N || b === N,
          onClick: () => {
            b && N && f(b, N);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ d(j.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ d(Me, { size: "small", columns: Y, dataSource: A, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ E(Rr, { children: [
      /* @__PURE__ */ E(ll, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((q, k) => /* @__PURE__ */ E("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ d(er, { color: "red", children: q.code }),
        /* @__PURE__ */ E(
          j.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const M = /^nodes\.([^.]+)/.exec(q.path);
              M && v(M[1]);
            },
            children: [
              q.path,
              ": ",
              q.message
            ]
          }
        )
      ] }, `${q.path}-${k}`))
    ] })
  ] });
}
const Uv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Gv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ge = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ae = (e) => Array.isArray(e) ? e : [], $ = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", xe = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function je(e) {
  const r = ge(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Gv(`${r.code}: ${r.message}`);
  return e;
}
function Kv(e) {
  const r = $(e).trim().toLowerCase();
  return Uv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Vv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ge(e), t = $(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Kv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function gl(e) {
  const r = Ae(e).map(Vv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Hv = (e) => {
  const r = ge(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Wv(e) {
  const r = ge(e), t = $(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: $(_(r, "name", "title"), t),
    description: $(_(r, "description", "desc")),
    category: $(_(r, "category", "group"), "General"),
    icon: $(_(r, "icon"), "AppstoreOutlined"),
    version: $(_(r, "version"), "1.0.0"),
    inputs: gl(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: gl(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Hv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: $(_(r, "activityType", "activity_type")),
    dependencies: Ae(_(r, "dependencies")).map((n) => $(n)).filter(Boolean)
  } : null;
}
function $p(e) {
  const r = je(e), t = Array.isArray(r) ? r : Ae(_(ge(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Wv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Fp(e) {
  const r = je(e), t = Array.isArray(r) ? r : Ae(_(ge(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ge(a), i = $(_(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: $(_(s, "name"), i),
      type: $(_(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Lp(e) {
  const r = ge(e), t = $(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: $(_(r, "name", "title"), t),
    version: xe(_(r, "version"), 1)
  } : null;
}
function jp(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "workflows", "items"))).map(Lp).filter((n) => n !== null);
}
function Tt(e) {
  const r = ge(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Qv(e) {
  const r = ge(e), t = $(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ge(_(r, "position", "layout"));
  return {
    id: t,
    type: $(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Tt(_(r, "config", "configuration")),
    x: xe(_(r, "x") ?? _(n, "x"), 0),
    y: xe(_(r, "y") ?? _(n, "y"), 0)
  };
}
function Yv(e) {
  const r = ge(e), t = $(_(r, "source", "from", "sourceId")).trim(), n = $(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: $(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: $(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function vl(e) {
  const r = je(e), t = ge(r), n = Lp(t) ?? { workflowId: "", name: "", version: 1 }, a = Ae(_(t, "nodes")).map(Qv).filter((u) => u !== null), s = Ae(_(t, "edges")).map(Yv).filter((u) => u !== null), i = ge(_(t, "trigger")), o = {
    kind: $(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : $(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : $(_(i, "eventName", "event_name")),
    config: Tt(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Ae(_(t, "resourceReferences", "resource_references")).map((u) => $(u)).filter(Boolean),
    layout: Tt(_(t, "layout"))
  };
}
const Kr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Jv(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "resources", "items"))).map((n) => {
    const a = ge(n), s = _(a, "credentialId", "credential_id");
    return {
      id: $(_(a, "id"), "—"),
      name: $(_(a, "name"), "—"),
      type: $(_(a, "type"), "—"),
      provider: $(_(a, "provider"), "—"),
      enabled: Kr(_(a, "enabled")),
      credentialId: s == null ? null : $(s),
      credentialName: _(a, "credentialName") == null ? null : $(_(a, "credentialName")),
      config: Tt(_(a, "config", "configuration"))
    };
  });
}
function zp(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "credentials", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: $(_(a, "id"), "—"),
      name: $(_(a, "name"), "—"),
      kind: $(_(a, "kind"), "—"),
      version: xe(_(a, "version"))
    };
  });
}
function Xv(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "tests", "items"))).map((n) => {
    const a = ge(n);
    return {
      resourceId: $(_(a, "resourceId", "resource_id"), "—"),
      ok: Kr(_(a, "ok")),
      detail: $(_(a, "detail"), "")
    };
  });
}
const Bp = (e) => {
  if (e == null) return null;
  const r = ge(e);
  return Object.keys(r).length === 0 ? null : {
    code: $(_(r, "code"), "OTHER"),
    message: $(_(r, "message"), ""),
    action: $(_(r, "action"), "")
  };
};
function Zv(e) {
  const r = je(e);
  return Ae(_(ge(r), "triggers", "items")).map((n) => {
    const a = ge(n), s = (i) => _(a, i) == null ? null : $(_(a, i));
    return {
      workflowId: $(_(a, "workflowId", "workflow_id"), "—"),
      version: xe(_(a, "version")),
      kind: $(_(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : xe(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : xe(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function ey(e) {
  if (e == null) return null;
  const r = je(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "files")).map((s) => {
    const i = ge(s);
    return {
      path: $(_(i, "path"), "—"),
      sourceDate: $(_(i, "sourceDate"), ""),
      inLedger: Kr(_(i, "inLedger")),
      expectedTargets: xe(_(i, "expectedTargets")),
      succeededTargets: xe(_(i, "succeededTargets")),
      incompleteTargets: xe(_(i, "incompleteTargets")),
      missingTargets: $(_(i, "missingTargets"), ""),
      wouldSkip: Kr(_(i, "wouldSkip")),
      wouldCollect: Kr(_(i, "wouldCollect")),
      duplicateRisk: Kr(_(i, "duplicateRisk"))
    };
  }), a = ge(_(t, "summary"));
  return {
    resourceId: $(_(t, "resourceId"), "—"),
    from: $(_(t, "from"), ""),
    to: $(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: xe(_(a, "discovered")),
      alreadyComplete: xe(_(a, "alreadyComplete")),
      needsCollection: xe(_(a, "needsCollection")),
      duplicateRisk: xe(_(a, "duplicateRisk"))
    }
  };
}
function ry(e) {
  const r = je(e);
  return (Array.isArray(r) ? r : Ae(_(ge(r), "files", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: $(_(a, "id"), "—"),
      collectionId: $(_(a, "collectionId", "runId"), ""),
      runId: $(_(a, "runId", "collectionId"), ""),
      path: $(_(a, "path"), "—"),
      identityKey: $(_(a, "identityKey"), ""),
      sourceResourceId: $(_(a, "sourceResourceId"), ""),
      length: xe(_(a, "length")),
      sourceDate: $(_(a, "sourceDate"), ""),
      collectedAt: $(_(a, "collectedAt"), ""),
      status: $(_(a, "status"), "—"),
      deliveries: Ae(_(a, "deliveries")).map((s) => {
        const i = ge(s);
        return {
          id: $(_(i, "id"), "—"),
          collectionFileId: $(_(i, "collectionFileId"), ""),
          runId: $(_(i, "runId"), ""),
          collectionId: $(_(i, "collectionId", "runId"), ""),
          targetId: $(_(i, "targetId"), "—"),
          targetKind: $(_(i, "targetKind"), "record"),
          status: $(_(i, "status"), "—"),
          attempts: xe(_(i, "attempts")),
          records: xe(_(i, "records")),
          error: _(i, "error") == null ? null : $(_(i, "error")),
          accepted: xe(_(i, "accepted")),
          rejected: xe(_(i, "rejected")),
          warnings: xe(_(i, "warnings")),
          diagnosis: Bp(_(i, "diagnosis"))
        };
      })
    };
  });
}
function ty(e) {
  const r = je(e), t = ge(r), n = Ae(_(t, "runs")).map((s) => {
    const i = ge(s);
    return {
      id: $(_(i, "id"), "—"),
      runId: $(_(i, "runId", "id"), "—"),
      collectionId: $(_(i, "collectionId", "id"), "—"),
      workflowId: $(_(i, "workflowId", "workflow_id"), "—"),
      status: $(_(i, "status"), "—"),
      startedAt: $(_(i, "startedAt", "started_at"), ""),
      finishedAt: _(i, "finishedAt", "finished_at") == null ? null : $(_(i, "finishedAt", "finished_at")),
      error: _(i, "error") == null ? null : $(_(i, "error"))
    };
  }), a = Ae(_(t, "deliveries")).map((s) => {
    const i = ge(s);
    return {
      id: $(_(i, "id"), "—"),
      collectionFileId: $(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: $(_(i, "runId"), ""),
      collectionId: $(_(i, "collectionId", "runId"), ""),
      targetId: $(_(i, "targetId", "target_id"), "—"),
      targetKind: $(_(i, "targetKind", "target_kind"), "record"),
      status: $(_(i, "status"), "—"),
      attempts: xe(_(i, "attempts")),
      records: xe(_(i, "records")),
      error: _(i, "error") == null ? null : $(_(i, "error")),
      diagnosis: Bp(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function ny(e) {
  if (e == null) return null;
  const r = je(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = ge(a);
    return {
      nodeId: $(_(s, "nodeId", "node_id"), "—"),
      status: $(_(s, "status"), "—"),
      records: xe(_(s, "records")),
      files: xe(_(s, "files")),
      error: _(s, "error") == null ? null : $(_(s, "error"), void 0),
      samples: Ae(_(s, "samples")).slice(0, 3).map((i) => $(i))
    };
  });
  return {
    status: $(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : $(_(t, "error"), void 0),
    executed: Ae(_(t, "executed")).map((a) => $(a)),
    instanceId: _(t, "instanceId") == null ? null : $(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : $(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const ay = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], iy = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function sy({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, u] = I(t), [c, l] = I([]), [f, p] = I(null);
  Re(() => {
    u(t);
  }, [t]), Re(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => l(Zv(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = c.find((g) => g.workflowId === i);
  return /* @__PURE__ */ d(
    br,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var g, m;
        if (o.kind === "schedule" && !((g = o.cron) != null && g.trim())) {
          p("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((m = o.eventName) != null && m.trim())) {
          p("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !yl(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(j.Text, { children: "触发方式" }),
          /* @__PURE__ */ d(U, { wrap: !0, children: ay.map((g) => /* @__PURE__ */ d(
            O,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ d(U, { wrap: !0, children: /* @__PURE__ */ d(
          me,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: yl(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => u({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(j.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ E(U, { wrap: !0, children: [
            /* @__PURE__ */ d(j.Text, { children: "常用" }),
            iy.map((g) => /* @__PURE__ */ d(
              O,
              {
                size: "small",
                onClick: () => u({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => u({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: oy(o),
              onChange: (g) => u({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => u({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ d(
          Me,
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
                render: (g, m) => m.lastFireStatus ? `${m.lastFireStatus} · ${m.lastFireDueAt ?? "—"} · ${m.lastFireAttempts ?? 0} 次` + (m.skippedFires ? ` · 跳过≥${m.skippedFires}` : "") + (m.backlogTruncated ? " · 积压扫描截断" : "") : "—"
              },
              { title: "错误", dataIndex: "lastError", render: (g) => g ?? "—" }
            ]
          }
        ),
        f && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function yl(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function oy(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function uy({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = I(null), [u, c] = I(null), [l, f] = I(!1), p = L(async () => {
    f(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(ey(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ d(
    br,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ d(O, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ d(O, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ E(U, { children: [
          /* @__PURE__ */ E(O, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: u }),
        i && /* @__PURE__ */ E(Rr, { children: [
          /* @__PURE__ */ E(j.Text, { children: [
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
          /* @__PURE__ */ d(
            Me,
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
                  render: (v, y) => y.wouldSkip ? "跳过" : y.duplicateRisk ? "仅补缺失目标" : "采集"
                }
              ]
            }
          )
        ] })
      ] })
    }
  );
}
var qt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ly(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function vu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var cn, ml;
function cy() {
  if (ml) return cn;
  ml = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return cn = e, cn;
}
var dn, bl;
function Hr() {
  if (bl) return dn;
  bl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return dn = e, dn;
}
var fn, _l;
function Dt() {
  if (_l) return fn;
  _l = 1;
  var e = Hr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return fn = r, fn;
}
var hn, wl;
function dy() {
  if (wl) return hn;
  wl = 1;
  var e = Dt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return hn = n, hn;
}
var pn, Il;
function fy() {
  if (Il) return pn;
  Il = 1;
  var e = Dt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return pn = r, pn;
}
var gn, Cl;
function hy() {
  if (Cl) return gn;
  Cl = 1;
  var e = Dt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return gn = r, gn;
}
var vn, ql;
function py() {
  if (ql) return vn;
  ql = 1;
  var e = Dt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return vn = r, vn;
}
var yn, Sl;
function Mt() {
  if (Sl) return yn;
  Sl = 1;
  var e = cy(), r = dy(), t = fy(), n = hy(), a = py();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, yn = s, yn;
}
var mn, El;
function gy() {
  if (El) return mn;
  El = 1;
  var e = Mt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return mn = r, mn;
}
var bn, kl;
function vy() {
  if (kl) return bn;
  kl = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return bn = e, bn;
}
var _n, xl;
function yy() {
  if (xl) return _n;
  xl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return _n = e, _n;
}
var wn, Rl;
function my() {
  if (Rl) return wn;
  Rl = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return wn = e, wn;
}
var In, Tl;
function Up() {
  if (Tl) return In;
  Tl = 1;
  var e = typeof qt == "object" && qt && qt.Object === Object && qt;
  return In = e, In;
}
var Cn, Pl;
function or() {
  if (Pl) return Cn;
  Pl = 1;
  var e = Up(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return Cn = t, Cn;
}
var qn, Al;
function Wr() {
  if (Al) return qn;
  Al = 1;
  var e = or(), r = e.Symbol;
  return qn = r, qn;
}
var Sn, Ol;
function by() {
  if (Ol) return Sn;
  Ol = 1;
  var e = Wr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function s(i) {
    var o = t.call(i, a), u = i[a];
    try {
      i[a] = void 0;
      var c = !0;
    } catch {
    }
    var l = n.call(i);
    return c && (o ? i[a] = u : delete i[a]), l;
  }
  return Sn = s, Sn;
}
var En, Nl;
function _y() {
  if (Nl) return En;
  Nl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return En = t, En;
}
var kn, Dl;
function Fr() {
  if (Dl) return kn;
  Dl = 1;
  var e = Wr(), r = by(), t = _y(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return kn = i, kn;
}
var xn, Ml;
function tr() {
  if (Ml) return xn;
  Ml = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return xn = e, xn;
}
var Rn, $l;
function ft() {
  if ($l) return Rn;
  $l = 1;
  var e = Fr(), r = tr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == s;
  }
  return Rn = i, Rn;
}
var Tn, Fl;
function wy() {
  if (Fl) return Tn;
  Fl = 1;
  var e = or(), r = e["__core-js_shared__"];
  return Tn = r, Tn;
}
var Pn, Ll;
function Iy() {
  if (Ll) return Pn;
  Ll = 1;
  var e = wy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Pn = t, Pn;
}
var An, jl;
function Gp() {
  if (jl) return An;
  jl = 1;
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
  return An = t, An;
}
var On, zl;
function Cy() {
  if (zl) return On;
  zl = 1;
  var e = ft(), r = Iy(), t = tr(), n = Gp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, u = i.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? l : s;
    return v.test(n(p));
  }
  return On = f, On;
}
var Nn, Bl;
function qy() {
  if (Bl) return Nn;
  Bl = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Nn = e, Nn;
}
var Dn, Ul;
function Lr() {
  if (Ul) return Dn;
  Ul = 1;
  var e = Cy(), r = qy();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Dn = t, Dn;
}
var Mn, Gl;
function yu() {
  if (Gl) return Mn;
  Gl = 1;
  var e = Lr(), r = or(), t = e(r, "Map");
  return Mn = t, Mn;
}
var $n, Kl;
function $t() {
  if (Kl) return $n;
  Kl = 1;
  var e = Lr(), r = e(Object, "create");
  return $n = r, $n;
}
var Fn, Vl;
function Sy() {
  if (Vl) return Fn;
  Vl = 1;
  var e = $t();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Fn = r, Fn;
}
var Ln, Hl;
function Ey() {
  if (Hl) return Ln;
  Hl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Ln = e, Ln;
}
var jn, Wl;
function ky() {
  if (Wl) return jn;
  Wl = 1;
  var e = $t(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return jn = a, jn;
}
var zn, Ql;
function xy() {
  if (Ql) return zn;
  Ql = 1;
  var e = $t(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return zn = n, zn;
}
var Bn, Yl;
function Ry() {
  if (Yl) return Bn;
  Yl = 1;
  var e = $t(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Bn = t, Bn;
}
var Un, Jl;
function Ty() {
  if (Jl) return Un;
  Jl = 1;
  var e = Sy(), r = Ey(), t = ky(), n = xy(), a = Ry();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Un = s, Un;
}
var Gn, Xl;
function Py() {
  if (Xl) return Gn;
  Xl = 1;
  var e = Ty(), r = Mt(), t = yu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Gn = n, Gn;
}
var Kn, Zl;
function Ay() {
  if (Zl) return Kn;
  Zl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Kn = e, Kn;
}
var Vn, ec;
function Ft() {
  if (ec) return Vn;
  ec = 1;
  var e = Ay();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Vn = r, Vn;
}
var Hn, rc;
function Oy() {
  if (rc) return Hn;
  rc = 1;
  var e = Ft();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Hn = r, Hn;
}
var Wn, tc;
function Ny() {
  if (tc) return Wn;
  tc = 1;
  var e = Ft();
  function r(t) {
    return e(this, t).get(t);
  }
  return Wn = r, Wn;
}
var Qn, nc;
function Dy() {
  if (nc) return Qn;
  nc = 1;
  var e = Ft();
  function r(t) {
    return e(this, t).has(t);
  }
  return Qn = r, Qn;
}
var Yn, ac;
function My() {
  if (ac) return Yn;
  ac = 1;
  var e = Ft();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Yn = r, Yn;
}
var Jn, ic;
function mu() {
  if (ic) return Jn;
  ic = 1;
  var e = Py(), r = Oy(), t = Ny(), n = Dy(), a = My();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Jn = s, Jn;
}
var Xn, sc;
function $y() {
  if (sc) return Xn;
  sc = 1;
  var e = Mt(), r = yu(), t = mu(), n = 200;
  function a(s, i) {
    var o = this.__data__;
    if (o instanceof e) {
      var u = o.__data__;
      if (!r || u.length < n - 1)
        return u.push([s, i]), this.size = ++o.size, this;
      o = this.__data__ = new t(u);
    }
    return o.set(s, i), this.size = o.size, this;
  }
  return Xn = a, Xn;
}
var Zn, oc;
function Lt() {
  if (oc) return Zn;
  oc = 1;
  var e = Mt(), r = gy(), t = vy(), n = yy(), a = my(), s = $y();
  function i(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, Zn = i, Zn;
}
var ea, uc;
function bu() {
  if (uc) return ea;
  uc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ea = e, ea;
}
var ra, lc;
function Kp() {
  if (lc) return ra;
  lc = 1;
  var e = Lr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ra = r, ra;
}
var ta, cc;
function jt() {
  if (cc) return ta;
  cc = 1;
  var e = Kp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ta = r, ta;
}
var na, dc;
function zt() {
  if (dc) return na;
  dc = 1;
  var e = jt(), r = Hr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var u = s[i];
    (!(n.call(s, i) && r(u, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return na = a, na;
}
var aa, fc;
function ht() {
  if (fc) return aa;
  fc = 1;
  var e = zt(), r = jt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], f = i ? i(s[l], n[l], l, s, n) : void 0;
      f === void 0 && (f = n[l]), o ? r(s, l, f) : e(s, l, f);
    }
    return s;
  }
  return aa = t, aa;
}
var ia, hc;
function Fy() {
  if (hc) return ia;
  hc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ia = e, ia;
}
var sa, pc;
function hr() {
  if (pc) return sa;
  pc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return sa = e, sa;
}
var oa, gc;
function Ly() {
  if (gc) return oa;
  gc = 1;
  var e = Fr(), r = hr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return oa = n, oa;
}
var ua, vc;
function pt() {
  if (vc) return ua;
  vc = 1;
  var e = Ly(), r = hr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ua = s, ua;
}
var la, yc;
function Oe() {
  if (yc) return la;
  yc = 1;
  var e = Array.isArray;
  return la = e, la;
}
var at = { exports: {} }, ca, mc;
function jy() {
  if (mc) return ca;
  mc = 1;
  function e() {
    return !1;
  }
  return ca = e, ca;
}
at.exports;
var bc;
function Qr() {
  return bc || (bc = 1, function(e, r) {
    var t = or(), n = jy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(at, at.exports)), at.exports;
}
var da, _c;
function Bt() {
  if (_c) return da;
  _c = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return da = t, da;
}
var fa, wc;
function _u() {
  if (wc) return fa;
  wc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return fa = r, fa;
}
var ha, Ic;
function zy() {
  if (Ic) return ha;
  Ic = 1;
  var e = Fr(), r = _u(), t = hr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", T = "[object DataView]", x = "[object Float32Array]", F = "[object Float64Array]", z = "[object Int8Array]", C = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", N = "[object Uint8ClampedArray]", W = "[object Uint16Array]", V = "[object Uint32Array]", B = {};
  B[x] = B[F] = B[z] = B[C] = B[b] = B[S] = B[N] = B[W] = B[V] = !0, B[n] = B[a] = B[m] = B[s] = B[T] = B[i] = B[o] = B[u] = B[c] = B[l] = B[f] = B[p] = B[v] = B[y] = B[g] = !1;
  function Z(ee) {
    return t(ee) && r(ee.length) && !!B[e(ee)];
  }
  return ha = Z, ha;
}
var pa, Cc;
function Ut() {
  if (Cc) return pa;
  Cc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return pa = e, pa;
}
var it = { exports: {} };
it.exports;
var qc;
function wu() {
  return qc || (qc = 1, function(e, r) {
    var t = Up(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(it, it.exports)), it.exports;
}
var ga, Sc;
function gt() {
  if (Sc) return ga;
  Sc = 1;
  var e = zy(), r = Ut(), t = wu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ga = a, ga;
}
var va, Ec;
function Vp() {
  if (Ec) return va;
  Ec = 1;
  var e = Fy(), r = pt(), t = Oe(), n = Qr(), a = Bt(), s = gt(), i = Object.prototype, o = i.hasOwnProperty;
  function u(c, l) {
    var f = t(c), p = !f && r(c), v = !f && !p && n(c), y = !f && !p && !v && s(c), g = f || p || v || y, m = g ? e(c.length, String) : [], T = m.length;
    for (var x in c)
      (l || o.call(c, x)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (x == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (x == "offset" || x == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (x == "buffer" || x == "byteLength" || x == "byteOffset") || // Skip index properties.
      a(x, T))) && m.push(x);
    return m;
  }
  return va = u, va;
}
var ya, kc;
function Gt() {
  if (kc) return ya;
  kc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ya = r, ya;
}
var ma, xc;
function Hp() {
  if (xc) return ma;
  xc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ma = e, ma;
}
var ba, Rc;
function By() {
  if (Rc) return ba;
  Rc = 1;
  var e = Hp(), r = e(Object.keys, Object);
  return ba = r, ba;
}
var _a, Tc;
function Iu() {
  if (Tc) return _a;
  Tc = 1;
  var e = Gt(), r = By(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return _a = a, _a;
}
var wa, Pc;
function wr() {
  if (Pc) return wa;
  Pc = 1;
  var e = ft(), r = _u();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return wa = t, wa;
}
var Ia, Ac;
function Ar() {
  if (Ac) return Ia;
  Ac = 1;
  var e = Vp(), r = Iu(), t = wr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Ia = n, Ia;
}
var Ca, Oc;
function Uy() {
  if (Oc) return Ca;
  Oc = 1;
  var e = ht(), r = Ar();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ca = t, Ca;
}
var qa, Nc;
function Gy() {
  if (Nc) return qa;
  Nc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return qa = e, qa;
}
var Sa, Dc;
function Ky() {
  if (Dc) return Sa;
  Dc = 1;
  var e = tr(), r = Gt(), t = Gy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), u = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || u.push(c);
    return u;
  }
  return Sa = s, Sa;
}
var Ea, Mc;
function jr() {
  if (Mc) return Ea;
  Mc = 1;
  var e = Vp(), r = Ky(), t = wr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ea = n, Ea;
}
var ka, $c;
function Vy() {
  if ($c) return ka;
  $c = 1;
  var e = ht(), r = jr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ka = t, ka;
}
var st = { exports: {} };
st.exports;
var Fc;
function Wp() {
  return Fc || (Fc = 1, function(e, r) {
    var t = or(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var f = c.length, p = o ? o(f) : new c.constructor(f);
      return c.copy(p), p;
    }
    e.exports = u;
  }(st, st.exports)), st.exports;
}
var xa, Lc;
function Qp() {
  if (Lc) return xa;
  Lc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return xa = e, xa;
}
var Ra, jc;
function Yp() {
  if (jc) return Ra;
  jc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Ra = e, Ra;
}
var Ta, zc;
function Jp() {
  if (zc) return Ta;
  zc = 1;
  function e() {
    return [];
  }
  return Ta = e, Ta;
}
var Pa, Bc;
function Cu() {
  if (Bc) return Pa;
  Bc = 1;
  var e = Yp(), r = Jp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Pa = s, Pa;
}
var Aa, Uc;
function Hy() {
  if (Uc) return Aa;
  Uc = 1;
  var e = ht(), r = Cu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Aa = t, Aa;
}
var Oa, Gc;
function qu() {
  if (Gc) return Oa;
  Gc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Oa = e, Oa;
}
var Na, Kc;
function Kt() {
  if (Kc) return Na;
  Kc = 1;
  var e = Hp(), r = e(Object.getPrototypeOf, Object);
  return Na = r, Na;
}
var Da, Vc;
function Xp() {
  if (Vc) return Da;
  Vc = 1;
  var e = qu(), r = Kt(), t = Cu(), n = Jp(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Da = s, Da;
}
var Ma, Hc;
function Wy() {
  if (Hc) return Ma;
  Hc = 1;
  var e = ht(), r = Xp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ma = t, Ma;
}
var $a, Wc;
function Zp() {
  if (Wc) return $a;
  Wc = 1;
  var e = qu(), r = Oe();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return $a = t, $a;
}
var Fa, Qc;
function eg() {
  if (Qc) return Fa;
  Qc = 1;
  var e = Zp(), r = Cu(), t = Ar();
  function n(a) {
    return e(a, t, r);
  }
  return Fa = n, Fa;
}
var La, Yc;
function Qy() {
  if (Yc) return La;
  Yc = 1;
  var e = Zp(), r = Xp(), t = jr();
  function n(a) {
    return e(a, t, r);
  }
  return La = n, La;
}
var ja, Jc;
function Yy() {
  if (Jc) return ja;
  Jc = 1;
  var e = Lr(), r = or(), t = e(r, "DataView");
  return ja = t, ja;
}
var za, Xc;
function Jy() {
  if (Xc) return za;
  Xc = 1;
  var e = Lr(), r = or(), t = e(r, "Promise");
  return za = t, za;
}
var Ba, Zc;
function rg() {
  if (Zc) return Ba;
  Zc = 1;
  var e = Lr(), r = or(), t = e(r, "Set");
  return Ba = t, Ba;
}
var Ua, ed;
function Xy() {
  if (ed) return Ua;
  ed = 1;
  var e = Lr(), r = or(), t = e(r, "WeakMap");
  return Ua = t, Ua;
}
var Ga, rd;
function Yr() {
  if (rd) return Ga;
  rd = 1;
  var e = Yy(), r = yu(), t = Jy(), n = rg(), a = Xy(), s = Fr(), i = Gp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), T = i(a), x = s;
  return (e && x(new e(new ArrayBuffer(1))) != p || r && x(new r()) != o || t && x(t.resolve()) != c || n && x(new n()) != l || a && x(new a()) != f) && (x = function(F) {
    var z = s(F), C = z == u ? F.constructor : void 0, b = C ? i(C) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case y:
          return o;
        case g:
          return c;
        case m:
          return l;
        case T:
          return f;
      }
    return z;
  }), Ga = x, Ga;
}
var Ka, td;
function Zy() {
  if (td) return Ka;
  td = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ka = t, Ka;
}
var Va, nd;
function tg() {
  if (nd) return Va;
  nd = 1;
  var e = or(), r = e.Uint8Array;
  return Va = r, Va;
}
var Ha, ad;
function Su() {
  if (ad) return Ha;
  ad = 1;
  var e = tg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ha = r, Ha;
}
var Wa, id;
function em() {
  if (id) return Wa;
  id = 1;
  var e = Su();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Wa = r, Wa;
}
var Qa, sd;
function rm() {
  if (sd) return Qa;
  sd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Qa = r, Qa;
}
var Ya, od;
function tm() {
  if (od) return Ya;
  od = 1;
  var e = Wr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ya = n, Ya;
}
var Ja, ud;
function ng() {
  if (ud) return Ja;
  ud = 1;
  var e = Su();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Ja = r, Ja;
}
var Xa, ld;
function nm() {
  if (ld) return Xa;
  ld = 1;
  var e = Su(), r = em(), t = rm(), n = tm(), a = ng(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", T = "[object Int8Array]", x = "[object Int16Array]", F = "[object Int32Array]", z = "[object Uint8Array]", C = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function N(W, V, B) {
    var Z = W.constructor;
    switch (V) {
      case v:
        return e(W);
      case s:
      case i:
        return new Z(+W);
      case y:
        return r(W, B);
      case g:
      case m:
      case T:
      case x:
      case F:
      case z:
      case C:
      case b:
      case S:
        return a(W, B);
      case o:
        return new Z();
      case u:
      case f:
        return new Z(W);
      case c:
        return t(W);
      case l:
        return new Z();
      case p:
        return n(W);
    }
  }
  return Xa = N, Xa;
}
var Za, cd;
function ag() {
  if (cd) return Za;
  cd = 1;
  var e = tr(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Za = t, Za;
}
var ei, dd;
function ig() {
  if (dd) return ei;
  dd = 1;
  var e = ag(), r = Kt(), t = Gt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ei = n, ei;
}
var ri, fd;
function am() {
  if (fd) return ri;
  fd = 1;
  var e = Yr(), r = hr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ri = n, ri;
}
var ti, hd;
function im() {
  if (hd) return ti;
  hd = 1;
  var e = am(), r = Ut(), t = wu(), n = t && t.isMap, a = n ? r(n) : e;
  return ti = a, ti;
}
var ni, pd;
function sm() {
  if (pd) return ni;
  pd = 1;
  var e = Yr(), r = hr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ni = n, ni;
}
var ai, gd;
function om() {
  if (gd) return ai;
  gd = 1;
  var e = sm(), r = Ut(), t = wu(), n = t && t.isSet, a = n ? r(n) : e;
  return ai = a, ai;
}
var ii, vd;
function sg() {
  if (vd) return ii;
  vd = 1;
  var e = Lt(), r = bu(), t = zt(), n = Uy(), a = Vy(), s = Wp(), i = Qp(), o = Hy(), u = Wy(), c = eg(), l = Qy(), f = Yr(), p = Zy(), v = nm(), y = ig(), g = Oe(), m = Qr(), T = im(), x = tr(), F = om(), z = Ar(), C = jr(), b = 1, S = 2, N = 4, W = "[object Arguments]", V = "[object Array]", B = "[object Boolean]", Z = "[object Date]", ee = "[object Error]", he = "[object Function]", D = "[object GeneratorFunction]", J = "[object Map]", le = "[object Number]", A = "[object Object]", Y = "[object RegExp]", q = "[object Set]", k = "[object String]", M = "[object Symbol]", fe = "[object WeakMap]", te = "[object ArrayBuffer]", lr = "[object DataView]", ar = "[object Float32Array]", Or = "[object Float64Array]", cr = "[object Int8Array]", Ee = "[object Int16Array]", Cr = "[object Int32Array]", Xr = "[object Uint8Array]", pr = "[object Uint8ClampedArray]", qr = "[object Uint16Array]", ze = "[object Uint32Array]", be = {};
  be[W] = be[V] = be[te] = be[lr] = be[B] = be[Z] = be[ar] = be[Or] = be[cr] = be[Ee] = be[Cr] = be[J] = be[le] = be[A] = be[Y] = be[q] = be[k] = be[M] = be[Xr] = be[pr] = be[qr] = be[ze] = !0, be[ee] = be[he] = be[fe] = !1;
  function Ye(pe, $e, Be, qe, Je, ce) {
    var Se, Xe = $e & b, ir = $e & S, Nr = $e & N;
    if (Be && (Se = Je ? Be(pe, qe, Je, ce) : Be(pe)), Se !== void 0)
      return Se;
    if (!x(pe))
      return pe;
    var Dr = g(pe);
    if (Dr) {
      if (Se = p(pe), !Xe)
        return i(pe, Se);
    } else {
      var X = f(pe), ae = X == he || X == D;
      if (m(pe))
        return s(pe, Xe);
      if (X == A || X == W || ae && !Je) {
        if (Se = ir || ae ? {} : y(pe), !Xe)
          return ir ? u(pe, a(Se, pe)) : o(pe, n(Se, pe));
      } else {
        if (!be[X])
          return Je ? pe : {};
        Se = v(pe, X, Xe);
      }
    }
    ce || (ce = new e());
    var Fe = ce.get(pe);
    if (Fe)
      return Fe;
    ce.set(pe, Se), F(pe) ? pe.forEach(function(Ue) {
      Se.add(Ye(Ue, $e, Be, Ue, pe, ce));
    }) : T(pe) && pe.forEach(function(Ue, Ge) {
      Se.set(Ge, Ye(Ue, $e, Be, Ge, pe, ce));
    });
    var dr = Nr ? ir ? l : c : ir ? C : z, gr = Dr ? void 0 : dr(pe);
    return r(gr || pe, function(Ue, Ge) {
      gr && (Ge = Ue, Ue = pe[Ge]), t(Se, Ge, Ye(Ue, $e, Be, Ge, pe, ce));
    }), Se;
  }
  return ii = Ye, ii;
}
var si, yd;
function um() {
  if (yd) return si;
  yd = 1;
  var e = sg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return si = t, si;
}
var oi, md;
function Eu() {
  if (md) return oi;
  md = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return oi = e, oi;
}
var ui, bd;
function lm() {
  if (bd) return ui;
  bd = 1;
  function e(r) {
    return function(t, n, a) {
      for (var s = -1, i = Object(t), o = a(t), u = o.length; u--; ) {
        var c = o[r ? u : ++s];
        if (n(i[c], c, i) === !1)
          break;
      }
      return t;
    };
  }
  return ui = e, ui;
}
var li, _d;
function ku() {
  if (_d) return li;
  _d = 1;
  var e = lm(), r = e();
  return li = r, li;
}
var ci, wd;
function xu() {
  if (wd) return ci;
  wd = 1;
  var e = ku(), r = Ar();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ci = t, ci;
}
var di, Id;
function cm() {
  if (Id) return di;
  Id = 1;
  var e = wr();
  function r(t, n) {
    return function(a, s) {
      if (a == null)
        return a;
      if (!e(a))
        return t(a, s);
      for (var i = a.length, o = n ? i : -1, u = Object(a); (n ? o-- : ++o < i) && s(u[o], o, u) !== !1; )
        ;
      return a;
    };
  }
  return di = r, di;
}
var fi, Cd;
function Vt() {
  if (Cd) return fi;
  Cd = 1;
  var e = xu(), r = cm(), t = r(e);
  return fi = t, fi;
}
var hi, qd;
function zr() {
  if (qd) return hi;
  qd = 1;
  function e(r) {
    return r;
  }
  return hi = e, hi;
}
var pi, Sd;
function og() {
  if (Sd) return pi;
  Sd = 1;
  var e = zr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return pi = r, pi;
}
var gi, Ed;
function ug() {
  if (Ed) return gi;
  Ed = 1;
  var e = bu(), r = Vt(), t = og(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return gi = a, gi;
}
var vi, kd;
function lg() {
  return kd || (kd = 1, vi = ug()), vi;
}
var yi, xd;
function dm() {
  if (xd) return yi;
  xd = 1;
  var e = Vt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return yi = r, yi;
}
var mi, Rd;
function fm() {
  if (Rd) return mi;
  Rd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return mi = r, mi;
}
var bi, Td;
function hm() {
  if (Td) return bi;
  Td = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return bi = e, bi;
}
var _i, Pd;
function cg() {
  if (Pd) return _i;
  Pd = 1;
  var e = mu(), r = fm(), t = hm();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, _i = n, _i;
}
var wi, Ad;
function pm() {
  if (Ad) return wi;
  Ad = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return wi = e, wi;
}
var Ii, Od;
function dg() {
  if (Od) return Ii;
  Od = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ii = e, Ii;
}
var Ci, Nd;
function fg() {
  if (Nd) return Ci;
  Nd = 1;
  var e = cg(), r = pm(), t = dg(), n = 1, a = 2;
  function s(i, o, u, c, l, f) {
    var p = u & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var T = -1, x = !0, F = u & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++T < v; ) {
      var z = i[T], C = o[T];
      if (c)
        var b = p ? c(C, z, T, o, i, f) : c(z, C, T, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        x = !1;
        break;
      }
      if (F) {
        if (!r(o, function(S, N) {
          if (!t(F, N) && (z === S || l(z, S, u, c, f)))
            return F.push(N);
        })) {
          x = !1;
          break;
        }
      } else if (!(z === C || l(z, C, u, c, f))) {
        x = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), x;
  }
  return Ci = s, Ci;
}
var qi, Dd;
function gm() {
  if (Dd) return qi;
  Dd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return qi = e, qi;
}
var Si, Md;
function Ru() {
  if (Md) return Si;
  Md = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Si = e, Si;
}
var Ei, $d;
function vm() {
  if ($d) return Ei;
  $d = 1;
  var e = Wr(), r = tg(), t = Hr(), n = fg(), a = gm(), s = Ru(), i = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", T = "[object ArrayBuffer]", x = "[object DataView]", F = e ? e.prototype : void 0, z = F ? F.valueOf : void 0;
  function C(b, S, N, W, V, B, Z) {
    switch (N) {
      case x:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case T:
        return !(b.byteLength != S.byteLength || !B(new r(b), new r(S)));
      case u:
      case c:
      case p:
        return t(+b, +S);
      case l:
        return b.name == S.name && b.message == S.message;
      case v:
      case g:
        return b == S + "";
      case f:
        var ee = a;
      case y:
        var he = W & i;
        if (ee || (ee = s), b.size != S.size && !he)
          return !1;
        var D = Z.get(b);
        if (D)
          return D == S;
        W |= o, Z.set(b, S);
        var J = n(ee(b), ee(S), W, V, B, Z);
        return Z.delete(b), J;
      case m:
        if (z)
          return z.call(b) == z.call(S);
    }
    return !1;
  }
  return Ei = C, Ei;
}
var ki, Fd;
function ym() {
  if (Fd) return ki;
  Fd = 1;
  var e = eg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, u, c, l) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var T = p[m];
      if (!(f ? T in i : n.call(i, T)))
        return !1;
    }
    var x = l.get(s), F = l.get(i);
    if (x && F)
      return x == i && F == s;
    var z = !0;
    l.set(s, i), l.set(i, s);
    for (var C = f; ++m < v; ) {
      T = p[m];
      var b = s[T], S = i[T];
      if (u)
        var N = f ? u(S, b, T, i, s, l) : u(b, S, T, s, i, l);
      if (!(N === void 0 ? b === S || c(b, S, o, u, l) : N)) {
        z = !1;
        break;
      }
      C || (C = T == "constructor");
    }
    if (z && !C) {
      var W = s.constructor, V = i.constructor;
      W != V && "constructor" in s && "constructor" in i && !(typeof W == "function" && W instanceof W && typeof V == "function" && V instanceof V) && (z = !1);
    }
    return l.delete(s), l.delete(i), z;
  }
  return ki = a, ki;
}
var xi, Ld;
function mm() {
  if (Ld) return xi;
  Ld = 1;
  var e = Lt(), r = fg(), t = vm(), n = ym(), a = Yr(), s = Oe(), i = Qr(), o = gt(), u = 1, c = "[object Arguments]", l = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, T, x, F, z) {
    var C = s(g), b = s(m), S = C ? l : a(g), N = b ? l : a(m);
    S = S == c ? f : S, N = N == c ? f : N;
    var W = S == f, V = N == f, B = S == N;
    if (B && i(g)) {
      if (!i(m))
        return !1;
      C = !0, W = !1;
    }
    if (B && !W)
      return z || (z = new e()), C || o(g) ? r(g, m, T, x, F, z) : t(g, m, S, T, x, F, z);
    if (!(T & u)) {
      var Z = W && v.call(g, "__wrapped__"), ee = V && v.call(m, "__wrapped__");
      if (Z || ee) {
        var he = Z ? g.value() : g, D = ee ? m.value() : m;
        return z || (z = new e()), F(he, D, T, x, z);
      }
    }
    return B ? (z || (z = new e()), n(g, m, T, x, F, z)) : !1;
  }
  return xi = y, xi;
}
var Ri, jd;
function hg() {
  if (jd) return Ri;
  jd = 1;
  var e = mm(), r = hr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ri = t, Ri;
}
var Ti, zd;
function bm() {
  if (zd) return Ti;
  zd = 1;
  var e = Lt(), r = hg(), t = 1, n = 2;
  function a(s, i, o, u) {
    var c = o.length, l = c, f = !u;
    if (s == null)
      return !l;
    for (s = Object(s); c--; ) {
      var p = o[c];
      if (f && p[2] ? p[1] !== s[p[0]] : !(p[0] in s))
        return !1;
    }
    for (; ++c < l; ) {
      p = o[c];
      var v = p[0], y = s[v], g = p[1];
      if (f && p[2]) {
        if (y === void 0 && !(v in s))
          return !1;
      } else {
        var m = new e();
        if (u)
          var T = u(y, g, v, s, i, m);
        if (!(T === void 0 ? r(g, y, t | n, u, m) : T))
          return !1;
      }
    }
    return !0;
  }
  return Ti = a, Ti;
}
var Pi, Bd;
function pg() {
  if (Bd) return Pi;
  Bd = 1;
  var e = tr();
  function r(t) {
    return t === t && !e(t);
  }
  return Pi = r, Pi;
}
var Ai, Ud;
function _m() {
  if (Ud) return Ai;
  Ud = 1;
  var e = pg(), r = Ar();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Ai = t, Ai;
}
var Oi, Gd;
function gg() {
  if (Gd) return Oi;
  Gd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Oi = e, Oi;
}
var Ni, Kd;
function wm() {
  if (Kd) return Ni;
  Kd = 1;
  var e = bm(), r = _m(), t = gg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Ni = n, Ni;
}
var Di, Vd;
function Jr() {
  if (Vd) return Di;
  Vd = 1;
  var e = Fr(), r = hr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Di = n, Di;
}
var Mi, Hd;
function Tu() {
  if (Hd) return Mi;
  Hd = 1;
  var e = Oe(), r = Jr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Mi = a, Mi;
}
var $i, Wd;
function Im() {
  if (Wd) return $i;
  Wd = 1;
  var e = mu(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var s = function() {
      var i = arguments, o = a ? a.apply(this, i) : i[0], u = s.cache;
      if (u.has(o))
        return u.get(o);
      var c = n.apply(this, i);
      return s.cache = u.set(o, c) || u, c;
    };
    return s.cache = new (t.Cache || e)(), s;
  }
  return t.Cache = e, $i = t, $i;
}
var Fi, Qd;
function Cm() {
  if (Qd) return Fi;
  Qd = 1;
  var e = Im(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Fi = t, Fi;
}
var Li, Yd;
function qm() {
  if (Yd) return Li;
  Yd = 1;
  var e = Cm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, u, c) {
      s.push(u ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return Li = n, Li;
}
var ji, Jd;
function Ht() {
  if (Jd) return ji;
  Jd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return ji = e, ji;
}
var zi, Xd;
function Sm() {
  if (Xd) return zi;
  Xd = 1;
  var e = Wr(), r = Ht(), t = Oe(), n = Jr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
  function i(o) {
    if (typeof o == "string")
      return o;
    if (t(o))
      return r(o, i) + "";
    if (n(o))
      return s ? s.call(o) : "";
    var u = o + "";
    return u == "0" && 1 / o == -1 / 0 ? "-0" : u;
  }
  return zi = i, zi;
}
var Bi, Zd;
function vg() {
  if (Zd) return Bi;
  Zd = 1;
  var e = Sm();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Bi = r, Bi;
}
var Ui, ef;
function Wt() {
  if (ef) return Ui;
  ef = 1;
  var e = Oe(), r = Tu(), t = qm(), n = vg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Ui = a, Ui;
}
var Gi, rf;
function vt() {
  if (rf) return Gi;
  rf = 1;
  var e = Jr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Gi = r, Gi;
}
var Ki, tf;
function Qt() {
  if (tf) return Ki;
  tf = 1;
  var e = Wt(), r = vt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Ki = t, Ki;
}
var Vi, nf;
function Em() {
  if (nf) return Vi;
  nf = 1;
  var e = Qt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Vi = r, Vi;
}
var Hi, af;
function km() {
  if (af) return Hi;
  af = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Hi = e, Hi;
}
var Wi, sf;
function yg() {
  if (sf) return Wi;
  sf = 1;
  var e = Wt(), r = pt(), t = Oe(), n = Bt(), a = _u(), s = vt();
  function i(o, u, c) {
    u = e(u, o);
    for (var l = -1, f = u.length, p = !1; ++l < f; ) {
      var v = s(u[l]);
      if (!(p = o != null && c(o, v)))
        break;
      o = o[v];
    }
    return p || ++l != f ? p : (f = o == null ? 0 : o.length, !!f && a(f) && n(v, f) && (t(o) || r(o)));
  }
  return Wi = i, Wi;
}
var Qi, of;
function mg() {
  if (of) return Qi;
  of = 1;
  var e = km(), r = yg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Qi = t, Qi;
}
var Yi, uf;
function xm() {
  if (uf) return Yi;
  uf = 1;
  var e = hg(), r = Em(), t = mg(), n = Tu(), a = pg(), s = gg(), i = vt(), o = 1, u = 2;
  function c(l, f) {
    return n(l) && a(f) ? s(i(l), f) : function(p) {
      var v = r(p, l);
      return v === void 0 && v === f ? t(p, l) : e(f, v, o | u);
    };
  }
  return Yi = c, Yi;
}
var Ji, lf;
function bg() {
  if (lf) return Ji;
  lf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Ji = e, Ji;
}
var Xi, cf;
function Rm() {
  if (cf) return Xi;
  cf = 1;
  var e = Qt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Xi = r, Xi;
}
var Zi, df;
function Tm() {
  if (df) return Zi;
  df = 1;
  var e = bg(), r = Rm(), t = Tu(), n = vt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return Zi = a, Zi;
}
var es, ff;
function Ir() {
  if (ff) return es;
  ff = 1;
  var e = wm(), r = xm(), t = zr(), n = Oe(), a = Tm();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return es = s, es;
}
var rs, hf;
function _g() {
  if (hf) return rs;
  hf = 1;
  var e = Yp(), r = dm(), t = Ir(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return rs = a, rs;
}
var ts, pf;
function Pm() {
  if (pf) return ts;
  pf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return ts = t, ts;
}
var ns, gf;
function wg() {
  if (gf) return ns;
  gf = 1;
  var e = Pm(), r = yg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ns = t, ns;
}
var as, vf;
function Am() {
  if (vf) return as;
  vf = 1;
  var e = Iu(), r = Yr(), t = pt(), n = Oe(), a = wr(), s = Qr(), i = Gt(), o = gt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, f = l.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var y = r(v);
    if (y == u || y == c)
      return !v.size;
    if (i(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return as = p, as;
}
var is, yf;
function Ig() {
  if (yf) return is;
  yf = 1;
  function e(r) {
    return r === void 0;
  }
  return is = e, is;
}
var ss, mf;
function Cg() {
  if (mf) return ss;
  mf = 1;
  var e = Vt(), r = wr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      i[++s] = a(o, u, c);
    }), i;
  }
  return ss = t, ss;
}
var os, bf;
function qg() {
  if (bf) return os;
  bf = 1;
  var e = Ht(), r = Ir(), t = Cg(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return os = a, os;
}
var us, _f;
function Om() {
  if (_f) return us;
  _f = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return us = e, us;
}
var ls, wf;
function Nm() {
  if (wf) return ls;
  wf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, u) {
      n = a ? (a = !1, i) : t(n, i, o, u);
    }), n;
  }
  return ls = e, ls;
}
var cs, If;
function Sg() {
  if (If) return cs;
  If = 1;
  var e = Om(), r = Vt(), t = Ir(), n = Nm(), a = Oe();
  function s(i, o, u) {
    var c = a(i) ? e : n, l = arguments.length < 3;
    return c(i, t(o, 4), u, l, r);
  }
  return cs = s, cs;
}
var ds, Cf;
function Dm() {
  if (Cf) return ds;
  Cf = 1;
  var e = Fr(), r = Oe(), t = hr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return ds = a, ds;
}
var fs, qf;
function Mm() {
  if (qf) return fs;
  qf = 1;
  var e = bg(), r = e("length");
  return fs = r, fs;
}
var hs, Sf;
function $m() {
  if (Sf) return hs;
  Sf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function u(c) {
    return o.test(c);
  }
  return hs = u, hs;
}
var ps, Ef;
function Fm() {
  if (Ef) return ps;
  Ef = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = c + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [l, f, p].join("|") + ")" + g + y + ")*", T = g + y + m, x = "(?:" + [l + o + "?", o, f, p, i].join("|") + ")", F = RegExp(u + "(?=" + u + ")|" + x + T, "g");
  function z(C) {
    for (var b = F.lastIndex = 0; F.test(C); )
      ++b;
    return b;
  }
  return ps = z, ps;
}
var gs, kf;
function Lm() {
  if (kf) return gs;
  kf = 1;
  var e = Mm(), r = $m(), t = Fm();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return gs = n, gs;
}
var vs, xf;
function jm() {
  if (xf) return vs;
  xf = 1;
  var e = Iu(), r = Yr(), t = wr(), n = Dm(), a = Lm(), s = "[object Map]", i = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == s || c == i ? u.size : e(u).length;
  }
  return vs = o, vs;
}
var ys, Rf;
function zm() {
  if (Rf) return ys;
  Rf = 1;
  var e = bu(), r = ag(), t = xu(), n = Ir(), a = Kt(), s = Oe(), i = Qr(), o = ft(), u = tr(), c = gt();
  function l(f, p, v) {
    var y = s(f), g = y || i(f) || c(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : u(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(T, x, F) {
      return p(v, T, x, F);
    }), v;
  }
  return ys = l, ys;
}
var ms, Tf;
function Bm() {
  if (Tf) return ms;
  Tf = 1;
  var e = Wr(), r = pt(), t = Oe(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return ms = a, ms;
}
var bs, Pf;
function Pu() {
  if (Pf) return bs;
  Pf = 1;
  var e = qu(), r = Bm();
  function t(n, a, s, i, o) {
    var u = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && s(l) ? a > 1 ? t(l, a - 1, s, i, o) : e(o, l) : i || (o[o.length] = l);
    }
    return o;
  }
  return bs = t, bs;
}
var _s, Af;
function Um() {
  if (Af) return _s;
  Af = 1;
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
  return _s = e, _s;
}
var ws, Of;
function Eg() {
  if (Of) return ws;
  Of = 1;
  var e = Um(), r = Math.max;
  function t(n, a, s) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var i = arguments, o = -1, u = r(i.length - a, 0), c = Array(u); ++o < u; )
        c[o] = i[a + o];
      o = -1;
      for (var l = Array(a + 1); ++o < a; )
        l[o] = i[o];
      return l[a] = s(c), e(n, this, l);
    };
  }
  return ws = t, ws;
}
var Is, Nf;
function Gm() {
  if (Nf) return Is;
  Nf = 1;
  var e = Eu(), r = Kp(), t = zr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Is = n, Is;
}
var Cs, Df;
function Km() {
  if (Df) return Cs;
  Df = 1;
  var e = 800, r = 16, t = Date.now;
  function n(a) {
    var s = 0, i = 0;
    return function() {
      var o = t(), u = r - (o - i);
      if (i = o, u > 0) {
        if (++s >= e)
          return arguments[0];
      } else
        s = 0;
      return a.apply(void 0, arguments);
    };
  }
  return Cs = n, Cs;
}
var qs, Mf;
function kg() {
  if (Mf) return qs;
  Mf = 1;
  var e = Gm(), r = Km(), t = r(e);
  return qs = t, qs;
}
var Ss, $f;
function Yt() {
  if ($f) return Ss;
  $f = 1;
  var e = zr(), r = Eg(), t = kg();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Ss = n, Ss;
}
var Es, Ff;
function xg() {
  if (Ff) return Es;
  Ff = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Es = e, Es;
}
var ks, Lf;
function Vm() {
  if (Lf) return ks;
  Lf = 1;
  function e(r) {
    return r !== r;
  }
  return ks = e, ks;
}
var xs, jf;
function Hm() {
  if (jf) return xs;
  jf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return xs = e, xs;
}
var Rs, zf;
function Wm() {
  if (zf) return Rs;
  zf = 1;
  var e = xg(), r = Vm(), t = Hm();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Rs = n, Rs;
}
var Ts, Bf;
function Qm() {
  if (Bf) return Ts;
  Bf = 1;
  var e = Wm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ts = r, Ts;
}
var Ps, Uf;
function Ym() {
  if (Uf) return Ps;
  Uf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ps = e, Ps;
}
var As, Gf;
function Jm() {
  if (Gf) return As;
  Gf = 1;
  function e() {
  }
  return As = e, As;
}
var Os, Kf;
function Xm() {
  if (Kf) return Os;
  Kf = 1;
  var e = rg(), r = Jm(), t = Ru(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Os = a, Os;
}
var Ns, Vf;
function Zm() {
  if (Vf) return Ns;
  Vf = 1;
  var e = cg(), r = Qm(), t = Ym(), n = dg(), a = Xm(), s = Ru(), i = 200;
  function o(u, c, l) {
    var f = -1, p = r, v = u.length, y = !0, g = [], m = g;
    if (l)
      y = !1, p = t;
    else if (v >= i) {
      var T = c ? null : a(u);
      if (T)
        return s(T);
      y = !1, p = n, m = new e();
    } else
      m = c ? [] : g;
    e:
      for (; ++f < v; ) {
        var x = u[f], F = c ? c(x) : x;
        if (x = l || x !== 0 ? x : 0, y && F === F) {
          for (var z = m.length; z--; )
            if (m[z] === F)
              continue e;
          c && m.push(F), g.push(x);
        } else p(m, F, l) || (m !== g && m.push(F), g.push(x));
      }
    return g;
  }
  return Ns = o, Ns;
}
var Ds, Hf;
function Rg() {
  if (Hf) return Ds;
  Hf = 1;
  var e = wr(), r = hr();
  function t(n) {
    return r(n) && e(n);
  }
  return Ds = t, Ds;
}
var Ms, Wf;
function eb() {
  if (Wf) return Ms;
  Wf = 1;
  var e = Pu(), r = Yt(), t = Zm(), n = Rg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Ms = a, Ms;
}
var $s, Qf;
function rb() {
  if (Qf) return $s;
  Qf = 1;
  var e = Ht();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return $s = r, $s;
}
var Fs, Yf;
function Tg() {
  if (Yf) return Fs;
  Yf = 1;
  var e = rb(), r = Ar();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Fs = t, Fs;
}
var Ls, Jf;
function nr() {
  if (Jf) return Ls;
  Jf = 1;
  var e;
  if (typeof vu == "function")
    try {
      e = {
        clone: um(),
        constant: Eu(),
        each: lg(),
        filter: _g(),
        has: wg(),
        isArray: Oe(),
        isEmpty: Am(),
        isFunction: ft(),
        isUndefined: Ig(),
        keys: Ar(),
        map: qg(),
        reduce: Sg(),
        size: jm(),
        transform: zm(),
        union: eb(),
        values: Tg()
      };
    } catch {
    }
  return e || (e = window._), Ls = e, Ls;
}
var js, Xf;
function Au() {
  if (Xf) return js;
  Xf = 1;
  var e = nr();
  js = a;
  var r = "\0", t = "\0", n = "";
  function a(l) {
    this._isDirected = e.has(l, "directed") ? l.directed : !0, this._isMultigraph = e.has(l, "multigraph") ? l.multigraph : !1, this._isCompound = e.has(l, "compound") ? l.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  a.prototype._nodeCount = 0, a.prototype._edgeCount = 0, a.prototype.isDirected = function() {
    return this._isDirected;
  }, a.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, a.prototype.isCompound = function() {
    return this._isCompound;
  }, a.prototype.setGraph = function(l) {
    return this._label = l, this;
  }, a.prototype.graph = function() {
    return this._label;
  }, a.prototype.setDefaultNodeLabel = function(l) {
    return e.isFunction(l) || (l = e.constant(l)), this._defaultNodeLabelFn = l, this;
  }, a.prototype.nodeCount = function() {
    return this._nodeCount;
  }, a.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, a.prototype.sources = function() {
    var l = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(l._in[f]);
    });
  }, a.prototype.sinks = function() {
    var l = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(l._out[f]);
    });
  }, a.prototype.setNodes = function(l, f) {
    var p = arguments, v = this;
    return e.each(l, function(y) {
      p.length > 1 ? v.setNode(y, f) : v.setNode(y);
    }), this;
  }, a.prototype.setNode = function(l, f) {
    return e.has(this._nodes, l) ? (arguments.length > 1 && (this._nodes[l] = f), this) : (this._nodes[l] = arguments.length > 1 ? f : this._defaultNodeLabelFn(l), this._isCompound && (this._parent[l] = t, this._children[l] = {}, this._children[t][l] = !0), this._in[l] = {}, this._preds[l] = {}, this._out[l] = {}, this._sucs[l] = {}, ++this._nodeCount, this);
  }, a.prototype.node = function(l) {
    return this._nodes[l];
  }, a.prototype.hasNode = function(l) {
    return e.has(this._nodes, l);
  }, a.prototype.removeNode = function(l) {
    var f = this;
    if (e.has(this._nodes, l)) {
      var p = function(v) {
        f.removeEdge(f._edgeObjs[v]);
      };
      delete this._nodes[l], this._isCompound && (this._removeFromParentsChildList(l), delete this._parent[l], e.each(this.children(l), function(v) {
        f.setParent(v);
      }), delete this._children[l]), e.each(e.keys(this._in[l]), p), delete this._in[l], delete this._preds[l], e.each(e.keys(this._out[l]), p), delete this._out[l], delete this._sucs[l], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(l, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = t;
    else {
      f += "";
      for (var p = f; !e.isUndefined(p); p = this.parent(p))
        if (p === l)
          throw new Error("Setting " + f + " as parent of " + l + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(l), this._removeFromParentsChildList(l), this._parent[l] = f, this._children[f][l] = !0, this;
  }, a.prototype._removeFromParentsChildList = function(l) {
    delete this._children[this._parent[l]][l];
  }, a.prototype.parent = function(l) {
    if (this._isCompound) {
      var f = this._parent[l];
      if (f !== t)
        return f;
    }
  }, a.prototype.children = function(l) {
    if (e.isUndefined(l) && (l = t), this._isCompound) {
      var f = this._children[l];
      if (f)
        return e.keys(f);
    } else {
      if (l === t)
        return this.nodes();
      if (this.hasNode(l))
        return [];
    }
  }, a.prototype.predecessors = function(l) {
    var f = this._preds[l];
    if (f)
      return e.keys(f);
  }, a.prototype.successors = function(l) {
    var f = this._sucs[l];
    if (f)
      return e.keys(f);
  }, a.prototype.neighbors = function(l) {
    var f = this.predecessors(l);
    if (f)
      return e.union(f, this.successors(l));
  }, a.prototype.isLeaf = function(l) {
    var f;
    return this.isDirected() ? f = this.successors(l) : f = this.neighbors(l), f.length === 0;
  }, a.prototype.filterNodes = function(l) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var p = this;
    e.each(this._nodes, function(g, m) {
      l(m) && f.setNode(m, g);
    }), e.each(this._edgeObjs, function(g) {
      f.hasNode(g.v) && f.hasNode(g.w) && f.setEdge(g, p.edge(g));
    });
    var v = {};
    function y(g) {
      var m = p.parent(g);
      return m === void 0 || f.hasNode(m) ? (v[g] = m, m) : m in v ? v[m] : y(m);
    }
    return this._isCompound && e.each(f.nodes(), function(g) {
      f.setParent(g, y(g));
    }), f;
  }, a.prototype.setDefaultEdgeLabel = function(l) {
    return e.isFunction(l) || (l = e.constant(l)), this._defaultEdgeLabelFn = l, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(l, f) {
    var p = this, v = arguments;
    return e.reduce(l, function(y, g) {
      return v.length > 1 ? p.setEdge(y, g, f) : p.setEdge(y, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var l, f, p, v, y = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (l = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], y = !0)) : (l = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], y = !0)), l = "" + l, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var m = o(this._isDirected, l, f, p);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(f), this._edgeLabels[m] = y ? v : this._defaultEdgeLabelFn(l, f, p);
    var T = u(this._isDirected, l, f, p);
    return l = T.v, f = T.w, Object.freeze(T), this._edgeObjs[m] = T, s(this._preds[f], l), s(this._sucs[l], f), this._in[f][m] = T, this._out[l][m] = T, this._edgeCount++, this;
  }, a.prototype.edge = function(l, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(l, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(l, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, f, p), y = this._edgeObjs[v];
    return y && (l = y.v, f = y.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], l), i(this._sucs[l], f), delete this._in[f][v], delete this._out[l][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(l, f) {
    var p = this._in[l];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(l, f) {
    var p = this._out[l];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.w === f;
      }) : v;
    }
  }, a.prototype.nodeEdges = function(l, f) {
    var p = this.inEdges(l, f);
    if (p)
      return p.concat(this.outEdges(l, f));
  };
  function s(l, f) {
    l[f] ? l[f]++ : l[f] = 1;
  }
  function i(l, f) {
    --l[f] || delete l[f];
  }
  function o(l, f, p, v) {
    var y = "" + f, g = "" + p;
    if (!l && y > g) {
      var m = y;
      y = g, g = m;
    }
    return y + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function u(l, f, p, v) {
    var y = "" + f, g = "" + p;
    if (!l && y > g) {
      var m = y;
      y = g, g = m;
    }
    var T = { v: y, w: g };
    return v && (T.name = v), T;
  }
  function c(l, f) {
    return o(l, f.v, f.w, f.name);
  }
  return js;
}
var zs, Zf;
function tb() {
  return Zf || (Zf = 1, zs = "2.1.8"), zs;
}
var Bs, eh;
function nb() {
  return eh || (eh = 1, Bs = {
    Graph: Au(),
    version: tb()
  }), Bs;
}
var Us, rh;
function ab() {
  if (rh) return Us;
  rh = 1;
  var e = nr(), r = Au();
  Us = {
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
      var u = i.node(o), c = i.parent(o), l = { v: o };
      return e.isUndefined(u) || (l.value = u), e.isUndefined(c) || (l.parent = c), l;
    });
  }
  function a(i) {
    return e.map(i.edges(), function(o) {
      var u = i.edge(o), c = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (c.name = o.name), e.isUndefined(u) || (c.value = u), c;
    });
  }
  function s(i) {
    var o = new r(i.options).setGraph(i.value);
    return e.each(i.nodes, function(u) {
      o.setNode(u.v, u.value), u.parent && o.setParent(u.v, u.parent);
    }), e.each(i.edges, function(u) {
      o.setEdge({ v: u.v, w: u.w, name: u.name }, u.value);
    }), o;
  }
  return Us;
}
var Gs, th;
function ib() {
  if (th) return Gs;
  th = 1;
  var e = nr();
  Gs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Gs;
}
var Ks, nh;
function Pg() {
  if (nh) return Ks;
  nh = 1;
  var e = nr();
  Ks = r;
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
  }, Ks;
}
var Vs, ah;
function Ag() {
  if (ah) return Vs;
  ah = 1;
  var e = nr(), r = Pg();
  Vs = n;
  var t = e.constant(1);
  function n(s, i, o, u) {
    return a(
      s,
      String(i),
      o || t,
      u || function(c) {
        return s.outEdges(c);
      }
    );
  }
  function a(s, i, o, u) {
    var c = {}, l = new r(), f, p, v = function(y) {
      var g = y.v !== f ? y.v : y.w, m = c[g], T = o(y), x = p.distance + T;
      if (T < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + T);
      x < m.distance && (m.distance = x, m.predecessor = f, l.decrease(g, x));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: g }, l.add(y, g);
    }); l.size() > 0 && (f = l.removeMin(), p = c[f], p.distance !== Number.POSITIVE_INFINITY); )
      u(f).forEach(v);
    return c;
  }
  return Vs;
}
var Hs, ih;
function sb() {
  if (ih) return Hs;
  ih = 1;
  var e = Ag(), r = nr();
  Hs = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Hs;
}
var Ws, sh;
function Og() {
  if (sh) return Ws;
  sh = 1;
  var e = nr();
  Ws = r;
  function r(t) {
    var n = 0, a = [], s = {}, i = [];
    function o(u) {
      var c = s[u] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(u), t.successors(u).forEach(function(p) {
        e.has(s, p) ? s[p].onStack && (c.lowlink = Math.min(c.lowlink, s[p].index)) : (o(p), c.lowlink = Math.min(c.lowlink, s[p].lowlink));
      }), c.lowlink === c.index) {
        var l = [], f;
        do
          f = a.pop(), s[f].onStack = !1, l.push(f);
        while (u !== f);
        i.push(l);
      }
    }
    return t.nodes().forEach(function(u) {
      e.has(s, u) || o(u);
    }), i;
  }
  return Ws;
}
var Qs, oh;
function ob() {
  if (oh) return Qs;
  oh = 1;
  var e = nr(), r = Og();
  Qs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Qs;
}
var Ys, uh;
function ub() {
  if (uh) return Ys;
  uh = 1;
  var e = nr();
  Ys = t;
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
    var o = {}, u = a.nodes();
    return u.forEach(function(c) {
      o[c] = {}, o[c][c] = { distance: 0 }, u.forEach(function(l) {
        c !== l && (o[c][l] = { distance: Number.POSITIVE_INFINITY });
      }), i(c).forEach(function(l) {
        var f = l.v === c ? l.w : l.v, p = s(l);
        o[c][f] = { distance: p, predecessor: c };
      });
    }), u.forEach(function(c) {
      var l = o[c];
      u.forEach(function(f) {
        var p = o[f];
        u.forEach(function(v) {
          var y = p[c], g = l[v], m = p[v], T = y.distance + g.distance;
          T < m.distance && (m.distance = T, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Ys;
}
var Js, lh;
function Ng() {
  if (lh) return Js;
  lh = 1;
  var e = nr();
  Js = r, r.CycleException = t;
  function r(n) {
    var a = {}, s = {}, i = [];
    function o(u) {
      if (e.has(s, u))
        throw new t();
      e.has(a, u) || (s[u] = !0, a[u] = !0, e.each(n.predecessors(u), o), delete s[u], i.push(u));
    }
    if (e.each(n.sinks(), o), e.size(a) !== n.nodeCount())
      throw new t();
    return i;
  }
  function t() {
  }
  return t.prototype = new Error(), Js;
}
var Xs, ch;
function lb() {
  if (ch) return Xs;
  ch = 1;
  var e = Ng();
  Xs = r;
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
  return Xs;
}
var Zs, dh;
function Dg() {
  if (dh) return Zs;
  dh = 1;
  var e = nr();
  Zs = r;
  function r(n, a, s) {
    e.isArray(a) || (a = [a]);
    var i = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], u = {};
    return e.each(a, function(c) {
      if (!n.hasNode(c))
        throw new Error("Graph does not have node: " + c);
      t(n, c, s === "post", u, i, o);
    }), o;
  }
  function t(n, a, s, i, o, u) {
    e.has(i, a) || (i[a] = !0, s || u.push(a), e.each(o(a), function(c) {
      t(n, c, s, i, o, u);
    }), s && u.push(a));
  }
  return Zs;
}
var eo, fh;
function cb() {
  if (fh) return eo;
  fh = 1;
  var e = Dg();
  eo = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return eo;
}
var ro, hh;
function db() {
  if (hh) return ro;
  hh = 1;
  var e = Dg();
  ro = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return ro;
}
var to, ph;
function fb() {
  if (ph) return to;
  ph = 1;
  var e = nr(), r = Au(), t = Pg();
  to = n;
  function n(a, s) {
    var i = new r(), o = {}, u = new t(), c;
    function l(p) {
      var v = p.v === c ? p.w : p.v, y = u.priority(v);
      if (y !== void 0) {
        var g = s(p);
        g < y && (o[v] = c, u.decrease(v, g));
      }
    }
    if (a.nodeCount() === 0)
      return i;
    e.each(a.nodes(), function(p) {
      u.add(p, Number.POSITIVE_INFINITY), i.setNode(p);
    }), u.decrease(a.nodes()[0], 0);
    for (var f = !1; u.size() > 0; ) {
      if (c = u.removeMin(), e.has(o, c))
        i.setEdge(c, o[c]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + a);
        f = !0;
      }
      a.nodeEdges(c).forEach(l);
    }
    return i;
  }
  return to;
}
var no, gh;
function hb() {
  return gh || (gh = 1, no = {
    components: ib(),
    dijkstra: Ag(),
    dijkstraAll: sb(),
    findCycles: ob(),
    floydWarshall: ub(),
    isAcyclic: lb(),
    postorder: cb(),
    preorder: db(),
    prim: fb(),
    tarjan: Og(),
    topsort: Ng()
  }), no;
}
var ao, vh;
function pb() {
  if (vh) return ao;
  vh = 1;
  var e = nb();
  return ao = {
    Graph: e.Graph,
    json: ab(),
    alg: hb(),
    version: e.version
  }, ao;
}
var Pt;
if (typeof vu == "function")
  try {
    Pt = pb();
  } catch {
  }
Pt || (Pt = window.graphlib);
var ur = Pt, io, yh;
function gb() {
  if (yh) return io;
  yh = 1;
  var e = sg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return io = n, io;
}
var so, mh;
function Jt() {
  if (mh) return so;
  mh = 1;
  var e = Hr(), r = wr(), t = Bt(), n = tr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var u = typeof i;
    return (u == "number" ? r(o) && t(i, o.length) : u == "string" && i in o) ? e(o[i], s) : !1;
  }
  return so = a, so;
}
var oo, bh;
function vb() {
  if (bh) return oo;
  bh = 1;
  var e = Yt(), r = Hr(), t = Jt(), n = jr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, f = l > 2 ? u[2] : void 0;
    for (f && t(u[0], u[1], f) && (l = 1); ++c < l; )
      for (var p = u[c], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], T = o[m];
        (T === void 0 || r(T, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return oo = i, oo;
}
var uo, _h;
function yb() {
  if (_h) return uo;
  _h = 1;
  var e = Ir(), r = wr(), t = Ar();
  function n(a) {
    return function(s, i, o) {
      var u = Object(s);
      if (!r(s)) {
        var c = e(i, 3);
        s = t(s), i = function(f) {
          return c(u[f], f, u);
        };
      }
      var l = a(s, i, o);
      return l > -1 ? u[c ? s[l] : l] : void 0;
    };
  }
  return uo = n, uo;
}
var lo, wh;
function mb() {
  if (wh) return lo;
  wh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return lo = r, lo;
}
var co, Ih;
function bb() {
  if (Ih) return co;
  Ih = 1;
  var e = mb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return co = t, co;
}
var fo, Ch;
function _b() {
  if (Ch) return fo;
  Ch = 1;
  var e = bb(), r = tr(), t = Jr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
  function u(c) {
    if (typeof c == "number")
      return c;
    if (t(c))
      return n;
    if (r(c)) {
      var l = typeof c.valueOf == "function" ? c.valueOf() : c;
      c = r(l) ? l + "" : l;
    }
    if (typeof c != "string")
      return c === 0 ? c : +c;
    c = e(c);
    var f = s.test(c);
    return f || i.test(c) ? o(c.slice(2), f ? 2 : 8) : a.test(c) ? n : +c;
  }
  return fo = u, fo;
}
var ho, qh;
function Mg() {
  if (qh) return ho;
  qh = 1;
  var e = _b(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return ho = n, ho;
}
var po, Sh;
function wb() {
  if (Sh) return po;
  Sh = 1;
  var e = Mg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return po = r, po;
}
var go, Eh;
function Ib() {
  if (Eh) return go;
  Eh = 1;
  var e = xg(), r = Ir(), t = wb(), n = Math.max;
  function a(s, i, o) {
    var u = s == null ? 0 : s.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(s, r(i, 3), c);
  }
  return go = a, go;
}
var vo, kh;
function Cb() {
  if (kh) return vo;
  kh = 1;
  var e = yb(), r = Ib(), t = e(r);
  return vo = t, vo;
}
var yo, xh;
function $g() {
  if (xh) return yo;
  xh = 1;
  var e = Pu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return yo = r, yo;
}
var mo, Rh;
function qb() {
  if (Rh) return mo;
  Rh = 1;
  var e = ku(), r = og(), t = jr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return mo = n, mo;
}
var bo, Th;
function Sb() {
  if (Th) return bo;
  Th = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return bo = e, bo;
}
var _o, Ph;
function Eb() {
  if (Ph) return _o;
  Ph = 1;
  var e = jt(), r = xu(), t = Ir();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, u, c) {
      e(i, u, s(o, u, c));
    }), i;
  }
  return _o = n, _o;
}
var wo, Ah;
function Ou() {
  if (Ah) return wo;
  Ah = 1;
  var e = Jr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return wo = r, wo;
}
var Io, Oh;
function kb() {
  if (Oh) return Io;
  Oh = 1;
  function e(r, t) {
    return r > t;
  }
  return Io = e, Io;
}
var Co, Nh;
function xb() {
  if (Nh) return Co;
  Nh = 1;
  var e = Ou(), r = kb(), t = zr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Co = n, Co;
}
var qo, Dh;
function Fg() {
  if (Dh) return qo;
  Dh = 1;
  var e = jt(), r = Hr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return qo = t, qo;
}
var So, Mh;
function Rb() {
  if (Mh) return So;
  Mh = 1;
  var e = Fr(), r = Kt(), t = hr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, u = i.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var f = r(l);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == u;
  }
  return So = c, So;
}
var Eo, $h;
function Lg() {
  if ($h) return Eo;
  $h = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Eo = e, Eo;
}
var ko, Fh;
function Tb() {
  if (Fh) return ko;
  Fh = 1;
  var e = ht(), r = jr();
  function t(n) {
    return e(n, r(n));
  }
  return ko = t, ko;
}
var xo, Lh;
function Pb() {
  if (Lh) return xo;
  Lh = 1;
  var e = Fg(), r = Wp(), t = ng(), n = Qp(), a = ig(), s = pt(), i = Oe(), o = Rg(), u = Qr(), c = ft(), l = tr(), f = Rb(), p = gt(), v = Lg(), y = Tb();
  function g(m, T, x, F, z, C, b) {
    var S = v(m, x), N = v(T, x), W = b.get(N);
    if (W) {
      e(m, x, W);
      return;
    }
    var V = C ? C(S, N, x + "", m, T, b) : void 0, B = V === void 0;
    if (B) {
      var Z = i(N), ee = !Z && u(N), he = !Z && !ee && p(N);
      V = N, Z || ee || he ? i(S) ? V = S : o(S) ? V = n(S) : ee ? (B = !1, V = r(N, !0)) : he ? (B = !1, V = t(N, !0)) : V = [] : f(N) || s(N) ? (V = S, s(S) ? V = y(S) : (!l(S) || c(S)) && (V = a(N))) : B = !1;
    }
    B && (b.set(N, V), z(V, N, F, C, b), b.delete(N)), e(m, x, V);
  }
  return xo = g, xo;
}
var Ro, jh;
function Ab() {
  if (jh) return Ro;
  jh = 1;
  var e = Lt(), r = Fg(), t = ku(), n = Pb(), a = tr(), s = jr(), i = Lg();
  function o(u, c, l, f, p) {
    u !== c && t(c, function(v, y) {
      if (p || (p = new e()), a(v))
        n(u, c, y, l, o, f, p);
      else {
        var g = f ? f(i(u, y), v, y + "", u, c, p) : void 0;
        g === void 0 && (g = v), r(u, y, g);
      }
    }, s);
  }
  return Ro = o, Ro;
}
var To, zh;
function Ob() {
  if (zh) return To;
  zh = 1;
  var e = Yt(), r = Jt();
  function t(n) {
    return e(function(a, s) {
      var i = -1, o = s.length, u = o > 1 ? s[o - 1] : void 0, c = o > 2 ? s[2] : void 0;
      for (u = n.length > 3 && typeof u == "function" ? (o--, u) : void 0, c && r(s[0], s[1], c) && (u = o < 3 ? void 0 : u, o = 1), a = Object(a); ++i < o; ) {
        var l = s[i];
        l && n(a, l, i, u);
      }
      return a;
    });
  }
  return To = t, To;
}
var Po, Bh;
function Nb() {
  if (Bh) return Po;
  Bh = 1;
  var e = Ab(), r = Ob(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Po = t, Po;
}
var Ao, Uh;
function jg() {
  if (Uh) return Ao;
  Uh = 1;
  function e(r, t) {
    return r < t;
  }
  return Ao = e, Ao;
}
var Oo, Gh;
function Db() {
  if (Gh) return Oo;
  Gh = 1;
  var e = Ou(), r = jg(), t = zr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Oo = n, Oo;
}
var No, Kh;
function Mb() {
  if (Kh) return No;
  Kh = 1;
  var e = Ou(), r = Ir(), t = jg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return No = n, No;
}
var Do, Vh;
function $b() {
  if (Vh) return Do;
  Vh = 1;
  var e = or(), r = function() {
    return e.Date.now();
  };
  return Do = r, Do;
}
var Mo, Hh;
function Fb() {
  if (Hh) return Mo;
  Hh = 1;
  var e = zt(), r = Wt(), t = Bt(), n = tr(), a = vt();
  function s(i, o, u, c) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var l = -1, f = o.length, p = f - 1, v = i; v != null && ++l < f; ) {
      var y = a(o[l]), g = u;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return i;
      if (l != p) {
        var m = v[y];
        g = c ? c(m, y, v) : void 0, g === void 0 && (g = n(m) ? m : t(o[l + 1]) ? [] : {});
      }
      e(v, y, g), v = v[y];
    }
    return i;
  }
  return Mo = s, Mo;
}
var $o, Wh;
function Lb() {
  if (Wh) return $o;
  Wh = 1;
  var e = Qt(), r = Fb(), t = Wt();
  function n(a, s, i) {
    for (var o = -1, u = s.length, c = {}; ++o < u; ) {
      var l = s[o], f = e(a, l);
      i(f, l) && r(c, t(l, a), f);
    }
    return c;
  }
  return $o = n, $o;
}
var Fo, Qh;
function jb() {
  if (Qh) return Fo;
  Qh = 1;
  var e = Lb(), r = mg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Fo = t, Fo;
}
var Lo, Yh;
function zb() {
  if (Yh) return Lo;
  Yh = 1;
  var e = $g(), r = Eg(), t = kg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Lo = n, Lo;
}
var jo, Jh;
function Bb() {
  if (Jh) return jo;
  Jh = 1;
  var e = jb(), r = zb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return jo = t, jo;
}
var zo, Xh;
function Ub() {
  if (Xh) return zo;
  Xh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, u = r(e((a - n) / (s || 1)), 0), c = Array(u); u--; )
      c[i ? u : ++o] = n, n += s;
    return c;
  }
  return zo = t, zo;
}
var Bo, Zh;
function Gb() {
  if (Zh) return Bo;
  Zh = 1;
  var e = Ub(), r = Jt(), t = Mg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Bo = n, Bo;
}
var Uo, ep;
function Kb() {
  if (ep) return Uo;
  ep = 1;
  var e = Gb(), r = e();
  return Uo = r, Uo;
}
var Go, rp;
function Vb() {
  if (rp) return Go;
  rp = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Go = e, Go;
}
var Ko, tp;
function Hb() {
  if (tp) return Ko;
  tp = 1;
  var e = Jr();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, s = t === null, i = t === t, o = e(t), u = n !== void 0, c = n === null, l = n === n, f = e(n);
      if (!c && !f && !o && t > n || o && u && l && !c && !f || s && u && l || !a && l || !i)
        return 1;
      if (!s && !o && !f && t < n || f && a && i && !s && !o || c && a && i || !u && i || !l)
        return -1;
    }
    return 0;
  }
  return Ko = r, Ko;
}
var Vo, np;
function Wb() {
  if (np) return Vo;
  np = 1;
  var e = Hb();
  function r(t, n, a) {
    for (var s = -1, i = t.criteria, o = n.criteria, u = i.length, c = a.length; ++s < u; ) {
      var l = e(i[s], o[s]);
      if (l) {
        if (s >= c)
          return l;
        var f = a[s];
        return l * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Vo = r, Vo;
}
var Ho, ap;
function Qb() {
  if (ap) return Ho;
  ap = 1;
  var e = Ht(), r = Qt(), t = Ir(), n = Cg(), a = Vb(), s = Ut(), i = Wb(), o = zr(), u = Oe();
  function c(l, f, p) {
    f.length ? f = e(f, function(g) {
      return u(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(l, function(g, m, T) {
      var x = e(f, function(F) {
        return F(g);
      });
      return { criteria: x, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return Ho = c, Ho;
}
var Wo, ip;
function Yb() {
  if (ip) return Wo;
  ip = 1;
  var e = Pu(), r = Qb(), t = Yt(), n = Jt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Wo = a, Wo;
}
var Qo, sp;
function Jb() {
  if (sp) return Qo;
  sp = 1;
  var e = vg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Qo = t, Qo;
}
var Yo, op;
function Xb() {
  if (op) return Yo;
  op = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var u = a < i ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Yo = e, Yo;
}
var Jo, up;
function Zb() {
  if (up) return Jo;
  up = 1;
  var e = zt(), r = Xb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Jo = t, Jo;
}
var At;
if (typeof vu == "function")
  try {
    At = {
      cloneDeep: gb(),
      constant: Eu(),
      defaults: vb(),
      each: lg(),
      filter: _g(),
      find: Cb(),
      flatten: $g(),
      forEach: ug(),
      forIn: qb(),
      has: wg(),
      isUndefined: Ig(),
      last: Sb(),
      map: qg(),
      mapValues: Eb(),
      max: xb(),
      merge: Nb(),
      min: Db(),
      minBy: Mb(),
      now: $b(),
      pick: Bb(),
      range: Kb(),
      reduce: Sg(),
      sortBy: Yb(),
      uniqueId: Jb(),
      values: Tg(),
      zipObject: Zb()
    };
  } catch {
  }
At || (At = window._);
var Te = At, e_ = Xt;
function Xt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Xt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return zg(r), r;
};
Xt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && zg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Xt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, r_)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function zg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function r_(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var yr = Te, t_ = ur.Graph, n_ = e_, a_ = s_, i_ = yr.constant(1);
function s_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = u_(e, r || i_), n = o_(t.graph, t.buckets, t.zeroIdx);
  return yr.flatten(yr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function o_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Xo(e, r, t, i);
    for (; i = a.dequeue(); )
      Xo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Xo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Xo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return yr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), u = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), u.out -= o, fu(r, t, u);
  }), yr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), u = i.w, c = e.node(u);
    c.in -= o, fu(r, t, c);
  }), e.removeNode(n.v), s;
}
function u_(e, r) {
  var t = new t_(), n = 0, a = 0;
  yr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), yr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = yr.range(a + n + 3).map(function() {
    return new n_();
  }), i = n + 1;
  return yr.forEach(t.nodes(), function(o) {
    fu(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function fu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var $r = Te, l_ = a_, c_ = {
  run: d_,
  undo: h_
};
function d_(e) {
  var r = e.graph().acyclicer === "greedy" ? l_(e, t(e)) : f_(e);
  $r.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, $r.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function f_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    $r.has(n, s) || (n[s] = !0, t[s] = !0, $r.forEach(e.outEdges(s), function(i) {
      $r.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return $r.forEach(e.nodes(), a), r;
}
function h_(e) {
  $r.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var _e = Te, Bg = ur.Graph, Qe = {
  addDummyNode: Ug,
  simplify: p_,
  asNonCompoundGraph: g_,
  successorWeights: v_,
  predecessorWeights: y_,
  intersectRect: m_,
  buildLayerMatrix: b_,
  normalizeRanks: __,
  removeEmptyRanks: w_,
  addBorderNode: I_,
  maxRank: Gg,
  partition: C_,
  time: q_,
  notime: S_
};
function Ug(e, r, t, n) {
  var a;
  do
    a = _e.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function p_(e) {
  var r = new Bg().setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function g_(e) {
  var r = new Bg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return _e.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), _e.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function v_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function y_(e) {
  var r = _e.map(e.nodes(), function(t) {
    var n = {};
    return _e.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return _e.zipObject(e.nodes(), r);
}
function m_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), u = o * a / s, c = o) : (a < 0 && (i = -i), u = i, c = i * s / a), { x: t + u, y: n + c };
}
function b_(e) {
  var r = _e.map(_e.range(Gg(e) + 1), function() {
    return [];
  });
  return _e.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    _e.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function __(e) {
  var r = _e.min(_e.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  _e.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    _e.has(n, "rank") && (n.rank -= r);
  });
}
function w_(e) {
  var r = _e.min(_e.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  _e.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  _e.forEach(t, function(s, i) {
    _e.isUndefined(s) && i % a !== 0 ? --n : n && _e.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function I_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Ug(e, "border", a, r);
}
function Gg(e) {
  return _e.max(_e.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!_e.isUndefined(t))
      return t;
  }));
}
function C_(e, r) {
  var t = { lhs: [], rhs: [] };
  return _e.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function q_(e, r) {
  var t = _e.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (_e.now() - t) + "ms");
  }
}
function S_(e, r) {
  return r();
}
var Kg = Te, E_ = Qe, k_ = {
  run: x_,
  undo: T_
};
function x_(e) {
  e.graph().dummyChains = [], Kg.forEach(e.edges(), function(r) {
    R_(e, r);
  });
}
function R_(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, s = e.node(a).rank, i = r.name, o = e.edge(r), u = o.labelRank;
  if (s !== n + 1) {
    e.removeEdge(r);
    var c, l, f;
    for (f = 0, ++n; n < s; ++f, ++n)
      o.points = [], l = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, c = E_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function T_(e) {
  Kg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var St = Te, Zt = {
  longestPath: P_,
  slack: A_
};
function P_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (St.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = St.min(St.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  St.forEach(e.sources(), t);
}
function A_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Ot = Te, O_ = ur.Graph, Nt = Zt.slack, Vg = N_;
function N_(e) {
  var r = new O_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; D_(r, e) < n; )
    a = M_(r, e), s = r.hasNode(a.v) ? Nt(e, a) : -Nt(e, a), $_(r, e, s);
  return r;
}
function D_(e, r) {
  function t(n) {
    Ot.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Nt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Ot.forEach(e.nodes(), t), e.nodeCount();
}
function M_(e, r) {
  return Ot.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Nt(r, t);
  });
}
function $_(e, r, t) {
  Ot.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var _r = Te, F_ = Vg, L_ = Zt.slack, j_ = Zt.longestPath, z_ = ur.alg.preorder, B_ = ur.alg.postorder, U_ = Qe.simplify, G_ = Br;
Br.initLowLimValues = Du;
Br.initCutValues = Nu;
Br.calcCutValue = Hg;
Br.leaveEdge = Qg;
Br.enterEdge = Yg;
Br.exchangeEdges = Jg;
function Br(e) {
  e = U_(e), j_(e);
  var r = F_(e);
  Du(r), Nu(r, e);
  for (var t, n; t = Qg(r); )
    n = Yg(r, e, t), Jg(r, e, t, n);
}
function Nu(e, r) {
  var t = B_(e, e.nodes());
  t = t.slice(0, t.length - 1), _r.forEach(t, function(n) {
    K_(e, r, n);
  });
}
function K_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Hg(e, r, t);
}
function Hg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, _r.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var f = c === s, p = r.edge(u).weight;
      if (o += f ? p : -p, H_(e, t, l)) {
        var v = e.edge(t, l).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Du(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Wg(e, {}, 1, r);
}
function Wg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, _r.forEach(e.neighbors(n), function(o) {
    _r.has(r, o) || (t = Wg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Qg(e) {
  return _r.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Yg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, u = !1;
  s.lim > i.lim && (o = i, u = !0);
  var c = _r.filter(r.edges(), function(l) {
    return u === lp(e, e.node(l.v), o) && u !== lp(e, e.node(l.w), o);
  });
  return _r.minBy(c, function(l) {
    return L_(r, l);
  });
}
function Jg(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Du(e), Nu(e, r), V_(e, r);
}
function V_(e, r) {
  var t = _r.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = z_(e, t);
  n = n.slice(1), _r.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function H_(e, r, t) {
  return e.hasEdge(r, t);
}
function lp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var W_ = Zt, Xg = W_.longestPath, Q_ = Vg, Y_ = G_, J_ = X_;
function X_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      cp(e);
      break;
    case "tight-tree":
      ew(e);
      break;
    case "longest-path":
      Z_(e);
      break;
    default:
      cp(e);
  }
}
var Z_ = Xg;
function ew(e) {
  Xg(e), Q_(e);
}
function cp(e) {
  Y_(e);
}
var hu = Te, rw = tw;
function tw(e) {
  var r = aw(e);
  hu.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = nw(e, r, a.v, a.w), i = s.path, o = s.lca, u = 0, c = i[u], l = !0; t !== a.w; ) {
      if (n = e.node(t), l) {
        for (; (c = i[u]) !== o && e.node(c).maxRank < n.rank; )
          u++;
        c === o && (l = !1);
      }
      if (!l) {
        for (; u < i.length - 1 && e.node(c = i[u + 1]).minRank <= n.rank; )
          u++;
        c = i[u];
      }
      e.setParent(t, c), t = e.successors(t)[0];
    }
  });
}
function nw(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > i || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    s.push(u);
  return { path: a.concat(s.reverse()), lca: c };
}
function aw(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    hu.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return hu.forEach(e.children(), n), r;
}
var mr = Te, pu = Qe, iw = {
  run: sw,
  cleanup: lw
};
function sw(e) {
  var r = pu.addDummyNode(e, "root", {}, "_root"), t = ow(e), n = mr.max(mr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, mr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = uw(e) + 1;
  mr.forEach(e.children(), function(i) {
    Zg(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function Zg(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var u = pu.addBorderNode(e, "_bt"), c = pu.addBorderNode(e, "_bb"), l = e.node(i);
  e.setParent(u, i), l.borderTop = u, e.setParent(c, i), l.borderBottom = c, mr.forEach(o, function(f) {
    Zg(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, y = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, m = v !== y ? 1 : a - s[i] + 1;
    e.setEdge(u, v, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(y, c, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, u, { weight: 0, minlen: a + s[i] });
}
function ow(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && mr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return mr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function uw(e) {
  return mr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function lw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, mr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Zo = Te, cw = Qe, dw = fw;
function fw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Zo.forEach(n, r), Zo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        dp(e, "borderLeft", "_bl", t, a, s), dp(e, "borderRight", "_br", t, a, s);
    }
  }
  Zo.forEach(e.children(), r);
}
function dp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], u = cw.addDummyNode(e, "border", i, t);
  a[r][s] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var fr = Te, hw = {
  adjust: pw,
  undo: gw
};
function pw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && ev(e);
}
function gw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && vw(e), (r === "lr" || r === "rl") && (yw(e), ev(e));
}
function ev(e) {
  fr.forEach(e.nodes(), function(r) {
    fp(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    fp(e.edge(r));
  });
}
function fp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function vw(e) {
  fr.forEach(e.nodes(), function(r) {
    eu(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    fr.forEach(t.points, eu), fr.has(t, "y") && eu(t);
  });
}
function eu(e) {
  e.y = -e.y;
}
function yw(e) {
  fr.forEach(e.nodes(), function(r) {
    ru(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    fr.forEach(t.points, ru), fr.has(t, "x") && ru(t);
  });
}
function ru(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var vr = Te, mw = bw;
function bw(e) {
  var r = {}, t = vr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = vr.max(vr.map(t, function(o) {
    return e.node(o).rank;
  })), a = vr.map(vr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!vr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), vr.forEach(e.successors(o), s);
    }
  }
  var i = vr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return vr.forEach(i, s), a;
}
var Er = Te, _w = ww;
function ww(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Iw(e, r[n - 1], r[n]);
  return t;
}
function Iw(e, r, t) {
  for (var n = Er.zipObject(
    t,
    Er.map(t, function(c, l) {
      return l;
    })
  ), a = Er.flatten(Er.map(r, function(c) {
    return Er.sortBy(Er.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Er.map(new Array(i), function() {
    return 0;
  }), u = 0;
  return Er.forEach(a.forEach(function(c) {
    var l = c.pos + s;
    o[l] += c.weight;
    for (var f = 0; l > 0; )
      l % 2 && (f += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * f;
  })), u;
}
var hp = Te, Cw = qw;
function qw(e, r) {
  return hp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = hp.reduce(n, function(s, i) {
        var o = e.edge(i), u = e.node(i.v);
        return {
          sum: s.sum + o.weight * u.order,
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
var Ze = Te, Sw = Ew;
function Ew(e, r) {
  var t = {};
  Ze.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    Ze.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), Ze.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !Ze.isUndefined(s) && !Ze.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = Ze.filter(t, function(a) {
    return !a.indegree;
  });
  return kw(n);
}
function kw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (Ze.isUndefined(i.barycenter) || Ze.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && xw(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), Ze.forEach(a.in.reverse(), t(a)), Ze.forEach(a.out, n(a));
  }
  return Ze.map(
    Ze.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return Ze.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function xw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ot = Te, Rw = Qe, Tw = Pw;
function Pw(e, r) {
  var t = Rw.partition(e, function(l) {
    return ot.has(l, "barycenter");
  }), n = t.lhs, a = ot.sortBy(t.rhs, function(l) {
    return -l.i;
  }), s = [], i = 0, o = 0, u = 0;
  n.sort(Aw(!!r)), u = pp(s, a, u), ot.forEach(n, function(l) {
    u += l.vs.length, s.push(l.vs), i += l.barycenter * l.weight, o += l.weight, u = pp(s, a, u);
  });
  var c = { vs: ot.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function pp(e, r, t) {
  for (var n; r.length && (n = ot.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Aw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var xr = Te, Ow = Cw, Nw = Sw, Dw = Tw, Mw = rv;
function rv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, u = {};
  i && (a = xr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Ow(e, a);
  xr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var g = rv(e, y.v, t, n);
      u[y.v] = g, xr.has(g, "barycenter") && Fw(y, g);
    }
  });
  var l = Nw(c, t);
  $w(l, u);
  var f = Dw(l, n);
  if (i && (f.vs = xr.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    xr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function $w(e, r) {
  xr.forEach(e, function(t) {
    t.vs = xr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Fw(e, r) {
  xr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ut = Te, Lw = ur.Graph, jw = zw;
function zw(e, r, t) {
  var n = Bw(e), a = new Lw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ut.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ut.forEach(e[t](s), function(u) {
      var c = u.v === s ? u.w : u.v, l = a.edge(c, s), f = ut.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, s, { weight: e.edge(u).weight + f });
    }), ut.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Bw(e) {
  for (var r; e.hasNode(r = ut.uniqueId("_root")); ) ;
  return r;
}
var Uw = Te, Gw = Kw;
function Kw(e, r, t) {
  var n = {}, a;
  Uw.forEach(t, function(s) {
    for (var i = e.parent(s), o, u; i; ) {
      if (o = e.parent(i), o ? (u = n[o], n[o] = i) : (u = a, a = i), u && u !== i) {
        r.setEdge(u, i);
        return;
      }
      i = o;
    }
  });
}
var Tr = Te, Vw = mw, Hw = _w, Ww = Mw, Qw = jw, Yw = Gw, Jw = ur.Graph, gp = Qe, Xw = Zw;
function Zw(e) {
  var r = gp.maxRank(e), t = vp(e, Tr.range(1, r + 1), "inEdges"), n = vp(e, Tr.range(r - 1, -1, -1), "outEdges"), a = Vw(e);
  yp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, u = 0; u < 4; ++o, ++u) {
    e1(o % 2 ? t : n, o % 4 >= 2), a = gp.buildLayerMatrix(e);
    var c = Hw(e, a);
    c < s && (u = 0, i = Tr.cloneDeep(a), s = c);
  }
  yp(e, i);
}
function vp(e, r, t) {
  return Tr.map(r, function(n) {
    return Qw(e, n, t);
  });
}
function e1(e, r) {
  var t = new Jw();
  Tr.forEach(e, function(n) {
    var a = n.graph().root, s = Ww(n, a, t, r);
    Tr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Yw(n, t, s.vs);
  });
}
function yp(e, r) {
  Tr.forEach(r, function(t) {
    Tr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var oe = Te, r1 = ur.Graph, t1 = Qe, n1 = {
  positionX: p1
};
function a1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, u = a.length, c = oe.last(s);
    return oe.forEach(s, function(l, f) {
      var p = s1(e, l), v = p ? e.node(p).order : u;
      (p || l === c) && (oe.forEach(s.slice(o, f + 1), function(y) {
        oe.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), T = m.order;
          (T < i || v < T) && !(m.dummy && e.node(y).dummy) && tv(t, g, y);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return oe.reduce(r, n), t;
}
function i1(e, r) {
  var t = {};
  function n(s, i, o, u, c) {
    var l;
    oe.forEach(oe.range(i, o), function(f) {
      l = s[f], e.node(l).dummy && oe.forEach(e.predecessors(l), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < u || v.order > c) && tv(t, p, l);
      });
    });
  }
  function a(s, i) {
    var o = -1, u, c = 0;
    return oe.forEach(i, function(l, f) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(i, c, f, o, u), c = f, o = u);
      }
      n(i, c, i.length, u, s.length);
    }), i;
  }
  return oe.reduce(r, a), t;
}
function s1(e, r) {
  if (e.node(r).dummy)
    return oe.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function tv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function o1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return oe.has(e[r], t);
}
function u1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return oe.forEach(r, function(o) {
    oe.forEach(o, function(u, c) {
      a[u] = u, s[u] = u, i[u] = c;
    });
  }), oe.forEach(r, function(o) {
    var u = -1;
    oe.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = oe.sortBy(l, function(g) {
          return i[g];
        });
        for (var f = (l.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var y = l[p];
          s[c] === c && u < i[y] && !o1(t, c, y) && (s[y] = c, s[c] = a[c] = a[y], u = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function l1(e, r, t, n, a) {
  var s = {}, i = c1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function u(f, p) {
    for (var v = i.nodes(), y = v.pop(), g = {}; y; )
      g[y] ? f(y) : (g[y] = !0, v.push(y), v = v.concat(p(y))), y = v.pop();
  }
  function c(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function l(f) {
    var p = i.outEdges(f).reduce(function(y, g) {
      return Math.min(y, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return u(c, i.predecessors.bind(i)), u(l, i.successors.bind(i)), oe.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function c1(e, r, t, n) {
  var a = new r1(), s = e.graph(), i = g1(s.nodesep, s.edgesep, n);
  return oe.forEach(r, function(o) {
    var u;
    oe.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var f = t[u], p = a.edge(f, l);
        a.setEdge(f, l, Math.max(i(e, c, u), p || 0));
      }
      u = c;
    });
  }), a;
}
function d1(e, r) {
  return oe.minBy(oe.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return oe.forIn(t, function(s, i) {
      var o = v1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function f1(e, r) {
  var t = oe.values(r), n = oe.min(t), a = oe.max(t);
  oe.forEach(["u", "d"], function(s) {
    oe.forEach(["l", "r"], function(i) {
      var o = s + i, u = e[o], c;
      if (u !== r) {
        var l = oe.values(u);
        c = i === "l" ? n - oe.min(l) : a - oe.max(l), c && (e[o] = oe.mapValues(u, function(f) {
          return f + c;
        }));
      }
    });
  });
}
function h1(e, r) {
  return oe.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = oe.sortBy(oe.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function p1(e) {
  var r = t1.buildLayerMatrix(e), t = oe.merge(
    a1(e, r),
    i1(e, r)
  ), n = {}, a;
  oe.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : oe.values(r).reverse(), oe.forEach(["l", "r"], function(o) {
      o === "r" && (a = oe.map(a, function(f) {
        return oe.values(f).reverse();
      }));
      var u = (i === "u" ? e.predecessors : e.successors).bind(e), c = u1(e, a, t, u), l = l1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = oe.mapValues(l, function(f) {
        return -f;
      })), n[i + o] = l;
    });
  });
  var s = d1(e, n);
  return f1(n, s), h1(n, e.graph().align);
}
function g1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), u = 0, c;
    if (u += i.width / 2, oe.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (i.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, oe.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          c = o.width / 2;
          break;
        case "r":
          c = -o.width / 2;
          break;
      }
    return c && (u += t ? c : -c), c = 0, u;
  };
}
function v1(e, r) {
  return e.node(r).width;
}
var lt = Te, nv = Qe, y1 = n1.positionX, m1 = b1;
function b1(e) {
  e = nv.asNonCompoundGraph(e), _1(e), lt.forEach(y1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function _1(e) {
  var r = nv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  lt.forEach(r, function(a) {
    var s = lt.max(lt.map(a, function(i) {
      return e.node(i).height;
    }));
    lt.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var de = Te, mp = c_, bp = k_, w1 = J_, I1 = Qe.normalizeRanks, C1 = rw, q1 = Qe.removeEmptyRanks, _p = iw, S1 = dw, wp = hw, E1 = Xw, k1 = m1, Pr = Qe, x1 = ur.Graph, R1 = T1;
function T1(e, r) {
  var t = r && r.debugTiming ? Pr.time : Pr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return z1(e);
    });
    t("  runLayout", function() {
      P1(n, t);
    }), t("  updateInputGraph", function() {
      A1(e, n);
    });
  });
}
function P1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    B1(e);
  }), r("    removeSelfEdges", function() {
    J1(e);
  }), r("    acyclic", function() {
    mp.run(e);
  }), r("    nestingGraph.run", function() {
    _p.run(e);
  }), r("    rank", function() {
    w1(Pr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    U1(e);
  }), r("    removeEmptyRanks", function() {
    q1(e);
  }), r("    nestingGraph.cleanup", function() {
    _p.cleanup(e);
  }), r("    normalizeRanks", function() {
    I1(e);
  }), r("    assignRankMinMax", function() {
    G1(e);
  }), r("    removeEdgeLabelProxies", function() {
    K1(e);
  }), r("    normalize.run", function() {
    bp.run(e);
  }), r("    parentDummyChains", function() {
    C1(e);
  }), r("    addBorderSegments", function() {
    S1(e);
  }), r("    order", function() {
    E1(e);
  }), r("    insertSelfEdges", function() {
    X1(e);
  }), r("    adjustCoordinateSystem", function() {
    wp.adjust(e);
  }), r("    position", function() {
    k1(e);
  }), r("    positionSelfEdges", function() {
    Z1(e);
  }), r("    removeBorderNodes", function() {
    Y1(e);
  }), r("    normalize.undo", function() {
    bp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    W1(e);
  }), r("    undoCoordinateSystem", function() {
    wp.undo(e);
  }), r("    translateGraph", function() {
    V1(e);
  }), r("    assignNodeIntersects", function() {
    H1(e);
  }), r("    reversePoints", function() {
    Q1(e);
  }), r("    acyclic.undo", function() {
    mp.undo(e);
  });
}
function A1(e, r) {
  de.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), de.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, de.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var O1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], N1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, D1 = ["acyclicer", "ranker", "rankdir", "align"], M1 = ["width", "height"], $1 = { width: 0, height: 0 }, F1 = ["minlen", "weight", "width", "height", "labeloffset"], L1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, j1 = ["labelpos"];
function z1(e) {
  var r = new x1({ multigraph: !0, compound: !0 }), t = nu(e.graph());
  return r.setGraph(de.merge(
    {},
    N1,
    tu(t, O1),
    de.pick(t, D1)
  )), de.forEach(e.nodes(), function(n) {
    var a = nu(e.node(n));
    r.setNode(n, de.defaults(tu(a, M1), $1)), r.setParent(n, e.parent(n));
  }), de.forEach(e.edges(), function(n) {
    var a = nu(e.edge(n));
    r.setEdge(n, de.merge(
      {},
      L1,
      tu(a, F1),
      de.pick(a, j1)
    ));
  }), r;
}
function B1(e) {
  var r = e.graph();
  r.ranksep /= 2, de.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function U1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Pr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function G1(e) {
  var r = 0;
  de.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = de.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function K1(e) {
  de.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function V1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function u(c) {
    var l = c.x, f = c.y, p = c.width, v = c.height;
    r = Math.min(r, l - p / 2), t = Math.max(t, l + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  de.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), de.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    de.has(l, "x") && u(l);
  }), r -= i, n -= o, de.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), de.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    de.forEach(l.points, function(f) {
      f.x -= r, f.y -= n;
    }), de.has(l, "x") && (l.x -= r), de.has(l, "y") && (l.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function H1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Pr.intersectRect(n, s)), t.points.push(Pr.intersectRect(a, i));
  });
}
function W1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (de.has(t, "x"))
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
function Q1(e) {
  de.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function Y1(e) {
  de.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(de.last(t.borderLeft)), i = e.node(de.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), de.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function J1(e) {
  de.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function X1(e) {
  var r = Pr.buildLayerMatrix(e);
  de.forEach(r, function(t) {
    var n = 0;
    de.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, de.forEach(i.selfEdges, function(o) {
        Pr.addDummyNode(e, "selfedge", {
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
function Z1(e) {
  de.forEach(e.nodes(), function(r) {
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
function tu(e, r) {
  return de.mapValues(de.pick(e, r), Number);
}
function nu(e) {
  var r = {};
  return de.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Et = Te, eI = Qe, rI = ur.Graph, tI = {
  debugOrdering: nI
};
function nI(e) {
  var r = eI.buildLayerMatrix(e), t = new rI({ compound: !0, multigraph: !0 }).setGraph({});
  return Et.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Et.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Et.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), Et.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var aI = "0.8.5", iI = {
  graphlib: ur,
  layout: R1,
  debug: tI,
  util: {
    time: Qe.time,
    notime: Qe.notime
  },
  version: aI
};
const Ip = /* @__PURE__ */ ly(iI), ct = 148, dt = 46, Mu = 80, $u = 44;
function sI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Ip.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ct, height: dt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Ip.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ct / 2), y: Math.round(a.y - dt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const av = (e, r) => Math.abs(e.x - r.x) < ct + Mu && Math.abs(e.y - r.y) < dt + $u;
function Cp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => av({ x: s, y: i }, u)) && o++ < 200; )
      s += ct + Mu, s > 2400 && (s = 80, i += dt + $u);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function au(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => av(n, s)) && a++ < 200; )
    n = { x: n.x + ct + Mu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + dt + $u });
  return n;
}
const { Header: oI, Content: uI } = Iv;
function lI({ ctx: e }) {
  var ke, Ke;
  const [r, t] = Cv.useMessage(), [n, a] = I([]), [s, i] = I([]), [o, u] = I([]), [c, l] = I([]), [f, p] = I(""), [v, y] = I(!1), [g, m] = I(1), [T, x] = I(!0), [F, z] = I([]), [C, b] = I(() => xt()), [S, N] = I([]), W = S[0] ?? null, [V, B] = I(null), [Z, ee] = I([]), [he, D] = I(!1), [J, le] = I(!0), [A, Y] = I(!1), [q, k] = I(!1), [M, fe] = I(0), te = Le([]), lr = Le([]), ar = Le(null), Or = Le([]), cr = Le(null), [Ee, Cr] = I(null), [Xr, pr] = I({}), [qr, ze] = I(!1), [be, Ye] = I(!1), pe = Le(1), $e = Le(e);
  $e.current = e;
  const Be = Le(C.trigger);
  Re(() => {
    Be.current = C.trigger;
  }, [C.trigger]), Re(() => {
    let w = !0;
    const R = $e.current.hubQuery;
    return Promise.allSettled([
      R("industrial/nodes"),
      R("industrial/workflows"),
      R("industrial/resources")
    ]).then(async ([H, ie, re]) => {
      var Ne;
      if (!w) return;
      const ne = [];
      if (H.status === "fulfilled" ? a($p(H.value)) : ne.push(`节点描述: ${String(H.reason)}`), ie.status === "fulfilled") {
        const ye = jp(ie.value);
        i(ye);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), Ce = ve && ye.some((rr) => rr.workflowId === ve) ? ve : (Ne = ye[0]) == null ? void 0 : Ne.workflowId;
        Ce && Xe(Ce);
      } else ne.push(`工作流: ${String(ie.reason)}`);
      if (re.status === "fulfilled") {
        const ye = Fp(re.value);
        l(ye);
        const ve = ye.map((Ce) => Ce.id);
        u(ve), p((Ce) => Ce || ve[0] || "");
      } else ne.push(`资源: ${String(re.reason)}`);
      z(ne);
      try {
        const ye = await $e.current.hubQuery("industrial/file-samples");
        w && pr((ye == null ? void 0 : ye.data) ?? ye ?? {});
      } catch {
      }
    }).finally(() => {
      w && x(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const qe = kr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), Je = C.nodes.find((w) => w.id === W) ?? null, ce = L((w) => {
    const R = w.filter(Boolean);
    N(R), B(null), R.length && Y(!0);
  }, []), Se = L(async (w, R, H) => {
    D(!0);
    try {
      return await We().api.hubCommand(w, R), r.success(H), !0;
    } catch (ie) {
      return r.error(`${w} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      D(!1);
    }
  }, [r]), Xe = L(async (w) => {
    try {
      const R = await e.hubQuery("industrial/workflow-definitions"), ie = (je(R) ?? []).find((ye) => {
        const ve = ye;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === w;
      }), re = ie === void 0 ? { ...xt(w), name: w } : vl(ie), ne = Cp(re);
      b(ne), te.current = [], lr.current = [], fe((ye) => ye + 1), m(Number(ne.layout.lookbackDays ?? 1) || 1);
      const Ne = re.nodes.map((ye) => /^n(\d+)$/.exec(ye.id)).filter(Boolean).reduce((ye, ve) => Math.max(ye, Number(ve[1])), 0);
      pe.current = Ne + 1, N([]), B(null), Cr(null), Y(!1), ee([]), k(!1);
    } catch (R) {
      r.error(`加载工作流失败: ${R instanceof Error ? R.message : String(R)}`);
    }
  }, [e, r]);
  Re(() => {
    C.workflowId && ee(hl(C, qe, new Set(c.map((w) => w.id))));
  }, [qe, C, c]);
  const ir = L(async () => {
    try {
      const w = ny(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      Cr(w);
    } catch {
    }
  }, [e]), Nr = L(async () => {
    var H;
    const w = new Set(C.resourceReferences ?? []);
    for (const ie of C.nodes)
      for (const re of ["resourceId", "targetResourceId"]) {
        const ne = (H = ie.config) == null ? void 0 : H[re];
        typeof ne == "string" && ne.trim() && w.add(ne.trim());
      }
    const R = {
      ...C,
      trigger: Be.current,
      resourceReferences: [...w],
      layout: { ...C.layout, lookbackDays: g }
    };
    await Se("industrial/save-workflow", R, "已保存") && (b(R), k(!1));
  }, [Se, C, g]), Dr = L(async () => {
    if (q) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Se("industrial/publish-workflow", { workflowId: C.workflowId }, "已发布") && await ir();
  }, [Se, C.workflowId, q, r, ir]), X = L(async () => {
    if (q) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Se(
      "industrial/run-workflow",
      { workflowId: C.workflowId, resourceId: f },
      "采集已启动"
    ) && await ir();
  }, [Se, C.workflowId, q, r, ir, f]), ae = L((w) => {
    w !== C && (te.current.length >= 50 && te.current.shift(), te.current.push(C), lr.current = [], fe((R) => R + 1), b(w), k(!0));
  }, [C]), Fe = L(() => {
    const w = te.current.pop();
    w && (lr.current.push(C), b(w), k(!0), fe((R) => R + 1));
  }, [C]), dr = L(() => {
    const w = lr.current.pop();
    w && (te.current.push(C), b(w), k(!0), fe((R) => R + 1));
  }, [C]), gr = L(() => {
    if (V) {
      const w = C.edges.findIndex((R) => Ap(R) === V);
      w >= 0 && ae(un(C, w)), B(null);
      return;
    }
    S.length && (ae(S.reduce((w, R) => on(w, R), C)), ce([]));
  }, [ae, C, ce, V, S]), Ue = L((w) => {
    const R = w === "duplicate" ? C.nodes.filter((re) => S.includes(re.id)) : Or.current;
    if (!R.length) return;
    let H = C;
    const ie = [];
    for (const re of R) {
      const ne = sr(qe, re.type);
      if (!ne) continue;
      const Ne = `n${pe.current++}`, ye = au(H, re.x + 40, re.y + 40);
      H = { ...H, nodes: [
        ...H.nodes,
        { ...sn(ne, Ne, ye.x, ye.y), config: { ...re.config } }
      ] }, ie.push(Ne);
    }
    ie.length && (ae(H), ce(ie));
  }, [qe, ae, C, ce, S]);
  Re(() => {
    const w = (R) => {
      const H = R.target;
      if (H && /INPUT|TEXTAREA|SELECT/.test(H.tagName)) return;
      const ie = R.key.toLowerCase(), re = R.ctrlKey || R.metaKey;
      if (re && ie === "z") {
        R.preventDefault(), R.shiftKey ? dr() : Fe();
        return;
      }
      if (re && ie === "y") {
        R.preventDefault(), dr();
        return;
      }
      if (R.key === "Escape") {
        ce([]), B(null);
        return;
      }
      if (R.key === "Delete" || R.key === "Backspace") {
        R.preventDefault(), gr();
        return;
      }
      if (re && ie === "a") {
        R.preventDefault(), ce(C.nodes.map((ne) => ne.id));
        return;
      }
      if (re && ie === "c") {
        Or.current = C.nodes.filter((ne) => S.includes(ne.id));
        return;
      }
      if (re && ie === "d") {
        R.preventDefault(), Ue("duplicate");
        return;
      }
      if (re && ie === "v") {
        R.preventDefault(), Ue("paste");
        return;
      }
      if (S.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(R.key)) {
        R.preventDefault();
        const ne = re ? 10 : 1, Ne = R.key === "ArrowLeft" ? -ne : R.key === "ArrowRight" ? ne : 0, ye = R.key === "ArrowUp" ? -ne : R.key === "ArrowDown" ? ne : 0, ve = Object.fromEntries(C.nodes.filter((Ce) => S.includes(Ce.id)).map((Ce) => [Ce.id, { x: Ce.x + Ne, y: Ce.y + ye }]));
        ae(ln(C, ve));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Ue, ae, C, gr, dr, ce, S, Fe]);
  const Ge = L(() => {
    var R, H;
    const w = Ee == null ? void 0 : Ee.nodes.find((ie) => !!ie.error || /fail|error|interrupted/i.test(ie.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!C.nodes.some((ie) => ie.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (H = (R = ar.current) == null ? void 0 : R.focusElement) == null || H.call(R, w.nodeId), ce([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [C.nodes, Ee, r, ce]), yt = L(() => {
    ae(sI(C)), requestAnimationFrame(() => {
      var w, R;
      return (R = (w = ar.current) == null ? void 0 : w.fitView) == null ? void 0 : R.call(w, { when: "always" });
    });
  }, [ae, C]), Sr = L((w, R, H) => {
    const ie = sr(qe, w);
    if (!ie) return;
    const re = `n${pe.current++}`, ne = au(C, R, H);
    ae({ ...C, nodes: [...C.nodes, sn(ie, re, ne.x, ne.y)] }), ce([re]), ee([]);
  }, [qe, ae, C, ce]), en = L((w) => {
    const R = pe.current - 1;
    Sr(w, 80 + R % 3 * 190, 80 + Math.floor(R / 3) * 130);
  }, [Sr]), Mr = L((w, R) => {
    const H = C.nodes.find((rr) => rr.id === w), ie = C.nodes.find((rr) => rr.id === R);
    if (!H || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const re = sr(qe, H.type), ne = sr(qe, ie.type);
    if (!re || !ne) return null;
    let Ne = H, ye = ie, ve = It(re, ne);
    if (!ve) {
      const rr = It(ne, re);
      if (!rr)
        return r.warning(`端口类型不兼容：${re.name} → ${ne.name}`), null;
      Ne = ie, ye = H, ve = rr;
    }
    const Ce = Av(C, {
      source: Ne.id,
      sourcePort: ve.sourcePort,
      target: ye.id,
      targetPort: ve.targetPort
    }, qe);
    return Ce.issue ? (r.warning(`${Ce.issue.code}: ${Ce.issue.message}`), ee((rr) => [...rr, Ce.issue]), null) : Ce.definition === C ? (r.info("这条连线已经存在"), null) : (ae(Ce.definition), ve);
  }, [qe, ae, C, r]), rn = L(() => {
    const w = hl(C, qe, new Set(o));
    ee(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), Y(!0));
  }, [C, qe, o, r]), Zr = L((w) => {
    ae(on(C, w)), S.includes(w) && ce(S.filter((R) => R !== w));
  }, [ae, C, ce, S]), tn = L((w) => {
    const R = C.nodes.find((ne) => ne.id === w);
    if (!R) return;
    const H = sr(qe, R.type);
    if (!H) return;
    const ie = `n${pe.current++}`, re = au(C, R.x + 40, R.y + 40);
    ae({ ...C, nodes: [
      ...C.nodes,
      { ...sn(H, ie, re.x, re.y), config: { ...R.config } }
    ] }), ce([ie]);
  }, [qe, ae, C, ce]), mt = L((w) => {
    const R = C.edges.findIndex((H) => `e:${H.source}:${H.sourcePort}>${H.target}:${H.targetPort}` === w);
    R >= 0 && ae(un(C, R));
  }, [ae, C]), ue = L((w, R) => {
    const H = C.nodes.find((ve) => ve.id === R.source), ie = C.nodes.find((ve) => ve.id === R.target), re = H && sr(qe, H.type), ne = ie && sr(qe, ie.type);
    if (!re || !ne) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ne = R;
    const ye = It(re, ne);
    if (ye)
      Ne = { ...R, sourcePort: ye.sourcePort, targetPort: ye.targetPort };
    else {
      const ve = It(ne, re);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ne = {
        source: R.target,
        sourcePort: ve.sourcePort,
        target: R.source,
        targetPort: ve.targetPort
      };
    }
    if (C.edges.some((ve, Ce) => Ce !== w && Dp(ve, Ne))) {
      r.info("这条连线已经存在");
      return;
    }
    ae({
      ...C,
      edges: C.edges.map((ve, Ce) => Ce === w ? Ne : ve)
    });
  }, [qe, ae, C, r]), He = L(() => {
    if (S.length < 2) return;
    const w = C.nodes.find((R) => R.id === W);
    w && ae(ln(
      C,
      Object.fromEntries(S.map((R) => [R, { x: w.x, y: w.y }]))
    ));
  }, [ae, C, W, S]), we = L(() => {
    const w = {
      ...C,
      trigger: Be.current,
      resourceReferences: C.resourceReferences ?? [],
      layout: { ...C.layout, lookbackDays: g }
    }, R = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), H = document.createElement("a");
    H.href = R, H.download = `${C.workflowId || "workflow"}.json`, H.click(), URL.revokeObjectURL(R), r.success("设计图 JSON 已导出");
  }, [g, C, r]), Ur = L(async (w) => {
    if (w)
      try {
        const R = Cp(vl(JSON.parse(await w.text())));
        Be.current = R.trigger, b(R), te.current = [], lr.current = [], fe((H) => H + 1), m(Number(R.layout.lookbackDays ?? 1) || 1), ce([]), B(null), ee([]), k(!0), r.success("设计图已导入，请检查后保存");
      } catch (R) {
        r.error(`图导入失败: ${R instanceof Error ? R.message : String(R)}`);
      }
  }, [r, ce]);
  return T ? /* @__PURE__ */ d(Rp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ E("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ E(oI, { className: "industrial-header", children: [
      /* @__PURE__ */ E("div", { className: "industrial-title", children: [
        /* @__PURE__ */ d(
          O,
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
        /* @__PURE__ */ d(j.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ d(j.Text, { type: "secondary", children: C.name || C.workflowId }),
        q && /* @__PURE__ */ d(er, { color: "orange", children: "未保存" }),
        Ee && /* @__PURE__ */ d(er, { color: Ee.error ? "error" : "success", children: Ee.status })
      ] }),
      /* @__PURE__ */ E("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": J,
            onClick: () => le((w) => !w),
            children: J ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => Y((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "open-trigger", onClick: () => ze(!0), children: "触发器" }),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ye(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: te.current.length === 0,
            onClick: Fe,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: lr.current.length === 0,
            onClick: dr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: S.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: He,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ee != null && Ee.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Ge,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-auto-layout", onClick: yt, children: "自动布局" }),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-export", onClick: we, children: "导出图" }),
        /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = cr.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ d(
          "input",
          {
            ref: cr,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var R;
              Ur((R = w.target.files) == null ? void 0 : R[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ d(
          wv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ d(
                    O,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, R;
                        (R = (w = ar.current) == null ? void 0 : w.fitView) == null || R.call(w, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ d(
                    O,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, R;
                        (R = (w = ar.current) == null ? void 0 : w.fitCenter) == null || R.call(w), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ d(O, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ d("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ E(U, { size: 4, children: [
          /* @__PURE__ */ d(O, { size: "small", loading: he, onClick: () => void Nr(), children: "保存" }),
          /* @__PURE__ */ d(O, { size: "small", onClick: rn, children: "校验" }),
          /* @__PURE__ */ d(O, { size: "small", loading: he, onClick: () => void Dr(), children: "发布" }),
          /* @__PURE__ */ d(O, { size: "small", type: "primary", loading: he, onClick: () => void X(), children: "运行" })
        ] }),
        /* @__PURE__ */ d(
          me,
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
        /* @__PURE__ */ d(
          Gr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              m(Number(w) || 1), k(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(uI, { className: `industrial-body${J ? "" : " industrial-body--collapsed"}`, children: [
      J ? /* @__PURE__ */ E("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ d(
          me,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: C.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void Xe(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ d(Tv, { descriptors: n, loading: !1, onAdd: en })
      ] }) : /* @__PURE__ */ d("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ d(O, { type: "text", size: "small", onClick: () => le(!0), children: "节点库" }) }),
      /* @__PURE__ */ E("section", { className: "industrial-center", children: [
        F.length > 0 && /* @__PURE__ */ d(
          De,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: F.join("；")
          }
        ),
        /* @__PURE__ */ d(
          Rv,
          {
            definition: C,
            catalog: qe,
            selectedId: W,
            selectedIds: S,
            execution: Ee,
            onSelect: (w) => ce(w ? [w] : []),
            onDropNode: Sr,
            onCreateEdge: Mr,
            onPositions: (w) => ae(ln(C, w)),
            onSelectIds: (w) => ce(w),
            onGraphReady: (w) => {
              ar.current = w;
            },
            onSelectEdge: (w) => B(w),
            onDeleteNodeById: Zr,
            onDuplicateNode: tn,
            onDeleteEdgeById: mt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ E(
      _v,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: A,
        mask: !1,
        getContainer: !1,
        onClose: () => Y(!1),
        children: [
          Ee && /* @__PURE__ */ d(
            De,
            {
              style: { marginBottom: 12 },
              type: Ee.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ee.status}`,
              description: /* @__PURE__ */ E(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ee.error && /* @__PURE__ */ d("span", { children: Ee.error }),
                Ee.executed.length > 0 && /* @__PURE__ */ E("span", { children: [
                  "已执行节点: ",
                  Ee.executed.join(", ")
                ] }),
                Ee.nodes.length > 0 && /* @__PURE__ */ d(
                  Me,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Ee.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (w, R) => R.error ?? (R.samples.length > 0 ? R.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ d(
            Bv,
            {
              node: Je,
              descriptor: Je ? sr(qe, Je.type) ?? null : null,
              nodes: C.nodes,
              edges: C.edges,
              catalog: qe,
              resources: c,
              issues: Z,
              onApplyConfig: (w) => {
                W && ae(Nv(C, W, w));
              },
              onDeleteNode: () => {
                W && ae(on(C, W)), ce([]);
              },
              onDeleteEdge: (w) => ae(un(C, w)),
              onCreateEdge: (w, R) => void Mr(w, R),
              onUpdateEdge: ue,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: V,
              sampleLines: Je ? Xr[String(((ke = Je.config) == null ? void 0 : ke.resourceId) ?? ((Ke = Je.config) == null ? void 0 : Ke.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => ce([w])
            }
          )
        ]
      }
    ),
    qr && /* @__PURE__ */ d(
      sy,
      {
        open: qr,
        onClose: () => ze(!1),
        trigger: C.trigger,
        resourceIds: o,
        workflowId: C.workflowId,
        ctx: e,
        onSave: (w) => {
          Be.current = w, ae({ ...C, trigger: w });
        }
      }
    ),
    be && /* @__PURE__ */ d(
      uy,
      {
        open: be,
        onClose: () => Ye(!1),
        ctx: e,
        workflowId: C.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function cI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(!1), [i, o] = I(""), [u, c] = I(null), [l, f] = I(!1), p = L(async () => {
    try {
      n(jp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    p();
  }, [p]);
  const v = L(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      c("请输入工作流名称");
      return;
    }
    f(!0), c(null);
    try {
      const x = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...xt(x),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(x)}`);
    } catch (T) {
      c(T instanceof Error ? T.message : String(T));
    } finally {
      f(!1);
    }
  }, [r, p, i]), y = L((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ d(j.Text, { type: "danger", children: u }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ d(O, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, m) => /* @__PURE__ */ d(
              O,
              {
                size: "small",
                "data-testid": "workflow-open-designer",
                onClick: () => y(m.workflowId),
                children: "设计"
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(j.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ d(j.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const et = {
  id: "",
  name: "",
  type: "filesystem.local",
  provider: "local",
  root: "",
  host: "",
  database: "",
  port: "",
  table: "",
  credentialId: "",
  enabled: !0,
  config: {}
}, dI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], kt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, qp = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function fI(e) {
  const r = { ...e.config }, t = (n, a) => {
    r[n] = a.trim();
  };
  switch (e.type) {
    case "filesystem.local":
    case "filesystem.unc":
      t("root", e.root);
      break;
    case "sqlserver":
      t("server", e.host), t("host", e.host), t("database", e.database), t("table", e.table);
      break;
    case "postgresql":
    case "mysql":
      t("host", e.host), t("database", e.database), t("port", e.port);
      break;
    case "ftp":
      t("host", e.host), t("port", e.port || (e.config.encryption === "implicit" ? "990" : "21")), t("root", e.root), t("encryption", String(e.config.encryption ?? "explicit")), t("allowInvalidCertificate", e.config.allowInvalidCertificate === "true" ? "true" : "false");
      break;
    case "sqlite":
      t("database", e.database);
      break;
  }
  return r;
}
function hI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I(et), [l, f] = I(!1), [p, v] = I(null), [y, g] = I(!1), m = L(async () => {
    try {
      const [b, S, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Jv(b)), s(zp(S)), o(Xv(N));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    m();
  }, [m]);
  const T = L((b) => {
    const S = (...N) => {
      for (const W of N) {
        const V = b.config[W];
        if (V != null && String(V).trim()) return String(V);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: kt[b.type] ?? b.provider,
      root: S("root", "path"),
      host: S("server", "host", "dataSource", "data_source"),
      database: S("database", "initialCatalog", "initial_catalog", "path"),
      port: S("port"),
      table: S("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), f(!0);
  }, []), x = L(async () => {
    const b = u.id.trim();
    if (!b) {
      v("请输入资源 ID");
      return;
    }
    g(!0), v(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: b,
        name: u.name || b,
        type: u.type,
        provider: kt[u.type] ?? "manual",
        config: fI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((S) => S.filter((N) => N.resourceId !== b)), f(!1), c(et), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, u, m]), F = L(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await m();
  }, [r, m]), z = L(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, m]), C = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ E(U, { children: [
        /* @__PURE__ */ d(O, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ d(O, { type: "primary", onClick: () => {
          const b = qp[et.type] ?? {};
          c({ ...et, ...b, provider: kt[et.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ d(
      Me,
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
            render: (b, S) => {
              const N = C.get(S.id);
              return N ? /* @__PURE__ */ d(j.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ E(U, { size: 4, children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void F(S.id), children: "测试连接" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => T(S), children: "编辑" }),
              /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void z(S.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => f(!1),
        onOk: () => void x(),
        children: /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (b) => c({ ...u, id: b.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (b) => c({ ...u, name: b.target.value })
            }
          ),
          /* @__PURE__ */ d(j.Text, { children: "资源类型" }),
          /* @__PURE__ */ d(U, { wrap: !0, children: dI.map((b) => /* @__PURE__ */ d(
            O,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = qp[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: kt[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...S
                });
              },
              children: b.label
            },
            b.value
          )) }),
          (u.type === "filesystem.local" || u.type === "filesystem.unc") && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (b) => c({ ...u, root: b.target.value })
            }
          ),
          u.type === "ftp" && /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ E(U, { children: [
              /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: u.port,
                  onChange: (b) => c({ ...u, port: b.target.value })
                }
              ),
              /* @__PURE__ */ d(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "远端目录，例如 /incoming",
                  value: u.root,
                  onChange: (b) => c({ ...u, root: b.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ d(
              me,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: u.config.encryption ?? "explicit",
                onChange: (b) => {
                  const S = b === "implicit" && (!u.port || u.port === "21") ? "990" : b !== "implicit" && u.port === "990" ? "21" : u.port;
                  c({
                    ...u,
                    port: S,
                    config: { ...u.config, encryption: b }
                  });
                },
                options: [
                  { value: "explicit", label: "显式 FTPS（推荐）" },
                  { value: "implicit", label: "隐式 FTPS" },
                  { value: "none", label: "明文 FTP（不安全）" }
                ]
              }
            ),
            /* @__PURE__ */ d(
              Vr,
              {
                "aria-label": "允许无效证书",
                checked: u.config.allowInvalidCertificate === "true",
                onChange: (b) => c({
                  ...u,
                  config: { ...u.config, allowInvalidCertificate: b ? "true" : "false" }
                })
              }
            ),
            /* @__PURE__ */ d(j.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ E(U, { children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (b) => c({ ...u, database: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (b) => c({ ...u, port: b.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (b) => c({ ...u, database: b.target.value })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "凭证",
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ E(U, { children: [
            /* @__PURE__ */ d(
              Vr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ d(j.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const iu = ["username-password", "domain-account", "api-token"];
function pI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(iu), [i, o] = I(!1), [u, c] = I(""), [l, f] = I(""), [p, v] = I(iu[0]), [y, g] = I(""), [m, T] = I(""), [x, F] = I(""), [z, C] = I(""), [b, S] = I(""), [N, W] = I(!1), [V, B] = I(null), [Z, ee] = I(!1), he = L(async () => {
    try {
      n(zp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const k = await r.hubQuery("industrial/credential-types"), M = Array.isArray(k) ? k : Array.isArray(k == null ? void 0 : k.data) ? k.data : [];
      M.length && s(M.map((fe) => fe.kind));
    } catch (k) {
      B(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    he();
  }, [he]);
  const D = L(() => {
    c(""), f(""), v(iu[0]), g(""), T(""), F(""), C(""), S(""), W(!1), B(null);
  }, []), J = L(() => {
    D(), o(!0);
  }, [D]), le = L((k) => {
    D(), c(k.id), f(k.name), a.includes(k.kind) && v(k.kind), W(!0), o(!0);
  }, [a, D]), A = L(() => b.trim() ? b.trim() : p === "api-token" ? z.trim() ? JSON.stringify({ token: z.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: x.trim() } : { username: y.trim(), password: m.trim() }), [x, p, m, b, z, y]), Y = L(async () => {
    if (!u.trim()) {
      B("请输入凭证 ID");
      return;
    }
    const k = A();
    if (!k) {
      B("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ee(!0), B(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: k }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: k }), o(!1), await he();
    } catch (M) {
      B(M instanceof Error ? M.message : String(M));
    } finally {
      ee(!1);
    }
  }, [A, r, u, p, he, l, N, b]), q = L(async (k) => {
    B(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: k.id }), await he();
    } catch (M) {
      B(M instanceof Error ? M.message : String(M));
    }
  }, [r, he]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: J, children: "新建凭证" })
    ] }),
    V && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: V }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (k, M) => /* @__PURE__ */ E(U, { children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => le(M), children: "轮换" }),
              /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void q(M), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: i,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: Z,
        onCancel: () => o(!1),
        onOk: () => void Y(),
        children: /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: N,
              onChange: (k) => c(k.target.value)
            }
          ),
          !N && /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (k) => f(k.target.value)
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (k) => v(k),
              options: a.map((k) => ({ value: k, label: k }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ d(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: z,
              onChange: (k) => C(k.target.value)
            }
          ) : /* @__PURE__ */ E(Rr, { children: [
            /* @__PURE__ */ d(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (k) => g(k.target.value)
              }
            ),
            /* @__PURE__ */ d(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (k) => T(k.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ d(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: x,
                onChange: (k) => F(k.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ d(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (k) => S(k.target.value)
            }
          ),
          V && /* @__PURE__ */ d(j.Text, { type: "danger", children: V })
        ] })
      }
    )
  ] });
}
const gI = 20;
function Fu({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ E(U, { size: 8, children: [
    /* @__PURE__ */ d(O, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ d(
      O,
      {
        size: "small",
        disabled: !r || e >= gI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Lu = (e, r) => `${e}/page/${r}`, Sp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function vI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = I(0), [l, f] = I(null), [p, v] = I(null), [y, g] = I(!1), m = L(async () => {
    try {
      const x = Lu((e == null ? void 0 : e.query) ?? "industrial/execution-center", u), F = ty(await r.hubQuery(x));
      n(F.runs), s(F.deliveries);
    } catch (x) {
      f(x instanceof Error ? x.message : String(x));
    }
  }, [e == null ? void 0 : e.query, r, u]);
  Re(() => {
    m();
  }, [m]);
  const T = L(async (x) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: x.id,
        targetId: x.targetId
      }), v(`已提交目标 ${x.targetId} 的重试`), await m();
    } catch (F) {
      f(F instanceof Error ? F.message : String(F));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ d(
      Fu,
      {
        page: u,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    l && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ d(De, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ E(U, { children: [
      /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: i ? t.filter((x) => x.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (x) => /* @__PURE__ */ d(er, { color: Sp(x), children: x }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (x) => x ?? "—" },
          { title: "错误", dataIndex: "error", render: (x) => x ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (x) => /* @__PURE__ */ d(er, { color: Sp(x), children: x }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (x, F) => F.diagnosis ? /* @__PURE__ */ E(U, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ d(j.Text, { children: F.diagnosis.message }),
              /* @__PURE__ */ d(j.Text, { type: "secondary", children: F.diagnosis.action })
            ] }) : F.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (x, F) => /* @__PURE__ */ E(U, { size: 4, children: [
              /* @__PURE__ */ d(
                O,
                {
                  size: "small",
                  disabled: !F.runId || !F.collectionFileId,
                  onClick: () => {
                    const z = new URLSearchParams({
                      runId: F.runId,
                      fileId: F.collectionFileId
                    });
                    window.location.href = `/industrial/files?${z.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ d(
                O,
                {
                  size: "small",
                  disabled: y || F.status !== "Failed" && F.status !== "Interrupted",
                  onClick: () => void T(F),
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
function yI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(0), [i, o] = I(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [u, c] = I(null), l = L(async () => {
    try {
      n(ry(await r.hubQuery(
        Lu((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Re(() => {
    l();
  }, [l]);
  const f = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ d(
    Me,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ d(er, { children: g }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (g, m) => m.diagnosis ? /* @__PURE__ */ E(U, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ d(j.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ d(j.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ d(j.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ d(Fu, { page: a, hasNext: t.length > 0, onPage: s }),
    u && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ E(U, { children: [
      /* @__PURE__ */ d(j.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        expandable: { expandedRowRender: v },
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件", dataIndex: "path" },
          { title: "源日期", dataIndex: "sourceDate" },
          { title: "状态", dataIndex: "status" },
          { title: "大小", dataIndex: "length", render: (y) => `${y} B` },
          {
            title: "目标数",
            key: "targets",
            render: (y, g) => g.deliveries.length
          }
        ]
      }
    )
  ] });
}
const su = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, mI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function bI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I(null), [l, f] = I(""), [p, v] = I(""), [y, g] = I(), [m, T] = I(""), [x, F] = I(!0), [z, C] = I(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, S] = I(null), N = L(async () => {
    try {
      n(su(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(su(await r.hubQuery("industrial/resources"))), o(su(await r.hubQuery("industrial/credentials")));
    } catch (D) {
      S(D instanceof Error ? D.message : String(D));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    N();
  }, [N]);
  const W = L(() => {
    c({ id: mI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), T(""), F(!0), S(null);
  }, []), V = L((D) => {
    c(D), f(D.name), v(D.endpoint), g(D.credentialId ?? void 0), T(D.group ?? ""), F(D.enabled), S(null);
  }, []), B = L(async () => {
    if (u) {
      if (!l.trim()) {
        S("请输入设备名称");
        return;
      }
      S(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: p.trim(),
          credentialId: y ?? null,
          enabled: x,
          group: m.trim() || null
        }), c(null), await N();
      } catch (D) {
        S(D instanceof Error ? D.message : String(D));
      }
    }
  }, [r, y, u, p, x, m, N, l]), Z = L(async (D) => {
    S(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: D.id }), await N();
    } catch (J) {
      S(J instanceof Error ? J.message : String(J));
    }
  }, [r, N]), ee = L(async (D, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: D.id,
        name: D.name,
        endpoint: D.endpoint,
        credentialId: D.credentialId,
        enabled: J
      }), await N();
    } catch (le) {
      S(le instanceof Error ? le.message : String(le));
    }
  }, [r, N]), he = L(async (D, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: D.id,
        machineId: J || null
      }), await N();
    } catch (le) {
      S(le instanceof Error ? le.message : String(le));
    }
  }, [r, N]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: W, children: "新增设备" })
    ] }),
    /* @__PURE__ */ d(j.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: b }),
    z && /* @__PURE__ */ E(U, { children: [
      /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        z
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => C(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: z ? t.filter((D) => D.id === z) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (D) => D || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (D) => {
              var J;
              return ((J = i.find((le) => le.id === D)) == null ? void 0 : J.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (D, J) => /* @__PURE__ */ d(
              Vr,
              {
                "aria-label": `设备 ${J.name} 启用`,
                checked: D,
                onChange: (le) => void ee(J, le)
              }
            )
          },
          { title: "操作", key: "actions", render: (D, J) => /* @__PURE__ */ E(U, { children: [
            /* @__PURE__ */ d(O, { size: "small", onClick: () => V(J), children: "编辑" }),
            /* @__PURE__ */ d(
              O,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(J.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ d(O, { size: "small", danger: !0, onClick: () => void Z(J), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ d(
      Me,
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
            render: (D, J) => /* @__PURE__ */ d(
              me,
              {
                "aria-label": `资源 ${J.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: J.machineId ?? void 0,
                allowClear: !0,
                onChange: (le) => void he(J, le ?? ""),
                options: t.map((le) => ({ value: le.id, label: le.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void B(),
        children: /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (D) => f(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: m,
              onChange: (D) => T(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (D) => v(D.target.value)
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: y,
              onChange: (D) => g(D),
              options: i.map((D) => ({
                value: D.id,
                label: `${D.name} (${D.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const _I = ["filesystem.local", "filesystem.unc"], wI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function II({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(""), [u, c] = I(""), [l, f] = I("csv"), [p, v] = I([]), [y, g] = I(null), [m, T] = I(!1);
  Re(() => {
    (async () => {
      try {
        n(Fp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s($p(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        g(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const x = t.filter((b) => _I.includes(b.type)), F = t.filter((b) => wI.some((S) => b.type === S.split(".")[1])), z = kr(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), C = L(async () => {
    var b;
    if (!i.trim()) {
      g("请输入任务名称");
      return;
    }
    if (!u) {
      g("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      g("请至少选择一个目标");
      return;
    }
    T(!0), g(null);
    try {
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, V = `industrial.${t.find((A) => A.id === u).type}`, B = `industrial.reader.${l}`, Z = (A, Y, q, k, M) => ({ id: A, type: Y, config: M, x: q, y: k }), ee = (A, Y) => {
        var M, fe;
        const q = z.get(D[A]), k = z.get(D[Y]);
        return {
          source: A,
          sourcePort: ((M = q.outputs[0]) == null ? void 0 : M.name) ?? "output",
          target: Y,
          targetPort: ((fe = k.inputs[0]) == null ? void 0 : fe.name) ?? "input"
        };
      }, he = [
        Z("src", V, 80, 120, { resourceId: u }),
        Z("read", B, 280, 120, {}),
        ...p.map((A, Y) => Z(
          `sink${Y + 1}`,
          `industrial.sink.${t.find((q) => q.id === A).type}`,
          500,
          80 + Y * 120,
          { targetResourceId: A }
        ))
      ], D = Object.fromEntries(he.map((A) => [A.id, A.type])), J = [ee("src", "read"), ...p.map((A, Y) => ee("read", `sink${Y + 1}`))], le = {
        ...xt(N),
        name: i.trim(),
        nodes: he,
        edges: J,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", le), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(N)}`);
    } catch (S) {
      g(S instanceof Error ? S.message : String(S));
    } finally {
      T(!1);
    }
  }, [r, l, z, i, t, u, p]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ d(j.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ d(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: i,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ E(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        me,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          showSearch: !0,
          optionFilterProp: "label",
          onChange: (b) => c(b),
          options: x.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ d(
        me,
        {
          "aria-label": "数据格式",
          style: { width: 160 },
          value: l,
          showSearch: !0,
          optionFilterProp: "label",
          onChange: (b) => f(b),
          options: ["csv", "excel", "json"].map((b) => ({ value: b, label: b.toUpperCase() }))
        }
      )
    ] }),
    /* @__PURE__ */ d(
      me,
      {
        "aria-label": "目标资源 ID 列表",
        mode: "multiple",
        allowClear: !0,
        style: { width: 420 },
        value: p,
        optionFilterProp: "label",
        onChange: (b) => v(b),
        options: F.map((b) => ({
          value: b.id,
          label: `${b.name} (${b.type})`
        }))
      }
    ),
    /* @__PURE__ */ d(O, { type: "primary", loading: m, onClick: () => void C(), children: "创建并发布" })
  ] });
}
function Ep({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((u, c) => c === i ? { ...u, ...o } : u));
  return /* @__PURE__ */ E("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ E(U, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (u) => s(o, { from: u.target.value })
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (u) => s(o, { pattern: u.target.value })
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (u) => s(o, { key: u.target.value })
        }
      ),
      /* @__PURE__ */ d(
        me,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (u) => s(o, { required: u === "true" })
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除${a} ${o + 1}`,
          onClick: () => r(e.filter((u, c) => c !== o)),
          children: "删"
        }
      )
    ] }, o)),
    /* @__PURE__ */ E(O, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ d(j.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const CI = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, qI = () => ({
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
  metadataRules: []
});
function SI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(null), [i, o] = I({}), [u, c] = I(""), [l, f] = I([]), [p, v] = I(""), [y, g] = I("0"), [m, T] = I(""), [x, F] = I({}), [z, C] = I([]), [b, S] = I(""), [N, W] = I(null), [V, B] = I(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [Z, ee] = I(null), he = L(async () => {
    try {
      n(CI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (A) {
      ee(A instanceof Error ? A.message : String(A));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    he();
  }, [he]);
  const D = L((A) => {
    const Y = A ? { ...A } : qI();
    s(Y), W(null), o({ ...Y.mapping ?? {} }), c((Y.requiredFields ?? []).join(",")), f((Y.metadataRules ?? []).map((k) => ({ ...k })));
    const q = Y.readerOptions;
    v(((q == null ? void 0 : q.extensions) ?? []).join(",")), g(String((q == null ? void 0 : q.skipLines) ?? 0)), T((q == null ? void 0 : q.commentPrefix) ?? ""), F({ ...(q == null ? void 0 : q.columnMap) ?? {} }), C(((q == null ? void 0 : q.contentMetadataRules) ?? []).map((k) => ({ ...k }))), ee(null);
  }, []), J = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        ee("请输入配置名称");
        return;
      }
      ee(null);
      try {
        const A = {};
        for (const [M, fe] of Object.entries(i))
          M.trim() && fe.trim() && (A[M.trim()] = fe.trim());
        const Y = l.map((M, fe) => ({
          from: (M.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: M.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: M.key.trim(),
          required: M.required
        })).filter((M) => M.from && M.pattern && M.key);
        Y.forEach((M, fe) => {
          try {
            new RegExp(M.pattern);
          } catch (te) {
            throw new Error(`元数据规则第 ${fe + 1} 行正则无效：${te instanceof Error ? te.message : String(te)}`);
          }
        });
        const q = {};
        for (const [M, fe] of Object.entries(x))
          M.trim() && fe.trim() && (q[M.trim()] = fe.trim());
        const k = z.map((M) => ({
          pattern: M.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: M.key.trim(),
          required: M.required
        })).filter((M) => M.pattern && M.key);
        k.forEach((M, fe) => {
          try {
            new RegExp(M.pattern);
          } catch (te) {
            throw new Error(`内容元数据规则第 ${fe + 1} 行正则无效：${te instanceof Error ? te.message : String(te)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: A,
          required: u.split(/[,;]/).map((M) => M.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: Y,
          reader: {
            extensions: p.split(/[,;]/).map((M) => M.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: q,
            contentMetadataRules: k
          }
        }), s(null), await he();
      } catch (A) {
        ee(A instanceof Error ? A.message : String(A));
      }
    }
  }, [
    x,
    m,
    z,
    r,
    a,
    p,
    he,
    i,
    l,
    u,
    y
  ]), le = L(async () => {
    if (a) {
      ee(null), W(null);
      try {
        const A = z.map((q) => ({
          pattern: q.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: q.key.trim(),
          required: q.required
        })).filter((q) => q.pattern && q.key);
        A.forEach((q) => {
          try {
            new RegExp(q.pattern);
          } catch (k) {
            throw new Error(`内容元数据规则正则无效：${k instanceof Error ? k.message : String(k)}`);
          }
        });
        const Y = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: Y,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: x,
          contentMetadataRules: A
        }), W(await r.hubQuery(`industrial/preview-result/${Y}`));
      } catch (A) {
        ee(A instanceof Error ? A.message : String(A));
      }
    }
  }, [x, m, z, r, a, b, y]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(U, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(j.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ d(O, { type: "primary", onClick: () => D(), children: "新建文件配置" })
    ] }),
    Z && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: Z }),
    V && /* @__PURE__ */ E(U, { children: [
      /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        V
      ] }),
      /* @__PURE__ */ d(O, { size: "small", onClick: () => B(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ d(
      Me,
      {
        rowKey: "id",
        dataSource: V ? t.filter((A) => A.id === V) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (A, Y) => /* @__PURE__ */ d(O, { size: "small", onClick: () => D(Y), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void J(),
        children: a && /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (A) => s({ ...a, name: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (A) => s({ ...a, fileNamePattern: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (A) => s({ ...a, format: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (A) => s({ ...a, delimiter: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (A) => s({ ...a, encoding: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            Vr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (A) => s({ ...a, hasHeader: A })
            }
          ),
          /* @__PURE__ */ d(j.Text, { children: "字段映射" }),
          /* @__PURE__ */ d(
            du,
            {
              value: i,
              onChange: o,
              testId: "profile-mapping",
              valueOptions: (N == null ? void 0 : N.columns) ?? []
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (A) => c(A.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (A) => s({ ...a, directoryPattern: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (A) => s({ ...a, datePattern: A.target.value })
            }
          ),
          /* @__PURE__ */ d(
            Vr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (A) => s({ ...a, flat: A })
            }
          ),
          /* @__PURE__ */ d(j.Text, { children: "元数据规则" }),
          /* @__PURE__ */ d(
            Ep,
            {
              label: "元数据规则",
              includeFrom: !0,
              value: l,
              onChange: f,
              testId: "profile-metadata-rules"
            }
          ),
          /* @__PURE__ */ d(j.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: p,
              onChange: (A) => v(A.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: y,
              onChange: (A) => g(A.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: m,
              onChange: (A) => T(A.target.value)
            }
          ),
          /* @__PURE__ */ d(j.Text, { children: "无表头列映射" }),
          /* @__PURE__ */ d(
            du,
            {
              value: x,
              onChange: F,
              testId: "profile-column-map",
              valueOptions: (N == null ? void 0 : N.columns) ?? []
            }
          ),
          /* @__PURE__ */ d(j.Text, { children: "内容元数据规则" }),
          /* @__PURE__ */ d(
            Ep,
            {
              label: "内容元数据规则",
              value: z,
              onChange: C,
              testId: "profile-content-rules"
            }
          ),
          /* @__PURE__ */ d(j.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: b,
              onChange: (A) => S(A.target.value)
            }
          ),
          /* @__PURE__ */ d(O, { size: "small", onClick: () => void le(), children: "试解析样本" }),
          N && /* @__PURE__ */ E("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ E(U, { wrap: !0, children: [
              /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
                "前 20 行中解析 ",
                N.count,
                " 行，告警 ",
                N.warnings
              ] }),
              /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
                "推荐列：",
                (N.columns ?? []).join("、") || "未识别"
              ] }),
              N.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ d(O, { size: "small", onClick: () => s({ ...a, hasHeader: !!N.detectedHasHeader }), children: "采用推荐表头" })
            ] }),
            /* @__PURE__ */ d(
              Me,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((A, Y) => ({ ...A, __index: Y })),
                columns: [...new Set((N.records ?? []).flatMap((A) => Object.keys(A)))].filter((A) => A !== "__index").map((A) => ({ title: A, dataIndex: A, key: A }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const rt = (e) => {
  const r = je(e);
  return Array.isArray(r) ? r : [];
}, EI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), kp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function kI({ block: e, ctx: r }) {
  var Gu, Ku, Vu, Hu, Wu, Qu, Yu, Ju, Xu, Zu, el, rl, tl, nl, al, il, sl;
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I([]), [l, f] = I([]), [p, v] = I([]), [y, g] = I([]), [m, T] = I(), [x, F] = I(1), [z, C] = I("resource-{machine}"), [b, S] = I([]), [N, W] = I(""), [V, B] = I(""), [Z, ee] = I(null), [he, D] = I(""), [J, le] = I(""), [A, Y] = I(null), [q, k] = I("manual"), [M, fe] = I(""), [te, lr] = I(""), [ar, Or] = I(""), [cr, Ee] = I(""), [Cr, Xr] = I(""), [pr, qr] = I(""), [ze, be] = I(null), [Ye, pe] = I(null), [$e, Be] = I(null), [qe, Je] = I(1), [ce, Se] = I(0), [Xe, ir] = I(""), [Nr, Dr] = I(0), [X, ae] = I(null), [Fe, dr] = I(null), [gr, Ue] = I(""), [Ge, yt] = I(""), [Sr, en] = I(), [Mr, rn] = I(""), [Zr, tn] = I("machine maintenance"), [mt, ue] = I(null), [He, we] = I(!1), Ur = Le(null), ke = L(async () => {
    try {
      const h = Xe.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Lu((e == null ? void 0 : e.query) ?? "industrial/bindings", Nr);
      n(rt(await r.hubQuery(h)));
      const P = rt(await r.hubQuery("industrial/machines"));
      s(P), v((K) => K.filter((Q) => P.some((Pe) => Pe.id === Q))), o(rt(await r.hubQuery("industrial/file-profiles"))), c(rt(await r.hubQuery("industrial/workflows"))), f(rt(await r.hubQuery("industrial/resources")));
      try {
        Y(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, Nr, r, Xe]);
  Re(() => {
    ke();
  }, [ke]), Re(() => {
    const h = new URLSearchParams(window.location.search), P = h.get("workflowId");
    P && T(P);
    const K = h.get("machineId");
    K && v((Q) => Q.includes(K) ? Q : [...Q, K]);
  }, []);
  const Ke = (h, P) => `${h}:${P}`, w = kr(
    () => p.flatMap((h) => y.map((P) => Ke(h, P))),
    [p, y]
  ), R = kr(
    () => new Set(pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [pr]
  ), H = kr(
    () => new Set(w.filter((h) => !R.has(h))),
    [w, R]
  ), ie = kr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), re = kr(
    () => a.filter((h) => p.includes(h.id) && (!Ge || h.group === Ge)),
    [Ge, p, a]
  ), ne = L((h) => {
    const P = [...R].filter((Q) => !w.includes(Q)), K = w.filter((Q) => !h.has(Q));
    qr([.../* @__PURE__ */ new Set([...P, ...K])].join(","));
  }, [w, R]), Ne = L((h, P) => {
    const K = new Set(H), Q = Ke(h, P);
    K.has(Q) ? K.delete(Q) : K.add(Q), ne(K);
  }, [H, ne]), ye = L((h) => {
    const P = new Set(H), K = y.every((Q) => P.has(Ke(h, Q)));
    for (const Q of y)
      K ? P.delete(Ke(h, Q)) : P.add(Ke(h, Q));
    ne(P);
  }, [y, H, ne]), ve = L((h) => {
    const P = new Set(H), K = re.every((Q) => P.has(Ke(Q.id, h)));
    for (const Q of re)
      K ? P.delete(Ke(Q.id, h)) : P.add(Ke(Q.id, h));
    ne(P);
  }, [H, ne, re]), Ce = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, rr = L((h) => {
    ae({ ...h }), Ue(Object.entries(h.parameters ?? {}).map(([P, K]) => `${P}=${K}`).join(";")), ue(null);
  }, []), iv = L(async () => {
    var h, P, K, Q, Pe;
    if (X) {
      we(!0), ue(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: X.id,
          name: X.name,
          workflowId: X.workflowId,
          workflowVersion: Number(X.workflowVersion) || 1,
          machineId: X.machineId,
          fileProfileId: X.fileProfileId,
          fileProfileVersion: Number(X.fileProfileVersion) || 0,
          sourceResourceId: X.sourceResourceId,
          targetResourceIds: X.targetResourceIds ?? [],
          triggerKind: ((h = X.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((P = X.trigger) == null ? void 0 : P.cron) ?? null,
          eventName: ((K = X.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Pe = (Q = X.trigger) == null ? void 0 : Q.config) == null ? void 0 : Pe.timezone) ?? null,
          parameters: Object.fromEntries(gr.split(";").map((se) => se.split("=")).filter((se) => se.length === 2 && se[0].trim() && se[1].trim()).map((se) => [se[0].trim(), se[1].trim()])),
          enabled: X.enabled
        }), ae(null), await ke();
      } catch (se) {
        ue(se instanceof Error ? se.message : String(se));
      } finally {
        we(!1);
      }
    }
  }, [gr, r, X, ke]), ju = L(async (h) => {
    if (!Sr || !/^\d{4}-\d{2}-\d{2}$/.test(Mr)) {
      ue("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    we(!0), ue(null);
    try {
      await r.hubCommand(h, {
        bindingId: Sr,
        date: Mr,
        reason: Zr
      }), await ke();
    } catch (P) {
      ue(P instanceof Error ? P.message : String(P));
    } finally {
      we(!1);
    }
  }, [r, ke, Sr, Mr, Zr]), zu = () => {
    if (q !== "schedule") return null;
    const h = M.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      te.trim() && new Intl.DateTimeFormat("en-US", { timeZone: te.trim() });
    } catch {
      return `无效的时区：${te}`;
    }
    return null;
  }, bt = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: x,
    sourceResourcePattern: z,
    targetResourceIds: b,
    triggerKind: q,
    cron: M || null,
    timezone: te || null,
    parameters: Object.fromEntries(Cr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...H].map((h) => {
      const [P, K] = h.split(":");
      return { machineId: P, fileProfileId: K };
    })
  }), [
    M,
    pr,
    p,
    y,
    Cr,
    H,
    z,
    b,
    te,
    q,
    x,
    m
  ]), _t = L(async (h, P = !1) => {
    var se;
    const K = JSON.stringify(h);
    if (P && ((se = Ur.current) == null ? void 0 : se.signature) === K)
      return be(Ur.current.report), Ur.current.report;
    const Q = Ce();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Q });
    const Pe = await r.hubQuery(`industrial/preview-result/${Q}`);
    return Ur.current = { signature: K, report: Pe }, be(Pe), Pe;
  }, [r]), sv = L(async () => {
    var K, Q, Pe;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      ue("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = zu();
    if (h) {
      ue(h);
      return;
    }
    const P = bt();
    we(!0), ue(null);
    try {
      const se = await _t(P, !0);
      if ((((K = se == null ? void 0 : se.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((Q = se == null ? void 0 : se.missing) == null ? void 0 : Q.length) ?? 0) > 0 || (((Pe = se == null ? void 0 : se.conflicts) == null ? void 0 : Pe.length) ?? 0) > 0) {
        ue("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((se == null ? void 0 : se.create) ?? 0) === 0) {
        ue("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      dr({ payload: P, report: se });
    } catch (se) {
      ue(se instanceof Error ? se.message : String(se));
    } finally {
      we(!1);
    }
  }, [bt, p, y, _t, b, m]), ov = L(async () => {
    if (Fe) {
      we(!0), ue(null);
      try {
        await r.hubCommand("industrial/create-combinations", Fe.payload), dr(null), await ke();
      } catch (h) {
        ue(h instanceof Error ? h.message : String(h));
      } finally {
        we(!1);
      }
    }
  }, [r, ke, Fe]), uv = L(async (h, P) => {
    we(!0), ue(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: P }), await ke();
    } catch (K) {
      ue(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r, ke]), Bu = L(async (h, P) => {
    we(!0), ue(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: P
      }), Y(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      ue(K instanceof Error ? K.message : String(K));
    } finally {
      we(!1);
    }
  }, [r]), lv = L(async () => {
    we(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ar }), Or(""), await ke();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, ke, ar]), cv = L(async () => {
    we(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: cr }), Ee(""), await ke();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, ke, cr]), nn = L(async (h, P) => {
    if (P) {
      we(!0), ue(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await EI(P) }), await ke();
      } catch (K) {
        ue(K instanceof Error ? K.message : String(K));
      } finally {
        we(!1);
      }
    }
  }, [r, ke]), dv = L(async () => {
    const h = zu();
    if (h) {
      ue(h);
      return;
    }
    we(!0), ue(null);
    try {
      await _t(bt(), !0);
    } catch (P) {
      ue(P instanceof Error ? P.message : String(P));
    } finally {
      we(!1);
    }
  }, [bt, _t]), fv = L(async () => {
    we(!0), ue(null);
    try {
      const h = Ce();
      await r.hubCommand("industrial/preview-import", { csv: cr, requestId: h }), pe(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, cr]), hv = L(async () => {
    we(!0), ue(null);
    try {
      const h = t.filter((P) => P.workflowId === m).map((P) => P.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: qe }), await ke();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [t, r, ke, qe, m]), pv = L(async () => {
    we(!0), ue(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), W(""), await ke();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, N, ke]), gv = L(async () => {
    ue(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), P = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(P, null, 2);
      B(K), ee(P);
      const Q = new Blob([K], { type: "application/json" }), Pe = window.URL.createObjectURL(Q), se = document.createElement("a");
      se.href = Pe, se.download = `gocordis-industrial-config-v${(P == null ? void 0 : P.formatVersion) ?? 1}.json`, se.click(), window.URL.revokeObjectURL(Pe);
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Uu = (h) => {
    const P = {};
    for (const K of h.split(/[\n,;]/)) {
      const [Q, Pe] = K.split("=").map((se) => se == null ? void 0 : se.trim());
      Q && Pe && (P[Q] = Pe);
    }
    return P;
  }, vv = L(async (h) => {
    if (h) {
      ue(null);
      try {
        const P = await h.text();
        B(P), ee(JSON.parse(P));
      } catch (P) {
        ue(P instanceof Error ? P.message : String(P));
      }
    }
  }, []), yv = L(async () => {
    we(!0), ue(null), Be(null);
    try {
      const h = JSON.parse(V), P = Uu(he), K = Uu(J);
      Object.keys(P).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...P }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const Q = Ce();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Q }), Be(await r.hubQuery(`industrial/preview-result/${Q}`)), await ke();
    } catch (h) {
      ue(h instanceof Error ? h.message : String(h));
    } finally {
      we(!1);
    }
  }, [r, J, ke, V, he]);
  return /* @__PURE__ */ E(U, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ E(j.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ d(O, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    mt && /* @__PURE__ */ d(De, { type: "error", showIcon: !0, message: mt }),
    /* @__PURE__ */ E(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 0 ? "primary" : "default",
          onClick: () => Se(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 1 ? "primary" : "default",
          onClick: () => Se(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 3 ? "primary" : "default",
          onClick: () => Se(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ d(
        O,
        {
          size: "small",
          type: ce === 2 ? "primary" : "default",
          onClick: () => Se(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ E("div", { hidden: ce !== 0, children: [
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ E(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          me,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              T(h);
              const P = u.find((K) => K.workflowId === h);
              P && F(Number(P.version) || 1);
            },
            options: u.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ d(
          me,
          {
            "aria-label": "选择机台",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择机台",
            value: p,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => v(h),
            options: a.map((h) => ({ value: h.id, label: h.name }))
          }
        ),
        /* @__PURE__ */ d(
          me,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: y,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => g(h),
            options: i.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ d(j.Text, { type: "secondary", children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
        "影响范围：工作流 ",
        m || "未选择",
        " 当前被 ",
        t.filter((h) => h.workflowId === m).length,
        " 条绑定引用； 文件格式 ",
        y.length ? y.join(", ") : "未选择",
        " 当前被 ",
        t.filter((h) => y.includes(h.fileProfileId)).length,
        " 条绑定使用。"
      ] }),
      /* @__PURE__ */ E(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          me,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定以管理业务日期",
            value: Sr,
            style: { minWidth: 220 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => en(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ),
        /* @__PURE__ */ d(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Mr,
            onChange: (h) => rn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          G,
          {
            "aria-label": "维护原因",
            value: Zr,
            onChange: (h) => tn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            loading: He,
            onClick: () => void ju("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ d(
          O,
          {
            size: "small",
            loading: He,
            onClick: () => void ju("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ d(j.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ E(U, { wrap: !0, children: [
        /* @__PURE__ */ d(
          me,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Ge || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => yt(h ?? ""),
            options: ie.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ d(O, { size: "small", disabled: !Ge, onClick: () => yt(""), children: "清除分组" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => ne(new Set(w)), children: "全选关系" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => ne(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ d("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ d(
        Me,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: re,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, P) => /* @__PURE__ */ E(U, { size: 4, children: [
                /* @__PURE__ */ d(
                  O,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${P.name} 整行切换`,
                    onClick: () => ye(P.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ d("span", { children: P.name }),
                /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
                  "(",
                  P.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...y.map((h) => {
              var P, K;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ E(U, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ d(
                    ol,
                    {
                      "aria-label": `全选文件格式 ${((P = i.find((Q) => Q.id === h)) == null ? void 0 : P.name) ?? h}`,
                      checked: re.length > 0 && re.every((Q) => H.has(Ke(Q.id, h))),
                      indeterminate: re.some((Q) => H.has(Ke(Q.id, h))) && !re.every((Q) => H.has(Ke(Q.id, h))),
                      onChange: () => ve(h)
                    }
                  ),
                  /* @__PURE__ */ d("span", { children: ((K = i.find((Q) => Q.id === h)) == null ? void 0 : K.name) ?? h })
                ] }),
                render: (Q, Pe) => {
                  var se;
                  return /* @__PURE__ */ d(
                    ol,
                    {
                      "aria-label": `${Pe.name} 使用 ${((se = i.find((mv) => mv.id === h)) == null ? void 0 : se.name) ?? h}`,
                      checked: H.has(Ke(Pe.id, h)),
                      onChange: () => Ne(Pe.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ d(ul, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ E(U, { wrap: !0, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: m ?? "",
              onChange: (h) => T(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            Gr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: x,
              onChange: (h) => F(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => g(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => S(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: q,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: k,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: M,
              onChange: (h) => fe(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: te,
              onChange: (h) => lr(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: z,
              onChange: (h) => C(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Cr,
              onChange: (h) => Xr(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: pr,
              onChange: (h) => qr(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ E("div", { hidden: ce !== 1, children: [
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ E(U, { wrap: !0, children: [
        /* @__PURE__ */ d(O, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ d(O, { size: "small", onClick: () => {
          qr([...R].filter((h) => !w.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ E(U, { wrap: !0, children: [
        /* @__PURE__ */ d(O, { type: "primary", loading: He, onClick: () => void sv(), children: "生成绑定" }),
        /* @__PURE__ */ d(O, { loading: He, onClick: () => void dv(), children: "预览绑定" })
      ] }),
      ze && /* @__PURE__ */ d(
        De,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${ze.total} 组合，创建 ${ze.create}`,
          description: `冲突 ${((Gu = ze.conflicts) == null ? void 0 : Gu.length) ?? 0}；缺失 ${((Ku = ze.missing) == null ? void 0 : Ku.length) ?? 0}；错误 ${((Vu = ze.errors) == null ? void 0 : Vu.length) ?? 0}`
        }
      ),
      ((Hu = ze == null ? void 0 : ze.items) == null ? void 0 : Hu.length) > 0 && /* @__PURE__ */ d(
        Me,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: ze.items,
          columns: kp
        }
      ),
      Ye && /* @__PURE__ */ d(
        De,
        {
          type: (Wu = Ye.errors) != null && Wu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${Ye.valid ?? 0}/${Ye.total ?? 0} 行有效`,
          description: (Ye.errors ?? []).map((h, P) => /* @__PURE__ */ E("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, P))
        }
      )
    ] }),
    /* @__PURE__ */ d("div", { hidden: ce !== 2, children: /* @__PURE__ */ E(U, { wrap: !0, children: [
      /* @__PURE__ */ d(
        Gr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: qe,
          onChange: (h) => Je(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ d(O, { loading: He, onClick: () => void hv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ E("div", { hidden: ce !== 3, children: [
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ d(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: N,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => W(h.target.value)
        }
      ),
      /* @__PURE__ */ d(O, { loading: He, onClick: () => void pv(), children: "导入机台" }),
      /* @__PURE__ */ d(ul, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ E(U, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: ar,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => Or(h.target.value)
            }
          ),
          /* @__PURE__ */ d(O, { loading: He, onClick: () => void lv(), children: "导入文件配置" }),
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: cr,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => Ee(h.target.value)
            }
          ),
          /* @__PURE__ */ d(O, { loading: He, onClick: () => void fv(), children: "预览导入" }),
          /* @__PURE__ */ d(O, { loading: He, onClick: () => void cv(), children: "导入采集绑定" }),
          /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ E(U, { wrap: !0, children: [
            /* @__PURE__ */ d(
              wt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (nn("machines", h), !1),
                children: /* @__PURE__ */ d(O, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              wt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (nn("profiles", h), !1),
                children: /* @__PURE__ */ d(O, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              wt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (nn("bindings", h), !1),
                children: /* @__PURE__ */ d(O, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ E(U, { wrap: !0, children: [
            /* @__PURE__ */ d(O, { onClick: () => void gv(), children: "导出配置" }),
            /* @__PURE__ */ d(O, { loading: He, onClick: () => void yv(), children: "导入配置" }),
            /* @__PURE__ */ d(
              wt,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (vv(h), !1),
                children: /* @__PURE__ */ d(O, { children: "上传配置文件" })
              }
            )
          ] }),
          $e && /* @__PURE__ */ d(
            De,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${$e.workflows ?? 0} · 机台 ${$e.machines ?? 0} · 资源 ${$e.resources ?? 0} · 绑定 ${$e.bindings ?? 0}`,
              description: $e.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : $e.message
            }
          ),
          (Z == null ? void 0 : Z.dependencies) && /* @__PURE__ */ d(
            De,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${Z.formatVersion ?? 1} · ${Z.dependencies.length} 项依赖`,
              description: Z.dependencies.map((h, P) => /* @__PURE__ */ E("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, P))
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: he,
              onChange: (h) => D(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: J,
              onChange: (h) => le(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            G.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: V,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => B(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ E("div", { hidden: ce !== 2, children: [
      /* @__PURE__ */ d(j.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ E(j.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Qu = A == null ? void 0 : A.runs) == null ? void 0 : Qu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((A == null ? void 0 : A.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ d(
        Fu,
        {
          page: Nr,
          hasNext: !Xe.trim() && t.length > 0,
          onPage: Dr
        }
      ),
      /* @__PURE__ */ d(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: Xe,
          onChange: (h) => {
            ir(h.target.value), Dr(0);
          }
        }
      ),
      /* @__PURE__ */ d(
        Me,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const P = Xe.trim().toLocaleLowerCase();
            return P ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([K, Q]) => [K, String(Q)]),
              h.enabled ? "恢复" : "暂停"
            ].some((K) => String(K ?? "").toLocaleLowerCase().includes(P)) : !0;
          }),
          pagination: { pageSize: 20 },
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
            { title: "运行参数", key: "parameters", render: (h, P) => /* @__PURE__ */ d("span", { "data-testid": `binding-parameters-${P.id}`, children: Object.entries(P.parameters ?? {}).map(([K, Q]) => `${K}=${Q}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, P) => /* @__PURE__ */ E(U, { children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => rr(P), children: "编辑" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void uv(P, !P.enabled), children: P.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void Bu(P, 7), children: "补采 7 天" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => void Bu(P, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, P) => /* @__PURE__ */ E(U, { size: 2, children: [
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(P.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(P.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ d(O, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, P) => {
              const K = ((A == null ? void 0 : A.runs) ?? []).filter((Q) => Q.workflowId === P.workflowId);
              return /* @__PURE__ */ d(j.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d(
      br,
      {
        open: Fe !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => dr(null),
        onOk: () => void ov(),
        width: 880,
        confirmLoading: He,
        children: Fe && /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            De,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Yu = Fe.report) == null ? void 0 : Yu.create) ?? 0} 条绑定，共 ${((Ju = Fe.report) == null ? void 0 : Ju.total) ?? 0} 个组合`,
              description: `冲突 ${((Zu = (Xu = Fe.report) == null ? void 0 : Xu.conflicts) == null ? void 0 : Zu.length) ?? 0}；缺失 ${((rl = (el = Fe.report) == null ? void 0 : el.missing) == null ? void 0 : rl.length) ?? 0}；错误 ${((nl = (tl = Fe.report) == null ? void 0 : tl.errors) == null ? void 0 : nl.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ d(
            Me,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((al = Fe.report) == null ? void 0 : al.items) ?? [],
              columns: kp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ d(
      br,
      {
        open: X !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => ae(null),
        onOk: () => void iv(),
        width: 720,
        confirmLoading: He,
        children: X && /* @__PURE__ */ E(U, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "绑定名称",
              value: X.name ?? "",
              onChange: (h) => ae({ ...X, name: h.target.value })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑工作流",
              value: X.workflowId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => ae({ ...X, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ d(
            Gr,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(X.workflowVersion) || 1,
              onChange: (h) => ae({
                ...X,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑机台",
              value: X.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, machineId: h })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑文件格式",
              value: X.fileProfileId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ d(
            Gr,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(X.fileProfileVersion) || 0,
              onChange: (h) => ae({
                ...X,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑来源资源",
              value: X.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: X.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ae({ ...X, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ d(
            me,
            {
              "aria-label": "编辑触发策略",
              value: ((il = X.trigger) == null ? void 0 : il.kind) ?? "manual",
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => ae({
                ...X,
                trigger: { ...X.trigger, kind: h }
              }),
              options: [
                { value: "manual", label: "手动" },
                { value: "schedule", label: "定时" },
                { value: "event", label: "事件" },
                { value: "file", label: "监听文件" }
              ]
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "编辑 Cron",
              value: ((sl = X.trigger) == null ? void 0 : sl.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => ae({
                ...X,
                trigger: { ...X.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ d(
            G,
            {
              "aria-label": "编辑运行参数",
              value: gr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Ue(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const xI = `
.industrial-designer{display:flex;flex-direction:column;width:100%;height:calc(100vh - 152px);min-height:520px;background:transparent;overflow:hidden}
.industrial-header{height:auto;min-height:52px;padding:8px 14px;background:#102542;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:nowrap;line-height:normal;border-radius:10px}
.industrial-title{display:flex;align-items:center;gap:8px;min-width:0;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.industrial-title .ant-typography{color:#fff!important}
.industrial-title .ant-typography-secondary{color:#9db2d0!important}
.industrial-toolbar{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;min-width:0}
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
.industrial-kv-row,.industrial-list-row{display:flex;align-items:center;gap:4px}
.industrial-kv-row>*:first-child,.industrial-list-row>*:first-child{flex:1;min-width:0}
.industrial-editor-error{display:block;font-size:11px}
@media(max-width:1180px){.industrial-body{grid-template-columns:224px minmax(0,1fr)}.industrial-resource-select{width:104px}.industrial-backfill-input{width:104px}}
.industrial-context-menu{position:absolute;z-index:30;display:flex;flex-direction:column;min-width:120px;padding:4px;background:#fff;border:1px solid #dfe7f2;border-radius:8px;box-shadow:0 6px 18px rgba(20,40,80,.16)}
.industrial-context-menu button{border:0;background:transparent;padding:6px 8px;text-align:left;font-size:12px;color:#1f2b3d;cursor:pointer;border-radius:4px}
.industrial-context-menu button:hover{background:#f0f4ff}
.industrial-sample-preview{max-height:110px;overflow:auto;padding:6px 8px;background:#f7f9fc;border:1px solid #e8edf4;border-radius:6px;font-size:11px;margin:4px 0 8px}
`;
function RI(e) {
  bv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = xI, document.head.appendChild(r));
  const t = ({ ctx: s }) => ou(lI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: u, ctx: c }) => ou(i, { block: u, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", cI),
    n("industrial-resource-console", hI),
    n("industrial-credential-console", pI),
    n("industrial-execution-center", vI),
    n("industrial-file-details", yI),
    n("industrial-machine-console", bI),
    n("industrial-collection-wizard", II),
    n("industrial-file-profiles", SI),
    n("industrial-binding-console", kI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  ly as g,
  RI as r
};
