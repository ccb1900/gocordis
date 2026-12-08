let ut = null;
function Kv(e) {
  ut = e;
}
function or() {
  if (!ut && typeof globalThis < "u" && (ut = globalThis.__CORDIS_CONSOLE ?? null), !ut)
    throw new Error("[industrial-designer] console facade is not available");
  return ut;
}
const u = (...e) => or().jsxRuntime.jsx(...e), I = (...e) => or().jsxRuntime.jsxs(...e), kr = (e) => or().jsxRuntime.jsx(or().jsxRuntime.Fragment, e), _l = (...e) => or().React.createElement(...e), B = (...e) => or().React.useCallback(...e), $e = (...e) => or().React.useEffect(...e), $r = (...e) => or().React.useMemo(...e), Je = (...e) => or().React.useRef(...e), _ = (...e) => or().React.useState(...e), xe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, i) => a == null ? void 0 : a[i], or().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return _l(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Le = xe("Alert"), E = xe("Button"), _u = xe("Checkbox"), Iu = xe("Collapse"), Cu = xe("Divider"), Vv = xe("Drawer"), Hv = xe("Dropdown"), _r = xe("Empty"), Il = Object.assign(xe("Form"), {
  Item: xe("Form.Item"),
  useForm: (...e) => or().antd.Form.useForm(...e)
}), H = Object.assign(xe("Input"), {
  Number: xe("InputNumber"),
  TextArea: xe("Input.TextArea"),
  Password: xe("Input.Password")
}), zr = xe("InputNumber"), Wv = Object.assign(xe("Layout"), {
  Header: xe("Layout.Header"),
  Content: xe("Layout.Content")
}), pr = xe("Modal"), ge = xe("Select"), G = xe("Space"), Yp = xe("Spin"), yt = xe("Switch"), Be = xe("Table"), Ze = xe("Tag"), Su = xe("Tooltip"), ct = xe("Upload"), N = Object.assign(xe("Typography"), {
  Title: xe("Typography.Title"),
  Text: xe("Typography.Text"),
  Paragraph: xe("Typography.Paragraph")
}), Qv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = or().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Jp = 148, Xp = 46, ku = {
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
}, qu = (e) => ku[e] ?? ku[e.split(".")[0]] ?? "#4d6bfe";
function Zp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Yv(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), i = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((s) => !!s.error || /fail|error|interrupted/i.test(s.status ?? "")).map((s) => s.nodeId));
  return {
    nodes: e.nodes.map((s) => {
      const o = r.get(s.type), l = (o == null ? void 0 : o.category) ?? "General", d = a.has(s.id);
      return {
        id: s.id,
        states: d ? ["__industrial_selected__"] : [],
        data: {
          label: (o == null ? void 0 : o.name) ?? s.type,
          nodeTypeId: s.type,
          category: l,
          icon: (o == null ? void 0 : o.icon) ?? "AppstoreOutlined",
          config: { ...s.config }
        },
        style: {
          x: s.x,
          y: s.y,
          fill: qu(l),
          stroke: i.has(s.id) ? "#ff4d4f" : d ? "#111111" : qu(l),
          lineWidth: i.has(s.id) || d ? 3 : 1.5,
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
    edges: e.edges.map((s) => ({
      id: Zp(s),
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
const dt = 20;
function eg(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const i of e.nodes) {
    if (!r.has(i.id) || n && !n.has(i.id)) continue;
    const s = i.style.x, o = i.style.y;
    typeof s == "number" && typeof o == "number" && (a[i.id] = {
      x: Math.round(s / dt) * dt,
      y: Math.round(o / dt) * dt
    });
  }
  return a;
}
function Jv(e, r) {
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
        size: [Jp, Xp],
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
      { type: "grid-line", size: dt, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: rg()
  };
}
const Xv = "__industrial_drag_target__", Zv = "__industrial_connect_source__", bn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, Tu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), i = a == null ? void 0 : a.style;
  if (typeof (i == null ? void 0 : i.x) != "number" || typeof i.y != "number") return !1;
  const [s, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(s - i.x), d = Math.abs(o - i.y);
  return Math.abs(l - Jp / 2) <= 14 && d <= Xp / 2 + 10;
};
function rg(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const i = Array.isArray(n) ? n : n ? [String(n)] : void 0, s = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = eg(
      { nodes: s },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set(),
      i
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
      enable: (n) => n.targetType === "canvas" || bn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Xv,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !Tu(e, n) && !bn(e, n),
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
      state: Zv,
      enable: (n) => bn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : Tu(e, n) ? (r.armed = !0, !0) : !1,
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
const em = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function rm(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: i,
    onSelect: s,
    onDropNode: o,
    onCreateEdge: l,
    onPositions: d,
    onSelectIds: c,
    onGraphReady: f,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: m,
    onDeleteEdgeById: g
  } = e, y = Je(null), x = Je(null), k = Je(!1), L = Je(!1), j = Je({ armed: !1 }), C = Je(null), [P, F] = _(null), S = Je({ onSelect: s, onDropNode: o, onCreateEdge: l, onPositions: d });
  S.current = { onSelect: s, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const O = a.length ? a : n ? [n] : [], z = $r(
    () => Yv(r, t, O, i),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, i]
  ), K = Je(z);
  K.current = z;
  const re = Je(/* @__PURE__ */ new Set());
  re.current = new Set(r.nodes.map((ne) => ne.id)), $e(() => {
    const ne = (Z) => {
      Z.code === "Space" && !Z.repeat && (L.current = !0);
    }, oe = (Z) => {
      Z.code === "Space" && (L.current = !1);
    }, q = () => {
      L.current = !1;
    };
    return window.addEventListener("keydown", ne), window.addEventListener("keyup", oe), window.addEventListener("blur", q), () => {
      window.removeEventListener("keydown", ne), window.removeEventListener("keyup", oe), window.removeEventListener("blur", q);
    };
  }, []), $e(() => {
    const ne = y.current;
    if (!ne || k.current) return;
    let oe = !1;
    return import("./esm-DnzfPdGb.js").then(({ Graph: q }) => {
      if (oe || !y.current || k.current) return;
      const Z = Jv(K.current, ne), ee = new q({
        ...Z,
        behaviors: rg({
          graph: {
            getNodeData: () => {
              var A;
              return ((A = x.current) == null ? void 0 : A.getNodeData()) ?? [];
            },
            getCanvasByClient: (A) => {
              var ie;
              const V = ((ie = x.current) == null ? void 0 : ie.getCanvasByClient(A)) ?? A;
              return [V[0], V[1]];
            }
          },
          isPanModifier: () => L.current,
          gestureOrigin: () => C.current,
          connectionState: j.current,
          allowedIds: () => re.current,
          onPositions: (A) => S.current.onPositions(A),
          onSelectIds: (A) => c == null ? void 0 : c(A),
          onCreateEdge: (A, V) => S.current.onCreateEdge(A, V)
        })
      });
      ee.on("node:click", (A) => {
        const V = em(A);
        V && S.current.onSelect(V);
      }), ee.on("edge:click", (A) => {
        var ie, W, J;
        const V = A;
        (J = (W = S.current).onSelectEdge) == null || J.call(W, ((ie = V.target) == null ? void 0 : ie.id) ?? null);
      }), ee.on("node:contextmenu", (A) => {
        var ie, W, J;
        const V = A;
        (ie = V.target) != null && ie.id && F({
          x: ((W = V.client) == null ? void 0 : W.x) ?? 0,
          y: ((J = V.client) == null ? void 0 : J.y) ?? 0,
          type: "node",
          id: V.target.id
        });
      }), ee.on("edge:contextmenu", (A) => {
        var ie, W, J;
        const V = A;
        (ie = V.target) != null && ie.id && F({
          x: ((W = V.client) == null ? void 0 : W.x) ?? 0,
          y: ((J = V.client) == null ? void 0 : J.y) ?? 0,
          type: "edge",
          id: V.target.id
        });
      }), ee.on("canvas:click", () => S.current.onSelect(null)), ee.on("pointerdown", (A) => {
        const V = A;
        C.current = V.client ? { x: V.client.x, y: V.client.y } : null;
      }), ee.on("pointerup", () => {
        queueMicrotask(() => {
          j.current.armed = !1, C.current = null;
        });
      }), x.current = ee, ne.__industrialGraph = ee, f == null || f(ee), k.current = !0, ee.render();
    }), () => {
      oe = !0;
    };
  }, []), $e(() => {
    const ne = x.current;
    !ne || !k.current || (ne.setData(z), ne.draw());
  }, [z]), $e(() => () => {
    var ne;
    (ne = x.current) == null || ne.destroy(), x.current = null, k.current = !1;
  }, []);
  const se = () => {
    const ne = x.current;
    if (!ne) return;
    const oe = ne.getNodeData().map((Z) => ({
      id: String(Z.id),
      data: Z.data ?? {},
      style: Z.style ?? {}
    })), q = eg({ nodes: oe }, re.current);
    S.current.onPositions(q);
  };
  return /* @__PURE__ */ u("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ I("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ u(
      "div",
      {
        ref: y,
        className: "industrial-graph-host",
        onDragOver: (ne) => ne.preventDefault(),
        onDrop: (ne) => {
          ne.preventDefault();
          const oe = ne.dataTransfer.getData("application/x-industrial-node") || ne.dataTransfer.getData("text/plain");
          if (!oe) return;
          const q = x.current, Z = y.current;
          if (!q || !Z) return;
          const ee = Z.getBoundingClientRect(), A = q.getCanvasByViewport([
            ne.clientX - ee.left,
            ne.clientY - ee.top
          ]);
          S.current.onDropNode(oe, A[0], A[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    P && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: P.x, top: P.y }, children: P.type === "node" ? /* @__PURE__ */ I(kr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            m == null || m(P.id), F(null);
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
            v == null || v(P.id), F(null);
          },
          children: "删除节点"
        }
      )
    ] }) : /* @__PURE__ */ I(kr, { children: [
      /* @__PURE__ */ u(
        E,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            p == null || p(P.id), F(null);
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
            g == null || g(P.id), F(null);
          },
          children: "删除连线"
        }
      )
    ] }) }),
    /* @__PURE__ */ I("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-snap", onClick: se, children: "对齐到网格" })
    ] })
  ] }) });
}
function tm({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const s of e) {
    const o = s.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(s), a.set(o, l);
  }
  const i = (s, o) => {
    s.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), s.dataTransfer.setData("text/plain", o.nodeTypeId), s.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ I("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u(N.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u(Yp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u(N.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(_r, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([s, o]) => /* @__PURE__ */ I("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: s }),
      o.map((l) => /* @__PURE__ */ I(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (d) => i(d, l),
          onClick: () => n == null ? void 0 : n(l.nodeTypeId),
          onKeyDown: (d) => {
            (d.key === "Enter" || d.key === " ") && (n == null || n(l.nodeTypeId));
          },
          title: l.description || l.nodeTypeId,
          children: [
            /* @__PURE__ */ u("div", { className: "industrial-palette-node-title", children: l.name }),
            /* @__PURE__ */ I("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ u(Ze, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ I("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ I(Ze, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ I(Ze, { bordered: !1, color: "green", children: [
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
    ] }, s))
  ] });
}
const Lt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function nm(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function wn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: nm(e), x: t, y: n };
}
function mr(e, r) {
  return e.get(r);
}
function jt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function Rl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function xt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (Rl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const sr = (e, r, t) => ({ path: e, code: r, message: t });
function tg(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function am(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), i = e.nodes.find((c) => c.id === r.target);
  if (!a || !i)
    return { definition: e, issue: sr(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => tg(c, r)))
    return { definition: e };
  const s = mr(t, a.type), o = mr(t, i.type);
  if (!s || !o)
    return { definition: e, issue: sr(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = jt(s, r.sourcePort, "outputs"), d = jt(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: sr(n, "PORT_MISSING", "declared port does not exist") } : Rl(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: sr(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function _n(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function In(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function im(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function sm(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function Cn(e, r) {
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
function om(e) {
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
        const l = a(o);
        if (l) return l;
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
function Eu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(sr("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(sr("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(sr(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const i = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = mr(r, o.type);
    if (!l) {
      n.push(sr(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    i.set(o.id, l);
    const d = l.configurationSchema.required ?? [];
    for (const c of d) {
      const f = o.config[c];
      (f == null || f === "") && n.push(sr(
        `nodes.${o.id}.config.${c}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${c}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(sr(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const d = a.get(o.source), c = a.get(o.target);
    if (!d || !c) {
      n.push(sr(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = i.get(o.source), p = i.get(o.target);
    if (!f || !p) return;
    const v = jt(f, o.sourcePort, "outputs"), m = jt(p, o.targetPort, "inputs");
    if (!v || !m) {
      n.push(sr(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    Rl(v.type, m.type) || n.push(sr(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${m.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = i.get(o.id);
    if (l)
      for (const d of l.inputs.filter((c) => c.required))
        e.edges.some((c) => c.target === o.id && c.targetPort === d.name && a.has(c.source)) || n.push(sr(
          `nodes.${o.id}.inputs.${d.name}`,
          "MISSING_INPUT",
          `required input '${d.name}' is not connected`
        ));
  }
  const s = om(e);
  return s && n.push(sr(`nodes.${s[0]}`, "GRAPH_CYCLE", `cycle: ${s.join(" → ")}`)), n;
}
const Cl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function lm(e) {
  const r = Cl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function ng(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && Cl(e.items).type === "string" ? "string-list" : e.type === "object" && Cl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function Sl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function Ru(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function Pt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function um(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (ng(a) === "key-value")
      for (const i of Sl(r[n]))
        i.key.trim() && t.add(i.key.trim());
  return [...t];
}
function Ft({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: i
}) {
  const s = JSON.stringify(e ?? {}), [o, l] = _(() => Sl(e)), [d, c] = _(s);
  $e(() => {
    s !== d && (l(Sl(e)), c(s));
  }, [s, d, e]);
  const f = (v) => {
    l(v), r == null || r(Ru(v).record);
  }, { duplicateKeys: p } = Ru(o);
  return /* @__PURE__ */ I("div", { "data-testid": i, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ I("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, m) => /* @__PURE__ */ I("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `${n} ${m + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((y, x) => x === m ? { ...y, key: g.target.value } : y))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((y, x) => x === m ? { ...y, value: g ?? "" } : y))
        }
      ) : /* @__PURE__ */ u(
        H,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((y, x) => x === m ? { ...y, value: g.target.value } : y))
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
    p.length > 0 && /* @__PURE__ */ I(N.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function cm({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(Pt(e)), [i, s] = _(() => Pt(e)), [o, l] = _(a);
  $e(() => {
    a !== o && (s(Pt(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    s(c), r == null || r(Pt(c));
  };
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    i.map((c, f) => /* @__PURE__ */ I("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(i.map((v, m) => m === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${f + 1}`,
          onClick: () => d(i.filter((p, v) => v !== f)),
          children: "删"
        }
      )
    ] }, f)),
    /* @__PURE__ */ u(E, { size: "small", type: "dashed", block: !0, onClick: () => d([...i, ""]), children: "添加字段" }),
    i.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function dm({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = _(t), [i, s] = _(null);
  $e(() => {
    a(t), s(null);
  }, [t]);
  const o = (l) => {
    a(l);
    try {
      const d = JSON.parse(l);
      s(null), r == null || r(d);
    } catch (d) {
      s(d.message);
    }
  };
  return /* @__PURE__ */ I("div", { children: [
    /* @__PURE__ */ u(H.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    i && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 11 }, children: i })
  ] });
}
function fm({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: i }) {
  const s = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ I("div", { children: [
    /* @__PURE__ */ u(
      ge,
      {
        "aria-label": a,
        allowClear: !0,
        placeholder: "未选择",
        showSearch: !0,
        optionFilterProp: "label",
        value: e || void 0,
        onChange: (l) => r == null ? void 0 : r(l || void 0),
        options: s
      }
    ),
    o && /* @__PURE__ */ I(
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
    /* @__PURE__ */ u(E, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: i, children: "新建资源" })
  ] });
}
function hm({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: i, config: s, onCreateResource: o }) {
  let l, d = "value";
  switch (ng(r)) {
    case "resource":
      l = /* @__PURE__ */ u(
        fm,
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
        ge,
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
      l = /* @__PURE__ */ u(yt, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        Ft,
        {
          testId: `field-${e}`,
          valueOptions: lm(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(cm, { testId: `field-${e}`, suggestions: um(i, s) });
      break;
    case "json":
      l = /* @__PURE__ */ u(dm, {});
      break;
    default:
      l = /* @__PURE__ */ u(H, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    Il.Item,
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
function pm(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: i,
    resources: s,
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
  } = e, [x] = Il.useForm(), [k, L] = _("{}"), [j, C] = _(null), [P, F] = _(), [S, O] = _(), [z, K] = _(!1), [re, se] = _(!1);
  $e(() => {
    x.setFieldsValue((r == null ? void 0 : r.config) ?? {}), L(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), C(null);
  }, [x, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const qe = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), ne = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), oe = () => {
    if (ne.length > 0) {
      x.validateFields().then((A) => l(im((r == null ? void 0 : r.config) ?? {}, A)));
      return;
    }
    try {
      const A = JSON.parse(k);
      if (A === null || typeof A != "object" || Array.isArray(A))
        throw new Error("配置必须是 JSON 对象");
      C(null), l(A);
    } catch (A) {
      C(A.message);
    }
  }, Z = (r && !z ? a.map((A, V) => ({ edge: A, index: V })).filter(({ edge: A }) => A.source === r.id || A.target === r.id) : a.map((A, V) => ({ edge: A, index: V }))).map(({ edge: A, index: V }) => ({
    ...A,
    index: V,
    key: `${V}:${A.source}->${A.target}`
  })), ee = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (A, V) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${V.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: V.source,
          onChange: (ie) => p(V.index, { ...V, source: ie }),
          options: n.map((ie) => ({ value: ie.id, label: ie.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (A, V) => /* @__PURE__ */ u(
        ge,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${V.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: V.target,
          onChange: (ie) => p(V.index, { ...V, target: ie }),
          options: n.map((ie) => ({ value: ie.id, label: ie.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (A, V) => {
        const ie = i.get(V.source), W = i.get(V.target);
        return /* @__PURE__ */ I("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: V.sourcePort,
              style: { width: 110 },
              onChange: (J) => p(V.index, { ...V, sourcePort: J }),
              options: ((ie == null ? void 0 : ie.outputs) ?? []).map((J) => ({ label: `${J.name} (${J.type})`, value: J.name }))
            }
          ),
          /* @__PURE__ */ u(
            ge,
            {
              size: "small",
              value: V.targetPort,
              style: { width: 110 },
              onChange: (J) => p(V.index, { ...V, targetPort: J }),
              options: ((W == null ? void 0 : W.inputs) ?? []).map((J) => ({ label: `${J.name} (${J.type})`, value: J.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (A, V) => /* @__PURE__ */ u(E, { danger: !0, size: "small", type: "text", onClick: () => c(V.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ I("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(_r, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ I(kr, { children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u(N.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ I(G, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(Ze, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ I(Ze, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ I(Ze, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ I(Ze, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && y && y.length > 0 && /* @__PURE__ */ I(kr, { children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: y.join(`
`) })
      ] }),
      /* @__PURE__ */ u(Il, { form: x, layout: "vertical", size: "small", style: { marginTop: 12 }, children: ne.map(([A, V]) => /* @__PURE__ */ u(
        hm,
        {
          name: A,
          schema: V,
          required: qe.has(A),
          resources: s,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: m
        },
        A
      )) }),
      ne.length === 0 && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => se((A) => !A), children: re ? "收起高级配置" : "高级配置" }),
      re && /* @__PURE__ */ I(kr, { children: [
        /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          H.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (A) => L(A.target.value)
          }
        ),
        j && /* @__PURE__ */ u(N.Text, { type: "danger", style: { fontSize: 12 }, children: j }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ I(N.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(E, { type: "primary", block: !0, onClick: oe, children: "应用配置" }),
      /* @__PURE__ */ u(E, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const A = a.findIndex((ie) => `e:${ie.source}:${ie.sourcePort}>${ie.target}:${ie.targetPort}` === g);
      if (A < 0) return null;
      const V = a[A];
      return /* @__PURE__ */ u(
        Le,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${V.source}.${V.sourcePort} → ${V.target}.${V.targetPort}`,
          description: /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => c(A), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ I(Cu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      Z.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(E, { type: "link", size: "small", onClick: () => K((A) => !A), children: z ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ I(G, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: P || void 0,
          onChange: (A) => F(A || void 0),
          options: n.map((A) => ({ value: A.id, label: A.id }))
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: S || void 0,
          onChange: (A) => O(A || void 0),
          options: n.map((A) => ({ value: A.id, label: A.id }))
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          disabled: !P || !S || P === S,
          onClick: () => {
            P && S && f(P, S);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(Be, { size: "small", columns: ee, dataSource: Z, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ I(kr, { children: [
      /* @__PURE__ */ I(Cu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, V) => /* @__PURE__ */ I("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(Ze, { color: "red", children: A.code }),
        /* @__PURE__ */ I(
          N.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const ie = /^nodes\.([^.]+)/.exec(A.path);
              ie && v(ie[1]);
            },
            children: [
              A.path,
              ": ",
              A.message
            ]
          }
        )
      ] }, `${A.path}-${V}`))
    ] })
  ] });
}
const gm = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class vm extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ye = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, je = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Ee = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, w = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function He(e) {
  const r = ye(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new vm(`${r.code}: ${r.message}`);
  return e;
}
function mm(e) {
  const r = D(e).trim().toLowerCase();
  return gm.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function ym(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ye(e), t = D(w(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: mm(w(r, "type", "portType", "dataType")),
    required: w(r, "required", "isRequired") === !0
  } : null;
}
function xu(e) {
  const r = je(e).map(ym).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const bm = (e) => {
  const r = ye(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function wm(e) {
  const r = ye(e), t = D(w(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(w(r, "name", "title"), t),
    description: D(w(r, "description", "desc")),
    category: D(w(r, "category", "group"), "General"),
    icon: D(w(r, "icon"), "AppstoreOutlined"),
    version: D(w(r, "version"), "1.0.0"),
    inputs: xu(w(r, "inputs", "inputPorts", "input_ports")),
    outputs: xu(w(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: bm(w(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(w(r, "activityType", "activity_type")),
    dependencies: je(w(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function ag(e) {
  const r = He(e), t = Array.isArray(r) ? r : je(w(ye(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(wm).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function xl(e) {
  const r = He(e), t = Array.isArray(r) ? r : je(w(ye(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const i = ye(a), s = D(w(i, "id")).trim();
    return !s || n.has(s) ? null : (n.add(s), {
      id: s,
      name: D(w(i, "name"), s),
      type: D(w(i, "type"), "unknown"),
      enabled: i.enabled !== !1,
      credentialId: typeof i.credentialId == "string" ? i.credentialId : null,
      credentialName: typeof i.credentialName == "string" ? i.credentialName : null
    });
  }).filter((a) => a !== null);
}
function ig(e) {
  const r = ye(e), t = D(w(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(w(r, "name", "title"), t),
    version: Ee(w(r, "version"), 1)
  } : null;
}
function sg(e) {
  const r = He(e);
  return (Array.isArray(r) ? r : je(w(ye(r), "workflows", "items"))).map(ig).filter((n) => n !== null);
}
function zt(e) {
  const r = ye(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function _m(e) {
  const r = ye(e), t = D(w(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ye(w(r, "position", "layout"));
  return {
    id: t,
    type: D(w(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: zt(w(r, "config", "configuration")),
    x: Ee(w(r, "x") ?? w(n, "x"), 0),
    y: Ee(w(r, "y") ?? w(n, "y"), 0)
  };
}
function Im(e) {
  const r = ye(e), t = D(w(r, "source", "from", "sourceId")).trim(), n = D(w(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(w(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(w(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Pu(e) {
  const r = He(e), t = ye(r), n = ig(t) ?? { workflowId: "", name: "", version: 1 }, a = je(w(t, "nodes")).map(_m).filter((l) => l !== null), i = je(w(t, "edges")).map(Im).filter((l) => l !== null), s = ye(w(t, "trigger")), o = {
    kind: D(w(s, "kind", "type"), "manual"),
    cron: w(s, "cron") === void 0 ? null : D(s.cron),
    eventName: w(s, "eventName", "event_name") === void 0 ? null : D(w(s, "eventName", "event_name")),
    config: zt(w(s, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: i,
    trigger: o,
    resourceReferences: je(w(t, "resourceReferences", "resource_references")).map((l) => D(l)).filter(Boolean),
    layout: zt(w(t, "layout"))
  };
}
const Ur = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Cm(e) {
  const r = He(e);
  return (Array.isArray(r) ? r : je(w(ye(r), "resources", "items"))).map((n) => {
    const a = ye(n), i = w(a, "credentialId", "credential_id");
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      type: D(w(a, "type"), "—"),
      provider: D(w(a, "provider"), "—"),
      enabled: Ur(w(a, "enabled")),
      credentialId: i == null ? null : D(i),
      credentialName: w(a, "credentialName") == null ? null : D(w(a, "credentialName")),
      config: zt(w(a, "config", "configuration"))
    };
  });
}
function og(e) {
  const r = He(e);
  return (Array.isArray(r) ? r : je(w(ye(r), "credentials", "items"))).map((n) => {
    const a = ye(n);
    return {
      id: D(w(a, "id"), "—"),
      name: D(w(a, "name"), "—"),
      kind: D(w(a, "kind"), "—"),
      version: Ee(w(a, "version"))
    };
  });
}
function Sm(e) {
  const r = He(e);
  return (Array.isArray(r) ? r : je(w(ye(r), "tests", "items"))).map((n) => {
    const a = ye(n);
    return {
      resourceId: D(w(a, "resourceId", "resource_id"), "—"),
      ok: Ur(w(a, "ok")),
      detail: D(w(a, "detail"), "")
    };
  });
}
const lg = (e) => {
  if (e == null) return null;
  const r = ye(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(w(r, "code"), "OTHER"),
    message: D(w(r, "message"), ""),
    action: D(w(r, "action"), "")
  };
};
function km(e) {
  const r = He(e);
  return je(w(ye(r), "triggers", "items")).map((n) => {
    const a = ye(n), i = (s) => w(a, s) == null ? null : D(w(a, s));
    return {
      workflowId: D(w(a, "workflowId", "workflow_id"), "—"),
      version: Ee(w(a, "version")),
      kind: D(w(a, "kind"), "manual"),
      cron: i("cron"),
      eventName: i("eventName"),
      timezone: i("timezone"),
      resourceId: i("resourceId"),
      nextRun: i("nextRun"),
      lastStatus: i("lastStatus"),
      lastStartedAt: i("lastStartedAt"),
      lastFireStatus: i("lastFireStatus"),
      lastFireDueAt: i("lastFireDueAt"),
      lastFireAttempts: w(a, "lastFireAttempts") == null ? null : Ee(w(a, "lastFireAttempts")),
      skippedFires: w(a, "skippedFires") == null ? null : Ee(w(a, "skippedFires")),
      backlogTruncated: w(a, "backlogTruncated") == null ? null : w(a, "backlogTruncated") === !0,
      lastError: i("lastError")
    };
  });
}
function Au(e) {
  const r = He(e), t = ye(r), n = (a, i) => w(a, i) == null ? null : D(w(a, i));
  return {
    runs: je(t.runs).map((a) => {
      const i = ye(a);
      return {
        workflowId: D(w(i, "workflowId", "workflow_id"), "—"),
        status: D(w(i, "status"), "Unknown"),
        startedAt: D(w(i, "startedAt", "started_at"), ""),
        error: n(i, "error")
      };
    }),
    deliveries: je(t.deliveries).map((a) => {
      const i = ye(a);
      return {
        targetId: D(w(i, "targetId", "target_id"), "—"),
        status: D(w(i, "status"), "Unknown"),
        error: n(i, "error")
      };
    }),
    scheduleSummary: je(t.scheduleSummary).map((a) => {
      const i = ye(a);
      return {
        bindingId: D(w(i, "bindingId", "binding_id"), "—"),
        consecutiveFailures: Ee(w(i, "consecutiveFailures", "consecutive_failures")),
        failureSinceDueAtUtc: n(i, "failureSinceDueAtUtc"),
        lastSucceededAtUtc: n(i, "lastSucceededAtUtc"),
        lastSucceededDueAtUtc: n(i, "lastSucceededDueAtUtc"),
        lastAttemptDueAtUtc: n(i, "lastAttemptDueAtUtc"),
        lastStatus: D(w(i, "lastStatus"), "Unknown"),
        attempts: Ee(w(i, "attempts")),
        retryInProgress: Ur(w(i, "retryInProgress")),
        retryDueAtUtc: n(i, "retryDueAtUtc"),
        lastError: n(i, "lastError")
      };
    })
  };
}
function qm(e) {
  if (e == null) return null;
  const r = He(e), t = ye(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(w(t, "files")).map((i) => {
    const s = ye(i);
    return {
      path: D(w(s, "path"), "—"),
      sourceDate: D(w(s, "sourceDate"), ""),
      inLedger: Ur(w(s, "inLedger")),
      expectedTargets: Ee(w(s, "expectedTargets")),
      succeededTargets: Ee(w(s, "succeededTargets")),
      incompleteTargets: Ee(w(s, "incompleteTargets")),
      missingTargets: D(w(s, "missingTargets"), ""),
      wouldSkip: Ur(w(s, "wouldSkip")),
      wouldCollect: Ur(w(s, "wouldCollect")),
      duplicateRisk: Ur(w(s, "duplicateRisk"))
    };
  }), a = ye(w(t, "summary"));
  return {
    resourceId: D(w(t, "resourceId"), "—"),
    from: D(w(t, "from"), ""),
    to: D(w(t, "to"), ""),
    files: n,
    summary: {
      discovered: Ee(w(a, "discovered")),
      alreadyComplete: Ee(w(a, "alreadyComplete")),
      needsCollection: Ee(w(a, "needsCollection")),
      duplicateRisk: Ee(w(a, "duplicateRisk"))
    }
  };
}
function Tm(e) {
  const r = He(e);
  return (Array.isArray(r) ? r : je(w(ye(r), "files", "items"))).map((n) => {
    const a = ye(n);
    return {
      id: D(w(a, "id"), "—"),
      collectionId: D(w(a, "collectionId", "runId"), ""),
      runId: D(w(a, "runId", "collectionId"), ""),
      path: D(w(a, "path"), "—"),
      identityKey: D(w(a, "identityKey"), ""),
      sourceResourceId: D(w(a, "sourceResourceId"), ""),
      length: Ee(w(a, "length")),
      sourceDate: D(w(a, "sourceDate"), ""),
      collectedAt: D(w(a, "collectedAt"), ""),
      status: D(w(a, "status"), "—"),
      deliveries: je(w(a, "deliveries")).map((i) => {
        const s = ye(i);
        return {
          id: D(w(s, "id"), "—"),
          collectionFileId: D(w(s, "collectionFileId"), ""),
          runId: D(w(s, "runId"), ""),
          collectionId: D(w(s, "collectionId", "runId"), ""),
          targetId: D(w(s, "targetId"), "—"),
          targetKind: D(w(s, "targetKind"), "record"),
          status: D(w(s, "status"), "—"),
          attempts: Ee(w(s, "attempts")),
          records: Ee(w(s, "records")),
          error: w(s, "error") == null ? null : D(w(s, "error")),
          accepted: Ee(w(s, "accepted")),
          rejected: Ee(w(s, "rejected")),
          warnings: Ee(w(s, "warnings")),
          diagnosis: lg(w(s, "diagnosis"))
        };
      }),
      checks: je(w(a, "checks")).map((i) => {
        const s = ye(i);
        return {
          id: D(w(s, "id"), "—"),
          targetId: D(w(s, "targetId"), "—"),
          status: D(w(s, "status"), "—"),
          fileRows: Ee(w(s, "fileRows")),
          parsedRows: Ee(w(s, "parsedRows")),
          databaseRows: Ee(w(s, "databaseRows")),
          fileColumns: Ee(w(s, "fileColumns")),
          storedColumns: Ee(w(s, "storedColumns")),
          raggedRows: Ee(w(s, "raggedRows")),
          unmapped: je(w(s, "unmapped")).map((o) => D(o, "")).filter(Boolean),
          note: D(w(s, "note"), ""),
          checkedAt: D(w(s, "checkedAt"), "")
        };
      })
    };
  });
}
function Em(e) {
  const r = He(e), t = ye(r), n = je(w(t, "runs")).map((i) => {
    const s = ye(i);
    return {
      id: D(w(s, "id"), "—"),
      runId: D(w(s, "runId", "id"), "—"),
      collectionId: D(w(s, "collectionId", "id"), "—"),
      workflowId: D(w(s, "workflowId", "workflow_id"), "—"),
      status: D(w(s, "status"), "—"),
      startedAt: D(w(s, "startedAt", "started_at"), ""),
      finishedAt: w(s, "finishedAt", "finished_at") == null ? null : D(w(s, "finishedAt", "finished_at")),
      error: w(s, "error") == null ? null : D(w(s, "error"))
    };
  }), a = je(w(t, "deliveries")).map((i) => {
    const s = ye(i);
    return {
      id: D(w(s, "id"), "—"),
      collectionFileId: D(w(s, "collectionFileId", "collection_file_id"), ""),
      runId: D(w(s, "runId"), ""),
      collectionId: D(w(s, "collectionId", "runId"), ""),
      targetId: D(w(s, "targetId", "target_id"), "—"),
      targetKind: D(w(s, "targetKind", "target_kind"), "record"),
      status: D(w(s, "status"), "—"),
      attempts: Ee(w(s, "attempts")),
      records: Ee(w(s, "records")),
      error: w(s, "error") == null ? null : D(w(s, "error")),
      diagnosis: lg(w(s, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Rm(e) {
  if (e == null) return null;
  const r = He(e), t = ye(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(w(t, "nodes")).slice(0, 64).map((a) => {
    const i = ye(a);
    return {
      nodeId: D(w(i, "nodeId", "node_id"), "—"),
      status: D(w(i, "status"), "—"),
      records: Ee(w(i, "records")),
      files: Ee(w(i, "files")),
      error: w(i, "error") == null ? null : D(w(i, "error"), void 0),
      samples: je(w(i, "samples")).slice(0, 3).map((s) => D(s))
    };
  });
  return {
    status: D(w(t, "status"), "—"),
    error: w(t, "error") == null ? null : D(w(t, "error"), void 0),
    executed: je(w(t, "executed")).map((a) => D(a)),
    instanceId: w(t, "instanceId") == null ? null : D(w(t, "instanceId"), void 0),
    definitionId: w(t, "definitionId") == null ? null : D(w(t, "definitionId"), void 0),
    nodes: n
  };
}
const xm = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], Pm = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function Am({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: i,
  workflowId: s
}) {
  const [o, l] = _(t), [d, c] = _([]), [f, p] = _(null);
  $e(() => {
    l(t);
  }, [t]), $e(() => {
    e && i.hubQuery("industrial/trigger-status").then((g) => c(km(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [i, e]);
  const v = d.find((g) => g.workflowId === s);
  return /* @__PURE__ */ u(
    pr,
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
        if (o.kind === "file" && !Ou(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(G, { wrap: !0, children: xm.map((g) => /* @__PURE__ */ u(
            E,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(G, { wrap: !0, children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Ou(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ I(G, { wrap: !0, children: [
            /* @__PURE__ */ u(N.Text, { children: "常用" }),
            Pm.map((g) => /* @__PURE__ */ u(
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
            H,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: Om(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
          Be,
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
        f && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function Ou(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function Om(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function Nm({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: i
}) {
  const [s, o] = _(null), [l, d] = _(null), [c, f] = _(!1), p = B(async () => {
    f(!0), d(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: i
      }), o(qm(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      d(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, i, a, n]);
  return /* @__PURE__ */ u(
    pr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(E, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(E, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(G, { children: [
          /* @__PURE__ */ I(E, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            i,
            " 天"
          ] }),
          /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: l }),
        s && /* @__PURE__ */ I(kr, { children: [
          /* @__PURE__ */ I(N.Text, { children: [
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
          /* @__PURE__ */ u(
            Be,
            {
              rowKey: "path",
              dataSource: s.files,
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
var At = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function $m(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Pl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Sn, Nu;
function Dm() {
  if (Nu) return Sn;
  Nu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Sn = e, Sn;
}
var kn, $u;
function Jr() {
  if ($u) return kn;
  $u = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return kn = e, kn;
}
var qn, Du;
function Vt() {
  if (Du) return qn;
  Du = 1;
  var e = Jr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return qn = r, qn;
}
var Tn, Mu;
function Mm() {
  if (Mu) return Tn;
  Mu = 1;
  var e = Vt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var i = this.__data__, s = e(i, a);
    if (s < 0)
      return !1;
    var o = i.length - 1;
    return s == o ? i.pop() : t.call(i, s, 1), --this.size, !0;
  }
  return Tn = n, Tn;
}
var En, Fu;
function Fm() {
  if (Fu) return En;
  Fu = 1;
  var e = Vt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return En = r, En;
}
var Rn, Lu;
function Lm() {
  if (Lu) return Rn;
  Lu = 1;
  var e = Vt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return Rn = r, Rn;
}
var xn, ju;
function jm() {
  if (ju) return xn;
  ju = 1;
  var e = Vt();
  function r(t, n) {
    var a = this.__data__, i = e(a, t);
    return i < 0 ? (++this.size, a.push([t, n])) : a[i][1] = n, this;
  }
  return xn = r, xn;
}
var Pn, zu;
function Ht() {
  if (zu) return Pn;
  zu = 1;
  var e = Dm(), r = Mm(), t = Fm(), n = Lm(), a = jm();
  function i(s) {
    var o = -1, l = s == null ? 0 : s.length;
    for (this.clear(); ++o < l; ) {
      var d = s[o];
      this.set(d[0], d[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, Pn = i, Pn;
}
var An, Uu;
function zm() {
  if (Uu) return An;
  Uu = 1;
  var e = Ht();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return An = r, An;
}
var On, Bu;
function Um() {
  if (Bu) return On;
  Bu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return On = e, On;
}
var Nn, Gu;
function Bm() {
  if (Gu) return Nn;
  Gu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return Nn = e, Nn;
}
var $n, Ku;
function Gm() {
  if (Ku) return $n;
  Ku = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return $n = e, $n;
}
var Dn, Vu;
function ug() {
  if (Vu) return Dn;
  Vu = 1;
  var e = typeof At == "object" && At && At.Object === Object && At;
  return Dn = e, Dn;
}
var Mn, Hu;
function yr() {
  if (Hu) return Mn;
  Hu = 1;
  var e = ug(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return Mn = t, Mn;
}
var Fn, Wu;
function Xr() {
  if (Wu) return Fn;
  Wu = 1;
  var e = yr(), r = e.Symbol;
  return Fn = r, Fn;
}
var Ln, Qu;
function Km() {
  if (Qu) return Ln;
  Qu = 1;
  var e = Xr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function i(s) {
    var o = t.call(s, a), l = s[a];
    try {
      s[a] = void 0;
      var d = !0;
    } catch {
    }
    var c = n.call(s);
    return d && (o ? s[a] = l : delete s[a]), c;
  }
  return Ln = i, Ln;
}
var jn, Yu;
function Vm() {
  if (Yu) return jn;
  Yu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return jn = t, jn;
}
var zn, Ju;
function Gr() {
  if (Ju) return zn;
  Ju = 1;
  var e = Xr(), r = Km(), t = Vm(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function s(o) {
    return o == null ? o === void 0 ? a : n : i && i in Object(o) ? r(o) : t(o);
  }
  return zn = s, zn;
}
var Un, Xu;
function gr() {
  if (Xu) return Un;
  Xu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Un = e, Un;
}
var Bn, Zu;
function _t() {
  if (Zu) return Bn;
  Zu = 1;
  var e = Gr(), r = gr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function s(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == i;
  }
  return Bn = s, Bn;
}
var Gn, ec;
function Hm() {
  if (ec) return Gn;
  ec = 1;
  var e = yr(), r = e["__core-js_shared__"];
  return Gn = r, Gn;
}
var Kn, rc;
function Wm() {
  if (rc) return Kn;
  rc = 1;
  var e = Hm(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Kn = t, Kn;
}
var Vn, tc;
function cg() {
  if (tc) return Vn;
  tc = 1;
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
  return Vn = t, Vn;
}
var Hn, nc;
function Qm() {
  if (nc) return Hn;
  nc = 1;
  var e = _t(), r = Wm(), t = gr(), n = cg(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, s = Function.prototype, o = Object.prototype, l = s.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : i;
    return v.test(n(p));
  }
  return Hn = f, Hn;
}
var Wn, ac;
function Ym() {
  if (ac) return Wn;
  ac = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Wn = e, Wn;
}
var Qn, ic;
function Kr() {
  if (ic) return Qn;
  ic = 1;
  var e = Qm(), r = Ym();
  function t(n, a) {
    var i = r(n, a);
    return e(i) ? i : void 0;
  }
  return Qn = t, Qn;
}
var Yn, sc;
function Al() {
  if (sc) return Yn;
  sc = 1;
  var e = Kr(), r = yr(), t = e(r, "Map");
  return Yn = t, Yn;
}
var Jn, oc;
function Wt() {
  if (oc) return Jn;
  oc = 1;
  var e = Kr(), r = e(Object, "create");
  return Jn = r, Jn;
}
var Xn, lc;
function Jm() {
  if (lc) return Xn;
  lc = 1;
  var e = Wt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Xn = r, Xn;
}
var Zn, uc;
function Xm() {
  if (uc) return Zn;
  uc = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Zn = e, Zn;
}
var ea, cc;
function Zm() {
  if (cc) return ea;
  cc = 1;
  var e = Wt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    var s = this.__data__;
    if (e) {
      var o = s[i];
      return o === r ? void 0 : o;
    }
    return n.call(s, i) ? s[i] : void 0;
  }
  return ea = a, ea;
}
var ra, dc;
function ey() {
  if (dc) return ra;
  dc = 1;
  var e = Wt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : t.call(i, a);
  }
  return ra = n, ra;
}
var ta, fc;
function ry() {
  if (fc) return ta;
  fc = 1;
  var e = Wt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? r : a, this;
  }
  return ta = t, ta;
}
var na, hc;
function ty() {
  if (hc) return na;
  hc = 1;
  var e = Jm(), r = Xm(), t = Zm(), n = ey(), a = ry();
  function i(s) {
    var o = -1, l = s == null ? 0 : s.length;
    for (this.clear(); ++o < l; ) {
      var d = s[o];
      this.set(d[0], d[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, na = i, na;
}
var aa, pc;
function ny() {
  if (pc) return aa;
  pc = 1;
  var e = ty(), r = Ht(), t = Al();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return aa = n, aa;
}
var ia, gc;
function ay() {
  if (gc) return ia;
  gc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return ia = e, ia;
}
var sa, vc;
function Qt() {
  if (vc) return sa;
  vc = 1;
  var e = ay();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return sa = r, sa;
}
var oa, mc;
function iy() {
  if (mc) return oa;
  mc = 1;
  var e = Qt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return oa = r, oa;
}
var la, yc;
function sy() {
  if (yc) return la;
  yc = 1;
  var e = Qt();
  function r(t) {
    return e(this, t).get(t);
  }
  return la = r, la;
}
var ua, bc;
function oy() {
  if (bc) return ua;
  bc = 1;
  var e = Qt();
  function r(t) {
    return e(this, t).has(t);
  }
  return ua = r, ua;
}
var ca, wc;
function ly() {
  if (wc) return ca;
  wc = 1;
  var e = Qt();
  function r(t, n) {
    var a = e(this, t), i = a.size;
    return a.set(t, n), this.size += a.size == i ? 0 : 1, this;
  }
  return ca = r, ca;
}
var da, _c;
function Ol() {
  if (_c) return da;
  _c = 1;
  var e = ny(), r = iy(), t = sy(), n = oy(), a = ly();
  function i(s) {
    var o = -1, l = s == null ? 0 : s.length;
    for (this.clear(); ++o < l; ) {
      var d = s[o];
      this.set(d[0], d[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = r, i.prototype.get = t, i.prototype.has = n, i.prototype.set = a, da = i, da;
}
var fa, Ic;
function uy() {
  if (Ic) return fa;
  Ic = 1;
  var e = Ht(), r = Al(), t = Ol(), n = 200;
  function a(i, s) {
    var o = this.__data__;
    if (o instanceof e) {
      var l = o.__data__;
      if (!r || l.length < n - 1)
        return l.push([i, s]), this.size = ++o.size, this;
      o = this.__data__ = new t(l);
    }
    return o.set(i, s), this.size = o.size, this;
  }
  return fa = a, fa;
}
var ha, Cc;
function Yt() {
  if (Cc) return ha;
  Cc = 1;
  var e = Ht(), r = zm(), t = Um(), n = Bm(), a = Gm(), i = uy();
  function s(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return s.prototype.clear = r, s.prototype.delete = t, s.prototype.get = n, s.prototype.has = a, s.prototype.set = i, ha = s, ha;
}
var pa, Sc;
function Nl() {
  if (Sc) return pa;
  Sc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return pa = e, pa;
}
var ga, kc;
function dg() {
  if (kc) return ga;
  kc = 1;
  var e = Kr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ga = r, ga;
}
var va, qc;
function Jt() {
  if (qc) return va;
  qc = 1;
  var e = dg();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return va = r, va;
}
var ma, Tc;
function Xt() {
  if (Tc) return ma;
  Tc = 1;
  var e = Jt(), r = Jr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o) {
    var l = i[s];
    (!(n.call(i, s) && r(l, o)) || o === void 0 && !(s in i)) && e(i, s, o);
  }
  return ma = a, ma;
}
var ya, Ec;
function It() {
  if (Ec) return ya;
  Ec = 1;
  var e = Xt(), r = Jt();
  function t(n, a, i, s) {
    var o = !i;
    i || (i = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = s ? s(i[c], n[c], c, i, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(i, c, f) : e(i, c, f);
    }
    return i;
  }
  return ya = t, ya;
}
var ba, Rc;
function cy() {
  if (Rc) return ba;
  Rc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return ba = e, ba;
}
var wa, xc;
function Cr() {
  if (xc) return wa;
  xc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return wa = e, wa;
}
var _a, Pc;
function dy() {
  if (Pc) return _a;
  Pc = 1;
  var e = Gr(), r = Cr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return _a = n, _a;
}
var Ia, Ac;
function Ct() {
  if (Ac) return Ia;
  Ac = 1;
  var e = dy(), r = Cr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, i = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(s) {
    return r(s) && n.call(s, "callee") && !a.call(s, "callee");
  };
  return Ia = i, Ia;
}
var Ca, Oc;
function We() {
  if (Oc) return Ca;
  Oc = 1;
  var e = Array.isArray;
  return Ca = e, Ca;
}
var ft = { exports: {} }, Sa, Nc;
function fy() {
  if (Nc) return Sa;
  Nc = 1;
  function e() {
    return !1;
  }
  return Sa = e, Sa;
}
ft.exports;
var $c;
function Zr() {
  return $c || ($c = 1, function(e, r) {
    var t = yr(), n = fy(), a = r && !r.nodeType && r, i = a && !0 && e && !e.nodeType && e, s = i && i.exports === a, o = s ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(ft, ft.exports)), ft.exports;
}
var ka, Dc;
function Zt() {
  if (Dc) return ka;
  Dc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ka = t, ka;
}
var qa, Mc;
function $l() {
  if (Mc) return qa;
  Mc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return qa = r, qa;
}
var Ta, Fc;
function hy() {
  if (Fc) return Ta;
  Fc = 1;
  var e = Gr(), r = $l(), t = Cr(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", s = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", m = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", x = "[object DataView]", k = "[object Float32Array]", L = "[object Float64Array]", j = "[object Int8Array]", C = "[object Int16Array]", P = "[object Int32Array]", F = "[object Uint8Array]", S = "[object Uint8ClampedArray]", O = "[object Uint16Array]", z = "[object Uint32Array]", K = {};
  K[k] = K[L] = K[j] = K[C] = K[P] = K[F] = K[S] = K[O] = K[z] = !0, K[n] = K[a] = K[y] = K[i] = K[x] = K[s] = K[o] = K[l] = K[d] = K[c] = K[f] = K[p] = K[v] = K[m] = K[g] = !1;
  function re(se) {
    return t(se) && r(se.length) && !!K[e(se)];
  }
  return Ta = re, Ta;
}
var Ea, Lc;
function en() {
  if (Lc) return Ea;
  Lc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return Ea = e, Ea;
}
var ht = { exports: {} };
ht.exports;
var jc;
function Dl() {
  return jc || (jc = 1, function(e, r) {
    var t = ug(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || s && s.binding && s.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ht, ht.exports)), ht.exports;
}
var Ra, zc;
function St() {
  if (zc) return Ra;
  zc = 1;
  var e = hy(), r = en(), t = Dl(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return Ra = a, Ra;
}
var xa, Uc;
function fg() {
  if (Uc) return xa;
  Uc = 1;
  var e = cy(), r = Ct(), t = We(), n = Zr(), a = Zt(), i = St(), s = Object.prototype, o = s.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), m = !f && !p && !v && i(d), g = f || p || v || m, y = g ? e(d.length, String) : [], x = y.length;
    for (var k in d)
      (c || o.call(d, k)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      m && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      a(k, x))) && y.push(k);
    return y;
  }
  return xa = l, xa;
}
var Pa, Bc;
function rn() {
  if (Bc) return Pa;
  Bc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return Pa = r, Pa;
}
var Aa, Gc;
function hg() {
  if (Gc) return Aa;
  Gc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return Aa = e, Aa;
}
var Oa, Kc;
function py() {
  if (Kc) return Oa;
  Kc = 1;
  var e = hg(), r = e(Object.keys, Object);
  return Oa = r, Oa;
}
var Na, Vc;
function Ml() {
  if (Vc) return Na;
  Vc = 1;
  var e = rn(), r = py(), t = Object.prototype, n = t.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return r(i);
    var s = [];
    for (var o in Object(i))
      n.call(i, o) && o != "constructor" && s.push(o);
    return s;
  }
  return Na = a, Na;
}
var $a, Hc;
function Rr() {
  if (Hc) return $a;
  Hc = 1;
  var e = _t(), r = $l();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return $a = t, $a;
}
var Da, Wc;
function Lr() {
  if (Wc) return Da;
  Wc = 1;
  var e = fg(), r = Ml(), t = Rr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Da = n, Da;
}
var Ma, Qc;
function gy() {
  if (Qc) return Ma;
  Qc = 1;
  var e = It(), r = Lr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ma = t, Ma;
}
var Fa, Yc;
function vy() {
  if (Yc) return Fa;
  Yc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Fa = e, Fa;
}
var La, Jc;
function my() {
  if (Jc) return La;
  Jc = 1;
  var e = gr(), r = rn(), t = vy(), n = Object.prototype, a = n.hasOwnProperty;
  function i(s) {
    if (!e(s))
      return t(s);
    var o = r(s), l = [];
    for (var d in s)
      d == "constructor" && (o || !a.call(s, d)) || l.push(d);
    return l;
  }
  return La = i, La;
}
var ja, Xc;
function Vr() {
  if (Xc) return ja;
  Xc = 1;
  var e = fg(), r = my(), t = Rr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return ja = n, ja;
}
var za, Zc;
function yy() {
  if (Zc) return za;
  Zc = 1;
  var e = It(), r = Vr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return za = t, za;
}
var pt = { exports: {} };
pt.exports;
var ed;
function pg() {
  return ed || (ed = 1, function(e, r) {
    var t = yr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, s = i ? t.Buffer : void 0, o = s ? s.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(pt, pt.exports)), pt.exports;
}
var Ua, rd;
function gg() {
  if (rd) return Ua;
  rd = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ua = e, Ua;
}
var Ba, td;
function vg() {
  if (td) return Ba;
  td = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = 0, s = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (s[i++] = o);
    }
    return s;
  }
  return Ba = e, Ba;
}
var Ga, nd;
function mg() {
  if (nd) return Ga;
  nd = 1;
  function e() {
    return [];
  }
  return Ga = e, Ga;
}
var Ka, ad;
function Fl() {
  if (ad) return Ka;
  ad = 1;
  var e = vg(), r = mg(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(s) {
    return s == null ? [] : (s = Object(s), e(a(s), function(o) {
      return n.call(s, o);
    }));
  } : r;
  return Ka = i, Ka;
}
var Va, id;
function by() {
  if (id) return Va;
  id = 1;
  var e = It(), r = Fl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Va = t, Va;
}
var Ha, sd;
function Ll() {
  if (sd) return Ha;
  sd = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, i = r.length; ++n < a; )
      r[i + n] = t[n];
    return r;
  }
  return Ha = e, Ha;
}
var Wa, od;
function tn() {
  if (od) return Wa;
  od = 1;
  var e = hg(), r = e(Object.getPrototypeOf, Object);
  return Wa = r, Wa;
}
var Qa, ld;
function yg() {
  if (ld) return Qa;
  ld = 1;
  var e = Ll(), r = tn(), t = Fl(), n = mg(), a = Object.getOwnPropertySymbols, i = a ? function(s) {
    for (var o = []; s; )
      e(o, t(s)), s = r(s);
    return o;
  } : n;
  return Qa = i, Qa;
}
var Ya, ud;
function wy() {
  if (ud) return Ya;
  ud = 1;
  var e = It(), r = yg();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Ya = t, Ya;
}
var Ja, cd;
function bg() {
  if (cd) return Ja;
  cd = 1;
  var e = Ll(), r = We();
  function t(n, a, i) {
    var s = a(n);
    return r(n) ? s : e(s, i(n));
  }
  return Ja = t, Ja;
}
var Xa, dd;
function wg() {
  if (dd) return Xa;
  dd = 1;
  var e = bg(), r = Fl(), t = Lr();
  function n(a) {
    return e(a, t, r);
  }
  return Xa = n, Xa;
}
var Za, fd;
function _y() {
  if (fd) return Za;
  fd = 1;
  var e = bg(), r = yg(), t = Vr();
  function n(a) {
    return e(a, t, r);
  }
  return Za = n, Za;
}
var ei, hd;
function Iy() {
  if (hd) return ei;
  hd = 1;
  var e = Kr(), r = yr(), t = e(r, "DataView");
  return ei = t, ei;
}
var ri, pd;
function Cy() {
  if (pd) return ri;
  pd = 1;
  var e = Kr(), r = yr(), t = e(r, "Promise");
  return ri = t, ri;
}
var ti, gd;
function _g() {
  if (gd) return ti;
  gd = 1;
  var e = Kr(), r = yr(), t = e(r, "Set");
  return ti = t, ti;
}
var ni, vd;
function Sy() {
  if (vd) return ni;
  vd = 1;
  var e = Kr(), r = yr(), t = e(r, "WeakMap");
  return ni = t, ni;
}
var ai, md;
function et() {
  if (md) return ai;
  md = 1;
  var e = Iy(), r = Al(), t = Cy(), n = _g(), a = Sy(), i = Gr(), s = cg(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = s(e), m = s(r), g = s(t), y = s(n), x = s(a), k = i;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != d || n && k(new n()) != c || a && k(new a()) != f) && (k = function(L) {
    var j = i(L), C = j == l ? L.constructor : void 0, P = C ? s(C) : "";
    if (P)
      switch (P) {
        case v:
          return p;
        case m:
          return o;
        case g:
          return d;
        case y:
          return c;
        case x:
          return f;
      }
    return j;
  }), ai = k, ai;
}
var ii, yd;
function ky() {
  if (yd) return ii;
  yd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, i = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (i.index = n.index, i.input = n.input), i;
  }
  return ii = t, ii;
}
var si, bd;
function Ig() {
  if (bd) return si;
  bd = 1;
  var e = yr(), r = e.Uint8Array;
  return si = r, si;
}
var oi, wd;
function jl() {
  if (wd) return oi;
  wd = 1;
  var e = Ig();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return oi = r, oi;
}
var li, _d;
function qy() {
  if (_d) return li;
  _d = 1;
  var e = jl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return li = r, li;
}
var ui, Id;
function Ty() {
  if (Id) return ui;
  Id = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return ui = r, ui;
}
var ci, Cd;
function Ey() {
  if (Cd) return ci;
  Cd = 1;
  var e = Xr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return ci = n, ci;
}
var di, Sd;
function Cg() {
  if (Sd) return di;
  Sd = 1;
  var e = jl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return di = r, di;
}
var fi, kd;
function Ry() {
  if (kd) return fi;
  kd = 1;
  var e = jl(), r = qy(), t = Ty(), n = Ey(), a = Cg(), i = "[object Boolean]", s = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", m = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", x = "[object Int8Array]", k = "[object Int16Array]", L = "[object Int32Array]", j = "[object Uint8Array]", C = "[object Uint8ClampedArray]", P = "[object Uint16Array]", F = "[object Uint32Array]";
  function S(O, z, K) {
    var re = O.constructor;
    switch (z) {
      case v:
        return e(O);
      case i:
      case s:
        return new re(+O);
      case m:
        return r(O, K);
      case g:
      case y:
      case x:
      case k:
      case L:
      case j:
      case C:
      case P:
      case F:
        return a(O, K);
      case o:
        return new re();
      case l:
      case f:
        return new re(O);
      case d:
        return t(O);
      case c:
        return new re();
      case p:
        return n(O);
    }
  }
  return fi = S, fi;
}
var hi, qd;
function Sg() {
  if (qd) return hi;
  qd = 1;
  var e = gr(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return hi = t, hi;
}
var pi, Td;
function kg() {
  if (Td) return pi;
  Td = 1;
  var e = Sg(), r = tn(), t = rn();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return pi = n, pi;
}
var gi, Ed;
function xy() {
  if (Ed) return gi;
  Ed = 1;
  var e = et(), r = Cr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return gi = n, gi;
}
var vi, Rd;
function Py() {
  if (Rd) return vi;
  Rd = 1;
  var e = xy(), r = en(), t = Dl(), n = t && t.isMap, a = n ? r(n) : e;
  return vi = a, vi;
}
var mi, xd;
function Ay() {
  if (xd) return mi;
  xd = 1;
  var e = et(), r = Cr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return mi = n, mi;
}
var yi, Pd;
function Oy() {
  if (Pd) return yi;
  Pd = 1;
  var e = Ay(), r = en(), t = Dl(), n = t && t.isSet, a = n ? r(n) : e;
  return yi = a, yi;
}
var bi, Ad;
function qg() {
  if (Ad) return bi;
  Ad = 1;
  var e = Yt(), r = Nl(), t = Xt(), n = gy(), a = yy(), i = pg(), s = gg(), o = by(), l = wy(), d = wg(), c = _y(), f = et(), p = ky(), v = Ry(), m = kg(), g = We(), y = Zr(), x = Py(), k = gr(), L = Oy(), j = Lr(), C = Vr(), P = 1, F = 2, S = 4, O = "[object Arguments]", z = "[object Array]", K = "[object Boolean]", re = "[object Date]", se = "[object Error]", qe = "[object Function]", ne = "[object GeneratorFunction]", oe = "[object Map]", q = "[object Number]", Z = "[object Object]", ee = "[object RegExp]", A = "[object Set]", V = "[object String]", ie = "[object Symbol]", W = "[object WeakMap]", J = "[object ArrayBuffer]", Fe = "[object DataView]", De = "[object Float32Array]", fr = "[object Float64Array]", Pe = "[object Int8Array]", Ae = "[object Int16Array]", Ne = "[object Int32Array]", er = "[object Uint8Array]", Qe = "[object Uint8ClampedArray]", Ke = "[object Uint16Array]", tr = "[object Uint32Array]", be = {};
  be[O] = be[z] = be[J] = be[Fe] = be[K] = be[re] = be[De] = be[fr] = be[Pe] = be[Ae] = be[Ne] = be[oe] = be[q] = be[Z] = be[ee] = be[A] = be[V] = be[ie] = be[er] = be[Qe] = be[Ke] = be[tr] = !0, be[se] = be[qe] = be[W] = !1;
  function ar(_e, Ve, nr, ur, Ye, he) {
    var Oe, Te = Ve & P, ir = Ve & F, $ = Ve & S;
    if (nr && (Oe = Ye ? nr(_e, ur, Ye, he) : nr(_e)), Oe !== void 0)
      return Oe;
    if (!k(_e))
      return _e;
    var pe = g(_e);
    if (pe) {
      if (Oe = p(_e), !Te)
        return s(_e, Oe);
    } else {
      var te = f(_e), me = te == qe || te == ne;
      if (y(_e))
        return i(_e, Te);
      if (te == Z || te == O || me && !Ye) {
        if (Oe = ir || me ? {} : m(_e), !Te)
          return ir ? l(_e, a(Oe, _e)) : o(_e, n(Oe, _e));
      } else {
        if (!be[te])
          return Ye ? _e : {};
        Oe = v(_e, te, Te);
      }
    }
    he || (he = new e());
    var Ge = he.get(_e);
    if (Ge)
      return Ge;
    he.set(_e, Oe), L(_e) ? _e.forEach(function(Ue) {
      Oe.add(ar(Ue, Ve, nr, Ue, _e, he));
    }) : x(_e) && _e.forEach(function(Ue, ae) {
      Oe.set(ae, ar(Ue, Ve, nr, ae, _e, he));
    });
    var U = $ ? ir ? c : d : ir ? C : j, Me = pe ? void 0 : U(_e);
    return r(Me || _e, function(Ue, ae) {
      Me && (ae = Ue, Ue = _e[ae]), t(Oe, ae, ar(Ue, Ve, nr, ae, _e, he));
    }), Oe;
  }
  return bi = ar, bi;
}
var wi, Od;
function Ny() {
  if (Od) return wi;
  Od = 1;
  var e = qg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return wi = t, wi;
}
var _i, Nd;
function zl() {
  if (Nd) return _i;
  Nd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return _i = e, _i;
}
var Ii, $d;
function $y() {
  if ($d) return Ii;
  $d = 1;
  function e(r) {
    return function(t, n, a) {
      for (var i = -1, s = Object(t), o = a(t), l = o.length; l--; ) {
        var d = o[r ? l : ++i];
        if (n(s[d], d, s) === !1)
          break;
      }
      return t;
    };
  }
  return Ii = e, Ii;
}
var Ci, Dd;
function Ul() {
  if (Dd) return Ci;
  Dd = 1;
  var e = $y(), r = e();
  return Ci = r, Ci;
}
var Si, Md;
function Bl() {
  if (Md) return Si;
  Md = 1;
  var e = Ul(), r = Lr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return Si = t, Si;
}
var ki, Fd;
function Dy() {
  if (Fd) return ki;
  Fd = 1;
  var e = Rr();
  function r(t, n) {
    return function(a, i) {
      if (a == null)
        return a;
      if (!e(a))
        return t(a, i);
      for (var s = a.length, o = n ? s : -1, l = Object(a); (n ? o-- : ++o < s) && i(l[o], o, l) !== !1; )
        ;
      return a;
    };
  }
  return ki = r, ki;
}
var qi, Ld;
function nn() {
  if (Ld) return qi;
  Ld = 1;
  var e = Bl(), r = Dy(), t = r(e);
  return qi = t, qi;
}
var Ti, jd;
function Hr() {
  if (jd) return Ti;
  jd = 1;
  function e(r) {
    return r;
  }
  return Ti = e, Ti;
}
var Ei, zd;
function Tg() {
  if (zd) return Ei;
  zd = 1;
  var e = Hr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return Ei = r, Ei;
}
var Ri, Ud;
function Eg() {
  if (Ud) return Ri;
  Ud = 1;
  var e = Nl(), r = nn(), t = Tg(), n = We();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s));
  }
  return Ri = a, Ri;
}
var xi, Bd;
function Rg() {
  return Bd || (Bd = 1, xi = Eg()), xi;
}
var Pi, Gd;
function My() {
  if (Gd) return Pi;
  Gd = 1;
  var e = nn();
  function r(t, n) {
    var a = [];
    return e(t, function(i, s, o) {
      n(i, s, o) && a.push(i);
    }), a;
  }
  return Pi = r, Pi;
}
var Ai, Kd;
function Fy() {
  if (Kd) return Ai;
  Kd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return Ai = r, Ai;
}
var Oi, Vd;
function Ly() {
  if (Vd) return Oi;
  Vd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Oi = e, Oi;
}
var Ni, Hd;
function xg() {
  if (Hd) return Ni;
  Hd = 1;
  var e = Ol(), r = Fy(), t = Ly();
  function n(a) {
    var i = -1, s = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < s; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, Ni = n, Ni;
}
var $i, Wd;
function jy() {
  if (Wd) return $i;
  Wd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return $i = e, $i;
}
var Di, Qd;
function Pg() {
  if (Qd) return Di;
  Qd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Di = e, Di;
}
var Mi, Yd;
function Ag() {
  if (Yd) return Mi;
  Yd = 1;
  var e = xg(), r = jy(), t = Pg(), n = 1, a = 2;
  function i(s, o, l, d, c, f) {
    var p = l & n, v = s.length, m = o.length;
    if (v != m && !(p && m > v))
      return !1;
    var g = f.get(s), y = f.get(o);
    if (g && y)
      return g == o && y == s;
    var x = -1, k = !0, L = l & a ? new e() : void 0;
    for (f.set(s, o), f.set(o, s); ++x < v; ) {
      var j = s[x], C = o[x];
      if (d)
        var P = p ? d(C, j, x, o, s, f) : d(j, C, x, s, o, f);
      if (P !== void 0) {
        if (P)
          continue;
        k = !1;
        break;
      }
      if (L) {
        if (!r(o, function(F, S) {
          if (!t(L, S) && (j === F || c(j, F, l, d, f)))
            return L.push(S);
        })) {
          k = !1;
          break;
        }
      } else if (!(j === C || c(j, C, l, d, f))) {
        k = !1;
        break;
      }
    }
    return f.delete(s), f.delete(o), k;
  }
  return Mi = i, Mi;
}
var Fi, Jd;
function zy() {
  if (Jd) return Fi;
  Jd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, i) {
      n[++t] = [i, a];
    }), n;
  }
  return Fi = e, Fi;
}
var Li, Xd;
function Gl() {
  if (Xd) return Li;
  Xd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Li = e, Li;
}
var ji, Zd;
function Uy() {
  if (Zd) return ji;
  Zd = 1;
  var e = Xr(), r = Ig(), t = Jr(), n = Ag(), a = zy(), i = Gl(), s = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", m = "[object Set]", g = "[object String]", y = "[object Symbol]", x = "[object ArrayBuffer]", k = "[object DataView]", L = e ? e.prototype : void 0, j = L ? L.valueOf : void 0;
  function C(P, F, S, O, z, K, re) {
    switch (S) {
      case k:
        if (P.byteLength != F.byteLength || P.byteOffset != F.byteOffset)
          return !1;
        P = P.buffer, F = F.buffer;
      case x:
        return !(P.byteLength != F.byteLength || !K(new r(P), new r(F)));
      case l:
      case d:
      case p:
        return t(+P, +F);
      case c:
        return P.name == F.name && P.message == F.message;
      case v:
      case g:
        return P == F + "";
      case f:
        var se = a;
      case m:
        var qe = O & s;
        if (se || (se = i), P.size != F.size && !qe)
          return !1;
        var ne = re.get(P);
        if (ne)
          return ne == F;
        O |= o, re.set(P, F);
        var oe = n(se(P), se(F), O, z, K, re);
        return re.delete(P), oe;
      case y:
        if (j)
          return j.call(P) == j.call(F);
    }
    return !1;
  }
  return ji = C, ji;
}
var zi, ef;
function By() {
  if (ef) return zi;
  ef = 1;
  var e = wg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(i, s, o, l, d, c) {
    var f = o & r, p = e(i), v = p.length, m = e(s), g = m.length;
    if (v != g && !f)
      return !1;
    for (var y = v; y--; ) {
      var x = p[y];
      if (!(f ? x in s : n.call(s, x)))
        return !1;
    }
    var k = c.get(i), L = c.get(s);
    if (k && L)
      return k == s && L == i;
    var j = !0;
    c.set(i, s), c.set(s, i);
    for (var C = f; ++y < v; ) {
      x = p[y];
      var P = i[x], F = s[x];
      if (l)
        var S = f ? l(F, P, x, s, i, c) : l(P, F, x, i, s, c);
      if (!(S === void 0 ? P === F || d(P, F, o, l, c) : S)) {
        j = !1;
        break;
      }
      C || (C = x == "constructor");
    }
    if (j && !C) {
      var O = i.constructor, z = s.constructor;
      O != z && "constructor" in i && "constructor" in s && !(typeof O == "function" && O instanceof O && typeof z == "function" && z instanceof z) && (j = !1);
    }
    return c.delete(i), c.delete(s), j;
  }
  return zi = a, zi;
}
var Ui, rf;
function Gy() {
  if (rf) return Ui;
  rf = 1;
  var e = Yt(), r = Ag(), t = Uy(), n = By(), a = et(), i = We(), s = Zr(), o = St(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function m(g, y, x, k, L, j) {
    var C = i(g), P = i(y), F = C ? c : a(g), S = P ? c : a(y);
    F = F == d ? f : F, S = S == d ? f : S;
    var O = F == f, z = S == f, K = F == S;
    if (K && s(g)) {
      if (!s(y))
        return !1;
      C = !0, O = !1;
    }
    if (K && !O)
      return j || (j = new e()), C || o(g) ? r(g, y, x, k, L, j) : t(g, y, F, x, k, L, j);
    if (!(x & l)) {
      var re = O && v.call(g, "__wrapped__"), se = z && v.call(y, "__wrapped__");
      if (re || se) {
        var qe = re ? g.value() : g, ne = se ? y.value() : y;
        return j || (j = new e()), L(qe, ne, x, k, j);
      }
    }
    return K ? (j || (j = new e()), n(g, y, x, k, L, j)) : !1;
  }
  return Ui = m, Ui;
}
var Bi, tf;
function Og() {
  if (tf) return Bi;
  tf = 1;
  var e = Gy(), r = Cr();
  function t(n, a, i, s, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, i, s, t, o);
  }
  return Bi = t, Bi;
}
var Gi, nf;
function Ky() {
  if (nf) return Gi;
  nf = 1;
  var e = Yt(), r = Og(), t = 1, n = 2;
  function a(i, s, o, l) {
    var d = o.length, c = d, f = !l;
    if (i == null)
      return !c;
    for (i = Object(i); d--; ) {
      var p = o[d];
      if (f && p[2] ? p[1] !== i[p[0]] : !(p[0] in i))
        return !1;
    }
    for (; ++d < c; ) {
      p = o[d];
      var v = p[0], m = i[v], g = p[1];
      if (f && p[2]) {
        if (m === void 0 && !(v in i))
          return !1;
      } else {
        var y = new e();
        if (l)
          var x = l(m, g, v, i, s, y);
        if (!(x === void 0 ? r(g, m, t | n, l, y) : x))
          return !1;
      }
    }
    return !0;
  }
  return Gi = a, Gi;
}
var Ki, af;
function Ng() {
  if (af) return Ki;
  af = 1;
  var e = gr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ki = r, Ki;
}
var Vi, sf;
function Vy() {
  if (sf) return Vi;
  sf = 1;
  var e = Ng(), r = Lr();
  function t(n) {
    for (var a = r(n), i = a.length; i--; ) {
      var s = a[i], o = n[s];
      a[i] = [s, o, e(o)];
    }
    return a;
  }
  return Vi = t, Vi;
}
var Hi, of;
function $g() {
  if (of) return Hi;
  of = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Hi = e, Hi;
}
var Wi, lf;
function Hy() {
  if (lf) return Wi;
  lf = 1;
  var e = Ky(), r = Vy(), t = $g();
  function n(a) {
    var i = r(a);
    return i.length == 1 && i[0][2] ? t(i[0][0], i[0][1]) : function(s) {
      return s === a || e(s, a, i);
    };
  }
  return Wi = n, Wi;
}
var Qi, uf;
function rt() {
  if (uf) return Qi;
  uf = 1;
  var e = Gr(), r = Cr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Qi = n, Qi;
}
var Yi, cf;
function Kl() {
  if (cf) return Yi;
  cf = 1;
  var e = We(), r = rt(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, s) {
    if (e(i))
      return !1;
    var o = typeof i;
    return o == "number" || o == "symbol" || o == "boolean" || i == null || r(i) ? !0 : n.test(i) || !t.test(i) || s != null && i in Object(s);
  }
  return Yi = a, Yi;
}
var Ji, df;
function Wy() {
  if (df) return Ji;
  df = 1;
  var e = Ol(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var i = function() {
      var s = arguments, o = a ? a.apply(this, s) : s[0], l = i.cache;
      if (l.has(o))
        return l.get(o);
      var d = n.apply(this, s);
      return i.cache = l.set(o, d) || l, d;
    };
    return i.cache = new (t.Cache || e)(), i;
  }
  return t.Cache = e, Ji = t, Ji;
}
var Xi, ff;
function Qy() {
  if (ff) return Xi;
  ff = 1;
  var e = Wy(), r = 500;
  function t(n) {
    var a = e(n, function(s) {
      return i.size === r && i.clear(), s;
    }), i = a.cache;
    return a;
  }
  return Xi = t, Xi;
}
var Zi, hf;
function Yy() {
  if (hf) return Zi;
  hf = 1;
  var e = Qy(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(r, function(s, o, l, d) {
      i.push(l ? d.replace(t, "$1") : o || s);
    }), i;
  });
  return Zi = n, Zi;
}
var es, pf;
function an() {
  if (pf) return es;
  pf = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, i = Array(a); ++n < a; )
      i[n] = t(r[n], n, r);
    return i;
  }
  return es = e, es;
}
var rs, gf;
function Jy() {
  if (gf) return rs;
  gf = 1;
  var e = Xr(), r = an(), t = We(), n = rt(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
  function s(o) {
    if (typeof o == "string")
      return o;
    if (t(o))
      return r(o, s) + "";
    if (n(o))
      return i ? i.call(o) : "";
    var l = o + "";
    return l == "0" && 1 / o == -1 / 0 ? "-0" : l;
  }
  return rs = s, rs;
}
var ts, vf;
function Dg() {
  if (vf) return ts;
  vf = 1;
  var e = Jy();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return ts = r, ts;
}
var ns, mf;
function sn() {
  if (mf) return ns;
  mf = 1;
  var e = We(), r = Kl(), t = Yy(), n = Dg();
  function a(i, s) {
    return e(i) ? i : r(i, s) ? [i] : t(n(i));
  }
  return ns = a, ns;
}
var as, yf;
function kt() {
  if (yf) return as;
  yf = 1;
  var e = rt();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return as = r, as;
}
var is, bf;
function on() {
  if (bf) return is;
  bf = 1;
  var e = sn(), r = kt();
  function t(n, a) {
    a = e(a, n);
    for (var i = 0, s = a.length; n != null && i < s; )
      n = n[r(a[i++])];
    return i && i == s ? n : void 0;
  }
  return is = t, is;
}
var ss, wf;
function Xy() {
  if (wf) return ss;
  wf = 1;
  var e = on();
  function r(t, n, a) {
    var i = t == null ? void 0 : e(t, n);
    return i === void 0 ? a : i;
  }
  return ss = r, ss;
}
var os, _f;
function Zy() {
  if (_f) return os;
  _f = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return os = e, os;
}
var ls, If;
function Mg() {
  if (If) return ls;
  If = 1;
  var e = sn(), r = Ct(), t = We(), n = Zt(), a = $l(), i = kt();
  function s(o, l, d) {
    l = e(l, o);
    for (var c = -1, f = l.length, p = !1; ++c < f; ) {
      var v = i(l[c]);
      if (!(p = o != null && d(o, v)))
        break;
      o = o[v];
    }
    return p || ++c != f ? p : (f = o == null ? 0 : o.length, !!f && a(f) && n(v, f) && (t(o) || r(o)));
  }
  return ls = s, ls;
}
var us, Cf;
function Fg() {
  if (Cf) return us;
  Cf = 1;
  var e = Zy(), r = Mg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return us = t, us;
}
var cs, Sf;
function eb() {
  if (Sf) return cs;
  Sf = 1;
  var e = Og(), r = Xy(), t = Fg(), n = Kl(), a = Ng(), i = $g(), s = kt(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? i(s(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return cs = d, cs;
}
var ds, kf;
function Lg() {
  if (kf) return ds;
  kf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return ds = e, ds;
}
var fs, qf;
function rb() {
  if (qf) return fs;
  qf = 1;
  var e = on();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return fs = r, fs;
}
var hs, Tf;
function tb() {
  if (Tf) return hs;
  Tf = 1;
  var e = Lg(), r = rb(), t = Kl(), n = kt();
  function a(i) {
    return t(i) ? e(n(i)) : r(i);
  }
  return hs = a, hs;
}
var ps, Ef;
function xr() {
  if (Ef) return ps;
  Ef = 1;
  var e = Hy(), r = eb(), t = Hr(), n = We(), a = tb();
  function i(s) {
    return typeof s == "function" ? s : s == null ? t : typeof s == "object" ? n(s) ? r(s[0], s[1]) : e(s) : a(s);
  }
  return ps = i, ps;
}
var gs, Rf;
function jg() {
  if (Rf) return gs;
  Rf = 1;
  var e = vg(), r = My(), t = xr(), n = We();
  function a(i, s) {
    var o = n(i) ? e : r;
    return o(i, t(s, 3));
  }
  return gs = a, gs;
}
var vs, xf;
function nb() {
  if (xf) return vs;
  xf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return vs = t, vs;
}
var ms, Pf;
function zg() {
  if (Pf) return ms;
  Pf = 1;
  var e = nb(), r = Mg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ms = t, ms;
}
var ys, Af;
function ab() {
  if (Af) return ys;
  Af = 1;
  var e = Ml(), r = et(), t = Ct(), n = We(), a = Rr(), i = Zr(), s = rn(), o = St(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || i(v) || o(v) || t(v)))
      return !v.length;
    var m = r(v);
    if (m == l || m == d)
      return !v.size;
    if (s(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return ys = p, ys;
}
var bs, Of;
function Ug() {
  if (Of) return bs;
  Of = 1;
  function e(r) {
    return r === void 0;
  }
  return bs = e, bs;
}
var ws, Nf;
function Bg() {
  if (Nf) return ws;
  Nf = 1;
  var e = nn(), r = Rr();
  function t(n, a) {
    var i = -1, s = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      s[++i] = a(o, l, d);
    }), s;
  }
  return ws = t, ws;
}
var _s, $f;
function Gg() {
  if ($f) return _s;
  $f = 1;
  var e = an(), r = xr(), t = Bg(), n = We();
  function a(i, s) {
    var o = n(i) ? e : t;
    return o(i, r(s, 3));
  }
  return _s = a, _s;
}
var Is, Df;
function ib() {
  if (Df) return Is;
  Df = 1;
  function e(r, t, n, a) {
    var i = -1, s = r == null ? 0 : r.length;
    for (a && s && (n = r[++i]); ++i < s; )
      n = t(n, r[i], i, r);
    return n;
  }
  return Is = e, Is;
}
var Cs, Mf;
function sb() {
  if (Mf) return Cs;
  Mf = 1;
  function e(r, t, n, a, i) {
    return i(r, function(s, o, l) {
      n = a ? (a = !1, s) : t(n, s, o, l);
    }), n;
  }
  return Cs = e, Cs;
}
var Ss, Ff;
function Kg() {
  if (Ff) return Ss;
  Ff = 1;
  var e = ib(), r = nn(), t = xr(), n = sb(), a = We();
  function i(s, o, l) {
    var d = a(s) ? e : n, c = arguments.length < 3;
    return d(s, t(o, 4), l, c, r);
  }
  return Ss = i, Ss;
}
var ks, Lf;
function ob() {
  if (Lf) return ks;
  Lf = 1;
  var e = Gr(), r = We(), t = Cr(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !r(i) && t(i) && e(i) == n;
  }
  return ks = a, ks;
}
var qs, jf;
function lb() {
  if (jf) return qs;
  jf = 1;
  var e = Lg(), r = e("length");
  return qs = r, qs;
}
var Ts, zf;
function ub() {
  if (zf) return Ts;
  zf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "\\u200d", o = RegExp("[" + s + e + a + i + "]");
  function l(d) {
    return o.test(d);
  }
  return Ts = l, Ts;
}
var Es, Uf;
function cb() {
  if (Uf) return Es;
  Uf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, i = "\\ufe0e\\ufe0f", s = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", m = d + "?", g = "[" + i + "]?", y = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + m + ")*", x = g + m + y, k = "(?:" + [c + o + "?", o, f, p, s].join("|") + ")", L = RegExp(l + "(?=" + l + ")|" + k + x, "g");
  function j(C) {
    for (var P = L.lastIndex = 0; L.test(C); )
      ++P;
    return P;
  }
  return Es = j, Es;
}
var Rs, Bf;
function db() {
  if (Bf) return Rs;
  Bf = 1;
  var e = lb(), r = ub(), t = cb();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return Rs = n, Rs;
}
var xs, Gf;
function fb() {
  if (Gf) return xs;
  Gf = 1;
  var e = Ml(), r = et(), t = Rr(), n = ob(), a = db(), i = "[object Map]", s = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == i || d == s ? l.size : e(l).length;
  }
  return xs = o, xs;
}
var Ps, Kf;
function hb() {
  if (Kf) return Ps;
  Kf = 1;
  var e = Nl(), r = Sg(), t = Bl(), n = xr(), a = tn(), i = We(), s = Zr(), o = _t(), l = gr(), d = St();
  function c(f, p, v) {
    var m = i(f), g = m || s(f) || d(f);
    if (p = n(p, 4), v == null) {
      var y = f && f.constructor;
      g ? v = m ? new y() : [] : l(f) ? v = o(y) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(x, k, L) {
      return p(v, x, k, L);
    }), v;
  }
  return Ps = c, Ps;
}
var As, Vf;
function pb() {
  if (Vf) return As;
  Vf = 1;
  var e = Xr(), r = Ct(), t = We(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return t(i) || r(i) || !!(n && i && i[n]);
  }
  return As = a, As;
}
var Os, Hf;
function Vl() {
  if (Hf) return Os;
  Hf = 1;
  var e = Ll(), r = pb();
  function t(n, a, i, s, o) {
    var l = -1, d = n.length;
    for (i || (i = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && i(c) ? a > 1 ? t(c, a - 1, i, s, o) : e(o, c) : s || (o[o.length] = c);
    }
    return o;
  }
  return Os = t, Os;
}
var Ns, Wf;
function gb() {
  if (Wf) return Ns;
  Wf = 1;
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
  return Ns = e, Ns;
}
var $s, Qf;
function Vg() {
  if (Qf) return $s;
  Qf = 1;
  var e = gb(), r = Math.max;
  function t(n, a, i) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var s = arguments, o = -1, l = r(s.length - a, 0), d = Array(l); ++o < l; )
        d[o] = s[a + o];
      o = -1;
      for (var c = Array(a + 1); ++o < a; )
        c[o] = s[o];
      return c[a] = i(d), e(n, this, c);
    };
  }
  return $s = t, $s;
}
var Ds, Yf;
function vb() {
  if (Yf) return Ds;
  Yf = 1;
  var e = zl(), r = dg(), t = Hr(), n = r ? function(a, i) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : t;
  return Ds = n, Ds;
}
var Ms, Jf;
function mb() {
  if (Jf) return Ms;
  Jf = 1;
  var e = 800, r = 16, t = Date.now;
  function n(a) {
    var i = 0, s = 0;
    return function() {
      var o = t(), l = r - (o - s);
      if (s = o, l > 0) {
        if (++i >= e)
          return arguments[0];
      } else
        i = 0;
      return a.apply(void 0, arguments);
    };
  }
  return Ms = n, Ms;
}
var Fs, Xf;
function Hg() {
  if (Xf) return Fs;
  Xf = 1;
  var e = vb(), r = mb(), t = r(e);
  return Fs = t, Fs;
}
var Ls, Zf;
function ln() {
  if (Zf) return Ls;
  Zf = 1;
  var e = Hr(), r = Vg(), t = Hg();
  function n(a, i) {
    return t(r(a, i, e), a + "");
  }
  return Ls = n, Ls;
}
var js, eh;
function Wg() {
  if (eh) return js;
  eh = 1;
  function e(r, t, n, a) {
    for (var i = r.length, s = n + (a ? 1 : -1); a ? s-- : ++s < i; )
      if (t(r[s], s, r))
        return s;
    return -1;
  }
  return js = e, js;
}
var zs, rh;
function yb() {
  if (rh) return zs;
  rh = 1;
  function e(r) {
    return r !== r;
  }
  return zs = e, zs;
}
var Us, th;
function bb() {
  if (th) return Us;
  th = 1;
  function e(r, t, n) {
    for (var a = n - 1, i = r.length; ++a < i; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Us = e, Us;
}
var Bs, nh;
function wb() {
  if (nh) return Bs;
  nh = 1;
  var e = Wg(), r = yb(), t = bb();
  function n(a, i, s) {
    return i === i ? t(a, i, s) : e(a, r, s);
  }
  return Bs = n, Bs;
}
var Gs, ah;
function _b() {
  if (ah) return Gs;
  ah = 1;
  var e = wb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Gs = r, Gs;
}
var Ks, ih;
function Ib() {
  if (ih) return Ks;
  ih = 1;
  function e(r, t, n) {
    for (var a = -1, i = r == null ? 0 : r.length; ++a < i; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ks = e, Ks;
}
var Vs, sh;
function Cb() {
  if (sh) return Vs;
  sh = 1;
  function e() {
  }
  return Vs = e, Vs;
}
var Hs, oh;
function Sb() {
  if (oh) return Hs;
  oh = 1;
  var e = _g(), r = Cb(), t = Gl(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : r;
  return Hs = a, Hs;
}
var Ws, lh;
function kb() {
  if (lh) return Ws;
  lh = 1;
  var e = xg(), r = _b(), t = Ib(), n = Pg(), a = Sb(), i = Gl(), s = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, m = !0, g = [], y = g;
    if (c)
      m = !1, p = t;
    else if (v >= s) {
      var x = d ? null : a(l);
      if (x)
        return i(x);
      m = !1, p = n, y = new e();
    } else
      y = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var k = l[f], L = d ? d(k) : k;
        if (k = c || k !== 0 ? k : 0, m && L === L) {
          for (var j = y.length; j--; )
            if (y[j] === L)
              continue e;
          d && y.push(L), g.push(k);
        } else p(y, L, c) || (y !== g && y.push(L), g.push(k));
      }
    return g;
  }
  return Ws = o, Ws;
}
var Qs, uh;
function Qg() {
  if (uh) return Qs;
  uh = 1;
  var e = Rr(), r = Cr();
  function t(n) {
    return r(n) && e(n);
  }
  return Qs = t, Qs;
}
var Ys, ch;
function qb() {
  if (ch) return Ys;
  ch = 1;
  var e = Vl(), r = ln(), t = kb(), n = Qg(), a = r(function(i) {
    return t(e(i, 1, n, !0));
  });
  return Ys = a, Ys;
}
var Js, dh;
function Tb() {
  if (dh) return Js;
  dh = 1;
  var e = an();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Js = r, Js;
}
var Xs, fh;
function Yg() {
  if (fh) return Xs;
  fh = 1;
  var e = Tb(), r = Lr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Xs = t, Xs;
}
var Zs, hh;
function vr() {
  if (hh) return Zs;
  hh = 1;
  var e;
  if (typeof Pl == "function")
    try {
      e = {
        clone: Ny(),
        constant: zl(),
        each: Rg(),
        filter: jg(),
        has: zg(),
        isArray: We(),
        isEmpty: ab(),
        isFunction: _t(),
        isUndefined: Ug(),
        keys: Lr(),
        map: Gg(),
        reduce: Kg(),
        size: fb(),
        transform: hb(),
        union: qb(),
        values: Yg()
      };
    } catch {
    }
  return e || (e = window._), Zs = e, Zs;
}
var eo, ph;
function Hl() {
  if (ph) return eo;
  ph = 1;
  var e = vr();
  eo = a;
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
    var x = l(this._isDirected, c, f, p);
    return c = x.v, f = x.w, Object.freeze(x), this._edgeObjs[y] = x, i(this._preds[f], c), i(this._sucs[c], f), this._in[f][y] = x, this._out[c][y] = x, this._edgeCount++, this;
  }, a.prototype.edge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p), m = this._edgeObjs[v];
    return m && (c = m.v, f = m.w, delete this._edgeLabels[v], delete this._edgeObjs[v], s(this._preds[f], c), s(this._sucs[c], f), delete this._in[f][v], delete this._out[c][v], this._edgeCount--), this;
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
  function i(c, f) {
    c[f] ? c[f]++ : c[f] = 1;
  }
  function s(c, f) {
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
    var x = { v: m, w: g };
    return v && (x.name = v), x;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return eo;
}
var ro, gh;
function Eb() {
  return gh || (gh = 1, ro = "2.1.8"), ro;
}
var to, vh;
function Rb() {
  return vh || (vh = 1, to = {
    Graph: Hl(),
    version: Eb()
  }), to;
}
var no, mh;
function xb() {
  if (mh) return no;
  mh = 1;
  var e = vr(), r = Hl();
  no = {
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
      var l = s.node(o), d = s.parent(o), c = { v: o };
      return e.isUndefined(l) || (c.value = l), e.isUndefined(d) || (c.parent = d), c;
    });
  }
  function a(s) {
    return e.map(s.edges(), function(o) {
      var l = s.edge(o), d = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (d.name = o.name), e.isUndefined(l) || (d.value = l), d;
    });
  }
  function i(s) {
    var o = new r(s.options).setGraph(s.value);
    return e.each(s.nodes, function(l) {
      o.setNode(l.v, l.value), l.parent && o.setParent(l.v, l.parent);
    }), e.each(s.edges, function(l) {
      o.setEdge({ v: l.v, w: l.w, name: l.name }, l.value);
    }), o;
  }
  return no;
}
var ao, yh;
function Pb() {
  if (yh) return ao;
  yh = 1;
  var e = vr();
  ao = r;
  function r(t) {
    var n = {}, a = [], i;
    function s(o) {
      e.has(n, o) || (n[o] = !0, i.push(o), e.each(t.successors(o), s), e.each(t.predecessors(o), s));
    }
    return e.each(t.nodes(), function(o) {
      i = [], s(o), i.length && a.push(i);
    }), a;
  }
  return ao;
}
var io, bh;
function Jg() {
  if (bh) return io;
  bh = 1;
  var e = vr();
  io = r;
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
  }, io;
}
var so, wh;
function Xg() {
  if (wh) return so;
  wh = 1;
  var e = vr(), r = Jg();
  so = n;
  var t = e.constant(1);
  function n(i, s, o, l) {
    return a(
      i,
      String(s),
      o || t,
      l || function(d) {
        return i.outEdges(d);
      }
    );
  }
  function a(i, s, o, l) {
    var d = {}, c = new r(), f, p, v = function(m) {
      var g = m.v !== f ? m.v : m.w, y = d[g], x = o(m), k = p.distance + x;
      if (x < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + m + " Weight: " + x);
      k < y.distance && (y.distance = k, y.predecessor = f, c.decrease(g, k));
    };
    for (i.nodes().forEach(function(m) {
      var g = m === s ? 0 : Number.POSITIVE_INFINITY;
      d[m] = { distance: g }, c.add(m, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return so;
}
var oo, _h;
function Ab() {
  if (_h) return oo;
  _h = 1;
  var e = Xg(), r = vr();
  oo = t;
  function t(n, a, i) {
    return r.transform(n.nodes(), function(s, o) {
      s[o] = e(n, o, a, i);
    }, {});
  }
  return oo;
}
var lo, Ih;
function Zg() {
  if (Ih) return lo;
  Ih = 1;
  var e = vr();
  lo = r;
  function r(t) {
    var n = 0, a = [], i = {}, s = [];
    function o(l) {
      var d = i[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(l), t.successors(l).forEach(function(p) {
        e.has(i, p) ? i[p].onStack && (d.lowlink = Math.min(d.lowlink, i[p].index)) : (o(p), d.lowlink = Math.min(d.lowlink, i[p].lowlink));
      }), d.lowlink === d.index) {
        var c = [], f;
        do
          f = a.pop(), i[f].onStack = !1, c.push(f);
        while (l !== f);
        s.push(c);
      }
    }
    return t.nodes().forEach(function(l) {
      e.has(i, l) || o(l);
    }), s;
  }
  return lo;
}
var uo, Ch;
function Ob() {
  if (Ch) return uo;
  Ch = 1;
  var e = vr(), r = Zg();
  uo = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return uo;
}
var co, Sh;
function Nb() {
  if (Sh) return co;
  Sh = 1;
  var e = vr();
  co = t;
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
    var o = {}, l = a.nodes();
    return l.forEach(function(d) {
      o[d] = {}, o[d][d] = { distance: 0 }, l.forEach(function(c) {
        d !== c && (o[d][c] = { distance: Number.POSITIVE_INFINITY });
      }), s(d).forEach(function(c) {
        var f = c.v === d ? c.w : c.v, p = i(c);
        o[d][f] = { distance: p, predecessor: d };
      });
    }), l.forEach(function(d) {
      var c = o[d];
      l.forEach(function(f) {
        var p = o[f];
        l.forEach(function(v) {
          var m = p[d], g = c[v], y = p[v], x = m.distance + g.distance;
          x < y.distance && (y.distance = x, y.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return co;
}
var fo, kh;
function ev() {
  if (kh) return fo;
  kh = 1;
  var e = vr();
  fo = r, r.CycleException = t;
  function r(n) {
    var a = {}, i = {}, s = [];
    function o(l) {
      if (e.has(i, l))
        throw new t();
      e.has(a, l) || (i[l] = !0, a[l] = !0, e.each(n.predecessors(l), o), delete i[l], s.push(l));
    }
    if (e.each(n.sinks(), o), e.size(a) !== n.nodeCount())
      throw new t();
    return s;
  }
  function t() {
  }
  return t.prototype = new Error(), fo;
}
var ho, qh;
function $b() {
  if (qh) return ho;
  qh = 1;
  var e = ev();
  ho = r;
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
  return ho;
}
var po, Th;
function rv() {
  if (Th) return po;
  Th = 1;
  var e = vr();
  po = r;
  function r(n, a, i) {
    e.isArray(a) || (a = [a]);
    var s = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], l = {};
    return e.each(a, function(d) {
      if (!n.hasNode(d))
        throw new Error("Graph does not have node: " + d);
      t(n, d, i === "post", l, s, o);
    }), o;
  }
  function t(n, a, i, s, o, l) {
    e.has(s, a) || (s[a] = !0, i || l.push(a), e.each(o(a), function(d) {
      t(n, d, i, s, o, l);
    }), i && l.push(a));
  }
  return po;
}
var go, Eh;
function Db() {
  if (Eh) return go;
  Eh = 1;
  var e = rv();
  go = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return go;
}
var vo, Rh;
function Mb() {
  if (Rh) return vo;
  Rh = 1;
  var e = rv();
  vo = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return vo;
}
var mo, xh;
function Fb() {
  if (xh) return mo;
  xh = 1;
  var e = vr(), r = Hl(), t = Jg();
  mo = n;
  function n(a, i) {
    var s = new r(), o = {}, l = new t(), d;
    function c(p) {
      var v = p.v === d ? p.w : p.v, m = l.priority(v);
      if (m !== void 0) {
        var g = i(p);
        g < m && (o[v] = d, l.decrease(v, g));
      }
    }
    if (a.nodeCount() === 0)
      return s;
    e.each(a.nodes(), function(p) {
      l.add(p, Number.POSITIVE_INFINITY), s.setNode(p);
    }), l.decrease(a.nodes()[0], 0);
    for (var f = !1; l.size() > 0; ) {
      if (d = l.removeMin(), e.has(o, d))
        s.setEdge(d, o[d]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + a);
        f = !0;
      }
      a.nodeEdges(d).forEach(c);
    }
    return s;
  }
  return mo;
}
var yo, Ph;
function Lb() {
  return Ph || (Ph = 1, yo = {
    components: Pb(),
    dijkstra: Xg(),
    dijkstraAll: Ab(),
    findCycles: Ob(),
    floydWarshall: Nb(),
    isAcyclic: $b(),
    postorder: Db(),
    preorder: Mb(),
    prim: Fb(),
    tarjan: Zg(),
    topsort: ev()
  }), yo;
}
var bo, Ah;
function jb() {
  if (Ah) return bo;
  Ah = 1;
  var e = Rb();
  return bo = {
    Graph: e.Graph,
    json: xb(),
    alg: Lb(),
    version: e.version
  }, bo;
}
var Ut;
if (typeof Pl == "function")
  try {
    Ut = jb();
  } catch {
  }
Ut || (Ut = window.graphlib);
var br = Ut, wo, Oh;
function zb() {
  if (Oh) return wo;
  Oh = 1;
  var e = qg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return wo = n, wo;
}
var _o, Nh;
function un() {
  if (Nh) return _o;
  Nh = 1;
  var e = Jr(), r = Rr(), t = Zt(), n = gr();
  function a(i, s, o) {
    if (!n(o))
      return !1;
    var l = typeof s;
    return (l == "number" ? r(o) && t(s, o.length) : l == "string" && s in o) ? e(o[s], i) : !1;
  }
  return _o = a, _o;
}
var Io, $h;
function Ub() {
  if ($h) return Io;
  $h = 1;
  var e = ln(), r = Jr(), t = un(), n = Vr(), a = Object.prototype, i = a.hasOwnProperty, s = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), m = -1, g = v.length; ++m < g; ) {
        var y = v[m], x = o[y];
        (x === void 0 || r(x, a[y]) && !i.call(o, y)) && (o[y] = p[y]);
      }
    return o;
  });
  return Io = s, Io;
}
var Co, Dh;
function Bb() {
  if (Dh) return Co;
  Dh = 1;
  var e = xr(), r = Rr(), t = Lr();
  function n(a) {
    return function(i, s, o) {
      var l = Object(i);
      if (!r(i)) {
        var d = e(s, 3);
        i = t(i), s = function(f) {
          return d(l[f], f, l);
        };
      }
      var c = a(i, s, o);
      return c > -1 ? l[d ? i[c] : c] : void 0;
    };
  }
  return Co = n, Co;
}
var So, Mh;
function Gb() {
  if (Mh) return So;
  Mh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return So = r, So;
}
var ko, Fh;
function Kb() {
  if (Fh) return ko;
  Fh = 1;
  var e = Gb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return ko = t, ko;
}
var qo, Lh;
function Vb() {
  if (Lh) return qo;
  Lh = 1;
  var e = Kb(), r = gr(), t = rt(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, s = /^0o[0-7]+$/i, o = parseInt;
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
    var f = i.test(d);
    return f || s.test(d) ? o(d.slice(2), f ? 2 : 8) : a.test(d) ? n : +d;
  }
  return qo = l, qo;
}
var To, jh;
function tv() {
  if (jh) return To;
  jh = 1;
  var e = Vb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var i = a < 0 ? -1 : 1;
      return i * t;
    }
    return a === a ? a : 0;
  }
  return To = n, To;
}
var Eo, zh;
function Hb() {
  if (zh) return Eo;
  zh = 1;
  var e = tv();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return Eo = r, Eo;
}
var Ro, Uh;
function Wb() {
  if (Uh) return Ro;
  Uh = 1;
  var e = Wg(), r = xr(), t = Hb(), n = Math.max;
  function a(i, s, o) {
    var l = i == null ? 0 : i.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(i, r(s, 3), d);
  }
  return Ro = a, Ro;
}
var xo, Bh;
function Qb() {
  if (Bh) return xo;
  Bh = 1;
  var e = Bb(), r = Wb(), t = e(r);
  return xo = t, xo;
}
var Po, Gh;
function nv() {
  if (Gh) return Po;
  Gh = 1;
  var e = Vl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return Po = r, Po;
}
var Ao, Kh;
function Yb() {
  if (Kh) return Ao;
  Kh = 1;
  var e = Ul(), r = Tg(), t = Vr();
  function n(a, i) {
    return a == null ? a : e(a, r(i), t);
  }
  return Ao = n, Ao;
}
var Oo, Vh;
function Jb() {
  if (Vh) return Oo;
  Vh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return Oo = e, Oo;
}
var No, Hh;
function Xb() {
  if (Hh) return No;
  Hh = 1;
  var e = Jt(), r = Bl(), t = xr();
  function n(a, i) {
    var s = {};
    return i = t(i, 3), r(a, function(o, l, d) {
      e(s, l, i(o, l, d));
    }), s;
  }
  return No = n, No;
}
var $o, Wh;
function Wl() {
  if (Wh) return $o;
  Wh = 1;
  var e = rt();
  function r(t, n, a) {
    for (var i = -1, s = t.length; ++i < s; ) {
      var o = t[i], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return $o = r, $o;
}
var Do, Qh;
function Zb() {
  if (Qh) return Do;
  Qh = 1;
  function e(r, t) {
    return r > t;
  }
  return Do = e, Do;
}
var Mo, Yh;
function ew() {
  if (Yh) return Mo;
  Yh = 1;
  var e = Wl(), r = Zb(), t = Hr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Mo = n, Mo;
}
var Fo, Jh;
function av() {
  if (Jh) return Fo;
  Jh = 1;
  var e = Jt(), r = Jr();
  function t(n, a, i) {
    (i !== void 0 && !r(n[a], i) || i === void 0 && !(a in n)) && e(n, a, i);
  }
  return Fo = t, Fo;
}
var Lo, Xh;
function rw() {
  if (Xh) return Lo;
  Xh = 1;
  var e = Gr(), r = tn(), t = Cr(), n = "[object Object]", a = Function.prototype, i = Object.prototype, s = a.toString, o = i.hasOwnProperty, l = s.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && s.call(p) == l;
  }
  return Lo = d, Lo;
}
var jo, Zh;
function iv() {
  if (Zh) return jo;
  Zh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return jo = e, jo;
}
var zo, ep;
function tw() {
  if (ep) return zo;
  ep = 1;
  var e = It(), r = Vr();
  function t(n) {
    return e(n, r(n));
  }
  return zo = t, zo;
}
var Uo, rp;
function nw() {
  if (rp) return Uo;
  rp = 1;
  var e = av(), r = pg(), t = Cg(), n = gg(), a = kg(), i = Ct(), s = We(), o = Qg(), l = Zr(), d = _t(), c = gr(), f = rw(), p = St(), v = iv(), m = tw();
  function g(y, x, k, L, j, C, P) {
    var F = v(y, k), S = v(x, k), O = P.get(S);
    if (O) {
      e(y, k, O);
      return;
    }
    var z = C ? C(F, S, k + "", y, x, P) : void 0, K = z === void 0;
    if (K) {
      var re = s(S), se = !re && l(S), qe = !re && !se && p(S);
      z = S, re || se || qe ? s(F) ? z = F : o(F) ? z = n(F) : se ? (K = !1, z = r(S, !0)) : qe ? (K = !1, z = t(S, !0)) : z = [] : f(S) || i(S) ? (z = F, i(F) ? z = m(F) : (!c(F) || d(F)) && (z = a(S))) : K = !1;
    }
    K && (P.set(S, z), j(z, S, L, C, P), P.delete(S)), e(y, k, z);
  }
  return Uo = g, Uo;
}
var Bo, tp;
function aw() {
  if (tp) return Bo;
  tp = 1;
  var e = Yt(), r = av(), t = Ul(), n = nw(), a = gr(), i = Vr(), s = iv();
  function o(l, d, c, f, p) {
    l !== d && t(d, function(v, m) {
      if (p || (p = new e()), a(v))
        n(l, d, m, c, o, f, p);
      else {
        var g = f ? f(s(l, m), v, m + "", l, d, p) : void 0;
        g === void 0 && (g = v), r(l, m, g);
      }
    }, i);
  }
  return Bo = o, Bo;
}
var Go, np;
function iw() {
  if (np) return Go;
  np = 1;
  var e = ln(), r = un();
  function t(n) {
    return e(function(a, i) {
      var s = -1, o = i.length, l = o > 1 ? i[o - 1] : void 0, d = o > 2 ? i[2] : void 0;
      for (l = n.length > 3 && typeof l == "function" ? (o--, l) : void 0, d && r(i[0], i[1], d) && (l = o < 3 ? void 0 : l, o = 1), a = Object(a); ++s < o; ) {
        var c = i[s];
        c && n(a, c, s, l);
      }
      return a;
    });
  }
  return Go = t, Go;
}
var Ko, ap;
function sw() {
  if (ap) return Ko;
  ap = 1;
  var e = aw(), r = iw(), t = r(function(n, a, i) {
    e(n, a, i);
  });
  return Ko = t, Ko;
}
var Vo, ip;
function sv() {
  if (ip) return Vo;
  ip = 1;
  function e(r, t) {
    return r < t;
  }
  return Vo = e, Vo;
}
var Ho, sp;
function ow() {
  if (sp) return Ho;
  sp = 1;
  var e = Wl(), r = sv(), t = Hr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Ho = n, Ho;
}
var Wo, op;
function lw() {
  if (op) return Wo;
  op = 1;
  var e = Wl(), r = xr(), t = sv();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return Wo = n, Wo;
}
var Qo, lp;
function uw() {
  if (lp) return Qo;
  lp = 1;
  var e = yr(), r = function() {
    return e.Date.now();
  };
  return Qo = r, Qo;
}
var Yo, up;
function cw() {
  if (up) return Yo;
  up = 1;
  var e = Xt(), r = sn(), t = Zt(), n = gr(), a = kt();
  function i(s, o, l, d) {
    if (!n(s))
      return s;
    o = r(o, s);
    for (var c = -1, f = o.length, p = f - 1, v = s; v != null && ++c < f; ) {
      var m = a(o[c]), g = l;
      if (m === "__proto__" || m === "constructor" || m === "prototype")
        return s;
      if (c != p) {
        var y = v[m];
        g = d ? d(y, m, v) : void 0, g === void 0 && (g = n(y) ? y : t(o[c + 1]) ? [] : {});
      }
      e(v, m, g), v = v[m];
    }
    return s;
  }
  return Yo = i, Yo;
}
var Jo, cp;
function dw() {
  if (cp) return Jo;
  cp = 1;
  var e = on(), r = cw(), t = sn();
  function n(a, i, s) {
    for (var o = -1, l = i.length, d = {}; ++o < l; ) {
      var c = i[o], f = e(a, c);
      s(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Jo = n, Jo;
}
var Xo, dp;
function fw() {
  if (dp) return Xo;
  dp = 1;
  var e = dw(), r = Fg();
  function t(n, a) {
    return e(n, a, function(i, s) {
      return r(n, s);
    });
  }
  return Xo = t, Xo;
}
var Zo, fp;
function hw() {
  if (fp) return Zo;
  fp = 1;
  var e = nv(), r = Vg(), t = Hg();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Zo = n, Zo;
}
var el, hp;
function pw() {
  if (hp) return el;
  hp = 1;
  var e = fw(), r = hw(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return el = t, el;
}
var rl, pp;
function gw() {
  if (pp) return rl;
  pp = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, i, s) {
    for (var o = -1, l = r(e((a - n) / (i || 1)), 0), d = Array(l); l--; )
      d[s ? l : ++o] = n, n += i;
    return d;
  }
  return rl = t, rl;
}
var tl, gp;
function vw() {
  if (gp) return tl;
  gp = 1;
  var e = gw(), r = un(), t = tv();
  function n(a) {
    return function(i, s, o) {
      return o && typeof o != "number" && r(i, s, o) && (s = o = void 0), i = t(i), s === void 0 ? (s = i, i = 0) : s = t(s), o = o === void 0 ? i < s ? 1 : -1 : t(o), e(i, s, o, a);
    };
  }
  return tl = n, tl;
}
var nl, vp;
function mw() {
  if (vp) return nl;
  vp = 1;
  var e = vw(), r = e();
  return nl = r, nl;
}
var al, mp;
function yw() {
  if (mp) return al;
  mp = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return al = e, al;
}
var il, yp;
function bw() {
  if (yp) return il;
  yp = 1;
  var e = rt();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, i = t === null, s = t === t, o = e(t), l = n !== void 0, d = n === null, c = n === n, f = e(n);
      if (!d && !f && !o && t > n || o && l && c && !d && !f || i && l && c || !a && c || !s)
        return 1;
      if (!i && !o && !f && t < n || f && a && s && !i && !o || d && a && s || !l && s || !c)
        return -1;
    }
    return 0;
  }
  return il = r, il;
}
var sl, bp;
function ww() {
  if (bp) return sl;
  bp = 1;
  var e = bw();
  function r(t, n, a) {
    for (var i = -1, s = t.criteria, o = n.criteria, l = s.length, d = a.length; ++i < l; ) {
      var c = e(s[i], o[i]);
      if (c) {
        if (i >= d)
          return c;
        var f = a[i];
        return c * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return sl = r, sl;
}
var ol, wp;
function _w() {
  if (wp) return ol;
  wp = 1;
  var e = an(), r = on(), t = xr(), n = Bg(), a = yw(), i = en(), s = ww(), o = Hr(), l = We();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(y) {
        return r(y, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, i(t));
    var m = n(c, function(g, y, x) {
      var k = e(f, function(L) {
        return L(g);
      });
      return { criteria: k, index: ++v, value: g };
    });
    return a(m, function(g, y) {
      return s(g, y, p);
    });
  }
  return ol = d, ol;
}
var ll, _p;
function Iw() {
  if (_p) return ll;
  _p = 1;
  var e = Vl(), r = _w(), t = ln(), n = un(), a = t(function(i, s) {
    if (i == null)
      return [];
    var o = s.length;
    return o > 1 && n(i, s[0], s[1]) ? s = [] : o > 2 && n(s[0], s[1], s[2]) && (s = [s[0]]), r(i, e(s, 1), []);
  });
  return ll = a, ll;
}
var ul, Ip;
function Cw() {
  if (Ip) return ul;
  Ip = 1;
  var e = Dg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return ul = t, ul;
}
var cl, Cp;
function Sw() {
  if (Cp) return cl;
  Cp = 1;
  function e(r, t, n) {
    for (var a = -1, i = r.length, s = t.length, o = {}; ++a < i; ) {
      var l = a < s ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return cl = e, cl;
}
var dl, Sp;
function kw() {
  if (Sp) return dl;
  Sp = 1;
  var e = Xt(), r = Sw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return dl = t, dl;
}
var Bt;
if (typeof Pl == "function")
  try {
    Bt = {
      cloneDeep: zb(),
      constant: zl(),
      defaults: Ub(),
      each: Rg(),
      filter: jg(),
      find: Qb(),
      flatten: nv(),
      forEach: Eg(),
      forIn: Yb(),
      has: zg(),
      isUndefined: Ug(),
      last: Jb(),
      map: Gg(),
      mapValues: Xb(),
      max: ew(),
      merge: sw(),
      min: ow(),
      minBy: lw(),
      now: uw(),
      pick: pw(),
      range: mw(),
      reduce: Kg(),
      sortBy: Iw(),
      uniqueId: Cw(),
      values: Yg(),
      zipObject: kw()
    };
  } catch {
  }
Bt || (Bt = window._);
var ze = Bt, qw = cn;
function cn() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
cn.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return ov(r), r;
};
cn.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && ov(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
cn.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Tw)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function ov(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Tw(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var qr = ze, Ew = br.Graph, Rw = qw, xw = Aw, Pw = qr.constant(1);
function Aw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = Nw(e, r || Pw), n = Ow(t.graph, t.buckets, t.zeroIdx);
  return qr.flatten(qr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function Ow(e, r, t) {
  for (var n = [], a = r[r.length - 1], i = r[0], s; e.nodeCount(); ) {
    for (; s = i.dequeue(); )
      fl(e, r, t, s);
    for (; s = a.dequeue(); )
      fl(e, r, t, s);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (s = r[o].dequeue(), s) {
          n = n.concat(fl(e, r, t, s, !0));
          break;
        }
    }
  }
  return n;
}
function fl(e, r, t, n, a) {
  var i = a ? [] : void 0;
  return qr.forEach(e.inEdges(n.v), function(s) {
    var o = e.edge(s), l = e.node(s.v);
    a && i.push({ v: s.v, w: s.w }), l.out -= o, kl(r, t, l);
  }), qr.forEach(e.outEdges(n.v), function(s) {
    var o = e.edge(s), l = s.w, d = e.node(l);
    d.in -= o, kl(r, t, d);
  }), e.removeNode(n.v), i;
}
function Nw(e, r) {
  var t = new Ew(), n = 0, a = 0;
  qr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), qr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var i = qr.range(a + n + 3).map(function() {
    return new Rw();
  }), s = n + 1;
  return qr.forEach(t.nodes(), function(o) {
    kl(i, s, t.node(o));
  }), { graph: t, buckets: i, zeroIdx: s };
}
function kl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Br = ze, $w = xw, Dw = {
  run: Mw,
  undo: Lw
};
function Mw(e) {
  var r = e.graph().acyclicer === "greedy" ? $w(e, t(e)) : Fw(e);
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
function Fw(e) {
  var r = [], t = {}, n = {};
  function a(i) {
    Br.has(n, i) || (n[i] = !0, t[i] = !0, Br.forEach(e.outEdges(i), function(s) {
      Br.has(t, s.w) ? r.push(s) : a(s.w);
    }), delete t[i]);
  }
  return Br.forEach(e.nodes(), a), r;
}
function Lw(e) {
  Br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var Re = ze, lv = br.Graph, lr = {
  addDummyNode: uv,
  simplify: jw,
  asNonCompoundGraph: zw,
  successorWeights: Uw,
  predecessorWeights: Bw,
  intersectRect: Gw,
  buildLayerMatrix: Kw,
  normalizeRanks: Vw,
  removeEmptyRanks: Hw,
  addBorderNode: Ww,
  maxRank: cv,
  partition: Qw,
  time: Yw,
  notime: Jw
};
function uv(e, r, t, n) {
  var a;
  do
    a = Re.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function jw(e) {
  var r = new lv().setGraph(e.graph());
  return Re.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), Re.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function zw(e) {
  var r = new lv({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Re.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Re.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Uw(e) {
  var r = Re.map(e.nodes(), function(t) {
    var n = {};
    return Re.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Re.zipObject(e.nodes(), r);
}
function Bw(e) {
  var r = Re.map(e.nodes(), function(t) {
    var n = {};
    return Re.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Re.zipObject(e.nodes(), r);
}
function Gw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, i = r.y - n, s = e.width / 2, o = e.height / 2;
  if (!a && !i)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(i) * s > Math.abs(a) * o ? (i < 0 && (o = -o), l = o * a / i, d = o) : (a < 0 && (s = -s), l = s, d = s * i / a), { x: t + l, y: n + d };
}
function Kw(e) {
  var r = Re.map(Re.range(cv(e) + 1), function() {
    return [];
  });
  return Re.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Re.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function Vw(e) {
  var r = Re.min(Re.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Re.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Re.has(n, "rank") && (n.rank -= r);
  });
}
function Hw(e) {
  var r = Re.min(Re.map(e.nodes(), function(i) {
    return e.node(i).rank;
  })), t = [];
  Re.forEach(e.nodes(), function(i) {
    var s = e.node(i).rank - r;
    t[s] || (t[s] = []), t[s].push(i);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  Re.forEach(t, function(i, s) {
    Re.isUndefined(i) && s % a !== 0 ? --n : n && Re.forEach(i, function(o) {
      e.node(o).rank += n;
    });
  });
}
function Ww(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), uv(e, "border", a, r);
}
function cv(e) {
  return Re.max(Re.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!Re.isUndefined(t))
      return t;
  }));
}
function Qw(e, r) {
  var t = { lhs: [], rhs: [] };
  return Re.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Yw(e, r) {
  var t = Re.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Re.now() - t) + "ms");
  }
}
function Jw(e, r) {
  return r();
}
var dv = ze, Xw = lr, Zw = {
  run: e_,
  undo: t_
};
function e_(e) {
  e.graph().dummyChains = [], dv.forEach(e.edges(), function(r) {
    r_(e, r);
  });
}
function r_(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, i = e.node(a).rank, s = r.name, o = e.edge(r), l = o.labelRank;
  if (i !== n + 1) {
    e.removeEdge(r);
    var d, c, f;
    for (f = 0, ++n; n < i; ++f, ++n)
      o.points = [], c = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, d = Xw.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, s), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, s);
  }
}
function t_(e) {
  dv.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Ot = ze, dn = {
  longestPath: n_,
  slack: a_
};
function n_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (Ot.has(r, n))
      return a.rank;
    r[n] = !0;
    var i = Ot.min(Ot.map(e.outEdges(n), function(s) {
      return t(s.w) - e.edge(s).minlen;
    }));
    return (i === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    i === void 0 || // return value of _.map([]) for Lodash 4
    i === null) && (i = 0), a.rank = i;
  }
  Ot.forEach(e.sources(), t);
}
function a_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Gt = ze, i_ = br.Graph, Kt = dn.slack, fv = s_;
function s_(e) {
  var r = new i_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, i; o_(r, e) < n; )
    a = l_(r, e), i = r.hasNode(a.v) ? Kt(e, a) : -Kt(e, a), u_(r, e, i);
  return r;
}
function o_(e, r) {
  function t(n) {
    Gt.forEach(r.nodeEdges(n), function(a) {
      var i = a.v, s = n === i ? a.w : i;
      !e.hasNode(s) && !Kt(r, a) && (e.setNode(s, {}), e.setEdge(n, s, {}), t(s));
    });
  }
  return Gt.forEach(e.nodes(), t), e.nodeCount();
}
function l_(e, r) {
  return Gt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Kt(r, t);
  });
}
function u_(e, r, t) {
  Gt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Er = ze, c_ = fv, d_ = dn.slack, f_ = dn.longestPath, h_ = br.alg.preorder, p_ = br.alg.postorder, g_ = lr.simplify, v_ = Wr;
Wr.initLowLimValues = Yl;
Wr.initCutValues = Ql;
Wr.calcCutValue = hv;
Wr.leaveEdge = gv;
Wr.enterEdge = vv;
Wr.exchangeEdges = mv;
function Wr(e) {
  e = g_(e), f_(e);
  var r = c_(e);
  Yl(r), Ql(r, e);
  for (var t, n; t = gv(r); )
    n = vv(r, e, t), mv(r, e, t, n);
}
function Ql(e, r) {
  var t = p_(e, e.nodes());
  t = t.slice(0, t.length - 1), Er.forEach(t, function(n) {
    m_(e, r, n);
  });
}
function m_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = hv(e, r, t);
}
function hv(e, r, t) {
  var n = e.node(t), a = n.parent, i = !0, s = r.edge(t, a), o = 0;
  return s || (i = !1, s = r.edge(a, t)), o = s.weight, Er.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === i, p = r.edge(l).weight;
      if (o += f ? p : -p, b_(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Yl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), pv(e, {}, 1, r);
}
function pv(e, r, t, n, a) {
  var i = t, s = e.node(n);
  return r[n] = !0, Er.forEach(e.neighbors(n), function(o) {
    Er.has(r, o) || (t = pv(e, r, t, o, n));
  }), s.low = i, s.lim = t++, a ? s.parent = a : delete s.parent, t;
}
function gv(e) {
  return Er.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function vv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var i = e.node(n), s = e.node(a), o = i, l = !1;
  i.lim > s.lim && (o = s, l = !0);
  var d = Er.filter(r.edges(), function(c) {
    return l === kp(e, e.node(c.v), o) && l !== kp(e, e.node(c.w), o);
  });
  return Er.minBy(d, function(c) {
    return d_(r, c);
  });
}
function mv(e, r, t, n) {
  var a = t.v, i = t.w;
  e.removeEdge(a, i), e.setEdge(n.v, n.w, {}), Yl(e), Ql(e, r), y_(e, r);
}
function y_(e, r) {
  var t = Er.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = h_(e, t);
  n = n.slice(1), Er.forEach(n, function(a) {
    var i = e.node(a).parent, s = r.edge(a, i), o = !1;
    s || (s = r.edge(i, a), o = !0), r.node(a).rank = r.node(i).rank + (o ? s.minlen : -s.minlen);
  });
}
function b_(e, r, t) {
  return e.hasEdge(r, t);
}
function kp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var w_ = dn, yv = w_.longestPath, __ = fv, I_ = v_, C_ = S_;
function S_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      qp(e);
      break;
    case "tight-tree":
      q_(e);
      break;
    case "longest-path":
      k_(e);
      break;
    default:
      qp(e);
  }
}
var k_ = yv;
function q_(e) {
  yv(e), __(e);
}
function qp(e) {
  I_(e);
}
var ql = ze, T_ = E_;
function E_(e) {
  var r = x_(e);
  ql.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, i = R_(e, r, a.v, a.w), s = i.path, o = i.lca, l = 0, d = s[l], c = !0; t !== a.w; ) {
      if (n = e.node(t), c) {
        for (; (d = s[l]) !== o && e.node(d).maxRank < n.rank; )
          l++;
        d === o && (c = !1);
      }
      if (!c) {
        for (; l < s.length - 1 && e.node(d = s[l + 1]).minRank <= n.rank; )
          l++;
        d = s[l];
      }
      e.setParent(t, d), t = e.successors(t)[0];
    }
  });
}
function R_(e, r, t, n) {
  var a = [], i = [], s = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > s || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    i.push(l);
  return { path: a.concat(i.reverse()), lca: d };
}
function x_(e) {
  var r = {}, t = 0;
  function n(a) {
    var i = t;
    ql.forEach(e.children(a), n), r[a] = { low: i, lim: t++ };
  }
  return ql.forEach(e.children(), n), r;
}
var Tr = ze, Tl = lr, P_ = {
  run: A_,
  cleanup: $_
};
function A_(e) {
  var r = Tl.addDummyNode(e, "root", {}, "_root"), t = O_(e), n = Tr.max(Tr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, Tr.forEach(e.edges(), function(s) {
    e.edge(s).minlen *= a;
  });
  var i = N_(e) + 1;
  Tr.forEach(e.children(), function(s) {
    bv(e, r, a, i, n, t, s);
  }), e.graph().nodeRankFactor = a;
}
function bv(e, r, t, n, a, i, s) {
  var o = e.children(s);
  if (!o.length) {
    s !== r && e.setEdge(r, s, { weight: 0, minlen: t });
    return;
  }
  var l = Tl.addBorderNode(e, "_bt"), d = Tl.addBorderNode(e, "_bb"), c = e.node(s);
  e.setParent(l, s), c.borderTop = l, e.setParent(d, s), c.borderBottom = d, Tr.forEach(o, function(f) {
    bv(e, r, t, n, a, i, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, m = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, y = v !== m ? 1 : a - i[s] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    }), e.setEdge(m, d, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    });
  }), e.parent(s) || e.setEdge(r, l, { weight: 0, minlen: a + i[s] });
}
function O_(e) {
  var r = {};
  function t(n, a) {
    var i = e.children(n);
    i && i.length && Tr.forEach(i, function(s) {
      t(s, a + 1);
    }), r[n] = a;
  }
  return Tr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function N_(e) {
  return Tr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function $_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Tr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var hl = ze, D_ = lr, M_ = F_;
function F_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && hl.forEach(n, r), hl.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var i = a.minRank, s = a.maxRank + 1; i < s; ++i)
        Tp(e, "borderLeft", "_bl", t, a, i), Tp(e, "borderRight", "_br", t, a, i);
    }
  }
  hl.forEach(e.children(), r);
}
function Tp(e, r, t, n, a, i) {
  var s = { width: 0, height: 0, rank: i, borderType: r }, o = a[r][i - 1], l = D_.addDummyNode(e, "border", s, t);
  a[r][i] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var Ir = ze, L_ = {
  adjust: j_,
  undo: z_
};
function j_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && wv(e);
}
function z_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && U_(e), (r === "lr" || r === "rl") && (B_(e), wv(e));
}
function wv(e) {
  Ir.forEach(e.nodes(), function(r) {
    Ep(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    Ep(e.edge(r));
  });
}
function Ep(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function U_(e) {
  Ir.forEach(e.nodes(), function(r) {
    pl(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    Ir.forEach(t.points, pl), Ir.has(t, "y") && pl(t);
  });
}
function pl(e) {
  e.y = -e.y;
}
function B_(e) {
  Ir.forEach(e.nodes(), function(r) {
    gl(e.node(r));
  }), Ir.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    Ir.forEach(t.points, gl), Ir.has(t, "x") && gl(t);
  });
}
function gl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Sr = ze, G_ = K_;
function K_(e) {
  var r = {}, t = Sr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Sr.max(Sr.map(t, function(o) {
    return e.node(o).rank;
  })), a = Sr.map(Sr.range(n + 1), function() {
    return [];
  });
  function i(o) {
    if (!Sr.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), Sr.forEach(e.successors(o), i);
    }
  }
  var s = Sr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Sr.forEach(s, i), a;
}
var Nr = ze, V_ = H_;
function H_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += W_(e, r[n - 1], r[n]);
  return t;
}
function W_(e, r, t) {
  for (var n = Nr.zipObject(
    t,
    Nr.map(t, function(d, c) {
      return c;
    })
  ), a = Nr.flatten(Nr.map(r, function(d) {
    return Nr.sortBy(Nr.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), i = 1; i < t.length; ) i <<= 1;
  var s = 2 * i - 1;
  i -= 1;
  var o = Nr.map(new Array(s), function() {
    return 0;
  }), l = 0;
  return Nr.forEach(a.forEach(function(d) {
    var c = d.pos + i;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var Rp = ze, Q_ = Y_;
function Y_(e, r) {
  return Rp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = Rp.reduce(n, function(i, s) {
        var o = e.edge(s), l = e.node(s.v);
        return {
          sum: i.sum + o.weight * l.order,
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
var dr = ze, J_ = X_;
function X_(e, r) {
  var t = {};
  dr.forEach(e, function(a, i) {
    var s = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i
    };
    dr.isUndefined(a.barycenter) || (s.barycenter = a.barycenter, s.weight = a.weight);
  }), dr.forEach(r.edges(), function(a) {
    var i = t[a.v], s = t[a.w];
    !dr.isUndefined(i) && !dr.isUndefined(s) && (s.indegree++, i.out.push(t[a.w]));
  });
  var n = dr.filter(t, function(a) {
    return !a.indegree;
  });
  return Z_(n);
}
function Z_(e) {
  var r = [];
  function t(i) {
    return function(s) {
      s.merged || (dr.isUndefined(s.barycenter) || dr.isUndefined(i.barycenter) || s.barycenter >= i.barycenter) && e1(i, s);
    };
  }
  function n(i) {
    return function(s) {
      s.in.push(i), --s.indegree === 0 && e.push(s);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), dr.forEach(a.in.reverse(), t(a)), dr.forEach(a.out, n(a));
  }
  return dr.map(
    dr.filter(r, function(i) {
      return !i.merged;
    }),
    function(i) {
      return dr.pick(i, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function e1(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var gt = ze, r1 = lr, t1 = n1;
function n1(e, r) {
  var t = r1.partition(e, function(c) {
    return gt.has(c, "barycenter");
  }), n = t.lhs, a = gt.sortBy(t.rhs, function(c) {
    return -c.i;
  }), i = [], s = 0, o = 0, l = 0;
  n.sort(a1(!!r)), l = xp(i, a, l), gt.forEach(n, function(c) {
    l += c.vs.length, i.push(c.vs), s += c.barycenter * c.weight, o += c.weight, l = xp(i, a, l);
  });
  var d = { vs: gt.flatten(i, !0) };
  return o && (d.barycenter = s / o, d.weight = o), d;
}
function xp(e, r, t) {
  for (var n; r.length && (n = gt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function a1(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Dr = ze, i1 = Q_, s1 = J_, o1 = t1, l1 = _v;
function _v(e, r, t, n) {
  var a = e.children(r), i = e.node(r), s = i ? i.borderLeft : void 0, o = i ? i.borderRight : void 0, l = {};
  s && (a = Dr.filter(a, function(m) {
    return m !== s && m !== o;
  }));
  var d = i1(e, a);
  Dr.forEach(d, function(m) {
    if (e.children(m.v).length) {
      var g = _v(e, m.v, t, n);
      l[m.v] = g, Dr.has(g, "barycenter") && c1(m, g);
    }
  });
  var c = s1(d, t);
  u1(c, l);
  var f = o1(c, n);
  if (s && (f.vs = Dr.flatten([s, f.vs, o], !0), e.predecessors(s).length)) {
    var p = e.node(e.predecessors(s)[0]), v = e.node(e.predecessors(o)[0]);
    Dr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function u1(e, r) {
  Dr.forEach(e, function(t) {
    t.vs = Dr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function c1(e, r) {
  Dr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var vt = ze, d1 = br.Graph, f1 = h1;
function h1(e, r, t) {
  var n = p1(e), a = new d1({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(i) {
    return e.node(i);
  });
  return vt.forEach(e.nodes(), function(i) {
    var s = e.node(i), o = e.parent(i);
    (s.rank === r || s.minRank <= r && r <= s.maxRank) && (a.setNode(i), a.setParent(i, o || n), vt.forEach(e[t](i), function(l) {
      var d = l.v === i ? l.w : l.v, c = a.edge(d, i), f = vt.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, i, { weight: e.edge(l).weight + f });
    }), vt.has(s, "minRank") && a.setNode(i, {
      borderLeft: s.borderLeft[r],
      borderRight: s.borderRight[r]
    }));
  }), a;
}
function p1(e) {
  for (var r; e.hasNode(r = vt.uniqueId("_root")); ) ;
  return r;
}
var g1 = ze, v1 = m1;
function m1(e, r, t) {
  var n = {}, a;
  g1.forEach(t, function(i) {
    for (var s = e.parent(i), o, l; s; ) {
      if (o = e.parent(s), o ? (l = n[o], n[o] = s) : (l = a, a = s), l && l !== s) {
        r.setEdge(l, s);
        return;
      }
      s = o;
    }
  });
}
var Mr = ze, y1 = G_, b1 = V_, w1 = l1, _1 = f1, I1 = v1, C1 = br.Graph, Pp = lr, S1 = k1;
function k1(e) {
  var r = Pp.maxRank(e), t = Ap(e, Mr.range(1, r + 1), "inEdges"), n = Ap(e, Mr.range(r - 1, -1, -1), "outEdges"), a = y1(e);
  Op(e, a);
  for (var i = Number.POSITIVE_INFINITY, s, o = 0, l = 0; l < 4; ++o, ++l) {
    q1(o % 2 ? t : n, o % 4 >= 2), a = Pp.buildLayerMatrix(e);
    var d = b1(e, a);
    d < i && (l = 0, s = Mr.cloneDeep(a), i = d);
  }
  Op(e, s);
}
function Ap(e, r, t) {
  return Mr.map(r, function(n) {
    return _1(e, n, t);
  });
}
function q1(e, r) {
  var t = new C1();
  Mr.forEach(e, function(n) {
    var a = n.graph().root, i = w1(n, a, t, r);
    Mr.forEach(i.vs, function(s, o) {
      n.node(s).order = o;
    }), I1(n, t, i.vs);
  });
}
function Op(e, r) {
  Mr.forEach(r, function(t) {
    Mr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ce = ze, T1 = br.Graph, E1 = lr, R1 = {
  positionX: j1
};
function x1(e, r) {
  var t = {};
  function n(a, i) {
    var s = 0, o = 0, l = a.length, d = ce.last(i);
    return ce.forEach(i, function(c, f) {
      var p = A1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (ce.forEach(i.slice(o, f + 1), function(m) {
        ce.forEach(e.predecessors(m), function(g) {
          var y = e.node(g), x = y.order;
          (x < s || v < x) && !(y.dummy && e.node(m).dummy) && Iv(t, g, m);
        });
      }), o = f + 1, s = v);
    }), i;
  }
  return ce.reduce(r, n), t;
}
function P1(e, r) {
  var t = {};
  function n(i, s, o, l, d) {
    var c;
    ce.forEach(ce.range(s, o), function(f) {
      c = i[f], e.node(c).dummy && ce.forEach(e.predecessors(c), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > d) && Iv(t, p, c);
      });
    });
  }
  function a(i, s) {
    var o = -1, l, d = 0;
    return ce.forEach(s, function(c, f) {
      if (e.node(c).dummy === "border") {
        var p = e.predecessors(c);
        p.length && (l = e.node(p[0]).order, n(s, d, f, o, l), d = f, o = l);
      }
      n(s, d, s.length, l, i.length);
    }), s;
  }
  return ce.reduce(r, a), t;
}
function A1(e, r) {
  if (e.node(r).dummy)
    return ce.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Iv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function O1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ce.has(e[r], t);
}
function N1(e, r, t, n) {
  var a = {}, i = {}, s = {};
  return ce.forEach(r, function(o) {
    ce.forEach(o, function(l, d) {
      a[l] = l, i[l] = l, s[l] = d;
    });
  }), ce.forEach(r, function(o) {
    var l = -1;
    ce.forEach(o, function(d) {
      var c = n(d);
      if (c.length) {
        c = ce.sortBy(c, function(g) {
          return s[g];
        });
        for (var f = (c.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var m = c[p];
          i[d] === d && l < s[m] && !O1(t, d, m) && (i[m] = d, i[d] = a[d] = a[m], l = s[m]);
        }
      }
    });
  }), { root: a, align: i };
}
function $1(e, r, t, n, a) {
  var i = {}, s = D1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = s.nodes(), m = v.pop(), g = {}; m; )
      g[m] ? f(m) : (g[m] = !0, v.push(m), v = v.concat(p(m))), m = v.pop();
  }
  function d(f) {
    i[f] = s.inEdges(f).reduce(function(p, v) {
      return Math.max(p, i[v.v] + s.edge(v));
    }, 0);
  }
  function c(f) {
    var p = s.outEdges(f).reduce(function(m, g) {
      return Math.min(m, i[g.w] - s.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (i[f] = Math.max(i[f], p));
  }
  return l(d, s.predecessors.bind(s)), l(c, s.successors.bind(s)), ce.forEach(n, function(f) {
    i[f] = i[t[f]];
  }), i;
}
function D1(e, r, t, n) {
  var a = new T1(), i = e.graph(), s = z1(i.nodesep, i.edgesep, n);
  return ce.forEach(r, function(o) {
    var l;
    ce.forEach(o, function(d) {
      var c = t[d];
      if (a.setNode(c), l) {
        var f = t[l], p = a.edge(f, c);
        a.setEdge(f, c, Math.max(s(e, d, l), p || 0));
      }
      l = d;
    });
  }), a;
}
function M1(e, r) {
  return ce.minBy(ce.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ce.forIn(t, function(i, s) {
      var o = U1(e, s) / 2;
      n = Math.max(i + o, n), a = Math.min(i - o, a);
    }), n - a;
  });
}
function F1(e, r) {
  var t = ce.values(r), n = ce.min(t), a = ce.max(t);
  ce.forEach(["u", "d"], function(i) {
    ce.forEach(["l", "r"], function(s) {
      var o = i + s, l = e[o], d;
      if (l !== r) {
        var c = ce.values(l);
        d = s === "l" ? n - ce.min(c) : a - ce.max(c), d && (e[o] = ce.mapValues(l, function(f) {
          return f + d;
        }));
      }
    });
  });
}
function L1(e, r) {
  return ce.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ce.sortBy(ce.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function j1(e) {
  var r = E1.buildLayerMatrix(e), t = ce.merge(
    x1(e, r),
    P1(e, r)
  ), n = {}, a;
  ce.forEach(["u", "d"], function(s) {
    a = s === "u" ? r : ce.values(r).reverse(), ce.forEach(["l", "r"], function(o) {
      o === "r" && (a = ce.map(a, function(f) {
        return ce.values(f).reverse();
      }));
      var l = (s === "u" ? e.predecessors : e.successors).bind(e), d = N1(e, a, t, l), c = $1(
        e,
        a,
        d.root,
        d.align,
        o === "r"
      );
      o === "r" && (c = ce.mapValues(c, function(f) {
        return -f;
      })), n[s + o] = c;
    });
  });
  var i = M1(e, n);
  return F1(n, i), L1(n, e.graph().align);
}
function z1(e, r, t) {
  return function(n, a, i) {
    var s = n.node(a), o = n.node(i), l = 0, d;
    if (l += s.width / 2, ce.has(s, "labelpos"))
      switch (s.labelpos.toLowerCase()) {
        case "l":
          d = -s.width / 2;
          break;
        case "r":
          d = s.width / 2;
          break;
      }
    if (d && (l += t ? d : -d), d = 0, l += (s.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, ce.has(o, "labelpos"))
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
function U1(e, r) {
  return e.node(r).width;
}
var mt = ze, Cv = lr, B1 = R1.positionX, G1 = K1;
function K1(e) {
  e = Cv.asNonCompoundGraph(e), V1(e), mt.forEach(B1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function V1(e) {
  var r = Cv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  mt.forEach(r, function(a) {
    var i = mt.max(mt.map(a, function(s) {
      return e.node(s).height;
    }));
    mt.forEach(a, function(s) {
      e.node(s).y = n + i / 2;
    }), n += i + t;
  });
}
var we = ze, Np = Dw, $p = Zw, H1 = C_, W1 = lr.normalizeRanks, Q1 = T_, Y1 = lr.removeEmptyRanks, Dp = P_, J1 = M_, Mp = L_, X1 = S1, Z1 = G1, Fr = lr, eI = br.Graph, rI = tI;
function tI(e, r) {
  var t = r && r.debugTiming ? Fr.time : Fr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return hI(e);
    });
    t("  runLayout", function() {
      nI(n, t);
    }), t("  updateInputGraph", function() {
      aI(e, n);
    });
  });
}
function nI(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    pI(e);
  }), r("    removeSelfEdges", function() {
    CI(e);
  }), r("    acyclic", function() {
    Np.run(e);
  }), r("    nestingGraph.run", function() {
    Dp.run(e);
  }), r("    rank", function() {
    H1(Fr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    gI(e);
  }), r("    removeEmptyRanks", function() {
    Y1(e);
  }), r("    nestingGraph.cleanup", function() {
    Dp.cleanup(e);
  }), r("    normalizeRanks", function() {
    W1(e);
  }), r("    assignRankMinMax", function() {
    vI(e);
  }), r("    removeEdgeLabelProxies", function() {
    mI(e);
  }), r("    normalize.run", function() {
    $p.run(e);
  }), r("    parentDummyChains", function() {
    Q1(e);
  }), r("    addBorderSegments", function() {
    J1(e);
  }), r("    order", function() {
    X1(e);
  }), r("    insertSelfEdges", function() {
    SI(e);
  }), r("    adjustCoordinateSystem", function() {
    Mp.adjust(e);
  }), r("    position", function() {
    Z1(e);
  }), r("    positionSelfEdges", function() {
    kI(e);
  }), r("    removeBorderNodes", function() {
    II(e);
  }), r("    normalize.undo", function() {
    $p.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    wI(e);
  }), r("    undoCoordinateSystem", function() {
    Mp.undo(e);
  }), r("    translateGraph", function() {
    yI(e);
  }), r("    assignNodeIntersects", function() {
    bI(e);
  }), r("    reversePoints", function() {
    _I(e);
  }), r("    acyclic.undo", function() {
    Np.undo(e);
  });
}
function aI(e, r) {
  we.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), we.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, we.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var iI = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], sI = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, oI = ["acyclicer", "ranker", "rankdir", "align"], lI = ["width", "height"], uI = { width: 0, height: 0 }, cI = ["minlen", "weight", "width", "height", "labeloffset"], dI = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, fI = ["labelpos"];
function hI(e) {
  var r = new eI({ multigraph: !0, compound: !0 }), t = ml(e.graph());
  return r.setGraph(we.merge(
    {},
    sI,
    vl(t, iI),
    we.pick(t, oI)
  )), we.forEach(e.nodes(), function(n) {
    var a = ml(e.node(n));
    r.setNode(n, we.defaults(vl(a, lI), uI)), r.setParent(n, e.parent(n));
  }), we.forEach(e.edges(), function(n) {
    var a = ml(e.edge(n));
    r.setEdge(n, we.merge(
      {},
      dI,
      vl(a, cI),
      we.pick(a, fI)
    ));
  }), r;
}
function pI(e) {
  var r = e.graph();
  r.ranksep /= 2, we.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function gI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), i = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Fr.addDummyNode(e, "edge-proxy", i, "_ep");
    }
  });
}
function vI(e) {
  var r = 0;
  we.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = we.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function mI(e) {
  we.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function yI(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, i = e.graph(), s = i.marginx || 0, o = i.marginy || 0;
  function l(d) {
    var c = d.x, f = d.y, p = d.width, v = d.height;
    r = Math.min(r, c - p / 2), t = Math.max(t, c + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  we.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), we.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    we.has(c, "x") && l(c);
  }), r -= s, n -= o, we.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), we.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    we.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), we.has(c, "x") && (c.x -= r), we.has(c, "y") && (c.y -= n);
  }), i.width = t - r + s, i.height = a - n + o;
}
function bI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), i, s;
    t.points ? (i = t.points[0], s = t.points[t.points.length - 1]) : (t.points = [], i = a, s = n), t.points.unshift(Fr.intersectRect(n, i)), t.points.push(Fr.intersectRect(a, s));
  });
}
function wI(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (we.has(t, "x"))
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
function _I(e) {
  we.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function II(e) {
  we.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), i = e.node(we.last(t.borderLeft)), s = e.node(we.last(t.borderRight));
      t.width = Math.abs(s.x - i.x), t.height = Math.abs(a.y - n.y), t.x = i.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), we.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function CI(e) {
  we.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function SI(e) {
  var r = Fr.buildLayerMatrix(e);
  we.forEach(r, function(t) {
    var n = 0;
    we.forEach(t, function(a, i) {
      var s = e.node(a);
      s.order = i + n, we.forEach(s.selfEdges, function(o) {
        Fr.addDummyNode(e, "selfedge", {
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
function kI(e) {
  we.forEach(e.nodes(), function(r) {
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
function vl(e, r) {
  return we.mapValues(we.pick(e, r), Number);
}
function ml(e) {
  var r = {};
  return we.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Nt = ze, qI = lr, TI = br.Graph, EI = {
  debugOrdering: RI
};
function RI(e) {
  var r = qI.buildLayerMatrix(e), t = new TI({ compound: !0, multigraph: !0 }).setGraph({});
  return Nt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Nt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Nt.forEach(r, function(n, a) {
    var i = "layer" + a;
    t.setNode(i, { rank: "same" }), Nt.reduce(n, function(s, o) {
      return t.setEdge(s, o, { style: "invis" }), o;
    });
  }), t;
}
var xI = "0.8.5", PI = {
  graphlib: br,
  layout: rI,
  debug: EI,
  util: {
    time: lr.time,
    notime: lr.notime
  },
  version: xI
};
const Fp = /* @__PURE__ */ $m(PI), bt = 148, wt = 46, Jl = 80, Xl = 44;
function AI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Fp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: bt, height: wt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Fp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - bt / 2), y: Math.round(a.y - wt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Sv = (e, r) => Math.abs(e.x - r.x) < bt + Jl && Math.abs(e.y - r.y) < wt + Xl;
function Lp(e) {
  const r = [], t = e.nodes.map((a) => {
    let i = Number.isFinite(a.x) ? a.x : 0, s = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => Sv({ x: i, y: s }, l)) && o++ < 200; )
      i += bt + Jl, i > 2400 && (i = 80, s += wt + Xl);
    return r.push({ x: i, y: s }), { ...a, x: i, y: s };
  });
  if (t.every((a, i) => a.x === e.nodes[i].x && a.y === e.nodes[i].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function yl(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((i) => Sv(n, i)) && a++ < 200; )
    n = { x: n.x + bt + Jl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + wt + Xl });
  return n;
}
const { Header: OI, Content: NI } = Wv;
function $I({ ctx: e }) {
  var at, it;
  const [r, t] = Qv.useMessage(), [n, a] = _([]), [i, s] = _([]), [o, l] = _([]), [d, c] = _([]), [f, p] = _(""), [v, m] = _(!1), [g, y] = _(1), [x, k] = _(!0), [L, j] = _([]), [C, P] = _(() => Lt()), [F, S] = _([]), O = F[0] ?? null, [z, K] = _(null), [re, se] = _([]), [qe, ne] = _(!1), [oe, q] = _(!0), [Z, ee] = _(!1), [A, V] = _(!1), [ie, W] = _(0), J = Je([]), Fe = Je([]), De = Je(null), fr = Je([]), Pe = Je(null), [Ae, Ne] = _(null), [er, Qe] = _({}), [Ke, tr] = _(0), [be, ar] = _(!1), [_e, Ve] = _(!1), nr = Je(1), ur = Je(e);
  ur.current = e;
  const Ye = Je(C.trigger);
  $e(() => {
    Ye.current = C.trigger;
  }, [C.trigger]), $e(() => {
    let b = !0;
    const T = ur.current.hubQuery;
    return Promise.allSettled([
      T("industrial/nodes"),
      T("industrial/workflows"),
      T("industrial/resources")
    ]).then(async ([Y, le, de]) => {
      var Ie;
      if (!b) return;
      const fe = [];
      if (Y.status === "fulfilled" ? a(ag(Y.value)) : fe.push(`节点描述: ${String(Y.reason)}`), le.status === "fulfilled") {
        const ke = sg(le.value);
        s(ke);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), Se = ve && ke.some((Xe) => Xe.workflowId === ve) ? ve : (Ie = ke[0]) == null ? void 0 : Ie.workflowId;
        Se && $(Se);
      } else fe.push(`工作流: ${String(le.reason)}`);
      if (de.status === "fulfilled") {
        const ke = xl(de.value);
        c(ke);
        const ve = ke.map((Se) => Se.id);
        l(ve), p((Se) => Se || ve[0] || "");
      } else fe.push(`资源: ${String(de.reason)}`);
      j(fe);
      try {
        const ke = await ur.current.hubQuery("industrial/file-samples");
        b && Qe((ke == null ? void 0 : ke.data) ?? ke ?? {});
      } catch {
      }
    }).finally(() => {
      b && k(!1);
    }), () => {
      b = !1;
    };
  }, []);
  const he = $r(
    () => new Map(n.map((b) => [b.nodeTypeId, b])),
    [n]
  ), Oe = C.nodes.find((b) => b.id === O) ?? null, Te = B((b) => {
    const T = b.filter(Boolean);
    S(T), K(null), T.length && ee(!0);
  }, []), ir = B(async (b, T, Y) => {
    ne(!0);
    try {
      return await or().api.hubCommand(b, T), r.success(Y), !0;
    } catch (le) {
      return r.error(`${b} failed: ${le instanceof Error ? le.message : String(le)}`), !1;
    } finally {
      ne(!1);
    }
  }, [r]), $ = B(async (b) => {
    try {
      const T = await e.hubQuery("industrial/workflow-definitions"), le = (He(T) ?? []).find((ke) => {
        const ve = ke;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === b;
      }), de = le === void 0 ? { ...Lt(b), name: b } : Pu(le), fe = Lp(de);
      P(fe), J.current = [], Fe.current = [], W((ke) => ke + 1), y(Number(fe.layout.lookbackDays ?? 1) || 1);
      const Ie = de.nodes.map((ke) => /^n(\d+)$/.exec(ke.id)).filter(Boolean).reduce((ke, ve) => Math.max(ke, Number(ve[1])), 0);
      nr.current = Ie + 1, S([]), K(null), Ne(null), ee(!1), se([]), V(!1);
      try {
        const ke = await e.hubQuery("industrial/bindings-query", {
          workflowId: b,
          page: "0",
          pageSize: "1"
        }), ve = He(ke) ?? {};
        tr(Number((ve == null ? void 0 : ve.total) ?? 0));
      } catch {
        tr(0);
      }
    } catch (T) {
      r.error(`加载工作流失败: ${T instanceof Error ? T.message : String(T)}`);
    }
  }, [e, r]);
  $e(() => {
    C.workflowId && se(Eu(C, he, new Set(d.map((b) => b.id))));
  }, [he, C, d]);
  const pe = B(async () => {
    try {
      const b = Rm(await e.hubQuery("industrial/execution"));
      if (b === null) return;
      Ne(b);
    } catch {
    }
  }, [e]), te = B(async () => {
    var Y;
    const b = new Set(C.resourceReferences ?? []);
    for (const le of C.nodes)
      for (const de of ["resourceId", "targetResourceId"]) {
        const fe = (Y = le.config) == null ? void 0 : Y[de];
        typeof fe == "string" && fe.trim() && b.add(fe.trim());
      }
    const T = {
      ...C,
      trigger: Ye.current,
      resourceReferences: [...b],
      layout: { ...C.layout, lookbackDays: g }
    };
    await ir("industrial/save-workflow", T, "已保存") && (P(T), V(!1));
  }, [ir, C, g]), me = B(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await ir("industrial/publish-workflow", { workflowId: C.workflowId }, "已发布") && await pe();
  }, [ir, C.workflowId, A, r, pe]), Ge = B(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await ir(
      "industrial/run-workflow",
      { workflowId: C.workflowId, resourceId: f },
      "调试运行已启动"
    ) && await pe();
  }, [ir, C.workflowId, A, r, pe, f]), U = B((b) => {
    b !== C && (J.current.length >= 50 && J.current.shift(), J.current.push(C), Fe.current = [], W((T) => T + 1), P(b), V(!0));
  }, [C]), Me = B(() => {
    const b = J.current.pop();
    b && (Fe.current.push(C), P(b), V(!0), W((T) => T + 1));
  }, [C]), Ue = B(() => {
    const b = Fe.current.pop();
    b && (J.current.push(C), P(b), V(!0), W((T) => T + 1));
  }, [C]), ae = B(() => {
    if (z) {
      const b = C.edges.findIndex((T) => Zp(T) === z);
      b >= 0 && U(In(C, b)), K(null);
      return;
    }
    F.length && (U(F.reduce((b, T) => _n(b, T), C)), Te([]));
  }, [U, C, Te, z, F]), rr = B((b) => {
    const T = b === "duplicate" ? C.nodes.filter((de) => F.includes(de.id)) : fr.current;
    if (!T.length) return;
    let Y = C;
    const le = [];
    for (const de of T) {
      const fe = mr(he, de.type);
      if (!fe) continue;
      const Ie = `n${nr.current++}`, ke = yl(Y, de.x + 40, de.y + 40);
      Y = { ...Y, nodes: [
        ...Y.nodes,
        { ...wn(fe, Ie, ke.x, ke.y), config: { ...de.config } }
      ] }, le.push(Ie);
    }
    le.length && (U(Y), Te(le));
  }, [he, U, C, Te, F]);
  $e(() => {
    const b = (T) => {
      const Y = T.target;
      if (Y && /INPUT|TEXTAREA|SELECT/.test(Y.tagName)) return;
      const le = T.key.toLowerCase(), de = T.ctrlKey || T.metaKey;
      if (de && le === "z") {
        T.preventDefault(), T.shiftKey ? Ue() : Me();
        return;
      }
      if (de && le === "y") {
        T.preventDefault(), Ue();
        return;
      }
      if (T.key === "Escape") {
        Te([]), K(null);
        return;
      }
      if (T.key === "Delete" || T.key === "Backspace") {
        T.preventDefault(), ae();
        return;
      }
      if (de && le === "a") {
        T.preventDefault(), Te(C.nodes.map((fe) => fe.id));
        return;
      }
      if (de && le === "c") {
        fr.current = C.nodes.filter((fe) => F.includes(fe.id));
        return;
      }
      if (de && le === "d") {
        T.preventDefault(), rr("duplicate");
        return;
      }
      if (de && le === "v") {
        T.preventDefault(), rr("paste");
        return;
      }
      if (F.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(T.key)) {
        T.preventDefault();
        const fe = de ? 10 : 1, Ie = T.key === "ArrowLeft" ? -fe : T.key === "ArrowRight" ? fe : 0, ke = T.key === "ArrowUp" ? -fe : T.key === "ArrowDown" ? fe : 0, ve = Object.fromEntries(C.nodes.filter((Se) => F.includes(Se.id)).map((Se) => [Se.id, { x: Se.x + Ie, y: Se.y + ke }]));
        U(Cn(C, ve));
      }
    };
    return window.addEventListener("keydown", b), () => window.removeEventListener("keydown", b);
  }, [rr, U, C, ae, Ue, Te, F, Me]);
  const cr = B(() => {
    var T, Y;
    const b = Ae == null ? void 0 : Ae.nodes.find((le) => !!le.error || /fail|error|interrupted/i.test(le.status ?? ""));
    if (!b) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!C.nodes.some((le) => le.id === b.nodeId)) {
      r.warning(`失败节点 ${b.nodeId} 不在当前工作流中`);
      return;
    }
    (Y = (T = De.current) == null ? void 0 : T.focusElement) == null || Y.call(T, b.nodeId), Te([b.nodeId]), r.warning(b.error || `节点 ${b.nodeId} 运行失败`);
  }, [C.nodes, Ae, r, Te]), tt = B(() => {
    U(AI(C)), requestAnimationFrame(() => {
      var b, T;
      return (T = (b = De.current) == null ? void 0 : b.fitView) == null ? void 0 : T.call(b, { when: "always" });
    });
  }, [U, C]), jr = B((b, T, Y) => {
    const le = mr(he, b);
    if (!le) return;
    const de = `n${nr.current++}`, fe = yl(C, T, Y);
    U({ ...C, nodes: [...C.nodes, wn(le, de, fe.x, fe.y)] }), Te([de]), se([]);
  }, [he, U, C, Te]), qt = B((b) => {
    const T = nr.current - 1;
    jr(b, 80 + T % 3 * 190, 80 + Math.floor(T / 3) * 130);
  }, [jr]), Pr = B((b, T) => {
    const Y = C.nodes.find((Xe) => Xe.id === b), le = C.nodes.find((Xe) => Xe.id === T);
    if (!Y || !le)
      return r.warning("连线失败：端点不在画布上"), null;
    const de = mr(he, Y.type), fe = mr(he, le.type);
    if (!de || !fe) return null;
    let Ie = Y, ke = le, ve = xt(de, fe);
    if (!ve) {
      const Xe = xt(fe, de);
      if (!Xe)
        return r.warning(`端口类型不兼容：${de.name} → ${fe.name}`), null;
      Ie = le, ke = Y, ve = Xe;
    }
    const Se = am(C, {
      source: Ie.id,
      sourcePort: ve.sourcePort,
      target: ke.id,
      targetPort: ve.targetPort
    }, he);
    return Se.issue ? (r.warning(`${Se.issue.code}: ${Se.issue.message}`), se((Xe) => [...Xe, Se.issue]), null) : Se.definition === C ? (r.info("这条连线已经存在"), null) : (U(Se.definition), ve);
  }, [he, U, C, r]), Tt = B(() => {
    const b = Eu(C, he, new Set(o));
    se(b), b.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${b.length} 个问题，见属性抽屉定位列表`), ee(!0));
  }, [C, he, o, r]), wr = B((b) => {
    U(_n(C, b)), F.includes(b) && Te(F.filter((T) => T !== b));
  }, [U, C, Te, F]), fn = B((b) => {
    const T = C.nodes.find((fe) => fe.id === b);
    if (!T) return;
    const Y = mr(he, T.type);
    if (!Y) return;
    const le = `n${nr.current++}`, de = yl(C, T.x + 40, T.y + 40);
    U({ ...C, nodes: [
      ...C.nodes,
      { ...wn(Y, le, de.x, de.y), config: { ...T.config } }
    ] }), Te([le]);
  }, [he, U, C, Te]), Qr = B((b) => {
    const T = C.edges.findIndex((Y) => `e:${Y.source}:${Y.sourcePort}>${Y.target}:${Y.targetPort}` === b);
    T >= 0 && U(In(C, T));
  }, [U, C]), hn = B((b, T) => {
    const Y = C.nodes.find((ve) => ve.id === T.source), le = C.nodes.find((ve) => ve.id === T.target), de = Y && mr(he, Y.type), fe = le && mr(he, le.type);
    if (!de || !fe) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ie = T;
    const ke = xt(de, fe);
    if (ke)
      Ie = { ...T, sourcePort: ke.sourcePort, targetPort: ke.targetPort };
    else {
      const ve = xt(fe, de);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ie = {
        source: T.target,
        sourcePort: ve.sourcePort,
        target: T.source,
        targetPort: ve.targetPort
      };
    }
    if (C.edges.some((ve, Se) => Se !== b && tg(ve, Ie))) {
      r.info("这条连线已经存在");
      return;
    }
    U({
      ...C,
      edges: C.edges.map((ve, Se) => Se === b ? Ie : ve)
    });
  }, [he, U, C, r]), nt = B(() => {
    if (F.length < 2) return;
    const b = C.nodes.find((T) => T.id === O);
    b && U(Cn(
      C,
      Object.fromEntries(F.map((T) => [T, { x: b.x, y: b.y }]))
    ));
  }, [U, C, O, F]), pn = B(() => {
    const b = {
      ...C,
      trigger: Ye.current,
      resourceReferences: C.resourceReferences ?? [],
      layout: { ...C.layout, lookbackDays: g }
    }, T = URL.createObjectURL(new Blob(
      [JSON.stringify(b, null, 2)],
      { type: "application/json" }
    )), Y = document.createElement("a");
    Y.href = T, Y.download = `${C.workflowId || "workflow"}.json`, Y.click(), URL.revokeObjectURL(T), r.success("设计图 JSON 已导出");
  }, [g, C, r]), gn = B(async (b) => {
    if (b)
      try {
        const T = Lp(Pu(JSON.parse(await b.text())));
        Ye.current = T.trigger, P(T), J.current = [], Fe.current = [], W((Y) => Y + 1), y(Number(T.layout.lookbackDays ?? 1) || 1), Te([]), K(null), se([]), V(!0), r.success("设计图已导入，请检查后保存");
      } catch (T) {
        r.error(`图导入失败: ${T instanceof Error ? T.message : String(T)}`);
      }
  }, [r, Te]);
  return x ? /* @__PURE__ */ u(Yp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ I("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ I(OI, { className: "industrial-header", children: [
      /* @__PURE__ */ I("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          E,
          {
            type: "link",
            size: "small",
            "data-testid": "designer-back-to-workflows",
            onClick: () => {
              var b;
              return (b = e.navigate) == null ? void 0 : b.call(e, "/industrial/workflows");
            },
            children: "返回工作流"
          }
        ),
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u(N.Text, { type: "secondary", children: C.name || C.workflowId }),
        A && /* @__PURE__ */ u(Ze, { color: "orange", children: "未保存" }),
        Ae && /* @__PURE__ */ u(Ze, { color: Ae.error ? "error" : "success", children: Ae.status })
      ] }),
      /* @__PURE__ */ I("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": oe,
            onClick: () => q((b) => !b),
            children: oe ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => ee((b) => !b),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "open-trigger", onClick: () => ar(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Ve(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: J.current.length === 0,
            onClick: Me,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: Fe.current.length === 0,
            onClick: Ue,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: F.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: nt,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ae != null && Ae.nodes.some((b) => !!b.error || /fail|error|interrupted/i.test(b.status ?? ""))),
            onClick: cr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-auto-layout", onClick: tt, children: "自动布局" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-export", onClick: pn, children: "导出图" }),
        /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-import", onClick: () => {
          var b;
          return (b = Pe.current) == null ? void 0 : b.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Pe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (b) => {
              var T;
              gn((T = b.target.files) == null ? void 0 : T[0]), b.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          Hv,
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
                        var b, T;
                        (T = (b = De.current) == null ? void 0 : b.fitView) == null || T.call(b, { when: "always" }), m(!1);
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
                        var b, T;
                        (T = (b = De.current) == null ? void 0 : b.fitCenter) == null || T.call(b), m(!1);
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
        /* @__PURE__ */ I(G, { size: 4, children: [
          /* @__PURE__ */ u(E, { size: "small", loading: qe, onClick: () => void te(), children: "保存" }),
          /* @__PURE__ */ u(E, { size: "small", onClick: Tt, children: "校验" }),
          /* @__PURE__ */ u(E, { size: "small", "data-testid": "designer-publish", loading: qe, onClick: () => void me(), children: "发布" }),
          /* @__PURE__ */ u(Su, { title: "调试运行：直接按模板运行一次，用于验证图结构与节点配置；生产运行请在采集绑定中执行（含机台、文件配置与业务日期语义）。", children: /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: "primary",
              loading: qe,
              onClick: () => void Ge(),
              children: "调试运行"
            }
          ) })
        ] }),
        Ke > 0 && /* @__PURE__ */ u(Su, { title: "该模板已被采集绑定引用。绑定运行会应用绑定自身的 FileProfile 映射/校验/目标表配置并覆盖节点同名配置；这里的调试运行不应用 FileProfile。", children: /* @__PURE__ */ I(Ze, { "data-testid": "designer-binding-usage", color: "blue", style: { cursor: "help" }, children: [
          "被 ",
          Ke,
          " 条绑定引用"
        ] }) }),
        /* @__PURE__ */ u(
          ge,
          {
            className: "industrial-resource-select",
            size: "small",
            "aria-label": "运行资源",
            placeholder: "运行资源",
            allowClear: !0,
            showSearch: !0,
            optionFilterProp: "label",
            value: f || void 0,
            onChange: (b) => p(b ?? ""),
            options: o.map((b) => ({ value: b, label: b }))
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
            onChange: (b) => {
              y(Number(b) || 1), V(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ I(NI, { className: `industrial-body${oe ? "" : " industrial-body--collapsed"}`, children: [
      oe ? /* @__PURE__ */ I("aside", { className: "industrial-palette", children: [
        i.length > 0 && /* @__PURE__ */ u(
          ge,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: C.workflowId,
            placeholder: "选择工作流",
            onChange: (b) => void $(b),
            options: i.map((b) => ({ value: b.workflowId, label: b.name }))
          }
        ),
        /* @__PURE__ */ u(tm, { descriptors: n, loading: !1, onAdd: qt })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(E, { type: "text", size: "small", onClick: () => q(!0), children: "节点库" }) }),
      /* @__PURE__ */ I("section", { className: "industrial-center", children: [
        L.length > 0 && /* @__PURE__ */ u(
          Le,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: L.join("；")
          }
        ),
        /* @__PURE__ */ u(
          rm,
          {
            definition: C,
            catalog: he,
            selectedId: O,
            selectedIds: F,
            execution: Ae,
            onSelect: (b) => Te(b ? [b] : []),
            onDropNode: jr,
            onCreateEdge: Pr,
            onPositions: (b) => U(Cn(C, b)),
            onSelectIds: (b) => Te(b),
            onGraphReady: (b) => {
              De.current = b;
            },
            onSelectEdge: (b) => K(b),
            onDeleteNodeById: wr,
            onDuplicateNode: fn,
            onDeleteEdgeById: Qr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ I(
      Vv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: Z,
        mask: !1,
        getContainer: !1,
        onClose: () => ee(!1),
        children: [
          Ae && /* @__PURE__ */ u(
            Le,
            {
              style: { marginBottom: 12 },
              type: Ae.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ae.status}`,
              description: /* @__PURE__ */ I(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ae.error && /* @__PURE__ */ u("span", { children: Ae.error }),
                Ae.executed.length > 0 && /* @__PURE__ */ I("span", { children: [
                  "已执行节点: ",
                  Ae.executed.join(", ")
                ] }),
                Ae.nodes.length > 0 && /* @__PURE__ */ u(
                  Be,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: Ae.nodes,
                    columns: [
                      { title: "节点", dataIndex: "nodeId", key: "nodeId" },
                      { title: "状态", dataIndex: "status", key: "status" },
                      { title: "记录", dataIndex: "records", key: "records" },
                      { title: "文件", dataIndex: "files", key: "files" },
                      {
                        title: "错误 / 样本",
                        key: "detail",
                        render: (b, T) => T.error ?? (T.samples.length > 0 ? T.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ u(
            pm,
            {
              node: Oe,
              descriptor: Oe ? mr(he, Oe.type) ?? null : null,
              nodes: C.nodes,
              edges: C.edges,
              catalog: he,
              resources: d,
              issues: re,
              onApplyConfig: (b) => {
                O && U(sm(C, O, b));
              },
              onDeleteNode: () => {
                O && U(_n(C, O)), Te([]);
              },
              onDeleteEdge: (b) => U(In(C, b)),
              onCreateEdge: (b, T) => void Pr(b, T),
              onUpdateEdge: hn,
              onCreateResource: () => {
                var b;
                return (b = e.navigate) == null ? void 0 : b.call(e, "/industrial/resources");
              },
              selectedEdgeId: z,
              sampleLines: Oe ? er[String(((at = Oe.config) == null ? void 0 : at.resourceId) ?? ((it = Oe.config) == null ? void 0 : it.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (b) => Te([b])
            }
          )
        ]
      }
    ),
    be && /* @__PURE__ */ u(
      Am,
      {
        open: be,
        onClose: () => ar(!1),
        trigger: C.trigger,
        resourceIds: o,
        workflowId: C.workflowId,
        ctx: e,
        onSave: (b) => {
          Ye.current = b, U({ ...C, trigger: b });
        }
      }
    ),
    _e && /* @__PURE__ */ u(
      Nm,
      {
        open: _e,
        onClose: () => Ve(!1),
        ctx: e,
        workflowId: C.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function DI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _(!1), [s, o] = _(""), [l, d] = _(null), [c, f] = _(!1), p = B(async () => {
    try {
      n(sg(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    p();
  }, [p]);
  const v = B(async () => {
    var y;
    const g = s.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const k = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Lt(k),
        name: g,
        layout: { lookbackDays: 1 }
      }), i(!1), o(""), await p(), (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(k)}`);
    } catch (x) {
      d(x instanceof Error ? x.message : String(x));
    } finally {
      f(!1);
    }
  }, [r, p, s]), m = B((g) => {
    var y;
    (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(G, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(E, { type: "primary", onClick: () => i(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      Be,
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
      pr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => i(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(N.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: s,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u(N.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function X({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ I("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ I("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u(N.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u(N.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
const ot = {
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
}, MI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "oracle", label: "Oracle" },
  { value: "sqlite", label: "SQLite" }
], $t = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  oracle: "oracle",
  sqlite: "sqlite"
}, jp = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" },
  oracle: { port: "1521" }
};
function FI(e) {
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
function LI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _([]), [s, o] = _([]), [l, d] = _(ot), [c, f] = _(!1), [p, v] = _(null), [m, g] = _(!1), [y, x] = _(null), k = B(async () => {
    try {
      const [S, O, z] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Cm(S)), i(og(O)), o(Sm(z));
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    k();
  }, [k]);
  const L = B((S) => {
    const O = (...z) => {
      for (const K of z) {
        const re = S.config[K];
        if (re != null && String(re).trim()) return String(re);
      }
      return "";
    };
    d({
      id: S.id,
      name: S.name,
      type: S.type,
      provider: $t[S.type] ?? S.provider,
      root: O("root", "path"),
      host: O("server", "host", "dataSource", "data_source"),
      database: O("database", "initialCatalog", "initial_catalog", "path"),
      port: O("port"),
      table: O("table"),
      fileTable: O("fileTable"),
      fileKeyNode: O("fileKeyNode"),
      credentialId: S.credentialId ?? "",
      enabled: S.enabled,
      config: S.config
    }), f(!0);
  }, []), j = B(async () => {
    const S = l.id.trim();
    if (!S) {
      v("请输入资源 ID");
      return;
    }
    g(!0), v(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: S,
        name: l.name || S,
        type: l.type,
        provider: $t[l.type] ?? "manual",
        config: FI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((O) => O.filter((z) => z.resourceId !== S)), f(!1), d(ot), await k();
    } catch (O) {
      v(O instanceof Error ? O.message : String(O));
    } finally {
      g(!1);
    }
  }, [r, l, k]), C = B(async (S) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: S });
    } catch (O) {
      v(O instanceof Error ? O.message : String(O));
    }
    await k();
  }, [r, k]), P = B(async (S) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: S }), await k();
    } catch (O) {
      v(O instanceof Error ? O.message : String(O));
    }
  }, [r, k]), F = new Map(s.map((S) => [S.resourceId, S]));
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ I(G, { children: [
        /* @__PURE__ */ u(E, { onClick: () => {
          var S;
          return (S = r.navigate) == null ? void 0 : S.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => {
          const S = jp[ot.type] ?? {};
          d({ ...ot, ...S, provider: $t[ot.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "type" },
          { title: "凭证", dataIndex: "credentialName", render: (S) => S ?? "—" },
          {
            title: "连接测试",
            key: "test",
            render: (S, O) => {
              const z = F.get(O.id);
              return z ? /* @__PURE__ */ u(N.Text, { type: z.ok ? "success" : "danger", children: z.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (S, O) => /* @__PURE__ */ I(G, { size: 4, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void C(O.id), children: "测试连接" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => L(O), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => x(O), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: m,
        onCancel: () => f(!1),
        onOk: () => void j(),
        children: /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (S) => d({ ...l, id: S.target.value })
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "资源名称", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (S) => d({ ...l, name: S.target.value })
            }
          ) }),
          /* @__PURE__ */ u(N.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(G, { wrap: !0, children: MI.map((S) => /* @__PURE__ */ u(
            E,
            {
              size: "small",
              type: l.type === S.value ? "primary" : "default",
              onClick: () => {
                const O = jp[S.value] ?? {};
                d({
                  ...l,
                  type: S.value,
                  provider: $t[S.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...O
                });
              },
              children: S.label
            },
            S.value
          )) }),
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(X, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (S) => d({ ...l, root: S.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "FTP 主机", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (S) => d({ ...l, host: S.target.value })
              }
            ) }),
            /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(X, { label: "端口", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (S) => d({ ...l, port: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "远端目录", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (S) => d({ ...l, root: S.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(X, { label: "加密方式", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (S) => {
                  const O = S === "implicit" && (!l.port || l.port === "21") ? "990" : S !== "implicit" && l.port === "990" ? "21" : l.port;
                  d({
                    ...l,
                    port: O,
                    config: { ...l.config, encryption: S }
                  });
                },
                options: [
                  { value: "explicit", label: "显式 FTPS（推荐）" },
                  { value: "implicit", label: "隐式 FTPS" },
                  { value: "none", label: "明文 FTP（不安全）" }
                ]
              }
            ) }),
            /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(
                yt,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (S) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: S ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u(N.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql" || l.type === "oracle") && /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (S) => d({ ...l, host: S.target.value })
              }
            ) }),
            /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(X, { label: "数据库", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (S) => d({ ...l, database: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "端口", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (S) => d({ ...l, port: S.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(X, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (S) => d({ ...l, table: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (S) => d({ ...l, fileTable: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (S) => d({ ...l, fileKeyNode: S.target.value })
                }
              ) })
            ] })
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(X, { label: "数据库文件", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (S) => d({ ...l, database: S.target.value })
              }
            ) }),
            /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(X, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (S) => d({ ...l, table: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (S) => d({ ...l, fileTable: S.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (S) => d({ ...l, fileKeyNode: S.target.value })
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ u(X, { label: "凭证", hint: "可选；数据库账号和密码保存在凭证库", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "凭证",
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: l.credentialId || void 0,
              options: a.map((S) => ({ value: S.id, label: S.name })),
              onChange: (S) => d({ ...l, credentialId: S ?? "" })
            }
          ) }),
          /* @__PURE__ */ I(G, { children: [
            /* @__PURE__ */ u(
              yt,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (S) => d({ ...l, enabled: S })
              }
            ),
            /* @__PURE__ */ u(N.Text, { children: "启用资源" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: y !== null,
        title: "确认删除资源",
        okText: "删除",
        okButtonProps: { danger: !0 },
        cancelText: "取消",
        onCancel: () => x(null),
        onOk: async () => {
          const S = y;
          x(null), await P(S.id);
        },
        children: /* @__PURE__ */ I(N.Paragraph, { children: [
          "删除资源「",
          y == null ? void 0 : y.name,
          "」？此操作不可撤销；引用该资源的工作流节点与采集绑定需要先改配置。"
        ] })
      }
    )
  ] });
}
const jI = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, El = (e) => jI[e] ?? e, bl = ["username-password", "domain-account", "api-token"];
function zI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _(bl), [s, o] = _(!1), [l, d] = _(""), [c, f] = _(""), [p, v] = _(bl[0]), [m, g] = _(""), [y, x] = _(""), [k, L] = _(""), [j, C] = _(""), [P, F] = _(""), [S, O] = _(!1), [z, K] = _(null), [re, se] = _(null), [qe, ne] = _(!1), oe = B(async () => {
    try {
      n(og(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const W = await r.hubQuery("industrial/credential-types"), J = Array.isArray(W) ? W : Array.isArray(W == null ? void 0 : W.data) ? W.data : [];
      J.length && i(J.map((Fe) => Fe.kind));
    } catch (W) {
      se(W instanceof Error ? W.message : String(W));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    oe();
  }, [oe]);
  const q = B(() => {
    d(""), f(""), v(bl[0]), g(""), x(""), L(""), C(""), F(""), O(!1), se(null);
  }, []), Z = B(() => {
    q(), o(!0);
  }, [q]), ee = B((W) => {
    q(), d(W.id), f(W.name), a.includes(W.kind) && v(W.kind), O(!0), o(!0);
  }, [a, q]), A = B(() => P.trim() ? P.trim() : p === "api-token" ? j.trim() ? JSON.stringify({ token: j.trim() }) : null : !m.trim() || !y.trim() ? null : JSON.stringify(p === "domain-account" ? { username: m.trim(), password: y.trim(), domain: k.trim() } : { username: m.trim(), password: y.trim() }), [k, p, y, P, j, m]), V = B(async () => {
    if (!l.trim()) {
      se("请输入凭证 ID");
      return;
    }
    const W = A();
    if (!W) {
      se("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ne(!0), se(null);
    try {
      S ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: W }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: W }), o(!1), await oe();
    } catch (J) {
      se(J instanceof Error ? J.message : String(J));
    } finally {
      ne(!1);
    }
  }, [A, r, l, p, oe, c, S, P]), ie = B(async (W) => {
    se(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: W.id }), await oe();
    } catch (J) {
      se(J instanceof Error ? J.message : String(J));
    }
  }, [r, oe]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: Z, children: "新建凭证" })
    ] }),
    re && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: re }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (W) => El(W) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (W, J) => /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => ee(J), children: "轮换" }),
              /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => K(J), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: s,
        title: S ? "轮换凭证" : "新建凭证",
        okText: S ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: qe,
        onCancel: () => o(!1),
        onOk: () => void V(),
        children: /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: S,
              onChange: (W) => d(W.target.value)
            }
          ) }),
          !S && /* @__PURE__ */ u(X, { label: "凭证名称", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (W) => f(W.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "凭证类型", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (W) => v(W),
              options: a.map((W) => ({ value: W, label: El(W) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(X, { label: "令牌", children: /* @__PURE__ */ u(
            H.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: j,
              onChange: (W) => C(W.target.value)
            }
          ) }) : /* @__PURE__ */ I(kr, { children: [
            /* @__PURE__ */ u(X, { label: "用户名", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: m,
                onChange: (W) => g(W.target.value)
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "密码", children: /* @__PURE__ */ u(
              H.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: y,
                onChange: (W) => x(W.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(X, { label: "域", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (W) => L(W.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            H.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: P,
              onChange: (W) => F(W.target.value)
            }
          ) }),
          re && /* @__PURE__ */ u(N.Text, { type: "danger", children: re })
        ] })
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: z !== null,
        title: "确认删除凭证",
        okText: "删除",
        okButtonProps: { danger: !0 },
        cancelText: "取消",
        onCancel: () => K(null),
        onOk: async () => {
          const W = z;
          K(null), await ie(W);
        },
        children: /* @__PURE__ */ I(N.Paragraph, { children: [
          "删除凭证「",
          z == null ? void 0 : z.name,
          "」？此操作不可撤销；被资源引用的凭证会被拒绝删除。"
        ] })
      }
    )
  ] });
}
const UI = 20;
function kv({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ I(G, { size: 8, children: [
    /* @__PURE__ */ u(E, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      E,
      {
        size: "small",
        disabled: !r || e >= UI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const qv = (e, r) => `${e}/page/${r}`, BI = {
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
}, zp = (e) => BI[e] ?? e, Up = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function GI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _([]), [s, o] = _(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = _(0), [c, f] = _(null), [p, v] = _(null), [m, g] = _(!1), y = B(async () => {
    try {
      const k = qv((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), L = Em(await r.hubQuery(k));
      n(L.runs), i(L.deliveries);
    } catch (k) {
      f(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  $e(() => {
    y();
  }, [y]);
  const x = B(async (k) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), v(`已提交目标 ${k.targetId} 的重试`), await y();
    } catch (L) {
      f(L instanceof Error ? L.message : String(L));
    } finally {
      g(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      kv,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(Le, { type: "success", showIcon: !0, message: p }),
    s && /* @__PURE__ */ I(G, { children: [
      /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        s,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: s ? t.filter((k) => k.workflowId === s) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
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
          { title: "状态", dataIndex: "status", width: 96, render: (k) => /* @__PURE__ */ u(Ze, { color: Up(k), children: zp(k) }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有交付记录", children: /* @__PURE__ */ u(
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
            render: (k) => /* @__PURE__ */ u(Ze, { color: Up(k), children: zp(k) })
          },
          { title: "记录数", dataIndex: "records", width: 80 },
          { title: "尝试", dataIndex: "attempts", width: 60 },
          {
            title: "原因与下一步",
            key: "diagnosis",
            width: 360,
            render: (k, L) => L.diagnosis ? /* @__PURE__ */ I(G, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: L.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: L.diagnosis.action })
            ] }) : L.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, L) => /* @__PURE__ */ I(G, { size: 4, children: [
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: !L.runId || !L.collectionFileId,
                  onClick: () => {
                    const j = new URLSearchParams({
                      runId: L.runId,
                      fileId: L.collectionFileId
                    });
                    window.location.href = `/industrial/files?${j.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                E,
                {
                  size: "small",
                  disabled: m || L.status !== "Failed" && L.status !== "Interrupted",
                  onClick: () => void x(L),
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
const Bp = {
  Mismatch: 5,
  Error: 4,
  Warning: 3,
  Skipped: 2,
  OK: 1
}, Gp = {
  OK: "green",
  Warning: "orange",
  Mismatch: "red",
  Error: "volcano",
  Skipped: "default"
};
function KI(e) {
  return e.checks.reduce((r, t) => r === null || (Bp[t.status] ?? 0) > (Bp[r.status] ?? 0) ? t : r, null);
}
function VI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _(0), [s, o] = _(() => {
    const m = new URLSearchParams(window.location.search);
    return { runId: m.get("runId") ?? "", fileId: m.get("fileId") ?? "" };
  }), [l, d] = _(null), c = B(async () => {
    try {
      const g = !!(s.runId || s.fileId) ? await r.hubQuery("industrial/file-details-query", {
        runId: s.runId,
        fileId: s.fileId
      }) : await r.hubQuery(qv((e == null ? void 0 : e.query) ?? "industrial/file-details", a));
      n(Tm(g));
    } catch (m) {
      d(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, s.fileId, s.runId, r, a]);
  $e(() => {
    c();
  }, [c]);
  const f = t, p = !!(s.runId || s.fileId), v = (m) => /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: "一致性校验（文件是唯一真源，不改变采集状态）" }),
    m.checks.length === 0 ? /* @__PURE__ */ u(N.Text, { type: "secondary", children: "该文件尚未产生校验证据。" }) : /* @__PURE__ */ u(
      Be,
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
            render: (g) => /* @__PURE__ */ u(Ze, { color: Gp[g] ?? "default", children: g })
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
      Be,
      {
        rowKey: "id",
        dataSource: m.deliveries,
        pagination: !1,
        size: "small",
        columns: [
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(Ze, { children: g }) },
          { title: "记录", dataIndex: "records" },
          {
            title: "接受/拒绝/警告",
            key: "counts",
            render: (g, y) => `${y.accepted} / ${y.rejected} / ${y.warnings}`
          },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (g, y) => y.diagnosis ? /* @__PURE__ */ I(G, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(N.Text, { children: y.diagnosis.message }),
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.diagnosis.action }),
              y.error && /* @__PURE__ */ u(N.Text, { type: "secondary", children: y.error })
            ] }) : y.error ?? "—"
          }
        ]
      }
    )
  ] });
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    !p && /* @__PURE__ */ u(kv, { page: a, hasNext: t.length > 0, onPage: i }),
    l && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ I(G, { children: [
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "来自执行记录：仅显示指定文件" }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => {
        o({ runId: "", fileId: "" }), i(0);
      }, children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(_r, { image: _r.PRESENTED_IMAGE_SIMPLE, description: "还没有文件处理记录", children: /* @__PURE__ */ u(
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
              const y = KI(g);
              return y ? /* @__PURE__ */ u(Ze, { color: Gp[y.status] ?? "default", children: y.status }) : "—";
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
const wl = (e) => {
  const r = He(e);
  return Array.isArray(r) ? r : [];
}, HI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function WI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _([]), [s, o] = _([]), [l, d] = _(null), [c, f] = _(""), [p, v] = _(""), [m, g] = _(), [y, x] = _(""), [k, L] = _(!0), [j, C] = _(null), [P, F] = _(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [S, O] = _(null), z = B(async () => {
    try {
      n(wl(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), i(wl(await r.hubQuery("industrial/resources"))), o(wl(await r.hubQuery("industrial/credentials")));
    } catch (q) {
      O(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    z();
  }, [z]);
  const K = B(() => {
    d({ id: HI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), x(""), L(!0), O(null);
  }, []), re = B((q) => {
    d(q), f(q.name), v(q.endpoint), g(q.credentialId ?? void 0), x(q.group ?? ""), L(q.enabled), O(null);
  }, []), se = B(async () => {
    if (l) {
      if (!c.trim()) {
        O("请输入设备名称");
        return;
      }
      O(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: c.trim(),
          endpoint: p.trim(),
          credentialId: m ?? null,
          enabled: k,
          group: y.trim() || null
        }), d(null), await z();
      } catch (q) {
        O(q instanceof Error ? q.message : String(q));
      }
    }
  }, [r, m, l, p, k, y, z, c]), qe = B(async (q) => {
    O(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: q.id }), await z();
    } catch (Z) {
      O(Z instanceof Error ? Z.message : String(Z));
    }
  }, [r, z]), ne = B(async (q, Z) => {
    O(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: q.id,
        name: q.name,
        endpoint: q.endpoint,
        credentialId: q.credentialId,
        enabled: Z
      }), await z();
    } catch (ee) {
      O(ee instanceof Error ? ee.message : String(ee));
    }
  }, [r, z]), oe = B(async (q, Z) => {
    O(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: q.id,
        machineId: Z || null
      }), await z();
    } catch (ee) {
      O(ee instanceof Error ? ee.message : String(ee));
    }
  }, [r, z]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(E, { type: "primary", onClick: K, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    S && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: S }),
    P && /* @__PURE__ */ I(G, { children: [
      /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        P
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => F(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: P ? t.filter((q) => q.id === P) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (q) => q || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (q) => {
              var Z;
              return ((Z = s.find((ee) => ee.id === q)) == null ? void 0 : Z.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (q, Z) => /* @__PURE__ */ u(
              yt,
              {
                "aria-label": `设备 ${Z.name} 启用`,
                checked: q,
                onChange: (ee) => void ne(Z, ee)
              }
            )
          },
          { title: "操作", key: "actions", render: (q, Z) => /* @__PURE__ */ I(G, { children: [
            /* @__PURE__ */ u(E, { size: "small", onClick: () => re(Z), children: "编辑" }),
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
            /* @__PURE__ */ u(E, { size: "small", danger: !0, onClick: () => C(Z), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
      Be,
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
            render: (q, Z) => /* @__PURE__ */ u(
              ge,
              {
                "aria-label": `资源 ${Z.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Z.machineId ?? void 0,
                allowClear: !0,
                onChange: (ee) => void oe(Z, ee ?? ""),
                options: t.map((ee) => ({ value: ee.id, label: ee.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void se(),
        children: /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (q) => f(q.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: y,
              onChange: (q) => x(q.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (q) => v(q.target.value)
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: m,
              onChange: (q) => g(q),
              options: s.map((q) => ({
                value: q.id,
                label: `${q.name} (${El(q.kind)})`
              }))
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: j !== null,
        title: "确认删除机台",
        okText: "删除",
        okButtonProps: { danger: !0 },
        cancelText: "取消",
        onCancel: () => C(null),
        onOk: async () => {
          const q = j;
          C(null), await qe(q);
        },
        children: /* @__PURE__ */ I(N.Paragraph, { children: [
          "删除机台「",
          j == null ? void 0 : j.name,
          "」？此操作不可撤销；该机台名下的采集绑定会一并失去机台归属。"
        ] })
      }
    )
  ] });
}
const Kp = ["filesystem.local", "filesystem.unc"], Vp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql", "sink.oracle"];
function QI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _([]), [s, o] = _(""), [l, d] = _(""), [c, f] = _("csv"), [p, v] = _([]), [m, g] = _([]), [y, x] = _(""), [k, L] = _("*.csv"), [j, C] = _("records"), [P, F] = _(""), [S, O] = _(null), [z, K] = _(!1);
  $e(() => {
    (async () => {
      try {
        const [q, Z, ee] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), A = xl(q);
        n(A), i(ag(Z));
        const V = (ee == null ? void 0 : ee.data) ?? ee;
        g(Array.isArray(V) ? V : []);
        const ie = A.filter((J) => Kp.includes(J.type));
        d((J) => {
          var Fe;
          return J || ((Fe = ie[0]) == null ? void 0 : Fe.id) || "";
        });
        const W = A.filter((J) => Vp.some((Fe) => J.type === Fe.split(".")[1]));
        v((J) => J.length > 0 ? J : W.length === 1 ? [W[0].id] : []);
      } catch (q) {
        O(q instanceof Error ? q.message : String(q));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const re = t.filter((q) => Kp.includes(q.type)), se = t.filter((q) => Vp.some((Z) => q.type === Z.split(".")[1])), qe = $r(
    () => new Map(a.map((q) => [q.nodeTypeId, q])),
    [a]
  ), ne = B(async () => {
    var q;
    if (!s.trim()) {
      O("请输入任务名称");
      return;
    }
    if (!l) {
      O("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      O("请至少选择一个目标");
      return;
    }
    K(!0), O(null);
    try {
      const Z = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), ee = `quick-${Z}`;
      let A = y;
      A || (A = `quick-profile-${Z}`, await r.hubCommand("industrial/save-file-profile", {
        id: A,
        name: `${s.trim()} 文件配置`,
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
        table: j.trim() || "records",
        fileTable: P.trim()
      }));
      const ie = `industrial.${t.find((Ne) => Ne.id === l).type}`, W = `industrial.reader.${c}`, J = (Ne, er, Qe, Ke, tr) => ({ id: Ne, type: er, config: tr, x: Qe, y: Ke }), Fe = (Ne, er) => {
        var tr, be;
        const Qe = qe.get(fr[Ne]), Ke = qe.get(fr[er]);
        return {
          source: Ne,
          sourcePort: ((tr = Qe.outputs[0]) == null ? void 0 : tr.name) ?? "output",
          target: er,
          targetPort: ((be = Ke.inputs[0]) == null ? void 0 : be.name) ?? "input"
        };
      }, De = [
        J("src", ie, 80, 120, { resourceId: l }),
        J("read", W, 260, 120, {}),
        J(
          "map",
          "industrial.transform.mapping",
          420,
          120,
          { mapping: {}, dropUnmapped: !0 }
        ),
        J(
          "check",
          "industrial.transform.validate",
          540,
          120,
          { required: [], types: {}, onInvalid: "drop" }
        ),
        ...p.map((Ne, er) => J(
          `sink${er + 1}`,
          `industrial.sink.${t.find((Qe) => Qe.id === Ne).type}`,
          680,
          80 + er * 120,
          { targetResourceId: Ne }
        ))
      ], fr = Object.fromEntries(De.map((Ne) => [Ne.id, Ne.type])), Pe = [
        Fe("src", "read"),
        Fe("read", "map"),
        Fe("map", "check"),
        ...p.map((Ne, er) => Fe("check", `sink${er + 1}`))
      ], Ae = {
        ...Lt(ee),
        name: s.trim(),
        nodes: De,
        edges: Pe,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", Ae), await r.hubCommand("industrial/publish-workflow", { workflowId: ee }), (q = r.navigate) == null || q.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(ee)}&fileProfileId=${encodeURIComponent(A)}`);
    } catch (Z) {
      O(Z instanceof Error ? Z.message : String(Z));
    } finally {
      K(!1);
    }
  }, [
    r,
    k,
    P,
    c,
    qe,
    s,
    y,
    t,
    l,
    p,
    j
  ]), oe = (q, Z, ee) => /* @__PURE__ */ I("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u(N.Text, { strong: !0, children: q }),
    ee,
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 12 }, children: Z })
  ] });
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    S && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: S }),
    re.length === 0 && /* @__PURE__ */ u(
      Le,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var q;
          return (q = r.navigate) == null ? void 0 : q.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    se.length === 0 && /* @__PURE__ */ u(
      Le,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var q;
          return (q = r.navigate) == null ? void 0 : q.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      oe(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ u(
          H,
          {
            "aria-label": "任务名称",
            placeholder: "例如：一号线日报采集",
            value: s,
            onChange: (q) => o(q.target.value)
          }
        )
      ),
      oe(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据格式",
            value: c,
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (q) => {
              f(q), L(q === "excel" ? "*.xlsx" : q === "json" ? "*.json" : "*.csv");
            },
            options: ["csv", "excel", "json"].map((q) => ({ value: q, label: q.toUpperCase() }))
          }
        )
      ),
      oe(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: (q) => d(q),
            options: re.map((q) => ({ value: q.id, label: `${q.name} (${q.type})` }))
          }
        )
      ),
      oe(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          H,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: k,
            onChange: (q) => L(q.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      oe(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: (q) => v(q),
            options: se.map((q) => ({ value: q.id, label: `${q.name} (${q.type})` }))
          }
        )
      ),
      oe(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: y || void 0,
            onChange: (q) => x(q ?? ""),
            options: m.map((q) => ({
              value: q.id,
              label: `${q.name} (v${q.version})`
            }))
          }
        )
      ),
      !y && oe(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          H,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: j,
            onChange: (q) => C(q.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I(G, { children: [
      /* @__PURE__ */ u(E, { type: "primary", loading: z, onClick: () => void ne(), children: "创建并发布" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
const YI = ["text", "int", "bigint", "float", "bool", "timestamp", "date"];
function JI({ value: e, onChange: r }) {
  const t = (n, a) => r(e.map((i, s) => s === n ? { ...i, ...a } : i));
  return /* @__PURE__ */ I("div", { "data-testid": "profile-columns", className: "industrial-kv-editor", children: [
    e.map((n, a) => /* @__PURE__ */ I(G, { wrap: !0, size: 4, children: [
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `目标字段 ${a + 1}`,
          placeholder: "目标列",
          value: n.target,
          onChange: (i) => t(a, { target: i.target.value })
        }
      ),
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `来源字段 ${a + 1}`,
          placeholder: "文件字段",
          value: n.source,
          onChange: (i) => t(a, { source: i.target.value })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段类型 ${a + 1}`,
          value: n.type,
          options: YI.map((i) => ({ value: i, label: i })),
          onChange: (i) => t(a, { type: i })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段必填 ${a + 1}`,
          value: n.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (i) => t(a, { required: i === "true" })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `字段豁免 ${a + 1}`,
          value: n.optional ? "true" : "false",
          options: [{ value: "true", label: "缺列豁免" }, { value: "false", label: "缺列告警" }],
          onChange: (i) => t(a, { optional: i === "true" })
        }
      ),
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `字段别名 ${a + 1}`,
          placeholder: "别名，逗号分隔",
          value: n.aliases,
          onChange: (i) => t(a, { aliases: i.target.value })
        }
      ),
      /* @__PURE__ */ u(
        zr,
        {
          "aria-label": `重名列序号 ${a + 1}`,
          min: 0,
          value: n.occurrence,
          onChange: (i) => t(a, { occurrence: Number(i) || 0 })
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除字段 ${a + 1}`,
          onClick: () => r(e.filter((i, s) => s !== a)),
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
function Hp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const i = (s, o) => r(e.map((l, d) => d === s ? { ...l, ...o } : l));
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((s, o) => /* @__PURE__ */ I(G, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ u(
        H,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: s.from ?? "",
          onChange: (l) => i(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: s.pattern,
          onChange: (l) => i(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: s.key,
          onChange: (l) => i(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        ge,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: s.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => i(o, { required: l === "true" })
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
    /* @__PURE__ */ I(E, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((s) => s.pattern.trim() && !s.key.trim()) && /* @__PURE__ */ u(N.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const XI = [
  { value: ":", label: "冒号 :" },
  { value: "：", label: "中文冒号 ：" },
  { value: "=", label: "等号 =" },
  { value: "	", label: "制表符" },
  { value: ",", label: "逗号 ,（仅已映射键）" }
], ZI = (e) => {
  const r = He(e);
  return Array.isArray(r) ? r : [];
}, Dt = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function Yr({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ I("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(yt, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ u(N.Text, { children: e }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const eC = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,fileTable", rC = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser_files", tC = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Wp = () => ({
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
  fileTable: "",
  columns: [],
  headerCheck: "strict",
  autoColumns: !1,
  metadataRules: []
});
function nC({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, i] = _(null), [s, o] = _({}), [l, d] = _([]), [c, f] = _("strict"), [p, v] = _(!1), [m, g] = _(""), [y, x] = _([]), [k, L] = _(""), [j, C] = _("0"), [P, F] = _(""), [S, O] = _({}), [z, K] = _([]), [re, se] = _(!1), [qe, ne] = _("20"), [oe, q] = _([":", "：", "=", "	"]), [Z, ee] = _(""), [A, V] = _({}), [ie, W] = _(""), [J, Fe] = _(!0), [De, fr] = _(""), [Pe, Ae] = _(null), [Ne, er] = _(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [Qe, Ke] = _(null), [tr, be] = _(null), [ar, _e] = _(!1), Ve = B(async () => {
    try {
      n(ZI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch ($) {
      Ke($ instanceof Error ? $.message : String($));
    }
  }, [e == null ? void 0 : e.query, r]);
  $e(() => {
    Ve();
  }, [Ve]);
  const nr = B(() => {
    const $ = `${eC}
${rC}
`, pe = URL.createObjectURL(new Blob(["\uFEFF", $], { type: "text/csv;charset=utf-8" })), te = document.createElement("a");
    te.href = pe, te.download = "file-profile-template.csv", te.click(), URL.revokeObjectURL(pe);
  }, []), ur = B(async ($) => {
    if ($) {
      _e(!0), Ke(null), be(null);
      try {
        $.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await tC($) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await $.text()).replace(/^\uFEFF/, "")
        }), await Ve(), be(`已导入 ${$.name}`);
      } catch (pe) {
        Ke(pe instanceof Error ? pe.message : String(pe));
      } finally {
        _e(!1);
      }
    }
  }, [r, Ve]), Ye = B(($) => {
    var Ge;
    const pe = $ ? { ...$, targetTable: $.targetTable || "records", fileTable: $.fileTable || "" } : Wp();
    i(pe), Ae(null), o({ ...pe.mapping ?? {} }), d((pe.columns ?? []).map((U) => ({
      target: U.target,
      source: U.source,
      type: U.type || "text",
      required: !!U.required,
      optional: !!U.optional,
      aliases: (U.aliases ?? []).join(","),
      occurrence: U.occurrence ?? 0
    }))), f(pe.headerCheck || "strict"), v(!!pe.autoColumns), g((pe.requiredFields ?? []).join(",")), x((pe.metadataRules ?? []).map((U) => ({ ...U })));
    const te = pe.readerOptions;
    L(((te == null ? void 0 : te.extensions) ?? []).join(",")), C(String((te == null ? void 0 : te.skipLines) ?? 0)), F((te == null ? void 0 : te.commentPrefix) ?? ""), O({ ...(te == null ? void 0 : te.columnMap) ?? {} }), K(((te == null ? void 0 : te.contentMetadataRules) ?? []).map((U) => ({ ...U })));
    const me = te == null ? void 0 : te.preamble;
    se(!!(me != null && me.enabled)), ne(String((me == null ? void 0 : me.maxLines) ?? 20)), q((Ge = me == null ? void 0 : me.separators) != null && Ge.length ? [...me.separators] : [":", "：", "=", "	"]), ee((me == null ? void 0 : me.endPattern) ?? ""), V({ ...(me == null ? void 0 : me.keyMap) ?? {} }), W(((me == null ? void 0 : me.required) ?? []).join(",")), Fe((me == null ? void 0 : me.keepUnmapped) ?? !0), Ke(null);
  }, []), he = B(() => {
    Ye({
      ...Wp(),
      name: "示例：每日 CSV",
      fileNamePattern: "*.csv",
      format: "csv",
      delimiter: ",",
      hasHeader: !0,
      encoding: "utf-8",
      mapping: { reading: "record_value" },
      requiredFields: ["reading"],
      targetTable: "records",
      fileTable: "laser_files",
      metadataRules: [
        { from: "filename", pattern: "(?<value>\\d{8})", key: "date", required: !1 }
      ]
    });
  }, [Ye]), Oe = B(() => {
    const $ = {};
    for (const [te, me] of Object.entries(A))
      if (!(!te.trim() && !me.trim())) {
        if (!te.trim() || !me.trim())
          throw new Error("前置键值段：每个键都需要对应的字段名");
        $[te.trim()] = me.trim();
      }
    const pe = Z.trim();
    if (pe)
      try {
        new RegExp(pe);
      } catch (te) {
        throw new Error(`前置键值段结束正则无效：${te instanceof Error ? te.message : String(te)}`);
      }
    if (re && oe.length === 0)
      throw new Error("前置键值段至少需要一个分隔符");
    return {
      enabled: re,
      maxLines: Math.max(1, Math.min(1e3, Number.parseInt(qe, 10) || 20)),
      separators: oe,
      keyMap: $,
      required: ie.split(/[,;]/).map((te) => te.trim()).filter(Boolean),
      keepUnmapped: J,
      endPattern: pe
    };
  }, [
    re,
    Z,
    J,
    A,
    qe,
    ie,
    oe
  ]), Te = B(async () => {
    if (a) {
      if (!a.name.trim()) {
        Ke("请输入配置名称");
        return;
      }
      Ke(null);
      try {
        const $ = Oe(), pe = {};
        for (const [U, Me] of Object.entries(s))
          U.trim() && Me.trim() && (pe[U.trim()] = Me.trim());
        const te = y.map((U, Me) => ({
          from: (U.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: U.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: U.key.trim(),
          required: U.required
        })).filter((U) => U.from && U.pattern && U.key);
        te.forEach((U, Me) => {
          try {
            new RegExp(U.pattern);
          } catch (Ue) {
            throw new Error(`元数据规则第 ${Me + 1} 行正则无效：${Ue instanceof Error ? Ue.message : String(Ue)}`);
          }
        });
        const me = {};
        for (const [U, Me] of Object.entries(S))
          U.trim() && Me.trim() && (me[U.trim()] = Me.trim());
        const Ge = z.map((U) => ({
          pattern: U.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: U.key.trim(),
          required: U.required
        })).filter((U) => U.pattern && U.key);
        Ge.forEach((U, Me) => {
          try {
            new RegExp(U.pattern);
          } catch (Ue) {
            throw new Error(`内容元数据规则第 ${Me + 1} 行正则无效：${Ue instanceof Error ? Ue.message : String(Ue)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          table: a.targetTable || "records",
          fileTable: a.fileTable,
          columns: l.filter((U) => U.target.trim() && U.source.trim()).map((U) => ({
            target: U.target.trim(),
            source: U.source.trim(),
            type: U.type,
            required: U.required,
            optional: U.optional,
            aliases: U.aliases.split(/[,;]/).map((Me) => Me.trim()).filter(Boolean),
            occurrence: U.occurrence
          })),
          headerCheck: c,
          autoColumns: p,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: pe,
          required: m.split(/[,;]/).map((U) => U.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: te,
          reader: {
            extensions: k.split(/[,;]/).map((U) => U.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(j, 10) || 0),
            commentPrefix: P,
            columnMap: me,
            contentMetadataRules: Ge,
            preamble: $
          }
        }), i(null), await Ve();
      } catch ($) {
        Ke($ instanceof Error ? $.message : String($));
      }
    }
  }, [
    p,
    Oe,
    S,
    l,
    P,
    z,
    r,
    a,
    k,
    c,
    Ve,
    s,
    y,
    m,
    j
  ]), ir = B(async () => {
    if (a) {
      Ke(null), Ae(null);
      try {
        const $ = z.map((te) => ({
          pattern: te.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: te.key.trim(),
          required: te.required
        })).filter((te) => te.pattern && te.key);
        $.forEach((te) => {
          try {
            new RegExp(te.pattern);
          } catch (me) {
            throw new Error(`内容元数据规则正则无效：${me instanceof Error ? me.message : String(me)}`);
          }
        });
        const pe = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: pe,
          sample: De,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(j, 10) || 0),
          commentPrefix: P,
          columnMap: S,
          contentMetadataRules: $,
          preamble: Oe()
        }), Ae(await r.hubQuery(`industrial/preview-result/${pe}`));
      } catch ($) {
        Ke($ instanceof Error ? $.message : String($));
      }
    }
  }, [Oe, S, P, z, r, a, De, j]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(G, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u(N.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { onClick: he, children: "示例配置" }),
        /* @__PURE__ */ u(E, { onClick: nr, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          ct,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: ($) => (ur($), !1),
            children: /* @__PURE__ */ u(E, { loading: ar, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(E, { type: "primary", onClick: () => Ye(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    Qe && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: Qe }),
    tr && /* @__PURE__ */ u(
      Le,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: tr,
        onClose: () => be(null)
      }
    ),
    Ne && /* @__PURE__ */ I(G, { children: [
      /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        Ne
      ] }),
      /* @__PURE__ */ u(E, { size: "small", onClick: () => er(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      Be,
      {
        rowKey: "id",
        dataSource: Ne ? t.filter(($) => $.id === Ne) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "文件登记表", dataIndex: "fileTable", render: ($) => $ || "目标资源默认" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: ($, pe) => /* @__PURE__ */ u(E, { size: "small", onClick: () => Ye(pe), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => i(null),
        onOk: () => void Te(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ I(G, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ I("div", { style: Dt, children: [
              /* @__PURE__ */ u(X, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: ($) => i({ ...a, name: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                ge,
                {
                  "aria-label": "文件格式",
                  value: a.format,
                  showSearch: !0,
                  optionFilterProp: "label",
                  onChange: ($) => i({ ...a, format: $ }),
                  options: [
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" }
                  ]
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: ($) => i({ ...a, fileNamePattern: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: ($) => i({ ...a, delimiter: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: ($) => i({ ...a, encoding: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: ($) => i({ ...a, targetTable: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "文件登记表", hint: "不同业务请使用不同表；留空则用目标资源默认", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files",
                  value: a.fileTable,
                  onChange: ($) => i({ ...a, fileTable: $.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ I("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: ($) => i({ ...a, hasHeader: $ })
                }
              ),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: ($) => i({ ...a, flat: $ })
                }
              ),
              /* @__PURE__ */ u(
                Yr,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: ($) => i({ ...a, enabled: $ })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "前置键值段（可选）" }),
            /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "表格前的工单号、设备、班次等键值行。键值段在空行、第一条非键值行、 结束标记或读取上限处结束；表格首行原样交给解析器，不会被吞掉。" }),
            /* @__PURE__ */ u(
              Yr,
              {
                label: "启用前置键值段",
                hint: "关闭时整段文件按普通 CSV 解析",
                checked: re,
                onChange: se
              }
            ),
            re && /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%", marginTop: 12 }, children: [
              /* @__PURE__ */ I("div", { style: Dt, children: [
                /* @__PURE__ */ u(X, { label: "最多读取行数", hint: "防止异常文件把数据行当成键值", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "前置键值段最多行数",
                    value: qe,
                    onChange: ($) => ne($.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "结束标记正则", hint: "可选；匹配的行会被消费，例如 ^\\\\[数据\\\\]$", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "前置键值段结束正则",
                    placeholder: "^\\\\[数据\\\\]$",
                    value: Z,
                    onChange: ($) => ee($.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "必填字段", hint: "映射后的字段名，逗号或分号分隔；缺失只告警", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "前置键值段必填字段",
                    placeholder: "work_order,machine",
                    value: ie,
                    onChange: ($) => W($.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(
                  X,
                  {
                    label: "分隔符",
                    hint: "与 CSV 分隔符相同的字符会被忽略；逗号仅对已映射键生效",
                    full: !0,
                    children: /* @__PURE__ */ u(
                      ge,
                      {
                        mode: "multiple",
                        "aria-label": "前置键值段分隔符",
                        value: oe,
                        options: XI,
                        onChange: ($) => q($)
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ u(X, { label: "键映射", hint: "左：文件中的键；右：记录字段名。未映射键默认保留", children: /* @__PURE__ */ u(
                Ft,
                {
                  value: A,
                  onChange: V,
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
                  checked: J,
                  onChange: Fe
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ I("div", { style: Dt, children: [
              /* @__PURE__ */ u(X, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: ($) => i({ ...a, directoryPattern: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: ($) => i({ ...a, datePattern: $.target.value })
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
                H,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: k,
                  onChange: ($) => L($.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "结构化列定义（优先）" }),
            /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block", marginBottom: 6 }, children: "目标列、来源字段、类型、必填/缺列豁免；重名列用 occurrence 选择第几次出现，别名用于表头代际变化。" }),
            /* @__PURE__ */ u(JI, { value: l, onChange: d }),
            /* @__PURE__ */ I(G, { wrap: !0, style: { margin: "8px 0 14px" }, children: [
              /* @__PURE__ */ u(X, { label: "表头校验", hint: "strict 阻断未声明列，warn 只记录", children: /* @__PURE__ */ u(
                ge,
                {
                  "aria-label": "表头校验",
                  value: c,
                  options: [{ value: "warn", label: "warn" }, { value: "strict", label: "strict" }],
                  onChange: ($) => f($)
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
            /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(X, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                Ft,
                {
                  value: s,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (Pe == null ? void 0 : Pe.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ I("div", { style: Dt, children: [
                /* @__PURE__ */ u(X, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: m,
                    onChange: ($) => g($.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: j,
                    onChange: ($) => C($.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(X, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  H,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: P,
                    onChange: ($) => F($.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(X, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                Ft,
                {
                  value: S,
                  onChange: O,
                  testId: "profile-column-map",
                  valueOptions: (Pe == null ? void 0 : Pe.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(X, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Hp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: y,
                  onChange: x,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(X, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Hp,
                {
                  label: "内容元数据规则",
                  value: z,
                  onChange: K,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ I(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(N.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                H.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: De,
                  onChange: ($) => fr($.target.value)
                }
              ),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void ir(), children: "试解析样本" }),
              Pe && /* @__PURE__ */ I("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ I(G, { wrap: !0, children: [
                  /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    Pe.count,
                    " 行，告警 ",
                    Pe.warnings
                  ] }),
                  /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
                    "推荐列：",
                    (Pe.columns ?? []).join("、") || "未识别"
                  ] }),
                  Object.keys(Pe.preamble ?? {}).length > 0 && /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
                    "前置键值：",
                    Object.entries(Pe.preamble).map(([$, pe]) => `${$}=${pe}`).join("、")
                  ] }),
                  (Pe.preambleMissing ?? []).length > 0 && /* @__PURE__ */ I(N.Text, { type: "danger", children: [
                    "缺少前置字段：",
                    Pe.preambleMissing.join("、")
                  ] }),
                  Pe.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(E, { size: "small", onClick: () => i({ ...a, hasHeader: !!Pe.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  Be,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (Pe.records ?? []).map(($, pe) => ({ ...$, __index: pe })),
                    columns: [...new Set((Pe.records ?? []).flatMap(($) => Object.keys($)))].filter(($) => $ !== "__index").map(($) => ({ title: $, dataIndex: $, key: $ }))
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
const lt = (e) => {
  const r = He(e);
  return Array.isArray(r) ? r : [];
}, Mt = (e) => {
  if (!e) return "暂无";
  const r = new Date(e);
  return Number.isNaN(r.getTime()) ? e : r.toLocaleString();
}, aC = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Qp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function iC({ block: e, ctx: r }) {
  var nu, au, iu, su, ou, lu, uu, cu, du, fu, hu, pu, gu, vu, mu, yu, bu, wu;
  const [t, n] = _([]), [a, i] = _(0), [s, o] = _(0), [l, d] = _({}), [c, f] = _([]), [p, v] = _([]), [m, g] = _([]), [y, x] = _([]), [k, L] = _([]), [j, C] = _([]), [P, F] = _([]), [S, O] = _(), [z, K] = _(1), [re, se] = _("resource-{machine}"), [qe, ne] = _([]), [oe, q] = _(""), [Z, ee] = _(""), [A, V] = _(null), [ie, W] = _(""), [J, Fe] = _(""), [De, fr] = _(null), [Pe, Ae] = _("manual"), [Ne, er] = _(""), [Qe, Ke] = _(""), [tr, be] = _(""), [ar, _e] = _(""), [Ve, nr] = _(""), [ur, Ye] = _(""), [he, Oe] = _(null), [Te, ir] = _(null), [$, pe] = _(null), [te, me] = _(1), [Ge, U] = _(0), [Me, Ue] = _(""), [ae, rr] = _(null), [cr, tt] = _(null), [jr, qt] = _(""), [Pr, Tt] = _(""), [wr, fn] = _(), [Qr, hn] = _(""), [nt, pn] = _("设备维护"), [gn, at] = _([]), [it, b] = _(null), [T, Y] = _(!1), le = Je(null), de = B(async () => {
    try {
      const h = lt(await r.hubQuery("industrial/machines"));
      v(h), C((R) => R.filter((M) => h.some((Q) => Q.id === M))), g(lt(await r.hubQuery("industrial/file-profiles"))), x(lt(await r.hubQuery("industrial/workflows"))), L(lt(await r.hubQuery("industrial/resources")));
      try {
        fr(Au(await r.hubQuery("industrial/binding-status")));
      } catch {
      }
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    }
  }, [r]), fe = B(async (h, R) => {
    try {
      const M = await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/bindings-query", {
        page: String(Math.max(0, h)),
        pageSize: "20",
        filter: R
      }), Q = He(M), Ce = Array.isArray(Q) ? Q : (Q == null ? void 0 : Q.items) ?? [];
      n(Array.isArray(Ce) ? Ce : []), i(Number((Q == null ? void 0 : Q.total) ?? Ce.length ?? 0)), o(Number((Q == null ? void 0 : Q.page) ?? h)), d((Q == null ? void 0 : Q.summary) ?? {});
    } catch (M) {
      b(M instanceof Error ? M.message : String(M));
    }
  }, [e == null ? void 0 : e.query, r]), Ie = B(async () => {
    await Promise.all([de(), fe(0, Me)]);
  }, [Me, fe, de]);
  $e(() => {
    de();
  }, [de]), $e(() => {
    const h = window.setTimeout(() => {
      fe(0, Me);
    }, 250);
    return () => window.clearTimeout(h);
  }, [Me, fe]);
  const ke = B(async (h) => {
    try {
      const R = await r.hubQuery("industrial/bindings-query", {
        page: "0",
        pageSize: "50",
        filter: h
      }), M = He(R);
      f(Array.isArray(M == null ? void 0 : M.items) ? M.items : []);
    } catch {
    }
  }, [r]), ve = B(async (h) => {
    if (!h) {
      at([]);
      return;
    }
    try {
      at(lt(await r.hubQuery("industrial/date-corrections-query", {
        bindingId: h,
        limit: "100"
      })));
    } catch (R) {
      b(R instanceof Error ? R.message : String(R));
    }
  }, [r]);
  $e(() => {
    ve(wr);
  }, [ve, wr]), $e(() => {
    const h = new URLSearchParams(window.location.search), R = h.get("workflowId");
    R && O(R);
    const M = h.get("fileProfileId");
    M && F([M]);
    const Q = h.get("machineId");
    Q && C((Ce) => Ce.includes(Q) ? Ce : [...Ce, Q]);
  }, []);
  const Se = (h, R) => `${h}:${R}`, Xe = $r(
    () => j.flatMap((h) => P.map((R) => Se(h, R))),
    [j, P]
  ), st = $r(
    () => new Set(ur.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [ur]
  ), hr = $r(
    () => new Set(Xe.filter((h) => !st.has(h))),
    [Xe, st]
  ), Tv = $r(
    () => [...new Set(p.map((h) => h.group).filter(Boolean))].sort(),
    [p]
  ), Ar = $r(
    () => p.filter((h) => j.includes(h.id) && (!Pr || h.group === Pr)),
    [Pr, j, p]
  ), Or = B((h) => {
    const R = [...st].filter((Q) => !Xe.includes(Q)), M = Xe.filter((Q) => !h.has(Q));
    Ye([.../* @__PURE__ */ new Set([...R, ...M])].join(","));
  }, [Xe, st]), Ev = B((h, R) => {
    const M = new Set(hr), Q = Se(h, R);
    M.has(Q) ? M.delete(Q) : M.add(Q), Or(M);
  }, [hr, Or]), Rv = B((h) => {
    const R = new Set(hr), M = P.every((Q) => R.has(Se(h, Q)));
    for (const Q of P)
      M ? R.delete(Se(h, Q)) : R.add(Se(h, Q));
    Or(R);
  }, [P, hr, Or]), xv = B((h) => {
    const R = new Set(hr), M = Ar.every((Q) => R.has(Se(Q.id, h)));
    for (const Q of Ar)
      M ? R.delete(Se(Q.id, h)) : R.add(Se(Q.id, h));
    Or(R);
  }, [hr, Or, Ar]), vn = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, Pv = B((h) => {
    rr({ ...h }), qt(Object.entries(h.parameters ?? {}).map(([R, M]) => `${R}=${M}`).join(";")), b(null);
  }, []), Av = B(async () => {
    var h, R, M, Q, Ce;
    if (ae) {
      Y(!0), b(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: ae.id,
          name: ae.name,
          workflowId: ae.workflowId,
          workflowVersion: Number(ae.workflowVersion) || 1,
          machineId: ae.machineId,
          fileProfileId: ae.fileProfileId,
          fileProfileVersion: Number(ae.fileProfileVersion) || 0,
          sourceResourceId: ae.sourceResourceId,
          targetResourceIds: ae.targetResourceIds ?? [],
          triggerKind: ((h = ae.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((R = ae.trigger) == null ? void 0 : R.cron) ?? null,
          eventName: ((M = ae.trigger) == null ? void 0 : M.eventName) ?? null,
          timezone: ((Ce = (Q = ae.trigger) == null ? void 0 : Q.config) == null ? void 0 : Ce.timezone) ?? null,
          parameters: Object.fromEntries(jr.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: ae.enabled
        }), rr(null), await Ie();
      } catch (ue) {
        b(ue instanceof Error ? ue.message : String(ue));
      } finally {
        Y(!1);
      }
    }
  }, [jr, r, ae, Ie]), Zl = B(async (h) => {
    if (!wr || !/^\d{4}-\d{2}-\d{2}$/.test(Qr)) {
      b("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    Y(!0), b(null);
    try {
      await r.hubCommand(h, {
        bindingId: wr,
        date: Qr,
        reason: nt
      }), await Ie(), await ve(wr);
    } catch (R) {
      b(R instanceof Error ? R.message : String(R));
    } finally {
      Y(!1);
    }
  }, [r, Ie, ve, wr, Qr, nt]), eu = () => {
    if (Pe !== "schedule") return null;
    const h = Ne.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      Qe.trim() && new Intl.DateTimeFormat("en-US", { timeZone: Qe.trim() });
    } catch {
      return `无效的时区：${Qe}`;
    }
    return null;
  }, Et = B(() => ({
    machineIds: j,
    fileProfileIds: P,
    workflowId: S,
    workflowVersion: z,
    sourceResourcePattern: re,
    targetResourceIds: qe,
    triggerKind: Pe,
    cron: Ne || null,
    timezone: Qe || null,
    parameters: Object.fromEntries(Ve.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: ur.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...hr].map((h) => {
      const [R, M] = h.split(":");
      return { machineId: R, fileProfileId: M };
    })
  }), [
    Ne,
    ur,
    j,
    P,
    Ve,
    hr,
    re,
    qe,
    Qe,
    Pe,
    z,
    S
  ]), Rt = B(async (h, R = !1) => {
    var ue;
    const M = JSON.stringify(h);
    if (R && ((ue = le.current) == null ? void 0 : ue.signature) === M)
      return Oe(le.current.report), le.current.report;
    const Q = vn();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Q });
    const Ce = await r.hubQuery(`industrial/preview-result/${Q}`);
    return le.current = { signature: M, report: Ce }, Oe(Ce), Ce;
  }, [r]), Ov = B(async () => {
    var M, Q, Ce;
    if (!S || j.length === 0 || P.length === 0 || qe.length === 0) {
      b("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = eu();
    if (h) {
      b(h);
      return;
    }
    const R = Et();
    Y(!0), b(null);
    try {
      const ue = await Rt(R, !0);
      if ((((M = ue == null ? void 0 : ue.errors) == null ? void 0 : M.length) ?? 0) > 0 || (((Q = ue == null ? void 0 : ue.missing) == null ? void 0 : Q.length) ?? 0) > 0 || (((Ce = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Ce.length) ?? 0) > 0) {
        b("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        b("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      tt({ payload: R, report: ue });
    } catch (ue) {
      b(ue instanceof Error ? ue.message : String(ue));
    } finally {
      Y(!1);
    }
  }, [Et, j, P, Rt, qe, S]), Nv = B(async () => {
    if (cr) {
      Y(!0), b(null);
      try {
        await r.hubCommand("industrial/create-combinations", cr.payload), tt(null), await Ie();
      } catch (h) {
        b(h instanceof Error ? h.message : String(h));
      } finally {
        Y(!1);
      }
    }
  }, [r, Ie, cr]), $v = B(async (h, R) => {
    Y(!0), b(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: R }), await Ie();
    } catch (M) {
      b(M instanceof Error ? M.message : String(M));
    } finally {
      Y(!1);
    }
  }, [r, Ie]), ru = B(async (h, R) => {
    Y(!0), b(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: R
      }), fr(Au(await r.hubQuery("industrial/binding-status")));
    } catch (M) {
      b(M instanceof Error ? M.message : String(M));
    } finally {
      Y(!1);
    }
  }, [r]), Dv = B(async () => {
    Y(!0), b(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: tr }), be(""), await Ie();
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, Ie, tr]), Mv = B(async () => {
    Y(!0), b(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: ar }), _e(""), await Ie();
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, Ie, ar]), mn = B(async (h, R) => {
    if (R) {
      Y(!0), b(null);
      try {
        const M = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(M, { xlsx: await aC(R) }), await Ie();
      } catch (M) {
        b(M instanceof Error ? M.message : String(M));
      } finally {
        Y(!1);
      }
    }
  }, [r, Ie]), Fv = B(async () => {
    const h = eu();
    if (h) {
      b(h);
      return;
    }
    Y(!0), b(null);
    try {
      await Rt(Et(), !0);
    } catch (R) {
      b(R instanceof Error ? R.message : String(R));
    } finally {
      Y(!1);
    }
  }, [Et, Rt]), Lv = B(async () => {
    Y(!0), b(null);
    try {
      const h = vn();
      await r.hubCommand("industrial/preview-import", { csv: ar, requestId: h }), ir(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, ar]), jv = B(async () => {
    if (!S) {
      b("请先选择工作流");
      return;
    }
    Y(!0), b(null);
    try {
      await r.hubCommand(
        "industrial/upgrade-binding-version",
        { workflowId: S, version: te }
      ), await Ie();
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, Ie, te, S]), zv = B(async () => {
    Y(!0), b(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: oe }), q(""), await Ie();
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, oe, Ie]), Uv = B(async () => {
    b(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), R = (h == null ? void 0 : h.data) ?? h, M = JSON.stringify(R, null, 2);
      ee(M), V(R);
      const Q = new Blob([M], { type: "application/json" }), Ce = window.URL.createObjectURL(Q), ue = document.createElement("a");
      ue.href = Ce, ue.download = `gocordis-industrial-config-v${(R == null ? void 0 : R.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Ce);
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    }
  }, [r]), tu = (h) => {
    const R = {};
    for (const M of h.split(/[\n,;]/)) {
      const [Q, Ce] = M.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      Q && Ce && (R[Q] = Ce);
    }
    return R;
  }, Bv = B(async (h) => {
    if (h) {
      b(null);
      try {
        const R = await h.text();
        ee(R), V(JSON.parse(R));
      } catch (R) {
        b(R instanceof Error ? R.message : String(R));
      }
    }
  }, []), Gv = B(async () => {
    Y(!0), b(null), pe(null);
    try {
      const h = JSON.parse(Z), R = tu(ie), M = tu(J);
      Object.keys(R).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...R }), Object.keys(M).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...M });
      const Q = vn();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Q }), pe(await r.hubQuery(`industrial/preview-result/${Q}`)), await Ie();
    } catch (h) {
      b(h instanceof Error ? h.message : String(h));
    } finally {
      Y(!1);
    }
  }, [r, J, Ie, Z, ie]);
  return /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(N.Title, { level: 4, style: { margin: 0 }, children: [
      "采集绑定",
      /* @__PURE__ */ u(E, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    it && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: it }),
    /* @__PURE__ */ I(G, { wrap: !0, children: [
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 0 ? "primary" : "default",
          onClick: () => U(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 1 ? "primary" : "default",
          onClick: () => U(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 2 ? "primary" : "default",
          onClick: () => U(2),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 3 ? "primary" : "default",
          onClick: () => U(3),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        E,
        {
          size: "small",
          type: Ge === 4 ? "primary" : "default",
          onClick: () => U(4),
          children: "5 业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ I("div", { hidden: Ge !== 0, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: S || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              O(h);
              const R = y.find((M) => M.workflowId === h);
              R && K(Number(R.version) || 1);
            },
            options: y.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择机台",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择机台",
            value: j,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => C(h),
            options: p.map((h) => ({ value: h.id, label: h.name }))
          }
        ),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: P,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => F(h),
            options: m.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ I(N.Text, { type: "secondary", style: { display: "block" }, children: [
        "影响范围：工作流 ",
        S || "未选择",
        " 当前被 ",
        Number(((nu = l == null ? void 0 : l.byWorkflow) == null ? void 0 : nu[S ?? ""]) ?? 0),
        " 条绑定引用； 文件格式 ",
        P.length ? P.join(", ") : "未选择",
        " 当前被 ",
        P.reduce(
          (h, R) => {
            var M;
            return h + Number(((M = l == null ? void 0 : l.byFileProfile) == null ? void 0 : M[R]) ?? 0);
          },
          0
        ),
        " 条绑定使用。"
      ] }),
      (() => {
        const h = P.map((M) => m.find((Q) => Q.id === M)).filter((M) => M ? Array.isArray(M.requiredFields) && M.requiredFields.length > 0 || Array.isArray(M.columns) && M.columns.length > 0 || M.mapping && Object.keys(M.mapping).length > 0 : !1);
        if (h.length === 0) return null;
        const R = h.map((M) => M.name).join("、");
        return /* @__PURE__ */ u(
          Le,
          {
            type: "info",
            showIcon: !0,
            "data-testid": "profile-override-notice",
            message: `绑定运行时「${R}」的映射/校验/目标表/登记表配置会覆盖工作流节点同名配置`,
            description: "设计器里的同名节点配置仅用于调试运行；生产语义以 FileProfile 为准。如需更改请在文件配置中修改。"
          }
        );
      })(),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Pr || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => Tt(h ?? ""),
            options: Tv.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(E, { size: "small", disabled: !Pr, onClick: () => Tt(""), children: "清除分组" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Or(new Set(Xe)), children: "全选关系" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => Or(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        Be,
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
              render: (h, R) => /* @__PURE__ */ I(G, { size: 4, children: [
                /* @__PURE__ */ u(
                  E,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${R.name} 整行切换`,
                    onClick: () => Rv(R.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: R.name }),
                /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
                  "(",
                  R.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...P.map((h) => {
              var R, M;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ I(G, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    _u,
                    {
                      "aria-label": `全选文件格式 ${((R = m.find((Q) => Q.id === h)) == null ? void 0 : R.name) ?? h}`,
                      checked: Ar.length > 0 && Ar.every((Q) => hr.has(Se(Q.id, h))),
                      indeterminate: Ar.some((Q) => hr.has(Se(Q.id, h))) && !Ar.every((Q) => hr.has(Se(Q.id, h))),
                      onChange: () => xv(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((M = m.find((Q) => Q.id === h)) == null ? void 0 : M.name) ?? h })
                ] }),
                render: (Q, Ce) => {
                  var ue;
                  return /* @__PURE__ */ u(
                    _u,
                    {
                      "aria-label": `${Ce.name} 使用 ${((ue = m.find((yn) => yn.id === h)) == null ? void 0 : ue.name) ?? h}`,
                      checked: hr.has(Se(Ce.id, h)),
                      onChange: () => Ev(Ce.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(Iu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ I(G, { wrap: !0, children: [
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: S ?? "",
              onChange: (h) => O(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            zr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: z,
              onChange: (h) => K(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: j.join(","),
              onChange: (h) => C(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: P.join(","),
              onChange: (h) => F(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: qe.join(","),
              onChange: (h) => ne(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: Pe,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: Ae,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: Ne,
              onChange: (h) => er(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: Qe,
              onChange: (h) => Ke(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: re,
              onChange: (h) => se(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Ve,
              onChange: (h) => nr(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: ur,
              onChange: (h) => Ye(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ I("div", { hidden: Ge !== 1, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "2. 预览并创建" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          C(p.map((h) => h.id)), F(m.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          Ye([...st].filter((h) => !Xe.includes(h)).join(",")), C([]), F([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(E, { type: "primary", loading: T, onClick: () => void Ov(), children: "生成绑定" }),
        /* @__PURE__ */ u(E, { loading: T, onClick: () => void Fv(), children: "预览绑定" })
      ] }),
      he && /* @__PURE__ */ u(
        Le,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${he.total} 组合，创建 ${he.create}`,
          description: `冲突 ${((au = he.conflicts) == null ? void 0 : au.length) ?? 0}；缺失 ${((iu = he.missing) == null ? void 0 : iu.length) ?? 0}；错误 ${((su = he.errors) == null ? void 0 : su.length) ?? 0}`
        }
      ),
      ((ou = he == null ? void 0 : he.items) == null ? void 0 : ou.length) > 0 && /* @__PURE__ */ u(
        Be,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: he.items,
          columns: Qp
        }
      ),
      Te && /* @__PURE__ */ u(
        Le,
        {
          type: (lu = Te.errors) != null && lu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${Te.valid ?? 0}/${Te.total ?? 0} 行有效`,
          description: (Te.errors ?? []).map((h, R) => /* @__PURE__ */ I("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, R))
        }
      )
    ] }),
    /* @__PURE__ */ I("div", { hidden: Ge !== 2, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "3. 批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        H.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: oe,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => q(h.target.value)
        }
      ),
      /* @__PURE__ */ u(E, { loading: T, onClick: () => void zv(), children: "导入机台" }),
      /* @__PURE__ */ u(Iu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ I(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            H.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: tr,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => be(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: T, onClick: () => void Dv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            H.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: ar,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => _e(h.target.value)
            }
          ),
          /* @__PURE__ */ u(E, { loading: T, onClick: () => void Lv(), children: "预览导入" }),
          /* @__PURE__ */ u(E, { loading: T, onClick: () => void Mv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ I(G, { wrap: !0, children: [
            /* @__PURE__ */ u(
              ct,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (mn("machines", h), !1),
                children: /* @__PURE__ */ u(E, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              ct,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (mn("profiles", h), !1),
                children: /* @__PURE__ */ u(E, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              ct,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (mn("bindings", h), !1),
                children: /* @__PURE__ */ u(E, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ I(G, { wrap: !0, children: [
            /* @__PURE__ */ u(E, { onClick: () => void Uv(), children: "导出配置" }),
            /* @__PURE__ */ u(E, { loading: T, onClick: () => void Gv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              ct,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Bv(h), !1),
                children: /* @__PURE__ */ u(E, { children: "上传配置文件" })
              }
            )
          ] }),
          $ && /* @__PURE__ */ u(
            Le,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${$.workflows ?? 0} · 机台 ${$.machines ?? 0} · 资源 ${$.resources ?? 0} · 绑定 ${$.bindings ?? 0}`,
              description: $.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : $.message
            }
          ),
          (A == null ? void 0 : A.dependencies) && /* @__PURE__ */ u(
            Le,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${A.formatVersion ?? 1} · ${A.dependencies.length} 项依赖`,
              description: A.dependencies.map((h, R) => /* @__PURE__ */ I("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, R))
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: ie,
              onChange: (h) => W(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: J,
              onChange: (h) => Fe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            H.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: Z,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => ee(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ I("div", { hidden: Ge !== 3, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "4. 已建立的采集配置" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          zr,
          {
            "aria-label": "升级到模板版本",
            min: 1,
            value: te,
            onChange: (h) => me(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ u(E, { loading: T, onClick: () => void jv(), children: "升级当前工作流绑定版本" })
      ] }),
      /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((uu = De == null ? void 0 : De.runs) == null ? void 0 : uu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((De == null ? void 0 : De.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        H,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: Me,
          onChange: (h) => Ue(h.target.value)
        }
      ),
      /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
        "共 ",
        a,
        " 条绑定；当前显示第 ",
        s + 1,
        " 页（每页 20 条），筛选由服务端执行。"
      ] }),
      /* @__PURE__ */ u(
        Be,
        {
          rowKey: "id",
          dataSource: t,
          pagination: {
            current: s + 1,
            pageSize: 20,
            total: a,
            showSizeChanger: !1,
            onChange: (h) => void fe(h - 1, Me)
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
            { title: "触发", key: "trigger", render: (h, R) => {
              var Q;
              const M = R.trigger;
              if (!M) return "—";
              if (M.kind === "schedule") {
                const Ce = (Q = M.config) == null ? void 0 : Q.timezone;
                return `定时 ${M.cron ?? ""}`.trim() + (Ce ? `（${Ce}）` : "（主机时区）");
              }
              return M.kind === "file" ? "监听文件" : "手动";
            } },
            { title: "运行参数", key: "parameters", render: (h, R) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${R.id}`, children: Object.entries(R.parameters ?? {}).map(([M, Q]) => `${M}=${Q}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, R) => /* @__PURE__ */ I(G, { children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => Pv(R), children: "编辑" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void $v(R, !R.enabled), children: R.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void ru(R, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => void ru(R, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, R) => /* @__PURE__ */ I(G, { size: 2, children: [
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(R.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(R.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(E, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, R) => {
              const M = De == null ? void 0 : De.scheduleSummary.find((Ce) => Ce.bindingId === R.id);
              if (M) {
                const Ce = M.consecutiveFailures > 0, ue = M.retryInProgress ? Ce ? "重试中" : "运行中" : Ce ? `连续失败 ${M.consecutiveFailures} 次` : null, yn = Ce ? `失败起点 ${Mt(M.failureSinceDueAtUtc)} · 最近成功 ${Mt(M.lastSucceededAtUtc)}` : `最近成功 ${Mt(M.lastSucceededAtUtc)}`;
                return /* @__PURE__ */ I(G, { direction: "vertical", size: 0, style: { maxWidth: 240 }, children: [
                  ue && /* @__PURE__ */ u(Ze, { color: M.retryInProgress ? "blue" : "red", children: ue }),
                  /* @__PURE__ */ u(N.Text, { type: "secondary", style: { fontSize: 11 }, children: yn }),
                  M.lastError && /* @__PURE__ */ u(N.Text, { type: "danger", title: M.lastError, style: {
                    display: "block",
                    maxWidth: 220,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    fontSize: 11
                  }, children: M.lastError })
                ] });
              }
              const Q = ((De == null ? void 0 : De.runs) ?? []).filter((Ce) => Ce.workflowId === R.workflowId);
              return /* @__PURE__ */ u(N.Text, { style: { fontSize: 11 }, children: Q.length ? `最近运行 ${Q[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      pr,
      {
        open: cr !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => tt(null),
        onOk: () => void Nv(),
        width: 880,
        confirmLoading: T,
        children: cr && /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            Le,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((cu = cr.report) == null ? void 0 : cu.create) ?? 0} 条绑定，共 ${((du = cr.report) == null ? void 0 : du.total) ?? 0} 个组合`,
              description: `冲突 ${((hu = (fu = cr.report) == null ? void 0 : fu.conflicts) == null ? void 0 : hu.length) ?? 0}；缺失 ${((gu = (pu = cr.report) == null ? void 0 : pu.missing) == null ? void 0 : gu.length) ?? 0}；错误 ${((mu = (vu = cr.report) == null ? void 0 : vu.errors) == null ? void 0 : mu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            Be,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((yu = cr.report) == null ? void 0 : yu.items) ?? [],
              columns: Qp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      pr,
      {
        open: ae !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => rr(null),
        onOk: () => void Av(),
        width: 720,
        confirmLoading: T,
        children: ae && /* @__PURE__ */ I(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(X, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "绑定名称",
              value: ae.name ?? "",
              onChange: (h) => rr({ ...ae, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ I(G, { children: [
            /* @__PURE__ */ u(X, { label: "工作流", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑工作流",
                value: ae.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => rr({ ...ae, workflowId: h }),
                options: y.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "工作流版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(ae.workflowVersion) || 1,
                onChange: (h) => rr({
                  ...ae,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "机台", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑机台",
              value: ae.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: p.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...ae, machineId: h })
            }
          ) }),
          /* @__PURE__ */ I(G, { children: [
            /* @__PURE__ */ u(X, { label: "文件配置", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑文件格式",
                value: ae.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: m.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => rr({ ...ae, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              zr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(ae.fileProfileVersion) || 0,
                onChange: (h) => rr({
                  ...ae,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "来源资源", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑来源资源",
              value: ae.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: k.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...ae, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(X, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            ge,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: ae.targetResourceIds ?? [],
              options: k.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => rr({ ...ae, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ I(G, { children: [
            /* @__PURE__ */ u(X, { label: "触发策略", hint: "调度器处理手动与定时；事件/文件触发已并入绑定的业务日期与迟到探测", children: /* @__PURE__ */ u(
              ge,
              {
                "aria-label": "编辑触发策略",
                value: ((bu = ae.trigger) == null ? void 0 : bu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => rr({
                  ...ae,
                  trigger: { ...ae.trigger, kind: h }
                }),
                options: [
                  { value: "manual", label: "手动" },
                  { value: "schedule", label: "定时" }
                ]
              }
            ) }),
            /* @__PURE__ */ u(X, { label: "Cron", children: /* @__PURE__ */ u(
              H,
              {
                "aria-label": "编辑 Cron",
                value: ((wu = ae.trigger) == null ? void 0 : wu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => rr({
                  ...ae,
                  trigger: { ...ae.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(X, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            H,
            {
              "aria-label": "编辑运行参数",
              value: jr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => qt(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ I("div", { hidden: Ge !== 4, children: [
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: 0 }, children: "5. 业务日期（维护与重开）" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(X, { label: "绑定", children: /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "搜索绑定（服务端按名称/ID）",
            value: wr,
            style: { minWidth: 220 },
            showSearch: !0,
            filterOption: !1,
            onSearch: (h) => void ke(h),
            onChange: (h) => fn(h ?? void 0),
            options: Array.from(new Map(
              [...t, ...c].map((h) => [h.id, h])
            ).values()).map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(X, { label: "业务日期", children: /* @__PURE__ */ u(
          H,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Qr,
            onChange: (h) => hn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(X, { label: "原因", children: /* @__PURE__ */ u(
          H,
          {
            "aria-label": "维护原因",
            value: nt,
            onChange: (h) => pn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ I(G, { align: "end", children: [
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: T,
              onClick: () => void Zl("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            E,
            {
              size: "small",
              loading: T,
              onClick: () => void Zl("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u(N.Title, { level: 5, style: { margin: "16px 0 0" }, children: "自动更正审计" }),
      /* @__PURE__ */ u(N.Text, { type: "secondary", style: { display: "block" }, children: "定时运行发现已成功日期的同路径文件内容变化后，会重开该日期并记录处理状态。" }),
      /* @__PURE__ */ u(
        Be,
        {
          rowKey: "id",
          size: "small",
          pagination: !1,
          dataSource: gn,
          locale: { emptyText: wr ? "暂无更正记录" : "先选择绑定" },
          columns: [
            { title: "业务日期", dataIndex: "businessDate", width: 110 },
            { title: "文件路径", dataIndex: "relativePath", ellipsis: !0 },
            {
              title: "状态",
              dataIndex: "status",
              width: 120,
              render: (h) => /* @__PURE__ */ u(Ze, { color: h === "Reprocessed" ? "green" : h === "RetryRequired" ? "red" : "blue", children: h })
            },
            {
              title: "发现时间",
              dataIndex: "detectedAtUtc",
              width: 180,
              render: (h) => Mt(h)
            },
            {
              title: "运行",
              dataIndex: "runId",
              width: 150,
              render: (h) => h || "等待重处理"
            }
          ]
        }
      )
    ] })
  ] });
}
const sC = ["sqlite", "sqlserver", "postgresql", "mysql", "oracle"];
function oC({ ctx: e }) {
  const [r, t] = _([]), [n, a] = _(""), [i, s] = _([]), [o, l] = _(""), [d, c] = _([]), [f, p] = _([]), [v, m] = _(0), [g, y] = _(null), [x, k] = _(!1);
  $e(() => {
    (async () => {
      try {
        const C = xl(await e.hubQuery("industrial/resources")).filter((P) => sC.includes(P.type));
        t(C), a((P) => {
          var F;
          return P || ((F = C[0]) == null ? void 0 : F.id) || "";
        });
      } catch (C) {
        y(C instanceof Error ? C.message : String(C));
      }
    })();
  }, [e]);
  const L = B(async (C, P, F) => {
    var S;
    if (C) {
      k(!0), y(null);
      try {
        const O = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: O,
          resourceId: C,
          table: P,
          offset: F
        });
        const z = await e.hubQuery(`industrial/preview-result/${O}`), K = (z == null ? void 0 : z.data) ?? z;
        if (s(Array.isArray(K.tables) ? K.tables : []), c(Array.isArray(K.columns) ? K.columns : []), p(Array.isArray(K.rows) ? K.rows : []), m(F), P) l(P);
        else if ((S = K.tables) != null && S.length) {
          const re = K.tables.includes("records") ? "records" : K.tables[0];
          l(re), await L(C, re, 0);
        }
      } catch (O) {
        const z = O instanceof Error ? O.message : String(O);
        !z.includes("Failed to fetch") && z !== "The operation was aborted." && y(z);
      } finally {
        k(!1);
      }
    }
  }, [e]), j = Je(L);
  return j.current = L, $e(() => {
    n && j.current(n, "", 0);
  }, [n]), /* @__PURE__ */ I(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      Le,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可浏览的数据库目标",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(E, { size: "small", onClick: () => {
          var C;
          return (C = e.navigate) == null ? void 0 : C.call(e, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ) : /* @__PURE__ */ I(kr, { children: [
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "目标资源" }),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "目标资源",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: n || void 0,
            onChange: (C) => a(C),
            options: r.map((C) => ({
              value: C.id,
              label: `${C.name} (${C.type})`
            }))
          }
        ),
        /* @__PURE__ */ u(N.Text, { strong: !0, children: "数据表" }),
        /* @__PURE__ */ u(
          ge,
          {
            "aria-label": "数据表",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: o || void 0,
            placeholder: "选择数据表",
            onChange: (C) => void L(n, C, 0),
            options: i.map((C) => ({ value: C, label: C }))
          }
        ),
        /* @__PURE__ */ u(E, { loading: x, onClick: () => void L(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ I(G, { wrap: !0, children: [
        /* @__PURE__ */ u(
          E,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void L(n, o, Math.max(0, v - 200)),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ I(N.Text, { type: "secondary", children: [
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
            onClick: () => void L(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        Be,
        {
          rowKey: (C, P) => String(P),
          size: "small",
          loading: x,
          dataSource: f,
          pagination: !1,
          scroll: { x: "max-content" },
          locale: { emptyText: /* @__PURE__ */ u(
            _r,
            {
              image: _r.PRESENTED_IMAGE_SIMPLE,
              description: o ? "该表还没有数据" : "请选择数据表"
            }
          ) },
          columns: d.map((C) => ({
            title: C.title,
            dataIndex: C.key,
            key: C.key,
            render: (P) => P == null ? "—" : String(P)
          }))
        }
      )
    ] })
  ] });
}
const lC = `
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
function uC(e) {
  Kv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = lC, document.head.appendChild(r));
  const t = ({ ctx: i }) => _l($I, { ctx: i });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (i, s) => {
    const o = ({ block: l, ctx: d }) => _l(s, { block: l, ctx: d });
    return o.displayName = i, e.blocks.register(i, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", DI),
    n("industrial-resource-console", LI),
    n("industrial-credential-console", zI),
    n("industrial-execution-center", GI),
    n("industrial-file-details", VI),
    n("industrial-machine-console", WI),
    n("industrial-collection-wizard", QI),
    n("industrial-file-profiles", nC),
    n("industrial-binding-console", iC),
    n("industrial-target-browser", oC)
  ];
  return () => {
    for (const i of a) i == null || i();
    r == null || r.remove();
  };
}
export {
  $m as g,
  uC as r
};
