let tt = null;
function hv(e) {
  tt = e;
}
function Qe() {
  if (!tt && typeof globalThis < "u" && (tt = globalThis.__CORDIS_CONSOLE ?? null), !tt)
    throw new Error("[industrial-designer] console facade is not available");
  return tt;
}
const f = (...e) => Qe().jsxRuntime.jsx(...e), q = (...e) => Qe().jsxRuntime.jsxs(...e), Tr = (e) => Qe().jsxRuntime.jsx(Qe().jsxRuntime.Fragment, e), su = (...e) => Qe().React.createElement(...e), j = (...e) => Qe().React.useCallback(...e), ke = (...e) => Qe().React.useEffect(...e), xr = (...e) => Qe().React.useMemo(...e), Fe = (...e) => Qe().React.useRef(...e), I = (...e) => Qe().React.useState(...e), Ie = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], Qe().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return su(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, $e = Ie("Alert"), $ = Ie("Button"), il = Ie("Divider"), pv = Ie("Drawer"), gv = Ie("Dropdown"), Cp = Ie("Empty"), ou = Object.assign(Ie("Form"), {
  Item: Ie("Form.Item"),
  useForm: (...e) => Qe().antd.Form.useForm(...e)
}), G = Object.assign(Ie("Input"), {
  Number: Ie("InputNumber"),
  TextArea: Ie("Input.TextArea"),
  Password: Ie("Input.Password")
}), Ur = Ie("InputNumber"), vv = Object.assign(Ie("Layout"), {
  Header: Ie("Layout.Header"),
  Content: Ie("Layout.Content")
}), br = Ie("Modal"), Re = Ie("Select"), V = Ie("Space"), qp = Ie("Spin"), Vr = Ie("Switch"), ze = Ie("Table"), tr = Ie("Tag"), B = Object.assign(Ie("Typography"), {
  Title: Ie("Typography.Title"),
  Text: Ie("Typography.Text"),
  Paragraph: Ie("Typography.Paragraph")
}), yv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = Qe().antd.message) == null ? void 0 : a[r];
    if (typeof n != "function") throw new Error(`[industrial-designer] message.${r} unavailable`);
    return n(...t);
  }
}), Ep = 148, Sp = 46, sl = {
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
}, ol = (e) => sl[e] ?? sl[e.split(".")[0]] ?? "#4d6bfe";
function xp(e) {
  return `e:${e.source}:${e.sourcePort}>${e.target}:${e.targetPort}`;
}
function mv(e, r = /* @__PURE__ */ new Map(), t, n) {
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
          fill: ol(u),
          stroke: s.has(i.id) ? "#ff4d4f" : c ? "#111111" : ol(u),
          lineWidth: s.has(i.id) || c ? 3 : 1.5,
          radius: 10,
          port: !0,
          ports: [
            ...((o == null ? void 0 : o.inputs) ?? []).map((l, d, p) => ({
              key: `in:${l.name}`,
              placement: [0, (d + 1) / (p.length + 1)],
              r: 5,
              stroke: l.required ? "#fa541c" : "#8a93a6",
              fill: "#fff"
            })),
            ...((o == null ? void 0 : o.outputs) ?? []).map((l, d, p) => ({
              key: `out:${l.name}`,
              placement: [1, (d + 1) / (p.length + 1)],
              r: 5,
              stroke: l.type === "Control" ? "#52c41a" : "#1677ff",
              fill: "#fff"
            }))
          ]
        }
      };
    }),
    edges: e.edges.map((i) => ({
      id: xp(i),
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
function Rp(e, r, t) {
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
function bv(e, r) {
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
        size: [Ep, Sp],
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
    behaviors: Tp()
  };
}
const _v = "__industrial_drag_target__", wv = "__industrial_connect_source__", nn = (e, r) => {
  var t;
  return (((t = e.isPanModifier) == null ? void 0 : t.call(e)) ?? !1) || r.button === 1 || r.buttons === 4;
}, ul = (e, r) => {
  var l, d;
  if (r.targetType !== "node" || !((l = r.target) != null && l.id)) return !1;
  const t = ((d = e.gestureOrigin) == null ? void 0 : d.call(e)) ?? r.client ?? r.canvas;
  if (!t || !e.graph) return !1;
  const n = String(r.target.id), a = e.graph.getNodeData().find((p) => String(p.id) === n), s = a == null ? void 0 : a.style;
  if (typeof (s == null ? void 0 : s.x) != "number" || typeof s.y != "number") return !1;
  const [i, o] = e.graph.getCanvasByClient([t.x, t.y]), u = Math.abs(i - s.x), c = Math.abs(o - s.y);
  return Math.abs(u - Ep / 2) <= 14 && c <= Sp / 2 + 10;
};
function Tp(e = {}) {
  const r = e.connectionState ?? { armed: !1 }, t = (n) => {
    var u;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((c) => ({
      id: String(c.id),
      data: c.data ?? {},
      style: c.style ?? {}
    })), o = Rp(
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
      enable: (n) => n.targetType === "canvas" || nn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: _v,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !ul(e, n) && !nn(e, n),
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
      state: wv,
      enable: (n) => nn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : ul(e, n) ? (r.armed = !0, !0) : !1,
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
const Iv = (e) => {
  var t;
  const r = e;
  return (r == null ? void 0 : r.targetType) === "node" ? (t = r.target) == null ? void 0 : t.id : void 0;
};
function Cv(e) {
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
    onGraphReady: d,
    onSelectEdge: p,
    onDeleteNodeById: v,
    onDuplicateNode: y,
    onDeleteEdgeById: g
  } = e, m = Fe(null), A = Fe(null), T = Fe(!1), L = Fe(!1), F = Fe({ armed: !1 }), E = Fe(null), [b, S] = I(null), D = Fe({ onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c });
  D.current = { onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const W = a.length ? a : n ? [n] : [], K = xr(
    () => mv(r, t, W, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), z = Fe(K);
  z.current = K;
  const ee = Fe(/* @__PURE__ */ new Set());
  ee.current = new Set(r.nodes.map((N) => N.id)), ke(() => {
    const N = (P) => {
      P.code === "Space" && !P.repeat && (L.current = !0);
    }, J = (P) => {
      P.code === "Space" && (L.current = !1);
    }, ce = () => {
      L.current = !1;
    };
    return window.addEventListener("keydown", N), window.addEventListener("keyup", J), window.addEventListener("blur", ce), () => {
      window.removeEventListener("keydown", N), window.removeEventListener("keyup", J), window.removeEventListener("blur", ce);
    };
  }, []), ke(() => {
    const N = m.current;
    if (!N || T.current) return;
    let J = !1;
    return import("./esm-BZlhA_8y.js").then(({ Graph: ce }) => {
      if (J || !m.current || T.current) return;
      const P = bv(z.current, N), X = new ce({
        ...P,
        behaviors: Tp({
          graph: {
            getNodeData: () => {
              var x;
              return ((x = A.current) == null ? void 0 : x.getNodeData()) ?? [];
            },
            getCanvasByClient: (x) => {
              var O;
              const C = ((O = A.current) == null ? void 0 : O.getCanvasByClient(x)) ?? x;
              return [C[0], C[1]];
            }
          },
          isPanModifier: () => L.current,
          gestureOrigin: () => E.current,
          connectionState: F.current,
          allowedIds: () => ee.current,
          onPositions: (x) => D.current.onPositions(x),
          onSelectIds: (x) => l == null ? void 0 : l(x),
          onCreateEdge: (x, C) => D.current.onCreateEdge(x, C)
        })
      });
      X.on("node:click", (x) => {
        const C = Iv(x);
        C && D.current.onSelect(C);
      }), X.on("edge:click", (x) => {
        var O, oe, H;
        const C = x;
        (H = (oe = D.current).onSelectEdge) == null || H.call(oe, ((O = C.target) == null ? void 0 : O.id) ?? null);
      }), X.on("node:contextmenu", (x) => {
        var O, oe, H;
        const C = x;
        (O = C.target) != null && O.id && S({
          x: ((oe = C.client) == null ? void 0 : oe.x) ?? 0,
          y: ((H = C.client) == null ? void 0 : H.y) ?? 0,
          type: "node",
          id: C.target.id
        });
      }), X.on("edge:contextmenu", (x) => {
        var O, oe, H;
        const C = x;
        (O = C.target) != null && O.id && S({
          x: ((oe = C.client) == null ? void 0 : oe.x) ?? 0,
          y: ((H = C.client) == null ? void 0 : H.y) ?? 0,
          type: "edge",
          id: C.target.id
        });
      }), X.on("canvas:click", () => D.current.onSelect(null)), X.on("pointerdown", (x) => {
        const C = x;
        E.current = C.client ? { x: C.client.x, y: C.client.y } : null;
      }), X.on("pointerup", () => {
        queueMicrotask(() => {
          F.current.armed = !1, E.current = null;
        });
      }), A.current = X, N.__industrialGraph = X, d == null || d(X), T.current = !0, X.render();
    }), () => {
      J = !0;
    };
  }, []), ke(() => {
    const N = A.current;
    !N || !T.current || (N.setData(K), N.draw());
  }, [K]), ke(() => () => {
    var N;
    (N = A.current) == null || N.destroy(), A.current = null, T.current = !1;
  }, []);
  const re = () => {
    const N = A.current;
    if (!N) return;
    const J = N.getNodeData().map((P) => ({
      id: String(P.id),
      data: P.data ?? {},
      style: P.style ?? {}
    })), ce = Rp({ nodes: J }, ee.current);
    D.current.onPositions(ce);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ q("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (N) => N.preventDefault(),
        onDrop: (N) => {
          N.preventDefault();
          const J = N.dataTransfer.getData("application/x-industrial-node") || N.dataTransfer.getData("text/plain");
          if (!J) return;
          const ce = A.current, P = m.current;
          if (!ce || !P) return;
          const X = P.getBoundingClientRect(), x = ce.getCanvasByViewport([
            N.clientX - X.left,
            N.clientY - X.top
          ]);
          D.current.onDropNode(J, x[0], x[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ q(Tr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), S(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), S(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ q(Tr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), S(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), S(null);
      }, children: "删除连线" })
    ] }) }),
    /* @__PURE__ */ q("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: re, children: "对齐到网格" })
    ] })
  ] }) });
}
function qv({ descriptors: e, loading: r, error: t, onAdd: n }) {
  const a = /* @__PURE__ */ new Map();
  for (const i of e) {
    const o = i.category.split(".")[0] || "General", u = a.get(o) ?? [];
    u.push(i), a.set(o, u);
  }
  const s = (i, o) => {
    i.dataTransfer.setData("application/x-industrial-node", o.nodeTypeId), i.dataTransfer.setData("text/plain", o.nodeTypeId), i.dataTransfer.effectAllowed = "copy";
  };
  return /* @__PURE__ */ q("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(B.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(qp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(B.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Cp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ q("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(B.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((u) => /* @__PURE__ */ q(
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
            /* @__PURE__ */ f("div", { className: "industrial-palette-node-title", children: u.name }),
            /* @__PURE__ */ q("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(tr, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ q("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ q(tr, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ q(tr, { bordered: !1, color: "green", children: [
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
function Ev(e) {
  const r = {};
  for (const [t, n] of Object.entries(e.configurationSchema.properties ?? {}))
    n.default !== void 0 && (r[t] = n.default);
  return r;
}
function an(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Ev(e), x: t, y: n };
}
function or(e, r) {
  return e.get(r);
}
function Rt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function hu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function wt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (hu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const He = (e, r, t) => ({ path: e, code: r, message: t });
function kp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Sv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), s = e.nodes.find((l) => l.id === r.target);
  if (!a || !s)
    return { definition: e, issue: He(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => kp(l, r)))
    return { definition: e };
  const i = or(t, a.type), o = or(t, s.type);
  if (!i || !o)
    return { definition: e, issue: He(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = Rt(i, r.sourcePort, "outputs"), c = Rt(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: He(n, "PORT_MISSING", "declared port does not exist") } : hu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: He(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function sn(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function on(e, r) {
  return { ...e, edges: e.edges.filter((t, n) => n !== r) };
}
function xv(e, r) {
  const t = { ...e };
  for (const [n, a] of Object.entries(r))
    a === void 0 ? delete t[n] : t[n] = a;
  return t;
}
function Rv(e, r, t) {
  return {
    ...e,
    nodes: e.nodes.map((n) => n.id === r ? { ...n, config: t } : n)
  };
}
function un(e, r) {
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
function Tv(e) {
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
function ll(e, r, t) {
  const n = [];
  e.workflowId.trim() || n.push(He("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(He("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(He(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = or(r, o.type);
    if (!u) {
      n.push(He(
        `nodes.${o.id}`,
        "UNKNOWN_NODE_TYPE",
        `node type '${o.type}' is not registered`
      ));
      continue;
    }
    s.set(o.id, u);
    const c = u.configurationSchema.required ?? [];
    for (const l of c) {
      const d = o.config[l];
      (d == null || d === "") && n.push(He(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(He(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(He(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = s.get(o.source), p = s.get(o.target);
    if (!d || !p) return;
    const v = Rt(d, o.sourcePort, "outputs"), y = Rt(p, o.targetPort, "inputs");
    if (!v || !y) {
      n.push(He(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    hu(v.type, y.type) || n.push(He(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${v.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = s.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(He(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = Tv(e);
  return i && n.push(He(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
}
const uu = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {};
function kv(e) {
  const r = uu(e.additionalProperties).enum;
  if (!Array.isArray(r)) return null;
  const t = r.filter((n) => typeof n == "string");
  return t.length > 0 ? t : null;
}
function Pp(e) {
  return e.format === "resource" ? "resource" : Array.isArray(e.enum) && e.enum.length > 0 ? "enum" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "boolean" : e.type === "array" && uu(e.items).type === "string" ? "string-list" : e.type === "object" && uu(e.additionalProperties).type === "string" ? "key-value" : e.type === "object" || e.type === "array" ? "json" : "text";
}
function lu(e) {
  return e === null || typeof e != "object" || Array.isArray(e) ? [] : Object.entries(e).filter(([, r]) => r != null && typeof r != "object").map(([r, t]) => ({ key: r, value: String(t) }));
}
function cl(e) {
  const r = {}, t = [];
  for (const n of e) {
    const a = n.key.trim();
    a && (Object.prototype.hasOwnProperty.call(r, a) && t.push(a), r[a] = n.value);
  }
  return { record: r, duplicateKeys: t };
}
function It(e) {
  if (!Array.isArray(e)) return [];
  const r = /* @__PURE__ */ new Set(), t = [];
  for (const n of e) {
    if (typeof n != "string") continue;
    const a = n.trim();
    !a || r.has(a) || (r.add(a), t.push(a));
  }
  return t;
}
function Pv(e, r) {
  const t = /* @__PURE__ */ new Set();
  for (const [n, a] of Object.entries(e))
    if (Pp(a) === "key-value")
      for (const s of lu(r[n]))
        s.key.trim() && t.add(s.key.trim());
  return [...t];
}
function Av({
  value: e,
  onChange: r,
  valueOptions: t,
  keyTitle: n = "目标字段",
  valueTitle: a = "来源字段",
  testId: s
}) {
  const i = JSON.stringify(e ?? {}), [o, u] = I(() => lu(e)), [c, l] = I(i);
  ke(() => {
    i !== c && (u(lu(e)), l(i));
  }, [i, c, e]);
  const d = (v) => {
    u(v), r == null || r(cl(v).record);
  }, { duplicateKeys: p } = cl(o);
  return /* @__PURE__ */ q("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.map((v, y) => /* @__PURE__ */ q("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: v.key,
          placeholder: n,
          onChange: (g) => d(o.map((m, A) => A === y ? { ...m, key: g.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Re,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value || void 0,
          placeholder: a,
          options: t.map((g) => ({ label: g, value: g })),
          onChange: (g) => d(o.map((m, A) => A === y ? { ...m, value: g ?? "" } : m))
        }
      ) : /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: v.value,
          placeholder: a,
          onChange: (g) => d(o.map((m, A) => A === y ? { ...m, value: g.target.value } : m))
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${y + 1}`,
          onClick: () => d(o.filter((g, m) => m !== y)),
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
    p.length > 0 && /* @__PURE__ */ q(B.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Ov({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(It(e)), [s, i] = I(() => It(e)), [o, u] = I(a);
  ke(() => {
    a !== o && (i(It(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    i(l), r == null || r(It(l));
  };
  return /* @__PURE__ */ q("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    s.map((l, d) => /* @__PURE__ */ q("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(s.map((v, y) => y === d ? p.target.value : v))
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${d + 1}`,
          onClick: () => c(s.filter((p, v) => v !== d)),
          children: "删"
        }
      )
    ] }, d)),
    /* @__PURE__ */ f($, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ f(B.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Nv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = I(t), [s, i] = I(null);
  ke(() => {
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
  return /* @__PURE__ */ q("div", { children: [
    /* @__PURE__ */ f(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    s && /* @__PURE__ */ f(B.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Dv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ q("div", { children: [
    /* @__PURE__ */ q(
      "select",
      {
        "aria-label": a,
        value: e ?? "",
        onChange: (u) => r == null ? void 0 : r(u.target.value || void 0),
        children: [
          /* @__PURE__ */ f("option", { value: "", children: "未选择" }),
          i.map((u) => /* @__PURE__ */ f("option", { value: u.value, children: u.label }, u.value))
        ]
      }
    ),
    o && /* @__PURE__ */ q(
      B.Text,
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
    /* @__PURE__ */ f($, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
  ] });
}
function Mv({ name: e, schema: r, required: t, resources: n, resourceType: a, properties: s, config: i, onCreateResource: o }) {
  let u, c = "value";
  switch (Pp(r)) {
    case "resource":
      u = /* @__PURE__ */ f(
        Dv,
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
        Re,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(Ur, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Vr, {}), c = "checked";
      break;
    case "key-value":
      u = /* @__PURE__ */ f(
        Av,
        {
          testId: `field-${e}`,
          valueOptions: kv(r) ?? void 0,
          keyTitle: e === "mapping" ? "目标字段" : "字段名",
          valueTitle: e === "mapping" ? "来源字段" : "类型"
        }
      );
      break;
    case "string-list":
      u = /* @__PURE__ */ f(Ov, { testId: `field-${e}`, suggestions: Pv(s, i) });
      break;
    case "json":
      u = /* @__PURE__ */ f(Nv, {});
      break;
    default:
      u = /* @__PURE__ */ f(G, { placeholder: r.description });
      break;
  }
  return /* @__PURE__ */ f(
    ou.Item,
    {
      name: e,
      label: r.title ?? e,
      tooltip: r.description,
      extra: (() => {
        const l = r.examples, d = [
          r.description,
          r.default === void 0 ? null : `默认：${JSON.stringify(r.default)}`,
          Array.isArray(l) && l.length > 0 ? `示例：${l.map((p) => String(p)).join("、")}` : null
        ].filter((p) => typeof p == "string" && p.length > 0);
        return d.length > 0 ? /* @__PURE__ */ f("span", { "data-testid": `field-hint-${e}`, children: d.join(" · ") }) : void 0;
      })(),
      valuePropName: c,
      rules: t && c === "value" ? [{ required: !0, message: `请填写 ${r.title ?? e}` }] : [],
      children: u
    },
    e
  );
}
function $v(e) {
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
    onCreateEdge: d,
    onUpdateEdge: p,
    onSelectNode: v,
    onCreateResource: y,
    selectedEdgeId: g,
    sampleLines: m
  } = e, [A] = ou.useForm(), [T, L] = I("{}"), [F, E] = I(null), [b, S] = I(), [D, W] = I(), [K, z] = I(!1), [ee, re] = I(!1);
  ke(() => {
    A.setFieldsValue((r == null ? void 0 : r.config) ?? {}), L(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), E(null);
  }, [A, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const he = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), N = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), J = () => {
    if (N.length > 0) {
      A.validateFields().then((x) => u(xv((r == null ? void 0 : r.config) ?? {}, x)));
      return;
    }
    try {
      const x = JSON.parse(T);
      if (x === null || typeof x != "object" || Array.isArray(x))
        throw new Error("配置必须是 JSON 对象");
      E(null), u(x);
    } catch (x) {
      E(x.message);
    }
  }, P = (r && !K ? a.map((x, C) => ({ edge: x, index: C })).filter(({ edge: x }) => x.source === r.id || x.target === r.id) : a.map((x, C) => ({ edge: x, index: C }))).map(({ edge: x, index: C }) => ({
    ...x,
    index: C,
    key: `${C}:${x.source}->${x.target}`
  })), X = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (x, C) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${C.index} 起点节点`,
          value: C.source,
          onChange: (O) => p(C.index, { ...C, source: O.target.value }),
          children: n.map((O) => /* @__PURE__ */ f("option", { value: O.id, children: O.id }, O.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (x, C) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${C.index} 终点节点`,
          value: C.target,
          onChange: (O) => p(C.index, { ...C, target: O.target.value }),
          children: n.map((O) => /* @__PURE__ */ f("option", { value: O.id, children: O.id }, O.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (x, C) => {
        const O = s.get(C.source), oe = s.get(C.target);
        return /* @__PURE__ */ q("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Re,
            {
              size: "small",
              value: C.sourcePort,
              style: { width: 110 },
              onChange: (H) => p(C.index, { ...C, sourcePort: H }),
              options: ((O == null ? void 0 : O.outputs) ?? []).map((H) => ({ label: `${H.name} (${H.type})`, value: H.name }))
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              size: "small",
              value: C.targetPort,
              style: { width: 110 },
              onChange: (H) => p(C.index, { ...C, targetPort: H }),
              options: ((oe == null ? void 0 : oe.inputs) ?? []).map((H) => ({ label: `${H.name} (${H.type})`, value: H.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (x, C) => /* @__PURE__ */ f($, { danger: !0, size: "small", type: "text", onClick: () => l(C.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ q("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Cp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ q(Tr, { children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(B.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ q(V, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(tr, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ q(tr, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((x) => /* @__PURE__ */ q(tr, { color: x.required ? "red" : "default", children: [
          "输入 ",
          x.name,
          " · ",
          x.type
        ] }, `in-${x.name}`)),
        t == null ? void 0 : t.outputs.map((x) => /* @__PURE__ */ q(tr, { color: "green", children: [
          "输出 ",
          x.name,
          " · ",
          x.type
        ] }, `out-${x.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ q(Tr, { children: [
        /* @__PURE__ */ f(B.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(ou, { form: A, layout: "vertical", size: "small", style: { marginTop: 12 }, children: N.map(([x, C]) => /* @__PURE__ */ f(
        Mv,
        {
          name: x,
          schema: C,
          required: he.has(x),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        x
      )) }),
      N.length === 0 && /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f($, { type: "link", size: "small", onClick: () => re((x) => !x), children: ee ? "收起高级配置" : "高级配置" }),
      ee && /* @__PURE__ */ q(Tr, { children: [
        /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: T,
            style: { marginTop: 6 },
            onChange: (x) => L(x.target.value)
          }
        ),
        F && /* @__PURE__ */ f(B.Text, { type: "danger", style: { fontSize: 12 }, children: F }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ q(B.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f($, { type: "primary", block: !0, onClick: J, children: "应用配置" }),
      /* @__PURE__ */ f($, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    g && (() => {
      const x = a.findIndex((O) => `e:${O.source}:${O.sourcePort}>${O.target}:${O.targetPort}` === g);
      if (x < 0) return null;
      const C = a[x];
      return /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${C.source}.${C.sourcePort} → ${C.target}.${C.targetPort}`,
          description: /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => l(x), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ q(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f($, { type: "link", size: "small", onClick: () => z((x) => !x), children: K ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ q(V, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ q(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (x) => S(x.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((x) => /* @__PURE__ */ f("option", { value: x.id, children: x.id }, x.id))
          ]
        }
      ),
      /* @__PURE__ */ q(
        "select",
        {
          "aria-label": "连线终点",
          value: D ?? "",
          onChange: (x) => W(x.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((x) => /* @__PURE__ */ f("option", { value: x.id, children: x.id }, x.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          disabled: !b || !D || b === D,
          onClick: () => {
            b && D && d(b, D);
          },
          children: "添加连线"
        }
      )
    ] }),
    a.length === 0 ? /* @__PURE__ */ f(B.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f(ze, { size: "small", columns: X, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ q(Tr, { children: [
      /* @__PURE__ */ q(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((x, C) => /* @__PURE__ */ q("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(tr, { color: "red", children: x.code }),
        /* @__PURE__ */ q(
          B.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const O = /^nodes\.([^.]+)/.exec(x.path);
              O && v(O[1]);
            },
            children: [
              x.path,
              ": ",
              x.message
            ]
          }
        )
      ] }, `${x.path}-${C}`))
    ] })
  ] });
}
const Lv = [
  "Control",
  "File",
  "FileBatch",
  "Dataset",
  "RecordSet",
  "DeliveryResult",
  "Text",
  "Unknown"
];
class jv extends Error {
  constructor(r) {
    super(r), this.name = "DtoError";
  }
}
const ge = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Oe = (e) => Array.isArray(e) ? e : [], M = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", Te = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, _ = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Be(e) {
  const r = ge(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new jv(`${r.code}: ${r.message}`);
  return e;
}
function Fv(e) {
  const r = M(e).trim().toLowerCase();
  return Lv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ge(e), t = M(_(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Fv(_(r, "type", "portType", "dataType")),
    required: _(r, "required", "isRequired") === !0
  } : null;
}
function dl(e) {
  const r = Oe(e).map(zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Bv = (e) => {
  const r = ge(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Gv(e) {
  const r = ge(e), t = M(_(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: M(_(r, "name", "title"), t),
    description: M(_(r, "description", "desc")),
    category: M(_(r, "category", "group"), "General"),
    icon: M(_(r, "icon"), "AppstoreOutlined"),
    version: M(_(r, "version"), "1.0.0"),
    inputs: dl(_(r, "inputs", "inputPorts", "input_ports")),
    outputs: dl(_(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Bv(_(r, "configurationSchema", "configSchema", "schema")),
    activityType: M(_(r, "activityType", "activity_type")),
    dependencies: Oe(_(r, "dependencies")).map((n) => M(n)).filter(Boolean)
  } : null;
}
function Ap(e) {
  const r = Be(e), t = Array.isArray(r) ? r : Oe(_(ge(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Gv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Op(e) {
  const r = Be(e), t = Array.isArray(r) ? r : Oe(_(ge(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ge(a), i = M(_(s, "id")).trim();
    return !i || n.has(i) ? null : (n.add(i), {
      id: i,
      name: M(_(s, "name"), i),
      type: M(_(s, "type"), "unknown"),
      enabled: s.enabled !== !1,
      credentialId: typeof s.credentialId == "string" ? s.credentialId : null,
      credentialName: typeof s.credentialName == "string" ? s.credentialName : null
    });
  }).filter((a) => a !== null);
}
function Np(e) {
  const r = ge(e), t = M(_(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: M(_(r, "name", "title"), t),
    version: Te(_(r, "version"), 1)
  } : null;
}
function Dp(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Oe(_(ge(r), "workflows", "items"))).map(Np).filter((n) => n !== null);
}
function Tt(e) {
  const r = ge(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Uv(e) {
  const r = ge(e), t = M(_(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ge(_(r, "position", "layout"));
  return {
    id: t,
    type: M(_(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Tt(_(r, "config", "configuration")),
    x: Te(_(r, "x") ?? _(n, "x"), 0),
    y: Te(_(r, "y") ?? _(n, "y"), 0)
  };
}
function Kv(e) {
  const r = ge(e), t = M(_(r, "source", "from", "sourceId")).trim(), n = M(_(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: M(_(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: M(_(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function fl(e) {
  const r = Be(e), t = ge(r), n = Np(t) ?? { workflowId: "", name: "", version: 1 }, a = Oe(_(t, "nodes")).map(Uv).filter((u) => u !== null), s = Oe(_(t, "edges")).map(Kv).filter((u) => u !== null), i = ge(_(t, "trigger")), o = {
    kind: M(_(i, "kind", "type"), "manual"),
    cron: _(i, "cron") === void 0 ? null : M(i.cron),
    eventName: _(i, "eventName", "event_name") === void 0 ? null : M(_(i, "eventName", "event_name")),
    config: Tt(_(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Oe(_(t, "resourceReferences", "resource_references")).map((u) => M(u)).filter(Boolean),
    layout: Tt(_(t, "layout"))
  };
}
const Kr = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Vv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Oe(_(ge(r), "resources", "items"))).map((n) => {
    const a = ge(n), s = _(a, "credentialId", "credential_id");
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      type: M(_(a, "type"), "—"),
      provider: M(_(a, "provider"), "—"),
      enabled: Kr(_(a, "enabled")),
      credentialId: s == null ? null : M(s),
      credentialName: _(a, "credentialName") == null ? null : M(_(a, "credentialName")),
      config: Tt(_(a, "config", "configuration"))
    };
  });
}
function Mp(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Oe(_(ge(r), "credentials", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: M(_(a, "id"), "—"),
      name: M(_(a, "name"), "—"),
      kind: M(_(a, "kind"), "—"),
      version: Te(_(a, "version"))
    };
  });
}
function Hv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Oe(_(ge(r), "tests", "items"))).map((n) => {
    const a = ge(n);
    return {
      resourceId: M(_(a, "resourceId", "resource_id"), "—"),
      ok: Kr(_(a, "ok")),
      detail: M(_(a, "detail"), "")
    };
  });
}
const $p = (e) => {
  if (e == null) return null;
  const r = ge(e);
  return Object.keys(r).length === 0 ? null : {
    code: M(_(r, "code"), "OTHER"),
    message: M(_(r, "message"), ""),
    action: M(_(r, "action"), "")
  };
};
function Wv(e) {
  const r = Be(e);
  return Oe(_(ge(r), "triggers", "items")).map((n) => {
    const a = ge(n), s = (i) => _(a, i) == null ? null : M(_(a, i));
    return {
      workflowId: M(_(a, "workflowId", "workflow_id"), "—"),
      version: Te(_(a, "version")),
      kind: M(_(a, "kind"), "manual"),
      cron: s("cron"),
      eventName: s("eventName"),
      timezone: s("timezone"),
      resourceId: s("resourceId"),
      nextRun: s("nextRun"),
      lastStatus: s("lastStatus"),
      lastStartedAt: s("lastStartedAt"),
      lastFireStatus: s("lastFireStatus"),
      lastFireDueAt: s("lastFireDueAt"),
      lastFireAttempts: _(a, "lastFireAttempts") == null ? null : Te(_(a, "lastFireAttempts")),
      skippedFires: _(a, "skippedFires") == null ? null : Te(_(a, "skippedFires")),
      backlogTruncated: _(a, "backlogTruncated") == null ? null : _(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function Qv(e) {
  if (e == null) return null;
  const r = Be(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Oe(_(t, "files")).map((s) => {
    const i = ge(s);
    return {
      path: M(_(i, "path"), "—"),
      sourceDate: M(_(i, "sourceDate"), ""),
      inLedger: Kr(_(i, "inLedger")),
      expectedTargets: Te(_(i, "expectedTargets")),
      succeededTargets: Te(_(i, "succeededTargets")),
      incompleteTargets: Te(_(i, "incompleteTargets")),
      missingTargets: M(_(i, "missingTargets"), ""),
      wouldSkip: Kr(_(i, "wouldSkip")),
      wouldCollect: Kr(_(i, "wouldCollect")),
      duplicateRisk: Kr(_(i, "duplicateRisk"))
    };
  }), a = ge(_(t, "summary"));
  return {
    resourceId: M(_(t, "resourceId"), "—"),
    from: M(_(t, "from"), ""),
    to: M(_(t, "to"), ""),
    files: n,
    summary: {
      discovered: Te(_(a, "discovered")),
      alreadyComplete: Te(_(a, "alreadyComplete")),
      needsCollection: Te(_(a, "needsCollection")),
      duplicateRisk: Te(_(a, "duplicateRisk"))
    }
  };
}
function Yv(e) {
  const r = Be(e);
  return (Array.isArray(r) ? r : Oe(_(ge(r), "files", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: M(_(a, "id"), "—"),
      collectionId: M(_(a, "collectionId", "runId"), ""),
      runId: M(_(a, "runId", "collectionId"), ""),
      path: M(_(a, "path"), "—"),
      identityKey: M(_(a, "identityKey"), ""),
      sourceResourceId: M(_(a, "sourceResourceId"), ""),
      length: Te(_(a, "length")),
      sourceDate: M(_(a, "sourceDate"), ""),
      collectedAt: M(_(a, "collectedAt"), ""),
      status: M(_(a, "status"), "—"),
      deliveries: Oe(_(a, "deliveries")).map((s) => {
        const i = ge(s);
        return {
          id: M(_(i, "id"), "—"),
          collectionFileId: M(_(i, "collectionFileId"), ""),
          runId: M(_(i, "runId"), ""),
          collectionId: M(_(i, "collectionId", "runId"), ""),
          targetId: M(_(i, "targetId"), "—"),
          targetKind: M(_(i, "targetKind"), "record"),
          status: M(_(i, "status"), "—"),
          attempts: Te(_(i, "attempts")),
          records: Te(_(i, "records")),
          error: _(i, "error") == null ? null : M(_(i, "error")),
          accepted: Te(_(i, "accepted")),
          rejected: Te(_(i, "rejected")),
          warnings: Te(_(i, "warnings")),
          diagnosis: $p(_(i, "diagnosis"))
        };
      })
    };
  });
}
function Jv(e) {
  const r = Be(e), t = ge(r), n = Oe(_(t, "runs")).map((s) => {
    const i = ge(s);
    return {
      id: M(_(i, "id"), "—"),
      runId: M(_(i, "runId", "id"), "—"),
      collectionId: M(_(i, "collectionId", "id"), "—"),
      workflowId: M(_(i, "workflowId", "workflow_id"), "—"),
      status: M(_(i, "status"), "—"),
      startedAt: M(_(i, "startedAt", "started_at"), ""),
      finishedAt: _(i, "finishedAt", "finished_at") == null ? null : M(_(i, "finishedAt", "finished_at")),
      error: _(i, "error") == null ? null : M(_(i, "error"))
    };
  }), a = Oe(_(t, "deliveries")).map((s) => {
    const i = ge(s);
    return {
      id: M(_(i, "id"), "—"),
      collectionFileId: M(_(i, "collectionFileId", "collection_file_id"), ""),
      runId: M(_(i, "runId"), ""),
      collectionId: M(_(i, "collectionId", "runId"), ""),
      targetId: M(_(i, "targetId", "target_id"), "—"),
      targetKind: M(_(i, "targetKind", "target_kind"), "record"),
      status: M(_(i, "status"), "—"),
      attempts: Te(_(i, "attempts")),
      records: Te(_(i, "records")),
      error: _(i, "error") == null ? null : M(_(i, "error")),
      diagnosis: $p(_(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Xv(e) {
  if (e == null) return null;
  const r = Be(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Oe(_(t, "nodes")).slice(0, 64).map((a) => {
    const s = ge(a);
    return {
      nodeId: M(_(s, "nodeId", "node_id"), "—"),
      status: M(_(s, "status"), "—"),
      records: Te(_(s, "records")),
      files: Te(_(s, "files")),
      error: _(s, "error") == null ? null : M(_(s, "error"), void 0),
      samples: Oe(_(s, "samples")).slice(0, 3).map((i) => M(i))
    };
  });
  return {
    status: M(_(t, "status"), "—"),
    error: _(t, "error") == null ? null : M(_(t, "error"), void 0),
    executed: Oe(_(t, "executed")).map((a) => M(a)),
    instanceId: _(t, "instanceId") == null ? null : M(_(t, "instanceId"), void 0),
    definitionId: _(t, "definitionId") == null ? null : M(_(t, "definitionId"), void 0),
    nodes: n
  };
}
const Zv = [
  { value: "manual", label: "手动运行" },
  { value: "schedule", label: "定时运行" },
  { value: "event", label: "事件触发" },
  { value: "file", label: "监听单个文件" }
], ey = [
  { label: "每天 02:00", cron: "0 2 * * *" },
  { label: "每小时", cron: "0 * * * *" },
  { label: "每 5 分钟", cron: "*/5 * * * *" },
  { label: "工作日 08:30", cron: "30 8 * * 1-5" }
];
function ry({
  open: e,
  onClose: r,
  trigger: t,
  resourceIds: n,
  onSave: a,
  ctx: s,
  workflowId: i
}) {
  const [o, u] = I(t), [c, l] = I([]), [d, p] = I(null);
  ke(() => {
    u(t);
  }, [t]), ke(() => {
    e && s.hubQuery("industrial/trigger-status").then((g) => l(Wv(g))).catch((g) => p(g instanceof Error ? g.message : String(g)));
  }, [s, e]);
  const v = c.find((g) => g.workflowId === i);
  return /* @__PURE__ */ f(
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
        if (o.kind === "file" && !hl(o)) {
          p("监听单个文件需要选择运行资源");
          return;
        }
        p(null), a(o), r();
      },
      width: 720,
      children: /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: Zv.map((g) => /* @__PURE__ */ f(
            $,
            {
              type: o.kind === g.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: g.value }),
              children: g.label
            },
            g.value
          )) })
        ] }),
        /* @__PURE__ */ f(V, { wrap: !0, children: /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: hl(o),
            options: n.map((g) => ({ value: g, label: g })),
            onChange: (g) => u({
              ...o,
              config: { ...o.config, resourceId: g ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ q(V, { wrap: !0, children: [
            /* @__PURE__ */ f(B.Text, { children: "常用" }),
            ey.map((g) => /* @__PURE__ */ f(
              $,
              {
                size: "small",
                onClick: () => u({ ...o, cron: g.cron }),
                children: g.label
              },
              g.cron
            ))
          ] }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (g) => u({ ...o, cron: g.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: ty(o),
              onChange: (g) => u({
                ...o,
                config: { ...o.config, timezone: g.target.value }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (g) => u({ ...o, eventName: g.target.value })
            }
          ),
          /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
            "下次运行：",
            (v == null ? void 0 : v.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        v && /* @__PURE__ */ f(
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
        d && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: d })
      ] })
    }
  );
}
function hl(e) {
  const r = e.config.resourceId;
  return typeof r == "string" && r.trim() ? r : void 0;
}
function ty(e) {
  const r = e.config.timezone;
  return typeof r == "string" && r.trim() ? r : "UTC";
}
function ny({
  open: e,
  onClose: r,
  ctx: t,
  workflowId: n,
  resourceId: a,
  lookbackDays: s
}) {
  const [i, o] = I(null), [u, c] = I(null), [l, d] = I(!1), p = j(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(Qv(await t.hubQuery("industrial/backfill-preview")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    } finally {
      d(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ f(
    br,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f($, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f($, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ q(V, { children: [
          /* @__PURE__ */ q($, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
        i && /* @__PURE__ */ q(Tr, { children: [
          /* @__PURE__ */ q(B.Text, { children: [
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
          /* @__PURE__ */ f(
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
var Ct = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ay(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function pu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var ln, pl;
function iy() {
  if (pl) return ln;
  pl = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return ln = e, ln;
}
var cn, gl;
function Hr() {
  if (gl) return cn;
  gl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return cn = e, cn;
}
var dn, vl;
function Nt() {
  if (vl) return dn;
  vl = 1;
  var e = Hr();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return dn = r, dn;
}
var fn, yl;
function sy() {
  if (yl) return fn;
  yl = 1;
  var e = Nt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return fn = n, fn;
}
var hn, ml;
function oy() {
  if (ml) return hn;
  ml = 1;
  var e = Nt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return hn = r, hn;
}
var pn, bl;
function uy() {
  if (bl) return pn;
  bl = 1;
  var e = Nt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return pn = r, pn;
}
var gn, _l;
function ly() {
  if (_l) return gn;
  _l = 1;
  var e = Nt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return gn = r, gn;
}
var vn, wl;
function Dt() {
  if (wl) return vn;
  wl = 1;
  var e = iy(), r = sy(), t = oy(), n = uy(), a = ly();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, vn = s, vn;
}
var yn, Il;
function cy() {
  if (Il) return yn;
  Il = 1;
  var e = Dt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return yn = r, yn;
}
var mn, Cl;
function dy() {
  if (Cl) return mn;
  Cl = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return mn = e, mn;
}
var bn, ql;
function fy() {
  if (ql) return bn;
  ql = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return bn = e, bn;
}
var _n, El;
function hy() {
  if (El) return _n;
  El = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return _n = e, _n;
}
var wn, Sl;
function Lp() {
  if (Sl) return wn;
  Sl = 1;
  var e = typeof Ct == "object" && Ct && Ct.Object === Object && Ct;
  return wn = e, wn;
}
var In, xl;
function ur() {
  if (xl) return In;
  xl = 1;
  var e = Lp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return In = t, In;
}
var Cn, Rl;
function Wr() {
  if (Rl) return Cn;
  Rl = 1;
  var e = ur(), r = e.Symbol;
  return Cn = r, Cn;
}
var qn, Tl;
function py() {
  if (Tl) return qn;
  Tl = 1;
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
  return qn = s, qn;
}
var En, kl;
function gy() {
  if (kl) return En;
  kl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return En = t, En;
}
var Sn, Pl;
function Lr() {
  if (Pl) return Sn;
  Pl = 1;
  var e = Wr(), r = py(), t = gy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return Sn = i, Sn;
}
var xn, Al;
function ar() {
  if (Al) return xn;
  Al = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return xn = e, xn;
}
var Rn, Ol;
function ft() {
  if (Ol) return Rn;
  Ol = 1;
  var e = Lr(), r = ar(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == s;
  }
  return Rn = i, Rn;
}
var Tn, Nl;
function vy() {
  if (Nl) return Tn;
  Nl = 1;
  var e = ur(), r = e["__core-js_shared__"];
  return Tn = r, Tn;
}
var kn, Dl;
function yy() {
  if (Dl) return kn;
  Dl = 1;
  var e = vy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return kn = t, kn;
}
var Pn, Ml;
function jp() {
  if (Ml) return Pn;
  Ml = 1;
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
  return Pn = t, Pn;
}
var An, $l;
function my() {
  if ($l) return An;
  $l = 1;
  var e = ft(), r = yy(), t = ar(), n = jp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, u = i.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var v = e(p) ? l : s;
    return v.test(n(p));
  }
  return An = d, An;
}
var On, Ll;
function by() {
  if (Ll) return On;
  Ll = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return On = e, On;
}
var Nn, jl;
function jr() {
  if (jl) return Nn;
  jl = 1;
  var e = my(), r = by();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return Nn = t, Nn;
}
var Dn, Fl;
function gu() {
  if (Fl) return Dn;
  Fl = 1;
  var e = jr(), r = ur(), t = e(r, "Map");
  return Dn = t, Dn;
}
var Mn, zl;
function Mt() {
  if (zl) return Mn;
  zl = 1;
  var e = jr(), r = e(Object, "create");
  return Mn = r, Mn;
}
var $n, Bl;
function _y() {
  if (Bl) return $n;
  Bl = 1;
  var e = Mt();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return $n = r, $n;
}
var Ln, Gl;
function wy() {
  if (Gl) return Ln;
  Gl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return Ln = e, Ln;
}
var jn, Ul;
function Iy() {
  if (Ul) return jn;
  Ul = 1;
  var e = Mt(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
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
var Fn, Kl;
function Cy() {
  if (Kl) return Fn;
  Kl = 1;
  var e = Mt(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return Fn = n, Fn;
}
var zn, Vl;
function qy() {
  if (Vl) return zn;
  Vl = 1;
  var e = Mt(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return zn = t, zn;
}
var Bn, Hl;
function Ey() {
  if (Hl) return Bn;
  Hl = 1;
  var e = _y(), r = wy(), t = Iy(), n = Cy(), a = qy();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Bn = s, Bn;
}
var Gn, Wl;
function Sy() {
  if (Wl) return Gn;
  Wl = 1;
  var e = Ey(), r = Dt(), t = gu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Gn = n, Gn;
}
var Un, Ql;
function xy() {
  if (Ql) return Un;
  Ql = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Un = e, Un;
}
var Kn, Yl;
function $t() {
  if (Yl) return Kn;
  Yl = 1;
  var e = xy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Kn = r, Kn;
}
var Vn, Jl;
function Ry() {
  if (Jl) return Vn;
  Jl = 1;
  var e = $t();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Vn = r, Vn;
}
var Hn, Xl;
function Ty() {
  if (Xl) return Hn;
  Xl = 1;
  var e = $t();
  function r(t) {
    return e(this, t).get(t);
  }
  return Hn = r, Hn;
}
var Wn, Zl;
function ky() {
  if (Zl) return Wn;
  Zl = 1;
  var e = $t();
  function r(t) {
    return e(this, t).has(t);
  }
  return Wn = r, Wn;
}
var Qn, ec;
function Py() {
  if (ec) return Qn;
  ec = 1;
  var e = $t();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Qn = r, Qn;
}
var Yn, rc;
function vu() {
  if (rc) return Yn;
  rc = 1;
  var e = Sy(), r = Ry(), t = Ty(), n = ky(), a = Py();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Yn = s, Yn;
}
var Jn, tc;
function Ay() {
  if (tc) return Jn;
  tc = 1;
  var e = Dt(), r = gu(), t = vu(), n = 200;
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
  return Jn = a, Jn;
}
var Xn, nc;
function Lt() {
  if (nc) return Xn;
  nc = 1;
  var e = Dt(), r = cy(), t = dy(), n = fy(), a = hy(), s = Ay();
  function i(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, Xn = i, Xn;
}
var Zn, ac;
function yu() {
  if (ac) return Zn;
  ac = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Zn = e, Zn;
}
var ea, ic;
function Fp() {
  if (ic) return ea;
  ic = 1;
  var e = jr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return ea = r, ea;
}
var ra, sc;
function jt() {
  if (sc) return ra;
  sc = 1;
  var e = Fp();
  function r(t, n, a) {
    n == "__proto__" && e ? e(t, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : t[n] = a;
  }
  return ra = r, ra;
}
var ta, oc;
function Ft() {
  if (oc) return ta;
  oc = 1;
  var e = jt(), r = Hr(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var u = s[i];
    (!(n.call(s, i) && r(u, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ta = a, ta;
}
var na, uc;
function ht() {
  if (uc) return na;
  uc = 1;
  var e = Ft(), r = jt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = i ? i(s[l], n[l], l, s, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(s, l, d) : e(s, l, d);
    }
    return s;
  }
  return na = t, na;
}
var aa, lc;
function Oy() {
  if (lc) return aa;
  lc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return aa = e, aa;
}
var ia, cc;
function hr() {
  if (cc) return ia;
  cc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return ia = e, ia;
}
var sa, dc;
function Ny() {
  if (dc) return sa;
  dc = 1;
  var e = Lr(), r = hr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return sa = n, sa;
}
var oa, fc;
function pt() {
  if (fc) return oa;
  fc = 1;
  var e = Ny(), r = hr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return oa = s, oa;
}
var ua, hc;
function Ne() {
  if (hc) return ua;
  hc = 1;
  var e = Array.isArray;
  return ua = e, ua;
}
var at = { exports: {} }, la, pc;
function Dy() {
  if (pc) return la;
  pc = 1;
  function e() {
    return !1;
  }
  return la = e, la;
}
at.exports;
var gc;
function Qr() {
  return gc || (gc = 1, function(e, r) {
    var t = ur(), n = Dy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(at, at.exports)), at.exports;
}
var ca, vc;
function zt() {
  if (vc) return ca;
  vc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return ca = t, ca;
}
var da, yc;
function mu() {
  if (yc) return da;
  yc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return da = r, da;
}
var fa, mc;
function My() {
  if (mc) return fa;
  mc = 1;
  var e = Lr(), r = mu(), t = hr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", v = "[object Set]", y = "[object String]", g = "[object WeakMap]", m = "[object ArrayBuffer]", A = "[object DataView]", T = "[object Float32Array]", L = "[object Float64Array]", F = "[object Int8Array]", E = "[object Int16Array]", b = "[object Int32Array]", S = "[object Uint8Array]", D = "[object Uint8ClampedArray]", W = "[object Uint16Array]", K = "[object Uint32Array]", z = {};
  z[T] = z[L] = z[F] = z[E] = z[b] = z[S] = z[D] = z[W] = z[K] = !0, z[n] = z[a] = z[m] = z[s] = z[A] = z[i] = z[o] = z[u] = z[c] = z[l] = z[d] = z[p] = z[v] = z[y] = z[g] = !1;
  function ee(re) {
    return t(re) && r(re.length) && !!z[e(re)];
  }
  return fa = ee, fa;
}
var ha, bc;
function Bt() {
  if (bc) return ha;
  bc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return ha = e, ha;
}
var it = { exports: {} };
it.exports;
var _c;
function bu() {
  return _c || (_c = 1, function(e, r) {
    var t = Lp(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s && t.process, o = function() {
      try {
        var u = a && a.require && a.require("util").types;
        return u || i && i.binding && i.binding("util");
      } catch {
      }
    }();
    e.exports = o;
  }(it, it.exports)), it.exports;
}
var pa, wc;
function gt() {
  if (wc) return pa;
  wc = 1;
  var e = My(), r = Bt(), t = bu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return pa = a, pa;
}
var ga, Ic;
function zp() {
  if (Ic) return ga;
  Ic = 1;
  var e = Oy(), r = pt(), t = Ne(), n = Qr(), a = zt(), s = gt(), i = Object.prototype, o = i.hasOwnProperty;
  function u(c, l) {
    var d = t(c), p = !d && r(c), v = !d && !p && n(c), y = !d && !p && !v && s(c), g = d || p || v || y, m = g ? e(c.length, String) : [], A = m.length;
    for (var T in c)
      (l || o.call(c, T)) && !(g && // Safari 9 has enumerable `arguments.length` in strict mode.
      (T == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      v && (T == "offset" || T == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (T == "buffer" || T == "byteLength" || T == "byteOffset") || // Skip index properties.
      a(T, A))) && m.push(T);
    return m;
  }
  return ga = u, ga;
}
var va, Cc;
function Gt() {
  if (Cc) return va;
  Cc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return va = r, va;
}
var ya, qc;
function Bp() {
  if (qc) return ya;
  qc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return ya = e, ya;
}
var ma, Ec;
function $y() {
  if (Ec) return ma;
  Ec = 1;
  var e = Bp(), r = e(Object.keys, Object);
  return ma = r, ma;
}
var ba, Sc;
function _u() {
  if (Sc) return ba;
  Sc = 1;
  var e = Gt(), r = $y(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return ba = a, ba;
}
var _a, xc;
function wr() {
  if (xc) return _a;
  xc = 1;
  var e = ft(), r = mu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return _a = t, _a;
}
var wa, Rc;
function Ar() {
  if (Rc) return wa;
  Rc = 1;
  var e = zp(), r = _u(), t = wr();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return wa = n, wa;
}
var Ia, Tc;
function Ly() {
  if (Tc) return Ia;
  Tc = 1;
  var e = ht(), r = Ar();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ia = t, Ia;
}
var Ca, kc;
function jy() {
  if (kc) return Ca;
  kc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Ca = e, Ca;
}
var qa, Pc;
function Fy() {
  if (Pc) return qa;
  Pc = 1;
  var e = ar(), r = Gt(), t = jy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), u = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || u.push(c);
    return u;
  }
  return qa = s, qa;
}
var Ea, Ac;
function Fr() {
  if (Ac) return Ea;
  Ac = 1;
  var e = zp(), r = Fy(), t = wr();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return Ea = n, Ea;
}
var Sa, Oc;
function zy() {
  if (Oc) return Sa;
  Oc = 1;
  var e = ht(), r = Fr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Sa = t, Sa;
}
var st = { exports: {} };
st.exports;
var Nc;
function Gp() {
  return Nc || (Nc = 1, function(e, r) {
    var t = ur(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(st, st.exports)), st.exports;
}
var xa, Dc;
function Up() {
  if (Dc) return xa;
  Dc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return xa = e, xa;
}
var Ra, Mc;
function Kp() {
  if (Mc) return Ra;
  Mc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return Ra = e, Ra;
}
var Ta, $c;
function Vp() {
  if ($c) return Ta;
  $c = 1;
  function e() {
    return [];
  }
  return Ta = e, Ta;
}
var ka, Lc;
function wu() {
  if (Lc) return ka;
  Lc = 1;
  var e = Kp(), r = Vp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return ka = s, ka;
}
var Pa, jc;
function By() {
  if (jc) return Pa;
  jc = 1;
  var e = ht(), r = wu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Pa = t, Pa;
}
var Aa, Fc;
function Iu() {
  if (Fc) return Aa;
  Fc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Aa = e, Aa;
}
var Oa, zc;
function Ut() {
  if (zc) return Oa;
  zc = 1;
  var e = Bp(), r = e(Object.getPrototypeOf, Object);
  return Oa = r, Oa;
}
var Na, Bc;
function Hp() {
  if (Bc) return Na;
  Bc = 1;
  var e = Iu(), r = Ut(), t = wu(), n = Vp(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Na = s, Na;
}
var Da, Gc;
function Gy() {
  if (Gc) return Da;
  Gc = 1;
  var e = ht(), r = Hp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Da = t, Da;
}
var Ma, Uc;
function Wp() {
  if (Uc) return Ma;
  Uc = 1;
  var e = Iu(), r = Ne();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Ma = t, Ma;
}
var $a, Kc;
function Qp() {
  if (Kc) return $a;
  Kc = 1;
  var e = Wp(), r = wu(), t = Ar();
  function n(a) {
    return e(a, t, r);
  }
  return $a = n, $a;
}
var La, Vc;
function Uy() {
  if (Vc) return La;
  Vc = 1;
  var e = Wp(), r = Hp(), t = Fr();
  function n(a) {
    return e(a, t, r);
  }
  return La = n, La;
}
var ja, Hc;
function Ky() {
  if (Hc) return ja;
  Hc = 1;
  var e = jr(), r = ur(), t = e(r, "DataView");
  return ja = t, ja;
}
var Fa, Wc;
function Vy() {
  if (Wc) return Fa;
  Wc = 1;
  var e = jr(), r = ur(), t = e(r, "Promise");
  return Fa = t, Fa;
}
var za, Qc;
function Yp() {
  if (Qc) return za;
  Qc = 1;
  var e = jr(), r = ur(), t = e(r, "Set");
  return za = t, za;
}
var Ba, Yc;
function Hy() {
  if (Yc) return Ba;
  Yc = 1;
  var e = jr(), r = ur(), t = e(r, "WeakMap");
  return Ba = t, Ba;
}
var Ga, Jc;
function Yr() {
  if (Jc) return Ga;
  Jc = 1;
  var e = Ky(), r = gu(), t = Vy(), n = Yp(), a = Hy(), s = Lr(), i = jp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", v = i(e), y = i(r), g = i(t), m = i(n), A = i(a), T = s;
  return (e && T(new e(new ArrayBuffer(1))) != p || r && T(new r()) != o || t && T(t.resolve()) != c || n && T(new n()) != l || a && T(new a()) != d) && (T = function(L) {
    var F = s(L), E = F == u ? L.constructor : void 0, b = E ? i(E) : "";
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
        case A:
          return d;
      }
    return F;
  }), Ga = T, Ga;
}
var Ua, Xc;
function Wy() {
  if (Xc) return Ua;
  Xc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ua = t, Ua;
}
var Ka, Zc;
function Jp() {
  if (Zc) return Ka;
  Zc = 1;
  var e = ur(), r = e.Uint8Array;
  return Ka = r, Ka;
}
var Va, ed;
function Cu() {
  if (ed) return Va;
  ed = 1;
  var e = Jp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Va = r, Va;
}
var Ha, rd;
function Qy() {
  if (rd) return Ha;
  rd = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Ha = r, Ha;
}
var Wa, td;
function Yy() {
  if (td) return Wa;
  td = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Wa = r, Wa;
}
var Qa, nd;
function Jy() {
  if (nd) return Qa;
  nd = 1;
  var e = Wr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Qa = n, Qa;
}
var Ya, ad;
function Xp() {
  if (ad) return Ya;
  ad = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Ya = r, Ya;
}
var Ja, id;
function Xy() {
  if (id) return Ja;
  id = 1;
  var e = Cu(), r = Qy(), t = Yy(), n = Jy(), a = Xp(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", v = "[object ArrayBuffer]", y = "[object DataView]", g = "[object Float32Array]", m = "[object Float64Array]", A = "[object Int8Array]", T = "[object Int16Array]", L = "[object Int32Array]", F = "[object Uint8Array]", E = "[object Uint8ClampedArray]", b = "[object Uint16Array]", S = "[object Uint32Array]";
  function D(W, K, z) {
    var ee = W.constructor;
    switch (K) {
      case v:
        return e(W);
      case s:
      case i:
        return new ee(+W);
      case y:
        return r(W, z);
      case g:
      case m:
      case A:
      case T:
      case L:
      case F:
      case E:
      case b:
      case S:
        return a(W, z);
      case o:
        return new ee();
      case u:
      case d:
        return new ee(W);
      case c:
        return t(W);
      case l:
        return new ee();
      case p:
        return n(W);
    }
  }
  return Ja = D, Ja;
}
var Xa, sd;
function Zp() {
  if (sd) return Xa;
  sd = 1;
  var e = ar(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Xa = t, Xa;
}
var Za, od;
function eg() {
  if (od) return Za;
  od = 1;
  var e = Zp(), r = Ut(), t = Gt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Za = n, Za;
}
var ei, ud;
function Zy() {
  if (ud) return ei;
  ud = 1;
  var e = Yr(), r = hr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ei = n, ei;
}
var ri, ld;
function em() {
  if (ld) return ri;
  ld = 1;
  var e = Zy(), r = Bt(), t = bu(), n = t && t.isMap, a = n ? r(n) : e;
  return ri = a, ri;
}
var ti, cd;
function rm() {
  if (cd) return ti;
  cd = 1;
  var e = Yr(), r = hr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ti = n, ti;
}
var ni, dd;
function tm() {
  if (dd) return ni;
  dd = 1;
  var e = rm(), r = Bt(), t = bu(), n = t && t.isSet, a = n ? r(n) : e;
  return ni = a, ni;
}
var ai, fd;
function rg() {
  if (fd) return ai;
  fd = 1;
  var e = Lt(), r = yu(), t = Ft(), n = Ly(), a = zy(), s = Gp(), i = Up(), o = By(), u = Gy(), c = Qp(), l = Uy(), d = Yr(), p = Wy(), v = Xy(), y = eg(), g = Ne(), m = Qr(), A = em(), T = ar(), L = tm(), F = Ar(), E = Fr(), b = 1, S = 2, D = 4, W = "[object Arguments]", K = "[object Array]", z = "[object Boolean]", ee = "[object Date]", re = "[object Error]", he = "[object Function]", N = "[object GeneratorFunction]", J = "[object Map]", ce = "[object Number]", P = "[object Object]", X = "[object RegExp]", x = "[object Set]", C = "[object String]", O = "[object Symbol]", oe = "[object WeakMap]", H = "[object ArrayBuffer]", xe = "[object DataView]", De = "[object Float32Array]", Or = "[object Float64Array]", cr = "[object Int8Array]", Ee = "[object Int16Array]", Cr = "[object Int32Array]", Xr = "[object Uint8Array]", pr = "[object Uint8ClampedArray]", qr = "[object Uint16Array]", Ge = "[object Uint32Array]", me = {};
  me[W] = me[K] = me[H] = me[xe] = me[z] = me[ee] = me[De] = me[Or] = me[cr] = me[Ee] = me[Cr] = me[J] = me[ce] = me[P] = me[X] = me[x] = me[C] = me[O] = me[Xr] = me[pr] = me[qr] = me[Ge] = !0, me[re] = me[he] = me[oe] = !1;
  function Je(pe, Le, Ue, Ce, Xe, de) {
    var qe, Ze = Le & b, sr = Le & S, Nr = Le & D;
    if (Ue && (qe = Xe ? Ue(pe, Ce, Xe, de) : Ue(pe)), qe !== void 0)
      return qe;
    if (!T(pe))
      return pe;
    var Dr = g(pe);
    if (Dr) {
      if (qe = p(pe), !Ze)
        return i(pe, qe);
    } else {
      var Z = d(pe), ne = Z == he || Z == N;
      if (m(pe))
        return s(pe, Ze);
      if (Z == P || Z == W || ne && !Xe) {
        if (qe = sr || ne ? {} : y(pe), !Ze)
          return sr ? u(pe, a(qe, pe)) : o(pe, n(qe, pe));
      } else {
        if (!me[Z])
          return Xe ? pe : {};
        qe = v(pe, Z, Ze);
      }
    }
    de || (de = new e());
    var je = de.get(pe);
    if (je)
      return je;
    de.set(pe, qe), L(pe) ? pe.forEach(function(Ke) {
      qe.add(Je(Ke, Le, Ue, Ke, pe, de));
    }) : A(pe) && pe.forEach(function(Ke, Ve) {
      qe.set(Ve, Je(Ke, Le, Ue, Ve, pe, de));
    });
    var dr = Nr ? sr ? l : c : sr ? E : F, gr = Dr ? void 0 : dr(pe);
    return r(gr || pe, function(Ke, Ve) {
      gr && (Ve = Ke, Ke = pe[Ve]), t(qe, Ve, Je(Ke, Le, Ue, Ve, pe, de));
    }), qe;
  }
  return ai = Je, ai;
}
var ii, hd;
function nm() {
  if (hd) return ii;
  hd = 1;
  var e = rg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ii = t, ii;
}
var si, pd;
function qu() {
  if (pd) return si;
  pd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return si = e, si;
}
var oi, gd;
function am() {
  if (gd) return oi;
  gd = 1;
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
  return oi = e, oi;
}
var ui, vd;
function Eu() {
  if (vd) return ui;
  vd = 1;
  var e = am(), r = e();
  return ui = r, ui;
}
var li, yd;
function Su() {
  if (yd) return li;
  yd = 1;
  var e = Eu(), r = Ar();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return li = t, li;
}
var ci, md;
function im() {
  if (md) return ci;
  md = 1;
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
  return ci = r, ci;
}
var di, bd;
function Kt() {
  if (bd) return di;
  bd = 1;
  var e = Su(), r = im(), t = r(e);
  return di = t, di;
}
var fi, _d;
function zr() {
  if (_d) return fi;
  _d = 1;
  function e(r) {
    return r;
  }
  return fi = e, fi;
}
var hi, wd;
function tg() {
  if (wd) return hi;
  wd = 1;
  var e = zr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return hi = r, hi;
}
var pi, Id;
function ng() {
  if (Id) return pi;
  Id = 1;
  var e = yu(), r = Kt(), t = tg(), n = Ne();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return pi = a, pi;
}
var gi, Cd;
function ag() {
  return Cd || (Cd = 1, gi = ng()), gi;
}
var vi, qd;
function sm() {
  if (qd) return vi;
  qd = 1;
  var e = Kt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return vi = r, vi;
}
var yi, Ed;
function om() {
  if (Ed) return yi;
  Ed = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return yi = r, yi;
}
var mi, Sd;
function um() {
  if (Sd) return mi;
  Sd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return mi = e, mi;
}
var bi, xd;
function ig() {
  if (xd) return bi;
  xd = 1;
  var e = vu(), r = om(), t = um();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, bi = n, bi;
}
var _i, Rd;
function lm() {
  if (Rd) return _i;
  Rd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return _i = e, _i;
}
var wi, Td;
function sg() {
  if (Td) return wi;
  Td = 1;
  function e(r, t) {
    return r.has(t);
  }
  return wi = e, wi;
}
var Ii, kd;
function og() {
  if (kd) return Ii;
  kd = 1;
  var e = ig(), r = lm(), t = sg(), n = 1, a = 2;
  function s(i, o, u, c, l, d) {
    var p = u & n, v = i.length, y = o.length;
    if (v != y && !(p && y > v))
      return !1;
    var g = d.get(i), m = d.get(o);
    if (g && m)
      return g == o && m == i;
    var A = -1, T = !0, L = u & a ? new e() : void 0;
    for (d.set(i, o), d.set(o, i); ++A < v; ) {
      var F = i[A], E = o[A];
      if (c)
        var b = p ? c(E, F, A, o, i, d) : c(F, E, A, i, o, d);
      if (b !== void 0) {
        if (b)
          continue;
        T = !1;
        break;
      }
      if (L) {
        if (!r(o, function(S, D) {
          if (!t(L, D) && (F === S || l(F, S, u, c, d)))
            return L.push(D);
        })) {
          T = !1;
          break;
        }
      } else if (!(F === E || l(F, E, u, c, d))) {
        T = !1;
        break;
      }
    }
    return d.delete(i), d.delete(o), T;
  }
  return Ii = s, Ii;
}
var Ci, Pd;
function cm() {
  if (Pd) return Ci;
  Pd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ci = e, Ci;
}
var qi, Ad;
function xu() {
  if (Ad) return qi;
  Ad = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return qi = e, qi;
}
var Ei, Od;
function dm() {
  if (Od) return Ei;
  Od = 1;
  var e = Wr(), r = Jp(), t = Hr(), n = og(), a = cm(), s = xu(), i = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", v = "[object RegExp]", y = "[object Set]", g = "[object String]", m = "[object Symbol]", A = "[object ArrayBuffer]", T = "[object DataView]", L = e ? e.prototype : void 0, F = L ? L.valueOf : void 0;
  function E(b, S, D, W, K, z, ee) {
    switch (D) {
      case T:
        if (b.byteLength != S.byteLength || b.byteOffset != S.byteOffset)
          return !1;
        b = b.buffer, S = S.buffer;
      case A:
        return !(b.byteLength != S.byteLength || !z(new r(b), new r(S)));
      case u:
      case c:
      case p:
        return t(+b, +S);
      case l:
        return b.name == S.name && b.message == S.message;
      case v:
      case g:
        return b == S + "";
      case d:
        var re = a;
      case y:
        var he = W & i;
        if (re || (re = s), b.size != S.size && !he)
          return !1;
        var N = ee.get(b);
        if (N)
          return N == S;
        W |= o, ee.set(b, S);
        var J = n(re(b), re(S), W, K, z, ee);
        return ee.delete(b), J;
      case m:
        if (F)
          return F.call(b) == F.call(S);
    }
    return !1;
  }
  return Ei = E, Ei;
}
var Si, Nd;
function fm() {
  if (Nd) return Si;
  Nd = 1;
  var e = Qp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, u, c, l) {
    var d = o & r, p = e(s), v = p.length, y = e(i), g = y.length;
    if (v != g && !d)
      return !1;
    for (var m = v; m--; ) {
      var A = p[m];
      if (!(d ? A in i : n.call(i, A)))
        return !1;
    }
    var T = l.get(s), L = l.get(i);
    if (T && L)
      return T == i && L == s;
    var F = !0;
    l.set(s, i), l.set(i, s);
    for (var E = d; ++m < v; ) {
      A = p[m];
      var b = s[A], S = i[A];
      if (u)
        var D = d ? u(S, b, A, i, s, l) : u(b, S, A, s, i, l);
      if (!(D === void 0 ? b === S || c(b, S, o, u, l) : D)) {
        F = !1;
        break;
      }
      E || (E = A == "constructor");
    }
    if (F && !E) {
      var W = s.constructor, K = i.constructor;
      W != K && "constructor" in s && "constructor" in i && !(typeof W == "function" && W instanceof W && typeof K == "function" && K instanceof K) && (F = !1);
    }
    return l.delete(s), l.delete(i), F;
  }
  return Si = a, Si;
}
var xi, Dd;
function hm() {
  if (Dd) return xi;
  Dd = 1;
  var e = Lt(), r = og(), t = dm(), n = fm(), a = Yr(), s = Ne(), i = Qr(), o = gt(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, v = p.hasOwnProperty;
  function y(g, m, A, T, L, F) {
    var E = s(g), b = s(m), S = E ? l : a(g), D = b ? l : a(m);
    S = S == c ? d : S, D = D == c ? d : D;
    var W = S == d, K = D == d, z = S == D;
    if (z && i(g)) {
      if (!i(m))
        return !1;
      E = !0, W = !1;
    }
    if (z && !W)
      return F || (F = new e()), E || o(g) ? r(g, m, A, T, L, F) : t(g, m, S, A, T, L, F);
    if (!(A & u)) {
      var ee = W && v.call(g, "__wrapped__"), re = K && v.call(m, "__wrapped__");
      if (ee || re) {
        var he = ee ? g.value() : g, N = re ? m.value() : m;
        return F || (F = new e()), L(he, N, A, T, F);
      }
    }
    return z ? (F || (F = new e()), n(g, m, A, T, L, F)) : !1;
  }
  return xi = y, xi;
}
var Ri, Md;
function ug() {
  if (Md) return Ri;
  Md = 1;
  var e = hm(), r = hr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return Ri = t, Ri;
}
var Ti, $d;
function pm() {
  if ($d) return Ti;
  $d = 1;
  var e = Lt(), r = ug(), t = 1, n = 2;
  function a(s, i, o, u) {
    var c = o.length, l = c, d = !u;
    if (s == null)
      return !l;
    for (s = Object(s); c--; ) {
      var p = o[c];
      if (d && p[2] ? p[1] !== s[p[0]] : !(p[0] in s))
        return !1;
    }
    for (; ++c < l; ) {
      p = o[c];
      var v = p[0], y = s[v], g = p[1];
      if (d && p[2]) {
        if (y === void 0 && !(v in s))
          return !1;
      } else {
        var m = new e();
        if (u)
          var A = u(y, g, v, s, i, m);
        if (!(A === void 0 ? r(g, y, t | n, u, m) : A))
          return !1;
      }
    }
    return !0;
  }
  return Ti = a, Ti;
}
var ki, Ld;
function lg() {
  if (Ld) return ki;
  Ld = 1;
  var e = ar();
  function r(t) {
    return t === t && !e(t);
  }
  return ki = r, ki;
}
var Pi, jd;
function gm() {
  if (jd) return Pi;
  jd = 1;
  var e = lg(), r = Ar();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return Pi = t, Pi;
}
var Ai, Fd;
function cg() {
  if (Fd) return Ai;
  Fd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Ai = e, Ai;
}
var Oi, zd;
function vm() {
  if (zd) return Oi;
  zd = 1;
  var e = pm(), r = gm(), t = cg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Oi = n, Oi;
}
var Ni, Bd;
function Jr() {
  if (Bd) return Ni;
  Bd = 1;
  var e = Lr(), r = hr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Ni = n, Ni;
}
var Di, Gd;
function Ru() {
  if (Gd) return Di;
  Gd = 1;
  var e = Ne(), r = Jr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Di = a, Di;
}
var Mi, Ud;
function ym() {
  if (Ud) return Mi;
  Ud = 1;
  var e = vu(), r = "Expected a function";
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
  return t.Cache = e, Mi = t, Mi;
}
var $i, Kd;
function mm() {
  if (Kd) return $i;
  Kd = 1;
  var e = ym(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return $i = t, $i;
}
var Li, Vd;
function bm() {
  if (Vd) return Li;
  Vd = 1;
  var e = mm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, u, c) {
      s.push(u ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return Li = n, Li;
}
var ji, Hd;
function Vt() {
  if (Hd) return ji;
  Hd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return ji = e, ji;
}
var Fi, Wd;
function _m() {
  if (Wd) return Fi;
  Wd = 1;
  var e = Wr(), r = Vt(), t = Ne(), n = Jr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return Fi = i, Fi;
}
var zi, Qd;
function dg() {
  if (Qd) return zi;
  Qd = 1;
  var e = _m();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return zi = r, zi;
}
var Bi, Yd;
function Ht() {
  if (Yd) return Bi;
  Yd = 1;
  var e = Ne(), r = Ru(), t = bm(), n = dg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return Bi = a, Bi;
}
var Gi, Jd;
function vt() {
  if (Jd) return Gi;
  Jd = 1;
  var e = Jr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Gi = r, Gi;
}
var Ui, Xd;
function Wt() {
  if (Xd) return Ui;
  Xd = 1;
  var e = Ht(), r = vt();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Ui = t, Ui;
}
var Ki, Zd;
function wm() {
  if (Zd) return Ki;
  Zd = 1;
  var e = Wt();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Ki = r, Ki;
}
var Vi, ef;
function Im() {
  if (ef) return Vi;
  ef = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Vi = e, Vi;
}
var Hi, rf;
function fg() {
  if (rf) return Hi;
  rf = 1;
  var e = Ht(), r = pt(), t = Ne(), n = zt(), a = mu(), s = vt();
  function i(o, u, c) {
    u = e(u, o);
    for (var l = -1, d = u.length, p = !1; ++l < d; ) {
      var v = s(u[l]);
      if (!(p = o != null && c(o, v)))
        break;
      o = o[v];
    }
    return p || ++l != d ? p : (d = o == null ? 0 : o.length, !!d && a(d) && n(v, d) && (t(o) || r(o)));
  }
  return Hi = i, Hi;
}
var Wi, tf;
function hg() {
  if (tf) return Wi;
  tf = 1;
  var e = Im(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Wi = t, Wi;
}
var Qi, nf;
function Cm() {
  if (nf) return Qi;
  nf = 1;
  var e = ug(), r = wm(), t = hg(), n = Ru(), a = lg(), s = cg(), i = vt(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? s(i(l), d) : function(p) {
      var v = r(p, l);
      return v === void 0 && v === d ? t(p, l) : e(d, v, o | u);
    };
  }
  return Qi = c, Qi;
}
var Yi, af;
function pg() {
  if (af) return Yi;
  af = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Yi = e, Yi;
}
var Ji, sf;
function qm() {
  if (sf) return Ji;
  sf = 1;
  var e = Wt();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Ji = r, Ji;
}
var Xi, of;
function Em() {
  if (of) return Xi;
  of = 1;
  var e = pg(), r = qm(), t = Ru(), n = vt();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return Xi = a, Xi;
}
var Zi, uf;
function Ir() {
  if (uf) return Zi;
  uf = 1;
  var e = vm(), r = Cm(), t = zr(), n = Ne(), a = Em();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return Zi = s, Zi;
}
var es, lf;
function gg() {
  if (lf) return es;
  lf = 1;
  var e = Kp(), r = sm(), t = Ir(), n = Ne();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return es = a, es;
}
var rs, cf;
function Sm() {
  if (cf) return rs;
  cf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return rs = t, rs;
}
var ts, df;
function vg() {
  if (df) return ts;
  df = 1;
  var e = Sm(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return ts = t, ts;
}
var ns, ff;
function xm() {
  if (ff) return ns;
  ff = 1;
  var e = _u(), r = Yr(), t = pt(), n = Ne(), a = wr(), s = Qr(), i = Gt(), o = gt(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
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
      if (d.call(v, g))
        return !1;
    return !0;
  }
  return ns = p, ns;
}
var as, hf;
function yg() {
  if (hf) return as;
  hf = 1;
  function e(r) {
    return r === void 0;
  }
  return as = e, as;
}
var is, pf;
function mg() {
  if (pf) return is;
  pf = 1;
  var e = Kt(), r = wr();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      i[++s] = a(o, u, c);
    }), i;
  }
  return is = t, is;
}
var ss, gf;
function bg() {
  if (gf) return ss;
  gf = 1;
  var e = Vt(), r = Ir(), t = mg(), n = Ne();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return ss = a, ss;
}
var os, vf;
function Rm() {
  if (vf) return os;
  vf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return os = e, os;
}
var us, yf;
function Tm() {
  if (yf) return us;
  yf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, u) {
      n = a ? (a = !1, i) : t(n, i, o, u);
    }), n;
  }
  return us = e, us;
}
var ls, mf;
function _g() {
  if (mf) return ls;
  mf = 1;
  var e = Rm(), r = Kt(), t = Ir(), n = Tm(), a = Ne();
  function s(i, o, u) {
    var c = a(i) ? e : n, l = arguments.length < 3;
    return c(i, t(o, 4), u, l, r);
  }
  return ls = s, ls;
}
var cs, bf;
function km() {
  if (bf) return cs;
  bf = 1;
  var e = Lr(), r = Ne(), t = hr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return cs = a, cs;
}
var ds, _f;
function Pm() {
  if (_f) return ds;
  _f = 1;
  var e = pg(), r = e("length");
  return ds = r, ds;
}
var fs, wf;
function Am() {
  if (wf) return fs;
  wf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function u(c) {
    return o.test(c);
  }
  return fs = u, fs;
}
var hs, If;
function Om() {
  if (If) return hs;
  If = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", v = "\\u200d", y = c + "?", g = "[" + s + "]?", m = "(?:" + v + "(?:" + [l, d, p].join("|") + ")" + g + y + ")*", A = g + y + m, T = "(?:" + [l + o + "?", o, d, p, i].join("|") + ")", L = RegExp(u + "(?=" + u + ")|" + T + A, "g");
  function F(E) {
    for (var b = L.lastIndex = 0; L.test(E); )
      ++b;
    return b;
  }
  return hs = F, hs;
}
var ps, Cf;
function Nm() {
  if (Cf) return ps;
  Cf = 1;
  var e = Pm(), r = Am(), t = Om();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return ps = n, ps;
}
var gs, qf;
function Dm() {
  if (qf) return gs;
  qf = 1;
  var e = _u(), r = Yr(), t = wr(), n = km(), a = Nm(), s = "[object Map]", i = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == s || c == i ? u.size : e(u).length;
  }
  return gs = o, gs;
}
var vs, Ef;
function Mm() {
  if (Ef) return vs;
  Ef = 1;
  var e = yu(), r = Zp(), t = Su(), n = Ir(), a = Ut(), s = Ne(), i = Qr(), o = ft(), u = ar(), c = gt();
  function l(d, p, v) {
    var y = s(d), g = y || i(d) || c(d);
    if (p = n(p, 4), v == null) {
      var m = d && d.constructor;
      g ? v = y ? new m() : [] : u(d) ? v = o(m) ? r(a(d)) : {} : v = {};
    }
    return (g ? e : t)(d, function(A, T, L) {
      return p(v, A, T, L);
    }), v;
  }
  return vs = l, vs;
}
var ys, Sf;
function $m() {
  if (Sf) return ys;
  Sf = 1;
  var e = Wr(), r = pt(), t = Ne(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return ys = a, ys;
}
var ms, xf;
function Tu() {
  if (xf) return ms;
  xf = 1;
  var e = Iu(), r = $m();
  function t(n, a, s, i, o) {
    var u = -1, c = n.length;
    for (s || (s = r), o || (o = []); ++u < c; ) {
      var l = n[u];
      a > 0 && s(l) ? a > 1 ? t(l, a - 1, s, i, o) : e(o, l) : i || (o[o.length] = l);
    }
    return o;
  }
  return ms = t, ms;
}
var bs, Rf;
function Lm() {
  if (Rf) return bs;
  Rf = 1;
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
  return bs = e, bs;
}
var _s, Tf;
function wg() {
  if (Tf) return _s;
  Tf = 1;
  var e = Lm(), r = Math.max;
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
  return _s = t, _s;
}
var ws, kf;
function jm() {
  if (kf) return ws;
  kf = 1;
  var e = qu(), r = Fp(), t = zr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return ws = n, ws;
}
var Is, Pf;
function Fm() {
  if (Pf) return Is;
  Pf = 1;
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
  return Is = n, Is;
}
var Cs, Af;
function Ig() {
  if (Af) return Cs;
  Af = 1;
  var e = jm(), r = Fm(), t = r(e);
  return Cs = t, Cs;
}
var qs, Of;
function Qt() {
  if (Of) return qs;
  Of = 1;
  var e = zr(), r = wg(), t = Ig();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return qs = n, qs;
}
var Es, Nf;
function Cg() {
  if (Nf) return Es;
  Nf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return Es = e, Es;
}
var Ss, Df;
function zm() {
  if (Df) return Ss;
  Df = 1;
  function e(r) {
    return r !== r;
  }
  return Ss = e, Ss;
}
var xs, Mf;
function Bm() {
  if (Mf) return xs;
  Mf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return xs = e, xs;
}
var Rs, $f;
function Gm() {
  if ($f) return Rs;
  $f = 1;
  var e = Cg(), r = zm(), t = Bm();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return Rs = n, Rs;
}
var Ts, Lf;
function Um() {
  if (Lf) return Ts;
  Lf = 1;
  var e = Gm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Ts = r, Ts;
}
var ks, jf;
function Km() {
  if (jf) return ks;
  jf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return ks = e, ks;
}
var Ps, Ff;
function Vm() {
  if (Ff) return Ps;
  Ff = 1;
  function e() {
  }
  return Ps = e, Ps;
}
var As, zf;
function Hm() {
  if (zf) return As;
  zf = 1;
  var e = Yp(), r = Vm(), t = xu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return As = a, As;
}
var Os, Bf;
function Wm() {
  if (Bf) return Os;
  Bf = 1;
  var e = ig(), r = Um(), t = Km(), n = sg(), a = Hm(), s = xu(), i = 200;
  function o(u, c, l) {
    var d = -1, p = r, v = u.length, y = !0, g = [], m = g;
    if (l)
      y = !1, p = t;
    else if (v >= i) {
      var A = c ? null : a(u);
      if (A)
        return s(A);
      y = !1, p = n, m = new e();
    } else
      m = c ? [] : g;
    e:
      for (; ++d < v; ) {
        var T = u[d], L = c ? c(T) : T;
        if (T = l || T !== 0 ? T : 0, y && L === L) {
          for (var F = m.length; F--; )
            if (m[F] === L)
              continue e;
          c && m.push(L), g.push(T);
        } else p(m, L, l) || (m !== g && m.push(L), g.push(T));
      }
    return g;
  }
  return Os = o, Os;
}
var Ns, Gf;
function qg() {
  if (Gf) return Ns;
  Gf = 1;
  var e = wr(), r = hr();
  function t(n) {
    return r(n) && e(n);
  }
  return Ns = t, Ns;
}
var Ds, Uf;
function Qm() {
  if (Uf) return Ds;
  Uf = 1;
  var e = Tu(), r = Qt(), t = Wm(), n = qg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Ds = a, Ds;
}
var Ms, Kf;
function Ym() {
  if (Kf) return Ms;
  Kf = 1;
  var e = Vt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ms = r, Ms;
}
var $s, Vf;
function Eg() {
  if (Vf) return $s;
  Vf = 1;
  var e = Ym(), r = Ar();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return $s = t, $s;
}
var Ls, Hf;
function ir() {
  if (Hf) return Ls;
  Hf = 1;
  var e;
  if (typeof pu == "function")
    try {
      e = {
        clone: nm(),
        constant: qu(),
        each: ag(),
        filter: gg(),
        has: vg(),
        isArray: Ne(),
        isEmpty: xm(),
        isFunction: ft(),
        isUndefined: yg(),
        keys: Ar(),
        map: bg(),
        reduce: _g(),
        size: Dm(),
        transform: Mm(),
        union: Qm(),
        values: Eg()
      };
    } catch {
    }
  return e || (e = window._), Ls = e, Ls;
}
var js, Wf;
function ku() {
  if (Wf) return js;
  Wf = 1;
  var e = ir();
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
    return e.filter(this.nodes(), function(d) {
      return e.isEmpty(l._in[d]);
    });
  }, a.prototype.sinks = function() {
    var l = this;
    return e.filter(this.nodes(), function(d) {
      return e.isEmpty(l._out[d]);
    });
  }, a.prototype.setNodes = function(l, d) {
    var p = arguments, v = this;
    return e.each(l, function(y) {
      p.length > 1 ? v.setNode(y, d) : v.setNode(y);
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
      var p = function(v) {
        d.removeEdge(d._edgeObjs[v]);
      };
      delete this._nodes[l], this._isCompound && (this._removeFromParentsChildList(l), delete this._parent[l], e.each(this.children(l), function(v) {
        d.setParent(v);
      }), delete this._children[l]), e.each(e.keys(this._in[l]), p), delete this._in[l], delete this._preds[l], e.each(e.keys(this._out[l]), p), delete this._out[l], delete this._sucs[l], --this._nodeCount;
    }
    return this;
  }, a.prototype.setParent = function(l, d) {
    if (!this._isCompound)
      throw new Error("Cannot set parent in a non-compound graph");
    if (e.isUndefined(d))
      d = t;
    else {
      d += "";
      for (var p = d; !e.isUndefined(p); p = this.parent(p))
        if (p === l)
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
    var p = this;
    e.each(this._nodes, function(g, m) {
      l(m) && d.setNode(m, g);
    }), e.each(this._edgeObjs, function(g) {
      d.hasNode(g.v) && d.hasNode(g.w) && d.setEdge(g, p.edge(g));
    });
    var v = {};
    function y(g) {
      var m = p.parent(g);
      return m === void 0 || d.hasNode(m) ? (v[g] = m, m) : m in v ? v[m] : y(m);
    }
    return this._isCompound && e.each(d.nodes(), function(g) {
      d.setParent(g, y(g));
    }), d;
  }, a.prototype.setDefaultEdgeLabel = function(l) {
    return e.isFunction(l) || (l = e.constant(l)), this._defaultEdgeLabelFn = l, this;
  }, a.prototype.edgeCount = function() {
    return this._edgeCount;
  }, a.prototype.edges = function() {
    return e.values(this._edgeObjs);
  }, a.prototype.setPath = function(l, d) {
    var p = this, v = arguments;
    return e.reduce(l, function(y, g) {
      return v.length > 1 ? p.setEdge(y, g, d) : p.setEdge(y, g), g;
    }), this;
  }, a.prototype.setEdge = function() {
    var l, d, p, v, y = !1, g = arguments[0];
    typeof g == "object" && g !== null && "v" in g ? (l = g.v, d = g.w, p = g.name, arguments.length === 2 && (v = arguments[1], y = !0)) : (l = g, d = arguments[1], p = arguments[3], arguments.length > 2 && (v = arguments[2], y = !0)), l = "" + l, d = "" + d, e.isUndefined(p) || (p = "" + p);
    var m = o(this._isDirected, l, d, p);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = v), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[m] = y ? v : this._defaultEdgeLabelFn(l, d, p);
    var A = u(this._isDirected, l, d, p);
    return l = A.v, d = A.w, Object.freeze(A), this._edgeObjs[m] = A, s(this._preds[d], l), s(this._sucs[l], d), this._in[d][m] = A, this._out[l][m] = A, this._edgeCount++, this;
  }, a.prototype.edge = function(l, d, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return this._edgeLabels[v];
  }, a.prototype.hasEdge = function(l, d, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return e.has(this._edgeLabels, v);
  }, a.prototype.removeEdge = function(l, d, p) {
    var v = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p), y = this._edgeObjs[v];
    return y && (l = y.v, d = y.w, delete this._edgeLabels[v], delete this._edgeObjs[v], i(this._preds[d], l), i(this._sucs[l], d), delete this._in[d][v], delete this._out[l][v], this._edgeCount--), this;
  }, a.prototype.inEdges = function(l, d) {
    var p = this._in[l];
    if (p) {
      var v = e.values(p);
      return d ? e.filter(v, function(y) {
        return y.v === d;
      }) : v;
    }
  }, a.prototype.outEdges = function(l, d) {
    var p = this._out[l];
    if (p) {
      var v = e.values(p);
      return d ? e.filter(v, function(y) {
        return y.w === d;
      }) : v;
    }
  }, a.prototype.nodeEdges = function(l, d) {
    var p = this.inEdges(l, d);
    if (p)
      return p.concat(this.outEdges(l, d));
  };
  function s(l, d) {
    l[d] ? l[d]++ : l[d] = 1;
  }
  function i(l, d) {
    --l[d] || delete l[d];
  }
  function o(l, d, p, v) {
    var y = "" + d, g = "" + p;
    if (!l && y > g) {
      var m = y;
      y = g, g = m;
    }
    return y + n + g + n + (e.isUndefined(v) ? r : v);
  }
  function u(l, d, p, v) {
    var y = "" + d, g = "" + p;
    if (!l && y > g) {
      var m = y;
      y = g, g = m;
    }
    var A = { v: y, w: g };
    return v && (A.name = v), A;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return js;
}
var Fs, Qf;
function Jm() {
  return Qf || (Qf = 1, Fs = "2.1.8"), Fs;
}
var zs, Yf;
function Xm() {
  return Yf || (Yf = 1, zs = {
    Graph: ku(),
    version: Jm()
  }), zs;
}
var Bs, Jf;
function Zm() {
  if (Jf) return Bs;
  Jf = 1;
  var e = ir(), r = ku();
  Bs = {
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
  return Bs;
}
var Gs, Xf;
function eb() {
  if (Xf) return Gs;
  Xf = 1;
  var e = ir();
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
var Us, Zf;
function Sg() {
  if (Zf) return Us;
  Zf = 1;
  var e = ir();
  Us = r;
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
  }, Us;
}
var Ks, eh;
function xg() {
  if (eh) return Ks;
  eh = 1;
  var e = ir(), r = Sg();
  Ks = n;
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
    var c = {}, l = new r(), d, p, v = function(y) {
      var g = y.v !== d ? y.v : y.w, m = c[g], A = o(y), T = p.distance + A;
      if (A < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + A);
      T < m.distance && (m.distance = T, m.predecessor = d, l.decrease(g, T));
    };
    for (s.nodes().forEach(function(y) {
      var g = y === i ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: g }, l.add(y, g);
    }); l.size() > 0 && (d = l.removeMin(), p = c[d], p.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(v);
    return c;
  }
  return Ks;
}
var Vs, rh;
function rb() {
  if (rh) return Vs;
  rh = 1;
  var e = xg(), r = ir();
  Vs = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Vs;
}
var Hs, th;
function Rg() {
  if (th) return Hs;
  th = 1;
  var e = ir();
  Hs = r;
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
        var l = [], d;
        do
          d = a.pop(), s[d].onStack = !1, l.push(d);
        while (u !== d);
        i.push(l);
      }
    }
    return t.nodes().forEach(function(u) {
      e.has(s, u) || o(u);
    }), i;
  }
  return Hs;
}
var Ws, nh;
function tb() {
  if (nh) return Ws;
  nh = 1;
  var e = ir(), r = Rg();
  Ws = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Ws;
}
var Qs, ah;
function nb() {
  if (ah) return Qs;
  ah = 1;
  var e = ir();
  Qs = t;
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
        var d = l.v === c ? l.w : l.v, p = s(l);
        o[c][d] = { distance: p, predecessor: c };
      });
    }), u.forEach(function(c) {
      var l = o[c];
      u.forEach(function(d) {
        var p = o[d];
        u.forEach(function(v) {
          var y = p[c], g = l[v], m = p[v], A = y.distance + g.distance;
          A < m.distance && (m.distance = A, m.predecessor = g.predecessor);
        });
      });
    }), o;
  }
  return Qs;
}
var Ys, ih;
function Tg() {
  if (ih) return Ys;
  ih = 1;
  var e = ir();
  Ys = r, r.CycleException = t;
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
  return t.prototype = new Error(), Ys;
}
var Js, sh;
function ab() {
  if (sh) return Js;
  sh = 1;
  var e = Tg();
  Js = r;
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
  return Js;
}
var Xs, oh;
function kg() {
  if (oh) return Xs;
  oh = 1;
  var e = ir();
  Xs = r;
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
  return Xs;
}
var Zs, uh;
function ib() {
  if (uh) return Zs;
  uh = 1;
  var e = kg();
  Zs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Zs;
}
var eo, lh;
function sb() {
  if (lh) return eo;
  lh = 1;
  var e = kg();
  eo = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return eo;
}
var ro, ch;
function ob() {
  if (ch) return ro;
  ch = 1;
  var e = ir(), r = ku(), t = Sg();
  ro = n;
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
    for (var d = !1; u.size() > 0; ) {
      if (c = u.removeMin(), e.has(o, c))
        i.setEdge(c, o[c]);
      else {
        if (d)
          throw new Error("Input graph is not connected: " + a);
        d = !0;
      }
      a.nodeEdges(c).forEach(l);
    }
    return i;
  }
  return ro;
}
var to, dh;
function ub() {
  return dh || (dh = 1, to = {
    components: eb(),
    dijkstra: xg(),
    dijkstraAll: rb(),
    findCycles: tb(),
    floydWarshall: nb(),
    isAcyclic: ab(),
    postorder: ib(),
    preorder: sb(),
    prim: ob(),
    tarjan: Rg(),
    topsort: Tg()
  }), to;
}
var no, fh;
function lb() {
  if (fh) return no;
  fh = 1;
  var e = Xm();
  return no = {
    Graph: e.Graph,
    json: Zm(),
    alg: ub(),
    version: e.version
  }, no;
}
var kt;
if (typeof pu == "function")
  try {
    kt = lb();
  } catch {
  }
kt || (kt = window.graphlib);
var lr = kt, ao, hh;
function cb() {
  if (hh) return ao;
  hh = 1;
  var e = rg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return ao = n, ao;
}
var io, ph;
function Yt() {
  if (ph) return io;
  ph = 1;
  var e = Hr(), r = wr(), t = zt(), n = ar();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var u = typeof i;
    return (u == "number" ? r(o) && t(i, o.length) : u == "string" && i in o) ? e(o[i], s) : !1;
  }
  return io = a, io;
}
var so, gh;
function db() {
  if (gh) return so;
  gh = 1;
  var e = Qt(), r = Hr(), t = Yt(), n = Fr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], v = n(p), y = -1, g = v.length; ++y < g; ) {
        var m = v[y], A = o[m];
        (A === void 0 || r(A, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return so = i, so;
}
var oo, vh;
function fb() {
  if (vh) return oo;
  vh = 1;
  var e = Ir(), r = wr(), t = Ar();
  function n(a) {
    return function(s, i, o) {
      var u = Object(s);
      if (!r(s)) {
        var c = e(i, 3);
        s = t(s), i = function(d) {
          return c(u[d], d, u);
        };
      }
      var l = a(s, i, o);
      return l > -1 ? u[c ? s[l] : l] : void 0;
    };
  }
  return oo = n, oo;
}
var uo, yh;
function hb() {
  if (yh) return uo;
  yh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return uo = r, uo;
}
var lo, mh;
function pb() {
  if (mh) return lo;
  mh = 1;
  var e = hb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return lo = t, lo;
}
var co, bh;
function gb() {
  if (bh) return co;
  bh = 1;
  var e = pb(), r = ar(), t = Jr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
    var d = s.test(c);
    return d || i.test(c) ? o(c.slice(2), d ? 2 : 8) : a.test(c) ? n : +c;
  }
  return co = u, co;
}
var fo, _h;
function Pg() {
  if (_h) return fo;
  _h = 1;
  var e = gb(), r = 1 / 0, t = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === r || a === -r) {
      var s = a < 0 ? -1 : 1;
      return s * t;
    }
    return a === a ? a : 0;
  }
  return fo = n, fo;
}
var ho, wh;
function vb() {
  if (wh) return ho;
  wh = 1;
  var e = Pg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return ho = r, ho;
}
var po, Ih;
function yb() {
  if (Ih) return po;
  Ih = 1;
  var e = Cg(), r = Ir(), t = vb(), n = Math.max;
  function a(s, i, o) {
    var u = s == null ? 0 : s.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(s, r(i, 3), c);
  }
  return po = a, po;
}
var go, Ch;
function mb() {
  if (Ch) return go;
  Ch = 1;
  var e = fb(), r = yb(), t = e(r);
  return go = t, go;
}
var vo, qh;
function Ag() {
  if (qh) return vo;
  qh = 1;
  var e = Tu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return vo = r, vo;
}
var yo, Eh;
function bb() {
  if (Eh) return yo;
  Eh = 1;
  var e = Eu(), r = tg(), t = Fr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return yo = n, yo;
}
var mo, Sh;
function _b() {
  if (Sh) return mo;
  Sh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return mo = e, mo;
}
var bo, xh;
function wb() {
  if (xh) return bo;
  xh = 1;
  var e = jt(), r = Su(), t = Ir();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, u, c) {
      e(i, u, s(o, u, c));
    }), i;
  }
  return bo = n, bo;
}
var _o, Rh;
function Pu() {
  if (Rh) return _o;
  Rh = 1;
  var e = Jr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return _o = r, _o;
}
var wo, Th;
function Ib() {
  if (Th) return wo;
  Th = 1;
  function e(r, t) {
    return r > t;
  }
  return wo = e, wo;
}
var Io, kh;
function Cb() {
  if (kh) return Io;
  kh = 1;
  var e = Pu(), r = Ib(), t = zr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Io = n, Io;
}
var Co, Ph;
function Og() {
  if (Ph) return Co;
  Ph = 1;
  var e = jt(), r = Hr();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Co = t, Co;
}
var qo, Ah;
function qb() {
  if (Ah) return qo;
  Ah = 1;
  var e = Lr(), r = Ut(), t = hr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, u = i.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == u;
  }
  return qo = c, qo;
}
var Eo, Oh;
function Ng() {
  if (Oh) return Eo;
  Oh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return Eo = e, Eo;
}
var So, Nh;
function Eb() {
  if (Nh) return So;
  Nh = 1;
  var e = ht(), r = Fr();
  function t(n) {
    return e(n, r(n));
  }
  return So = t, So;
}
var xo, Dh;
function Sb() {
  if (Dh) return xo;
  Dh = 1;
  var e = Og(), r = Gp(), t = Xp(), n = Up(), a = eg(), s = pt(), i = Ne(), o = qg(), u = Qr(), c = ft(), l = ar(), d = qb(), p = gt(), v = Ng(), y = Eb();
  function g(m, A, T, L, F, E, b) {
    var S = v(m, T), D = v(A, T), W = b.get(D);
    if (W) {
      e(m, T, W);
      return;
    }
    var K = E ? E(S, D, T + "", m, A, b) : void 0, z = K === void 0;
    if (z) {
      var ee = i(D), re = !ee && u(D), he = !ee && !re && p(D);
      K = D, ee || re || he ? i(S) ? K = S : o(S) ? K = n(S) : re ? (z = !1, K = r(D, !0)) : he ? (z = !1, K = t(D, !0)) : K = [] : d(D) || s(D) ? (K = S, s(S) ? K = y(S) : (!l(S) || c(S)) && (K = a(D))) : z = !1;
    }
    z && (b.set(D, K), F(K, D, L, E, b), b.delete(D)), e(m, T, K);
  }
  return xo = g, xo;
}
var Ro, Mh;
function xb() {
  if (Mh) return Ro;
  Mh = 1;
  var e = Lt(), r = Og(), t = Eu(), n = Sb(), a = ar(), s = Fr(), i = Ng();
  function o(u, c, l, d, p) {
    u !== c && t(c, function(v, y) {
      if (p || (p = new e()), a(v))
        n(u, c, y, l, o, d, p);
      else {
        var g = d ? d(i(u, y), v, y + "", u, c, p) : void 0;
        g === void 0 && (g = v), r(u, y, g);
      }
    }, s);
  }
  return Ro = o, Ro;
}
var To, $h;
function Rb() {
  if ($h) return To;
  $h = 1;
  var e = Qt(), r = Yt();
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
var ko, Lh;
function Tb() {
  if (Lh) return ko;
  Lh = 1;
  var e = xb(), r = Rb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return ko = t, ko;
}
var Po, jh;
function Dg() {
  if (jh) return Po;
  jh = 1;
  function e(r, t) {
    return r < t;
  }
  return Po = e, Po;
}
var Ao, Fh;
function kb() {
  if (Fh) return Ao;
  Fh = 1;
  var e = Pu(), r = Dg(), t = zr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Ao = n, Ao;
}
var Oo, zh;
function Pb() {
  if (zh) return Oo;
  zh = 1;
  var e = Pu(), r = Ir(), t = Dg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Oo = n, Oo;
}
var No, Bh;
function Ab() {
  if (Bh) return No;
  Bh = 1;
  var e = ur(), r = function() {
    return e.Date.now();
  };
  return No = r, No;
}
var Do, Gh;
function Ob() {
  if (Gh) return Do;
  Gh = 1;
  var e = Ft(), r = Ht(), t = zt(), n = ar(), a = vt();
  function s(i, o, u, c) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var l = -1, d = o.length, p = d - 1, v = i; v != null && ++l < d; ) {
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
  return Do = s, Do;
}
var Mo, Uh;
function Nb() {
  if (Uh) return Mo;
  Uh = 1;
  var e = Wt(), r = Ob(), t = Ht();
  function n(a, s, i) {
    for (var o = -1, u = s.length, c = {}; ++o < u; ) {
      var l = s[o], d = e(a, l);
      i(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Mo = n, Mo;
}
var $o, Kh;
function Db() {
  if (Kh) return $o;
  Kh = 1;
  var e = Nb(), r = hg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return $o = t, $o;
}
var Lo, Vh;
function Mb() {
  if (Vh) return Lo;
  Vh = 1;
  var e = Ag(), r = wg(), t = Ig();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return Lo = n, Lo;
}
var jo, Hh;
function $b() {
  if (Hh) return jo;
  Hh = 1;
  var e = Db(), r = Mb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return jo = t, jo;
}
var Fo, Wh;
function Lb() {
  if (Wh) return Fo;
  Wh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, u = r(e((a - n) / (s || 1)), 0), c = Array(u); u--; )
      c[i ? u : ++o] = n, n += s;
    return c;
  }
  return Fo = t, Fo;
}
var zo, Qh;
function jb() {
  if (Qh) return zo;
  Qh = 1;
  var e = Lb(), r = Yt(), t = Pg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return zo = n, zo;
}
var Bo, Yh;
function Fb() {
  if (Yh) return Bo;
  Yh = 1;
  var e = jb(), r = e();
  return Bo = r, Bo;
}
var Go, Jh;
function zb() {
  if (Jh) return Go;
  Jh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Go = e, Go;
}
var Uo, Xh;
function Bb() {
  if (Xh) return Uo;
  Xh = 1;
  var e = Jr();
  function r(t, n) {
    if (t !== n) {
      var a = t !== void 0, s = t === null, i = t === t, o = e(t), u = n !== void 0, c = n === null, l = n === n, d = e(n);
      if (!c && !d && !o && t > n || o && u && l && !c && !d || s && u && l || !a && l || !i)
        return 1;
      if (!s && !o && !d && t < n || d && a && i && !s && !o || c && a && i || !u && i || !l)
        return -1;
    }
    return 0;
  }
  return Uo = r, Uo;
}
var Ko, Zh;
function Gb() {
  if (Zh) return Ko;
  Zh = 1;
  var e = Bb();
  function r(t, n, a) {
    for (var s = -1, i = t.criteria, o = n.criteria, u = i.length, c = a.length; ++s < u; ) {
      var l = e(i[s], o[s]);
      if (l) {
        if (s >= c)
          return l;
        var d = a[s];
        return l * (d == "desc" ? -1 : 1);
      }
    }
    return t.index - n.index;
  }
  return Ko = r, Ko;
}
var Vo, ep;
function Ub() {
  if (ep) return Vo;
  ep = 1;
  var e = Vt(), r = Wt(), t = Ir(), n = mg(), a = zb(), s = Bt(), i = Gb(), o = zr(), u = Ne();
  function c(l, d, p) {
    d.length ? d = e(d, function(g) {
      return u(g) ? function(m) {
        return r(m, g.length === 1 ? g[0] : g);
      } : g;
    }) : d = [o];
    var v = -1;
    d = e(d, s(t));
    var y = n(l, function(g, m, A) {
      var T = e(d, function(L) {
        return L(g);
      });
      return { criteria: T, index: ++v, value: g };
    });
    return a(y, function(g, m) {
      return i(g, m, p);
    });
  }
  return Vo = c, Vo;
}
var Ho, rp;
function Kb() {
  if (rp) return Ho;
  rp = 1;
  var e = Tu(), r = Ub(), t = Qt(), n = Yt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Ho = a, Ho;
}
var Wo, tp;
function Vb() {
  if (tp) return Wo;
  tp = 1;
  var e = dg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Wo = t, Wo;
}
var Qo, np;
function Hb() {
  if (np) return Qo;
  np = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var u = a < i ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Qo = e, Qo;
}
var Yo, ap;
function Wb() {
  if (ap) return Yo;
  ap = 1;
  var e = Ft(), r = Hb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Yo = t, Yo;
}
var Pt;
if (typeof pu == "function")
  try {
    Pt = {
      cloneDeep: cb(),
      constant: qu(),
      defaults: db(),
      each: ag(),
      filter: gg(),
      find: mb(),
      flatten: Ag(),
      forEach: ng(),
      forIn: bb(),
      has: vg(),
      isUndefined: yg(),
      last: _b(),
      map: bg(),
      mapValues: wb(),
      max: Cb(),
      merge: Tb(),
      min: kb(),
      minBy: Pb(),
      now: Ab(),
      pick: $b(),
      range: Fb(),
      reduce: _g(),
      sortBy: Kb(),
      uniqueId: Vb(),
      values: Eg(),
      zipObject: Wb()
    };
  } catch {
  }
Pt || (Pt = window._);
var Pe = Pt, Qb = Jt;
function Jt() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Jt.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Mg(r), r;
};
Jt.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Mg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Jt.prototype.toString = function() {
  for (var e = [], r = this._sentinel, t = r._prev; t !== r; )
    e.push(JSON.stringify(t, Yb)), t = t._prev;
  return "[" + e.join(", ") + "]";
};
function Mg(e) {
  e._prev._next = e._next, e._next._prev = e._prev, delete e._next, delete e._prev;
}
function Yb(e, r) {
  if (e !== "_next" && e !== "_prev")
    return r;
}
var yr = Pe, Jb = lr.Graph, Xb = Qb, Zb = r_, e_ = yr.constant(1);
function r_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = n_(e, r || e_), n = t_(t.graph, t.buckets, t.zeroIdx);
  return yr.flatten(yr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function t_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Jo(e, r, t, i);
    for (; i = a.dequeue(); )
      Jo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Jo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Jo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return yr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), u = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), u.out -= o, cu(r, t, u);
  }), yr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), u = i.w, c = e.node(u);
    c.in -= o, cu(r, t, c);
  }), e.removeNode(n.v), s;
}
function n_(e, r) {
  var t = new Jb(), n = 0, a = 0;
  yr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), yr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = yr.range(a + n + 3).map(function() {
    return new Xb();
  }), i = n + 1;
  return yr.forEach(t.nodes(), function(o) {
    cu(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function cu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var $r = Pe, a_ = Zb, i_ = {
  run: s_,
  undo: u_
};
function s_(e) {
  var r = e.graph().acyclicer === "greedy" ? a_(e, t(e)) : o_(e);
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
function o_(e) {
  var r = [], t = {}, n = {};
  function a(s) {
    $r.has(n, s) || (n[s] = !0, t[s] = !0, $r.forEach(e.outEdges(s), function(i) {
      $r.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return $r.forEach(e.nodes(), a), r;
}
function u_(e) {
  $r.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var be = Pe, $g = lr.Graph, Ye = {
  addDummyNode: Lg,
  simplify: l_,
  asNonCompoundGraph: c_,
  successorWeights: d_,
  predecessorWeights: f_,
  intersectRect: h_,
  buildLayerMatrix: p_,
  normalizeRanks: g_,
  removeEmptyRanks: v_,
  addBorderNode: y_,
  maxRank: jg,
  partition: m_,
  time: b_,
  notime: __
};
function Lg(e, r, t, n) {
  var a;
  do
    a = be.uniqueId(n);
  while (e.hasNode(a));
  return t.dummy = r, e.setNode(a, t), a;
}
function l_(e) {
  var r = new $g().setGraph(e.graph());
  return be.forEach(e.nodes(), function(t) {
    r.setNode(t, e.node(t));
  }), be.forEach(e.edges(), function(t) {
    var n = r.edge(t.v, t.w) || { weight: 0, minlen: 1 }, a = e.edge(t);
    r.setEdge(t.v, t.w, {
      weight: n.weight + a.weight,
      minlen: Math.max(n.minlen, a.minlen)
    });
  }), r;
}
function c_(e) {
  var r = new $g({ multigraph: e.isMultigraph() }).setGraph(e.graph());
  return be.forEach(e.nodes(), function(t) {
    e.children(t).length || r.setNode(t, e.node(t));
  }), be.forEach(e.edges(), function(t) {
    r.setEdge(t, e.edge(t));
  }), r;
}
function d_(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.outEdges(t), function(a) {
      n[a.w] = (n[a.w] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function f_(e) {
  var r = be.map(e.nodes(), function(t) {
    var n = {};
    return be.forEach(e.inEdges(t), function(a) {
      n[a.v] = (n[a.v] || 0) + e.edge(a).weight;
    }), n;
  });
  return be.zipObject(e.nodes(), r);
}
function h_(e, r) {
  var t = e.x, n = e.y, a = r.x - t, s = r.y - n, i = e.width / 2, o = e.height / 2;
  if (!a && !s)
    throw new Error("Not possible to find intersection inside of the rectangle");
  var u, c;
  return Math.abs(s) * i > Math.abs(a) * o ? (s < 0 && (o = -o), u = o * a / s, c = o) : (a < 0 && (i = -i), u = i, c = i * s / a), { x: t + u, y: n + c };
}
function p_(e) {
  var r = be.map(be.range(jg(e) + 1), function() {
    return [];
  });
  return be.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = n.rank;
    be.isUndefined(a) || (r[a][n.order] = t);
  }), r;
}
function g_(e) {
  var r = be.min(be.map(e.nodes(), function(t) {
    return e.node(t).rank;
  }));
  be.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    be.has(n, "rank") && (n.rank -= r);
  });
}
function v_(e) {
  var r = be.min(be.map(e.nodes(), function(s) {
    return e.node(s).rank;
  })), t = [];
  be.forEach(e.nodes(), function(s) {
    var i = e.node(s).rank - r;
    t[i] || (t[i] = []), t[i].push(s);
  });
  var n = 0, a = e.graph().nodeRankFactor;
  be.forEach(t, function(s, i) {
    be.isUndefined(s) && i % a !== 0 ? --n : n && be.forEach(s, function(o) {
      e.node(o).rank += n;
    });
  });
}
function y_(e, r, t, n) {
  var a = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (a.rank = t, a.order = n), Lg(e, "border", a, r);
}
function jg(e) {
  return be.max(be.map(e.nodes(), function(r) {
    var t = e.node(r).rank;
    if (!be.isUndefined(t))
      return t;
  }));
}
function m_(e, r) {
  var t = { lhs: [], rhs: [] };
  return be.forEach(e, function(n) {
    r(n) ? t.lhs.push(n) : t.rhs.push(n);
  }), t;
}
function b_(e, r) {
  var t = be.now();
  try {
    return r();
  } finally {
    console.log(e + " time: " + (be.now() - t) + "ms");
  }
}
function __(e, r) {
  return r();
}
var Fg = Pe, w_ = Ye, I_ = {
  run: C_,
  undo: E_
};
function C_(e) {
  e.graph().dummyChains = [], Fg.forEach(e.edges(), function(r) {
    q_(e, r);
  });
}
function q_(e, r) {
  var t = r.v, n = e.node(t).rank, a = r.w, s = e.node(a).rank, i = r.name, o = e.edge(r), u = o.labelRank;
  if (s !== n + 1) {
    e.removeEdge(r);
    var c, l, d;
    for (d = 0, ++n; n < s; ++d, ++n)
      o.points = [], l = {
        width: 0,
        height: 0,
        edgeLabel: o,
        edgeObj: r,
        rank: n
      }, c = w_.addDummyNode(e, "edge", l, "_d"), n === u && (l.width = o.width, l.height = o.height, l.dummy = "edge-label", l.labelpos = o.labelpos), e.setEdge(t, c, { weight: o.weight }, i), d === 0 && e.graph().dummyChains.push(c), t = c;
    e.setEdge(t, a, { weight: o.weight }, i);
  }
}
function E_(e) {
  Fg.forEach(e.graph().dummyChains, function(r) {
    var t = e.node(r), n = t.edgeLabel, a;
    for (e.setEdge(t.edgeObj, n); t.dummy; )
      a = e.successors(r)[0], e.removeNode(r), n.points.push({ x: t.x, y: t.y }), t.dummy === "edge-label" && (n.x = t.x, n.y = t.y, n.width = t.width, n.height = t.height), r = a, t = e.node(r);
  });
}
var qt = Pe, Xt = {
  longestPath: S_,
  slack: x_
};
function S_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (qt.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = qt.min(qt.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  qt.forEach(e.sources(), t);
}
function x_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var At = Pe, R_ = lr.Graph, Ot = Xt.slack, zg = T_;
function T_(e) {
  var r = new R_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; k_(r, e) < n; )
    a = P_(r, e), s = r.hasNode(a.v) ? Ot(e, a) : -Ot(e, a), A_(r, e, s);
  return r;
}
function k_(e, r) {
  function t(n) {
    At.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Ot(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return At.forEach(e.nodes(), t), e.nodeCount();
}
function P_(e, r) {
  return At.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Ot(r, t);
  });
}
function A_(e, r, t) {
  At.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var _r = Pe, O_ = zg, N_ = Xt.slack, D_ = Xt.longestPath, M_ = lr.alg.preorder, $_ = lr.alg.postorder, L_ = Ye.simplify, j_ = Br;
Br.initLowLimValues = Ou;
Br.initCutValues = Au;
Br.calcCutValue = Bg;
Br.leaveEdge = Ug;
Br.enterEdge = Kg;
Br.exchangeEdges = Vg;
function Br(e) {
  e = L_(e), D_(e);
  var r = O_(e);
  Ou(r), Au(r, e);
  for (var t, n; t = Ug(r); )
    n = Kg(r, e, t), Vg(r, e, t, n);
}
function Au(e, r) {
  var t = $_(e, e.nodes());
  t = t.slice(0, t.length - 1), _r.forEach(t, function(n) {
    F_(e, r, n);
  });
}
function F_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Bg(e, r, t);
}
function Bg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, _r.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === s, p = r.edge(u).weight;
      if (o += d ? p : -p, B_(e, t, l)) {
        var v = e.edge(t, l).cutvalue;
        o += d ? -v : v;
      }
    }
  }), o;
}
function Ou(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Gg(e, {}, 1, r);
}
function Gg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, _r.forEach(e.neighbors(n), function(o) {
    _r.has(r, o) || (t = Gg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Ug(e) {
  return _r.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Kg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, u = !1;
  s.lim > i.lim && (o = i, u = !0);
  var c = _r.filter(r.edges(), function(l) {
    return u === ip(e, e.node(l.v), o) && u !== ip(e, e.node(l.w), o);
  });
  return _r.minBy(c, function(l) {
    return N_(r, l);
  });
}
function Vg(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Ou(e), Au(e, r), z_(e, r);
}
function z_(e, r) {
  var t = _r.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = M_(e, t);
  n = n.slice(1), _r.forEach(n, function(a) {
    var s = e.node(a).parent, i = r.edge(a, s), o = !1;
    i || (i = r.edge(s, a), o = !0), r.node(a).rank = r.node(s).rank + (o ? i.minlen : -i.minlen);
  });
}
function B_(e, r, t) {
  return e.hasEdge(r, t);
}
function ip(e, r, t) {
  return t.low <= r.lim && r.lim <= t.lim;
}
var G_ = Xt, Hg = G_.longestPath, U_ = zg, K_ = j_, V_ = H_;
function H_(e) {
  switch (e.graph().ranker) {
    case "network-simplex":
      sp(e);
      break;
    case "tight-tree":
      Q_(e);
      break;
    case "longest-path":
      W_(e);
      break;
    default:
      sp(e);
  }
}
var W_ = Hg;
function Q_(e) {
  Hg(e), U_(e);
}
function sp(e) {
  K_(e);
}
var du = Pe, Y_ = J_;
function J_(e) {
  var r = Z_(e);
  du.forEach(e.graph().dummyChains, function(t) {
    for (var n = e.node(t), a = n.edgeObj, s = X_(e, r, a.v, a.w), i = s.path, o = s.lca, u = 0, c = i[u], l = !0; t !== a.w; ) {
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
function X_(e, r, t, n) {
  var a = [], s = [], i = Math.min(r[t].low, r[n].low), o = Math.max(r[t].lim, r[n].lim), u, c;
  u = t;
  do
    u = e.parent(u), a.push(u);
  while (u && (r[u].low > i || o > r[u].lim));
  for (c = u, u = n; (u = e.parent(u)) !== c; )
    s.push(u);
  return { path: a.concat(s.reverse()), lca: c };
}
function Z_(e) {
  var r = {}, t = 0;
  function n(a) {
    var s = t;
    du.forEach(e.children(a), n), r[a] = { low: s, lim: t++ };
  }
  return du.forEach(e.children(), n), r;
}
var mr = Pe, fu = Ye, ew = {
  run: rw,
  cleanup: aw
};
function rw(e) {
  var r = fu.addDummyNode(e, "root", {}, "_root"), t = tw(e), n = mr.max(mr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, mr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = nw(e) + 1;
  mr.forEach(e.children(), function(i) {
    Wg(e, r, a, s, n, t, i);
  }), e.graph().nodeRankFactor = a;
}
function Wg(e, r, t, n, a, s, i) {
  var o = e.children(i);
  if (!o.length) {
    i !== r && e.setEdge(r, i, { weight: 0, minlen: t });
    return;
  }
  var u = fu.addBorderNode(e, "_bt"), c = fu.addBorderNode(e, "_bb"), l = e.node(i);
  e.setParent(u, i), l.borderTop = u, e.setParent(c, i), l.borderBottom = c, mr.forEach(o, function(d) {
    Wg(e, r, t, n, a, s, d);
    var p = e.node(d), v = p.borderTop ? p.borderTop : d, y = p.borderBottom ? p.borderBottom : d, g = p.borderTop ? n : 2 * n, m = v !== y ? 1 : a - s[i] + 1;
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
function tw(e) {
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
function nw(e) {
  return mr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function aw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, mr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Xo = Pe, iw = Ye, sw = ow;
function ow(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Xo.forEach(n, r), Xo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        op(e, "borderLeft", "_bl", t, a, s), op(e, "borderRight", "_br", t, a, s);
    }
  }
  Xo.forEach(e.children(), r);
}
function op(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], u = iw.addDummyNode(e, "border", i, t);
  a[r][s] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var fr = Pe, uw = {
  adjust: lw,
  undo: cw
};
function lw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "lr" || r === "rl") && Qg(e);
}
function cw(e) {
  var r = e.graph().rankdir.toLowerCase();
  (r === "bt" || r === "rl") && dw(e), (r === "lr" || r === "rl") && (fw(e), Qg(e));
}
function Qg(e) {
  fr.forEach(e.nodes(), function(r) {
    up(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    up(e.edge(r));
  });
}
function up(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function dw(e) {
  fr.forEach(e.nodes(), function(r) {
    Zo(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    fr.forEach(t.points, Zo), fr.has(t, "y") && Zo(t);
  });
}
function Zo(e) {
  e.y = -e.y;
}
function fw(e) {
  fr.forEach(e.nodes(), function(r) {
    eu(e.node(r));
  }), fr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    fr.forEach(t.points, eu), fr.has(t, "x") && eu(t);
  });
}
function eu(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var vr = Pe, hw = pw;
function pw(e) {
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
var Sr = Pe, gw = vw;
function vw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += yw(e, r[n - 1], r[n]);
  return t;
}
function yw(e, r, t) {
  for (var n = Sr.zipObject(
    t,
    Sr.map(t, function(c, l) {
      return l;
    })
  ), a = Sr.flatten(Sr.map(r, function(c) {
    return Sr.sortBy(Sr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = Sr.map(new Array(i), function() {
    return 0;
  }), u = 0;
  return Sr.forEach(a.forEach(function(c) {
    var l = c.pos + s;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var lp = Pe, mw = bw;
function bw(e, r) {
  return lp.map(r, function(t) {
    var n = e.inEdges(t);
    if (n.length) {
      var a = lp.reduce(n, function(s, i) {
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
var rr = Pe, _w = ww;
function ww(e, r) {
  var t = {};
  rr.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    rr.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), rr.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !rr.isUndefined(s) && !rr.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = rr.filter(t, function(a) {
    return !a.indegree;
  });
  return Iw(n);
}
function Iw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (rr.isUndefined(i.barycenter) || rr.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Cw(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), rr.forEach(a.in.reverse(), t(a)), rr.forEach(a.out, n(a));
  }
  return rr.map(
    rr.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return rr.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Cw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var ot = Pe, qw = Ye, Ew = Sw;
function Sw(e, r) {
  var t = qw.partition(e, function(l) {
    return ot.has(l, "barycenter");
  }), n = t.lhs, a = ot.sortBy(t.rhs, function(l) {
    return -l.i;
  }), s = [], i = 0, o = 0, u = 0;
  n.sort(xw(!!r)), u = cp(s, a, u), ot.forEach(n, function(l) {
    u += l.vs.length, s.push(l.vs), i += l.barycenter * l.weight, o += l.weight, u = cp(s, a, u);
  });
  var c = { vs: ot.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function cp(e, r, t) {
  for (var n; r.length && (n = ot.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function xw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Rr = Pe, Rw = mw, Tw = _w, kw = Ew, Pw = Yg;
function Yg(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, u = {};
  i && (a = Rr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Rw(e, a);
  Rr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var g = Yg(e, y.v, t, n);
      u[y.v] = g, Rr.has(g, "barycenter") && Ow(y, g);
    }
  });
  var l = Tw(c, t);
  Aw(l, u);
  var d = kw(l, n);
  if (i && (d.vs = Rr.flatten([i, d.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), v = e.node(e.predecessors(o)[0]);
    Rr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + v.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Aw(e, r) {
  Rr.forEach(e, function(t) {
    t.vs = Rr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Ow(e, r) {
  Rr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var ut = Pe, Nw = lr.Graph, Dw = Mw;
function Mw(e, r, t) {
  var n = $w(e), a = new Nw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return ut.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), ut.forEach(e[t](s), function(u) {
      var c = u.v === s ? u.w : u.v, l = a.edge(c, s), d = ut.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, s, { weight: e.edge(u).weight + d });
    }), ut.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function $w(e) {
  for (var r; e.hasNode(r = ut.uniqueId("_root")); ) ;
  return r;
}
var Lw = Pe, jw = Fw;
function Fw(e, r, t) {
  var n = {}, a;
  Lw.forEach(t, function(s) {
    for (var i = e.parent(s), o, u; i; ) {
      if (o = e.parent(i), o ? (u = n[o], n[o] = i) : (u = a, a = i), u && u !== i) {
        r.setEdge(u, i);
        return;
      }
      i = o;
    }
  });
}
var kr = Pe, zw = hw, Bw = gw, Gw = Pw, Uw = Dw, Kw = jw, Vw = lr.Graph, dp = Ye, Hw = Ww;
function Ww(e) {
  var r = dp.maxRank(e), t = fp(e, kr.range(1, r + 1), "inEdges"), n = fp(e, kr.range(r - 1, -1, -1), "outEdges"), a = zw(e);
  hp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, u = 0; u < 4; ++o, ++u) {
    Qw(o % 2 ? t : n, o % 4 >= 2), a = dp.buildLayerMatrix(e);
    var c = Bw(e, a);
    c < s && (u = 0, i = kr.cloneDeep(a), s = c);
  }
  hp(e, i);
}
function fp(e, r, t) {
  return kr.map(r, function(n) {
    return Uw(e, n, t);
  });
}
function Qw(e, r) {
  var t = new Vw();
  kr.forEach(e, function(n) {
    var a = n.graph().root, s = Gw(n, a, t, r);
    kr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Kw(n, t, s.vs);
  });
}
function hp(e, r) {
  kr.forEach(r, function(t) {
    kr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var se = Pe, Yw = lr.Graph, Jw = Ye, Xw = {
  positionX: l1
};
function Zw(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, u = a.length, c = se.last(s);
    return se.forEach(s, function(l, d) {
      var p = r1(e, l), v = p ? e.node(p).order : u;
      (p || l === c) && (se.forEach(s.slice(o, d + 1), function(y) {
        se.forEach(e.predecessors(y), function(g) {
          var m = e.node(g), A = m.order;
          (A < i || v < A) && !(m.dummy && e.node(y).dummy) && Jg(t, g, y);
        });
      }), o = d + 1, i = v);
    }), s;
  }
  return se.reduce(r, n), t;
}
function e1(e, r) {
  var t = {};
  function n(s, i, o, u, c) {
    var l;
    se.forEach(se.range(i, o), function(d) {
      l = s[d], e.node(l).dummy && se.forEach(e.predecessors(l), function(p) {
        var v = e.node(p);
        v.dummy && (v.order < u || v.order > c) && Jg(t, p, l);
      });
    });
  }
  function a(s, i) {
    var o = -1, u, c = 0;
    return se.forEach(i, function(l, d) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(i, c, d, o, u), c = d, o = u);
      }
      n(i, c, i.length, u, s.length);
    }), i;
  }
  return se.reduce(r, a), t;
}
function r1(e, r) {
  if (e.node(r).dummy)
    return se.find(e.predecessors(r), function(t) {
      return e.node(t).dummy;
    });
}
function Jg(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  var a = e[r];
  a || (e[r] = a = {}), a[t] = !0;
}
function t1(e, r, t) {
  if (r > t) {
    var n = r;
    r = t, t = n;
  }
  return se.has(e[r], t);
}
function n1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return se.forEach(r, function(o) {
    se.forEach(o, function(u, c) {
      a[u] = u, s[u] = u, i[u] = c;
    });
  }), se.forEach(r, function(o) {
    var u = -1;
    se.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = se.sortBy(l, function(g) {
          return i[g];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), v = Math.ceil(d); p <= v; ++p) {
          var y = l[p];
          s[c] === c && u < i[y] && !t1(t, c, y) && (s[y] = c, s[c] = a[c] = a[y], u = i[y]);
        }
      }
    });
  }), { root: a, align: s };
}
function a1(e, r, t, n, a) {
  var s = {}, i = i1(e, r, t, a), o = a ? "borderLeft" : "borderRight";
  function u(d, p) {
    for (var v = i.nodes(), y = v.pop(), g = {}; y; )
      g[y] ? d(y) : (g[y] = !0, v.push(y), v = v.concat(p(y))), y = v.pop();
  }
  function c(d) {
    s[d] = i.inEdges(d).reduce(function(p, v) {
      return Math.max(p, s[v.v] + i.edge(v));
    }, 0);
  }
  function l(d) {
    var p = i.outEdges(d).reduce(function(y, g) {
      return Math.min(y, s[g.w] - i.edge(g));
    }, Number.POSITIVE_INFINITY), v = e.node(d);
    p !== Number.POSITIVE_INFINITY && v.borderType !== o && (s[d] = Math.max(s[d], p));
  }
  return u(c, i.predecessors.bind(i)), u(l, i.successors.bind(i)), se.forEach(n, function(d) {
    s[d] = s[t[d]];
  }), s;
}
function i1(e, r, t, n) {
  var a = new Yw(), s = e.graph(), i = c1(s.nodesep, s.edgesep, n);
  return se.forEach(r, function(o) {
    var u;
    se.forEach(o, function(c) {
      var l = t[c];
      if (a.setNode(l), u) {
        var d = t[u], p = a.edge(d, l);
        a.setEdge(d, l, Math.max(i(e, c, u), p || 0));
      }
      u = c;
    });
  }), a;
}
function s1(e, r) {
  return se.minBy(se.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return se.forIn(t, function(s, i) {
      var o = d1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function o1(e, r) {
  var t = se.values(r), n = se.min(t), a = se.max(t);
  se.forEach(["u", "d"], function(s) {
    se.forEach(["l", "r"], function(i) {
      var o = s + i, u = e[o], c;
      if (u !== r) {
        var l = se.values(u);
        c = i === "l" ? n - se.min(l) : a - se.max(l), c && (e[o] = se.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function u1(e, r) {
  return se.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = se.sortBy(se.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function l1(e) {
  var r = Jw.buildLayerMatrix(e), t = se.merge(
    Zw(e, r),
    e1(e, r)
  ), n = {}, a;
  se.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : se.values(r).reverse(), se.forEach(["l", "r"], function(o) {
      o === "r" && (a = se.map(a, function(d) {
        return se.values(d).reverse();
      }));
      var u = (i === "u" ? e.predecessors : e.successors).bind(e), c = n1(e, a, t, u), l = a1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = se.mapValues(l, function(d) {
        return -d;
      })), n[i + o] = l;
    });
  });
  var s = s1(e, n);
  return o1(n, s), u1(n, e.graph().align);
}
function c1(e, r, t) {
  return function(n, a, s) {
    var i = n.node(a), o = n.node(s), u = 0, c;
    if (u += i.width / 2, se.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (i.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, se.has(o, "labelpos"))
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
function d1(e, r) {
  return e.node(r).width;
}
var lt = Pe, Xg = Ye, f1 = Xw.positionX, h1 = p1;
function p1(e) {
  e = Xg.asNonCompoundGraph(e), g1(e), lt.forEach(f1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function g1(e) {
  var r = Xg.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  lt.forEach(r, function(a) {
    var s = lt.max(lt.map(a, function(i) {
      return e.node(i).height;
    }));
    lt.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var fe = Pe, pp = i_, gp = I_, v1 = V_, y1 = Ye.normalizeRanks, m1 = Y_, b1 = Ye.removeEmptyRanks, vp = ew, _1 = sw, yp = uw, w1 = Hw, I1 = h1, Pr = Ye, C1 = lr.Graph, q1 = E1;
function E1(e, r) {
  var t = r && r.debugTiming ? Pr.time : Pr.notime;
  t("layout", function() {
    var n = t("  buildLayoutGraph", function() {
      return M1(e);
    });
    t("  runLayout", function() {
      S1(n, t);
    }), t("  updateInputGraph", function() {
      x1(e, n);
    });
  });
}
function S1(e, r) {
  r("    makeSpaceForEdgeLabels", function() {
    $1(e);
  }), r("    removeSelfEdges", function() {
    V1(e);
  }), r("    acyclic", function() {
    pp.run(e);
  }), r("    nestingGraph.run", function() {
    vp.run(e);
  }), r("    rank", function() {
    v1(Pr.asNonCompoundGraph(e));
  }), r("    injectEdgeLabelProxies", function() {
    L1(e);
  }), r("    removeEmptyRanks", function() {
    b1(e);
  }), r("    nestingGraph.cleanup", function() {
    vp.cleanup(e);
  }), r("    normalizeRanks", function() {
    y1(e);
  }), r("    assignRankMinMax", function() {
    j1(e);
  }), r("    removeEdgeLabelProxies", function() {
    F1(e);
  }), r("    normalize.run", function() {
    gp.run(e);
  }), r("    parentDummyChains", function() {
    m1(e);
  }), r("    addBorderSegments", function() {
    _1(e);
  }), r("    order", function() {
    w1(e);
  }), r("    insertSelfEdges", function() {
    H1(e);
  }), r("    adjustCoordinateSystem", function() {
    yp.adjust(e);
  }), r("    position", function() {
    I1(e);
  }), r("    positionSelfEdges", function() {
    W1(e);
  }), r("    removeBorderNodes", function() {
    K1(e);
  }), r("    normalize.undo", function() {
    gp.undo(e);
  }), r("    fixupEdgeLabelCoords", function() {
    G1(e);
  }), r("    undoCoordinateSystem", function() {
    yp.undo(e);
  }), r("    translateGraph", function() {
    z1(e);
  }), r("    assignNodeIntersects", function() {
    B1(e);
  }), r("    reversePoints", function() {
    U1(e);
  }), r("    acyclic.undo", function() {
    pp.undo(e);
  });
}
function x1(e, r) {
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t), a = r.node(t);
    n && (n.x = a.x, n.y = a.y, r.children(t).length && (n.width = a.width, n.height = a.height));
  }), fe.forEach(e.edges(), function(t) {
    var n = e.edge(t), a = r.edge(t);
    n.points = a.points, fe.has(a, "x") && (n.x = a.x, n.y = a.y);
  }), e.graph().width = r.graph().width, e.graph().height = r.graph().height;
}
var R1 = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"], T1 = { ranksep: 50, edgesep: 20, nodesep: 50, rankdir: "tb" }, k1 = ["acyclicer", "ranker", "rankdir", "align"], P1 = ["width", "height"], A1 = { width: 0, height: 0 }, O1 = ["minlen", "weight", "width", "height", "labeloffset"], N1 = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, D1 = ["labelpos"];
function M1(e) {
  var r = new C1({ multigraph: !0, compound: !0 }), t = tu(e.graph());
  return r.setGraph(fe.merge(
    {},
    T1,
    ru(t, R1),
    fe.pick(t, k1)
  )), fe.forEach(e.nodes(), function(n) {
    var a = tu(e.node(n));
    r.setNode(n, fe.defaults(ru(a, P1), A1)), r.setParent(n, e.parent(n));
  }), fe.forEach(e.edges(), function(n) {
    var a = tu(e.edge(n));
    r.setEdge(n, fe.merge(
      {},
      N1,
      ru(a, O1),
      fe.pick(a, D1)
    ));
  }), r;
}
function $1(e) {
  var r = e.graph();
  r.ranksep /= 2, fe.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (r.rankdir === "TB" || r.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function L1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.width && t.height) {
      var n = e.node(r.v), a = e.node(r.w), s = { rank: (a.rank - n.rank) / 2 + n.rank, e: r };
      Pr.addDummyNode(e, "edge-proxy", s, "_ep");
    }
  });
}
function j1(e) {
  var r = 0;
  fe.forEach(e.nodes(), function(t) {
    var n = e.node(t);
    n.borderTop && (n.minRank = e.node(n.borderTop).rank, n.maxRank = e.node(n.borderBottom).rank, r = fe.max(r, n.maxRank));
  }), e.graph().maxRank = r;
}
function F1(e) {
  fe.forEach(e.nodes(), function(r) {
    var t = e.node(r);
    t.dummy === "edge-proxy" && (e.edge(t.e).labelRank = t.rank, e.removeNode(r));
  });
}
function z1(e) {
  var r = Number.POSITIVE_INFINITY, t = 0, n = Number.POSITIVE_INFINITY, a = 0, s = e.graph(), i = s.marginx || 0, o = s.marginy || 0;
  function u(c) {
    var l = c.x, d = c.y, p = c.width, v = c.height;
    r = Math.min(r, l - p / 2), t = Math.max(t, l + p / 2), n = Math.min(n, d - v / 2), a = Math.max(a, d + v / 2);
  }
  fe.forEach(e.nodes(), function(c) {
    u(e.node(c));
  }), fe.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    fe.has(l, "x") && u(l);
  }), r -= i, n -= o, fe.forEach(e.nodes(), function(c) {
    var l = e.node(c);
    l.x -= r, l.y -= n;
  }), fe.forEach(e.edges(), function(c) {
    var l = e.edge(c);
    fe.forEach(l.points, function(d) {
      d.x -= r, d.y -= n;
    }), fe.has(l, "x") && (l.x -= r), fe.has(l, "y") && (l.y -= n);
  }), s.width = t - r + i, s.height = a - n + o;
}
function B1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r), n = e.node(r.v), a = e.node(r.w), s, i;
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Pr.intersectRect(n, s)), t.points.push(Pr.intersectRect(a, i));
  });
}
function G1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (fe.has(t, "x"))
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
function U1(e) {
  fe.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    t.reversed && t.points.reverse();
  });
}
function K1(e) {
  fe.forEach(e.nodes(), function(r) {
    if (e.children(r).length) {
      var t = e.node(r), n = e.node(t.borderTop), a = e.node(t.borderBottom), s = e.node(fe.last(t.borderLeft)), i = e.node(fe.last(t.borderRight));
      t.width = Math.abs(i.x - s.x), t.height = Math.abs(a.y - n.y), t.x = s.x + t.width / 2, t.y = n.y + t.height / 2;
    }
  }), fe.forEach(e.nodes(), function(r) {
    e.node(r).dummy === "border" && e.removeNode(r);
  });
}
function V1(e) {
  fe.forEach(e.edges(), function(r) {
    if (r.v === r.w) {
      var t = e.node(r.v);
      t.selfEdges || (t.selfEdges = []), t.selfEdges.push({ e: r, label: e.edge(r) }), e.removeEdge(r);
    }
  });
}
function H1(e) {
  var r = Pr.buildLayerMatrix(e);
  fe.forEach(r, function(t) {
    var n = 0;
    fe.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, fe.forEach(i.selfEdges, function(o) {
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
function W1(e) {
  fe.forEach(e.nodes(), function(r) {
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
function ru(e, r) {
  return fe.mapValues(fe.pick(e, r), Number);
}
function tu(e) {
  var r = {};
  return fe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var Et = Pe, Q1 = Ye, Y1 = lr.Graph, J1 = {
  debugOrdering: X1
};
function X1(e) {
  var r = Q1.buildLayerMatrix(e), t = new Y1({ compound: !0, multigraph: !0 }).setGraph({});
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
var Z1 = "0.8.5", eI = {
  graphlib: lr,
  layout: q1,
  debug: J1,
  util: {
    time: Ye.time,
    notime: Ye.notime
  },
  version: Z1
};
const mp = /* @__PURE__ */ ay(eI), ct = 148, dt = 46, Nu = 80, Du = 44;
function rI(e) {
  if (e.nodes.length === 0) return e;
  const r = new mp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ct, height: dt });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  mp.layout(r);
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
const Zg = (e, r) => Math.abs(e.x - r.x) < ct + Nu && Math.abs(e.y - r.y) < dt + Du;
function bp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Zg({ x: s, y: i }, u)) && o++ < 200; )
      s += ct + Nu, s > 2400 && (s = 80, i += dt + Du);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function nu(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => Zg(n, s)) && a++ < 200; )
    n = { x: n.x + ct + Nu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + dt + Du });
  return n;
}
const { Header: tI, Content: nI } = vv;
function aI({ ctx: e }) {
  var Se, er;
  const [r, t] = yv.useMessage(), [n, a] = I([]), [s, i] = I([]), [o, u] = I([]), [c, l] = I([]), [d, p] = I(""), [v, y] = I(!1), [g, m] = I(1), [A, T] = I(!0), [L, F] = I([]), [E, b] = I(() => xt()), [S, D] = I([]), W = S[0] ?? null, [K, z] = I(null), [ee, re] = I([]), [he, N] = I(!1), [J, ce] = I(!0), [P, X] = I(!1), [x, C] = I(!1), [O, oe] = I(0), H = Fe([]), xe = Fe([]), De = Fe(null), Or = Fe([]), cr = Fe(null), [Ee, Cr] = I(null), [Xr, pr] = I({}), [qr, Ge] = I(!1), [me, Je] = I(!1), pe = Fe(1), Le = Fe(e);
  Le.current = e;
  const Ue = Fe(E.trigger);
  ke(() => {
    Ue.current = E.trigger;
  }, [E.trigger]), ke(() => {
    let w = !0;
    const k = Le.current.hubQuery;
    return Promise.allSettled([
      k("industrial/nodes"),
      k("industrial/workflows"),
      k("industrial/resources")
    ]).then(async ([Q, ie, ae]) => {
      var Me;
      if (!w) return;
      const te = [];
      if (Q.status === "fulfilled" ? a(Ap(Q.value)) : te.push(`节点描述: ${String(Q.reason)}`), ie.status === "fulfilled") {
        const ye = Dp(ie.value);
        i(ye);
        const ve = new URLSearchParams(window.location.search).get("workflowId"), we = ve && ye.some((nr) => nr.workflowId === ve) ? ve : (Me = ye[0]) == null ? void 0 : Me.workflowId;
        we && Ze(we);
      } else te.push(`工作流: ${String(ie.reason)}`);
      if (ae.status === "fulfilled") {
        const ye = Op(ae.value);
        l(ye);
        const ve = ye.map((we) => we.id);
        u(ve), p((we) => we || ve[0] || "");
      } else te.push(`资源: ${String(ae.reason)}`);
      F(te);
      try {
        const ye = await Le.current.hubQuery("industrial/file-samples");
        w && pr((ye == null ? void 0 : ye.data) ?? ye ?? {});
      } catch {
      }
    }).finally(() => {
      w && T(!1);
    }), () => {
      w = !1;
    };
  }, []);
  const Ce = xr(
    () => new Map(n.map((w) => [w.nodeTypeId, w])),
    [n]
  ), Xe = E.nodes.find((w) => w.id === W) ?? null, de = j((w) => {
    const k = w.filter(Boolean);
    D(k), z(null), k.length && X(!0);
  }, []), qe = j(async (w, k, Q) => {
    N(!0);
    try {
      return await Qe().api.hubCommand(w, k), r.success(Q), !0;
    } catch (ie) {
      return r.error(`${w} failed: ${ie instanceof Error ? ie.message : String(ie)}`), !1;
    } finally {
      N(!1);
    }
  }, [r]), Ze = j(async (w) => {
    try {
      const k = await e.hubQuery("industrial/workflow-definitions"), ie = (Be(k) ?? []).find((ye) => {
        const ve = ye;
        return String((ve == null ? void 0 : ve.workflowId) ?? "") === w;
      }), ae = ie === void 0 ? { ...xt(w), name: w } : fl(ie), te = bp(ae);
      b(te), H.current = [], xe.current = [], oe((ye) => ye + 1), m(Number(te.layout.lookbackDays ?? 1) || 1);
      const Me = ae.nodes.map((ye) => /^n(\d+)$/.exec(ye.id)).filter(Boolean).reduce((ye, ve) => Math.max(ye, Number(ve[1])), 0);
      pe.current = Me + 1, D([]), z(null), Cr(null), X(!1), re([]), C(!1);
    } catch (k) {
      r.error(`加载工作流失败: ${k instanceof Error ? k.message : String(k)}`);
    }
  }, [e, r]);
  ke(() => {
    E.workflowId && re(ll(E, Ce, new Set(c.map((w) => w.id))));
  }, [Ce, E, c]);
  const sr = j(async () => {
    try {
      const w = Xv(await e.hubQuery("industrial/execution"));
      if (w === null) return;
      Cr(w);
    } catch {
    }
  }, [e]), Nr = j(async () => {
    var Q;
    const w = new Set(E.resourceReferences ?? []);
    for (const ie of E.nodes)
      for (const ae of ["resourceId", "targetResourceId"]) {
        const te = (Q = ie.config) == null ? void 0 : Q[ae];
        typeof te == "string" && te.trim() && w.add(te.trim());
      }
    const k = {
      ...E,
      trigger: Ue.current,
      resourceReferences: [...w],
      layout: { ...E.layout, lookbackDays: g }
    };
    await qe("industrial/save-workflow", k, "已保存") && (b(k), C(!1));
  }, [qe, E, g]), Dr = j(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await qe("industrial/publish-workflow", { workflowId: E.workflowId }, "已发布") && await sr();
  }, [qe, E.workflowId, x, r, sr]), Z = j(async () => {
    if (x) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await qe(
      "industrial/run-workflow",
      { workflowId: E.workflowId, resourceId: d },
      "采集已启动"
    ) && await sr();
  }, [qe, E.workflowId, x, r, sr, d]), ne = j((w) => {
    w !== E && (H.current.length >= 50 && H.current.shift(), H.current.push(E), xe.current = [], oe((k) => k + 1), b(w), C(!0));
  }, [E]), je = j(() => {
    const w = H.current.pop();
    w && (xe.current.push(E), b(w), C(!0), oe((k) => k + 1));
  }, [E]), dr = j(() => {
    const w = xe.current.pop();
    w && (H.current.push(E), b(w), C(!0), oe((k) => k + 1));
  }, [E]), gr = j(() => {
    if (K) {
      const w = E.edges.findIndex((k) => xp(k) === K);
      w >= 0 && ne(on(E, w)), z(null);
      return;
    }
    S.length && (ne(S.reduce((w, k) => sn(w, k), E)), de([]));
  }, [ne, E, de, K, S]), Ke = j((w) => {
    const k = w === "duplicate" ? E.nodes.filter((ae) => S.includes(ae.id)) : Or.current;
    if (!k.length) return;
    let Q = E;
    const ie = [];
    for (const ae of k) {
      const te = or(Ce, ae.type);
      if (!te) continue;
      const Me = `n${pe.current++}`, ye = nu(Q, ae.x + 40, ae.y + 40);
      Q = { ...Q, nodes: [
        ...Q.nodes,
        { ...an(te, Me, ye.x, ye.y), config: { ...ae.config } }
      ] }, ie.push(Me);
    }
    ie.length && (ne(Q), de(ie));
  }, [Ce, ne, E, de, S]);
  ke(() => {
    const w = (k) => {
      const Q = k.target;
      if (Q && /INPUT|TEXTAREA|SELECT/.test(Q.tagName)) return;
      const ie = k.key.toLowerCase(), ae = k.ctrlKey || k.metaKey;
      if (ae && ie === "z") {
        k.preventDefault(), k.shiftKey ? dr() : je();
        return;
      }
      if (ae && ie === "y") {
        k.preventDefault(), dr();
        return;
      }
      if (k.key === "Escape") {
        de([]), z(null);
        return;
      }
      if (k.key === "Delete" || k.key === "Backspace") {
        k.preventDefault(), gr();
        return;
      }
      if (ae && ie === "a") {
        k.preventDefault(), de(E.nodes.map((te) => te.id));
        return;
      }
      if (ae && ie === "c") {
        Or.current = E.nodes.filter((te) => S.includes(te.id));
        return;
      }
      if (ae && ie === "d") {
        k.preventDefault(), Ke("duplicate");
        return;
      }
      if (ae && ie === "v") {
        k.preventDefault(), Ke("paste");
        return;
      }
      if (S.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(k.key)) {
        k.preventDefault();
        const te = ae ? 10 : 1, Me = k.key === "ArrowLeft" ? -te : k.key === "ArrowRight" ? te : 0, ye = k.key === "ArrowUp" ? -te : k.key === "ArrowDown" ? te : 0, ve = Object.fromEntries(E.nodes.filter((we) => S.includes(we.id)).map((we) => [we.id, { x: we.x + Me, y: we.y + ye }]));
        ne(un(E, ve));
      }
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [Ke, ne, E, gr, dr, de, S, je]);
  const Ve = j(() => {
    var k, Q;
    const w = Ee == null ? void 0 : Ee.nodes.find((ie) => !!ie.error || /fail|error|interrupted/i.test(ie.status ?? ""));
    if (!w) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!E.nodes.some((ie) => ie.id === w.nodeId)) {
      r.warning(`失败节点 ${w.nodeId} 不在当前工作流中`);
      return;
    }
    (Q = (k = De.current) == null ? void 0 : k.focusElement) == null || Q.call(k, w.nodeId), de([w.nodeId]), r.warning(w.error || `节点 ${w.nodeId} 运行失败`);
  }, [E.nodes, Ee, r, de]), yt = j(() => {
    ne(rI(E)), requestAnimationFrame(() => {
      var w, k;
      return (k = (w = De.current) == null ? void 0 : w.fitView) == null ? void 0 : k.call(w, { when: "always" });
    });
  }, [ne, E]), Er = j((w, k, Q) => {
    const ie = or(Ce, w);
    if (!ie) return;
    const ae = `n${pe.current++}`, te = nu(E, k, Q);
    ne({ ...E, nodes: [...E.nodes, an(ie, ae, te.x, te.y)] }), de([ae]), re([]);
  }, [Ce, ne, E, de]), Zt = j((w) => {
    const k = pe.current - 1;
    Er(w, 80 + k % 3 * 190, 80 + Math.floor(k / 3) * 130);
  }, [Er]), Mr = j((w, k) => {
    const Q = E.nodes.find((nr) => nr.id === w), ie = E.nodes.find((nr) => nr.id === k);
    if (!Q || !ie)
      return r.warning("连线失败：端点不在画布上"), null;
    const ae = or(Ce, Q.type), te = or(Ce, ie.type);
    if (!ae || !te) return null;
    let Me = Q, ye = ie, ve = wt(ae, te);
    if (!ve) {
      const nr = wt(te, ae);
      if (!nr)
        return r.warning(`端口类型不兼容：${ae.name} → ${te.name}`), null;
      Me = ie, ye = Q, ve = nr;
    }
    const we = Sv(E, {
      source: Me.id,
      sourcePort: ve.sourcePort,
      target: ye.id,
      targetPort: ve.targetPort
    }, Ce);
    return we.issue ? (r.warning(`${we.issue.code}: ${we.issue.message}`), re((nr) => [...nr, we.issue]), null) : we.definition === E ? (r.info("这条连线已经存在"), null) : (ne(we.definition), ve);
  }, [Ce, ne, E, r]), en = j(() => {
    const w = ll(E, Ce, new Set(o));
    re(w), w.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${w.length} 个问题，见属性抽屉定位列表`), X(!0));
  }, [E, Ce, o, r]), Zr = j((w) => {
    ne(sn(E, w)), S.includes(w) && de(S.filter((k) => k !== w));
  }, [ne, E, de, S]), rn = j((w) => {
    const k = E.nodes.find((te) => te.id === w);
    if (!k) return;
    const Q = or(Ce, k.type);
    if (!Q) return;
    const ie = `n${pe.current++}`, ae = nu(E, k.x + 40, k.y + 40);
    ne({ ...E, nodes: [
      ...E.nodes,
      { ...an(Q, ie, ae.x, ae.y), config: { ...k.config } }
    ] }), de([ie]);
  }, [Ce, ne, E, de]), mt = j((w) => {
    const k = E.edges.findIndex((Q) => `e:${Q.source}:${Q.sourcePort}>${Q.target}:${Q.targetPort}` === w);
    k >= 0 && ne(on(E, k));
  }, [ne, E]), le = j((w, k) => {
    const Q = E.nodes.find((ve) => ve.id === k.source), ie = E.nodes.find((ve) => ve.id === k.target), ae = Q && or(Ce, Q.type), te = ie && or(Ce, ie.type);
    if (!ae || !te) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let Me = k;
    const ye = wt(ae, te);
    if (ye)
      Me = { ...k, sourcePort: ye.sourcePort, targetPort: ye.targetPort };
    else {
      const ve = wt(te, ae);
      if (!ve) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      Me = {
        source: k.target,
        sourcePort: ve.sourcePort,
        target: k.source,
        targetPort: ve.targetPort
      };
    }
    if (E.edges.some((ve, we) => we !== w && kp(ve, Me))) {
      r.info("这条连线已经存在");
      return;
    }
    ne({
      ...E,
      edges: E.edges.map((ve, we) => we === w ? Me : ve)
    });
  }, [Ce, ne, E, r]), We = j(() => {
    if (S.length < 2) return;
    const w = E.nodes.find((k) => k.id === W);
    w && ne(un(
      E,
      Object.fromEntries(S.map((k) => [k, { x: w.x, y: w.y }]))
    ));
  }, [ne, E, W, S]), _e = j(() => {
    const w = {
      ...E,
      trigger: Ue.current,
      resourceReferences: E.resourceReferences ?? [],
      layout: { ...E.layout, lookbackDays: g }
    }, k = URL.createObjectURL(new Blob(
      [JSON.stringify(w, null, 2)],
      { type: "application/json" }
    )), Q = document.createElement("a");
    Q.href = k, Q.download = `${E.workflowId || "workflow"}.json`, Q.click(), URL.revokeObjectURL(k), r.success("设计图 JSON 已导出");
  }, [g, E, r]), Gr = j(async (w) => {
    if (w)
      try {
        const k = bp(fl(JSON.parse(await w.text())));
        Ue.current = k.trigger, b(k), H.current = [], xe.current = [], oe((Q) => Q + 1), m(Number(k.layout.lookbackDays ?? 1) || 1), de([]), z(null), re([]), C(!0), r.success("设计图已导入，请检查后保存");
      } catch (k) {
        r.error(`图导入失败: ${k instanceof Error ? k.message : String(k)}`);
      }
  }, [r, de]);
  return A ? /* @__PURE__ */ f(qp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ q("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ q(tI, { className: "industrial-header", children: [
      /* @__PURE__ */ q("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(B.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(B.Text, { type: "secondary", children: E.name || E.workflowId }),
        x && /* @__PURE__ */ f(tr, { color: "orange", children: "未保存" }),
        Ee && /* @__PURE__ */ f(tr, { color: Ee.error ? "error" : "success", children: Ee.status })
      ] }),
      /* @__PURE__ */ q("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": J,
            onClick: () => ce((w) => !w),
            children: J ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => X((w) => !w),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "open-trigger", onClick: () => Ge(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => Je(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: H.current.length === 0,
            onClick: je,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: xe.current.length === 0,
            onClick: dr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: S.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: We,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ee != null && Ee.nodes.some((w) => !!w.error || /fail|error|interrupted/i.test(w.status ?? ""))),
            onClick: Ve,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-auto-layout", onClick: yt, children: "自动布局" }),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-export", onClick: _e, children: "导出图" }),
        /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-import", onClick: () => {
          var w;
          return (w = cr.current) == null ? void 0 : w.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: cr,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (w) => {
              var k;
              Gr((k = w.target.files) == null ? void 0 : k[0]), w.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          gv,
          {
            open: v,
            onOpenChange: y,
            trigger: ["click"],
            menu: {
              items: [
                {
                  key: "fit",
                  label: /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "data-testid": "designer-fit",
                      title: "缩放并容纳所有节点",
                      onClick: () => {
                        var w, k;
                        (k = (w = De.current) == null ? void 0 : w.fitView) == null || k.call(w, { when: "always" }), y(!1);
                      },
                      children: "适应画布"
                    }
                  )
                },
                {
                  key: "center",
                  label: /* @__PURE__ */ f(
                    "button",
                    {
                      type: "button",
                      "data-testid": "designer-center",
                      title: "保持当前缩放并把画布居中",
                      onClick: () => {
                        var w, k;
                        (k = (w = De.current) == null ? void 0 : w.fitCenter) == null || k.call(w), y(!1);
                      },
                      children: "居中"
                    }
                  )
                }
              ]
            },
            children: /* @__PURE__ */ f($, { size: "small", "data-testid": "designer-view-menu", children: "视图" })
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ q(V, { size: 4, children: [
          /* @__PURE__ */ f($, { size: "small", loading: he, onClick: () => void Nr(), children: "保存" }),
          /* @__PURE__ */ f($, { size: "small", onClick: en, children: "校验" }),
          /* @__PURE__ */ f($, { size: "small", loading: he, onClick: () => void Dr(), children: "发布" }),
          /* @__PURE__ */ f($, { size: "small", type: "primary", loading: he, onClick: () => void Z(), children: "运行" })
        ] }),
        /* @__PURE__ */ q(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (w) => p(w.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((w) => /* @__PURE__ */ f("option", { value: w, children: w }, w))
            ]
          }
        ),
        /* @__PURE__ */ f(
          Ur,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (w) => {
              m(Number(w) || 1), C(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q(nI, { className: `industrial-body${J ? "" : " industrial-body--collapsed"}`, children: [
      J ? /* @__PURE__ */ q("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ f(
          Re,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: E.workflowId,
            placeholder: "选择工作流",
            onChange: (w) => void Ze(w),
            options: s.map((w) => ({ value: w.workflowId, label: w.name }))
          }
        ),
        /* @__PURE__ */ f(qv, { descriptors: n, loading: !1, onAdd: Zt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f($, { type: "text", size: "small", onClick: () => ce(!0), children: "节点库" }) }),
      /* @__PURE__ */ q("section", { className: "industrial-center", children: [
        L.length > 0 && /* @__PURE__ */ f(
          $e,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: L.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Cv,
          {
            definition: E,
            catalog: Ce,
            selectedId: W,
            selectedIds: S,
            execution: Ee,
            onSelect: (w) => de(w ? [w] : []),
            onDropNode: Er,
            onCreateEdge: Mr,
            onPositions: (w) => ne(un(E, w)),
            onSelectIds: (w) => de(w),
            onGraphReady: (w) => {
              De.current = w;
            },
            onSelectEdge: (w) => z(w),
            onDeleteNodeById: Zr,
            onDuplicateNode: rn,
            onDeleteEdgeById: mt
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q(
      pv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: P,
        mask: !1,
        getContainer: !1,
        onClose: () => X(!1),
        children: [
          Ee && /* @__PURE__ */ f(
            $e,
            {
              style: { marginBottom: 12 },
              type: Ee.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ee.status}`,
              description: /* @__PURE__ */ q(V, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ee.error && /* @__PURE__ */ f("span", { children: Ee.error }),
                Ee.executed.length > 0 && /* @__PURE__ */ q("span", { children: [
                  "已执行节点: ",
                  Ee.executed.join(", ")
                ] }),
                Ee.nodes.length > 0 && /* @__PURE__ */ f(
                  ze,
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
                        render: (w, k) => k.error ?? (k.samples.length > 0 ? k.samples.join(", ") : "—")
                      }
                    ]
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ f(
            $v,
            {
              node: Xe,
              descriptor: Xe ? or(Ce, Xe.type) ?? null : null,
              nodes: E.nodes,
              edges: E.edges,
              catalog: Ce,
              resources: c,
              issues: ee,
              onApplyConfig: (w) => {
                W && ne(Rv(E, W, w));
              },
              onDeleteNode: () => {
                W && ne(sn(E, W)), de([]);
              },
              onDeleteEdge: (w) => ne(on(E, w)),
              onCreateEdge: (w, k) => void Mr(w, k),
              onUpdateEdge: le,
              onCreateResource: () => {
                var w;
                return (w = e.navigate) == null ? void 0 : w.call(e, "/industrial/resources");
              },
              selectedEdgeId: K,
              sampleLines: Xe ? Xr[String(((Se = Xe.config) == null ? void 0 : Se.resourceId) ?? ((er = Xe.config) == null ? void 0 : er.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (w) => de([w])
            }
          )
        ]
      }
    ),
    qr && /* @__PURE__ */ f(
      ry,
      {
        open: qr,
        onClose: () => Ge(!1),
        trigger: E.trigger,
        resourceIds: o,
        workflowId: E.workflowId,
        ctx: e,
        onSave: (w) => {
          Ue.current = w, ne({ ...E, trigger: w });
        }
      }
    ),
    me && /* @__PURE__ */ f(
      ny,
      {
        open: me,
        onClose: () => Je(!1),
        ctx: e,
        workflowId: E.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function iI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(!1), [i, o] = I(""), [u, c] = I(null), [l, d] = I(!1), p = j(async () => {
    try {
      n(Dp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    p();
  }, [p]);
  const v = j(async () => {
    var m;
    const g = i.trim();
    if (!g) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const T = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...xt(T),
        name: g,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(T)}`);
    } catch (A) {
      c(A instanceof Error ? A.message : String(A));
    } finally {
      d(!1);
    }
  }, [r, p, i]), y = j((g) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(g)}`);
  }, [r]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(B.Text, { type: "danger", children: u }),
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
            render: (g) => /* @__PURE__ */ f($, { type: "link", style: { padding: 0 }, onClick: () => y(g), children: g })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => s(!1),
        onOk: () => void v(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(B.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (g) => o(g.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(B.Text, { type: "danger", children: u })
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
}, sI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], St = {
  "filesystem.local": "local",
  "filesystem.unc": "local",
  ftp: "local",
  sqlserver: "sqlserver",
  postgresql: "postgresql",
  mysql: "mysql",
  sqlite: "sqlite"
}, _p = {
  sqlserver: { table: "IndustrialRecords" },
  ftp: { port: "21", root: "/" },
  postgresql: { port: "5432" },
  mysql: { port: "3306" }
};
function oI(e) {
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
function uI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I(et), [l, d] = I(!1), [p, v] = I(null), [y, g] = I(!1), m = j(async () => {
    try {
      const [b, S, D] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Vv(b)), s(Mp(S)), o(Hv(D));
    } catch (b) {
      v(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    m();
  }, [m]);
  const A = j((b) => {
    const S = (...D) => {
      for (const W of D) {
        const K = b.config[W];
        if (K != null && String(K).trim()) return String(K);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: St[b.type] ?? b.provider,
      root: S("root", "path"),
      host: S("server", "host", "dataSource", "data_source"),
      database: S("database", "initialCatalog", "initial_catalog", "path"),
      port: S("port"),
      table: S("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), d(!0);
  }, []), T = j(async () => {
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
        provider: St[u.type] ?? "manual",
        config: oI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((S) => S.filter((D) => D.resourceId !== b)), d(!1), c(et), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    } finally {
      g(!1);
    }
  }, [r, u, m]), L = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
    await m();
  }, [r, m]), F = j(async (b) => {
    v(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (S) {
      v(S instanceof Error ? S.message : String(S));
    }
  }, [r, m]), E = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ q(V, { children: [
        /* @__PURE__ */ f($, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f($, { type: "primary", onClick: () => {
          const b = _p[et.type] ?? {};
          c({ ...et, ...b, provider: St[et.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: p }),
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
            render: (b, S) => {
              const D = E.get(S.id);
              return D ? /* @__PURE__ */ f(B.Text, { type: D.ok ? "success" : "danger", children: D.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, S) => /* @__PURE__ */ q(V, { size: 4, children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => void L(S.id), children: "测试连接" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => A(S), children: "编辑" }),
              /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void F(S.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void T(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "资源 ID",
              placeholder: "资源 ID（唯一）",
              value: u.id,
              onChange: (b) => c({ ...u, id: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "资源名称",
              placeholder: "显示名称",
              value: u.name,
              onChange: (b) => c({ ...u, name: b.target.value })
            }
          ),
          /* @__PURE__ */ f(B.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: sI.map((b) => /* @__PURE__ */ f(
            $,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const S = _p[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: St[b.value] ?? "manual",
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
          (u.type === "filesystem.local" || u.type === "filesystem.unc") && /* @__PURE__ */ f(
            G,
            {
              "aria-label": "目录路径",
              placeholder: u.type === "filesystem.unc" ? "\\\\server\\share" : "/data/csv",
              value: u.root,
              onChange: (b) => c({ ...u, root: b.target.value })
            }
          ),
          u.type === "ftp" && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ q(V, { children: [
              /* @__PURE__ */ f(
                G,
                {
                  "aria-label": "FTP 端口",
                  placeholder: "默认 21（隐式 FTPS 默认 990）",
                  value: u.port,
                  onChange: (b) => c({ ...u, port: b.target.value })
                }
              ),
              /* @__PURE__ */ f(
                G,
                {
                  "aria-label": "FTP 目录",
                  placeholder: "远端目录，例如 /incoming",
                  value: u.root,
                  onChange: (b) => c({ ...u, root: b.target.value })
                }
              )
            ] }),
            /* @__PURE__ */ f(
              Re,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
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
            /* @__PURE__ */ f(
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
            /* @__PURE__ */ f(B.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ q(V, { children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "主机或服务器",
                placeholder: "主机 / 服务器",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "数据库",
                placeholder: "数据库",
                value: u.database,
                onChange: (b) => c({ ...u, database: b.target.value })
              }
            ),
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "端口",
                placeholder: u.type === "mysql" ? "默认 3306" : "默认 5432",
                value: u.port,
                onChange: (b) => c({ ...u, port: b.target.value })
              }
            )
          ] }),
          u.type === "sqlite" && /* @__PURE__ */ f(
            G,
            {
              "aria-label": "数据库文件",
              placeholder: "数据库文件路径",
              value: u.database,
              onChange: (b) => c({ ...u, database: b.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ q(V, { children: [
            /* @__PURE__ */ f(
              Vr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ f(B.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const au = ["username-password", "domain-account", "api-token"];
function lI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(au), [i, o] = I(!1), [u, c] = I(""), [l, d] = I(""), [p, v] = I(au[0]), [y, g] = I(""), [m, A] = I(""), [T, L] = I(""), [F, E] = I(""), [b, S] = I(""), [D, W] = I(!1), [K, z] = I(null), [ee, re] = I(!1), he = j(async () => {
    try {
      n(Mp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const C = await r.hubQuery("industrial/credential-types"), O = Array.isArray(C) ? C : Array.isArray(C == null ? void 0 : C.data) ? C.data : [];
      O.length && s(O.map((oe) => oe.kind));
    } catch (C) {
      z(C instanceof Error ? C.message : String(C));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    he();
  }, [he]);
  const N = j(() => {
    c(""), d(""), v(au[0]), g(""), A(""), L(""), E(""), S(""), W(!1), z(null);
  }, []), J = j(() => {
    N(), o(!0);
  }, [N]), ce = j((C) => {
    N(), c(C.id), d(C.name), a.includes(C.kind) && v(C.kind), W(!0), o(!0);
  }, [a, N]), P = j(() => b.trim() ? b.trim() : p === "api-token" ? F.trim() ? JSON.stringify({ token: F.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: T.trim() } : { username: y.trim(), password: m.trim() }), [T, p, m, b, F, y]), X = j(async () => {
    if (!u.trim()) {
      z("请输入凭证 ID");
      return;
    }
    const C = P();
    if (!C) {
      z("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    re(!0), z(null);
    try {
      D ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: C }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: C }), o(!1), await he();
    } catch (O) {
      z(O instanceof Error ? O.message : String(O));
    } finally {
      re(!1);
    }
  }, [P, r, u, p, he, l, D, b]), x = j(async (C) => {
    z(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: C.id }), await he();
    } catch (O) {
      z(O instanceof Error ? O.message : String(O));
    }
  }, [r, he]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: J, children: "新建凭证" })
    ] }),
    K && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: K }),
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
            render: (C, O) => /* @__PURE__ */ q(V, { children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => ce(O), children: "轮换" }),
              /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void x(O), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: i,
        title: D ? "轮换凭证" : "新建凭证",
        okText: D ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: ee,
        onCancel: () => o(!1),
        onOk: () => void X(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: D,
              onChange: (C) => c(C.target.value)
            }
          ),
          !D && /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (C) => d(C.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              onChange: (C) => v(C),
              options: a.map((C) => ({ value: C, label: C }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: F,
              onChange: (C) => E(C.target.value)
            }
          ) : /* @__PURE__ */ q(Tr, { children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (C) => g(C.target.value)
              }
            ),
            /* @__PURE__ */ f(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (C) => A(C.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ f(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: T,
                onChange: (C) => L(C.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (C) => S(C.target.value)
            }
          ),
          K && /* @__PURE__ */ f(B.Text, { type: "danger", children: K })
        ] })
      }
    )
  ] });
}
const cI = 20;
function Mu({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ q(V, { size: 8, children: [
    /* @__PURE__ */ f($, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ f(
      $,
      {
        size: "small",
        disabled: !r || e >= cI,
        onClick: () => t(e + 1),
        children: "下一页"
      }
    )
  ] });
}
const $u = (e, r) => `${e}/page/${r}`, wp = (e) => e === "Succeeded" || e === "Completed" ? "success" : e === "Failed" || e === "PartialFailure" ? "error" : e === "Running" || e === "Interrupted" ? "processing" : "default";
function dI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = I(0), [l, d] = I(null), [p, v] = I(null), [y, g] = I(!1), m = j(async () => {
    try {
      const T = $u((e == null ? void 0 : e.query) ?? "industrial/execution-center", u), L = Jv(await r.hubQuery(T));
      n(L.runs), s(L.deliveries);
    } catch (T) {
      d(T instanceof Error ? T.message : String(T));
    }
  }, [e == null ? void 0 : e.query, r, u]);
  ke(() => {
    m();
  }, [m]);
  const A = j(async (T) => {
    g(!0), d(null), v(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: T.id,
        targetId: T.targetId
      }), v(`已提交目标 ${T.targetId} 的重试`), await m();
    } catch (L) {
      d(L instanceof Error ? L.message : String(L));
    } finally {
      g(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ f(
      Mu,
      {
        page: u,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    l && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ f($e, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: i ? t.filter((T) => T.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ f(tr, { color: wp(T), children: T }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (T) => T ?? "—" },
          { title: "错误", dataIndex: "error", render: (T) => T ?? "—" }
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
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (T) => /* @__PURE__ */ f(tr, { color: wp(T), children: T }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (T, L) => L.diagnosis ? /* @__PURE__ */ q(V, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(B.Text, { children: L.diagnosis.message }),
              /* @__PURE__ */ f(B.Text, { type: "secondary", children: L.diagnosis.action })
            ] }) : L.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (T, L) => /* @__PURE__ */ q(V, { size: 4, children: [
              /* @__PURE__ */ f(
                $,
                {
                  size: "small",
                  disabled: !L.runId || !L.collectionFileId,
                  onClick: () => {
                    const F = new URLSearchParams({
                      runId: L.runId,
                      fileId: L.collectionFileId
                    });
                    window.location.href = `/industrial/files?${F.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ f(
                $,
                {
                  size: "small",
                  disabled: y || L.status !== "Failed" && L.status !== "Interrupted",
                  onClick: () => void A(L),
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
function fI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(0), [i, o] = I(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [u, c] = I(null), l = j(async () => {
    try {
      n(Yv(await r.hubQuery(
        $u((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  ke(() => {
    l();
  }, [l]);
  const d = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), v = (y) => /* @__PURE__ */ f(
    ze,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (g) => /* @__PURE__ */ f(tr, { children: g }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (g, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (g, m) => m.diagnosis ? /* @__PURE__ */ q(V, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(B.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ f(B.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ f(B.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ f(Mu, { page: a, hasNext: t.length > 0, onPage: s }),
    u && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ f(B.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: d,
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
const iu = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, hI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function pI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I(null), [l, d] = I(""), [p, v] = I(""), [y, g] = I(), [m, A] = I(""), [T, L] = I(!0), [F, E] = I(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, S] = I(null), D = j(async () => {
    try {
      n(iu(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(iu(await r.hubQuery("industrial/resources"))), o(iu(await r.hubQuery("industrial/credentials")));
    } catch (N) {
      S(N instanceof Error ? N.message : String(N));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    D();
  }, [D]);
  const W = j(() => {
    c({ id: hI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), v(""), g(void 0), A(""), L(!0), S(null);
  }, []), K = j((N) => {
    c(N), d(N.name), v(N.endpoint), g(N.credentialId ?? void 0), A(N.group ?? ""), L(N.enabled), S(null);
  }, []), z = j(async () => {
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
          enabled: T,
          group: m.trim() || null
        }), c(null), await D();
      } catch (N) {
        S(N instanceof Error ? N.message : String(N));
      }
    }
  }, [r, y, u, p, T, m, D, l]), ee = j(async (N) => {
    S(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: N.id }), await D();
    } catch (J) {
      S(J instanceof Error ? J.message : String(J));
    }
  }, [r, D]), re = j(async (N, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: N.id,
        name: N.name,
        endpoint: N.endpoint,
        credentialId: N.credentialId,
        enabled: J
      }), await D();
    } catch (ce) {
      S(ce instanceof Error ? ce.message : String(ce));
    }
  }, [r, D]), he = j(async (N, J) => {
    S(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: N.id,
        machineId: J || null
      }), await D();
    } catch (ce) {
      S(ce instanceof Error ? ce.message : String(ce));
    }
  }, [r, D]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: W, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: b }),
    F && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        F
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => E(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: F ? t.filter((N) => N.id === F) : t,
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
              var J;
              return ((J = i.find((ce) => ce.id === N)) == null ? void 0 : J.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (N, J) => /* @__PURE__ */ f(
              Vr,
              {
                "aria-label": `设备 ${J.name} 启用`,
                checked: N,
                onChange: (ce) => void re(J, ce)
              }
            )
          },
          { title: "操作", key: "actions", render: (N, J) => /* @__PURE__ */ q(V, { children: [
            /* @__PURE__ */ f($, { size: "small", onClick: () => K(J), children: "编辑" }),
            /* @__PURE__ */ f(
              $,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(J.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f($, { size: "small", danger: !0, onClick: () => void ee(J), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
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
            render: (N, J) => /* @__PURE__ */ f(
              Re,
              {
                "aria-label": `资源 ${J.name} 的设备`,
                style: { width: 220 },
                value: J.machineId ?? void 0,
                allowClear: !0,
                onChange: (ce) => void he(J, ce ?? ""),
                options: t.map((ce) => ({ value: ce.id, label: ce.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void z(),
        children: /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (N) => d(N.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: m,
              onChange: (N) => A(N.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (N) => v(N.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: y,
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
const gI = ["filesystem.local", "filesystem.unc"], vI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function yI({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I(""), [u, c] = I(""), [l, d] = I("csv"), [p, v] = I([]), [y, g] = I(null), [m, A] = I(!1);
  ke(() => {
    (async () => {
      try {
        n(Op(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s(Ap(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        g(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const T = t.filter((b) => gI.includes(b.type)), L = t.filter((b) => vI.some((S) => b.type === S.split(".")[1])), F = xr(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), E = j(async () => {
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
    A(!0), g(null);
    try {
      const D = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, K = `industrial.${t.find((P) => P.id === u).type}`, z = `industrial.reader.${l}`, ee = (P, X, x, C, O) => ({ id: P, type: X, config: O, x, y: C }), re = (P, X) => {
        var O, oe;
        const x = F.get(N[P]), C = F.get(N[X]);
        return {
          source: P,
          sourcePort: ((O = x.outputs[0]) == null ? void 0 : O.name) ?? "output",
          target: X,
          targetPort: ((oe = C.inputs[0]) == null ? void 0 : oe.name) ?? "input"
        };
      }, he = [
        ee("src", K, 80, 120, { resourceId: u }),
        ee("read", z, 280, 120, {}),
        ...p.map((P, X) => ee(
          `sink${X + 1}`,
          `industrial.sink.${t.find((x) => x.id === P).type}`,
          500,
          80 + X * 120,
          { targetResourceId: P }
        ))
      ], N = Object.fromEntries(he.map((P) => [P.id, P.type])), J = [re("src", "read"), ...p.map((P, X) => re("read", `sink${X + 1}`))], ce = {
        ...xt(D),
        name: i.trim(),
        nodes: he,
        edges: J,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", ce), await r.hubCommand("industrial/publish-workflow", { workflowId: D }), (b = r.navigate) == null || b.call(r, `/industrial/bindings?workflowId=${encodeURIComponent(D)}`);
    } catch (S) {
      g(S instanceof Error ? S.message : String(S));
    } finally {
      A(!1);
    }
  }, [r, l, F, i, t, u, p]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(B.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: i,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Re,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (b) => c(b),
          options: T.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Re,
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
        value: p,
        onChange: (b) => v(Array.from(b.target.selectedOptions).map((S) => S.value)),
        children: L.map((b) => /* @__PURE__ */ q("option", { value: b.id, children: [
          b.name,
          " (",
          b.type,
          ")"
        ] }, b.id))
      }
    ),
    /* @__PURE__ */ f($, { type: "primary", loading: m, onClick: () => void E(), children: "创建并发布" })
  ] });
}
const mI = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, bI = () => ({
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
function _I({ block: e, ctx: r }) {
  const [t, n] = I([]), [a, s] = I(null), [i, o] = I(""), [u, c] = I(""), [l, d] = I(""), [p, v] = I(""), [y, g] = I("0"), [m, A] = I(""), [T, L] = I(""), [F, E] = I(""), [b, S] = I(""), [D, W] = I(null), [K, z] = I(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [ee, re] = I(null), he = j(async () => {
    try {
      n(mI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      re(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  ke(() => {
    he();
  }, [he]);
  const N = j((P) => {
    const X = P ? { ...P } : bI();
    s(X), W(null), o(Object.entries(X.mapping ?? {}).map(([C, O]) => `${C}=${O}`).join(",")), c((X.requiredFields ?? []).join(",")), d((X.metadataRules ?? []).map((C) => `${C.from}|${C.pattern}|${C.key}|${C.required}`).join(`
`));
    const x = X.readerOptions;
    v(((x == null ? void 0 : x.extensions) ?? []).join(",")), g(String((x == null ? void 0 : x.skipLines) ?? 0)), A((x == null ? void 0 : x.commentPrefix) ?? ""), L(Object.entries((x == null ? void 0 : x.columnMap) ?? {}).map(([C, O]) => `${C}=${O}`).join(",")), E(((x == null ? void 0 : x.contentMetadataRules) ?? []).map((C) => `${C.pattern}|${C.key}|${C.required}`).join(`
`)), re(null);
  }, []), J = j(async () => {
    if (a) {
      if (!a.name.trim()) {
        re("请输入配置名称");
        return;
      }
      re(null);
      try {
        const P = {};
        for (const O of i.split(/[,;]/)) {
          const [oe, H] = O.split("=").map((xe) => xe == null ? void 0 : xe.trim());
          oe && H && (P[oe] = H);
        }
        const X = l.split(/\r?\n/).map((O) => O.split("|")).filter((O) => O.length >= 3 && O[0].trim() && O[1].trim() && O[2].trim()).map((O, oe) => {
          var xe;
          const H = O[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(H);
          } catch (De) {
            throw new Error(`元数据规则第 ${oe + 1} 行正则无效：${De instanceof Error ? De.message : String(De)}`);
          }
          return {
            from: O[0].trim(),
            pattern: H,
            key: O[2].trim(),
            required: ((xe = O[3]) == null ? void 0 : xe.trim()) !== "false"
          };
        }), x = {};
        for (const O of T.split(/[,;]/)) {
          const [oe, H] = O.split("=").map((xe) => xe == null ? void 0 : xe.trim());
          oe && H && (x[oe] = H);
        }
        const C = F.split(/\r?\n/).map((O) => O.split("|")).filter((O) => O.length >= 2 && O[0].trim() && O[1].trim()).map((O, oe) => {
          var xe;
          const H = O[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(H);
          } catch (De) {
            throw new Error(`内容元数据规则第 ${oe + 1} 行正则无效：${De instanceof Error ? De.message : String(De)}`);
          }
          return { pattern: H, key: O[1].trim(), required: ((xe = O[2]) == null ? void 0 : xe.trim()) !== "false" };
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
          mapping: P,
          required: u.split(/[,;]/).map((O) => O.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: X,
          reader: {
            extensions: p.split(/[,;]/).map((O) => O.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: x,
            contentMetadataRules: C
          }
        }), s(null), await he();
      } catch (P) {
        re(P instanceof Error ? P.message : String(P));
      }
    }
  }, [
    m,
    T,
    F,
    r,
    a,
    p,
    he,
    i,
    l,
    u,
    y
  ]), ce = j(async () => {
    if (a) {
      re(null), W(null);
      try {
        const P = {};
        for (const C of T.split(/[,;]/)) {
          const [O, oe] = C.split("=").map((H) => H == null ? void 0 : H.trim());
          O && oe && (P[O] = oe);
        }
        const X = F.split(/\r?\n/).map((C) => C.split("|")).filter((C) => C.length >= 2 && C[0].trim() && C[1].trim()).map((C) => {
          var oe;
          const O = C[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(O);
          } catch (H) {
            throw new Error(`内容元数据规则正则无效：${H instanceof Error ? H.message : String(H)}`);
          }
          return { pattern: O, key: C[1].trim(), required: ((oe = C[2]) == null ? void 0 : oe.trim()) !== "false" };
        }), x = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: x,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: P,
          contentMetadataRules: X
        }), W(await r.hubQuery(`industrial/preview-result/${x}`));
      } catch (P) {
        re(P instanceof Error ? P.message : String(P));
      }
    }
  }, [T, m, F, r, a, b, y]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(B.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f($, { type: "primary", onClick: () => N(), children: "新建文件配置" })
    ] }),
    ee && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: ee }),
    K && /* @__PURE__ */ q(V, { children: [
      /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        K
      ] }),
      /* @__PURE__ */ f($, { size: "small", onClick: () => z(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      ze,
      {
        rowKey: "id",
        dataSource: K ? t.filter((P) => P.id === K) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (P, X) => /* @__PURE__ */ f($, { size: "small", onClick: () => N(X), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void J(),
        children: a && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "配置名称",
              placeholder: "配置名称",
              value: a.name,
              onChange: (P) => s({ ...a, name: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件匹配规则",
              placeholder: "文件匹配，例如 *.csv",
              value: a.fileNamePattern,
              onChange: (P) => s({ ...a, fileNamePattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件格式",
              placeholder: "csv / excel / json",
              value: a.format,
              onChange: (P) => s({ ...a, format: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "分隔符",
              placeholder: "分隔符",
              value: a.delimiter,
              onChange: (P) => s({ ...a, delimiter: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编码",
              placeholder: "编码",
              value: a.encoding,
              onChange: (P) => s({ ...a, encoding: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Vr,
            {
              "aria-label": "首行为表头",
              checked: a.hasHeader,
              onChange: (P) => s({ ...a, hasHeader: P })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "字段映射",
              placeholder: "目标字段=来源字段，逗号分隔",
              value: i,
              onChange: (P) => o(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "必填字段",
              placeholder: "必填字段，逗号分隔",
              value: u,
              onChange: (P) => c(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "日期目录模板",
              placeholder: "YYYY-MM-DD / 留空按递归扫描",
              value: a.directoryPattern,
              onChange: (P) => s({ ...a, directoryPattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "日期文件模板",
              placeholder: "yyyyMMdd-*.csv / 留空按文件名解析",
              value: a.datePattern,
              onChange: (P) => s({ ...a, datePattern: P.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Vr,
            {
              "aria-label": "单文件模式",
              checked: a.flat,
              onChange: (P) => s({ ...a, flat: P })
            }
          ),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "元数据规则",
              rows: 3,
              placeholder: "每行：filename|正则(?P<value>...)|字段名|required",
              value: l,
              onChange: (P) => d(P.target.value)
            }
          ),
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: p,
              onChange: (P) => v(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: y,
              onChange: (P) => g(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "注释前缀",
              placeholder: "注释行前缀，例如 #",
              value: m,
              onChange: (P) => A(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "无表头列映射",
              placeholder: "目标字段=Column1,目标字段=Column2",
              value: T,
              onChange: (P) => L(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: F,
              onChange: (P) => E(P.target.value)
            }
          ),
          /* @__PURE__ */ f(B.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: b,
              onChange: (P) => S(P.target.value)
            }
          ),
          /* @__PURE__ */ f($, { size: "small", onClick: () => void ce(), children: "试解析样本" }),
          D && /* @__PURE__ */ q("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              D.count,
              " 行，告警 ",
              D.warnings
            ] }),
            /* @__PURE__ */ f(
              ze,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (D.records ?? []).map((P, X) => ({ ...P, __index: X })),
                columns: [...new Set((D.records ?? []).flatMap((P) => Object.keys(P)))].filter((P) => P !== "__index").map((P) => ({ title: P, dataIndex: P, key: P }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const rt = (e) => {
  const r = Be(e);
  return Array.isArray(r) ? r : [];
}, wI = (e) => new Promise((r, t) => {
  const n = new FileReader();
  n.onload = () => r(String(n.result).split(",")[1] ?? ""), n.onerror = () => t(n.error ?? new Error("无法读取 Excel 文件")), n.readAsDataURL(e);
}), Ip = [
  { title: "机台", dataIndex: "machineId" },
  { title: "文件格式", dataIndex: "fileProfileId" },
  { title: "来源资源", dataIndex: "sourceResourceId" },
  { title: "来源解析", dataIndex: "sourceResolution" },
  { title: "结果", dataIndex: "status" }
];
function II({ block: e, ctx: r }) {
  var Bu, Gu, Uu, Ku, Vu, Hu, Wu, Qu, Yu, Ju, Xu, Zu, el, rl, tl, nl, al;
  const [t, n] = I([]), [a, s] = I([]), [i, o] = I([]), [u, c] = I([]), [l, d] = I([]), [p, v] = I([]), [y, g] = I([]), [m, A] = I(), [T, L] = I(1), [F, E] = I("resource-{machine}"), [b, S] = I([]), [D, W] = I(""), [K, z] = I(""), [ee, re] = I(null), [he, N] = I(""), [J, ce] = I(""), [P, X] = I(null), [x, C] = I("manual"), [O, oe] = I(""), [H, xe] = I(""), [De, Or] = I(""), [cr, Ee] = I(""), [Cr, Xr] = I(""), [pr, qr] = I(""), [Ge, me] = I(null), [Je, pe] = I(null), [Le, Ue] = I(null), [Ce, Xe] = I(1), [de, qe] = I(0), [Ze, sr] = I(""), [Nr, Dr] = I(0), [Z, ne] = I(null), [je, dr] = I(null), [gr, Ke] = I(""), [Ve, yt] = I(""), [Er, Zt] = I(), [Mr, en] = I(""), [Zr, rn] = I("machine maintenance"), [mt, le] = I(null), [We, _e] = I(!1), Gr = Fe(null), Se = j(async () => {
    try {
      const h = Ze.trim() ? (e == null ? void 0 : e.query) ?? "industrial/bindings" : $u((e == null ? void 0 : e.query) ?? "industrial/bindings", Nr);
      n(rt(await r.hubQuery(h)));
      const R = rt(await r.hubQuery("industrial/machines"));
      s(R), v((U) => U.filter((Y) => R.some((Ae) => Ae.id === Y))), o(rt(await r.hubQuery("industrial/file-profiles"))), c(rt(await r.hubQuery("industrial/workflows"))), d(rt(await r.hubQuery("industrial/resources")));
      try {
        X(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, Nr, r, Ze]);
  ke(() => {
    Se();
  }, [Se]), ke(() => {
    const h = new URLSearchParams(window.location.search), R = h.get("workflowId");
    R && A(R);
    const U = h.get("machineId");
    U && v((Y) => Y.includes(U) ? Y : [...Y, U]);
  }, []);
  const er = (h, R) => `${h}:${R}`, w = xr(
    () => p.flatMap((h) => y.map((R) => er(h, R))),
    [p, y]
  ), k = xr(
    () => new Set(pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [pr]
  ), Q = xr(
    () => new Set(w.filter((h) => !k.has(h))),
    [w, k]
  ), ie = xr(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ae = xr(
    () => a.filter((h) => p.includes(h.id) && (!Ve || h.group === Ve)),
    [Ve, p, a]
  ), te = j((h) => {
    const R = [...k].filter((Y) => !w.includes(Y)), U = w.filter((Y) => !h.has(Y));
    qr([.../* @__PURE__ */ new Set([...R, ...U])].join(","));
  }, [w, k]), Me = j((h, R) => {
    const U = new Set(Q), Y = er(h, R);
    U.has(Y) ? U.delete(Y) : U.add(Y), te(U);
  }, [Q, te]), ye = j((h) => {
    const R = new Set(Q), U = y.every((Y) => R.has(er(h, Y)));
    for (const Y of y)
      U ? R.delete(er(h, Y)) : R.add(er(h, Y));
    te(R);
  }, [y, Q, te]), ve = j((h) => {
    const R = new Set(Q), U = ae.every((Y) => R.has(er(Y.id, h)));
    for (const Y of ae)
      U ? R.delete(er(Y.id, h)) : R.add(er(Y.id, h));
    te(R);
  }, [Q, te, ae]), we = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, nr = j((h) => {
    ne({ ...h }), Ke(Object.entries(h.parameters ?? {}).map(([R, U]) => `${R}=${U}`).join(";")), le(null);
  }, []), ev = j(async () => {
    var h, R, U, Y, Ae;
    if (Z) {
      _e(!0), le(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: Z.id,
          name: Z.name,
          workflowId: Z.workflowId,
          workflowVersion: Number(Z.workflowVersion) || 1,
          machineId: Z.machineId,
          fileProfileId: Z.fileProfileId,
          fileProfileVersion: Number(Z.fileProfileVersion) || 0,
          sourceResourceId: Z.sourceResourceId,
          targetResourceIds: Z.targetResourceIds ?? [],
          triggerKind: ((h = Z.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((R = Z.trigger) == null ? void 0 : R.cron) ?? null,
          eventName: ((U = Z.trigger) == null ? void 0 : U.eventName) ?? null,
          timezone: ((Ae = (Y = Z.trigger) == null ? void 0 : Y.config) == null ? void 0 : Ae.timezone) ?? null,
          parameters: Object.fromEntries(gr.split(";").map((ue) => ue.split("=")).filter((ue) => ue.length === 2 && ue[0].trim() && ue[1].trim()).map((ue) => [ue[0].trim(), ue[1].trim()])),
          enabled: Z.enabled
        }), ne(null), await Se();
      } catch (ue) {
        le(ue instanceof Error ? ue.message : String(ue));
      } finally {
        _e(!1);
      }
    }
  }, [gr, r, Z, Se]), Lu = j(async (h) => {
    if (!Er || !/^\d{4}-\d{2}-\d{2}$/.test(Mr)) {
      le("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    _e(!0), le(null);
    try {
      await r.hubCommand(h, {
        bindingId: Er,
        date: Mr,
        reason: Zr
      }), await Se();
    } catch (R) {
      le(R instanceof Error ? R.message : String(R));
    } finally {
      _e(!1);
    }
  }, [r, Se, Er, Mr, Zr]), ju = () => {
    if (x !== "schedule") return null;
    const h = O.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      H.trim() && new Intl.DateTimeFormat("en-US", { timeZone: H.trim() });
    } catch {
      return `无效的时区：${H}`;
    }
    return null;
  }, bt = j(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: T,
    sourceResourcePattern: F,
    targetResourceIds: b,
    triggerKind: x,
    cron: O || null,
    timezone: H || null,
    parameters: Object.fromEntries(Cr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: pr.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...Q].map((h) => {
      const [R, U] = h.split(":");
      return { machineId: R, fileProfileId: U };
    })
  }), [
    O,
    pr,
    p,
    y,
    Cr,
    Q,
    F,
    b,
    H,
    x,
    T,
    m
  ]), _t = j(async (h, R = !1) => {
    var ue;
    const U = JSON.stringify(h);
    if (R && ((ue = Gr.current) == null ? void 0 : ue.signature) === U)
      return me(Gr.current.report), Gr.current.report;
    const Y = we();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: Y });
    const Ae = await r.hubQuery(`industrial/preview-result/${Y}`);
    return Gr.current = { signature: U, report: Ae }, me(Ae), Ae;
  }, [r]), rv = j(async () => {
    var U, Y, Ae;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      le("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = ju();
    if (h) {
      le(h);
      return;
    }
    const R = bt();
    _e(!0), le(null);
    try {
      const ue = await _t(R, !0);
      if ((((U = ue == null ? void 0 : ue.errors) == null ? void 0 : U.length) ?? 0) > 0 || (((Y = ue == null ? void 0 : ue.missing) == null ? void 0 : Y.length) ?? 0) > 0 || (((Ae = ue == null ? void 0 : ue.conflicts) == null ? void 0 : Ae.length) ?? 0) > 0) {
        le("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ue == null ? void 0 : ue.create) ?? 0) === 0) {
        le("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      dr({ payload: R, report: ue });
    } catch (ue) {
      le(ue instanceof Error ? ue.message : String(ue));
    } finally {
      _e(!1);
    }
  }, [bt, p, y, _t, b, m]), tv = j(async () => {
    if (je) {
      _e(!0), le(null);
      try {
        await r.hubCommand("industrial/create-combinations", je.payload), dr(null), await Se();
      } catch (h) {
        le(h instanceof Error ? h.message : String(h));
      } finally {
        _e(!1);
      }
    }
  }, [r, Se, je]), nv = j(async (h, R) => {
    _e(!0), le(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: R }), await Se();
    } catch (U) {
      le(U instanceof Error ? U.message : String(U));
    } finally {
      _e(!1);
    }
  }, [r, Se]), Fu = j(async (h, R) => {
    _e(!0), le(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: R
      }), X(await r.hubQuery("industrial/binding-status"));
    } catch (U) {
      le(U instanceof Error ? U.message : String(U));
    } finally {
      _e(!1);
    }
  }, [r]), av = j(async () => {
    _e(!0), le(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: De }), Or(""), await Se();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, Se, De]), iv = j(async () => {
    _e(!0), le(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: cr }), Ee(""), await Se();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, Se, cr]), tn = j(async (h, R) => {
    if (R) {
      _e(!0), le(null);
      try {
        const U = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(U, { xlsx: await wI(R) }), await Se();
      } catch (U) {
        le(U instanceof Error ? U.message : String(U));
      } finally {
        _e(!1);
      }
    }
  }, [r, Se]), sv = j(async () => {
    const h = ju();
    if (h) {
      le(h);
      return;
    }
    _e(!0), le(null);
    try {
      await _t(bt(), !0);
    } catch (R) {
      le(R instanceof Error ? R.message : String(R));
    } finally {
      _e(!1);
    }
  }, [bt, _t]), ov = j(async () => {
    _e(!0), le(null);
    try {
      const h = we();
      await r.hubCommand("industrial/preview-import", { csv: cr, requestId: h }), pe(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, cr]), uv = j(async () => {
    _e(!0), le(null);
    try {
      const h = t.filter((R) => R.workflowId === m).map((R) => R.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: Ce }), await Se();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [t, r, Se, Ce, m]), lv = j(async () => {
    _e(!0), le(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: D }), W(""), await Se();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, D, Se]), cv = j(async () => {
    le(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), R = (h == null ? void 0 : h.data) ?? h, U = JSON.stringify(R, null, 2);
      z(U), re(R);
      const Y = new Blob([U], { type: "application/json" }), Ae = window.URL.createObjectURL(Y), ue = document.createElement("a");
      ue.href = Ae, ue.download = `gocordis-industrial-config-v${(R == null ? void 0 : R.formatVersion) ?? 1}.json`, ue.click(), window.URL.revokeObjectURL(Ae);
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    }
  }, [r]), zu = (h) => {
    const R = {};
    for (const U of h.split(/[\n,;]/)) {
      const [Y, Ae] = U.split("=").map((ue) => ue == null ? void 0 : ue.trim());
      Y && Ae && (R[Y] = Ae);
    }
    return R;
  }, dv = j(async (h) => {
    if (h) {
      le(null);
      try {
        const R = await h.text();
        z(R), re(JSON.parse(R));
      } catch (R) {
        le(R instanceof Error ? R.message : String(R));
      }
    }
  }, []), fv = j(async () => {
    _e(!0), le(null), Ue(null);
    try {
      const h = JSON.parse(K), R = zu(he), U = zu(J);
      Object.keys(R).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...R }), Object.keys(U).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...U });
      const Y = we();
      await r.hubCommand("industrial/import-config", { ...h, requestId: Y }), Ue(await r.hubQuery(`industrial/preview-result/${Y}`)), await Se();
    } catch (h) {
      le(h instanceof Error ? h.message : String(h));
    } finally {
      _e(!1);
    }
  }, [r, J, Se, K, he]);
  return /* @__PURE__ */ q(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ q(B.Title, { level: 4, style: { margin: 0 }, children: [
      "采集任务绑定",
      /* @__PURE__ */ f("a", { href: "/industrial/wizard", style: { marginLeft: 12, fontSize: 13 }, children: "快速创建采集任务" })
    ] }),
    mt && /* @__PURE__ */ f($e, { type: "error", showIcon: !0, message: mt }),
    /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: de === 0 ? "primary" : "default",
          onClick: () => qe(0),
          children: "1 配置与关系"
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: de === 1 ? "primary" : "default",
          onClick: () => qe(1),
          children: "2 预览并创建"
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: de === 3 ? "primary" : "default",
          onClick: () => qe(3),
          children: "3 批量导入"
        }
      ),
      /* @__PURE__ */ f(
        $,
        {
          size: "small",
          type: de === 2 ? "primary" : "default",
          onClick: () => qe(2),
          children: "4 已建立绑定"
        }
      )
    ] }),
    /* @__PURE__ */ q("div", { hidden: de !== 0, children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "选择工作流",
            placeholder: "选择已发布工作流",
            value: m || void 0,
            style: { minWidth: 240 },
            onChange: (h) => {
              A(h);
              const R = u.find((U) => U.workflowId === h);
              R && L(Number(R.version) || 1);
            },
            options: u.map((h) => ({
              value: h.workflowId,
              label: `${h.name} (v${h.version})`
            }))
          }
        ),
        /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "选择机台",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择机台",
            value: p,
            style: { minWidth: 260 },
            onChange: (h) => v(h),
            options: a.map((h) => ({ value: h.id, label: h.name }))
          }
        ),
        /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "选择文件格式",
            mode: "multiple",
            allowClear: !0,
            placeholder: "选择文件格式",
            value: y,
            style: { minWidth: 260 },
            onChange: (h) => g(h),
            options: i.map((h) => ({ value: h.id, label: h.name }))
          }
        )
      ] }),
      /* @__PURE__ */ f(B.Text, { type: "secondary", children: "日常配置请使用上方选择器；下方原始 ID 字段保留给批量粘贴与兼容导入。" }),
      /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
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
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "维护绑定",
            allowClear: !0,
            placeholder: "选择绑定以管理业务日期",
            value: Er,
            style: { minWidth: 220 },
            onChange: (h) => Zt(h ?? void 0),
            options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "维护日期",
            placeholder: "yyyy-MM-dd",
            value: Mr,
            onChange: (h) => en(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "维护原因",
            value: Zr,
            onChange: (h) => rn(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            loading: We,
            onClick: () => void Lu("industrial/mark-date-maintenance"),
            children: "标记维护日"
          }
        ),
        /* @__PURE__ */ f(
          $,
          {
            size: "small",
            loading: We,
            onClick: () => void Lu("industrial/reopen-date"),
            children: "重开日期"
          }
        )
      ] }),
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
      /* @__PURE__ */ f(B.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f(
          Re,
          {
            "aria-label": "设备分组筛选",
            allowClear: !0,
            placeholder: "全部设备分组",
            value: Ve || void 0,
            style: { width: 200 },
            onChange: (h) => yt(h ?? ""),
            options: ie.map((h) => ({ value: h, label: h }))
          }
        ),
        /* @__PURE__ */ f($, { size: "small", disabled: !Ve, onClick: () => yt(""), children: "清除分组" }),
        /* @__PURE__ */ f($, { size: "small", onClick: () => te(new Set(w)), children: "全选关系" }),
        /* @__PURE__ */ f($, { size: "small", onClick: () => te(/* @__PURE__ */ new Set()), children: "清空关系" })
      ] }),
      /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ q("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
        /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ q("tr", { children: [
          /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
          y.map((h) => {
            var R, U;
            return /* @__PURE__ */ q("th", { style: { padding: 4 }, children: [
              /* @__PURE__ */ f(
                "input",
                {
                  type: "checkbox",
                  "aria-label": `全选文件格式 ${((R = i.find((Y) => Y.id === h)) == null ? void 0 : R.name) ?? h}`,
                  checked: ae.length > 0 && ae.every((Y) => Q.has(er(Y.id, h))),
                  onChange: () => ve(h)
                }
              ),
              /* @__PURE__ */ f("div", { children: ((U = i.find((Y) => Y.id === h)) == null ? void 0 : U.name) ?? h })
            ] }, h);
          })
        ] }) }),
        /* @__PURE__ */ f("tbody", { children: ae.map((h) => /* @__PURE__ */ q("tr", { "data-testid": `relation-row-${h.id}`, children: [
          /* @__PURE__ */ q("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
            /* @__PURE__ */ f(
              "button",
              {
                type: "button",
                "aria-label": `${h.name} 整行切换`,
                onClick: () => ye(h.id),
                style: { marginRight: 6 },
                children: "整行"
              }
            ),
            h.name,
            " ",
            /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
              "(",
              h.group || "未分组",
              ")"
            ] })
          ] }),
          y.map((R) => {
            var Ae;
            const U = er(h.id, R), Y = Q.has(U);
            return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
              "input",
              {
                type: "checkbox",
                "aria-label": `${h.name} 使用 ${((Ae = i.find((ue) => ue.id === R)) == null ? void 0 : Ae.name) ?? R}`,
                checked: Y,
                onChange: () => Me(h.id, R)
              }
            ) }, R);
          })
        ] }, h.id)) })
      ] }) }),
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
      /* @__PURE__ */ q("details", { children: [
        /* @__PURE__ */ f("summary", { children: "高级：原始 ID 与批量字段（兼容/粘贴）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "工作流 ID",
              placeholder: "工作流 ID",
              value: m ?? "",
              onChange: (h) => A(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "模板版本",
              min: 1,
              value: T,
              onChange: (h) => L(Number(h) || 1)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "机台 ID 列表",
              placeholder: "机台 ID，逗号分隔",
              value: p.join(","),
              onChange: (h) => v(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "文件配置 ID 列表",
              placeholder: "文件配置 ID，逗号分隔",
              value: y.join(","),
              onChange: (h) => g(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "目标资源 ID 列表",
              placeholder: "目标资源 ID，逗号分隔",
              value: b.join(","),
              onChange: (h) => S(h.target.value.split(",").map((R) => R.trim()).filter(Boolean))
            }
          ),
          /* @__PURE__ */ q(
            "select",
            {
              "aria-label": "绑定触发策略",
              value: x,
              onChange: (h) => C(h.target.value),
              children: [
                /* @__PURE__ */ f("option", { value: "manual", children: "手动" }),
                /* @__PURE__ */ f("option", { value: "schedule", children: "定时" })
              ]
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定 Cron",
              placeholder: "cron（定时策略）",
              value: O,
              onChange: (h) => oe(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定时区",
              placeholder: "时区（可选，如 Asia/Shanghai）",
              value: H,
              onChange: (h) => xe(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "来源资源模板",
              placeholder: "来源资源模板，{machine} 占位符",
              value: F,
              onChange: (h) => E(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "运行参数",
              placeholder: "运行参数，如 lookbackDays=7;shift=day",
              value: Cr,
              onChange: (h) => Xr(h.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "例外规则",
              placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
              value: pr,
              onChange: (h) => qr(h.target.value)
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ q("div", { hidden: de !== 1, children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f($, { size: "small", onClick: () => {
          v(a.map((h) => h.id)), g(i.map((h) => h.id));
        }, children: "全选范围" }),
        /* @__PURE__ */ f($, { size: "small", onClick: () => {
          qr([...k].filter((h) => !w.includes(h)).join(",")), v([]), g([]);
        }, children: "清空范围" })
      ] }),
      /* @__PURE__ */ q(V, { wrap: !0, children: [
        /* @__PURE__ */ f($, { type: "primary", loading: We, onClick: () => void rv(), children: "生成绑定" }),
        /* @__PURE__ */ f($, { loading: We, onClick: () => void sv(), children: "预览绑定" })
      ] }),
      Ge && /* @__PURE__ */ f(
        $e,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "binding-preview-report",
          message: `批量预览：${Ge.total} 组合，创建 ${Ge.create}`,
          description: `冲突 ${((Bu = Ge.conflicts) == null ? void 0 : Bu.length) ?? 0}；缺失 ${((Gu = Ge.missing) == null ? void 0 : Gu.length) ?? 0}；错误 ${((Uu = Ge.errors) == null ? void 0 : Uu.length) ?? 0}`
        }
      ),
      ((Ku = Ge == null ? void 0 : Ge.items) == null ? void 0 : Ku.length) > 0 && /* @__PURE__ */ f(
        ze,
        {
          rowKey: "bindingId",
          size: "small",
          pagination: !1,
          "data-testid": "binding-preview-items",
          dataSource: Ge.items,
          columns: Ip
        }
      ),
      Je && /* @__PURE__ */ f(
        $e,
        {
          type: (Vu = Je.errors) != null && Vu.length ? "warning" : "success",
          showIcon: !0,
          "data-testid": "import-preview-report",
          message: `导入预览：${Je.valid ?? 0}/${Je.total ?? 0} 行有效`,
          description: (Je.errors ?? []).map((h, R) => /* @__PURE__ */ q("div", { "data-testid": `import-error-row-${h.row}`, children: [
            "第 ",
            h.row,
            " 行：",
            h.message
          ] }, R))
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { hidden: de !== 2, children: /* @__PURE__ */ q(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ur,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: Ce,
          onChange: (h) => Xe(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f($, { loading: We, onClick: () => void uv(), children: "升级当前工作流绑定版本" })
    ] }) }),
    /* @__PURE__ */ q("div", { hidden: de !== 3, children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "机台 CSV",
          rows: 4,
          value: D,
          placeholder: "id,name,endpoint,credentialId,group",
          onChange: (h) => W(h.target.value)
        }
      ),
      /* @__PURE__ */ f($, { loading: We, onClick: () => void lv(), children: "导入机台" }),
      /* @__PURE__ */ q("details", { children: [
        /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            "aria-label": "文件配置 CSV",
            rows: 3,
            value: De,
            placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
            onChange: (h) => Or(h.target.value)
          }
        ),
        /* @__PURE__ */ f($, { loading: We, onClick: () => void av(), children: "导入文件配置" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            "aria-label": "绑定 CSV",
            rows: 3,
            value: cr,
            placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
            onChange: (h) => Ee(h.target.value)
          }
        ),
        /* @__PURE__ */ f($, { loading: We, onClick: () => void ov(), children: "预览导入" }),
        /* @__PURE__ */ f($, { loading: We, onClick: () => void iv(), children: "导入采集绑定" }),
        /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
          /* @__PURE__ */ q("label", { children: [
            "机台 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "机台 Excel 文件",
                onChange: (h) => {
                  var R;
                  return void tn("machines", (R = h.target.files) == null ? void 0 : R[0]);
                }
              }
            )
          ] }),
          /* @__PURE__ */ q("label", { children: [
            "文件配置 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "文件配置 Excel 文件",
                onChange: (h) => {
                  var R;
                  return void tn("profiles", (R = h.target.files) == null ? void 0 : R[0]);
                }
              }
            )
          ] }),
          /* @__PURE__ */ q("label", { children: [
            "采集绑定 Excel",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".xlsx",
                "aria-label": "绑定 Excel 文件",
                onChange: (h) => {
                  var R;
                  return void tn("bindings", (R = h.target.files) == null ? void 0 : R[0]);
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
        /* @__PURE__ */ q(V, { wrap: !0, children: [
          /* @__PURE__ */ f($, { onClick: () => void cv(), children: "导出配置" }),
          /* @__PURE__ */ f($, { loading: We, onClick: () => void fv(), children: "导入配置" }),
          /* @__PURE__ */ q("label", { children: [
            "上传配置文件",
            /* @__PURE__ */ f(
              "input",
              {
                type: "file",
                accept: ".json,application/json",
                "aria-label": "上传配置文件",
                onChange: (h) => {
                  var R;
                  return void dv((R = h.target.files) == null ? void 0 : R[0]);
                }
              }
            )
          ] })
        ] }),
        Le && /* @__PURE__ */ f(
          $e,
          {
            type: "warning",
            showIcon: !0,
            "data-testid": "config-import-report",
            message: `配置导入：工作流 ${Le.workflows ?? 0} · 机台 ${Le.machines ?? 0} · 资源 ${Le.resources ?? 0} · 绑定 ${Le.bindings ?? 0}`,
            description: Le.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : Le.message
          }
        ),
        (ee == null ? void 0 : ee.dependencies) && /* @__PURE__ */ f(
          $e,
          {
            type: "info",
            showIcon: !0,
            "data-testid": "package-dependencies",
            message: `配置包 v${ee.formatVersion ?? 1} · ${ee.dependencies.length} 项依赖`,
            description: ee.dependencies.map((h, R) => /* @__PURE__ */ q("div", { children: [
              h.kind,
              ": ",
              h.id,
              h.version ? ` @ ${h.version}` : ""
            ] }, R))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "资源 ID 映射",
            placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
            value: he,
            onChange: (h) => N(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "凭证别名映射",
            placeholder: "旧凭证ID=新凭证ID",
            value: J,
            onChange: (h) => ce(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            "aria-label": "配置包",
            rows: 5,
            value: K,
            placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
            onChange: (h) => z(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ q("div", { hidden: de !== 2, children: [
      /* @__PURE__ */ f(B.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
      /* @__PURE__ */ q(B.Text, { type: "secondary", children: [
        "全局诊断：最近 ",
        ((Hu = P == null ? void 0 : P.runs) == null ? void 0 : Hu.length) ?? 0,
        " 次运行， 失败交付 ",
        ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
        " 条（不按绑定归属拆分）"
      ] }),
      /* @__PURE__ */ f(
        Mu,
        {
          page: Nr,
          hasNext: !Ze.trim() && t.length > 0,
          onPage: Dr
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "绑定筛选",
          placeholder: "按绑定名称/ID筛选",
          value: Ze,
          onChange: (h) => {
            sr(h.target.value), Dr(0);
          }
        }
      ),
      /* @__PURE__ */ f(
        ze,
        {
          rowKey: "id",
          dataSource: t.filter((h) => {
            const R = Ze.trim().toLocaleLowerCase();
            return R ? [
              h.id,
              h.name,
              h.machineId,
              h.fileProfileId,
              h.workflowId,
              h.workflowVersion,
              h.sourceResourceId,
              ...h.targetResourceIds ?? [],
              ...Object.entries(h.parameters ?? {}).flatMap(([U, Y]) => [U, String(Y)]),
              h.enabled ? "恢复" : "暂停"
            ].some((U) => String(U ?? "").toLocaleLowerCase().includes(R)) : !0;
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
            { title: "运行参数", key: "parameters", render: (h, R) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${R.id}`, children: Object.entries(R.parameters ?? {}).map(([U, Y]) => `${U}=${Y}`).join(";") || "—" }) },
            { title: "状态", dataIndex: "enabled", render: (h, R) => /* @__PURE__ */ q(V, { children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => nr(R), children: "编辑" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => void nv(R, !R.enabled), children: R.enabled ? "暂停" : "恢复" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => void Fu(R, 7), children: "补采 7 天" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => void Fu(R, 1), children: "运行" })
            ] }) },
            { title: "关联对象", key: "links", render: (h, R) => /* @__PURE__ */ q(V, { size: 2, children: [
              /* @__PURE__ */ f($, { size: "small", onClick: () => {
                window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "流程" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => {
                window.location.href = `/industrial/machines?machineId=${encodeURIComponent(R.machineId)}`;
              }, children: "设备" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => {
                window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(R.fileProfileId)}`;
              }, children: "格式" }),
              /* @__PURE__ */ f($, { size: "small", onClick: () => {
                window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(R.workflowId)}`;
              }, children: "诊断" })
            ] }) },
            { title: "排障", key: "diagnostics", render: (h, R) => {
              const U = ((P == null ? void 0 : P.runs) ?? []).filter((Y) => Y.workflowId === R.workflowId);
              return /* @__PURE__ */ f(B.Text, { style: { fontSize: 11 }, children: U.length ? `最近运行 ${U[0].status}` : "暂无运行" });
            } }
          ]
        }
      )
    ] }),
    /* @__PURE__ */ f(
      br,
      {
        open: je !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => dr(null),
        onOk: () => void tv(),
        width: 880,
        confirmLoading: We,
        children: je && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            $e,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Wu = je.report) == null ? void 0 : Wu.create) ?? 0} 条绑定，共 ${((Qu = je.report) == null ? void 0 : Qu.total) ?? 0} 个组合`,
              description: `冲突 ${((Ju = (Yu = je.report) == null ? void 0 : Yu.conflicts) == null ? void 0 : Ju.length) ?? 0}；缺失 ${((Zu = (Xu = je.report) == null ? void 0 : Xu.missing) == null ? void 0 : Zu.length) ?? 0}；错误 ${((rl = (el = je.report) == null ? void 0 : el.errors) == null ? void 0 : rl.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ f(
            ze,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((tl = je.report) == null ? void 0 : tl.items) ?? [],
              columns: Ip
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f(
      br,
      {
        open: Z !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => ne(null),
        onOk: () => void ev(),
        width: 720,
        confirmLoading: We,
        children: Z && /* @__PURE__ */ q(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: Z.name ?? "",
              onChange: (h) => ne({ ...Z, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑工作流",
              value: Z.workflowId || void 0,
              onChange: (h) => ne({ ...Z, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(Z.workflowVersion) || 1,
              onChange: (h) => ne({
                ...Z,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑机台",
              value: Z.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...Z, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑文件格式",
              value: Z.fileProfileId || void 0,
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...Z, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ur,
            {
              "aria-label": "文件格式版本锁定",
              min: 0,
              value: Number(Z.fileProfileVersion) || 0,
              onChange: (h) => ne({
                ...Z,
                fileProfileVersion: Number(h) || 0
              })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑来源资源",
              value: Z.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...Z, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: Z.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...Z, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            Re,
            {
              "aria-label": "编辑触发策略",
              value: ((nl = Z.trigger) == null ? void 0 : nl.kind) ?? "manual",
              onChange: (h) => ne({
                ...Z,
                trigger: { ...Z.trigger, kind: h }
              }),
              options: [
                { value: "manual", label: "手动" },
                { value: "schedule", label: "定时" },
                { value: "event", label: "事件" },
                { value: "file", label: "监听文件" }
              ]
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑 Cron",
              value: ((al = Z.trigger) == null ? void 0 : al.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => ne({
                ...Z,
                trigger: { ...Z.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: gr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Ke(h.target.value)
            }
          )
        ] })
      }
    )
  ] });
}
const CI = `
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
function qI(e) {
  hv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = CI, document.head.appendChild(r));
  const t = ({ ctx: s }) => su(aI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: u, ctx: c }) => su(i, { block: u, ctx: c });
    return o.displayName = s, e.blocks.register(s, o);
  }, a = [
    e.blocks.register("industrial-workflow-canvas", t),
    n("industrial-workflow-list", iI),
    n("industrial-resource-console", uI),
    n("industrial-credential-console", lI),
    n("industrial-execution-center", dI),
    n("industrial-file-details", fI),
    n("industrial-machine-console", pI),
    n("industrial-collection-wizard", yI),
    n("industrial-file-profiles", _I),
    n("industrial-binding-console", II)
  ];
  return () => {
    for (const s of a) s == null || s();
    r == null || r.remove();
  };
}
export {
  ay as g,
  qI as r
};
