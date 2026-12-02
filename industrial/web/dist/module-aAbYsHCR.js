let tt = null;
function Ev(e) {
  tt = e;
}
function tr() {
  if (!tt && typeof globalThis < "u" && (tt = globalThis.__CORDIS_CONSOLE ?? null), !tt)
    throw new Error("[industrial-designer] console facade is not available");
  return tt;
}
const u = (...e) => tr().jsxRuntime.jsx(...e), I = (...e) => tr().jsxRuntime.jsxs(...e), Ar = (e) => tr().jsxRuntime.jsx(tr().jsxRuntime.Fragment, e), cl = (...e) => tr().React.createElement(...e), j = (...e) => tr().React.useCallback(...e), De = (...e) => tr().React.useEffect(...e), Rr = (...e) => tr().React.useMemo(...e), He = (...e) => tr().React.useRef(...e), C = (...e) => tr().React.useState(...e), xe = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], tr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return cl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Le = xe("Alert"), A = xe("Button"), du = xe("Checkbox"), fu = xe("Collapse"), hu = xe("Divider"), kv = xe("Drawer"), xv = xe("Dropdown"), Dp = xe("Empty"), dl = Object.assign(xe("Form"), {
  Item: xe("Form.Item"),
  useForm: (...e) => tr().antd.Form.useForm(...e)
}), G = Object.assign(xe("Input"), {
  Number: xe("InputNumber"),
  TextArea: xe("Input.TextArea"),
  Password: xe("Input.Password")
}), Vr = xe("InputNumber"), Tv = Object.assign(xe("Layout"), {
  Header: xe("Layout.Header"),
  Content: xe("Layout.Content")
}), qr = xe("Modal"), _e = xe("Select"), z = xe("Space"), $p = xe("Spin"), dt = xe("Switch"), Ue = xe("Table"), lr = xe("Tag"), nt = xe("Upload"), M = Object.assign(xe("Typography"), {
  Title: xe("Typography.Title"),
  Text: xe("Typography.Text"),
  Paragraph: xe("Typography.Paragraph")
}), Rv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = tr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Fp = 148, Mp = 46, pu = {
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
}, gu = (e) => pu[e] ?? pu[e.split(".")[0]] ?? "#4d6bfe";
function Lp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function Pv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: gu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : gu(l),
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
      id: Lp(i),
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
function jp(e, r, t) {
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
function Av(e, r) {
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
        size: [Fp, Mp],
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
    behaviors: zp()
  };
}
const Ov = "__industrial_drag_target__", Nv = "__industrial_connect_source__", sn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, vu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Fp / 2) <= 14 && d <= Mp / 2 + 10;
};
function zp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = jp(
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
      state: Ov,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !vu(e, n) && !sn(e, n),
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
      state: Nv,
      enable: (n) => sn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : vu(e, n) ? (r.armed = !0, !0) : !1,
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
const Dv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function $v(e) {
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
    onDuplicateNode: y,
    onDeleteEdgeById: g
  } = e, m = He(null), T = He(null), k = He(!1), L = He(!1), B = He({ armed: !1 }), q = He(null), [b, S] = C(null), O = He({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  O.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const H = a.length ? a : n ? [n] : [], K = Rr(
    () => Pv(r, t, H, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), U = He(K);
  U.current = K;
  const ie = He(/* @__PURE__ */ new Set());
  ie.current = new Set(r.nodes.map((N) => N.id)), De(() => {
    const N = (ee) => {
      ee.code === "Space" && !ee.repeat && (L.current = !0);
    }, Q = (ee) => {
      ee.code === "Space" && (L.current = !1);
    }, $ = () => {
      L.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", Q), window.addEventListener("blur", $), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", Q), window.removeEventListener("blur", $);
    };
  }, []), De(() => {
    const N = m.current;
    if (!N || k.current) return;
    let Q = !1;
    return import("./esm-Cd7pW6aD.js").then(({ Graph: $ }) => {
      if (Q || !m.current || k.current) return;
      const ee = Av(U.current, N), de = new $({
        ...ee,
        behaviors: zp({
          graph: {
            getNodeData: () => {
              var P;
              return ((P = T.current) == null ? void 0 : P.getNodeData()) ?? [];
            },
            getCanvasByClient: (P) => {
              var W;
              const E = ((W = T.current) == null ? void 0 : W.getCanvasByClient(P)) ?? P;
              return [E[0], E[1]];
            }
          },
          isPanModifier: () => L.current,
          gestureOrigin: () => q.current,
          connectionState: B.current,
          allowedIds: () => ie.current,
          onPositions: (P) => O.current.onPositions(P),
          onSelectIds: (P) => c == null ? void 0 : c(P),
          onCreateEdge: (P, E) => O.current.onCreateEdge(P, E)
        })
      });
      de.on("node:click", (P) => {
        const E = Dv(P);
        E && O.current.onSelect(E);
      }), de.on("edge:click", (P) => {
        var W, Se, re;
        const E = P;
        (re = (Se = O.current).onSelectEdge) == null || re.call(Se, ((W = E.target) == null ? void 0 : W.id) ?? null);
      }), de.on("node:contextmenu", (P) => {
        var W, Se, re;
        const E = P;
        (W = E.target) != null && W.id && S({
          x: ((Se = E.client) == null ? void 0 : Se.x) ?? 0,
          y: ((re = E.client) == null ? void 0 : re.y) ?? 0,
          type: "node",
          id: E.target.id
        });
      }), de.on("edge:contextmenu", (P) => {
        var W, Se, re;
        const E = P;
        (W = E.target) != null && W.id && S({
          x: ((Se = E.client) == null ? void 0 : Se.x) ?? 0,
          y: ((re = E.client) == null ? void 0 : re.y) ?? 0,
          type: "edge",
          id: E.target.id
        });
      }), de.on("canvas:click", () => O.current.onSelect(null)), de.on("pointerdown", (P) => {
        const E = P;
        q.current = E.client ? { x: E.client.x, y: E.client.y } : null;
      }), de.on("pointerup", () => {
        queueMicrotask(() => {
          B.current.armed = !1, q.current = null;
        });
      }), T.current = de, N.__industrialGraph = de, f == null || f(de), k.current = !0, de.render();
    }), () => {
      Q = !0;
    };
  }, []), De(() => {
    const N = T.current;
    !N || !k.current || (N.setData(K), N.draw());
  }, [K]), De(() => () => {
    var N;
    (N = T.current) == null || N.destroy(), T.current = null, k.current = !1;
  }, []);
  const te = () => {
    const N = T.current;
    if (!N) return;
    const Q = N.getNodeData().map((ee) => ({
      id: String(ee.id),
      data: ee.data ?? {},
      style: ee.style ?? {}
    })), $ = jp({ nodes: Q }, ie.current);
    O.current.onPositions($);
  };
  return /* @__PURE__ */ u("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ I("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ u(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (N) => N.preventDefault(),
        onDrop: (N) => {
          N.preventDefault();
          const Q = N.dataTransfer.getData("application/x-industrial-node") || N.dataTransfer.getData("text/plain");
          if (!Q) return;
          const $ = T.current, ee = m.current;
          if (!$ || !ee) return;
          const de = ee.getBoundingClientRect(), P = $.getCanvasByViewport([
            N.clientX - de.left,
            N.clientY - de.top
          ]);
          O.current.onDropNode(Q, P[0], P[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ I(Ar, { children: [
      /* @__PURE__ */ u(
        A,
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
      /* @__PURE__ */ u(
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
    ] }) : /* @__PURE__ */ I(Ar, { children: [
      /* @__PURE__ */ u(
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
      /* @__PURE__ */ u(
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
    /* @__PURE__ */ I("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(A, { size: "small", "data-testid": "designer-snap", onClick: te, children: "对齐到网格" })
    ] })
  ] }) });
}
function Fv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", l = a.get(o) ?? [];
    l.push(i), a.set(o, l);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ I("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u(M.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u($p, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u(M.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(Dp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ I("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u(M.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((l) => /* @__PURE__ */ I(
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
            /* @__PURE__ */ I("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ u(lr, { bordered: !1, color: "blue", children: l.version }),
              /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
            ] }),
            /* @__PURE__ */ I("div", { className: "industrial-palette-node-ports", children: [
              l.inputs.map((d) => /* @__PURE__ */ I(lr, { bordered: !1, color: "default", children: [
                "in ",
                d.name,
                ": ",
                d.type
              ] }, `in-${d.name}`)),
              l.outputs.map((d) => /* @__PURE__ */ I(lr, { bordered: !1, color: "green", children: [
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
const Tt = (e = "daily-collection") => ({
  workflowId: e,
  name: e,
  version: 1,
  nodes: [],
  edges: [],
  trigger: { kind: "manual", cron: null, eventName: null, config: {} },
  resourceReferences: [],
  layout: {}
});
function Mv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function on(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Mv(e), x: t, y: n };
}
function pr(e, r) {
  return e.get(r);
}
function Rt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function bl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function Ct(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (bl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const er = (e, r, t) => ({ path: e, code: r, message: t });
function Bp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Lv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: er(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Bp(c, r)))
    return { definition: e };
  const i = pr(t, a.type), o = pr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: er(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Rt(i, r.sourcePort, "outputs"), d = Rt(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: er(n, "PORT_MISSING", "declared port does not exist") } : bl(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: er(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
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
function jv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function zv(e, r, t) {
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
function Bv(e) {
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
function yu(e, r, t) {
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
    const d = l.configurationSchema.required ?? [];
    for (const c of d) {
      const f = o.config[c];
      (f == null || f === "") && n.push(er(
        `nodes.${o.id}.config.${c}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${c}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(er(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, l) => {
    const d = a.get(o.source), c = a.get(o.target);
    if (!d || !c) {
      n.push(er(`edges.${l}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const f = s.get(o.source), p = s.get(o.target);
    if (!f || !p) return;
    const v = Rt(f, o.sourcePort, "outputs"), y = Rt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(er(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    bl(v.type, y.type) || n.push(er(
      `edges.${l}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const l = s.get(o.id);
    if (l)
      for (const d of l.inputs.filter((c) => c.required))
        e.edges.some((c) => c.target === o.id && c.targetPort === d.name && a.has(c.source)) || n.push(er(
          `nodes.${o.id}.inputs.${d.name}`,
          "MISSING_INPUT",
          `required input '${d.name}' is not connected`
        ));
  }
  const i = Bv(e);
  return i && n.push(er(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const fl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Gv(e) {
  const r = fl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Gp(e) {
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
    if (Gp(a) === "key-value")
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
  const i = JSON.stringify(e ?? {}), [o, l] = C(() => hl(e)), [d, c] = C(i);
  De(() => {
    i !== d && (l(hl(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(mu(v).record);
  }, { duplicateKeys: p } = mu(o);
  return /* @__PURE__ */ I("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ I("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, y) => /* @__PURE__ */ I("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        _e,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, T) => T === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ u(
        A,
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
    /* @__PURE__ */ u(
      A,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ I(M.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Kv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(qt(e)), [s, i] = C(() => qt(e)), [o, l] = C(a);
  De(() => {
    a !== o && (i(qt(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(qt(c));
  };
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ I("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(s.map((v, y) => y === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ u(
        A,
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
    /* @__PURE__ */ u(A, { size: "small", type: "dashed", block: !0, onClick: () => d([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ u(M.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Vv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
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
  return /* @__PURE__ */ I("div", { children: [
    /* @__PURE__ */ u(G.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u(M.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Hv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ I("div", { children: [
    /* @__PURE__ */ u(
      _e,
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
    o && /* @__PURE__ */ I(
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
    /* @__PURE__ */ u(A, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Wv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, d = "value";
  switch (Gp(r)) {
    case "resource":
      l = /* @__PURE__ */ u(
        Hv,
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
        _e,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((c) => ({ label: String(c), value: c }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ u(Vr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(dt, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        pl,
        {
          testId: `field-${e}`,
          valueOptions: Gv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      l = /* @__PURE__ */ u(Kv, { testId: `field-${e}`, suggestions: Uv(s, i) });
      break;
    case "json":
      l = /* @__PURE__ */ u(Vv, {});
      break;
    default:
      l = /* @__PURE__ */ u(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    dl.Item,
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
function Qv(e) {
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
    onCreateResource: y,
    selectedEdgeId: g,
    sampleLines: m
  } = e, [T] = dl.useForm(), [k, L] = C("{}"), [B, q] = C(null), [b, S] = C(), [O, H] = C(), [K, U] = C(!1), [ie, te] = C(!1);
  De(() => {
    T.setFieldsValue((r == null ? void 0 : r.config) ?? {}), L(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), q(null);
  }, [T, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const me = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Q = () => {
    if (N.length > 0) {
      T.validateFields().then((P) => l(jv((r == null ? void 0 : r.config) ?? {}, P)));
      return;
    }
    try {
      const P = JSON.parse(k);
      if (P === null || typeof P != "object" || Array.isArray(P))
        throw new Error("配置必须是 JSON 对象");
      q(null), l(P);
    } catch (P) {
      q(P.message);
    }
  }, ee = (r && !K ? a.map((P, E) => ({ edge: P, index: E })).filter(({ edge: P }) => P.source === r.id || P.target === r.id) : a.map((P, E) => ({ edge: P, index: E }))).map(({ edge: P, index: E }) => ({
    ...P,
    index: E,
    key: `${E}:${P.source}->${P.target}`
  })), de = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (P, E) => /* @__PURE__ */ u(
        _e,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${E.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: E.source,
          onChange: (W) => p(E.index, { ...E, source: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (P, E) => /* @__PURE__ */ u(
        _e,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${E.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: E.target,
          onChange: (W) => p(E.index, { ...E, target: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (P, E) => {
        const W = s.get(E.source), Se = s.get(E.target);
        return /* @__PURE__ */ I("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            _e,
            {
              size: "small",
              value: E.sourcePort,
              style: { width: 110 },
              onChange: (re) => p(E.index, { ...E, sourcePort: re }),
              options: ((W == null ? void 0 : W.outputs) ?? []).map((re) => ({ label: `${re.name} (${re.type})`, value: re.name }))
            }
          ),
          /* @__PURE__ */ u(
            _e,
            {
              size: "small",
              value: E.targetPort,
              style: { width: 110 },
              onChange: (re) => p(E.index, { ...E, targetPort: re }),
              options: ((Se == null ? void 0 : Se.inputs) ?? []).map((re) => ({ label: `${re.name} (${re.type})`, value: re.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (P, E) => /* @__PURE__ */ u(A, { danger: !0, size: "small", type: "text", onClick: () => c(E.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ I("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(Dp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ I(Ar, { children: [
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u(M.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ I(z, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(lr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ I(lr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((P) => /* @__PURE__ */ I(lr, { color: P.required ? "red" : "default", children: [
          "输入 ",
          P.name,
          " · ",
          P.type
        ] }, `in-${P.name}`)),
        t == null ? void 0 : t.outputs.map((P) => /* @__PURE__ */ I(lr, { color: "green", children: [
          "输出 ",
          P.name,
          " · ",
          P.type
        ] }, `out-${P.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ I(Ar, { children: [
        /* @__PURE__ */ u(M.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ u(dl, { form: T, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([P, E]) => /* @__PURE__ */ u(
        Wv,
        {
          name: P,
          schema: E,
          required: me.has(P),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        P
      )) }),
      N.length === 0 && /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(A, { type: "link", size: "small", onClick: () => te((P) => !P), children: ie ? "收起高级配置" : "高级配置" }),
      ie && /* @__PURE__ */ I(Ar, { children: [
        /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          G.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (P) => L(P.target.value)
          }
        ),
        B && /* @__PURE__ */ u(M.Text, { type: "danger", style: { fontSize: 12 }, children: B }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ I(M.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(A, { type: "primary", block: !0, onClick: Q, children: "应用配置" }),
      /* @__PURE__ */ u(A, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const P = a.findIndex((W) => `e:${W.source}:${W.sourcePort}>${W.target}:${W.targetPort}` === g);
      if (P < 0) return null;
      const E = a[P];
      return /* @__PURE__ */ u(
        Le,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${E.source}.${E.sourcePort} → ${E.target}.${E.targetPort}`,
          description: /* @__PURE__ */ u(A, { size: "small", danger: !0, onClick: () => c(P), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ I(hu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      ee.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(A, { type: "link", size: "small", onClick: () => U((P) => !P), children: K ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ I(z, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        _e,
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
      /* @__PURE__ */ u(
        _e,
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
      /* @__PURE__ */ u(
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
    a.length === 0 ? /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(Ue, { size: "small", columns: de, dataSource: ee, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ I(Ar, { children: [
      /* @__PURE__ */ I(hu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((P, E) => /* @__PURE__ */ I("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(lr, { color: "red", children: P.code }),
        /* @__PURE__ */ I(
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
      ] }, `${P.path}-${E}`))
    ] })
  ] });
}
const Yv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class Jv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const we = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, ze = (e) => Array.isArray(e) ? e : [], F = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Ne = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function We(e) {
  const r = we(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Jv(`${r.code}: ${r.message}`);
  return e;
}
function Xv(e) {
  const r = F(e).trim().toLowerCase();
  return Yv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = we(e), t = F(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Xv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function bu(e) {
  const r = ze(e).map(Zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const ey = (e) => {
  const r = we(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function ry(e) {
  const r = we(e), t = F(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: F(_(r, "name", "title"), t),
    description: F(_(r, "description", "desc")),
    category: F(_(r, "category", "group"), "General"),
    icon: F(_(r, "icon"), "AppstoreOutlined"),
    version: F(_(r, "version"), "1.0.0"),
    inputs: bu(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: bu(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: ey(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: F(_(r, "activityType", "activity_type")),
    dependencies: ze(_(r, "dependencies")).map((n) => F(n)).filter(Boolean)
  } : null;
}
function Up(e) {
  const r = We(e), t = Array.isArray(r) ? r : ze(_(we(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(ry).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Kp(e) {
  const r = We(e), t = Array.isArray(r) ? r : ze(_(we(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = we(a), i = F(_(s, "id")).trim();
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
function Vp(e) {
  const r = we(e), t = F(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: F(_(r, "name", "title"), t),
    version: Ne(_(r, "version"), 1)
  } : null;
}
function Hp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : ze(_(we(r), "workflows", "items"))).map(Vp).filter((n) => n !== null);
}
function Pt(e) {
  const r = we(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function ty(e) {
  const r = we(e), t = F(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = we(_(r, "position", "layout"));
  return {
    id: t,
    type: F(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Pt(_(r, "config", "configuration")),
    x: Ne(_(r, "x") ?? _(n, "x"), 0),
    y: Ne(_(r, "y") ?? _(n, "y"), 0)
  };
}
function ny(e) {
  const r = we(e), t = F(_(r, "source", "from", "sourceId")).trim(), n = F(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: F(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: F(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function _u(e) {
  const r = We(e), t = we(r), n = Vp(t) ?? { workflowId: "", name: "", version: 1 }, a = ze(_(t, "nodes")).map(ty).filter((l) => l !== null), s = ze(_(t, "edges")).map(ny).filter((l) => l !== null), i = we(_(t, "trigger")), o = {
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
    resourceReferences: ze(_(t, "resourceReferences", "resource_references")).map((l) => F(l)).filter(Boolean),
    layout: Pt(_(t, "layout"))
  };
}
const Hr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function ay(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : ze(_(we(r), "resources", "items"))).map((n) => {
    const a = we(n), s = _(a, "credentialId", "credential_id");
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
function Wp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : ze(_(we(r), "credentials", "items"))).map((n) => {
    const a = we(n);
    return {
      id: F(_(a, "id"), "—"),
      name: F(_(a, "name"), "—"),
      kind: F(_(a, "kind"), "—"),
      version: Ne(_(a, "version"))
    };
  });
}
function iy(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : ze(_(we(r), "tests", "items"))).map((n) => {
    const a = we(n);
    return {
      resourceId: F(_(a, "resourceId", "resource_id"), "—"),
      ok: Hr(_(a, "ok")),
      detail: F(_(a, "detail"), "")
    };
  });
}
const Qp = (e) => {
  if (e == null) return null;
  const r = we(e);
  return Object.keys(r).length === 0 ? null : {
    code: F(_(r, "code"), "OTHER"),
    message: F(_(r, "message"), ""),
    action: F(_(r, "action"), "")
  };
};
function sy(e) {
  const r = We(e);
  return ze(_(we(r), "triggers", "items")).map((n) => {
    const a = we(n), s = (i) => _(a, i) == null ? null : F(_(a, i));
    return {
      workflowId: F(_(a, "workflowId", "workflow_id"), "—"),
      version: Ne(_(a, "version")),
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
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Ne(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Ne(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function oy(e) {
  if (e == null) return null;
  const r = We(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = ze(_(t, "files")).map((s) => {
    const i = we(s);
    return {
      path: F(_(i, "path"), "—"),
      sourceDate: F(_(i, "sourceDate"), ""),
      inLedger: Hr(_(i, "inLedger")),
      expectedTargets: Ne(_(i, "expectedTargets")),
      succeededTargets: Ne(_(i, "succeededTargets")),
      incompleteTargets: Ne(_(i, "incompleteTargets")),
      missingTargets: F(_(i, "missingTargets"), ""),
      wouldSkip: Hr(_(i, "wouldSkip")),
      wouldCollect: Hr(_(i, "wouldCollect")),
      duplicateRisk: Hr(_(i, "duplicateRisk"))
    };
  }), a = we(_(t, "summary"));
  return {
    resourceId: F(_(t, "resourceId"), "—"),
    from: F(_(t, "from"), ""),
    to: F(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Ne(_(a, "discovered")),
      alreadyComplete: Ne(_(a, "alreadyComplete")),
      needsCollection: Ne(_(a, "needsCollection")),
      duplicateRisk: Ne(_(a, "duplicateRisk"))
    }
  };
}
function ly(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : ze(_(we(r), "files", "items"))).map((n) => {
    const a = we(n);
    return {
      id: F(_(a, "id"), "—"),
      collectionId: F(_(a, "collectionId", "runId"), ""),
      runId: F(_(a, "runId", "collectionId"), ""),
      path: F(_(a, "path"), "—"),
      identityKey: F(_(a, "identityKey"), ""),
      sourceResourceId: F(_(a, "sourceResourceId"), ""),
      length: Ne(_(a, "length")),
      sourceDate: F(_(a, "sourceDate"), ""),
      collectedAt: F(_(a, "collectedAt"), ""),
      status: F(_(a, "status"), "—"),
      deliveries: ze(_(a, "deliveries")).map((s) => {
        const i = we(s);
        return {
          id: F(_(i, "id"), "—"),
          collectionFileId: F(_(i, "collectionFileId"), ""),
          runId: F(_(i, "runId"), ""),
          collectionId: F(_(i, "collectionId", "runId"), ""),
          targetId: F(_(i, "targetId"), "—"),
          targetKind: F(_(i, "targetKind"), "record"),
          status: F(_(i, "status"), "—"),
          attempts: Ne(_(i, "attempts")),
          records: Ne(_(i, "records")),
          error: _(i, "error") == null ? null : F(_(i, "error")),
          accepted: Ne(_(i, "accepted")),
          rejected: Ne(_(i, "rejected")),
          warnings: Ne(_(i, "warnings")),
          diagnosis: Qp(_(i, "diagnosis"))
        };
      })
    };
  });
}
function uy(e) {
  const r = We(e), t = we(r), n = ze(_(t, "runs")).map((s) => {
    const i = we(s);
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
  }), a = ze(_(t, "deliveries")).map((s) => {
    const i = we(s);
    return {
      id: F(_(i, "id"), "—"),
      collectionFileId: F(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: F(_(i, "runId"), ""),
      collectionId: F(_(i, "collectionId", "runId"), ""),
      targetId: F(_(i, "targetId", "target_id"), "—"),
      targetKind: F(_(i, "targetKind", "target_kind"), "record"),
      status: F(_(i, "status"), "—"),
      attempts: Ne(_(i, "attempts")),
      records: Ne(_(i, "records")),
      error: _(i, "error") == null ? null : F(_(i, "error")),
      diagnosis: Qp(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function cy(e) {
  if (e == null) return null;
  const r = We(e), t = we(r);
  if (Object.keys(t).length === 0) return null;
  const n = ze(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = we(a);
    return {
      nodeId: F(_(s, "nodeId", "node_id"), "—"),
      status: F(_(s, "status"), "—"),
      records: Ne(_(s, "records")),
      files: Ne(_(s, "files")),
      error: _(s, "error") == null ? null : F(_(s, "error"), void 0),
      samples: ze(_(s, "samples")).slice(0, 3).map((i) => F(i))
    };
  });
  return {
    status: F(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : F(_(t, "error"), void 0),
    executed: ze(_(t, "executed")).map((a) => F(a)),
    instanceId: _(t, "instanceId") == null ? null : F(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : F(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const dy = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], fy = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function hy({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, l] = C(t), [d, c] = C([]), [f, p] = C(null);
  De(() => {
    l(t);
  }, [t]), De(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => c(sy(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = d.find((g) => g.workflowId === i);
  return /* @__PURE__ */ u(
    qr,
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
        if (o.kind === "file" && !wu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(M.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(z, { wrap: !0, children: dy.map((g) => /* @__PURE__ */ u(
            A,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(z, { wrap: !0, children: /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: wu(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(M.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ I(z, { wrap: !0, children: [
            /* @__PURE__ */ u(M.Text, { children: "常用" }),
            fy.map((g) => /* @__PURE__ */ u(
              A,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: py(o),
              onChange: (g) => l({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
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
                render: (g, m) => m.lastFireStatus ? `${m.lastFireStatus} · ${m.lastFireDueAt ?? "—"} · ${m.lastFireAttempts ?? 0} 次` + (m.skippedFires ? ` · 跳过≥${m.skippedFires}` : "") + (m.backlogTruncated ? " · 积压扫描截断" : "") : "—"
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
function wu(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function py(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function gy({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = C(null), [l, d] = C(null), [c, f] = C(!1), p = j(async () => {
    f(!0), d(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(oy(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      d(v instanceof Error ? v.message : String(v));
    } finally {
      f(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ u(
    qr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(A, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(A, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(z, { children: [
          /* @__PURE__ */ I(A, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ I(Ar, { children: [
          /* @__PURE__ */ I(M.Text, { children: [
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
var St = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function vy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function _l(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var dn, Iu;
function yy() {
  if (Iu) return dn;
  Iu = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return dn = e, dn;
}
var fn, Cu;
function Wr() {
  if (Cu) return fn;
  Cu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return fn = e, fn;
}
var hn, qu;
function $t() {
  if (qu) return hn;
  qu = 1;
  var e = Wr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return hn = r, hn;
}
var pn, Su;
function my() {
  if (Su) return pn;
  Su = 1;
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
var gn, Eu;
function by() {
  if (Eu) return gn;
  Eu = 1;
  var e = $t();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return gn = r, gn;
}
var vn, ku;
function _y() {
  if (ku) return vn;
  ku = 1;
  var e = $t();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return vn = r, vn;
}
var yn, xu;
function wy() {
  if (xu) return yn;
  xu = 1;
  var e = $t();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return yn = r, yn;
}
var mn, Tu;
function Ft() {
  if (Tu) return mn;
  Tu = 1;
  var e = yy(), r = my(), t = by(), n = _y(), a = wy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, mn = s, mn;
}
var bn, Ru;
function Iy() {
  if (Ru) return bn;
  Ru = 1;
  var e = Ft();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return bn = r, bn;
}
var _n, Pu;
function Cy() {
  if (Pu) return _n;
  Pu = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return _n = e, _n;
}
var wn, Au;
function qy() {
  if (Au) return wn;
  Au = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return wn = e, wn;
}
var In, Ou;
function Sy() {
  if (Ou) return In;
  Ou = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return In = e, In;
}
var Cn, Nu;
function Yp() {
  if (Nu) return Cn;
  Nu = 1;
  var e = typeof St == "object" && St && St.Object === Object && St;
  return Cn = e, Cn;
}
var qn, Du;
function gr() {
  if (Du) return qn;
  Du = 1;
  var e = Yp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return qn = t, qn;
}
var Sn, $u;
function Qr() {
  if ($u) return Sn;
  $u = 1;
  var e = gr(), r = e.Symbol;
  return Sn = r, Sn;
}
var En, Fu;
function Ey() {
  if (Fu) return En;
  Fu = 1;
  var e = Qr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return En = s, En;
}
var kn, Mu;
function ky() {
  if (Mu) return kn;
  Mu = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return kn = t, kn;
}
var xn, Lu;
function jr() {
  if (Lu) return xn;
  Lu = 1;
  var e = Qr(), r = Ey(), t = ky(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return xn = i, xn;
}
var Tn, ju;
function dr() {
  if (ju) return Tn;
  ju = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Tn = e, Tn;
}
var Rn, zu;
function pt() {
  if (zu) return Rn;
  zu = 1;
  var e = jr(), r = dr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Rn = i, Rn;
}
var Pn, Bu;
function xy() {
  if (Bu) return Pn;
  Bu = 1;
  var e = gr(), r = e["__core-js_shared__"];
  return Pn = r, Pn;
}
var An, Gu;
function Ty() {
  if (Gu) return An;
  Gu = 1;
  var e = xy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return An = t, An;
}
var On, Uu;
function Jp() {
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
var Nn, Ku;
function Ry() {
  if (Ku) return Nn;
  Ku = 1;
  var e = pt(), r = Ty(), t = dr(), n = Jp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : s;
    return v.test(n(p));
  }
  return Nn = f, Nn;
}
var Dn, Vu;
function Py() {
  if (Vu) return Dn;
  Vu = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Dn = e, Dn;
}
var $n, Hu;
function zr() {
  if (Hu) return $n;
  Hu = 1;
  var e = Ry(), r = Py();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return $n = t, $n;
}
var Fn, Wu;
function wl() {
  if (Wu) return Fn;
  Wu = 1;
  var e = zr(), r = gr(), t = e(r, "Map");
  return Fn = t, Fn;
}
var Mn, Qu;
function Mt() {
  if (Qu) return Mn;
  Qu = 1;
  var e = zr(), r = e(Object, "create");
  return Mn = r, Mn;
}
var Ln, Yu;
function Ay() {
  if (Yu) return Ln;
  Yu = 1;
  var e = Mt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Ln = r, Ln;
}
var jn, Ju;
function Oy() {
  if (Ju) return jn;
  Ju = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return jn = e, jn;
}
var zn, Xu;
function Ny() {
  if (Xu) return zn;
  Xu = 1;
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
var Bn, Zu;
function Dy() {
  if (Zu) return Bn;
  Zu = 1;
  var e = Mt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Bn = n, Bn;
}
var Gn, ec;
function $y() {
  if (ec) return Gn;
  ec = 1;
  var e = Mt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Gn = t, Gn;
}
var Un, rc;
function Fy() {
  if (rc) return Un;
  rc = 1;
  var e = Ay(), r = Oy(), t = Ny(), n = Dy(), a = $y();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Un = s, Un;
}
var Kn, tc;
function My() {
  if (tc) return Kn;
  tc = 1;
  var e = Fy(), r = Ft(), t = wl();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Kn = n, Kn;
}
var Vn, nc;
function Ly() {
  if (nc) return Vn;
  nc = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Vn = e, Vn;
}
var Hn, ac;
function Lt() {
  if (ac) return Hn;
  ac = 1;
  var e = Ly();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Hn = r, Hn;
}
var Wn, ic;
function jy() {
  if (ic) return Wn;
  ic = 1;
  var e = Lt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Wn = r, Wn;
}
var Qn, sc;
function zy() {
  if (sc) return Qn;
  sc = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Qn = r, Qn;
}
var Yn, oc;
function By() {
  if (oc) return Yn;
  oc = 1;
  var e = Lt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Yn = r, Yn;
}
var Jn, lc;
function Gy() {
  if (lc) return Jn;
  lc = 1;
  var e = Lt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Jn = r, Jn;
}
var Xn, uc;
function Il() {
  if (uc) return Xn;
  uc = 1;
  var e = My(), r = jy(), t = zy(), n = By(), a = Gy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Xn = s, Xn;
}
var Zn, cc;
function Uy() {
  if (cc) return Zn;
  cc = 1;
  var e = Ft(), r = wl(), t = Il(), n = 200;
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
var ea, dc;
function jt() {
  if (dc) return ea;
  dc = 1;
  var e = Ft(), r = Iy(), t = Cy(), n = qy(), a = Sy(), s = Uy();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ea = i, ea;
}
var ra, fc;
function Cl() {
  if (fc) return ra;
  fc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ra = e, ra;
}
var ta, hc;
function Xp() {
  if (hc) return ta;
  hc = 1;
  var e = zr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ta = r, ta;
}
var na, pc;
function zt() {
  if (pc) return na;
  pc = 1;
  var e = Xp();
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
var aa, gc;
function Bt() {
  if (gc) return aa;
  gc = 1;
  var e = zt(), r = Wr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return aa = a, aa;
}
var ia, vc;
function gt() {
  if (vc) return ia;
  vc = 1;
  var e = Bt(), r = zt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = i ? i(s[c], n[c], c, s, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(s, c, f) : e(s, c, f);
    }
    return s;
  }
  return ia = t, ia;
}
var sa, yc;
function Ky() {
  if (yc) return sa;
  yc = 1;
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
var la, bc;
function Vy() {
  if (bc) return la;
  bc = 1;
  var e = jr(), r = br(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return la = n, la;
}
var ua, _c;
function vt() {
  if (_c) return ua;
  _c = 1;
  var e = Vy(), r = br(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ua = s, ua;
}
var ca, wc;
function Be() {
  if (wc) return ca;
  wc = 1;
  var e = Array.isArray;
  return ca = e, ca;
}
var it = { exports: {} }, da, Ic;
function Hy() {
  if (Ic) return da;
  Ic = 1;
  function e() {
    return !1;
  }
  return da = e, da;
}
it.exports;
var Cc;
function Yr() {
  return Cc || (Cc = 1, function(e, r) {
    var t = gr(), n = Hy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(it, it.exports)), it.exports;
}
var fa, qc;
function Gt() {
  if (qc) return fa;
  qc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return fa = t, fa;
}
var ha, Sc;
function ql() {
  if (Sc) return ha;
  Sc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ha = r, ha;
}
var pa, Ec;
function Wy() {
  if (Ec) return pa;
  Ec = 1;
  var e = jr(), r = ql(), t = br(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", T = "[object DataView]", k = "[object Float32Array]", L = "[object Float64Array]", B = "[object Int8Array]", q = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", O = "[object Uint8ClampedArray]", H = "[object Uint16Array]", K = "[object Uint32Array]", U = {};
  U[k] = U[L] = U[B] = U[q] = U[b] = U[S] = U[O] = U[H] = U[K] = !0, U[n] = U[a] = U[m] = U[s] = U[T] = U[i] = U[o] = U[l] = U[d] = U[c] = U[f] = U[p] = U[v] = U[y] = U[g] = !1;
  function ie(te) {
    return t(te) && r(te.length) && !!U[e(te)];
  }
  return pa = ie, pa;
}
var ga, kc;
function Ut() {
  if (kc) return ga;
  kc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ga = e, ga;
}
var st = { exports: {} };
st.exports;
var xc;
function Sl() {
  return xc || (xc = 1, function(e, r) {
    var t = Yp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(st, st.exports)), st.exports;
}
var va, Tc;
function yt() {
  if (Tc) return va;
  Tc = 1;
  var e = Wy(), r = Ut(), t = Sl(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return va = a, va;
}
var ya, Rc;
function Zp() {
  if (Rc) return ya;
  Rc = 1;
  var e = Ky(), r = vt(), t = Be(), n = Yr(), a = Gt(), s = yt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), y = !f && !p && !v && s(d), g = f || p || v || y, m = g ? e(d.length, String) : [], T = m.length;
    for (var k in d)
      (c || o.call(d, k)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      a(k, T))) && m.push(k);
    return m;
  }
  return ya = l, ya;
}
var ma, Pc;
function Kt() {
  if (Pc) return ma;
  Pc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ma = r, ma;
}
var ba, Ac;
function eg() {
  if (Ac) return ba;
  Ac = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ba = e, ba;
}
var _a, Oc;
function Qy() {
  if (Oc) return _a;
  Oc = 1;
  var e = eg(), r = e(Object.keys, Object);
  return _a = r, _a;
}
var wa, Nc;
function El() {
  if (Nc) return wa;
  Nc = 1;
  var e = Kt(), r = Qy(), t = Object.prototype, n = t.hasOwnProperty;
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
var Ia, Dc;
function Er() {
  if (Dc) return Ia;
  Dc = 1;
  var e = pt(), r = ql();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ia = t, Ia;
}
var Ca, $c;
function Dr() {
  if ($c) return Ca;
  $c = 1;
  var e = Zp(), r = El(), t = Er();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Ca = n, Ca;
}
var qa, Fc;
function Yy() {
  if (Fc) return qa;
  Fc = 1;
  var e = gt(), r = Dr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var Sa, Mc;
function Jy() {
  if (Mc) return Sa;
  Mc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Sa = e, Sa;
}
var Ea, Lc;
function Xy() {
  if (Lc) return Ea;
  Lc = 1;
  var e = dr(), r = Kt(), t = Jy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return Ea = s, Ea;
}
var ka, jc;
function Br() {
  if (jc) return ka;
  jc = 1;
  var e = Zp(), r = Xy(), t = Er();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return ka = n, ka;
}
var xa, zc;
function Zy() {
  if (zc) return xa;
  zc = 1;
  var e = gt(), r = Br();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return xa = t, xa;
}
var ot = { exports: {} };
ot.exports;
var Bc;
function rg() {
  return Bc || (Bc = 1, function(e, r) {
    var t = gr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(ot, ot.exports)), ot.exports;
}
var Ta, Gc;
function tg() {
  if (Gc) return Ta;
  Gc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Ta = e, Ta;
}
var Ra, Uc;
function ng() {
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
var Pa, Kc;
function ag() {
  if (Kc) return Pa;
  Kc = 1;
  function e() {
    return [];
  }
  return Pa = e, Pa;
}
var Aa, Vc;
function kl() {
  if (Vc) return Aa;
  Vc = 1;
  var e = ng(), r = ag(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Aa = s, Aa;
}
var Oa, Hc;
function em() {
  if (Hc) return Oa;
  Hc = 1;
  var e = gt(), r = kl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Oa = t, Oa;
}
var Na, Wc;
function xl() {
  if (Wc) return Na;
  Wc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Na = e, Na;
}
var Da, Qc;
function Vt() {
  if (Qc) return Da;
  Qc = 1;
  var e = eg(), r = e(Object.getPrototypeOf, Object);
  return Da = r, Da;
}
var $a, Yc;
function ig() {
  if (Yc) return $a;
  Yc = 1;
  var e = xl(), r = Vt(), t = kl(), n = ag(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return $a = s, $a;
}
var Fa, Jc;
function rm() {
  if (Jc) return Fa;
  Jc = 1;
  var e = gt(), r = ig();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Fa = t, Fa;
}
var Ma, Xc;
function sg() {
  if (Xc) return Ma;
  Xc = 1;
  var e = xl(), r = Be();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ma = t, Ma;
}
var La, Zc;
function og() {
  if (Zc) return La;
  Zc = 1;
  var e = sg(), r = kl(), t = Dr();
  function n(a) {
    return e(a, t, r);
  }
  return La = n, La;
}
var ja, ed;
function tm() {
  if (ed) return ja;
  ed = 1;
  var e = sg(), r = ig(), t = Br();
  function n(a) {
    return e(a, t, r);
  }
  return ja = n, ja;
}
var za, rd;
function nm() {
  if (rd) return za;
  rd = 1;
  var e = zr(), r = gr(), t = e(r, "DataView");
  return za = t, za;
}
var Ba, td;
function am() {
  if (td) return Ba;
  td = 1;
  var e = zr(), r = gr(), t = e(r, "Promise");
  return Ba = t, Ba;
}
var Ga, nd;
function lg() {
  if (nd) return Ga;
  nd = 1;
  var e = zr(), r = gr(), t = e(r, "Set");
  return Ga = t, Ga;
}
var Ua, ad;
function im() {
  if (ad) return Ua;
  ad = 1;
  var e = zr(), r = gr(), t = e(r, "WeakMap");
  return Ua = t, Ua;
}
var Ka, id;
function Jr() {
  if (id) return Ka;
  id = 1;
  var e = nm(), r = wl(), t = am(), n = lg(), a = im(), s = jr(), i = Jp(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), T = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != d || n && k(new n()) != c || a && k(new a()) != f) && (k = function(L) {
    var B = s(L), q = B == l ? L.constructor : void 0, b = q ? i(q) : "";
    if (b)
      switch (b) {
        case v:
          return p;
        case y:
          return o;
        case g:
          return d;
        case m:
          return c;
        case T:
          return f;
      }
    return B;
  }), Ka = k, Ka;
}
var Va, sd;
function sm() {
  if (sd) return Va;
  sd = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Va = t, Va;
}
var Ha, od;
function ug() {
  if (od) return Ha;
  od = 1;
  var e = gr(), r = e.Uint8Array;
  return Ha = r, Ha;
}
var Wa, ld;
function Tl() {
  if (ld) return Wa;
  ld = 1;
  var e = ug();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Wa = r, Wa;
}
var Qa, ud;
function om() {
  if (ud) return Qa;
  ud = 1;
  var e = Tl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Qa = r, Qa;
}
var Ya, cd;
function lm() {
  if (cd) return Ya;
  cd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ya = r, Ya;
}
var Ja, dd;
function um() {
  if (dd) return Ja;
  dd = 1;
  var e = Qr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Ja = n, Ja;
}
var Xa, fd;
function cg() {
  if (fd) return Xa;
  fd = 1;
  var e = Tl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Xa = r, Xa;
}
var Za, hd;
function cm() {
  if (hd) return Za;
  hd = 1;
  var e = Tl(), r = om(), t = lm(), n = um(), a = cg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", T = "[object Int8Array]", k = "[object Int16Array]", L = "[object Int32Array]", B = "[object Uint8Array]", q = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function O(H, K, U) {
    var ie = H.constructor;
    switch (K) {
      case v:
        return e(H);
      case s:
      case i:
        return new ie(+H);
      case y:
        return r(H, U);
      case g:
      case m:
      case T:
      case k:
      case L:
      case B:
      case q:
      case b:
      case S:
        return a(H, U);
      case o:
        return new ie();
      case l:
      case f:
        return new ie(H);
      case d:
        return t(H);
      case c:
        return new ie();
      case p:
        return n(H);
    }
  }
  return Za = O, Za;
}
var ei, pd;
function dg() {
  if (pd) return ei;
  pd = 1;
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
var ri, gd;
function fg() {
  if (gd) return ri;
  gd = 1;
  var e = dg(), r = Vt(), t = Kt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ri = n, ri;
}
var ti, vd;
function dm() {
  if (vd) return ti;
  vd = 1;
  var e = Jr(), r = br(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ti = n, ti;
}
var ni, yd;
function fm() {
  if (yd) return ni;
  yd = 1;
  var e = dm(), r = Ut(), t = Sl(), n = t && t.isMap, a = n ? r(n) : e;
  return ni = a, ni;
}
var ai, md;
function hm() {
  if (md) return ai;
  md = 1;
  var e = Jr(), r = br(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ai = n, ai;
}
var ii, bd;
function pm() {
  if (bd) return ii;
  bd = 1;
  var e = hm(), r = Ut(), t = Sl(), n = t && t.isSet, a = n ? r(n) : e;
  return ii = a, ii;
}
var si, _d;
function hg() {
  if (_d) return si;
  _d = 1;
  var e = jt(), r = Cl(), t = Bt(), n = Yy(), a = Zy(), s = rg(), i = tg(), o = em(), l = rm(), d = og(), c = tm(), f = Jr(), p = sm(), v = cm(), y = fg(), g = Be(), m = Yr(), T = fm(), k = dr(), L = pm(), B = Dr(), q = Br(), b = 1, S = 2, O = 4, H = "[object Arguments]", K = "[object Array]", U = "[object Boolean]", ie = "[object Date]", te = "[object Error]", me = "[object Function]", N = "[object GeneratorFunction]", Q = "[object Map]", $ = "[object Number]", ee = "[object Object]", de = "[object RegExp]", P = "[object Set]", E = "[object String]", W = "[object Symbol]", Se = "[object WeakMap]", re = "[object ArrayBuffer]", D = "[object DataView]", ve = "[object Float32Array]", fe = "[object Float64Array]", Fe = "[object Int8Array]", X = "[object Int16Array]", Ce = "[object Int32Array]", Me = "[object Uint8Array]", Qe = "[object Uint8ClampedArray]", ur = "[object Uint16Array]", je = "[object Uint32Array]", be = {};
  be[H] = be[K] = be[re] = be[D] = be[U] = be[ie] = be[ve] = be[fe] = be[Fe] = be[X] = be[Ce] = be[Q] = be[$] = be[ee] = be[de] = be[P] = be[E] = be[W] = be[Me] = be[Qe] = be[ur] = be[je] = !0, be[te] = be[me] = be[Se] = !1;
  function ar(ye, Ke, Ye, Re, ir, pe) {
    var Pe, sr = Ke & b, hr = Ke & S, $r = Ke & O;
    if (Ye && (Pe = ir ? Ye(ye, Re, ir, pe) : Ye(ye)), Pe !== void 0)
      return Pe;
    if (!k(ye))
      return ye;
    var Fr = g(ye);
    if (Fr) {
      if (Pe = p(ye), !sr)
        return i(ye, Pe);
    } else {
      var ne = f(ye), oe = ne == me || ne == N;
      if (m(ye))
        return s(ye, sr);
      if (ne == ee || ne == H || oe && !ir) {
        if (Pe = hr || oe ? {} : y(ye), !sr)
          return hr ? l(ye, a(Pe, ye)) : o(ye, n(Pe, ye));
      } else {
        if (!be[ne])
          return ir ? ye : {};
        Pe = v(ye, ne, sr);
      }
    }
    pe || (pe = new e());
    var Ve = pe.get(ye);
    if (Ve)
      return Ve;
    pe.set(ye, Pe), L(ye) ? ye.forEach(function(Je) {
      Pe.add(ar(Je, Ke, Ye, Je, ye, pe));
    }) : T(ye) && ye.forEach(function(Je, Xe) {
      Pe.set(Xe, ar(Je, Ke, Ye, Xe, ye, pe));
    });
    var yr = $r ? hr ? c : d : hr ? q : B, _r = Fr ? void 0 : yr(ye);
    return r(_r || ye, function(Je, Xe) {
      _r && (Xe = Je, Je = ye[Xe]), t(Pe, Xe, ar(Je, Ke, Ye, Xe, ye, pe));
    }), Pe;
  }
  return si = ar, si;
}
var oi, wd;
function gm() {
  if (wd) return oi;
  wd = 1;
  var e = hg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return oi = t, oi;
}
var li, Id;
function Rl() {
  if (Id) return li;
  Id = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return li = e, li;
}
var ui, Cd;
function vm() {
  if (Cd) return ui;
  Cd = 1;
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
  return ui = e, ui;
}
var ci, qd;
function Pl() {
  if (qd) return ci;
  qd = 1;
  var e = vm(), r = e();
  return ci = r, ci;
}
var di, Sd;
function Al() {
  if (Sd) return di;
  Sd = 1;
  var e = Pl(), r = Dr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return di = t, di;
}
var fi, Ed;
function ym() {
  if (Ed) return fi;
  Ed = 1;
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
var hi, kd;
function Ht() {
  if (kd) return hi;
  kd = 1;
  var e = Al(), r = ym(), t = r(e);
  return hi = t, hi;
}
var pi, xd;
function Gr() {
  if (xd) return pi;
  xd = 1;
  function e(r) {
    return r;
  }
  return pi = e, pi;
}
var gi, Td;
function pg() {
  if (Td) return gi;
  Td = 1;
  var e = Gr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return gi = r, gi;
}
var vi, Rd;
function gg() {
  if (Rd) return vi;
  Rd = 1;
  var e = Cl(), r = Ht(), t = pg(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return vi = a, vi;
}
var yi, Pd;
function vg() {
  return Pd || (Pd = 1, yi = gg()), yi;
}
var mi, Ad;
function mm() {
  if (Ad) return mi;
  Ad = 1;
  var e = Ht();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return mi = r, mi;
}
var bi, Od;
function bm() {
  if (Od) return bi;
  Od = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return bi = r, bi;
}
var _i, Nd;
function _m() {
  if (Nd) return _i;
  Nd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return _i = e, _i;
}
var wi, Dd;
function yg() {
  if (Dd) return wi;
  Dd = 1;
  var e = Il(), r = bm(), t = _m();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, wi = n, wi;
}
var Ii, $d;
function wm() {
  if ($d) return Ii;
  $d = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ii = e, Ii;
}
var Ci, Fd;
function mg() {
  if (Fd) return Ci;
  Fd = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Ci = e, Ci;
}
var qi, Md;
function bg() {
  if (Md) return qi;
  Md = 1;
  var e = yg(), r = wm(), t = mg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var T = -1, k = !0, L = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++T < v; ) {
      var B = i[T], q = o[T];
      if (d)
        var b = p ? d(q, B, T, o, i, f) : d(B, q, T, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        k = !1;
        break;
      }
      if (L) {
        if (!r(o, function(S, O) {
          if (!t(L, O) && (B === S || c(B, S, l, d, f)))
            return L.push(O);
        })) {
          k = !1;
          break;
        }
      } else if (!(B === q || c(B, q, l, d, f))) {
        k = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), k;
  }
  return qi = s, qi;
}
var Si, Ld;
function Im() {
  if (Ld) return Si;
  Ld = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Si = e, Si;
}
var Ei, jd;
function Ol() {
  if (jd) return Ei;
  jd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ei = e, Ei;
}
var ki, zd;
function Cm() {
  if (zd) return ki;
  zd = 1;
  var e = Qr(), r = ug(), t = Wr(), n = bg(), a = Im(), s = Ol(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", T = "[object ArrayBuffer]", k = "[object DataView]", L = e ? e.prototype : void 0, B = L ? L.valueOf : void 0;
  function q(b, S, O, H, K, U, ie) {
    switch (O) {
      case k:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case T:
        return !(b.byteLength != S.byteLength || !U(new r(b), new r(S)));
      case l:
      case d:
      case p:
        return t(+b, +S);
      case c:
        return b.name == S.name && b.message == S.message;
      case v:
      case g:
        return b == S + "";
      case f:
        var te = a;
      case y:
        var me = H & i;
        if (te || (te = s), b.size != S.size && !me)
          return !1;
        var N = ie.get(b);
        if (N)
          return N == S;
        H |= o, ie.set(b, S);
        var Q = n(te(b), te(S), H, K, U, ie);
        return ie.delete(b), Q;
      case m:
        if (B)
          return B.call(b) == B.call(S);
    }
    return !1;
  }
  return ki = q, ki;
}
var xi, Bd;
function qm() {
  if (Bd) return xi;
  Bd = 1;
  var e = og(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var T = p[m];
      if (!(f ? T in i : n.call(i, T)))
        return !1;
    }
    var k = c.get(s), L = c.get(i);
    if (k && L)
      return k == i && L == s;
    var B = !0;
    c.set(s, i), c.set(i, s);
    for (var q = f; ++m < v; ) {
      T = p[m];
      var b = s[T], S = i[T];
      if (l)
        var O = f ? l(S, b, T, i, s, c) : l(b, S, T, s, i, c);
      if (!(O === void 0 ? b === S || d(b, S, o, l, c) : O)) {
        B = !1;
        break;
      }
      q || (q = T == "constructor");
    }
    if (B && !q) {
      var H = s.constructor, K = i.constructor;
      H != K && "constructor" in s && "constructor" in i && !(typeof H == "function" && H instanceof H && typeof K == "function" && K instanceof K) && (B = !1);
    }
    return c.delete(s), c.delete(i), B;
  }
  return xi = a, xi;
}
var Ti, Gd;
function Sm() {
  if (Gd) return Ti;
  Gd = 1;
  var e = jt(), r = bg(), t = Cm(), n = qm(), a = Jr(), s = Be(), i = Yr(), o = yt(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, T, k, L, B) {
    var q = s(g), b = s(m), S = q ? c : a(g), O = b ? c : a(m);
    S = S == d ? f : S, O = O == d ? f : O;
    var H = S == f, K = O == f, U = S == O;
    if (U && i(g)) {
      if (!i(m))
        return !1;
      q = !0, H = !1;
    }
    if (U && !H)
      return B || (B = new e()), q || o(g) ? r(g, m, T, k, L, B) : t(g, m, S, T, k, L, B);
    if (!(T & l)) {
      var ie = H && v.call(g, "__wrapped__"), te = K && v.call(m, "__wrapped__");
      if (ie || te) {
        var me = ie ? g.value() : g, N = te ? m.value() : m;
        return B || (B = new e()), L(me, N, T, k, B);
      }
    }
    return U ? (B || (B = new e()), n(g, m, T, k, L, B)) : !1;
  }
  return Ti = y, Ti;
}
var Ri, Ud;
function _g() {
  if (Ud) return Ri;
  Ud = 1;
  var e = Sm(), r = br();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ri = t, Ri;
}
var Pi, Kd;
function Em() {
  if (Kd) return Pi;
  Kd = 1;
  var e = jt(), r = _g(), t = 1, n = 2;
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
      var v = p[0], y = s[v], g = p[1];
      if (f && p[2]) {
        if (y === void 0 && !(v in s))
          return !1;
      } else {
        var m = new e();
        if (l)
          var T = l(y, g, v, s, i, m);
        if (!(T === void 0 ? r(g, y, t | n, l, m) : T))
          return !1;
      }
    }
    return !0;
  }
  return Pi = a, Pi;
}
var Ai, Vd;
function wg() {
  if (Vd) return Ai;
  Vd = 1;
  var e = dr();
  function r(t) {
    return t === t && !e(t);
  }
  return Ai = r, Ai;
}
var Oi, Hd;
function km() {
  if (Hd) return Oi;
  Hd = 1;
  var e = wg(), r = Dr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Oi = t, Oi;
}
var Ni, Wd;
function Ig() {
  if (Wd) return Ni;
  Wd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ni = e, Ni;
}
var Di, Qd;
function xm() {
  if (Qd) return Di;
  Qd = 1;
  var e = Em(), r = km(), t = Ig();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Di = n, Di;
}
var $i, Yd;
function Xr() {
  if (Yd) return $i;
  Yd = 1;
  var e = jr(), r = br(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return $i = n, $i;
}
var Fi, Jd;
function Nl() {
  if (Jd) return Fi;
  Jd = 1;
  var e = Be(), r = Xr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Fi = a, Fi;
}
var Mi, Xd;
function Tm() {
  if (Xd) return Mi;
  Xd = 1;
  var e = Il(), r = "Expected a function";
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
  return t.Cache = e, Mi = t, Mi;
}
var Li, Zd;
function Rm() {
  if (Zd) return Li;
  Zd = 1;
  var e = Tm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Li = t, Li;
}
var ji, ef;
function Pm() {
  if (ef) return ji;
  ef = 1;
  var e = Rm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return ji = n, ji;
}
var zi, rf;
function Wt() {
  if (rf) return zi;
  rf = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return zi = e, zi;
}
var Bi, tf;
function Am() {
  if (tf) return Bi;
  tf = 1;
  var e = Qr(), r = Wt(), t = Be(), n = Xr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
var Gi, nf;
function Cg() {
  if (nf) return Gi;
  nf = 1;
  var e = Am();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Gi = r, Gi;
}
var Ui, af;
function Qt() {
  if (af) return Ui;
  af = 1;
  var e = Be(), r = Nl(), t = Pm(), n = Cg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Ui = a, Ui;
}
var Ki, sf;
function mt() {
  if (sf) return Ki;
  sf = 1;
  var e = Xr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Ki = r, Ki;
}
var Vi, of;
function Yt() {
  if (of) return Vi;
  of = 1;
  var e = Qt(), r = mt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Vi = t, Vi;
}
var Hi, lf;
function Om() {
  if (lf) return Hi;
  lf = 1;
  var e = Yt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Hi = r, Hi;
}
var Wi, uf;
function Nm() {
  if (uf) return Wi;
  uf = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Wi = e, Wi;
}
var Qi, cf;
function qg() {
  if (cf) return Qi;
  cf = 1;
  var e = Qt(), r = vt(), t = Be(), n = Gt(), a = ql(), s = mt();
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
  return Qi = i, Qi;
}
var Yi, df;
function Sg() {
  if (df) return Yi;
  df = 1;
  var e = Nm(), r = qg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Yi = t, Yi;
}
var Ji, ff;
function Dm() {
  if (ff) return Ji;
  ff = 1;
  var e = _g(), r = Om(), t = Sg(), n = Nl(), a = wg(), s = Ig(), i = mt(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return Ji = d, Ji;
}
var Xi, hf;
function Eg() {
  if (hf) return Xi;
  hf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Xi = e, Xi;
}
var Zi, pf;
function $m() {
  if (pf) return Zi;
  pf = 1;
  var e = Yt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Zi = r, Zi;
}
var es, gf;
function Fm() {
  if (gf) return es;
  gf = 1;
  var e = Eg(), r = $m(), t = Nl(), n = mt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return es = a, es;
}
var rs, vf;
function kr() {
  if (vf) return rs;
  vf = 1;
  var e = xm(), r = Dm(), t = Gr(), n = Be(), a = Fm();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return rs = s, rs;
}
var ts, yf;
function kg() {
  if (yf) return ts;
  yf = 1;
  var e = ng(), r = mm(), t = kr(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ts = a, ts;
}
var ns, mf;
function Mm() {
  if (mf) return ns;
  mf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return ns = t, ns;
}
var as, bf;
function xg() {
  if (bf) return as;
  bf = 1;
  var e = Mm(), r = qg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return as = t, as;
}
var is, _f;
function Lm() {
  if (_f) return is;
  _f = 1;
  var e = El(), r = Jr(), t = vt(), n = Be(), a = Er(), s = Yr(), i = Kt(), o = yt(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
  function p(v) {
    if (v == null)
      return !0;
    if (a(v) && (n(v) || typeof v == "string" || typeof v.splice == "function" || s(v) || o(v) || t(v)))
      return !v.length;
    var y = r(v);
    if (y == l || y == d)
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
var ss, wf;
function Tg() {
  if (wf) return ss;
  wf = 1;
  function e(r) {
    return r === void 0;
  }
  return ss = e, ss;
}
var os, If;
function Rg() {
  if (If) return os;
  If = 1;
  var e = Ht(), r = Er();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return os = t, os;
}
var ls, Cf;
function Pg() {
  if (Cf) return ls;
  Cf = 1;
  var e = Wt(), r = kr(), t = Rg(), n = Be();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ls = a, ls;
}
var us, qf;
function jm() {
  if (qf) return us;
  qf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return us = e, us;
}
var cs, Sf;
function zm() {
  if (Sf) return cs;
  Sf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return cs = e, cs;
}
var ds, Ef;
function Ag() {
  if (Ef) return ds;
  Ef = 1;
  var e = jm(), r = Ht(), t = kr(), n = zm(), a = Be();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return ds = s, ds;
}
var fs, kf;
function Bm() {
  if (kf) return fs;
  kf = 1;
  var e = jr(), r = Be(), t = br(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return fs = a, fs;
}
var hs, xf;
function Gm() {
  if (xf) return hs;
  xf = 1;
  var e = Eg(), r = e("length");
  return hs = r, hs;
}
var ps, Tf;
function Um() {
  if (Tf) return ps;
  Tf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return ps = l, ps;
}
var gs, Rf;
function Km() {
  if (Rf) return gs;
  Rf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = d + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + y + ")*", T = g + y + m, k = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", L = RegExp(l + "(?=" + l + ")|" + k + T, "g");
  function B(q) {
    for (var b = L.lastIndex = 0; L.test(q); )
      ++b;
    return b;
  }
  return gs = B, gs;
}
var vs, Pf;
function Vm() {
  if (Pf) return vs;
  Pf = 1;
  var e = Gm(), r = Um(), t = Km();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return vs = n, vs;
}
var ys, Af;
function Hm() {
  if (Af) return ys;
  Af = 1;
  var e = El(), r = Jr(), t = Er(), n = Bm(), a = Vm(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return ys = o, ys;
}
var ms, Of;
function Wm() {
  if (Of) return ms;
  Of = 1;
  var e = Cl(), r = dg(), t = Al(), n = kr(), a = Vt(), s = Be(), i = Yr(), o = pt(), l = dr(), d = yt();
  function c(f, p, v) {
    var y = s(f), g = y || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : l(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(T, k, L) {
      return p(v, T, k, L);
    }), v;
  }
  return ms = c, ms;
}
var bs, Nf;
function Qm() {
  if (Nf) return bs;
  Nf = 1;
  var e = Qr(), r = vt(), t = Be(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return bs = a, bs;
}
var _s, Df;
function Dl() {
  if (Df) return _s;
  Df = 1;
  var e = xl(), r = Qm();
  function t(n, a, s, i, o) {
    var l = -1, d = n.length;
    for (s || (s = r), o || (o = []); ++l < d; ) {
      var c = n[l];
      a > 0 && s(c) ? a > 1 ? t(c, a - 1, s, i, o) : e(o, c) : i || (o[o.length] = c);
    }
    return o;
  }
  return _s = t, _s;
}
var ws, $f;
function Ym() {
  if ($f) return ws;
  $f = 1;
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
var Is, Ff;
function Og() {
  if (Ff) return Is;
  Ff = 1;
  var e = Ym(), r = Math.max;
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
  return Is = t, Is;
}
var Cs, Mf;
function Jm() {
  if (Mf) return Cs;
  Mf = 1;
  var e = Rl(), r = Xp(), t = Gr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Cs = n, Cs;
}
var qs, Lf;
function Xm() {
  if (Lf) return qs;
  Lf = 1;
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
var Ss, jf;
function Ng() {
  if (jf) return Ss;
  jf = 1;
  var e = Jm(), r = Xm(), t = r(e);
  return Ss = t, Ss;
}
var Es, zf;
function Jt() {
  if (zf) return Es;
  zf = 1;
  var e = Gr(), r = Og(), t = Ng();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Es = n, Es;
}
var ks, Bf;
function Dg() {
  if (Bf) return ks;
  Bf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return ks = e, ks;
}
var xs, Gf;
function Zm() {
  if (Gf) return xs;
  Gf = 1;
  function e(r) {
    return r !== r;
  }
  return xs = e, xs;
}
var Ts, Uf;
function eb() {
  if (Uf) return Ts;
  Uf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Ts = e, Ts;
}
var Rs, Kf;
function rb() {
  if (Kf) return Rs;
  Kf = 1;
  var e = Dg(), r = Zm(), t = eb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Rs = n, Rs;
}
var Ps, Vf;
function tb() {
  if (Vf) return Ps;
  Vf = 1;
  var e = rb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ps = r, Ps;
}
var As, Hf;
function nb() {
  if (Hf) return As;
  Hf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return As = e, As;
}
var Os, Wf;
function ab() {
  if (Wf) return Os;
  Wf = 1;
  function e() {
  }
  return Os = e, Os;
}
var Ns, Qf;
function ib() {
  if (Qf) return Ns;
  Qf = 1;
  var e = lg(), r = ab(), t = Ol(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ns = a, Ns;
}
var Ds, Yf;
function sb() {
  if (Yf) return Ds;
  Yf = 1;
  var e = yg(), r = tb(), t = nb(), n = mg(), a = ib(), s = Ol(), i = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, y = !0, g = [], m = g;
    if (c)
      y = !1, p = t;
    else if (v >= i) {
      var T = d ? null : a(l);
      if (T)
        return s(T);
      y = !1, p = n, m = new e();
    } else
      m = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var k = l[f], L = d ? d(k) : k;
        if (k = c || k !== 0 ? k : 0, y && L === L) {
          for (var B = m.length; B--; )
            if (m[B] === L)
              continue e;
          d && m.push(L), g.push(k);
        } else p(m, L, c) || (m !== g && m.push(L), g.push(k));
      }
    return g;
  }
  return Ds = o, Ds;
}
var $s, Jf;
function $g() {
  if (Jf) return $s;
  Jf = 1;
  var e = Er(), r = br();
  function t(n) {
    return r(n) && e(n);
  }
  return $s = t, $s;
}
var Fs, Xf;
function ob() {
  if (Xf) return Fs;
  Xf = 1;
  var e = Dl(), r = Jt(), t = sb(), n = $g(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Fs = a, Fs;
}
var Ms, Zf;
function lb() {
  if (Zf) return Ms;
  Zf = 1;
  var e = Wt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ms = r, Ms;
}
var Ls, eh;
function Fg() {
  if (eh) return Ls;
  eh = 1;
  var e = lb(), r = Dr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ls = t, Ls;
}
var js, rh;
function fr() {
  if (rh) return js;
  rh = 1;
  var e;
  if (typeof _l == "function")
    try {
      e = {
        clone: gm(),
        constant: Rl(),
        each: vg(),
        filter: kg(),
        has: xg(),
        isArray: Be(),
        isEmpty: Lm(),
        isFunction: pt(),
        isUndefined: Tg(),
        keys: Dr(),
        map: Pg(),
        reduce: Ag(),
        size: Hm(),
        transform: Wm(),
        union: ob(),
        values: Fg()
      };
    } catch {
    }
  return e || (e = window._), js = e, js;
}
var zs, th;
function $l() {
  if (th) return zs;
  th = 1;
  var e = fr();
  zs = a;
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
    return e.each(c, function(y) {
      p.length > 1 ? v.setNode(y, f) : v.setNode(y);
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
    e.each(this._nodes, function(g, m) {
      c(m) && f.setNode(m, g);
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
  }, a.prototype.setDefaultEdgeLabel = function(c) {
    return e.isFunction(c) || (c = e.constant(c)), this._defaultEdgeLabelFn = c, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(c, f) {
    var p = this, v = arguments;
    return e.reduce(c, function(y, g) {
      return v.length > 1 ? p.setEdge(y, g, f) : p.setEdge(y, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var c, f, p, v, y = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (c = g.v, f = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], y = !0)) : (c = g, f = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], y = !0)), c = "" + c, f = "" + f, e.isUndefined(p) || (p = "" + p);
    var m = o(this._isDirected, c, f, p);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(c), this.setNode(f), this._edgeLabels[m] = y ? v : this._defaultEdgeLabelFn(c, f, p);
    var T = l(this._isDirected, c, f, p);
    return c = T.v, f = T.w, Object.freeze(T), this._edgeObjs[m] = T, s(this._preds[f], c), s(this._sucs[c], f), this._in[f][m] = T, this._out[c][m] = T, this._edgeCount++, this;
  }, a.prototype.edge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(c, f, p) {
    var v = arguments.length === 1 ? d(this._isDirected, arguments[0]) : o(this._isDirected, c, f, p), y = this._edgeObjs[v];
    return y && (c = y.v, f = y.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[f], c), i(this._sucs[c], f), delete this._in[f][v], delete this._out[c][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(c, f) {
    var p = this._in[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.v === f;
      }) : v;
    }
  }, a.prototype.outEdges = function(c, f) {
    var p = this._out[c];
    if (p) {
      var v = e.values(p);
      return f ? e.filter(v, function(y) {
        return y.w === f;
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
    var y = "" + f, g = "" + p;
    if (!c && y > g) {
      var m = y;
      y = g, g = m;
    }
    return y + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function l(c, f, p, v) {
    var y = "" + f, g = "" + p;
    if (!c && y > g) {
      var m = y;
      y = g, g = m;
    }
    var T = { v: y, w: g };
    return v && (T.name = v), T;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return zs;
}
var Bs, nh;
function ub() {
  return nh || (nh = 1, Bs = "2.1.8"), Bs;
}
var Gs, ah;
function cb() {
  return ah || (ah = 1, Gs = {
    Graph: $l(),
    version: ub()
  }), Gs;
}
var Us, ih;
function db() {
  if (ih) return Us;
  ih = 1;
  var e = fr(), r = $l();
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
  return Us;
}
var Ks, sh;
function fb() {
  if (sh) return Ks;
  sh = 1;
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
var Vs, oh;
function Mg() {
  if (oh) return Vs;
  oh = 1;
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
var Hs, lh;
function Lg() {
  if (lh) return Hs;
  lh = 1;
  var e = fr(), r = Mg();
  Hs = n;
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
    var d = {}, c = new r(), f, p, v = function(y) {
      var g = y.v !== f ? y.v : y.w, m = d[g], T = o(y), k = p.distance + T;
      if (T < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + T);
      k < m.distance && (m.distance = k, m.predecessor = f, c.decrease(g, k));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      d[y] = { distance: g }, c.add(y, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return Hs;
}
var Ws, uh;
function hb() {
  if (uh) return Ws;
  uh = 1;
  var e = Lg(), r = fr();
  Ws = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ws;
}
var Qs, ch;
function jg() {
  if (ch) return Qs;
  ch = 1;
  var e = fr();
  Qs = r;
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
  return Qs;
}
var Ys, dh;
function pb() {
  if (dh) return Ys;
  dh = 1;
  var e = fr(), r = jg();
  Ys = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ys;
}
var Js, fh;
function gb() {
  if (fh) return Js;
  fh = 1;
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
          var y = p[d], g = c[v], m = p[v], T = y.distance + g.distance;
          T < m.distance && (m.distance = T, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Js;
}
var Xs, hh;
function zg() {
  if (hh) return Xs;
  hh = 1;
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
var Zs, ph;
function vb() {
  if (ph) return Zs;
  ph = 1;
  var e = zg();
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
var eo, gh;
function Bg() {
  if (gh) return eo;
  gh = 1;
  var e = fr();
  eo = r;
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
  return eo;
}
var ro, vh;
function yb() {
  if (vh) return ro;
  vh = 1;
  var e = Bg();
  ro = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return ro;
}
var to, yh;
function mb() {
  if (yh) return to;
  yh = 1;
  var e = Bg();
  to = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return to;
}
var no, mh;
function bb() {
  if (mh) return no;
  mh = 1;
  var e = fr(), r = $l(), t = Mg();
  no = n;
  function n(a, s) {
    var i = new r(), o = {}, l = new t(), d;
    function c(p) {
      var v = p.v === d ? p.w : p.v, y = l.priority(v);
      if (y !== void 0) {
        var g = s(p);
        g < y && (o[v] = d, l.decrease(v, g));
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
  return no;
}
var ao, bh;
function _b() {
  return bh || (bh = 1, ao = {
    components: fb(),
    dijkstra: Lg(),
    dijkstraAll: hb(),
    findCycles: pb(),
    floydWarshall: gb(),
    isAcyclic: vb(),
    postorder: yb(),
    preorder: mb(),
    prim: bb(),
    tarjan: jg(),
    topsort: zg()
  }), ao;
}
var io, _h;
function wb() {
  if (_h) return io;
  _h = 1;
  var e = cb();
  return io = {
    Graph: e.Graph,
    json: db(),
    alg: _b(),
    version: e.version
  }, io;
}
var At;
if (typeof _l == "function")
  try {
    At = wb();
  } catch {
  }
At || (At = window.graphlib);
var vr = At, so, wh;
function Ib() {
  if (wh) return so;
  wh = 1;
  var e = hg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return so = n, so;
}
var oo, Ih;
function Xt() {
  if (Ih) return oo;
  Ih = 1;
  var e = Wr(), r = Er(), t = Gt(), n = dr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return oo = a, oo;
}
var lo, Ch;
function Cb() {
  if (Ch) return lo;
  Ch = 1;
  var e = Jt(), r = Wr(), t = Xt(), n = Br(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], T = o[m];
        (T === void 0 || r(T, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return lo = i, lo;
}
var uo, qh;
function qb() {
  if (qh) return uo;
  qh = 1;
  var e = kr(), r = Er(), t = Dr();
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
  return uo = n, uo;
}
var co, Sh;
function Sb() {
  if (Sh) return co;
  Sh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return co = r, co;
}
var fo, Eh;
function Eb() {
  if (Eh) return fo;
  Eh = 1;
  var e = Sb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return fo = t, fo;
}
var ho, kh;
function kb() {
  if (kh) return ho;
  kh = 1;
  var e = Eb(), r = dr(), t = Xr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return ho = l, ho;
}
var po, xh;
function Gg() {
  if (xh) return po;
  xh = 1;
  var e = kb(), r = 1 / 0, t = 17976931348623157e292;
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
var go, Th;
function xb() {
  if (Th) return go;
  Th = 1;
  var e = Gg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return go = r, go;
}
var vo, Rh;
function Tb() {
  if (Rh) return vo;
  Rh = 1;
  var e = Dg(), r = kr(), t = xb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return vo = a, vo;
}
var yo, Ph;
function Rb() {
  if (Ph) return yo;
  Ph = 1;
  var e = qb(), r = Tb(), t = e(r);
  return yo = t, yo;
}
var mo, Ah;
function Ug() {
  if (Ah) return mo;
  Ah = 1;
  var e = Dl();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return mo = r, mo;
}
var bo, Oh;
function Pb() {
  if (Oh) return bo;
  Oh = 1;
  var e = Pl(), r = pg(), t = Br();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return bo = n, bo;
}
var _o, Nh;
function Ab() {
  if (Nh) return _o;
  Nh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return _o = e, _o;
}
var wo, Dh;
function Ob() {
  if (Dh) return wo;
  Dh = 1;
  var e = zt(), r = Al(), t = kr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return wo = n, wo;
}
var Io, $h;
function Fl() {
  if ($h) return Io;
  $h = 1;
  var e = Xr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return Io = r, Io;
}
var Co, Fh;
function Nb() {
  if (Fh) return Co;
  Fh = 1;
  function e(r, t) {
    return r > t;
  }
  return Co = e, Co;
}
var qo, Mh;
function Db() {
  if (Mh) return qo;
  Mh = 1;
  var e = Fl(), r = Nb(), t = Gr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return qo = n, qo;
}
var So, Lh;
function Kg() {
  if (Lh) return So;
  Lh = 1;
  var e = zt(), r = Wr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return So = t, So;
}
var Eo, jh;
function $b() {
  if (jh) return Eo;
  jh = 1;
  var e = jr(), r = Vt(), t = br(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return Eo = d, Eo;
}
var ko, zh;
function Vg() {
  if (zh) return ko;
  zh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return ko = e, ko;
}
var xo, Bh;
function Fb() {
  if (Bh) return xo;
  Bh = 1;
  var e = gt(), r = Br();
  function t(n) {
    return e(n, r(n));
  }
  return xo = t, xo;
}
var To, Gh;
function Mb() {
  if (Gh) return To;
  Gh = 1;
  var e = Kg(), r = rg(), t = cg(), n = tg(), a = fg(), s = vt(), i = Be(), o = $g(), l = Yr(), d = pt(), c = dr(), f = $b(), p = yt(), v = Vg(), y = Fb();
  function g(m, T, k, L, B, q, b) {
    var S = v(m, k), O = v(T, k), H = b.get(O);
    if (H) {
      e(m, k, H);
      return;
    }
    var K = q ? q(S, O, k + "", m, T, b) : void 0, U = K === void 0;
    if (U) {
      var ie = i(O), te = !ie && l(O), me = !ie && !te && p(O);
      K = O, ie || te || me ? i(S) ? K = S : o(S) ? K = n(S) : te ? (U = !1, K = r(O, !0)) : me ? (U = !1, K = t(O, !0)) : K = [] : f(O) || s(O) ? (K = S, s(S) ? K = y(S) : (!c(S) || d(S)) && (K = a(O))) : U = !1;
    }
    U && (b.set(O, K), B(K, O, L, q, b), b.delete(O)), e(m, k, K);
  }
  return To = g, To;
}
var Ro, Uh;
function Lb() {
  if (Uh) return Ro;
  Uh = 1;
  var e = jt(), r = Kg(), t = Pl(), n = Mb(), a = dr(), s = Br(), i = Vg();
  function o(l, d, c, f, p) {
    l !== d && t(d, function(v, y) {
      if (p || (p = new e()), a(v))
        n(l, d, y, c, o, f, p);
      else {
        var g = f ? f(i(l, y), v, y + "", l, d, p) : void 0;
        g === void 0 && (g = v), r(l, y, g);
      }
    }, s);
  }
  return Ro = o, Ro;
}
var Po, Kh;
function jb() {
  if (Kh) return Po;
  Kh = 1;
  var e = Jt(), r = Xt();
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
  return Po = t, Po;
}
var Ao, Vh;
function zb() {
  if (Vh) return Ao;
  Vh = 1;
  var e = Lb(), r = jb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Ao = t, Ao;
}
var Oo, Hh;
function Hg() {
  if (Hh) return Oo;
  Hh = 1;
  function e(r, t) {
    return r < t;
  }
  return Oo = e, Oo;
}
var No, Wh;
function Bb() {
  if (Wh) return No;
  Wh = 1;
  var e = Fl(), r = Hg(), t = Gr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return No = n, No;
}
var Do, Qh;
function Gb() {
  if (Qh) return Do;
  Qh = 1;
  var e = Fl(), r = kr(), t = Hg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Do = n, Do;
}
var $o, Yh;
function Ub() {
  if (Yh) return $o;
  Yh = 1;
  var e = gr(), r = function() {
    return e.Date.now();
  };
  return $o = r, $o;
}
var Fo, Jh;
function Kb() {
  if (Jh) return Fo;
  Jh = 1;
  var e = Bt(), r = Qt(), t = Gt(), n = dr(), a = mt();
  function s(i, o, l, d) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var c = -1, f = o.length, p = f - 1, v = i; v != null && ++c < f; ) {
      var y = a(o[c]), g = l;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return i;
      if (c != p) {
        var m = v[y];
        g = d ? d(m, y, v) : void 0, g === void 0 && (g = n(m) ? m : t(o[c + 1]) ? [] : {});
      }
      e(v, y, g), v = v[y];
    }
    return i;
  }
  return Fo = s, Fo;
}
var Mo, Xh;
function Vb() {
  if (Xh) return Mo;
  Xh = 1;
  var e = Yt(), r = Kb(), t = Qt();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Mo = n, Mo;
}
var Lo, Zh;
function Hb() {
  if (Zh) return Lo;
  Zh = 1;
  var e = Vb(), r = Sg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Lo = t, Lo;
}
var jo, ep;
function Wb() {
  if (ep) return jo;
  ep = 1;
  var e = Ug(), r = Og(), t = Ng();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return jo = n, jo;
}
var zo, rp;
function Qb() {
  if (rp) return zo;
  rp = 1;
  var e = Hb(), r = Wb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return zo = t, zo;
}
var Bo, tp;
function Yb() {
  if (tp) return Bo;
  tp = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Bo = t, Bo;
}
var Go, np;
function Jb() {
  if (np) return Go;
  np = 1;
  var e = Yb(), r = Xt(), t = Gg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Go = n, Go;
}
var Uo, ap;
function Xb() {
  if (ap) return Uo;
  ap = 1;
  var e = Jb(), r = e();
  return Uo = r, Uo;
}
var Ko, ip;
function Zb() {
  if (ip) return Ko;
  ip = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Ko = e, Ko;
}
var Vo, sp;
function e_() {
  if (sp) return Vo;
  sp = 1;
  var e = Xr();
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
  return Vo = r, Vo;
}
var Ho, op;
function r_() {
  if (op) return Ho;
  op = 1;
  var e = e_();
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
  return Ho = r, Ho;
}
var Wo, lp;
function t_() {
  if (lp) return Wo;
  lp = 1;
  var e = Wt(), r = Yt(), t = kr(), n = Rg(), a = Zb(), s = Ut(), i = r_(), o = Gr(), l = Be();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(c, function(g, m, T) {
      var k = e(f, function(L) {
        return L(g);
      });
      return { criteria: k, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return Wo = d, Wo;
}
var Qo, up;
function n_() {
  if (up) return Qo;
  up = 1;
  var e = Dl(), r = t_(), t = Jt(), n = Xt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Qo = a, Qo;
}
var Yo, cp;
function a_() {
  if (cp) return Yo;
  cp = 1;
  var e = Cg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Yo = t, Yo;
}
var Jo, dp;
function i_() {
  if (dp) return Jo;
  dp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return Jo = e, Jo;
}
var Xo, fp;
function s_() {
  if (fp) return Xo;
  fp = 1;
  var e = Bt(), r = i_();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Xo = t, Xo;
}
var Ot;
if (typeof _l == "function")
  try {
    Ot = {
      cloneDeep: Ib(),
      constant: Rl(),
      defaults: Cb(),
      each: vg(),
      filter: kg(),
      find: Rb(),
      flatten: Ug(),
      forEach: gg(),
      forIn: Pb(),
      has: xg(),
      isUndefined: Tg(),
      last: Ab(),
      map: Pg(),
      mapValues: Ob(),
      max: Db(),
      merge: zb(),
      min: Bb(),
      minBy: Gb(),
      now: Ub(),
      pick: Qb(),
      range: Xb(),
      reduce: Ag(),
      sortBy: n_(),
      uniqueId: a_(),
      values: Fg(),
      zipObject: s_()
    };
  } catch {
  }
Ot || (Ot = window._);
var $e = Ot, o_ = Zt;
function Zt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Zt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Wg(r), r;
};
Zt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Wg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Zt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, l_)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Wg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function l_(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Ir = $e, u_ = vr.Graph, c_ = o_, d_ = h_, f_ = Ir.constant(1);
function h_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = g_(e, r || f_), n = p_(t.graph, t.buckets, t.zeroIdx);
  return Ir.flatten(Ir.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function p_(e, r, t) {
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
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, gl(r, t, d);
  }), e.removeNode(n.v), s;
}
function g_(e, r) {
  var t = new u_(), n = 0, a = 0;
  Ir.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Ir.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = Ir.range(a + n + 3).map(function() {
    return new c_();
  }), i = n + 1;
  return Ir.forEach(t.nodes(), function(o) {
    gl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function gl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Lr = $e, v_ = d_, y_ = {
  run: m_,
  undo: __
};
function m_(e) {
  var r = e.graph().acyclicer === "greedy" ? v_(e, t(e)) : b_(e);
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
function b_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    Lr.has(n, s) || (n[s] = !0, t[s] = !0, Lr.forEach(e.outEdges(s), function(i) {
      Lr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Lr.forEach(e.nodes(), a), r;
}
function __(e) {
  Lr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var Ee = $e, Qg = vr.Graph, nr = {
  addDummyNode: Yg,
  simplify: w_,
  asNonCompoundGraph: I_,
  successorWeights: C_,
  predecessorWeights: q_,
  intersectRect: S_,
  buildLayerMatrix: E_,
  normalizeRanks: k_,
  removeEmptyRanks: x_,
  addBorderNode: T_,
  maxRank: Jg,
  partition: R_,
  time: P_,
  notime: A_
};
function Yg(e, r, t, n) {
  var a;
  do
    a = Ee.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function w_(e) {
  var r = new Qg().setGraph(e.graph());
  return Ee.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), Ee.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function I_(e) {
  var r = new Qg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Ee.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Ee.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function C_(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function q_(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function S_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function E_(e) {
  var r = Ee.map(Ee.range(Jg(e) + 1), function() {
    return [];
  });
  return Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Ee.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function k_(e) {
  var r = Ee.min(Ee.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Ee.has(n, "rank") && (n.rank -= r);
  });
}
function x_(e) {
  var r = Ee.min(Ee.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  Ee.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  Ee.forEach(t, function(s, i) {
    Ee.isUndefined(s) && i % a !== 0 ? --n : n && Ee.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function T_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Yg(e, "border", a, r);
}
function Jg(e) {
  return Ee.max(Ee.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!Ee.isUndefined(t))
      return t;
  }));
}
function R_(e, r) {
  var t = { lhs: [], rhs: [] };
  return Ee.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function P_(e, r) {
  var t = Ee.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Ee.now() - t) + "ms");
  }
}
function A_(e, r) {
  return r();
}
var Xg = $e, O_ = nr, N_ = {
  run: D_,
  undo: F_
};
function D_(e) {
  e.graph().dummyChains = [], Xg.forEach(e.edges(), function(r) {
    $_(e, r);
  });
}
function $_(e, r) {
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
      }, d = O_.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function F_(e) {
  Xg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var Et = $e, en = {
  longestPath: M_,
  slack: L_
};
function M_(e) {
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
function L_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Nt = $e, j_ = vr.Graph, Dt = en.slack, Zg = z_;
function z_(e) {
  var r = new j_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; B_(r, e) < n; )
    a = G_(r, e), s = r.hasNode(a.v) ? Dt(e, a) : -Dt(e, a), U_(r, e, s);
  return r;
}
function B_(e, r) {
  function t(n) {
    Nt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Dt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Nt.forEach(e.nodes(), t), e.nodeCount();
}
function G_(e, r) {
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
var Sr = $e, K_ = Zg, V_ = en.slack, H_ = en.longestPath, W_ = vr.alg.preorder, Q_ = vr.alg.postorder, Y_ = nr.simplify, J_ = Ur;
Ur.initLowLimValues = Ll;
Ur.initCutValues = Ml;
Ur.calcCutValue = ev;
Ur.leaveEdge = tv;
Ur.enterEdge = nv;
Ur.exchangeEdges = av;
function Ur(e) {
  e = Y_(e), H_(e);
  var r = K_(e);
  Ll(r), Ml(r, e);
  for (var t, n; t = tv(r); )
    n = nv(r, e, t), av(r, e, t, n);
}
function Ml(e, r) {
  var t = Q_(e, e.nodes());
  t = t.slice(0, t.length - 1), Sr.forEach(t, function(n) {
    X_(e, r, n);
  });
}
function X_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = ev(e, r, t);
}
function ev(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, Sr.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === s, p = r.edge(l).weight;
      if (o += f ? p : -p, ew(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function Ll(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), rv(e, {}, 1, r);
}
function rv(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, Sr.forEach(e.neighbors(n), function(o) {
    Sr.has(r, o) || (t = rv(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function tv(e) {
  return Sr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function nv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = Sr.filter(r.edges(), function(c) {
    return l === hp(e, e.node(c.v), o) && l !== hp(e, e.node(c.w), o);
  });
  return Sr.minBy(d, function(c) {
    return V_(r, c);
  });
}
function av(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Ll(e), Ml(e, r), Z_(e, r);
}
function Z_(e, r) {
  var t = Sr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = W_(e, t);
  n = n.slice(1), Sr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function ew(e, r, t) {
  return e.hasEdge(r, t);
}
function hp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var rw = en, iv = rw.longestPath, tw = Zg, nw = J_, aw = iw;
function iw(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      pp(e);
      break;
    case "tight-tree":
      ow(e);
      break;
    case "longest-path":
      sw(e);
      break;
    default:
      pp(e);
  }
}
var sw = iv;
function ow(e) {
  iv(e), tw(e);
}
function pp(e) {
  nw(e);
}
var vl = $e, lw = uw;
function uw(e) {
  var r = dw(e);
  vl.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = cw(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, d = i[l], c = !0; t !== a.w; ) {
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
function cw(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: d };
}
function dw(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    vl.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return vl.forEach(e.children(), n), r;
}
var Cr = $e, yl = nr, fw = {
  run: hw,
  cleanup: vw
};
function hw(e) {
  var r = yl.addDummyNode(e, "root", {}, "_root"), t = pw(e), n = Cr.max(Cr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, Cr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = gw(e) + 1;
  Cr.forEach(e.children(), function(i) {
    sv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function sv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = yl.addBorderNode(e, "_bt"), d = yl.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, Cr.forEach(o, function(f) {
    sv(e, r, t, n, a, s, f);
    var p = e.node(f), v = p.borderTop ? p.borderTop : f, y = p.borderBottom ? p.borderBottom : f, g = p.borderTop ? n : 2 * n, m = v !== y ? 1 : a - s[i] + 1;
    e.setEdge(l, v, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(y, d, {
      weight: g,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, l, { weight: 0, minlen: a + s[i] });
}
function pw(e) {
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
function gw(e) {
  return Cr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function vw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, Cr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var el = $e, yw = nr, mw = bw;
function bw(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && el.forEach(n, r), el.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        gp(e, "borderLeft", "_bl", t, a, s), gp(e, "borderRight", "_br", t, a, s);
    }
  }
  el.forEach(e.children(), r);
}
function gp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = yw.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var mr = $e, _w = {
  adjust: ww,
  undo: Iw
};
function ww(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && ov(e);
}
function Iw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && Cw(e), (r === "lr" || r === "rl") && (qw(e), ov(e));
}
function ov(e) {
  mr.forEach(e.nodes(), function(r) {
    vp(e.node(r));
  }), mr.forEach(e.edges(), function(r) {
    vp(e.edge(r));
  });
}
function vp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function Cw(e) {
  mr.forEach(e.nodes(), function(r) {
    rl(e.node(r));
  }), mr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    mr.forEach(t.points, rl), mr.has(t, "y") && rl(t);
  });
}
function rl(e) {
  e.y = -e.y;
}
function qw(e) {
  mr.forEach(e.nodes(), function(r) {
    tl(e.node(r));
  }), mr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    mr.forEach(t.points, tl), mr.has(t, "x") && tl(t);
  });
}
function tl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var wr = $e, Sw = Ew;
function Ew(e) {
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
var Tr = $e, kw = xw;
function xw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += Tw(e, r[n - 1], r[n]);
  return t;
}
function Tw(e, r, t) {
  for (var n = Tr.zipObject(
    t,
    Tr.map(t, function(d, c) {
      return c;
    })
  ), a = Tr.flatten(Tr.map(r, function(d) {
    return Tr.sortBy(Tr.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Tr.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return Tr.forEach(a.forEach(function(d) {
    var c = d.pos + s;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var yp = $e, Rw = Pw;
function Pw(e, r) {
  return yp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = yp.reduce(n, function(s, i) {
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
var or = $e, Aw = Ow;
function Ow(e, r) {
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
  return Nw(n);
}
function Nw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (or.isUndefined(i.barycenter) || or.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Dw(s, i);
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
function Dw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var lt = $e, $w = nr, Fw = Mw;
function Mw(e, r) {
  var t = $w.partition(e, function(c) {
    return lt.has(c, "barycenter");
  }), n = t.lhs, a = lt.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(Lw(!!r)), l = mp(s, a, l), lt.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = mp(s, a, l);
  });
  var d = { vs: lt.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function mp(e, r, t) {
  for (var n; r.length && (n = lt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function Lw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Pr = $e, jw = Rw, zw = Aw, Bw = Fw, Gw = lv;
function lv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Pr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var d = jw(e, a);
  Pr.forEach(d, function(y) {
    if (e.children(y.v).length) {
      var g = lv(e, y.v, t, n);
      l[y.v] = g, Pr.has(g, "barycenter") && Kw(y, g);
    }
  });
  var c = zw(d, t);
  Uw(c, l);
  var f = Bw(c, n);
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
function Kw(e, r) {
  Pr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ut = $e, Vw = vr.Graph, Hw = Ww;
function Ww(e, r, t) {
  var n = Qw(e), a = new Vw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ut.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ut.forEach(e[t](s), function(l) {
      var d = l.v === s ? l.w : l.v, c = a.edge(d, s), f = ut.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, s, { weight: e.edge(l).weight + f });
    }), ut.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Qw(e) {
  for (var r; e.hasNode(r = ut.uniqueId("_root")); ) ;
  return r;
}
var Yw = $e, Jw = Xw;
function Xw(e, r, t) {
  var n = {}, a;
  Yw.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Or = $e, Zw = Sw, e1 = kw, r1 = Gw, t1 = Hw, n1 = Jw, a1 = vr.Graph, bp = nr, i1 = s1;
function s1(e) {
  var r = bp.maxRank(e), t = _p(e, Or.range(1, r + 1), "inEdges"), n = _p(e, Or.range(r - 1, -1, -1), "outEdges"), a = Zw(e);
  wp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    o1(o % 2 ? t : n, o % 4 >= 2), a = bp.buildLayerMatrix(e);
    var d = e1(e, a);
    d < s && (l = 0, i = Or.cloneDeep(a), s = d);
  }
  wp(e, i);
}
function _p(e, r, t) {
  return Or.map(r, function(n) {
    return t1(e, n, t);
  });
}
function o1(e, r) {
  var t = new a1();
  Or.forEach(e, function(n) {
    var a = n.graph().root, s = r1(n, a, t, r);
    Or.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), n1(n, t, s.vs);
  });
}
function wp(e, r) {
  Or.forEach(r, function(t) {
    Or.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ce = $e, l1 = vr.Graph, u1 = nr, c1 = {
  positionX: w1
};
function d1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = ce.last(s);
    return ce.forEach(s, function(c, f) {
      var p = h1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (ce.forEach(s.slice(o, f + 1), function(y) {
        ce.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), T = m.order;
          (T < i || v < T) && !(m.dummy && e.node(y).dummy) && uv(t, g, y);
        });
      }), o = f + 1, i = v);
    }), s;
  }
  return ce.reduce(r, n), t;
}
function f1(e, r) {
  var t = {};
  function n(s, i, o, l, d) {
    var c;
    ce.forEach(ce.range(i, o), function(f) {
      c = s[f], e.node(c).dummy && ce.forEach(e.predecessors(c), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < l || v.order > d) && uv(t, p, c);
      });
    });
  }
  function a(s, i) {
    var o = -1, l, d = 0;
    return ce.forEach(i, function(c, f) {
      if (e.node(c).dummy === "border") {
        var p = e.predecessors(c);
        p.length && (l = e.node(p[0]).order, n(i, d, f, o, l), d = f, o = l);
      }
      n(i, d, i.length, l, s.length);
    }), i;
  }
  return ce.reduce(r, a), t;
}
function h1(e, r) {
  if (e.node(r).dummy)
    return ce.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function uv(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function p1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return ce.has(e[r], t);
}
function g1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return ce.forEach(r, function(o) {
    ce.forEach(o, function(l, d) {
      a[l] = l, s[l] = l, i[l] = d;
    });
  }), ce.forEach(r, function(o) {
    var l = -1;
    ce.forEach(o, function(d) {
      var c = n(d);
      if (c.length) {
        c = ce.sortBy(c, function(g) {
          return i[g];
        });
        for (var f = (c.length - 1) / 2, p = Math.floor(f), v = Math.ceil(f); p <= v; ++p) {
          var y = c[p];
          s[d] === d && l < i[y] && !p1(t, d, y) && (s[y] = d, s[d] = a[d] = a[y], l = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function v1(e, r, t, n, a) {
  var s = {}, i = y1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function l(f, p) {
    for (var v = i.nodes(), y = v.pop(), g = {}; y; )
      g[y] ? f(y) : (g[y] = !0, v.push(y), v = v.concat(p(y))), y = v.pop();
  }
  function d(f) {
    s[f] = i.inEdges(f).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function c(f) {
    var p = i.outEdges(f).reduce(function(y, g) {
      return Math.min(y, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(f);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[f] = Math.max(s[f], p));
  }
  return l(d, i.predecessors.bind(i)), l(c, i.successors.bind(i)), ce.forEach(n, function(f) {
    s[f] = s[t[f]];
  }), s;
}
function y1(e, r, t, n) {
  var a = new l1(), s = e.graph(), i = I1(s.nodesep, s.edgesep, n);
  return ce.forEach(r, function(o) {
    var l;
    ce.forEach(o, function(d) {
      var c = t[d];
      if (a.setNode(c), l) {
        var f = t[l], p = a.edge(f, c);
        a.setEdge(f, c, Math.max(i(e, d, l), p || 0));
      }
      l = d;
    });
  }), a;
}
function m1(e, r) {
  return ce.minBy(ce.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ce.forIn(t, function(s, i) {
      var o = C1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function b1(e, r) {
  var t = ce.values(r), n = ce.min(t), a = ce.max(t);
  ce.forEach(["u", "d"], function(s) {
    ce.forEach(["l", "r"], function(i) {
      var o = s + i, l = e[o], d;
      if (l !== r) {
        var c = ce.values(l);
        d = i === "l" ? n - ce.min(c) : a - ce.max(c), d && (e[o] = ce.mapValues(l, function(f) {
          return f + d;
        }));
      }
    });
  });
}
function _1(e, r) {
  return ce.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ce.sortBy(ce.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function w1(e) {
  var r = u1.buildLayerMatrix(e), t = ce.merge(
    d1(e, r),
    f1(e, r)
  ), n = {}, a;
  ce.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : ce.values(r).reverse(), ce.forEach(["l", "r"], function(o) {
      o === "r" && (a = ce.map(a, function(f) {
        return ce.values(f).reverse();
      }));
      var l = (i === "u" ? e.predecessors : e.successors).bind(e), d = g1(e, a, t, l), c = v1(
        e,
        a,
        d.root,
        d.align,
        o === "r"
      );
      o === "r" && (c = ce.mapValues(c, function(f) {
        return -f;
      })), n[i + o] = c;
    });
  });
  var s = m1(e, n);
  return b1(n, s), _1(n, e.graph().align);
}
function I1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), l = 0, d;
    if (l += i.width / 2, ce.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          d = -i.width / 2;
          break;
        case "r":
          d = i.width / 2;
          break;
      }
    if (d && (l += t ? d : -d), d = 0, l += (i.dummy ? r : e) / 2, l += (o.dummy ? r : e) / 2, l += o.width / 2, ce.has(o, "labelpos"))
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
function C1(e, r) {
  return e.node(r).width;
}
var ct = $e, cv = nr, q1 = c1.positionX, S1 = E1;
function E1(e) {
  e = cv.asNonCompoundGraph(e), k1(e), ct.forEach(q1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function k1(e) {
  var r = cv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  ct.forEach(r, function(a) {
    var s = ct.max(ct.map(a, function(i) {
      return e.node(i).height;
    }));
    ct.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var ge = $e, Ip = y_, Cp = N_, x1 = aw, T1 = nr.normalizeRanks, R1 = lw, P1 = nr.removeEmptyRanks, qp = fw, A1 = mw, Sp = _w, O1 = i1, N1 = S1, Nr = nr, D1 = vr.Graph, $1 = F1;
function F1(e, r) {
  var t = r && r.debugTiming ? Nr.time : Nr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return W1(e);
    });
    t("  runLayout", function() {
      M1(n, t);
    }), t("  updateInputGraph", function() {
      L1(e, n);
    });
  });
}
function M1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Q1(e);
  }), r("    removeSelfEdges", function() {
    aI(e);
  }), r("    acyclic", function() {
    Ip.run(e);
  }), r("    nestingGraph.run", function() {
    qp.run(e);
  }), r("    rank", function() {
    x1(Nr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Y1(e);
  }), r("    removeEmptyRanks", function() {
    P1(e);
  }), r("    nestingGraph.cleanup", function() {
    qp.cleanup(e);
  }), r("    normalizeRanks", function() {
    T1(e);
  }), r("    assignRankMinMax", function() {
    J1(e);
  }), r("    removeEdgeLabelProxies", function() {
    X1(e);
  }), r("    normalize.run", function() {
    Cp.run(e);
  }), r("    parentDummyChains", function() {
    R1(e);
  }), r("    addBorderSegments", function() {
    A1(e);
  }), r("    order", function() {
    O1(e);
  }), r("    insertSelfEdges", function() {
    iI(e);
  }), r("    adjustCoordinateSystem", function() {
    Sp.adjust(e);
  }), r("    position", function() {
    N1(e);
  }), r("    positionSelfEdges", function() {
    sI(e);
  }), r("    removeBorderNodes", function() {
    nI(e);
  }), r("    normalize.undo", function() {
    Cp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    rI(e);
  }), r("    undoCoordinateSystem", function() {
    Sp.undo(e);
  }), r("    translateGraph", function() {
    Z1(e);
  }), r("    assignNodeIntersects", function() {
    eI(e);
  }), r("    reversePoints", function() {
    tI(e);
  }), r("    acyclic.undo", function() {
    Ip.undo(e);
  });
}
function L1(e, r) {
  ge.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), ge.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, ge.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var j1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], z1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, B1 = ["acyclicer", "ranker", "rankdir", "align"], G1 = ["width", "height"], U1 = { width: 0, height: 0 }, K1 = ["minlen", "weight", "width", "height", "labeloffset"], V1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, H1 = ["labelpos"];
function W1(e) {
  var r = new D1({ multigraph: !0, compound: !0 }), t = al(e.graph());
  return r.setGraph(ge.merge(
    {},
    z1,
    nl(t, j1),
    ge.pick(t, B1)
  )), ge.forEach(e.nodes(), function(n) {
    var a = al(e.node(n));
    r.setNode(n, ge.defaults(nl(a, G1), U1)), r.setParent(n, e.parent(n));
  }), ge.forEach(e.edges(), function(n) {
    var a = al(e.edge(n));
    r.setEdge(n, ge.merge(
      {},
      V1,
      nl(a, K1),
      ge.pick(a, H1)
    ));
  }), r;
}
function Q1(e) {
  var r = e.graph();
  r.ranksep /= 2, ge.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function Y1(e) {
  ge.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Nr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function J1(e) {
  var r = 0;
  ge.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = ge.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function X1(e) {
  ge.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function Z1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function l(d) {
    var c = d.x, f = d.y, p = d.width, v = d.height;
    r = Math.min(r, c - p / 2), t = Math.max(t, c + p / 2), n = Math.min(n, f - v / 2), a = Math.max(a, f + v / 2);
  }
  ge.forEach(e.nodes(), function(d) {
    l(e.node(d));
  }), ge.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    ge.has(c, "x") && l(c);
  }), r -= i, n -= o, ge.forEach(e.nodes(), function(d) {
    var c = e.node(d);
    c.x -= r, c.y -= n;
  }), ge.forEach(e.edges(), function(d) {
    var c = e.edge(d);
    ge.forEach(c.points, function(f) {
      f.x -= r, f.y -= n;
    }), ge.has(c, "x") && (c.x -= r), ge.has(c, "y") && (c.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function eI(e) {
  ge.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Nr.intersectRect(n, s)), t.points.push(Nr.intersectRect(a, i));
  });
}
function rI(e) {
  ge.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (ge.has(t, "x"))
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
function tI(e) {
  ge.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function nI(e) {
  ge.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(ge.last(t.borderLeft)), i = e.node(ge.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), ge.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function aI(e) {
  ge.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function iI(e) {
  var r = Nr.buildLayerMatrix(e);
  ge.forEach(r, function(t) {
    var n = 0;
    ge.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, ge.forEach(i.selfEdges, function(o) {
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
function sI(e) {
  ge.forEach(e.nodes(), function(r) {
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
  return ge.mapValues(ge.pick(e, r), Number);
}
function al(e) {
  var r = {};
  return ge.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var kt = $e, oI = nr, lI = vr.Graph, uI = {
  debugOrdering: cI
};
function cI(e) {
  var r = oI.buildLayerMatrix(e), t = new lI({ compound: !0, multigraph: !0 }).setGraph({});
  return kt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), kt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), kt.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), kt.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var dI = "0.8.5", fI = {
  graphlib: vr,
  layout: $1,
  debug: uI,
  util: {
    time: nr.time,
    notime: nr.notime
  },
  version: dI
};
const Ep = /* @__PURE__ */ vy(fI), ft = 148, ht = 46, jl = 80, zl = 44;
function hI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Ep.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ft, height: ht });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Ep.layout(r);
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
const dv = (e, r) => Math.abs(e.x - r.x) < ft + jl && Math.abs(e.y - r.y) < ht + zl;
function kp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => dv({ x: s, y: i }, l)) && o++ < 200; )
      s += ft + jl, s > 2400 && (s = 80, i += ht + zl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function il(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => dv(n, s)) && a++ < 200; )
    n = { x: n.x + ft + jl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ht + zl });
  return n;
}
const { Header: pI, Content: gI } = Tv;
function vI({ ctx: e }) {
  var Ae, Ze;
  const [r, t] = Rv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, l] = C([]), [d, c] = C([]), [f, p] = C(""), [v, y] = C(!1), [g, m] = C(1), [T, k] = C(!0), [L, B] = C([]), [q, b] = C(() => Tt()), [S, O] = C([]), H = S[0] ?? null, [K, U] = C(null), [ie, te] = C([]), [me, N] = C(!1), [Q, $] = C(!0), [ee, de] = C(!1), [P, E] = C(!1), [W, Se] = C(0), re = He([]), D = He([]), ve = He(null), fe = He([]), Fe = He(null), [X, Ce] = C(null), [Me, Qe] = C({}), [ur, je] = C(!1), [be, ar] = C(!1), ye = He(1), Ke = He(e);
  Ke.current = e;
  const Ye = He(q.trigger);
  De(() => {
    Ye.current = q.trigger;
  }, [q.trigger]), De(() => {
    let w = !0;
    const x = Ke.current.hubQuery;
    return Promise.allSettled([
      x("industrial/nodes"),
      x("industrial/workflows"),
      x("industrial/resources")
    ]).then(async ([Y, le, ae]) => {
      var Ge;
      if (!w) return;
      const se = [];
      if (Y.status === "fulfilled" ? a(Up(Y.value)) : se.push(`节点描述: ${String(Y.reason)}`), le.status === "fulfilled") {
        const qe = Hp(le.value);
        i(qe);
        const Ie = new URLSearchParams(window.location.search).get("workflowId"), Te = Ie && qe.some((cr) => cr.workflowId === Ie) ? Ie : (Ge = qe[0]) == null ? void 0 : Ge.workflowId;
        Te && sr(Te);
      } else se.push(`工作流: ${String(le.reason)}`);
      if (ae.status === "fulfilled") {
        const qe = Kp(ae.value);
        c(qe);
        const Ie = qe.map((Te) => Te.id);
        l(Ie), p((Te) => Te || Ie[0] || "");
      } else se.push(`资源: ${String(ae.reason)}`);
      B(se);
      try {
        const qe = await Ke.current.hubQuery("industrial/file-samples");
        w && Qe((qe == null ? void 0 : qe.data) ?? qe ?? {});
      } catch {
      }
    }).finally(() => {
      w && k(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const Re = Rr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), ir = q.nodes.find((w) => w.id === H) ?? null, pe = j((w) => {
    const x = w.filter(Boolean);
    O(x), U(null), x.length && de(!0);
  }, []), Pe = j(async (w, x, Y) => {
    N(!0);
    try {
      return await tr().api.hubCommand(w, x), r.success(Y), !0;
    } catch (le) {
      return r.error(`${w} failed: ${le instanceof Error ? le.message : String(le)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), sr = j(async (w) => {
    try {
      const x = await e.hubQuery("industrial/workflow-definitions"), le = (We(x) ?? []).find((qe) => {
        const Ie = qe;
        return String((Ie == null ? void 0 : Ie.workflowId) ?? "") === w;
      }), ae = le === void 0 ? { ...Tt(w), name: w } : _u(le), se = kp(ae);
      b(se), re.current = [], D.current = [], Se((qe) => qe + 1), m(Number(se.layout.lookbackDays ?? 1) || 1);
      const Ge = ae.nodes.map((qe) => /^n(\d+)$/.exec(qe.id)).filter(Boolean).reduce((qe, Ie) => Math.max(qe, Number(Ie[1])), 0);
      ye.current = Ge + 1, O([]), U(null), Ce(null), de(!1), te([]), E(!1);
    } catch (x) {
      r.error(`加载工作流失败: ${x instanceof Error ? x.message : String(x)}`);
    }
  }, [e, r]);
  De(() => {
    q.workflowId && te(yu(q, Re, new Set(d.map((w) => w.id))));
  }, [Re, q, d]);
  const hr = j(async () => {
    try {
      const w = cy(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      Ce(w);
    } catch {
    }
  }, [e]), $r = j(async () => {
    var Y;
    const w = new Set(q.resourceReferences ?? []);
    for (const le of q.nodes)
      for (const ae of ["resourceId", "targetResourceId"]) {
        const se = (Y = le.config) == null ? void 0 : Y[ae];
        typeof se == "string" && se.trim() && w.add(se.trim());
      }
    const x = {
      ...q,
      trigger: Ye.current,
      resourceReferences: [...w],
      layout: { ...q.layout, lookbackDays: g }
    };
    await Pe("industrial/save-workflow", x, "已保存") && (b(x), E(!1));
  }, [Pe, q, g]), Fr = j(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Pe("industrial/publish-workflow", { workflowId: q.workflowId }, "已发布") && await hr();
  }, [Pe, q.workflowId, P, r, hr]), ne = j(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Pe(
      "industrial/run-workflow",
      { workflowId: q.workflowId, resourceId: f },
      "采集已启动"
    ) && await hr();
  }, [Pe, q.workflowId, P, r, hr, f]), oe = j((w) => {
    w !== q && (re.current.length >= 50 && re.current.shift(), re.current.push(q), D.current = [], Se((x) => x + 1), b(w), E(!0));
  }, [q]), Ve = j(() => {
    const w = re.current.pop();
    w && (D.current.push(q), b(w), E(!0), Se((x) => x + 1));
  }, [q]), yr = j(() => {
    const w = D.current.pop();
    w && (re.current.push(q), b(w), E(!0), Se((x) => x + 1));
  }, [q]), _r = j(() => {
    if (K) {
      const w = q.edges.findIndex((x) => Lp(x) === K);
      w >= 0 && oe(un(q, w)), U(null);
      return;
    }
    S.length && (oe(S.reduce((w, x) => ln(w, x), q)), pe([]));
  }, [oe, q, pe, K, S]), Je = j((w) => {
    const x = w === "duplicate" ? q.nodes.filter((ae) => S.includes(ae.id)) : fe.current;
    if (!x.length) return;
    let Y = q;
    const le = [];
    for (const ae of x) {
      const se = pr(Re, ae.type);
      if (!se) continue;
      const Ge = `n${ye.current++}`, qe = il(Y, ae.x + 40, ae.y + 40);
      Y = { ...Y, nodes: [
        ...Y.nodes,
        { ...on(se, Ge, qe.x, qe.y), config: { ...ae.config } }
      ] }, le.push(Ge);
    }
    le.length && (oe(Y), pe(le));
  }, [Re, oe, q, pe, S]);
  De(() => {
    const w = (x) => {
      const Y = x.target;
      if (Y && /INPUT|TEXTAREA|SELECT/.test(Y.tagName)) return;
      const le = x.key.toLowerCase(), ae = x.ctrlKey || x.metaKey;
      if (ae && le === "z") {
        x.preventDefault(), x.shiftKey ? yr() : Ve();
        return;
      }
      if (ae && le === "y") {
        x.preventDefault(), yr();
        return;
      }
      if (x.key === "Escape") {
        pe([]), U(null);
        return;
      }
      if (x.key === "Delete" || x.key === "Backspace") {
        x.preventDefault(), _r();
        return;
      }
      if (ae && le === "a") {
        x.preventDefault(), pe(q.nodes.map((se) => se.id));
        return;
      }
      if (ae && le === "c") {
        fe.current = q.nodes.filter((se) => S.includes(se.id));
        return;
      }
      if (ae && le === "d") {
        x.preventDefault(), Je("duplicate");
        return;
      }
      if (ae && le === "v") {
        x.preventDefault(), Je("paste");
        return;
      }
      if (S.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(x.key)) {
        x.preventDefault();
        const se = ae ? 10 : 1, Ge = x.key === "ArrowLeft" ? -se : x.key === "ArrowRight" ? se : 0, qe = x.key === "ArrowUp" ? -se : x.key === "ArrowDown" ? se : 0, Ie = Object.fromEntries(q.nodes.filter((Te) => S.includes(Te.id)).map((Te) => [Te.id, { x: Te.x + Ge, y: Te.y + qe }]));
        oe(cn(q, Ie));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Je, oe, q, _r, yr, pe, S, Ve]);
  const Xe = j(() => {
    var x, Y;
    const w = X == null ? void 0 : X.nodes.find((le) => !!le.error || /fail|error|interrupted/i.test(le.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!q.nodes.some((le) => le.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (Y = (x = ve.current) == null ? void 0 : x.focusElement) == null || Y.call(x, w.nodeId), pe([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [q.nodes, X, r, pe]), bt = j(() => {
    oe(hI(q)), requestAnimationFrame(() => {
      var w, x;
      return (x = (w = ve.current) == null ? void 0 : w.fitView) == null ? void 0 : x.call(w, { when: "always" });
    });
  }, [oe, q]), xr = j((w, x, Y) => {
    const le = pr(Re, w);
    if (!le) return;
    const ae = `n${ye.current++}`, se = il(q, x, Y);
    oe({ ...q, nodes: [...q.nodes, on(le, ae, se.x, se.y)] }), pe([ae]), te([]);
  }, [Re, oe, q, pe]), rn = j((w) => {
    const x = ye.current - 1;
    xr(w, 80 + x % 3 * 190, 80 + Math.floor(x / 3) * 130);
  }, [xr]), Mr = j((w, x) => {
    const Y = q.nodes.find((cr) => cr.id === w), le = q.nodes.find((cr) => cr.id === x);
    if (!Y || !le)
      return r.warning("连线失败：端点不在画布上"), null;
    const ae = pr(Re, Y.type), se = pr(Re, le.type);
    if (!ae || !se) return null;
    let Ge = Y, qe = le, Ie = Ct(ae, se);
    if (!Ie) {
      const cr = Ct(se, ae);
      if (!cr)
        return r.warning(`端口类型不兼容：${ae.name} → ${se.name}`), null;
      Ge = le, qe = Y, Ie = cr;
    }
    const Te = Lv(q, {
      source: Ge.id,
      sourcePort: Ie.sourcePort,
      target: qe.id,
      targetPort: Ie.targetPort
    }, Re);
    return Te.issue ? (r.warning(`${Te.issue.code}: ${Te.issue.message}`), te((cr) => [...cr, Te.issue]), null) : Te.definition === q ? (r.info("这条连线已经存在"), null) : (oe(Te.definition), Ie);
  }, [Re, oe, q, r]), tn = j(() => {
    const w = yu(q, Re, new Set(o));
    te(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), de(!0));
  }, [q, Re, o, r]), Zr = j((w) => {
    oe(ln(q, w)), S.includes(w) && pe(S.filter((x) => x !== w));
  }, [oe, q, pe, S]), nn = j((w) => {
    const x = q.nodes.find((se) => se.id === w);
    if (!x) return;
    const Y = pr(Re, x.type);
    if (!Y) return;
    const le = `n${ye.current++}`, ae = il(q, x.x + 40, x.y + 40);
    oe({ ...q, nodes: [
      ...q.nodes,
      { ...on(Y, le, ae.x, ae.y), config: { ...x.config } }
    ] }), pe([le]);
  }, [Re, oe, q, pe]), _t = j((w) => {
    const x = q.edges.findIndex((Y) => `e:${Y.source}:${Y.sourcePort}>${Y.target}:${Y.targetPort}` === w);
    x >= 0 && oe(un(q, x));
  }, [oe, q]), he = j((w, x) => {
    const Y = q.nodes.find((Ie) => Ie.id === x.source), le = q.nodes.find((Ie) => Ie.id === x.target), ae = Y && pr(Re, Y.type), se = le && pr(Re, le.type);
    if (!ae || !se) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ge = x;
    const qe = Ct(ae, se);
    if (qe)
      Ge = { ...x, sourcePort: qe.sourcePort, targetPort: qe.targetPort };
    else {
      const Ie = Ct(se, ae);
      if (!Ie) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ge = {
        source: x.target,
        sourcePort: Ie.sourcePort,
        target: x.source,
        targetPort: Ie.targetPort
      };
    }
    if (q.edges.some((Ie, Te) => Te !== w && Bp(Ie, Ge))) {
      r.info("这条连线已经存在");
      return;
    }
    oe({
      ...q,
      edges: q.edges.map((Ie, Te) => Te === w ? Ge : Ie)
    });
  }, [Re, oe, q, r]), rr = j(() => {
    if (S.length < 2) return;
    const w = q.nodes.find((x) => x.id === H);
    w && oe(cn(
      q,
      Object.fromEntries(S.map((x) => [x, { x: w.x, y: w.y }]))
    ));
  }, [oe, q, H, S]), ke = j(() => {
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
        const x = kp(_u(JSON.parse(await w.text())));
        Ye.current = x.trigger, b(x), re.current = [], D.current = [], Se((Y) => Y + 1), m(Number(x.layout.lookbackDays ?? 1) || 1), pe([]), U(null), te([]), E(!0), r.success("设计图已导入，请检查后保存");
      } catch (x) {
        r.error(`图导入失败: ${x instanceof Error ? x.message : String(x)}`);
      }
  }, [r, pe]);
  return T ? /* @__PURE__ */ u($p, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ I("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ I(pI, { className: "industrial-header", children: [
      /* @__PURE__ */ I("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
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
        /* @__PURE__ */ u(M.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u(M.Text, { type: "secondary", children: q.name || q.workflowId }),
        P && /* @__PURE__ */ u(lr, { color: "orange", children: "未保存" }),
        X && /* @__PURE__ */ u(lr, { color: X.error ? "error" : "success", children: X.status })
      ] }),
      /* @__PURE__ */ I("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Q,
            onClick: () => $((w) => !w),
            children: Q ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => de((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(A, { size: "small", "data-testid": "open-trigger", onClick: () => je(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ar(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: re.current.length === 0,
            onClick: Ve,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: D.current.length === 0,
            onClick: yr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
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
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(X != null && X.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Xe,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(A, { size: "small", "data-testid": "designer-auto-layout", onClick: bt, children: "自动布局" }),
        /* @__PURE__ */ u(A, { size: "small", "data-testid": "designer-export", onClick: ke, children: "导出图" }),
        /* @__PURE__ */ u(A, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = Fe.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Fe,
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
        /* @__PURE__ */ u(
          xv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ u(
                    A,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, x;
                        (x = (w = ve.current) == null ? void 0 : w.fitView) == null || x.call(w, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ u(
                    A,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, x;
                        (x = (w = ve.current) == null ? void 0 : w.fitCenter) == null || x.call(w), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ u(A, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ u("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ I(z, { size: 4, children: [
          /* @__PURE__ */ u(A, { size: "small", loading: me, onClick: () => void $r(), children: "保存" }),
          /* @__PURE__ */ u(A, { size: "small", onClick: tn, children: "校验" }),
          /* @__PURE__ */ u(A, { size: "small", loading: me, onClick: () => void Fr(), children: "发布" }),
          /* @__PURE__ */ u(A, { size: "small", type: "primary", loading: me, onClick: () => void ne(), children: "运行" })
        ] }),
        /* @__PURE__ */ u(
          _e,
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
          Vr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              m(Number(w) || 1), E(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ I(gI, { className: `industrial-body${Q ? "" : " industrial-body--collapsed"}`, children: [
      Q ? /* @__PURE__ */ I("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          _e,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: q.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void sr(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ u(Fv, { descriptors: n, loading: !1, onAdd: rn })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(A, { type: "text", size: "small", onClick: () => $(!0), children: "节点库" }) }),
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
          $v,
          {
            definition: q,
            catalog: Re,
            selectedId: H,
            selectedIds: S,
            execution: X,
            onSelect: (w) => pe(w ? [w] : []),
            onDropNode: xr,
            onCreateEdge: Mr,
            onPositions: (w) => oe(cn(q, w)),
            onSelectIds: (w) => pe(w),
            onGraphReady: (w) => {
              ve.current = w;
            },
            onSelectEdge: (w) => U(w),
            onDeleteNodeById: Zr,
            onDuplicateNode: nn,
            onDeleteEdgeById: _t
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ I(
      kv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: ee,
        mask: !1,
        getContainer: !1,
        onClose: () => de(!1),
        children: [
          X && /* @__PURE__ */ u(
            Le,
            {
              style: { marginBottom: 12 },
              type: X.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${X.status}`,
              description: /* @__PURE__ */ I(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                X.error && /* @__PURE__ */ u("span", { children: X.error }),
                X.executed.length > 0 && /* @__PURE__ */ I("span", { children: [
                  "已执行节点: ",
                  X.executed.join(", ")
                ] }),
                X.nodes.length > 0 && /* @__PURE__ */ u(
                  Ue,
                  {
                    size: "small",
                    pagination: !1,
                    rowKey: "nodeId",
                    dataSource: X.nodes,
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
            Qv,
            {
              node: ir,
              descriptor: ir ? pr(Re, ir.type) ?? null : null,
              nodes: q.nodes,
              edges: q.edges,
              catalog: Re,
              resources: d,
              issues: ie,
              onApplyConfig: (w) => {
                H && oe(zv(q, H, w));
              },
              onDeleteNode: () => {
                H && oe(ln(q, H)), pe([]);
              },
              onDeleteEdge: (w) => oe(un(q, w)),
              onCreateEdge: (w, x) => void Mr(w, x),
              onUpdateEdge: he,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: K,
              sampleLines: ir ? Me[String(((Ae = ir.config) == null ? void 0 : Ae.resourceId) ?? ((Ze = ir.config) == null ? void 0 : Ze.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => pe([w])
            }
          )
        ]
      }
    ),
    ur && /* @__PURE__ */ u(
      hy,
      {
        open: ur,
        onClose: () => je(!1),
        trigger: q.trigger,
        resourceIds: o,
        workflowId: q.workflowId,
        ctx: e,
        onSave: (w) => {
          Ye.current = w, oe({ ...q, trigger: w });
        }
      }
    ),
    be && /* @__PURE__ */ u(
      gy,
      {
        open: be,
        onClose: () => ar(!1),
        ctx: e,
        workflowId: q.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function yI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [l, d] = C(null), [c, f] = C(!1), p = j(async () => {
    try {
      n(Hp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    p();
  }, [p]);
  const v = j(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const k = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Tt(k),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(k)}`);
    } catch (T) {
      d(T instanceof Error ? T.message : String(T));
    } finally {
      f(!1);
    }
  }, [r, p, i]), y = j((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(z, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(A, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u(M.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      Ue,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ u(A, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, m) => /* @__PURE__ */ u(
              A,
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
    /* @__PURE__ */ u(
      qr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(M.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u(M.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function J({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ I("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ I("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u(M.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u(M.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u(M.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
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
  fileKeyNode: "",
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
}, xp = {
  sqlserver: { table: "records" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function bI(e) {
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
function _I({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(et), [c, f] = C(!1), [p, v] = C(null), [y, g] = C(!1), m = j(async () => {
    try {
      const [b, S, O] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(ay(b)), s(Wp(S)), o(iy(O));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    m();
  }, [m]);
  const T = j((b) => {
    const S = (...O) => {
      for (const H of O) {
        const K = b.config[H];
        if (K != null && String(K).trim()) return String(K);
      }
      return "";
    };
    d({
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
      fileKeyNode: S("fileKeyNode"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), f(!0);
  }, []), k = j(async () => {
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
        config: bI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((S) => S.filter((O) => O.resourceId !== b)), f(!1), d(et), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, l, m]), L = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await m();
  }, [r, m]), B = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, m]), q = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ I(z, { children: [
        /* @__PURE__ */ u(A, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(A, { type: "primary", onClick: () => {
          const b = xp[et.type] ?? {};
          d({ ...et, ...b, provider: xt[et.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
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
              return O ? /* @__PURE__ */ u(M.Text, { type: O.ok ? "success" : "danger", children: O.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ I(z, { size: 4, children: [
              /* @__PURE__ */ u(A, { size: "small", onClick: () => void L(S.id), children: "测试连接" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => T(S), children: "编辑" }),
              /* @__PURE__ */ u(A, { size: "small", danger: !0, onClick: () => void B(S.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      qr,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => f(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "资源名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(M.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(z, { wrap: !0, children: mI.map((b) => /* @__PURE__ */ u(
            A,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = xp[b.value] ?? {};
                d({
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
          (l.type === "filesystem.local" || l.type === "filesystem.unc") && /* @__PURE__ */ u(J, { label: "目录路径", hint: l.type === "filesystem.unc" ? "填共享根目录，例如 \\\\192.168.2.1\\logs" : "填来源根目录，例如 /data/csv", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "FTP 主机", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(J, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "远端目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(J, { label: "加密方式", children: /* @__PURE__ */ u(
              _e,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                showSearch: !0,
                optionFilterProp: "label",
                value: l.config.encryption ?? "explicit",
                onChange: (b) => {
                  const S = b === "implicit" && (!l.port || l.port === "21") ? "990" : b !== "implicit" && l.port === "990" ? "21" : l.port;
                  d({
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
            ) }),
            /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(
                dt,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (b) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u(M.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(J, { label: "数据库", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "端口", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(J, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(J, { label: "数据库文件", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(J, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ u(J, { label: "凭证", hint: "可选；数据库账号和密码保存在凭证库", children: /* @__PURE__ */ u(
            _e,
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
          /* @__PURE__ */ I(z, { children: [
            /* @__PURE__ */ u(
              dt,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => d({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ u(M.Text, { children: "启用资源" })
          ] })
        ] })
      }
    )
  ] });
}
const wI = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, ml = (e) => wI[e] ?? e, sl = ["username-password", "domain-account", "api-token"];
function II({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(sl), [i, o] = C(!1), [l, d] = C(""), [c, f] = C(""), [p, v] = C(sl[0]), [y, g] = C(""), [m, T] = C(""), [k, L] = C(""), [B, q] = C(""), [b, S] = C(""), [O, H] = C(!1), [K, U] = C(null), [ie, te] = C(!1), me = j(async () => {
    try {
      n(Wp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const E = await r.hubQuery("industrial/credential-types"), W = Array.isArray(E) ? E : Array.isArray(E == null ? void 0 : E.data) ? E.data : [];
      W.length && s(W.map((Se) => Se.kind));
    } catch (E) {
      U(E instanceof Error ? E.message : String(E));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    me();
  }, [me]);
  const N = j(() => {
    d(""), f(""), v(sl[0]), g(""), T(""), L(""), q(""), S(""), H(!1), U(null);
  }, []), Q = j(() => {
    N(), o(!0);
  }, [N]), $ = j((E) => {
    N(), d(E.id), f(E.name), a.includes(E.kind) && v(E.kind), H(!0), o(!0);
  }, [a, N]), ee = j(() => b.trim() ? b.trim() : p === "api-token" ? B.trim() ? JSON.stringify({ token: B.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: k.trim() } : { username: y.trim(), password: m.trim() }), [k, p, m, b, B, y]), de = j(async () => {
    if (!l.trim()) {
      U("请输入凭证 ID");
      return;
    }
    const E = ee();
    if (!E) {
      U("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    te(!0), U(null);
    try {
      O ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: E }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: E }), o(!1), await me();
    } catch (W) {
      U(W instanceof Error ? W.message : String(W));
    } finally {
      te(!1);
    }
  }, [ee, r, l, p, me, c, O, b]), P = j(async (E) => {
    U(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: E.id }), await me();
    } catch (W) {
      U(W instanceof Error ? W.message : String(W));
    }
  }, [r, me]);
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(A, { type: "primary", onClick: Q, children: "新建凭证" })
    ] }),
    K && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: K }),
    /* @__PURE__ */ u(
      Ue,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (E) => ml(E) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (E, W) => /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(A, { size: "small", onClick: () => $(W), children: "轮换" }),
              /* @__PURE__ */ u(A, { size: "small", danger: !0, onClick: () => void P(W), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      qr,
      {
        open: i,
        title: O ? "轮换凭证" : "新建凭证",
        okText: O ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ie,
        onCancel: () => o(!1),
        onOk: () => void de(),
        children: /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: O,
              onChange: (E) => d(E.target.value)
            }
          ) }),
          !O && /* @__PURE__ */ u(J, { label: "凭证名称", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (E) => f(E.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "凭证类型", children: /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (E) => v(E),
              options: a.map((E) => ({ value: E, label: ml(E) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(J, { label: "令牌", children: /* @__PURE__ */ u(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: B,
              onChange: (E) => q(E.target.value)
            }
          ) }) : /* @__PURE__ */ I(Ar, { children: [
            /* @__PURE__ */ u(J, { label: "用户名", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (E) => g(E.target.value)
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "密码", children: /* @__PURE__ */ u(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (E) => T(E.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(J, { label: "域", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (E) => L(E.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (E) => S(E.target.value)
            }
          ) }),
          K && /* @__PURE__ */ u(M.Text, { type: "danger", children: K })
        ] })
      }
    )
  ] });
}
const CI = 20;
function Bl({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ I(z, { size: 8, children: [
    /* @__PURE__ */ u(A, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      A,
      {
        size: "small",
        disabled: !r || e >= CI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Gl = (e, r) => `${e}/page/${r}`, Tp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function qI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = C(0), [c, f] = C(null), [p, v] = C(null), [y, g] = C(!1), m = j(async () => {
    try {
      const k = Gl((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), L = uy(await r.hubQuery(k));
      n(L.runs), s(L.deliveries);
    } catch (k) {
      f(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  De(() => {
    m();
  }, [m]);
  const T = j(async (k) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), v(`已提交目标 ${k.targetId} 的重试`), await m();
    } catch (L) {
      f(L instanceof Error ? L.message : String(L));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      Bl,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(Le, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ I(z, { children: [
      /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(A, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      Ue,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ u(lr, { color: Tp(k), children: k }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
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
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ u(lr, { color: Tp(k), children: k }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (k, L) => L.diagnosis ? /* @__PURE__ */ I(z, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(M.Text, { children: L.diagnosis.message }),
              /* @__PURE__ */ u(M.Text, { type: "secondary", children: L.diagnosis.action })
            ] }) : L.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, L) => /* @__PURE__ */ I(z, { size: 4, children: [
              /* @__PURE__ */ u(
                A,
                {
                  size: "small",
                  disabled: !L.runId || !L.collectionFileId,
                  onClick: () => {
                    const B = new URLSearchParams({
                      runId: L.runId,
                      fileId: L.collectionFileId
                    });
                    window.location.href = `/industrial/files?${B.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                A,
                {
                  size: "small",
                  disabled: y || L.status !== "Failed" && L.status !== "Interrupted",
                  onClick: () => void T(L),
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
function SI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [l, d] = C(null), c = j(async () => {
    try {
      n(ly(await r.hubQuery(
        Gl((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      d(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  De(() => {
    c();
  }, [c]);
  const f = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ u(
    Ue,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ u(lr, { children: g }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (g, m) => m.diagnosis ? /* @__PURE__ */ I(z, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ u(M.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ u(M.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ u(M.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ u(Bl, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ I(z, { children: [
      /* @__PURE__ */ u(M.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ u(A, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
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
const ol = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, EI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function kI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C(null), [c, f] = C(""), [p, v] = C(""), [y, g] = C(), [m, T] = C(""), [k, L] = C(!0), [B, q] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, S] = C(null), O = j(async () => {
    try {
      n(ol(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(ol(await r.hubQuery("industrial/resources"))), o(ol(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      S(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    O();
  }, [O]);
  const H = j(() => {
    d({ id: EI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), T(""), L(!0), S(null);
  }, []), K = j((N) => {
    d(N), f(N.name), v(N.endpoint), g(N.credentialId ?? void 0), T(N.group ?? ""), L(N.enabled), S(null);
  }, []), U = j(async () => {
    if (l) {
      if (!c.trim()) {
        S("请输入设备名称");
        return;
      }
      S(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: l.id,
          name: c.trim(),
          endpoint: p.trim(),
          credentialId: y ?? null,
          enabled: k,
          group: m.trim() || null
        }), d(null), await O();
      } catch (N) {
        S(N instanceof Error ? N.message : String(N));
      }
    }
  }, [r, y, l, p, k, m, O, c]), ie = j(async (N) => {
    S(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await O();
    } catch (Q) {
      S(Q instanceof Error ? Q.message : String(Q));
    }
  }, [r, O]), te = j(async (N, Q) => {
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
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(z, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(A, { type: "primary", onClick: H, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u(M.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: b }),
    B && /* @__PURE__ */ I(z, { children: [
      /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        B
      ] }),
      /* @__PURE__ */ u(A, { size: "small", onClick: () => q(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      Ue,
      {
        rowKey: "id",
        dataSource: B ? t.filter((N) => N.id === B) : t,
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
            render: (N, Q) => /* @__PURE__ */ u(
              dt,
              {
                "aria-label": `设备 ${Q.name} 启用`,
                checked: N,
                onChange: ($) => void te(Q, $)
              }
            )
          },
          { title: "操作", key: "actions", render: (N, Q) => /* @__PURE__ */ I(z, { children: [
            /* @__PURE__ */ u(A, { size: "small", onClick: () => K(Q), children: "编辑" }),
            /* @__PURE__ */ u(
              A,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Q.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(A, { size: "small", danger: !0, onClick: () => void ie(Q), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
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
            render: (N, Q) => /* @__PURE__ */ u(
              _e,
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
    /* @__PURE__ */ u(
      qr,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void U(),
        children: /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (N) => f(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: m,
              onChange: (N) => T(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              showSearch: !0,
              optionFilterProp: "label",
              placeholder: "凭证（可选）",
              value: y,
              onChange: (N) => g(N),
              options: i.map((N) => ({
                value: N.id,
                label: `${N.name} (${ml(N.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const Rp = ["filesystem.local", "filesystem.unc"], Pp = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function xI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [l, d] = C(""), [c, f] = C("csv"), [p, v] = C([]), [y, g] = C([]), [m, T] = C(""), [k, L] = C("*.csv"), [B, q] = C("records"), [b, S] = C(""), [O, H] = C(null), [K, U] = C(!1);
  De(() => {
    (async () => {
      try {
        const [$, ee, de] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), P = Kp($);
        n(P), s(Up(ee));
        const E = (de == null ? void 0 : de.data) ?? de;
        g(Array.isArray(E) ? E : []);
        const W = P.filter((re) => Rp.includes(re.type));
        d((re) => {
          var D;
          return re || ((D = W[0]) == null ? void 0 : D.id) || "";
        });
        const Se = P.filter((re) => Pp.some((D) => re.type === D.split(".")[1]));
        v((re) => re.length > 0 ? re : Se.length === 1 ? [Se[0].id] : []);
      } catch ($) {
        H($ instanceof Error ? $.message : String($));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const ie = t.filter(($) => Rp.includes($.type)), te = t.filter(($) => Pp.some((ee) => $.type === ee.split(".")[1])), me = Rr(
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
    U(!0), H(null);
    try {
      const ee = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), de = `quick-${ee}`;
      let P = m;
      P || (P = `quick-profile-${ee}`, await r.hubCommand("industrial/save-file-profile", {
        id: P,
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
        table: B.trim() || "records",
        businessGroup: b.trim()
      }));
      const W = `industrial.${t.find((Ce) => Ce.id === l).type}`, Se = `industrial.reader.${c}`, re = (Ce, Me, Qe, ur, je) => ({ id: Ce, type: Me, config: je, x: Qe, y: ur }), D = (Ce, Me) => {
        var je, be;
        const Qe = me.get(fe[Ce]), ur = me.get(fe[Me]);
        return {
          source: Ce,
          sourcePort: ((je = Qe.outputs[0]) == null ? void 0 : je.name) ?? "output",
          target: Me,
          targetPort: ((be = ur.inputs[0]) == null ? void 0 : be.name) ?? "input"
        };
      }, ve = [
        re("src", W, 80, 120, { resourceId: l }),
        re("read", Se, 280, 120, {}),
        ...p.map((Ce, Me) => re(
          `sink${Me + 1}`,
          `industrial.sink.${t.find((Qe) => Qe.id === Ce).type}`,
          500,
          80 + Me * 120,
          { targetResourceId: Ce }
        ))
      ], fe = Object.fromEntries(ve.map((Ce) => [Ce.id, Ce.type])), Fe = [D("src", "read"), ...p.map((Ce, Me) => D("read", `sink${Me + 1}`))], X = {
        ...Tt(de),
        name: i.trim(),
        nodes: ve,
        edges: Fe,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", X), await r.hubCommand("industrial/publish-workflow", { workflowId: de }), ($ = r.navigate) == null || $.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(de)}&fileProfileId=${encodeURIComponent(P)}`);
    } catch (ee) {
      H(ee instanceof Error ? ee.message : String(ee));
    } finally {
      U(!1);
    }
  }, [
    b,
    r,
    k,
    c,
    me,
    i,
    m,
    t,
    l,
    p,
    B
  ]), Q = ($, ee, de) => /* @__PURE__ */ I("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u(M.Text, { strong: !0, children: $ }),
    de,
    /* @__PURE__ */ u(M.Text, { type: "secondary", style: { fontSize: 12 }, children: ee })
  ] });
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u(M.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    O && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: O }),
    ie.length === 0 && /* @__PURE__ */ u(
      Le,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(A, { size: "small", onClick: () => {
          var $;
          return ($ = r.navigate) == null ? void 0 : $.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    te.length === 0 && /* @__PURE__ */ u(
      Le,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(A, { size: "small", onClick: () => {
          var $;
          return ($ = r.navigate) == null ? void 0 : $.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      Q(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ u(
          G,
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
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "数据格式",
            value: c,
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
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: ($) => d($),
            options: ie.map(($) => ({ value: $.id, label: `${$.name} (${$.type})` }))
          }
        )
      ),
      Q(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: k,
            onChange: ($) => L($.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      Q(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: ($) => v($),
            options: te.map(($) => ({ value: $.id, label: `${$.name} (${$.type})` }))
          }
        )
      ),
      Q(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: m || void 0,
            onChange: ($) => T($ ?? ""),
            options: y.map(($) => ({
              value: $.id,
              label: `${$.name} (v${$.version})`
            }))
          }
        )
      ),
      !m && Q(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: B,
            onChange: ($) => q($.target.value)
          }
        )
      ),
      !m && Q(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: ($) => S($.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I(z, { children: [
      /* @__PURE__ */ u(A, { type: "primary", loading: K, onClick: () => void N(), children: "创建并发布" }),
      /* @__PURE__ */ u(M.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
function Ap({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ I(z, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        _e,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ u(
        A,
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
    /* @__PURE__ */ I(A, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u(M.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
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
function ul({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ I("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(dt, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ u(M.Text, { children: e }),
      /* @__PURE__ */ u(M.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const RI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup", PI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser", AI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Op = () => ({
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
function OI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C({}), [l, d] = C(""), [c, f] = C([]), [p, v] = C(""), [y, g] = C("0"), [m, T] = C(""), [k, L] = C({}), [B, q] = C([]), [b, S] = C(""), [O, H] = C(null), [K, U] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ie, te] = C(null), [me, N] = C(null), [Q, $] = C(!1), ee = j(async () => {
    try {
      n(TI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (D) {
      te(D instanceof Error ? D.message : String(D));
    }
  }, [e == null ? void 0 : e.query, r]);
  De(() => {
    ee();
  }, [ee]);
  const de = j(() => {
    const D = `${RI}
${PI}
`, ve = URL.createObjectURL(new Blob(["\uFEFF", D], { type: "text/csv;charset=utf-8" })), fe = document.createElement("a");
    fe.href = ve, fe.download = "file-profile-template.csv", fe.click(), URL.revokeObjectURL(ve);
  }, []), P = j(async (D) => {
    if (D) {
      $(!0), te(null), N(null);
      try {
        D.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await AI(D) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await D.text()).replace(/^\uFEFF/, "")
        }), await ee(), N(`已导入 ${D.name}`);
      } catch (ve) {
        te(ve instanceof Error ? ve.message : String(ve));
      } finally {
        $(!1);
      }
    }
  }, [r, ee]), E = j((D) => {
    const ve = D ? { ...D, targetTable: D.targetTable || "records", businessGroup: D.businessGroup || "" } : Op();
    s(ve), H(null), o({ ...ve.mapping ?? {} }), d((ve.requiredFields ?? []).join(",")), f((ve.metadataRules ?? []).map((Fe) => ({ ...Fe })));
    const fe = ve.readerOptions;
    v(((fe == null ? void 0 : fe.extensions) ?? []).join(",")), g(String((fe == null ? void 0 : fe.skipLines) ?? 0)), T((fe == null ? void 0 : fe.commentPrefix) ?? ""), L({ ...(fe == null ? void 0 : fe.columnMap) ?? {} }), q(((fe == null ? void 0 : fe.contentMetadataRules) ?? []).map((Fe) => ({ ...Fe }))), te(null);
  }, []), W = j(() => {
    E({
      ...Op(),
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
  }, [E]), Se = j(async () => {
    if (a) {
      if (!a.name.trim()) {
        te("请输入配置名称");
        return;
      }
      te(null);
      try {
        const D = {};
        for (const [X, Ce] of Object.entries(i))
          X.trim() && Ce.trim() && (D[X.trim()] = Ce.trim());
        const ve = c.map((X, Ce) => ({
          from: (X.from ?? "").trim(),
          // Normalize Python-style named groups before validating and storing.
          pattern: X.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: X.key.trim(),
          required: X.required
        })).filter((X) => X.from && X.pattern && X.key);
        ve.forEach((X, Ce) => {
          try {
            new RegExp(X.pattern);
          } catch (Me) {
            throw new Error(`元数据规则第 ${Ce + 1} 行正则无效：${Me instanceof Error ? Me.message : String(Me)}`);
          }
        });
        const fe = {};
        for (const [X, Ce] of Object.entries(k))
          X.trim() && Ce.trim() && (fe[X.trim()] = Ce.trim());
        const Fe = B.map((X) => ({
          pattern: X.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: X.key.trim(),
          required: X.required
        })).filter((X) => X.pattern && X.key);
        Fe.forEach((X, Ce) => {
          try {
            new RegExp(X.pattern);
          } catch (Me) {
            throw new Error(`内容元数据规则第 ${Ce + 1} 行正则无效：${Me instanceof Error ? Me.message : String(Me)}`);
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
          required: l.split(/[,;]/).map((X) => X.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: ve,
          reader: {
            extensions: p.split(/[,;]/).map((X) => X.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: fe,
            contentMetadataRules: Fe
          }
        }), s(null), await ee();
      } catch (D) {
        te(D instanceof Error ? D.message : String(D));
      }
    }
  }, [
    k,
    m,
    B,
    r,
    a,
    p,
    ee,
    i,
    c,
    l,
    y
  ]), re = j(async () => {
    if (a) {
      te(null), H(null);
      try {
        const D = B.map((fe) => ({
          pattern: fe.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: fe.key.trim(),
          required: fe.required
        })).filter((fe) => fe.pattern && fe.key);
        D.forEach((fe) => {
          try {
            new RegExp(fe.pattern);
          } catch (Fe) {
            throw new Error(`内容元数据规则正则无效：${Fe instanceof Error ? Fe.message : String(Fe)}`);
          }
        });
        const ve = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: ve,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: k,
          contentMetadataRules: D
        }), H(await r.hubQuery(`industrial/preview-result/${ve}`));
      } catch (D) {
        te(D instanceof Error ? D.message : String(D));
      }
    }
  }, [k, m, B, r, a, b, y]);
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(z, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u(M.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(A, { onClick: W, children: "示例配置" }),
        /* @__PURE__ */ u(A, { onClick: de, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          nt,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (D) => (P(D), !1),
            children: /* @__PURE__ */ u(A, { loading: Q, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(A, { type: "primary", onClick: () => E(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u(M.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    ie && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: ie }),
    me && /* @__PURE__ */ u(
      Le,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: me,
        onClose: () => N(null)
      }
    ),
    K && /* @__PURE__ */ I(z, { children: [
      /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        K
      ] }),
      /* @__PURE__ */ u(A, { size: "small", onClick: () => U(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      Ue,
      {
        rowKey: "id",
        dataSource: K ? t.filter((D) => D.id === K) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "目标表", dataIndex: "targetTable" },
          { title: "业务分组", dataIndex: "businessGroup" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (D, ve) => /* @__PURE__ */ u(A, { size: "small", onClick: () => E(ve), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      qr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void Se(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ I(z, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ I("div", { style: ll, children: [
              /* @__PURE__ */ u(J, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (D) => s({ ...a, name: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                _e,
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
              /* @__PURE__ */ u(J, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (D) => s({ ...a, fileNamePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (D) => s({ ...a, delimiter: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (D) => s({ ...a, encoding: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (D) => s({ ...a, targetTable: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "业务分组",
                  placeholder: "laser",
                  value: a.businessGroup,
                  onChange: (D) => s({ ...a, businessGroup: D.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ I("div", { style: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 12 }, children: [
              /* @__PURE__ */ u(
                ul,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (D) => s({ ...a, hasHeader: D })
                }
              ),
              /* @__PURE__ */ u(
                ul,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (D) => s({ ...a, flat: D })
                }
              ),
              /* @__PURE__ */ u(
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
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ I("div", { style: ll, children: [
              /* @__PURE__ */ u(J, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (D) => s({ ...a, directoryPattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (D) => s({ ...a, datePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
                G,
                {
                  "aria-label": "扩展名",
                  placeholder: ".log,.txt",
                  value: p,
                  onChange: (D) => v(D.target.value)
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射" }),
            /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(J, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                pl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ I("div", { style: ll, children: [
                /* @__PURE__ */ u(J, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: l,
                    onChange: (D) => d(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(J, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: y,
                    onChange: (D) => g(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(J, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  G,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: m,
                    onChange: (D) => T(D.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(J, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                pl,
                {
                  value: k,
                  onChange: L,
                  testId: "profile-column-map",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(J, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Ap,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: c,
                  onChange: f,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(J, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Ap,
                {
                  label: "内容元数据规则",
                  value: B,
                  onChange: q,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ I(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(M.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                G.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: b,
                  onChange: (D) => S(D.target.value)
                }
              ),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => void re(), children: "试解析样本" }),
              O && /* @__PURE__ */ I("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ I(z, { wrap: !0, children: [
                  /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    O.count,
                    " 行，告警 ",
                    O.warnings
                  ] }),
                  /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
                    "推荐列：",
                    (O.columns ?? []).join("、") || "未识别"
                  ] }),
                  O.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(A, { size: "small", onClick: () => s({ ...a, hasHeader: !!O.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  Ue,
                  {
                    rowKey: "__index",
                    size: "small",
                    pagination: !1,
                    dataSource: (O.records ?? []).map((D, ve) => ({ ...D, __index: ve })),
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
}, NI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Np = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function DI({ block: e, ctx: r }) {
  var Wl, Ql, Yl, Jl, Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu, cu;
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [l, d] = C([]), [c, f] = C([]), [p, v] = C([]), [y, g] = C([]), [m, T] = C(), [k, L] = C(1), [B, q] = C("resource-{machine}"), [b, S] = C([]), [O, H] = C(""), [K, U] = C(""), [ie, te] = C(null), [me, N] = C(""), [Q, $] = C(""), [ee, de] = C(null), [P, E] = C("manual"), [W, Se] = C(""), [re, D] = C(""), [ve, fe] = C(""), [Fe, X] = C(""), [Ce, Me] = C(""), [Qe, ur] = C(""), [je, be] = C(null), [ar, ye] = C(null), [Ke, Ye] = C(null), [Re, ir] = C(1), [pe, Pe] = C(0), [sr, hr] = C(""), [$r, Fr] = C(0), [ne, oe] = C(null), [Ve, yr] = C(null), [_r, Je] = C(""), [Xe, bt] = C(""), [xr, rn] = C(), [Mr, tn] = C(""), [Zr, nn] = C("设备维护"), [_t, he] = C(null), [rr, ke] = C(!1), Kr = He(null), Ae = j(async () => {
    try {
      const h = sr.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Gl((e == null ? void 0 : e.query) ?? "industrial/bindings", $r);
      n(rt(await r.hubQuery(h)));
      const R = rt(await r.hubQuery("industrial/machines"));
      s(R), v((V) => V.filter((Z) => R.some((Oe) => Oe.id === Z))), o(rt(await r.hubQuery("industrial/file-profiles"))), d(rt(await r.hubQuery("industrial/workflows"))), f(rt(await r.hubQuery("industrial/resources")));
      try {
        de(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, $r, r, sr]);
  De(() => {
    Ae();
  }, [Ae]), De(() => {
    const h = new URLSearchParams(window.location.search), R = h.get("workflowId");
    R && T(R);
    const V = h.get("fileProfileId");
    V && g([V]);
    const Z = h.get("machineId");
    Z && v((Oe) => Oe.includes(Z) ? Oe : [...Oe, Z]);
  }, []);
  const Ze = (h, R) => `${h}:${R}`, w = Rr(
    () => p.flatMap((h) => y.map((R) => Ze(h, R))),
    [p, y]
  ), x = Rr(
    () => new Set(Qe.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [Qe]
  ), Y = Rr(
    () => new Set(w.filter((h) => !x.has(h))),
    [w, x]
  ), le = Rr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ae = Rr(
    () => a.filter((h) => p.includes(h.id) && (!Xe || h.group === Xe)),
    [Xe, p, a]
  ), se = j((h) => {
    const R = [...x].filter((Z) => !w.includes(Z)), V = w.filter((Z) => !h.has(Z));
    ur([.../* @__PURE__ */ new Set([...R, ...V])].join(","));
  }, [w, x]), Ge = j((h, R) => {
    const V = new Set(Y), Z = Ze(h, R);
    V.has(Z) ? V.delete(Z) : V.add(Z), se(V);
  }, [Y, se]), qe = j((h) => {
    const R = new Set(Y), V = y.every((Z) => R.has(Ze(h, Z)));
    for (const Z of y)
      V ? R.delete(Ze(h, Z)) : R.add(Ze(h, Z));
    se(R);
  }, [y, Y, se]), Ie = j((h) => {
    const R = new Set(Y), V = ae.every((Z) => R.has(Ze(Z.id, h)));
    for (const Z of ae)
      V ? R.delete(Ze(Z.id, h)) : R.add(Ze(Z.id, h));
    se(R);
  }, [Y, se, ae]), Te = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, cr = j((h) => {
    oe({ ...h }), Je(Object.entries(h.parameters ?? {}).map(([R, V]) => `${R}=${V}`).join(";")), he(null);
  }, []), fv = j(async () => {
    var h, R, V, Z, Oe;
    if (ne) {
      ke(!0), he(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: ne.id,
          name: ne.name,
          workflowId: ne.workflowId,
          workflowVersion: Number(ne.workflowVersion) || 1,
          machineId: ne.machineId,
          fileProfileId: ne.fileProfileId,
          fileProfileVersion: Number(ne.fileProfileVersion) || 0,
          sourceResourceId: ne.sourceResourceId,
          targetResourceIds: ne.targetResourceIds ?? [],
          triggerKind: ((h = ne.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((R = ne.trigger) == null ? void 0 : R.cron) ?? null,
          eventName: ((V = ne.trigger) == null ? void 0 : V.eventName) ?? null,
          timezone: ((Oe = (Z = ne.trigger) == null ? void 0 : Z.config) == null ? void 0 : Oe.timezone) ?? null,
          parameters: Object.fromEntries(_r.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: ne.enabled
        }), oe(null), await Ae();
      } catch (ue) {
        he(ue instanceof Error ? ue.message : String(ue));
      } finally {
        ke(!1);
      }
    }
  }, [_r, r, ne, Ae]), Ul = j(async (h) => {
    if (!xr || !/^\d{4}-\d{2}-\d{2}$/.test(Mr)) {
      he("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    ke(!0), he(null);
    try {
      await r.hubCommand(h, {
        bindingId: xr,
        date: Mr,
        reason: Zr
      }), await Ae();
    } catch (R) {
      he(R instanceof Error ? R.message : String(R));
    } finally {
      ke(!1);
    }
  }, [r, Ae, xr, Mr, Zr]), Kl = () => {
    if (P !== "schedule") return null;
    const h = W.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      re.trim() && new Intl.DateTimeFormat("en-US", { timeZone: re.trim() });
    } catch {
      return `无效的时区：${re}`;
    }
    return null;
  }, wt = j(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: k,
    sourceResourcePattern: B,
    targetResourceIds: b,
    triggerKind: P,
    cron: W || null,
    timezone: re || null,
    parameters: Object.fromEntries(Ce.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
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
    y,
    Ce,
    Y,
    B,
    b,
    re,
    P,
    k,
    m
  ]), It = j(async (h, R = !1) => {
    var ue;
    const V = JSON.stringify(h);
    if (R && ((ue = Kr.current) == null ? void 0 : ue.signature) === V)
      return be(Kr.current.report), Kr.current.report;
    const Z = Te();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Z });
    const Oe = await r.hubQuery(`industrial/preview-result/${Z}`);
    return Kr.current = { signature: V, report: Oe }, be(Oe), Oe;
  }, [r]), hv = j(async () => {
    var V, Z, Oe;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      he("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Kl();
    if (h) {
      he(h);
      return;
    }
    const R = wt();
    ke(!0), he(null);
    try {
      const ue = await It(R, !0);
      if ((((V = ue == null ? void 0 : ue.errors) == null ? void 0 : V.length) ?? 0) > 0 || (((Z = ue == null ? void 0 : ue.missing) == null ? void 0 : Z.length) ?? 0) > 0 || (((Oe = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Oe.length) ?? 0) > 0) {
        he("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        he("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      yr({ payload: R, report: ue });
    } catch (ue) {
      he(ue instanceof Error ? ue.message : String(ue));
    } finally {
      ke(!1);
    }
  }, [wt, p, y, It, b, m]), pv = j(async () => {
    if (Ve) {
      ke(!0), he(null);
      try {
        await r.hubCommand("industrial/create-combinations", Ve.payload), yr(null), await Ae();
      } catch (h) {
        he(h instanceof Error ? h.message : String(h));
      } finally {
        ke(!1);
      }
    }
  }, [r, Ae, Ve]), gv = j(async (h, R) => {
    ke(!0), he(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: R }), await Ae();
    } catch (V) {
      he(V instanceof Error ? V.message : String(V));
    } finally {
      ke(!1);
    }
  }, [r, Ae]), Vl = j(async (h, R) => {
    ke(!0), he(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: R
      }), de(await r.hubQuery("industrial/binding-status"));
    } catch (V) {
      he(V instanceof Error ? V.message : String(V));
    } finally {
      ke(!1);
    }
  }, [r]), vv = j(async () => {
    ke(!0), he(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ve }), fe(""), await Ae();
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Ae, ve]), yv = j(async () => {
    ke(!0), he(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Fe }), X(""), await Ae();
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Ae, Fe]), an = j(async (h, R) => {
    if (R) {
      ke(!0), he(null);
      try {
        const V = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(V, { xlsx: await NI(R) }), await Ae();
      } catch (V) {
        he(V instanceof Error ? V.message : String(V));
      } finally {
        ke(!1);
      }
    }
  }, [r, Ae]), mv = j(async () => {
    const h = Kl();
    if (h) {
      he(h);
      return;
    }
    ke(!0), he(null);
    try {
      await It(wt(), !0);
    } catch (R) {
      he(R instanceof Error ? R.message : String(R));
    } finally {
      ke(!1);
    }
  }, [wt, It]), bv = j(async () => {
    ke(!0), he(null);
    try {
      const h = Te();
      await r.hubCommand("industrial/preview-import", { csv: Fe, requestId: h }), ye(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Fe]), _v = j(async () => {
    ke(!0), he(null);
    try {
      const h = t.filter((R) => R.workflowId === m).map((R) => R.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Re }), await Ae();
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [t, r, Ae, Re, m]), wv = j(async () => {
    ke(!0), he(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: O }), H(""), await Ae();
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, O, Ae]), Iv = j(async () => {
    he(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), R = (h == null ? void 0 : h.data) ?? h, V = JSON.stringify(R, null, 2);
      U(V), te(R);
      const Z = new Blob([V], { type: "application/json" }), Oe = window.URL.createObjectURL(Z), ue = document.createElement("a");
      ue.href = Oe, ue.download = `gocordis-industrial-config-v${(R == null ? void 0 : R.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Oe);
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Hl = (h) => {
    const R = {};
    for (const V of h.split(/[\n,;]/)) {
      const [Z, Oe] = V.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      Z && Oe && (R[Z] = Oe);
    }
    return R;
  }, Cv = j(async (h) => {
    if (h) {
      he(null);
      try {
        const R = await h.text();
        U(R), te(JSON.parse(R));
      } catch (R) {
        he(R instanceof Error ? R.message : String(R));
      }
    }
  }, []), qv = j(async () => {
    ke(!0), he(null), Ye(null);
    try {
      const h = JSON.parse(K), R = Hl(me), V = Hl(Q);
      Object.keys(R).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...R }), Object.keys(V).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...V });
      const Z = Te();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Z }), Ye(await r.hubQuery(`industrial/preview-result/${Z}`)), await Ae();
    } catch (h) {
      he(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Q, Ae, K, me]);
  return /* @__PURE__ */ I(z, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(M.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ u(A, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    _t && /* @__PURE__ */ u(Le, { type: "error", showIcon: !0, message: _t }),
    /* @__PURE__ */ I(z, { wrap: !0, children: [
      /* @__PURE__ */ u(
        A,
        {
          size: "small",
          type: pe === 0 ? "primary" : "default",
          onClick: () => Pe(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        A,
        {
          size: "small",
          type: pe === 1 ? "primary" : "default",
          onClick: () => Pe(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        A,
        {
          size: "small",
          type: pe === 3 ? "primary" : "default",
          onClick: () => Pe(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        A,
        {
          size: "small",
          type: pe === 2 ? "primary" : "default",
          onClick: () => Pe(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ I("div", { hidden: pe !== 0, children: [
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              T(h);
              const R = l.find((V) => V.workflowId === h);
              R && L(Number(R.version) || 1);
            },
            options: l.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
          _e,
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
        /* @__PURE__ */ u(
          _e,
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
      /* @__PURE__ */ u(M.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ I(M.Text, { type: "secondary", style: { display: "block" }, children: [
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
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          _e,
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
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Mr,
            onChange: (h) => tn(h.target.value)
          }
        ),
        /* @__PURE__ */ u(
          G,
          {
            "aria-label": "维护原因",
            value: Zr,
            onChange: (h) => nn(h.target.value)
          }
        ),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            loading: rr,
            onClick: () => void Ul("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ u(
          A,
          {
            size: "small",
            loading: rr,
            onClick: () => void Ul("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u(M.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(
          _e,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Xe || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => bt(h ?? ""),
            options: le.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(A, { size: "small", disabled: !Xe, onClick: () => bt(""), children: "清除分组" }),
        /* @__PURE__ */ u(A, { size: "small", onClick: () => se(new Set(w)), children: "全选关系" }),
        /* @__PURE__ */ u(A, { size: "small", onClick: () => se(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        Ue,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: ae,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, R) => /* @__PURE__ */ I(z, { size: 4, children: [
                /* @__PURE__ */ u(
                  A,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${R.name} 整行切换`,
                    onClick: () => qe(R.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: R.name }),
                /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
                  "(",
                  R.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...y.map((h) => {
              var R, V;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ I(z, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    du,
                    {
                      "aria-label": `全选文件格式 ${((R = i.find((Z) => Z.id === h)) == null ? void 0 : R.name) ?? h}`,
                      checked: ae.length > 0 && ae.every((Z) => Y.has(Ze(Z.id, h))),
                      indeterminate: ae.some((Z) => Y.has(Ze(Z.id, h))) && !ae.every((Z) => Y.has(Ze(Z.id, h))),
                      onChange: () => Ie(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((V = i.find((Z) => Z.id === h)) == null ? void 0 : V.name) ?? h })
                ] }),
                render: (Z, Oe) => {
                  var ue;
                  return /* @__PURE__ */ u(
                    du,
                    {
                      "aria-label": `${Oe.name} 使用 ${((ue = i.find((Sv) => Sv.id === h)) == null ? void 0 : ue.name) ?? h}`,
                      checked: Y.has(Ze(Oe.id, h)),
                      onChange: () => Ge(Oe.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(fu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ I(z, { wrap: !0, children: [
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: m ?? "",
              onChange: (h) => T(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            Vr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: k,
              onChange: (h) => L(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => g(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => S(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: P,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: E,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: W,
              onChange: (h) => Se(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: re,
              onChange: (h) => D(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: B,
              onChange: (h) => q(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Ce,
              onChange: (h) => Me(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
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
    /* @__PURE__ */ I("div", { hidden: pe !== 1, children: [
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(A, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(A, { size: "small", onClick: () => {
          ur([...x].filter((h) => !w.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ I(z, { wrap: !0, children: [
        /* @__PURE__ */ u(A, { type: "primary", loading: rr, onClick: () => void hv(), children: "生成绑定" }),
        /* @__PURE__ */ u(A, { loading: rr, onClick: () => void mv(), children: "预览绑定" })
      ] }),
      je && /* @__PURE__ */ u(
        Le,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${je.total} 组合，创建 ${je.create}`,
          description: `冲突 ${((Wl = je.conflicts) == null ? void 0 : Wl.length) ?? 0}；缺失 ${((Ql = je.missing) == null ? void 0 : Ql.length) ?? 0}；错误 ${((Yl = je.errors) == null ? void 0 : Yl.length) ?? 0}`
        }
      ),
      ((Jl = je == null ? void 0 : je.items) == null ? void 0 : Jl.length) > 0 && /* @__PURE__ */ u(
        Ue,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: je.items,
          columns: Np
        }
      ),
      ar && /* @__PURE__ */ u(
        Le,
        {
          type: (Xl = ar.errors) != null && Xl.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ar.valid ?? 0}/${ar.total ?? 0} 行有效`,
          description: (ar.errors ?? []).map((h, R) => /* @__PURE__ */ I("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, R))
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { hidden: pe !== 2, children: /* @__PURE__ */ I(z, { wrap: !0, children: [
      /* @__PURE__ */ u(
        Vr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Re,
          onChange: (h) => ir(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ u(A, { loading: rr, onClick: () => void _v(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ I("div", { hidden: pe !== 3, children: [
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: O,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => H(h.target.value)
        }
      ),
      /* @__PURE__ */ u(A, { loading: rr, onClick: () => void wv(), children: "导入机台" }),
      /* @__PURE__ */ u(fu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ I(z, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: ve,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => fe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(A, { loading: rr, onClick: () => void vv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: Fe,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => X(h.target.value)
            }
          ),
          /* @__PURE__ */ u(A, { loading: rr, onClick: () => void bv(), children: "预览导入" }),
          /* @__PURE__ */ u(A, { loading: rr, onClick: () => void yv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ I(z, { wrap: !0, children: [
            /* @__PURE__ */ u(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (an("machines", h), !1),
                children: /* @__PURE__ */ u(A, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (an("profiles", h), !1),
                children: /* @__PURE__ */ u(A, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              nt,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (an("bindings", h), !1),
                children: /* @__PURE__ */ u(A, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ I(z, { wrap: !0, children: [
            /* @__PURE__ */ u(A, { onClick: () => void Iv(), children: "导出配置" }),
            /* @__PURE__ */ u(A, { loading: rr, onClick: () => void qv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              nt,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Cv(h), !1),
                children: /* @__PURE__ */ u(A, { children: "上传配置文件" })
              }
            )
          ] }),
          Ke && /* @__PURE__ */ u(
            Le,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${Ke.workflows ?? 0} · 机台 ${Ke.machines ?? 0} · 资源 ${Ke.resources ?? 0} · 绑定 ${Ke.bindings ?? 0}`,
              description: Ke.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Ke.message
            }
          ),
          (ie == null ? void 0 : ie.dependencies) && /* @__PURE__ */ u(
            Le,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${ie.formatVersion ?? 1} · ${ie.dependencies.length} 项依赖`,
              description: ie.dependencies.map((h, R) => /* @__PURE__ */ I("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, R))
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: me,
              onChange: (h) => N(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: Q,
              onChange: (h) => $(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            G.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: K,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => U(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ I("div", { hidden: pe !== 2, children: [
      /* @__PURE__ */ u(M.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ I(M.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Zl = ee == null ? void 0 : ee.runs) == null ? void 0 : Zl.length) ?? 0,
        " 次运行， 失败交付 ",
        ((ee == null ? void 0 : ee.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        Bl,
        {
          page: $r,
          hasNext: !sr.trim() && t.length > 0,
          onPage: Fr
        }
      ),
      /* @__PURE__ */ u(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: sr,
          onChange: (h) => {
            hr(h.target.value), Fr(0);
          }
        }
      ),
      /* @__PURE__ */ u(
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
              ...Object.entries(h.parameters ?? {}).flatMap(([V, Z]) => [V, String(Z)]),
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
            { title: "运行参数", key: "parameters", render: (h, R) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${R.id}`, children: Object.entries(R.parameters ?? {}).map(([V, Z]) => `${V}=${Z}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, R) => /* @__PURE__ */ I(z, { children: [
              /* @__PURE__ */ u(A, { size: "small", onClick: () => cr(R), children: "编辑" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => void gv(R, !R.enabled), children: R.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => void Vl(R, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => void Vl(R, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, R) => /* @__PURE__ */ I(z, { size: 2, children: [
              /* @__PURE__ */ u(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(R.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(R.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(A, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, R) => {
              const V = ((ee == null ? void 0 : ee.runs) ?? []).filter((Z) => Z.workflowId === R.workflowId);
              return /* @__PURE__ */ u(M.Text, { style: { fontSize: 11 }, children: V.length ? `最近运行 ${V[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      qr,
      {
        open: Ve !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => yr(null),
        onOk: () => void pv(),
        width: 880,
        confirmLoading: rr,
        children: Ve && /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            Le,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((eu = Ve.report) == null ? void 0 : eu.create) ?? 0} 条绑定，共 ${((ru = Ve.report) == null ? void 0 : ru.total) ?? 0} 个组合`,
              description: `冲突 ${((nu = (tu = Ve.report) == null ? void 0 : tu.conflicts) == null ? void 0 : nu.length) ?? 0}；缺失 ${((iu = (au = Ve.report) == null ? void 0 : au.missing) == null ? void 0 : iu.length) ?? 0}；错误 ${((ou = (su = Ve.report) == null ? void 0 : su.errors) == null ? void 0 : ou.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            Ue,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((lu = Ve.report) == null ? void 0 : lu.items) ?? [],
              columns: Np
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      qr,
      {
        open: ne !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => oe(null),
        onOk: () => void fv(),
        width: 720,
        confirmLoading: rr,
        children: ne && /* @__PURE__ */ I(z, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(J, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "绑定名称",
              value: ne.name ?? "",
              onChange: (h) => oe({ ...ne, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ I(z, { children: [
            /* @__PURE__ */ u(J, { label: "工作流", children: /* @__PURE__ */ u(
              _e,
              {
                "aria-label": "编辑工作流",
                value: ne.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => oe({ ...ne, workflowId: h }),
                options: l.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "工作流版本", children: /* @__PURE__ */ u(
              Vr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(ne.workflowVersion) || 1,
                onChange: (h) => oe({
                  ...ne,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "机台", children: /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "编辑机台",
              value: ne.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ne, machineId: h })
            }
          ) }),
          /* @__PURE__ */ I(z, { children: [
            /* @__PURE__ */ u(J, { label: "文件配置", children: /* @__PURE__ */ u(
              _e,
              {
                "aria-label": "编辑文件格式",
                value: ne.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: i.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => oe({ ...ne, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              Vr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(ne.fileProfileVersion) || 0,
                onChange: (h) => oe({
                  ...ne,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "来源资源", children: /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "编辑来源资源",
              value: ne.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ne, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(J, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            _e,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: ne.targetResourceIds ?? [],
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ne, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ I(z, { children: [
            /* @__PURE__ */ u(J, { label: "触发策略", children: /* @__PURE__ */ u(
              _e,
              {
                "aria-label": "编辑触发策略",
                value: ((uu = ne.trigger) == null ? void 0 : uu.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => oe({
                  ...ne,
                  trigger: { ...ne.trigger, kind: h }
                }),
                options: [
                  { value: "manual", label: "手动" },
                  { value: "schedule", label: "定时" },
                  { value: "event", label: "事件" },
                  { value: "file", label: "监听文件" }
                ]
              }
            ) }),
            /* @__PURE__ */ u(J, { label: "Cron", children: /* @__PURE__ */ u(
              G,
              {
                "aria-label": "编辑 Cron",
                value: ((cu = ne.trigger) == null ? void 0 : cu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => oe({
                  ...ne,
                  trigger: { ...ne.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(J, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            G,
            {
              "aria-label": "编辑运行参数",
              value: _r,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Je(h.target.value)
            }
          ) })
        ] })
      }
    )
  ] });
}
const $I = `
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
function FI(e) {
  Ev(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = $I, document.head.appendChild(r));
  const t = ({ ctx: s }) => cl(vI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => cl(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", yI),
    n("industrial-resource-console", _I),
    n("industrial-credential-console", II),
    n("industrial-execution-center", qI),
    n("industrial-file-details", SI),
    n("industrial-machine-console", kI),
    n("industrial-collection-wizard", xI),
    n("industrial-file-profiles", OI),
    n("industrial-binding-console", DI)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  vy as g,
  FI as r
};
