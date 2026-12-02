let nt = null;
function Ev(e) {
  nt = e;
}
function tr() {
  if (!nt && typeof globalThis < "u" && (nt = globalThis.__CORDIS_CONSOLE ?? null), !nt)
    throw new Error("[industrial-designer] console facade is not available");
  return nt;
}
const u = (...e) => tr().jsxRuntime.jsx(...e), I = (...e) => tr().jsxRuntime.jsxs(...e), Cr = (e) => tr().jsxRuntime.jsx(tr().jsxRuntime.Fragment, e), dl = (...e) => tr().React.createElement(...e), z = (...e) => tr().React.useCallback(...e), Ae = (...e) => tr().React.useEffect(...e), Ar = (...e) => tr().React.useMemo(...e), Ke = (...e) => tr().React.useRef(...e), _ = (...e) => tr().React.useState(...e), Te = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], tr().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return dl(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Me = Te("Alert"), R = Te("Button"), hu = Te("Checkbox"), pu = Te("Collapse"), gu = Te("Divider"), kv = Te("Drawer"), Tv = Te("Dropdown"), mr = Te("Empty"), fl = Object.assign(Te("Form"), {
  Item: Te("Form.Item"),
  useForm: (...e) => tr().antd.Form.useForm(...e)
}), U = Object.assign(Te("Input"), {
  Number: Te("InputNumber"),
  TextArea: Te("Input.TextArea"),
  Password: Te("Input.Password")
}), Hr = Te("InputNumber"), Rv = Object.assign(Te("Layout"), {
  Header: Te("Layout.Header"),
  Content: Te("Layout.Content")
}), Er = Te("Modal"), me = Te("Select"), B = Te("Space"), $p = Te("Spin"), ft = Te("Switch"), ze = Te("Table"), lr = Te("Tag"), at = Te("Upload"), F = Object.assign(Te("Typography"), {
  Title: Te("Typography.Title"),
  Text: Te("Typography.Text"),
  Paragraph: Te("Typography.Paragraph")
}), xv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = tr().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Fp = 148, Lp = 46, vu = {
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
}, yu = (e) => vu[e] ?? vu[e.split(".")[0]] ?? "#4d6bfe";
function jp(e) {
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
          fill: yu(l),
          stroke: s.has(i.id) ? "#ff4d4f" : d ? "#111111" : yu(l),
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
      id: jp(i),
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
const it = 20;
function zp(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / it) * it,
      y: Math.round(o / it) * it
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
        size: [Fp, Lp],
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
      { type: "grid-line", size: it, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Bp()
  };
}
const Ov = "__industrial_drag_target__", Nv = "__industrial_connect_source__", on = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, mu = (e, r) => {
  var c, f;
  if (r.targetType !== "node" || !((c = r.target) != null && c.id)) return !1;
  const t = ((f = e.gestureOrigin) == null ? void 0 : f.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), l = Math.abs(i - s.x), d = Math.abs(o - s.y);
  return Math.abs(l - Fp / 2) <= 14 && d <= Lp / 2 + 10;
};
function Bp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var l;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((d) => ({
      id: String(d.id),
      data: d.data ?? {},
      style: d.style ?? {}
    })), o = zp(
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
      enable: (n) => n.targetType === "canvas" || on(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: Ov,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !mu(e, n) && !on(e, n),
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
      enable: (n) => on(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : mu(e, n) ? (r.armed = !0, !0) : !1,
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
function Mv(e) {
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
  } = e, m = Ke(null), x = Ke(null), E = Ke(!1), $ = Ke(!1), G = Ke({ armed: !1 }), w = Ke(null), [b, q] = _(null), O = Ke({ onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d });
  O.current = { onSelect: i, onDropNode: o, onCreateEdge: l, onPositions: d, onSelectIds: c, onSelectEdge: p };
  const V = a.length ? a : n ? [n] : [], K = Ar(
    () => Pv(r, t, V, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), j = Ke(K);
  j.current = K;
  const te = Ke(/* @__PURE__ */ new Set());
  te.current = new Set(r.nodes.map((N) => N.id)), Ae(() => {
    const N = (ee) => {
      ee.code === "Space" && !ee.repeat && ($.current = !0);
    }, Y = (ee) => {
      ee.code === "Space" && ($.current = !1);
    }, M = () => {
      $.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", Y), window.addEventListener("blur", M), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", Y), window.removeEventListener("blur", M);
    };
  }, []), Ae(() => {
    const N = m.current;
    if (!N || E.current) return;
    let Y = !1;
    return import("./esm-CWFFz9Pf.js").then(({ Graph: M }) => {
      if (Y || !m.current || E.current) return;
      const ee = Av(j.current, N), de = new M({
        ...ee,
        behaviors: Bp({
          graph: {
            getNodeData: () => {
              var A;
              return ((A = x.current) == null ? void 0 : A.getNodeData()) ?? [];
            },
            getCanvasByClient: (A) => {
              var W;
              const k = ((W = x.current) == null ? void 0 : W.getCanvasByClient(A)) ?? A;
              return [k[0], k[1]];
            }
          },
          isPanModifier: () => $.current,
          gestureOrigin: () => w.current,
          connectionState: G.current,
          allowedIds: () => te.current,
          onPositions: (A) => O.current.onPositions(A),
          onSelectIds: (A) => c == null ? void 0 : c(A),
          onCreateEdge: (A, k) => O.current.onCreateEdge(A, k)
        })
      });
      de.on("node:click", (A) => {
        const k = Dv(A);
        k && O.current.onSelect(k);
      }), de.on("edge:click", (A) => {
        var W, qe, re;
        const k = A;
        (re = (qe = O.current).onSelectEdge) == null || re.call(qe, ((W = k.target) == null ? void 0 : W.id) ?? null);
      }), de.on("node:contextmenu", (A) => {
        var W, qe, re;
        const k = A;
        (W = k.target) != null && W.id && q({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((re = k.client) == null ? void 0 : re.y) ?? 0,
          type: "node",
          id: k.target.id
        });
      }), de.on("edge:contextmenu", (A) => {
        var W, qe, re;
        const k = A;
        (W = k.target) != null && W.id && q({
          x: ((qe = k.client) == null ? void 0 : qe.x) ?? 0,
          y: ((re = k.client) == null ? void 0 : re.y) ?? 0,
          type: "edge",
          id: k.target.id
        });
      }), de.on("canvas:click", () => O.current.onSelect(null)), de.on("pointerdown", (A) => {
        const k = A;
        w.current = k.client ? { x: k.client.x, y: k.client.y } : null;
      }), de.on("pointerup", () => {
        queueMicrotask(() => {
          G.current.armed = !1, w.current = null;
        });
      }), x.current = de, N.__industrialGraph = de, f == null || f(de), E.current = !0, de.render();
    }), () => {
      Y = !0;
    };
  }, []), Ae(() => {
    const N = x.current;
    !N || !E.current || (N.setData(K), N.draw());
  }, [K]), Ae(() => () => {
    var N;
    (N = x.current) == null || N.destroy(), x.current = null, E.current = !1;
  }, []);
  const ne = () => {
    const N = x.current;
    if (!N) return;
    const Y = N.getNodeData().map((ee) => ({
      id: String(ee.id),
      data: ee.data ?? {},
      style: ee.style ?? {}
    })), M = zp({ nodes: Y }, te.current);
    O.current.onPositions(M);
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
          const Y = N.dataTransfer.getData("application/x-industrial-node") || N.dataTransfer.getData("text/plain");
          if (!Y) return;
          const M = x.current, ee = m.current;
          if (!M || !ee) return;
          const de = ee.getBoundingClientRect(), A = M.getCanvasByViewport([
            N.clientX - de.left,
            N.clientY - de.top
          ]);
          O.current.onDropNode(Y, A[0], A[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ u("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ I(Cr, { children: [
      /* @__PURE__ */ u(
        R,
        {
          type: "text",
          size: "small",
          block: !0,
          onClick: () => {
            y == null || y(b.id), q(null);
          },
          children: "复制节点"
        }
      ),
      /* @__PURE__ */ u(
        R,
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
    ] }) : /* @__PURE__ */ I(Cr, { children: [
      /* @__PURE__ */ u(
        R,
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
        R,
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
    /* @__PURE__ */ I("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-snap", onClick: ne, children: "对齐到网格" })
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
  return /* @__PURE__ */ I("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ u(F.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ u($p, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ u(F.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ u(mr, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ I("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ u(F.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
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
              /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 11 }, children: l.nodeTypeId })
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
function Fv(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function ln(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Fv(e), x: t, y: n };
}
function pr(e, r) {
  return e.get(r);
}
function Pt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function wl(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function St(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (wl(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const er = (e, r, t) => ({ path: e, code: r, message: t });
function Gp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Lv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((c) => c.id === r.source), s = e.nodes.find((c) => c.id === r.target);
  if (!a || !s)
    return { definition: e, issue: er(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((c) => Gp(c, r)))
    return { definition: e };
  const i = pr(t, a.type), o = pr(t, s.type);
  if (!i || !o)
    return { definition: e, issue: er(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const l = Pt(i, r.sourcePort, "outputs"), d = Pt(o, r.targetPort, "inputs");
  return !l || !d ? { definition: e, issue: er(n, "PORT_MISSING", "declared port does not exist") } : wl(l.type, d.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: er(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${l.type} → ${d.type} is not a legal connection`
    )
  };
}
function un(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function cn(e, r) {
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
function dn(e, r) {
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
function bu(e, r, t) {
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
    const v = Pt(f, o.sourcePort, "outputs"), y = Pt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(er(`edges.${l}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    wl(v.type, y.type) || n.push(er(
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
const hl = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function Gv(e) {
  const r = hl(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Up(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && hl(e.items).type === "string" ? "string-list" : e.type === "object" && hl(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function pl(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function wu(e) {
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
    if (Up(a) === "key-value")
      for (const s of pl(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function gl({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, l] = _(() => pl(e)), [d, c] = _(i);
  Ae(() => {
    i !== d && (l(pl(e)), c(i));
  }, [i, d, e]);
  const f = (v) => {
    l(v), r == null || r(wu(v).record);
  }, { duplicateKeys: p } = wu(o);
  return /* @__PURE__ */ I("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.length > 0 && /* @__PURE__ */ I("div", { className: "industrial-kv-header", "aria-hidden": "true", children: [
      /* @__PURE__ */ u("span", { children: n }),
      /* @__PURE__ */ u("span", { children: a }),
      /* @__PURE__ */ u("span", {})
    ] }),
    o.map((v, y) => /* @__PURE__ */ I("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ u(
        U,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => f(o.map((m, x) => x === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ u(
        me,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => f(o.map((m, x) => x === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ u(
        U,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => f(o.map((m, x) => x === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ u(
        R,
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
      R,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => f([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ I(F.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Kv({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(qt(e)), [s, i] = _(() => qt(e)), [o, l] = _(a);
  Ae(() => {
    a !== o && (i(qt(e)), l(a));
  }, [a, o, e]);
  const d = (c) => {
    i(c), r == null || r(qt(c));
  };
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ u("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((c) => /* @__PURE__ */ u("option", { value: c }, c)) }),
    s.map((c, f) => /* @__PURE__ */ I("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ u(
        U,
        {
          "aria-label": `字段 ${f + 1}`,
          value: c,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => d(s.map((v, y) => y === f ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ u(
        R,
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
    /* @__PURE__ */ u(R, { size: "small", type: "dashed", block: !0, onClick: () => d([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ u(F.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Vv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = _(t), [s, i] = _(null);
  Ae(() => {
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
    /* @__PURE__ */ u(U.TextArea, { rows: 5, value: n, onChange: (l) => o(l.target.value) }),
    s && /* @__PURE__ */ u(F.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Hv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((l) => l.enabled !== !1 && (!n || l.type === n)).map((l) => ({
    value: l.id,
    label: `${l.name} (${l.type})`
  })), o = t.find((l) => l.id === e);
  return /* @__PURE__ */ I("div", { children: [
    /* @__PURE__ */ u(
      me,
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
      F.Text,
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
    /* @__PURE__ */ u(R, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Wv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let l, d = "value";
  switch (Up(r)) {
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
        me,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((c) => ({ label: String(c), value: c }))
        }
      );
      break;
    case "number":
      l = /* @__PURE__ */ u(Hr, { style: { width: "100%" } });
      break;
    case "boolean":
      l = /* @__PURE__ */ u(ft, {}), d = "checked";
      break;
    case "key-value":
      l = /* @__PURE__ */ u(
        gl,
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
      l = /* @__PURE__ */ u(U, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ u(
    fl.Item,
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
  } = e, [x] = fl.useForm(), [E, $] = _("{}"), [G, w] = _(null), [b, q] = _(), [O, V] = _(), [K, j] = _(!1), [te, ne] = _(!1);
  Ae(() => {
    x.setFieldsValue((r == null ? void 0 : r.config) ?? {}), $(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), w(null);
  }, [x, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const be = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), Y = () => {
    if (N.length > 0) {
      x.validateFields().then((A) => l(jv((r == null ? void 0 : r.config) ?? {}, A)));
      return;
    }
    try {
      const A = JSON.parse(E);
      if (A === null || typeof A != "object" || Array.isArray(A))
        throw new Error("配置必须是 JSON 对象");
      w(null), l(A);
    } catch (A) {
      w(A.message);
    }
  }, ee = (r && !K ? a.map((A, k) => ({ edge: A, index: k })).filter(({ edge: A }) => A.source === r.id || A.target === r.id) : a.map((A, k) => ({ edge: A, index: k }))).map(({ edge: A, index: k }) => ({
    ...A,
    index: k,
    key: `${k}:${A.source}->${A.target}`
  })), de = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (A, k) => /* @__PURE__ */ u(
        me,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 起点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.source,
          onChange: (W) => p(k.index, { ...k, source: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (A, k) => /* @__PURE__ */ u(
        me,
        {
          size: "small",
          style: { width: 108 },
          "aria-label": `连线 ${k.index} 终点节点`,
          showSearch: !0,
          optionFilterProp: "label",
          value: k.target,
          onChange: (W) => p(k.index, { ...k, target: W }),
          options: n.map((W) => ({ value: W.id, label: W.id }))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (A, k) => {
        const W = s.get(k.source), qe = s.get(k.target);
        return /* @__PURE__ */ I("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ u(
            me,
            {
              size: "small",
              value: k.sourcePort,
              style: { width: 110 },
              onChange: (re) => p(k.index, { ...k, sourcePort: re }),
              options: ((W == null ? void 0 : W.outputs) ?? []).map((re) => ({ label: `${re.name} (${re.type})`, value: re.name }))
            }
          ),
          /* @__PURE__ */ u(
            me,
            {
              size: "small",
              value: k.targetPort,
              style: { width: 110 },
              onChange: (re) => p(k.index, { ...k, targetPort: re }),
              options: ((qe == null ? void 0 : qe.inputs) ?? []).map((re) => ({ label: `${re.name} (${re.type})`, value: re.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (A, k) => /* @__PURE__ */ u(R, { danger: !0, size: "small", type: "text", onClick: () => c(k.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ I("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ u(mr, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ I(Cr, { children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ u(F.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ I(B, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ u(lr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ I(lr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((A) => /* @__PURE__ */ I(lr, { color: A.required ? "red" : "default", children: [
          "输入 ",
          A.name,
          " · ",
          A.type
        ] }, `in-${A.name}`)),
        t == null ? void 0 : t.outputs.map((A) => /* @__PURE__ */ I(lr, { color: "green", children: [
          "输出 ",
          A.name,
          " · ",
          A.type
        ] }, `out-${A.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ I(Cr, { children: [
        /* @__PURE__ */ u(F.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ u("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ u(fl, { form: x, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([A, k]) => /* @__PURE__ */ u(
        Wv,
        {
          name: A,
          schema: k,
          required: be.has(A),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        A
      )) }),
      N.length === 0 && /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ u(R, { type: "link", size: "small", onClick: () => ne((A) => !A), children: te ? "收起高级配置" : "高级配置" }),
      te && /* @__PURE__ */ I(Cr, { children: [
        /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ u(
          U.TextArea,
          {
            rows: 8,
            value: E,
            style: { marginTop: 6 },
            onChange: (A) => $(A.target.value)
          }
        ),
        G && /* @__PURE__ */ u(F.Text, { type: "danger", style: { fontSize: 12 }, children: G }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ I(F.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ u(R, { type: "primary", block: !0, onClick: Y, children: "应用配置" }),
      /* @__PURE__ */ u(R, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: d, children: "删除节点" })
    ] }),
    g && (() => {
      const A = a.findIndex((W) => `e:${W.source}:${W.sourcePort}>${W.target}:${W.targetPort}` === g);
      if (A < 0) return null;
      const k = a[A];
      return /* @__PURE__ */ u(
        Me,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${k.source}.${k.sourcePort} → ${k.target}.${k.targetPort}`,
          description: /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => c(A), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ I(gu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      ee.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ u(R, { type: "link", size: "small", onClick: () => j((A) => !A), children: K ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ I(B, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ u(
        me,
        {
          "aria-label": "连线起点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "起点节点",
          value: b || void 0,
          onChange: (A) => q(A || void 0),
          options: n.map((A) => ({ value: A.id, label: A.id }))
        }
      ),
      /* @__PURE__ */ u(
        me,
        {
          "aria-label": "连线终点",
          allowClear: !0,
          showSearch: !0,
          optionFilterProp: "label",
          placeholder: "终点节点",
          value: O || void 0,
          onChange: (A) => V(A || void 0),
          options: n.map((A) => ({ value: A.id, label: A.id }))
        }
      ),
      /* @__PURE__ */ u(
        R,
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
    a.length === 0 ? /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ u(ze, { size: "small", columns: de, dataSource: ee, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ I(Cr, { children: [
      /* @__PURE__ */ I(gu, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((A, k) => /* @__PURE__ */ I("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ u(lr, { color: "red", children: A.code }),
        /* @__PURE__ */ I(
          F.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const W = /^nodes\.([^.]+)/.exec(A.path);
              W && v(W[1]);
            },
            children: [
              A.path,
              ": ",
              A.message
            ]
          }
        )
      ] }, `${A.path}-${k}`))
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
const _e = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Be = (e) => Array.isArray(e) ? e : [], L = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", De = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, C = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function We(e) {
  const r = _e(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new Jv(`${r.code}: ${r.message}`);
  return e;
}
function Xv(e) {
  const r = L(e).trim().toLowerCase();
  return Yv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function Zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = _e(e), t = L(C(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Xv(C(r, "type", "portType", "dataType")),
    required: C(r, "required", "isRequired") === !0
  } : null;
}
function _u(e) {
  const r = Be(e).map(Zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const ey = (e) => {
  const r = _e(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function ry(e) {
  const r = _e(e), t = L(C(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: L(C(r, "name", "title"), t),
    description: L(C(r, "description", "desc")),
    category: L(C(r, "category", "group"), "General"),
    icon: L(C(r, "icon"), "AppstoreOutlined"),
    version: L(C(r, "version"), "1.0.0"),
    inputs: _u(C(r, "inputs", "inputPorts", "input_ports")),
    outputs: _u(C(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: ey(C(r, "configurationSchema", "configSchema", "schema")),
    activityType: L(C(r, "activityType", "activity_type")),
    dependencies: Be(C(r, "dependencies")).map((n) => L(n)).filter(Boolean)
  } : null;
}
function Kp(e) {
  const r = We(e), t = Array.isArray(r) ? r : Be(C(_e(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(ry).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function _l(e) {
  const r = We(e), t = Array.isArray(r) ? r : Be(C(_e(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = _e(a), i = L(C(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: L(C(s, "name"), i),
      type: L(C(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Vp(e) {
  const r = _e(e), t = L(C(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: L(C(r, "name", "title"), t),
    version: De(C(r, "version"), 1)
  } : null;
}
function Hp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : Be(C(_e(r), "workflows", "items"))).map(Vp).filter((n) => n !== null);
}
function At(e) {
  const r = _e(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function ty(e) {
  const r = _e(e), t = L(C(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = _e(C(r, "position", "layout"));
  return {
    id: t,
    type: L(C(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: At(C(r, "config", "configuration")),
    x: De(C(r, "x") ?? C(n, "x"), 0),
    y: De(C(r, "y") ?? C(n, "y"), 0)
  };
}
function ny(e) {
  const r = _e(e), t = L(C(r, "source", "from", "sourceId")).trim(), n = L(C(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: L(C(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: L(C(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function Iu(e) {
  const r = We(e), t = _e(r), n = Vp(t) ?? { workflowId: "", name: "", version: 1 }, a = Be(C(t, "nodes")).map(ty).filter((l) => l !== null), s = Be(C(t, "edges")).map(ny).filter((l) => l !== null), i = _e(C(t, "trigger")), o = {
    kind: L(C(i, "kind", "type"), "manual"),
    cron: C(i, "cron") === void 0 ? null : L(i.cron),
    eventName: C(i, "eventName", "event_name") === void 0 ? null : L(C(i, "eventName", "event_name")),
    config: At(C(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Be(C(t, "resourceReferences", "resource_references")).map((l) => L(l)).filter(Boolean),
    layout: At(C(t, "layout"))
  };
}
const Wr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function ay(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : Be(C(_e(r), "resources", "items"))).map((n) => {
    const a = _e(n), s = C(a, "credentialId", "credential_id");
    return {
      id: L(C(a, "id"), "—"),
      name: L(C(a, "name"), "—"),
      type: L(C(a, "type"), "—"),
      provider: L(C(a, "provider"), "—"),
      enabled: Wr(C(a, "enabled")),
      credentialId: s == null ? null : L(s),
      credentialName: C(a, "credentialName") == null ? null : L(C(a, "credentialName")),
      config: At(C(a, "config", "configuration"))
    };
  });
}
function Wp(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : Be(C(_e(r), "credentials", "items"))).map((n) => {
    const a = _e(n);
    return {
      id: L(C(a, "id"), "—"),
      name: L(C(a, "name"), "—"),
      kind: L(C(a, "kind"), "—"),
      version: De(C(a, "version"))
    };
  });
}
function iy(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : Be(C(_e(r), "tests", "items"))).map((n) => {
    const a = _e(n);
    return {
      resourceId: L(C(a, "resourceId", "resource_id"), "—"),
      ok: Wr(C(a, "ok")),
      detail: L(C(a, "detail"), "")
    };
  });
}
const Qp = (e) => {
  if (e == null) return null;
  const r = _e(e);
  return Object.keys(r).length === 0 ? null : {
    code: L(C(r, "code"), "OTHER"),
    message: L(C(r, "message"), ""),
    action: L(C(r, "action"), "")
  };
};
function sy(e) {
  const r = We(e);
  return Be(C(_e(r), "triggers", "items")).map((n) => {
    const a = _e(n), s = (i) => C(a, i) == null ? null : L(C(a, i));
    return {
      workflowId: L(C(a, "workflowId", "workflow_id"), "—"),
      version: De(C(a, "version")),
      kind: L(C(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: C(a, "lastFireAttempts") == null ? null : De(C(a, "lastFireAttempts")),
      skippedFires: C(a, "skippedFires") == null ? null : De(C(a, "skippedFires")),
      backlogTruncated: C(a, "backlogTruncated") == null ? null : C(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function oy(e) {
  if (e == null) return null;
  const r = We(e), t = _e(r);
  if (Object.keys(t).length === 0) return null;
  const n = Be(C(t, "files")).map((s) => {
    const i = _e(s);
    return {
      path: L(C(i, "path"), "—"),
      sourceDate: L(C(i, "sourceDate"), ""),
      inLedger: Wr(C(i, "inLedger")),
      expectedTargets: De(C(i, "expectedTargets")),
      succeededTargets: De(C(i, "succeededTargets")),
      incompleteTargets: De(C(i, "incompleteTargets")),
      missingTargets: L(C(i, "missingTargets"), ""),
      wouldSkip: Wr(C(i, "wouldSkip")),
      wouldCollect: Wr(C(i, "wouldCollect")),
      duplicateRisk: Wr(C(i, "duplicateRisk"))
    };
  }), a = _e(C(t, "summary"));
  return {
    resourceId: L(C(t, "resourceId"), "—"),
    from: L(C(t, "from"), ""),
    to: L(C(t, "to"), ""),
    files: n,
    summary: {
      discovered: De(C(a, "discovered")),
      alreadyComplete: De(C(a, "alreadyComplete")),
      needsCollection: De(C(a, "needsCollection")),
      duplicateRisk: De(C(a, "duplicateRisk"))
    }
  };
}
function ly(e) {
  const r = We(e);
  return (Array.isArray(r) ? r : Be(C(_e(r), "files", "items"))).map((n) => {
    const a = _e(n);
    return {
      id: L(C(a, "id"), "—"),
      collectionId: L(C(a, "collectionId", "runId"), ""),
      runId: L(C(a, "runId", "collectionId"), ""),
      path: L(C(a, "path"), "—"),
      identityKey: L(C(a, "identityKey"), ""),
      sourceResourceId: L(C(a, "sourceResourceId"), ""),
      length: De(C(a, "length")),
      sourceDate: L(C(a, "sourceDate"), ""),
      collectedAt: L(C(a, "collectedAt"), ""),
      status: L(C(a, "status"), "—"),
      deliveries: Be(C(a, "deliveries")).map((s) => {
        const i = _e(s);
        return {
          id: L(C(i, "id"), "—"),
          collectionFileId: L(C(i, "collectionFileId"), ""),
          runId: L(C(i, "runId"), ""),
          collectionId: L(C(i, "collectionId", "runId"), ""),
          targetId: L(C(i, "targetId"), "—"),
          targetKind: L(C(i, "targetKind"), "record"),
          status: L(C(i, "status"), "—"),
          attempts: De(C(i, "attempts")),
          records: De(C(i, "records")),
          error: C(i, "error") == null ? null : L(C(i, "error")),
          accepted: De(C(i, "accepted")),
          rejected: De(C(i, "rejected")),
          warnings: De(C(i, "warnings")),
          diagnosis: Qp(C(i, "diagnosis"))
        };
      })
    };
  });
}
function uy(e) {
  const r = We(e), t = _e(r), n = Be(C(t, "runs")).map((s) => {
    const i = _e(s);
    return {
      id: L(C(i, "id"), "—"),
      runId: L(C(i, "runId", "id"), "—"),
      collectionId: L(C(i, "collectionId", "id"), "—"),
      workflowId: L(C(i, "workflowId", "workflow_id"), "—"),
      status: L(C(i, "status"), "—"),
      startedAt: L(C(i, "startedAt", "started_at"), ""),
      finishedAt: C(i, "finishedAt", "finished_at") == null ? null : L(C(i, "finishedAt", "finished_at")),
      error: C(i, "error") == null ? null : L(C(i, "error"))
    };
  }), a = Be(C(t, "deliveries")).map((s) => {
    const i = _e(s);
    return {
      id: L(C(i, "id"), "—"),
      collectionFileId: L(C(i, "collectionFileId", "collection_file_id"), ""),
      runId: L(C(i, "runId"), ""),
      collectionId: L(C(i, "collectionId", "runId"), ""),
      targetId: L(C(i, "targetId", "target_id"), "—"),
      targetKind: L(C(i, "targetKind", "target_kind"), "record"),
      status: L(C(i, "status"), "—"),
      attempts: De(C(i, "attempts")),
      records: De(C(i, "records")),
      error: C(i, "error") == null ? null : L(C(i, "error")),
      diagnosis: Qp(C(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function cy(e) {
  if (e == null) return null;
  const r = We(e), t = _e(r);
  if (Object.keys(t).length === 0) return null;
  const n = Be(C(t, "nodes")).slice(0, 64).map((a) => {
    const s = _e(a);
    return {
      nodeId: L(C(s, "nodeId", "node_id"), "—"),
      status: L(C(s, "status"), "—"),
      records: De(C(s, "records")),
      files: De(C(s, "files")),
      error: C(s, "error") == null ? null : L(C(s, "error"), void 0),
      samples: Be(C(s, "samples")).slice(0, 3).map((i) => L(i))
    };
  });
  return {
    status: L(C(t, "status"), "—"),
    error: C(t, "error") == null ? null : L(C(t, "error"), void 0),
    executed: Be(C(t, "executed")).map((a) => L(a)),
    instanceId: C(t, "instanceId") == null ? null : L(C(t, "instanceId"), void 0),
    definitionId: C(t, "definitionId") == null ? null : L(C(t, "definitionId"), void 0),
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
  const [o, l] = _(t), [d, c] = _([]), [f, p] = _(null);
  Ae(() => {
    l(t);
  }, [t]), Ae(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => c(sy(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = d.find((g) => g.workflowId === i);
  return /* @__PURE__ */ u(
    Er,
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
        if (o.kind === "file" && !Cu(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(F.Text, { children: "触发方式" }),
          /* @__PURE__ */ u(B, { wrap: !0, children: dy.map((g) => /* @__PURE__ */ u(
            R,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => l({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ u(B, { wrap: !0, children: /* @__PURE__ */ u(
          me,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: Cu(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => l({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(F.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ I(B, { wrap: !0, children: [
            /* @__PURE__ */ u(F.Text, { children: "常用" }),
            fy.map((g) => /* @__PURE__ */ u(
              R,
              {
                size: "small",
                onClick: () => l({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => l({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ u(
            U,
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
            U,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => l({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ u(
          ze,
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
        f && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: f })
      ] })
    }
  );
}
function Cu(e) {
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
  const [i, o] = _(null), [l, d] = _(null), [c, f] = _(!1), p = z(async () => {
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
    Er,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ u(R, { loading: c, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ u(R, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ I(B, { children: [
          /* @__PURE__ */ I(R, { type: "primary", loading: c, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        l && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: l }),
        i && /* @__PURE__ */ I(Cr, { children: [
          /* @__PURE__ */ I(F.Text, { children: [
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
            ze,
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
var Et = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function vy(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function Il(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var fn, Su;
function yy() {
  if (Su) return fn;
  Su = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return fn = e, fn;
}
var hn, qu;
function Qr() {
  if (qu) return hn;
  qu = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return hn = e, hn;
}
var pn, Eu;
function $t() {
  if (Eu) return pn;
  Eu = 1;
  var e = Qr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return pn = r, pn;
}
var gn, ku;
function my() {
  if (ku) return gn;
  ku = 1;
  var e = $t(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return gn = n, gn;
}
var vn, Tu;
function by() {
  if (Tu) return vn;
  Tu = 1;
  var e = $t();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return vn = r, vn;
}
var yn, Ru;
function wy() {
  if (Ru) return yn;
  Ru = 1;
  var e = $t();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return yn = r, yn;
}
var mn, xu;
function _y() {
  if (xu) return mn;
  xu = 1;
  var e = $t();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return mn = r, mn;
}
var bn, Pu;
function Ft() {
  if (Pu) return bn;
  Pu = 1;
  var e = yy(), r = my(), t = by(), n = wy(), a = _y();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, bn = s, bn;
}
var wn, Au;
function Iy() {
  if (Au) return wn;
  Au = 1;
  var e = Ft();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return wn = r, wn;
}
var _n, Ou;
function Cy() {
  if (Ou) return _n;
  Ou = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return _n = e, _n;
}
var In, Nu;
function Sy() {
  if (Nu) return In;
  Nu = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return In = e, In;
}
var Cn, Du;
function qy() {
  if (Du) return Cn;
  Du = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return Cn = e, Cn;
}
var Sn, Mu;
function Yp() {
  if (Mu) return Sn;
  Mu = 1;
  var e = typeof Et == "object" && Et && Et.Object === Object && Et;
  return Sn = e, Sn;
}
var qn, $u;
function gr() {
  if ($u) return qn;
  $u = 1;
  var e = Yp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return qn = t, qn;
}
var En, Fu;
function Yr() {
  if (Fu) return En;
  Fu = 1;
  var e = gr(), r = e.Symbol;
  return En = r, En;
}
var kn, Lu;
function Ey() {
  if (Lu) return kn;
  Lu = 1;
  var e = Yr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return kn = s, kn;
}
var Tn, ju;
function ky() {
  if (ju) return Tn;
  ju = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return Tn = t, Tn;
}
var Rn, zu;
function zr() {
  if (zu) return Rn;
  zu = 1;
  var e = Yr(), r = Ey(), t = ky(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return Rn = i, Rn;
}
var xn, Bu;
function dr() {
  if (Bu) return xn;
  Bu = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return xn = e, xn;
}
var Pn, Gu;
function gt() {
  if (Gu) return Pn;
  Gu = 1;
  var e = zr(), r = dr(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var l = e(o);
    return l == n || l == a || l == t || l == s;
  }
  return Pn = i, Pn;
}
var An, Uu;
function Ty() {
  if (Uu) return An;
  Uu = 1;
  var e = gr(), r = e["__core-js_shared__"];
  return An = r, An;
}
var On, Ku;
function Ry() {
  if (Ku) return On;
  Ku = 1;
  var e = Ty(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return On = t, On;
}
var Nn, Vu;
function Jp() {
  if (Vu) return Nn;
  Vu = 1;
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
  return Nn = t, Nn;
}
var Dn, Hu;
function xy() {
  if (Hu) return Dn;
  Hu = 1;
  var e = gt(), r = Ry(), t = dr(), n = Jp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, l = i.toString, d = o.hasOwnProperty, c = RegExp(
    "^" + l.call(d).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? c : s;
    return v.test(n(p));
  }
  return Dn = f, Dn;
}
var Mn, Wu;
function Py() {
  if (Wu) return Mn;
  Wu = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return Mn = e, Mn;
}
var $n, Qu;
function Br() {
  if (Qu) return $n;
  Qu = 1;
  var e = xy(), r = Py();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return $n = t, $n;
}
var Fn, Yu;
function Cl() {
  if (Yu) return Fn;
  Yu = 1;
  var e = Br(), r = gr(), t = e(r, "Map");
  return Fn = t, Fn;
}
var Ln, Ju;
function Lt() {
  if (Ju) return Ln;
  Ju = 1;
  var e = Br(), r = e(Object, "create");
  return Ln = r, Ln;
}
var jn, Xu;
function Ay() {
  if (Xu) return jn;
  Xu = 1;
  var e = Lt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return jn = r, jn;
}
var zn, Zu;
function Oy() {
  if (Zu) return zn;
  Zu = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return zn = e, zn;
}
var Bn, ec;
function Ny() {
  if (ec) return Bn;
  ec = 1;
  var e = Lt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Bn = a, Bn;
}
var Gn, rc;
function Dy() {
  if (rc) return Gn;
  rc = 1;
  var e = Lt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Gn = n, Gn;
}
var Un, tc;
function My() {
  if (tc) return Un;
  tc = 1;
  var e = Lt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Un = t, Un;
}
var Kn, nc;
function $y() {
  if (nc) return Kn;
  nc = 1;
  var e = Ay(), r = Oy(), t = Ny(), n = Dy(), a = My();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Kn = s, Kn;
}
var Vn, ac;
function Fy() {
  if (ac) return Vn;
  ac = 1;
  var e = $y(), r = Ft(), t = Cl();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Vn = n, Vn;
}
var Hn, ic;
function Ly() {
  if (ic) return Hn;
  ic = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Hn = e, Hn;
}
var Wn, sc;
function jt() {
  if (sc) return Wn;
  sc = 1;
  var e = Ly();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Wn = r, Wn;
}
var Qn, oc;
function jy() {
  if (oc) return Qn;
  oc = 1;
  var e = jt();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Qn = r, Qn;
}
var Yn, lc;
function zy() {
  if (lc) return Yn;
  lc = 1;
  var e = jt();
  function r(t) {
    return e(this, t).get(t);
  }
  return Yn = r, Yn;
}
var Jn, uc;
function By() {
  if (uc) return Jn;
  uc = 1;
  var e = jt();
  function r(t) {
    return e(this, t).has(t);
  }
  return Jn = r, Jn;
}
var Xn, cc;
function Gy() {
  if (cc) return Xn;
  cc = 1;
  var e = jt();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Xn = r, Xn;
}
var Zn, dc;
function Sl() {
  if (dc) return Zn;
  dc = 1;
  var e = Fy(), r = jy(), t = zy(), n = By(), a = Gy();
  function s(i) {
    var o = -1, l = i == null ? 0 : i.length;
    for (this.clear(); ++o < l; ) {
      var d = i[o];
      this.set(d[0], d[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Zn = s, Zn;
}
var ea, fc;
function Uy() {
  if (fc) return ea;
  fc = 1;
  var e = Ft(), r = Cl(), t = Sl(), n = 200;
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
  return ea = a, ea;
}
var ra, hc;
function zt() {
  if (hc) return ra;
  hc = 1;
  var e = Ft(), r = Iy(), t = Cy(), n = Sy(), a = qy(), s = Uy();
  function i(o) {
    var l = this.__data__ = new e(o);
    this.size = l.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, ra = i, ra;
}
var ta, pc;
function ql() {
  if (pc) return ta;
  pc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return ta = e, ta;
}
var na, gc;
function Xp() {
  if (gc) return na;
  gc = 1;
  var e = Br(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return na = r, na;
}
var aa, vc;
function Bt() {
  if (vc) return aa;
  vc = 1;
  var e = Xp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return aa = r, aa;
}
var ia, yc;
function Gt() {
  if (yc) return ia;
  yc = 1;
  var e = Bt(), r = Qr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var l = s[i];
    (!(n.call(s, i) && r(l, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ia = a, ia;
}
var sa, mc;
function vt() {
  if (mc) return sa;
  mc = 1;
  var e = Gt(), r = Bt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var l = -1, d = a.length; ++l < d; ) {
      var c = a[l], f = i ? i(s[c], n[c], c, s, n) : void 0;
      f === void 0 && (f = n[c]), o ? r(s, c, f) : e(s, c, f);
    }
    return s;
  }
  return sa = t, sa;
}
var oa, bc;
function Ky() {
  if (bc) return oa;
  bc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return oa = e, oa;
}
var la, wc;
function wr() {
  if (wc) return la;
  wc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return la = e, la;
}
var ua, _c;
function Vy() {
  if (_c) return ua;
  _c = 1;
  var e = zr(), r = wr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ua = n, ua;
}
var ca, Ic;
function yt() {
  if (Ic) return ca;
  Ic = 1;
  var e = Vy(), r = wr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return ca = s, ca;
}
var da, Cc;
function Ge() {
  if (Cc) return da;
  Cc = 1;
  var e = Array.isArray;
  return da = e, da;
}
var st = { exports: {} }, fa, Sc;
function Hy() {
  if (Sc) return fa;
  Sc = 1;
  function e() {
    return !1;
  }
  return fa = e, fa;
}
st.exports;
var qc;
function Jr() {
  return qc || (qc = 1, function(e, r) {
    var t = gr(), n = Hy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, l = o ? o.isBuffer : void 0, d = l || n;
    e.exports = d;
  }(st, st.exports)), st.exports;
}
var ha, Ec;
function Ut() {
  if (Ec) return ha;
  Ec = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ha = t, ha;
}
var pa, kc;
function El() {
  if (kc) return pa;
  kc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return pa = r, pa;
}
var ga, Tc;
function Wy() {
  if (Tc) return ga;
  Tc = 1;
  var e = zr(), r = El(), t = wr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", l = "[object Function]", d = "[object Map]", c = "[object Number]", f = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", x = "[object DataView]", E = "[object Float32Array]", $ = "[object Float64Array]", G = "[object Int8Array]", w = "[object Int16Array]", b = "[object Int32Array]", q = "[object Uint8Array]", O = "[object Uint8ClampedArray]", V = "[object Uint16Array]", K = "[object Uint32Array]", j = {};
  j[E] = j[$] = j[G] = j[w] = j[b] = j[q] = j[O] = j[V] = j[K] = !0, j[n] = j[a] = j[m] = j[s] = j[x] = j[i] = j[o] = j[l] = j[d] = j[c] = j[f] = j[p] = j[v] = j[y] = j[g] = !1;
  function te(ne) {
    return t(ne) && r(ne.length) && !!j[e(ne)];
  }
  return ga = te, ga;
}
var va, Rc;
function Kt() {
  if (Rc) return va;
  Rc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return va = e, va;
}
var ot = { exports: {} };
ot.exports;
var xc;
function kl() {
  return xc || (xc = 1, function(e, r) {
    var t = Yp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(ot, ot.exports)), ot.exports;
}
var ya, Pc;
function mt() {
  if (Pc) return ya;
  Pc = 1;
  var e = Wy(), r = Kt(), t = kl(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ya = a, ya;
}
var ma, Ac;
function Zp() {
  if (Ac) return ma;
  Ac = 1;
  var e = Ky(), r = yt(), t = Ge(), n = Jr(), a = Ut(), s = mt(), i = Object.prototype, o = i.hasOwnProperty;
  function l(d, c) {
    var f = t(d), p = !f && r(d), v = !f && !p && n(d), y = !f && !p && !v && s(d), g = f || p || v || y, m = g ? e(d.length, String) : [], x = m.length;
    for (var E in d)
      (c || o.call(d, E)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (E == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (E == "offset" || E == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (E == "buffer" || E == "byteLength" || E == "byteOffset") || // Skip index properties.
      a(E, x))) && m.push(E);
    return m;
  }
  return ma = l, ma;
}
var ba, Oc;
function Vt() {
  if (Oc) return ba;
  Oc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ba = r, ba;
}
var wa, Nc;
function eg() {
  if (Nc) return wa;
  Nc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return wa = e, wa;
}
var _a, Dc;
function Qy() {
  if (Dc) return _a;
  Dc = 1;
  var e = eg(), r = e(Object.keys, Object);
  return _a = r, _a;
}
var Ia, Mc;
function Tl() {
  if (Mc) return Ia;
  Mc = 1;
  var e = Vt(), r = Qy(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return Ia = a, Ia;
}
var Ca, $c;
function Tr() {
  if ($c) return Ca;
  $c = 1;
  var e = gt(), r = El();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return Ca = t, Ca;
}
var Sa, Fc;
function Mr() {
  if (Fc) return Sa;
  Fc = 1;
  var e = Zp(), r = Tl(), t = Tr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return Sa = n, Sa;
}
var qa, Lc;
function Yy() {
  if (Lc) return qa;
  Lc = 1;
  var e = vt(), r = Mr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return qa = t, qa;
}
var Ea, jc;
function Jy() {
  if (jc) return Ea;
  jc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Ea = e, Ea;
}
var ka, zc;
function Xy() {
  if (zc) return ka;
  zc = 1;
  var e = dr(), r = Vt(), t = Jy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), l = [];
    for (var d in i)
      d == "constructor" && (o || !a.call(i, d)) || l.push(d);
    return l;
  }
  return ka = s, ka;
}
var Ta, Bc;
function Gr() {
  if (Bc) return Ta;
  Bc = 1;
  var e = Zp(), r = Xy(), t = Tr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ta = n, Ta;
}
var Ra, Gc;
function Zy() {
  if (Gc) return Ra;
  Gc = 1;
  var e = vt(), r = Gr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ra = t, Ra;
}
var lt = { exports: {} };
lt.exports;
var Uc;
function rg() {
  return Uc || (Uc = 1, function(e, r) {
    var t = gr(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function l(d, c) {
      if (c)
        return d.slice();
      var f = d.length, p = o ? o(f) : new d.constructor(f);
      return d.copy(p), p;
    }
    e.exports = l;
  }(lt, lt.exports)), lt.exports;
}
var xa, Kc;
function tg() {
  if (Kc) return xa;
  Kc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return xa = e, xa;
}
var Pa, Vc;
function ng() {
  if (Vc) return Pa;
  Vc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Pa = e, Pa;
}
var Aa, Hc;
function ag() {
  if (Hc) return Aa;
  Hc = 1;
  function e() {
    return [];
  }
  return Aa = e, Aa;
}
var Oa, Wc;
function Rl() {
  if (Wc) return Oa;
  Wc = 1;
  var e = ng(), r = ag(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Oa = s, Oa;
}
var Na, Qc;
function em() {
  if (Qc) return Na;
  Qc = 1;
  var e = vt(), r = Rl();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Na = t, Na;
}
var Da, Yc;
function xl() {
  if (Yc) return Da;
  Yc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Da = e, Da;
}
var Ma, Jc;
function Ht() {
  if (Jc) return Ma;
  Jc = 1;
  var e = eg(), r = e(Object.getPrototypeOf, Object);
  return Ma = r, Ma;
}
var $a, Xc;
function ig() {
  if (Xc) return $a;
  Xc = 1;
  var e = xl(), r = Ht(), t = Rl(), n = ag(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return $a = s, $a;
}
var Fa, Zc;
function rm() {
  if (Zc) return Fa;
  Zc = 1;
  var e = vt(), r = ig();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Fa = t, Fa;
}
var La, ed;
function sg() {
  if (ed) return La;
  ed = 1;
  var e = xl(), r = Ge();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return La = t, La;
}
var ja, rd;
function og() {
  if (rd) return ja;
  rd = 1;
  var e = sg(), r = Rl(), t = Mr();
  function n(a) {
    return e(a, t, r);
  }
  return ja = n, ja;
}
var za, td;
function tm() {
  if (td) return za;
  td = 1;
  var e = sg(), r = ig(), t = Gr();
  function n(a) {
    return e(a, t, r);
  }
  return za = n, za;
}
var Ba, nd;
function nm() {
  if (nd) return Ba;
  nd = 1;
  var e = Br(), r = gr(), t = e(r, "DataView");
  return Ba = t, Ba;
}
var Ga, ad;
function am() {
  if (ad) return Ga;
  ad = 1;
  var e = Br(), r = gr(), t = e(r, "Promise");
  return Ga = t, Ga;
}
var Ua, id;
function lg() {
  if (id) return Ua;
  id = 1;
  var e = Br(), r = gr(), t = e(r, "Set");
  return Ua = t, Ua;
}
var Ka, sd;
function im() {
  if (sd) return Ka;
  sd = 1;
  var e = Br(), r = gr(), t = e(r, "WeakMap");
  return Ka = t, Ka;
}
var Va, od;
function Xr() {
  if (od) return Va;
  od = 1;
  var e = nm(), r = Cl(), t = am(), n = lg(), a = im(), s = zr(), i = Jp(), o = "[object Map]", l = "[object Object]", d = "[object Promise]", c = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), x = i(a), E = s;
  return (e && E(new e(new ArrayBuffer(1))) != p || r && E(new r()) != o || t && E(t.resolve()) != d || n && E(new n()) != c || a && E(new a()) != f) && (E = function($) {
    var G = s($), w = G == l ? $.constructor : void 0, b = w ? i(w) : "";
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
        case x:
          return f;
      }
    return G;
  }), Va = E, Va;
}
var Ha, ld;
function sm() {
  if (ld) return Ha;
  ld = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ha = t, Ha;
}
var Wa, ud;
function ug() {
  if (ud) return Wa;
  ud = 1;
  var e = gr(), r = e.Uint8Array;
  return Wa = r, Wa;
}
var Qa, cd;
function Pl() {
  if (cd) return Qa;
  cd = 1;
  var e = ug();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Qa = r, Qa;
}
var Ya, dd;
function om() {
  if (dd) return Ya;
  dd = 1;
  var e = Pl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ya = r, Ya;
}
var Ja, fd;
function lm() {
  if (fd) return Ja;
  fd = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ja = r, Ja;
}
var Xa, hd;
function um() {
  if (hd) return Xa;
  hd = 1;
  var e = Yr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Xa = n, Xa;
}
var Za, pd;
function cg() {
  if (pd) return Za;
  pd = 1;
  var e = Pl();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Za = r, Za;
}
var ei, gd;
function cm() {
  if (gd) return ei;
  gd = 1;
  var e = Pl(), r = om(), t = lm(), n = um(), a = cg(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", l = "[object Number]", d = "[object RegExp]", c = "[object Set]", f = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", x = "[object Int8Array]", E = "[object Int16Array]", $ = "[object Int32Array]", G = "[object Uint8Array]", w = "[object Uint8ClampedArray]", b = "[object Uint16Array]", q = "[object Uint32Array]";
  function O(V, K, j) {
    var te = V.constructor;
    switch (K) {
      case v:
        return e(V);
      case s:
      case i:
        return new te(+V);
      case y:
        return r(V, j);
      case g:
      case m:
      case x:
      case E:
      case $:
      case G:
      case w:
      case b:
      case q:
        return a(V, j);
      case o:
        return new te();
      case l:
      case f:
        return new te(V);
      case d:
        return t(V);
      case c:
        return new te();
      case p:
        return n(V);
    }
  }
  return ei = O, ei;
}
var ri, vd;
function dg() {
  if (vd) return ri;
  vd = 1;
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
  return ri = t, ri;
}
var ti, yd;
function fg() {
  if (yd) return ti;
  yd = 1;
  var e = dg(), r = Ht(), t = Vt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return ti = n, ti;
}
var ni, md;
function dm() {
  if (md) return ni;
  md = 1;
  var e = Xr(), r = wr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ni = n, ni;
}
var ai, bd;
function fm() {
  if (bd) return ai;
  bd = 1;
  var e = dm(), r = Kt(), t = kl(), n = t && t.isMap, a = n ? r(n) : e;
  return ai = a, ai;
}
var ii, wd;
function hm() {
  if (wd) return ii;
  wd = 1;
  var e = Xr(), r = wr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ii = n, ii;
}
var si, _d;
function pm() {
  if (_d) return si;
  _d = 1;
  var e = hm(), r = Kt(), t = kl(), n = t && t.isSet, a = n ? r(n) : e;
  return si = a, si;
}
var oi, Id;
function hg() {
  if (Id) return oi;
  Id = 1;
  var e = zt(), r = ql(), t = Gt(), n = Yy(), a = Zy(), s = rg(), i = tg(), o = em(), l = rm(), d = og(), c = tm(), f = Xr(), p = sm(), v = cm(), y = fg(), g = Ge(), m = Jr(), x = fm(), E = dr(), $ = pm(), G = Mr(), w = Gr(), b = 1, q = 2, O = 4, V = "[object Arguments]", K = "[object Array]", j = "[object Boolean]", te = "[object Date]", ne = "[object Error]", be = "[object Function]", N = "[object GeneratorFunction]", Y = "[object Map]", M = "[object Number]", ee = "[object Object]", de = "[object RegExp]", A = "[object Set]", k = "[object String]", W = "[object Symbol]", qe = "[object WeakMap]", re = "[object ArrayBuffer]", D = "[object DataView]", ve = "[object Float32Array]", fe = "[object Float64Array]", Fe = "[object Int8Array]", X = "[object Int16Array]", Ce = "[object Int32Array]", Le = "[object Uint8Array]", Qe = "[object Uint8ClampedArray]", ur = "[object Uint16Array]", je = "[object Uint32Array]", we = {};
  we[V] = we[K] = we[re] = we[D] = we[j] = we[te] = we[ve] = we[fe] = we[Fe] = we[X] = we[Ce] = we[Y] = we[M] = we[ee] = we[de] = we[A] = we[k] = we[W] = we[Le] = we[Qe] = we[ur] = we[je] = !0, we[ne] = we[be] = we[qe] = !1;
  function ar(ye, Ve, Ye, Pe, ir, he) {
    var Re, sr = Ve & b, hr = Ve & q, $r = Ve & O;
    if (Ye && (Re = ir ? Ye(ye, Pe, ir, he) : Ye(ye)), Re !== void 0)
      return Re;
    if (!E(ye))
      return ye;
    var Fr = g(ye);
    if (Fr) {
      if (Re = p(ye), !sr)
        return i(ye, Re);
    } else {
      var ae = f(ye), oe = ae == be || ae == N;
      if (m(ye))
        return s(ye, sr);
      if (ae == ee || ae == V || oe && !ir) {
        if (Re = hr || oe ? {} : y(ye), !sr)
          return hr ? l(ye, a(Re, ye)) : o(ye, n(Re, ye));
      } else {
        if (!we[ae])
          return ir ? ye : {};
        Re = v(ye, ae, sr);
      }
    }
    he || (he = new e());
    var He = he.get(ye);
    if (He)
      return He;
    he.set(ye, Re), $(ye) ? ye.forEach(function(Je) {
      Re.add(ar(Je, Ve, Ye, Je, ye, he));
    }) : x(ye) && ye.forEach(function(Je, Xe) {
      Re.set(Xe, ar(Je, Ve, Ye, Xe, ye, he));
    });
    var yr = $r ? hr ? c : d : hr ? w : G, _r = Fr ? void 0 : yr(ye);
    return r(_r || ye, function(Je, Xe) {
      _r && (Xe = Je, Je = ye[Xe]), t(Re, Xe, ar(Je, Ve, Ye, Xe, ye, he));
    }), Re;
  }
  return oi = ar, oi;
}
var li, Cd;
function gm() {
  if (Cd) return li;
  Cd = 1;
  var e = hg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return li = t, li;
}
var ui, Sd;
function Al() {
  if (Sd) return ui;
  Sd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ui = e, ui;
}
var ci, qd;
function vm() {
  if (qd) return ci;
  qd = 1;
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
  return ci = e, ci;
}
var di, Ed;
function Ol() {
  if (Ed) return di;
  Ed = 1;
  var e = vm(), r = e();
  return di = r, di;
}
var fi, kd;
function Nl() {
  if (kd) return fi;
  kd = 1;
  var e = Ol(), r = Mr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return fi = t, fi;
}
var hi, Td;
function ym() {
  if (Td) return hi;
  Td = 1;
  var e = Tr();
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
  return hi = r, hi;
}
var pi, Rd;
function Wt() {
  if (Rd) return pi;
  Rd = 1;
  var e = Nl(), r = ym(), t = r(e);
  return pi = t, pi;
}
var gi, xd;
function Ur() {
  if (xd) return gi;
  xd = 1;
  function e(r) {
    return r;
  }
  return gi = e, gi;
}
var vi, Pd;
function pg() {
  if (Pd) return vi;
  Pd = 1;
  var e = Ur();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return vi = r, vi;
}
var yi, Ad;
function gg() {
  if (Ad) return yi;
  Ad = 1;
  var e = ql(), r = Wt(), t = pg(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return yi = a, yi;
}
var mi, Od;
function vg() {
  return Od || (Od = 1, mi = gg()), mi;
}
var bi, Nd;
function mm() {
  if (Nd) return bi;
  Nd = 1;
  var e = Wt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return bi = r, bi;
}
var wi, Dd;
function bm() {
  if (Dd) return wi;
  Dd = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return wi = r, wi;
}
var _i, Md;
function wm() {
  if (Md) return _i;
  Md = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return _i = e, _i;
}
var Ii, $d;
function yg() {
  if ($d) return Ii;
  $d = 1;
  var e = Sl(), r = bm(), t = wm();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, Ii = n, Ii;
}
var Ci, Fd;
function _m() {
  if (Fd) return Ci;
  Fd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return Ci = e, Ci;
}
var Si, Ld;
function mg() {
  if (Ld) return Si;
  Ld = 1;
  function e(r, t) {
    return r.has(t);
  }
  return Si = e, Si;
}
var qi, jd;
function bg() {
  if (jd) return qi;
  jd = 1;
  var e = yg(), r = _m(), t = mg(), n = 1, a = 2;
  function s(i, o, l, d, c, f) {
    var p = l & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = f.get(i), m = f.get(o);
    if (g && m)
      return g == o && m == i;
    var x = -1, E = !0, $ = l & a ? new e() : void 0;
    for (f.set(i, o), f.set(o, i); ++x < v; ) {
      var G = i[x], w = o[x];
      if (d)
        var b = p ? d(w, G, x, o, i, f) : d(G, w, x, i, o, f);
      if (b !== void 0) {
        if (b)
          continue;
        E = !1;
        break;
      }
      if ($) {
        if (!r(o, function(q, O) {
          if (!t($, O) && (G === q || c(G, q, l, d, f)))
            return $.push(O);
        })) {
          E = !1;
          break;
        }
      } else if (!(G === w || c(G, w, l, d, f))) {
        E = !1;
        break;
      }
    }
    return f.delete(i), f.delete(o), E;
  }
  return qi = s, qi;
}
var Ei, zd;
function Im() {
  if (zd) return Ei;
  zd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ei = e, Ei;
}
var ki, Bd;
function Dl() {
  if (Bd) return ki;
  Bd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return ki = e, ki;
}
var Ti, Gd;
function Cm() {
  if (Gd) return Ti;
  Gd = 1;
  var e = Yr(), r = ug(), t = Qr(), n = bg(), a = Im(), s = Dl(), i = 1, o = 2, l = "[object Boolean]", d = "[object Date]", c = "[object Error]", f = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", x = "[object ArrayBuffer]", E = "[object DataView]", $ = e ? e.prototype : void 0, G = $ ? $.valueOf : void 0;
  function w(b, q, O, V, K, j, te) {
    switch (O) {
      case E:
        if (b.byteLength != q.byteLength || b.byteOffset != q.byteOffset)
          return !1;
        b = b.buffer, q = q.buffer;
      case x:
        return !(b.byteLength != q.byteLength || !j(new r(b), new r(q)));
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
        var ne = a;
      case y:
        var be = V & i;
        if (ne || (ne = s), b.size != q.size && !be)
          return !1;
        var N = te.get(b);
        if (N)
          return N == q;
        V |= o, te.set(b, q);
        var Y = n(ne(b), ne(q), V, K, j, te);
        return te.delete(b), Y;
      case m:
        if (G)
          return G.call(b) == G.call(q);
    }
    return !1;
  }
  return Ti = w, Ti;
}
var Ri, Ud;
function Sm() {
  if (Ud) return Ri;
  Ud = 1;
  var e = og(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, l, d, c) {
    var f = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !f)
      return !1;
    for (var m = v; m--; ) {
      var x = p[m];
      if (!(f ? x in i : n.call(i, x)))
        return !1;
    }
    var E = c.get(s), $ = c.get(i);
    if (E && $)
      return E == i && $ == s;
    var G = !0;
    c.set(s, i), c.set(i, s);
    for (var w = f; ++m < v; ) {
      x = p[m];
      var b = s[x], q = i[x];
      if (l)
        var O = f ? l(q, b, x, i, s, c) : l(b, q, x, s, i, c);
      if (!(O === void 0 ? b === q || d(b, q, o, l, c) : O)) {
        G = !1;
        break;
      }
      w || (w = x == "constructor");
    }
    if (G && !w) {
      var V = s.constructor, K = i.constructor;
      V != K && "constructor" in s && "constructor" in i && !(typeof V == "function" && V instanceof V && typeof K == "function" && K instanceof K) && (G = !1);
    }
    return c.delete(s), c.delete(i), G;
  }
  return Ri = a, Ri;
}
var xi, Kd;
function qm() {
  if (Kd) return xi;
  Kd = 1;
  var e = zt(), r = bg(), t = Cm(), n = Sm(), a = Xr(), s = Ge(), i = Jr(), o = mt(), l = 1, d = "[object Arguments]", c = "[object Array]", f = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, x, E, $, G) {
    var w = s(g), b = s(m), q = w ? c : a(g), O = b ? c : a(m);
    q = q == d ? f : q, O = O == d ? f : O;
    var V = q == f, K = O == f, j = q == O;
    if (j && i(g)) {
      if (!i(m))
        return !1;
      w = !0, V = !1;
    }
    if (j && !V)
      return G || (G = new e()), w || o(g) ? r(g, m, x, E, $, G) : t(g, m, q, x, E, $, G);
    if (!(x & l)) {
      var te = V && v.call(g, "__wrapped__"), ne = K && v.call(m, "__wrapped__");
      if (te || ne) {
        var be = te ? g.value() : g, N = ne ? m.value() : m;
        return G || (G = new e()), $(be, N, x, E, G);
      }
    }
    return j ? (G || (G = new e()), n(g, m, x, E, $, G)) : !1;
  }
  return xi = y, xi;
}
var Pi, Vd;
function wg() {
  if (Vd) return Pi;
  Vd = 1;
  var e = qm(), r = wr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Pi = t, Pi;
}
var Ai, Hd;
function Em() {
  if (Hd) return Ai;
  Hd = 1;
  var e = zt(), r = wg(), t = 1, n = 2;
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
          var x = l(y, g, v, s, i, m);
        if (!(x === void 0 ? r(g, y, t | n, l, m) : x))
          return !1;
      }
    }
    return !0;
  }
  return Ai = a, Ai;
}
var Oi, Wd;
function _g() {
  if (Wd) return Oi;
  Wd = 1;
  var e = dr();
  function r(t) {
    return t === t && !e(t);
  }
  return Oi = r, Oi;
}
var Ni, Qd;
function km() {
  if (Qd) return Ni;
  Qd = 1;
  var e = _g(), r = Mr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Ni = t, Ni;
}
var Di, Yd;
function Ig() {
  if (Yd) return Di;
  Yd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Di = e, Di;
}
var Mi, Jd;
function Tm() {
  if (Jd) return Mi;
  Jd = 1;
  var e = Em(), r = km(), t = Ig();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Mi = n, Mi;
}
var $i, Xd;
function Zr() {
  if (Xd) return $i;
  Xd = 1;
  var e = zr(), r = wr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return $i = n, $i;
}
var Fi, Zd;
function Ml() {
  if (Zd) return Fi;
  Zd = 1;
  var e = Ge(), r = Zr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Fi = a, Fi;
}
var Li, ef;
function Rm() {
  if (ef) return Li;
  ef = 1;
  var e = Sl(), r = "Expected a function";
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
  return t.Cache = e, Li = t, Li;
}
var ji, rf;
function xm() {
  if (rf) return ji;
  rf = 1;
  var e = Rm(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return ji = t, ji;
}
var zi, tf;
function Pm() {
  if (tf) return zi;
  tf = 1;
  var e = xm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, l, d) {
      s.push(l ? d.replace(t, "$1") : o || i);
    }), s;
  });
  return zi = n, zi;
}
var Bi, nf;
function Qt() {
  if (nf) return Bi;
  nf = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Bi = e, Bi;
}
var Gi, af;
function Am() {
  if (af) return Gi;
  af = 1;
  var e = Yr(), r = Qt(), t = Ge(), n = Zr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Gi = i, Gi;
}
var Ui, sf;
function Cg() {
  if (sf) return Ui;
  sf = 1;
  var e = Am();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Ui = r, Ui;
}
var Ki, of;
function Yt() {
  if (of) return Ki;
  of = 1;
  var e = Ge(), r = Ml(), t = Pm(), n = Cg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Ki = a, Ki;
}
var Vi, lf;
function bt() {
  if (lf) return Vi;
  lf = 1;
  var e = Zr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Vi = r, Vi;
}
var Hi, uf;
function Jt() {
  if (uf) return Hi;
  uf = 1;
  var e = Yt(), r = bt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Hi = t, Hi;
}
var Wi, cf;
function Om() {
  if (cf) return Wi;
  cf = 1;
  var e = Jt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Wi = r, Wi;
}
var Qi, df;
function Nm() {
  if (df) return Qi;
  df = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Qi = e, Qi;
}
var Yi, ff;
function Sg() {
  if (ff) return Yi;
  ff = 1;
  var e = Yt(), r = yt(), t = Ge(), n = Ut(), a = El(), s = bt();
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
  return Yi = i, Yi;
}
var Ji, hf;
function qg() {
  if (hf) return Ji;
  hf = 1;
  var e = Nm(), r = Sg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Ji = t, Ji;
}
var Xi, pf;
function Dm() {
  if (pf) return Xi;
  pf = 1;
  var e = wg(), r = Om(), t = qg(), n = Ml(), a = _g(), s = Ig(), i = bt(), o = 1, l = 2;
  function d(c, f) {
    return n(c) && a(f) ? s(i(c), f) : function(p) {
      var v = r(p, c);
      return v === void 0 && v === f ? t(p, c) : e(f, v, o | l);
    };
  }
  return Xi = d, Xi;
}
var Zi, gf;
function Eg() {
  if (gf) return Zi;
  gf = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Zi = e, Zi;
}
var es, vf;
function Mm() {
  if (vf) return es;
  vf = 1;
  var e = Jt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return es = r, es;
}
var rs, yf;
function $m() {
  if (yf) return rs;
  yf = 1;
  var e = Eg(), r = Mm(), t = Ml(), n = bt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return rs = a, rs;
}
var ts, mf;
function Rr() {
  if (mf) return ts;
  mf = 1;
  var e = Tm(), r = Dm(), t = Ur(), n = Ge(), a = $m();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return ts = s, ts;
}
var ns, bf;
function kg() {
  if (bf) return ns;
  bf = 1;
  var e = ng(), r = mm(), t = Rr(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return ns = a, ns;
}
var as, wf;
function Fm() {
  if (wf) return as;
  wf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return as = t, as;
}
var is, _f;
function Tg() {
  if (_f) return is;
  _f = 1;
  var e = Fm(), r = Sg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return is = t, is;
}
var ss, If;
function Lm() {
  if (If) return ss;
  If = 1;
  var e = Tl(), r = Xr(), t = yt(), n = Ge(), a = Tr(), s = Jr(), i = Vt(), o = mt(), l = "[object Map]", d = "[object Set]", c = Object.prototype, f = c.hasOwnProperty;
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
  return ss = p, ss;
}
var os, Cf;
function Rg() {
  if (Cf) return os;
  Cf = 1;
  function e(r) {
    return r === void 0;
  }
  return os = e, os;
}
var ls, Sf;
function xg() {
  if (Sf) return ls;
  Sf = 1;
  var e = Wt(), r = Tr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, l, d) {
      i[++s] = a(o, l, d);
    }), i;
  }
  return ls = t, ls;
}
var us, qf;
function Pg() {
  if (qf) return us;
  qf = 1;
  var e = Qt(), r = Rr(), t = xg(), n = Ge();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return us = a, us;
}
var cs, Ef;
function jm() {
  if (Ef) return cs;
  Ef = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return cs = e, cs;
}
var ds, kf;
function zm() {
  if (kf) return ds;
  kf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, l) {
      n = a ? (a = !1, i) : t(n, i, o, l);
    }), n;
  }
  return ds = e, ds;
}
var fs, Tf;
function Ag() {
  if (Tf) return fs;
  Tf = 1;
  var e = jm(), r = Wt(), t = Rr(), n = zm(), a = Ge();
  function s(i, o, l) {
    var d = a(i) ? e : n, c = arguments.length < 3;
    return d(i, t(o, 4), l, c, r);
  }
  return fs = s, fs;
}
var hs, Rf;
function Bm() {
  if (Rf) return hs;
  Rf = 1;
  var e = zr(), r = Ge(), t = wr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return hs = a, hs;
}
var ps, xf;
function Gm() {
  if (xf) return ps;
  xf = 1;
  var e = Eg(), r = e("length");
  return ps = r, ps;
}
var gs, Pf;
function Um() {
  if (Pf) return gs;
  Pf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function l(d) {
    return o.test(d);
  }
  return gs = l, gs;
}
var vs, Af;
function Km() {
  if (Af) return vs;
  Af = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", d = "(?:" + o + "|" + l + ")", c = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = d + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [c, f, p].join("|") + ")" + g + y + ")*", x = g + y + m, E = "(?:" + [c + o + "?", o, f, p, i].join("|") + ")", $ = RegExp(l + "(?=" + l + ")|" + E + x, "g");
  function G(w) {
    for (var b = $.lastIndex = 0; $.test(w); )
      ++b;
    return b;
  }
  return vs = G, vs;
}
var ys, Of;
function Vm() {
  if (Of) return ys;
  Of = 1;
  var e = Gm(), r = Um(), t = Km();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return ys = n, ys;
}
var ms, Nf;
function Hm() {
  if (Nf) return ms;
  Nf = 1;
  var e = Tl(), r = Xr(), t = Tr(), n = Bm(), a = Vm(), s = "[object Map]", i = "[object Set]";
  function o(l) {
    if (l == null)
      return 0;
    if (t(l))
      return n(l) ? a(l) : l.length;
    var d = r(l);
    return d == s || d == i ? l.size : e(l).length;
  }
  return ms = o, ms;
}
var bs, Df;
function Wm() {
  if (Df) return bs;
  Df = 1;
  var e = ql(), r = dg(), t = Nl(), n = Rr(), a = Ht(), s = Ge(), i = Jr(), o = gt(), l = dr(), d = mt();
  function c(f, p, v) {
    var y = s(f), g = y || i(f) || d(f);
    if (p = n(p, 4), v == null) {
      var m = f && f.constructor;
      g ? v = y ? new m() : [] : l(f) ? v = o(m) ? r(a(f)) : {} : v = {};
    }
    return (g ? e : t)(f, function(x, E, $) {
      return p(v, x, E, $);
    }), v;
  }
  return bs = c, bs;
}
var ws, Mf;
function Qm() {
  if (Mf) return ws;
  Mf = 1;
  var e = Yr(), r = yt(), t = Ge(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return ws = a, ws;
}
var _s, $f;
function $l() {
  if ($f) return _s;
  $f = 1;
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
var Is, Ff;
function Ym() {
  if (Ff) return Is;
  Ff = 1;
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
  return Is = e, Is;
}
var Cs, Lf;
function Og() {
  if (Lf) return Cs;
  Lf = 1;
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
  return Cs = t, Cs;
}
var Ss, jf;
function Jm() {
  if (jf) return Ss;
  jf = 1;
  var e = Al(), r = Xp(), t = Ur(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return Ss = n, Ss;
}
var qs, zf;
function Xm() {
  if (zf) return qs;
  zf = 1;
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
var Es, Bf;
function Ng() {
  if (Bf) return Es;
  Bf = 1;
  var e = Jm(), r = Xm(), t = r(e);
  return Es = t, Es;
}
var ks, Gf;
function Xt() {
  if (Gf) return ks;
  Gf = 1;
  var e = Ur(), r = Og(), t = Ng();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return ks = n, ks;
}
var Ts, Uf;
function Dg() {
  if (Uf) return Ts;
  Uf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Ts = e, Ts;
}
var Rs, Kf;
function Zm() {
  if (Kf) return Rs;
  Kf = 1;
  function e(r) {
    return r !== r;
  }
  return Rs = e, Rs;
}
var xs, Vf;
function eb() {
  if (Vf) return xs;
  Vf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return xs = e, xs;
}
var Ps, Hf;
function rb() {
  if (Hf) return Ps;
  Hf = 1;
  var e = Dg(), r = Zm(), t = eb();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Ps = n, Ps;
}
var As, Wf;
function tb() {
  if (Wf) return As;
  Wf = 1;
  var e = rb();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return As = r, As;
}
var Os, Qf;
function nb() {
  if (Qf) return Os;
  Qf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Os = e, Os;
}
var Ns, Yf;
function ab() {
  if (Yf) return Ns;
  Yf = 1;
  function e() {
  }
  return Ns = e, Ns;
}
var Ds, Jf;
function ib() {
  if (Jf) return Ds;
  Jf = 1;
  var e = lg(), r = ab(), t = Dl(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ds = a, Ds;
}
var Ms, Xf;
function sb() {
  if (Xf) return Ms;
  Xf = 1;
  var e = yg(), r = tb(), t = nb(), n = mg(), a = ib(), s = Dl(), i = 200;
  function o(l, d, c) {
    var f = -1, p = r, v = l.length, y = !0, g = [], m = g;
    if (c)
      y = !1, p = t;
    else if (v >= i) {
      var x = d ? null : a(l);
      if (x)
        return s(x);
      y = !1, p = n, m = new e();
    } else
      m = d ? [] : g;
    e:
      for (; ++f < v; ) {
        var E = l[f], $ = d ? d(E) : E;
        if (E = c || E !== 0 ? E : 0, y && $ === $) {
          for (var G = m.length; G--; )
            if (m[G] === $)
              continue e;
          d && m.push($), g.push(E);
        } else p(m, $, c) || (m !== g && m.push($), g.push(E));
      }
    return g;
  }
  return Ms = o, Ms;
}
var $s, Zf;
function Mg() {
  if (Zf) return $s;
  Zf = 1;
  var e = Tr(), r = wr();
  function t(n) {
    return r(n) && e(n);
  }
  return $s = t, $s;
}
var Fs, eh;
function ob() {
  if (eh) return Fs;
  eh = 1;
  var e = $l(), r = Xt(), t = sb(), n = Mg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Fs = a, Fs;
}
var Ls, rh;
function lb() {
  if (rh) return Ls;
  rh = 1;
  var e = Qt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ls = r, Ls;
}
var js, th;
function $g() {
  if (th) return js;
  th = 1;
  var e = lb(), r = Mr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return js = t, js;
}
var zs, nh;
function fr() {
  if (nh) return zs;
  nh = 1;
  var e;
  if (typeof Il == "function")
    try {
      e = {
        clone: gm(),
        constant: Al(),
        each: vg(),
        filter: kg(),
        has: Tg(),
        isArray: Ge(),
        isEmpty: Lm(),
        isFunction: gt(),
        isUndefined: Rg(),
        keys: Mr(),
        map: Pg(),
        reduce: Ag(),
        size: Hm(),
        transform: Wm(),
        union: ob(),
        values: $g()
      };
    } catch {
    }
  return e || (e = window._), zs = e, zs;
}
var Bs, ah;
function Fl() {
  if (ah) return Bs;
  ah = 1;
  var e = fr();
  Bs = a;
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
    var x = l(this._isDirected, c, f, p);
    return c = x.v, f = x.w, Object.freeze(x), this._edgeObjs[m] = x, s(this._preds[f], c), s(this._sucs[c], f), this._in[f][m] = x, this._out[c][m] = x, this._edgeCount++, this;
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
    var x = { v: y, w: g };
    return v && (x.name = v), x;
  }
  function d(c, f) {
    return o(c, f.v, f.w, f.name);
  }
  return Bs;
}
var Gs, ih;
function ub() {
  return ih || (ih = 1, Gs = "2.1.8"), Gs;
}
var Us, sh;
function cb() {
  return sh || (sh = 1, Us = {
    Graph: Fl(),
    version: ub()
  }), Us;
}
var Ks, oh;
function db() {
  if (oh) return Ks;
  oh = 1;
  var e = fr(), r = Fl();
  Ks = {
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
  return Ks;
}
var Vs, lh;
function fb() {
  if (lh) return Vs;
  lh = 1;
  var e = fr();
  Vs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Vs;
}
var Hs, uh;
function Fg() {
  if (uh) return Hs;
  uh = 1;
  var e = fr();
  Hs = r;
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
  }, Hs;
}
var Ws, ch;
function Lg() {
  if (ch) return Ws;
  ch = 1;
  var e = fr(), r = Fg();
  Ws = n;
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
      var g = y.v !== f ? y.v : y.w, m = d[g], x = o(y), E = p.distance + x;
      if (x < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + x);
      E < m.distance && (m.distance = E, m.predecessor = f, c.decrease(g, E));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      d[y] = { distance: g }, c.add(y, g);
    }); c.size() > 0 && (f = c.removeMin(), p = d[f], p.distance !== Number.POSITIVE_INFINITY); )
      l(f).forEach(v);
    return d;
  }
  return Ws;
}
var Qs, dh;
function hb() {
  if (dh) return Qs;
  dh = 1;
  var e = Lg(), r = fr();
  Qs = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Qs;
}
var Ys, fh;
function jg() {
  if (fh) return Ys;
  fh = 1;
  var e = fr();
  Ys = r;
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
  return Ys;
}
var Js, hh;
function pb() {
  if (hh) return Js;
  hh = 1;
  var e = fr(), r = jg();
  Js = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Js;
}
var Xs, ph;
function gb() {
  if (ph) return Xs;
  ph = 1;
  var e = fr();
  Xs = t;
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
          var y = p[d], g = c[v], m = p[v], x = y.distance + g.distance;
          x < m.distance && (m.distance = x, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Xs;
}
var Zs, gh;
function zg() {
  if (gh) return Zs;
  gh = 1;
  var e = fr();
  Zs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Zs;
}
var eo, vh;
function vb() {
  if (vh) return eo;
  vh = 1;
  var e = zg();
  eo = r;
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
  return eo;
}
var ro, yh;
function Bg() {
  if (yh) return ro;
  yh = 1;
  var e = fr();
  ro = r;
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
  return ro;
}
var to, mh;
function yb() {
  if (mh) return to;
  mh = 1;
  var e = Bg();
  to = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return to;
}
var no, bh;
function mb() {
  if (bh) return no;
  bh = 1;
  var e = Bg();
  no = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return no;
}
var ao, wh;
function bb() {
  if (wh) return ao;
  wh = 1;
  var e = fr(), r = Fl(), t = Fg();
  ao = n;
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
  return ao;
}
var io, _h;
function wb() {
  return _h || (_h = 1, io = {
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
  }), io;
}
var so, Ih;
function _b() {
  if (Ih) return so;
  Ih = 1;
  var e = cb();
  return so = {
    Graph: e.Graph,
    json: db(),
    alg: wb(),
    version: e.version
  }, so;
}
var Ot;
if (typeof Il == "function")
  try {
    Ot = _b();
  } catch {
  }
Ot || (Ot = window.graphlib);
var vr = Ot, oo, Ch;
function Ib() {
  if (Ch) return oo;
  Ch = 1;
  var e = hg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return oo = n, oo;
}
var lo, Sh;
function Zt() {
  if (Sh) return lo;
  Sh = 1;
  var e = Qr(), r = Tr(), t = Ut(), n = dr();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var l = typeof i;
    return (l == "number" ? r(o) && t(i, o.length) : l == "string" && i in o) ? e(o[i], s) : !1;
  }
  return lo = a, lo;
}
var uo, qh;
function Cb() {
  if (qh) return uo;
  qh = 1;
  var e = Xt(), r = Qr(), t = Zt(), n = Gr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, l) {
    o = Object(o);
    var d = -1, c = l.length, f = c > 2 ? l[2] : void 0;
    for (f && t(l[0], l[1], f) && (c = 1); ++d < c; )
      for (var p = l[d], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], x = o[m];
        (x === void 0 || r(x, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return uo = i, uo;
}
var co, Eh;
function Sb() {
  if (Eh) return co;
  Eh = 1;
  var e = Rr(), r = Tr(), t = Mr();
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
  return co = n, co;
}
var fo, kh;
function qb() {
  if (kh) return fo;
  kh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return fo = r, fo;
}
var ho, Th;
function Eb() {
  if (Th) return ho;
  Th = 1;
  var e = qb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return ho = t, ho;
}
var po, Rh;
function kb() {
  if (Rh) return po;
  Rh = 1;
  var e = Eb(), r = dr(), t = Zr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return po = l, po;
}
var go, xh;
function Gg() {
  if (xh) return go;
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
  return go = n, go;
}
var vo, Ph;
function Tb() {
  if (Ph) return vo;
  Ph = 1;
  var e = Gg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return vo = r, vo;
}
var yo, Ah;
function Rb() {
  if (Ah) return yo;
  Ah = 1;
  var e = Dg(), r = Rr(), t = Tb(), n = Math.max;
  function a(s, i, o) {
    var l = s == null ? 0 : s.length;
    if (!l)
      return -1;
    var d = o == null ? 0 : t(o);
    return d < 0 && (d = n(l + d, 0)), e(s, r(i, 3), d);
  }
  return yo = a, yo;
}
var mo, Oh;
function xb() {
  if (Oh) return mo;
  Oh = 1;
  var e = Sb(), r = Rb(), t = e(r);
  return mo = t, mo;
}
var bo, Nh;
function Ug() {
  if (Nh) return bo;
  Nh = 1;
  var e = $l();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return bo = r, bo;
}
var wo, Dh;
function Pb() {
  if (Dh) return wo;
  Dh = 1;
  var e = Ol(), r = pg(), t = Gr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return wo = n, wo;
}
var _o, Mh;
function Ab() {
  if (Mh) return _o;
  Mh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return _o = e, _o;
}
var Io, $h;
function Ob() {
  if ($h) return Io;
  $h = 1;
  var e = Bt(), r = Nl(), t = Rr();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, l, d) {
      e(i, l, s(o, l, d));
    }), i;
  }
  return Io = n, Io;
}
var Co, Fh;
function Ll() {
  if (Fh) return Co;
  Fh = 1;
  var e = Zr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], l = n(o);
      if (l != null && (d === void 0 ? l === l && !e(l) : a(l, d)))
        var d = l, c = o;
    }
    return c;
  }
  return Co = r, Co;
}
var So, Lh;
function Nb() {
  if (Lh) return So;
  Lh = 1;
  function e(r, t) {
    return r > t;
  }
  return So = e, So;
}
var qo, jh;
function Db() {
  if (jh) return qo;
  jh = 1;
  var e = Ll(), r = Nb(), t = Ur();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return qo = n, qo;
}
var Eo, zh;
function Kg() {
  if (zh) return Eo;
  zh = 1;
  var e = Bt(), r = Qr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Eo = t, Eo;
}
var ko, Bh;
function Mb() {
  if (Bh) return ko;
  Bh = 1;
  var e = zr(), r = Ht(), t = wr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, l = i.call(Object);
  function d(c) {
    if (!t(c) || e(c) != n)
      return !1;
    var f = r(c);
    if (f === null)
      return !0;
    var p = o.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == l;
  }
  return ko = d, ko;
}
var To, Gh;
function Vg() {
  if (Gh) return To;
  Gh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return To = e, To;
}
var Ro, Uh;
function $b() {
  if (Uh) return Ro;
  Uh = 1;
  var e = vt(), r = Gr();
  function t(n) {
    return e(n, r(n));
  }
  return Ro = t, Ro;
}
var xo, Kh;
function Fb() {
  if (Kh) return xo;
  Kh = 1;
  var e = Kg(), r = rg(), t = cg(), n = tg(), a = fg(), s = yt(), i = Ge(), o = Mg(), l = Jr(), d = gt(), c = dr(), f = Mb(), p = mt(), v = Vg(), y = $b();
  function g(m, x, E, $, G, w, b) {
    var q = v(m, E), O = v(x, E), V = b.get(O);
    if (V) {
      e(m, E, V);
      return;
    }
    var K = w ? w(q, O, E + "", m, x, b) : void 0, j = K === void 0;
    if (j) {
      var te = i(O), ne = !te && l(O), be = !te && !ne && p(O);
      K = O, te || ne || be ? i(q) ? K = q : o(q) ? K = n(q) : ne ? (j = !1, K = r(O, !0)) : be ? (j = !1, K = t(O, !0)) : K = [] : f(O) || s(O) ? (K = q, s(q) ? K = y(q) : (!c(q) || d(q)) && (K = a(O))) : j = !1;
    }
    j && (b.set(O, K), G(K, O, $, w, b), b.delete(O)), e(m, E, K);
  }
  return xo = g, xo;
}
var Po, Vh;
function Lb() {
  if (Vh) return Po;
  Vh = 1;
  var e = zt(), r = Kg(), t = Ol(), n = Fb(), a = dr(), s = Gr(), i = Vg();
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
  return Po = o, Po;
}
var Ao, Hh;
function jb() {
  if (Hh) return Ao;
  Hh = 1;
  var e = Xt(), r = Zt();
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
  return Ao = t, Ao;
}
var Oo, Wh;
function zb() {
  if (Wh) return Oo;
  Wh = 1;
  var e = Lb(), r = jb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return Oo = t, Oo;
}
var No, Qh;
function Hg() {
  if (Qh) return No;
  Qh = 1;
  function e(r, t) {
    return r < t;
  }
  return No = e, No;
}
var Do, Yh;
function Bb() {
  if (Yh) return Do;
  Yh = 1;
  var e = Ll(), r = Hg(), t = Ur();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Do = n, Do;
}
var Mo, Jh;
function Gb() {
  if (Jh) return Mo;
  Jh = 1;
  var e = Ll(), r = Rr(), t = Hg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Mo = n, Mo;
}
var $o, Xh;
function Ub() {
  if (Xh) return $o;
  Xh = 1;
  var e = gr(), r = function() {
    return e.Date.now();
  };
  return $o = r, $o;
}
var Fo, Zh;
function Kb() {
  if (Zh) return Fo;
  Zh = 1;
  var e = Gt(), r = Yt(), t = Ut(), n = dr(), a = bt();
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
var Lo, ep;
function Vb() {
  if (ep) return Lo;
  ep = 1;
  var e = Jt(), r = Kb(), t = Yt();
  function n(a, s, i) {
    for (var o = -1, l = s.length, d = {}; ++o < l; ) {
      var c = s[o], f = e(a, c);
      i(f, c) && r(d, t(c, a), f);
    }
    return d;
  }
  return Lo = n, Lo;
}
var jo, rp;
function Hb() {
  if (rp) return jo;
  rp = 1;
  var e = Vb(), r = qg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return jo = t, jo;
}
var zo, tp;
function Wb() {
  if (tp) return zo;
  tp = 1;
  var e = Ug(), r = Og(), t = Ng();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return zo = n, zo;
}
var Bo, np;
function Qb() {
  if (np) return Bo;
  np = 1;
  var e = Hb(), r = Wb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Bo = t, Bo;
}
var Go, ap;
function Yb() {
  if (ap) return Go;
  ap = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, l = r(e((a - n) / (s || 1)), 0), d = Array(l); l--; )
      d[i ? l : ++o] = n, n += s;
    return d;
  }
  return Go = t, Go;
}
var Uo, ip;
function Jb() {
  if (ip) return Uo;
  ip = 1;
  var e = Yb(), r = Zt(), t = Gg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Uo = n, Uo;
}
var Ko, sp;
function Xb() {
  if (sp) return Ko;
  sp = 1;
  var e = Jb(), r = e();
  return Ko = r, Ko;
}
var Vo, op;
function Zb() {
  if (op) return Vo;
  op = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Vo = e, Vo;
}
var Ho, lp;
function ew() {
  if (lp) return Ho;
  lp = 1;
  var e = Zr();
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
  return Ho = r, Ho;
}
var Wo, up;
function rw() {
  if (up) return Wo;
  up = 1;
  var e = ew();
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
  return Wo = r, Wo;
}
var Qo, cp;
function tw() {
  if (cp) return Qo;
  cp = 1;
  var e = Qt(), r = Jt(), t = Rr(), n = xg(), a = Zb(), s = Kt(), i = rw(), o = Ur(), l = Ge();
  function d(c, f, p) {
    f.length ? f = e(f, function(g) {
      return l(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : f = [o];
    var v = -1;
    f = e(f, s(t));
    var y = n(c, function(g, m, x) {
      var E = e(f, function($) {
        return $(g);
      });
      return { criteria: E, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return Qo = d, Qo;
}
var Yo, dp;
function nw() {
  if (dp) return Yo;
  dp = 1;
  var e = $l(), r = tw(), t = Xt(), n = Zt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Yo = a, Yo;
}
var Jo, fp;
function aw() {
  if (fp) return Jo;
  fp = 1;
  var e = Cg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Jo = t, Jo;
}
var Xo, hp;
function iw() {
  if (hp) return Xo;
  hp = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var l = a < i ? t[a] : void 0;
      n(o, r[a], l);
    }
    return o;
  }
  return Xo = e, Xo;
}
var Zo, pp;
function sw() {
  if (pp) return Zo;
  pp = 1;
  var e = Gt(), r = iw();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Zo = t, Zo;
}
var Nt;
if (typeof Il == "function")
  try {
    Nt = {
      cloneDeep: Ib(),
      constant: Al(),
      defaults: Cb(),
      each: vg(),
      filter: kg(),
      find: xb(),
      flatten: Ug(),
      forEach: gg(),
      forIn: Pb(),
      has: Tg(),
      isUndefined: Rg(),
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
      sortBy: nw(),
      uniqueId: aw(),
      values: $g(),
      zipObject: sw()
    };
  } catch {
  }
Nt || (Nt = window._);
var $e = Nt, ow = en;
function en() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
en.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Wg(r), r;
};
en.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Wg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
en.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, lw)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Wg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function lw(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var Sr = $e, uw = vr.Graph, cw = ow, dw = hw, fw = Sr.constant(1);
function hw(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = gw(e, r || fw), n = pw(t.graph, t.buckets, t.zeroIdx);
  return Sr.flatten(Sr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function pw(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      el(e, r, t, i);
    for (; i = a.dequeue(); )
      el(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(el(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function el(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return Sr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), l = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), l.out -= o, vl(r, t, l);
  }), Sr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), l = i.w, d = e.node(l);
    d.in -= o, vl(r, t, d);
  }), e.removeNode(n.v), s;
}
function gw(e, r) {
  var t = new uw(), n = 0, a = 0;
  Sr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), Sr.forEach(e.edges(), function(o) {
    var l = t.edge(o.v, o.w) || 0, d = r(o), c = l + d;
    t.setEdge(o.v, o.w, c), a = Math.max(a, t.node(o.v).out += d), n = Math.max(n, t.node(o.w).in += d);
  });
  var s = Sr.range(a + n + 3).map(function() {
    return new cw();
  }), i = n + 1;
  return Sr.forEach(t.nodes(), function(o) {
    vl(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function vl(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var jr = $e, vw = dw, yw = {
  run: mw,
  undo: ww
};
function mw(e) {
  var r = e.graph().acyclicer === "greedy" ? vw(e, t(e)) : bw(e);
  jr.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, jr.uniqueId("rev"));
  });
  function t(n) {
    return function(a) {
      return n.edge(a).weight;
    };
  }
}
function bw(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    jr.has(n, s) || (n[s] = !0, t[s] = !0, jr.forEach(e.outEdges(s), function(i) {
      jr.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return jr.forEach(e.nodes(), a), r;
}
function ww(e) {
  jr.forEach(e.edges(), function(r) {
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
  simplify: _w,
  asNonCompoundGraph: Iw,
  successorWeights: Cw,
  predecessorWeights: Sw,
  intersectRect: qw,
  buildLayerMatrix: Ew,
  normalizeRanks: kw,
  removeEmptyRanks: Tw,
  addBorderNode: Rw,
  maxRank: Jg,
  partition: xw,
  time: Pw,
  notime: Aw
};
function Yg(e, r, t, n) {
  var a;
  do
    a = Ee.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function _w(e) {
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
function Iw(e) {
  var r = new Qg({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return Ee.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), Ee.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function Cw(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function Sw(e) {
  var r = Ee.map(e.nodes(), function(t) {
    var n = {};
    return Ee.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return Ee.zipObject(e.nodes(), r);
}
function qw(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var l, d;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), l = o * a / s, d = o) : (a < 0 && (i = -i), l = i, d = i * s / a), { x: t + l, y: n + d };
}
function Ew(e) {
  var r = Ee.map(Ee.range(Jg(e) + 1), function() {
    return [];
  });
  return Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    Ee.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function kw(e) {
  var r = Ee.min(Ee.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  Ee.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    Ee.has(n, "rank") && (n.rank -= r);
  });
}
function Tw(e) {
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
function Rw(e, r, t, n) {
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
function xw(e, r) {
  var t = { lhs: [], rhs: [] };
  return Ee.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function Pw(e, r) {
  var t = Ee.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (Ee.now() - t) + "ms");
  }
}
function Aw(e, r) {
  return r();
}
var Xg = $e, Ow = nr, Nw = {
  run: Dw,
  undo: $w
};
function Dw(e) {
  e.graph().dummyChains = [], Xg.forEach(e.edges(), function(r) {
    Mw(e, r);
  });
}
function Mw(e, r) {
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
      }, d = Ow.addDummyNode(e, "edge", c, "_d"), n === l && (c.width = o.width, c.height = o.height, c.dummy = "edge-label", c.labelpos = o.labelpos), e.setEdge(t, d, { weight: o.weight }, i), f === 0 && e.graph().dummyChains.push(d), t = d;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function $w(e) {
  Xg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var kt = $e, rn = {
  longestPath: Fw,
  slack: Lw
};
function Fw(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (kt.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = kt.min(kt.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  kt.forEach(e.sources(), t);
}
function Lw(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Dt = $e, jw = vr.Graph, Mt = rn.slack, Zg = zw;
function zw(e) {
  var r = new jw({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; Bw(r, e) < n; )
    a = Gw(r, e), s = r.hasNode(a.v) ? Mt(e, a) : -Mt(e, a), Uw(r, e, s);
  return r;
}
function Bw(e, r) {
  function t(n) {
    Dt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Mt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Dt.forEach(e.nodes(), t), e.nodeCount();
}
function Gw(e, r) {
  return Dt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Mt(r, t);
  });
}
function Uw(e, r, t) {
  Dt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var kr = $e, Kw = Zg, Vw = rn.slack, Hw = rn.longestPath, Ww = vr.alg.preorder, Qw = vr.alg.postorder, Yw = nr.simplify, Jw = Kr;
Kr.initLowLimValues = zl;
Kr.initCutValues = jl;
Kr.calcCutValue = ev;
Kr.leaveEdge = tv;
Kr.enterEdge = nv;
Kr.exchangeEdges = av;
function Kr(e) {
  e = Yw(e), Hw(e);
  var r = Kw(e);
  zl(r), jl(r, e);
  for (var t, n; t = tv(r); )
    n = nv(r, e, t), av(r, e, t, n);
}
function jl(e, r) {
  var t = Qw(e, e.nodes());
  t = t.slice(0, t.length - 1), kr.forEach(t, function(n) {
    Xw(e, r, n);
  });
}
function Xw(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = ev(e, r, t);
}
function ev(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, kr.forEach(r.nodeEdges(t), function(l) {
    var d = l.v === t, c = d ? l.w : l.v;
    if (c !== a) {
      var f = d === s, p = r.edge(l).weight;
      if (o += f ? p : -p, e_(e, t, c)) {
        var v = e.edge(t, c).cutvalue;
        o += f ? -v : v;
      }
    }
  }), o;
}
function zl(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), rv(e, {}, 1, r);
}
function rv(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, kr.forEach(e.neighbors(n), function(o) {
    kr.has(r, o) || (t = rv(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function tv(e) {
  return kr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function nv(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, l = !1;
  s.lim > i.lim && (o = i, l = !0);
  var d = kr.filter(r.edges(), function(c) {
    return l === gp(e, e.node(c.v), o) && l !== gp(e, e.node(c.w), o);
  });
  return kr.minBy(d, function(c) {
    return Vw(r, c);
  });
}
function av(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), zl(e), jl(e, r), Zw(e, r);
}
function Zw(e, r) {
  var t = kr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = Ww(e, t);
  n = n.slice(1), kr.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function e_(e, r, t) {
  return e.hasEdge(r, t);
}
function gp(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var r_ = rn, iv = r_.longestPath, t_ = Zg, n_ = Jw, a_ = i_;
function i_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      vp(e);
      break;
    case "tight-tree":
      o_(e);
      break;
    case "longest-path":
      s_(e);
      break;
    default:
      vp(e);
  }
}
var s_ = iv;
function o_(e) {
  iv(e), t_(e);
}
function vp(e) {
  n_(e);
}
var yl = $e, l_ = u_;
function u_(e) {
  var r = d_(e);
  yl.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = c_(e, r, a.v, a.w), i = s.path, o = s.lca, l = 0, d = i[l], c = !0; t !== a.w; ) {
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
function c_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), l, d;
  l = t;
  do
    l = e.parent(l), a.push(l);
  while (l && (r[l].low > i || o > r[l].lim));
  for (d = l, l = n; (l = e.parent(l)) !== d; )
    s.push(l);
  return { path: a.concat(s.reverse()), lca: d };
}
function d_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    yl.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return yl.forEach(e.children(), n), r;
}
var qr = $e, ml = nr, f_ = {
  run: h_,
  cleanup: v_
};
function h_(e) {
  var r = ml.addDummyNode(e, "root", {}, "_root"), t = p_(e), n = qr.max(qr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, qr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = g_(e) + 1;
  qr.forEach(e.children(), function(i) {
    sv(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function sv(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var l = ml.addBorderNode(e, "_bt"), d = ml.addBorderNode(e, "_bb"), c = e.node(i);
  e.setParent(l, i), c.borderTop = l, e.setParent(d, i), c.borderBottom = d, qr.forEach(o, function(f) {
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
function p_(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && qr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return qr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function g_(e) {
  return qr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function v_(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, qr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var rl = $e, y_ = nr, m_ = b_;
function b_(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && rl.forEach(n, r), rl.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        yp(e, "borderLeft", "_bl", t, a, s), yp(e, "borderRight", "_br", t, a, s);
    }
  }
  rl.forEach(e.children(), r);
}
function yp(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], l = y_.addDummyNode(e, "border", i, t);
  a[r][s] = l, e.setParent(l, n), o && e.setEdge(o, l, { weight: 1 });
}
var br = $e, w_ = {
  adjust: __,
  undo: I_
};
function __(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && ov(e);
}
function I_(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && C_(e), (r === "lr" || r === "rl") && (S_(e), ov(e));
}
function ov(e) {
  br.forEach(e.nodes(), function(r) {
    mp(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    mp(e.edge(r));
  });
}
function mp(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function C_(e) {
  br.forEach(e.nodes(), function(r) {
    tl(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    br.forEach(t.points, tl), br.has(t, "y") && tl(t);
  });
}
function tl(e) {
  e.y = -e.y;
}
function S_(e) {
  br.forEach(e.nodes(), function(r) {
    nl(e.node(r));
  }), br.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    br.forEach(t.points, nl), br.has(t, "x") && nl(t);
  });
}
function nl(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var Ir = $e, q_ = E_;
function E_(e) {
  var r = {}, t = Ir.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = Ir.max(Ir.map(t, function(o) {
    return e.node(o).rank;
  })), a = Ir.map(Ir.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!Ir.has(r, o)) {
      r[o] = !0;
      var l = e.node(o);
      a[l.rank].push(o), Ir.forEach(e.successors(o), s);
    }
  }
  var i = Ir.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return Ir.forEach(i, s), a;
}
var Pr = $e, k_ = T_;
function T_(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += R_(e, r[n - 1], r[n]);
  return t;
}
function R_(e, r, t) {
  for (var n = Pr.zipObject(
    t,
    Pr.map(t, function(d, c) {
      return c;
    })
  ), a = Pr.flatten(Pr.map(r, function(d) {
    return Pr.sortBy(Pr.map(e.outEdges(d), function(c) {
      return { pos: n[c.w], weight: e.edge(c).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Pr.map(new Array(i), function() {
    return 0;
  }), l = 0;
  return Pr.forEach(a.forEach(function(d) {
    var c = d.pos + s;
    o[c] += d.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += o[c + 1]), c = c - 1 >> 1, o[c] += d.weight;
    l += d.weight * f;
  })), l;
}
var bp = $e, x_ = P_;
function P_(e, r) {
  return bp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = bp.reduce(n, function(s, i) {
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
var or = $e, A_ = O_;
function O_(e, r) {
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
  return N_(n);
}
function N_(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (or.isUndefined(i.barycenter) || or.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && D_(s, i);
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
function D_(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ut = $e, M_ = nr, $_ = F_;
function F_(e, r) {
  var t = M_.partition(e, function(c) {
    return ut.has(c, "barycenter");
  }), n = t.lhs, a = ut.sortBy(t.rhs, function(c) {
    return -c.i;
  }), s = [], i = 0, o = 0, l = 0;
  n.sort(L_(!!r)), l = wp(s, a, l), ut.forEach(n, function(c) {
    l += c.vs.length, s.push(c.vs), i += c.barycenter * c.weight, o += c.weight, l = wp(s, a, l);
  });
  var d = { vs: ut.flatten(s, !0) };
  return o && (d.barycenter = i / o, d.weight = o), d;
}
function wp(e, r, t) {
  for (var n; r.length && (n = ut.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function L_(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Or = $e, j_ = x_, z_ = A_, B_ = $_, G_ = lv;
function lv(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, l = {};
  i && (a = Or.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var d = j_(e, a);
  Or.forEach(d, function(y) {
    if (e.children(y.v).length) {
      var g = lv(e, y.v, t, n);
      l[y.v] = g, Or.has(g, "barycenter") && K_(y, g);
    }
  });
  var c = z_(d, t);
  U_(c, l);
  var f = B_(c, n);
  if (i && (f.vs = Or.flatten([i, f.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Or.has(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + p.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function U_(e, r) {
  Or.forEach(e, function(t) {
    t.vs = Or.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function K_(e, r) {
  Or.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ct = $e, V_ = vr.Graph, H_ = W_;
function W_(e, r, t) {
  var n = Q_(e), a = new V_({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ct.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ct.forEach(e[t](s), function(l) {
      var d = l.v === s ? l.w : l.v, c = a.edge(d, s), f = ct.isUndefined(c) ? 0 : c.weight;
      a.setEdge(d, s, { weight: e.edge(l).weight + f });
    }), ct.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function Q_(e) {
  for (var r; e.hasNode(r = ct.uniqueId("_root")); ) ;
  return r;
}
var Y_ = $e, J_ = X_;
function X_(e, r, t) {
  var n = {}, a;
  Y_.forEach(t, function(s) {
    for (var i = e.parent(s), o, l; i; ) {
      if (o = e.parent(i), o ? (l = n[o], n[o] = i) : (l = a, a = i), l && l !== i) {
        r.setEdge(l, i);
        return;
      }
      i = o;
    }
  });
}
var Nr = $e, Z_ = q_, e1 = k_, r1 = G_, t1 = H_, n1 = J_, a1 = vr.Graph, _p = nr, i1 = s1;
function s1(e) {
  var r = _p.maxRank(e), t = Ip(e, Nr.range(1, r + 1), "inEdges"), n = Ip(e, Nr.range(r - 1, -1, -1), "outEdges"), a = Z_(e);
  Cp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, l = 0; l < 4; ++o, ++l) {
    o1(o % 2 ? t : n, o % 4 >= 2), a = _p.buildLayerMatrix(e);
    var d = e1(e, a);
    d < s && (l = 0, i = Nr.cloneDeep(a), s = d);
  }
  Cp(e, i);
}
function Ip(e, r, t) {
  return Nr.map(r, function(n) {
    return t1(e, n, t);
  });
}
function o1(e, r) {
  var t = new a1();
  Nr.forEach(e, function(n) {
    var a = n.graph().root, s = r1(n, a, t, r);
    Nr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), n1(n, t, s.vs);
  });
}
function Cp(e, r) {
  Nr.forEach(r, function(t) {
    Nr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ce = $e, l1 = vr.Graph, u1 = nr, c1 = {
  positionX: _1
};
function d1(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, l = a.length, d = ce.last(s);
    return ce.forEach(s, function(c, f) {
      var p = h1(e, c), v = p ? e.node(p).order : l;
      (p || c === d) && (ce.forEach(s.slice(o, f + 1), function(y) {
        ce.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), x = m.order;
          (x < i || v < x) && !(m.dummy && e.node(y).dummy) && uv(t, g, y);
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
function w1(e, r) {
  return ce.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ce.sortBy(ce.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function _1(e) {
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
  return b1(n, s), w1(n, e.graph().align);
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
var dt = $e, cv = nr, S1 = c1.positionX, q1 = E1;
function E1(e) {
  e = cv.asNonCompoundGraph(e), k1(e), dt.forEach(S1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function k1(e) {
  var r = cv.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  dt.forEach(r, function(a) {
    var s = dt.max(dt.map(a, function(i) {
      return e.node(i).height;
    }));
    dt.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var ge = $e, Sp = yw, qp = Nw, T1 = a_, R1 = nr.normalizeRanks, x1 = l_, P1 = nr.removeEmptyRanks, Ep = f_, A1 = m_, kp = w_, O1 = i1, N1 = q1, Dr = nr, D1 = vr.Graph, M1 = $1;
function $1(e, r) {
  var t = r && r.debugTiming ? Dr.time : Dr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return W1(e);
    });
    t("  runLayout", function() {
      F1(n, t);
    }), t("  updateInputGraph", function() {
      L1(e, n);
    });
  });
}
function F1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    Q1(e);
  }), r("    removeSelfEdges", function() {
    aI(e);
  }), r("    acyclic", function() {
    Sp.run(e);
  }), r("    nestingGraph.run", function() {
    Ep.run(e);
  }), r("    rank", function() {
    T1(Dr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    Y1(e);
  }), r("    removeEmptyRanks", function() {
    P1(e);
  }), r("    nestingGraph.cleanup", function() {
    Ep.cleanup(e);
  }), r("    normalizeRanks", function() {
    R1(e);
  }), r("    assignRankMinMax", function() {
    J1(e);
  }), r("    removeEdgeLabelProxies", function() {
    X1(e);
  }), r("    normalize.run", function() {
    qp.run(e);
  }), r("    parentDummyChains", function() {
    x1(e);
  }), r("    addBorderSegments", function() {
    A1(e);
  }), r("    order", function() {
    O1(e);
  }), r("    insertSelfEdges", function() {
    iI(e);
  }), r("    adjustCoordinateSystem", function() {
    kp.adjust(e);
  }), r("    position", function() {
    N1(e);
  }), r("    positionSelfEdges", function() {
    sI(e);
  }), r("    removeBorderNodes", function() {
    nI(e);
  }), r("    normalize.undo", function() {
    qp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    rI(e);
  }), r("    undoCoordinateSystem", function() {
    kp.undo(e);
  }), r("    translateGraph", function() {
    Z1(e);
  }), r("    assignNodeIntersects", function() {
    eI(e);
  }), r("    reversePoints", function() {
    tI(e);
  }), r("    acyclic.undo", function() {
    Sp.undo(e);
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
  var r = new D1({ multigraph: !0, compound: !0 }), t = il(e.graph());
  return r.setGraph(ge.merge(
    {},
    z1,
    al(t, j1),
    ge.pick(t, B1)
  )), ge.forEach(e.nodes(), function(n) {
    var a = il(e.node(n));
    r.setNode(n, ge.defaults(al(a, G1), U1)), r.setParent(n, e.parent(n));
  }), ge.forEach(e.edges(), function(n) {
    var a = il(e.edge(n));
    r.setEdge(n, ge.merge(
      {},
      V1,
      al(a, K1),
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
      Dr.addDummyNode(e, "edge-proxy", s, "_ep");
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
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Dr.intersectRect(n, s)), t.points.push(Dr.intersectRect(a, i));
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
  var r = Dr.buildLayerMatrix(e);
  ge.forEach(r, function(t) {
    var n = 0;
    ge.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, ge.forEach(i.selfEdges, function(o) {
        Dr.addDummyNode(e, "selfedge", {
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
function al(e, r) {
  return ge.mapValues(ge.pick(e, r), Number);
}
function il(e) {
  var r = {};
  return ge.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Tt = $e, oI = nr, lI = vr.Graph, uI = {
  debugOrdering: cI
};
function cI(e) {
  var r = oI.buildLayerMatrix(e), t = new lI({ compound: !0, multigraph: !0 }).setGraph({});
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
var dI = "0.8.5", fI = {
  graphlib: vr,
  layout: M1,
  debug: uI,
  util: {
    time: nr.time,
    notime: nr.notime
  },
  version: dI
};
const Tp = /* @__PURE__ */ vy(fI), ht = 148, pt = 46, Bl = 80, Gl = 44;
function hI(e) {
  if (e.nodes.length === 0) return e;
  const r = new Tp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ht, height: pt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  Tp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ht / 2), y: Math.round(a.y - pt / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const dv = (e, r) => Math.abs(e.x - r.x) < ht + Bl && Math.abs(e.y - r.y) < pt + Gl;
function Rp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((l) => dv({ x: s, y: i }, l)) && o++ < 200; )
      s += ht + Bl, s > 2400 && (s = 80, i += pt + Gl);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function sl(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => dv(n, s)) && a++ < 200; )
    n = { x: n.x + ht + Bl, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + pt + Gl });
  return n;
}
const { Header: pI, Content: gI } = Rv;
function vI({ ctx: e }) {
  var Oe, Ze;
  const [r, t] = xv.useMessage(), [n, a] = _([]), [s, i] = _([]), [o, l] = _([]), [d, c] = _([]), [f, p] = _(""), [v, y] = _(!1), [g, m] = _(1), [x, E] = _(!0), [$, G] = _([]), [w, b] = _(() => xt()), [q, O] = _([]), V = q[0] ?? null, [K, j] = _(null), [te, ne] = _([]), [be, N] = _(!1), [Y, M] = _(!0), [ee, de] = _(!1), [A, k] = _(!1), [W, qe] = _(0), re = Ke([]), D = Ke([]), ve = Ke(null), fe = Ke([]), Fe = Ke(null), [X, Ce] = _(null), [Le, Qe] = _({}), [ur, je] = _(!1), [we, ar] = _(!1), ye = Ke(1), Ve = Ke(e);
  Ve.current = e;
  const Ye = Ke(w.trigger);
  Ae(() => {
    Ye.current = w.trigger;
  }, [w.trigger]), Ae(() => {
    let S = !0;
    const T = Ve.current.hubQuery;
    return Promise.allSettled([
      T("industrial/nodes"),
      T("industrial/workflows"),
      T("industrial/resources")
    ]).then(async ([J, le, ie]) => {
      var Ue;
      if (!S) return;
      const se = [];
      if (J.status === "fulfilled" ? a(Kp(J.value)) : se.push(`节点描述: ${String(J.reason)}`), le.status === "fulfilled") {
        const Se = Hp(le.value);
        i(Se);
        const Ie = new URLSearchParams(window.location.search).get("workflowId"), xe = Ie && Se.some((cr) => cr.workflowId === Ie) ? Ie : (Ue = Se[0]) == null ? void 0 : Ue.workflowId;
        xe && sr(xe);
      } else se.push(`工作流: ${String(le.reason)}`);
      if (ie.status === "fulfilled") {
        const Se = _l(ie.value);
        c(Se);
        const Ie = Se.map((xe) => xe.id);
        l(Ie), p((xe) => xe || Ie[0] || "");
      } else se.push(`资源: ${String(ie.reason)}`);
      G(se);
      try {
        const Se = await Ve.current.hubQuery("industrial/file-samples");
        S && Qe((Se == null ? void 0 : Se.data) ?? Se ?? {});
      } catch {
      }
    }).finally(() => {
      S && E(!1);
    }), () => {
      S = !1;
    };
  }, []);
  const Pe = Ar(
    () => new Map(n.map((S) => [S.nodeTypeId, S])),
    [n]
  ), ir = w.nodes.find((S) => S.id === V) ?? null, he = z((S) => {
    const T = S.filter(Boolean);
    O(T), j(null), T.length && de(!0);
  }, []), Re = z(async (S, T, J) => {
    N(!0);
    try {
      return await tr().api.hubCommand(S, T), r.success(J), !0;
    } catch (le) {
      return r.error(`${S} failed: ${le instanceof Error ? le.message : String(le)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), sr = z(async (S) => {
    try {
      const T = await e.hubQuery("industrial/workflow-definitions"), le = (We(T) ?? []).find((Se) => {
        const Ie = Se;
        return String((Ie == null ? void 0 : Ie.workflowId) ?? "") === S;
      }), ie = le === void 0 ? { ...xt(S), name: S } : Iu(le), se = Rp(ie);
      b(se), re.current = [], D.current = [], qe((Se) => Se + 1), m(Number(se.layout.lookbackDays ?? 1) || 1);
      const Ue = ie.nodes.map((Se) => /^n(\d+)$/.exec(Se.id)).filter(Boolean).reduce((Se, Ie) => Math.max(Se, Number(Ie[1])), 0);
      ye.current = Ue + 1, O([]), j(null), Ce(null), de(!1), ne([]), k(!1);
    } catch (T) {
      r.error(`加载工作流失败: ${T instanceof Error ? T.message : String(T)}`);
    }
  }, [e, r]);
  Ae(() => {
    w.workflowId && ne(bu(w, Pe, new Set(d.map((S) => S.id))));
  }, [Pe, w, d]);
  const hr = z(async () => {
    try {
      const S = cy(await e.hubQuery("industrial/execution"));
      if (S === null) return;
      Ce(S);
    } catch {
    }
  }, [e]), $r = z(async () => {
    var J;
    const S = new Set(w.resourceReferences ?? []);
    for (const le of w.nodes)
      for (const ie of ["resourceId", "targetResourceId"]) {
        const se = (J = le.config) == null ? void 0 : J[ie];
        typeof se == "string" && se.trim() && S.add(se.trim());
      }
    const T = {
      ...w,
      trigger: Ye.current,
      resourceReferences: [...S],
      layout: { ...w.layout, lookbackDays: g }
    };
    await Re("industrial/save-workflow", T, "已保存") && (b(T), k(!1));
  }, [Re, w, g]), Fr = z(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Re("industrial/publish-workflow", { workflowId: w.workflowId }, "已发布") && await hr();
  }, [Re, w.workflowId, A, r, hr]), ae = z(async () => {
    if (A) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Re(
      "industrial/run-workflow",
      { workflowId: w.workflowId, resourceId: f },
      "采集已启动"
    ) && await hr();
  }, [Re, w.workflowId, A, r, hr, f]), oe = z((S) => {
    S !== w && (re.current.length >= 50 && re.current.shift(), re.current.push(w), D.current = [], qe((T) => T + 1), b(S), k(!0));
  }, [w]), He = z(() => {
    const S = re.current.pop();
    S && (D.current.push(w), b(S), k(!0), qe((T) => T + 1));
  }, [w]), yr = z(() => {
    const S = D.current.pop();
    S && (re.current.push(w), b(S), k(!0), qe((T) => T + 1));
  }, [w]), _r = z(() => {
    if (K) {
      const S = w.edges.findIndex((T) => jp(T) === K);
      S >= 0 && oe(cn(w, S)), j(null);
      return;
    }
    q.length && (oe(q.reduce((S, T) => un(S, T), w)), he([]));
  }, [oe, w, he, K, q]), Je = z((S) => {
    const T = S === "duplicate" ? w.nodes.filter((ie) => q.includes(ie.id)) : fe.current;
    if (!T.length) return;
    let J = w;
    const le = [];
    for (const ie of T) {
      const se = pr(Pe, ie.type);
      if (!se) continue;
      const Ue = `n${ye.current++}`, Se = sl(J, ie.x + 40, ie.y + 40);
      J = { ...J, nodes: [
        ...J.nodes,
        { ...ln(se, Ue, Se.x, Se.y), config: { ...ie.config } }
      ] }, le.push(Ue);
    }
    le.length && (oe(J), he(le));
  }, [Pe, oe, w, he, q]);
  Ae(() => {
    const S = (T) => {
      const J = T.target;
      if (J && /INPUT|TEXTAREA|SELECT/.test(J.tagName)) return;
      const le = T.key.toLowerCase(), ie = T.ctrlKey || T.metaKey;
      if (ie && le === "z") {
        T.preventDefault(), T.shiftKey ? yr() : He();
        return;
      }
      if (ie && le === "y") {
        T.preventDefault(), yr();
        return;
      }
      if (T.key === "Escape") {
        he([]), j(null);
        return;
      }
      if (T.key === "Delete" || T.key === "Backspace") {
        T.preventDefault(), _r();
        return;
      }
      if (ie && le === "a") {
        T.preventDefault(), he(w.nodes.map((se) => se.id));
        return;
      }
      if (ie && le === "c") {
        fe.current = w.nodes.filter((se) => q.includes(se.id));
        return;
      }
      if (ie && le === "d") {
        T.preventDefault(), Je("duplicate");
        return;
      }
      if (ie && le === "v") {
        T.preventDefault(), Je("paste");
        return;
      }
      if (q.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(T.key)) {
        T.preventDefault();
        const se = ie ? 10 : 1, Ue = T.key === "ArrowLeft" ? -se : T.key === "ArrowRight" ? se : 0, Se = T.key === "ArrowUp" ? -se : T.key === "ArrowDown" ? se : 0, Ie = Object.fromEntries(w.nodes.filter((xe) => q.includes(xe.id)).map((xe) => [xe.id, { x: xe.x + Ue, y: xe.y + Se }]));
        oe(dn(w, Ie));
      }
    };
    return window.addEventListener("keydown", S), () => window.removeEventListener("keydown", S);
  }, [Je, oe, w, _r, yr, he, q, He]);
  const Xe = z(() => {
    var T, J;
    const S = X == null ? void 0 : X.nodes.find((le) => !!le.error || /fail|error|interrupted/i.test(le.status ?? ""));
    if (!S) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!w.nodes.some((le) => le.id === S.nodeId)) {
      r.warning(`失败节点 ${S.nodeId} 不在当前工作流中`);
      return;
    }
    (J = (T = ve.current) == null ? void 0 : T.focusElement) == null || J.call(T, S.nodeId), he([S.nodeId]), r.warning(S.error || `节点 ${S.nodeId} 运行失败`);
  }, [w.nodes, X, r, he]), wt = z(() => {
    oe(hI(w)), requestAnimationFrame(() => {
      var S, T;
      return (T = (S = ve.current) == null ? void 0 : S.fitView) == null ? void 0 : T.call(S, { when: "always" });
    });
  }, [oe, w]), xr = z((S, T, J) => {
    const le = pr(Pe, S);
    if (!le) return;
    const ie = `n${ye.current++}`, se = sl(w, T, J);
    oe({ ...w, nodes: [...w.nodes, ln(le, ie, se.x, se.y)] }), he([ie]), ne([]);
  }, [Pe, oe, w, he]), tn = z((S) => {
    const T = ye.current - 1;
    xr(S, 80 + T % 3 * 190, 80 + Math.floor(T / 3) * 130);
  }, [xr]), Lr = z((S, T) => {
    const J = w.nodes.find((cr) => cr.id === S), le = w.nodes.find((cr) => cr.id === T);
    if (!J || !le)
      return r.warning("连线失败：端点不在画布上"), null;
    const ie = pr(Pe, J.type), se = pr(Pe, le.type);
    if (!ie || !se) return null;
    let Ue = J, Se = le, Ie = St(ie, se);
    if (!Ie) {
      const cr = St(se, ie);
      if (!cr)
        return r.warning(`端口类型不兼容：${ie.name} → ${se.name}`), null;
      Ue = le, Se = J, Ie = cr;
    }
    const xe = Lv(w, {
      source: Ue.id,
      sourcePort: Ie.sourcePort,
      target: Se.id,
      targetPort: Ie.targetPort
    }, Pe);
    return xe.issue ? (r.warning(`${xe.issue.code}: ${xe.issue.message}`), ne((cr) => [...cr, xe.issue]), null) : xe.definition === w ? (r.info("这条连线已经存在"), null) : (oe(xe.definition), Ie);
  }, [Pe, oe, w, r]), nn = z(() => {
    const S = bu(w, Pe, new Set(o));
    ne(S), S.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${S.length} 个问题，见属性抽屉定位列表`), de(!0));
  }, [w, Pe, o, r]), et = z((S) => {
    oe(un(w, S)), q.includes(S) && he(q.filter((T) => T !== S));
  }, [oe, w, he, q]), an = z((S) => {
    const T = w.nodes.find((se) => se.id === S);
    if (!T) return;
    const J = pr(Pe, T.type);
    if (!J) return;
    const le = `n${ye.current++}`, ie = sl(w, T.x + 40, T.y + 40);
    oe({ ...w, nodes: [
      ...w.nodes,
      { ...ln(J, le, ie.x, ie.y), config: { ...T.config } }
    ] }), he([le]);
  }, [Pe, oe, w, he]), _t = z((S) => {
    const T = w.edges.findIndex((J) => `e:${J.source}:${J.sourcePort}>${J.target}:${J.targetPort}` === S);
    T >= 0 && oe(cn(w, T));
  }, [oe, w]), pe = z((S, T) => {
    const J = w.nodes.find((Ie) => Ie.id === T.source), le = w.nodes.find((Ie) => Ie.id === T.target), ie = J && pr(Pe, J.type), se = le && pr(Pe, le.type);
    if (!ie || !se) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Ue = T;
    const Se = St(ie, se);
    if (Se)
      Ue = { ...T, sourcePort: Se.sourcePort, targetPort: Se.targetPort };
    else {
      const Ie = St(se, ie);
      if (!Ie) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Ue = {
        source: T.target,
        sourcePort: Ie.sourcePort,
        target: T.source,
        targetPort: Ie.targetPort
      };
    }
    if (w.edges.some((Ie, xe) => xe !== S && Gp(Ie, Ue))) {
      r.info("这条连线已经存在");
      return;
    }
    oe({
      ...w,
      edges: w.edges.map((Ie, xe) => xe === S ? Ue : Ie)
    });
  }, [Pe, oe, w, r]), rr = z(() => {
    if (q.length < 2) return;
    const S = w.nodes.find((T) => T.id === V);
    S && oe(dn(
      w,
      Object.fromEntries(q.map((T) => [T, { x: S.x, y: S.y }]))
    ));
  }, [oe, w, V, q]), ke = z(() => {
    const S = {
      ...w,
      trigger: Ye.current,
      resourceReferences: w.resourceReferences ?? [],
      layout: { ...w.layout, lookbackDays: g }
    }, T = URL.createObjectURL(new Blob(
      [JSON.stringify(S, null, 2)],
      { type: "application/json" }
    )), J = document.createElement("a");
    J.href = T, J.download = `${w.workflowId || "workflow"}.json`, J.click(), URL.revokeObjectURL(T), r.success("设计图 JSON 已导出");
  }, [g, w, r]), Vr = z(async (S) => {
    if (S)
      try {
        const T = Rp(Iu(JSON.parse(await S.text())));
        Ye.current = T.trigger, b(T), re.current = [], D.current = [], qe((J) => J + 1), m(Number(T.layout.lookbackDays ?? 1) || 1), he([]), j(null), ne([]), k(!0), r.success("设计图已导入，请检查后保存");
      } catch (T) {
        r.error(`图导入失败: ${T instanceof Error ? T.message : String(T)}`);
      }
  }, [r, he]);
  return x ? /* @__PURE__ */ u($p, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ I("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ I(pI, { className: "industrial-header", children: [
      /* @__PURE__ */ I("div", { className: "industrial-title", children: [
        /* @__PURE__ */ u(
          R,
          {
            type: "link",
            size: "small",
            "data-testid": "designer-back-to-workflows",
            onClick: () => {
              var S;
              return (S = e.navigate) == null ? void 0 : S.call(e, "/industrial/workflows");
            },
            children: "返回工作流"
          }
        ),
        /* @__PURE__ */ u(F.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ u(F.Text, { type: "secondary", children: w.name || w.workflowId }),
        A && /* @__PURE__ */ u(lr, { color: "orange", children: "未保存" }),
        X && /* @__PURE__ */ u(lr, { color: X.error ? "error" : "success", children: X.status })
      ] }),
      /* @__PURE__ */ I("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": Y,
            onClick: () => M((S) => !S),
            children: Y ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => de((S) => !S),
            children: "属性"
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "open-trigger", onClick: () => je(!0), children: "触发器" }),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ar(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: re.current.length === 0,
            onClick: He,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: D.current.length === 0,
            onClick: yr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: q.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: rr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(X != null && X.nodes.some((S) => !!S.error || /fail|error|interrupted/i.test(S.status ?? ""))),
            onClick: Xe,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-auto-layout", onClick: wt, children: "自动布局" }),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-export", onClick: ke, children: "导出图" }),
        /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-import", onClick: () => {
          var S;
          return (S = Fe.current) == null ? void 0 : S.click();
        }, children: "导入图" }),
        /* @__PURE__ */ u(
          "input",
          {
            ref: Fe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (S) => {
              var T;
              Vr((T = S.target.files) == null ? void 0 : T[0]), S.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ u(
          Tv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ u(
                    R,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var S, T;
                        (T = (S = ve.current) == null ? void 0 : S.fitView) == null || T.call(S, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ u(
                    R,
                    {
                      type: "text",
                      size: "small",
                      block: !0,
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var S, T;
                        (T = (S = ve.current) == null ? void 0 : S.fitCenter) == null || T.call(S), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ u(R, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ u("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ I(B, { size: 4, children: [
          /* @__PURE__ */ u(R, { size: "small", loading: be, onClick: () => void $r(), children: "保存" }),
          /* @__PURE__ */ u(R, { size: "small", onClick: nn, children: "校验" }),
          /* @__PURE__ */ u(R, { size: "small", loading: be, onClick: () => void Fr(), children: "发布" }),
          /* @__PURE__ */ u(R, { size: "small", type: "primary", loading: be, onClick: () => void ae(), children: "运行" })
        ] }),
        /* @__PURE__ */ u(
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
            onChange: (S) => p(S ?? ""),
            options: o.map((S) => ({ value: S, label: S }))
          }
        ),
        /* @__PURE__ */ u(
          Hr,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (S) => {
              m(Number(S) || 1), k(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ I(gI, { className: `industrial-body${Y ? "" : " industrial-body--collapsed"}`, children: [
      Y ? /* @__PURE__ */ I("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ u(
          me,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: w.workflowId,
            placeholder: "选择工作流",
            onChange: (S) => void sr(S),
            options: s.map((S) => ({ value: S.workflowId, label: S.name }))
          }
        ),
        /* @__PURE__ */ u($v, { descriptors: n, loading: !1, onAdd: tn })
      ] }) : /* @__PURE__ */ u("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ u(R, { type: "text", size: "small", onClick: () => M(!0), children: "节点库" }) }),
      /* @__PURE__ */ I("section", { className: "industrial-center", children: [
        $.length > 0 && /* @__PURE__ */ u(
          Me,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: $.join("；")
          }
        ),
        /* @__PURE__ */ u(
          Mv,
          {
            definition: w,
            catalog: Pe,
            selectedId: V,
            selectedIds: q,
            execution: X,
            onSelect: (S) => he(S ? [S] : []),
            onDropNode: xr,
            onCreateEdge: Lr,
            onPositions: (S) => oe(dn(w, S)),
            onSelectIds: (S) => he(S),
            onGraphReady: (S) => {
              ve.current = S;
            },
            onSelectEdge: (S) => j(S),
            onDeleteNodeById: et,
            onDuplicateNode: an,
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
            Me,
            {
              style: { marginBottom: 12 },
              type: X.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${X.status}`,
              description: /* @__PURE__ */ I(B, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                X.error && /* @__PURE__ */ u("span", { children: X.error }),
                X.executed.length > 0 && /* @__PURE__ */ I("span", { children: [
                  "已执行节点: ",
                  X.executed.join(", ")
                ] }),
                X.nodes.length > 0 && /* @__PURE__ */ u(
                  ze,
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
                        render: (S, T) => T.error ?? (T.samples.length > 0 ? T.samples.join(", ") : "—")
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
              descriptor: ir ? pr(Pe, ir.type) ?? null : null,
              nodes: w.nodes,
              edges: w.edges,
              catalog: Pe,
              resources: d,
              issues: te,
              onApplyConfig: (S) => {
                V && oe(zv(w, V, S));
              },
              onDeleteNode: () => {
                V && oe(un(w, V)), he([]);
              },
              onDeleteEdge: (S) => oe(cn(w, S)),
              onCreateEdge: (S, T) => void Lr(S, T),
              onUpdateEdge: pe,
              onCreateResource: () => {
                var S;
                return (S = e.navigate) == null ? void 0 : S.call(e, "/industrial/resources");
              },
              selectedEdgeId: K,
              sampleLines: ir ? Le[String(((Oe = ir.config) == null ? void 0 : Oe.resourceId) ?? ((Ze = ir.config) == null ? void 0 : Ze.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (S) => he([S])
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
        trigger: w.trigger,
        resourceIds: o,
        workflowId: w.workflowId,
        ctx: e,
        onSave: (S) => {
          Ye.current = S, oe({ ...w, trigger: S });
        }
      }
    ),
    we && /* @__PURE__ */ u(
      gy,
      {
        open: we,
        onClose: () => ar(!1),
        ctx: e,
        workflowId: w.workflowId,
        resourceId: f,
        lookbackDays: g
      }
    )
  ] });
}
function yI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(!1), [i, o] = _(""), [l, d] = _(null), [c, f] = _(!1), p = z(async () => {
    try {
      n(Hp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      d(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ae(() => {
    p();
  }, [p]);
  const v = z(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      d("请输入工作流名称");
      return;
    }
    f(!0), d(null);
    try {
      const E = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...xt(E),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(E)}`);
    } catch (x) {
      d(x instanceof Error ? x.message : String(x));
    } finally {
      f(!1);
    }
  }, [r, p, i]), y = z((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(B, { style: { width: "100%", justifyContent: "flex-end" }, children: /* @__PURE__ */ u(R, { type: "primary", onClick: () => s(!0), children: "新建工作流" }) }),
    l && /* @__PURE__ */ u(F.Text, { type: "danger", children: l }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (g) => /* @__PURE__ */ u(R, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (g, m) => /* @__PURE__ */ u(
              R,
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
      Er,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: c,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(F.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          l && /* @__PURE__ */ u(F.Text, { type: "danger", children: l })
        ] })
      }
    )
  ] });
}
function Q({ label: e, hint: r, required: t, full: n, children: a }) {
  return /* @__PURE__ */ I("div", { style: n ? { gridColumn: "1 / -1" } : void 0, children: [
    /* @__PURE__ */ I("div", { style: { marginBottom: 4 }, children: [
      /* @__PURE__ */ u(F.Text, { strong: !0, children: e }),
      t && /* @__PURE__ */ u(F.Text, { type: "danger", children: " *" })
    ] }),
    a,
    r && /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block", fontSize: 12, marginTop: 2 }, children: r })
  ] });
}
const rt = {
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
], Rt = {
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
function wI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _([]), [l, d] = _(rt), [c, f] = _(!1), [p, v] = _(null), [y, g] = _(!1), m = z(async () => {
    try {
      const [b, q, O] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(ay(b)), s(Wp(q)), o(iy(O));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ae(() => {
    m();
  }, [m]);
  const x = z((b) => {
    const q = (...O) => {
      for (const V of O) {
        const K = b.config[V];
        if (K != null && String(K).trim()) return String(K);
      }
      return "";
    };
    d({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: Rt[b.type] ?? b.provider,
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
  }, []), E = z(async () => {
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
        provider: Rt[l.type] ?? "manual",
        config: bI(l),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: l.credentialId || null,
        enabled: l.enabled
      }), o((q) => q.filter((O) => O.resourceId !== b)), f(!1), d(rt), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    } finally {
      g(!1);
    }
  }, [r, l, m]), $ = z(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
    await m();
  }, [r, m]), G = z(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (q) {
      v(q instanceof Error ? q.message : String(q));
    }
  }, [r, m]), w = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(B, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ I(B, { children: [
        /* @__PURE__ */ u(R, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ u(R, { type: "primary", onClick: () => {
          const b = xp[rt.type] ?? {};
          d({ ...rt, ...b, provider: Rt[rt.type] ?? "manual" }), f(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ u(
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
            render: (b, q) => {
              const O = w.get(q.id);
              return O ? /* @__PURE__ */ u(F.Text, { type: O.ok ? "success" : "danger", children: O.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, q) => /* @__PURE__ */ I(B, { size: 4, children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void $(q.id), children: "测试连接" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => x(q), children: "编辑" }),
              /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void G(q.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Er,
      {
        open: c,
        title: l.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => f(!1),
        onOk: () => void E(),
        children: /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "资源 ID", required: !0, hint: "保存后作为工作流和绑定的引用键", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "资源 ID",
              placeholder: "例如：laser-source",
              value: l.id,
              onChange: (b) => d({ ...l, id: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "资源名称", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "资源名称",
              placeholder: "例如：一号机台日志目录",
              value: l.name,
              onChange: (b) => d({ ...l, name: b.target.value })
            }
          ) }),
          /* @__PURE__ */ u(F.Text, { strong: !0, children: "资源类型" }),
          /* @__PURE__ */ u(B, { wrap: !0, children: mI.map((b) => /* @__PURE__ */ u(
            R,
            {
              size: "small",
              type: l.type === b.value ? "primary" : "default",
              onClick: () => {
                const q = xp[b.value] ?? {};
                d({
                  ...l,
                  type: b.value,
                  provider: Rt[b.value] ?? "manual",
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
            U,
            {
              "aria-label": "目录路径",
              placeholder: l.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: l.root,
              onChange: (b) => d({ ...l, root: b.target.value })
            }
          ) }),
          l.type === "ftp" && /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "FTP 主机", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "远端目录", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "例如 /incoming",
                  value: l.root,
                  onChange: (b) => d({ ...l, root: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ u(Q, { label: "加密方式", children: /* @__PURE__ */ u(
              me,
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
            /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(
                ft,
                {
                  "aria-label": "允许无效证书",
                  checked: l.config.allowInvalidCertificate === "true",
                  onChange: (b) => d({
                    ...l,
                    config: { ...l.config, allowInvalidCertificate: b ? "true" : "false" }
                  })
                }
              ),
              /* @__PURE__ */ u(F.Text, { children: "允许无效证书（仅受控测试环境）" })
            ] })
          ] }),
          (l.type === "sqlserver" || l.type === "postgresql" || l.type === "mysql") && /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "主机 / 服务器", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: l.host,
                onChange: (b) => d({ ...l, host: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(Q, { label: "数据库", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "数据库",
                  placeholder: "数据库",
                  value: l.database,
                  onChange: (b) => d({ ...l, database: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "端口", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "端口",
                  placeholder: l.type === "mysql" ? "默认 3306" : "默认 5432",
                  value: l.port,
                  onChange: (b) => d({ ...l, port: b.target.value })
                }
              ) })
            ] }),
            /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "file_key 节点号",
                  placeholder: "随机",
                  value: l.fileKeyNode,
                  onChange: (b) => d({ ...l, fileKeyNode: b.target.value })
                }
              ) })
            ] })
          ] }),
          l.type === "sqlite" && /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ u(Q, { label: "数据库文件", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "数据库文件",
                placeholder: "数据库文件路径",
                value: l.database,
                onChange: (b) => d({ ...l, database: b.target.value })
              }
            ) }),
            /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(Q, { label: "数据表", hint: "文件配置里的目标表名会覆盖", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "数据表",
                  placeholder: "records",
                  value: l.table,
                  onChange: (b) => d({ ...l, table: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件登记表", hint: "配置后启用 file_key 关联", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "文件登记表",
                  placeholder: "laser_files（可选）",
                  value: l.fileTable,
                  onChange: (b) => d({ ...l, fileTable: b.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "file_key 节点号", hint: "0–65535，多进程部署时唯一；留空随机", children: /* @__PURE__ */ u(
                U,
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
            me,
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
          /* @__PURE__ */ I(B, { children: [
            /* @__PURE__ */ u(
              ft,
              {
                "aria-label": "启用资源",
                checked: l.enabled,
                onChange: (b) => d({ ...l, enabled: b })
              }
            ),
            /* @__PURE__ */ u(F.Text, { children: "启用资源" })
          ] })
        ] })
      }
    )
  ] });
}
const _I = {
  "username-password": "用户名密码",
  "api-token": "API 令牌",
  "domain-account": "域账号"
}, bl = (e) => _I[e] ?? e, ol = ["username-password", "domain-account", "api-token"];
function II({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(ol), [i, o] = _(!1), [l, d] = _(""), [c, f] = _(""), [p, v] = _(ol[0]), [y, g] = _(""), [m, x] = _(""), [E, $] = _(""), [G, w] = _(""), [b, q] = _(""), [O, V] = _(!1), [K, j] = _(null), [te, ne] = _(!1), be = z(async () => {
    try {
      n(Wp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const k = await r.hubQuery("industrial/credential-types"), W = Array.isArray(k) ? k : Array.isArray(k == null ? void 0 : k.data) ? k.data : [];
      W.length && s(W.map((qe) => qe.kind));
    } catch (k) {
      j(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ae(() => {
    be();
  }, [be]);
  const N = z(() => {
    d(""), f(""), v(ol[0]), g(""), x(""), $(""), w(""), q(""), V(!1), j(null);
  }, []), Y = z(() => {
    N(), o(!0);
  }, [N]), M = z((k) => {
    N(), d(k.id), f(k.name), a.includes(k.kind) && v(k.kind), V(!0), o(!0);
  }, [a, N]), ee = z(() => b.trim() ? b.trim() : p === "api-token" ? G.trim() ? JSON.stringify({ token: G.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: E.trim() } : { username: y.trim(), password: m.trim() }), [E, p, m, b, G, y]), de = z(async () => {
    if (!l.trim()) {
      j("请输入凭证 ID");
      return;
    }
    const k = ee();
    if (!k) {
      j("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    ne(!0), j(null);
    try {
      O ? await r.hubCommand("industrial/rotate-credential", { id: l, secret: k }) : await r.hubCommand("industrial/save-credential", { id: l, name: c || l, kind: p, secret: k }), o(!1), await be();
    } catch (W) {
      j(W instanceof Error ? W.message : String(W));
    } finally {
      ne(!1);
    }
  }, [ee, r, l, p, be, c, O, b]), A = z(async (k) => {
    j(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: k.id }), await be();
    } catch (W) {
      j(W instanceof Error ? W.message : String(W));
    }
  }, [r, be]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(B, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ u(R, { type: "primary", onClick: Y, children: "新建凭证" })
    ] }),
    K && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: K }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: t,
        pagination: !1,
        columns: [
          { title: "ID", dataIndex: "id" },
          { title: "名称", dataIndex: "name" },
          { title: "类型", dataIndex: "kind", render: (k) => bl(k) },
          { title: "版本", dataIndex: "version" },
          {
            title: "操作",
            key: "actions",
            render: (k, W) => /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => M(W), children: "轮换" }),
              /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void A(W), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Er,
      {
        open: i,
        title: O ? "轮换凭证" : "新建凭证",
        okText: O ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: te,
        onCancel: () => o(!1),
        onOk: () => void de(),
        children: /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "凭证 ID", required: !0, hint: "保存后作为资源引用的键", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "凭证 ID",
              placeholder: "例如：laser-share",
              value: l,
              disabled: O,
              onChange: (k) => d(k.target.value)
            }
          ) }),
          !O && /* @__PURE__ */ u(Q, { label: "凭证名称", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: c,
              onChange: (k) => f(k.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "凭证类型", children: /* @__PURE__ */ u(
            me,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: (k) => v(k),
              options: a.map((k) => ({ value: k, label: bl(k) }))
            }
          ) }),
          p === "api-token" ? /* @__PURE__ */ u(Q, { label: "令牌", children: /* @__PURE__ */ u(
            U.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: G,
              onChange: (k) => w(k.target.value)
            }
          ) }) : /* @__PURE__ */ I(Cr, { children: [
            /* @__PURE__ */ u(Q, { label: "用户名", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (k) => g(k.target.value)
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "密码", children: /* @__PURE__ */ u(
              U.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (k) => x(k.target.value)
              }
            ) }),
            p === "domain-account" && /* @__PURE__ */ u(Q, { label: "域", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: E,
                onChange: (k) => $(k.target.value)
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "凭证内容", hint: "高级：直接提供凭证内容，优先于上面的字段", children: /* @__PURE__ */ u(
            U.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (k) => q(k.target.value)
            }
          ) }),
          K && /* @__PURE__ */ u(F.Text, { type: "danger", children: K })
        ] })
      }
    )
  ] });
}
const CI = 20;
function Ul({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ I(B, { size: 8, children: [
    /* @__PURE__ */ u(R, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ u(
      R,
      {
        size: "small",
        disabled: !r || e >= CI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const Kl = (e, r) => `${e}/page/${r}`, Pp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function SI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [l, d] = _(0), [c, f] = _(null), [p, v] = _(null), [y, g] = _(!1), m = z(async () => {
    try {
      const E = Kl((e == null ? void 0 : e.query) ?? "industrial/execution-center", l), $ = uy(await r.hubQuery(E));
      n($.runs), s($.deliveries);
    } catch (E) {
      f(E instanceof Error ? E.message : String(E));
    }
  }, [e == null ? void 0 : e.query, r, l]);
  Ae(() => {
    m();
  }, [m]);
  const x = z(async (E) => {
    g(!0), f(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: E.id,
        targetId: E.targetId
      }), v(`已提交目标 ${E.targetId} 的重试`), await m();
    } catch ($) {
      f($ instanceof Error ? $.message : String($));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ u(
      Ul,
      {
        page: l,
        hasNext: t.length > 0 || a.length > 0,
        onPage: d
      }
    ),
    c && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: c }),
    p && /* @__PURE__ */ u(Me, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ I(B, { children: [
      /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: i ? t.filter((E) => E.workflowId === i) : t,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(mr, { image: mr.PRESENTED_IMAGE_SIMPLE, description: "还没有运行记录", children: /* @__PURE__ */ u(
          R,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var E;
              return (E = r.navigate) == null ? void 0 : E.call(r, "/industrial/workflows");
            },
            children: "打开采集工作流"
          }
        ) }) },
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (E) => /* @__PURE__ */ u(lr, { color: Pp(E), children: E }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (E) => E ?? "—" },
          { title: "错误", dataIndex: "error", render: (E) => E ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(mr, { image: mr.PRESENTED_IMAGE_SIMPLE, description: "还没有交付记录", children: /* @__PURE__ */ u(
          R,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var E;
              return (E = r.navigate) == null ? void 0 : E.call(r, "/industrial/collections");
            },
            children: "打开采集历史"
          }
        ) }) },
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (E) => /* @__PURE__ */ u(lr, { color: Pp(E), children: E }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (E, $) => $.diagnosis ? /* @__PURE__ */ I(B, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ u(F.Text, { children: $.diagnosis.message }),
              /* @__PURE__ */ u(F.Text, { type: "secondary", children: $.diagnosis.action })
            ] }) : $.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (E, $) => /* @__PURE__ */ I(B, { size: 4, children: [
              /* @__PURE__ */ u(
                R,
                {
                  size: "small",
                  disabled: !$.runId || !$.collectionFileId,
                  onClick: () => {
                    const G = new URLSearchParams({
                      runId: $.runId,
                      fileId: $.collectionFileId
                    });
                    window.location.href = `/industrial/files?${G.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ u(
                R,
                {
                  size: "small",
                  disabled: y || $.status !== "Failed" && $.status !== "Interrupted",
                  onClick: () => void x($),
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
function qI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _(0), [i, o] = _(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [l, d] = _(null), c = z(async () => {
    try {
      n(ly(await r.hubQuery(
        Kl((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      d(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Ae(() => {
    c();
  }, [c]);
  const f = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ u(
    ze,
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
          render: (g, m) => m.diagnosis ? /* @__PURE__ */ I(B, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ u(F.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ u(F.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ u(F.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ u(Ul, { page: a, hasNext: t.length > 0, onPage: s }),
    l && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ I(B, { children: [
      /* @__PURE__ */ u(F.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: f,
        pagination: !1,
        locale: { emptyText: /* @__PURE__ */ u(mr, { image: mr.PRESENTED_IMAGE_SIMPLE, description: "还没有文件处理记录", children: /* @__PURE__ */ u(
          R,
          {
            type: "primary",
            size: "small",
            onClick: () => {
              var y;
              return (y = r.navigate) == null ? void 0 : y.call(r, "/industrial/executions");
            },
            children: "打开执行中心"
          }
        ) }) },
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
const ll = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, EI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function kI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _([]), [l, d] = _(null), [c, f] = _(""), [p, v] = _(""), [y, g] = _(), [m, x] = _(""), [E, $] = _(!0), [G, w] = _(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, q] = _(null), O = z(async () => {
    try {
      n(ll(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(ll(await r.hubQuery("industrial/resources"))), o(ll(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      q(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ae(() => {
    O();
  }, [O]);
  const V = z(() => {
    d({ id: EI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), f(""), v(""), g(void 0), x(""), $(!0), q(null);
  }, []), K = z((N) => {
    d(N), f(N.name), v(N.endpoint), g(N.credentialId ?? void 0), x(N.group ?? ""), $(N.enabled), q(null);
  }, []), j = z(async () => {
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
          credentialId: y ?? null,
          enabled: E,
          group: m.trim() || null
        }), d(null), await O();
      } catch (N) {
        q(N instanceof Error ? N.message : String(N));
      }
    }
  }, [r, y, l, p, E, m, O, c]), te = z(async (N) => {
    q(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await O();
    } catch (Y) {
      q(Y instanceof Error ? Y.message : String(Y));
    }
  }, [r, O]), ne = z(async (N, Y) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: N.id,
        name: N.name,
        endpoint: N.endpoint,
        credentialId: N.credentialId,
        enabled: Y
      }), await O();
    } catch (M) {
      q(M instanceof Error ? M.message : String(M));
    }
  }, [r, O]), be = z(async (N, Y) => {
    q(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: N.id,
        machineId: Y || null
      }), await O();
    } catch (M) {
      q(M instanceof Error ? M.message : String(M));
    }
  }, [r, O]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(B, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ u(R, { type: "primary", onClick: V, children: "新增设备" })
    ] }),
    /* @__PURE__ */ u(F.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: b }),
    G && /* @__PURE__ */ I(B, { children: [
      /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        G
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => w(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ u(
      ze,
      {
        rowKey: "id",
        dataSource: G ? t.filter((N) => N.id === G) : t,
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
              var Y;
              return ((Y = i.find((M) => M.id === N)) == null ? void 0 : Y.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (N, Y) => /* @__PURE__ */ u(
              ft,
              {
                "aria-label": `设备 ${Y.name} 启用`,
                checked: N,
                onChange: (M) => void ne(Y, M)
              }
            )
          },
          { title: "操作", key: "actions", render: (N, Y) => /* @__PURE__ */ I(B, { children: [
            /* @__PURE__ */ u(R, { size: "small", onClick: () => K(Y), children: "编辑" }),
            /* @__PURE__ */ u(
              R,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(Y.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ u(R, { size: "small", danger: !0, onClick: () => void te(Y), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ u(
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
            render: (N, Y) => /* @__PURE__ */ u(
              me,
              {
                "aria-label": `资源 ${Y.name} 的设备`,
                style: { width: 220 },
                showSearch: !0,
                optionFilterProp: "label",
                value: Y.machineId ?? void 0,
                allowClear: !0,
                onChange: (M) => void be(Y, M ?? ""),
                options: t.map((M) => ({ value: M.id, label: M.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Er,
      {
        open: l !== null,
        title: l != null && l.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => d(null),
        onOk: () => void j(),
        children: /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "设备名称", required: !0, children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "设备名称",
              placeholder: "例如：一号机台",
              value: c,
              onChange: (N) => f(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备分组", hint: "用于批量绑定和分组筛选", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "设备分组",
              placeholder: "例如 A车间 / 生产线1",
              value: m,
              onChange: (N) => x(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备地址", hint: "台账地址或 IP，实际连接由资源决定", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "设备凭证", hint: "可选；用于该设备相关的来源资源", children: /* @__PURE__ */ u(
            me,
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
                label: `${N.name} (${bl(N.kind)})`
              }))
            }
          ) })
        ] })
      }
    )
  ] });
}
const Ap = ["filesystem.local", "filesystem.unc"], Op = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function TI({ block: e, ctx: r }) {
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _(""), [l, d] = _(""), [c, f] = _("csv"), [p, v] = _([]), [y, g] = _([]), [m, x] = _(""), [E, $] = _("*.csv"), [G, w] = _("records"), [b, q] = _(""), [O, V] = _(null), [K, j] = _(!1);
  Ae(() => {
    (async () => {
      try {
        const [M, ee, de] = await Promise.all([
          r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
          r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes"),
          r.hubQuery("industrial/file-profiles")
        ]), A = _l(M);
        n(A), s(Kp(ee));
        const k = (de == null ? void 0 : de.data) ?? de;
        g(Array.isArray(k) ? k : []);
        const W = A.filter((re) => Ap.includes(re.type));
        d((re) => {
          var D;
          return re || ((D = W[0]) == null ? void 0 : D.id) || "";
        });
        const qe = A.filter((re) => Op.some((D) => re.type === D.split(".")[1]));
        v((re) => re.length > 0 ? re : qe.length === 1 ? [qe[0].id] : []);
      } catch (M) {
        V(M instanceof Error ? M.message : String(M));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const te = t.filter((M) => Ap.includes(M.type)), ne = t.filter((M) => Op.some((ee) => M.type === ee.split(".")[1])), be = Ar(
    () => new Map(a.map((M) => [M.nodeTypeId, M])),
    [a]
  ), N = z(async () => {
    var M;
    if (!i.trim()) {
      V("请输入任务名称");
      return;
    }
    if (!l) {
      V("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      V("请至少选择一个目标");
      return;
    }
    j(!0), V(null);
    try {
      const ee = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36), de = `quick-${ee}`;
      let A = m;
      A || (A = `quick-profile-${ee}`, await r.hubCommand("industrial/save-file-profile", {
        id: A,
        name: `${i.trim()} 文件配置`,
        fileNamePattern: E.trim() || "*.csv",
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
        table: G.trim() || "records",
        businessGroup: b.trim()
      }));
      const W = `industrial.${t.find((Ce) => Ce.id === l).type}`, qe = `industrial.reader.${c}`, re = (Ce, Le, Qe, ur, je) => ({ id: Ce, type: Le, config: je, x: Qe, y: ur }), D = (Ce, Le) => {
        var je, we;
        const Qe = be.get(fe[Ce]), ur = be.get(fe[Le]);
        return {
          source: Ce,
          sourcePort: ((je = Qe.outputs[0]) == null ? void 0 : je.name) ?? "output",
          target: Le,
          targetPort: ((we = ur.inputs[0]) == null ? void 0 : we.name) ?? "input"
        };
      }, ve = [
        re("src", W, 80, 120, { resourceId: l }),
        re("read", qe, 280, 120, {}),
        ...p.map((Ce, Le) => re(
          `sink${Le + 1}`,
          `industrial.sink.${t.find((Qe) => Qe.id === Ce).type}`,
          500,
          80 + Le * 120,
          { targetResourceId: Ce }
        ))
      ], fe = Object.fromEntries(ve.map((Ce) => [Ce.id, Ce.type])), Fe = [D("src", "read"), ...p.map((Ce, Le) => D("read", `sink${Le + 1}`))], X = {
        ...xt(de),
        name: i.trim(),
        nodes: ve,
        edges: Fe,
        resourceReferences: [l, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", X), await r.hubCommand("industrial/publish-workflow", { workflowId: de }), (M = r.navigate) == null || M.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(de)}&fileProfileId=${encodeURIComponent(A)}`);
    } catch (ee) {
      V(ee instanceof Error ? ee.message : String(ee));
    } finally {
      j(!1);
    }
  }, [
    b,
    r,
    E,
    c,
    be,
    i,
    m,
    t,
    l,
    p,
    G
  ]), Y = (M, ee, de) => /* @__PURE__ */ I("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
    /* @__PURE__ */ u(F.Text, { strong: !0, children: M }),
    de,
    /* @__PURE__ */ u(F.Text, { type: "secondary", style: { fontSize: 12 }, children: ee })
  ] });
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 14, style: { width: "100%" }, children: [
    /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ u(F.Text, { type: "secondary", children: "选择来源、目标和文件匹配规则，自动生成基础文件配置与标准工作流，创建后直接进入绑定页。" }),
    O && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: O }),
    te.length === 0 && /* @__PURE__ */ u(
      Me,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的数据来源",
        description: "先创建本地目录或 Windows UNC 来源资源，再回来创建任务。",
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          var M;
          return (M = r.navigate) == null ? void 0 : M.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    ne.length === 0 && /* @__PURE__ */ u(
      Me,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可用的目标数据库",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          var M;
          return (M = r.navigate) == null ? void 0 : M.call(r, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 12 }, children: [
      Y(
        "任务名称",
        "用于生成工作流和基础文件配置的名称",
        /* @__PURE__ */ u(
          U,
          {
            "aria-label": "任务名称",
            placeholder: "例如：一号线日报采集",
            value: i,
            onChange: (M) => o(M.target.value)
          }
        )
      ),
      Y(
        "数据格式",
        "决定使用哪个读取器",
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "数据格式",
            value: c,
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (M) => {
              f(M), $(M === "excel" ? "*.xlsx" : M === "json" ? "*.json" : "*.csv");
            },
            options: ["csv", "excel", "json"].map((M) => ({ value: M, label: M.toUpperCase() }))
          }
        )
      ),
      Y(
        "数据来源",
        "来源资源必须已创建并启用",
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "数据来源",
            placeholder: "请选择来源资源",
            showSearch: !0,
            optionFilterProp: "label",
            value: l || void 0,
            onChange: (M) => d(M),
            options: te.map((M) => ({ value: M.id, label: `${M.name} (${M.type})` }))
          }
        )
      ),
      Y(
        "文件匹配规则",
        "支持通配符，例如 *.csv、aaa_*.log",
        /* @__PURE__ */ u(
          U,
          {
            "aria-label": "文件匹配规则",
            placeholder: "*.csv",
            value: E,
            onChange: (M) => $(M.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }, children: [
      Y(
        "目标资源",
        "可以同时选择多个目标；每个目标都会收到同一批记录",
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "目标资源 ID 列表",
            mode: "multiple",
            allowClear: !0,
            placeholder: "请选择目标数据库",
            value: p,
            optionFilterProp: "label",
            onChange: (M) => v(M),
            options: ne.map((M) => ({ value: M.id, label: `${M.name} (${M.type})` }))
          }
        )
      ),
      Y(
        "文件配置（可选）",
        "留空时自动创建基础配置；已有映射配置请直接选择",
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "文件配置",
            allowClear: !0,
            placeholder: "自动创建基础配置",
            showSearch: !0,
            optionFilterProp: "label",
            value: m || void 0,
            onChange: (M) => x(M ?? ""),
            options: y.map((M) => ({
              value: M.id,
              label: `${M.name} (v${M.version})`
            }))
          }
        )
      ),
      !m && Y(
        "目标表名",
        "每种格式独立表，例如 t_collector_laser_aaa",
        /* @__PURE__ */ u(
          U,
          {
            "aria-label": "目标表名",
            placeholder: "records",
            value: G,
            onChange: (M) => w(M.target.value)
          }
        )
      ),
      !m && Y(
        "业务分组",
        "写入文件登记表，用于区分不同业务",
        /* @__PURE__ */ u(
          U,
          {
            "aria-label": "业务分组",
            placeholder: "例如：laser",
            value: b,
            onChange: (M) => q(M.target.value)
          }
        )
      )
    ] }),
    /* @__PURE__ */ I(B, { children: [
      /* @__PURE__ */ u(R, { type: "primary", loading: K, onClick: () => void N(), children: "创建并发布" }),
      /* @__PURE__ */ u(F.Text, { type: "secondary", children: "创建后进入绑定页，选择机台即可开始采集。" })
    ] })
  ] });
}
function Np({ value: e, onChange: r, includeFrom: t = !1, testId: n, label: a }) {
  const s = (i, o) => r(e.map((l, d) => d === i ? { ...l, ...o } : l));
  return /* @__PURE__ */ I("div", { "data-testid": n, className: "industrial-kv-editor", children: [
    e.map((i, o) => /* @__PURE__ */ I(B, { wrap: !0, size: 4, children: [
      t && /* @__PURE__ */ u(
        U,
        {
          "aria-label": `${a} 来源 ${o + 1}`,
          placeholder: "来源",
          value: i.from ?? "",
          onChange: (l) => s(o, { from: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        U,
        {
          "aria-label": `${a} 正则 ${o + 1}`,
          placeholder: "正则，命名组用 value",
          value: i.pattern,
          onChange: (l) => s(o, { pattern: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        U,
        {
          "aria-label": `${a} 字段 ${o + 1}`,
          placeholder: "字段名",
          value: i.key,
          onChange: (l) => s(o, { key: l.target.value })
        }
      ),
      /* @__PURE__ */ u(
        me,
        {
          "aria-label": `${a} 必填 ${o + 1}`,
          value: i.required ? "true" : "false",
          options: [{ value: "true", label: "必填" }, { value: "false", label: "可选" }],
          onChange: (l) => s(o, { required: l === "true" })
        }
      ),
      /* @__PURE__ */ u(
        R,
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
    /* @__PURE__ */ I(R, { size: "small", type: "dashed", block: !0, onClick: () => r([...e, { from: "", pattern: "", key: "", required: !0 }]), children: [
      "添加",
      a
    ] }),
    e.some((i) => i.pattern.trim() && !i.key.trim()) && /* @__PURE__ */ u(F.Text, { type: "danger", className: "industrial-editor-error", children: "每条规则都需要字段名" })
  ] });
}
const RI = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, ul = {
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 12
};
function cl({ label: e, hint: r, checked: t, onChange: n }) {
  return /* @__PURE__ */ I("div", { style: { display: "flex", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ u(ft, { "aria-label": e, checked: t, onChange: n }),
    /* @__PURE__ */ I("div", { children: [
      /* @__PURE__ */ u(F.Text, { children: e }),
      /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block", fontSize: 12 }, children: r })
    ] })
  ] });
}
const xI = "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required,directoryPattern,datePattern,flat,metadataRules,table,businessGroup", PI = "daily-csv,示例：每日 CSV,*.csv,csv,,true,utf-8,reading=record_value,reading,,,false,filename|(?<value>\\d{8})|date|false,records,laser", AI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error), n.readAsDataURL(e);
}), Dp = () => ({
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
  const [t, n] = _([]), [a, s] = _(null), [i, o] = _({}), [l, d] = _(""), [c, f] = _([]), [p, v] = _(""), [y, g] = _("0"), [m, x] = _(""), [E, $] = _({}), [G, w] = _([]), [b, q] = _(""), [O, V] = _(null), [K, j] = _(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [te, ne] = _(null), [be, N] = _(null), [Y, M] = _(!1), ee = z(async () => {
    try {
      n(RI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (D) {
      ne(D instanceof Error ? D.message : String(D));
    }
  }, [e == null ? void 0 : e.query, r]);
  Ae(() => {
    ee();
  }, [ee]);
  const de = z(() => {
    const D = `${xI}
${PI}
`, ve = URL.createObjectURL(new Blob(["\uFEFF", D], { type: "text/csv;charset=utf-8" })), fe = document.createElement("a");
    fe.href = ve, fe.download = "file-profile-template.csv", fe.click(), URL.revokeObjectURL(ve);
  }, []), A = z(async (D) => {
    if (D) {
      M(!0), ne(null), N(null);
      try {
        D.name.toLocaleLowerCase().endsWith(".xlsx") ? await r.hubCommand("industrial/import-file-profiles", { xlsx: await AI(D) }) : await r.hubCommand("industrial/import-file-profiles", {
          csv: (await D.text()).replace(/^\uFEFF/, "")
        }), await ee(), N(`已导入 ${D.name}`);
      } catch (ve) {
        ne(ve instanceof Error ? ve.message : String(ve));
      } finally {
        M(!1);
      }
    }
  }, [r, ee]), k = z((D) => {
    const ve = D ? { ...D, targetTable: D.targetTable || "records", businessGroup: D.businessGroup || "" } : Dp();
    s(ve), V(null), o({ ...ve.mapping ?? {} }), d((ve.requiredFields ?? []).join(",")), f((ve.metadataRules ?? []).map((Fe) => ({ ...Fe })));
    const fe = ve.readerOptions;
    v(((fe == null ? void 0 : fe.extensions) ?? []).join(",")), g(String((fe == null ? void 0 : fe.skipLines) ?? 0)), x((fe == null ? void 0 : fe.commentPrefix) ?? ""), $({ ...(fe == null ? void 0 : fe.columnMap) ?? {} }), w(((fe == null ? void 0 : fe.contentMetadataRules) ?? []).map((Fe) => ({ ...Fe }))), ne(null);
  }, []), W = z(() => {
    k({
      ...Dp(),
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
  }, [k]), qe = z(async () => {
    if (a) {
      if (!a.name.trim()) {
        ne("请输入配置名称");
        return;
      }
      ne(null);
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
          } catch (Le) {
            throw new Error(`元数据规则第 ${Ce + 1} 行正则无效：${Le instanceof Error ? Le.message : String(Le)}`);
          }
        });
        const fe = {};
        for (const [X, Ce] of Object.entries(E))
          X.trim() && Ce.trim() && (fe[X.trim()] = Ce.trim());
        const Fe = G.map((X) => ({
          pattern: X.pattern.trim().replace(/\(\?P</g, "(?<"),
          key: X.key.trim(),
          required: X.required
        })).filter((X) => X.pattern && X.key);
        Fe.forEach((X, Ce) => {
          try {
            new RegExp(X.pattern);
          } catch (Le) {
            throw new Error(`内容元数据规则第 ${Ce + 1} 行正则无效：${Le instanceof Error ? Le.message : String(Le)}`);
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
        ne(D instanceof Error ? D.message : String(D));
      }
    }
  }, [
    E,
    m,
    G,
    r,
    a,
    p,
    ee,
    i,
    c,
    l,
    y
  ]), re = z(async () => {
    if (a) {
      ne(null), V(null);
      try {
        const D = G.map((fe) => ({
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
          columnMap: E,
          contentMetadataRules: D
        }), V(await r.hubQuery(`industrial/preview-result/${ve}`));
      } catch (D) {
        ne(D instanceof Error ? D.message : String(D));
      }
    }
  }, [E, m, G, r, a, b, y]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(B, { style: { width: "100%", justifyContent: "space-between" }, wrap: !0, children: [
      /* @__PURE__ */ u(F.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { onClick: W, children: "示例配置" }),
        /* @__PURE__ */ u(R, { onClick: de, children: "下载 CSV 模板" }),
        /* @__PURE__ */ u(
          at,
          {
            accept: ".csv,.xlsx",
            showUploadList: !1,
            "aria-label": "导入文件配置",
            beforeUpload: (D) => (A(D), !1),
            children: /* @__PURE__ */ u(R, { loading: Y, children: "导入配置" })
          }
        ),
        /* @__PURE__ */ u(R, { type: "primary", onClick: () => k(), children: "新建文件配置" })
      ] })
    ] }),
    /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block" }, children: "支持 CSV / Excel 批量导入；模板含一行可保存的示例。也可以点“示例配置”直接查看推荐填法。" }),
    te && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: te }),
    be && /* @__PURE__ */ u(
      Me,
      {
        type: "success",
        showIcon: !0,
        closable: !0,
        message: be,
        onClose: () => N(null)
      }
    ),
    K && /* @__PURE__ */ I(B, { children: [
      /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        K
      ] }),
      /* @__PURE__ */ u(R, { size: "small", onClick: () => j(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ u(
      ze,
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
          { title: "操作", key: "actions", render: (D, ve) => /* @__PURE__ */ u(R, { size: "small", onClick: () => k(ve), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ u(
      Er,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        width: 900,
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void qe(),
        styles: { body: { maxHeight: "72vh", overflowY: "auto", paddingRight: 8 } },
        children: a && /* @__PURE__ */ I(B, { direction: "vertical", size: 16, style: { width: "100%" }, children: [
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: "0 0 8px" }, children: "基本信息" }),
            /* @__PURE__ */ I("div", { style: ul, children: [
              /* @__PURE__ */ u(Q, { label: "配置名称", required: !0, children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "配置名称",
                  placeholder: "例如：一号线日报 CSV",
                  value: a.name,
                  onChange: (D) => s({ ...a, name: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "文件格式", hint: "选择用哪个读取器解析文件", children: /* @__PURE__ */ u(
                me,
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
              /* @__PURE__ */ u(Q, { label: "文件匹配规则", hint: "支持通配符，例如 *.csv、*.log", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "文件匹配规则",
                  placeholder: "*.csv",
                  value: a.fileNamePattern,
                  onChange: (D) => s({ ...a, fileNamePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "分隔符", hint: "CSV 使用；制表符可填 \\t", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "分隔符",
                  placeholder: ",",
                  value: a.delimiter,
                  onChange: (D) => s({ ...a, delimiter: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "编码", hint: "一般保持 utf-8", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "编码",
                  placeholder: "utf-8",
                  value: a.encoding,
                  onChange: (D) => s({ ...a, encoding: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "目标表名", hint: "每种格式一张表，例如 laser_aaa、laser_sinsyuku", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "目标表名",
                  placeholder: "records",
                  value: a.targetTable,
                  onChange: (D) => s({ ...a, targetTable: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "业务分组", hint: "写入文件登记表，用于区分不同业务，例如 laser", children: /* @__PURE__ */ u(
                U,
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
                cl,
                {
                  label: "首行为表头",
                  hint: "关闭后按 Column1、Column2 读取",
                  checked: a.hasHeader,
                  onChange: (D) => s({ ...a, hasHeader: D })
                }
              ),
              /* @__PURE__ */ u(
                cl,
                {
                  label: "单文件模式",
                  hint: "只处理匹配到的单个文件",
                  checked: a.flat,
                  onChange: (D) => s({ ...a, flat: D })
                }
              ),
              /* @__PURE__ */ u(
                cl,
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
            /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: "0 0 8px" }, children: "文件定位" }),
            /* @__PURE__ */ I("div", { style: ul, children: [
              /* @__PURE__ */ u(Q, { label: "日期目录模板", hint: "留空则递归扫描来源目录", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "日期目录模板",
                  placeholder: "YYYY-MM-DD",
                  value: a.directoryPattern,
                  onChange: (D) => s({ ...a, directoryPattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "日期文件模板", hint: "留空则按文件名中的日期解析", children: /* @__PURE__ */ u(
                U,
                {
                  "aria-label": "日期文件模板",
                  placeholder: "yyyyMMdd-*.csv",
                  value: a.datePattern,
                  onChange: (D) => s({ ...a, datePattern: D.target.value })
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "扩展名", hint: "额外识别的扩展名，逗号分隔；例如 .log,.txt", full: !0, children: /* @__PURE__ */ u(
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
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: "0 0 8px" }, children: "解析与字段映射" }),
            /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "字段映射", hint: "左边填目标字段，右边填文件中的来源字段", children: /* @__PURE__ */ u(
                gl,
                {
                  value: i,
                  onChange: o,
                  testId: "profile-mapping",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) }),
              /* @__PURE__ */ I("div", { style: ul, children: [
                /* @__PURE__ */ u(Q, { label: "必填字段", hint: "逗号或分号分隔；缺失时该文件失败", children: /* @__PURE__ */ u(
                  U,
                  {
                    "aria-label": "必填字段",
                    placeholder: "reading,shift",
                    value: l,
                    onChange: (D) => d(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "跳过行数", hint: "跳过文件头部的说明行", children: /* @__PURE__ */ u(
                  U,
                  {
                    "aria-label": "跳过行数",
                    placeholder: "0",
                    value: y,
                    onChange: (D) => g(D.target.value)
                  }
                ) }),
                /* @__PURE__ */ u(Q, { label: "注释前缀", hint: "以此前缀开头的行会被忽略", children: /* @__PURE__ */ u(
                  U,
                  {
                    "aria-label": "注释前缀",
                    placeholder: "#",
                    value: m,
                    onChange: (D) => x(D.target.value)
                  }
                ) })
              ] }),
              /* @__PURE__ */ u(Q, { label: "无表头列映射", hint: "没有表头时，把 Column1、Column2 映射到业务字段", children: /* @__PURE__ */ u(
                gl,
                {
                  value: E,
                  onChange: $,
                  testId: "profile-column-map",
                  valueOptions: (O == null ? void 0 : O.columns) ?? []
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: "0 0 8px" }, children: "元数据规则" }),
            /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(Q, { label: "路径 / 文件名元数据", hint: "从目录或文件名中提取日期、工单号等", children: /* @__PURE__ */ u(
                Np,
                {
                  label: "元数据规则",
                  includeFrom: !0,
                  value: c,
                  onChange: f,
                  testId: "profile-metadata-rules"
                }
              ) }),
              /* @__PURE__ */ u(Q, { label: "内容元数据", hint: "从文件内容行中提取元数据", children: /* @__PURE__ */ u(
                Np,
                {
                  label: "内容元数据规则",
                  value: G,
                  onChange: w,
                  testId: "profile-content-rules"
                }
              ) })
            ] })
          ] }),
          /* @__PURE__ */ I("div", { children: [
            /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: "0 0 8px" }, children: "试解析样本" }),
            /* @__PURE__ */ I(B, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
              /* @__PURE__ */ u(F.Text, { type: "secondary", children: "粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
              /* @__PURE__ */ u(
                U.TextArea,
                {
                  "aria-label": "文件样本",
                  rows: 3,
                  placeholder: "粘贴 CSV / log / txt 样本",
                  value: b,
                  onChange: (D) => q(D.target.value)
                }
              ),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void re(), children: "试解析样本" }),
              O && /* @__PURE__ */ I("div", { "data-testid": "profile-trial-result", children: [
                /* @__PURE__ */ I(B, { wrap: !0, children: [
                  /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
                    "前 20 行中解析 ",
                    O.count,
                    " 行，告警 ",
                    O.warnings
                  ] }),
                  /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
                    "推荐列：",
                    (O.columns ?? []).join("、") || "未识别"
                  ] }),
                  O.detectedHasHeader !== a.hasHeader && /* @__PURE__ */ u(R, { size: "small", onClick: () => s({ ...a, hasHeader: !!O.detectedHasHeader }), children: "采用推荐表头" })
                ] }),
                /* @__PURE__ */ u(
                  ze,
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
const tt = (e) => {
  const r = We(e);
  return Array.isArray(r) ? r : [];
}, NI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Mp = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function DI({ block: e, ctx: r }) {
  var Yl, Jl, Xl, Zl, eu, ru, tu, nu, au, iu, su, ou, lu, uu, cu, du, fu;
  const [t, n] = _([]), [a, s] = _([]), [i, o] = _([]), [l, d] = _([]), [c, f] = _([]), [p, v] = _([]), [y, g] = _([]), [m, x] = _(), [E, $] = _(1), [G, w] = _("resource-{machine}"), [b, q] = _([]), [O, V] = _(""), [K, j] = _(""), [te, ne] = _(null), [be, N] = _(""), [Y, M] = _(""), [ee, de] = _(null), [A, k] = _("manual"), [W, qe] = _(""), [re, D] = _(""), [ve, fe] = _(""), [Fe, X] = _(""), [Ce, Le] = _(""), [Qe, ur] = _(""), [je, we] = _(null), [ar, ye] = _(null), [Ve, Ye] = _(null), [Pe, ir] = _(1), [he, Re] = _(0), [sr, hr] = _(""), [$r, Fr] = _(0), [ae, oe] = _(null), [He, yr] = _(null), [_r, Je] = _(""), [Xe, wt] = _(""), [xr, tn] = _(), [Lr, nn] = _(""), [et, an] = _("设备维护"), [_t, pe] = _(null), [rr, ke] = _(!1), Vr = Ke(null), Oe = z(async () => {
    try {
      const h = sr.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : Kl((e == null ? void 0 : e.query) ?? "industrial/bindings", $r);
      n(tt(await r.hubQuery(h)));
      const P = tt(await r.hubQuery("industrial/machines"));
      s(P), v((H) => H.filter((Z) => P.some((Ne) => Ne.id === Z))), o(tt(await r.hubQuery("industrial/file-profiles"))), d(tt(await r.hubQuery("industrial/workflows"))), f(tt(await r.hubQuery("industrial/resources")));
      try {
        de(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, $r, r, sr]);
  Ae(() => {
    Oe();
  }, [Oe]), Ae(() => {
    const h = new URLSearchParams(window.location.search), P = h.get("workflowId");
    P && x(P);
    const H = h.get("fileProfileId");
    H && g([H]);
    const Z = h.get("machineId");
    Z && v((Ne) => Ne.includes(Z) ? Ne : [...Ne, Z]);
  }, []);
  const Ze = (h, P) => `${h}:${P}`, S = Ar(
    () => p.flatMap((h) => y.map((P) => Ze(h, P))),
    [p, y]
  ), T = Ar(
    () => new Set(Qe.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [Qe]
  ), J = Ar(
    () => new Set(S.filter((h) => !T.has(h))),
    [S, T]
  ), le = Ar(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ie = Ar(
    () => a.filter((h) => p.includes(h.id) && (!Xe || h.group === Xe)),
    [Xe, p, a]
  ), se = z((h) => {
    const P = [...T].filter((Z) => !S.includes(Z)), H = S.filter((Z) => !h.has(Z));
    ur([.../* @__PURE__ */ new Set([...P, ...H])].join(","));
  }, [S, T]), Ue = z((h, P) => {
    const H = new Set(J), Z = Ze(h, P);
    H.has(Z) ? H.delete(Z) : H.add(Z), se(H);
  }, [J, se]), Se = z((h) => {
    const P = new Set(J), H = y.every((Z) => P.has(Ze(h, Z)));
    for (const Z of y)
      H ? P.delete(Ze(h, Z)) : P.add(Ze(h, Z));
    se(P);
  }, [y, J, se]), Ie = z((h) => {
    const P = new Set(J), H = ie.every((Z) => P.has(Ze(Z.id, h)));
    for (const Z of ie)
      H ? P.delete(Ze(Z.id, h)) : P.add(Ze(Z.id, h));
    se(P);
  }, [J, se, ie]), xe = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, cr = z((h) => {
    oe({ ...h }), Je(Object.entries(h.parameters ?? {}).map(([P, H]) => `${P}=${H}`).join(";")), pe(null);
  }, []), fv = z(async () => {
    var h, P, H, Z, Ne;
    if (ae) {
      ke(!0), pe(null);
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
          cron: ((P = ae.trigger) == null ? void 0 : P.cron) ?? null,
          eventName: ((H = ae.trigger) == null ? void 0 : H.eventName) ?? null,
          timezone: ((Ne = (Z = ae.trigger) == null ? void 0 : Z.config) == null ? void 0 : Ne.timezone) ?? null,
          parameters: Object.fromEntries(_r.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: ae.enabled
        }), oe(null), await Oe();
      } catch (ue) {
        pe(ue instanceof Error ? ue.message : String(ue));
      } finally {
        ke(!1);
      }
    }
  }, [_r, r, ae, Oe]), Vl = z(async (h) => {
    if (!xr || !/^\d{4}-\d{2}-\d{2}$/.test(Lr)) {
      pe("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    ke(!0), pe(null);
    try {
      await r.hubCommand(h, {
        bindingId: xr,
        date: Lr,
        reason: et
      }), await Oe();
    } catch (P) {
      pe(P instanceof Error ? P.message : String(P));
    } finally {
      ke(!1);
    }
  }, [r, Oe, xr, Lr, et]), Hl = () => {
    if (A !== "schedule") return null;
    const h = W.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      re.trim() && new Intl.DateTimeFormat("en-US", { timeZone: re.trim() });
    } catch {
      return `无效的时区：${re}`;
    }
    return null;
  }, It = z(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: E,
    sourceResourcePattern: G,
    targetResourceIds: b,
    triggerKind: A,
    cron: W || null,
    timezone: re || null,
    parameters: Object.fromEntries(Ce.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: Qe.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...J].map((h) => {
      const [P, H] = h.split(":");
      return { machineId: P, fileProfileId: H };
    })
  }), [
    W,
    Qe,
    p,
    y,
    Ce,
    J,
    G,
    b,
    re,
    A,
    E,
    m
  ]), Ct = z(async (h, P = !1) => {
    var ue;
    const H = JSON.stringify(h);
    if (P && ((ue = Vr.current) == null ? void 0 : ue.signature) === H)
      return we(Vr.current.report), Vr.current.report;
    const Z = xe();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Z });
    const Ne = await r.hubQuery(`industrial/preview-result/${Z}`);
    return Vr.current = { signature: H, report: Ne }, we(Ne), Ne;
  }, [r]), hv = z(async () => {
    var H, Z, Ne;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      pe("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = Hl();
    if (h) {
      pe(h);
      return;
    }
    const P = It();
    ke(!0), pe(null);
    try {
      const ue = await Ct(P, !0);
      if ((((H = ue == null ? void 0 : ue.errors) == null ? void 0 : H.length) ?? 0) > 0 || (((Z = ue == null ? void 0 : ue.missing) == null ? void 0 : Z.length) ?? 0) > 0 || (((Ne = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Ne.length) ?? 0) > 0) {
        pe("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        pe("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      yr({ payload: P, report: ue });
    } catch (ue) {
      pe(ue instanceof Error ? ue.message : String(ue));
    } finally {
      ke(!1);
    }
  }, [It, p, y, Ct, b, m]), pv = z(async () => {
    if (He) {
      ke(!0), pe(null);
      try {
        await r.hubCommand("industrial/create-combinations", He.payload), yr(null), await Oe();
      } catch (h) {
        pe(h instanceof Error ? h.message : String(h));
      } finally {
        ke(!1);
      }
    }
  }, [r, Oe, He]), gv = z(async (h, P) => {
    ke(!0), pe(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: P }), await Oe();
    } catch (H) {
      pe(H instanceof Error ? H.message : String(H));
    } finally {
      ke(!1);
    }
  }, [r, Oe]), Wl = z(async (h, P) => {
    ke(!0), pe(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: P
      }), de(await r.hubQuery("industrial/binding-status"));
    } catch (H) {
      pe(H instanceof Error ? H.message : String(H));
    } finally {
      ke(!1);
    }
  }, [r]), vv = z(async () => {
    ke(!0), pe(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: ve }), fe(""), await Oe();
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Oe, ve]), yv = z(async () => {
    ke(!0), pe(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: Fe }), X(""), await Oe();
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Oe, Fe]), sn = z(async (h, P) => {
    if (P) {
      ke(!0), pe(null);
      try {
        const H = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(H, { xlsx: await NI(P) }), await Oe();
      } catch (H) {
        pe(H instanceof Error ? H.message : String(H));
      } finally {
        ke(!1);
      }
    }
  }, [r, Oe]), mv = z(async () => {
    const h = Hl();
    if (h) {
      pe(h);
      return;
    }
    ke(!0), pe(null);
    try {
      await Ct(It(), !0);
    } catch (P) {
      pe(P instanceof Error ? P.message : String(P));
    } finally {
      ke(!1);
    }
  }, [It, Ct]), bv = z(async () => {
    ke(!0), pe(null);
    try {
      const h = xe();
      await r.hubCommand("industrial/preview-import", { csv: Fe, requestId: h }), ye(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Fe]), wv = z(async () => {
    ke(!0), pe(null);
    try {
      const h = t.filter((P) => P.workflowId === m).map((P) => P.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Pe }), await Oe();
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [t, r, Oe, Pe, m]), _v = z(async () => {
    ke(!0), pe(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: O }), V(""), await Oe();
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, O, Oe]), Iv = z(async () => {
    pe(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), P = (h == null ? void 0 : h.data) ?? h, H = JSON.stringify(P, null, 2);
      j(H), ne(P);
      const Z = new Blob([H], { type: "application/json" }), Ne = window.URL.createObjectURL(Z), ue = document.createElement("a");
      ue.href = Ne, ue.download = `gocordis-industrial-config-v${(P == null ? void 0 : P.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Ne);
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    }
  }, [r]), Ql = (h) => {
    const P = {};
    for (const H of h.split(/[\n,;]/)) {
      const [Z, Ne] = H.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      Z && Ne && (P[Z] = Ne);
    }
    return P;
  }, Cv = z(async (h) => {
    if (h) {
      pe(null);
      try {
        const P = await h.text();
        j(P), ne(JSON.parse(P));
      } catch (P) {
        pe(P instanceof Error ? P.message : String(P));
      }
    }
  }, []), Sv = z(async () => {
    ke(!0), pe(null), Ye(null);
    try {
      const h = JSON.parse(K), P = Ql(be), H = Ql(Y);
      Object.keys(P).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...P }), Object.keys(H).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...H });
      const Z = xe();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Z }), Ye(await r.hubQuery(`industrial/preview-result/${Z}`)), await Oe();
    } catch (h) {
      pe(h instanceof Error ? h.message : String(h));
    } finally {
      ke(!1);
    }
  }, [r, Y, Oe, K, be]);
  return /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ I(F.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ u(R, { type: "link", href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    _t && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: _t }),
    /* @__PURE__ */ I(B, { wrap: !0, children: [
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: he === 0 ? "primary" : "default",
          onClick: () => Re(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: he === 1 ? "primary" : "default",
          onClick: () => Re(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: he === 3 ? "primary" : "default",
          onClick: () => Re(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: he === 2 ? "primary" : "default",
          onClick: () => Re(2),
          children: "4 已建立绑定"
        }
      ),
      /* @__PURE__ */ u(
        R,
        {
          size: "small",
          type: he === 4 ? "primary" : "default",
          onClick: () => Re(4),
          children: "业务日期"
        }
      )
    ] }),
    /* @__PURE__ */ I("div", { hidden: he !== 0, children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => {
              x(h);
              const P = l.find((H) => H.workflowId === h);
              P && $(Number(P.version) || 1);
            },
            options: l.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ u(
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
        /* @__PURE__ */ u(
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
      /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block" }, children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ I(F.Text, { type: "secondary", style: { display: "block" }, children: [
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
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block" }, children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Xe || void 0,
            style: { width: 200 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => wt(h ?? ""),
            options: le.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ u(R, { size: "small", disabled: !Xe, onClick: () => wt(""), children: "清除分组" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => se(new Set(S)), children: "全选关系" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => se(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ u("div", { "data-testid": "binding-relation-matrix", children: /* @__PURE__ */ u(
        ze,
        {
          size: "small",
          bordered: !0,
          rowKey: "id",
          pagination: !1,
          dataSource: ie,
          scroll: { x: "max-content" },
          onRow: (h) => ({ "data-testid": `relation-row-${h.id}` }),
          columns: [
            {
              title: "设备 / 格式",
              key: "machine",
              width: 260,
              render: (h, P) => /* @__PURE__ */ I(B, { size: 4, children: [
                /* @__PURE__ */ u(
                  R,
                  {
                    size: "small",
                    type: "text",
                    "aria-label": `${P.name} 整行切换`,
                    onClick: () => Se(P.id),
                    children: "整行"
                  }
                ),
                /* @__PURE__ */ u("span", { children: P.name }),
                /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
                  "(",
                  P.group || "未分组",
                  ")"
                ] })
              ] })
            },
            ...y.map((h) => {
              var P, H;
              return {
                key: h,
                align: "center",
                title: /* @__PURE__ */ I(B, { direction: "vertical", size: 2, children: [
                  /* @__PURE__ */ u(
                    hu,
                    {
                      "aria-label": `全选文件格式 ${((P = i.find((Z) => Z.id === h)) == null ? void 0 : P.name) ?? h}`,
                      checked: ie.length > 0 && ie.every((Z) => J.has(Ze(Z.id, h))),
                      indeterminate: ie.some((Z) => J.has(Ze(Z.id, h))) && !ie.every((Z) => J.has(Ze(Z.id, h))),
                      onChange: () => Ie(h)
                    }
                  ),
                  /* @__PURE__ */ u("span", { children: ((H = i.find((Z) => Z.id === h)) == null ? void 0 : H.name) ?? h })
                ] }),
                render: (Z, Ne) => {
                  var ue;
                  return /* @__PURE__ */ u(
                    hu,
                    {
                      "aria-label": `${Ne.name} 使用 ${((ue = i.find((qv) => qv.id === h)) == null ? void 0 : ue.name) ?? h}`,
                      checked: J.has(Ze(Ne.id, h)),
                      onChange: () => Ue(Ne.id, h)
                    }
                  );
                }
              };
            })
          ]
        }
      ) }),
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ u(pu, { size: "small", items: [{
        key: "advanced-ids",
        label: "高级：原始 ID 与批量字段（兼容/粘贴）",
        children: /* @__PURE__ */ I(B, { wrap: !0, children: [
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: m ?? "",
              onChange: (h) => x(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            Hr,
            {
              "aria-label": "模板版本",
              min: 1,
              value: E,
              onChange: (h) => $(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => g(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => q(h.target.value.split(",").map((P) => P.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ u(
            me,
            {
              "aria-label": "绑定触发策略",
              style: { width: 120 },
              value: A,
              showSearch: !0,
              optionFilterProp: "label",
              onChange: k,
              options: [{ value: "manual", label: "手动" }, { value: "schedule", label: "定时" }]
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: W,
              onChange: (h) => qe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: re,
              onChange: (h) => D(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: G,
              onChange: (h) => w(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Ce,
              onChange: (h) => Le(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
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
    /* @__PURE__ */ I("div", { hidden: he !== 1, children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          ur([...T].filter((h) => !S.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(R, { type: "primary", loading: rr, onClick: () => void hv(), children: "生成绑定" }),
        /* @__PURE__ */ u(R, { loading: rr, onClick: () => void mv(), children: "预览绑定" })
      ] }),
      je && /* @__PURE__ */ u(
        Me,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${je.total} 组合，创建 ${je.create}`,
          description: `冲突 ${((Yl = je.conflicts) == null ? void 0 : Yl.length) ?? 0}；缺失 ${((Jl = je.missing) == null ? void 0 : Jl.length) ?? 0}；错误 ${((Xl = je.errors) == null ? void 0 : Xl.length) ?? 0}`
        }
      ),
      ((Zl = je == null ? void 0 : je.items) == null ? void 0 : Zl.length) > 0 && /* @__PURE__ */ u(
        ze,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: je.items,
          columns: Mp
        }
      ),
      ar && /* @__PURE__ */ u(
        Me,
        {
          type: (eu = ar.errors) != null && eu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${ar.valid ?? 0}/${ar.total ?? 0} 行有效`,
          description: (ar.errors ?? []).map((h, P) => /* @__PURE__ */ I("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, P))
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { hidden: he !== 2, children: /* @__PURE__ */ I(B, { wrap: !0, children: [
      /* @__PURE__ */ u(
        Hr,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Pe,
          onChange: (h) => ir(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ u(R, { loading: rr, onClick: () => void wv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ I("div", { hidden: he !== 3, children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ u(
        U.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: O,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => V(h.target.value)
        }
      ),
      /* @__PURE__ */ u(R, { loading: rr, onClick: () => void _v(), children: "导入机台" }),
      /* @__PURE__ */ u(pu, { size: "small", items: [{
        key: "advanced-imports",
        label: "更多批量导入：文件格式、采集绑定、Excel 与配置包",
        children: /* @__PURE__ */ I(B, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            U.TextArea,
            {
              "aria-label": "文件配置 CSV",
              rows: 3,
              value: ve,
              placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
              onChange: (h) => fe(h.target.value)
            }
          ),
          /* @__PURE__ */ u(R, { loading: rr, onClick: () => void vv(), children: "导入文件配置" }),
          /* @__PURE__ */ u(
            U.TextArea,
            {
              "aria-label": "绑定 CSV",
              rows: 3,
              value: Fe,
              placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
              onChange: (h) => X(h.target.value)
            }
          ),
          /* @__PURE__ */ u(R, { loading: rr, onClick: () => void bv(), children: "预览导入" }),
          /* @__PURE__ */ u(R, { loading: rr, onClick: () => void yv(), children: "导入采集绑定" }),
          /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
          /* @__PURE__ */ I(B, { wrap: !0, children: [
            /* @__PURE__ */ u(
              at,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "机台 Excel 文件",
                beforeUpload: (h) => (sn("machines", h), !1),
                children: /* @__PURE__ */ u(R, { children: "机台 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              at,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "文件配置 Excel 文件",
                beforeUpload: (h) => (sn("profiles", h), !1),
                children: /* @__PURE__ */ u(R, { children: "文件配置 Excel" })
              }
            ),
            /* @__PURE__ */ u(
              at,
              {
                accept: ".xlsx",
                showUploadList: !1,
                "aria-label": "绑定 Excel 文件",
                beforeUpload: (h) => (sn("bindings", h), !1),
                children: /* @__PURE__ */ u(R, { children: "采集绑定 Excel" })
              }
            )
          ] }),
          /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
          /* @__PURE__ */ I(B, { wrap: !0, children: [
            /* @__PURE__ */ u(R, { onClick: () => void Iv(), children: "导出配置" }),
            /* @__PURE__ */ u(R, { loading: rr, onClick: () => void Sv(), children: "导入配置" }),
            /* @__PURE__ */ u(
              at,
              {
                accept: ".json,application/json",
                showUploadList: !1,
                "aria-label": "上传配置文件",
                beforeUpload: (h) => (Cv(h), !1),
                children: /* @__PURE__ */ u(R, { children: "上传配置文件" })
              }
            )
          ] }),
          Ve && /* @__PURE__ */ u(
            Me,
            {
              type: "warning",
              showIcon: !0,
              "data-testid": "config-import-report",
              message: `配置导入：工作流 ${Ve.workflows ?? 0} · 机台 ${Ve.machines ?? 0} · 资源 ${Ve.resources ?? 0} · 绑定 ${Ve.bindings ?? 0}`,
              description: Ve.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Ve.message
            }
          ),
          (te == null ? void 0 : te.dependencies) && /* @__PURE__ */ u(
            Me,
            {
              type: "info",
              showIcon: !0,
              "data-testid": "package-dependencies",
              message: `配置包 v${te.formatVersion ?? 1} · ${te.dependencies.length} 项依赖`,
              description: te.dependencies.map((h, P) => /* @__PURE__ */ I("div", { children: [
                h.kind,
                ": ",
                h.id,
                h.version ? ` @ ${h.version}` : ""
              ] }, P))
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "资源 ID 映射",
              placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
              value: be,
              onChange: (h) => N(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            U,
            {
              "aria-label": "凭证别名映射",
              placeholder: "旧凭证ID=新凭证ID",
              value: Y,
              onChange: (h) => M(h.target.value)
            }
          ),
          /* @__PURE__ */ u(
            U.TextArea,
            {
              "aria-label": "配置包",
              rows: 5,
              value: K,
              placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
              onChange: (h) => j(h.target.value)
            }
          )
        ] })
      }] })
    ] }),
    /* @__PURE__ */ I("div", { hidden: he !== 2, children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((ru = ee == null ? void 0 : ee.runs) == null ? void 0 : ru.length) ?? 0,
        " 次运行， 失败交付 ",
        ((ee == null ? void 0 : ee.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ u(
        Ul,
        {
          page: $r,
          hasNext: !sr.trim() && t.length > 0,
          onPage: Fr
        }
      ),
      /* @__PURE__ */ u(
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
      /* @__PURE__ */ u(
        ze,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const P = sr.trim().toLocaleLowerCase();
            return P ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([H, Z]) => [H, String(Z)]),
              h.enabled ? "恢复" : "暂停"
            ].some((H) => String(H ?? "").toLocaleLowerCase().includes(P)) : !0;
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
            { title: "运行参数", key: "parameters", render: (h, P) => /* @__PURE__ */ u("span", { "data-testid": `binding-parameters-${P.id}`, children: Object.entries(P.parameters ?? {}).map(([H, Z]) => `${H}=${Z}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, P) => /* @__PURE__ */ I(B, { children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => cr(P), children: "编辑" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void gv(P, !P.enabled), children: P.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void Wl(P, 7), children: "补采 7 天" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => void Wl(P, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, P) => /* @__PURE__ */ I(B, { size: 2, children: [
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(P.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(P.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ u(R, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(P.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, P) => {
              const H = ((ee == null ? void 0 : ee.runs) ?? []).filter((Z) => Z.workflowId === P.workflowId);
              return /* @__PURE__ */ u(F.Text, { style: { fontSize: 11 }, children: H.length ? `最近运行 ${H[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ u(
      Er,
      {
        open: He !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => yr(null),
        onOk: () => void pv(),
        width: 880,
        confirmLoading: rr,
        children: He && /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(
            Me,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((tu = He.report) == null ? void 0 : tu.create) ?? 0} 条绑定，共 ${((nu = He.report) == null ? void 0 : nu.total) ?? 0} 个组合`,
              description: `冲突 ${((iu = (au = He.report) == null ? void 0 : au.conflicts) == null ? void 0 : iu.length) ?? 0}；缺失 ${((ou = (su = He.report) == null ? void 0 : su.missing) == null ? void 0 : ou.length) ?? 0}；错误 ${((uu = (lu = He.report) == null ? void 0 : lu.errors) == null ? void 0 : uu.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ u(
            ze,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((cu = He.report) == null ? void 0 : cu.items) ?? [],
              columns: Mp
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ u(
      Er,
      {
        open: ae !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => oe(null),
        onOk: () => void fv(),
        width: 720,
        confirmLoading: rr,
        children: ae && /* @__PURE__ */ I(B, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ u(Q, { label: "绑定名称", required: !0, children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "绑定名称",
              value: ae.name ?? "",
              onChange: (h) => oe({ ...ae, name: h.target.value })
            }
          ) }),
          /* @__PURE__ */ I(B, { children: [
            /* @__PURE__ */ u(Q, { label: "工作流", children: /* @__PURE__ */ u(
              me,
              {
                "aria-label": "编辑工作流",
                value: ae.workflowId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => oe({ ...ae, workflowId: h }),
                options: l.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "工作流版本", children: /* @__PURE__ */ u(
              Hr,
              {
                "aria-label": "编辑工作流版本",
                min: 1,
                value: Number(ae.workflowVersion) || 1,
                onChange: (h) => oe({
                  ...ae,
                  workflowVersion: Number(h) || 1
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "机台", children: /* @__PURE__ */ u(
            me,
            {
              "aria-label": "编辑机台",
              value: ae.machineId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ae, machineId: h })
            }
          ) }),
          /* @__PURE__ */ I(B, { children: [
            /* @__PURE__ */ u(Q, { label: "文件配置", children: /* @__PURE__ */ u(
              me,
              {
                "aria-label": "编辑文件格式",
                value: ae.fileProfileId || void 0,
                showSearch: !0,
                optionFilterProp: "label",
                options: i.map((h) => ({ value: h.id, label: h.name })),
                onChange: (h) => oe({ ...ae, fileProfileId: h })
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "格式版本锁定", hint: "0 表示跟随当前版本", children: /* @__PURE__ */ u(
              Hr,
              {
                "aria-label": "文件格式版本锁定",
                min: 0,
                value: Number(ae.fileProfileVersion) || 0,
                onChange: (h) => oe({
                  ...ae,
                  fileProfileVersion: Number(h) || 0
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "来源资源", children: /* @__PURE__ */ u(
            me,
            {
              "aria-label": "编辑来源资源",
              value: ae.sourceResourceId || void 0,
              showSearch: !0,
              optionFilterProp: "label",
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ae, sourceResourceId: h })
            }
          ) }),
          /* @__PURE__ */ u(Q, { label: "目标资源", hint: "同一批记录可以交付到多个目标", children: /* @__PURE__ */ u(
            me,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              optionFilterProp: "label",
              value: ae.targetResourceIds ?? [],
              options: c.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => oe({ ...ae, targetResourceIds: h })
            }
          ) }),
          /* @__PURE__ */ I(B, { children: [
            /* @__PURE__ */ u(Q, { label: "触发策略", children: /* @__PURE__ */ u(
              me,
              {
                "aria-label": "编辑触发策略",
                value: ((du = ae.trigger) == null ? void 0 : du.kind) ?? "manual",
                showSearch: !0,
                optionFilterProp: "label",
                onChange: (h) => oe({
                  ...ae,
                  trigger: { ...ae.trigger, kind: h }
                }),
                options: [
                  { value: "manual", label: "手动" },
                  { value: "schedule", label: "定时" },
                  { value: "event", label: "事件" },
                  { value: "file", label: "监听文件" }
                ]
              }
            ) }),
            /* @__PURE__ */ u(Q, { label: "Cron", children: /* @__PURE__ */ u(
              U,
              {
                "aria-label": "编辑 Cron",
                value: ((fu = ae.trigger) == null ? void 0 : fu.cron) ?? "",
                placeholder: "定时策略的 cron",
                onChange: (h) => oe({
                  ...ae,
                  trigger: { ...ae.trigger, cron: h.target.value || null }
                })
              }
            ) })
          ] }),
          /* @__PURE__ */ u(Q, { label: "运行参数", hint: "key=value，多个用分号分隔", children: /* @__PURE__ */ u(
            U,
            {
              "aria-label": "编辑运行参数",
              value: _r,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Je(h.target.value)
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ I("div", { hidden: he !== 4, children: [
      /* @__PURE__ */ u(F.Title, { level: 5, style: { margin: 0 }, children: "维护与重开日期" }),
      /* @__PURE__ */ u(F.Text, { type: "secondary", style: { display: "block" }, children: "机台停机或上游没有文件时，把该业务日标记为维护而不是失败；迟到文件到达后可重开该日期。" }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(Q, { label: "绑定", children: /* @__PURE__ */ u(
          me,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定",
            value: xr,
            style: { minWidth: 220 },
            showSearch: !0,
            optionFilterProp: "label",
            onChange: (h) => tn(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "业务日期", children: /* @__PURE__ */ u(
          U,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Lr,
            onChange: (h) => nn(h.target.value)
          }
        ) }),
        /* @__PURE__ */ u(Q, { label: "原因", children: /* @__PURE__ */ u(
          U,
          {
            "aria-label": "维护原因",
            value: et,
            onChange: (h) => an(h.target.value)
          }
        ) }),
        /* @__PURE__ */ I(B, { align: "end", children: [
          /* @__PURE__ */ u(
            R,
            {
              size: "small",
              loading: rr,
              onClick: () => void Vl("industrial/mark-date-maintenance"),
              children: "标记维护日"
            }
          ),
          /* @__PURE__ */ u(
            R,
            {
              size: "small",
              loading: rr,
              onClick: () => void Vl("industrial/reopen-date"),
              children: "重开日期"
            }
          )
        ] })
      ] })
    ] })
  ] });
}
const MI = ["sqlite", "sqlserver", "postgresql", "mysql"];
function $I({ ctx: e }) {
  const [r, t] = _([]), [n, a] = _(""), [s, i] = _([]), [o, l] = _(""), [d, c] = _([]), [f, p] = _([]), [v, y] = _(0), [g, m] = _(null), [x, E] = _(!1);
  Ae(() => {
    (async () => {
      try {
        const w = _l(await e.hubQuery("industrial/resources")).filter((b) => MI.includes(b.type));
        t(w), a((b) => {
          var q;
          return b || ((q = w[0]) == null ? void 0 : q.id) || "";
        });
      } catch (w) {
        m(w instanceof Error ? w.message : String(w));
      }
    })();
  }, [e]);
  const $ = z(async (w, b, q) => {
    var O;
    if (w) {
      E(!0), m(null);
      try {
        const V = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `target-${Date.now()}`;
        await e.hubCommand("industrial/target-browse", {
          requestId: V,
          resourceId: w,
          table: b,
          offset: q
        });
        const K = await e.hubQuery("industrial/target-browse-result"), j = (K == null ? void 0 : K.data) ?? K;
        if (i(Array.isArray(j.tables) ? j.tables : []), c(Array.isArray(j.columns) ? j.columns : []), p(Array.isArray(j.rows) ? j.rows : []), y(q), b) l(b);
        else if ((O = j.tables) != null && O.length) {
          const te = j.tables.includes("records") ? "records" : j.tables[0];
          l(te), await $(w, te, 0);
        }
      } catch (V) {
        const K = V instanceof Error ? V.message : String(V);
        !K.includes("Failed to fetch") && K !== "The operation was aborted." && m(K);
      } finally {
        E(!1);
      }
    }
  }, [e]), G = Ke($);
  return G.current = $, Ae(() => {
    n && G.current(n, "", 0);
  }, [n]), /* @__PURE__ */ I(B, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    g && /* @__PURE__ */ u(Me, { type: "error", showIcon: !0, message: g }),
    r.length === 0 ? /* @__PURE__ */ u(
      Me,
      {
        type: "warning",
        showIcon: !0,
        message: "还没有可浏览的数据库目标",
        description: "先创建 SQLite / SQL Server / PostgreSQL / MySQL 目标资源。",
        action: /* @__PURE__ */ u(R, { size: "small", onClick: () => {
          var w;
          return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
        }, children: "打开资源管理" })
      }
    ) : /* @__PURE__ */ I(Cr, { children: [
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(F.Text, { strong: !0, children: "目标资源" }),
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "目标资源",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: n || void 0,
            onChange: (w) => a(w),
            options: r.map((w) => ({
              value: w.id,
              label: `${w.name} (${w.type})`
            }))
          }
        ),
        /* @__PURE__ */ u(F.Text, { strong: !0, children: "数据表" }),
        /* @__PURE__ */ u(
          me,
          {
            "aria-label": "数据表",
            style: { minWidth: 260 },
            showSearch: !0,
            optionFilterProp: "label",
            value: o || void 0,
            placeholder: "选择数据表",
            onChange: (w) => void $(n, w, 0),
            options: s.map((w) => ({ value: w, label: w }))
          }
        ),
        /* @__PURE__ */ u(R, { loading: x, onClick: () => void $(n, o, v), children: "刷新" })
      ] }),
      /* @__PURE__ */ I(B, { wrap: !0, children: [
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            disabled: v === 0,
            onClick: () => void $(n, o, Math.max(0, v - 200)),
            children: "上一页"
          }
        ),
        /* @__PURE__ */ I(F.Text, { type: "secondary", children: [
          "第 ",
          Math.floor(v / 200) + 1,
          " 页 · ",
          f.length,
          " 行"
        ] }),
        /* @__PURE__ */ u(
          R,
          {
            size: "small",
            disabled: f.length < 200,
            onClick: () => void $(n, o, v + 200),
            children: "下一页"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        ze,
        {
          rowKey: (w, b) => String(b),
          size: "small",
          loading: x,
          dataSource: f,
          pagination: !1,
          scroll: { x: "max-content" },
          locale: { emptyText: /* @__PURE__ */ u(
            mr,
            {
              image: mr.PRESENTED_IMAGE_SIMPLE,
              description: o ? "该表还没有数据" : "请选择数据表"
            }
          ) },
          columns: d.map((w) => ({
            title: w.title,
            dataIndex: w.key,
            key: w.key,
            render: (b) => b == null ? "—" : String(b)
          }))
        }
      )
    ] })
  ] });
}
const FI = `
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
function LI(e) {
  Ev(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = FI, document.head.appendChild(r));
  const t = ({ ctx: s }) => dl(vI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: l, ctx: d }) => dl(i, { block: l, ctx: d });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", yI),
    n("industrial-resource-console", wI),
    n("industrial-credential-console", II),
    n("industrial-execution-center", SI),
    n("industrial-file-details", qI),
    n("industrial-machine-console", kI),
    n("industrial-collection-wizard", TI),
    n("industrial-file-profiles", OI),
    n("industrial-binding-console", DI),
    n("industrial-target-browser", $I)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  vy as g,
  LI as r
};
