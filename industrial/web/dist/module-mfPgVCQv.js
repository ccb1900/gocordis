let Jr = null;
function Ov(e) {
  Jr = e;
}
function He() {
  if (!Jr && typeof globalThis < "u" && (Jr = globalThis.__CORDIS_CONSOLE ?? null), !Jr)
    throw new Error("[industrial-designer] console facade is not available");
  return Jr;
}
const f = (...e) => He().jsxRuntime.jsx(...e), T = (...e) => He().jsxRuntime.jsxs(...e), Sr = (e) => He().jsxRuntime.jsx(He().jsxRuntime.Fragment, e), ru = (...e) => He().React.createElement(...e), L = (...e) => He().React.useCallback(...e), xe = (...e) => He().React.useEffect(...e), qr = (...e) => He().React.useMemo(...e), Le = (...e) => He().React.useRef(...e), C = (...e) => He().React.useState(...e), Ce = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], He().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return ru(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, De = Ce("Alert"), $ = Ce("Button"), $u = Ce("Divider"), Nv = Ce("Drawer"), ep = Ce("Empty"), tu = Object.assign(Ce("Form"), {
  Item: Ce("Form.Item"),
  useForm: (...e) => He().antd.Form.useForm(...e)
}), U = Object.assign(Ce("Input"), {
  Number: Ce("InputNumber"),
  TextArea: Ce("Input.TextArea"),
  Password: Ce("Input.Password")
}), wt = Ce("InputNumber"), Dv = Object.assign(Ce("Layout"), {
  Header: Ce("Layout.Header"),
  Content: Ce("Layout.Content")
}), Or = Ce("Modal"), Fe = Ce("Select"), Q = Ce("Space"), rp = Ce("Spin"), Gr = Ce("Switch"), ze = Ce("Table"), Ze = Ce("Tag"), G = Object.assign(Ce("Typography"), {
  Title: Ce("Typography.Title"),
  Text: Ce("Typography.Text"),
  Paragraph: Ce("Typography.Paragraph")
}), Mv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = He().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), tp = 148, np = 46, Lu = {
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
}, ju = (e) => Lu[e] ?? Lu[e.split(".")[0]] ?? "#4d6bfe";
function ap(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function $v(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), i = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((s) => !!s.error || /fail|error|interrupted/i.test(s.status ?? "")).map((s) => s.nodeId));
  return {
    nodes: e.nodes.map((s) => {
      const o = r.get(s.type), u = (o == null ? void 0 : o.category) ?? "General", c = a.has(s.id);
      return {
        id: s.id,
        states: c ? ["__industrial_selected__"] : [],
        data: {
          label: (o == null ? void 0 : o.name) ?? s.type,
          nodeTypeId: s.type,
          category: u,
          icon: (o == null ? void 0 : o.icon) ?? "AppstoreOutlined",
          config: { ...s.config }
        },
        style: {
          x: s.x,
          y: s.y,
          fill: ju(u),
          stroke: i.has(s.id) ? "#ff4d4f" : c ? "#111111" : ju(u),
          lineWidth: i.has(s.id) || c ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((l, d, h) => ({
              key: `in:${l.name}`,
              placement: [0, (d + 1) / (h.length + 1)],
              r: 5,
              stroke: l.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((l, d, h) => ({
              key: `out:${l.name}`,
              placement: [1, (d + 1) / (h.length + 1)],
              r: 5,
              stroke: l.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((s) => ({
      id: ap(s),
      source: s.source,
      sourcePort: `out:${s.sourcePort}`,
      target: s.target,
      targetPort: `in:${s.targetPort}`,
      data: {
        label: `${s.sourcePort} → ${s.targetPort}`,
        sourcePort: s.sourcePort,
        targetPort: s.targetPort
      },
      style: { stroke: "#8a93a6", lineWidth: 1.5, endArrow: !0 }
    }))
  };
}
const Xr = 20;
function ip(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let i = 0; i < a.length; i++)
    for (let s = i + 1; s < a.length; s++) {
      if (!t.has(a[i]) && !t.has(a[s])) continue;
      const o = e[a[i]], u = e[a[s]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function nu(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const i of e.nodes) {
    if (!r.has(i.id) || n && !n.has(i.id)) continue;
    const s = i.style.x, o = i.style.y;
    typeof s == "number" && typeof o == "number" && (a[i.id] = {
      x: Math.round(s / Xr) * Xr,
      y: Math.round(o / Xr) * Xr
    });
  }
  return a;
}
function Lv(e, r) {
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
        size: [tp, np],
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
      { type: "grid-line", size: Xr, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: sp()
  };
}
const jv = "__industrial_drag_target__", Fv = "__industrial_connect_source__", Xt = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Fu = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((h) => String(h.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(s - i.x), c = Math.abs(o - i.y);
  return Math.abs(u - tp / 2) <= 14 && c <= np / 2 + 10;
};
function sp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const i = Array.isArray(n) ? n : n ? [String(n)] : void 0, s = a.getNodeData().map((h) => ({
      id: String(h.id),
      data: h.data ?? {},
      style: h.style ?? {}
    })), o = nu(
      { nodes: s },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      i
    );
    e.onPositions(o);
    const u = nu(
      { nodes: s },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, ip(u, i));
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
      enable: (n) => n.targetType === "canvas" || Xt(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: jv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Fu(e, n) && !Xt(e, n),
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
      state: Fv,
      enable: (n) => Xt(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Fu(e, n) ? (r.armed = !0, !0) : !1,
      onCreate: (n) => {
        var o;
        r.armed = !1;
        const a = String(n.source ?? ""), i = String(n.target ?? "");
        if (!a || !i || a === i) return;
        const s = (o = e.onCreateEdge) == null ? void 0 : o.call(e, a, i);
        if (s)
          return {
            ...n,
            sourcePort: `out:${s.sourcePort}`,
            targetPort: `in:${s.targetPort}`
          };
      }
    }
  ];
}
const zv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Gv(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: i,
    onSelect: s,
    onDropNode: o,
    onCreateEdge: u,
    onPositions: c,
    onSelectIds: l,
    onGraphReady: d,
    onSelectEdge: h,
    onDeleteNodeById: p,
    onDuplicateNode: y,
    onDeleteEdgeById: v
  } = e, m = Le(null), S = Le(null), O = Le(!1), I = Le(!1), D = Le({ armed: !1 }), z = Le(null), [b, x] = C(null), [N, H] = C([]), B = Le({ onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c });
  B.current = { onSelect: s, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: h };
  const F = a.length ? a : n ? [n] : [], X = qr(
    () => $v(r, t, F, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), ne = Le(X);
  ne.current = X;
  const ie = Le(/* @__PURE__ */ new Set());
  ie.current = new Set(r.nodes.map((K) => K.id)), xe(() => {
    const K = (k) => {
      k.code === "Space" && !k.repeat && (I.current = !0);
    }, A = (k) => {
      k.code === "Space" && (I.current = !1);
    }, J = () => {
      I.current = !1;
    };
    return window.addEventListener("keydown", K), window.addEventListener("keyup", A), window.addEventListener("blur", J), () => {
      window.removeEventListener("keydown", K), window.removeEventListener("keyup", A), window.removeEventListener("blur", J);
    };
  }, []), xe(() => {
    const K = m.current;
    if (!K || O.current) return;
    let A = !1;
    return import("./esm-YmYQj5oV.js").then(({ Graph: J }) => {
      if (A || !m.current || O.current) return;
      const k = Lv(ne.current, K), q = new J({
        ...k,
        behaviors: sp({
          graph: {
            getNodeData: () => {
              var E;
              return ((E = S.current) == null ? void 0 : E.getNodeData()) ?? [];
            },
            getCanvasByClient: (E) => {
              var W;
              const V = ((W = S.current) == null ? void 0 : W.getCanvasByClient(E)) ?? E;
              return [V[0], V[1]];
            }
          },
          isPanModifier: () => I.current,
          gestureOrigin: () => z.current,
          connectionState: D.current,
          allowedIds: () => ie.current,
          onPositions: (E) => B.current.onPositions(E),
          onAlign: (E) => H((V) => E.length > 0 ? E : V),
          onSelectIds: (E) => l == null ? void 0 : l(E),
          onCreateEdge: (E, V) => B.current.onCreateEdge(E, V)
        })
      });
      q.on("node:click", (E) => {
        const V = zv(E);
        V && B.current.onSelect(V);
      }), q.on("edge:click", (E) => {
        var W, ye, _e;
        const V = E;
        (_e = (ye = B.current).onSelectEdge) == null || _e.call(ye, ((W = V.target) == null ? void 0 : W.id) ?? null);
      }), q.on("node:contextmenu", (E) => {
        var W, ye, _e;
        const V = E;
        (W = V.target) != null && W.id && x({
          x: ((ye = V.client) == null ? void 0 : ye.x) ?? 0,
          y: ((_e = V.client) == null ? void 0 : _e.y) ?? 0,
          type: "node",
          id: V.target.id
        });
      }), q.on("edge:contextmenu", (E) => {
        var W, ye, _e;
        const V = E;
        (W = V.target) != null && W.id && x({
          x: ((ye = V.client) == null ? void 0 : ye.x) ?? 0,
          y: ((_e = V.client) == null ? void 0 : _e.y) ?? 0,
          type: "edge",
          id: V.target.id
        });
      }), q.on("canvas:click", () => B.current.onSelect(null)), q.on("pointerdown", (E) => {
        const V = E;
        z.current = V.client ? { x: V.client.x, y: V.client.y } : null;
      }), q.on("pointerup", () => {
        queueMicrotask(() => {
          D.current.armed = !1, z.current = null;
        });
      }), S.current = q, K.__industrialGraph = q, d == null || d(q), O.current = !0, q.render();
    }), () => {
      A = !0;
    };
  }, []), xe(() => {
    const K = S.current;
    !K || !O.current || (K.setData(X), K.draw());
  }, [X]), xe(() => () => {
    var K;
    (K = S.current) == null || K.destroy(), S.current = null, O.current = !1;
  }, []);
  const j = () => {
    const K = S.current;
    if (!K) return;
    const A = K.getNodeData().map((q) => ({
      id: String(q.id),
      data: q.data ?? {},
      style: q.style ?? {}
    })), J = nu({ nodes: A }, ie.current);
    B.current.onPositions(J);
    const k = ip(J);
    H(k.length > 0 ? k : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ T("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (K) => K.preventDefault(),
        onDrop: (K) => {
          K.preventDefault();
          const A = K.dataTransfer.getData("application/x-industrial-node") || K.dataTransfer.getData("text/plain");
          if (!A) return;
          const J = S.current, k = m.current;
          if (!J || !k) return;
          const q = k.getBoundingClientRect(), E = J.getCanvasByViewport([
            K.clientX - q.left,
            K.clientY - q.top
          ]);
          B.current.onDropNode(A, E[0], E[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ T(Sr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), x(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), x(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ T(Sr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        h == null || h(b.id), x(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), x(null);
      }, children: "删除连线" })
    ] }) }),
    N.length > 0 && /* @__PURE__ */ T("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      N.join(" · ")
    ] }),
    /* @__PURE__ */ T("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: j, children: "对齐到网格" })
    ] })
  ] }) });
}
function Bv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(s), a.set(o, u);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ T("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(G.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(rp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(G.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(ep, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ T("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(G.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
      o.map((u) => /* @__PURE__ */ T(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (c) => i(c, u),
          onClick: () => n == null ? void 0 : n(u.nodeTypeId),
          onKeyDown: (c) => {
            (c.key === "Enter" || c.key === " ") && (n == null || n(u.nodeTypeId));
          },
          title: u.description || u.nodeTypeId,
          children: [
            /* @__PURE__ */ f("div", { className: "industrial-palette-node-title", children: u.name }),
            /* @__PURE__ */ T("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(Ze, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ T("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ T(Ze, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ T(Ze, { bordered: !1, color: "green", children: [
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
    ] }, s))
  ] });
}
const It = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Uv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function Zt(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Uv(e), x: t, y: n };
}
function ir(e, r) {
  return e.get(r);
}
function Ct(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function lu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function pt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (lu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ue = (e, r, t) => ({ path: e, code: r, message: t });
function op(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Kv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), i = e.nodes.find((l) => l.id === r.target);
  if (!a || !i)
    return { definition: e, issue: Ue(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => op(l, r)))
    return { definition: e };
  const s = ir(t, a.type), o = ir(t, i.type);
  if (!s || !o)
    return { definition: e, issue: Ue(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Ct(s, r.sourcePort, "outputs"), c = Ct(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ue(n, "PORT_MISSING", "declared port does not exist") } : lu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ue(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function en(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function rn(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Vv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Hv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function tn(e, r) {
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
function Wv(e) {
  var i;
  const r = /* @__PURE__ */ new Map();
  for (const s of e.nodes) r.set(s.id, []);
  for (const s of e.edges)
    (i = r.get(s.source)) == null || i.push(s.target);
  const t = /* @__PURE__ */ new Map(), n = [], a = (s) => {
    t.set(s, 1), n.push(s);
    for (const o of r.get(s) ?? []) {
      if (t.get(o) === 1)
        return [...n.slice(n.indexOf(o)), o];
      if (t.get(o) !== 2) {
        const u = a(o);
        if (u) return u;
      }
    }
    return n.pop(), t.set(s, 2), null;
  };
  for (const s of e.nodes)
    if (t.get(s.id) !== 2) {
      const o = a(s.id);
      if (o) return o;
    }
  return null;
}
function zu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(Ue("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ue("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ue(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = ir(r, o.type);
    if (!u) {
      n.push(Ue(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    i.set(o.id, u);
    const c = u.configurationSchema.required ?? [];
    for (const l of c) {
      const d = o.config[l];
      (d == null || d === "") && n.push(Ue(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ue(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ue(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = i.get(o.source), h = i.get(o.target);
    if (!d || !h) return;
    const p = Ct(d, o.sourcePort, "outputs"), y = Ct(h, o.targetPort, "inputs");
    if (!p || !y) {
      n.push(Ue(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    lu(p.type, y.type) || n.push(Ue(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${p.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = i.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ue(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const s = Wv(e);
  return s && n.push(Ue(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const au = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Qv(e) {
  const r = au(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function up(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && au(e.items).type === "string" ? "string-list" : e.type === "object" && au(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function iu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function Gu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function vt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Yv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (up(a) === "key-value")
      for (const i of iu(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Jv({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, u] = C(() => iu(e)), [c, l] = C(s);
  xe(() => {
    s !== c && (u(iu(e)), l(s));
  }, [s, c, e]);
  const d = (p) => {
    u(p), r == null || r(Gu(p).record);
  }, { duplicateKeys: h } = Gu(o);
  return /* @__PURE__ */ T("div", { "data-testid": i, className: "industrial-kv-editor", children: [
    o.map((p, y) => /* @__PURE__ */ T("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        U,
        {
          "aria-label": `${n} ${y + 1}`,
          value: p.key,
          placeholder: n,
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, key: v.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": `${a} ${y + 1}`,
          value: p.value || void 0,
          placeholder: a,
          options: t.map((v) => ({ label: v, value: v })),
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, value: v ?? "" } : m))
        }
      ) : /* @__PURE__ */ f(
        U,
        {
          "aria-label": `${a} ${y + 1}`,
          value: p.value,
          placeholder: a,
          onChange: (v) => d(o.map((m, S) => S === y ? { ...m, value: v.target.value } : m))
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${y + 1}`,
          onClick: () => d(o.filter((v, m) => m !== y)),
          children: "删"
        }
      )
    ] }, y)),
    /* @__PURE__ */ f(
      $,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => d([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    h.length > 0 && /* @__PURE__ */ T(G.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      h.join("、")
    ] })
  ] });
}
function Xv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(vt(e)), [i, s] = C(() => vt(e)), [o, u] = C(a);
  xe(() => {
    a !== o && (s(vt(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    s(l), r == null || r(vt(l));
  };
  return /* @__PURE__ */ T("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    i.map((l, d) => /* @__PURE__ */ T("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        U,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (h) => c(i.map((p, y) => y === d ? h.target.value : p))
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${d + 1}`,
          onClick: () => c(i.filter((h, p) => p !== d)),
          children: "删"
        }
      )
    ] }, d)),
    /* @__PURE__ */ f($, { size: "small", type: "dashed", block: !0, onClick: () => c([...i, ""]), children: "添加字段" }),
    i.length === 0 && /* @__PURE__ */ f(G.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Zv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [i, s] = C(null);
  xe(() => {
    a(t), s(null);
  }, [t]);
  const o = (u) => {
    a(u);
    try {
      const c = JSON.parse(u);
      s(null), r == null || r(c);
    } catch (c) {
      s(c.message);
    }
  };
  return /* @__PURE__ */ T("div", { children: [
    /* @__PURE__ */ f(U.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    i && /* @__PURE__ */ f(G.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function eg({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
  const s = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ T("div", { children: [
    /* @__PURE__ */ T(
      "select",
      {
        "aria-label": a,
        value: e ?? "",
        onChange: (u) => r == null ? void 0 : r(u.target.value || void 0),
        children: [
          /* @__PURE__ */ f("option", { value: "", children: "未选择" }),
          s.map((u) => /* @__PURE__ */ f("option", { value: u.value, children: u.label }, u.value))
        ]
      }
    ),
    o && /* @__PURE__ */ T(
      G.Text,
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
    /* @__PURE__ */ f($, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: i, children: "新建资源" })
  ] });
}
function rg({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let u, c = "value";
  switch (up(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        eg,
        {
          resources: n,
          resourceType: a,
          label: String(r.title ?? e),
          onCreate: o
        }
      );
      break;
    case "enum":
      u = /* @__PURE__ */ f(
        Fe,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(wt, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Gr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Jv,
        {
          testId: `field-${e}`,
          valueOptions: Qv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Xv, { testId: `field-${e}`, suggestions: Yv(i, s) });
      break;
    case "json":
      u = /* @__PURE__ */ f(Zv, {});
      break;
    default:
      u = /* @__PURE__ */ f(U, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    tu.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const l = r.examples, d = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(l) && l.length > 0 ? `示例：${l.map((h) => String(h)).join("、")}` : null
        ].filter((h) => typeof h == "string" && h.length > 0);
        return d.length > 0 ? /* @__PURE__ */ f("span", { "data-testid": `field-hint-${e}`, children: d.join(" · ") }) : void 0;
      })(),
      valuePropName: c,
      rules: t && c === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: u
    },
    e
  );
}
function tg(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: i,
    resources: s,
    issues: o,
    onApplyConfig: u,
    onDeleteNode: c,
    onDeleteEdge: l,
    onCreateEdge: d,
    onUpdateEdge: h,
    onSelectNode: p,
    onCreateResource: y,
    selectedEdgeId: v,
    sampleLines: m
  } = e, [S] = tu.useForm(), [O, I] = C("{}"), [D, z] = C(null), [b, x] = C(), [N, H] = C(), [B, F] = C(!1), [X, ne] = C(!1);
  xe(() => {
    S.setFieldsValue((r == null ? void 0 : r.config) ?? {}), I(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), z(null);
  }, [S, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const ie = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), ee = () => {
    if (j.length > 0) {
      S.validateFields().then((k) => u(Vv((r == null ? void 0 : r.config) ?? {}, k)));
      return;
    }
    try {
      const k = JSON.parse(O);
      if (k === null || typeof k != "object" || Array.isArray(k))
        throw new Error("配置必须是 JSON 对象");
      z(null), u(k);
    } catch (k) {
      z(k.message);
    }
  }, A = (r && !B ? a.map((k, q) => ({ edge: k, index: q })).filter(({ edge: k }) => k.source === r.id || k.target === r.id) : a.map((k, q) => ({ edge: k, index: q }))).map(({ edge: k, index: q }) => ({
    ...k,
    index: q,
    key: `${q}:${k.source}->${k.target}`
  })), J = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (k, q) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${q.index} 起点节点`,
          value: q.source,
          onChange: (E) => h(q.index, { ...q, source: E.target.value }),
          children: n.map((E) => /* @__PURE__ */ f("option", { value: E.id, children: E.id }, E.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (k, q) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${q.index} 终点节点`,
          value: q.target,
          onChange: (E) => h(q.index, { ...q, target: E.target.value }),
          children: n.map((E) => /* @__PURE__ */ f("option", { value: E.id, children: E.id }, E.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (k, q) => {
        const E = i.get(q.source), V = i.get(q.target);
        return /* @__PURE__ */ T("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Fe,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (W) => h(q.index, { ...q, sourcePort: W }),
              options: ((E == null ? void 0 : E.outputs) ?? []).map((W) => ({ label: `${W.name} (${W.type})`, value: W.name }))
            }
          ),
          /* @__PURE__ */ f(
            Fe,
            {
              size: "small",
              value: q.targetPort,
              style: { width: 110 },
              onChange: (W) => h(q.index, { ...q, targetPort: W }),
              options: ((V == null ? void 0 : V.inputs) ?? []).map((W) => ({ label: `${W.name} (${W.type})`, value: W.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (k, q) => /* @__PURE__ */ f($, { danger: !0, size: "small", type: "text", onClick: () => l(q.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ T("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(ep, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ T(Sr, { children: [
      /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(G.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ T(Q, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(Ze, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ T(Ze, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((k) => /* @__PURE__ */ T(Ze, { color: k.required ? "red" : "default", children: [
          "输入 ",
          k.name,
          " · ",
          k.type
        ] }, `in-${k.name}`)),
        t == null ? void 0 : t.outputs.map((k) => /* @__PURE__ */ T(Ze, { color: "green", children: [
          "输出 ",
          k.name,
          " · ",
          k.type
        ] }, `out-${k.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ T(Sr, { children: [
        /* @__PURE__ */ f(G.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(tu, { form: S, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([k, q]) => /* @__PURE__ */ f(
        rg,
        {
          name: k,
          schema: q,
          required: ie.has(k),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        k
      )) }),
      j.length === 0 && /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f($, { type: "link", size: "small", onClick: () => ne((k) => !k), children: X ? "收起高级配置" : "高级配置" }),
      X && /* @__PURE__ */ T(Sr, { children: [
        /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          U.TextArea,
          {
            rows: 8,
            value: O,
            style: { marginTop: 6 },
            onChange: (k) => I(k.target.value)
          }
        ),
        D && /* @__PURE__ */ f(G.Text, { type: "danger", style: { fontSize: 12 }, children: D }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ T(G.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f($, { type: "primary", block: !0, onClick: ee, children: "应用配置" }),
      /* @__PURE__ */ f($, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const k = a.findIndex((E) => `e:${E.source}:${E.sourcePort}>${E.target}:${E.targetPort}` === v);
      if (k < 0) return null;
      const q = a[k];
      return /* @__PURE__ */ f(
        De,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${q.source}.${q.sourcePort} → ${q.target}.${q.targetPort}`,
          description: /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => l(k), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ T($u, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      A.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f($, { type: "link", size: "small", onClick: () => F((k) => !k), children: B ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ T(Q, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ T(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (k) => x(k.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((k) => /* @__PURE__ */ f("option", { value: k.id, children: k.id }, k.id))
          ]
        }
      ),
      /* @__PURE__ */ T(
        "select",
        {
          "aria-label": "连线终点",
          value: N ?? "",
          onChange: (k) => H(k.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((k) => /* @__PURE__ */ f("option", { value: k.id, children: k.id }, k.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          disabled: !b || !N || b === N,
          onClick: () => {
            b && N && d(b, N);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ f(G.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(ze, { size: "small", columns: J, dataSource: A, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ T(Sr, { children: [
      /* @__PURE__ */ T($u, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((k, q) => /* @__PURE__ */ T("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(Ze, { color: "red", children: k.code }),
        /* @__PURE__ */ T(
          G.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const E = /^nodes\.([^.]+)/.exec(k.path);
              E && p(E[1]);
            },
            children: [
              k.path,
              ": ",
              k.message
            ]
          }
        )
      ] }, `${k.path}-${q}`))
    ] })
  ] });
}
const ng = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class ag extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ce = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ae = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Se = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Ge(e) {
  const r = ce(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new ag(`${r.code}: ${r.message}`);
  return e;
}
function ig(e) {
  const r = M(e).trim().toLowerCase();
  return ng.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function sg(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ce(e), t = M(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: ig(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function Bu(e) {
  const r = Ae(e).map(sg).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const og = (e) => {
  const r = ce(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function ug(e) {
  const r = ce(e), t = M(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(_(r, "name", "title"), t),
    description: M(_(r, "description", "desc")),
    category: M(_(r, "category", "group"), "General"),
    icon: M(_(r, "icon"), "AppstoreOutlined"),
    version: M(_(r, "version"), "1.0.0"),
    inputs: Bu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: Bu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: og(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(_(r, "activityType", "activity_type")),
    dependencies: Ae(_(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function lp(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : Ae(_(ce(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(ug).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function cp(e) {
  const r = Ge(e), t = Array.isArray(r) ? r : Ae(_(ce(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = ce(a), s = M(_(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: M(_(i, "name"), s),
      type: M(_(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function dp(e) {
  const r = ce(e), t = M(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(_(r, "name", "title"), t),
    version: Se(_(r, "version"), 1)
  } : null;
}
function fp(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Ae(_(ce(r), "workflows", "items"))).map(dp).filter((n) => n !== null);
}
function qt(e) {
  const r = ce(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function lg(e) {
  const r = ce(e), t = M(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ce(_(r, "position", "layout"));
  return {
    id: t,
    type: M(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: qt(_(r, "config", "configuration")),
    x: Se(_(r, "x") ?? _(n, "x"), 0),
    y: Se(_(r, "y") ?? _(n, "y"), 0)
  };
}
function cg(e) {
  const r = ce(e), t = M(_(r, "source", "from", "sourceId")).trim(), n = M(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Uu(e) {
  const r = Ge(e), t = ce(r), n = dp(t) ?? { workflowId: "", name: "", version: 1 }, a = Ae(_(t, "nodes")).map(lg).filter((u) => u !== null), i = Ae(_(t, "edges")).map(cg).filter((u) => u !== null), s = ce(_(t, "trigger")), o = {
    kind: M(_(s, "kind", "type"), "manual"),
    cron: _(s, "cron") === void 0 ? null : M(s.cron),
    eventName: _(s, "eventName", "event_name") === void 0 ? null : M(_(s, "eventName", "event_name")),
    config: qt(_(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: Ae(_(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: qt(_(t, "layout"))
  };
}
const zr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function dg(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Ae(_(ce(r), "resources", "items"))).map((n) => {
    const a = ce(n), i = _(a, "credentialId", "credential_id");
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      type: M(_(a, "type"), "—"),
      provider: M(_(a, "provider"), "—"),
      enabled: zr(_(a, "enabled")),
      credentialId: i == null ? null : M(i),
      credentialName: _(a, "credentialName") == null ? null : M(_(a, "credentialName")),
      config: qt(_(a, "config", "configuration"))
    };
  });
}
function hp(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Ae(_(ce(r), "credentials", "items"))).map((n) => {
    const a = ce(n);
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      kind: M(_(a, "kind"), "—"),
      version: Se(_(a, "version"))
    };
  });
}
function fg(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Ae(_(ce(r), "tests", "items"))).map((n) => {
    const a = ce(n);
    return {
      resourceId: M(_(a, "resourceId", "resource_id"), "—"),
      ok: zr(_(a, "ok")),
      detail: M(_(a, "detail"), "")
    };
  });
}
const pp = (e) => {
  if (e == null) return null;
  const r = ce(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(_(r, "code"), "OTHER"),
    message: M(_(r, "message"), ""),
    action: M(_(r, "action"), "")
  };
};
function hg(e) {
  const r = Ge(e);
  return Ae(_(ce(r), "triggers", "items")).map((n) => {
    const a = ce(n), i = (s) => _(a, s) == null ? null : M(_(a, s));
    return {
      workflowId: M(_(a, "workflowId", "workflow_id"), "—"),
      version: Se(_(a, "version")),
      kind: M(_(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Se(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Se(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function pg(e) {
  if (e == null) return null;
  const r = Ge(e), t = ce(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "files")).map((i) => {
    const s = ce(i);
    return {
      path: M(_(s, "path"), "—"),
      sourceDate: M(_(s, "sourceDate"), ""),
      inLedger: zr(_(s, "inLedger")),
      expectedTargets: Se(_(s, "expectedTargets")),
      succeededTargets: Se(_(s, "succeededTargets")),
      incompleteTargets: Se(_(s, "incompleteTargets")),
      missingTargets: M(_(s, "missingTargets"), ""),
      wouldSkip: zr(_(s, "wouldSkip")),
      wouldCollect: zr(_(s, "wouldCollect")),
      duplicateRisk: zr(_(s, "duplicateRisk"))
    };
  }), a = ce(_(t, "summary"));
  return {
    resourceId: M(_(t, "resourceId"), "—"),
    from: M(_(t, "from"), ""),
    to: M(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Se(_(a, "discovered")),
      alreadyComplete: Se(_(a, "alreadyComplete")),
      needsCollection: Se(_(a, "needsCollection")),
      duplicateRisk: Se(_(a, "duplicateRisk"))
    }
  };
}
function vg(e) {
  const r = Ge(e);
  return (Array.isArray(r) ? r : Ae(_(ce(r), "files", "items"))).map((n) => {
    const a = ce(n);
    return {
      id: M(_(a, "id"), "—"),
      path: M(_(a, "path"), "—"),
      identityKey: M(_(a, "identityKey"), ""),
      sourceResourceId: M(_(a, "sourceResourceId"), ""),
      length: Se(_(a, "length")),
      sourceDate: M(_(a, "sourceDate"), ""),
      collectedAt: M(_(a, "collectedAt"), ""),
      status: M(_(a, "status"), "—"),
      deliveries: Ae(_(a, "deliveries")).map((i) => {
        const s = ce(i);
        return {
          id: M(_(s, "id"), "—"),
          collectionFileId: M(_(s, "collectionFileId"), ""),
          targetId: M(_(s, "targetId"), "—"),
          targetKind: M(_(s, "targetKind"), "record"),
          status: M(_(s, "status"), "—"),
          attempts: Se(_(s, "attempts")),
          records: Se(_(s, "records")),
          error: _(s, "error") == null ? null : M(_(s, "error")),
          accepted: Se(_(s, "accepted")),
          rejected: Se(_(s, "rejected")),
          warnings: Se(_(s, "warnings")),
          diagnosis: pp(_(s, "diagnosis"))
        };
      })
    };
  });
}
function gg(e) {
  const r = Ge(e), t = ce(r), n = Ae(_(t, "runs")).map((i) => {
    const s = ce(i);
    return {
      id: M(_(s, "id"), "—"),
      workflowId: M(_(s, "workflowId", "workflow_id"), "—"),
      status: M(_(s, "status"), "—"),
      startedAt: M(_(s, "startedAt", "started_at"), ""),
      finishedAt: _(s, "finishedAt", "finished_at") == null ? null : M(_(s, "finishedAt", "finished_at")),
      error: _(s, "error") == null ? null : M(_(s, "error"))
    };
  }), a = Ae(_(t, "deliveries")).map((i) => {
    const s = ce(i);
    return {
      id: M(_(s, "id"), "—"),
      collectionFileId: M(_(s, "collectionFileId", "collection_file_id"), ""),
      targetId: M(_(s, "targetId", "target_id"), "—"),
      targetKind: M(_(s, "targetKind", "target_kind"), "record"),
      status: M(_(s, "status"), "—"),
      attempts: Se(_(s, "attempts")),
      records: Se(_(s, "records")),
      error: _(s, "error") == null ? null : M(_(s, "error")),
      diagnosis: pp(_(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function yg(e) {
  if (e == null) return null;
  const r = Ge(e), t = ce(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(_(t, "nodes")).slice(0, 64).map((a) => {
    const i = ce(a);
    return {
      nodeId: M(_(i, "nodeId", "node_id"), "—"),
      status: M(_(i, "status"), "—"),
      records: Se(_(i, "records")),
      files: Se(_(i, "files")),
      error: _(i, "error") == null ? null : M(_(i, "error"), void 0),
      samples: Ae(_(i, "samples")).slice(0, 3).map((s) => M(s))
    };
  });
  return {
    status: M(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : M(_(t, "error"), void 0),
    executed: Ae(_(t, "executed")).map((a) => M(a)),
    instanceId: _(t, "instanceId") == null ? null : M(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : M(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const mg = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], bg = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function _g({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, u] = C(t), [c, l] = C([]), [d, h] = C(null);
  xe(() => {
    u(t);
  }, [t]), xe(() => {
    e && i.hubQuery("industrial/trigger-status").then((v) => l(hg(v))).catch((v) => h(v instanceof Error ? v.message : String(v)));
  }, [i, e]);
  const p = c.find((v) => v.workflowId === s);
  return /* @__PURE__ */ f(
    Or,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var v, m;
        if (o.kind === "schedule" && !((v = o.cron) != null && v.trim())) {
          h("定时运行需要填写 cron 表达式");
          return;
        }
        if (o.kind === "event" && !((m = o.eventName) != null && m.trim())) {
          h("事件触发需要填写事件名称");
          return;
        }
        if (o.kind === "file" && !Ku(o)) {
          h("监听单个文件需要选择运行资源");
          return;
        }
        h(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(G.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(Q, { wrap: !0, children: mg.map((v) => /* @__PURE__ */ f(
            $,
            {
              type: o.kind === v.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: v.value }),
              children: v.label
            },
            v.value
          )) })
        ] }),
        /* @__PURE__ */ f(Q, { wrap: !0, children: /* @__PURE__ */ f(
          Fe,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Ku(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(G.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ T(Q, { wrap: !0, children: [
            /* @__PURE__ */ f(G.Text, { children: "常用" }),
            bg.map((v) => /* @__PURE__ */ f(
              $,
              {
                size: "small",
                onClick: () => u({ ...o, cron: v.cron }),
                children: v.label
              },
              v.cron
            ))
          ] }),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (v) => u({ ...o, cron: v.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: wg(o),
              onChange: (v) => u({
                ...o,
                config: { ...o.config, timezone: v.target.value }
              })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (v) => u({ ...o, eventName: v.target.value })
            }
          ),
          /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
            "下次运行：",
            (p == null ? void 0 : p.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        p && /* @__PURE__ */ f(
          ze,
          {
            rowKey: "workflowId",
            dataSource: [p],
            pagination: !1,
            columns: [
              { title: "时区", dataIndex: "timezone", render: (v) => v ?? "UTC" },
              { title: "状态", dataIndex: "lastStatus", render: (v) => v ?? "未运行" },
              { title: "上次运行", dataIndex: "lastStartedAt", render: (v) => v ?? "—" },
              {
                title: "触发点",
                dataIndex: "lastFireStatus",
                render: (v, m) => m.lastFireStatus ? `${m.lastFireStatus} · ${m.lastFireDueAt ?? "—"} · ${m.lastFireAttempts ?? 0} 次` + (m.skippedFires ? ` · 跳过≥${m.skippedFires}` : "") + (m.backlogTruncated ? " · 积压扫描截断" : "") : "—"
              },
              { title: "错误", dataIndex: "lastError", render: (v) => v ?? "—" }
            ]
          }
        ),
        d && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function Ku(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function wg(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Ig({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: i
}) {
  const [s, o] = C(null), [u, c] = C(null), [l, d] = C(!1), h = L(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(pg(await t.hubQuery("industrial/backfill-preview")));
    } catch (p) {
      c(p instanceof Error ? p.message : String(p));
    } finally {
      d(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ f(
    Or,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f($, { loading: l, onClick: () => void h(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f($, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ T(Q, { children: [
          /* @__PURE__ */ T($, { type: "primary", loading: l, onClick: () => void h(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: u }),
        s && /* @__PURE__ */ T(Sr, { children: [
          /* @__PURE__ */ T(G.Text, { children: [
            "发现 ",
            s.summary.discovered,
            " 个文件；已完成 ",
            s.summary.alreadyComplete,
            "； 待采集 ",
            s.summary.needsCollection,
            "；重复风险 ",
            s.summary.duplicateRisk,
            "。"
          ] }),
          /* @__PURE__ */ f(
            ze,
            {
              rowKey: "path",
              dataSource: s.files,
              pagination: !1,
              size: "small",
              columns: [
                { title: "文件", dataIndex: "path" },
                { title: "源日期", dataIndex: "sourceDate" },
                { title: "账本", dataIndex: "inLedger", render: (p) => p ? "已登记" : "新文件" },
                { title: "当前目标", dataIndex: "expectedTargets" },
                { title: "成功目标", dataIndex: "succeededTargets" },
                { title: "待补目标", dataIndex: "missingTargets", render: (p) => p || "—" },
                { title: "未完成目标", dataIndex: "incompleteTargets" },
                {
                  title: "预计动作",
                  render: (p, y) => y.wouldSkip ? "跳过" : y.duplicateRisk ? "仅补缺失目标" : "采集"
                }
              ]
            }
          )
        ] })
      ] })
    }
  );
}
var gt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Cg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function cu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var nn, Vu;
function qg() {
  if (Vu) return nn;
  Vu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return nn = e, nn;
}
var an, Hu;
function Br() {
  if (Hu) return an;
  Hu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return an = e, an;
}
var sn, Wu;
function Rt() {
  if (Wu) return sn;
  Wu = 1;
  var e = Br();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return sn = r, sn;
}
var on, Qu;
function Eg() {
  if (Qu) return on;
  Qu = 1;
  var e = Rt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return on = n, on;
}
var un, Yu;
function Sg() {
  if (Yu) return un;
  Yu = 1;
  var e = Rt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return un = r, un;
}
var ln, Ju;
function xg() {
  if (Ju) return ln;
  Ju = 1;
  var e = Rt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return ln = r, ln;
}
var cn, Xu;
function Tg() {
  if (Xu) return cn;
  Xu = 1;
  var e = Rt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return cn = r, cn;
}
var dn, Zu;
function kt() {
  if (Zu) return dn;
  Zu = 1;
  var e = qg(), r = Eg(), t = Sg(), n = xg(), a = Tg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, dn = i, dn;
}
var fn, el;
function Rg() {
  if (el) return fn;
  el = 1;
  var e = kt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return fn = r, fn;
}
var hn, rl;
function kg() {
  if (rl) return hn;
  rl = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return hn = e, hn;
}
var pn, tl;
function Ag() {
  if (tl) return pn;
  tl = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return pn = e, pn;
}
var vn, nl;
function Pg() {
  if (nl) return vn;
  nl = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return vn = e, vn;
}
var gn, al;
function vp() {
  if (al) return gn;
  al = 1;
  var e = typeof gt == "object" && gt && gt.Object === Object && gt;
  return gn = e, gn;
}
var yn, il;
function sr() {
  if (il) return yn;
  il = 1;
  var e = vp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return yn = t, yn;
}
var mn, sl;
function Ur() {
  if (sl) return mn;
  sl = 1;
  var e = sr(), r = e.Symbol;
  return mn = r, mn;
}
var bn, ol;
function Og() {
  if (ol) return bn;
  ol = 1;
  var e = Ur(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function i(s) {
    var o = t.call(s, a), u = s[a];
    try {
      s[a] = void 0;
      var c = !0;
    } catch {
    }
    var l = n.call(s);
    return c && (o ? s[a] = u : delete s[a]), l;
  }
  return bn = i, bn;
}
var _n, ul;
function Ng() {
  if (ul) return _n;
  ul = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return _n = t, _n;
}
var wn, ll;
function Nr() {
  if (ll) return wn;
  ll = 1;
  var e = Ur(), r = Og(), t = Ng(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return wn = s, wn;
}
var In, cl;
function rr() {
  if (cl) return In;
  cl = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return In = e, In;
}
var Cn, dl;
function ot() {
  if (dl) return Cn;
  dl = 1;
  var e = Nr(), r = rr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == i;
  }
  return Cn = s, Cn;
}
var qn, fl;
function Dg() {
  if (fl) return qn;
  fl = 1;
  var e = sr(), r = e["__core-js_shared__"];
  return qn = r, qn;
}
var En, hl;
function Mg() {
  if (hl) return En;
  hl = 1;
  var e = Dg(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return En = t, En;
}
var Sn, pl;
function gp() {
  if (pl) return Sn;
  pl = 1;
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
  return Sn = t, Sn;
}
var xn, vl;
function $g() {
  if (vl) return xn;
  vl = 1;
  var e = ot(), r = Mg(), t = rr(), n = gp(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, u = s.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(h) {
    if (!t(h) || r(h))
      return !1;
    var p = e(h) ? l : i;
    return p.test(n(h));
  }
  return xn = d, xn;
}
var Tn, gl;
function Lg() {
  if (gl) return Tn;
  gl = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Tn = e, Tn;
}
var Rn, yl;
function Dr() {
  if (yl) return Rn;
  yl = 1;
  var e = $g(), r = Lg();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return Rn = t, Rn;
}
var kn, ml;
function du() {
  if (ml) return kn;
  ml = 1;
  var e = Dr(), r = sr(), t = e(r, "Map");
  return kn = t, kn;
}
var An, bl;
function At() {
  if (bl) return An;
  bl = 1;
  var e = Dr(), r = e(Object, "create");
  return An = r, An;
}
var Pn, _l;
function jg() {
  if (_l) return Pn;
  _l = 1;
  var e = At();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Pn = r, Pn;
}
var On, wl;
function Fg() {
  if (wl) return On;
  wl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return On = e, On;
}
var Nn, Il;
function zg() {
  if (Il) return Nn;
  Il = 1;
  var e = At(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    var s = this.__data__;
    if (e) {
      var o = s[i];
      return o === r ? void 0 : o;
    }
    return n.call(s, i) ? s[i] : void 0;
  }
  return Nn = a, Nn;
}
var Dn, Cl;
function Gg() {
  if (Cl) return Dn;
  Cl = 1;
  var e = At(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return Dn = n, Dn;
}
var Mn, ql;
function Bg() {
  if (ql) return Mn;
  ql = 1;
  var e = At(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return Mn = t, Mn;
}
var $n, El;
function Ug() {
  if (El) return $n;
  El = 1;
  var e = jg(), r = Fg(), t = zg(), n = Gg(), a = Bg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, $n = i, $n;
}
var Ln, Sl;
function Kg() {
  if (Sl) return Ln;
  Sl = 1;
  var e = Ug(), r = kt(), t = du();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Ln = n, Ln;
}
var jn, xl;
function Vg() {
  if (xl) return jn;
  xl = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return jn = e, jn;
}
var Fn, Tl;
function Pt() {
  if (Tl) return Fn;
  Tl = 1;
  var e = Vg();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Fn = r, Fn;
}
var zn, Rl;
function Hg() {
  if (Rl) return zn;
  Rl = 1;
  var e = Pt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return zn = r, zn;
}
var Gn, kl;
function Wg() {
  if (kl) return Gn;
  kl = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Gn = r, Gn;
}
var Bn, Al;
function Qg() {
  if (Al) return Bn;
  Al = 1;
  var e = Pt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Bn = r, Bn;
}
var Un, Pl;
function Yg() {
  if (Pl) return Un;
  Pl = 1;
  var e = Pt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Un = r, Un;
}
var Kn, Ol;
function fu() {
  if (Ol) return Kn;
  Ol = 1;
  var e = Kg(), r = Hg(), t = Wg(), n = Qg(), a = Yg();
  function i(s) {
    var o = -1, u = s == null ? 0 : s.length;
    for (this.clear(); ++o < u; ) {
      var c = s[o];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Kn = i, Kn;
}
var Vn, Nl;
function Jg() {
  if (Nl) return Vn;
  Nl = 1;
  var e = kt(), r = du(), t = fu(), n = 200;
  function a(i, s) {
    var o = this.__data__;
    if (o instanceof e) {
      var u = o.__data__;
      if (!r || u.length < n - 1)
        return u.push([i, s]), this.size = ++o.size, this;
      o = this.__data__ = new t(u);
    }
    return o.set(i, s), this.size = o.size, this;
  }
  return Vn = a, Vn;
}
var Hn, Dl;
function Ot() {
  if (Dl) return Hn;
  Dl = 1;
  var e = kt(), r = Rg(), t = kg(), n = Ag(), a = Pg(), i = Jg();
  function s(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, Hn = s, Hn;
}
var Wn, Ml;
function hu() {
  if (Ml) return Wn;
  Ml = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Wn = e, Wn;
}
var Qn, $l;
function yp() {
  if ($l) return Qn;
  $l = 1;
  var e = Dr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Qn = r, Qn;
}
var Yn, Ll;
function Nt() {
  if (Ll) return Yn;
  Ll = 1;
  var e = yp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return Yn = r, Yn;
}
var Jn, jl;
function Dt() {
  if (jl) return Jn;
  jl = 1;
  var e = Nt(), r = Br(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var u = i[s];
    (!(n.call(i, s) && r(u, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return Jn = a, Jn;
}
var Xn, Fl;
function ut() {
  if (Fl) return Xn;
  Fl = 1;
  var e = Dt(), r = Nt();
  function t(n, a, i, s) {
    var o = !i;
    i || (i = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = s ? s(i[l], n[l], l, i, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(i, l, d) : e(i, l, d);
    }
    return i;
  }
  return Xn = t, Xn;
}
var Zn, zl;
function Xg() {
  if (zl) return Zn;
  zl = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return Zn = e, Zn;
}
var ea, Gl;
function cr() {
  if (Gl) return ea;
  Gl = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ea = e, ea;
}
var ra, Bl;
function Zg() {
  if (Bl) return ra;
  Bl = 1;
  var e = Nr(), r = cr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ra = n, ra;
}
var ta, Ul;
function lt() {
  if (Ul) return ta;
  Ul = 1;
  var e = Zg(), r = cr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return ta = i, ta;
}
var na, Kl;
function Pe() {
  if (Kl) return na;
  Kl = 1;
  var e = Array.isArray;
  return na = e, na;
}
var Zr = { exports: {} }, aa, Vl;
function ey() {
  if (Vl) return aa;
  Vl = 1;
  function e() {
    return !1;
  }
  return aa = e, aa;
}
Zr.exports;
var Hl;
function Kr() {
  return Hl || (Hl = 1, function(e, r) {
    var t = sr(), n = ey(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(Zr, Zr.exports)), Zr.exports;
}
var ia, Wl;
function Mt() {
  if (Wl) return ia;
  Wl = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ia = t, ia;
}
var sa, Ql;
function pu() {
  if (Ql) return sa;
  Ql = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return sa = r, sa;
}
var oa, Yl;
function ry() {
  if (Yl) return oa;
  Yl = 1;
  var e = Nr(), r = pu(), t = cr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", h = "[object RegExp]", p = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", S = "[object DataView]", O = "[object Float32Array]", I = "[object Float64Array]", D = "[object Int8Array]", z = "[object Int16Array]", b = "[object Int32Array]", x = "[object Uint8Array]", N = "[object Uint8ClampedArray]", H = "[object Uint16Array]", B = "[object Uint32Array]", F = {};
  F[O] = F[I] = F[D] = F[z] = F[b] = F[x] = F[N] = F[H] = F[B] = !0, F[n] = F[a] = F[m] = F[i] = F[S] = F[s] = F[o] = F[u] = F[c] = F[l] = F[d] = F[h] = F[p] = F[y] = F[v] = !1;
  function X(ne) {
    return t(ne) && r(ne.length) && !!F[e(ne)];
  }
  return oa = X, oa;
}
var ua, Jl;
function $t() {
  if (Jl) return ua;
  Jl = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ua = e, ua;
}
var et = { exports: {} };
et.exports;
var Xl;
function vu() {
  return Xl || (Xl = 1, function(e, r) {
    var t = vp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(et, et.exports)), et.exports;
}
var la, Zl;
function ct() {
  if (Zl) return la;
  Zl = 1;
  var e = ry(), r = $t(), t = vu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return la = a, la;
}
var ca, ec;
function mp() {
  if (ec) return ca;
  ec = 1;
  var e = Xg(), r = lt(), t = Pe(), n = Kr(), a = Mt(), i = ct(), s = Object.prototype, o = s.hasOwnProperty;
  function u(c, l) {
    var d = t(c), h = !d && r(c), p = !d && !h && n(c), y = !d && !h && !p && i(c), v = d || h || p || y, m = v ? e(c.length, String) : [], S = m.length;
    for (var O in c)
      (l || o.call(c, O)) && !(v && // Safari 9 has enumerable `arguments.length` in strict mode.
      (O == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      p && (O == "offset" || O == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (O == "buffer" || O == "byteLength" || O == "byteOffset") || // Skip index properties.
      a(O, S))) && m.push(O);
    return m;
  }
  return ca = u, ca;
}
var da, rc;
function Lt() {
  if (rc) return da;
  rc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return da = r, da;
}
var fa, tc;
function bp() {
  if (tc) return fa;
  tc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return fa = e, fa;
}
var ha, nc;
function ty() {
  if (nc) return ha;
  nc = 1;
  var e = bp(), r = e(Object.keys, Object);
  return ha = r, ha;
}
var pa, ac;
function gu() {
  if (ac) return pa;
  ac = 1;
  var e = Lt(), r = ty(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return r(i);
    var s = [];
    for (var o in Object(i))
      n.call(i, o) && o != "constructor" && s.push(o);
    return s;
  }
  return pa = a, pa;
}
var va, ic;
function yr() {
  if (ic) return va;
  ic = 1;
  var e = ot(), r = pu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return va = t, va;
}
var ga, sc;
function Rr() {
  if (sc) return ga;
  sc = 1;
  var e = mp(), r = gu(), t = yr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return ga = n, ga;
}
var ya, oc;
function ny() {
  if (oc) return ya;
  oc = 1;
  var e = ut(), r = Rr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return ya = t, ya;
}
var ma, uc;
function ay() {
  if (uc) return ma;
  uc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return ma = e, ma;
}
var ba, lc;
function iy() {
  if (lc) return ba;
  lc = 1;
  var e = rr(), r = Lt(), t = ay(), n = Object.prototype, a = n.hasOwnProperty;
  function i(s) {
    if (!e(s))
      return t(s);
    var o = r(s), u = [];
    for (var c in s)
      c == "constructor" && (o || !a.call(s, c)) || u.push(c);
    return u;
  }
  return ba = i, ba;
}
var _a, cc;
function Mr() {
  if (cc) return _a;
  cc = 1;
  var e = mp(), r = iy(), t = yr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return _a = n, _a;
}
var wa, dc;
function sy() {
  if (dc) return wa;
  dc = 1;
  var e = ut(), r = Mr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return wa = t, wa;
}
var rt = { exports: {} };
rt.exports;
var fc;
function _p() {
  return fc || (fc = 1, function(e, r) {
    var t = sr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, h = o ? o(d) : new c.constructor(d);
      return c.copy(h), h;
    }
    e.exports = u;
  }(rt, rt.exports)), rt.exports;
}
var Ia, hc;
function wp() {
  if (hc) return Ia;
  hc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ia = e, Ia;
}
var Ca, pc;
function Ip() {
  if (pc) return Ca;
  pc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return Ca = e, Ca;
}
var qa, vc;
function Cp() {
  if (vc) return qa;
  vc = 1;
  function e() {
    return [];
  }
  return qa = e, qa;
}
var Ea, gc;
function yu() {
  if (gc) return Ea;
  gc = 1;
  var e = Ip(), r = Cp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Ea = i, Ea;
}
var Sa, yc;
function oy() {
  if (yc) return Sa;
  yc = 1;
  var e = ut(), r = yu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Sa = t, Sa;
}
var xa, mc;
function mu() {
  if (mc) return xa;
  mc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return xa = e, xa;
}
var Ta, bc;
function jt() {
  if (bc) return Ta;
  bc = 1;
  var e = bp(), r = e(Object.getPrototypeOf, Object);
  return Ta = r, Ta;
}
var Ra, _c;
function qp() {
  if (_c) return Ra;
  _c = 1;
  var e = mu(), r = jt(), t = yu(), n = Cp(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return Ra = i, Ra;
}
var ka, wc;
function uy() {
  if (wc) return ka;
  wc = 1;
  var e = ut(), r = qp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ka = t, ka;
}
var Aa, Ic;
function Ep() {
  if (Ic) return Aa;
  Ic = 1;
  var e = mu(), r = Pe();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Aa = t, Aa;
}
var Pa, Cc;
function Sp() {
  if (Cc) return Pa;
  Cc = 1;
  var e = Ep(), r = yu(), t = Rr();
  function n(a) {
    return e(a, t, r);
  }
  return Pa = n, Pa;
}
var Oa, qc;
function ly() {
  if (qc) return Oa;
  qc = 1;
  var e = Ep(), r = qp(), t = Mr();
  function n(a) {
    return e(a, t, r);
  }
  return Oa = n, Oa;
}
var Na, Ec;
function cy() {
  if (Ec) return Na;
  Ec = 1;
  var e = Dr(), r = sr(), t = e(r, "DataView");
  return Na = t, Na;
}
var Da, Sc;
function dy() {
  if (Sc) return Da;
  Sc = 1;
  var e = Dr(), r = sr(), t = e(r, "Promise");
  return Da = t, Da;
}
var Ma, xc;
function xp() {
  if (xc) return Ma;
  xc = 1;
  var e = Dr(), r = sr(), t = e(r, "Set");
  return Ma = t, Ma;
}
var $a, Tc;
function fy() {
  if (Tc) return $a;
  Tc = 1;
  var e = Dr(), r = sr(), t = e(r, "WeakMap");
  return $a = t, $a;
}
var La, Rc;
function Vr() {
  if (Rc) return La;
  Rc = 1;
  var e = cy(), r = du(), t = dy(), n = xp(), a = fy(), i = Nr(), s = gp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", h = "[object DataView]", p = s(e), y = s(r), v = s(t), m = s(n), S = s(a), O = i;
  return (e && O(new e(new ArrayBuffer(1))) != h || r && O(new r()) != o || t && O(t.resolve()) != c || n && O(new n()) != l || a && O(new a()) != d) && (O = function(I) {
    var D = i(I), z = D == u ? I.constructor : void 0, b = z ? s(z) : "";
    if (b)
      switch (b) {
        case p:
          return h;
        case y:
          return o;
        case v:
          return c;
        case m:
          return l;
        case S:
          return d;
      }
    return D;
  }), La = O, La;
}
var ja, kc;
function hy() {
  if (kc) return ja;
  kc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return ja = t, ja;
}
var Fa, Ac;
function Tp() {
  if (Ac) return Fa;
  Ac = 1;
  var e = sr(), r = e.Uint8Array;
  return Fa = r, Fa;
}
var za, Pc;
function bu() {
  if (Pc) return za;
  Pc = 1;
  var e = Tp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return za = r, za;
}
var Ga, Oc;
function py() {
  if (Oc) return Ga;
  Oc = 1;
  var e = bu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ga = r, Ga;
}
var Ba, Nc;
function vy() {
  if (Nc) return Ba;
  Nc = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ba = r, Ba;
}
var Ua, Dc;
function gy() {
  if (Dc) return Ua;
  Dc = 1;
  var e = Ur(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ua = n, Ua;
}
var Ka, Mc;
function Rp() {
  if (Mc) return Ka;
  Mc = 1;
  var e = bu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Ka = r, Ka;
}
var Va, $c;
function yy() {
  if ($c) return Va;
  $c = 1;
  var e = bu(), r = py(), t = vy(), n = gy(), a = Rp(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", h = "[object Symbol]", p = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", S = "[object Int8Array]", O = "[object Int16Array]", I = "[object Int32Array]", D = "[object Uint8Array]", z = "[object Uint8ClampedArray]", b = "[object Uint16Array]", x = "[object Uint32Array]";
  function N(H, B, F) {
    var X = H.constructor;
    switch (B) {
      case p:
        return e(H);
      case i:
      case s:
        return new X(+H);
      case y:
        return r(H, F);
      case v:
      case m:
      case S:
      case O:
      case I:
      case D:
      case z:
      case b:
      case x:
        return a(H, F);
      case o:
        return new X();
      case u:
      case d:
        return new X(H);
      case c:
        return t(H);
      case l:
        return new X();
      case h:
        return n(H);
    }
  }
  return Va = N, Va;
}
var Ha, Lc;
function kp() {
  if (Lc) return Ha;
  Lc = 1;
  var e = rr(), r = Object.create, t = /* @__PURE__ */ function() {
    function n() {
    }
    return function(a) {
      if (!e(a))
        return {};
      if (r)
        return r(a);
      n.prototype = a;
      var i = new n();
      return n.prototype = void 0, i;
    };
  }();
  return Ha = t, Ha;
}
var Wa, jc;
function Ap() {
  if (jc) return Wa;
  jc = 1;
  var e = kp(), r = jt(), t = Lt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Wa = n, Wa;
}
var Qa, Fc;
function my() {
  if (Fc) return Qa;
  Fc = 1;
  var e = Vr(), r = cr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Qa = n, Qa;
}
var Ya, zc;
function by() {
  if (zc) return Ya;
  zc = 1;
  var e = my(), r = $t(), t = vu(), n = t && t.isMap, a = n ? r(n) : e;
  return Ya = a, Ya;
}
var Ja, Gc;
function _y() {
  if (Gc) return Ja;
  Gc = 1;
  var e = Vr(), r = cr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Ja = n, Ja;
}
var Xa, Bc;
function wy() {
  if (Bc) return Xa;
  Bc = 1;
  var e = _y(), r = $t(), t = vu(), n = t && t.isSet, a = n ? r(n) : e;
  return Xa = a, Xa;
}
var Za, Uc;
function Pp() {
  if (Uc) return Za;
  Uc = 1;
  var e = Ot(), r = hu(), t = Dt(), n = ny(), a = sy(), i = _p(), s = wp(), o = oy(), u = uy(), c = Sp(), l = ly(), d = Vr(), h = hy(), p = yy(), y = Ap(), v = Pe(), m = Kr(), S = by(), O = rr(), I = wy(), D = Rr(), z = Mr(), b = 1, x = 2, N = 4, H = "[object Arguments]", B = "[object Array]", F = "[object Boolean]", X = "[object Date]", ne = "[object Error]", ie = "[object Function]", j = "[object GeneratorFunction]", ee = "[object Map]", K = "[object Number]", A = "[object Object]", J = "[object RegExp]", k = "[object Set]", q = "[object String]", E = "[object Symbol]", V = "[object WeakMap]", W = "[object ArrayBuffer]", ye = "[object DataView]", _e = "[object Float32Array]", qe = "[object Float64Array]", br = "[object Int8Array]", Wr = "[object Int16Array]", dr = "[object Int32Array]", _r = "[object Uint8Array]", nr = "[object Uint8ClampedArray]", jr = "[object Uint16Array]", ur = "[object Uint32Array]", de = {};
  de[H] = de[B] = de[W] = de[ye] = de[F] = de[X] = de[_e] = de[qe] = de[br] = de[Wr] = de[dr] = de[ee] = de[K] = de[A] = de[J] = de[k] = de[q] = de[E] = de[_r] = de[nr] = de[jr] = de[ur] = !0, de[ne] = de[ie] = de[V] = !1;
  function je(le, ve, Be, we, Qe, Me) {
    var ke, Ke = ve & b, wr = ve & x, er = ve & N;
    if (Be && (ke = Qe ? Be(le, we, Qe, Me) : Be(le)), ke !== void 0)
      return ke;
    if (!O(le))
      return le;
    var he = v(le);
    if (he) {
      if (ke = h(le), !Ke)
        return s(le, ke);
    } else {
      var Ye = d(le), se = Ye == ie || Ye == j;
      if (m(le))
        return i(le, Ke);
      if (Ye == A || Ye == H || se && !Qe) {
        if (ke = wr || se ? {} : y(le), !Ke)
          return wr ? u(le, a(ke, le)) : o(le, n(ke, le));
      } else {
        if (!de[Ye])
          return Qe ? le : {};
        ke = p(le, Ye, Ke);
      }
    }
    Me || (Me = new e());
    var Ve = Me.get(le);
    if (Ve)
      return Ve;
    Me.set(le, ke), I(le) ? le.forEach(function($e) {
      ke.add(je($e, ve, Be, $e, le, Me));
    }) : S(le) && le.forEach(function($e, Oe) {
      ke.set(Oe, je($e, ve, Be, Oe, le, Me));
    });
    var me = er ? wr ? l : c : wr ? z : D, Re = he ? void 0 : me(le);
    return r(Re || le, function($e, Oe) {
      Re && (Oe = $e, $e = le[Oe]), t(ke, Oe, je($e, ve, Be, Oe, le, Me));
    }), ke;
  }
  return Za = je, Za;
}
var ei, Kc;
function Iy() {
  if (Kc) return ei;
  Kc = 1;
  var e = Pp(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ei = t, ei;
}
var ri, Vc;
function _u() {
  if (Vc) return ri;
  Vc = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ri = e, ri;
}
var ti, Hc;
function Cy() {
  if (Hc) return ti;
  Hc = 1;
  function e(r) {
    return function(t, n, a) {
      for (var i = -1, s = Object(t), o = a(t), u = o.length; u--; ) {
        var c = o[r ? u : ++i];
        if (n(s[c], c, s) === !1)
          break;
      }
      return t;
    };
  }
  return ti = e, ti;
}
var ni, Wc;
function wu() {
  if (Wc) return ni;
  Wc = 1;
  var e = Cy(), r = e();
  return ni = r, ni;
}
var ai, Qc;
function Iu() {
  if (Qc) return ai;
  Qc = 1;
  var e = wu(), r = Rr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ai = t, ai;
}
var ii, Yc;
function qy() {
  if (Yc) return ii;
  Yc = 1;
  var e = yr();
  function r(t, n) {
    return function(a, i) {
      if (a == null)
        return a;
      if (!e(a))
        return t(a, i);
      for (var s = a.length, o = n ? s : -1, u = Object(a); (n ? o-- : ++o < s) && i(u[o], o, u) !== !1; )
        ;
      return a;
    };
  }
  return ii = r, ii;
}
var si, Jc;
function Ft() {
  if (Jc) return si;
  Jc = 1;
  var e = Iu(), r = qy(), t = r(e);
  return si = t, si;
}
var oi, Xc;
function $r() {
  if (Xc) return oi;
  Xc = 1;
  function e(r) {
    return r;
  }
  return oi = e, oi;
}
var ui, Zc;
function Op() {
  if (Zc) return ui;
  Zc = 1;
  var e = $r();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return ui = r, ui;
}
var li, ed;
function Np() {
  if (ed) return li;
  ed = 1;
  var e = hu(), r = Ft(), t = Op(), n = Pe();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return li = a, li;
}
var ci, rd;
function Dp() {
  return rd || (rd = 1, ci = Np()), ci;
}
var di, td;
function Ey() {
  if (td) return di;
  td = 1;
  var e = Ft();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return di = r, di;
}
var fi, nd;
function Sy() {
  if (nd) return fi;
  nd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return fi = r, fi;
}
var hi, ad;
function xy() {
  if (ad) return hi;
  ad = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return hi = e, hi;
}
var pi, id;
function Mp() {
  if (id) return pi;
  id = 1;
  var e = fu(), r = Sy(), t = xy();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, pi = n, pi;
}
var vi, sd;
function Ty() {
  if (sd) return vi;
  sd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return vi = e, vi;
}
var gi, od;
function $p() {
  if (od) return gi;
  od = 1;
  function e(r, t) {
    return r.has(t);
  }
  return gi = e, gi;
}
var yi, ud;
function Lp() {
  if (ud) return yi;
  ud = 1;
  var e = Mp(), r = Ty(), t = $p(), n = 1, a = 2;
  function i(s, o, u, c, l, d) {
    var h = u & n, p = s.length, y = o.length;
    if (p != y && !(h && y > p))
      return !1;
    var v = d.get(s), m = d.get(o);
    if (v && m)
      return v == o && m == s;
    var S = -1, O = !0, I = u & a ? new e() : void 0;
    for (d.set(s, o), d.set(o, s); ++S < p; ) {
      var D = s[S], z = o[S];
      if (c)
        var b = h ? c(z, D, S, o, s, d) : c(D, z, S, s, o, d);
      if (b !== void 0) {
        if (b)
          continue;
        O = !1;
        break;
      }
      if (I) {
        if (!r(o, function(x, N) {
          if (!t(I, N) && (D === x || l(D, x, u, c, d)))
            return I.push(N);
        })) {
          O = !1;
          break;
        }
      } else if (!(D === z || l(D, z, u, c, d))) {
        O = !1;
        break;
      }
    }
    return d.delete(s), d.delete(o), O;
  }
  return yi = i, yi;
}
var mi, ld;
function Ry() {
  if (ld) return mi;
  ld = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return mi = e, mi;
}
var bi, cd;
function Cu() {
  if (cd) return bi;
  cd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return bi = e, bi;
}
var _i, dd;
function ky() {
  if (dd) return _i;
  dd = 1;
  var e = Ur(), r = Tp(), t = Br(), n = Lp(), a = Ry(), i = Cu(), s = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", h = "[object Number]", p = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", S = "[object ArrayBuffer]", O = "[object DataView]", I = e ? e.prototype : void 0, D = I ? I.valueOf : void 0;
  function z(b, x, N, H, B, F, X) {
    switch (N) {
      case O:
        if (b.byteLength != x.byteLength || b.byteOffset != x.byteOffset)
          return !1;
        b = b.buffer, x = x.buffer;
      case S:
        return !(b.byteLength != x.byteLength || !F(new r(b), new r(x)));
      case u:
      case c:
      case h:
        return t(+b, +x);
      case l:
        return b.name == x.name && b.message == x.message;
      case p:
      case v:
        return b == x + "";
      case d:
        var ne = a;
      case y:
        var ie = H & s;
        if (ne || (ne = i), b.size != x.size && !ie)
          return !1;
        var j = X.get(b);
        if (j)
          return j == x;
        H |= o, X.set(b, x);
        var ee = n(ne(b), ne(x), H, B, F, X);
        return X.delete(b), ee;
      case m:
        if (D)
          return D.call(b) == D.call(x);
    }
    return !1;
  }
  return _i = z, _i;
}
var wi, fd;
function Ay() {
  if (fd) return wi;
  fd = 1;
  var e = Sp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, u, c, l) {
    var d = o & r, h = e(i), p = h.length, y = e(s), v = y.length;
    if (p != v && !d)
      return !1;
    for (var m = p; m--; ) {
      var S = h[m];
      if (!(d ? S in s : n.call(s, S)))
        return !1;
    }
    var O = l.get(i), I = l.get(s);
    if (O && I)
      return O == s && I == i;
    var D = !0;
    l.set(i, s), l.set(s, i);
    for (var z = d; ++m < p; ) {
      S = h[m];
      var b = i[S], x = s[S];
      if (u)
        var N = d ? u(x, b, S, s, i, l) : u(b, x, S, i, s, l);
      if (!(N === void 0 ? b === x || c(b, x, o, u, l) : N)) {
        D = !1;
        break;
      }
      z || (z = S == "constructor");
    }
    if (D && !z) {
      var H = i.constructor, B = s.constructor;
      H != B && "constructor" in i && "constructor" in s && !(typeof H == "function" && H instanceof H && typeof B == "function" && B instanceof B) && (D = !1);
    }
    return l.delete(i), l.delete(s), D;
  }
  return wi = a, wi;
}
var Ii, hd;
function Py() {
  if (hd) return Ii;
  hd = 1;
  var e = Ot(), r = Lp(), t = ky(), n = Ay(), a = Vr(), i = Pe(), s = Kr(), o = ct(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", h = Object.prototype, p = h.hasOwnProperty;
  function y(v, m, S, O, I, D) {
    var z = i(v), b = i(m), x = z ? l : a(v), N = b ? l : a(m);
    x = x == c ? d : x, N = N == c ? d : N;
    var H = x == d, B = N == d, F = x == N;
    if (F && s(v)) {
      if (!s(m))
        return !1;
      z = !0, H = !1;
    }
    if (F && !H)
      return D || (D = new e()), z || o(v) ? r(v, m, S, O, I, D) : t(v, m, x, S, O, I, D);
    if (!(S & u)) {
      var X = H && p.call(v, "__wrapped__"), ne = B && p.call(m, "__wrapped__");
      if (X || ne) {
        var ie = X ? v.value() : v, j = ne ? m.value() : m;
        return D || (D = new e()), I(ie, j, S, O, D);
      }
    }
    return F ? (D || (D = new e()), n(v, m, S, O, I, D)) : !1;
  }
  return Ii = y, Ii;
}
var Ci, pd;
function jp() {
  if (pd) return Ci;
  pd = 1;
  var e = Py(), r = cr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return Ci = t, Ci;
}
var qi, vd;
function Oy() {
  if (vd) return qi;
  vd = 1;
  var e = Ot(), r = jp(), t = 1, n = 2;
  function a(i, s, o, u) {
    var c = o.length, l = c, d = !u;
    if (i == null)
      return !l;
    for (i = Object(i); c--; ) {
      var h = o[c];
      if (d && h[2] ? h[1] !== i[h[0]] : !(h[0] in i))
        return !1;
    }
    for (; ++c < l; ) {
      h = o[c];
      var p = h[0], y = i[p], v = h[1];
      if (d && h[2]) {
        if (y === void 0 && !(p in i))
          return !1;
      } else {
        var m = new e();
        if (u)
          var S = u(y, v, p, i, s, m);
        if (!(S === void 0 ? r(v, y, t | n, u, m) : S))
          return !1;
      }
    }
    return !0;
  }
  return qi = a, qi;
}
var Ei, gd;
function Fp() {
  if (gd) return Ei;
  gd = 1;
  var e = rr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ei = r, Ei;
}
var Si, yd;
function Ny() {
  if (yd) return Si;
  yd = 1;
  var e = Fp(), r = Rr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return Si = t, Si;
}
var xi, md;
function zp() {
  if (md) return xi;
  md = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return xi = e, xi;
}
var Ti, bd;
function Dy() {
  if (bd) return Ti;
  bd = 1;
  var e = Oy(), r = Ny(), t = zp();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Ti = n, Ti;
}
var Ri, _d;
function Hr() {
  if (_d) return Ri;
  _d = 1;
  var e = Nr(), r = cr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ri = n, Ri;
}
var ki, wd;
function qu() {
  if (wd) return ki;
  wd = 1;
  var e = Pe(), r = Hr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return ki = a, ki;
}
var Ai, Id;
function My() {
  if (Id) return Ai;
  Id = 1;
  var e = fu(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var i = function() {
      var s = arguments, o = a ? a.apply(this, s) : s[0], u = i.cache;
      if (u.has(o))
        return u.get(o);
      var c = n.apply(this, s);
      return i.cache = u.set(o, c) || u, c;
    };
    return i.cache = new (t.Cache || e)(), i;
  }
  return t.Cache = e, Ai = t, Ai;
}
var Pi, Cd;
function $y() {
  if (Cd) return Pi;
  Cd = 1;
  var e = My(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Pi = t, Pi;
}
var Oi, qd;
function Ly() {
  if (qd) return Oi;
  qd = 1;
  var e = $y(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, u, c) {
      i.push(u ? c.replace(t, "$1") : o || s);
    }), i;
  });
  return Oi = n, Oi;
}
var Ni, Ed;
function zt() {
  if (Ed) return Ni;
  Ed = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return Ni = e, Ni;
}
var Di, Sd;
function jy() {
  if (Sd) return Di;
  Sd = 1;
  var e = Ur(), r = zt(), t = Pe(), n = Hr(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
  function s(o) {
    if (typeof o == "string")
      return o;
    if (t(o))
      return r(o, s) + "";
    if (n(o))
      return i ? i.call(o) : "";
    var u = o + "";
    return u == "0" && 1 / o == -1 / 0 ? "-0" : u;
  }
  return Di = s, Di;
}
var Mi, xd;
function Gp() {
  if (xd) return Mi;
  xd = 1;
  var e = jy();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Mi = r, Mi;
}
var $i, Td;
function Gt() {
  if (Td) return $i;
  Td = 1;
  var e = Pe(), r = qu(), t = Ly(), n = Gp();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return $i = a, $i;
}
var Li, Rd;
function dt() {
  if (Rd) return Li;
  Rd = 1;
  var e = Hr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Li = r, Li;
}
var ji, kd;
function Bt() {
  if (kd) return ji;
  kd = 1;
  var e = Gt(), r = dt();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return ji = t, ji;
}
var Fi, Ad;
function Fy() {
  if (Ad) return Fi;
  Ad = 1;
  var e = Bt();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return Fi = r, Fi;
}
var zi, Pd;
function zy() {
  if (Pd) return zi;
  Pd = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return zi = e, zi;
}
var Gi, Od;
function Bp() {
  if (Od) return Gi;
  Od = 1;
  var e = Gt(), r = lt(), t = Pe(), n = Mt(), a = pu(), i = dt();
  function s(o, u, c) {
    u = e(u, o);
    for (var l = -1, d = u.length, h = !1; ++l < d; ) {
      var p = i(u[l]);
      if (!(h = o != null && c(o, p)))
        break;
      o = o[p];
    }
    return h || ++l != d ? h : (d = o == null ? 0 : o.length, !!d && a(d) && n(p, d) && (t(o) || r(o)));
  }
  return Gi = s, Gi;
}
var Bi, Nd;
function Up() {
  if (Nd) return Bi;
  Nd = 1;
  var e = zy(), r = Bp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Bi = t, Bi;
}
var Ui, Dd;
function Gy() {
  if (Dd) return Ui;
  Dd = 1;
  var e = jp(), r = Fy(), t = Up(), n = qu(), a = Fp(), i = zp(), s = dt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? i(s(l), d) : function(h) {
      var p = r(h, l);
      return p === void 0 && p === d ? t(h, l) : e(d, p, o | u);
    };
  }
  return Ui = c, Ui;
}
var Ki, Md;
function Kp() {
  if (Md) return Ki;
  Md = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Ki = e, Ki;
}
var Vi, $d;
function By() {
  if ($d) return Vi;
  $d = 1;
  var e = Bt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Vi = r, Vi;
}
var Hi, Ld;
function Uy() {
  if (Ld) return Hi;
  Ld = 1;
  var e = Kp(), r = By(), t = qu(), n = dt();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return Hi = a, Hi;
}
var Wi, jd;
function mr() {
  if (jd) return Wi;
  jd = 1;
  var e = Dy(), r = Gy(), t = $r(), n = Pe(), a = Uy();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return Wi = i, Wi;
}
var Qi, Fd;
function Vp() {
  if (Fd) return Qi;
  Fd = 1;
  var e = Ip(), r = Ey(), t = mr(), n = Pe();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return Qi = a, Qi;
}
var Yi, zd;
function Ky() {
  if (zd) return Yi;
  zd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return Yi = t, Yi;
}
var Ji, Gd;
function Hp() {
  if (Gd) return Ji;
  Gd = 1;
  var e = Ky(), r = Bp();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Ji = t, Ji;
}
var Xi, Bd;
function Vy() {
  if (Bd) return Xi;
  Bd = 1;
  var e = gu(), r = Vr(), t = lt(), n = Pe(), a = yr(), i = Kr(), s = Lt(), o = ct(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
  function h(p) {
    if (p == null)
      return !0;
    if (a(p) && (n(p) || typeof p == "string" || typeof p.splice == "function" || i(p) || o(p) || t(p)))
      return !p.length;
    var y = r(p);
    if (y == u || y == c)
      return !p.size;
    if (s(p))
      return !e(p).length;
    for (var v in p)
      if (d.call(p, v))
        return !1;
    return !0;
  }
  return Xi = h, Xi;
}
var Zi, Ud;
function Wp() {
  if (Ud) return Zi;
  Ud = 1;
  function e(r) {
    return r === void 0;
  }
  return Zi = e, Zi;
}
var es, Kd;
function Qp() {
  if (Kd) return es;
  Kd = 1;
  var e = Ft(), r = yr();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      s[++i] = a(o, u, c);
    }), s;
  }
  return es = t, es;
}
var rs, Vd;
function Yp() {
  if (Vd) return rs;
  Vd = 1;
  var e = zt(), r = mr(), t = Qp(), n = Pe();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return rs = a, rs;
}
var ts, Hd;
function Hy() {
  if (Hd) return ts;
  Hd = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return ts = e, ts;
}
var ns, Wd;
function Wy() {
  if (Wd) return ns;
  Wd = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, u) {
      n = a ? (a = !1, s) : t(n, s, o, u);
    }), n;
  }
  return ns = e, ns;
}
var as, Qd;
function Jp() {
  if (Qd) return as;
  Qd = 1;
  var e = Hy(), r = Ft(), t = mr(), n = Wy(), a = Pe();
  function i(s, o, u) {
    var c = a(s) ? e : n, l = arguments.length < 3;
    return c(s, t(o, 4), u, l, r);
  }
  return as = i, as;
}
var is, Yd;
function Qy() {
  if (Yd) return is;
  Yd = 1;
  var e = Nr(), r = Pe(), t = cr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return is = a, is;
}
var ss, Jd;
function Yy() {
  if (Jd) return ss;
  Jd = 1;
  var e = Kp(), r = e("length");
  return ss = r, ss;
}
var os, Xd;
function Jy() {
  if (Xd) return os;
  Xd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function u(c) {
    return o.test(c);
  }
  return os = u, os;
}
var us, Zd;
function Xy() {
  if (Zd) return us;
  Zd = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", h = "[\\ud800-\\udbff][\\udc00-\\udfff]", p = "\\u200d", y = c + "?", v = "[" + i + "]?", m = "(?:" + p + "(?:" + [l, d, h].join("|") + ")" + v + y + ")*", S = v + y + m, O = "(?:" + [l + o + "?", o, d, h, s].join("|") + ")", I = RegExp(u + "(?=" + u + ")|" + O + S, "g");
  function D(z) {
    for (var b = I.lastIndex = 0; I.test(z); )
      ++b;
    return b;
  }
  return us = D, us;
}
var ls, ef;
function Zy() {
  if (ef) return ls;
  ef = 1;
  var e = Yy(), r = Jy(), t = Xy();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return ls = n, ls;
}
var cs, rf;
function em() {
  if (rf) return cs;
  rf = 1;
  var e = gu(), r = Vr(), t = yr(), n = Qy(), a = Zy(), i = "[object Map]", s = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == i || c == s ? u.size : e(u).length;
  }
  return cs = o, cs;
}
var ds, tf;
function rm() {
  if (tf) return ds;
  tf = 1;
  var e = hu(), r = kp(), t = Iu(), n = mr(), a = jt(), i = Pe(), s = Kr(), o = ot(), u = rr(), c = ct();
  function l(d, h, p) {
    var y = i(d), v = y || s(d) || c(d);
    if (h = n(h, 4), p == null) {
      var m = d && d.constructor;
      v ? p = y ? new m() : [] : u(d) ? p = o(m) ? r(a(d)) : {} : p = {};
    }
    return (v ? e : t)(d, function(S, O, I) {
      return h(p, S, O, I);
    }), p;
  }
  return ds = l, ds;
}
var fs, nf;
function tm() {
  if (nf) return fs;
  nf = 1;
  var e = Ur(), r = lt(), t = Pe(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return fs = a, fs;
}
var hs, af;
function Eu() {
  if (af) return hs;
  af = 1;
  var e = mu(), r = tm();
  function t(n, a, i, s, o) {
    var u = -1, c = n.length;
    for (i || (i = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && i(l) ? a > 1 ? t(l, a - 1, i, s, o) : e(o, l) : s || (o[o.length] = l);
    }
    return o;
  }
  return hs = t, hs;
}
var ps, sf;
function nm() {
  if (sf) return ps;
  sf = 1;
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
  return ps = e, ps;
}
var vs, of;
function Xp() {
  if (of) return vs;
  of = 1;
  var e = nm(), r = Math.max;
  function t(n, a, i) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var s = arguments, o = -1, u = r(s.length - a, 0), c = Array(u); ++o < u; )
        c[o] = s[a + o];
      o = -1;
      for (var l = Array(a + 1); ++o < a; )
        l[o] = s[o];
      return l[a] = i(c), e(n, this, l);
    };
  }
  return vs = t, vs;
}
var gs, uf;
function am() {
  if (uf) return gs;
  uf = 1;
  var e = _u(), r = yp(), t = $r(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return gs = n, gs;
}
var ys, lf;
function im() {
  if (lf) return ys;
  lf = 1;
  var e = 800, r = 16, t = Date.now;
  function n(a) {
    var i = 0, s = 0;
    return function() {
      var o = t(), u = r - (o - s);
      if (s = o, u > 0) {
        if (++i >= e)
          return arguments[0];
      } else
        i = 0;
      return a.apply(void 0, arguments);
    };
  }
  return ys = n, ys;
}
var ms, cf;
function Zp() {
  if (cf) return ms;
  cf = 1;
  var e = am(), r = im(), t = r(e);
  return ms = t, ms;
}
var bs, df;
function Ut() {
  if (df) return bs;
  df = 1;
  var e = $r(), r = Xp(), t = Zp();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return bs = n, bs;
}
var _s, ff;
function ev() {
  if (ff) return _s;
  ff = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return _s = e, _s;
}
var ws, hf;
function sm() {
  if (hf) return ws;
  hf = 1;
  function e(r) {
    return r !== r;
  }
  return ws = e, ws;
}
var Is, pf;
function om() {
  if (pf) return Is;
  pf = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Is = e, Is;
}
var Cs, vf;
function um() {
  if (vf) return Cs;
  vf = 1;
  var e = ev(), r = sm(), t = om();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return Cs = n, Cs;
}
var qs, gf;
function lm() {
  if (gf) return qs;
  gf = 1;
  var e = um();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return qs = r, qs;
}
var Es, yf;
function cm() {
  if (yf) return Es;
  yf = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Es = e, Es;
}
var Ss, mf;
function dm() {
  if (mf) return Ss;
  mf = 1;
  function e() {
  }
  return Ss = e, Ss;
}
var xs, bf;
function fm() {
  if (bf) return xs;
  bf = 1;
  var e = xp(), r = dm(), t = Cu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return xs = a, xs;
}
var Ts, _f;
function hm() {
  if (_f) return Ts;
  _f = 1;
  var e = Mp(), r = lm(), t = cm(), n = $p(), a = fm(), i = Cu(), s = 200;
  function o(u, c, l) {
    var d = -1, h = r, p = u.length, y = !0, v = [], m = v;
    if (l)
      y = !1, h = t;
    else if (p >= s) {
      var S = c ? null : a(u);
      if (S)
        return i(S);
      y = !1, h = n, m = new e();
    } else
      m = c ? [] : v;
    e:
      for (; ++d < p; ) {
        var O = u[d], I = c ? c(O) : O;
        if (O = l || O !== 0 ? O : 0, y && I === I) {
          for (var D = m.length; D--; )
            if (m[D] === I)
              continue e;
          c && m.push(I), v.push(O);
        } else h(m, I, l) || (m !== v && m.push(I), v.push(O));
      }
    return v;
  }
  return Ts = o, Ts;
}
var Rs, wf;
function rv() {
  if (wf) return Rs;
  wf = 1;
  var e = yr(), r = cr();
  function t(n) {
    return r(n) && e(n);
  }
  return Rs = t, Rs;
}
var ks, If;
function pm() {
  if (If) return ks;
  If = 1;
  var e = Eu(), r = Ut(), t = hm(), n = rv(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return ks = a, ks;
}
var As, Cf;
function vm() {
  if (Cf) return As;
  Cf = 1;
  var e = zt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return As = r, As;
}
var Ps, qf;
function tv() {
  if (qf) return Ps;
  qf = 1;
  var e = vm(), r = Rr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ps = t, Ps;
}
var Os, Ef;
function tr() {
  if (Ef) return Os;
  Ef = 1;
  var e;
  if (typeof cu == "function")
    try {
      e = {
        clone: Iy(),
        constant: _u(),
        each: Dp(),
        filter: Vp(),
        has: Hp(),
        isArray: Pe(),
        isEmpty: Vy(),
        isFunction: ot(),
        isUndefined: Wp(),
        keys: Rr(),
        map: Yp(),
        reduce: Jp(),
        size: em(),
        transform: rm(),
        union: pm(),
        values: tv()
      };
    } catch {
    }
  return e || (e = window._), Os = e, Os;
}
var Ns, Sf;
function Su() {
  if (Sf) return Ns;
  Sf = 1;
  var e = tr();
  Ns = a;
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
    return e.filter(this.nodes(), function(d) {
      return e.isEmpty(l._in[d]);
    });
  }, a.prototype.sinks = function() {
    var l = this;
    return e.filter(this.nodes(), function(d) {
      return e.isEmpty(l._out[d]);
    });
  }, a.prototype.setNodes = function(l, d) {
    var h = arguments, p = this;
    return e.each(l, function(y) {
      h.length > 1 ? p.setNode(y, d) : p.setNode(y);
    }), this;
  }, a.prototype.setNode = function(l, d) {
    return e.has(this._nodes, l) ? (arguments.length > 1 && (this._nodes[l] = d), this) : (this._nodes[l] = arguments.length > 1 ? d : this._defaultNodeLabelFn(l), this._isCompound && (this._parent[l] = t, this._children[l] = {}, this._children[t][l] = !0), this._in[l] = {}, this._preds[l] = {}, this._out[l] = {}, this._sucs[l] = {}, ++this._nodeCount, this);
  }, a.prototype.node = function(l) {
    return this._nodes[l];
  }, a.prototype.hasNode = function(l) {
    return e.has(this._nodes, l);
  }, a.prototype.removeNode = function(l) {
    var d = this;
    if (e.has(this._nodes, l)) {
      var h = function(p) {
        d.removeEdge(d._edgeObjs[p]);
      };
      delete this._nodes[l], this._isCompound && (this._removeFromParentsChildList(l), delete this._parent[l], e.each(this.children(l), function(p) {
        d.setParent(p);
      }), delete this._children[l]), e.each(e.keys(this._in[l]), h), delete this._in[l], delete this._preds[l], e.each(e.keys(this._out[l]), h), delete this._out[l], delete this._sucs[l], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(l, d) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(d))
      d = t;
    else {
      d += "";
      for (var h = d; !e.isUndefined(h); h = this.parent(h))
        if (h === l)
          throw new Error("Setting " + d + " as parent of " + l + " would create a cycle");
      this.setNode(d);
    }
    return this.setNode(l), this._removeFromParentsChildList(l), this._parent[l] = d, this._children[d][l] = !0, this;
  }, a.prototype._removeFromParentsChildList = function(l) {
    delete this._children[this._parent[l]][l];
  }, a.prototype.parent = function(l) {
    if (this._isCompound) {
      var d = this._parent[l];
      if (d !== t)
        return d;
    }
  }, a.prototype.children = function(l) {
    if (e.isUndefined(l) && (l = t), this._isCompound) {
      var d = this._children[l];
      if (d)
        return e.keys(d);
    } else {
      if (l === t)
        return this.nodes();
      if (this.hasNode(l))
        return [];
    }
  }, a.prototype.predecessors = function(l) {
    var d = this._preds[l];
    if (d)
      return e.keys(d);
  }, a.prototype.successors = function(l) {
    var d = this._sucs[l];
    if (d)
      return e.keys(d);
  }, a.prototype.neighbors = function(l) {
    var d = this.predecessors(l);
    if (d)
      return e.union(d, this.successors(l));
  }, a.prototype.isLeaf = function(l) {
    var d;
    return this.isDirected() ? d = this.successors(l) : d = this.neighbors(l), d.length === 0;
  }, a.prototype.filterNodes = function(l) {
    var d = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    d.setGraph(this.graph());
    var h = this;
    e.each(this._nodes, function(v, m) {
      l(m) && d.setNode(m, v);
    }), e.each(this._edgeObjs, function(v) {
      d.hasNode(v.v) && d.hasNode(v.w) && d.setEdge(v, h.edge(v));
    });
    var p = {};
    function y(v) {
      var m = h.parent(v);
      return m === void 0 || d.hasNode(m) ? (p[v] = m, m) : m in p ? p[m] : y(m);
    }
    return this._isCompound && e.each(d.nodes(), function(v) {
      d.setParent(v, y(v));
    }), d;
  }, a.prototype.setDefaultEdgeLabel = function(l) {
    return e.isFunction(l) || (l = e.constant(l)), this._defaultEdgeLabelFn = l, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(l, d) {
    var h = this, p = arguments;
    return e.reduce(l, function(y, v) {
      return p.length > 1 ? h.setEdge(y, v, d) : h.setEdge(y, v), v;
    }), this;
  }, a.prototype.setEdge = function() {
    var l, d, h, p, y = !1, v = arguments[0];
    typeof v == "object" && v !== null && "v" in v ? (l = v.v, d = v.w, h = v.name, arguments.length === 2 && (p = arguments[1], y = !0)) : (l = v, d = arguments[1], h = arguments[3], arguments.length > 2 && (p = arguments[2], y = !0)), l = "" + l, d = "" + d, e.isUndefined(h) || (h = "" + h);
    var m = o(this._isDirected, l, d, h);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = p), this;
    if (!e.isUndefined(h) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[m] = y ? p : this._defaultEdgeLabelFn(l, d, h);
    var S = u(this._isDirected, l, d, h);
    return l = S.v, d = S.w, Object.freeze(S), this._edgeObjs[m] = S, i(this._preds[d], l), i(this._sucs[l], d), this._in[d][m] = S, this._out[l][m] = S, this._edgeCount++, this;
  }, a.prototype.edge = function(l, d, h) {
    var p = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h);
    return this._edgeLabels[p];
  }, a.prototype.hasEdge = function(l, d, h) {
    var p = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h);
    return e.has(this._edgeLabels, p);
  }, a.prototype.removeEdge = function(l, d, h) {
    var p = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, h), y = this._edgeObjs[p];
    return y && (l = y.v, d = y.w, delete this._edgeLabels[p], delete this._edgeObjs[p], s(this._preds[d], l), s(this._sucs[l], d), delete this._in[d][p], delete this._out[l][p], this._edgeCount--), this;
  }, a.prototype.inEdges = function(l, d) {
    var h = this._in[l];
    if (h) {
      var p = e.values(h);
      return d ? e.filter(p, function(y) {
        return y.v === d;
      }) : p;
    }
  }, a.prototype.outEdges = function(l, d) {
    var h = this._out[l];
    if (h) {
      var p = e.values(h);
      return d ? e.filter(p, function(y) {
        return y.w === d;
      }) : p;
    }
  }, a.prototype.nodeEdges = function(l, d) {
    var h = this.inEdges(l, d);
    if (h)
      return h.concat(this.outEdges(l, d));
  };
  function i(l, d) {
    l[d] ? l[d]++ : l[d] = 1;
  }
  function s(l, d) {
    --l[d] || delete l[d];
  }
  function o(l, d, h, p) {
    var y = "" + d, v = "" + h;
    if (!l && y > v) {
      var m = y;
      y = v, v = m;
    }
    return y + n + v + n + (e.isUndefined(p) ? r : p);
  }
  function u(l, d, h, p) {
    var y = "" + d, v = "" + h;
    if (!l && y > v) {
      var m = y;
      y = v, v = m;
    }
    var S = { v: y, w: v };
    return p && (S.name = p), S;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return Ns;
}
var Ds, xf;
function gm() {
  return xf || (xf = 1, Ds = "2.1.8"), Ds;
}
var Ms, Tf;
function ym() {
  return Tf || (Tf = 1, Ms = {
    Graph: Su(),
    version: gm()
  }), Ms;
}
var $s, Rf;
function mm() {
  if (Rf) return $s;
  Rf = 1;
  var e = tr(), r = Su();
  $s = {
    write: t,
    read: i
  };
  function t(s) {
    var o = {
      options: {
        directed: s.isDirected(),
        multigraph: s.isMultigraph(),
        compound: s.isCompound()
      },
      nodes: n(s),
      edges: a(s)
    };
    return e.isUndefined(s.graph()) || (o.value = e.clone(s.graph())), o;
  }
  function n(s) {
    return e.map(s.nodes(), function(o) {
      var u = s.node(o), c = s.parent(o), l = { v: o };
      return e.isUndefined(u) || (l.value = u), e.isUndefined(c) || (l.parent = c), l;
    });
  }
  function a(s) {
    return e.map(s.edges(), function(o) {
      var u = s.edge(o), c = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (c.name = o.name), e.isUndefined(u) || (c.value = u), c;
    });
  }
  function i(s) {
    var o = new r(s.options).setGraph(s.value);
    return e.each(s.nodes, function(u) {
      o.setNode(u.v, u.value), u.parent && o.setParent(u.v, u.parent);
    }), e.each(s.edges, function(u) {
      o.setEdge({ v: u.v, w: u.w, name: u.name }, u.value);
    }), o;
  }
  return $s;
}
var Ls, kf;
function bm() {
  if (kf) return Ls;
  kf = 1;
  var e = tr();
  Ls = r;
  function r(t) {
    var n = {}, a = [], i;
    function s(o) {
      e.has(n, o) || (n[o] = !0, i.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      i = [], s(o), i.length && a.push(i);
    }), a;
  }
  return Ls;
}
var js, Af;
function nv() {
  if (Af) return js;
  Af = 1;
  var e = tr();
  js = r;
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
      var i = this._arr, s = i.length;
      return a[t] = s, i.push({ key: t, priority: n }), this._decrease(s), !0;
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
    var n = this._arr, a = 2 * t, i = a + 1, s = t;
    a < n.length && (s = n[a].priority < n[s].priority ? a : s, i < n.length && (s = n[i].priority < n[s].priority ? i : s), s !== t && (this._swap(t, s), this._heapify(s)));
  }, r.prototype._decrease = function(t) {
    for (var n = this._arr, a = n[t].priority, i; t !== 0 && (i = t >> 1, !(n[i].priority < a)); )
      this._swap(t, i), t = i;
  }, r.prototype._swap = function(t, n) {
    var a = this._arr, i = this._keyIndices, s = a[t], o = a[n];
    a[t] = o, a[n] = s, i[o.key] = t, i[s.key] = n;
  }, js;
}
var Fs, Pf;
function av() {
  if (Pf) return Fs;
  Pf = 1;
  var e = tr(), r = nv();
  Fs = n;
  var t = e.constant(1);
  function n(i, s, o, u) {
    return a(
      i,
      String(s),
      o || t,
      u || function(c) {
        return i.outEdges(c);
      }
    );
  }
  function a(i, s, o, u) {
    var c = {}, l = new r(), d, h, p = function(y) {
      var v = y.v !== d ? y.v : y.w, m = c[v], S = o(y), O = h.distance + S;
      if (S < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + S);
      O < m.distance && (m.distance = O, m.predecessor = d, l.decrease(v, O));
    };
    for (i.nodes().forEach(function(y) {
      var v = y === s ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: v }, l.add(y, v);
    }); l.size() > 0 && (d = l.removeMin(), h = c[d], h.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(p);
    return c;
  }
  return Fs;
}
var zs, Of;
function _m() {
  if (Of) return zs;
  Of = 1;
  var e = av(), r = tr();
  zs = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return zs;
}
var Gs, Nf;
function iv() {
  if (Nf) return Gs;
  Nf = 1;
  var e = tr();
  Gs = r;
  function r(t) {
    var n = 0, a = [], i = {}, s = [];
    function o(u) {
      var c = i[u] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(u), t.successors(u).forEach(function(h) {
        e.has(i, h) ? i[h].onStack && (c.lowlink = Math.min(c.lowlink, i[h].index)) : (o(h), c.lowlink = Math.min(c.lowlink, i[h].lowlink));
      }), c.lowlink === c.index) {
        var l = [], d;
        do
          d = a.pop(), i[d].onStack = !1, l.push(d);
        while (u !== d);
        s.push(l);
      }
    }
    return t.nodes().forEach(function(u) {
      e.has(i, u) || o(u);
    }), s;
  }
  return Gs;
}
var Bs, Df;
function wm() {
  if (Df) return Bs;
  Df = 1;
  var e = tr(), r = iv();
  Bs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Bs;
}
var Us, Mf;
function Im() {
  if (Mf) return Us;
  Mf = 1;
  var e = tr();
  Us = t;
  var r = e.constant(1);
  function t(a, i, s) {
    return n(
      a,
      i || r,
      s || function(o) {
        return a.outEdges(o);
      }
    );
  }
  function n(a, i, s) {
    var o = {}, u = a.nodes();
    return u.forEach(function(c) {
      o[c] = {}, o[c][c] = { distance: 0 }, u.forEach(function(l) {
        c !== l && (o[c][l] = { distance: Number.POSITIVE_INFINITY });
      }), s(c).forEach(function(l) {
        var d = l.v === c ? l.w : l.v, h = i(l);
        o[c][d] = { distance: h, predecessor: c };
      });
    }), u.forEach(function(c) {
      var l = o[c];
      u.forEach(function(d) {
        var h = o[d];
        u.forEach(function(p) {
          var y = h[c], v = l[p], m = h[p], S = y.distance + v.distance;
          S < m.distance && (m.distance = S, m.predecessor = v.predecessor);
        });
      });
    }), o;
  }
  return Us;
}
var Ks, $f;
function sv() {
  if ($f) return Ks;
  $f = 1;
  var e = tr();
  Ks = r, r.CycleException = t;
  function r(n) {
    var a = {}, i = {}, s = [];
    function o(u) {
      if (e.has(i, u))
        throw new t();
      e.has(a, u) || (i[u] = !0, a[u] = !0, e.each(n.predecessors(u), o), delete i[u], s.push(u));
    }
    if (e.each(n.sinks(), o), e.size(a) !== n.nodeCount())
      throw new t();
    return s;
  }
  function t() {
  }
  return t.prototype = new Error(), Ks;
}
var Vs, Lf;
function Cm() {
  if (Lf) return Vs;
  Lf = 1;
  var e = sv();
  Vs = r;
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
  return Vs;
}
var Hs, jf;
function ov() {
  if (jf) return Hs;
  jf = 1;
  var e = tr();
  Hs = r;
  function r(n, a, i) {
    e.isArray(a) || (a = [a]);
    var s = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], u = {};
    return e.each(a, function(c) {
      if (!n.hasNode(c))
        throw new Error("Graph does not have node: " + c);
      t(n, c, i === "post", u, s, o);
    }), o;
  }
  function t(n, a, i, s, o, u) {
    e.has(s, a) || (s[a] = !0, i || u.push(a), e.each(o(a), function(c) {
      t(n, c, i, s, o, u);
    }), i && u.push(a));
  }
  return Hs;
}
var Ws, Ff;
function qm() {
  if (Ff) return Ws;
  Ff = 1;
  var e = ov();
  Ws = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Ws;
}
var Qs, zf;
function Em() {
  if (zf) return Qs;
  zf = 1;
  var e = ov();
  Qs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Qs;
}
var Ys, Gf;
function Sm() {
  if (Gf) return Ys;
  Gf = 1;
  var e = tr(), r = Su(), t = nv();
  Ys = n;
  function n(a, i) {
    var s = new r(), o = {}, u = new t(), c;
    function l(h) {
      var p = h.v === c ? h.w : h.v, y = u.priority(p);
      if (y !== void 0) {
        var v = i(h);
        v < y && (o[p] = c, u.decrease(p, v));
      }
    }
    if (a.nodeCount() === 0)
      return s;
    e.each(a.nodes(), function(h) {
      u.add(h, Number.POSITIVE_INFINITY), s.setNode(h);
    }), u.decrease(a.nodes()[0], 0);
    for (var d = !1; u.size() > 0; ) {
      if (c = u.removeMin(), e.has(o, c))
        s.setEdge(c, o[c]);
      else {
        if (d)
          throw new Error("Input graph is not connected: " + a);
        d = !0;
      }
      a.nodeEdges(c).forEach(l);
    }
    return s;
  }
  return Ys;
}
var Js, Bf;
function xm() {
  return Bf || (Bf = 1, Js = {
    components: bm(),
    dijkstra: av(),
    dijkstraAll: _m(),
    findCycles: wm(),
    floydWarshall: Im(),
    isAcyclic: Cm(),
    postorder: qm(),
    preorder: Em(),
    prim: Sm(),
    tarjan: iv(),
    topsort: sv()
  }), Js;
}
var Xs, Uf;
function Tm() {
  if (Uf) return Xs;
  Uf = 1;
  var e = ym();
  return Xs = {
    Graph: e.Graph,
    json: mm(),
    alg: xm(),
    version: e.version
  }, Xs;
}
var Et;
if (typeof cu == "function")
  try {
    Et = Tm();
  } catch {
  }
Et || (Et = window.graphlib);
var or = Et, Zs, Kf;
function Rm() {
  if (Kf) return Zs;
  Kf = 1;
  var e = Pp(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return Zs = n, Zs;
}
var eo, Vf;
function Kt() {
  if (Vf) return eo;
  Vf = 1;
  var e = Br(), r = yr(), t = Mt(), n = rr();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var u = typeof s;
    return (u == "number" ? r(o) && t(s, o.length) : u == "string" && s in o) ? e(o[s], i) : !1;
  }
  return eo = a, eo;
}
var ro, Hf;
function km() {
  if (Hf) return ro;
  Hf = 1;
  var e = Ut(), r = Br(), t = Kt(), n = Mr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var h = u[c], p = n(h), y = -1, v = p.length; ++y < v; ) {
        var m = p[y], S = o[m];
        (S === void 0 || r(S, a[m]) && !i.call(o, m)) && (o[m] = h[m]);
      }
    return o;
  });
  return ro = s, ro;
}
var to, Wf;
function Am() {
  if (Wf) return to;
  Wf = 1;
  var e = mr(), r = yr(), t = Rr();
  function n(a) {
    return function(i, s, o) {
      var u = Object(i);
      if (!r(i)) {
        var c = e(s, 3);
        i = t(i), s = function(d) {
          return c(u[d], d, u);
        };
      }
      var l = a(i, s, o);
      return l > -1 ? u[c ? i[l] : l] : void 0;
    };
  }
  return to = n, to;
}
var no, Qf;
function Pm() {
  if (Qf) return no;
  Qf = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return no = r, no;
}
var ao, Yf;
function Om() {
  if (Yf) return ao;
  Yf = 1;
  var e = Pm(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return ao = t, ao;
}
var io, Jf;
function Nm() {
  if (Jf) return io;
  Jf = 1;
  var e = Om(), r = rr(), t = Hr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
    var d = i.test(c);
    return d || s.test(c) ? o(c.slice(2), d ? 2 : 8) : a.test(c) ? n : +c;
  }
  return io = u, io;
}
var so, Xf;
function uv() {
  if (Xf) return so;
  Xf = 1;
  var e = Nm(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var i = a < 0 ? -1 : 1;
      return i * t;
    }
    return a === a ? a : 0;
  }
  return so = n, so;
}
var oo, Zf;
function Dm() {
  if (Zf) return oo;
  Zf = 1;
  var e = uv();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return oo = r, oo;
}
var uo, eh;
function Mm() {
  if (eh) return uo;
  eh = 1;
  var e = ev(), r = mr(), t = Dm(), n = Math.max;
  function a(i, s, o) {
    var u = i == null ? 0 : i.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(i, r(s, 3), c);
  }
  return uo = a, uo;
}
var lo, rh;
function $m() {
  if (rh) return lo;
  rh = 1;
  var e = Am(), r = Mm(), t = e(r);
  return lo = t, lo;
}
var co, th;
function lv() {
  if (th) return co;
  th = 1;
  var e = Eu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return co = r, co;
}
var fo, nh;
function Lm() {
  if (nh) return fo;
  nh = 1;
  var e = wu(), r = Op(), t = Mr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return fo = n, fo;
}
var ho, ah;
function jm() {
  if (ah) return ho;
  ah = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return ho = e, ho;
}
var po, ih;
function Fm() {
  if (ih) return po;
  ih = 1;
  var e = Nt(), r = Iu(), t = mr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, u, c) {
      e(s, u, i(o, u, c));
    }), s;
  }
  return po = n, po;
}
var vo, sh;
function xu() {
  if (sh) return vo;
  sh = 1;
  var e = Hr();
  function r(t, n, a) {
    for (var i = -1, s = t.length; ++i < s; ) {
      var o = t[i], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return vo = r, vo;
}
var go, oh;
function zm() {
  if (oh) return go;
  oh = 1;
  function e(r, t) {
    return r > t;
  }
  return go = e, go;
}
var yo, uh;
function Gm() {
  if (uh) return yo;
  uh = 1;
  var e = xu(), r = zm(), t = $r();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return yo = n, yo;
}
var mo, lh;
function cv() {
  if (lh) return mo;
  lh = 1;
  var e = Nt(), r = Br();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return mo = t, mo;
}
var bo, ch;
function Bm() {
  if (ch) return bo;
  ch = 1;
  var e = Nr(), r = jt(), t = cr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, u = s.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var h = o.call(d, "constructor") && d.constructor;
    return typeof h == "function" && h instanceof h && s.call(h) == u;
  }
  return bo = c, bo;
}
var _o, dh;
function dv() {
  if (dh) return _o;
  dh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return _o = e, _o;
}
var wo, fh;
function Um() {
  if (fh) return wo;
  fh = 1;
  var e = ut(), r = Mr();
  function t(n) {
    return e(n, r(n));
  }
  return wo = t, wo;
}
var Io, hh;
function Km() {
  if (hh) return Io;
  hh = 1;
  var e = cv(), r = _p(), t = Rp(), n = wp(), a = Ap(), i = lt(), s = Pe(), o = rv(), u = Kr(), c = ot(), l = rr(), d = Bm(), h = ct(), p = dv(), y = Um();
  function v(m, S, O, I, D, z, b) {
    var x = p(m, O), N = p(S, O), H = b.get(N);
    if (H) {
      e(m, O, H);
      return;
    }
    var B = z ? z(x, N, O + "", m, S, b) : void 0, F = B === void 0;
    if (F) {
      var X = s(N), ne = !X && u(N), ie = !X && !ne && h(N);
      B = N, X || ne || ie ? s(x) ? B = x : o(x) ? B = n(x) : ne ? (F = !1, B = r(N, !0)) : ie ? (F = !1, B = t(N, !0)) : B = [] : d(N) || i(N) ? (B = x, i(x) ? B = y(x) : (!l(x) || c(x)) && (B = a(N))) : F = !1;
    }
    F && (b.set(N, B), D(B, N, I, z, b), b.delete(N)), e(m, O, B);
  }
  return Io = v, Io;
}
var Co, ph;
function Vm() {
  if (ph) return Co;
  ph = 1;
  var e = Ot(), r = cv(), t = wu(), n = Km(), a = rr(), i = Mr(), s = dv();
  function o(u, c, l, d, h) {
    u !== c && t(c, function(p, y) {
      if (h || (h = new e()), a(p))
        n(u, c, y, l, o, d, h);
      else {
        var v = d ? d(s(u, y), p, y + "", u, c, h) : void 0;
        v === void 0 && (v = p), r(u, y, v);
      }
    }, i);
  }
  return Co = o, Co;
}
var qo, vh;
function Hm() {
  if (vh) return qo;
  vh = 1;
  var e = Ut(), r = Kt();
  function t(n) {
    return e(function(a, i) {
      var s = -1, o = i.length, u = o > 1 ? i[o - 1] : void 0, c = o > 2 ? i[2] : void 0;
      for (u = n.length > 3 && typeof u == "function" ? (o--, u) : void 0, c && r(i[0], i[1], c) && (u = o < 3 ? void 0 : u, o = 1), a = Object(a); ++s < o; ) {
        var l = i[s];
        l && n(a, l, s, u);
      }
      return a;
    });
  }
  return qo = t, qo;
}
var Eo, gh;
function Wm() {
  if (gh) return Eo;
  gh = 1;
  var e = Vm(), r = Hm(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return Eo = t, Eo;
}
var So, yh;
function fv() {
  if (yh) return So;
  yh = 1;
  function e(r, t) {
    return r < t;
  }
  return So = e, So;
}
var xo, mh;
function Qm() {
  if (mh) return xo;
  mh = 1;
  var e = xu(), r = fv(), t = $r();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return xo = n, xo;
}
var To, bh;
function Ym() {
  if (bh) return To;
  bh = 1;
  var e = xu(), r = mr(), t = fv();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return To = n, To;
}
var Ro, _h;
function Jm() {
  if (_h) return Ro;
  _h = 1;
  var e = sr(), r = function() {
    return e.Date.now();
  };
  return Ro = r, Ro;
}
var ko, wh;
function Xm() {
  if (wh) return ko;
  wh = 1;
  var e = Dt(), r = Gt(), t = Mt(), n = rr(), a = dt();
  function i(s, o, u, c) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var l = -1, d = o.length, h = d - 1, p = s; p != null && ++l < d; ) {
      var y = a(o[l]), v = u;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return s;
      if (l != h) {
        var m = p[y];
        v = c ? c(m, y, p) : void 0, v === void 0 && (v = n(m) ? m : t(o[l + 1]) ? [] : {});
      }
      e(p, y, v), p = p[y];
    }
    return s;
  }
  return ko = i, ko;
}
var Ao, Ih;
function Zm() {
  if (Ih) return Ao;
  Ih = 1;
  var e = Bt(), r = Xm(), t = Gt();
  function n(a, i, s) {
    for (var o = -1, u = i.length, c = {}; ++o < u; ) {
      var l = i[o], d = e(a, l);
      s(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Ao = n, Ao;
}
var Po, Ch;
function eb() {
  if (Ch) return Po;
  Ch = 1;
  var e = Zm(), r = Up();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Po = t, Po;
}
var Oo, qh;
function rb() {
  if (qh) return Oo;
  qh = 1;
  var e = lv(), r = Xp(), t = Zp();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Oo = n, Oo;
}
var No, Eh;
function tb() {
  if (Eh) return No;
  Eh = 1;
  var e = eb(), r = rb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return No = t, No;
}
var Do, Sh;
function nb() {
  if (Sh) return Do;
  Sh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, u = r(e((a - n) / (i || 1)), 0), c = Array(u); u--; )
      c[s ? u : ++o] = n, n += i;
    return c;
  }
  return Do = t, Do;
}
var Mo, xh;
function ab() {
  if (xh) return Mo;
  xh = 1;
  var e = nb(), r = Kt(), t = uv();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return Mo = n, Mo;
}
var $o, Th;
function ib() {
  if (Th) return $o;
  Th = 1;
  var e = ab(), r = e();
  return $o = r, $o;
}
var Lo, Rh;
function sb() {
  if (Rh) return Lo;
  Rh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Lo = e, Lo;
}
var jo, kh;
function ob() {
  if (kh) return jo;
  kh = 1;
  var e = Hr();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, i = t === null, s = t === t, o = e(t), u = n !== void 0, c = n === null, l = n === n, d = e(n);
      if (!c && !d && !o && t > n || o && u && l && !c && !d || i && u && l || !a && l || !s)
        return 1;
      if (!i && !o && !d && t < n || d && a && s && !i && !o || c && a && s || !u && s || !l)
        return -1;
    }
    return 0;
  }
  return jo = r, jo;
}
var Fo, Ah;
function ub() {
  if (Ah) return Fo;
  Ah = 1;
  var e = ob();
  function r(t, n, a) {
    for (var i = -1, s = t.criteria, o = n.criteria, u = s.length, c = a.length; ++i < u; ) {
      var l = e(s[i], o[i]);
      if (l) {
        if (i >= c)
          return l;
        var d = a[i];
        return l * (d == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Fo = r, Fo;
}
var zo, Ph;
function lb() {
  if (Ph) return zo;
  Ph = 1;
  var e = zt(), r = Bt(), t = mr(), n = Qp(), a = sb(), i = $t(), s = ub(), o = $r(), u = Pe();
  function c(l, d, h) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var p = -1;
    d = e(d, i(t));
    var y = n(l, function(v, m, S) {
      var O = e(d, function(I) {
        return I(v);
      });
      return { criteria: O, index: ++p, value: v };
    });
    return a(y, function(v, m) {
      return s(v, m, h);
    });
  }
  return zo = c, zo;
}
var Go, Oh;
function cb() {
  if (Oh) return Go;
  Oh = 1;
  var e = Eu(), r = lb(), t = Ut(), n = Kt(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return Go = a, Go;
}
var Bo, Nh;
function db() {
  if (Nh) return Bo;
  Nh = 1;
  var e = Gp(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Bo = t, Bo;
}
var Uo, Dh;
function fb() {
  if (Dh) return Uo;
  Dh = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var u = a < s ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Uo = e, Uo;
}
var Ko, Mh;
function hb() {
  if (Mh) return Ko;
  Mh = 1;
  var e = Dt(), r = fb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Ko = t, Ko;
}
var St;
if (typeof cu == "function")
  try {
    St = {
      cloneDeep: Rm(),
      constant: _u(),
      defaults: km(),
      each: Dp(),
      filter: Vp(),
      find: $m(),
      flatten: lv(),
      forEach: Np(),
      forIn: Lm(),
      has: Hp(),
      isUndefined: Wp(),
      last: jm(),
      map: Yp(),
      mapValues: Fm(),
      max: Gm(),
      merge: Wm(),
      min: Qm(),
      minBy: Ym(),
      now: Jm(),
      pick: tb(),
      range: ib(),
      reduce: Jp(),
      sortBy: cb(),
      uniqueId: db(),
      values: tv(),
      zipObject: hb()
    };
  } catch {
  }
St || (St = window._);
var Te = St, pb = Vt;
function Vt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Vt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return hv(r), r;
};
Vt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && hv(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Vt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, vb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function hv(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function vb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var pr = Te, gb = or.Graph, yb = pb, mb = _b, bb = pr.constant(1);
function _b(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Ib(e, r || bb), n = wb(t.graph, t.buckets, t.zeroIdx);
  return pr.flatten(pr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function wb(e, r, t) {
  for (var n = [], a = r[r.length - 1], i = r[0], s; e.nodeCount(); ) {
    for (; s = i.dequeue(); )
      Vo(e, r, t, s);
    for (; s = a.dequeue(); )
      Vo(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(Vo(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function Vo(e, r, t, n, a) {
  var i = a ? [] : void 0;
  return pr.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), u = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), u.out -= o, su(r, t, u);
  }), pr.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), u = s.w, c = e.node(u);
    c.in -= o, su(r, t, c);
  }), e.removeNode(n.v), i;
}
function Ib(e, r) {
  var t = new gb(), n = 0, a = 0;
  pr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), pr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var i = pr.range(a + n + 3).map(function() {
    return new yb();
  }), s = n + 1;
  return pr.forEach(t.nodes(), function(o) {
    su(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function su(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Pr = Te, Cb = mb, qb = {
  run: Eb,
  undo: xb
};
function Eb(e) {
  var r = e.graph().acyclicer === "greedy" ? Cb(e, t(e)) : Sb(e);
  Pr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Pr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function Sb(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Pr.has(n, i) || (n[i] = !0, t[i] = !0, Pr.forEach(e.outEdges(i), function(s) {
      Pr.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Pr.forEach(e.nodes(), a), r;
}
function xb(e) {
  Pr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var ge = Te, pv = or.Graph, We = {
  addDummyNode: vv,
  simplify: Tb,
  asNonCompoundGraph: Rb,
  successorWeights: kb,
  predecessorWeights: Ab,
  intersectRect: Pb,
  buildLayerMatrix: Ob,
  normalizeRanks: Nb,
  removeEmptyRanks: Db,
  addBorderNode: Mb,
  maxRank: gv,
  partition: $b,
  time: Lb,
  notime: jb
};
function vv(e, r, t, n) {
  var a;
  do
    a = ge.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function Tb(e) {
  var r = new pv().setGraph(e.graph());
  return ge.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), ge.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function Rb(e) {
  var r = new pv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return ge.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), ge.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function kb(e) {
  var r = ge.map(e.nodes(), function(t) {
    var n = {};
    return ge.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return ge.zipObject(e.nodes(), r);
}
function Ab(e) {
  var r = ge.map(e.nodes(), function(t) {
    var n = {};
    return ge.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return ge.zipObject(e.nodes(), r);
}
function Pb(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), u = o * a / i, c = o) : (a < 0 && (s = -s), u = s, c = s * i / a), { x: t + u, y: n + c };
}
function Ob(e) {
  var r = ge.map(ge.range(gv(e) + 1), function() {
    return [];
  });
  return ge.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    ge.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Nb(e) {
  var r = ge.min(ge.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  ge.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    ge.has(n, "rank") && (n.rank -= r);
  });
}
function Db(e) {
  var r = ge.min(ge.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  ge.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  ge.forEach(t, function(i, s) {
    ge.isUndefined(i) && s % a !== 0 ? --n : n && ge.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Mb(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), vv(e, "border", a, r);
}
function gv(e) {
  return ge.max(ge.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!ge.isUndefined(t))
      return t;
  }));
}
function $b(e, r) {
  var t = { lhs: [], rhs: [] };
  return ge.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Lb(e, r) {
  var t = ge.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (ge.now() - t) + "ms");
  }
}
function jb(e, r) {
  return r();
}
var yv = Te, Fb = We, zb = {
  run: Gb,
  undo: Ub
};
function Gb(e) {
  e.graph().dummyChains = [], yv.forEach(e.edges(), function(r) {
    Bb(e, r);
  });
}
function Bb(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, i = e.node(a).rank, s = r.name, o = e.edge(r), u = o.labelRank;
  if (i !== n + 1) {
    e.removeEdge(r);
    var c, l, d;
    for (d = 0, ++n; n < i; ++d, ++n)
      o.points = [], l = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, c = Fb.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, s), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function Ub(e) {
  yv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var yt = Te, Ht = {
  longestPath: Kb,
  slack: Vb
};
function Kb(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (yt.has(r, n))
      return a.rank;
    r[n] = !0;
    var i = yt.min(yt.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (i === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    i === void 0 || // return value of _.map([]) for Lodash 4
    i === null) && (i = 0), a.rank = i;
  }
  yt.forEach(e.sources(), t);
}
function Vb(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var xt = Te, Hb = or.Graph, Tt = Ht.slack, mv = Wb;
function Wb(e) {
  var r = new Hb({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; Qb(r, e) < n; )
    a = Yb(r, e), i = r.hasNode(a.v) ? Tt(e, a) : -Tt(e, a), Jb(r, e, i);
  return r;
}
function Qb(e, r) {
  function t(n) {
    xt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !Tt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return xt.forEach(e.nodes(), t), e.nodeCount();
}
function Yb(e, r) {
  return xt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Tt(r, t);
  });
}
function Jb(e, r, t) {
  xt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var gr = Te, Xb = mv, Zb = Ht.slack, e_ = Ht.longestPath, r_ = or.alg.preorder, t_ = or.alg.postorder, n_ = We.simplify, a_ = Lr;
Lr.initLowLimValues = Ru;
Lr.initCutValues = Tu;
Lr.calcCutValue = bv;
Lr.leaveEdge = wv;
Lr.enterEdge = Iv;
Lr.exchangeEdges = Cv;
function Lr(e) {
  e = n_(e), e_(e);
  var r = Xb(e);
  Ru(r), Tu(r, e);
  for (var t, n; t = wv(r); )
    n = Iv(r, e, t), Cv(r, e, t, n);
}
function Tu(e, r) {
  var t = t_(e, e.nodes());
  t = t.slice(0, t.length - 1), gr.forEach(t, function(n) {
    i_(e, r, n);
  });
}
function i_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = bv(e, r, t);
}
function bv(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, gr.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === i, h = r.edge(u).weight;
      if (o += d ? h : -h, o_(e, t, l)) {
        var p = e.edge(t, l).cutvalue;
        o += d ? -p : p;
      }
    }
  }), o;
}
function Ru(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), _v(e, {}, 1, r);
}
function _v(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, gr.forEach(e.neighbors(n), function(o) {
    gr.has(r, o) || (t = _v(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function wv(e) {
  return gr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Iv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, u = !1;
  i.lim > s.lim && (o = s, u = !0);
  var c = gr.filter(r.edges(), function(l) {
    return u === $h(e, e.node(l.v), o) && u !== $h(e, e.node(l.w), o);
  });
  return gr.minBy(c, function(l) {
    return Zb(r, l);
  });
}
function Cv(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Ru(e), Tu(e, r), s_(e, r);
}
function s_(e, r) {
  var t = gr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = r_(e, t);
  n = n.slice(1), gr.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function o_(e, r, t) {
  return e.hasEdge(r, t);
}
function $h(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var u_ = Ht, qv = u_.longestPath, l_ = mv, c_ = a_, d_ = f_;
function f_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      Lh(e);
      break;
    case "tight-tree":
      p_(e);
      break;
    case "longest-path":
      h_(e);
      break;
    default:
      Lh(e);
  }
}
var h_ = qv;
function p_(e) {
  qv(e), l_(e);
}
function Lh(e) {
  c_(e);
}
var ou = Te, v_ = g_;
function g_(e) {
  var r = m_(e);
  ou.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = y_(e, r, a.v, a.w), s = i.path, o = i.lca, u = 0, c = s[u], l = !0; t !== a.w; ) {
      if (n = e.node(t), l) {
        for (; (c = s[u]) !== o && e.node(c).maxRank < n.rank; )
          u++;
        c === o && (l = !1);
      }
      if (!l) {
        for (; u < s.length - 1 && e.node(c = s[u + 1]).minRank <= n.rank; )
          u++;
        c = s[u];
      }
      e.setParent(t, c), t = e.successors(t)[0];
    }
  });
}
function y_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > s || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    i.push(u);
  return { path: a.concat(i.reverse()), lca: c };
}
function m_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    ou.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return ou.forEach(e.children(), n), r;
}
var vr = Te, uu = We, b_ = {
  run: __,
  cleanup: C_
};
function __(e) {
  var r = uu.addDummyNode(e, "root", {}, "_root"), t = w_(e), n = vr.max(vr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, vr.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = I_(e) + 1;
  vr.forEach(e.children(), function(s) {
    Ev(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function Ev(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var u = uu.addBorderNode(e, "_bt"), c = uu.addBorderNode(e, "_bb"), l = e.node(s);
  e.setParent(u, s), l.borderTop = u, e.setParent(c, s), l.borderBottom = c, vr.forEach(o, function(d) {
    Ev(e, r, t, n, a, i, d);
    var h = e.node(d), p = h.borderTop ? h.borderTop : d, y = h.borderBottom ? h.borderBottom : d, v = h.borderTop ? n : 2 * n, m = p !== y ? 1 : a - i[s] + 1;
    e.setEdge(u, p, {
      weight: v,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(y, c, {
      weight: v,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, u, { weight: 0, minlen: a + i[s] });
}
function w_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && vr.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return vr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function I_(e) {
  return vr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function C_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, vr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Ho = Te, q_ = We, E_ = S_;
function S_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Ho.forEach(n, r), Ho.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        jh(e, "borderLeft", "_bl", t, a, i), jh(e, "borderRight", "_br", t, a, i);
    }
  }
  Ho.forEach(e.children(), r);
}
function jh(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], u = q_.addDummyNode(e, "border", s, t);
  a[r][i] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var lr = Te, x_ = {
  adjust: T_,
  undo: R_
};
function T_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Sv(e);
}
function R_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && k_(e), (r === "lr" || r === "rl") && (A_(e), Sv(e));
}
function Sv(e) {
  lr.forEach(e.nodes(), function(r) {
    Fh(e.node(r));
  }), lr.forEach(e.edges(), function(r) {
    Fh(e.edge(r));
  });
}
function Fh(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function k_(e) {
  lr.forEach(e.nodes(), function(r) {
    Wo(e.node(r));
  }), lr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    lr.forEach(t.points, Wo), lr.has(t, "y") && Wo(t);
  });
}
function Wo(e) {
  e.y = -e.y;
}
function A_(e) {
  lr.forEach(e.nodes(), function(r) {
    Qo(e.node(r));
  }), lr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    lr.forEach(t.points, Qo), lr.has(t, "x") && Qo(t);
  });
}
function Qo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var hr = Te, P_ = O_;
function O_(e) {
  var r = {}, t = hr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = hr.max(hr.map(t, function(o) {
    return e.node(o).rank;
  })), a = hr.map(hr.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!hr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), hr.forEach(e.successors(o), i);
    }
  }
  var s = hr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return hr.forEach(s, i), a;
}
var Cr = Te, N_ = D_;
function D_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += M_(e, r[n - 1], r[n]);
  return t;
}
function M_(e, r, t) {
  for (var n = Cr.zipObject(
    t,
    Cr.map(t, function(c, l) {
      return l;
    })
  ), a = Cr.flatten(Cr.map(r, function(c) {
    return Cr.sortBy(Cr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = Cr.map(new Array(s), function() {
    return 0;
  }), u = 0;
  return Cr.forEach(a.forEach(function(c) {
    var l = c.pos + i;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var zh = Te, $_ = L_;
function L_(e, r) {
  return zh.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = zh.reduce(n, function(i, s) {
        var o = e.edge(s), u = e.node(s.v);
        return {
          sum: i.sum + o.weight * u.order,
          weight: i.weight + o.weight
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
var Xe = Te, j_ = F_;
function F_(e, r) {
  var t = {};
  Xe.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    Xe.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), Xe.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !Xe.isUndefined(i) && !Xe.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = Xe.filter(t, function(a) {
    return !a.indegree;
  });
  return z_(n);
}
function z_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (Xe.isUndefined(s.barycenter) || Xe.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && G_(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), Xe.forEach(a.in.reverse(), t(a)), Xe.forEach(a.out, n(a));
  }
  return Xe.map(
    Xe.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return Xe.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function G_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var tt = Te, B_ = We, U_ = K_;
function K_(e, r) {
  var t = B_.partition(e, function(l) {
    return tt.has(l, "barycenter");
  }), n = t.lhs, a = tt.sortBy(t.rhs, function(l) {
    return -l.i;
  }), i = [], s = 0, o = 0, u = 0;
  n.sort(V_(!!r)), u = Gh(i, a, u), tt.forEach(n, function(l) {
    u += l.vs.length, i.push(l.vs), s += l.barycenter * l.weight, o += l.weight, u = Gh(i, a, u);
  });
  var c = { vs: tt.flatten(i, !0) };
  return o && (c.barycenter = s / o, c.weight = o), c;
}
function Gh(e, r, t) {
  for (var n; r.length && (n = tt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function V_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Er = Te, H_ = $_, W_ = j_, Q_ = U_, Y_ = xv;
function xv(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, u = {};
  s && (a = Er.filter(a, function(y) {
    return y !== s && y !== o;
  }));
  var c = H_(e, a);
  Er.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = xv(e, y.v, t, n);
      u[y.v] = v, Er.has(v, "barycenter") && X_(y, v);
    }
  });
  var l = W_(c, t);
  J_(l, u);
  var d = Q_(l, n);
  if (s && (d.vs = Er.flatten([s, d.vs, o], !0), e.predecessors(s).length)) {
    var h = e.node(e.predecessors(s)[0]), p = e.node(e.predecessors(o)[0]);
    Er.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + h.order + p.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function J_(e, r) {
  Er.forEach(e, function(t) {
    t.vs = Er.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function X_(e, r) {
  Er.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var nt = Te, Z_ = or.Graph, ew = rw;
function rw(e, r, t) {
  var n = tw(e), a = new Z_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return nt.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), nt.forEach(e[t](i), function(u) {
      var c = u.v === i ? u.w : u.v, l = a.edge(c, i), d = nt.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, i, { weight: e.edge(u).weight + d });
    }), nt.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function tw(e) {
  for (var r; e.hasNode(r = nt.uniqueId("_root")); ) ;
  return r;
}
var nw = Te, aw = iw;
function iw(e, r, t) {
  var n = {}, a;
  nw.forEach(t, function(i) {
    for (var s = e.parent(i), o, u; s; ) {
      if (o = e.parent(s), o ? (u = n[o], n[o] = s) : (u = a, a = s), u && u !== s) {
        r.setEdge(u, s);
        return;
      }
      s = o;
    }
  });
}
var xr = Te, sw = P_, ow = N_, uw = Y_, lw = ew, cw = aw, dw = or.Graph, Bh = We, fw = hw;
function hw(e) {
  var r = Bh.maxRank(e), t = Uh(e, xr.range(1, r + 1), "inEdges"), n = Uh(e, xr.range(r - 1, -1, -1), "outEdges"), a = sw(e);
  Kh(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, u = 0; u < 4; ++o, ++u) {
    pw(o % 2 ? t : n, o % 4 >= 2), a = Bh.buildLayerMatrix(e);
    var c = ow(e, a);
    c < i && (u = 0, s = xr.cloneDeep(a), i = c);
  }
  Kh(e, s);
}
function Uh(e, r, t) {
  return xr.map(r, function(n) {
    return lw(e, n, t);
  });
}
function pw(e, r) {
  var t = new dw();
  xr.forEach(e, function(n) {
    var a = n.graph().root, i = uw(n, a, t, r);
    xr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), cw(n, t, i.vs);
  });
}
function Kh(e, r) {
  xr.forEach(r, function(t) {
    xr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var te = Te, vw = or.Graph, gw = We, yw = {
  positionX: Tw
};
function mw(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, u = a.length, c = te.last(i);
    return te.forEach(i, function(l, d) {
      var h = _w(e, l), p = h ? e.node(h).order : u;
      (h || l === c) && (te.forEach(i.slice(o, d + 1), function(y) {
        te.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), S = m.order;
          (S < s || p < S) && !(m.dummy && e.node(y).dummy) && Tv(t, v, y);
        });
      }), o = d + 1, s = p);
    }), i;
  }
  return te.reduce(r, n), t;
}
function bw(e, r) {
  var t = {};
  function n(i, s, o, u, c) {
    var l;
    te.forEach(te.range(s, o), function(d) {
      l = i[d], e.node(l).dummy && te.forEach(e.predecessors(l), function(h) {
        var p = e.node(h);
        p.dummy && (p.order < u || p.order > c) && Tv(t, h, l);
      });
    });
  }
  function a(i, s) {
    var o = -1, u, c = 0;
    return te.forEach(s, function(l, d) {
      if (e.node(l).dummy === "border") {
        var h = e.predecessors(l);
        h.length && (u = e.node(h[0]).order, n(s, c, d, o, u), c = d, o = u);
      }
      n(s, c, s.length, u, i.length);
    }), s;
  }
  return te.reduce(r, a), t;
}
function _w(e, r) {
  if (e.node(r).dummy)
    return te.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Tv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function ww(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return te.has(e[r], t);
}
function Iw(e, r, t, n) {
  var a = {}, i = {}, s = {};
  return te.forEach(r, function(o) {
    te.forEach(o, function(u, c) {
      a[u] = u, i[u] = u, s[u] = c;
    });
  }), te.forEach(r, function(o) {
    var u = -1;
    te.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = te.sortBy(l, function(v) {
          return s[v];
        });
        for (var d = (l.length - 1) / 2, h = Math.floor(d), p = Math.ceil(d); h <= p; ++h) {
          var y = l[h];
          i[c] === c && u < s[y] && !ww(t, c, y) && (i[y] = c, i[c] = a[c] = a[y], u = s[y]);
        }
      }
    });
  }), { root: a, align: i };
}
function Cw(e, r, t, n, a) {
  var i = {}, s = qw(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function u(d, h) {
    for (var p = s.nodes(), y = p.pop(), v = {}; y; )
      v[y] ? d(y) : (v[y] = !0, p.push(y), p = p.concat(h(y))), y = p.pop();
  }
  function c(d) {
    i[d] = s.inEdges(d).reduce(function(h, p) {
      return Math.max(h, i[p.v] + s.edge(p));
    }, 0);
  }
  function l(d) {
    var h = s.outEdges(d).reduce(function(y, v) {
      return Math.min(y, i[v.w] - s.edge(v));
    }, Number.POSITIVE_INFINITY), p = e.node(d);
    h !== Number.POSITIVE_INFINITY && p.borderType !== o && (i[d] = Math.max(i[d], h));
  }
  return u(c, s.predecessors.bind(s)), u(l, s.successors.bind(s)), te.forEach(n, function(d) {
    i[d] = i[t[d]];
  }), i;
}
function qw(e, r, t, n) {
  var a = new vw(), i = e.graph(), s = Rw(i.nodesep, i.edgesep, n);
  return te.forEach(r, function(o) {
    var u;
    te.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], h = a.edge(d, l);
        a.setEdge(d, l, Math.max(s(e, c, u), h || 0));
      }
      u = c;
    });
  }), a;
}
function Ew(e, r) {
  return te.minBy(te.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return te.forIn(t, function(i, s) {
      var o = kw(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function Sw(e, r) {
  var t = te.values(r), n = te.min(t), a = te.max(t);
  te.forEach(["u", "d"], function(i) {
    te.forEach(["l", "r"], function(s) {
      var o = i + s, u = e[o], c;
      if (u !== r) {
        var l = te.values(u);
        c = s === "l" ? n - te.min(l) : a - te.max(l), c && (e[o] = te.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function xw(e, r) {
  return te.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = te.sortBy(te.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function Tw(e) {
  var r = gw.buildLayerMatrix(e), t = te.merge(
    mw(e, r),
    bw(e, r)
  ), n = {}, a;
  te.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : te.values(r).reverse(), te.forEach(["l", "r"], function(o) {
      o === "r" && (a = te.map(a, function(d) {
        return te.values(d).reverse();
      }));
      var u = (s === "u" ? e.predecessors : e.successors).bind(e), c = Iw(e, a, t, u), l = Cw(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = te.mapValues(l, function(d) {
        return -d;
      })), n[s + o] = l;
    });
  });
  var i = Ew(e, n);
  return Sw(n, i), xw(n, e.graph().align);
}
function Rw(e, r, t) {
  return function(n, a, i) {
    var s = n.node(a), o = n.node(i), u = 0, c;
    if (u += s.width / 2, te.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          c = -s.width / 2;
          break;
        case "r":
          c = s.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (s.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, te.has(o, "labelpos"))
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
function kw(e, r) {
  return e.node(r).width;
}
var at = Te, Rv = We, Aw = yw.positionX, Pw = Ow;
function Ow(e) {
  e = Rv.asNonCompoundGraph(e), Nw(e), at.forEach(Aw(e), function(r, t) {
    e.node(t).x = r;
  });
}
function Nw(e) {
  var r = Rv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  at.forEach(r, function(a) {
    var i = at.max(at.map(a, function(s) {
      return e.node(s).height;
    }));
    at.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var ue = Te, Vh = qb, Hh = zb, Dw = d_, Mw = We.normalizeRanks, $w = v_, Lw = We.removeEmptyRanks, Wh = b_, jw = E_, Qh = x_, Fw = fw, zw = Pw, Tr = We, Gw = or.Graph, Bw = Uw;
function Uw(e, r) {
  var t = r && r.debugTiming ? Tr.time : Tr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return r1(e);
    });
    t("  runLayout", function() {
      Kw(n, t);
    }), t("  updateInputGraph", function() {
      Vw(e, n);
    });
  });
}
function Kw(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    t1(e);
  }), r("    removeSelfEdges", function() {
    d1(e);
  }), r("    acyclic", function() {
    Vh.run(e);
  }), r("    nestingGraph.run", function() {
    Wh.run(e);
  }), r("    rank", function() {
    Dw(Tr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    n1(e);
  }), r("    removeEmptyRanks", function() {
    Lw(e);
  }), r("    nestingGraph.cleanup", function() {
    Wh.cleanup(e);
  }), r("    normalizeRanks", function() {
    Mw(e);
  }), r("    assignRankMinMax", function() {
    a1(e);
  }), r("    removeEdgeLabelProxies", function() {
    i1(e);
  }), r("    normalize.run", function() {
    Hh.run(e);
  }), r("    parentDummyChains", function() {
    $w(e);
  }), r("    addBorderSegments", function() {
    jw(e);
  }), r("    order", function() {
    Fw(e);
  }), r("    insertSelfEdges", function() {
    f1(e);
  }), r("    adjustCoordinateSystem", function() {
    Qh.adjust(e);
  }), r("    position", function() {
    zw(e);
  }), r("    positionSelfEdges", function() {
    h1(e);
  }), r("    removeBorderNodes", function() {
    c1(e);
  }), r("    normalize.undo", function() {
    Hh.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    u1(e);
  }), r("    undoCoordinateSystem", function() {
    Qh.undo(e);
  }), r("    translateGraph", function() {
    s1(e);
  }), r("    assignNodeIntersects", function() {
    o1(e);
  }), r("    reversePoints", function() {
    l1(e);
  }), r("    acyclic.undo", function() {
    Vh.undo(e);
  });
}
function Vw(e, r) {
  ue.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), ue.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, ue.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var Hw = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], Ww = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, Qw = ["acyclicer", "ranker", "rankdir", "align"], Yw = ["width", "height"], Jw = { width: 0, height: 0 }, Xw = ["minlen", "weight", "width", "height", "labeloffset"], Zw = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, e1 = ["labelpos"];
function r1(e) {
  var r = new Gw({ multigraph: !0, compound: !0 }), t = Jo(e.graph());
  return r.setGraph(ue.merge(
    {},
    Ww,
    Yo(t, Hw),
    ue.pick(t, Qw)
  )), ue.forEach(e.nodes(), function(n) {
    var a = Jo(e.node(n));
    r.setNode(n, ue.defaults(Yo(a, Yw), Jw)), r.setParent(n, e.parent(n));
  }), ue.forEach(e.edges(), function(n) {
    var a = Jo(e.edge(n));
    r.setEdge(n, ue.merge(
      {},
      Zw,
      Yo(a, Xw),
      ue.pick(a, e1)
    ));
  }), r;
}
function t1(e) {
  var r = e.graph();
  r.ranksep /= 2, ue.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function n1(e) {
  ue.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Tr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function a1(e) {
  var r = 0;
  ue.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = ue.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function i1(e) {
  ue.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function s1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, h = c.width, p = c.height;
    r = Math.min(r, l - h / 2), t = Math.max(t, l + h / 2), n = Math.min(n, d - p / 2), a = Math.max(a, d + p / 2);
  }
  ue.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), ue.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ue.has(l, "x") && u(l);
  }), r -= s, n -= o, ue.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), ue.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    ue.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), ue.has(l, "x") && (l.x -= r), ue.has(l, "y") && (l.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function o1(e) {
  ue.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(Tr.intersectRect(n, i)), t.points.push(Tr.intersectRect(a, s));
  });
}
function u1(e) {
  ue.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (ue.has(t, "x"))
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
function l1(e) {
  ue.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function c1(e) {
  ue.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(ue.last(t.borderLeft)), s = e.node(ue.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), ue.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function d1(e) {
  ue.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function f1(e) {
  var r = Tr.buildLayerMatrix(e);
  ue.forEach(r, function(t) {
    var n = 0;
    ue.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, ue.forEach(s.selfEdges, function(o) {
        Tr.addDummyNode(e, "selfedge", {
          width: o.label.width,
          height: o.label.height,
          rank: s.rank,
          order: i + ++n,
          e: o.e,
          label: o.label
        }, "_se");
      }), delete s.selfEdges;
    });
  });
}
function h1(e) {
  ue.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    if (t.dummy === "selfedge") {
      var n = e.node(t.e.v), a = n.x + n.width / 2, i = n.y, s = t.x - a, o = n.height / 2;
      e.setEdge(t.e, t.label), e.removeNode(r), t.label.points = [
        { x: a + 2 * s / 3, y: i - o },
        { x: a + 5 * s / 6, y: i - o },
        { x: a + s, y: i },
        { x: a + 5 * s / 6, y: i + o },
        { x: a + 2 * s / 3, y: i + o }
      ], t.label.x = t.x, t.label.y = t.y;
    }
  });
}
function Yo(e, r) {
  return ue.mapValues(ue.pick(e, r), Number);
}
function Jo(e) {
  var r = {};
  return ue.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var mt = Te, p1 = We, v1 = or.Graph, g1 = {
  debugOrdering: y1
};
function y1(e) {
  var r = p1.buildLayerMatrix(e), t = new v1({ compound: !0, multigraph: !0 }).setGraph({});
  return mt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), mt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), mt.forEach(r, function(n, a) {
    var i = "layer" + a;
    t.setNode(i, { rank: "same" }), mt.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var m1 = "0.8.5", b1 = {
  graphlib: or,
  layout: Bw,
  debug: g1,
  util: {
    time: We.time,
    notime: We.notime
  },
  version: m1
};
const Yh = /* @__PURE__ */ Cg(b1), it = 148, st = 46, ku = 80, Au = 44;
function _1(e) {
  if (e.nodes.length === 0) return e;
  const r = new Yh.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: it, height: st });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Yh.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - it / 2), y: Math.round(a.y - st / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const kv = (e, r) => Math.abs(e.x - r.x) < it + ku && Math.abs(e.y - r.y) < st + Au;
function Jh(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => kv({ x: i, y: s }, u)) && o++ < 200; )
      i += it + ku, i > 2400 && (i = 80, s += st + Au);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function Xo(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => kv(n, i)) && a++ < 200; )
    n = { x: n.x + it + ku, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + st + Au });
  return n;
}
const { Header: w1, Content: I1 } = Dv;
function C1({ ctx: e }) {
  var Ar, ht;
  const [r, t] = Mv.useMessage(), [n, a] = C([]), [i, s] = C([]), [o, u] = C([]), [c, l] = C([]), [d, h] = C(""), [p, y] = C(1), [v, m] = C(!0), [S, O] = C([]), [I, D] = C(() => It()), [z, b] = C([]), x = z[0] ?? null, [N, H] = C(null), [B, F] = C([]), [X, ne] = C(!1), [ie, j] = C(!0), [ee, K] = C(!1), [A, J] = C(!1), [k, q] = C(0), E = Le([]), V = Le([]), W = Le(null), ye = Le([]), _e = Le(null), [qe, br] = C(null), [Wr, dr] = C({}), [_r, nr] = C(!1), [jr, ur] = C(!1), de = Le(1), je = Le(e);
  je.current = e;
  const le = Le(I.trigger);
  xe(() => {
    le.current = I.trigger;
  }, [I.trigger]), xe(() => {
    let w = !0;
    const R = je.current.hubQuery;
    return Promise.allSettled([
      R("industrial/nodes"),
      R("industrial/workflows"),
      R("industrial/resources")
    ]).then(async ([Z, re, ae]) => {
      var Ne;
      if (!w) return;
      const oe = [];
      if (Z.status === "fulfilled" ? a(lp(Z.value)) : oe.push(`节点描述: ${String(Z.reason)}`), re.status === "fulfilled") {
        const pe = fp(re.value);
        s(pe);
        const fe = new URLSearchParams(window.location.search).get("workflowId"), Ee = fe && pe.some((Je) => Je.workflowId === fe) ? fe : (Ne = pe[0]) == null ? void 0 : Ne.workflowId;
        Ee && Me(Ee);
      } else oe.push(`工作流: ${String(re.reason)}`);
      if (ae.status === "fulfilled") {
        const pe = cp(ae.value);
        l(pe);
        const fe = pe.map((Ee) => Ee.id);
        u(fe), h((Ee) => Ee || fe[0] || "");
      } else oe.push(`资源: ${String(ae.reason)}`);
      O(oe);
      try {
        const pe = await je.current.hubQuery("industrial/file-samples");
        w && dr((pe == null ? void 0 : pe.data) ?? pe ?? {});
      } catch {
      }
    }).finally(() => {
      w && m(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const ve = qr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), Be = I.nodes.find((w) => w.id === x) ?? null, we = L((w) => {
    const R = w.filter(Boolean);
    b(R), H(null), R.length && K(!0);
  }, []), Qe = L(async (w, R, Z) => {
    ne(!0);
    try {
      return await He().api.hubCommand(w, R), r.success(Z), !0;
    } catch (re) {
      return r.error(`${w} failed: ${re instanceof Error ? re.message : String(re)}`), !1;
    } finally {
      ne(!1);
    }
  }, [r]), Me = L(async (w) => {
    try {
      const R = await e.hubQuery("industrial/workflow-definitions"), re = (Ge(R) ?? []).find((pe) => {
        const fe = pe;
        return String((fe == null ? void 0 : fe.workflowId) ?? "") === w;
      }), ae = re === void 0 ? { ...It(w), name: w } : Uu(re), oe = Jh(ae);
      D(oe), E.current = [], V.current = [], q((pe) => pe + 1), y(Number(oe.layout.lookbackDays ?? 1) || 1);
      const Ne = ae.nodes.map((pe) => /^n(\d+)$/.exec(pe.id)).filter(Boolean).reduce((pe, fe) => Math.max(pe, Number(fe[1])), 0);
      de.current = Ne + 1, b([]), H(null), br(null), K(!1), F([]), J(!1);
    } catch (R) {
      r.error(`加载工作流失败: ${R instanceof Error ? R.message : String(R)}`);
    }
  }, [e, r]);
  xe(() => {
    I.workflowId && F(zu(I, ve, new Set(c.map((w) => w.id))));
  }, [ve, I, c]);
  const ke = L(async () => {
    try {
      const w = yg(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      br(w);
    } catch {
    }
  }, [e]), Ke = L(async () => {
    var Z;
    const w = new Set(I.resourceReferences ?? []);
    for (const re of I.nodes)
      for (const ae of ["resourceId", "targetResourceId"]) {
        const oe = (Z = re.config) == null ? void 0 : Z[ae];
        typeof oe == "string" && oe.trim() && w.add(oe.trim());
      }
    const R = {
      ...I,
      trigger: le.current,
      resourceReferences: [...w],
      layout: { ...I.layout, lookbackDays: p }
    };
    await Qe("industrial/save-workflow", R, "已保存") && (D(R), J(!1));
  }, [Qe, I, p]), wr = L(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Qe("industrial/publish-workflow", { workflowId: I.workflowId }, "已发布") && await ke();
  }, [Qe, I.workflowId, A, r, ke]), er = L(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Qe(
      "industrial/run-workflow",
      { workflowId: I.workflowId, resourceId: d },
      "采集已启动"
    ) && await ke();
  }, [Qe, I.workflowId, A, r, ke, d]), he = L((w) => {
    w !== I && (E.current.length >= 50 && E.current.shift(), E.current.push(I), V.current = [], q((R) => R + 1), D(w), J(!0));
  }, [I]), Ye = L(() => {
    const w = E.current.pop();
    w && (V.current.push(I), D(w), J(!0), q((R) => R + 1));
  }, [I]), se = L(() => {
    const w = V.current.pop();
    w && (E.current.push(I), D(w), J(!0), q((R) => R + 1));
  }, [I]), Ve = L(() => {
    if (N) {
      const w = I.edges.findIndex((R) => ap(R) === N);
      w >= 0 && he(rn(I, w)), H(null);
      return;
    }
    z.length && (he(z.reduce((w, R) => en(w, R), I)), we([]));
  }, [he, I, we, N, z]), me = L((w) => {
    const R = w === "duplicate" ? I.nodes.filter((ae) => z.includes(ae.id)) : ye.current;
    if (!R.length) return;
    let Z = I;
    const re = [];
    for (const ae of R) {
      const oe = ir(ve, ae.type);
      if (!oe) continue;
      const Ne = `n${de.current++}`, pe = Xo(Z, ae.x + 40, ae.y + 40);
      Z = { ...Z, nodes: [
        ...Z.nodes,
        { ...Zt(oe, Ne, pe.x, pe.y), config: { ...ae.config } }
      ] }, re.push(Ne);
    }
    re.length && (he(Z), we(re));
  }, [ve, he, I, we, z]);
  xe(() => {
    const w = (R) => {
      const Z = R.target;
      if (Z && /INPUT|TEXTAREA|SELECT/.test(Z.tagName)) return;
      const re = R.key.toLowerCase(), ae = R.ctrlKey || R.metaKey;
      if (ae && re === "z") {
        R.preventDefault(), R.shiftKey ? se() : Ye();
        return;
      }
      if (ae && re === "y") {
        R.preventDefault(), se();
        return;
      }
      if (R.key === "Escape") {
        we([]), H(null);
        return;
      }
      if (R.key === "Delete" || R.key === "Backspace") {
        R.preventDefault(), Ve();
        return;
      }
      if (ae && re === "a") {
        R.preventDefault(), we(I.nodes.map((oe) => oe.id));
        return;
      }
      if (ae && re === "c") {
        ye.current = I.nodes.filter((oe) => z.includes(oe.id));
        return;
      }
      if (ae && re === "d") {
        R.preventDefault(), me("duplicate");
        return;
      }
      if (ae && re === "v") {
        R.preventDefault(), me("paste");
        return;
      }
      if (z.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(R.key)) {
        R.preventDefault();
        const oe = ae ? 10 : 1, Ne = R.key === "ArrowLeft" ? -oe : R.key === "ArrowRight" ? oe : 0, pe = R.key === "ArrowUp" ? -oe : R.key === "ArrowDown" ? oe : 0, fe = Object.fromEntries(I.nodes.filter((Ee) => z.includes(Ee.id)).map((Ee) => [Ee.id, { x: Ee.x + Ne, y: Ee.y + pe }]));
        he(tn(I, fe));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [me, he, I, Ve, se, we, z, Ye]);
  const Re = L(() => {
    var R, Z;
    const w = qe == null ? void 0 : qe.nodes.find((re) => !!re.error || /fail|error|interrupted/i.test(re.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!I.nodes.some((re) => re.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (Z = (R = W.current) == null ? void 0 : R.focusElement) == null || Z.call(R, w.nodeId), we([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [I.nodes, qe, r, we]), $e = L(() => {
    he(_1(I)), requestAnimationFrame(() => {
      var w, R;
      return (R = (w = W.current) == null ? void 0 : w.fitView) == null ? void 0 : R.call(w, { when: "always" });
    });
  }, [he, I]), Oe = L((w, R, Z) => {
    const re = ir(ve, w);
    if (!re) return;
    const ae = `n${de.current++}`, oe = Xo(I, R, Z);
    he({ ...I, nodes: [...I.nodes, Zt(re, ae, oe.x, oe.y)] }), we([ae]), F([]);
  }, [ve, he, I, we]), kr = L((w) => {
    const R = de.current - 1;
    Oe(w, 80 + R % 3 * 190, 80 + Math.floor(R / 3) * 130);
  }, [Oe]), fr = L((w, R) => {
    const Z = I.nodes.find((Je) => Je.id === w), re = I.nodes.find((Je) => Je.id === R);
    if (!Z || !re)
      return r.warning("连线失败：端点不在画布上"), null;
    const ae = ir(ve, Z.type), oe = ir(ve, re.type);
    if (!ae || !oe) return null;
    let Ne = Z, pe = re, fe = pt(ae, oe);
    if (!fe) {
      const Je = pt(oe, ae);
      if (!Je)
        return r.warning(`端口类型不兼容：${ae.name} → ${oe.name}`), null;
      Ne = re, pe = Z, fe = Je;
    }
    const Ee = Kv(I, {
      source: Ne.id,
      sourcePort: fe.sourcePort,
      target: pe.id,
      targetPort: fe.targetPort
    }, ve);
    return Ee.issue ? (r.warning(`${Ee.issue.code}: ${Ee.issue.message}`), F((Je) => [...Je, Ee.issue]), null) : Ee.definition === I ? (r.info("这条连线已经存在"), null) : (he(Ee.definition), fe);
  }, [ve, he, I, r]), Wt = L(() => {
    const w = zu(I, ve, new Set(o));
    F(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), K(!0));
  }, [I, ve, o, r]), Qt = L((w) => {
    he(en(I, w)), z.includes(w) && we(z.filter((R) => R !== w));
  }, [he, I, we, z]), Ir = L((w) => {
    const R = I.nodes.find((oe) => oe.id === w);
    if (!R) return;
    const Z = ir(ve, R.type);
    if (!Z) return;
    const re = `n${de.current++}`, ae = Xo(I, R.x + 40, R.y + 40);
    he({ ...I, nodes: [
      ...I.nodes,
      { ...Zt(Z, re, ae.x, ae.y), config: { ...R.config } }
    ] }), we([re]);
  }, [ve, he, I, we]), Yt = L((w) => {
    const R = I.edges.findIndex((Z) => `e:${Z.source}:${Z.sourcePort}>${Z.target}:${Z.targetPort}` === w);
    R >= 0 && he(rn(I, R));
  }, [he, I]), Jt = L((w, R) => {
    const Z = I.nodes.find((fe) => fe.id === R.source), re = I.nodes.find((fe) => fe.id === R.target), ae = Z && ir(ve, Z.type), oe = re && ir(ve, re.type);
    if (!ae || !oe) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ne = R;
    const pe = pt(ae, oe);
    if (pe)
      Ne = { ...R, sourcePort: pe.sourcePort, targetPort: pe.targetPort };
    else {
      const fe = pt(oe, ae);
      if (!fe) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ne = {
        source: R.target,
        sourcePort: fe.sourcePort,
        target: R.source,
        targetPort: fe.targetPort
      };
    }
    if (I.edges.some((fe, Ee) => Ee !== w && op(fe, Ne))) {
      r.info("这条连线已经存在");
      return;
    }
    he({
      ...I,
      edges: I.edges.map((fe, Ee) => Ee === w ? Ne : fe)
    });
  }, [ve, he, I, r]), Qr = L(() => {
    if (z.length < 2) return;
    const w = I.nodes.find((R) => R.id === x);
    w && he(tn(
      I,
      Object.fromEntries(z.map((R) => [R, { x: w.x, y: w.y }]))
    ));
  }, [he, I, x, z]), ft = L(() => {
    const w = {
      ...I,
      trigger: le.current,
      resourceReferences: I.resourceReferences ?? [],
      layout: { ...I.layout, lookbackDays: p }
    }, R = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), Z = document.createElement("a");
    Z.href = R, Z.download = `${I.workflowId || "workflow"}.json`, Z.click(), URL.revokeObjectURL(R), r.success("设计图 JSON 已导出");
  }, [p, I, r]), Fr = L(async (w) => {
    if (w)
      try {
        const R = Jh(Uu(JSON.parse(await w.text())));
        le.current = R.trigger, D(R), E.current = [], V.current = [], q((Z) => Z + 1), y(Number(R.layout.lookbackDays ?? 1) || 1), we([]), H(null), F([]), J(!0), r.success("设计图已导入，请检查后保存");
      } catch (R) {
        r.error(`图导入失败: ${R instanceof Error ? R.message : String(R)}`);
      }
  }, [r, we]);
  return v ? /* @__PURE__ */ f(rp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ T("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ T(w1, { className: "industrial-header", children: [
      /* @__PURE__ */ T("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(G.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(G.Text, { type: "secondary", children: I.name || I.workflowId }),
        A && /* @__PURE__ */ f(Ze, { color: "orange", children: "未保存" }),
        qe && /* @__PURE__ */ f(Ze, { color: qe.error ? "error" : "success", children: qe.status })
      ] }),
      /* @__PURE__ */ T("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": ie,
            onClick: () => j((w) => !w),
            children: ie ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => K((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "open-trigger", onClick: () => nr(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ur(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: E.current.length === 0,
            onClick: Ye,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: V.current.length === 0,
            onClick: se,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: z.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: Qr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(qe != null && qe.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Re,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-auto-layout", onClick: $e, children: "自动布局" }),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-export", onClick: ft, children: "导出图" }),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = _e.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: _e,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var R;
              Fr((R = w.target.files) == null ? void 0 : R[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-fit",
            title: "缩放并容纳所有节点",
            onClick: () => {
              var w, R;
              return (R = (w = W.current) == null ? void 0 : w.fitView) == null ? void 0 : R.call(w, { when: "always" });
            },
            children: "适应画布"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-center",
            title: "保持当前缩放并把画布居中",
            onClick: () => {
              var w, R;
              return (R = (w = W.current) == null ? void 0 : w.fitCenter) == null ? void 0 : R.call(w);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ T(Q, { size: 4, children: [
          /* @__PURE__ */ f($, { size: "small", loading: X, onClick: () => void Ke(), children: "保存" }),
          /* @__PURE__ */ f($, { size: "small", onClick: Wt, children: "校验" }),
          /* @__PURE__ */ f($, { size: "small", loading: X, onClick: () => void wr(), children: "发布" }),
          /* @__PURE__ */ f($, { size: "small", type: "primary", loading: X, onClick: () => void er(), children: "运行" })
        ] }),
        /* @__PURE__ */ T(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (w) => h(w.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((w) => /* @__PURE__ */ f("option", { value: w, children: w }, w))
            ]
          }
        ),
        /* @__PURE__ */ f(
          wt,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: p,
            onChange: (w) => {
              y(Number(w) || 1), J(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ T(I1, { className: `industrial-body${ie ? "" : " industrial-body--collapsed"}`, children: [
      ie ? /* @__PURE__ */ T("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ f(
          Fe,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: I.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void Me(w),
            options: i.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ f(Bv, { descriptors: n, loading: !1, onAdd: kr })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f($, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ T("section", { className: "industrial-center", children: [
        S.length > 0 && /* @__PURE__ */ f(
          De,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: S.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Gv,
          {
            definition: I,
            catalog: ve,
            selectedId: x,
            selectedIds: z,
            execution: qe,
            onSelect: (w) => we(w ? [w] : []),
            onDropNode: Oe,
            onCreateEdge: fr,
            onPositions: (w) => he(tn(I, w)),
            onSelectIds: (w) => we(w),
            onGraphReady: (w) => {
              W.current = w;
            },
            onSelectEdge: (w) => H(w),
            onDeleteNodeById: Qt,
            onDuplicateNode: Ir,
            onDeleteEdgeById: Yt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ T(
      Nv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: ee,
        mask: !1,
        getContainer: !1,
        onClose: () => K(!1),
        children: [
          qe && /* @__PURE__ */ f(
            De,
            {
              style: { marginBottom: 12 },
              type: qe.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${qe.status}`,
              description: /* @__PURE__ */ T(Q, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                qe.error && /* @__PURE__ */ f("span", { children: qe.error }),
                qe.executed.length > 0 && /* @__PURE__ */ T("span", { children: [
                  "已执行节点: ",
                  qe.executed.join(", ")
                ] }),
                qe.nodes.length > 0 && /* @__PURE__ */ f(
                  ze,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: qe.nodes,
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
          /* @__PURE__ */ f(
            tg,
            {
              node: Be,
              descriptor: Be ? ir(ve, Be.type) ?? null : null,
              nodes: I.nodes,
              edges: I.edges,
              catalog: ve,
              resources: c,
              issues: B,
              onApplyConfig: (w) => {
                x && he(Hv(I, x, w));
              },
              onDeleteNode: () => {
                x && he(en(I, x)), we([]);
              },
              onDeleteEdge: (w) => he(rn(I, w)),
              onCreateEdge: (w, R) => void fr(w, R),
              onUpdateEdge: Jt,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: Be ? Wr[String(((Ar = Be.config) == null ? void 0 : Ar.resourceId) ?? ((ht = Be.config) == null ? void 0 : ht.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => we([w])
            }
          )
        ]
      }
    ),
    _r && /* @__PURE__ */ f(
      _g,
      {
        open: _r,
        onClose: () => nr(!1),
        trigger: I.trigger,
        resourceIds: o,
        workflowId: I.workflowId,
        ctx: e,
        onSave: (w) => {
          le.current = w, he({ ...I, trigger: w });
        }
      }
    ),
    jr && /* @__PURE__ */ f(
      Ig,
      {
        open: jr,
        onClose: () => ur(!1),
        ctx: e,
        workflowId: I.workflowId,
        resourceId: d,
        lookbackDays: p
      }
    )
  ] });
}
function q1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(!1), [s, o] = C(""), [u, c] = C(null), [l, d] = C(!1), h = L(async () => {
    try {
      n(fp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    h();
  }, [h]);
  const p = L(async () => {
    var m;
    const v = s.trim();
    if (!v) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const O = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...It(O),
        name: v,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await h(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(O)}`);
    } catch (S) {
      c(S instanceof Error ? S.message : String(S));
    } finally {
      d(!1);
    }
  }, [r, h, s]), y = L((v) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(v)}`);
  }, [r]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ T(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: () => i(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(G.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (v) => /* @__PURE__ */ f($, { type: "link", style: { padding: 0 }, onClick: () => y(v), children: v })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Or,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => i(!1),
        onOk: () => void p(),
        children: /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(G.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (v) => o(v.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(G.Text, { type: "danger", children: u })
        ] })
      }
    )
  ] });
}
const Yr = {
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
}, E1 = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], bt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, Xh = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function S1(e) {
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
function x1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(Yr), [l, d] = C(!1), [h, p] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, x, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(dg(b)), i(hp(x)), o(fg(N));
    } catch (b) {
      p(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    m();
  }, [m]);
  const S = L((b) => {
    const x = (...N) => {
      for (const H of N) {
        const B = b.config[H];
        if (B != null && String(B).trim()) return String(B);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: bt[b.type] ?? b.provider,
      root: x("root", "path"),
      host: x("server", "host", "dataSource", "data_source"),
      database: x("database", "initialCatalog", "initial_catalog", "path"),
      port: x("port"),
      table: x("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), d(!0);
  }, []), O = L(async () => {
    const b = u.id.trim();
    if (!b) {
      p("请输入资源 ID");
      return;
    }
    v(!0), p(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: b,
        name: u.name || b,
        type: u.type,
        provider: bt[u.type] ?? "manual",
        config: S1(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((x) => x.filter((N) => N.resourceId !== b)), d(!1), c(Yr), await m();
    } catch (x) {
      p(x instanceof Error ? x.message : String(x));
    } finally {
      v(!1);
    }
  }, [r, u, m]), I = L(async (b) => {
    p(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (x) {
      p(x instanceof Error ? x.message : String(x));
    }
    await m();
  }, [r, m]), D = L(async (b) => {
    p(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (x) {
      p(x instanceof Error ? x.message : String(x));
    }
  }, [r, m]), z = new Map(s.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ T(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ T(Q, { children: [
        /* @__PURE__ */ f($, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f($, { type: "primary", onClick: () => {
          const b = Xh[Yr.type] ?? {};
          c({ ...Yr, ...b, provider: bt[Yr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    h && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: h }),
    /* @__PURE__ */ f(
      ze,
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
            render: (b, x) => {
              const N = z.get(x.id);
              return N ? /* @__PURE__ */ f(G.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, x) => /* @__PURE__ */ T(Q, { size: 4, children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => void I(x.id), children: "测试连接" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => S(x), children: "编辑" }),
              /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void D(x.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Or,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void O(),
        children: /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (b) => c({ ...u, id: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (b) => c({ ...u, name: b.target.value })
            }
          ),
          /* @__PURE__ */ f(G.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(Q, { wrap: !0, children: E1.map((b) => /* @__PURE__ */ f(
            $,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const x = Xh[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: bt[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...x
                });
              },
              children: b.label
            },
            b.value
          )) }),
          (u.type === "filesystem.local" || u.type === "filesystem.unc") && /* @__PURE__ */ f(
            U,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (b) => c({ ...u, root: b.target.value })
            }
          ),
          u.type === "ftp" && /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              U,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ T(Q, { children: [
              /* @__PURE__ */ f(
                U,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: u.port,
                  onChange: (b) => c({ ...u, port: b.target.value })
                }
              ),
              /* @__PURE__ */ f(
                U,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "远端目录，例如 /incoming",
                  value: u.root,
                  onChange: (b) => c({ ...u, root: b.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ f(
              Fe,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                value: u.config.encryption ?? "explicit",
                onChange: (b) => {
                  const x = b === "implicit" && (!u.port || u.port === "21") ? "990" : b !== "implicit" && u.port === "990" ? "21" : u.port;
                  c({
                    ...u,
                    port: x,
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
            /* @__PURE__ */ f(
              Gr,
              {
                "aria-label": "允许无效证书",
                checked: u.config.allowInvalidCertificate === "true",
                onChange: (b) => c({
                  ...u,
                  config: { ...u.config, allowInvalidCertificate: b ? "true" : "false" }
                })
              }
            ),
            /* @__PURE__ */ f(G.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ T(Q, { children: [
            /* @__PURE__ */ f(
              U,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              U,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (b) => c({ ...u, database: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              U,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (b) => c({ ...u, port: b.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ f(
            U,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (b) => c({ ...u, database: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Fe,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ T(Q, { children: [
            /* @__PURE__ */ f(
              Gr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ f(G.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const Zo = ["username-password", "domain-account", "api-token"];
function T1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(Zo), [s, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [h, p] = C(Zo[0]), [y, v] = C(""), [m, S] = C(""), [O, I] = C(""), [D, z] = C(""), [b, x] = C(""), [N, H] = C(!1), [B, F] = C(null), [X, ne] = C(!1), ie = L(async () => {
    try {
      n(hp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), E = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      E.length && i(E.map((V) => V.kind));
    } catch (q) {
      F(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    ie();
  }, [ie]);
  const j = L(() => {
    c(""), d(""), p(Zo[0]), v(""), S(""), I(""), z(""), x(""), H(!1), F(null);
  }, []), ee = L(() => {
    j(), o(!0);
  }, [j]), K = L((q) => {
    j(), c(q.id), d(q.name), a.includes(q.kind) && p(q.kind), H(!0), o(!0);
  }, [a, j]), A = L(() => b.trim() ? b.trim() : h === "api-token" ? D.trim() ? JSON.stringify({ token: D.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(h === "domain-account" ? { username: y.trim(), password: m.trim(), domain: O.trim() } : { username: y.trim(), password: m.trim() }), [O, h, m, b, D, y]), J = L(async () => {
    if (!u.trim()) {
      F("请输入凭证 ID");
      return;
    }
    const q = A();
    if (!q) {
      F("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ne(!0), F(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: q }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: h, secret: q }), o(!1), await ie();
    } catch (E) {
      F(E instanceof Error ? E.message : String(E));
    } finally {
      ne(!1);
    }
  }, [A, r, u, h, ie, l, N, b]), k = L(async (q) => {
    F(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: q.id }), await ie();
    } catch (E) {
      F(E instanceof Error ? E.message : String(E));
    }
  }, [r, ie]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ T(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: ee, children: "新建凭证" })
    ] }),
    B && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: B }),
    /* @__PURE__ */ f(
      ze,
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
            render: (q, E) => /* @__PURE__ */ T(Q, { children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => K(E), children: "轮换" }),
              /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void k(E), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Or,
      {
        open: s,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: X,
        onCancel: () => o(!1),
        onOk: () => void J(),
        children: /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: N,
              onChange: (q) => c(q.target.value)
            }
          ),
          !N && /* @__PURE__ */ f(
            U,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (q) => d(q.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Fe,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: h,
              onChange: (q) => p(q),
              options: a.map((q) => ({ value: q, label: q }))
            }
          ),
          h === "api-token" ? /* @__PURE__ */ f(
            U.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: D,
              onChange: (q) => z(q.target.value)
            }
          ) : /* @__PURE__ */ T(Sr, { children: [
            /* @__PURE__ */ f(
              U,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (q) => v(q.target.value)
              }
            ),
            /* @__PURE__ */ f(
              U.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (q) => S(q.target.value)
              }
            ),
            h === "domain-account" && /* @__PURE__ */ f(
              U,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: O,
                onChange: (q) => I(q.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            U.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (q) => x(q.target.value)
            }
          ),
          B && /* @__PURE__ */ f(G.Text, { type: "danger", children: B })
        ] })
      }
    )
  ] });
}
const Zh = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function R1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(null), [l, d] = C(null), [h, p] = C(!1), y = L(async () => {
    try {
      const m = gg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/execution-center"));
      n(m.runs), i(m.deliveries);
    } catch (m) {
      c(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    y();
  }, [y]);
  const v = L(async (m) => {
    p(!0), c(null), d(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: m.id,
        targetId: m.targetId
      }), d(`已提交目标 ${m.targetId} 的重试`), await y();
    } catch (S) {
      c(S instanceof Error ? S.message : String(S));
    } finally {
      p(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    u && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: u }),
    l && /* @__PURE__ */ f(De, { type: "success", showIcon: !0, message: l }),
    s && /* @__PURE__ */ T(Q, { children: [
      /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        s,
        " 的运行"
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: s ? t.filter((m) => m.workflowId === s) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(Ze, { color: Zh(m), children: m }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (m) => m ?? "—" },
          { title: "错误", dataIndex: "error", render: (m) => m ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (m) => /* @__PURE__ */ f(Ze, { color: Zh(m), children: m }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (m, S) => S.diagnosis ? /* @__PURE__ */ T(Q, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(G.Text, { children: S.diagnosis.message }),
              /* @__PURE__ */ f(G.Text, { type: "secondary", children: S.diagnosis.action })
            ] }) : S.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (m, S) => /* @__PURE__ */ f(
              $,
              {
                size: "small",
                disabled: h || S.status !== "Failed" && S.status !== "Interrupted",
                onClick: () => void v(S),
                children: "重试此目标"
              }
            )
          }
        ]
      }
    )
  ] });
}
function k1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), s = L(async () => {
    try {
      n(vg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-details")));
    } catch (u) {
      i(u instanceof Error ? u.message : String(u));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    s();
  }, [s]);
  const o = (u) => /* @__PURE__ */ f(
    ze,
    {
      rowKey: "id",
      dataSource: u.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (c) => /* @__PURE__ */ f(Ze, { children: c }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (c, l) => `${l.accepted} / ${l.rejected} / ${l.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (c, l) => l.diagnosis ? /* @__PURE__ */ T(Q, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(G.Text, { children: l.diagnosis.message }),
            /* @__PURE__ */ f(G.Text, { type: "secondary", children: l.diagnosis.action }),
            l.error && /* @__PURE__ */ f(G.Text, { type: "secondary", children: l.error })
          ] }) : l.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    a && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: a }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        expandable: { expandedRowRender: o },
        columns: [
          { title: "文件", dataIndex: "path" },
          { title: "源日期", dataIndex: "sourceDate" },
          { title: "状态", dataIndex: "status" },
          { title: "大小", dataIndex: "length", render: (u) => `${u} B` },
          {
            title: "目标数",
            key: "targets",
            render: (u, c) => c.deliveries.length
          }
        ]
      }
    )
  ] });
}
const eu = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, A1 = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function P1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C(null), [l, d] = C(""), [h, p] = C(""), [y, v] = C(), [m, S] = C(""), [O, I] = C(!0), [D, z] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, x] = C(null), N = L(async () => {
    try {
      n(eu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(eu(await r.hubQuery("industrial/resources"))), o(eu(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      x(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    N();
  }, [N]);
  const H = L(() => {
    c({ id: A1(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), p(""), v(void 0), S(""), I(!0), x(null);
  }, []), B = L((j) => {
    c(j), d(j.name), p(j.endpoint), v(j.credentialId ?? void 0), S(j.group ?? ""), I(j.enabled), x(null);
  }, []), F = L(async () => {
    if (u) {
      if (!l.trim()) {
        x("请输入设备名称");
        return;
      }
      x(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: h.trim(),
          credentialId: y ?? null,
          enabled: O,
          group: m.trim() || null
        }), c(null), await N();
      } catch (j) {
        x(j instanceof Error ? j.message : String(j));
      }
    }
  }, [r, y, u, h, O, m, N, l]), X = L(async (j) => {
    x(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: j.id }), await N();
    } catch (ee) {
      x(ee instanceof Error ? ee.message : String(ee));
    }
  }, [r, N]), ne = L(async (j, ee) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: j.id,
        name: j.name,
        endpoint: j.endpoint,
        credentialId: j.credentialId,
        enabled: ee
      }), await N();
    } catch (K) {
      x(K instanceof Error ? K.message : String(K));
    }
  }, [r, N]), ie = L(async (j, ee) => {
    x(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: j.id,
        machineId: ee || null
      }), await N();
    } catch (K) {
      x(K instanceof Error ? K.message : String(K));
    }
  }, [r, N]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ T(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: H, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(G.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: b }),
    D && /* @__PURE__ */ T(Q, { children: [
      /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        D
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => z(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: D ? t.filter((j) => j.id === D) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (j) => j || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (j) => {
              var ee;
              return ((ee = s.find((K) => K.id === j)) == null ? void 0 : ee.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (j, ee) => /* @__PURE__ */ f(
              Gr,
              {
                "aria-label": `设备 ${ee.name} 启用`,
                checked: j,
                onChange: (K) => void ne(ee, K)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, ee) => /* @__PURE__ */ T(Q, { children: [
            /* @__PURE__ */ f($, { size: "small", onClick: () => B(ee), children: "编辑" }),
            /* @__PURE__ */ f(
              $,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(ee.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void X(ee), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      ze,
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
            render: (j, ee) => /* @__PURE__ */ f(
              Fe,
              {
                "aria-label": `资源 ${ee.name} 的设备`,
                style: { width: 220 },
                value: ee.machineId ?? void 0,
                allowClear: !0,
                onChange: (K) => void ie(ee, K ?? ""),
                options: t.map((K) => ({ value: K.id, label: K.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Or,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void F(),
        children: /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (j) => d(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: m,
              onChange: (j) => S(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: h,
              onChange: (j) => p(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Fe,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: y,
              onChange: (j) => v(j),
              options: s.map((j) => ({
                value: j.id,
                label: `${j.name} (${j.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const O1 = ["filesystem.local", "filesystem.unc"], N1 = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function D1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [h, p] = C([]), [y, v] = C(null), [m, S] = C(!1);
  xe(() => {
    (async () => {
      try {
        n(cp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), i(lp(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const O = t.filter((b) => O1.includes(b.type)), I = t.filter((b) => N1.some((x) => b.type === x.split(".")[1])), D = qr(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), z = L(async () => {
    var b;
    if (!s.trim()) {
      v("请输入任务名称");
      return;
    }
    if (!u) {
      v("请选择数据来源");
      return;
    }
    if (h.length === 0) {
      v("请至少选择一个目标");
      return;
    }
    S(!0), v(null);
    try {
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, B = `industrial.${t.find((A) => A.id === u).type}`, F = `industrial.reader.${l}`, X = (A, J, k, q, E) => ({ id: A, type: J, config: E, x: k, y: q }), ne = (A, J) => {
        var E, V;
        const k = D.get(j[A]), q = D.get(j[J]);
        return {
          source: A,
          sourcePort: ((E = k.outputs[0]) == null ? void 0 : E.name) ?? "output",
          target: J,
          targetPort: ((V = q.inputs[0]) == null ? void 0 : V.name) ?? "input"
        };
      }, ie = [
        X("src", B, 80, 120, { resourceId: u }),
        X("read", F, 280, 120, {}),
        ...h.map((A, J) => X(
          `sink${J + 1}`,
          `industrial.sink.${t.find((k) => k.id === A).type}`,
          500,
          80 + J * 120,
          { targetResourceId: A }
        ))
      ], j = Object.fromEntries(ie.map((A) => [A.id, A.type])), ee = [ne("src", "read"), ...h.map((A, J) => ne("read", `sink${J + 1}`))], K = {
        ...It(N),
        name: s.trim(),
        nodes: ie,
        edges: ee,
        resourceReferences: [u, ...h],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", K), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(N)}`);
    } catch (x) {
      v(x instanceof Error ? x.message : String(x));
    } finally {
      S(!1);
    }
  }, [r, l, D, s, t, u, h]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(G.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      U,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: s,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ T(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (b) => c(b),
          options: O.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": "数据格式",
          style: { width: 160 },
          value: l,
          onChange: (b) => d(b),
          options: ["csv", "excel", "json"].map((b) => ({ value: b, label: b.toUpperCase() }))
        }
      )
    ] }),
    /* @__PURE__ */ f(
      "select",
      {
        "aria-label": "目标资源 ID 列表",
        multiple: !0,
        style: { width: 420, minHeight: 72 },
        value: h,
        onChange: (b) => p(Array.from(b.target.selectedOptions).map((x) => x.value)),
        children: I.map((b) => /* @__PURE__ */ T("option", { value: b.id, children: [
          b.name,
          " (",
          b.type,
          ")"
        ] }, b.id))
      }
    ),
    /* @__PURE__ */ f($, { type: "primary", loading: m, onClick: () => void z(), children: "创建并发布" })
  ] });
}
const M1 = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, $1 = () => ({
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
function L1({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, i] = C(null), [s, o] = C(""), [u, c] = C(""), [l, d] = C(""), [h, p] = C(""), [y, v] = C("0"), [m, S] = C(""), [O, I] = C(""), [D, z] = C(""), [b, x] = C(""), [N, H] = C(null), [B, F] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [X, ne] = C(null), ie = L(async () => {
    try {
      n(M1(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (A) {
      ne(A instanceof Error ? A.message : String(A));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    ie();
  }, [ie]);
  const j = L((A) => {
    const J = A ? { ...A } : $1();
    i(J), H(null), o(Object.entries(J.mapping ?? {}).map(([q, E]) => `${q}=${E}`).join(",")), c((J.requiredFields ?? []).join(",")), d((J.metadataRules ?? []).map((q) => `${q.from}|${q.pattern}|${q.key}|${q.required}`).join(`
`));
    const k = J.readerOptions;
    p(((k == null ? void 0 : k.extensions) ?? []).join(",")), v(String((k == null ? void 0 : k.skipLines) ?? 0)), S((k == null ? void 0 : k.commentPrefix) ?? ""), I(Object.entries((k == null ? void 0 : k.columnMap) ?? {}).map(([q, E]) => `${q}=${E}`).join(",")), z(((k == null ? void 0 : k.contentMetadataRules) ?? []).map((q) => `${q.pattern}|${q.key}|${q.required}`).join(`
`)), ne(null);
  }, []), ee = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        ne("请输入配置名称");
        return;
      }
      ne(null);
      try {
        const A = {};
        for (const E of s.split(/[,;]/)) {
          const [V, W] = E.split("=").map((ye) => ye == null ? void 0 : ye.trim());
          V && W && (A[V] = W);
        }
        const J = l.split(/\r?\n/).map((E) => E.split("|")).filter((E) => E.length >= 3 && E[0].trim() && E[1].trim() && E[2].trim()).map((E, V) => {
          var ye;
          const W = E[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (_e) {
            throw new Error(`元数据规则第 ${V + 1} 行正则无效：${_e instanceof Error ? _e.message : String(_e)}`);
          }
          return {
            from: E[0].trim(),
            pattern: W,
            key: E[2].trim(),
            required: ((ye = E[3]) == null ? void 0 : ye.trim()) !== "false"
          };
        }), k = {};
        for (const E of O.split(/[,;]/)) {
          const [V, W] = E.split("=").map((ye) => ye == null ? void 0 : ye.trim());
          V && W && (k[V] = W);
        }
        const q = D.split(/\r?\n/).map((E) => E.split("|")).filter((E) => E.length >= 2 && E[0].trim() && E[1].trim()).map((E, V) => {
          var ye;
          const W = E[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(W);
          } catch (_e) {
            throw new Error(`内容元数据规则第 ${V + 1} 行正则无效：${_e instanceof Error ? _e.message : String(_e)}`);
          }
          return { pattern: W, key: E[1].trim(), required: ((ye = E[2]) == null ? void 0 : ye.trim()) !== "false" };
        });
        await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: A,
          required: u.split(/[,;]/).map((E) => E.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: J,
          reader: {
            extensions: h.split(/[,;]/).map((E) => E.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: k,
            contentMetadataRules: q
          }
        }), i(null), await ie();
      } catch (A) {
        ne(A instanceof Error ? A.message : String(A));
      }
    }
  }, [
    m,
    O,
    D,
    r,
    a,
    h,
    ie,
    s,
    l,
    u,
    y
  ]), K = L(async () => {
    if (a) {
      ne(null), H(null);
      try {
        const A = {};
        for (const q of O.split(/[,;]/)) {
          const [E, V] = q.split("=").map((W) => W == null ? void 0 : W.trim());
          E && V && (A[E] = V);
        }
        const J = D.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var V;
          const E = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(E);
          } catch (W) {
            throw new Error(`内容元数据规则正则无效：${W instanceof Error ? W.message : String(W)}`);
          }
          return { pattern: E, key: q[1].trim(), required: ((V = q[2]) == null ? void 0 : V.trim()) !== "false" };
        }), k = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: k,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: A,
          contentMetadataRules: J
        }), H(await r.hubQuery(`industrial/preview-result/${k}`));
      } catch (A) {
        ne(A instanceof Error ? A.message : String(A));
      }
    }
  }, [O, m, D, r, a, b, y]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ T(Q, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    X && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: X }),
    B && /* @__PURE__ */ T(Q, { children: [
      /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        B
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => F(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: B ? t.filter((A) => A.id === B) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (A, J) => /* @__PURE__ */ f($, { size: "small", onClick: () => j(J), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      Or,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void ee(),
        children: a && /* @__PURE__ */ T(Q, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (A) => i({ ...a, name: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (A) => i({ ...a, fileNamePattern: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (A) => i({ ...a, format: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (A) => i({ ...a, delimiter: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (A) => i({ ...a, encoding: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Gr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (A) => i({ ...a, hasHeader: A })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: s,
              onChange: (A) => o(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (A) => c(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (A) => i({ ...a, directoryPattern: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (A) => i({ ...a, datePattern: A.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Gr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (A) => i({ ...a, flat: A })
            }
          ),
          /* @__PURE__ */ f(
            U.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (A) => d(A.target.value)
            }
          ),
          /* @__PURE__ */ f(G.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: h,
              onChange: (A) => p(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: y,
              onChange: (A) => v(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: m,
              onChange: (A) => S(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: O,
              onChange: (A) => I(A.target.value)
            }
          ),
          /* @__PURE__ */ f(
            U.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: D,
              onChange: (A) => z(A.target.value)
            }
          ),
          /* @__PURE__ */ f(G.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ f(
            U.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: b,
              onChange: (A) => x(A.target.value)
            }
          ),
          /* @__PURE__ */ f($, { size: "small", onClick: () => void K(), children: "试解析样本" }),
          N && /* @__PURE__ */ T("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              N.count,
              " 行，告警 ",
              N.warnings
            ] }),
            /* @__PURE__ */ f(
              ze,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((A, J) => ({ ...A, __index: J })),
                columns: [...new Set((N.records ?? []).flatMap((A) => Object.keys(A)))].filter((A) => A !== "__index").map((A) => ({ title: A, dataIndex: A, key: A }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const _t = (e) => {
  const r = Ge(e);
  return Array.isArray(r) ? r : [];
}, j1 = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
});
function F1({ block: e, ctx: r }) {
  var Pu, Ou, Nu, Du, Mu;
  const [t, n] = C([]), [a, i] = C([]), [s, o] = C([]), [u, c] = C([]), [l, d] = C([]), [h, p] = C([]), [y, v] = C(), [m, S] = C(1), [O, I] = C("resource-{machine}"), [D, z] = C([]), [b, x] = C(""), [N, H] = C(""), [B, F] = C(null), [X, ne] = C(""), [ie, j] = C(""), [ee, K] = C(null), [A, J] = C("manual"), [k, q] = C(""), [E, V] = C(""), [W, ye] = C(""), [_e, qe] = C(""), [br, Wr] = C(""), [dr, _r] = C(""), [nr, jr] = C(null), [ur, de] = C(null), [je, le] = C(null), [ve, Be] = C(1), [we, Qe] = C(""), [Me, ke] = C(""), [Ke, wr] = C(), [er, he] = C(), [Ye, se] = C(null), [Ve, me] = C(!1), Re = L(async () => {
    try {
      n(_t(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings")));
      const g = _t(await r.hubQuery("industrial/machines"));
      i(g), d((P) => P.filter((Y) => g.some((be) => be.id === Y))), o(_t(await r.hubQuery("industrial/file-profiles"))), c(_t(await r.hubQuery("industrial/workflows")));
      try {
        K(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  xe(() => {
    Re();
  }, [Re]), xe(() => {
    const g = new URLSearchParams(window.location.search).get("machineId");
    g && d((P) => P.includes(g) ? P : [...P, g]);
  }, []);
  const $e = (g, P) => `${g}:${P}`, Oe = qr(
    () => l.flatMap((g) => h.map((P) => $e(g, P))),
    [l, h]
  ), kr = qr(
    () => new Set(dr.split(/[,\n;]/).map((g) => g.trim()).filter(Boolean)),
    [dr]
  ), fr = qr(
    () => new Set(Oe.filter((g) => !kr.has(g))),
    [Oe, kr]
  ), Wt = qr(
    () => [...new Set(a.map((g) => g.group).filter(Boolean))].sort(),
    [a]
  ), Qt = qr(
    () => a.filter((g) => l.includes(g.id) && (!Me || g.group === Me)),
    [Me, l, a]
  ), Ir = L((g) => {
    const P = [...kr].filter((be) => !Oe.includes(be)), Y = Oe.filter((be) => !g.has(be));
    _r([.../* @__PURE__ */ new Set([...P, ...Y])].join(","));
  }, [Oe, kr]), Yt = L((g, P) => {
    const Y = new Set(fr), be = $e(g, P);
    Y.has(be) ? Y.delete(be) : Y.add(be), Ir(Y);
  }, [fr, Ir]), Jt = L(() => {
    if (!Ke || !er || Ke === er) return;
    const g = new Set(fr);
    for (const P of h)
      fr.has($e(Ke, P)) ? g.add($e(er, P)) : g.delete($e(er, P));
    Ir(g);
  }, [Ke, er, h, fr, Ir]), Qr = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ft = () => {
    if (A !== "schedule") return null;
    const g = k.trim().split(/\s+/).filter(Boolean);
    if (g.length < 5 || g.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      E.trim() && new Intl.DateTimeFormat("en-US", { timeZone: E.trim() });
    } catch {
      return `无效的时区：${E}`;
    }
    return null;
  }, Fr = L(() => ({
    machineIds: l,
    fileProfileIds: h,
    workflowId: y,
    workflowVersion: m,
    sourceResourcePattern: O,
    targetResourceIds: D,
    triggerKind: A,
    cron: k || null,
    timezone: E || null,
    parameters: Object.fromEntries(br.split(";").map((g) => g.split("=")).filter((g) => g.length === 2 && g[0].trim() && g[1].trim()).map((g) => [g[0].trim(), g[1].trim()])),
    exclusions: dr.split(/[,\n;]/).map((g) => g.trim()).filter(Boolean)
  }), [k, dr, l, h, br, O, D, E, A, m, y]), Ar = L(async (g) => {
    const P = Qr();
    await r.hubCommand("industrial/preview-bindings", { ...g, requestId: P });
    const Y = await r.hubQuery(`industrial/preview-result/${P}`);
    return jr(Y), Y;
  }, [r]), ht = L(async () => {
    var Y, be, ar;
    if (!y || l.length === 0 || h.length === 0 || D.length === 0) {
      se("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const g = ft();
    if (g) {
      se(g);
      return;
    }
    const P = Fr();
    me(!0), se(null);
    try {
      const Ie = await Ar(P);
      if ((((Y = Ie == null ? void 0 : Ie.errors) == null ? void 0 : Y.length) ?? 0) > 0 || (((be = Ie == null ? void 0 : Ie.missing) == null ? void 0 : be.length) ?? 0) > 0 || (((ar = Ie == null ? void 0 : Ie.conflicts) == null ? void 0 : ar.length) ?? 0) > 0) {
        se("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((Ie == null ? void 0 : Ie.create) ?? 0) === 0) {
        se("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      await r.hubCommand("industrial/create-bindings", P), await Re();
    } catch (Ie) {
      se(Ie instanceof Error ? Ie.message : String(Ie));
    } finally {
      me(!1);
    }
  }, [Fr, r, Re, l, h, Ar, D, y]), w = L(async (g, P) => {
    me(!0), se(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: g.id, enabled: P }), await Re();
    } catch (Y) {
      se(Y instanceof Error ? Y.message : String(Y));
    } finally {
      me(!1);
    }
  }, [r, Re]), R = L(async (g, P) => {
    me(!0), se(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: g.id,
        lookbackDays: P
      }), K(await r.hubQuery("industrial/binding-status"));
    } catch (Y) {
      se(Y instanceof Error ? Y.message : String(Y));
    } finally {
      me(!1);
    }
  }, [r]), Z = L(async () => {
    me(!0), se(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: W }), ye(""), await Re();
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [r, Re, W]), re = L(async () => {
    me(!0), se(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: _e }), qe(""), await Re();
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [r, Re, _e]), ae = L(async (g, P) => {
    if (P) {
      me(!0), se(null);
      try {
        const Y = g === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${g}`;
        await r.hubCommand(Y, { xlsx: await j1(P) }), await Re();
      } catch (Y) {
        se(Y instanceof Error ? Y.message : String(Y));
      } finally {
        me(!1);
      }
    }
  }, [r, Re]), oe = L(async () => {
    const g = ft();
    if (g) {
      se(g);
      return;
    }
    me(!0), se(null);
    try {
      await Ar(Fr());
    } catch (P) {
      se(P instanceof Error ? P.message : String(P));
    } finally {
      me(!1);
    }
  }, [Fr, Ar]), Ne = L(async () => {
    me(!0), se(null);
    try {
      const g = Qr();
      await r.hubCommand("industrial/preview-import", { csv: _e, requestId: g }), de(await r.hubQuery(`industrial/preview-result/${g}`));
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [r, _e]), pe = L(async () => {
    me(!0), se(null);
    try {
      const g = t.filter((P) => P.workflowId === y).map((P) => P.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: g, version: ve }), await Re();
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [t, r, Re, ve, y]), fe = L(async () => {
    me(!0), se(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: b }), x(""), await Re();
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [r, b, Re]), Ee = L(async () => {
    se(null);
    try {
      const g = await r.hubQuery("industrial/export-config"), P = (g == null ? void 0 : g.data) ?? g, Y = JSON.stringify(P, null, 2);
      H(Y), F(P);
      const be = new Blob([Y], { type: "application/json" }), ar = window.URL.createObjectURL(be), Ie = document.createElement("a");
      Ie.href = ar, Ie.download = `gocordis-industrial-config-v${(P == null ? void 0 : P.formatVersion) ?? 1}.json`, Ie.click(), window.URL.revokeObjectURL(ar);
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    }
  }, [r]), Je = (g) => {
    const P = {};
    for (const Y of g.split(/[\n,;]/)) {
      const [be, ar] = Y.split("=").map((Ie) => Ie == null ? void 0 : Ie.trim());
      be && ar && (P[be] = ar);
    }
    return P;
  }, Av = L(async (g) => {
    if (g) {
      se(null);
      try {
        const P = await g.text();
        H(P), F(JSON.parse(P));
      } catch (P) {
        se(P instanceof Error ? P.message : String(P));
      }
    }
  }, []), Pv = L(async () => {
    me(!0), se(null), le(null);
    try {
      const g = JSON.parse(N), P = Je(X), Y = Je(ie);
      Object.keys(P).length > 0 && (g.resourceMap = { ...g.resourceMap ?? {}, ...P }), Object.keys(Y).length > 0 && (g.credentialMap = { ...g.credentialMap ?? {}, ...Y });
      const be = Qr();
      await r.hubCommand("industrial/import-config", { ...g, requestId: be }), le(await r.hubQuery(`industrial/preview-result/${be}`)), await Re();
    } catch (g) {
      se(g instanceof Error ? g.message : String(g));
    } finally {
      me(!1);
    }
  }, [r, ie, Re, N, X]);
  return /* @__PURE__ */ T(Q, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(G.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    Ye && /* @__PURE__ */ f(De, { type: "error", showIcon: !0, message: Ye }),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "1. 选择设备与格式关系" }),
    /* @__PURE__ */ f(G.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ T(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: Me || void 0,
          style: { width: 200 },
          onChange: (g) => ke(g ?? ""),
          options: Wt.map((g) => ({ value: g, label: g }))
        }
      ),
      /* @__PURE__ */ f($, { size: "small", disabled: !Me, onClick: () => ke(""), children: "清除分组" }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => Ir(new Set(Oe)), children: "全选关系" }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => Ir(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: Ke,
          onChange: (g) => wr(g),
          options: l.map((g) => {
            var P;
            return { value: g, label: ((P = a.find((Y) => Y.id === g)) == null ? void 0 : P.name) ?? g };
          })
        }
      ),
      /* @__PURE__ */ f(
        Fe,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: er,
          onChange: (g) => he(g),
          options: l.map((g) => {
            var P;
            return { value: g, label: ((P = a.find((Y) => Y.id === g)) == null ? void 0 : P.name) ?? g };
          })
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          disabled: !Ke || !er || Ke === er,
          onClick: Jt,
          children: "复制设备关系"
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ T("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ T("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        h.map((g) => {
          var P;
          return /* @__PURE__ */ f("th", { style: { padding: 4 }, children: ((P = s.find((Y) => Y.id === g)) == null ? void 0 : P.name) ?? g }, g);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: Qt.map((g) => /* @__PURE__ */ T("tr", { "data-testid": `relation-row-${g.id}`, children: [
        /* @__PURE__ */ T("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          g.name,
          " ",
          /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
            "(",
            g.group || "未分组",
            ")"
          ] })
        ] }),
        h.map((P) => {
          var ar;
          const Y = $e(g.id, P), be = fr.has(Y);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${g.name} 使用 ${((ar = s.find((Ie) => Ie.id === P)) == null ? void 0 : ar.name) ?? P}`,
              checked: be,
              onChange: () => Yt(g.id, P)
            }
          ) }, P);
        })
      ] }, g.id)) })
    ] }) }),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "2. 采集流程与参数" }),
    /* @__PURE__ */ T("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：直接编辑工作流 ID、模板版本、来源资源模板等字段" }),
      /* @__PURE__ */ T(Q, { wrap: !0, children: [
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "工作流 ID",
            placeholder: "工作流 ID",
            value: y ?? "",
            onChange: (g) => v(g.target.value)
          }
        ),
        /* @__PURE__ */ f(
          wt,
          {
            "aria-label": "模板版本",
            min: 1,
            value: m,
            onChange: (g) => S(Number(g) || 1)
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "机台 ID 列表",
            placeholder: "机台 ID，逗号分隔",
            value: l.join(","),
            onChange: (g) => d(g.target.value.split(",").map((P) => P.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "文件配置 ID 列表",
            placeholder: "文件配置 ID，逗号分隔",
            value: h.join(","),
            onChange: (g) => p(g.target.value.split(",").map((P) => P.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "目标资源 ID 列表",
            placeholder: "目标资源 ID，逗号分隔",
            value: D.join(","),
            onChange: (g) => z(g.target.value.split(",").map((P) => P.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ T(
          "select",
          {
            "aria-label": "绑定触发策略",
            value: A,
            onChange: (g) => J(g.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "manual", children: "手动" }),
              /* @__PURE__ */ f("option", { value: "schedule", children: "定时" })
            ]
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "绑定 Cron",
            placeholder: "cron（定时策略）",
            value: k,
            onChange: (g) => q(g.target.value)
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "绑定时区",
            placeholder: "时区（可选，如 Asia/Shanghai）",
            value: E,
            onChange: (g) => V(g.target.value)
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "来源资源模板",
            placeholder: "来源资源模板，{machine} 占位符",
            value: O,
            onChange: (g) => I(g.target.value)
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "运行参数",
            placeholder: "运行参数，如 lookbackDays=7;shift=day",
            value: br,
            onChange: (g) => Wr(g.target.value)
          }
        ),
        /* @__PURE__ */ f(
          U,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: dr,
            onChange: (g) => _r(g.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "3. 预览并创建" }),
    /* @__PURE__ */ T(Q, { wrap: !0, children: [
      /* @__PURE__ */ f($, { size: "small", onClick: () => d(a.map((g) => g.id)), children: "全选机台" }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => p(s.map((g) => g.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => {
        _r([...kr].filter((g) => !Oe.includes(g)).join(",")), d([]), p([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ T(Q, { wrap: !0, children: [
      /* @__PURE__ */ f($, { type: "primary", loading: Ve, onClick: () => void ht(), children: "生成绑定" }),
      /* @__PURE__ */ f($, { loading: Ve, onClick: () => void oe(), children: "预览绑定" }),
      /* @__PURE__ */ f($, { loading: Ve, onClick: () => void Ne(), children: "预览导入" })
    ] }),
    nr && /* @__PURE__ */ f(
      De,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${nr.total} 组合，创建 ${nr.create}`,
        description: `冲突 ${((Pu = nr.conflicts) == null ? void 0 : Pu.length) ?? 0}；缺失 ${((Ou = nr.missing) == null ? void 0 : Ou.length) ?? 0}；错误 ${((Nu = nr.errors) == null ? void 0 : Nu.length) ?? 0}`
      }
    ),
    ur && /* @__PURE__ */ f(
      De,
      {
        type: (Du = ur.errors) != null && Du.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${ur.valid ?? 0}/${ur.total ?? 0} 行有效`,
        description: (ur.errors ?? []).map((g, P) => /* @__PURE__ */ T("div", { "data-testid": `import-error-row-${g.row}`, children: [
          "第 ",
          g.row,
          " 行：",
          g.message
        ] }, P))
      }
    ),
    /* @__PURE__ */ T(Q, { wrap: !0, children: [
      /* @__PURE__ */ f(
        wt,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: ve,
          onChange: (g) => Be(Number(g) || 1)
        }
      ),
      /* @__PURE__ */ f($, { loading: Ve, onClick: () => void pe(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
    /* @__PURE__ */ f(
      U.TextArea,
      {
        "aria-label": "机台 CSV",
        rows: 4,
        value: b,
        placeholder: "id,name,endpoint,credentialId,group",
        onChange: (g) => x(g.target.value)
      }
    ),
    /* @__PURE__ */ f($, { loading: Ve, onClick: () => void fe(), children: "导入机台" }),
    /* @__PURE__ */ T("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
      /* @__PURE__ */ f(
        U.TextArea,
        {
          "aria-label": "文件配置 CSV",
          rows: 3,
          value: W,
          placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
          onChange: (g) => ye(g.target.value)
        }
      ),
      /* @__PURE__ */ f($, { loading: Ve, onClick: () => void Z(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        U.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: _e,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (g) => qe(g.target.value)
        }
      ),
      /* @__PURE__ */ f($, { loading: Ve, onClick: () => void re(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ T(Q, { wrap: !0, children: [
        /* @__PURE__ */ T("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (g) => {
                var P;
                return void ae("machines", (P = g.target.files) == null ? void 0 : P[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ T("label", { children: [
          "文件配置 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "文件配置 Excel 文件",
              onChange: (g) => {
                var P;
                return void ae("profiles", (P = g.target.files) == null ? void 0 : P[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ T("label", { children: [
          "采集绑定 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "绑定 Excel 文件",
              onChange: (g) => {
                var P;
                return void ae("bindings", (P = g.target.files) == null ? void 0 : P[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ T(Q, { wrap: !0, children: [
        /* @__PURE__ */ f($, { onClick: () => void Ee(), children: "导出配置" }),
        /* @__PURE__ */ f($, { loading: Ve, onClick: () => void Pv(), children: "导入配置" }),
        /* @__PURE__ */ T("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (g) => {
                var P;
                return void Av((P = g.target.files) == null ? void 0 : P[0]);
              }
            }
          )
        ] })
      ] }),
      je && /* @__PURE__ */ f(
        De,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${je.workflows ?? 0} · 机台 ${je.machines ?? 0} · 资源 ${je.resources ?? 0} · 绑定 ${je.bindings ?? 0}`,
          description: je.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : je.message
        }
      ),
      (B == null ? void 0 : B.dependencies) && /* @__PURE__ */ f(
        De,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${B.formatVersion ?? 1} · ${B.dependencies.length} 项依赖`,
          description: B.dependencies.map((g, P) => /* @__PURE__ */ T("div", { children: [
            g.kind,
            ": ",
            g.id,
            g.version ? ` @ ${g.version}` : ""
          ] }, P))
        }
      ),
      /* @__PURE__ */ f(
        U,
        {
          "aria-label": "资源 ID 映射",
          placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
          value: X,
          onChange: (g) => ne(g.target.value)
        }
      ),
      /* @__PURE__ */ f(
        U,
        {
          "aria-label": "凭证别名映射",
          placeholder: "旧凭证ID=新凭证ID",
          value: ie,
          onChange: (g) => j(g.target.value)
        }
      ),
      /* @__PURE__ */ f(
        U.TextArea,
        {
          "aria-label": "配置包",
          rows: 5,
          value: N,
          placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
          onChange: (g) => H(g.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ f(G.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
    /* @__PURE__ */ T(G.Text, { type: "secondary", children: [
      "全局诊断：最近 ",
      ((Mu = ee == null ? void 0 : ee.runs) == null ? void 0 : Mu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((ee == null ? void 0 : ee.deliveries) ?? []).filter((g) => g.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(
      U,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: we,
        onChange: (g) => Qe(g.target.value)
      }
    ),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: t.filter((g) => {
          const P = we.trim().toLocaleLowerCase();
          return P ? [
            g.id,
            g.name,
            g.machineId,
            g.fileProfileId,
            g.workflowId,
            g.workflowVersion,
            g.sourceResourceId,
            ...g.targetResourceIds ?? [],
            ...Object.entries(g.parameters ?? {}).flatMap(([Y, be]) => [Y, String(be)]),
            g.enabled ? "恢复" : "暂停"
          ].some((Y) => String(Y ?? "").toLocaleLowerCase().includes(P)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (g, P) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${P.id}`, children: Object.entries(P.parameters ?? {}).map(([Y, be]) => `${Y}=${be}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (g, P) => /* @__PURE__ */ T(Q, { children: [
            /* @__PURE__ */ f($, { size: "small", onClick: () => void w(P, !P.enabled), children: P.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f($, { size: "small", onClick: () => void R(P, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f($, { size: "small", onClick: () => void R(P, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (g, P) => /* @__PURE__ */ T(Q, { size: 2, children: [
            /* @__PURE__ */ f($, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(P.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f($, { size: "small", onClick: () => {
              window.location.href = `/industrial/machines?machineId=${encodeURIComponent(P.machineId)}`;
            }, children: "设备" }),
            /* @__PURE__ */ f($, { size: "small", onClick: () => {
              window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(P.fileProfileId)}`;
            }, children: "格式" }),
            /* @__PURE__ */ f($, { size: "small", onClick: () => {
              window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(P.workflowId)}`;
            }, children: "诊断" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (g, P) => {
            const Y = ((ee == null ? void 0 : ee.runs) ?? []).filter((be) => be.workflowId === P.workflowId);
            return /* @__PURE__ */ f(G.Text, { style: { fontSize: 11 }, children: Y.length ? `最近运行 ${Y[0].status}` : "暂无运行" });
          } }
        ]
      }
    )
  ] });
}
const z1 = `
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
.industrial-align-guide{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:3;pointer-events:none;padding:3px 9px;border-radius:999px;background:#4d6bfe;color:#fff;font-size:11px}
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
function G1(e) {
  Ov(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = z1, document.head.appendChild(r));
  const t = ({ ctx: i }) => ru(C1, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: u, ctx: c }) => ru(s, { block: u, ctx: c });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", q1),
    n("industrial-resource-console", x1),
    n("industrial-credential-console", T1),
    n("industrial-execution-center", R1),
    n("industrial-file-details", k1),
    n("industrial-machine-console", P1),
    n("industrial-collection-wizard", D1),
    n("industrial-file-profiles", L1),
    n("industrial-binding-console", F1)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  Cg as g,
  G1 as r
};
