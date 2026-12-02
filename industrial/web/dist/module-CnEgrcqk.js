let tt = null;
function Sv(e) {
  tt = e;
}
function tr() {
  if (!tt && typeof globalThis < "u" && (tt = globalThis.__CORDIS_CONSOLE ?? null), !tt)
    throw new Error("[industrial-designer] console facade is not available");
  return tt;
}
const d = (...e) => tr().jsxRuntime.jsx(...e), C = (...e) => tr().jsxRuntime.jsxs(...e), Ar = (e) => tr().jsxRuntime.jsx(tr().jsxRuntime.Fragment, e), cl = (...e) => tr().React.createElement(...e), j = (...e) => tr().React.useCallback(...e), Ne = (...e) => tr().React.useEffect(...e), Rr = (...e) => tr().React.useMemo(...e), Ve = (...e) => tr().React.useRef(...e), I = (...e) => tr().React.useState(...e), Te = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], tr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return cl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Me = Te("Alert"), A = Te("Button"), cu = Te("Checkbox"), du = Te("Collapse"), fu = Te("Divider"), Ev = Te("Drawer"), Tv = Te("Dropdown"), Np = Te("Empty"), dl = Object.assign(Te("Form"), {
  Item: Te("Form.Item"),
  useForm: (...e) => tr().antd.Form.useForm(...e)
}), U = Object.assign(Te("Input"), {
  Number: Te("InputNumber"),
  TextArea: Te("Input.TextArea"),
  Password: Te("Input.Password")
}), Vr = Te("InputNumber"), xv = Object.assign(Te("Layout"), {
  Header: Te("Layout.Header"),
  Content: Te("Layout.Content")
}), qr = Te("Modal"), be = Te("Select"), G = Te("Space"), Dp = Te("Spin"), dt = Te("Switch"), Ue = Te("Table"), lr = Te("Tag"), nt = Te("Upload"), M = Object.assign(Te("Typography"), {
  Title: Te("Typography.Title"),
  Text: Te("Typography.Text"),
  Paragraph: Te("Typography.Paragraph")
}), kv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = tr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), $p = 148, Fp = 46, hu = {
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
}, pu = (e) => hu[e] ?? hu[e.split(".")[0]] ?? "#4d6bfe";
function Mp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Rv(e, r = /* @__PURE__ */ new Map(), t, n) {
  const a = new Set(
    Array.isArray(t) ? t : t ? [t] : []
  ), s = new Set(((n == null ? void 0 : n.nodes) ?? []).filter((i) => !!i.error || /fail|error|interrupted/i.test(i.status ?? "")).map((i) => i.nodeId));
  return {
    nodes: e.nodes.map((i) => {
      const o = r.get(i.type), l = (o == null ? void 0 : o.category) ?? "General", c = a.has(i.id);
      return {
        id: i.id,
        states: c ? ["__industrial_selected__"] : [],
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
          fill: pu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : pu(l),
          lineWidth: s.has(i.id) || c ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((u, f, p) => ({
              key: `in:${u.name}`,
              placement: [0, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: u.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((u, f, p) => ({
              key: `out:${u.name}`,
              placement: [1, (f + 1) / (p.length + 1)],
              r: 5,
              stroke: u.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((i) => ({
      id: Mp(i),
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
const at = 20;
function Lp(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / at) * at,
      y: Math.round(o / at) * at
    });
  }
  return a;
}
function Pv(e, r) {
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
        size: [$p, Fp],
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
      { type: "grid-line", size: at, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: jp()
  };
}
const Av = "__industrial_drag_target__", Ov = "__industrial_connect_source__", sn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, gu = (e, r) => {
  var u, f;
  if (r.targetType !== "node" || !((u = r.target) != null && u.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(l - $p / 2) <= 14 && c <= Fp / 2 + 10;
};
function jp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((c) => ({
      id: String(c.id),
      data: c.data ?? {},
      style: c.style ?? {}
    })), o = Lp(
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
      enable: (n) => n.targetType === "canvas" || sn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Av,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !gu(e, n) && !sn(e, n),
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
      state: Ov,
      enable: (n) => sn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : gu(e, n) ? (r.armed = !0, !0) : !1,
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
const Nv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Dv(e) {
  const {
    definition: r,
    catalog: t,
    selectedId: n,
    selectedIds: a,
    execution: s,
    onSelect: i,
    onDropNode: o,
    onCreateEdge: l,
    onPositions: c,
    onSelectIds: u,
    onGraphReady: f,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: m,
    onDeleteEdgeById: g
  } = e, y = Ve(null), k = Ve(null), E = Ve(!1), L = Ve(!1), z = Ve({ armed: !1 }), q = Ve(null), [b, S] = I(null), O = Ve({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: c });
  O.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: c, onSelectIds: u, onSelectEdge: p };
  const H = a.length ? a : n ? [n] : [], K = Rr(
    () => Rv(r, t, H, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), B = Ve(K);
  B.current = K;
  const ae = Ve(/* @__PURE__ */ new Set());
  ae.current = new Set(r.nodes.map((N) => N.id)), Ne(() => {
    const N = (Z) => {
      Z.code === "Space" && !Z.repeat && (L.current = !0);
    }, Q = (Z) => {
      Z.code === "Space" && (L.current = !1);
    }, $ = () => {
      L.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", Q), window.addEventListener("blur", $), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", Q), window.removeEventListener("blur", $);
    };
  }, []), Ne(() => {
    const N = y.current;
    if (!N || E.current) return;
    let Q = !1;
    return import("./esm-C-gdIS7V.js").then(({ Graph: $ }) => {
      if (Q || !y.current || E.current) return;
      const Z = Pv(B.current, N), ce = new $({
        ...Z,
        behaviors: jp({
          graph: {
            getNodeData: () => {
              var P;
              return ((P = k.current) == null ? void 0 : P.getNodeData()) ?? [];
            },
            getCanvasByClient: (P) => {
              var W;
              const T = ((W = k.current) == null ? void 0 : W.getCanvasByClient(P)) ?? P;
              return [T[0], T[1]];
            }
          },
          isPanModifier: () => L.current,
          gestureOrigin: () => q.current,
          connectionState: z.current,
          allowedIds: () => ae.current,
          onPositions: (P) => O.current.onPositions(P),
          onSelectIds: (P) => u == null ? void 0 : u(P),
          onCreateEdge: (P, T) => O.current.onCreateEdge(P, T)
        })
      });
      ce.on("node:click", (P) => {
        const T = Nv(P);
        T && O.current.onSelect(T);
      }), ce.on("edge:click", (P) => {
        var W, qe, ee;
        const T = P;
        (ee = (qe = O.current).onSelectEdge) == null || ee.call(qe, ((W = T.target) == null ? void 0 : W.id) ?? null);
      }), ce.on("node:contextmenu", (P) => {
        var W, qe, ee;
        const T = P;
        (W = T.target) != null && W.id && S({
          x: ((qe = T.client) == null ? void 0 : qe.x) ?? 0,
          y: ((ee = T.client) == null ? void 0 : ee.y) ?? 0,
          type: "node",
          id: T.target.id
        });
      }), ce.on("edge:contextmenu", (P) => {
        var W, qe, ee;
        const T = P;
        (W = T.target) != null && W.id && S({
          x: ((qe = T.client) == null ? void 0 : qe.x) ?? 0,
          y: ((ee = T.client) == null ? void 0 : ee.y) ?? 0,
          type: "edge",
          id: T.target.id
        });
      }), ce.on("canvas:click", () => O.current.onSelect(null)), ce.on("pointerdown", (P) => {
        const T = P;
        q.current = T.client ? { x: T.client.x, y: T.client.y } : null;
      }), ce.on("pointerup", () => {
        queueMicrotask(() => {
          z.current.armed = !1, q.current = null;
        });
      }), k.current = ce, N.__industrialGraph = ce, f == null || f(ce), E.current = !0, ce.render();
    }), () => {
      Q = !0;
    };
  }, []), Ne(() => {
    const N = k.current;
    !N || !E.current || (N.setData(K), N.draw());
  }, [K]), Ne(() => () => {
    var N;
    (N = k.current) == null || N.destroy(), k.current = null, E.current = !1;
  }, []);
  const re = () => {
    const N = k.current;
    if (!N) return;
    const Q = N.getNodeData().map((Z) => ({
      id: String(Z.id),
      data: Z.data ?? {},
      style: Z.style ?? {}
    })), $ = Lp({ nodes: Q }, ae.current);
    O.current.onPositions($);
  };
  return /* @__PURE__ */ d("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ C("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ d(
      "div",
      {
        ref: y,
        className: "industrial-graph-host",
        onDragOver: (N) => N.preventDefault(),
        onDrop: (N) => {
          N.preventDefault();
          const Q = N.dataTransfer.getData("application/x-industrial-node") || N.dataTransfer.getData("text/plain");
          if (!Q) return;
          const $ = k.current, Z = y.current;
          if (!$ || !Z) return;
          const ce = Z.getBoundingClientRect(), P = $.getCanvasByViewport([
            N.clientX - ce.left,
            N.clientY - ce.top
          ]);
          O.current.onDropNode(Q, P[0], P[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ d("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ C(Ar, { children: [
      /* @__PURE__ */ d(
        A,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            m == null || m(b.id), S(null);
          },
          children: "复制节点"
        }
      ),
      /* @__PURE__ */ d(
        A,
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
    ] }) : /* @__PURE__ */ C(Ar, { children: [
      /* @__PURE__ */ d(
        A,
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
        A,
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
    /* @__PURE__ */ C("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ d(A, { size: "small", "data-testid": "designer-snap", onClick: re, children: "对齐到网格" })
    ] })
  ] }) });
}
function $v({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ C("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ d(M.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ d(Dp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ d(M.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ d(Np, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ C("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ d(M.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ C(
        "div",
        {
          className: "industrial-palette-node",
          draggable: !0,
          role: "button",
          tabIndex: 0,
          onDragStart: (c) => s(c, l),
          onClick: () => n == null ? void 0 : n(l.nodeTypeId),
          onKeyDown: (c) => {
            (c.key === "Enter" || c.key === " ") && (n == null || n(l.nodeTypeId));
          },
          title: l.description || l.nodeTypeId,
          children: [
            /* @__PURE__ */ d("div", { className: "industrial-palette-node-title", children: l.name }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ d(lr, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ C("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((c) => /* @__PURE__ */ C(lr, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              l.outputs.map((c) => /* @__PURE__ */ C(lr, { bordered: !1, color: "green", children: [
                "out ",
                c.name,
                ": ",
                c.type
              ] }, `out-${c.name}`))
            ] })
          ]
        },
        l.nodeTypeId
      ))
    ] }, i))
  ] });
}
const kt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Fv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function on(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Fv(e), x: t, y: n };
}
function pr(e, r) {
  return e.get(r);
}
function Rt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function yl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Ct(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (yl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const er = (e, r, t) => ({ path: e, code: r, message: t });
function zp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Mv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((u) => u.id === r.source), s = e.nodes.find((u) => u.id === r.target);
  if (!a || !s)
    return { definition: e, issue: er(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((u) => zp(u, r)))
    return { definition: e };
  const i = pr(t, a.type), o = pr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: er(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Rt(i, r.sourcePort, "outputs"), c = Rt(o, r.targetPort, "inputs");
  return !l || !c ? { definition: e, issue: er(n, "PORT_MISSING", "declared port does not exist") } : yl(l.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: er(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${c.type} is not a legal connection`
    )
  };
}
function ln(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function un(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function Lv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function jv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function cn(e, r) {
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
function zv(e) {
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
function vu(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(er("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(er("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(er(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const l = pr(r, o.type);
    if (!l) {
      n.push(er(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    s.set(o.id, l);
    const c = l.configurationSchema.required ?? [];
    for (const u of c) {
      const f = o.config[u];
      (f == null || f === "") && n.push(er(
        `nodes.${o.id}.config.${u}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${u}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(er(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const c = a.get(o.source), u = a.get(o.target);
    if (!c || !u) {
      n.push(er(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Rt(f, o.sourcePort, "outputs"), m = Rt(p, o.targetPort, "inputs");
    if (!v || !m) {
      n.push(er(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    yl(v.type, m.type) || n.push(er(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${m.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const c of l.inputs.filter((u) => u.required))
        e.edges.some((u) => u.target === o.id && u.targetPort === c.name && a.has(u.source)) || n.push(er(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = zv(e);
  return i && n.push(er(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const fl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Bv(e) {
  const r = fl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Bp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && fl(e.items).type === "string" ? "string-list" : e.type === "object" && fl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function hl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function mu(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function qt(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Uv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Bp(a) === "key-value")
      for (const s of hl(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function pl({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = I(() => hl(e)), [c, u] = I(i);
  Ne(() => {
    i !== c && (l(hl(e)), u(i));
  }, [i, c, e]);
  const f = (v) => {
    l(v), r == null || r(mu(v).record);
  }, { duplicateKeys: p } = mu(o);
  return /* @__PURE__ */ C("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ C("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ d("span", { children: n }),
      /* @__PURE__ */ d("span", { children: a }),
      /* @__PURE__ */ d("span", {})
    ] }),
    o.map((v, m) => /* @__PURE__ */ C("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ d(
        U,
        {
          "aria-label": `${n} ${m + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((y, k) => k === m ? { ...y, key: g.target.value } : y))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ d(
        be,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((y, k) => k === m ? { ...y, value: g ?? "" } : y))
        }
      ) : /* @__PURE__ */ d(
        U,
        {
          "aria-label": `${a} ${m + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((y, k) => k === m ? { ...y, value: g.target.value } : y))
        }
      ),
      /* @__PURE__ */ d(
        A,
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
    /* @__PURE__ */ d(
      A,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ C(M.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Gv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(qt(e)), [s, i] = I(() => qt(e)), [o, l] = I(a);
  Ne(() => {
    a !== o && (i(qt(e)), l(a));
  }, [a, o, e]);
  const c = (u) => {
    i(u), r == null || r(qt(u));
  };
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ d("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((u) => /* @__PURE__ */ d("option", { value: u }, u)) }),
    s.map((u, f) => /* @__PURE__ */ C("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ d(
        U,
        {
          "aria-label": `字段 ${f + 1}`,
          value: u,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(s.map((v, m) => m === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ d(
        A,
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
    /* @__PURE__ */ d(A, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ d(M.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Kv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = I(t), [s, i] = I(null);
  Ne(() => {
    a(t), i(null);
  }, [t]);
  const o = (l) => {
    a(l);
    try {
      const c = JSON.parse(l);
      i(null), r == null || r(c);
    } catch (c) {
      i(c.message);
    }
  };
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ d(U.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ d(M.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Vv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ C("div", { children: [
    /* @__PURE__ */ d(
      be,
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
      M.Text,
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
    /* @__PURE__ */ d(A, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Hv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, c = "value";
  switch (Bp(r)) {
    case "resource":
      l = /* @__PURE__ */ d(
        Vv,
        {
          resources: n,
          resourceType: a,
          label: String(r.title ?? e),
          onCreate: o
        }
      );
      break;
    case "enum":
      l = /* @__PURE__ */ d(
        be,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((u) => ({ label: String(u), value: u }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ d(Vr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ d(dt, {}), c = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ d(
        pl,
        {
          testId: `field-${e}`,
          valueOptions: Bv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ d(Gv, { testId: `field-${e}`, suggestions: Uv(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ d(Kv, {});
      break;
    default:
      l = /* @__PURE__ */ d(U, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ d(
    dl.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const u = r.examples, f = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(u) && u.length > 0 ? `示例：${u.map((p) => String(p)).join("、")}` : null
        ].filter((p) => typeof p == "string" && p.length > 0);
        return f.length > 0 ? /* @__PURE__ */ d("span", { "data-testid": `field-hint-${e}`, children: f.join(" · ") }) : void 0;
      })(),
      valuePropName: c,
      rules: t && c === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: l
    },
    e
  );
}
function Wv(e) {
  const {
    node: r,
    descriptor: t,
    nodes: n,
    edges: a,
    catalog: s,
    resources: i,
    issues: o,
    onApplyConfig: l,
    onDeleteNode: c,
    onDeleteEdge: u,
    onCreateEdge: f,
    onUpdateEdge: p,
    onSelectNode: v,
    onCreateResource: m,
    selectedEdgeId: g,
    sampleLines: y
  } = e, [k] = dl.useForm(), [E, L] = I("{}"), [z, q] = I(null), [b, S] = I(), [O, H] = I(), [K, B] = I(!1), [ae, re] = I(!1);
  Ne(() => {
    k.setFieldsValue((r == null ? void 0 : r.config) ?? {}), L(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), q(null);
  }, [k, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const me = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Q = () => {
    if (N.length > 0) {
      k.validateFields().then((P) => l(Lv((r == null ? void 0 : r.config) ?? {}, P)));
      return;
    }
    try {
      const P = JSON.parse(E);
      if (P === null || typeof P != "object" || Array.isArray(P))
        throw new Error("配置必须是 JSON 对象");
      q(null), l(P);
    } catch (P) {
      q(P.message);
    }
  }, Z = (r && !K ? a.map((P, T) => ({ edge: P, index: T })).filter(({ edge: P }) => P.source === r.id || P.target === r.id) : a.map((P, T) => ({ edge: P, index: T }))).map(({ edge: P, index: T }) => ({
    ...P,
    index: T,
    key: `${T}:${P.source}->${P.target}`
  })), ce = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (P, T) => /* @__PURE__ */ d(
        be,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${T.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: T.source,
          onChange: (W) => p(T.index, { ...T, source: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (P, T) => /* @__PURE__ */ d(
        be,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${T.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: T.target,
          onChange: (W) => p(T.index, { ...T, target: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (P, T) => {
        const W = s.get(T.source), qe = s.get(T.target);
        return /* @__PURE__ */ C("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ d(
            be,
            {
              size: "small",
              value: T.sourcePort,
              style: { width: 110 },
              onChange: (ee) => p(T.index, { ...T, sourcePort: ee }),
              options: ((W == null ? void 0 : W.outputs) ?? []).map((ee) => ({ label: `${ee.name} (${ee.type})`, value: ee.name }))
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              size: "small",
              value: T.targetPort,
              style: { width: 110 },
              onChange: (ee) => p(T.index, { ...T, targetPort: ee }),
              options: ((qe == null ? void 0 : qe.inputs) ?? []).map((ee) => ({ label: `${ee.name} (${ee.type})`, value: ee.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (P, T) => /* @__PURE__ */ d(A, { danger: !0, size: "small", type: "text", onClick: () => u(T.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ C("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ d(Np, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ C(Ar, { children: [
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ d(M.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ C(G, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ d(lr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ C(lr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((P) => /* @__PURE__ */ C(lr, { color: P.required ? "red" : "default", children: [
          "输入 ",
          P.name,
          " · ",
          P.type
        ] }, `in-${P.name}`)),
        t == null ? void 0 : t.outputs.map((P) => /* @__PURE__ */ C(lr, { color: "green", children: [
          "输出 ",
          P.name,
          " · ",
          P.type
        ] }, `out-${P.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && y && y.length > 0 && /* @__PURE__ */ C(Ar, { children: [
        /* @__PURE__ */ d(M.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ d("pre", { className: "industrial-sample-preview", children: y.join(`
`) })
      ] }),
      /* @__PURE__ */ d(dl, { form: k, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([P, T]) => /* @__PURE__ */ d(
        Hv,
        {
          name: P,
          schema: T,
          required: me.has(P),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: m
        },
        P
      )) }),
      N.length === 0 && /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ d(A, { type: "link", size: "small", onClick: () => re((P) => !P), children: ae ? "收起高级配置" : "高级配置" }),
      ae && /* @__PURE__ */ C(Ar, { children: [
        /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ d(
          U.TextArea,
          {
            rows: 8,
            value: E,
            style: { marginTop: 6 },
            onChange: (P) => L(P.target.value)
          }
        ),
        z && /* @__PURE__ */ d(M.Text, { type: "danger", style: { fontSize: 12 }, children: z }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ C(M.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ d(A, { type: "primary", block: !0, onClick: Q, children: "应用配置" }),
      /* @__PURE__ */ d(A, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    g && (() => {
      const P = a.findIndex((W) => `e:${W.source}:${W.sourcePort}>${W.target}:${W.targetPort}` === g);
      if (P < 0) return null;
      const T = a[P];
      return /* @__PURE__ */ d(
        Me,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${T.source}.${T.sourcePort} → ${T.target}.${T.targetPort}`,
          description: /* @__PURE__ */ d(A, { size: "small", danger: !0, onClick: () => u(P), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ C(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      Z.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ d(A, { type: "link", size: "small", onClick: () => B((P) => !P), children: K ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ C(G, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ d(
        be,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (P) => S(P || void 0),
          options: n.map((P) => ({ value: P.id, label: P.id }))
        }
      ),
      /* @__PURE__ */ d(
        be,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: O || void 0,
          onChange: (P) => H(P || void 0),
          options: n.map((P) => ({ value: P.id, label: P.id }))
        }
      ),
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          disabled: !b || !O || b === O,
          onClick: () => {
            b && O && f(b, O);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ d(Ue, { size: "small", columns: ce, dataSource: Z, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ C(Ar, { children: [
      /* @__PURE__ */ C(fu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((P, T) => /* @__PURE__ */ C("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ d(lr, { color: "red", children: P.code }),
        /* @__PURE__ */ C(
          M.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const W = /^nodes\.([^.]+)/.exec(P.path);
              W && v(W[1]);
            },
            children: [
              P.path,
              ": ",
              P.message
            ]
          }
        )
      ] }, `${P.path}-${T}`))
    ] })
  ] });
}
const Qv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Yv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const _e = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, je = (e) => Array.isArray(e) ? e : [], F = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Oe = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function We(e) {
  const r = _e(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Yv(`${r.code}: ${r.message}`);
  return e;
}
function Jv(e) {
  const r = F(e).trim().toLowerCase();
  return Qv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Xv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = _e(e), t = F(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Jv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function yu(e) {
  const r = je(e).map(Xv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Zv = (e) => {
  const r = _e(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function em(e) {
  const r = _e(e), t = F(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: F(_(r, "name", "title"), t),
    description: F(_(r, "description", "desc")),
    category: F(_(r, "category", "group"), "General"),
    icon: F(_(r, "icon"), "AppstoreOutlined"),
    version: F(_(r, "version"), "1.0.0"),
    inputs: yu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: yu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Zv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: F(_(r, "activityType", "activity_type")),
    dependencies: je(_(r, "dependencies")).map((n) => F(n)).filter(Boolean)
  } : null;
}
function Up(e) {
  const r = We(e), t = Array.isArray(r) ? r : je(_(_e(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(em).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Gp(e) {
  const r = We(e), t = Array.isArray(r) ? r : je(_(_e(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = _e(a), i = F(_(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: F(_(s, "name"), i),
      type: F(_(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Kp(e) {
  const r = _e(e), t = F(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: F(_(r, "name", "title"), t),
    version: Oe(_(r, "version"), 1)
  } : null;
}
function Vp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : je(_(_e(r), "workflows", "items"))).map(Kp).filter((n) => n !== null);
}
function Pt(e) {
  const r = _e(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function rm(e) {
  const r = _e(e), t = F(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = _e(_(r, "position", "layout"));
  return {
    id: t,
    type: F(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Pt(_(r, "config", "configuration")),
    x: Oe(_(r, "x") ?? _(n, "x"), 0),
    y: Oe(_(r, "y") ?? _(n, "y"), 0)
  };
}
function tm(e) {
  const r = _e(e), t = F(_(r, "source", "from", "sourceId")).trim(), n = F(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: F(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: F(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function bu(e) {
  const r = We(e), t = _e(r), n = Kp(t) ?? { workflowId: "", name: "", version: 1 }, a = je(_(t, "nodes")).map(rm).filter((l) => l !== null), s = je(_(t, "edges")).map(tm).filter((l) => l !== null), i = _e(_(t, "trigger")), o = {
    kind: F(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : F(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : F(_(i, "eventName", "event_name")),
    config: Pt(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: je(_(t, "resourceReferences", "resource_references")).map((l) => F(l)).filter(Boolean),
    layout: Pt(_(t, "layout"))
  };
}
const Hr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function nm(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : je(_(_e(r), "resources", "items"))).map((n) => {
    const a = _e(n), s = _(a, "credentialId", "credential_id");
    return {
      id: F(_(a, "id"), "—"),
      name: F(_(a, "name"), "—"),
      type: F(_(a, "type"), "—"),
      provider: F(_(a, "provider"), "—"),
      enabled: Hr(_(a, "enabled")),
      credentialId: s == null ? null : F(s),
      credentialName: _(a, "credentialName") == null ? null : F(_(a, "credentialName")),
      config: Pt(_(a, "config", "configuration"))
    };
  });
}
function Hp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : je(_(_e(r), "credentials", "items"))).map((n) => {
    const a = _e(n);
    return {
      id: F(_(a, "id"), "—"),
      name: F(_(a, "name"), "—"),
      kind: F(_(a, "kind"), "—"),
      version: Oe(_(a, "version"))
    };
  });
}
function am(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : je(_(_e(r), "tests", "items"))).map((n) => {
    const a = _e(n);
    return {
      resourceId: F(_(a, "resourceId", "resource_id"), "—"),
      ok: Hr(_(a, "ok")),
      detail: F(_(a, "detail"), "")
    };
  });
}
const Wp = (e) => {
  if (e == null) return null;
  const r = _e(e);
  return Object.keys(r).length === 0 ? null : {
    code: F(_(r, "code"), "OTHER"),
    message: F(_(r, "message"), ""),
    action: F(_(r, "action"), "")
  };
};
function im(e) {
  const r = We(e);
  return je(_(_e(r), "triggers", "items")).map((n) => {
    const a = _e(n), s = (i) => _(a, i) == null ? null : F(_(a, i));
    return {
      workflowId: F(_(a, "workflowId", "workflow_id"), "—"),
      version: Oe(_(a, "version")),
      kind: F(_(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Oe(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Oe(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function sm(e) {
  if (e == null) return null;
  const r = We(e), t = _e(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(_(t, "files")).map((s) => {
    const i = _e(s);
    return {
      path: F(_(i, "path"), "—"),
      sourceDate: F(_(i, "sourceDate"), ""),
      inLedger: Hr(_(i, "inLedger")),
      expectedTargets: Oe(_(i, "expectedTargets")),
      succeededTargets: Oe(_(i, "succeededTargets")),
      incompleteTargets: Oe(_(i, "incompleteTargets")),
      missingTargets: F(_(i, "missingTargets"), ""),
      wouldSkip: Hr(_(i, "wouldSkip")),
      wouldCollect: Hr(_(i, "wouldCollect")),
      duplicateRisk: Hr(_(i, "duplicateRisk"))
    };
  }), a = _e(_(t, "summary"));
  return {
    resourceId: F(_(t, "resourceId"), "—"),
    from: F(_(t, "from"), ""),
    to: F(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Oe(_(a, "discovered")),
      alreadyComplete: Oe(_(a, "alreadyComplete")),
      needsCollection: Oe(_(a, "needsCollection")),
      duplicateRisk: Oe(_(a, "duplicateRisk"))
    }
  };
}
function om(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : je(_(_e(r), "files", "items"))).map((n) => {
    const a = _e(n);
    return {
      id: F(_(a, "id"), "—"),
      collectionId: F(_(a, "collectionId", "runId"), ""),
      runId: F(_(a, "runId", "collectionId"), ""),
      path: F(_(a, "path"), "—"),
      identityKey: F(_(a, "identityKey"), ""),
      sourceResourceId: F(_(a, "sourceResourceId"), ""),
      length: Oe(_(a, "length")),
      sourceDate: F(_(a, "sourceDate"), ""),
      collectedAt: F(_(a, "collectedAt"), ""),
      status: F(_(a, "status"), "—"),
      deliveries: je(_(a, "deliveries")).map((s) => {
        const i = _e(s);
        return {
          id: F(_(i, "id"), "—"),
          collectionFileId: F(_(i, "collectionFileId"), ""),
          runId: F(_(i, "runId"), ""),
          collectionId: F(_(i, "collectionId", "runId"), ""),
          targetId: F(_(i, "targetId"), "—"),
          targetKind: F(_(i, "targetKind"), "record"),
          status: F(_(i, "status"), "—"),
          attempts: Oe(_(i, "attempts")),
          records: Oe(_(i, "records")),
          error: _(i, "error") == null ? null : F(_(i, "error")),
          accepted: Oe(_(i, "accepted")),
          rejected: Oe(_(i, "rejected")),
          warnings: Oe(_(i, "warnings")),
          diagnosis: Wp(_(i, "diagnosis"))
        };
      })
    };
  });
}
function lm(e) {
  const r = We(e), t = _e(r), n = je(_(t, "runs")).map((s) => {
    const i = _e(s);
    return {
      id: F(_(i, "id"), "—"),
      runId: F(_(i, "runId", "id"), "—"),
      collectionId: F(_(i, "collectionId", "id"), "—"),
      workflowId: F(_(i, "workflowId", "workflow_id"), "—"),
      status: F(_(i, "status"), "—"),
      startedAt: F(_(i, "startedAt", "started_at"), ""),
      finishedAt: _(i, "finishedAt", "finished_at") == null ? null : F(_(i, "finishedAt", "finished_at")),
      error: _(i, "error") == null ? null : F(_(i, "error"))
    };
  }), a = je(_(t, "deliveries")).map((s) => {
    const i = _e(s);
    return {
      id: F(_(i, "id"), "—"),
      collectionFileId: F(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: F(_(i, "runId"), ""),
      collectionId: F(_(i, "collectionId", "runId"), ""),
      targetId: F(_(i, "targetId", "target_id"), "—"),
      targetKind: F(_(i, "targetKind", "target_kind"), "record"),
      status: F(_(i, "status"), "—"),
      attempts: Oe(_(i, "attempts")),
      records: Oe(_(i, "records")),
      error: _(i, "error") == null ? null : F(_(i, "error")),
      diagnosis: Wp(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function um(e) {
  if (e == null) return null;
  const r = We(e), t = _e(r);
  if (Object.keys(t).length === 0) return null;
  const n = je(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = _e(a);
    return {
      nodeId: F(_(s, "nodeId", "node_id"), "—"),
      status: F(_(s, "status"), "—"),
      records: Oe(_(s, "records")),
      files: Oe(_(s, "files")),
      error: _(s, "error") == null ? null : F(_(s, "error"), void 0),
      samples: je(_(s, "samples")).slice(0, 3).map((i) => F(i))
    };
  });
  return {
    status: F(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : F(_(t, "error"), void 0),
    executed: je(_(t, "executed")).map((a) => F(a)),
    instanceId: _(t, "instanceId") == null ? null : F(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : F(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const cm = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], dm = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function fm({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = I(t), [c, u] = I([]), [f, p] = I(null);
  Ne(() => {
    l(t);
  }, [t]), Ne(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => u(im(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = c.find((g) => g.workflowId === i);
  return /* @__PURE__ */ d(
    qr,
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
        if (o.kind === "file" && !_u(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(M.Text, { children: "触发方式" }),
          /* @__PURE__ */ d(G, { wrap: !0, children: cm.map((g) => /* @__PURE__ */ d(
            A,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ d(G, { wrap: !0, children: /* @__PURE__ */ d(
          be,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: _u(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(M.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ C(G, { wrap: !0, children: [
            /* @__PURE__ */ d(M.Text, { children: "常用" }),
            dm.map((g) => /* @__PURE__ */ d(
              A,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: hm(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ d(
          Ue,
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
        f && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function _u(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function hm(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function pm({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = I(null), [l, c] = I(null), [u, f] = I(!1), p = j(async () => {
    f(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(sm(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ d(
    qr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ d(A, { loading: u, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ d(A, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ C(G, { children: [
          /* @__PURE__ */ C(A, { type: "primary", loading: u, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ C(Ar, { children: [
          /* @__PURE__ */ C(M.Text, { children: [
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
            Ue,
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
var St = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function gm(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function bl(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var dn, wu;
function vm() {
  if (wu) return dn;
  wu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return dn = e, dn;
}
var fn, Iu;
function Wr() {
  if (Iu) return fn;
  Iu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return fn = e, fn;
}
var hn, Cu;
function $t() {
  if (Cu) return hn;
  Cu = 1;
  var e = Wr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return hn = r, hn;
}
var pn, qu;
function mm() {
  if (qu) return pn;
  qu = 1;
  var e = $t(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return pn = n, pn;
}
var gn, Su;
function ym() {
  if (Su) return gn;
  Su = 1;
  var e = $t();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return gn = r, gn;
}
var vn, Eu;
function bm() {
  if (Eu) return vn;
  Eu = 1;
  var e = $t();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return vn = r, vn;
}
var mn, Tu;
function _m() {
  if (Tu) return mn;
  Tu = 1;
  var e = $t();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return mn = r, mn;
}
var yn, xu;
function Ft() {
  if (xu) return yn;
  xu = 1;
  var e = vm(), r = mm(), t = ym(), n = bm(), a = _m();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, yn = s, yn;
}
var bn, ku;
function wm() {
  if (ku) return bn;
  ku = 1;
  var e = Ft();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return bn = r, bn;
}
var _n, Ru;
function Im() {
  if (Ru) return _n;
  Ru = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return _n = e, _n;
}
var wn, Pu;
function Cm() {
  if (Pu) return wn;
  Pu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return wn = e, wn;
}
var In, Au;
function qm() {
  if (Au) return In;
  Au = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return In = e, In;
}
var Cn, Ou;
function Qp() {
  if (Ou) return Cn;
  Ou = 1;
  var e = typeof St == "object" && St && St.Object === Object && St;
  return Cn = e, Cn;
}
var qn, Nu;
function gr() {
  if (Nu) return qn;
  Nu = 1;
  var e = Qp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return qn = t, qn;
}
var Sn, Du;
function Qr() {
  if (Du) return Sn;
  Du = 1;
  var e = gr(), r = e.Symbol;
  return Sn = r, Sn;
}
var En, $u;
function Sm() {
  if ($u) return En;
  $u = 1;
  var e = Qr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
  function s(i) {
    var o = t.call(i, a), l = i[a];
    try {
      i[a] = void 0;
      var c = !0;
    } catch {
    }
    var u = n.call(i);
    return c && (o ? i[a] = l : delete i[a]), u;
  }
  return En = s, En;
}
var Tn, Fu;
function Em() {
  if (Fu) return Tn;
  Fu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Tn = t, Tn;
}
var xn, Mu;
function jr() {
  if (Mu) return xn;
  Mu = 1;
  var e = Qr(), r = Sm(), t = Em(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return xn = i, xn;
}
var kn, Lu;
function dr() {
  if (Lu) return kn;
  Lu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return kn = e, kn;
}
var Rn, ju;
function pt() {
  if (ju) return Rn;
  ju = 1;
  var e = jr(), r = dr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Rn = i, Rn;
}
var Pn, zu;
function Tm() {
  if (zu) return Pn;
  zu = 1;
  var e = gr(), r = e["__core-js_shared__"];
  return Pn = r, Pn;
}
var An, Bu;
function xm() {
  if (Bu) return An;
  Bu = 1;
  var e = Tm(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return An = t, An;
}
var On, Uu;
function Yp() {
  if (Uu) return On;
  Uu = 1;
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
  return On = t, On;
}
var Nn, Gu;
function km() {
  if (Gu) return Nn;
  Gu = 1;
  var e = pt(), r = xm(), t = dr(), n = Yp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, c = o.hasOwnProperty, u = RegExp(
    "^" + l.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? u : s;
    return v.test(n(p));
  }
  return Nn = f, Nn;
}
var Dn, Ku;
function Rm() {
  if (Ku) return Dn;
  Ku = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Dn = e, Dn;
}
var $n, Vu;
function zr() {
  if (Vu) return $n;
  Vu = 1;
  var e = km(), r = Rm();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return $n = t, $n;
}
var Fn, Hu;
function _l() {
  if (Hu) return Fn;
  Hu = 1;
  var e = zr(), r = gr(), t = e(r, "Map");
  return Fn = t, Fn;
}
var Mn, Wu;
function Mt() {
  if (Wu) return Mn;
  Wu = 1;
  var e = zr(), r = e(Object, "create");
  return Mn = r, Mn;
}
var Ln, Qu;
function Pm() {
  if (Qu) return Ln;
  Qu = 1;
  var e = Mt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Ln = r, Ln;
}
var jn, Yu;
function Am() {
  if (Yu) return jn;
  Yu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return jn = e, jn;
}
var zn, Ju;
function Om() {
  if (Ju) return zn;
  Ju = 1;
  var e = Mt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return zn = a, zn;
}
var Bn, Xu;
function Nm() {
  if (Xu) return Bn;
  Xu = 1;
  var e = Mt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Bn = n, Bn;
}
var Un, Zu;
function Dm() {
  if (Zu) return Un;
  Zu = 1;
  var e = Mt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Un = t, Un;
}
var Gn, ec;
function $m() {
  if (ec) return Gn;
  ec = 1;
  var e = Pm(), r = Am(), t = Om(), n = Nm(), a = Dm();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Gn = s, Gn;
}
var Kn, rc;
function Fm() {
  if (rc) return Kn;
  rc = 1;
  var e = $m(), r = Ft(), t = _l();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Kn = n, Kn;
}
var Vn, tc;
function Mm() {
  if (tc) return Vn;
  tc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Vn = e, Vn;
}
var Hn, nc;
function Lt() {
  if (nc) return Hn;
  nc = 1;
  var e = Mm();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Hn = r, Hn;
}
var Wn, ac;
function Lm() {
  if (ac) return Wn;
  ac = 1;
  var e = Lt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Wn = r, Wn;
}
var Qn, ic;
function jm() {
  if (ic) return Qn;
  ic = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Qn = r, Qn;
}
var Yn, sc;
function zm() {
  if (sc) return Yn;
  sc = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Yn = r, Yn;
}
var Jn, oc;
function Bm() {
  if (oc) return Jn;
  oc = 1;
  var e = Lt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Jn = r, Jn;
}
var Xn, lc;
function wl() {
  if (lc) return Xn;
  lc = 1;
  var e = Fm(), r = Lm(), t = jm(), n = zm(), a = Bm();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Xn = s, Xn;
}
var Zn, uc;
function Um() {
  if (uc) return Zn;
  uc = 1;
  var e = Ft(), r = _l(), t = wl(), n = 200;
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
  return Zn = a, Zn;
}
var ea, cc;
function jt() {
  if (cc) return ea;
  cc = 1;
  var e = Ft(), r = wm(), t = Im(), n = Cm(), a = qm(), s = Um();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ea = i, ea;
}
var ra, dc;
function Il() {
  if (dc) return ra;
  dc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ra = e, ra;
}
var ta, fc;
function Jp() {
  if (fc) return ta;
  fc = 1;
  var e = zr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ta = r, ta;
}
var na, hc;
function zt() {
  if (hc) return na;
  hc = 1;
  var e = Jp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return na = r, na;
}
var aa, pc;
function Bt() {
  if (pc) return aa;
  pc = 1;
  var e = zt(), r = Wr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return aa = a, aa;
}
var ia, gc;
function gt() {
  if (gc) return ia;
  gc = 1;
  var e = Bt(), r = zt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, c = a.length; ++l < c; ) {
      var u = a[l], f = i ? i(s[u], n[u], u, s, n) : void 0;
      f === void 0 && (f = n[u]), o ? r(s, u, f) : e(s, u, f);
    }
    return s;
  }
  return ia = t, ia;
}
var sa, vc;
function Gm() {
  if (vc) return sa;
  vc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return sa = e, sa;
}
var oa, mc;
function br() {
  if (mc) return oa;
  mc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return oa = e, oa;
}
var la, yc;
function Km() {
  if (yc) return la;
  yc = 1;
  var e = jr(), r = br(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return la = n, la;
}
var ua, bc;
function vt() {
  if (bc) return ua;
  bc = 1;
  var e = Km(), r = br(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ua = s, ua;
}
var ca, _c;
function ze() {
  if (_c) return ca;
  _c = 1;
  var e = Array.isArray;
  return ca = e, ca;
}
var it = { exports: {} }, da, wc;
function Vm() {
  if (wc) return da;
  wc = 1;
  function e() {
    return !1;
  }
  return da = e, da;
}
it.exports;
var Ic;
function Yr() {
  return Ic || (Ic = 1, function(e, r) {
    var t = gr(), n = Vm(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, c = l || n;
    e.exports = c;
  }(it, it.exports)), it.exports;
}
var fa, Cc;
function Ut() {
  if (Cc) return fa;
  Cc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return fa = t, fa;
}
var ha, qc;
function Cl() {
  if (qc) return ha;
  qc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ha = r, ha;
}
var pa, Sc;
function Hm() {
  if (Sc) return pa;
  Sc = 1;
  var e = jr(), r = Cl(), t = br(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", c = "[object Map]", u = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", m = "[object String]", g = "[object WeakMap]", y = "[object ArrayBuffer]", k = "[object DataView]", E = "[object Float32Array]", L = "[object Float64Array]", z = "[object Int8Array]", q = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", O = "[object Uint8ClampedArray]", H = "[object Uint16Array]", K = "[object Uint32Array]", B = {};
  B[E] = B[L] = B[z] = B[q] = B[b] = B[S] = B[O] = B[H] = B[K] = !0, B[n] = B[a] = B[y] = B[s] = B[k] = B[i] = B[o] = B[l] = B[c] = B[u] = B[f] = B[p] = B[v] = B[m] = B[g] = !1;
  function ae(re) {
    return t(re) && r(re.length) && !!B[e(re)];
  }
  return pa = ae, pa;
}
var ga, Ec;
function Gt() {
  if (Ec) return ga;
  Ec = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ga = e, ga;
}
var st = { exports: {} };
st.exports;
var Tc;
function ql() {
  return Tc || (Tc = 1, function(e, r) {
    var t = Qp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(st, st.exports)), st.exports;
}
var va, xc;
function mt() {
  if (xc) return va;
  xc = 1;
  var e = Hm(), r = Gt(), t = ql(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return va = a, va;
}
var ma, kc;
function Xp() {
  if (kc) return ma;
  kc = 1;
  var e = Gm(), r = vt(), t = ze(), n = Yr(), a = Ut(), s = mt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(c, u) {
    var f = t(c), p = !f && r(c), v = !f && !p && n(c), m = !f && !p && !v && s(c), g = f || p || v || m, y = g ? e(c.length, String) : [], k = y.length;
    for (var E in c)
      (u || o.call(c, E)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (E == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (E == "offset" || E == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      m && (E == "buffer" || E == "byteLength" || E == "byteOffset") || // Skip index properties.
      a(E, k))) && y.push(E);
    return y;
  }
  return ma = l, ma;
}
var ya, Rc;
function Kt() {
  if (Rc) return ya;
  Rc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ya = r, ya;
}
var ba, Pc;
function Zp() {
  if (Pc) return ba;
  Pc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ba = e, ba;
}
var _a, Ac;
function Wm() {
  if (Ac) return _a;
  Ac = 1;
  var e = Zp(), r = e(Object.keys, Object);
  return _a = r, _a;
}
var wa, Oc;
function Sl() {
  if (Oc) return wa;
  Oc = 1;
  var e = Kt(), r = Wm(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return wa = a, wa;
}
var Ia, Nc;
function Er() {
  if (Nc) return Ia;
  Nc = 1;
  var e = pt(), r = Cl();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ia = t, Ia;
}
var Ca, Dc;
function Dr() {
  if (Dc) return Ca;
  Dc = 1;
  var e = Xp(), r = Sl(), t = Er();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Ca = n, Ca;
}
var qa, $c;
function Qm() {
  if ($c) return qa;
  $c = 1;
  var e = gt(), r = Dr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var Sa, Fc;
function Ym() {
  if (Fc) return Sa;
  Fc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Sa = e, Sa;
}
var Ea, Mc;
function Jm() {
  if (Mc) return Ea;
  Mc = 1;
  var e = dr(), r = Kt(), t = Ym(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || l.push(c);
    return l;
  }
  return Ea = s, Ea;
}
var Ta, Lc;
function Br() {
  if (Lc) return Ta;
  Lc = 1;
  var e = Xp(), r = Jm(), t = Er();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ta = n, Ta;
}
var xa, jc;
function Xm() {
  if (jc) return xa;
  jc = 1;
  var e = gt(), r = Br();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return xa = t, xa;
}
var ot = { exports: {} };
ot.exports;
var zc;
function eg() {
  return zc || (zc = 1, function(e, r) {
    var t = gr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(c, u) {
      if (u)
        return c.slice();
      var f = c.length, p = o ? o(f) : new c.constructor(f);
      return c.copy(p), p;
    }
    e.exports = l;
  }(ot, ot.exports)), ot.exports;
}
var ka, Bc;
function rg() {
  if (Bc) return ka;
  Bc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return ka = e, ka;
}
var Ra, Uc;
function tg() {
  if (Uc) return Ra;
  Uc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Ra = e, Ra;
}
var Pa, Gc;
function ng() {
  if (Gc) return Pa;
  Gc = 1;
  function e() {
    return [];
  }
  return Pa = e, Pa;
}
var Aa, Kc;
function El() {
  if (Kc) return Aa;
  Kc = 1;
  var e = tg(), r = ng(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Aa = s, Aa;
}
var Oa, Vc;
function Zm() {
  if (Vc) return Oa;
  Vc = 1;
  var e = gt(), r = El();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, Hc;
function Tl() {
  if (Hc) return Na;
  Hc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Na = e, Na;
}
var Da, Wc;
function Vt() {
  if (Wc) return Da;
  Wc = 1;
  var e = Zp(), r = e(Object.getPrototypeOf, Object);
  return Da = r, Da;
}
var $a, Qc;
function ag() {
  if (Qc) return $a;
  Qc = 1;
  var e = Tl(), r = Vt(), t = El(), n = ng(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return $a = s, $a;
}
var Fa, Yc;
function ey() {
  if (Yc) return Fa;
  Yc = 1;
  var e = gt(), r = ag();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Fa = t, Fa;
}
var Ma, Jc;
function ig() {
  if (Jc) return Ma;
  Jc = 1;
  var e = Tl(), r = ze();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ma = t, Ma;
}
var La, Xc;
function sg() {
  if (Xc) return La;
  Xc = 1;
  var e = ig(), r = El(), t = Dr();
  function n(a) {
    return e(a, t, r);
  }
  return La = n, La;
}
var ja, Zc;
function ry() {
  if (Zc) return ja;
  Zc = 1;
  var e = ig(), r = ag(), t = Br();
  function n(a) {
    return e(a, t, r);
  }
  return ja = n, ja;
}
var za, ed;
function ty() {
  if (ed) return za;
  ed = 1;
  var e = zr(), r = gr(), t = e(r, "DataView");
  return za = t, za;
}
var Ba, rd;
function ny() {
  if (rd) return Ba;
  rd = 1;
  var e = zr(), r = gr(), t = e(r, "Promise");
  return Ba = t, Ba;
}
var Ua, td;
function og() {
  if (td) return Ua;
  td = 1;
  var e = zr(), r = gr(), t = e(r, "Set");
  return Ua = t, Ua;
}
var Ga, nd;
function ay() {
  if (nd) return Ga;
  nd = 1;
  var e = zr(), r = gr(), t = e(r, "WeakMap");
  return Ga = t, Ga;
}
var Ka, ad;
function Jr() {
  if (ad) return Ka;
  ad = 1;
  var e = ty(), r = _l(), t = ny(), n = og(), a = ay(), s = jr(), i = Yp(), o = "[object Map]", l = "[object Object]", c = "[object Promise]", u = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), m = i(r), g = i(t), y = i(n), k = i(a), E = s;
  return (e && E(new e(new ArrayBuffer(1))) != p || r && E(new r()) != o || t && E(t.resolve()) != c || n && E(new n()) != u || a && E(new a()) != f) && (E = function(L) {
    var z = s(L), q = z == l ? L.constructor : void 0, b = q ? i(q) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case m:
          return o;
        case g:
          return c;
        case y:
          return u;
        case k:
          return f;
      }
    return z;
  }), Ka = E, Ka;
}
var Va, id;
function iy() {
  if (id) return Va;
  id = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Va = t, Va;
}
var Ha, sd;
function lg() {
  if (sd) return Ha;
  sd = 1;
  var e = gr(), r = e.Uint8Array;
  return Ha = r, Ha;
}
var Wa, od;
function xl() {
  if (od) return Wa;
  od = 1;
  var e = lg();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Wa = r, Wa;
}
var Qa, ld;
function sy() {
  if (ld) return Qa;
  ld = 1;
  var e = xl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Qa = r, Qa;
}
var Ya, ud;
function oy() {
  if (ud) return Ya;
  ud = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ya = r, Ya;
}
var Ja, cd;
function ly() {
  if (cd) return Ja;
  cd = 1;
  var e = Qr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, dd;
function ug() {
  if (dd) return Xa;
  dd = 1;
  var e = xl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Xa = r, Xa;
}
var Za, fd;
function uy() {
  if (fd) return Za;
  fd = 1;
  var e = xl(), r = sy(), t = oy(), n = ly(), a = ug(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", c = "[object RegExp]", u = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", m = "[object DataView]", g = "[object Float32Array]", y = "[object Float64Array]", k = "[object Int8Array]", E = "[object Int16Array]", L = "[object Int32Array]", z = "[object Uint8Array]", q = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function O(H, K, B) {
    var ae = H.constructor;
    switch (K) {
      case v:
        return e(H);
      case s:
      case i:
        return new ae(+H);
      case m:
        return r(H, B);
      case g:
      case y:
      case k:
      case E:
      case L:
      case z:
      case q:
      case b:
      case S:
        return a(H, B);
      case o:
        return new ae();
      case l:
      case f:
        return new ae(H);
      case c:
        return t(H);
      case u:
        return new ae();
      case p:
        return n(H);
    }
  }
  return Za = O, Za;
}
var ei, hd;
function cg() {
  if (hd) return ei;
  hd = 1;
  var e = dr(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return ei = t, ei;
}
var ri, pd;
function dg() {
  if (pd) return ri;
  pd = 1;
  var e = cg(), r = Vt(), t = Kt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ri = n, ri;
}
var ti, gd;
function cy() {
  if (gd) return ti;
  gd = 1;
  var e = Jr(), r = br(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ti = n, ti;
}
var ni, vd;
function dy() {
  if (vd) return ni;
  vd = 1;
  var e = cy(), r = Gt(), t = ql(), n = t && t.isMap, a = n ? r(n) : e;
  return ni = a, ni;
}
var ai, md;
function fy() {
  if (md) return ai;
  md = 1;
  var e = Jr(), r = br(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ai = n, ai;
}
var ii, yd;
function hy() {
  if (yd) return ii;
  yd = 1;
  var e = fy(), r = Gt(), t = ql(), n = t && t.isSet, a = n ? r(n) : e;
  return ii = a, ii;
}
var si, bd;
function fg() {
  if (bd) return si;
  bd = 1;
  var e = jt(), r = Il(), t = Bt(), n = Qm(), a = Xm(), s = eg(), i = rg(), o = Zm(), l = ey(), c = sg(), u = ry(), f = Jr(), p = iy(), v = uy(), m = dg(), g = ze(), y = Yr(), k = dy(), E = dr(), L = hy(), z = Dr(), q = Br(), b = 1, S = 2, O = 4, H = "[object Arguments]", K = "[object Array]", B = "[object Boolean]", ae = "[object Date]", re = "[object Error]", me = "[object Function]", N = "[object GeneratorFunction]", Q = "[object Map]", $ = "[object Number]", Z = "[object Object]", ce = "[object RegExp]", P = "[object Set]", T = "[object String]", W = "[object Symbol]", qe = "[object WeakMap]", ee = "[object ArrayBuffer]", D = "[object DataView]", ge = "[object Float32Array]", de = "[object Float64Array]", $e = "[object Int8Array]", J = "[object Int16Array]", Ie = "[object Int32Array]", Fe = "[object Uint8Array]", Qe = "[object Uint8ClampedArray]", ur = "[object Uint16Array]", Le = "[object Uint32Array]", ye = {};
  ye[H] = ye[K] = ye[ee] = ye[D] = ye[B] = ye[ae] = ye[ge] = ye[de] = ye[$e] = ye[J] = ye[Ie] = ye[Q] = ye[$] = ye[Z] = ye[ce] = ye[P] = ye[T] = ye[W] = ye[Fe] = ye[Qe] = ye[ur] = ye[Le] = !0, ye[re] = ye[me] = ye[qe] = !1;
  function ar(ve, Ge, Ye, ke, ir, he) {
    var Re, sr = Ge & b, hr = Ge & S, $r = Ge & O;
    if (Ye && (Re = ir ? Ye(ve, ke, ir, he) : Ye(ve)), Re !== void 0)
      return Re;
    if (!E(ve))
      return ve;
    var Fr = g(ve);
    if (Fr) {
      if (Re = p(ve), !sr)
        return i(ve, Re);
    } else {
      var te = f(ve), se = te == me || te == N;
      if (y(ve))
        return s(ve, sr);
      if (te == Z || te == H || se && !ir) {
        if (Re = hr || se ? {} : m(ve), !sr)
          return hr ? l(ve, a(Re, ve)) : o(ve, n(Re, ve));
      } else {
        if (!ye[te])
          return ir ? ve : {};
        Re = v(ve, te, sr);
      }
    }
    he || (he = new e());
    var Ke = he.get(ve);
    if (Ke)
      return Ke;
    he.set(ve, Re), L(ve) ? ve.forEach(function(Je) {
      Re.add(ar(Je, Ge, Ye, Je, ve, he));
    }) : k(ve) && ve.forEach(function(Je, Xe) {
      Re.set(Xe, ar(Je, Ge, Ye, Xe, ve, he));
    });
    var mr = $r ? hr ? u : c : hr ? q : z, _r = Fr ? void 0 : mr(ve);
    return r(_r || ve, function(Je, Xe) {
      _r && (Xe = Je, Je = ve[Xe]), t(Re, Xe, ar(Je, Ge, Ye, Xe, ve, he));
    }), Re;
  }
  return si = ar, si;
}
var oi, _d;
function py() {
  if (_d) return oi;
  _d = 1;
  var e = fg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return oi = t, oi;
}
var li, wd;
function kl() {
  if (wd) return li;
  wd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return li = e, li;
}
var ui, Id;
function gy() {
  if (Id) return ui;
  Id = 1;
  function e(r) {
    return function(t, n, a) {
      for (var s = -1, i = Object(t), o = a(t), l = o.length; l--; ) {
        var c = o[r ? l : ++s];
        if (n(i[c], c, i) === !1)
          break;
      }
      return t;
    };
  }
  return ui = e, ui;
}
var ci, Cd;
function Rl() {
  if (Cd) return ci;
  Cd = 1;
  var e = gy(), r = e();
  return ci = r, ci;
}
var di, qd;
function Pl() {
  if (qd) return di;
  qd = 1;
  var e = Rl(), r = Dr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return di = t, di;
}
var fi, Sd;
function vy() {
  if (Sd) return fi;
  Sd = 1;
  var e = Er();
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
  return fi = r, fi;
}
var hi, Ed;
function Ht() {
  if (Ed) return hi;
  Ed = 1;
  var e = Pl(), r = vy(), t = r(e);
  return hi = t, hi;
}
var pi, Td;
function Ur() {
  if (Td) return pi;
  Td = 1;
  function e(r) {
    return r;
  }
  return pi = e, pi;
}
var gi, xd;
function hg() {
  if (xd) return gi;
  xd = 1;
  var e = Ur();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return gi = r, gi;
}
var vi, kd;
function pg() {
  if (kd) return vi;
  kd = 1;
  var e = Il(), r = Ht(), t = hg(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return vi = a, vi;
}
var mi, Rd;
function gg() {
  return Rd || (Rd = 1, mi = pg()), mi;
}
var yi, Pd;
function my() {
  if (Pd) return yi;
  Pd = 1;
  var e = Ht();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return yi = r, yi;
}
var bi, Ad;
function yy() {
  if (Ad) return bi;
  Ad = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return bi = r, bi;
}
var _i, Od;
function by() {
  if (Od) return _i;
  Od = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return _i = e, _i;
}
var wi, Nd;
function vg() {
  if (Nd) return wi;
  Nd = 1;
  var e = wl(), r = yy(), t = by();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, wi = n, wi;
}
var Ii, Dd;
function _y() {
  if (Dd) return Ii;
  Dd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ii = e, Ii;
}
var Ci, $d;
function mg() {
  if ($d) return Ci;
  $d = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ci = e, Ci;
}
var qi, Fd;
function yg() {
  if (Fd) return qi;
  Fd = 1;
  var e = vg(), r = _y(), t = mg(), n = 1, a = 2;
  function s(i, o, l, c, u, f) {
    var p = l & n, v = i.length, m = o.length;
    if (v != m && !(p && m > v))
      return !1;
    var g = f.get(i), y = f.get(o);
    if (g && y)
      return g == o && y == i;
    var k = -1, E = !0, L = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++k < v; ) {
      var z = i[k], q = o[k];
      if (c)
        var b = p ? c(q, z, k, o, i, f) : c(z, q, k, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        E = !1;
        break;
      }
      if (L) {
        if (!r(o, function(S, O) {
          if (!t(L, O) && (z === S || u(z, S, l, c, f)))
            return L.push(O);
        })) {
          E = !1;
          break;
        }
      } else if (!(z === q || u(z, q, l, c, f))) {
        E = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), E;
  }
  return qi = s, qi;
}
var Si, Md;
function wy() {
  if (Md) return Si;
  Md = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Si = e, Si;
}
var Ei, Ld;
function Al() {
  if (Ld) return Ei;
  Ld = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ei = e, Ei;
}
var Ti, jd;
function Iy() {
  if (jd) return Ti;
  jd = 1;
  var e = Qr(), r = lg(), t = Wr(), n = yg(), a = wy(), s = Al(), i = 1, o = 2, l = "[object Boolean]", c = "[object Date]", u = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", m = "[object Set]", g = "[object String]", y = "[object Symbol]", k = "[object ArrayBuffer]", E = "[object DataView]", L = e ? e.prototype : void 0, z = L ? L.valueOf : void 0;
  function q(b, S, O, H, K, B, ae) {
    switch (O) {
      case E:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case k:
        return !(b.byteLength != S.byteLength || !B(new r(b), new r(S)));
      case l:
      case c:
      case p:
        return t(+b, +S);
      case u:
        return b.name == S.name && b.message == S.message;
      case v:
      case g:
        return b == S + "";
      case f:
        var re = a;
      case m:
        var me = H & i;
        if (re || (re = s), b.size != S.size && !me)
          return !1;
        var N = ae.get(b);
        if (N)
          return N == S;
        H |= o, ae.set(b, S);
        var Q = n(re(b), re(S), H, K, B, ae);
        return ae.delete(b), Q;
      case y:
        if (z)
          return z.call(b) == z.call(S);
    }
    return !1;
  }
  return Ti = q, Ti;
}
var xi, zd;
function Cy() {
  if (zd) return xi;
  zd = 1;
  var e = sg(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, c, u) {
    var f = o & r, p = e(s), v = p.length, m = e(i), g = m.length;
    if (v != g && !f)
      return !1;
    for (var y = v; y--; ) {
      var k = p[y];
      if (!(f ? k in i : n.call(i, k)))
        return !1;
    }
    var E = u.get(s), L = u.get(i);
    if (E && L)
      return E == i && L == s;
    var z = !0;
    u.set(s, i), u.set(i, s);
    for (var q = f; ++y < v; ) {
      k = p[y];
      var b = s[k], S = i[k];
      if (l)
        var O = f ? l(S, b, k, i, s, u) : l(b, S, k, s, i, u);
      if (!(O === void 0 ? b === S || c(b, S, o, l, u) : O)) {
        z = !1;
        break;
      }
      q || (q = k == "constructor");
    }
    if (z && !q) {
      var H = s.constructor, K = i.constructor;
      H != K && "constructor" in s && "constructor" in i && !(typeof H == "function" && H instanceof H && typeof K == "function" && K instanceof K) && (z = !1);
    }
    return u.delete(s), u.delete(i), z;
  }
  return xi = a, xi;
}
var ki, Bd;
function qy() {
  if (Bd) return ki;
  Bd = 1;
  var e = jt(), r = yg(), t = Iy(), n = Cy(), a = Jr(), s = ze(), i = Yr(), o = mt(), l = 1, c = "[object Arguments]", u = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function m(g, y, k, E, L, z) {
    var q = s(g), b = s(y), S = q ? u : a(g), O = b ? u : a(y);
    S = S == c ? f : S, O = O == c ? f : O;
    var H = S == f, K = O == f, B = S == O;
    if (B && i(g)) {
      if (!i(y))
        return !1;
      q = !0, H = !1;
    }
    if (B && !H)
      return z || (z = new e()), q || o(g) ? r(g, y, k, E, L, z) : t(g, y, S, k, E, L, z);
    if (!(k & l)) {
      var ae = H && v.call(g, "__wrapped__"), re = K && v.call(y, "__wrapped__");
      if (ae || re) {
        var me = ae ? g.value() : g, N = re ? y.value() : y;
        return z || (z = new e()), L(me, N, k, E, z);
      }
    }
    return B ? (z || (z = new e()), n(g, y, k, E, L, z)) : !1;
  }
  return ki = m, ki;
}
var Ri, Ud;
function bg() {
  if (Ud) return Ri;
  Ud = 1;
  var e = qy(), r = br();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ri = t, Ri;
}
var Pi, Gd;
function Sy() {
  if (Gd) return Pi;
  Gd = 1;
  var e = jt(), r = bg(), t = 1, n = 2;
  function a(s, i, o, l) {
    var c = o.length, u = c, f = !l;
    if (s == null)
      return !u;
    for (s = Object(s); c--; ) {
      var p = o[c];
      if (f && p[2] ? p[1] !== s[p[0]] : !(p[0] in s))
        return !1;
    }
    for (; ++c < u; ) {
      p = o[c];
      var v = p[0], m = s[v], g = p[1];
      if (f && p[2]) {
        if (m === void 0 && !(v in s))
          return !1;
      } else {
        var y = new e();
        if (l)
          var k = l(m, g, v, s, i, y);
        if (!(k === void 0 ? r(g, m, t | n, l, y) : k))
          return !1;
      }
    }
    return !0;
  }
  return Pi = a, Pi;
}
var Ai, Kd;
function _g() {
  if (Kd) return Ai;
  Kd = 1;
  var e = dr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ai = r, Ai;
}
var Oi, Vd;
function Ey() {
  if (Vd) return Oi;
  Vd = 1;
  var e = _g(), r = Dr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Oi = t, Oi;
}
var Ni, Hd;
function wg() {
  if (Hd) return Ni;
  Hd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ni = e, Ni;
}
var Di, Wd;
function Ty() {
  if (Wd) return Di;
  Wd = 1;
  var e = Sy(), r = Ey(), t = wg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Di = n, Di;
}
var $i, Qd;
function Xr() {
  if (Qd) return $i;
  Qd = 1;
  var e = jr(), r = br(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return $i = n, $i;
}
var Fi, Yd;
function Ol() {
  if (Yd) return Fi;
  Yd = 1;
  var e = ze(), r = Xr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Fi = a, Fi;
}
var Mi, Jd;
function xy() {
  if (Jd) return Mi;
  Jd = 1;
  var e = wl(), r = "Expected a function";
  function t(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(r);
    var s = function() {
      var i = arguments, o = a ? a.apply(this, i) : i[0], l = s.cache;
      if (l.has(o))
        return l.get(o);
      var c = n.apply(this, i);
      return s.cache = l.set(o, c) || l, c;
    };
    return s.cache = new (t.Cache || e)(), s;
  }
  return t.Cache = e, Mi = t, Mi;
}
var Li, Xd;
function ky() {
  if (Xd) return Li;
  Xd = 1;
  var e = xy(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Li = t, Li;
}
var ji, Zd;
function Ry() {
  if (Zd) return ji;
  Zd = 1;
  var e = ky(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, c) {
      s.push(l ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return ji = n, ji;
}
var zi, ef;
function Wt() {
  if (ef) return zi;
  ef = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return zi = e, zi;
}
var Bi, rf;
function Py() {
  if (rf) return Bi;
  rf = 1;
  var e = Qr(), r = Wt(), t = ze(), n = Xr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Bi = i, Bi;
}
var Ui, tf;
function Ig() {
  if (tf) return Ui;
  tf = 1;
  var e = Py();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ui = r, Ui;
}
var Gi, nf;
function Qt() {
  if (nf) return Gi;
  nf = 1;
  var e = ze(), r = Ol(), t = Ry(), n = Ig();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Gi = a, Gi;
}
var Ki, af;
function yt() {
  if (af) return Ki;
  af = 1;
  var e = Xr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Ki = r, Ki;
}
var Vi, sf;
function Yt() {
  if (sf) return Vi;
  sf = 1;
  var e = Qt(), r = yt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Vi = t, Vi;
}
var Hi, of;
function Ay() {
  if (of) return Hi;
  of = 1;
  var e = Yt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Hi = r, Hi;
}
var Wi, lf;
function Oy() {
  if (lf) return Wi;
  lf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Wi = e, Wi;
}
var Qi, uf;
function Cg() {
  if (uf) return Qi;
  uf = 1;
  var e = Qt(), r = vt(), t = ze(), n = Ut(), a = Cl(), s = yt();
  function i(o, l, c) {
    l = e(l, o);
    for (var u = -1, f = l.length, p = !1; ++u < f; ) {
      var v = s(l[u]);
      if (!(p = o != null && c(o, v)))
        break;
      o = o[v];
    }
    return p || ++u != f ? p : (f = o == null ? 0 : o.length, !!f && a(f) && n(v, f) && (t(o) || r(o)));
  }
  return Qi = i, Qi;
}
var Yi, cf;
function qg() {
  if (cf) return Yi;
  cf = 1;
  var e = Oy(), r = Cg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Yi = t, Yi;
}
var Ji, df;
function Ny() {
  if (df) return Ji;
  df = 1;
  var e = bg(), r = Ay(), t = qg(), n = Ol(), a = _g(), s = wg(), i = yt(), o = 1, l = 2;
  function c(u, f) {
    return n(u) && a(f) ? s(i(u), f) : function(p) {
      var v = r(p, u);
      return v === void 0 && v === f ? t(p, u) : e(f, v, o | l);
    };
  }
  return Ji = c, Ji;
}
var Xi, ff;
function Sg() {
  if (ff) return Xi;
  ff = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Xi = e, Xi;
}
var Zi, hf;
function Dy() {
  if (hf) return Zi;
  hf = 1;
  var e = Yt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Zi = r, Zi;
}
var es, pf;
function $y() {
  if (pf) return es;
  pf = 1;
  var e = Sg(), r = Dy(), t = Ol(), n = yt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return es = a, es;
}
var rs, gf;
function Tr() {
  if (gf) return rs;
  gf = 1;
  var e = Ty(), r = Ny(), t = Ur(), n = ze(), a = $y();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return rs = s, rs;
}
var ts, vf;
function Eg() {
  if (vf) return ts;
  vf = 1;
  var e = tg(), r = my(), t = Tr(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ts = a, ts;
}
var ns, mf;
function Fy() {
  if (mf) return ns;
  mf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return ns = t, ns;
}
var as, yf;
function Tg() {
  if (yf) return as;
  yf = 1;
  var e = Fy(), r = Cg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return as = t, as;
}
var is, bf;
function My() {
  if (bf) return is;
  bf = 1;
  var e = Sl(), r = Jr(), t = vt(), n = ze(), a = Er(), s = Yr(), i = Kt(), o = mt(), l = "[object Map]", c = "[object Set]", u = Object.prototype, f = u.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var m = r(v);
    if (m == l || m == c)
      return !v.size;
    if (i(v))
      return !e(v).length;
    for (var g in v)
      if (f.call(v, g))
        return !1;
    return !0;
  }
  return is = p, is;
}
var ss, _f;
function xg() {
  if (_f) return ss;
  _f = 1;
  function e(r) {
    return r === void 0;
  }
  return ss = e, ss;
}
var os, wf;
function kg() {
  if (wf) return os;
  wf = 1;
  var e = Ht(), r = Er();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, c) {
      i[++s] = a(o, l, c);
    }), i;
  }
  return os = t, os;
}
var ls, If;
function Rg() {
  if (If) return ls;
  If = 1;
  var e = Wt(), r = Tr(), t = kg(), n = ze();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ls = a, ls;
}
var us, Cf;
function Ly() {
  if (Cf) return us;
  Cf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return us = e, us;
}
var cs, qf;
function jy() {
  if (qf) return cs;
  qf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return cs = e, cs;
}
var ds, Sf;
function Pg() {
  if (Sf) return ds;
  Sf = 1;
  var e = Ly(), r = Ht(), t = Tr(), n = jy(), a = ze();
  function s(i, o, l) {
    var c = a(i) ? e : n, u = arguments.length < 3;
    return c(i, t(o, 4), l, u, r);
  }
  return ds = s, ds;
}
var fs, Ef;
function zy() {
  if (Ef) return fs;
  Ef = 1;
  var e = jr(), r = ze(), t = br(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return fs = a, fs;
}
var hs, Tf;
function By() {
  if (Tf) return hs;
  Tf = 1;
  var e = Sg(), r = e("length");
  return hs = r, hs;
}
var ps, xf;
function Uy() {
  if (xf) return ps;
  xf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(c) {
    return o.test(c);
  }
  return ps = l, ps;
}
var gs, kf;
function Gy() {
  if (kf) return gs;
  kf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + l + ")", u = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", m = c + "?", g = "[" + s + "]?", y = "(?:" + v + "(?:" + [u, f, p].join("|") + ")" + g + m + ")*", k = g + m + y, E = "(?:" + [u + o + "?", o, f, p, i].join("|") + ")", L = RegExp(l + "(?=" + l + ")|" + E + k, "g");
  function z(q) {
    for (var b = L.lastIndex = 0; L.test(q); )
      ++b;
    return b;
  }
  return gs = z, gs;
}
var vs, Rf;
function Ky() {
  if (Rf) return vs;
  Rf = 1;
  var e = By(), r = Uy(), t = Gy();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return vs = n, vs;
}
var ms, Pf;
function Vy() {
  if (Pf) return ms;
  Pf = 1;
  var e = Sl(), r = Jr(), t = Er(), n = zy(), a = Ky(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var c = r(l);
    return c == s || c == i ? l.size : e(l).length;
  }
  return ms = o, ms;
}
var ys, Af;
function Hy() {
  if (Af) return ys;
  Af = 1;
  var e = Il(), r = cg(), t = Pl(), n = Tr(), a = Vt(), s = ze(), i = Yr(), o = pt(), l = dr(), c = mt();
  function u(f, p, v) {
    var m = s(f), g = m || i(f) || c(f);
    if (p = n(p, 4), v == null) {
      var y = f && f.constructor;
      g ? v = m ? new y() : [] : l(f) ? v = o(y) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(k, E, L) {
      return p(v, k, E, L);
    }), v;
  }
  return ys = u, ys;
}
var bs, Of;
function Wy() {
  if (Of) return bs;
  Of = 1;
  var e = Qr(), r = vt(), t = ze(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return bs = a, bs;
}
var _s, Nf;
function Nl() {
  if (Nf) return _s;
  Nf = 1;
  var e = Tl(), r = Wy();
  function t(n, a, s, i, o) {
    var l = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++l < c; ) {
      var u = n[l];
      a > 0 && s(u) ? a > 1 ? t(u, a - 1, s, i, o) : e(o, u) : i || (o[o.length] = u);
    }
    return o;
  }
  return _s = t, _s;
}
var ws, Df;
function Qy() {
  if (Df) return ws;
  Df = 1;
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
  return ws = e, ws;
}
var Is, $f;
function Ag() {
  if ($f) return Is;
  $f = 1;
  var e = Qy(), r = Math.max;
  function t(n, a, s) {
    return a = r(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var i = arguments, o = -1, l = r(i.length - a, 0), c = Array(l); ++o < l; )
        c[o] = i[a + o];
      o = -1;
      for (var u = Array(a + 1); ++o < a; )
        u[o] = i[o];
      return u[a] = s(c), e(n, this, u);
    };
  }
  return Is = t, Is;
}
var Cs, Ff;
function Yy() {
  if (Ff) return Cs;
  Ff = 1;
  var e = kl(), r = Jp(), t = Ur(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Cs = n, Cs;
}
var qs, Mf;
function Jy() {
  if (Mf) return qs;
  Mf = 1;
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
  return qs = n, qs;
}
var Ss, Lf;
function Og() {
  if (Lf) return Ss;
  Lf = 1;
  var e = Yy(), r = Jy(), t = r(e);
  return Ss = t, Ss;
}
var Es, jf;
function Jt() {
  if (jf) return Es;
  jf = 1;
  var e = Ur(), r = Ag(), t = Og();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Es = n, Es;
}
var Ts, zf;
function Ng() {
  if (zf) return Ts;
  zf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Ts = e, Ts;
}
var xs, Bf;
function Xy() {
  if (Bf) return xs;
  Bf = 1;
  function e(r) {
    return r !== r;
  }
  return xs = e, xs;
}
var ks, Uf;
function Zy() {
  if (Uf) return ks;
  Uf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return ks = e, ks;
}
var Rs, Gf;
function eb() {
  if (Gf) return Rs;
  Gf = 1;
  var e = Ng(), r = Xy(), t = Zy();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Rs = n, Rs;
}
var Ps, Kf;
function rb() {
  if (Kf) return Ps;
  Kf = 1;
  var e = eb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ps = r, Ps;
}
var As, Vf;
function tb() {
  if (Vf) return As;
  Vf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return As = e, As;
}
var Os, Hf;
function nb() {
  if (Hf) return Os;
  Hf = 1;
  function e() {
  }
  return Os = e, Os;
}
var Ns, Wf;
function ab() {
  if (Wf) return Ns;
  Wf = 1;
  var e = og(), r = nb(), t = Al(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ns = a, Ns;
}
var Ds, Qf;
function ib() {
  if (Qf) return Ds;
  Qf = 1;
  var e = vg(), r = rb(), t = tb(), n = mg(), a = ab(), s = Al(), i = 200;
  function o(l, c, u) {
    var f = -1, p = r, v = l.length, m = !0, g = [], y = g;
    if (u)
      m = !1, p = t;
    else if (v >= i) {
      var k = c ? null : a(l);
      if (k)
        return s(k);
      m = !1, p = n, y = new e();
    } else
      y = c ? [] : g;
    e:
      for (; ++f < v; ) {
        var E = l[f], L = c ? c(E) : E;
        if (E = u || E !== 0 ? E : 0, m && L === L) {
          for (var z = y.length; z--; )
            if (y[z] === L)
              continue e;
          c && y.push(L), g.push(E);
        } else p(y, L, u) || (y !== g && y.push(L), g.push(E));
      }
    return g;
  }
  return Ds = o, Ds;
}
var $s, Yf;
function Dg() {
  if (Yf) return $s;
  Yf = 1;
  var e = Er(), r = br();
  function t(n) {
    return r(n) && e(n);
  }
  return $s = t, $s;
}
var Fs, Jf;
function sb() {
  if (Jf) return Fs;
  Jf = 1;
  var e = Nl(), r = Jt(), t = ib(), n = Dg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Fs = a, Fs;
}
var Ms, Xf;
function ob() {
  if (Xf) return Ms;
  Xf = 1;
  var e = Wt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ms = r, Ms;
}
var Ls, Zf;
function $g() {
  if (Zf) return Ls;
  Zf = 1;
  var e = ob(), r = Dr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ls = t, Ls;
}
var js, eh;
function fr() {
  if (eh) return js;
  eh = 1;
  var e;
  if (typeof bl == "function")
    try {
      e = {
        clone: py(),
        constant: kl(),
        each: gg(),
        filter: Eg(),
        has: Tg(),
        isArray: ze(),
        isEmpty: My(),
        isFunction: pt(),
        isUndefined: xg(),
        keys: Dr(),
        map: Rg(),
        reduce: Pg(),
        size: Vy(),
        transform: Hy(),
        union: sb(),
        values: $g()
      };
    } catch {
    }
  return e || (e = window._), js = e, js;
}
var zs, rh;
function Dl() {
  if (rh) return zs;
  rh = 1;
  var e = fr();
  zs = a;
  var r = "\0", t = "\0", n = "";
  function a(u) {
    this._isDirected = e.has(u, "directed") ? u.directed : !0, this._isMultigraph = e.has(u, "multigraph") ? u.multigraph : !1, this._isCompound = e.has(u, "compound") ? u.compound : !1, this._label = void 0, this._defaultNodeLabelFn = e.constant(void 0), this._defaultEdgeLabelFn = e.constant(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[t] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  a.prototype._nodeCount = 0, a.prototype._edgeCount = 0, a.prototype.isDirected = function() {
    return this._isDirected;
  }, a.prototype.isMultigraph = function() {
    return this._isMultigraph;
  }, a.prototype.isCompound = function() {
    return this._isCompound;
  }, a.prototype.setGraph = function(u) {
    return this._label = u, this;
  }, a.prototype.graph = function() {
    return this._label;
  }, a.prototype.setDefaultNodeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultNodeLabelFn = u, this;
  }, a.prototype.nodeCount = function() {
    return this._nodeCount;
  }, a.prototype.nodes = function() {
    return e.keys(this._nodes);
  }, a.prototype.sources = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._in[f]);
    });
  }, a.prototype.sinks = function() {
    var u = this;
    return e.filter(this.nodes(), function(f) {
      return e.isEmpty(u._out[f]);
    });
  }, a.prototype.setNodes = function(u, f) {
    var p = arguments, v = this;
    return e.each(u, function(m) {
      p.length > 1 ? v.setNode(m, f) : v.setNode(m);
    }), this;
  }, a.prototype.setNode = function(u, f) {
    return e.has(this._nodes, u) ? (arguments.length > 1 && (this._nodes[u] = f), this) : (this._nodes[u] = arguments.length > 1 ? f : this._defaultNodeLabelFn(u), this._isCompound && (this._parent[u] = t, this._children[u] = {}, this._children[t][u] = !0), this._in[u] = {}, this._preds[u] = {}, this._out[u] = {}, this._sucs[u] = {}, ++this._nodeCount, this);
  }, a.prototype.node = function(u) {
    return this._nodes[u];
  }, a.prototype.hasNode = function(u) {
    return e.has(this._nodes, u);
  }, a.prototype.removeNode = function(u) {
    var f = this;
    if (e.has(this._nodes, u)) {
      var p = function(v) {
        f.removeEdge(f._edgeObjs[v]);
      };
      delete this._nodes[u], this._isCompound && (this._removeFromParentsChildList(u), delete this._parent[u], e.each(this.children(u), function(v) {
        f.setParent(v);
      }), delete this._children[u]), e.each(e.keys(this._in[u]), p), delete this._in[u], delete this._preds[u], e.each(e.keys(this._out[u]), p), delete this._out[u], delete this._sucs[u], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(u, f) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(f))
      f = t;
    else {
      f += "";
      for (var p = f; !e.isUndefined(p); p = this.parent(p))
        if (p === u)
          throw new Error("Setting " + f + " as parent of " + u + " would create a cycle");
      this.setNode(f);
    }
    return this.setNode(u), this._removeFromParentsChildList(u), this._parent[u] = f, this._children[f][u] = !0, this;
  }, a.prototype._removeFromParentsChildList = function(u) {
    delete this._children[this._parent[u]][u];
  }, a.prototype.parent = function(u) {
    if (this._isCompound) {
      var f = this._parent[u];
      if (f !== t)
        return f;
    }
  }, a.prototype.children = function(u) {
    if (e.isUndefined(u) && (u = t), this._isCompound) {
      var f = this._children[u];
      if (f)
        return e.keys(f);
    } else {
      if (u === t)
        return this.nodes();
      if (this.hasNode(u))
        return [];
    }
  }, a.prototype.predecessors = function(u) {
    var f = this._preds[u];
    if (f)
      return e.keys(f);
  }, a.prototype.successors = function(u) {
    var f = this._sucs[u];
    if (f)
      return e.keys(f);
  }, a.prototype.neighbors = function(u) {
    var f = this.predecessors(u);
    if (f)
      return e.union(f, this.successors(u));
  }, a.prototype.isLeaf = function(u) {
    var f;
    return this.isDirected() ? f = this.successors(u) : f = this.neighbors(u), f.length === 0;
  }, a.prototype.filterNodes = function(u) {
    var f = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    f.setGraph(this.graph());
    var p = this;
    e.each(this._nodes, function(g, y) {
      u(y) && f.setNode(y, g);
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
  }, a.prototype.setDefaultEdgeLabel = function(u) {
    return e.isFunction(u) || (u = e.constant(u)), this._defaultEdgeLabelFn = u, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(u, f) {
    var p = this, v = arguments;
    return e.reduce(u, function(m, g) {
      return v.length > 1 ? p.setEdge(m, g, f) : p.setEdge(m, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var u, f, p, v, m = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (u = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], m = !0)) : (u = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], m = !0)), u = "" + u, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var y = o(this._isDirected, u, f, p);
    if (e.has(this._edgeLabels, y))
      return m && (this._edgeLabels[y] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(u), this.setNode(f), this._edgeLabels[y] = m ? v : this._defaultEdgeLabelFn(u, f, p);
    var k = l(this._isDirected, u, f, p);
    return u = k.v, f = k.w, Object.freeze(k), this._edgeObjs[y] = k, s(this._preds[f], u), s(this._sucs[u], f), this._in[f][y] = k, this._out[u][y] = k, this._edgeCount++, this;
  }, a.prototype.edge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(u, f, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, u, f, p), m = this._edgeObjs[v];
    return m && (u = m.v, f = m.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], u), i(this._sucs[u], f), delete this._in[f][v], delete this._out[u][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(u, f) {
    var p = this._in[u];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(u, f) {
    var p = this._out[u];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(m) {
        return m.w === f;
      }) : v;
    }
  }, a.prototype.nodeEdges = function(u, f) {
    var p = this.inEdges(u, f);
    if (p)
      return p.concat(this.outEdges(u, f));
  };
  function s(u, f) {
    u[f] ? u[f]++ : u[f] = 1;
  }
  function i(u, f) {
    --u[f] || delete u[f];
  }
  function o(u, f, p, v) {
    var m = "" + f, g = "" + p;
    if (!u && m > g) {
      var y = m;
      m = g, g = y;
    }
    return m + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function l(u, f, p, v) {
    var m = "" + f, g = "" + p;
    if (!u && m > g) {
      var y = m;
      m = g, g = y;
    }
    var k = { v: m, w: g };
    return v && (k.name = v), k;
  }
  function c(u, f) {
    return o(u, f.v, f.w, f.name);
  }
  return zs;
}
var Bs, th;
function lb() {
  return th || (th = 1, Bs = "2.1.8"), Bs;
}
var Us, nh;
function ub() {
  return nh || (nh = 1, Us = {
    Graph: Dl(),
    version: lb()
  }), Us;
}
var Gs, ah;
function cb() {
  if (ah) return Gs;
  ah = 1;
  var e = fr(), r = Dl();
  Gs = {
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
      var l = i.node(o), c = i.parent(o), u = { v: o };
      return e.isUndefined(l) || (u.value = l), e.isUndefined(c) || (u.parent = c), u;
    });
  }
  function a(i) {
    return e.map(i.edges(), function(o) {
      var l = i.edge(o), c = { v: o.v, w: o.w };
      return e.isUndefined(o.name) || (c.name = o.name), e.isUndefined(l) || (c.value = l), c;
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
  return Gs;
}
var Ks, ih;
function db() {
  if (ih) return Ks;
  ih = 1;
  var e = fr();
  Ks = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Ks;
}
var Vs, sh;
function Fg() {
  if (sh) return Vs;
  sh = 1;
  var e = fr();
  Vs = r;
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
  }, Vs;
}
var Hs, oh;
function Mg() {
  if (oh) return Hs;
  oh = 1;
  var e = fr(), r = Fg();
  Hs = n;
  var t = e.constant(1);
  function n(s, i, o, l) {
    return a(
      s,
      String(i),
      o || t,
      l || function(c) {
        return s.outEdges(c);
      }
    );
  }
  function a(s, i, o, l) {
    var c = {}, u = new r(), f, p, v = function(m) {
      var g = m.v !== f ? m.v : m.w, y = c[g], k = o(m), E = p.distance + k;
      if (k < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + m + " Weight: " + k);
      E < y.distance && (y.distance = E, y.predecessor = f, u.decrease(g, E));
    };
    for (s.nodes().forEach(function(m) {
      var g = m === i ? 0 : Number.POSITIVE_INFINITY;
      c[m] = { distance: g }, u.add(m, g);
    }); u.size() > 0 && (f = u.removeMin(), p = c[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return c;
  }
  return Hs;
}
var Ws, lh;
function fb() {
  if (lh) return Ws;
  lh = 1;
  var e = Mg(), r = fr();
  Ws = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ws;
}
var Qs, uh;
function Lg() {
  if (uh) return Qs;
  uh = 1;
  var e = fr();
  Qs = r;
  function r(t) {
    var n = 0, a = [], s = {}, i = [];
    function o(l) {
      var c = s[l] = {
        onStack: !0,
        lowlink: n,
        index: n++
      };
      if (a.push(l), t.successors(l).forEach(function(p) {
        e.has(s, p) ? s[p].onStack && (c.lowlink = Math.min(c.lowlink, s[p].index)) : (o(p), c.lowlink = Math.min(c.lowlink, s[p].lowlink));
      }), c.lowlink === c.index) {
        var u = [], f;
        do
          f = a.pop(), s[f].onStack = !1, u.push(f);
        while (l !== f);
        i.push(u);
      }
    }
    return t.nodes().forEach(function(l) {
      e.has(s, l) || o(l);
    }), i;
  }
  return Qs;
}
var Ys, ch;
function hb() {
  if (ch) return Ys;
  ch = 1;
  var e = fr(), r = Lg();
  Ys = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ys;
}
var Js, dh;
function pb() {
  if (dh) return Js;
  dh = 1;
  var e = fr();
  Js = t;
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
    return l.forEach(function(c) {
      o[c] = {}, o[c][c] = { distance: 0 }, l.forEach(function(u) {
        c !== u && (o[c][u] = { distance: Number.POSITIVE_INFINITY });
      }), i(c).forEach(function(u) {
        var f = u.v === c ? u.w : u.v, p = s(u);
        o[c][f] = { distance: p, predecessor: c };
      });
    }), l.forEach(function(c) {
      var u = o[c];
      l.forEach(function(f) {
        var p = o[f];
        l.forEach(function(v) {
          var m = p[c], g = u[v], y = p[v], k = m.distance + g.distance;
          k < y.distance && (y.distance = k, y.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Js;
}
var Xs, fh;
function jg() {
  if (fh) return Xs;
  fh = 1;
  var e = fr();
  Xs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Xs;
}
var Zs, hh;
function gb() {
  if (hh) return Zs;
  hh = 1;
  var e = jg();
  Zs = r;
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
  return Zs;
}
var eo, ph;
function zg() {
  if (ph) return eo;
  ph = 1;
  var e = fr();
  eo = r;
  function r(n, a, s) {
    e.isArray(a) || (a = [a]);
    var i = (n.isDirected() ? n.successors : n.neighbors).bind(n), o = [], l = {};
    return e.each(a, function(c) {
      if (!n.hasNode(c))
        throw new Error("Graph does not have node: " + c);
      t(n, c, s === "post", l, i, o);
    }), o;
  }
  function t(n, a, s, i, o, l) {
    e.has(i, a) || (i[a] = !0, s || l.push(a), e.each(o(a), function(c) {
      t(n, c, s, i, o, l);
    }), s && l.push(a));
  }
  return eo;
}
var ro, gh;
function vb() {
  if (gh) return ro;
  gh = 1;
  var e = zg();
  ro = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return ro;
}
var to, vh;
function mb() {
  if (vh) return to;
  vh = 1;
  var e = zg();
  to = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return to;
}
var no, mh;
function yb() {
  if (mh) return no;
  mh = 1;
  var e = fr(), r = Dl(), t = Fg();
  no = n;
  function n(a, s) {
    var i = new r(), o = {}, l = new t(), c;
    function u(p) {
      var v = p.v === c ? p.w : p.v, m = l.priority(v);
      if (m !== void 0) {
        var g = s(p);
        g < m && (o[v] = c, l.decrease(v, g));
      }
    }
    if (a.nodeCount() === 0)
      return i;
    e.each(a.nodes(), function(p) {
      l.add(p, Number.POSITIVE_INFINITY), i.setNode(p);
    }), l.decrease(a.nodes()[0], 0);
    for (var f = !1; l.size() > 0; ) {
      if (c = l.removeMin(), e.has(o, c))
        i.setEdge(c, o[c]);
      else {
        if (f)
          throw new Error("Input graph is not connected: " + a);
        f = !0;
      }
      a.nodeEdges(c).forEach(u);
    }
    return i;
  }
  return no;
}
var ao, yh;
function bb() {
  return yh || (yh = 1, ao = {
    components: db(),
    dijkstra: Mg(),
    dijkstraAll: fb(),
    findCycles: hb(),
    floydWarshall: pb(),
    isAcyclic: gb(),
    postorder: vb(),
    preorder: mb(),
    prim: yb(),
    tarjan: Lg(),
    topsort: jg()
  }), ao;
}
var io, bh;
function _b() {
  if (bh) return io;
  bh = 1;
  var e = ub();
  return io = {
    Graph: e.Graph,
    json: cb(),
    alg: bb(),
    version: e.version
  }, io;
}
var At;
if (typeof bl == "function")
  try {
    At = _b();
  } catch {
  }
At || (At = window.graphlib);
var vr = At, so, _h;
function wb() {
  if (_h) return so;
  _h = 1;
  var e = fg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return so = n, so;
}
var oo, wh;
function Xt() {
  if (wh) return oo;
  wh = 1;
  var e = Wr(), r = Er(), t = Ut(), n = dr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return oo = a, oo;
}
var lo, Ih;
function Ib() {
  if (Ih) return lo;
  Ih = 1;
  var e = Jt(), r = Wr(), t = Xt(), n = Br(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var c = -1, u = l.length, f = u > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (u = 1); ++c < u; )
      for (var p = l[c], v = n(p), m = -1, g = v.length; ++m < g; ) {
        var y = v[m], k = o[y];
        (k === void 0 || r(k, a[y]) && !s.call(o, y)) && (o[y] = p[y]);
      }
    return o;
  });
  return lo = i, lo;
}
var uo, Ch;
function Cb() {
  if (Ch) return uo;
  Ch = 1;
  var e = Tr(), r = Er(), t = Dr();
  function n(a) {
    return function(s, i, o) {
      var l = Object(s);
      if (!r(s)) {
        var c = e(i, 3);
        s = t(s), i = function(f) {
          return c(l[f], f, l);
        };
      }
      var u = a(s, i, o);
      return u > -1 ? l[c ? s[u] : u] : void 0;
    };
  }
  return uo = n, uo;
}
var co, qh;
function qb() {
  if (qh) return co;
  qh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return co = r, co;
}
var fo, Sh;
function Sb() {
  if (Sh) return fo;
  Sh = 1;
  var e = qb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return fo = t, fo;
}
var ho, Eh;
function Eb() {
  if (Eh) return ho;
  Eh = 1;
  var e = Sb(), r = dr(), t = Xr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
  function l(c) {
    if (typeof c == "number")
      return c;
    if (t(c))
      return n;
    if (r(c)) {
      var u = typeof c.valueOf == "function" ? c.valueOf() : c;
      c = r(u) ? u + "" : u;
    }
    if (typeof c != "string")
      return c === 0 ? c : +c;
    c = e(c);
    var f = s.test(c);
    return f || i.test(c) ? o(c.slice(2), f ? 2 : 8) : a.test(c) ? n : +c;
  }
  return ho = l, ho;
}
var po, Th;
function Bg() {
  if (Th) return po;
  Th = 1;
  var e = Eb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return po = n, po;
}
var go, xh;
function Tb() {
  if (xh) return go;
  xh = 1;
  var e = Bg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return go = r, go;
}
var vo, kh;
function xb() {
  if (kh) return vo;
  kh = 1;
  var e = Ng(), r = Tr(), t = Tb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(l + c, 0)), e(s, r(i, 3), c);
  }
  return vo = a, vo;
}
var mo, Rh;
function kb() {
  if (Rh) return mo;
  Rh = 1;
  var e = Cb(), r = xb(), t = e(r);
  return mo = t, mo;
}
var yo, Ph;
function Ug() {
  if (Ph) return yo;
  Ph = 1;
  var e = Nl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return yo = r, yo;
}
var bo, Ah;
function Rb() {
  if (Ah) return bo;
  Ah = 1;
  var e = Rl(), r = hg(), t = Br();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return bo = n, bo;
}
var _o, Oh;
function Pb() {
  if (Oh) return _o;
  Oh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return _o = e, _o;
}
var wo, Nh;
function Ab() {
  if (Nh) return wo;
  Nh = 1;
  var e = zt(), r = Pl(), t = Tr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, c) {
      e(i, l, s(o, l, c));
    }), i;
  }
  return wo = n, wo;
}
var Io, Dh;
function $l() {
  if (Dh) return Io;
  Dh = 1;
  var e = Xr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (c === void 0 ? l === l && !e(l) : a(l, c)))
        var c = l, u = o;
    }
    return u;
  }
  return Io = r, Io;
}
var Co, $h;
function Ob() {
  if ($h) return Co;
  $h = 1;
  function e(r, t) {
    return r > t;
  }
  return Co = e, Co;
}
var qo, Fh;
function Nb() {
  if (Fh) return qo;
  Fh = 1;
  var e = $l(), r = Ob(), t = Ur();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return qo = n, qo;
}
var So, Mh;
function Gg() {
  if (Mh) return So;
  Mh = 1;
  var e = zt(), r = Wr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return So = t, So;
}
var Eo, Lh;
function Db() {
  if (Lh) return Eo;
  Lh = 1;
  var e = jr(), r = Vt(), t = br(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function c(u) {
    if (!t(u) || e(u) != n)
      return !1;
    var f = r(u);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Eo = c, Eo;
}
var To, jh;
function Kg() {
  if (jh) return To;
  jh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return To = e, To;
}
var xo, zh;
function $b() {
  if (zh) return xo;
  zh = 1;
  var e = gt(), r = Br();
  function t(n) {
    return e(n, r(n));
  }
  return xo = t, xo;
}
var ko, Bh;
function Fb() {
  if (Bh) return ko;
  Bh = 1;
  var e = Gg(), r = eg(), t = ug(), n = rg(), a = dg(), s = vt(), i = ze(), o = Dg(), l = Yr(), c = pt(), u = dr(), f = Db(), p = mt(), v = Kg(), m = $b();
  function g(y, k, E, L, z, q, b) {
    var S = v(y, E), O = v(k, E), H = b.get(O);
    if (H) {
      e(y, E, H);
      return;
    }
    var K = q ? q(S, O, E + "", y, k, b) : void 0, B = K === void 0;
    if (B) {
      var ae = i(O), re = !ae && l(O), me = !ae && !re && p(O);
      K = O, ae || re || me ? i(S) ? K = S : o(S) ? K = n(S) : re ? (B = !1, K = r(O, !0)) : me ? (B = !1, K = t(O, !0)) : K = [] : f(O) || s(O) ? (K = S, s(S) ? K = m(S) : (!u(S) || c(S)) && (K = a(O))) : B = !1;
    }
    B && (b.set(O, K), z(K, O, L, q, b), b.delete(O)), e(y, E, K);
  }
  return ko = g, ko;
}
var Ro, Uh;
function Mb() {
  if (Uh) return Ro;
  Uh = 1;
  var e = jt(), r = Gg(), t = Rl(), n = Fb(), a = dr(), s = Br(), i = Kg();
  function o(l, c, u, f, p) {
    l !== c && t(c, function(v, m) {
      if (p || (p = new e()), a(v))
        n(l, c, m, u, o, f, p);
      else {
        var g = f ? f(i(l, m), v, m + "", l, c, p) : void 0;
        g === void 0 && (g = v), r(l, m, g);
      }
    }, s);
  }
  return Ro = o, Ro;
}
var Po, Gh;
function Lb() {
  if (Gh) return Po;
  Gh = 1;
  var e = Jt(), r = Xt();
  function t(n) {
    return e(function(a, s) {
      var i = -1, o = s.length, l = o > 1 ? s[o - 1] : void 0, c = o > 2 ? s[2] : void 0;
      for (l = n.length > 3 && typeof l == "function" ? (o--, l) : void 0, c && r(s[0], s[1], c) && (l = o < 3 ? void 0 : l, o = 1), a = Object(a); ++i < o; ) {
        var u = s[i];
        u && n(a, u, i, l);
      }
      return a;
    });
  }
  return Po = t, Po;
}
var Ao, Kh;
function jb() {
  if (Kh) return Ao;
  Kh = 1;
  var e = Mb(), r = Lb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Ao = t, Ao;
}
var Oo, Vh;
function Vg() {
  if (Vh) return Oo;
  Vh = 1;
  function e(r, t) {
    return r < t;
  }
  return Oo = e, Oo;
}
var No, Hh;
function zb() {
  if (Hh) return No;
  Hh = 1;
  var e = $l(), r = Vg(), t = Ur();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return No = n, No;
}
var Do, Wh;
function Bb() {
  if (Wh) return Do;
  Wh = 1;
  var e = $l(), r = Tr(), t = Vg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Do = n, Do;
}
var $o, Qh;
function Ub() {
  if (Qh) return $o;
  Qh = 1;
  var e = gr(), r = function() {
    return e.Date.now();
  };
  return $o = r, $o;
}
var Fo, Yh;
function Gb() {
  if (Yh) return Fo;
  Yh = 1;
  var e = Bt(), r = Qt(), t = Ut(), n = dr(), a = yt();
  function s(i, o, l, c) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var u = -1, f = o.length, p = f - 1, v = i; v != null && ++u < f; ) {
      var m = a(o[u]), g = l;
      if (m === "__proto__" || m === "constructor" || m === "prototype")
        return i;
      if (u != p) {
        var y = v[m];
        g = c ? c(y, m, v) : void 0, g === void 0 && (g = n(y) ? y : t(o[u + 1]) ? [] : {});
      }
      e(v, m, g), v = v[m];
    }
    return i;
  }
  return Fo = s, Fo;
}
var Mo, Jh;
function Kb() {
  if (Jh) return Mo;
  Jh = 1;
  var e = Yt(), r = Gb(), t = Qt();
  function n(a, s, i) {
    for (var o = -1, l = s.length, c = {}; ++o < l; ) {
      var u = s[o], f = e(a, u);
      i(f, u) && r(c, t(u, a), f);
    }
    return c;
  }
  return Mo = n, Mo;
}
var Lo, Xh;
function Vb() {
  if (Xh) return Lo;
  Xh = 1;
  var e = Kb(), r = qg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Lo = t, Lo;
}
var jo, Zh;
function Hb() {
  if (Zh) return jo;
  Zh = 1;
  var e = Ug(), r = Ag(), t = Og();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return jo = n, jo;
}
var zo, ep;
function Wb() {
  if (ep) return zo;
  ep = 1;
  var e = Vb(), r = Hb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return zo = t, zo;
}
var Bo, rp;
function Qb() {
  if (rp) return Bo;
  rp = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), c = Array(l); l--; )
      c[i ? l : ++o] = n, n += s;
    return c;
  }
  return Bo = t, Bo;
}
var Uo, tp;
function Yb() {
  if (tp) return Uo;
  tp = 1;
  var e = Qb(), r = Xt(), t = Bg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Uo = n, Uo;
}
var Go, np;
function Jb() {
  if (np) return Go;
  np = 1;
  var e = Yb(), r = e();
  return Go = r, Go;
}
var Ko, ap;
function Xb() {
  if (ap) return Ko;
  ap = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ko = e, Ko;
}
var Vo, ip;
function Zb() {
  if (ip) return Vo;
  ip = 1;
  var e = Xr();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, s = t === null, i = t === t, o = e(t), l = n !== void 0, c = n === null, u = n === n, f = e(n);
      if (!c && !f && !o && t > n || o && l && u && !c && !f || s && l && u || !a && u || !i)
        return 1;
      if (!s && !o && !f && t < n || f && a && i && !s && !o || c && a && i || !l && i || !u)
        return -1;
    }
    return 0;
  }
  return Vo = r, Vo;
}
var Ho, sp;
function e_() {
  if (sp) return Ho;
  sp = 1;
  var e = Zb();
  function r(t, n, a) {
    for (var s = -1, i = t.criteria, o = n.criteria, l = i.length, c = a.length; ++s < l; ) {
      var u = e(i[s], o[s]);
      if (u) {
        if (s >= c)
          return u;
        var f = a[s];
        return u * (f == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Ho = r, Ho;
}
var Wo, op;
function r_() {
  if (op) return Wo;
  op = 1;
  var e = Wt(), r = Yt(), t = Tr(), n = kg(), a = Xb(), s = Gt(), i = e_(), o = Ur(), l = ze();
  function c(u, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(y) {
        return r(y, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var m = n(u, function(g, y, k) {
      var E = e(f, function(L) {
        return L(g);
      });
      return { criteria: E, index: ++v, value: g };
    });
    return a(m, function(g, y) {
      return i(g, y, p);
    });
  }
  return Wo = c, Wo;
}
var Qo, lp;
function t_() {
  if (lp) return Qo;
  lp = 1;
  var e = Nl(), r = r_(), t = Jt(), n = Xt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Qo = a, Qo;
}
var Yo, up;
function n_() {
  if (up) return Yo;
  up = 1;
  var e = Ig(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Yo = t, Yo;
}
var Jo, cp;
function a_() {
  if (cp) return Jo;
  cp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return Jo = e, Jo;
}
var Xo, dp;
function i_() {
  if (dp) return Xo;
  dp = 1;
  var e = Bt(), r = a_();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Xo = t, Xo;
}
var Ot;
if (typeof bl == "function")
  try {
    Ot = {
      cloneDeep: wb(),
      constant: kl(),
      defaults: Ib(),
      each: gg(),
      filter: Eg(),
      find: kb(),
      flatten: Ug(),
      forEach: pg(),
      forIn: Rb(),
      has: Tg(),
      isUndefined: xg(),
      last: Pb(),
      map: Rg(),
      mapValues: Ab(),
      max: Nb(),
      merge: jb(),
      min: zb(),
      minBy: Bb(),
      now: Ub(),
      pick: Wb(),
      range: Jb(),
      reduce: Pg(),
      sortBy: t_(),
      uniqueId: n_(),
      values: $g(),
      zipObject: i_()
    };
  } catch {
  }
Ot || (Ot = window._);
var De = Ot, s_ = Zt;
function Zt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Zt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Hg(r), r;
};
Zt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Hg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Zt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, o_)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Hg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function o_(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Ir = De, l_ = vr.Graph, u_ = s_, c_ = f_, d_ = Ir.constant(1);
function f_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = p_(e, r || d_), n = h_(t.graph, t.buckets, t.zeroIdx);
  return Ir.flatten(Ir.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function h_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Zo(e, r, t, i);
    for (; i = a.dequeue(); )
      Zo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Zo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Zo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return Ir.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, gl(r, t, l);
  }), Ir.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, c = e.node(l);
    c.in -= o, gl(r, t, c);
  }), e.removeNode(n.v), s;
}
function p_(e, r) {
  var t = new l_(), n = 0, a = 0;
  Ir.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Ir.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, c = r(o), u = l + c;
    t.setEdge(o.v, o.w, u), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = Ir.range(a + n + 3).map(function() {
    return new u_();
  }), i = n + 1;
  return Ir.forEach(t.nodes(), function(o) {
    gl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function gl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Lr = De, g_ = c_, v_ = {
  run: m_,
  undo: b_
};
function m_(e) {
  var r = e.graph().acyclicer === "greedy" ? g_(e, t(e)) : y_(e);
  Lr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Lr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function y_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Lr.has(n, s) || (n[s] = !0, t[s] = !0, Lr.forEach(e.outEdges(s), function(i) {
      Lr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Lr.forEach(e.nodes(), a), r;
}
function b_(e) {
  Lr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var Se = De, Wg = vr.Graph, nr = {
  addDummyNode: Qg,
  simplify: __,
  asNonCompoundGraph: w_,
  successorWeights: I_,
  predecessorWeights: C_,
  intersectRect: q_,
  buildLayerMatrix: S_,
  normalizeRanks: E_,
  removeEmptyRanks: T_,
  addBorderNode: x_,
  maxRank: Yg,
  partition: k_,
  time: R_,
  notime: P_
};
function Qg(e, r, t, n) {
  var a;
  do
    a = Se.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function __(e) {
  var r = new Wg().setGraph(e.graph());
  return Se.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), Se.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function w_(e) {
  var r = new Wg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Se.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Se.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function I_(e) {
  var r = Se.map(e.nodes(), function(t) {
    var n = {};
    return Se.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Se.zipObject(e.nodes(), r);
}
function C_(e) {
  var r = Se.map(e.nodes(), function(t) {
    var n = {};
    return Se.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Se.zipObject(e.nodes(), r);
}
function q_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, c = o) : (a < 0 && (i = -i), l = i, c = i * s / a), { x: t + l, y: n + c };
}
function S_(e) {
  var r = Se.map(Se.range(Yg(e) + 1), function() {
    return [];
  });
  return Se.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Se.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function E_(e) {
  var r = Se.min(Se.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Se.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Se.has(n, "rank") && (n.rank -= r);
  });
}
function T_(e) {
  var r = Se.min(Se.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  Se.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  Se.forEach(t, function(s, i) {
    Se.isUndefined(s) && i % a !== 0 ? --n : n && Se.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function x_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Qg(e, "border", a, r);
}
function Yg(e) {
  return Se.max(Se.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!Se.isUndefined(t))
      return t;
  }));
}
function k_(e, r) {
  var t = { lhs: [], rhs: [] };
  return Se.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function R_(e, r) {
  var t = Se.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Se.now() - t) + "ms");
  }
}
function P_(e, r) {
  return r();
}
var Jg = De, A_ = nr, O_ = {
  run: N_,
  undo: $_
};
function N_(e) {
  e.graph().dummyChains = [], Jg.forEach(e.edges(), function(r) {
    D_(e, r);
  });
}
function D_(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, s = e.node(a).rank, i = r.name, o = e.edge(r), l = o.labelRank;
  if (s !== n + 1) {
    e.removeEdge(r);
    var c, u, f;
    for (f = 0, ++n; n < s; ++f, ++n)
      o.points = [], u = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, c = A_.addDummyNode(e, "edge", u, "_d"), n === l && (u.width = o.width, u.height = o.height, u.dummy = "edge-label", u.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function $_(e) {
  Jg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Et = De, en = {
  longestPath: F_,
  slack: M_
};
function F_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (Et.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = Et.min(Et.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  Et.forEach(e.sources(), t);
}
function M_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Nt = De, L_ = vr.Graph, Dt = en.slack, Xg = j_;
function j_(e) {
  var r = new L_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; z_(r, e) < n; )
    a = B_(r, e), s = r.hasNode(a.v) ? Dt(e, a) : -Dt(e, a), U_(r, e, s);
  return r;
}
function z_(e, r) {
  function t(n) {
    Nt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Dt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Nt.forEach(e.nodes(), t), e.nodeCount();
}
function B_(e, r) {
  return Nt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Dt(r, t);
  });
}
function U_(e, r, t) {
  Nt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var Sr = De, G_ = Xg, K_ = en.slack, V_ = en.longestPath, H_ = vr.alg.preorder, W_ = vr.alg.postorder, Q_ = nr.simplify, Y_ = Gr;
Gr.initLowLimValues = Ml;
Gr.initCutValues = Fl;
Gr.calcCutValue = Zg;
Gr.leaveEdge = rv;
Gr.enterEdge = tv;
Gr.exchangeEdges = nv;
function Gr(e) {
  e = Q_(e), V_(e);
  var r = G_(e);
  Ml(r), Fl(r, e);
  for (var t, n; t = rv(r); )
    n = tv(r, e, t), nv(r, e, t, n);
}
function Fl(e, r) {
  var t = W_(e, e.nodes());
  t = t.slice(0, t.length - 1), Sr.forEach(t, function(n) {
    J_(e, r, n);
  });
}
function J_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Zg(e, r, t);
}
function Zg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, Sr.forEach(r.nodeEdges(t), function(l) {
    var c = l.v === t, u = c ? l.w : l.v;
    if (u !== a) {
      var f = c === s, p = r.edge(l).weight;
      if (o += f ? p : -p, Z_(e, t, u)) {
        var v = e.edge(t, u).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Ml(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), ev(e, {}, 1, r);
}
function ev(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, Sr.forEach(e.neighbors(n), function(o) {
    Sr.has(r, o) || (t = ev(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function rv(e) {
  return Sr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function tv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var c = Sr.filter(r.edges(), function(u) {
    return l === fp(e, e.node(u.v), o) && l !== fp(e, e.node(u.w), o);
  });
  return Sr.minBy(c, function(u) {
    return K_(r, u);
  });
}
function nv(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Ml(e), Fl(e, r), X_(e, r);
}
function X_(e, r) {
  var t = Sr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = H_(e, t);
  n = n.slice(1), Sr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function Z_(e, r, t) {
  return e.hasEdge(r, t);
}
function fp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var ew = en, av = ew.longestPath, rw = Xg, tw = Y_, nw = aw;
function aw(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      hp(e);
      break;
    case "tight-tree":
      sw(e);
      break;
    case "longest-path":
      iw(e);
      break;
    default:
      hp(e);
  }
}
var iw = av;
function sw(e) {
  av(e), rw(e);
}
function hp(e) {
  tw(e);
}
var vl = De, ow = lw;
function lw(e) {
  var r = cw(e);
  vl.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = uw(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, c = i[l], u = !0; t !== a.w; ) {
      if (n = e.node(t), u) {
        for (; (c = i[l]) !== o && e.node(c).maxRank < n.rank; )
          l++;
        c === o && (u = !1);
      }
      if (!u) {
        for (; l < i.length - 1 && e.node(c = i[l + 1]).minRank <= n.rank; )
          l++;
        c = i[l];
      }
      e.setParent(t, c), t = e.successors(t)[0];
    }
  });
}
function uw(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, c;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (c = l, l = n; (l = e.parent(l)) !== c; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: c };
}
function cw(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    vl.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return vl.forEach(e.children(), n), r;
}
var Cr = De, ml = nr, dw = {
  run: fw,
  cleanup: gw
};
function fw(e) {
  var r = ml.addDummyNode(e, "root", {}, "_root"), t = hw(e), n = Cr.max(Cr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, Cr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = pw(e) + 1;
  Cr.forEach(e.children(), function(i) {
    iv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function iv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = ml.addBorderNode(e, "_bt"), c = ml.addBorderNode(e, "_bb"), u = e.node(i);
  e.setParent(l, i), u.borderTop = l, e.setParent(c, i), u.borderBottom = c, Cr.forEach(o, function(f) {
    iv(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, m = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, y = v !== m ? 1 : a - s[i] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    }), e.setEdge(m, c, {
      weight: g,
      minlen: y,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, l, { weight: 0, minlen: a + s[i] });
}
function hw(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && Cr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return Cr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function pw(e) {
  return Cr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function gw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Cr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var el = De, vw = nr, mw = yw;
function yw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && el.forEach(n, r), el.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        pp(e, "borderLeft", "_bl", t, a, s), pp(e, "borderRight", "_br", t, a, s);
    }
  }
  el.forEach(e.children(), r);
}
function pp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = vw.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var yr = De, bw = {
  adjust: _w,
  undo: ww
};
function _w(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && sv(e);
}
function ww(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && Iw(e), (r === "lr" || r === "rl") && (Cw(e), sv(e));
}
function sv(e) {
  yr.forEach(e.nodes(), function(r) {
    gp(e.node(r));
  }), yr.forEach(e.edges(), function(r) {
    gp(e.edge(r));
  });
}
function gp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function Iw(e) {
  yr.forEach(e.nodes(), function(r) {
    rl(e.node(r));
  }), yr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    yr.forEach(t.points, rl), yr.has(t, "y") && rl(t);
  });
}
function rl(e) {
  e.y = -e.y;
}
function Cw(e) {
  yr.forEach(e.nodes(), function(r) {
    tl(e.node(r));
  }), yr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    yr.forEach(t.points, tl), yr.has(t, "x") && tl(t);
  });
}
function tl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var wr = De, qw = Sw;
function Sw(e) {
  var r = {}, t = wr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = wr.max(wr.map(t, function(o) {
    return e.node(o).rank;
  })), a = wr.map(wr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!wr.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), wr.forEach(e.successors(o), s);
    }
  }
  var i = wr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return wr.forEach(i, s), a;
}
var kr = De, Ew = Tw;
function Tw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += xw(e, r[n - 1], r[n]);
  return t;
}
function xw(e, r, t) {
  for (var n = kr.zipObject(
    t,
    kr.map(t, function(c, u) {
      return u;
    })
  ), a = kr.flatten(kr.map(r, function(c) {
    return kr.sortBy(kr.map(e.outEdges(c), function(u) {
      return { pos: n[u.w], weight: e.edge(u).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = kr.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return kr.forEach(a.forEach(function(c) {
    var u = c.pos + s;
    o[u] += c.weight;
    for (var f = 0; u > 0; )
      u % 2 && (f += o[u + 1]), u = u - 1 >> 1, o[u] += c.weight;
    l += c.weight * f;
  })), l;
}
var vp = De, kw = Rw;
function Rw(e, r) {
  return vp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = vp.reduce(n, function(s, i) {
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
var or = De, Pw = Aw;
function Aw(e, r) {
  var t = {};
  or.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    or.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), or.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !or.isUndefined(s) && !or.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = or.filter(t, function(a) {
    return !a.indegree;
  });
  return Ow(n);
}
function Ow(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (or.isUndefined(i.barycenter) || or.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Nw(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), or.forEach(a.in.reverse(), t(a)), or.forEach(a.out, n(a));
  }
  return or.map(
    or.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return or.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Nw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var lt = De, Dw = nr, $w = Fw;
function Fw(e, r) {
  var t = Dw.partition(e, function(u) {
    return lt.has(u, "barycenter");
  }), n = t.lhs, a = lt.sortBy(t.rhs, function(u) {
    return -u.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(Mw(!!r)), l = mp(s, a, l), lt.forEach(n, function(u) {
    l += u.vs.length, s.push(u.vs), i += u.barycenter * u.weight, o += u.weight, l = mp(s, a, l);
  });
  var c = { vs: lt.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function mp(e, r, t) {
  for (var n; r.length && (n = lt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Mw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Pr = De, Lw = kw, jw = Pw, zw = $w, Bw = ov;
function ov(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Pr.filter(a, function(m) {
    return m !== i && m !== o;
  }));
  var c = Lw(e, a);
  Pr.forEach(c, function(m) {
    if (e.children(m.v).length) {
      var g = ov(e, m.v, t, n);
      l[m.v] = g, Pr.has(g, "barycenter") && Gw(m, g);
    }
  });
  var u = jw(c, t);
  Uw(u, l);
  var f = zw(u, n);
  if (i && (f.vs = Pr.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Pr.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function Uw(e, r) {
  Pr.forEach(e, function(t) {
    t.vs = Pr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Gw(e, r) {
  Pr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ut = De, Kw = vr.Graph, Vw = Hw;
function Hw(e, r, t) {
  var n = Ww(e), a = new Kw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ut.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ut.forEach(e[t](s), function(l) {
      var c = l.v === s ? l.w : l.v, u = a.edge(c, s), f = ut.isUndefined(u) ? 0 : u.weight;
      a.setEdge(c, s, { weight: e.edge(l).weight + f });
    }), ut.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Ww(e) {
  for (var r; e.hasNode(r = ut.uniqueId("_root")); ) ;
  return r;
}
var Qw = De, Yw = Jw;
function Jw(e, r, t) {
  var n = {}, a;
  Qw.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Or = De, Xw = qw, Zw = Ew, e1 = Bw, r1 = Vw, t1 = Yw, n1 = vr.Graph, yp = nr, a1 = i1;
function i1(e) {
  var r = yp.maxRank(e), t = bp(e, Or.range(1, r + 1), "inEdges"), n = bp(e, Or.range(r - 1, -1, -1), "outEdges"), a = Xw(e);
  _p(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    s1(o % 2 ? t : n, o % 4 >= 2), a = yp.buildLayerMatrix(e);
    var c = Zw(e, a);
    c < s && (l = 0, i = Or.cloneDeep(a), s = c);
  }
  _p(e, i);
}
function bp(e, r, t) {
  return Or.map(r, function(n) {
    return r1(e, n, t);
  });
}
function s1(e, r) {
  var t = new n1();
  Or.forEach(e, function(n) {
    var a = n.graph().root, s = e1(n, a, t, r);
    Or.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), t1(n, t, s.vs);
  });
}
function _p(e, r) {
  Or.forEach(r, function(t) {
    Or.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ue = De, o1 = vr.Graph, l1 = nr, u1 = {
  positionX: _1
};
function c1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, c = ue.last(s);
    return ue.forEach(s, function(u, f) {
      var p = f1(e, u), v = p ? e.node(p).order : l;
      (p || u === c) && (ue.forEach(s.slice(o, f + 1), function(m) {
        ue.forEach(e.predecessors(m), function(g) {
          var y = e.node(g), k = y.order;
          (k < i || v < k) && !(y.dummy && e.node(m).dummy) && lv(t, g, m);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return ue.reduce(r, n), t;
}
function d1(e, r) {
  var t = {};
  function n(s, i, o, l, c) {
    var u;
    ue.forEach(ue.range(i, o), function(f) {
      u = s[f], e.node(u).dummy && ue.forEach(e.predecessors(u), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > c) && lv(t, p, u);
      });
    });
  }
  function a(s, i) {
    var o = -1, l, c = 0;
    return ue.forEach(i, function(u, f) {
      if (e.node(u).dummy === "border") {
        var p = e.predecessors(u);
        p.length && (l = e.node(p[0]).order, n(i, c, f, o, l), c = f, o = l);
      }
      n(i, c, i.length, l, s.length);
    }), i;
  }
  return ue.reduce(r, a), t;
}
function f1(e, r) {
  if (e.node(r).dummy)
    return ue.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function lv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function h1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ue.has(e[r], t);
}
function p1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return ue.forEach(r, function(o) {
    ue.forEach(o, function(l, c) {
      a[l] = l, s[l] = l, i[l] = c;
    });
  }), ue.forEach(r, function(o) {
    var l = -1;
    ue.forEach(o, function(c) {
      var u = n(c);
      if (u.length) {
        u = ue.sortBy(u, function(g) {
          return i[g];
        });
        for (var f = (u.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var m = u[p];
          s[c] === c && l < i[m] && !h1(t, c, m) && (s[m] = c, s[c] = a[c] = a[m], l = i[m]);
        }
      }
    });
  }), { root: a, align: s };
}
function g1(e, r, t, n, a) {
  var s = {}, i = v1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = i.nodes(), m = v.pop(), g = {}; m; )
      g[m] ? f(m) : (g[m] = !0, v.push(m), v = v.concat(p(m))), m = v.pop();
  }
  function c(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function u(f) {
    var p = i.outEdges(f).reduce(function(m, g) {
      return Math.min(m, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return l(c, i.predecessors.bind(i)), l(u, i.successors.bind(i)), ue.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function v1(e, r, t, n) {
  var a = new o1(), s = e.graph(), i = w1(s.nodesep, s.edgesep, n);
  return ue.forEach(r, function(o) {
    var l;
    ue.forEach(o, function(c) {
      var u = t[c];
      if (a.setNode(u), l) {
        var f = t[l], p = a.edge(f, u);
        a.setEdge(f, u, Math.max(i(e, c, l), p || 0));
      }
      l = c;
    });
  }), a;
}
function m1(e, r) {
  return ue.minBy(ue.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ue.forIn(t, function(s, i) {
      var o = I1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function y1(e, r) {
  var t = ue.values(r), n = ue.min(t), a = ue.max(t);
  ue.forEach(["u", "d"], function(s) {
    ue.forEach(["l", "r"], function(i) {
      var o = s + i, l = e[o], c;
      if (l !== r) {
        var u = ue.values(l);
        c = i === "l" ? n - ue.min(u) : a - ue.max(u), c && (e[o] = ue.mapValues(l, function(f) {
          return f + c;
        }));
      }
    });
  });
}
function b1(e, r) {
  return ue.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ue.sortBy(ue.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function _1(e) {
  var r = l1.buildLayerMatrix(e), t = ue.merge(
    c1(e, r),
    d1(e, r)
  ), n = {}, a;
  ue.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : ue.values(r).reverse(), ue.forEach(["l", "r"], function(o) {
      o === "r" && (a = ue.map(a, function(f) {
        return ue.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), c = p1(e, a, t, l), u = g1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (u = ue.mapValues(u, function(f) {
        return -f;
      })), n[i + o] = u;
    });
  });
  var s = m1(e, n);
  return y1(n, s), b1(n, e.graph().align);
}
function w1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), l = 0, c;
    if (l += i.width / 2, ue.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (l += t ? c : -c), c = 0, l += (i.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, ue.has(o, "labelpos"))
      switch (o.labelpos.toLowerCase()) {
        case "l":
          c = o.width / 2;
          break;
        case "r":
          c = -o.width / 2;
          break;
      }
    return c && (l += t ? c : -c), c = 0, l;
  };
}
function I1(e, r) {
  return e.node(r).width;
}
var ct = De, uv = nr, C1 = u1.positionX, q1 = S1;
function S1(e) {
  e = uv.asNonCompoundGraph(e), E1(e), ct.forEach(C1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function E1(e) {
  var r = uv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ct.forEach(r, function(a) {
    var s = ct.max(ct.map(a, function(i) {
      return e.node(i).height;
    }));
    ct.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var pe = De, wp = v_, Ip = O_, T1 = nw, x1 = nr.normalizeRanks, k1 = ow, R1 = nr.removeEmptyRanks, Cp = dw, P1 = mw, qp = bw, A1 = a1, O1 = q1, Nr = nr, N1 = vr.Graph, D1 = $1;
function $1(e, r) {
  var t = r && r.debugTiming ? Nr.time : Nr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return H1(e);
    });
    t("  runLayout", function() {
      F1(n, t);
    }), t("  updateInputGraph", function() {
      M1(e, n);
    });
  });
}
function F1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    W1(e);
  }), r("    removeSelfEdges", function() {
    nI(e);
  }), r("    acyclic", function() {
    wp.run(e);
  }), r("    nestingGraph.run", function() {
    Cp.run(e);
  }), r("    rank", function() {
    T1(Nr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Q1(e);
  }), r("    removeEmptyRanks", function() {
    R1(e);
  }), r("    nestingGraph.cleanup", function() {
    Cp.cleanup(e);
  }), r("    normalizeRanks", function() {
    x1(e);
  }), r("    assignRankMinMax", function() {
    Y1(e);
  }), r("    removeEdgeLabelProxies", function() {
    J1(e);
  }), r("    normalize.run", function() {
    Ip.run(e);
  }), r("    parentDummyChains", function() {
    k1(e);
  }), r("    addBorderSegments", function() {
    P1(e);
  }), r("    order", function() {
    A1(e);
  }), r("    insertSelfEdges", function() {
    aI(e);
  }), r("    adjustCoordinateSystem", function() {
    qp.adjust(e);
  }), r("    position", function() {
    O1(e);
  }), r("    positionSelfEdges", function() {
    iI(e);
  }), r("    removeBorderNodes", function() {
    tI(e);
  }), r("    normalize.undo", function() {
    Ip.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    eI(e);
  }), r("    undoCoordinateSystem", function() {
    qp.undo(e);
  }), r("    translateGraph", function() {
    X1(e);
  }), r("    assignNodeIntersects", function() {
    Z1(e);
  }), r("    reversePoints", function() {
    rI(e);
  }), r("    acyclic.undo", function() {
    wp.undo(e);
  });
}
function M1(e, r) {
  pe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), pe.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, pe.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var L1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], j1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, z1 = ["acyclicer", "ranker", "rankdir", "align"], B1 = ["width", "height"], U1 = { width: 0, height: 0 }, G1 = ["minlen", "weight", "width", "height", "labeloffset"], K1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, V1 = ["labelpos"];
function H1(e) {
  var r = new N1({ multigraph: !0, compound: !0 }), t = al(e.graph());
  return r.setGraph(pe.merge(
    {},
    j1,
    nl(t, L1),
    pe.pick(t, z1)
  )), pe.forEach(e.nodes(), function(n) {
    var a = al(e.node(n));
    r.setNode(n, pe.defaults(nl(a, B1), U1)), r.setParent(n, e.parent(n));
  }), pe.forEach(e.edges(), function(n) {
    var a = al(e.edge(n));
    r.setEdge(n, pe.merge(
      {},
      K1,
      nl(a, G1),
      pe.pick(a, V1)
    ));
  }), r;
}
function W1(e) {
  var r = e.graph();
  r.ranksep /= 2, pe.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Q1(e) {
  pe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Nr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function Y1(e) {
  var r = 0;
  pe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = pe.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function J1(e) {
  pe.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function X1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(c) {
    var u = c.x, f = c.y, p = c.width, v = c.height;
    r = Math.min(r, u - p / 2), t = Math.max(t, u + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  pe.forEach(e.nodes(), function(c) {
    l(e.node(c));
  }), pe.forEach(e.edges(), function(c) {
    var u = e.edge(c);
    pe.has(u, "x") && l(u);
  }), r -= i, n -= o, pe.forEach(e.nodes(), function(c) {
    var u = e.node(c);
    u.x -= r, u.y -= n;
  }), pe.forEach(e.edges(), function(c) {
    var u = e.edge(c);
    pe.forEach(u.points, function(f) {
      f.x -= r, f.y -= n;
    }), pe.has(u, "x") && (u.x -= r), pe.has(u, "y") && (u.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function Z1(e) {
  pe.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Nr.intersectRect(n, s)), t.points.push(Nr.intersectRect(a, i));
  });
}
function eI(e) {
  pe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (pe.has(t, "x"))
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
function rI(e) {
  pe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function tI(e) {
  pe.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(pe.last(t.borderLeft)), i = e.node(pe.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), pe.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function nI(e) {
  pe.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function aI(e) {
  var r = Nr.buildLayerMatrix(e);
  pe.forEach(r, function(t) {
    var n = 0;
    pe.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, pe.forEach(i.selfEdges, function(o) {
        Nr.addDummyNode(e, "selfedge", {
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
function iI(e) {
  pe.forEach(e.nodes(), function(r) {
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
function nl(e, r) {
  return pe.mapValues(pe.pick(e, r), Number);
}
function al(e) {
  var r = {};
  return pe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Tt = De, sI = nr, oI = vr.Graph, lI = {
  debugOrdering: uI
};
function uI(e) {
  var r = sI.buildLayerMatrix(e), t = new oI({ compound: !0, multigraph: !0 }).setGraph({});
  return Tt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), Tt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), Tt.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), Tt.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var cI = "0.8.5", dI = {
  graphlib: vr,
  layout: D1,
  debug: lI,
  util: {
    time: nr.time,
    notime: nr.notime
  },
  version: cI
};
const Sp = /* @__PURE__ */ gm(dI), ft = 148, ht = 46, Ll = 80, jl = 44;
function fI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Sp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ft, height: ht });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Sp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ft / 2), y: Math.round(a.y - ht / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const cv = (e, r) => Math.abs(e.x - r.x) < ft + Ll && Math.abs(e.y - r.y) < ht + jl;
function Ep(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => cv({ x: s, y: i }, l)) && o++ < 200; )
      s += ft + Ll, s > 2400 && (s = 80, i += ht + jl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function il(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => cv(n, s)) && a++ < 200; )
    n = { x: n.x + ft + Ll, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ht + jl });
  return n;
}
const { Header: hI, Content: pI } = xv;
function gI({ ctx: e }) {
  var Pe, Ze;
  const [r, t] = kv.useMessage(), [n, a] = I([]), [s, i] = I([]), [o, l] = I([]), [c, u] = I([]), [f, p] = I(""), [v, m] = I(!1), [g, y] = I(1), [k, E] = I(!0), [L, z] = I([]), [q, b] = I(() => kt()), [S, O] = I([]), H = S[0] ?? null, [K, B] = I(null), [ae, re] = I([]), [me, N] = I(!1), [Q, $] = I(!0), [Z, ce] = I(!1), [P, T] = I(!1), [W, qe] = I(0), ee = Ve([]), D = Ve([]), ge = Ve(null), de = Ve([]), $e = Ve(null), [J, Ie] = I(null), [Fe, Qe] = I({}), [ur, Le] = I(!1), [ye, ar] = I(!1), ve = Ve(1), Ge = Ve(e);
  Ge.current = e;
  const Ye = Ve(q.trigger);
  Ne(() => {
    Ye.current = q.trigger;
  }, [q.trigger]), Ne(() => {
    let w = !0;
    const x = Ge.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([Y, oe, ne]) => {
      var Be;
      if (!w) return;
      const ie = [];
      if (Y.status === "fulfilled" ? a(Up(Y.value)) : ie.push(`节点描述: ${String(Y.reason)}`), oe.status === "fulfilled") {
        const Ce = Vp(oe.value);
        i(Ce);
        const we = new URLSearchParams(window.location.search).get("workflowId"), xe = we && Ce.some((cr) => cr.workflowId === we) ? we : (Be = Ce[0]) == null ? void 0 : Be.workflowId;
        xe && sr(xe);
      } else ie.push(`工作流: ${String(oe.reason)}`);
      if (ne.status === "fulfilled") {
        const Ce = Gp(ne.value);
        u(Ce);
        const we = Ce.map((xe) => xe.id);
        l(we), p((xe) => xe || we[0] || "");
      } else ie.push(`资源: ${String(ne.reason)}`);
      z(ie);
      try {
        const Ce = await Ge.current.hubQuery("industrial/file-samples");
        w && Qe((Ce == null ? void 0 : Ce.data) ?? Ce ?? {});
      } catch {
      }
    }).finally(() => {
      w && E(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const ke = Rr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), ir = q.nodes.find((w) => w.id === H) ?? null, he = j((w) => {
    const x = w.filter(Boolean);
    O(x), B(null), x.length && ce(!0);
  }, []), Re = j(async (w, x, Y) => {
    N(!0);
    try {
      return await tr().api.hubCommand(w, x), r.success(Y), !0;
    } catch (oe) {
      return r.error(`${w} failed: ${oe instanceof Error ? oe.message : String(oe)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), sr = j(async (w) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), oe = (We(x) ?? []).find((Ce) => {
        const we = Ce;
        return String((we == null ? void 0 : we.workflowId) ?? "") === w;
      }), ne = oe === void 0 ? { ...kt(w), name: w } : bu(oe), ie = Ep(ne);
      b(ie), ee.current = [], D.current = [], qe((Ce) => Ce + 1), y(Number(ie.layout.lookbackDays ?? 1) || 1);
      const Be = ne.nodes.map((Ce) => /^n(\d+)$/.exec(Ce.id)).filter(Boolean).reduce((Ce, we) => Math.max(Ce, Number(we[1])), 0);
      ve.current = Be + 1, O([]), B(null), Ie(null), ce(!1), re([]), T(!1);
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  Ne(() => {
    q.workflowId && re(vu(q, ke, new Set(c.map((w) => w.id))));
  }, [ke, q, c]);
  const hr = j(async () => {
    try {
      const w = um(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      Ie(w);
    } catch {
    }
  }, [e]), $r = j(async () => {
    var Y;
    const w = new Set(q.resourceReferences ?? []);
    for (const oe of q.nodes)
      for (const ne of ["resourceId", "targetResourceId"]) {
        const ie = (Y = oe.config) == null ? void 0 : Y[ne];
        typeof ie == "string" && ie.trim() && w.add(ie.trim());
      }
    const x = {
      ...q,
      trigger: Ye.current,
      resourceReferences: [...w],
      layout: { ...q.layout, lookbackDays: g }
    };
    await Re("industrial/save-workflow", x, "已保存") && (b(x), T(!1));
  }, [Re, q, g]), Fr = j(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Re("industrial/publish-workflow", { workflowId: q.workflowId }, "已发布") && await hr();
  }, [Re, q.workflowId, P, r, hr]), te = j(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Re(
      "industrial/run-workflow",
      { workflowId: q.workflowId, resourceId: f },
      "采集已启动"
    ) && await hr();
  }, [Re, q.workflowId, P, r, hr, f]), se = j((w) => {
    w !== q && (ee.current.length >= 50 && ee.current.shift(), ee.current.push(q), D.current = [], qe((x) => x + 1), b(w), T(!0));
  }, [q]), Ke = j(() => {
    const w = ee.current.pop();
    w && (D.current.push(q), b(w), T(!0), qe((x) => x + 1));
  }, [q]), mr = j(() => {
    const w = D.current.pop();
    w && (ee.current.push(q), b(w), T(!0), qe((x) => x + 1));
  }, [q]), _r = j(() => {
    if (K) {
      const w = q.edges.findIndex((x) => Mp(x) === K);
      w >= 0 && se(un(q, w)), B(null);
      return;
    }
    S.length && (se(S.reduce((w, x) => ln(w, x), q)), he([]));
  }, [se, q, he, K, S]), Je = j((w) => {
    const x = w === "duplicate" ? q.nodes.filter((ne) => S.includes(ne.id)) : de.current;
    if (!x.length) return;
    let Y = q;
    const oe = [];
    for (const ne of x) {
      const ie = pr(ke, ne.type);
      if (!ie) continue;
      const Be = `n${ve.current++}`, Ce = il(Y, ne.x + 40, ne.y + 40);
      Y = { ...Y, nodes: [
        ...Y.nodes,
        { ...on(ie, Be, Ce.x, Ce.y), config: { ...ne.config } }
      ] }, oe.push(Be);
    }
    oe.length && (se(Y), he(oe));
  }, [ke, se, q, he, S]);
  Ne(() => {
    const w = (x) => {
      const Y = x.target;
      if (Y && /INPUT|TEXTAREA|SELECT/.test(Y.tagName)) return;
      const oe = x.key.toLowerCase(), ne = x.ctrlKey || x.metaKey;
      if (ne && oe === "z") {
        x.preventDefault(), x.shiftKey ? mr() : Ke();
        return;
      }
      if (ne && oe === "y") {
        x.preventDefault(), mr();
        return;
      }
      if (x.key === "Escape") {
        he([]), B(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), _r();
        return;
      }
      if (ne && oe === "a") {
        x.preventDefault(), he(q.nodes.map((ie) => ie.id));
        return;
      }
      if (ne && oe === "c") {
        de.current = q.nodes.filter((ie) => S.includes(ie.id));
        return;
      }
      if (ne && oe === "d") {
        x.preventDefault(), Je("duplicate");
        return;
      }
      if (ne && oe === "v") {
        x.preventDefault(), Je("paste");
        return;
      }
      if (S.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const ie = ne ? 10 : 1, Be = x.key === "ArrowLeft" ? -ie : x.key === "ArrowRight" ? ie : 0, Ce = x.key === "ArrowUp" ? -ie : x.key === "ArrowDown" ? ie : 0, we = Object.fromEntries(q.nodes.filter((xe) => S.includes(xe.id)).map((xe) => [xe.id, { x: xe.x + Be, y: xe.y + Ce }]));
        se(cn(q, we));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Je, se, q, _r, mr, he, S, Ke]);
  const Xe = j(() => {
    var x, Y;
    const w = J == null ? void 0 : J.nodes.find((oe) => !!oe.error || /fail|error|interrupted/i.test(oe.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!q.nodes.some((oe) => oe.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (Y = (x = ge.current) == null ? void 0 : x.focusElement) == null || Y.call(x, w.nodeId), he([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [q.nodes, J, r, he]), bt = j(() => {
    se(fI(q)), requestAnimationFrame(() => {
      var w, x;
      return (x = (w = ge.current) == null ? void 0 : w.fitView) == null ? void 0 : x.call(w, { when: "always" });
    });
  }, [se, q]), xr = j((w, x, Y) => {
    const oe = pr(ke, w);
    if (!oe) return;
    const ne = `n${ve.current++}`, ie = il(q, x, Y);
    se({ ...q, nodes: [...q.nodes, on(oe, ne, ie.x, ie.y)] }), he([ne]), re([]);
  }, [ke, se, q, he]), rn = j((w) => {
    const x = ve.current - 1;
    xr(w, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [xr]), Mr = j((w, x) => {
    const Y = q.nodes.find((cr) => cr.id === w), oe = q.nodes.find((cr) => cr.id === x);
    if (!Y || !oe)
      return r.warning("连线失败：端点不在画布上"), null;
    const ne = pr(ke, Y.type), ie = pr(ke, oe.type);
    if (!ne || !ie) return null;
    let Be = Y, Ce = oe, we = Ct(ne, ie);
    if (!we) {
      const cr = Ct(ie, ne);
      if (!cr)
        return r.warning(`端口类型不兼容：${ne.name} → ${ie.name}`), null;
      Be = oe, Ce = Y, we = cr;
    }
    const xe = Mv(q, {
      source: Be.id,
      sourcePort: we.sourcePort,
      target: Ce.id,
      targetPort: we.targetPort
    }, ke);
    return xe.issue ? (r.warning(`${xe.issue.code}: ${xe.issue.message}`), re((cr) => [...cr, xe.issue]), null) : xe.definition === q ? (r.info("这条连线已经存在"), null) : (se(xe.definition), we);
  }, [ke, se, q, r]), tn = j(() => {
    const w = vu(q, ke, new Set(o));
    re(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), ce(!0));
  }, [q, ke, o, r]), Zr = j((w) => {
    se(ln(q, w)), S.includes(w) && he(S.filter((x) => x !== w));
  }, [se, q, he, S]), nn = j((w) => {
    const x = q.nodes.find((ie) => ie.id === w);
    if (!x) return;
    const Y = pr(ke, x.type);
    if (!Y) return;
    const oe = `n${ve.current++}`, ne = il(q, x.x + 40, x.y + 40);
    se({ ...q, nodes: [
      ...q.nodes,
      { ...on(Y, oe, ne.x, ne.y), config: { ...x.config } }
    ] }), he([oe]);
  }, [ke, se, q, he]), _t = j((w) => {
    const x = q.edges.findIndex((Y) => `e:${Y.source}:${Y.sourcePort}>${Y.target}:${Y.targetPort}` === w);
    x >= 0 && se(un(q, x));
  }, [se, q]), fe = j((w, x) => {
    const Y = q.nodes.find((we) => we.id === x.source), oe = q.nodes.find((we) => we.id === x.target), ne = Y && pr(ke, Y.type), ie = oe && pr(ke, oe.type);
    if (!ne || !ie) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Be = x;
    const Ce = Ct(ne, ie);
    if (Ce)
      Be = { ...x, sourcePort: Ce.sourcePort, targetPort: Ce.targetPort };
    else {
      const we = Ct(ie, ne);
      if (!we) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Be = {
        source: x.target,
        sourcePort: we.sourcePort,
        target: x.source,
        targetPort: we.targetPort
      };
    }
    if (q.edges.some((we, xe) => xe !== w && zp(we, Be))) {
      r.info("这条连线已经存在");
      return;
    }
    se({
      ...q,
      edges: q.edges.map((we, xe) => xe === w ? Be : we)
    });
  }, [ke, se, q, r]), rr = j(() => {
    if (S.length < 2) return;
    const w = q.nodes.find((x) => x.id === H);
    w && se(cn(
      q,
      Object.fromEntries(S.map((x) => [x, { x: w.x, y: w.y }]))
    ));
  }, [se, q, H, S]), Ee = j(() => {
    const w = {
      ...q,
      trigger: Ye.current,
      resourceReferences: q.resourceReferences ?? [],
      layout: { ...q.layout, lookbackDays: g }
    }, x = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), Y = document.createElement("a");
    Y.href = x, Y.download = `${q.workflowId || "workflow"}.json`, Y.click(), URL.revokeObjectURL(x), r.success("设计图 JSON 已导出");
  }, [g, q, r]), Kr = j(async (w) => {
    if (w)
      try {
        const x = Ep(bu(JSON.parse(await w.text())));
        Ye.current = x.trigger, b(x), ee.current = [], D.current = [], qe((Y) => Y + 1), y(Number(x.layout.lookbackDays ?? 1) || 1), he([]), B(null), re([]), T(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, he]);
  return k ? /* @__PURE__ */ d(Dp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ C("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ C(hI, { className: "industrial-header", children: [
      /* @__PURE__ */ C("div", { className: "industrial-title", children: [
        /* @__PURE__ */ d(
          A,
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
        /* @__PURE__ */ d(M.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ d(M.Text, { type: "secondary", children: q.name || q.workflowId }),
        P && /* @__PURE__ */ d(lr, { color: "orange", children: "未保存" }),
        J && /* @__PURE__ */ d(lr, { color: J.error ? "error" : "success", children: J.status })
      ] }),
      /* @__PURE__ */ C("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Q,
            onClick: () => $((w) => !w),
            children: Q ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => ce((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ d(A, { size: "small", "data-testid": "open-trigger", onClick: () => Le(!0), children: "触发器" }),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ar(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: ee.current.length === 0,
            onClick: Ke,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: D.current.length === 0,
            onClick: mr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: S.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: rr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(J != null && J.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Xe,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ d(A, { size: "small", "data-testid": "designer-auto-layout", onClick: bt, children: "自动布局" }),
        /* @__PURE__ */ d(A, { size: "small", "data-testid": "designer-export", onClick: Ee, children: "导出图" }),
        /* @__PURE__ */ d(A, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = $e.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ d(
          "input",
          {
            ref: $e,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var x;
              Kr((x = w.target.files) == null ? void 0 : x[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ d(
          Tv,
          {
            open: v,
            onOpenChange: m,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ d(
                    A,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, x;
                        (x = (w = ge.current) == null ? void 0 : w.fitView) == null || x.call(w, { when: "always" }), m(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ d(
                    A,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, x;
                        (x = (w = ge.current) == null ? void 0 : w.fitCenter) == null || x.call(w), m(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ d(A, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ d("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ C(G, { size: 4, children: [
          /* @__PURE__ */ d(A, { size: "small", loading: me, onClick: () => void $r(), children: "保存" }),
          /* @__PURE__ */ d(A, { size: "small", onClick: tn, children: "校验" }),
          /* @__PURE__ */ d(A, { size: "small", loading: me, onClick: () => void Fr(), children: "发布" }),
          /* @__PURE__ */ d(A, { size: "small", type: "primary", loading: me, onClick: () => void te(), children: "运行" })
        ] }),
        /* @__PURE__ */ d(
          be,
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
          Vr,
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
    /* @__PURE__ */ C(pI, { className: `industrial-body${Q ? "" : " industrial-body--collapsed"}`, children: [
      Q ? /* @__PURE__ */ C("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ d(
          be,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: q.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void sr(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ d($v, { descriptors: n, loading: !1, onAdd: rn })
      ] }) : /* @__PURE__ */ d("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ d(A, { type: "text", size: "small", onClick: () => $(!0), children: "节点库" }) }),
      /* @__PURE__ */ C("section", { className: "industrial-center", children: [
        L.length > 0 && /* @__PURE__ */ d(
          Me,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: L.join("；")
          }
        ),
        /* @__PURE__ */ d(
          Dv,
          {
            definition: q,
            catalog: ke,
            selectedId: H,
            selectedIds: S,
            execution: J,
            onSelect: (w) => he(w ? [w] : []),
            onDropNode: xr,
            onCreateEdge: Mr,
            onPositions: (w) => se(cn(q, w)),
            onSelectIds: (w) => he(w),
            onGraphReady: (w) => {
              ge.current = w;
            },
            onSelectEdge: (w) => B(w),
            onDeleteNodeById: Zr,
            onDuplicateNode: nn,
            onDeleteEdgeById: _t
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ C(
      Ev,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: Z,
        mask: !1,
        getContainer: !1,
        onClose: () => ce(!1),
        children: [
          J && /* @__PURE__ */ d(
            Me,
            {
              style: { marginBottom: 12 },
              type: J.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${J.status}`,
              description: /* @__PURE__ */ C(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                J.error && /* @__PURE__ */ d("span", { children: J.error }),
                J.executed.length > 0 && /* @__PURE__ */ C("span", { children: [
                  "已执行节点: ",
                  J.executed.join(", ")
                ] }),
                J.nodes.length > 0 && /* @__PURE__ */ d(
                  Ue,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: J.nodes,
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
          /* @__PURE__ */ d(
            Wv,
            {
              node: ir,
              descriptor: ir ? pr(ke, ir.type) ?? null : null,
              nodes: q.nodes,
              edges: q.edges,
              catalog: ke,
              resources: c,
              issues: ae,
              onApplyConfig: (w) => {
                H && se(jv(q, H, w));
              },
              onDeleteNode: () => {
                H && se(ln(q, H)), he([]);
              },
              onDeleteEdge: (w) => se(un(q, w)),
              onCreateEdge: (w, x) => void Mr(w, x),
              onUpdateEdge: fe,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: K,
              sampleLines: ir ? Fe[String(((Pe = ir.config) == null ? void 0 : Pe.resourceId) ?? ((Ze = ir.config) == null ? void 0 : Ze.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => he([w])
            }
          )
        ]
      }
    ),
    ur && /* @__PURE__ */ d(
      fm,
      {
        open: ur,
        onClose: () => Le(!1),
        trigger: q.trigger,
        resourceIds: o,
        workflowId: q.workflowId,
        ctx: e,
        onSave: (w) => {
          Ye.current = w, se({ ...q, trigger: w });
        }
      }
    ),
    ye && /* @__PURE__ */ d(
      pm,
      {
        open: ye,
        onClose: () => ar(!1),
        ctx: e,
        workflowId: q.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function vI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(!1), [i, o] = I(""), [l, c] = I(null), [u, f] = I(!1), p = j(async () => {
    try {
      n(Vp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    p();
  }, [p]);
  const v = j(async () => {
    var y;
    const g = i.trim();
    if (!g) {
      c("请输入工作流名称");
      return;
    }
    f(!0), c(null);
    try {
      const E = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...kt(E),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(E)}`);
    } catch (k) {
      c(k instanceof Error ? k.message : String(k));
    } finally {
      f(!1);
    }
  }, [r, p, i]), m = j((g) => {
    var y;
    (y = r.navigate) == null || y.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ d(A, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    l && /* @__PURE__ */ d(M.Text, { type: "danger", children: l }),
    /* @__PURE__ */ d(
      Ue,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ d(A, { type: "link", style: { padding: 0 }, onClick: () => m(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, y) => /* @__PURE__ */ d(
              A,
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
    /* @__PURE__ */ d(
      qr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: u,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(M.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ d(M.Text, { type: "danger", children: l })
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
  fileTable: "",
  credentialId: "",
  enabled: !0,
  config: {}
}, mI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], xt = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, Tp = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function yI(e) {
  const r = { ...e.config }, t = (n, a) => {
    r[n] = a.trim();
  };
  switch (e.type) {
    case "filesystem.local":
    case "filesystem.unc":
      t("root", e.root);
      break;
    case "sqlserver":
      t("server", e.host), t("host", e.host), t("database", e.database), t("table", e.table || "records"), t("fileTable", e.fileTable);
      break;
    case "postgresql":
    case "mysql":
      t("host", e.host), t("database", e.database), t("port", e.port), t("table", e.table || "records"), t("fileTable", e.fileTable);
      break;
    case "ftp":
      t("host", e.host), t("port", e.port || (e.config.encryption === "implicit" ? "990" : "21")), t("root", e.root), t("encryption", String(e.config.encryption ?? "explicit")), t("allowInvalidCertificate", e.config.allowInvalidCertificate === "true" ? "true" : "false");
      break;
    case "sqlite":
      t("database", e.database), t("table", e.table || "records"), t("fileTable", e.fileTable);
      break;
  }
  return r;
}
function bI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I(et), [u, f] = I(!1), [p, v] = I(null), [m, g] = I(!1), y = j(async () => {
    try {
      const [b, S, O] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(nm(b)), s(Hp(S)), o(am(O));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    y();
  }, [y]);
  const k = j((b) => {
    const S = (...O) => {
      for (const H of O) {
        const K = b.config[H];
        if (K != null && String(K).trim()) return String(K);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: xt[b.type] ?? b.provider,
      root: S("root", "path"),
      host: S("server", "host", "dataSource", "data_source"),
      database: S("database", "initialCatalog", "initial_catalog", "path"),
      port: S("port"),
      table: S("table"),
      fileTable: S("fileTable"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), f(!0);
  }, []), E = j(async () => {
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
        provider: xt[l.type] ?? "manual",
        config: yI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((S) => S.filter((O) => O.resourceId !== b)), f(!1), c(et), await y();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, l, y]), L = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await y();
  }, [r, y]), z = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await y();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, y]), q = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ C(G, { children: [
        /* @__PURE__ */ d(A, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ d(A, { type: "primary", onClick: () => {
          const b = Tp[et.type] ?? {};
          c({ ...et, ...b, provider: xt[et.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ d(
      Ue,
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
              const O = q.get(S.id);
              return O ? /* @__PURE__ */ d(M.Text, { type: O.ok ? "success" : "danger", children: O.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ C(G, { size: 4, children: [
              /* @__PURE__ */ d(A, { size: "small", onClick: () => void L(S.id), children: "测试连接" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => k(S), children: "编辑" }),
              /* @__PURE__ */ d(A, { size: "small", danger: !0, onClick: () => void z(S.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      qr,
      {
        open: u,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: m,
        onCancel: () => f(!1),
        onOk: () => void E(),
        children: /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: l.id,
              onChange: (b) => c({ ...l, id: b.target.value })
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: l.name,
              onChange: (b) => c({ ...l, name: b.target.value })
            }
          ),
          /* @__PURE__ */ d(M.Text, { children: "资源类型" }),
          /* @__PURE__ */ d(G, { wrap: !0, children: mI.map((b) => /* @__PURE__ */ d(
            A,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = Tp[b.value] ?? {};
                c({
                  ...l,
                  type: b.value,
                  provider: xt[b.value] ?? "manual",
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
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ d(
            U,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => c({ ...l, root: b.target.value })
            }
          ),
          l.type === "ftp" && /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => c({ ...l, host: b.target.value })
              }
            ),
            /* @__PURE__ */ C(G, { children: [
              /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => c({ ...l, port: b.target.value })
                }
              ),
              /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "远端目录，例如 /incoming",
                  value: l.root,
                  onChange: (b) => c({ ...l, root: b.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ d(
              be,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (b) => {
                  const S = b === "implicit" && (!l.port || l.port === "21") ? "990" : b !== "implicit" && l.port === "990" ? "21" : l.port;
                  c({
                    ...l,
                    port: S,
                    config: { ...l.config, encryption: b }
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
              dt,
              {
                "aria-label": "允许无效证书",
                checked: l.config.allowInvalidCertificate === "true",
                onChange: (b) => c({
                  ...l,
                  config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                })
              }
            ),
            /* @__PURE__ */ d(M.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ C(G, { children: [
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => c({ ...l, host: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: l.database,
                onChange: (b) => c({ ...l, database: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "端口",
                placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                value: l.port,
                onChange: (b) => c({ ...l, port: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "数据表",
                placeholder: "records",
                value: l.table,
                onChange: (b) => c({ ...l, table: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "文件登记表",
                placeholder: "laser_files（可选）",
                value: l.fileTable,
                onChange: (b) => c({ ...l, fileTable: b.target.value })
              }
            )
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ C(G, { children: [
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => c({ ...l, database: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "数据表",
                placeholder: "records",
                value: l.table,
                onChange: (b) => c({ ...l, table: b.target.value })
              }
            ),
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "文件登记表",
                placeholder: "laser_files（可选）",
                value: l.fileTable,
                onChange: (b) => c({ ...l, fileTable: b.target.value })
              }
            )
          ] }),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "凭证",
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: l.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...l, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ C(G, { children: [
            /* @__PURE__ */ d(
              dt,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => c({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ d(M.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const sl = ["username-password", "domain-account", "api-token"];
function _I({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(sl), [i, o] = I(!1), [l, c] = I(""), [u, f] = I(""), [p, v] = I(sl[0]), [m, g] = I(""), [y, k] = I(""), [E, L] = I(""), [z, q] = I(""), [b, S] = I(""), [O, H] = I(!1), [K, B] = I(null), [ae, re] = I(!1), me = j(async () => {
    try {
      n(Hp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const T = await r.hubQuery("industrial/credential-types"), W = Array.isArray(T) ? T : Array.isArray(T == null ? void 0 : T.data) ? T.data : [];
      W.length && s(W.map((qe) => qe.kind));
    } catch (T) {
      B(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    me();
  }, [me]);
  const N = j(() => {
    c(""), f(""), v(sl[0]), g(""), k(""), L(""), q(""), S(""), H(!1), B(null);
  }, []), Q = j(() => {
    N(), o(!0);
  }, [N]), $ = j((T) => {
    N(), c(T.id), f(T.name), a.includes(T.kind) && v(T.kind), H(!0), o(!0);
  }, [a, N]), Z = j(() => b.trim() ? b.trim() : p === "api-token" ? z.trim() ? JSON.stringify({ token: z.trim() }) : null : !m.trim() || !y.trim() ? null : JSON.stringify(p === "domain-account" ? { username: m.trim(), password: y.trim(), domain: E.trim() } : { username: m.trim(), password: y.trim() }), [E, p, y, b, z, m]), ce = j(async () => {
    if (!l.trim()) {
      B("请输入凭证 ID");
      return;
    }
    const T = Z();
    if (!T) {
      B("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    re(!0), B(null);
    try {
      O ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: T }) : await r.hubCommand("industrial/save-credential", { id: l, name: u || l, kind: p, secret: T }), o(!1), await me();
    } catch (W) {
      B(W instanceof Error ? W.message : String(W));
    } finally {
      re(!1);
    }
  }, [Z, r, l, p, me, u, O, b]), P = j(async (T) => {
    B(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: T.id }), await me();
    } catch (W) {
      B(W instanceof Error ? W.message : String(W));
    }
  }, [r, me]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ d(A, { type: "primary", onClick: Q, children: "新建凭证" })
    ] }),
    K && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: K }),
    /* @__PURE__ */ d(
      Ue,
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
            render: (T, W) => /* @__PURE__ */ C(G, { children: [
              /* @__PURE__ */ d(A, { size: "small", onClick: () => $(W), children: "轮换" }),
              /* @__PURE__ */ d(A, { size: "small", danger: !0, onClick: () => void P(W), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      qr,
      {
        open: i,
        title: O ? "轮换凭证" : "新建凭证",
        okText: O ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ae,
        onCancel: () => o(!1),
        onOk: () => void ce(),
        children: /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: l,
              disabled: O,
              onChange: (T) => c(T.target.value)
            }
          ),
          !O && /* @__PURE__ */ d(
            U,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: u,
              onChange: (T) => f(T.target.value)
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (T) => v(T),
              options: a.map((T) => ({ value: T, label: T }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ d(
            U.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: z,
              onChange: (T) => q(T.target.value)
            }
          ) : /* @__PURE__ */ C(Ar, { children: [
            /* @__PURE__ */ d(
              U,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: m,
                onChange: (T) => g(T.target.value)
              }
            ),
            /* @__PURE__ */ d(
              U.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: y,
                onChange: (T) => k(T.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ d(
              U,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: E,
                onChange: (T) => L(T.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ d(
            U.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (T) => S(T.target.value)
            }
          ),
          K && /* @__PURE__ */ d(M.Text, { type: "danger", children: K })
        ] })
      }
    )
  ] });
}
const wI = 20;
function zl({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ C(G, { size: 8, children: [
    /* @__PURE__ */ d(A, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ d(
      A,
      {
        size: "small",
        disabled: !r || e >= wI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Bl = (e, r) => `${e}/page/${r}`, xp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function II({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, c] = I(0), [u, f] = I(null), [p, v] = I(null), [m, g] = I(!1), y = j(async () => {
    try {
      const E = Bl((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), L = lm(await r.hubQuery(E));
      n(L.runs), s(L.deliveries);
    } catch (E) {
      f(E instanceof Error ? E.message : String(E));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  Ne(() => {
    y();
  }, [y]);
  const k = j(async (E) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: E.id,
        targetId: E.targetId
      }), v(`已提交目标 ${E.targetId} 的重试`), await y();
    } catch (L) {
      f(L instanceof Error ? L.message : String(L));
    } finally {
      g(!1);
    }
  }, [r, y]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ d(
      zl,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    u && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ d(Me, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ C(G, { children: [
      /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ d(A, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ d(
      Ue,
      {
        rowKey: "id",
        dataSource: i ? t.filter((E) => E.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (E) => /* @__PURE__ */ d(lr, { color: xp(E), children: E }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (E) => E ?? "—" },
          { title: "错误", dataIndex: "error", render: (E) => E ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ d(
      Ue,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (E) => /* @__PURE__ */ d(lr, { color: xp(E), children: E }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (E, L) => L.diagnosis ? /* @__PURE__ */ C(G, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ d(M.Text, { children: L.diagnosis.message }),
              /* @__PURE__ */ d(M.Text, { type: "secondary", children: L.diagnosis.action })
            ] }) : L.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (E, L) => /* @__PURE__ */ C(G, { size: 4, children: [
              /* @__PURE__ */ d(
                A,
                {
                  size: "small",
                  disabled: !L.runId || !L.collectionFileId,
                  onClick: () => {
                    const z = new URLSearchParams({
                      runId: L.runId,
                      fileId: L.collectionFileId
                    });
                    window.location.href = `/industrial/files?${z.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ d(
                A,
                {
                  size: "small",
                  disabled: m || L.status !== "Failed" && L.status !== "Interrupted",
                  onClick: () => void k(L),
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
function CI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(0), [i, o] = I(() => {
    const m = new URLSearchParams(window.location.search);
    return { runId: m.get("runId") ?? "", fileId: m.get("fileId") ?? "" };
  }), [l, c] = I(null), u = j(async () => {
    try {
      n(om(await r.hubQuery(
        Bl((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (m) {
      c(m instanceof Error ? m.message : String(m));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Ne(() => {
    u();
  }, [u]);
  const f = t.filter((m) => (!i.runId || m.runId === i.runId) && (!i.fileId || m.id === i.fileId)), p = !!(i.runId || i.fileId), v = (m) => /* @__PURE__ */ d(
    Ue,
    {
      rowKey: "id",
      dataSource: m.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ d(lr, { children: g }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (g, y) => `${y.accepted} / ${y.rejected} / ${y.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (g, y) => y.diagnosis ? /* @__PURE__ */ C(G, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ d(M.Text, { children: y.diagnosis.message }),
            /* @__PURE__ */ d(M.Text, { type: "secondary", children: y.diagnosis.action }),
            y.error && /* @__PURE__ */ d(M.Text, { type: "secondary", children: y.error })
          ] }) : y.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ d(zl, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ C(G, { children: [
      /* @__PURE__ */ d(M.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ d(A, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ d(
      Ue,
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
          { title: "大小", dataIndex: "length", render: (m) => `${m} B` },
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
const ol = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, qI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function SI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I(null), [u, f] = I(""), [p, v] = I(""), [m, g] = I(), [y, k] = I(""), [E, L] = I(!0), [z, q] = I(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, S] = I(null), O = j(async () => {
    try {
      n(ol(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(ol(await r.hubQuery("industrial/resources"))), o(ol(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      S(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    O();
  }, [O]);
  const H = j(() => {
    c({ id: qI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), k(""), L(!0), S(null);
  }, []), K = j((N) => {
    c(N), f(N.name), v(N.endpoint), g(N.credentialId ?? void 0), k(N.group ?? ""), L(N.enabled), S(null);
  }, []), B = j(async () => {
    if (l) {
      if (!u.trim()) {
        S("请输入设备名称");
        return;
      }
      S(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: u.trim(),
          endpoint: p.trim(),
          credentialId: m ?? null,
          enabled: E,
          group: y.trim() || null
        }), c(null), await O();
      } catch (N) {
        S(N instanceof Error ? N.message : String(N));
      }
    }
  }, [r, m, l, p, E, y, O, u]), ae = j(async (N) => {
    S(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await O();
    } catch (Q) {
      S(Q instanceof Error ? Q.message : String(Q));
    }
  }, [r, O]), re = j(async (N, Q) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: N.id,
        name: N.name,
        endpoint: N.endpoint,
        credentialId: N.credentialId,
        enabled: Q
      }), await O();
    } catch ($) {
      S($ instanceof Error ? $.message : String($));
    }
  }, [r, O]), me = j(async (N, Q) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: N.id,
        machineId: Q || null
      }), await O();
    } catch ($) {
      S($ instanceof Error ? $.message : String($));
    }
  }, [r, O]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(G, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ d(A, { type: "primary", onClick: H, children: "新增设备" })
    ] }),
    /* @__PURE__ */ d(M.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: b }),
    z && /* @__PURE__ */ C(G, { children: [
      /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        z
      ] }),
      /* @__PURE__ */ d(A, { size: "small", onClick: () => q(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ d(
      Ue,
      {
        rowKey: "id",
        dataSource: z ? t.filter((N) => N.id === z) : t,
        pagination: !1,
        columns: [
          { title: "设备", dataIndex: "name" },
          {
            title: "分组",
            dataIndex: "group",
            render: (N) => N || "未分组"
          },
          { title: "台账地址", dataIndex: "endpoint" },
          {
            title: "凭证",
            dataIndex: "credentialId",
            render: (N) => {
              var Q;
              return ((Q = i.find(($) => $.id === N)) == null ? void 0 : Q.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (N, Q) => /* @__PURE__ */ d(
              dt,
              {
                "aria-label": `设备 ${Q.name} 启用`,
                checked: N,
                onChange: ($) => void re(Q, $)
              }
            )
          },
          { title: "操作", key: "actions", render: (N, Q) => /* @__PURE__ */ C(G, { children: [
            /* @__PURE__ */ d(A, { size: "small", onClick: () => K(Q), children: "编辑" }),
            /* @__PURE__ */ d(
              A,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Q.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ d(A, { size: "small", danger: !0, onClick: () => void ae(Q), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ d(
      Ue,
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
            render: (N, Q) => /* @__PURE__ */ d(
              be,
              {
                "aria-label": `资源 ${Q.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Q.machineId ?? void 0,
                allowClear: !0,
                onChange: ($) => void me(Q, $ ?? ""),
                options: t.map(($) => ({ value: $.id, label: $.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ d(
      qr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void B(),
        children: /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: u,
              onChange: (N) => f(N.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: y,
              onChange: (N) => k(N.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: m,
              onChange: (N) => g(N),
              options: i.map((N) => ({
                value: N.id,
                label: `${N.name} (${N.kind})`
              }))
            }
          )
        ] })
      }
    )
  ] });
}
const kp = ["filesystem.local", "filesystem.unc"], Rp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function EI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(""), [l, c] = I(""), [u, f] = I("csv"), [p, v] = I([]), [m, g] = I([]), [y, k] = I(""), [E, L] = I("*.csv"), [z, q] = I("records"), [b, S] = I(""), [O, H] = I(null), [K, B] = I(!1);
  Ne(() => {
    (async () => {
      try {
        const [$, Z, ce] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), P = Gp($);
        n(P), s(Up(Z));
        const T = (ce == null ? void 0 : ce.data) ?? ce;
        g(Array.isArray(T) ? T : []);
        const W = P.filter((ee) => kp.includes(ee.type));
        c((ee) => {
          var D;
          return ee || ((D = W[0]) == null ? void 0 : D.id) || "";
        });
        const qe = P.filter((ee) => Rp.some((D) => ee.type === D.split(".")[1]));
        v((ee) => ee.length > 0 ? ee : qe.length === 1 ? [qe[0].id] : []);
      } catch ($) {
        H($ instanceof Error ? $.message : String($));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const ae = t.filter(($) => kp.includes($.type)), re = t.filter(($) => Rp.some((Z) => $.type === Z.split(".")[1])), me = Rr(
    () => new Map(a.map(($) => [$.nodeTypeId, $])),
    [a]
  ), N = j(async () => {
    var $;
    if (!i.trim()) {
      H("请输入任务名称");
      return;
    }
    if (!l) {
      H("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      H("请至少选择一个目标");
      return;
    }
    B(!0), H(null);
    try {
      const Z = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), ce = `quick-${Z}`;
      let P = y;
      P || (P = `quick-profile-${Z}`, await r.hubCommand("industrial/save-file-profile", {
        id: P,
        name: `${i.trim()} 文件配置`,
        fileNamePattern: E.trim() || "*.csv",
        format: u,
        delimiter: u === "csv" ? "," : "",
        hasHeader: !0,
        encoding: "utf-8",
        enabled: !0,
        mapping: {},
        required: [],
        directoryPattern: "",
        datePattern: "",
        flat: !1,
        metadataRules: [],
        table: z.trim() || "records",
        businessGroup: b.trim()
      }));
      const W = `industrial.${t.find((Ie) => Ie.id === l).type}`, qe = `industrial.reader.${u}`, ee = (Ie, Fe, Qe, ur, Le) => ({ id: Ie, type: Fe, config: Le, x: Qe, y: ur }), D = (Ie, Fe) => {
        var Le, ye;
        const Qe = me.get(de[Ie]), ur = me.get(de[Fe]);
        return {
          source: Ie,
          sourcePort: ((Le = Qe.outputs[0]) == null ? void 0 : Le.name) ?? "output",
          target: Fe,
          targetPort: ((ye = ur.inputs[0]) == null ? void 0 : ye.name) ?? "input"
        };
      }, ge = [
        ee("src", W, 80, 120, { resourceId: l }),
        ee("read", qe, 280, 120, {}),
        ...p.map((Ie, Fe) => ee(
          `sink${Fe + 1}`,
          `industrial.sink.${t.find((Qe) => Qe.id === Ie).type}`,
          500,
          80 + Fe * 120,
          { targetResourceId: Ie }
        ))
      ], de = Object.fromEntries(ge.map((Ie) => [Ie.id, Ie.type])), $e = [D("src", "read"), ...p.map((Ie, Fe) => D("read", `sink${Fe + 1}`))], J = {
        ...kt(ce),
        name: i.trim(),
        nodes: ge,
        edges: $e,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", J), await r.hubCommand("industrial/publish-workflow", { workflowId: ce }), ($ = r.navigate) == null || $.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(ce)}&fileProfileId=${encodeURIComponent(P)}`);
    } catch (Z) {
      H(Z instanceof Error ? Z.message : String(Z));
    } finally {
      B(!1);
    }
  }, [
    b,
    r,
    E,
    u,
    me,
    i,
    y,
    t,
    l,
    p,
    z
  ]), Q = ($, Z, ce) => /* @__PURE__ */ C("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ d(M.Text, { strong: !0, children: $ }),
    ce,
    /* @__PURE__ */ d(M.Text, { type: "secondary", style: { fontSize: 12 }, children: Z })
  ] });
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ d(M.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    O && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: O }),
    ae.length === 0 && /* @__PURE__ */ d(
      Me,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ d(A, { size: "small", onClick: () => {
          var $;
          return ($ = r.navigate) == null ? void 0 : $.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    re.length === 0 && /* @__PURE__ */ d(
      Me,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ d(A, { size: "small", onClick: () => {
          var $;
          return ($ = r.navigate) == null ? void 0 : $.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ C("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      Q(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "任务名称",
            placeholder: "例如：一号线日报采集",
            value: i,
            onChange: ($) => o($.target.value)
          }
        )
      ),
      Q(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "数据格式",
            value: u,
            showSearch: !0,
            optionFilterProp: "label",
            onChange: ($) => {
              f($), L($ === "excel" ? "*.xlsx" : $ === "json" ? "*.json" : "*.csv");
            },
            options: ["csv", "excel", "json"].map(($) => ({ value: $, label: $.toUpperCase() }))
          }
        )
      ),
      Q(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: ($) => c($),
            options: ae.map(($) => ({ value: $.id, label: `${$.name} (${$.type})` }))
          }
        )
      ),
      Q(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: E,
            onChange: ($) => L($.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ C("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      Q(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: ($) => v($),
            options: re.map(($) => ({ value: $.id, label: `${$.name} (${$.type})` }))
          }
        )
      ),
      Q(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: y || void 0,
            onChange: ($) => k($ ?? ""),
            options: m.map(($) => ({
              value: $.id,
              label: `${$.name} (v${$.version})`
            }))
          }
        )
      ),
      !y && Q(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: z,
            onChange: ($) => q($.target.value)
          }
        )
      ),
      !y && Q(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: ($) => S($.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ C(G, { children: [
      /* @__PURE__ */ d(A, { type: "primary", loading: K, onClick: () => void N(), children: "创建并发布" }),
      /* @__PURE__ */ d(M.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
function Pp({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, c) => c === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ C("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ C(G, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ d(
        U,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        U,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        U,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ d(
        be,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除${a} ${o + 1}`,
          onClick: () => r(e.filter((l, c) => c !== o)),
          children: "删"
        }
      )
    ] }, o)),
    /* @__PURE__ */ C(A, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ d(M.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const TI = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, ll = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function He({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ C("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ C("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ d(M.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ d(M.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ d(M.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
function ul({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ C("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ d(dt, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ C("div", { children: [
      /* @__PURE__ */ d(M.Text, { children: e }),
      /* @__PURE__ */ d(M.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const xI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup", kI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser", RI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Ap = () => ({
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
  metadataRules: []
});
function PI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(null), [i, o] = I({}), [l, c] = I(""), [u, f] = I([]), [p, v] = I(""), [m, g] = I("0"), [y, k] = I(""), [E, L] = I({}), [z, q] = I([]), [b, S] = I(""), [O, H] = I(null), [K, B] = I(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ae, re] = I(null), [me, N] = I(null), [Q, $] = I(!1), Z = j(async () => {
    try {
      n(TI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (D) {
      re(D instanceof Error ? D.message : String(D));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ne(() => {
    Z();
  }, [Z]);
  const ce = j(() => {
    const D = `${xI}
${kI}
`, ge = URL.createObjectURL(new Blob(["\uFEFF", D], { type: "text/csv;charset=utf-8" })), de = document.createElement("a");
    de.href = ge, de.download = "file-profile-template.csv", de.click(), URL.revokeObjectURL(ge);
  }, []), P = j(async (D) => {
    if (D) {
      $(!0), re(null), N(null);
      try {
        D.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await RI(D) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await D.text()).replace(/^\uFEFF/, "")
        }), await Z(), N(`已导入 ${D.name}`);
      } catch (ge) {
        re(ge instanceof Error ? ge.message : String(ge));
      } finally {
        $(!1);
      }
    }
  }, [r, Z]), T = j((D) => {
    const ge = D ? { ...D, targetTable: D.targetTable || "records", businessGroup: D.businessGroup || "" } : Ap();
    s(ge), H(null), o({ ...ge.mapping ?? {} }), c((ge.requiredFields ?? []).join(",")), f((ge.metadataRules ?? []).map(($e) => ({ ...$e })));
    const de = ge.readerOptions;
    v(((de == null ? void 0 : de.extensions) ?? []).join(",")), g(String((de == null ? void 0 : de.skipLines) ?? 0)), k((de == null ? void 0 : de.commentPrefix) ?? ""), L({ ...(de == null ? void 0 : de.columnMap) ?? {} }), q(((de == null ? void 0 : de.contentMetadataRules) ?? []).map(($e) => ({ ...$e }))), re(null);
  }, []), W = j(() => {
    T({
      ...Ap(),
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
      metadataRules: [
        { from: "filename", pattern: "(?<value>\\d{8})", key: "date", required: !1 }
      ]
    });
  }, [T]), qe = j(async () => {
    if (a) {
      if (!a.name.trim()) {
        re("请输入配置名称");
        return;
      }
      re(null);
      try {
        const D = {};
        for (const [J, Ie] of Object.entries(i))
          J.trim() && Ie.trim() && (D[J.trim()] = Ie.trim());
        const ge = u.map((J, Ie) => ({
          from: (J.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: J.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: J.key.trim(),
          required: J.required
        })).filter((J) => J.from && J.pattern && J.key);
        ge.forEach((J, Ie) => {
          try {
            new RegExp(J.pattern);
          } catch (Fe) {
            throw new Error(`元数据规则第 ${Ie + 1} 行正则无效：${Fe instanceof Error ? Fe.message : String(Fe)}`);
          }
        });
        const de = {};
        for (const [J, Ie] of Object.entries(E))
          J.trim() && Ie.trim() && (de[J.trim()] = Ie.trim());
        const $e = z.map((J) => ({
          pattern: J.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: J.key.trim(),
          required: J.required
        })).filter((J) => J.pattern && J.key);
        $e.forEach((J, Ie) => {
          try {
            new RegExp(J.pattern);
          } catch (Fe) {
            throw new Error(`内容元数据规则第 ${Ie + 1} 行正则无效：${Fe instanceof Error ? Fe.message : String(Fe)}`);
          }
        }), await r.hubCommand("industrial/save-file-profile", {
          id: a.id,
          name: a.name.trim(),
          fileNamePattern: a.fileNamePattern,
          table: a.targetTable || "records",
          businessGroup: a.businessGroup,
          format: a.format,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          enabled: a.enabled,
          mapping: D,
          required: l.split(/[,;]/).map((J) => J.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: ge,
          reader: {
            extensions: p.split(/[,;]/).map((J) => J.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(m, 10) || 0),
            commentPrefix: y,
            columnMap: de,
            contentMetadataRules: $e
          }
        }), s(null), await Z();
      } catch (D) {
        re(D instanceof Error ? D.message : String(D));
      }
    }
  }, [
    E,
    y,
    z,
    r,
    a,
    p,
    Z,
    i,
    u,
    l,
    m
  ]), ee = j(async () => {
    if (a) {
      re(null), H(null);
      try {
        const D = z.map((de) => ({
          pattern: de.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: de.key.trim(),
          required: de.required
        })).filter((de) => de.pattern && de.key);
        D.forEach((de) => {
          try {
            new RegExp(de.pattern);
          } catch ($e) {
            throw new Error(`内容元数据规则正则无效：${$e instanceof Error ? $e.message : String($e)}`);
          }
        });
        const ge = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: ge,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(m, 10) || 0),
          commentPrefix: y,
          columnMap: E,
          contentMetadataRules: D
        }), H(await r.hubQuery(`industrial/preview-result/${ge}`));
      } catch (D) {
        re(D instanceof Error ? D.message : String(D));
      }
    }
  }, [E, y, z, r, a, b, m]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(G, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ d(M.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(A, { onClick: W, children: "示例配置" }),
        /* @__PURE__ */ d(A, { onClick: ce, children: "下载 CSV 模板" }),
        /* @__PURE__ */ d(
          nt,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (D) => (P(D), !1),
            children: /* @__PURE__ */ d(A, { loading: Q, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ d(A, { type: "primary", onClick: () => T(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ d(M.Text, { type: "secondary", children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    ae && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: ae }),
    me && /* @__PURE__ */ d(
      Me,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: me,
        onClose: () => N(null)
      }
    ),
    K && /* @__PURE__ */ C(G, { children: [
      /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        K
      ] }),
      /* @__PURE__ */ d(A, { size: "small", onClick: () => B(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ d(
      Ue,
      {
        rowKey: "id",
        dataSource: K ? t.filter((D) => D.id === K) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (D, ge) => /* @__PURE__ */ d(A, { size: "small", onClick: () => T(ge), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ d(
      qr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void qe(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ C(G, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ C("div", { style: ll, children: [
              /* @__PURE__ */ d(He, { label: "配置名称", required: !0, children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (D) => s({ ...a, name: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ d(
                be,
                {
                  "aria-label": "文件格式",
                  value: a.format,
                  showSearch: !0,
                  optionFilterProp: "label",
                  onChange: (D) => s({ ...a, format: D }),
                  options: [
                    { value: "csv", label: "CSV / 文本" },
                    { value: "excel", label: "Excel" },
                    { value: "json", label: "JSON" }
                  ]
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (D) => s({ ...a, fileNamePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (D) => s({ ...a, delimiter: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (D) => s({ ...a, encoding: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (D) => s({ ...a, targetTable: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (D) => s({ ...a, businessGroup: D.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ C("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ d(
                ul,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (D) => s({ ...a, hasHeader: D })
                }
              ),
              /* @__PURE__ */ d(
                ul,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (D) => s({ ...a, flat: D })
                }
              ),
              /* @__PURE__ */ d(
                ul,
                {
                  label: "启用配置",
                  hint: "停用后绑定不会使用该格式",
                  checked: a.enabled,
                  onChange: (D) => s({ ...a, enabled: D })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ C("div", { style: ll, children: [
              /* @__PURE__ */ d(He, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (D) => s({ ...a, directoryPattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (D) => s({ ...a, datePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ d(
                U,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: p,
                  onChange: (D) => v(D.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射" }),
            /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(He, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ d(
                pl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ C("div", { style: ll, children: [
                /* @__PURE__ */ d(He, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ d(
                  U,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: l,
                    onChange: (D) => c(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ d(He, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ d(
                  U,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: m,
                    onChange: (D) => g(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ d(He, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ d(
                  U,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: y,
                    onChange: (D) => k(D.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ d(He, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ d(
                pl,
                {
                  value: E,
                  onChange: L,
                  testId: "profile-column-map",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(He, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ d(
                Pp,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: u,
                  onChange: f,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ d(He, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ d(
                Pp,
                {
                  label: "内容元数据规则",
                  value: z,
                  onChange: q,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ C("div", { children: [
            /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ C(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ d(M.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ d(
                U.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: b,
                  onChange: (D) => S(D.target.value)
                }
              ),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => void ee(), children: "试解析样本" }),
              O && /* @__PURE__ */ C("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ C(G, { wrap: !0, children: [
                  /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    O.count,
                    " 行，告警 ",
                    O.warnings
                  ] }),
                  /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
                    "推荐列：",
                    (O.columns ?? []).join("、") || "未识别"
                  ] }),
                  O.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ d(A, { size: "small", onClick: () => s({ ...a, hasHeader: !!O.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ d(
                  Ue,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (O.records ?? []).map((D, ge) => ({ ...D, __index: ge })),
                    columns: [...new Set((O.records ?? []).flatMap((D) => Object.keys(D)))].filter((D) => D !== "__index").map((D) => ({ title: D, dataIndex: D, key: D }))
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
const rt = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, AI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Op = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function OI({ block: e, ctx: r }) {
  var Hl, Wl, Ql, Yl, Jl, Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu;
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [l, c] = I([]), [u, f] = I([]), [p, v] = I([]), [m, g] = I([]), [y, k] = I(), [E, L] = I(1), [z, q] = I("resource-{machine}"), [b, S] = I([]), [O, H] = I(""), [K, B] = I(""), [ae, re] = I(null), [me, N] = I(""), [Q, $] = I(""), [Z, ce] = I(null), [P, T] = I("manual"), [W, qe] = I(""), [ee, D] = I(""), [ge, de] = I(""), [$e, J] = I(""), [Ie, Fe] = I(""), [Qe, ur] = I(""), [Le, ye] = I(null), [ar, ve] = I(null), [Ge, Ye] = I(null), [ke, ir] = I(1), [he, Re] = I(0), [sr, hr] = I(""), [$r, Fr] = I(0), [te, se] = I(null), [Ke, mr] = I(null), [_r, Je] = I(""), [Xe, bt] = I(""), [xr, rn] = I(), [Mr, tn] = I(""), [Zr, nn] = I("machine maintenance"), [_t, fe] = I(null), [rr, Ee] = I(!1), Kr = Ve(null), Pe = j(async () => {
    try {
      const h = sr.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Bl((e == null ? void 0 : e.query) ?? "industrial/bindings", $r);
      n(rt(await r.hubQuery(h)));
      const R = rt(await r.hubQuery("industrial/machines"));
      s(R), v((V) => V.filter((X) => R.some((Ae) => Ae.id === X))), o(rt(await r.hubQuery("industrial/file-profiles"))), c(rt(await r.hubQuery("industrial/workflows"))), f(rt(await r.hubQuery("industrial/resources")));
      try {
        ce(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, $r, r, sr]);
  Ne(() => {
    Pe();
  }, [Pe]), Ne(() => {
    const h = new URLSearchParams(window.location.search), R = h.get("workflowId");
    R && k(R);
    const V = h.get("fileProfileId");
    V && g([V]);
    const X = h.get("machineId");
    X && v((Ae) => Ae.includes(X) ? Ae : [...Ae, X]);
  }, []);
  const Ze = (h, R) => `${h}:${R}`, w = Rr(
    () => p.flatMap((h) => m.map((R) => Ze(h, R))),
    [p, m]
  ), x = Rr(
    () => new Set(Qe.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [Qe]
  ), Y = Rr(
    () => new Set(w.filter((h) => !x.has(h))),
    [w, x]
  ), oe = Rr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ne = Rr(
    () => a.filter((h) => p.includes(h.id) && (!Xe || h.group === Xe)),
    [Xe, p, a]
  ), ie = j((h) => {
    const R = [...x].filter((X) => !w.includes(X)), V = w.filter((X) => !h.has(X));
    ur([.../* @__PURE__ */ new Set([...R, ...V])].join(","));
  }, [w, x]), Be = j((h, R) => {
    const V = new Set(Y), X = Ze(h, R);
    V.has(X) ? V.delete(X) : V.add(X), ie(V);
  }, [Y, ie]), Ce = j((h) => {
    const R = new Set(Y), V = m.every((X) => R.has(Ze(h, X)));
    for (const X of m)
      V ? R.delete(Ze(h, X)) : R.add(Ze(h, X));
    ie(R);
  }, [m, Y, ie]), we = j((h) => {
    const R = new Set(Y), V = ne.every((X) => R.has(Ze(X.id, h)));
    for (const X of ne)
      V ? R.delete(Ze(X.id, h)) : R.add(Ze(X.id, h));
    ie(R);
  }, [Y, ie, ne]), xe = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, cr = j((h) => {
    se({ ...h }), Je(Object.entries(h.parameters ?? {}).map(([R, V]) => `${R}=${V}`).join(";")), fe(null);
  }, []), dv = j(async () => {
    var h, R, V, X, Ae;
    if (te) {
      Ee(!0), fe(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: te.id,
          name: te.name,
          workflowId: te.workflowId,
          workflowVersion: Number(te.workflowVersion) || 1,
          machineId: te.machineId,
          fileProfileId: te.fileProfileId,
          fileProfileVersion: Number(te.fileProfileVersion) || 0,
          sourceResourceId: te.sourceResourceId,
          targetResourceIds: te.targetResourceIds ?? [],
          triggerKind: ((h = te.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((R = te.trigger) == null ? void 0 : R.cron) ?? null,
          eventName: ((V = te.trigger) == null ? void 0 : V.eventName) ?? null,
          timezone: ((Ae = (X = te.trigger) == null ? void 0 : X.config) == null ? void 0 : Ae.timezone) ?? null,
          parameters: Object.fromEntries(_r.split(";").map((le) => le.split("=")).filter((le) => le.length === 2 && le[0].trim() && le[1].trim()).map((le) => [le[0].trim(), le[1].trim()])),
          enabled: te.enabled
        }), se(null), await Pe();
      } catch (le) {
        fe(le instanceof Error ? le.message : String(le));
      } finally {
        Ee(!1);
      }
    }
  }, [_r, r, te, Pe]), Ul = j(async (h) => {
    if (!xr || !/^\d{4}-\d{2}-\d{2}$/.test(Mr)) {
      fe("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    Ee(!0), fe(null);
    try {
      await r.hubCommand(h, {
        bindingId: xr,
        date: Mr,
        reason: Zr
      }), await Pe();
    } catch (R) {
      fe(R instanceof Error ? R.message : String(R));
    } finally {
      Ee(!1);
    }
  }, [r, Pe, xr, Mr, Zr]), Gl = () => {
    if (P !== "schedule") return null;
    const h = W.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      ee.trim() && new Intl.DateTimeFormat("en-US", { timeZone: ee.trim() });
    } catch {
      return `无效的时区：${ee}`;
    }
    return null;
  }, wt = j(() => ({
    machineIds: p,
    fileProfileIds: m,
    workflowId: y,
    workflowVersion: E,
    sourceResourcePattern: z,
    targetResourceIds: b,
    triggerKind: P,
    cron: W || null,
    timezone: ee || null,
    parameters: Object.fromEntries(Ie.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: Qe.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...Y].map((h) => {
      const [R, V] = h.split(":");
      return { machineId: R, fileProfileId: V };
    })
  }), [
    W,
    Qe,
    p,
    m,
    Ie,
    Y,
    z,
    b,
    ee,
    P,
    E,
    y
  ]), It = j(async (h, R = !1) => {
    var le;
    const V = JSON.stringify(h);
    if (R && ((le = Kr.current) == null ? void 0 : le.signature) === V)
      return ye(Kr.current.report), Kr.current.report;
    const X = xe();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: X });
    const Ae = await r.hubQuery(`industrial/preview-result/${X}`);
    return Kr.current = { signature: V, report: Ae }, ye(Ae), Ae;
  }, [r]), fv = j(async () => {
    var V, X, Ae;
    if (!y || p.length === 0 || m.length === 0 || b.length === 0) {
      fe("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Gl();
    if (h) {
      fe(h);
      return;
    }
    const R = wt();
    Ee(!0), fe(null);
    try {
      const le = await It(R, !0);
      if ((((V = le == null ? void 0 : le.errors) == null ? void 0 : V.length) ?? 0) > 0 || (((X = le == null ? void 0 : le.missing) == null ? void 0 : X.length) ?? 0) > 0 || (((Ae = le == null ? void 0 : le.conflicts) == null ? void 0 : Ae.length) ?? 0) > 0) {
        fe("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((le == null ? void 0 : le.create) ?? 0) === 0) {
        fe("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      mr({ payload: R, report: le });
    } catch (le) {
      fe(le instanceof Error ? le.message : String(le));
    } finally {
      Ee(!1);
    }
  }, [wt, p, m, It, b, y]), hv = j(async () => {
    if (Ke) {
      Ee(!0), fe(null);
      try {
        await r.hubCommand("industrial/create-combinations", Ke.payload), mr(null), await Pe();
      } catch (h) {
        fe(h instanceof Error ? h.message : String(h));
      } finally {
        Ee(!1);
      }
    }
  }, [r, Pe, Ke]), pv = j(async (h, R) => {
    Ee(!0), fe(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: R }), await Pe();
    } catch (V) {
      fe(V instanceof Error ? V.message : String(V));
    } finally {
      Ee(!1);
    }
  }, [r, Pe]), Kl = j(async (h, R) => {
    Ee(!0), fe(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: R
      }), ce(await r.hubQuery("industrial/binding-status"));
    } catch (V) {
      fe(V instanceof Error ? V.message : String(V));
    } finally {
      Ee(!1);
    }
  }, [r]), gv = j(async () => {
    Ee(!0), fe(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ge }), de(""), await Pe();
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, Pe, ge]), vv = j(async () => {
    Ee(!0), fe(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: $e }), J(""), await Pe();
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, Pe, $e]), an = j(async (h, R) => {
    if (R) {
      Ee(!0), fe(null);
      try {
        const V = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(V, { xlsx: await AI(R) }), await Pe();
      } catch (V) {
        fe(V instanceof Error ? V.message : String(V));
      } finally {
        Ee(!1);
      }
    }
  }, [r, Pe]), mv = j(async () => {
    const h = Gl();
    if (h) {
      fe(h);
      return;
    }
    Ee(!0), fe(null);
    try {
      await It(wt(), !0);
    } catch (R) {
      fe(R instanceof Error ? R.message : String(R));
    } finally {
      Ee(!1);
    }
  }, [wt, It]), yv = j(async () => {
    Ee(!0), fe(null);
    try {
      const h = xe();
      await r.hubCommand("industrial/preview-import", { csv: $e, requestId: h }), ve(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, $e]), bv = j(async () => {
    Ee(!0), fe(null);
    try {
      const h = t.filter((R) => R.workflowId === y).map((R) => R.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: ke }), await Pe();
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [t, r, Pe, ke, y]), _v = j(async () => {
    Ee(!0), fe(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: O }), H(""), await Pe();
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, O, Pe]), wv = j(async () => {
    fe(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), R = (h == null ? void 0 : h.data) ?? h, V = JSON.stringify(R, null, 2);
      B(V), re(R);
      const X = new Blob([V], { type: "application/json" }), Ae = window.URL.createObjectURL(X), le = document.createElement("a");
      le.href = Ae, le.download = `gocordis-industrial-config-v${(R == null ? void 0 : R.formatVersion) ?? 1}.json`, le.click(), window.URL.revokeObjectURL(Ae);
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Vl = (h) => {
    const R = {};
    for (const V of h.split(/[\n,;]/)) {
      const [X, Ae] = V.split("=").map((le) => le == null ? void 0 : le.trim());
      X && Ae && (R[X] = Ae);
    }
    return R;
  }, Iv = j(async (h) => {
    if (h) {
      fe(null);
      try {
        const R = await h.text();
        B(R), re(JSON.parse(R));
      } catch (R) {
        fe(R instanceof Error ? R.message : String(R));
      }
    }
  }, []), Cv = j(async () => {
    Ee(!0), fe(null), Ye(null);
    try {
      const h = JSON.parse(K), R = Vl(me), V = Vl(Q);
      Object.keys(R).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...R }), Object.keys(V).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...V });
      const X = xe();
      await r.hubCommand("industrial/import-config", { ...h, requestId: X }), Ye(await r.hubQuery(`industrial/preview-result/${X}`)), await Pe();
    } catch (h) {
      fe(h instanceof Error ? h.message : String(h));
    } finally {
      Ee(!1);
    }
  }, [r, Q, Pe, K, me]);
  return /* @__PURE__ */ C(G, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ C(M.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ d(A, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    _t && /* @__PURE__ */ d(Me, { type: "error", showIcon: !0, message: _t }),
    /* @__PURE__ */ C(G, { wrap: !0, children: [
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          type: he === 0 ? "primary" : "default",
          onClick: () => Re(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          type: he === 1 ? "primary" : "default",
          onClick: () => Re(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          type: he === 3 ? "primary" : "default",
          onClick: () => Re(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ d(
        A,
        {
          size: "small",
          type: he === 2 ? "primary" : "default",
          onClick: () => Re(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ C("div", { hidden: he !== 0, children: [
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: y || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              k(h);
              const R = l.find((V) => V.workflowId === h);
              R && L(Number(R.version) || 1);
            },
            options: l.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ d(
          be,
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
          be,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: m,
            style: { minWidth: 260 },
            optionFilterProp: "label",
            onChange: (h) => g(h),
            options: i.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ d(M.Text, { type: "secondary", children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
        "影响范围：工作流 ",
        y || "未选择",
        " 当前被 ",
        t.filter((h) => h.workflowId === y).length,
        " 条绑定引用； 文件格式 ",
        m.length ? m.join(", ") : "未选择",
        " 当前被 ",
        t.filter((h) => m.includes(h.fileProfileId)).length,
        " 条绑定使用。"
      ] }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定以管理业务日期",
            value: xr,
            style: { minWidth: 220 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => rn(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ),
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Mr,
            onChange: (h) => tn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          U,
          {
            "aria-label": "维护原因",
            value: Zr,
            onChange: (h) => nn(h.target.value)
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            loading: rr,
            onClick: () => void Ul("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ d(
          A,
          {
            size: "small",
            loading: rr,
            onClick: () => void Ul("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ d(M.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(
          be,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Xe || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => bt(h ?? ""),
            options: oe.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ d(A, { size: "small", disabled: !Xe, onClick: () => bt(""), children: "清除分组" }),
        /* @__PURE__ */ d(A, { size: "small", onClick: () => ie(new Set(w)), children: "全选关系" }),
        /* @__PURE__ */ d(A, { size: "small", onClick: () => ie(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ d("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ d(
        Ue,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: ne,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, R) => /* @__PURE__ */ C(G, { size: 4, children: [
                /* @__PURE__ */ d(
                  A,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${R.name} 整行切换`,
                    onClick: () => Ce(R.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ d("span", { children: R.name }),
                /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
                  "(",
                  R.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...m.map((h) => {
              var R, V;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ C(G, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ d(
                    cu,
                    {
                      "aria-label": `全选文件格式 ${((R = i.find((X) => X.id === h)) == null ? void 0 : R.name) ?? h}`,
                      checked: ne.length > 0 && ne.every((X) => Y.has(Ze(X.id, h))),
                      indeterminate: ne.some((X) => Y.has(Ze(X.id, h))) && !ne.every((X) => Y.has(Ze(X.id, h))),
                      onChange: () => we(h)
                    }
                  ),
                  /* @__PURE__ */ d("span", { children: ((V = i.find((X) => X.id === h)) == null ? void 0 : V.name) ?? h })
                ] }),
                render: (X, Ae) => {
                  var le;
                  return /* @__PURE__ */ d(
                    cu,
                    {
                      "aria-label": `${Ae.name} 使用 ${((le = i.find((qv) => qv.id === h)) == null ? void 0 : le.name) ?? h}`,
                      checked: Y.has(Ze(Ae.id, h)),
                      onChange: () => Be(Ae.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ d(du, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ C(G, { wrap: !0, children: [
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: y ?? "",
              onChange: (h) => k(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            Vr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: E,
              onChange: (h) => L(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: m.join(","),
              onChange: (h) => g(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => S(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: P,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: T,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: W,
              onChange: (h) => qe(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: ee,
              onChange: (h) => D(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: z,
              onChange: (h) => q(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Ie,
              onChange: (h) => Fe(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: Qe,
              onChange: (h) => ur(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: he !== 1, children: [
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(A, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ d(A, { size: "small", onClick: () => {
          ur([...x].filter((h) => !w.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ C(G, { wrap: !0, children: [
        /* @__PURE__ */ d(A, { type: "primary", loading: rr, onClick: () => void fv(), children: "生成绑定" }),
        /* @__PURE__ */ d(A, { loading: rr, onClick: () => void mv(), children: "预览绑定" })
      ] }),
      Le && /* @__PURE__ */ d(
        Me,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${Le.total} 组合，创建 ${Le.create}`,
          description: `冲突 ${((Hl = Le.conflicts) == null ? void 0 : Hl.length) ?? 0}；缺失 ${((Wl = Le.missing) == null ? void 0 : Wl.length) ?? 0}；错误 ${((Ql = Le.errors) == null ? void 0 : Ql.length) ?? 0}`
        }
      ),
      ((Yl = Le == null ? void 0 : Le.items) == null ? void 0 : Yl.length) > 0 && /* @__PURE__ */ d(
        Ue,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: Le.items,
          columns: Op
        }
      ),
      ar && /* @__PURE__ */ d(
        Me,
        {
          type: (Jl = ar.errors) != null && Jl.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ar.valid ?? 0}/${ar.total ?? 0} 行有效`,
          description: (ar.errors ?? []).map((h, R) => /* @__PURE__ */ C("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, R))
        }
      )
    ] }),
    /* @__PURE__ */ d("div", { hidden: he !== 2, children: /* @__PURE__ */ C(G, { wrap: !0, children: [
      /* @__PURE__ */ d(
        Vr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: ke,
          onChange: (h) => ir(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ d(A, { loading: rr, onClick: () => void bv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ C("div", { hidden: he !== 3, children: [
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ d(
        U.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: O,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => H(h.target.value)
        }
      ),
      /* @__PURE__ */ d(A, { loading: rr, onClick: () => void _v(), children: "导入机台" }),
      /* @__PURE__ */ d(du, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ C(G, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            U.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: ge,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => de(h.target.value)
            }
          ),
          /* @__PURE__ */ d(A, { loading: rr, onClick: () => void gv(), children: "导入文件配置" }),
          /* @__PURE__ */ d(
            U.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: $e,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => J(h.target.value)
            }
          ),
          /* @__PURE__ */ d(A, { loading: rr, onClick: () => void yv(), children: "预览导入" }),
          /* @__PURE__ */ d(A, { loading: rr, onClick: () => void vv(), children: "导入采集绑定" }),
          /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ C(G, { wrap: !0, children: [
            /* @__PURE__ */ d(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (an("machines", h), !1),
                children: /* @__PURE__ */ d(A, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (an("profiles", h), !1),
                children: /* @__PURE__ */ d(A, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ d(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (an("bindings", h), !1),
                children: /* @__PURE__ */ d(A, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ C(G, { wrap: !0, children: [
            /* @__PURE__ */ d(A, { onClick: () => void wv(), children: "导出配置" }),
            /* @__PURE__ */ d(A, { loading: rr, onClick: () => void Cv(), children: "导入配置" }),
            /* @__PURE__ */ d(
              nt,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Iv(h), !1),
                children: /* @__PURE__ */ d(A, { children: "上传配置文件" })
              }
            )
          ] }),
          Ge && /* @__PURE__ */ d(
            Me,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${Ge.workflows ?? 0} · 机台 ${Ge.machines ?? 0} · 资源 ${Ge.resources ?? 0} · 绑定 ${Ge.bindings ?? 0}`,
              description: Ge.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Ge.message
            }
          ),
          (ae == null ? void 0 : ae.dependencies) && /* @__PURE__ */ d(
            Me,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${ae.formatVersion ?? 1} · ${ae.dependencies.length} 项依赖`,
              description: ae.dependencies.map((h, R) => /* @__PURE__ */ C("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, R))
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: me,
              onChange: (h) => N(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: Q,
              onChange: (h) => $(h.target.value)
            }
          ),
          /* @__PURE__ */ d(
            U.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: K,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => B(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ C("div", { hidden: he !== 2, children: [
      /* @__PURE__ */ d(M.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ C(M.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Xl = Z == null ? void 0 : Z.runs) == null ? void 0 : Xl.length) ?? 0,
        " 次运行， 失败交付 ",
        ((Z == null ? void 0 : Z.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ d(
        zl,
        {
          page: $r,
          hasNext: !sr.trim() && t.length > 0,
          onPage: Fr
        }
      ),
      /* @__PURE__ */ d(
        U,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: sr,
          onChange: (h) => {
            hr(h.target.value), Fr(0);
          }
        }
      ),
      /* @__PURE__ */ d(
        Ue,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const R = sr.trim().toLocaleLowerCase();
            return R ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([V, X]) => [V, String(X)]),
              h.enabled ? "恢复" : "暂停"
            ].some((V) => String(V ?? "").toLocaleLowerCase().includes(R)) : !0;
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
            { title: "运行参数", key: "parameters", render: (h, R) => /* @__PURE__ */ d("span", { "data-testid": `binding-parameters-${R.id}`, children: Object.entries(R.parameters ?? {}).map(([V, X]) => `${V}=${X}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, R) => /* @__PURE__ */ C(G, { children: [
              /* @__PURE__ */ d(A, { size: "small", onClick: () => cr(R), children: "编辑" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => void pv(R, !R.enabled), children: R.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => void Kl(R, 7), children: "补采 7 天" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => void Kl(R, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, R) => /* @__PURE__ */ C(G, { size: 2, children: [
              /* @__PURE__ */ d(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(R.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(R.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ d(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, R) => {
              const V = ((Z == null ? void 0 : Z.runs) ?? []).filter((X) => X.workflowId === R.workflowId);
              return /* @__PURE__ */ d(M.Text, { style: { fontSize: 11 }, children: V.length ? `最近运行 ${V[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ d(
      qr,
      {
        open: Ke !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => mr(null),
        onOk: () => void hv(),
        width: 880,
        confirmLoading: rr,
        children: Ke && /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            Me,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Zl = Ke.report) == null ? void 0 : Zl.create) ?? 0} 条绑定，共 ${((eu = Ke.report) == null ? void 0 : eu.total) ?? 0} 个组合`,
              description: `冲突 ${((tu = (ru = Ke.report) == null ? void 0 : ru.conflicts) == null ? void 0 : tu.length) ?? 0}；缺失 ${((au = (nu = Ke.report) == null ? void 0 : nu.missing) == null ? void 0 : au.length) ?? 0}；错误 ${((su = (iu = Ke.report) == null ? void 0 : iu.errors) == null ? void 0 : su.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ d(
            Ue,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((ou = Ke.report) == null ? void 0 : ou.items) ?? [],
              columns: Op
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ d(
      qr,
      {
        open: te !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => se(null),
        onOk: () => void dv(),
        width: 720,
        confirmLoading: rr,
        children: te && /* @__PURE__ */ C(G, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "绑定名称",
              value: te.name ?? "",
              onChange: (h) => se({ ...te, name: h.target.value })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑工作流",
              value: te.workflowId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => se({ ...te, workflowId: h }),
              options: l.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ d(
            Vr,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(te.workflowVersion) || 1,
              onChange: (h) => se({
                ...te,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑机台",
              value: te.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => se({ ...te, machineId: h })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑文件格式",
              value: te.fileProfileId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => se({ ...te, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ d(
            Vr,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(te.fileProfileVersion) || 0,
              onChange: (h) => se({
                ...te,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑来源资源",
              value: te.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: u.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => se({ ...te, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: te.targetResourceIds ?? [],
              options: u.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => se({ ...te, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ d(
            be,
            {
              "aria-label": "编辑触发策略",
              value: ((lu = te.trigger) == null ? void 0 : lu.kind) ?? "manual",
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (h) => se({
                ...te,
                trigger: { ...te.trigger, kind: h }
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
            U,
            {
              "aria-label": "编辑 Cron",
              value: ((uu = te.trigger) == null ? void 0 : uu.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => se({
                ...te,
                trigger: { ...te.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ d(
            U,
            {
              "aria-label": "编辑运行参数",
              value: _r,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Je(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const NI = `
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
function DI(e) {
  Sv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = NI, document.head.appendChild(r));
  const t = ({ ctx: s }) => cl(gI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: c }) => cl(i, { block: l, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", vI),
    n("industrial-resource-console", bI),
    n("industrial-credential-console", _I),
    n("industrial-execution-center", II),
    n("industrial-file-details", CI),
    n("industrial-machine-console", SI),
    n("industrial-collection-wizard", EI),
    n("industrial-file-profiles", PI),
    n("industrial-binding-console", OI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  gm as g,
  DI as r
};
