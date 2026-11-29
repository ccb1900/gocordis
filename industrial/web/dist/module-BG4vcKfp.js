let Xr = null;
function pv(e) {
  Xr = e;
}
function He() {
  if (!Xr && typeof globalThis < "u" && (Xr = globalThis.__CORDIS_CONSOLE ?? null), !Xr)
    throw new Error("[industrial-designer] console facade is not available");
  return Xr;
}
const f = (...e) => He().jsxRuntime.jsx(...e), S = (...e) => He().jsxRuntime.jsxs(...e), xr = (e) => He().jsxRuntime.jsx(He().jsxRuntime.Fragment, e), iu = (...e) => He().React.createElement(...e), L = (...e) => He().React.useCallback(...e), Re = (...e) => He().React.useEffect(...e), Er = (...e) => He().React.useMemo(...e), Le = (...e) => He().React.useRef(...e), C = (...e) => He().React.useState(...e), Ce = (e) => {
  const r = (t) => {
    const n = e.split(".").reduce((a, s) => a == null ? void 0 : a[s], He().antd);
    if (!n) throw new Error(`[industrial-designer] antd.${e} is unavailable`);
    return iu(n, t ?? {});
  };
  return r.displayName = `facade.${e}`, r;
}, Me = Ce("Alert"), M = Ce("Button"), il = Ce("Divider"), gv = Ce("Drawer"), Cp = Ce("Empty"), su = Object.assign(Ce("Form"), {
  Item: Ce("Form.Item"),
  useForm: (...e) => He().antd.Form.useForm(...e)
}), G = Object.assign(Ce("Input"), {
  Number: Ce("InputNumber"),
  TextArea: Ce("Input.TextArea"),
  Password: Ce("Input.Password")
}), st = Ce("InputNumber"), vv = Object.assign(Ce("Layout"), {
  Header: Ce("Layout.Header"),
  Content: Ce("Layout.Content")
}), yr = Ce("Modal"), Ie = Ce("Select"), V = Ce("Space"), qp = Ce("Spin"), Gr = Ce("Switch"), $e = Ce("Table"), Xe = Ce("Tag"), z = Object.assign(Ce("Typography"), {
  Title: Ce("Typography.Title"),
  Text: Ce("Typography.Text"),
  Paragraph: Ce("Typography.Paragraph")
}), yv = new Proxy({}, {
  get: (e, r) => (...t) => {
    var a;
    const n = (a = He().antd.message) == null ? void 0 : a[r];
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
const Zr = 20;
function Rp(e, r) {
  const t = r != null && r.length ? new Set(r) : new Set(Object.keys(e)), n = /* @__PURE__ */ new Set(), a = Object.keys(e);
  for (let s = 0; s < a.length; s++)
    for (let i = s + 1; i < a.length; i++) {
      if (!t.has(a[s]) && !t.has(a[i])) continue;
      const o = e[a[s]], u = e[a[i]];
      o.x === u.x && n.add(`x=${o.x}`), o.y === u.y && n.add(`y=${o.y}`);
    }
  return [...n];
}
function ou(e, r, t) {
  const n = t && t.length > 0 ? new Set(t) : null, a = {};
  for (const s of e.nodes) {
    if (!r.has(s.id) || n && !n.has(s.id)) continue;
    const i = s.style.x, o = s.style.y;
    typeof i == "number" && typeof o == "number" && (a[s.id] = {
      x: Math.round(i / Zr) * Zr,
      y: Math.round(o / Zr) * Zr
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
      { type: "grid-line", size: Zr, stroke: "#e8edf4" },
      { type: "minimap", size: [180, 110], position: "right-bottom" },
      { type: "snapline", lineWidth: 1, stroke: "#4d6bfe" }
    ],
    behaviors: Tp()
  };
}
const _v = "__industrial_drag_target__", wv = "__industrial_connect_source__", tn = (e, r) => {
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
    var c, l, d;
    const a = e.graph;
    if (!a || !e.onPositions) return;
    const s = Array.isArray(n) ? n : n ? [String(n)] : void 0, i = a.getNodeData().map((p) => ({
      id: String(p.id),
      data: p.data ?? {},
      style: p.style ?? {}
    })), o = ou(
      { nodes: i },
      ((c = e.allowedIds) == null ? void 0 : c.call(e)) ?? /* @__PURE__ */ new Set(),
      s
    );
    e.onPositions(o);
    const u = ou(
      { nodes: i },
      ((l = e.allowedIds) == null ? void 0 : l.call(e)) ?? /* @__PURE__ */ new Set()
    );
    (d = e.onAlign) == null || d.call(e, Rp(u, s));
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
      enable: (n) => n.targetType === "canvas" || tn(e, n),
      range: 0.9
    },
    {
      type: "drag-element",
      state: _v,
      enable: (n) => (n.targetType === "node" || n.targetType === "combo") && !ul(e, n) && !tn(e, n),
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
      enable: (n) => tn(e, n) ? (r.armed = !1, !1) : r.armed ? n.targetType === "node" || n.targetType === "combo" : ul(e, n) ? (r.armed = !0, !0) : !1,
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
    onDeleteNodeById: g,
    onDuplicateNode: y,
    onDeleteEdgeById: v
  } = e, m = Le(null), A = Le(null), k = Le(!1), w = Le(!1), $ = Le({ armed: !1 }), B = Le(null), [b, R] = C(null), [N, Y] = C([]), U = Le({ onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c });
  U.current = { onSelect: i, onDropNode: o, onCreateEdge: u, onPositions: c, onSelectIds: l, onSelectEdge: p };
  const F = a.length ? a : n ? [n] : [], Z = Er(
    () => mv(r, t, F, s),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [r, t, a, n, s]
  ), te = Le(Z);
  te.current = Z;
  const oe = Le(/* @__PURE__ */ new Set());
  oe.current = new Set(r.nodes.map((W) => W.id)), Re(() => {
    const W = (O) => {
      O.code === "Space" && !O.repeat && (w.current = !0);
    }, P = (O) => {
      O.code === "Space" && (w.current = !1);
    }, X = () => {
      w.current = !1;
    };
    return window.addEventListener("keydown", W), window.addEventListener("keyup", P), window.addEventListener("blur", X), () => {
      window.removeEventListener("keydown", W), window.removeEventListener("keyup", P), window.removeEventListener("blur", X);
    };
  }, []), Re(() => {
    const W = m.current;
    if (!W || k.current) return;
    let P = !1;
    return import("./esm-CZWAWNrM.js").then(({ Graph: X }) => {
      if (P || !m.current || k.current) return;
      const O = bv(te.current, W), q = new X({
        ...O,
        behaviors: Tp({
          graph: {
            getNodeData: () => {
              var T;
              return ((T = A.current) == null ? void 0 : T.getNodeData()) ?? [];
            },
            getCanvasByClient: (T) => {
              var Q;
              const H = ((Q = A.current) == null ? void 0 : Q.getCanvasByClient(T)) ?? T;
              return [H[0], H[1]];
            }
          },
          isPanModifier: () => w.current,
          gestureOrigin: () => B.current,
          connectionState: $.current,
          allowedIds: () => oe.current,
          onPositions: (T) => U.current.onPositions(T),
          onAlign: (T) => Y((H) => T.length > 0 ? T : H),
          onSelectIds: (T) => l == null ? void 0 : l(T),
          onCreateEdge: (T, H) => U.current.onCreateEdge(T, H)
        })
      });
      q.on("node:click", (T) => {
        const H = Iv(T);
        H && U.current.onSelect(H);
      }), q.on("edge:click", (T) => {
        var Q, _e, qe;
        const H = T;
        (qe = (_e = U.current).onSelectEdge) == null || qe.call(_e, ((Q = H.target) == null ? void 0 : Q.id) ?? null);
      }), q.on("node:contextmenu", (T) => {
        var Q, _e, qe;
        const H = T;
        (Q = H.target) != null && Q.id && R({
          x: ((_e = H.client) == null ? void 0 : _e.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "node",
          id: H.target.id
        });
      }), q.on("edge:contextmenu", (T) => {
        var Q, _e, qe;
        const H = T;
        (Q = H.target) != null && Q.id && R({
          x: ((_e = H.client) == null ? void 0 : _e.x) ?? 0,
          y: ((qe = H.client) == null ? void 0 : qe.y) ?? 0,
          type: "edge",
          id: H.target.id
        });
      }), q.on("canvas:click", () => U.current.onSelect(null)), q.on("pointerdown", (T) => {
        const H = T;
        B.current = H.client ? { x: H.client.x, y: H.client.y } : null;
      }), q.on("pointerup", () => {
        queueMicrotask(() => {
          $.current.armed = !1, B.current = null;
        });
      }), A.current = q, W.__industrialGraph = q, d == null || d(q), k.current = !0, q.render();
    }), () => {
      P = !0;
    };
  }, []), Re(() => {
    const W = A.current;
    !W || !k.current || (W.setData(Z), W.draw());
  }, [Z]), Re(() => () => {
    var W;
    (W = A.current) == null || W.destroy(), A.current = null, k.current = !1;
  }, []);
  const j = () => {
    const W = A.current;
    if (!W) return;
    const P = W.getNodeData().map((q) => ({
      id: String(q.id),
      data: q.data ?? {},
      style: q.style ?? {}
    })), X = ou({ nodes: P }, oe.current);
    U.current.onPositions(X);
    const O = Rp(X);
    Y(O.length > 0 ? O : ["已对齐到网格"]);
  };
  return /* @__PURE__ */ f("div", { className: "industrial-canvas-wrap", children: /* @__PURE__ */ S("div", { className: "industrial-graph", children: [
    /* @__PURE__ */ f(
      "div",
      {
        ref: m,
        className: "industrial-graph-host",
        onDragOver: (W) => W.preventDefault(),
        onDrop: (W) => {
          W.preventDefault();
          const P = W.dataTransfer.getData("application/x-industrial-node") || W.dataTransfer.getData("text/plain");
          if (!P) return;
          const X = A.current, O = m.current;
          if (!X || !O) return;
          const q = O.getBoundingClientRect(), T = X.getCanvasByViewport([
            W.clientX - q.left,
            W.clientY - q.top
          ]);
          U.current.onDropNode(P, T[0], T[1]);
        },
        "data-testid": "industrial-graph"
      }
    ),
    b && /* @__PURE__ */ f("div", { className: "industrial-context-menu", style: { left: b.x, top: b.y }, children: b.type === "node" ? /* @__PURE__ */ S(xr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        y == null || y(b.id), R(null);
      }, children: "复制节点" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        g == null || g(b.id), R(null);
      }, children: "删除节点" })
    ] }) : /* @__PURE__ */ S(xr, { children: [
      /* @__PURE__ */ f("button", { onClick: () => {
        p == null || p(b.id), R(null);
      }, children: "编辑连线" }),
      /* @__PURE__ */ f("button", { onClick: () => {
        v == null || v(b.id), R(null);
      }, children: "删除连线" })
    ] }) }),
    N.length > 0 && /* @__PURE__ */ S("div", { className: "industrial-align-guide", "data-testid": "align-guide", children: [
      "已对齐 ",
      N.join(" · ")
    ] }),
    /* @__PURE__ */ S("div", { className: "industrial-graph-hint", children: [
      "红色节点=最近运行失败 · Shift+点击多选 · Shift+拖拽框选 · Ctrl/⌘+A 全选 · 方向键微移 · 端口拖拽连线 · 滚轮缩放 · 空格/中键平移",
      /* @__PURE__ */ f("button", { type: "button", "data-testid": "designer-snap", onClick: j, children: "对齐到网格" })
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
  return /* @__PURE__ */ S("div", { className: "industrial-palette-content", children: [
    /* @__PURE__ */ f(z.Title, { level: 5, style: { marginTop: 0 }, children: "节点面板" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "拖入画布 · 连线按端口类型校验" }),
    r && /* @__PURE__ */ f(qp, { size: "small", style: { display: "block", marginTop: 16 } }),
    t && /* @__PURE__ */ f(z.Text, { type: "danger", style: { display: "block", marginTop: 12 }, children: t }),
    !r && !t && e.length === 0 && /* @__PURE__ */ f(Cp, { description: "industrial/nodes 暂无节点描述", style: { marginTop: 24 } }),
    Array.from(a.entries()).map(([i, o]) => /* @__PURE__ */ S("section", { className: "industrial-palette-group", children: [
      /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: i }),
      o.map((u) => /* @__PURE__ */ S(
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
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-meta", children: [
              /* @__PURE__ */ f(Xe, { bordered: !1, color: "blue", children: u.version }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: u.nodeTypeId })
            ] }),
            /* @__PURE__ */ S("div", { className: "industrial-palette-node-ports", children: [
              u.inputs.map((c) => /* @__PURE__ */ S(Xe, { bordered: !1, color: "default", children: [
                "in ",
                c.name,
                ": ",
                c.type
              ] }, `in-${c.name}`)),
              u.outputs.map((c) => /* @__PURE__ */ S(Xe, { bordered: !1, color: "green", children: [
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
const Ct = (e = "daily-collection") => ({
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
function nn(e, r, t = 0, n = 0) {
  return { id: r, type: e.nodeTypeId, config: Ev(e), x: t, y: n };
}
function ar(e, r) {
  return e.get(r);
}
function qt(e, r, t) {
  return e[t].find((n) => n.name === r);
}
function hu(e, r) {
  return e !== "Unknown" && r !== "Unknown" && e === r;
}
function yt(e, r) {
  for (const t of e.outputs)
    for (const n of r.inputs)
      if (hu(t.type, n.type))
        return { sourcePort: t.name, targetPort: n.name };
  return null;
}
const Ge = (e, r, t) => ({ path: e, code: r, message: t });
function kp(e, r) {
  return e.source === r.source && e.sourcePort === r.sourcePort && e.target === r.target && e.targetPort === r.targetPort;
}
function Sv(e, r, t) {
  const n = `edges.${e.edges.length}`, a = e.nodes.find((l) => l.id === r.source), s = e.nodes.find((l) => l.id === r.target);
  if (!a || !s)
    return { definition: e, issue: Ge(n, "ENDPOINT_MISSING", "edge endpoint is not on the canvas") };
  if (e.edges.some((l) => kp(l, r)))
    return { definition: e };
  const i = ar(t, a.type), o = ar(t, s.type);
  if (!i || !o)
    return { definition: e, issue: Ge(n, "NODE_TYPE_UNKNOWN", "endpoint has no node descriptor") };
  const u = qt(i, r.sourcePort, "outputs"), c = qt(o, r.targetPort, "inputs");
  return !u || !c ? { definition: e, issue: Ge(n, "PORT_MISSING", "declared port does not exist") } : hu(u.type, c.type) ? { definition: { ...e, edges: [...e.edges, r] } } : {
    definition: e,
    issue: Ge(
      n,
      "PORT_TYPE_INCOMPATIBLE",
      `${u.type} → ${c.type} is not a legal connection`
    )
  };
}
function an(e, r) {
  return {
    ...e,
    nodes: e.nodes.filter((t) => t.id !== r),
    edges: e.edges.filter((t) => t.source !== r && t.target !== r)
  };
}
function sn(e, r) {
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
function on(e, r) {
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
  e.workflowId.trim() || n.push(Ge("workflow", "INVALID_IDENTITY", "workflowId is required")), e.version < 1 && n.push(Ge("workflow", "INVALID_VERSION", "version must be positive"));
  const a = /* @__PURE__ */ new Map();
  for (const o of e.nodes)
    a.has(o.id) && n.push(Ge(`nodes.${o.id}`, "DUPLICATE_NODE_ID", `duplicate node '${o.id}'`)), a.set(o.id, o);
  const s = /* @__PURE__ */ new Map();
  for (const o of e.nodes) {
    const u = ar(r, o.type);
    if (!u) {
      n.push(Ge(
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
      (d == null || d === "") && n.push(Ge(
        `nodes.${o.id}.config.${l}`,
        "REQUIRED_CONFIG_MISSING",
        `required configuration '${l}' is missing`
      ));
    }
    t && typeof o.config.resourceId == "string" && (t.has(o.config.resourceId) || n.push(Ge(
      `nodes.${o.id}.config.resourceId`,
      "RESOURCE_MISSING",
      `resource '${o.config.resourceId}' does not exist`
    )));
  }
  e.edges.forEach((o, u) => {
    const c = a.get(o.source), l = a.get(o.target);
    if (!c || !l) {
      n.push(Ge(`edges.${u}`, "ENDPOINT_MISSING", "edge endpoint is missing"));
      return;
    }
    const d = s.get(o.source), p = s.get(o.target);
    if (!d || !p) return;
    const g = qt(d, o.sourcePort, "outputs"), y = qt(p, o.targetPort, "inputs");
    if (!g || !y) {
      n.push(Ge(`edges.${u}`, "PORT_MISSING", "edge references an unknown port"));
      return;
    }
    hu(g.type, y.type) || n.push(Ge(
      `edges.${u}`,
      "PORT_TYPE_INCOMPATIBLE",
      `${g.type} → ${y.type} is not a legal connection`
    ));
  });
  for (const o of e.nodes) {
    const u = s.get(o.id);
    if (u)
      for (const c of u.inputs.filter((l) => l.required))
        e.edges.some((l) => l.target === o.id && l.targetPort === c.name && a.has(l.source)) || n.push(Ge(
          `nodes.${o.id}.inputs.${c.name}`,
          "MISSING_INPUT",
          `required input '${c.name}' is not connected`
        ));
  }
  const i = Tv(e);
  return i && n.push(Ge(`nodes.${i[0]}`, "GRAPH_CYCLE", `cycle: ${i.join(" → ")}`)), n;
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
function mt(e) {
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
  const i = JSON.stringify(e ?? {}), [o, u] = C(() => lu(e)), [c, l] = C(i);
  Re(() => {
    i !== c && (u(lu(e)), l(i));
  }, [i, c, e]);
  const d = (g) => {
    u(g), r == null || r(cl(g).record);
  }, { duplicateKeys: p } = cl(o);
  return /* @__PURE__ */ S("div", { "data-testid": s, className: "industrial-kv-editor", children: [
    o.map((g, y) => /* @__PURE__ */ S("div", { className: "industrial-kv-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${n} ${y + 1}`,
          value: g.key,
          placeholder: n,
          onChange: (v) => d(o.map((m, A) => A === y ? { ...m, key: v.target.value } : m))
        }
      ),
      t && t.length > 0 ? /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": `${a} ${y + 1}`,
          value: g.value || void 0,
          placeholder: a,
          options: t.map((v) => ({ label: v, value: v })),
          onChange: (v) => d(o.map((m, A) => A === y ? { ...m, value: v ?? "" } : m))
        }
      ) : /* @__PURE__ */ f(
        G,
        {
          "aria-label": `${a} ${y + 1}`,
          value: g.value,
          placeholder: a,
          onChange: (v) => d(o.map((m, A) => A === y ? { ...m, value: v.target.value } : m))
        }
      ),
      /* @__PURE__ */ f(
        M,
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
      M,
      {
        size: "small",
        type: "dashed",
        block: !0,
        onClick: () => d([...o, { key: "", value: "" }]),
        children: "添加字段"
      }
    ),
    p.length > 0 && /* @__PURE__ */ S(z.Text, { type: "danger", className: "industrial-editor-error", children: [
      "重复字段：",
      p.join("、")
    ] })
  ] });
}
function Ov({ value: e, onChange: r, suggestions: t = [], testId: n }) {
  const a = JSON.stringify(mt(e)), [s, i] = C(() => mt(e)), [o, u] = C(a);
  Re(() => {
    a !== o && (i(mt(e)), u(a));
  }, [a, o, e]);
  const c = (l) => {
    i(l), r == null || r(mt(l));
  };
  return /* @__PURE__ */ S("div", { "data-testid": n, className: "industrial-list-editor", children: [
    /* @__PURE__ */ f("datalist", { id: `${n ?? "list"}-suggestions`, children: t.map((l) => /* @__PURE__ */ f("option", { value: l }, l)) }),
    s.map((l, d) => /* @__PURE__ */ S("div", { className: "industrial-list-row", children: [
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": `字段 ${d + 1}`,
          value: l,
          list: `${n ?? "list"}-suggestions`,
          onChange: (p) => c(s.map((g, y) => y === d ? p.target.value : g))
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          type: "text",
          danger: !0,
          "aria-label": `删除 ${d + 1}`,
          onClick: () => c(s.filter((p, g) => g !== d)),
          children: "删"
        }
      )
    ] }, d)),
    /* @__PURE__ */ f(M, { size: "small", type: "dashed", block: !0, onClick: () => c([...s, ""]), children: "添加字段" }),
    s.length === 0 && /* @__PURE__ */ f(z.Text, { type: "secondary", className: "industrial-editor-error", children: "尚未添加字段" })
  ] });
}
function Nv({ value: e, onChange: r }) {
  const t = e === void 0 ? "{}" : JSON.stringify(e, null, 2), [n, a] = C(t), [s, i] = C(null);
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
  return /* @__PURE__ */ S("div", { children: [
    /* @__PURE__ */ f(G.TextArea, { rows: 5, value: n, onChange: (u) => o(u.target.value) }),
    s && /* @__PURE__ */ f(z.Text, { type: "danger", style: { fontSize: 11 }, children: s })
  ] });
}
function Dv({ value: e, onChange: r, resources: t, resourceType: n, label: a, onCreate: s }) {
  const i = t.filter((u) => u.enabled !== !1 && (!n || u.type === n)).map((u) => ({
    value: u.id,
    label: `${u.name} (${u.type})`
  })), o = t.find((u) => u.id === e);
  return /* @__PURE__ */ S("div", { children: [
    /* @__PURE__ */ S(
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
    o && /* @__PURE__ */ S(
      z.Text,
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
    /* @__PURE__ */ f(M, { type: "link", size: "small", "data-testid": "resource-picker-create", onClick: s, children: "新建资源" })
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
        Ie,
        {
          allowClear: !0,
          options: (r.enum ?? []).map((l) => ({ label: String(l), value: l }))
        }
      );
      break;
    case "number":
      u = /* @__PURE__ */ f(st, { style: { width: "100%" } });
      break;
    case "boolean":
      u = /* @__PURE__ */ f(Gr, {}), c = "checked";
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
    su.Item,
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
    onSelectNode: g,
    onCreateResource: y,
    selectedEdgeId: v,
    sampleLines: m
  } = e, [A] = su.useForm(), [k, w] = C("{}"), [$, B] = C(null), [b, R] = C(), [N, Y] = C(), [U, F] = C(!1), [Z, te] = C(!1);
  Re(() => {
    A.setFieldsValue((r == null ? void 0 : r.config) ?? {}), w(JSON.stringify((r == null ? void 0 : r.config) ?? {}, null, 2)), B(null);
  }, [A, r == null ? void 0 : r.id, r == null ? void 0 : r.config]);
  const oe = new Set((t == null ? void 0 : t.configurationSchema.required) ?? []), j = Object.entries((t == null ? void 0 : t.configurationSchema.properties) ?? {}), le = () => {
    if (j.length > 0) {
      A.validateFields().then((O) => u(xv((r == null ? void 0 : r.config) ?? {}, O)));
      return;
    }
    try {
      const O = JSON.parse(k);
      if (O === null || typeof O != "object" || Array.isArray(O))
        throw new Error("配置必须是 JSON 对象");
      B(null), u(O);
    } catch (O) {
      B(O.message);
    }
  }, P = (r && !U ? a.map((O, q) => ({ edge: O, index: q })).filter(({ edge: O }) => O.source === r.id || O.target === r.id) : a.map((O, q) => ({ edge: O, index: q }))).map(({ edge: O, index: q }) => ({
    ...O,
    index: q,
    key: `${q}:${O.source}->${O.target}`
  })), X = [
    {
      title: "起点节点",
      key: "reconnect-source",
      width: 108,
      render: (O, q) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${q.index} 起点节点`,
          value: q.source,
          onChange: (T) => p(q.index, { ...q, source: T.target.value }),
          children: n.map((T) => /* @__PURE__ */ f("option", { value: T.id, children: T.id }, T.id))
        }
      )
    },
    {
      title: "终点节点",
      key: "reconnect-target",
      width: 108,
      render: (O, q) => /* @__PURE__ */ f(
        "select",
        {
          "aria-label": `连线 ${q.index} 终点节点`,
          value: q.target,
          onChange: (T) => p(q.index, { ...q, target: T.target.value }),
          children: n.map((T) => /* @__PURE__ */ f("option", { value: T.id, children: T.id }, T.id))
        }
      )
    },
    {
      title: "端口",
      key: "ports",
      render: (O, q) => {
        const T = s.get(q.source), H = s.get(q.target);
        return /* @__PURE__ */ S("div", { className: "industrial-edge-ports", children: [
          /* @__PURE__ */ f(
            Ie,
            {
              size: "small",
              value: q.sourcePort,
              style: { width: 110 },
              onChange: (Q) => p(q.index, { ...q, sourcePort: Q }),
              options: ((T == null ? void 0 : T.outputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              size: "small",
              value: q.targetPort,
              style: { width: 110 },
              onChange: (Q) => p(q.index, { ...q, targetPort: Q }),
              options: ((H == null ? void 0 : H.inputs) ?? []).map((Q) => ({ label: `${Q.name} (${Q.type})`, value: Q.name }))
            }
          )
        ] });
      }
    },
    {
      title: "",
      key: "actions",
      width: 44,
      render: (O, q) => /* @__PURE__ */ f(M, { danger: !0, size: "small", type: "text", onClick: () => l(q.index), children: "删" })
    }
  ];
  return /* @__PURE__ */ S("div", { className: "industrial-properties-body", children: [
    !r && /* @__PURE__ */ f(Cp, { description: "在画布中选中节点以编辑配置", style: { marginTop: 24 } }),
    r && /* @__PURE__ */ S(xr, { children: [
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: (t == null ? void 0 : t.name) ?? r.type }),
      /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 11 }, children: r.id }),
      /* @__PURE__ */ f(z.Paragraph, { type: "secondary", style: { fontSize: 12, marginTop: 6 }, children: (t == null ? void 0 : t.description) ?? "请按业务含义配置该节点。" }),
      /* @__PURE__ */ S(V, { wrap: !0, size: 4, style: { marginBottom: 8 }, children: [
        /* @__PURE__ */ f(Xe, { color: "blue", children: (t == null ? void 0 : t.category) ?? "采集节点" }),
        /* @__PURE__ */ S(Xe, { children: [
          "版本 ",
          (t == null ? void 0 : t.version) ?? "1.0.0"
        ] }),
        t == null ? void 0 : t.inputs.map((O) => /* @__PURE__ */ S(Xe, { color: O.required ? "red" : "default", children: [
          "输入 ",
          O.name,
          " · ",
          O.type
        ] }, `in-${O.name}`)),
        t == null ? void 0 : t.outputs.map((O) => /* @__PURE__ */ S(Xe, { color: "green", children: [
          "输出 ",
          O.name,
          " · ",
          O.type
        ] }, `out-${O.name}`))
      ] }),
      (r.type.includes("reader") || r.type.includes("mapping") || r.type.includes("source") || r.type.includes("filesystem")) && m && m.length > 0 && /* @__PURE__ */ S(xr, { children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, style: { fontSize: 12 }, children: "样本预览" }),
        /* @__PURE__ */ f("pre", { className: "industrial-sample-preview", children: m.join(`
`) })
      ] }),
      /* @__PURE__ */ f(su, { form: A, layout: "vertical", size: "small", style: { marginTop: 12 }, children: j.map(([O, q]) => /* @__PURE__ */ f(
        Mv,
        {
          name: O,
          schema: q,
          required: oe.has(O),
          resources: i,
          resourceType: typeof (t == null ? void 0 : t.configurationSchema.resourceType) == "string" ? t.configurationSchema.resourceType : void 0,
          properties: (t == null ? void 0 : t.configurationSchema.properties) ?? {},
          config: (r == null ? void 0 : r.config) ?? {},
          onCreateResource: y
        },
        O
      )) }),
      j.length === 0 && /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "此节点无需填写业务参数；保留默认配置即可。" }),
      /* @__PURE__ */ f(M, { type: "link", size: "small", onClick: () => te((O) => !O), children: Z ? "收起高级配置" : "高级配置" }),
      Z && /* @__PURE__ */ S(xr, { children: [
        /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "高级配置直接编辑节点 JSON，仅在需要复杂表达式时使用。" }),
        /* @__PURE__ */ f(
          G.TextArea,
          {
            rows: 8,
            value: k,
            style: { marginTop: 6 },
            onChange: (O) => w(O.target.value)
          }
        ),
        $ && /* @__PURE__ */ f(z.Text, { type: "danger", style: { fontSize: 12 }, children: $ }),
        (t == null ? void 0 : t.activityType) && /* @__PURE__ */ S(z.Text, { type: "secondary", style: { fontSize: 11, display: "block" }, children: [
          "运行时 Activity：",
          t.activityType
        ] })
      ] }),
      /* @__PURE__ */ f(M, { type: "primary", block: !0, onClick: le, children: "应用配置" }),
      /* @__PURE__ */ f(M, { danger: !0, block: !0, style: { marginTop: 8 }, onClick: c, children: "删除节点" })
    ] }),
    v && (() => {
      const O = a.findIndex((T) => `e:${T.source}:${T.sourcePort}>${T.target}:${T.targetPort}` === v);
      if (O < 0) return null;
      const q = a[O];
      return /* @__PURE__ */ f(
        Me,
        {
          type: "info",
          showIcon: !0,
          style: { marginTop: 8 },
          message: `当前连线：${q.source}.${q.sourcePort} → ${q.target}.${q.targetPort}`,
          description: /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => l(O), children: "删除此连线" })
        }
      );
    })(),
    /* @__PURE__ */ S(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
      "相关连线 (",
      P.length,
      " / ",
      a.length,
      ")"
    ] }),
    r && /* @__PURE__ */ f(M, { type: "link", size: "small", onClick: () => F((O) => !O), children: U ? "仅看当前节点" : "显示全部连线" }),
    n.length > 1 && /* @__PURE__ */ S(V, { wrap: !0, style: { marginBottom: 8 }, children: [
      /* @__PURE__ */ S(
        "select",
        {
          "aria-label": "连线起点",
          value: b ?? "",
          onChange: (O) => R(O.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "起点节点" }),
            n.map((O) => /* @__PURE__ */ f("option", { value: O.id, children: O.id }, O.id))
          ]
        }
      ),
      /* @__PURE__ */ S(
        "select",
        {
          "aria-label": "连线终点",
          value: N ?? "",
          onChange: (O) => Y(O.target.value || void 0),
          children: [
            /* @__PURE__ */ f("option", { value: "", children: "终点节点" }),
            n.map((O) => /* @__PURE__ */ f("option", { value: O.id, children: O.id }, O.id))
          ]
        }
      ),
      /* @__PURE__ */ f(
        M,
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
    a.length === 0 ? /* @__PURE__ */ f(z.Text, { type: "secondary", style: { fontSize: 12 }, children: "从节点端口拖到另一个节点即可连线；也可以在这里编辑端口。" }) : /* @__PURE__ */ f($e, { size: "small", columns: X, dataSource: P, pagination: !1 }),
    o.length > 0 && /* @__PURE__ */ S(xr, { children: [
      /* @__PURE__ */ S(il, { plain: !0, style: { margin: "16px 0 8px" }, children: [
        "校验定位 (",
        o.length,
        ")"
      ] }),
      o.map((O, q) => /* @__PURE__ */ S("div", { className: "industrial-issue", children: [
        /* @__PURE__ */ f(Xe, { color: "red", children: O.code }),
        /* @__PURE__ */ S(
          z.Text,
          {
            style: { fontSize: 12, cursor: "pointer" },
            onClick: () => {
              const T = /^nodes\.([^.]+)/.exec(O.path);
              T && g(T[1]);
            },
            children: [
              O.path,
              ": ",
              O.message
            ]
          }
        )
      ] }, `${O.path}-${q}`))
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
const ge = (e) => e !== null && typeof e == "object" && !Array.isArray(e) ? e : {}, Ae = (e) => Array.isArray(e) ? e : [], D = (e, r = "") => typeof e == "string" ? e : typeof e == "number" || typeof e == "boolean" ? String(e) : r ?? "", xe = (e, r = 0) => {
  const t = typeof e == "string" ? Number(e) : e;
  return typeof t == "number" && Number.isFinite(t) ? t : r;
}, I = (e, ...r) => {
  for (const t of r)
    if (e[t] !== void 0 && e[t] !== null) return e[t];
};
function Fe(e) {
  const r = ge(e);
  if (Object.prototype.hasOwnProperty.call(r, "data")) return r.data;
  if (typeof r.code == "string" && typeof r.message == "string")
    throw new jv(`${r.code}: ${r.message}`);
  return e;
}
function Fv(e) {
  const r = D(e).trim().toLowerCase();
  return Lv.find((n) => n.toLowerCase() === r) ?? "Unknown";
}
function zv(e) {
  if (typeof e == "string")
    return { name: e, type: "Unknown", required: !1 };
  const r = ge(e), t = D(I(r, "name", "port", "id")).trim();
  return t ? {
    name: t,
    type: Fv(I(r, "type", "portType", "dataType")),
    required: I(r, "required", "isRequired") === !0
  } : null;
}
function dl(e) {
  const r = Ae(e).map(zv).filter((n) => n !== null), t = /* @__PURE__ */ new Set();
  return r.filter((n) => t.has(n.name) ? !1 : (t.add(n.name), !0));
}
const Bv = (e) => {
  const r = ge(e);
  return Object.keys(r).length === 0 ? { type: "object", properties: {} } : r;
};
function Gv(e) {
  const r = ge(e), t = D(I(r, "nodeTypeId", "node_type_id", "type", "id")).trim();
  return t ? {
    nodeTypeId: t,
    name: D(I(r, "name", "title"), t),
    description: D(I(r, "description", "desc")),
    category: D(I(r, "category", "group"), "General"),
    icon: D(I(r, "icon"), "AppstoreOutlined"),
    version: D(I(r, "version"), "1.0.0"),
    inputs: dl(I(r, "inputs", "inputPorts", "input_ports")),
    outputs: dl(I(r, "outputs", "outputPorts", "output_ports")),
    configurationSchema: Bv(I(r, "configurationSchema", "configSchema", "schema")),
    activityType: D(I(r, "activityType", "activity_type")),
    dependencies: Ae(I(r, "dependencies")).map((n) => D(n)).filter(Boolean)
  } : null;
}
function Ap(e) {
  const r = Fe(e), t = Array.isArray(r) ? r : Ae(I(ge(r), "nodes", "items")), n = /* @__PURE__ */ new Set();
  return t.map(Gv).filter((a) => a !== null).filter((a) => n.has(a.nodeTypeId) ? !1 : (n.add(a.nodeTypeId), !0));
}
function Op(e) {
  const r = Fe(e), t = Array.isArray(r) ? r : Ae(I(ge(r), "resources", "items")), n = /* @__PURE__ */ new Set();
  return t.map((a) => {
    const s = ge(a), i = D(I(s, "id")).trim();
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
function Np(e) {
  const r = ge(e), t = D(I(r, "workflowId", "workflow_id", "id")).trim();
  return t ? {
    workflowId: t,
    name: D(I(r, "name", "title"), t),
    version: xe(I(r, "version"), 1)
  } : null;
}
function Dp(e) {
  const r = Fe(e);
  return (Array.isArray(r) ? r : Ae(I(ge(r), "workflows", "items"))).map(Np).filter((n) => n !== null);
}
function Et(e) {
  const r = ge(e), t = {};
  for (const [n, a] of Object.entries(r))
    a !== void 0 && (t[n] = a);
  return t;
}
function Uv(e) {
  const r = ge(e), t = D(I(r, "id", "nodeId", "node_id")).trim();
  if (!t) return null;
  const n = ge(I(r, "position", "layout"));
  return {
    id: t,
    type: D(I(r, "type", "nodeType", "nodeTypeId"), "unknown"),
    config: Et(I(r, "config", "configuration")),
    x: xe(I(r, "x") ?? I(n, "x"), 0),
    y: xe(I(r, "y") ?? I(n, "y"), 0)
  };
}
function Kv(e) {
  const r = ge(e), t = D(I(r, "source", "from", "sourceId")).trim(), n = D(I(r, "target", "to", "targetId")).trim();
  return !t || !n ? null : {
    source: t,
    sourcePort: D(I(r, "sourcePort", "source_port", "fromPort"), "out"),
    target: n,
    targetPort: D(I(r, "targetPort", "target_port", "toPort"), "in")
  };
}
function fl(e) {
  const r = Fe(e), t = ge(r), n = Np(t) ?? { workflowId: "", name: "", version: 1 }, a = Ae(I(t, "nodes")).map(Uv).filter((u) => u !== null), s = Ae(I(t, "edges")).map(Kv).filter((u) => u !== null), i = ge(I(t, "trigger")), o = {
    kind: D(I(i, "kind", "type"), "manual"),
    cron: I(i, "cron") === void 0 ? null : D(i.cron),
    eventName: I(i, "eventName", "event_name") === void 0 ? null : D(I(i, "eventName", "event_name")),
    config: Et(I(i, "config"))
  };
  return {
    workflowId: n.workflowId,
    name: n.name,
    version: n.version,
    nodes: a,
    edges: s,
    trigger: o,
    resourceReferences: Ae(I(t, "resourceReferences", "resource_references")).map((u) => D(u)).filter(Boolean),
    layout: Et(I(t, "layout"))
  };
}
const Br = (e) => e === !0 || typeof e == "string" && e.toLowerCase() === "true";
function Vv(e) {
  const r = Fe(e);
  return (Array.isArray(r) ? r : Ae(I(ge(r), "resources", "items"))).map((n) => {
    const a = ge(n), s = I(a, "credentialId", "credential_id");
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      type: D(I(a, "type"), "—"),
      provider: D(I(a, "provider"), "—"),
      enabled: Br(I(a, "enabled")),
      credentialId: s == null ? null : D(s),
      credentialName: I(a, "credentialName") == null ? null : D(I(a, "credentialName")),
      config: Et(I(a, "config", "configuration"))
    };
  });
}
function Mp(e) {
  const r = Fe(e);
  return (Array.isArray(r) ? r : Ae(I(ge(r), "credentials", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: D(I(a, "id"), "—"),
      name: D(I(a, "name"), "—"),
      kind: D(I(a, "kind"), "—"),
      version: xe(I(a, "version"))
    };
  });
}
function Hv(e) {
  const r = Fe(e);
  return (Array.isArray(r) ? r : Ae(I(ge(r), "tests", "items"))).map((n) => {
    const a = ge(n);
    return {
      resourceId: D(I(a, "resourceId", "resource_id"), "—"),
      ok: Br(I(a, "ok")),
      detail: D(I(a, "detail"), "")
    };
  });
}
const $p = (e) => {
  if (e == null) return null;
  const r = ge(e);
  return Object.keys(r).length === 0 ? null : {
    code: D(I(r, "code"), "OTHER"),
    message: D(I(r, "message"), ""),
    action: D(I(r, "action"), "")
  };
};
function Wv(e) {
  const r = Fe(e);
  return Ae(I(ge(r), "triggers", "items")).map((n) => {
    const a = ge(n), s = (i) => I(a, i) == null ? null : D(I(a, i));
    return {
      workflowId: D(I(a, "workflowId", "workflow_id"), "—"),
      version: xe(I(a, "version")),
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
      lastFireAttempts: I(a, "lastFireAttempts") == null ? null : xe(I(a, "lastFireAttempts")),
      skippedFires: I(a, "skippedFires") == null ? null : xe(I(a, "skippedFires")),
      backlogTruncated: I(a, "backlogTruncated") == null ? null : I(a, "backlogTruncated") === !0,
      lastError: s("lastError")
    };
  });
}
function Qv(e) {
  if (e == null) return null;
  const r = Fe(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(I(t, "files")).map((s) => {
    const i = ge(s);
    return {
      path: D(I(i, "path"), "—"),
      sourceDate: D(I(i, "sourceDate"), ""),
      inLedger: Br(I(i, "inLedger")),
      expectedTargets: xe(I(i, "expectedTargets")),
      succeededTargets: xe(I(i, "succeededTargets")),
      incompleteTargets: xe(I(i, "incompleteTargets")),
      missingTargets: D(I(i, "missingTargets"), ""),
      wouldSkip: Br(I(i, "wouldSkip")),
      wouldCollect: Br(I(i, "wouldCollect")),
      duplicateRisk: Br(I(i, "duplicateRisk"))
    };
  }), a = ge(I(t, "summary"));
  return {
    resourceId: D(I(t, "resourceId"), "—"),
    from: D(I(t, "from"), ""),
    to: D(I(t, "to"), ""),
    files: n,
    summary: {
      discovered: xe(I(a, "discovered")),
      alreadyComplete: xe(I(a, "alreadyComplete")),
      needsCollection: xe(I(a, "needsCollection")),
      duplicateRisk: xe(I(a, "duplicateRisk"))
    }
  };
}
function Yv(e) {
  const r = Fe(e);
  return (Array.isArray(r) ? r : Ae(I(ge(r), "files", "items"))).map((n) => {
    const a = ge(n);
    return {
      id: D(I(a, "id"), "—"),
      collectionId: D(I(a, "collectionId", "runId"), ""),
      runId: D(I(a, "runId", "collectionId"), ""),
      path: D(I(a, "path"), "—"),
      identityKey: D(I(a, "identityKey"), ""),
      sourceResourceId: D(I(a, "sourceResourceId"), ""),
      length: xe(I(a, "length")),
      sourceDate: D(I(a, "sourceDate"), ""),
      collectedAt: D(I(a, "collectedAt"), ""),
      status: D(I(a, "status"), "—"),
      deliveries: Ae(I(a, "deliveries")).map((s) => {
        const i = ge(s);
        return {
          id: D(I(i, "id"), "—"),
          collectionFileId: D(I(i, "collectionFileId"), ""),
          runId: D(I(i, "runId"), ""),
          collectionId: D(I(i, "collectionId", "runId"), ""),
          targetId: D(I(i, "targetId"), "—"),
          targetKind: D(I(i, "targetKind"), "record"),
          status: D(I(i, "status"), "—"),
          attempts: xe(I(i, "attempts")),
          records: xe(I(i, "records")),
          error: I(i, "error") == null ? null : D(I(i, "error")),
          accepted: xe(I(i, "accepted")),
          rejected: xe(I(i, "rejected")),
          warnings: xe(I(i, "warnings")),
          diagnosis: $p(I(i, "diagnosis"))
        };
      })
    };
  });
}
function Jv(e) {
  const r = Fe(e), t = ge(r), n = Ae(I(t, "runs")).map((s) => {
    const i = ge(s);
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
  }), a = Ae(I(t, "deliveries")).map((s) => {
    const i = ge(s);
    return {
      id: D(I(i, "id"), "—"),
      collectionFileId: D(I(i, "collectionFileId", "collection_file_id"), ""),
      runId: D(I(i, "runId"), ""),
      collectionId: D(I(i, "collectionId", "runId"), ""),
      targetId: D(I(i, "targetId", "target_id"), "—"),
      targetKind: D(I(i, "targetKind", "target_kind"), "record"),
      status: D(I(i, "status"), "—"),
      attempts: xe(I(i, "attempts")),
      records: xe(I(i, "records")),
      error: I(i, "error") == null ? null : D(I(i, "error")),
      diagnosis: $p(I(i, "diagnosis"))
    };
  });
  return { runs: n, deliveries: a };
}
function Xv(e) {
  if (e == null) return null;
  const r = Fe(e), t = ge(r);
  if (Object.keys(t).length === 0) return null;
  const n = Ae(I(t, "nodes")).slice(0, 64).map((a) => {
    const s = ge(a);
    return {
      nodeId: D(I(s, "nodeId", "node_id"), "—"),
      status: D(I(s, "status"), "—"),
      records: xe(I(s, "records")),
      files: xe(I(s, "files")),
      error: I(s, "error") == null ? null : D(I(s, "error"), void 0),
      samples: Ae(I(s, "samples")).slice(0, 3).map((i) => D(i))
    };
  });
  return {
    status: D(I(t, "status"), "—"),
    error: I(t, "error") == null ? null : D(I(t, "error"), void 0),
    executed: Ae(I(t, "executed")).map((a) => D(a)),
    instanceId: I(t, "instanceId") == null ? null : D(I(t, "instanceId"), void 0),
    definitionId: I(t, "definitionId") == null ? null : D(I(t, "definitionId"), void 0),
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
  const [o, u] = C(t), [c, l] = C([]), [d, p] = C(null);
  Re(() => {
    u(t);
  }, [t]), Re(() => {
    e && s.hubQuery("industrial/trigger-status").then((v) => l(Wv(v))).catch((v) => p(v instanceof Error ? v.message : String(v)));
  }, [s, e]);
  const g = c.find((v) => v.workflowId === i);
  return /* @__PURE__ */ f(
    yr,
    {
      open: e,
      title: "触发器配置",
      okText: "保存触发器",
      cancelText: "取消",
      onCancel: r,
      onOk: () => {
        var v, m;
        if (o.kind === "schedule" && !((v = o.cron) != null && v.trim())) {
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
      children: /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "触发方式" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: Zv.map((v) => /* @__PURE__ */ f(
            M,
            {
              type: o.kind === v.value ? "primary" : "default",
              onClick: () => u({ ...o, kind: v.value }),
              children: v.label
            },
            v.value
          )) })
        ] }),
        /* @__PURE__ */ f(V, { wrap: !0, children: /* @__PURE__ */ f(
          Ie,
          {
            "aria-label": "运行资源",
            allowClear: !0,
            placeholder: "运行资源",
            value: hl(o),
            options: n.map((v) => ({ value: v, label: v })),
            onChange: (v) => u({
              ...o,
              config: { ...o.config, resourceId: v ?? "" }
            })
          }
        ) }),
        /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "Cron 与事件名称始终可编辑；只有所选触发方式会生效。" }),
          /* @__PURE__ */ S(V, { wrap: !0, children: [
            /* @__PURE__ */ f(z.Text, { children: "常用" }),
            ey.map((v) => /* @__PURE__ */ f(
              M,
              {
                size: "small",
                onClick: () => u({ ...o, cron: v.cron }),
                children: v.label
              },
              v.cron
            ))
          ] }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "Cron 表达式",
              placeholder: "分 时 日 月 周，例如 0 2 * * *",
              value: o.cron ?? "",
              onChange: (v) => u({ ...o, cron: v.target.value })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "调度时区",
              placeholder: "时区（默认 UTC，例如 Asia/Shanghai）",
              value: ty(o),
              onChange: (v) => u({
                ...o,
                config: { ...o.config, timezone: v.target.value }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "事件名称",
              placeholder: "事件名称",
              value: o.eventName ?? "",
              onChange: (v) => u({ ...o, eventName: v.target.value })
            }
          ),
          /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
            "下次运行：",
            (g == null ? void 0 : g.nextRun) ?? "尚未发布定时触发器"
          ] })
        ] }),
        g && /* @__PURE__ */ f(
          $e,
          {
            rowKey: "workflowId",
            dataSource: [g],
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
        d && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: d })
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
  const [i, o] = C(null), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    d(!0), c(null);
    try {
      await t.hubCommand("industrial/preview-backfill", {
        workflowId: n,
        resourceId: a,
        lookbackDays: s
      }), o(Qv(await t.hubQuery("industrial/backfill-preview")));
    } catch (g) {
      c(g instanceof Error ? g.message : String(g));
    } finally {
      d(!1);
    }
  }, [t, s, a, n]);
  return /* @__PURE__ */ f(
    yr,
    {
      open: e,
      title: "补采预览",
      onCancel: r,
      width: 820,
      footer: [
        /* @__PURE__ */ f(M, { loading: l, onClick: () => void p(), children: "重新扫描" }, "refresh"),
        /* @__PURE__ */ f(M, { type: "primary", onClick: r, children: "关闭" }, "close")
      ],
      children: /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
        /* @__PURE__ */ S(V, { children: [
          /* @__PURE__ */ S(M, { type: "primary", loading: l, onClick: () => void p(), children: [
            "扫描最近 ",
            s,
            " 天"
          ] }),
          /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
            "资源：",
            a || "未选择"
          ] })
        ] }),
        u && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: u }),
        i && /* @__PURE__ */ S(xr, { children: [
          /* @__PURE__ */ S(z.Text, { children: [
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
            $e,
            {
              rowKey: "path",
              dataSource: i.files,
              pagination: !1,
              size: "small",
              columns: [
                { title: "文件", dataIndex: "path" },
                { title: "源日期", dataIndex: "sourceDate" },
                { title: "账本", dataIndex: "inLedger", render: (g) => g ? "已登记" : "新文件" },
                { title: "当前目标", dataIndex: "expectedTargets" },
                { title: "成功目标", dataIndex: "succeededTargets" },
                { title: "待补目标", dataIndex: "missingTargets", render: (g) => g || "—" },
                { title: "未完成目标", dataIndex: "incompleteTargets" },
                {
                  title: "预计动作",
                  render: (g, y) => y.wouldSkip ? "跳过" : y.duplicateRisk ? "仅补缺失目标" : "采集"
                }
              ]
            }
          )
        ] })
      ] })
    }
  );
}
var bt = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ay(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function pu(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var un, pl;
function iy() {
  if (pl) return un;
  pl = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return un = e, un;
}
var ln, gl;
function Ur() {
  if (gl) return ln;
  gl = 1;
  function e(r, t) {
    return r === t || r !== r && t !== t;
  }
  return ln = e, ln;
}
var cn, vl;
function kt() {
  if (vl) return cn;
  vl = 1;
  var e = Ur();
  function r(t, n) {
    for (var a = t.length; a--; )
      if (e(t[a][0], n))
        return a;
    return -1;
  }
  return cn = r, cn;
}
var dn, yl;
function sy() {
  if (yl) return dn;
  yl = 1;
  var e = kt(), r = Array.prototype, t = r.splice;
  function n(a) {
    var s = this.__data__, i = e(s, a);
    if (i < 0)
      return !1;
    var o = s.length - 1;
    return i == o ? s.pop() : t.call(s, i, 1), --this.size, !0;
  }
  return dn = n, dn;
}
var fn, ml;
function oy() {
  if (ml) return fn;
  ml = 1;
  var e = kt();
  function r(t) {
    var n = this.__data__, a = e(n, t);
    return a < 0 ? void 0 : n[a][1];
  }
  return fn = r, fn;
}
var hn, bl;
function uy() {
  if (bl) return hn;
  bl = 1;
  var e = kt();
  function r(t) {
    return e(this.__data__, t) > -1;
  }
  return hn = r, hn;
}
var pn, _l;
function ly() {
  if (_l) return pn;
  _l = 1;
  var e = kt();
  function r(t, n) {
    var a = this.__data__, s = e(a, t);
    return s < 0 ? (++this.size, a.push([t, n])) : a[s][1] = n, this;
  }
  return pn = r, pn;
}
var gn, wl;
function Pt() {
  if (wl) return gn;
  wl = 1;
  var e = iy(), r = sy(), t = oy(), n = uy(), a = ly();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, gn = s, gn;
}
var vn, Il;
function cy() {
  if (Il) return vn;
  Il = 1;
  var e = Pt();
  function r() {
    this.__data__ = new e(), this.size = 0;
  }
  return vn = r, vn;
}
var yn, Cl;
function dy() {
  if (Cl) return yn;
  Cl = 1;
  function e(r) {
    var t = this.__data__, n = t.delete(r);
    return this.size = t.size, n;
  }
  return yn = e, yn;
}
var mn, ql;
function fy() {
  if (ql) return mn;
  ql = 1;
  function e(r) {
    return this.__data__.get(r);
  }
  return mn = e, mn;
}
var bn, El;
function hy() {
  if (El) return bn;
  El = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return bn = e, bn;
}
var _n, Sl;
function Lp() {
  if (Sl) return _n;
  Sl = 1;
  var e = typeof bt == "object" && bt && bt.Object === Object && bt;
  return _n = e, _n;
}
var wn, xl;
function ir() {
  if (xl) return wn;
  xl = 1;
  var e = Lp(), r = typeof self == "object" && self && self.Object === Object && self, t = e || r || Function("return this")();
  return wn = t, wn;
}
var In, Rl;
function Kr() {
  if (Rl) return In;
  Rl = 1;
  var e = ir(), r = e.Symbol;
  return In = r, In;
}
var Cn, Tl;
function py() {
  if (Tl) return Cn;
  Tl = 1;
  var e = Kr(), r = Object.prototype, t = r.hasOwnProperty, n = r.toString, a = e ? e.toStringTag : void 0;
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
  return Cn = s, Cn;
}
var qn, kl;
function gy() {
  if (kl) return qn;
  kl = 1;
  var e = Object.prototype, r = e.toString;
  function t(n) {
    return r.call(n);
  }
  return qn = t, qn;
}
var En, Pl;
function Or() {
  if (Pl) return En;
  Pl = 1;
  var e = Kr(), r = py(), t = gy(), n = "[object Null]", a = "[object Undefined]", s = e ? e.toStringTag : void 0;
  function i(o) {
    return o == null ? o === void 0 ? a : n : s && s in Object(o) ? r(o) : t(o);
  }
  return En = i, En;
}
var Sn, Al;
function er() {
  if (Al) return Sn;
  Al = 1;
  function e(r) {
    var t = typeof r;
    return r != null && (t == "object" || t == "function");
  }
  return Sn = e, Sn;
}
var xn, Ol;
function lt() {
  if (Ol) return xn;
  Ol = 1;
  var e = Or(), r = er(), t = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", s = "[object Proxy]";
  function i(o) {
    if (!r(o))
      return !1;
    var u = e(o);
    return u == n || u == a || u == t || u == s;
  }
  return xn = i, xn;
}
var Rn, Nl;
function vy() {
  if (Nl) return Rn;
  Nl = 1;
  var e = ir(), r = e["__core-js_shared__"];
  return Rn = r, Rn;
}
var Tn, Dl;
function yy() {
  if (Dl) return Tn;
  Dl = 1;
  var e = vy(), r = function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  }();
  function t(n) {
    return !!r && r in n;
  }
  return Tn = t, Tn;
}
var kn, Ml;
function jp() {
  if (Ml) return kn;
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
  return kn = t, kn;
}
var Pn, $l;
function my() {
  if ($l) return Pn;
  $l = 1;
  var e = lt(), r = yy(), t = er(), n = jp(), a = /[\\^$.*+?()[\]{}|]/g, s = /^\[object .+?Constructor\]$/, i = Function.prototype, o = Object.prototype, u = i.toString, c = o.hasOwnProperty, l = RegExp(
    "^" + u.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function d(p) {
    if (!t(p) || r(p))
      return !1;
    var g = e(p) ? l : s;
    return g.test(n(p));
  }
  return Pn = d, Pn;
}
var An, Ll;
function by() {
  if (Ll) return An;
  Ll = 1;
  function e(r, t) {
    return r == null ? void 0 : r[t];
  }
  return An = e, An;
}
var On, jl;
function Nr() {
  if (jl) return On;
  jl = 1;
  var e = my(), r = by();
  function t(n, a) {
    var s = r(n, a);
    return e(s) ? s : void 0;
  }
  return On = t, On;
}
var Nn, Fl;
function gu() {
  if (Fl) return Nn;
  Fl = 1;
  var e = Nr(), r = ir(), t = e(r, "Map");
  return Nn = t, Nn;
}
var Dn, zl;
function At() {
  if (zl) return Dn;
  zl = 1;
  var e = Nr(), r = e(Object, "create");
  return Dn = r, Dn;
}
var Mn, Bl;
function _y() {
  if (Bl) return Mn;
  Bl = 1;
  var e = At();
  function r() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return Mn = r, Mn;
}
var $n, Gl;
function wy() {
  if (Gl) return $n;
  Gl = 1;
  function e(r) {
    var t = this.has(r) && delete this.__data__[r];
    return this.size -= t ? 1 : 0, t;
  }
  return $n = e, $n;
}
var Ln, Ul;
function Iy() {
  if (Ul) return Ln;
  Ul = 1;
  var e = At(), r = "__lodash_hash_undefined__", t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    var i = this.__data__;
    if (e) {
      var o = i[s];
      return o === r ? void 0 : o;
    }
    return n.call(i, s) ? i[s] : void 0;
  }
  return Ln = a, Ln;
}
var jn, Kl;
function Cy() {
  if (Kl) return jn;
  Kl = 1;
  var e = At(), r = Object.prototype, t = r.hasOwnProperty;
  function n(a) {
    var s = this.__data__;
    return e ? s[a] !== void 0 : t.call(s, a);
  }
  return jn = n, jn;
}
var Fn, Vl;
function qy() {
  if (Vl) return Fn;
  Vl = 1;
  var e = At(), r = "__lodash_hash_undefined__";
  function t(n, a) {
    var s = this.__data__;
    return this.size += this.has(n) ? 0 : 1, s[n] = e && a === void 0 ? r : a, this;
  }
  return Fn = t, Fn;
}
var zn, Hl;
function Ey() {
  if (Hl) return zn;
  Hl = 1;
  var e = _y(), r = wy(), t = Iy(), n = Cy(), a = qy();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, zn = s, zn;
}
var Bn, Wl;
function Sy() {
  if (Wl) return Bn;
  Wl = 1;
  var e = Ey(), r = Pt(), t = gu();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (t || r)(),
      string: new e()
    };
  }
  return Bn = n, Bn;
}
var Gn, Ql;
function xy() {
  if (Ql) return Gn;
  Ql = 1;
  function e(r) {
    var t = typeof r;
    return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? r !== "__proto__" : r === null;
  }
  return Gn = e, Gn;
}
var Un, Yl;
function Ot() {
  if (Yl) return Un;
  Yl = 1;
  var e = xy();
  function r(t, n) {
    var a = t.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Un = r, Un;
}
var Kn, Jl;
function Ry() {
  if (Jl) return Kn;
  Jl = 1;
  var e = Ot();
  function r(t) {
    var n = e(this, t).delete(t);
    return this.size -= n ? 1 : 0, n;
  }
  return Kn = r, Kn;
}
var Vn, Xl;
function Ty() {
  if (Xl) return Vn;
  Xl = 1;
  var e = Ot();
  function r(t) {
    return e(this, t).get(t);
  }
  return Vn = r, Vn;
}
var Hn, Zl;
function ky() {
  if (Zl) return Hn;
  Zl = 1;
  var e = Ot();
  function r(t) {
    return e(this, t).has(t);
  }
  return Hn = r, Hn;
}
var Wn, ec;
function Py() {
  if (ec) return Wn;
  ec = 1;
  var e = Ot();
  function r(t, n) {
    var a = e(this, t), s = a.size;
    return a.set(t, n), this.size += a.size == s ? 0 : 1, this;
  }
  return Wn = r, Wn;
}
var Qn, rc;
function vu() {
  if (rc) return Qn;
  rc = 1;
  var e = Sy(), r = Ry(), t = Ty(), n = ky(), a = Py();
  function s(i) {
    var o = -1, u = i == null ? 0 : i.length;
    for (this.clear(); ++o < u; ) {
      var c = i[o];
      this.set(c[0], c[1]);
    }
  }
  return s.prototype.clear = e, s.prototype.delete = r, s.prototype.get = t, s.prototype.has = n, s.prototype.set = a, Qn = s, Qn;
}
var Yn, tc;
function Ay() {
  if (tc) return Yn;
  tc = 1;
  var e = Pt(), r = gu(), t = vu(), n = 200;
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
  return Yn = a, Yn;
}
var Jn, nc;
function Nt() {
  if (nc) return Jn;
  nc = 1;
  var e = Pt(), r = cy(), t = dy(), n = fy(), a = hy(), s = Ay();
  function i(o) {
    var u = this.__data__ = new e(o);
    this.size = u.size;
  }
  return i.prototype.clear = r, i.prototype.delete = t, i.prototype.get = n, i.prototype.has = a, i.prototype.set = s, Jn = i, Jn;
}
var Xn, ac;
function yu() {
  if (ac) return Xn;
  ac = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a && t(r[n], n, r) !== !1; )
      ;
    return r;
  }
  return Xn = e, Xn;
}
var Zn, ic;
function Fp() {
  if (ic) return Zn;
  ic = 1;
  var e = Nr(), r = function() {
    try {
      var t = e(Object, "defineProperty");
      return t({}, "", {}), t;
    } catch {
    }
  }();
  return Zn = r, Zn;
}
var ea, sc;
function Dt() {
  if (sc) return ea;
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
  return ea = r, ea;
}
var ra, oc;
function Mt() {
  if (oc) return ra;
  oc = 1;
  var e = Dt(), r = Ur(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o) {
    var u = s[i];
    (!(n.call(s, i) && r(u, o)) || o === void 0 && !(i in s)) && e(s, i, o);
  }
  return ra = a, ra;
}
var ta, uc;
function ct() {
  if (uc) return ta;
  uc = 1;
  var e = Mt(), r = Dt();
  function t(n, a, s, i) {
    var o = !s;
    s || (s = {});
    for (var u = -1, c = a.length; ++u < c; ) {
      var l = a[u], d = i ? i(s[l], n[l], l, s, n) : void 0;
      d === void 0 && (d = n[l]), o ? r(s, l, d) : e(s, l, d);
    }
    return s;
  }
  return ta = t, ta;
}
var na, lc;
function Oy() {
  if (lc) return na;
  lc = 1;
  function e(r, t) {
    for (var n = -1, a = Array(r); ++n < r; )
      a[n] = t(n);
    return a;
  }
  return na = e, na;
}
var aa, cc;
function fr() {
  if (cc) return aa;
  cc = 1;
  function e(r) {
    return r != null && typeof r == "object";
  }
  return aa = e, aa;
}
var ia, dc;
function Ny() {
  if (dc) return ia;
  dc = 1;
  var e = Or(), r = fr(), t = "[object Arguments]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ia = n, ia;
}
var sa, fc;
function dt() {
  if (fc) return sa;
  fc = 1;
  var e = Ny(), r = fr(), t = Object.prototype, n = t.hasOwnProperty, a = t.propertyIsEnumerable, s = e(/* @__PURE__ */ function() {
    return arguments;
  }()) ? e : function(i) {
    return r(i) && n.call(i, "callee") && !a.call(i, "callee");
  };
  return sa = s, sa;
}
var oa, hc;
function Oe() {
  if (hc) return oa;
  hc = 1;
  var e = Array.isArray;
  return oa = e, oa;
}
var et = { exports: {} }, ua, pc;
function Dy() {
  if (pc) return ua;
  pc = 1;
  function e() {
    return !1;
  }
  return ua = e, ua;
}
et.exports;
var gc;
function Vr() {
  return gc || (gc = 1, function(e, r) {
    var t = ir(), n = Dy(), a = r && !r.nodeType && r, s = a && !0 && e && !e.nodeType && e, i = s && s.exports === a, o = i ? t.Buffer : void 0, u = o ? o.isBuffer : void 0, c = u || n;
    e.exports = c;
  }(et, et.exports)), et.exports;
}
var la, vc;
function $t() {
  if (vc) return la;
  vc = 1;
  var e = 9007199254740991, r = /^(?:0|[1-9]\d*)$/;
  function t(n, a) {
    var s = typeof n;
    return a = a ?? e, !!a && (s == "number" || s != "symbol" && r.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return la = t, la;
}
var ca, yc;
function mu() {
  if (yc) return ca;
  yc = 1;
  var e = 9007199254740991;
  function r(t) {
    return typeof t == "number" && t > -1 && t % 1 == 0 && t <= e;
  }
  return ca = r, ca;
}
var da, mc;
function My() {
  if (mc) return da;
  mc = 1;
  var e = Or(), r = mu(), t = fr(), n = "[object Arguments]", a = "[object Array]", s = "[object Boolean]", i = "[object Date]", o = "[object Error]", u = "[object Function]", c = "[object Map]", l = "[object Number]", d = "[object Object]", p = "[object RegExp]", g = "[object Set]", y = "[object String]", v = "[object WeakMap]", m = "[object ArrayBuffer]", A = "[object DataView]", k = "[object Float32Array]", w = "[object Float64Array]", $ = "[object Int8Array]", B = "[object Int16Array]", b = "[object Int32Array]", R = "[object Uint8Array]", N = "[object Uint8ClampedArray]", Y = "[object Uint16Array]", U = "[object Uint32Array]", F = {};
  F[k] = F[w] = F[$] = F[B] = F[b] = F[R] = F[N] = F[Y] = F[U] = !0, F[n] = F[a] = F[m] = F[s] = F[A] = F[i] = F[o] = F[u] = F[c] = F[l] = F[d] = F[p] = F[g] = F[y] = F[v] = !1;
  function Z(te) {
    return t(te) && r(te.length) && !!F[e(te)];
  }
  return da = Z, da;
}
var fa, bc;
function Lt() {
  if (bc) return fa;
  bc = 1;
  function e(r) {
    return function(t) {
      return r(t);
    };
  }
  return fa = e, fa;
}
var rt = { exports: {} };
rt.exports;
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
  }(rt, rt.exports)), rt.exports;
}
var ha, wc;
function ft() {
  if (wc) return ha;
  wc = 1;
  var e = My(), r = Lt(), t = bu(), n = t && t.isTypedArray, a = n ? r(n) : e;
  return ha = a, ha;
}
var pa, Ic;
function zp() {
  if (Ic) return pa;
  Ic = 1;
  var e = Oy(), r = dt(), t = Oe(), n = Vr(), a = $t(), s = ft(), i = Object.prototype, o = i.hasOwnProperty;
  function u(c, l) {
    var d = t(c), p = !d && r(c), g = !d && !p && n(c), y = !d && !p && !g && s(c), v = d || p || g || y, m = v ? e(c.length, String) : [], A = m.length;
    for (var k in c)
      (l || o.call(c, k)) && !(v && // Safari 9 has enumerable `arguments.length` in strict mode.
      (k == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      g && (k == "offset" || k == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      y && (k == "buffer" || k == "byteLength" || k == "byteOffset") || // Skip index properties.
      a(k, A))) && m.push(k);
    return m;
  }
  return pa = u, pa;
}
var ga, Cc;
function jt() {
  if (Cc) return ga;
  Cc = 1;
  var e = Object.prototype;
  function r(t) {
    var n = t && t.constructor, a = typeof n == "function" && n.prototype || e;
    return t === a;
  }
  return ga = r, ga;
}
var va, qc;
function Bp() {
  if (qc) return va;
  qc = 1;
  function e(r, t) {
    return function(n) {
      return r(t(n));
    };
  }
  return va = e, va;
}
var ya, Ec;
function $y() {
  if (Ec) return ya;
  Ec = 1;
  var e = Bp(), r = e(Object.keys, Object);
  return ya = r, ya;
}
var ma, Sc;
function _u() {
  if (Sc) return ma;
  Sc = 1;
  var e = jt(), r = $y(), t = Object.prototype, n = t.hasOwnProperty;
  function a(s) {
    if (!e(s))
      return r(s);
    var i = [];
    for (var o in Object(s))
      n.call(s, o) && o != "constructor" && i.push(o);
    return i;
  }
  return ma = a, ma;
}
var ba, xc;
function br() {
  if (xc) return ba;
  xc = 1;
  var e = lt(), r = mu();
  function t(n) {
    return n != null && r(n.length) && !e(n);
  }
  return ba = t, ba;
}
var _a, Rc;
function kr() {
  if (Rc) return _a;
  Rc = 1;
  var e = zp(), r = _u(), t = br();
  function n(a) {
    return t(a) ? e(a) : r(a);
  }
  return _a = n, _a;
}
var wa, Tc;
function Ly() {
  if (Tc) return wa;
  Tc = 1;
  var e = ct(), r = kr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return wa = t, wa;
}
var Ia, kc;
function jy() {
  if (kc) return Ia;
  kc = 1;
  function e(r) {
    var t = [];
    if (r != null)
      for (var n in Object(r))
        t.push(n);
    return t;
  }
  return Ia = e, Ia;
}
var Ca, Pc;
function Fy() {
  if (Pc) return Ca;
  Pc = 1;
  var e = er(), r = jt(), t = jy(), n = Object.prototype, a = n.hasOwnProperty;
  function s(i) {
    if (!e(i))
      return t(i);
    var o = r(i), u = [];
    for (var c in i)
      c == "constructor" && (o || !a.call(i, c)) || u.push(c);
    return u;
  }
  return Ca = s, Ca;
}
var qa, Ac;
function Dr() {
  if (Ac) return qa;
  Ac = 1;
  var e = zp(), r = Fy(), t = br();
  function n(a) {
    return t(a) ? e(a, !0) : r(a);
  }
  return qa = n, qa;
}
var Ea, Oc;
function zy() {
  if (Oc) return Ea;
  Oc = 1;
  var e = ct(), r = Dr();
  function t(n, a) {
    return n && e(a, r(a), n);
  }
  return Ea = t, Ea;
}
var tt = { exports: {} };
tt.exports;
var Nc;
function Gp() {
  return Nc || (Nc = 1, function(e, r) {
    var t = ir(), n = r && !r.nodeType && r, a = n && !0 && e && !e.nodeType && e, s = a && a.exports === n, i = s ? t.Buffer : void 0, o = i ? i.allocUnsafe : void 0;
    function u(c, l) {
      if (l)
        return c.slice();
      var d = c.length, p = o ? o(d) : new c.constructor(d);
      return c.copy(p), p;
    }
    e.exports = u;
  }(tt, tt.exports)), tt.exports;
}
var Sa, Dc;
function Up() {
  if (Dc) return Sa;
  Dc = 1;
  function e(r, t) {
    var n = -1, a = r.length;
    for (t || (t = Array(a)); ++n < a; )
      t[n] = r[n];
    return t;
  }
  return Sa = e, Sa;
}
var xa, Mc;
function Kp() {
  if (Mc) return xa;
  Mc = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = 0, i = []; ++n < a; ) {
      var o = r[n];
      t(o, n, r) && (i[s++] = o);
    }
    return i;
  }
  return xa = e, xa;
}
var Ra, $c;
function Vp() {
  if ($c) return Ra;
  $c = 1;
  function e() {
    return [];
  }
  return Ra = e, Ra;
}
var Ta, Lc;
function wu() {
  if (Lc) return Ta;
  Lc = 1;
  var e = Kp(), r = Vp(), t = Object.prototype, n = t.propertyIsEnumerable, a = Object.getOwnPropertySymbols, s = a ? function(i) {
    return i == null ? [] : (i = Object(i), e(a(i), function(o) {
      return n.call(i, o);
    }));
  } : r;
  return Ta = s, Ta;
}
var ka, jc;
function By() {
  if (jc) return ka;
  jc = 1;
  var e = ct(), r = wu();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return ka = t, ka;
}
var Pa, Fc;
function Iu() {
  if (Fc) return Pa;
  Fc = 1;
  function e(r, t) {
    for (var n = -1, a = t.length, s = r.length; ++n < a; )
      r[s + n] = t[n];
    return r;
  }
  return Pa = e, Pa;
}
var Aa, zc;
function Ft() {
  if (zc) return Aa;
  zc = 1;
  var e = Bp(), r = e(Object.getPrototypeOf, Object);
  return Aa = r, Aa;
}
var Oa, Bc;
function Hp() {
  if (Bc) return Oa;
  Bc = 1;
  var e = Iu(), r = Ft(), t = wu(), n = Vp(), a = Object.getOwnPropertySymbols, s = a ? function(i) {
    for (var o = []; i; )
      e(o, t(i)), i = r(i);
    return o;
  } : n;
  return Oa = s, Oa;
}
var Na, Gc;
function Gy() {
  if (Gc) return Na;
  Gc = 1;
  var e = ct(), r = Hp();
  function t(n, a) {
    return e(n, r(n), a);
  }
  return Na = t, Na;
}
var Da, Uc;
function Wp() {
  if (Uc) return Da;
  Uc = 1;
  var e = Iu(), r = Oe();
  function t(n, a, s) {
    var i = a(n);
    return r(n) ? i : e(i, s(n));
  }
  return Da = t, Da;
}
var Ma, Kc;
function Qp() {
  if (Kc) return Ma;
  Kc = 1;
  var e = Wp(), r = wu(), t = kr();
  function n(a) {
    return e(a, t, r);
  }
  return Ma = n, Ma;
}
var $a, Vc;
function Uy() {
  if (Vc) return $a;
  Vc = 1;
  var e = Wp(), r = Hp(), t = Dr();
  function n(a) {
    return e(a, t, r);
  }
  return $a = n, $a;
}
var La, Hc;
function Ky() {
  if (Hc) return La;
  Hc = 1;
  var e = Nr(), r = ir(), t = e(r, "DataView");
  return La = t, La;
}
var ja, Wc;
function Vy() {
  if (Wc) return ja;
  Wc = 1;
  var e = Nr(), r = ir(), t = e(r, "Promise");
  return ja = t, ja;
}
var Fa, Qc;
function Yp() {
  if (Qc) return Fa;
  Qc = 1;
  var e = Nr(), r = ir(), t = e(r, "Set");
  return Fa = t, Fa;
}
var za, Yc;
function Hy() {
  if (Yc) return za;
  Yc = 1;
  var e = Nr(), r = ir(), t = e(r, "WeakMap");
  return za = t, za;
}
var Ba, Jc;
function Hr() {
  if (Jc) return Ba;
  Jc = 1;
  var e = Ky(), r = gu(), t = Vy(), n = Yp(), a = Hy(), s = Or(), i = jp(), o = "[object Map]", u = "[object Object]", c = "[object Promise]", l = "[object Set]", d = "[object WeakMap]", p = "[object DataView]", g = i(e), y = i(r), v = i(t), m = i(n), A = i(a), k = s;
  return (e && k(new e(new ArrayBuffer(1))) != p || r && k(new r()) != o || t && k(t.resolve()) != c || n && k(new n()) != l || a && k(new a()) != d) && (k = function(w) {
    var $ = s(w), B = $ == u ? w.constructor : void 0, b = B ? i(B) : "";
    if (b)
      switch (b) {
        case g:
          return p;
        case y:
          return o;
        case v:
          return c;
        case m:
          return l;
        case A:
          return d;
      }
    return $;
  }), Ba = k, Ba;
}
var Ga, Xc;
function Wy() {
  if (Xc) return Ga;
  Xc = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n) {
    var a = n.length, s = new n.constructor(a);
    return a && typeof n[0] == "string" && r.call(n, "index") && (s.index = n.index, s.input = n.input), s;
  }
  return Ga = t, Ga;
}
var Ua, Zc;
function Jp() {
  if (Zc) return Ua;
  Zc = 1;
  var e = ir(), r = e.Uint8Array;
  return Ua = r, Ua;
}
var Ka, ed;
function Cu() {
  if (ed) return Ka;
  ed = 1;
  var e = Jp();
  function r(t) {
    var n = new t.constructor(t.byteLength);
    return new e(n).set(new e(t)), n;
  }
  return Ka = r, Ka;
}
var Va, rd;
function Qy() {
  if (rd) return Va;
  rd = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.byteLength);
  }
  return Va = r, Va;
}
var Ha, td;
function Yy() {
  if (td) return Ha;
  td = 1;
  var e = /\w*$/;
  function r(t) {
    var n = new t.constructor(t.source, e.exec(t));
    return n.lastIndex = t.lastIndex, n;
  }
  return Ha = r, Ha;
}
var Wa, nd;
function Jy() {
  if (nd) return Wa;
  nd = 1;
  var e = Kr(), r = e ? e.prototype : void 0, t = r ? r.valueOf : void 0;
  function n(a) {
    return t ? Object(t.call(a)) : {};
  }
  return Wa = n, Wa;
}
var Qa, ad;
function Xp() {
  if (ad) return Qa;
  ad = 1;
  var e = Cu();
  function r(t, n) {
    var a = n ? e(t.buffer) : t.buffer;
    return new t.constructor(a, t.byteOffset, t.length);
  }
  return Qa = r, Qa;
}
var Ya, id;
function Xy() {
  if (id) return Ya;
  id = 1;
  var e = Cu(), r = Qy(), t = Yy(), n = Jy(), a = Xp(), s = "[object Boolean]", i = "[object Date]", o = "[object Map]", u = "[object Number]", c = "[object RegExp]", l = "[object Set]", d = "[object String]", p = "[object Symbol]", g = "[object ArrayBuffer]", y = "[object DataView]", v = "[object Float32Array]", m = "[object Float64Array]", A = "[object Int8Array]", k = "[object Int16Array]", w = "[object Int32Array]", $ = "[object Uint8Array]", B = "[object Uint8ClampedArray]", b = "[object Uint16Array]", R = "[object Uint32Array]";
  function N(Y, U, F) {
    var Z = Y.constructor;
    switch (U) {
      case g:
        return e(Y);
      case s:
      case i:
        return new Z(+Y);
      case y:
        return r(Y, F);
      case v:
      case m:
      case A:
      case k:
      case w:
      case $:
      case B:
      case b:
      case R:
        return a(Y, F);
      case o:
        return new Z();
      case u:
      case d:
        return new Z(Y);
      case c:
        return t(Y);
      case l:
        return new Z();
      case p:
        return n(Y);
    }
  }
  return Ya = N, Ya;
}
var Ja, sd;
function Zp() {
  if (sd) return Ja;
  sd = 1;
  var e = er(), r = Object.create, t = /* @__PURE__ */ function() {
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
  return Ja = t, Ja;
}
var Xa, od;
function eg() {
  if (od) return Xa;
  od = 1;
  var e = Zp(), r = Ft(), t = jt();
  function n(a) {
    return typeof a.constructor == "function" && !t(a) ? e(r(a)) : {};
  }
  return Xa = n, Xa;
}
var Za, ud;
function Zy() {
  if (ud) return Za;
  ud = 1;
  var e = Hr(), r = fr(), t = "[object Map]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return Za = n, Za;
}
var ei, ld;
function em() {
  if (ld) return ei;
  ld = 1;
  var e = Zy(), r = Lt(), t = bu(), n = t && t.isMap, a = n ? r(n) : e;
  return ei = a, ei;
}
var ri, cd;
function rm() {
  if (cd) return ri;
  cd = 1;
  var e = Hr(), r = fr(), t = "[object Set]";
  function n(a) {
    return r(a) && e(a) == t;
  }
  return ri = n, ri;
}
var ti, dd;
function tm() {
  if (dd) return ti;
  dd = 1;
  var e = rm(), r = Lt(), t = bu(), n = t && t.isSet, a = n ? r(n) : e;
  return ti = a, ti;
}
var ni, fd;
function rg() {
  if (fd) return ni;
  fd = 1;
  var e = Nt(), r = yu(), t = Mt(), n = Ly(), a = zy(), s = Gp(), i = Up(), o = By(), u = Gy(), c = Qp(), l = Uy(), d = Hr(), p = Wy(), g = Xy(), y = eg(), v = Oe(), m = Vr(), A = em(), k = er(), w = tm(), $ = kr(), B = Dr(), b = 1, R = 2, N = 4, Y = "[object Arguments]", U = "[object Array]", F = "[object Boolean]", Z = "[object Date]", te = "[object Error]", oe = "[object Function]", j = "[object GeneratorFunction]", le = "[object Map]", W = "[object Number]", P = "[object Object]", X = "[object RegExp]", O = "[object Set]", q = "[object String]", T = "[object Symbol]", H = "[object WeakMap]", Q = "[object ArrayBuffer]", _e = "[object DataView]", qe = "[object Float32Array]", Ee = "[object Float64Array]", or = "[object Int8Array]", Lr = "[object Int16Array]", Pr = "[object Int32Array]", jr = "[object Uint8Array]", ur = "[object Uint8ClampedArray]", wr = "[object Uint16Array]", ze = "[object Uint32Array]", ve = {};
  ve[Y] = ve[U] = ve[Q] = ve[_e] = ve[F] = ve[Z] = ve[qe] = ve[Ee] = ve[or] = ve[Lr] = ve[Pr] = ve[le] = ve[W] = ve[P] = ve[X] = ve[O] = ve[q] = ve[T] = ve[jr] = ve[ur] = ve[wr] = ve[ze] = !0, ve[te] = ve[oe] = ve[H] = !1;
  function Ue(he, pe, je, we, Qe, Ke) {
    var Pe, lr = pe & b, Ir = pe & R, ue = pe & N;
    if (je && (Pe = Qe ? je(he, we, Qe, Ke) : je(he)), Pe !== void 0)
      return Pe;
    if (!k(he))
      return he;
    var ne = v(he);
    if (ne) {
      if (Pe = p(he), !lr)
        return i(he, Pe);
    } else {
      var ke = d(he), tr = ke == oe || ke == j;
      if (m(he))
        return s(he, lr);
      if (ke == P || ke == Y || tr && !Qe) {
        if (Pe = Ir || tr ? {} : y(he), !lr)
          return Ir ? u(he, a(Pe, he)) : o(he, n(Pe, he));
      } else {
        if (!ve[ke])
          return Qe ? he : {};
        Pe = g(he, ke, lr);
      }
    }
    Ke || (Ke = new e());
    var hr = Ke.get(he);
    if (hr)
      return hr;
    Ke.set(he, Pe), w(he) ? he.forEach(function(Ye) {
      Pe.add(Ue(Ye, pe, je, Ye, he, Ke));
    }) : A(he) && he.forEach(function(Ye, Ne) {
      Pe.set(Ne, Ue(Ye, pe, je, Ne, he, Ke));
    });
    var Cr = ue ? Ir ? l : c : Ir ? B : $, cr = ne ? void 0 : Cr(he);
    return r(cr || he, function(Ye, Ne) {
      cr && (Ne = Ye, Ye = he[Ne]), t(Pe, Ne, Ue(Ye, pe, je, Ne, he, Ke));
    }), Pe;
  }
  return ni = Ue, ni;
}
var ai, hd;
function nm() {
  if (hd) return ai;
  hd = 1;
  var e = rg(), r = 4;
  function t(n) {
    return e(n, r);
  }
  return ai = t, ai;
}
var ii, pd;
function qu() {
  if (pd) return ii;
  pd = 1;
  function e(r) {
    return function() {
      return r;
    };
  }
  return ii = e, ii;
}
var si, gd;
function am() {
  if (gd) return si;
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
  return si = e, si;
}
var oi, vd;
function Eu() {
  if (vd) return oi;
  vd = 1;
  var e = am(), r = e();
  return oi = r, oi;
}
var ui, yd;
function Su() {
  if (yd) return ui;
  yd = 1;
  var e = Eu(), r = kr();
  function t(n, a) {
    return n && e(n, a, r);
  }
  return ui = t, ui;
}
var li, md;
function im() {
  if (md) return li;
  md = 1;
  var e = br();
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
  return li = r, li;
}
var ci, bd;
function zt() {
  if (bd) return ci;
  bd = 1;
  var e = Su(), r = im(), t = r(e);
  return ci = t, ci;
}
var di, _d;
function Mr() {
  if (_d) return di;
  _d = 1;
  function e(r) {
    return r;
  }
  return di = e, di;
}
var fi, wd;
function tg() {
  if (wd) return fi;
  wd = 1;
  var e = Mr();
  function r(t) {
    return typeof t == "function" ? t : e;
  }
  return fi = r, fi;
}
var hi, Id;
function ng() {
  if (Id) return hi;
  Id = 1;
  var e = yu(), r = zt(), t = tg(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i));
  }
  return hi = a, hi;
}
var pi, Cd;
function ag() {
  return Cd || (Cd = 1, pi = ng()), pi;
}
var gi, qd;
function sm() {
  if (qd) return gi;
  qd = 1;
  var e = zt();
  function r(t, n) {
    var a = [];
    return e(t, function(s, i, o) {
      n(s, i, o) && a.push(s);
    }), a;
  }
  return gi = r, gi;
}
var vi, Ed;
function om() {
  if (Ed) return vi;
  Ed = 1;
  var e = "__lodash_hash_undefined__";
  function r(t) {
    return this.__data__.set(t, e), this;
  }
  return vi = r, vi;
}
var yi, Sd;
function um() {
  if (Sd) return yi;
  Sd = 1;
  function e(r) {
    return this.__data__.has(r);
  }
  return yi = e, yi;
}
var mi, xd;
function ig() {
  if (xd) return mi;
  xd = 1;
  var e = vu(), r = om(), t = um();
  function n(a) {
    var s = -1, i = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++s < i; )
      this.add(a[s]);
  }
  return n.prototype.add = n.prototype.push = r, n.prototype.has = t, mi = n, mi;
}
var bi, Rd;
function lm() {
  if (Rd) return bi;
  Rd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length; ++n < a; )
      if (t(r[n], n, r))
        return !0;
    return !1;
  }
  return bi = e, bi;
}
var _i, Td;
function sg() {
  if (Td) return _i;
  Td = 1;
  function e(r, t) {
    return r.has(t);
  }
  return _i = e, _i;
}
var wi, kd;
function og() {
  if (kd) return wi;
  kd = 1;
  var e = ig(), r = lm(), t = sg(), n = 1, a = 2;
  function s(i, o, u, c, l, d) {
    var p = u & n, g = i.length, y = o.length;
    if (g != y && !(p && y > g))
      return !1;
    var v = d.get(i), m = d.get(o);
    if (v && m)
      return v == o && m == i;
    var A = -1, k = !0, w = u & a ? new e() : void 0;
    for (d.set(i, o), d.set(o, i); ++A < g; ) {
      var $ = i[A], B = o[A];
      if (c)
        var b = p ? c(B, $, A, o, i, d) : c($, B, A, i, o, d);
      if (b !== void 0) {
        if (b)
          continue;
        k = !1;
        break;
      }
      if (w) {
        if (!r(o, function(R, N) {
          if (!t(w, N) && ($ === R || l($, R, u, c, d)))
            return w.push(N);
        })) {
          k = !1;
          break;
        }
      } else if (!($ === B || l($, B, u, c, d))) {
        k = !1;
        break;
      }
    }
    return d.delete(i), d.delete(o), k;
  }
  return wi = s, wi;
}
var Ii, Pd;
function cm() {
  if (Pd) return Ii;
  Pd = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a, s) {
      n[++t] = [s, a];
    }), n;
  }
  return Ii = e, Ii;
}
var Ci, Ad;
function xu() {
  if (Ad) return Ci;
  Ad = 1;
  function e(r) {
    var t = -1, n = Array(r.size);
    return r.forEach(function(a) {
      n[++t] = a;
    }), n;
  }
  return Ci = e, Ci;
}
var qi, Od;
function dm() {
  if (Od) return qi;
  Od = 1;
  var e = Kr(), r = Jp(), t = Ur(), n = og(), a = cm(), s = xu(), i = 1, o = 2, u = "[object Boolean]", c = "[object Date]", l = "[object Error]", d = "[object Map]", p = "[object Number]", g = "[object RegExp]", y = "[object Set]", v = "[object String]", m = "[object Symbol]", A = "[object ArrayBuffer]", k = "[object DataView]", w = e ? e.prototype : void 0, $ = w ? w.valueOf : void 0;
  function B(b, R, N, Y, U, F, Z) {
    switch (N) {
      case k:
        if (b.byteLength != R.byteLength || b.byteOffset != R.byteOffset)
          return !1;
        b = b.buffer, R = R.buffer;
      case A:
        return !(b.byteLength != R.byteLength || !F(new r(b), new r(R)));
      case u:
      case c:
      case p:
        return t(+b, +R);
      case l:
        return b.name == R.name && b.message == R.message;
      case g:
      case v:
        return b == R + "";
      case d:
        var te = a;
      case y:
        var oe = Y & i;
        if (te || (te = s), b.size != R.size && !oe)
          return !1;
        var j = Z.get(b);
        if (j)
          return j == R;
        Y |= o, Z.set(b, R);
        var le = n(te(b), te(R), Y, U, F, Z);
        return Z.delete(b), le;
      case m:
        if ($)
          return $.call(b) == $.call(R);
    }
    return !1;
  }
  return qi = B, qi;
}
var Ei, Nd;
function fm() {
  if (Nd) return Ei;
  Nd = 1;
  var e = Qp(), r = 1, t = Object.prototype, n = t.hasOwnProperty;
  function a(s, i, o, u, c, l) {
    var d = o & r, p = e(s), g = p.length, y = e(i), v = y.length;
    if (g != v && !d)
      return !1;
    for (var m = g; m--; ) {
      var A = p[m];
      if (!(d ? A in i : n.call(i, A)))
        return !1;
    }
    var k = l.get(s), w = l.get(i);
    if (k && w)
      return k == i && w == s;
    var $ = !0;
    l.set(s, i), l.set(i, s);
    for (var B = d; ++m < g; ) {
      A = p[m];
      var b = s[A], R = i[A];
      if (u)
        var N = d ? u(R, b, A, i, s, l) : u(b, R, A, s, i, l);
      if (!(N === void 0 ? b === R || c(b, R, o, u, l) : N)) {
        $ = !1;
        break;
      }
      B || (B = A == "constructor");
    }
    if ($ && !B) {
      var Y = s.constructor, U = i.constructor;
      Y != U && "constructor" in s && "constructor" in i && !(typeof Y == "function" && Y instanceof Y && typeof U == "function" && U instanceof U) && ($ = !1);
    }
    return l.delete(s), l.delete(i), $;
  }
  return Ei = a, Ei;
}
var Si, Dd;
function hm() {
  if (Dd) return Si;
  Dd = 1;
  var e = Nt(), r = og(), t = dm(), n = fm(), a = Hr(), s = Oe(), i = Vr(), o = ft(), u = 1, c = "[object Arguments]", l = "[object Array]", d = "[object Object]", p = Object.prototype, g = p.hasOwnProperty;
  function y(v, m, A, k, w, $) {
    var B = s(v), b = s(m), R = B ? l : a(v), N = b ? l : a(m);
    R = R == c ? d : R, N = N == c ? d : N;
    var Y = R == d, U = N == d, F = R == N;
    if (F && i(v)) {
      if (!i(m))
        return !1;
      B = !0, Y = !1;
    }
    if (F && !Y)
      return $ || ($ = new e()), B || o(v) ? r(v, m, A, k, w, $) : t(v, m, R, A, k, w, $);
    if (!(A & u)) {
      var Z = Y && g.call(v, "__wrapped__"), te = U && g.call(m, "__wrapped__");
      if (Z || te) {
        var oe = Z ? v.value() : v, j = te ? m.value() : m;
        return $ || ($ = new e()), w(oe, j, A, k, $);
      }
    }
    return F ? ($ || ($ = new e()), n(v, m, A, k, w, $)) : !1;
  }
  return Si = y, Si;
}
var xi, Md;
function ug() {
  if (Md) return xi;
  Md = 1;
  var e = hm(), r = fr();
  function t(n, a, s, i, o) {
    return n === a ? !0 : n == null || a == null || !r(n) && !r(a) ? n !== n && a !== a : e(n, a, s, i, t, o);
  }
  return xi = t, xi;
}
var Ri, $d;
function pm() {
  if ($d) return Ri;
  $d = 1;
  var e = Nt(), r = ug(), t = 1, n = 2;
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
      var g = p[0], y = s[g], v = p[1];
      if (d && p[2]) {
        if (y === void 0 && !(g in s))
          return !1;
      } else {
        var m = new e();
        if (u)
          var A = u(y, v, g, s, i, m);
        if (!(A === void 0 ? r(v, y, t | n, u, m) : A))
          return !1;
      }
    }
    return !0;
  }
  return Ri = a, Ri;
}
var Ti, Ld;
function lg() {
  if (Ld) return Ti;
  Ld = 1;
  var e = er();
  function r(t) {
    return t === t && !e(t);
  }
  return Ti = r, Ti;
}
var ki, jd;
function gm() {
  if (jd) return ki;
  jd = 1;
  var e = lg(), r = kr();
  function t(n) {
    for (var a = r(n), s = a.length; s--; ) {
      var i = a[s], o = n[i];
      a[s] = [i, o, e(o)];
    }
    return a;
  }
  return ki = t, ki;
}
var Pi, Fd;
function cg() {
  if (Fd) return Pi;
  Fd = 1;
  function e(r, t) {
    return function(n) {
      return n == null ? !1 : n[r] === t && (t !== void 0 || r in Object(n));
    };
  }
  return Pi = e, Pi;
}
var Ai, zd;
function vm() {
  if (zd) return Ai;
  zd = 1;
  var e = pm(), r = gm(), t = cg();
  function n(a) {
    var s = r(a);
    return s.length == 1 && s[0][2] ? t(s[0][0], s[0][1]) : function(i) {
      return i === a || e(i, a, s);
    };
  }
  return Ai = n, Ai;
}
var Oi, Bd;
function Wr() {
  if (Bd) return Oi;
  Bd = 1;
  var e = Or(), r = fr(), t = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || r(a) && e(a) == t;
  }
  return Oi = n, Oi;
}
var Ni, Gd;
function Ru() {
  if (Gd) return Ni;
  Gd = 1;
  var e = Oe(), r = Wr(), t = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(s, i) {
    if (e(s))
      return !1;
    var o = typeof s;
    return o == "number" || o == "symbol" || o == "boolean" || s == null || r(s) ? !0 : n.test(s) || !t.test(s) || i != null && s in Object(i);
  }
  return Ni = a, Ni;
}
var Di, Ud;
function ym() {
  if (Ud) return Di;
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
  return t.Cache = e, Di = t, Di;
}
var Mi, Kd;
function mm() {
  if (Kd) return Mi;
  Kd = 1;
  var e = ym(), r = 500;
  function t(n) {
    var a = e(n, function(i) {
      return s.size === r && s.clear(), i;
    }), s = a.cache;
    return a;
  }
  return Mi = t, Mi;
}
var $i, Vd;
function bm() {
  if (Vd) return $i;
  Vd = 1;
  var e = mm(), r = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, t = /\\(\\)?/g, n = e(function(a) {
    var s = [];
    return a.charCodeAt(0) === 46 && s.push(""), a.replace(r, function(i, o, u, c) {
      s.push(u ? c.replace(t, "$1") : o || i);
    }), s;
  });
  return $i = n, $i;
}
var Li, Hd;
function Bt() {
  if (Hd) return Li;
  Hd = 1;
  function e(r, t) {
    for (var n = -1, a = r == null ? 0 : r.length, s = Array(a); ++n < a; )
      s[n] = t(r[n], n, r);
    return s;
  }
  return Li = e, Li;
}
var ji, Wd;
function _m() {
  if (Wd) return ji;
  Wd = 1;
  var e = Kr(), r = Bt(), t = Oe(), n = Wr(), a = e ? e.prototype : void 0, s = a ? a.toString : void 0;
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
  return ji = i, ji;
}
var Fi, Qd;
function dg() {
  if (Qd) return Fi;
  Qd = 1;
  var e = _m();
  function r(t) {
    return t == null ? "" : e(t);
  }
  return Fi = r, Fi;
}
var zi, Yd;
function Gt() {
  if (Yd) return zi;
  Yd = 1;
  var e = Oe(), r = Ru(), t = bm(), n = dg();
  function a(s, i) {
    return e(s) ? s : r(s, i) ? [s] : t(n(s));
  }
  return zi = a, zi;
}
var Bi, Jd;
function ht() {
  if (Jd) return Bi;
  Jd = 1;
  var e = Wr();
  function r(t) {
    if (typeof t == "string" || e(t))
      return t;
    var n = t + "";
    return n == "0" && 1 / t == -1 / 0 ? "-0" : n;
  }
  return Bi = r, Bi;
}
var Gi, Xd;
function Ut() {
  if (Xd) return Gi;
  Xd = 1;
  var e = Gt(), r = ht();
  function t(n, a) {
    a = e(a, n);
    for (var s = 0, i = a.length; n != null && s < i; )
      n = n[r(a[s++])];
    return s && s == i ? n : void 0;
  }
  return Gi = t, Gi;
}
var Ui, Zd;
function wm() {
  if (Zd) return Ui;
  Zd = 1;
  var e = Ut();
  function r(t, n, a) {
    var s = t == null ? void 0 : e(t, n);
    return s === void 0 ? a : s;
  }
  return Ui = r, Ui;
}
var Ki, ef;
function Im() {
  if (ef) return Ki;
  ef = 1;
  function e(r, t) {
    return r != null && t in Object(r);
  }
  return Ki = e, Ki;
}
var Vi, rf;
function fg() {
  if (rf) return Vi;
  rf = 1;
  var e = Gt(), r = dt(), t = Oe(), n = $t(), a = mu(), s = ht();
  function i(o, u, c) {
    u = e(u, o);
    for (var l = -1, d = u.length, p = !1; ++l < d; ) {
      var g = s(u[l]);
      if (!(p = o != null && c(o, g)))
        break;
      o = o[g];
    }
    return p || ++l != d ? p : (d = o == null ? 0 : o.length, !!d && a(d) && n(g, d) && (t(o) || r(o)));
  }
  return Vi = i, Vi;
}
var Hi, tf;
function hg() {
  if (tf) return Hi;
  tf = 1;
  var e = Im(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return Hi = t, Hi;
}
var Wi, nf;
function Cm() {
  if (nf) return Wi;
  nf = 1;
  var e = ug(), r = wm(), t = hg(), n = Ru(), a = lg(), s = cg(), i = ht(), o = 1, u = 2;
  function c(l, d) {
    return n(l) && a(d) ? s(i(l), d) : function(p) {
      var g = r(p, l);
      return g === void 0 && g === d ? t(p, l) : e(d, g, o | u);
    };
  }
  return Wi = c, Wi;
}
var Qi, af;
function pg() {
  if (af) return Qi;
  af = 1;
  function e(r) {
    return function(t) {
      return t == null ? void 0 : t[r];
    };
  }
  return Qi = e, Qi;
}
var Yi, sf;
function qm() {
  if (sf) return Yi;
  sf = 1;
  var e = Ut();
  function r(t) {
    return function(n) {
      return e(n, t);
    };
  }
  return Yi = r, Yi;
}
var Ji, of;
function Em() {
  if (of) return Ji;
  of = 1;
  var e = pg(), r = qm(), t = Ru(), n = ht();
  function a(s) {
    return t(s) ? e(n(s)) : r(s);
  }
  return Ji = a, Ji;
}
var Xi, uf;
function _r() {
  if (uf) return Xi;
  uf = 1;
  var e = vm(), r = Cm(), t = Mr(), n = Oe(), a = Em();
  function s(i) {
    return typeof i == "function" ? i : i == null ? t : typeof i == "object" ? n(i) ? r(i[0], i[1]) : e(i) : a(i);
  }
  return Xi = s, Xi;
}
var Zi, lf;
function gg() {
  if (lf) return Zi;
  lf = 1;
  var e = Kp(), r = sm(), t = _r(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : r;
    return o(s, t(i, 3));
  }
  return Zi = a, Zi;
}
var es, cf;
function Sm() {
  if (cf) return es;
  cf = 1;
  var e = Object.prototype, r = e.hasOwnProperty;
  function t(n, a) {
    return n != null && r.call(n, a);
  }
  return es = t, es;
}
var rs, df;
function vg() {
  if (df) return rs;
  df = 1;
  var e = Sm(), r = fg();
  function t(n, a) {
    return n != null && r(n, a, e);
  }
  return rs = t, rs;
}
var ts, ff;
function xm() {
  if (ff) return ts;
  ff = 1;
  var e = _u(), r = Hr(), t = dt(), n = Oe(), a = br(), s = Vr(), i = jt(), o = ft(), u = "[object Map]", c = "[object Set]", l = Object.prototype, d = l.hasOwnProperty;
  function p(g) {
    if (g == null)
      return !0;
    if (a(g) && (n(g) || typeof g == "string" || typeof g.splice == "function" || s(g) || o(g) || t(g)))
      return !g.length;
    var y = r(g);
    if (y == u || y == c)
      return !g.size;
    if (i(g))
      return !e(g).length;
    for (var v in g)
      if (d.call(g, v))
        return !1;
    return !0;
  }
  return ts = p, ts;
}
var ns, hf;
function yg() {
  if (hf) return ns;
  hf = 1;
  function e(r) {
    return r === void 0;
  }
  return ns = e, ns;
}
var as, pf;
function mg() {
  if (pf) return as;
  pf = 1;
  var e = zt(), r = br();
  function t(n, a) {
    var s = -1, i = r(n) ? Array(n.length) : [];
    return e(n, function(o, u, c) {
      i[++s] = a(o, u, c);
    }), i;
  }
  return as = t, as;
}
var is, gf;
function bg() {
  if (gf) return is;
  gf = 1;
  var e = Bt(), r = _r(), t = mg(), n = Oe();
  function a(s, i) {
    var o = n(s) ? e : t;
    return o(s, r(i, 3));
  }
  return is = a, is;
}
var ss, vf;
function Rm() {
  if (vf) return ss;
  vf = 1;
  function e(r, t, n, a) {
    var s = -1, i = r == null ? 0 : r.length;
    for (a && i && (n = r[++s]); ++s < i; )
      n = t(n, r[s], s, r);
    return n;
  }
  return ss = e, ss;
}
var os, yf;
function Tm() {
  if (yf) return os;
  yf = 1;
  function e(r, t, n, a, s) {
    return s(r, function(i, o, u) {
      n = a ? (a = !1, i) : t(n, i, o, u);
    }), n;
  }
  return os = e, os;
}
var us, mf;
function _g() {
  if (mf) return us;
  mf = 1;
  var e = Rm(), r = zt(), t = _r(), n = Tm(), a = Oe();
  function s(i, o, u) {
    var c = a(i) ? e : n, l = arguments.length < 3;
    return c(i, t(o, 4), u, l, r);
  }
  return us = s, us;
}
var ls, bf;
function km() {
  if (bf) return ls;
  bf = 1;
  var e = Or(), r = Oe(), t = fr(), n = "[object String]";
  function a(s) {
    return typeof s == "string" || !r(s) && t(s) && e(s) == n;
  }
  return ls = a, ls;
}
var cs, _f;
function Pm() {
  if (_f) return cs;
  _f = 1;
  var e = pg(), r = e("length");
  return cs = r, cs;
}
var ds, wf;
function Am() {
  if (wf) return ds;
  wf = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "\\u200d", o = RegExp("[" + i + e + a + s + "]");
  function u(c) {
    return o.test(c);
  }
  return ds = u, ds;
}
var fs, If;
function Om() {
  if (If) return fs;
  If = 1;
  var e = "\\ud800-\\udfff", r = "\\u0300-\\u036f", t = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = r + t + n, s = "\\ufe0e\\ufe0f", i = "[" + e + "]", o = "[" + a + "]", u = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + o + "|" + u + ")", l = "[^" + e + "]", d = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", g = "\\u200d", y = c + "?", v = "[" + s + "]?", m = "(?:" + g + "(?:" + [l, d, p].join("|") + ")" + v + y + ")*", A = v + y + m, k = "(?:" + [l + o + "?", o, d, p, i].join("|") + ")", w = RegExp(u + "(?=" + u + ")|" + k + A, "g");
  function $(B) {
    for (var b = w.lastIndex = 0; w.test(B); )
      ++b;
    return b;
  }
  return fs = $, fs;
}
var hs, Cf;
function Nm() {
  if (Cf) return hs;
  Cf = 1;
  var e = Pm(), r = Am(), t = Om();
  function n(a) {
    return r(a) ? t(a) : e(a);
  }
  return hs = n, hs;
}
var ps, qf;
function Dm() {
  if (qf) return ps;
  qf = 1;
  var e = _u(), r = Hr(), t = br(), n = km(), a = Nm(), s = "[object Map]", i = "[object Set]";
  function o(u) {
    if (u == null)
      return 0;
    if (t(u))
      return n(u) ? a(u) : u.length;
    var c = r(u);
    return c == s || c == i ? u.size : e(u).length;
  }
  return ps = o, ps;
}
var gs, Ef;
function Mm() {
  if (Ef) return gs;
  Ef = 1;
  var e = yu(), r = Zp(), t = Su(), n = _r(), a = Ft(), s = Oe(), i = Vr(), o = lt(), u = er(), c = ft();
  function l(d, p, g) {
    var y = s(d), v = y || i(d) || c(d);
    if (p = n(p, 4), g == null) {
      var m = d && d.constructor;
      v ? g = y ? new m() : [] : u(d) ? g = o(m) ? r(a(d)) : {} : g = {};
    }
    return (v ? e : t)(d, function(A, k, w) {
      return p(g, A, k, w);
    }), g;
  }
  return gs = l, gs;
}
var vs, Sf;
function $m() {
  if (Sf) return vs;
  Sf = 1;
  var e = Kr(), r = dt(), t = Oe(), n = e ? e.isConcatSpreadable : void 0;
  function a(s) {
    return t(s) || r(s) || !!(n && s && s[n]);
  }
  return vs = a, vs;
}
var ys, xf;
function Tu() {
  if (xf) return ys;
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
  return ys = t, ys;
}
var ms, Rf;
function Lm() {
  if (Rf) return ms;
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
  return ms = e, ms;
}
var bs, Tf;
function wg() {
  if (Tf) return bs;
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
  return bs = t, bs;
}
var _s, kf;
function jm() {
  if (kf) return _s;
  kf = 1;
  var e = qu(), r = Fp(), t = Mr(), n = r ? function(a, s) {
    return r(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(s),
      writable: !0
    });
  } : t;
  return _s = n, _s;
}
var ws, Pf;
function Fm() {
  if (Pf) return ws;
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
  return ws = n, ws;
}
var Is, Af;
function Ig() {
  if (Af) return Is;
  Af = 1;
  var e = jm(), r = Fm(), t = r(e);
  return Is = t, Is;
}
var Cs, Of;
function Kt() {
  if (Of) return Cs;
  Of = 1;
  var e = Mr(), r = wg(), t = Ig();
  function n(a, s) {
    return t(r(a, s, e), a + "");
  }
  return Cs = n, Cs;
}
var qs, Nf;
function Cg() {
  if (Nf) return qs;
  Nf = 1;
  function e(r, t, n, a) {
    for (var s = r.length, i = n + (a ? 1 : -1); a ? i-- : ++i < s; )
      if (t(r[i], i, r))
        return i;
    return -1;
  }
  return qs = e, qs;
}
var Es, Df;
function zm() {
  if (Df) return Es;
  Df = 1;
  function e(r) {
    return r !== r;
  }
  return Es = e, Es;
}
var Ss, Mf;
function Bm() {
  if (Mf) return Ss;
  Mf = 1;
  function e(r, t, n) {
    for (var a = n - 1, s = r.length; ++a < s; )
      if (r[a] === t)
        return a;
    return -1;
  }
  return Ss = e, Ss;
}
var xs, $f;
function Gm() {
  if ($f) return xs;
  $f = 1;
  var e = Cg(), r = zm(), t = Bm();
  function n(a, s, i) {
    return s === s ? t(a, s, i) : e(a, r, i);
  }
  return xs = n, xs;
}
var Rs, Lf;
function Um() {
  if (Lf) return Rs;
  Lf = 1;
  var e = Gm();
  function r(t, n) {
    var a = t == null ? 0 : t.length;
    return !!a && e(t, n, 0) > -1;
  }
  return Rs = r, Rs;
}
var Ts, jf;
function Km() {
  if (jf) return Ts;
  jf = 1;
  function e(r, t, n) {
    for (var a = -1, s = r == null ? 0 : r.length; ++a < s; )
      if (n(t, r[a]))
        return !0;
    return !1;
  }
  return Ts = e, Ts;
}
var ks, Ff;
function Vm() {
  if (Ff) return ks;
  Ff = 1;
  function e() {
  }
  return ks = e, ks;
}
var Ps, zf;
function Hm() {
  if (zf) return Ps;
  zf = 1;
  var e = Yp(), r = Vm(), t = xu(), n = 1 / 0, a = e && 1 / t(new e([, -0]))[1] == n ? function(s) {
    return new e(s);
  } : r;
  return Ps = a, Ps;
}
var As, Bf;
function Wm() {
  if (Bf) return As;
  Bf = 1;
  var e = ig(), r = Um(), t = Km(), n = sg(), a = Hm(), s = xu(), i = 200;
  function o(u, c, l) {
    var d = -1, p = r, g = u.length, y = !0, v = [], m = v;
    if (l)
      y = !1, p = t;
    else if (g >= i) {
      var A = c ? null : a(u);
      if (A)
        return s(A);
      y = !1, p = n, m = new e();
    } else
      m = c ? [] : v;
    e:
      for (; ++d < g; ) {
        var k = u[d], w = c ? c(k) : k;
        if (k = l || k !== 0 ? k : 0, y && w === w) {
          for (var $ = m.length; $--; )
            if (m[$] === w)
              continue e;
          c && m.push(w), v.push(k);
        } else p(m, w, l) || (m !== v && m.push(w), v.push(k));
      }
    return v;
  }
  return As = o, As;
}
var Os, Gf;
function qg() {
  if (Gf) return Os;
  Gf = 1;
  var e = br(), r = fr();
  function t(n) {
    return r(n) && e(n);
  }
  return Os = t, Os;
}
var Ns, Uf;
function Qm() {
  if (Uf) return Ns;
  Uf = 1;
  var e = Tu(), r = Kt(), t = Wm(), n = qg(), a = r(function(s) {
    return t(e(s, 1, n, !0));
  });
  return Ns = a, Ns;
}
var Ds, Kf;
function Ym() {
  if (Kf) return Ds;
  Kf = 1;
  var e = Bt();
  function r(t, n) {
    return e(n, function(a) {
      return t[a];
    });
  }
  return Ds = r, Ds;
}
var Ms, Vf;
function Eg() {
  if (Vf) return Ms;
  Vf = 1;
  var e = Ym(), r = kr();
  function t(n) {
    return n == null ? [] : e(n, r(n));
  }
  return Ms = t, Ms;
}
var $s, Hf;
function rr() {
  if (Hf) return $s;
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
        isArray: Oe(),
        isEmpty: xm(),
        isFunction: lt(),
        isUndefined: yg(),
        keys: kr(),
        map: bg(),
        reduce: _g(),
        size: Dm(),
        transform: Mm(),
        union: Qm(),
        values: Eg()
      };
    } catch {
    }
  return e || (e = window._), $s = e, $s;
}
var Ls, Wf;
function ku() {
  if (Wf) return Ls;
  Wf = 1;
  var e = rr();
  Ls = a;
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
    var p = arguments, g = this;
    return e.each(l, function(y) {
      p.length > 1 ? g.setNode(y, d) : g.setNode(y);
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
      var p = function(g) {
        d.removeEdge(d._edgeObjs[g]);
      };
      delete this._nodes[l], this._isCompound && (this._removeFromParentsChildList(l), delete this._parent[l], e.each(this.children(l), function(g) {
        d.setParent(g);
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
    e.each(this._nodes, function(v, m) {
      l(m) && d.setNode(m, v);
    }), e.each(this._edgeObjs, function(v) {
      d.hasNode(v.v) && d.hasNode(v.w) && d.setEdge(v, p.edge(v));
    });
    var g = {};
    function y(v) {
      var m = p.parent(v);
      return m === void 0 || d.hasNode(m) ? (g[v] = m, m) : m in g ? g[m] : y(m);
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
    var p = this, g = arguments;
    return e.reduce(l, function(y, v) {
      return g.length > 1 ? p.setEdge(y, v, d) : p.setEdge(y, v), v;
    }), this;
  }, a.prototype.setEdge = function() {
    var l, d, p, g, y = !1, v = arguments[0];
    typeof v == "object" && v !== null && "v" in v ? (l = v.v, d = v.w, p = v.name, arguments.length === 2 && (g = arguments[1], y = !0)) : (l = v, d = arguments[1], p = arguments[3], arguments.length > 2 && (g = arguments[2], y = !0)), l = "" + l, d = "" + d, e.isUndefined(p) || (p = "" + p);
    var m = o(this._isDirected, l, d, p);
    if (e.has(this._edgeLabels, m))
      return y && (this._edgeLabels[m] = g), this;
    if (!e.isUndefined(p) && !this._isMultigraph)
      throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(l), this.setNode(d), this._edgeLabels[m] = y ? g : this._defaultEdgeLabelFn(l, d, p);
    var A = u(this._isDirected, l, d, p);
    return l = A.v, d = A.w, Object.freeze(A), this._edgeObjs[m] = A, s(this._preds[d], l), s(this._sucs[l], d), this._in[d][m] = A, this._out[l][m] = A, this._edgeCount++, this;
  }, a.prototype.edge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return this._edgeLabels[g];
  }, a.prototype.hasEdge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p);
    return e.has(this._edgeLabels, g);
  }, a.prototype.removeEdge = function(l, d, p) {
    var g = arguments.length === 1 ? c(this._isDirected, arguments[0]) : o(this._isDirected, l, d, p), y = this._edgeObjs[g];
    return y && (l = y.v, d = y.w, delete this._edgeLabels[g], delete this._edgeObjs[g], i(this._preds[d], l), i(this._sucs[l], d), delete this._in[d][g], delete this._out[l][g], this._edgeCount--), this;
  }, a.prototype.inEdges = function(l, d) {
    var p = this._in[l];
    if (p) {
      var g = e.values(p);
      return d ? e.filter(g, function(y) {
        return y.v === d;
      }) : g;
    }
  }, a.prototype.outEdges = function(l, d) {
    var p = this._out[l];
    if (p) {
      var g = e.values(p);
      return d ? e.filter(g, function(y) {
        return y.w === d;
      }) : g;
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
  function o(l, d, p, g) {
    var y = "" + d, v = "" + p;
    if (!l && y > v) {
      var m = y;
      y = v, v = m;
    }
    return y + n + v + n + (e.isUndefined(g) ? r : g);
  }
  function u(l, d, p, g) {
    var y = "" + d, v = "" + p;
    if (!l && y > v) {
      var m = y;
      y = v, v = m;
    }
    var A = { v: y, w: v };
    return g && (A.name = g), A;
  }
  function c(l, d) {
    return o(l, d.v, d.w, d.name);
  }
  return Ls;
}
var js, Qf;
function Jm() {
  return Qf || (Qf = 1, js = "2.1.8"), js;
}
var Fs, Yf;
function Xm() {
  return Yf || (Yf = 1, Fs = {
    Graph: ku(),
    version: Jm()
  }), Fs;
}
var zs, Jf;
function Zm() {
  if (Jf) return zs;
  Jf = 1;
  var e = rr(), r = ku();
  zs = {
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
  return zs;
}
var Bs, Xf;
function eb() {
  if (Xf) return Bs;
  Xf = 1;
  var e = rr();
  Bs = r;
  function r(t) {
    var n = {}, a = [], s;
    function i(o) {
      e.has(n, o) || (n[o] = !0, s.push(o), e.each(t.successors(o), i), e.each(t.predecessors(o), i));
    }
    return e.each(t.nodes(), function(o) {
      s = [], i(o), s.length && a.push(s);
    }), a;
  }
  return Bs;
}
var Gs, Zf;
function Sg() {
  if (Zf) return Gs;
  Zf = 1;
  var e = rr();
  Gs = r;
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
  }, Gs;
}
var Us, eh;
function xg() {
  if (eh) return Us;
  eh = 1;
  var e = rr(), r = Sg();
  Us = n;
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
    var c = {}, l = new r(), d, p, g = function(y) {
      var v = y.v !== d ? y.v : y.w, m = c[v], A = o(y), k = p.distance + A;
      if (A < 0)
        throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + y + " Weight: " + A);
      k < m.distance && (m.distance = k, m.predecessor = d, l.decrease(v, k));
    };
    for (s.nodes().forEach(function(y) {
      var v = y === i ? 0 : Number.POSITIVE_INFINITY;
      c[y] = { distance: v }, l.add(y, v);
    }); l.size() > 0 && (d = l.removeMin(), p = c[d], p.distance !== Number.POSITIVE_INFINITY); )
      u(d).forEach(g);
    return c;
  }
  return Us;
}
var Ks, rh;
function rb() {
  if (rh) return Ks;
  rh = 1;
  var e = xg(), r = rr();
  Ks = t;
  function t(n, a, s) {
    return r.transform(n.nodes(), function(i, o) {
      i[o] = e(n, o, a, s);
    }, {});
  }
  return Ks;
}
var Vs, th;
function Rg() {
  if (th) return Vs;
  th = 1;
  var e = rr();
  Vs = r;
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
  return Vs;
}
var Hs, nh;
function tb() {
  if (nh) return Hs;
  nh = 1;
  var e = rr(), r = Rg();
  Hs = t;
  function t(n) {
    return e.filter(r(n), function(a) {
      return a.length > 1 || a.length === 1 && n.hasEdge(a[0], a[0]);
    });
  }
  return Hs;
}
var Ws, ah;
function nb() {
  if (ah) return Ws;
  ah = 1;
  var e = rr();
  Ws = t;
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
        u.forEach(function(g) {
          var y = p[c], v = l[g], m = p[g], A = y.distance + v.distance;
          A < m.distance && (m.distance = A, m.predecessor = v.predecessor);
        });
      });
    }), o;
  }
  return Ws;
}
var Qs, ih;
function Tg() {
  if (ih) return Qs;
  ih = 1;
  var e = rr();
  Qs = r, r.CycleException = t;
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
  return t.prototype = new Error(), Qs;
}
var Ys, sh;
function ab() {
  if (sh) return Ys;
  sh = 1;
  var e = Tg();
  Ys = r;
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
  return Ys;
}
var Js, oh;
function kg() {
  if (oh) return Js;
  oh = 1;
  var e = rr();
  Js = r;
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
  return Js;
}
var Xs, uh;
function ib() {
  if (uh) return Xs;
  uh = 1;
  var e = kg();
  Xs = r;
  function r(t, n) {
    return e(t, n, "post");
  }
  return Xs;
}
var Zs, lh;
function sb() {
  if (lh) return Zs;
  lh = 1;
  var e = kg();
  Zs = r;
  function r(t, n) {
    return e(t, n, "pre");
  }
  return Zs;
}
var eo, ch;
function ob() {
  if (ch) return eo;
  ch = 1;
  var e = rr(), r = ku(), t = Sg();
  eo = n;
  function n(a, s) {
    var i = new r(), o = {}, u = new t(), c;
    function l(p) {
      var g = p.v === c ? p.w : p.v, y = u.priority(g);
      if (y !== void 0) {
        var v = s(p);
        v < y && (o[g] = c, u.decrease(g, v));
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
  return eo;
}
var ro, dh;
function ub() {
  return dh || (dh = 1, ro = {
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
  }), ro;
}
var to, fh;
function lb() {
  if (fh) return to;
  fh = 1;
  var e = Xm();
  return to = {
    Graph: e.Graph,
    json: Zm(),
    alg: ub(),
    version: e.version
  }, to;
}
var St;
if (typeof pu == "function")
  try {
    St = lb();
  } catch {
  }
St || (St = window.graphlib);
var sr = St, no, hh;
function cb() {
  if (hh) return no;
  hh = 1;
  var e = rg(), r = 1, t = 4;
  function n(a) {
    return e(a, r | t);
  }
  return no = n, no;
}
var ao, ph;
function Vt() {
  if (ph) return ao;
  ph = 1;
  var e = Ur(), r = br(), t = $t(), n = er();
  function a(s, i, o) {
    if (!n(o))
      return !1;
    var u = typeof i;
    return (u == "number" ? r(o) && t(i, o.length) : u == "string" && i in o) ? e(o[i], s) : !1;
  }
  return ao = a, ao;
}
var io, gh;
function db() {
  if (gh) return io;
  gh = 1;
  var e = Kt(), r = Ur(), t = Vt(), n = Dr(), a = Object.prototype, s = a.hasOwnProperty, i = e(function(o, u) {
    o = Object(o);
    var c = -1, l = u.length, d = l > 2 ? u[2] : void 0;
    for (d && t(u[0], u[1], d) && (l = 1); ++c < l; )
      for (var p = u[c], g = n(p), y = -1, v = g.length; ++y < v; ) {
        var m = g[y], A = o[m];
        (A === void 0 || r(A, a[m]) && !s.call(o, m)) && (o[m] = p[m]);
      }
    return o;
  });
  return io = i, io;
}
var so, vh;
function fb() {
  if (vh) return so;
  vh = 1;
  var e = _r(), r = br(), t = kr();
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
  return so = n, so;
}
var oo, yh;
function hb() {
  if (yh) return oo;
  yh = 1;
  var e = /\s/;
  function r(t) {
    for (var n = t.length; n-- && e.test(t.charAt(n)); )
      ;
    return n;
  }
  return oo = r, oo;
}
var uo, mh;
function pb() {
  if (mh) return uo;
  mh = 1;
  var e = hb(), r = /^\s+/;
  function t(n) {
    return n && n.slice(0, e(n) + 1).replace(r, "");
  }
  return uo = t, uo;
}
var lo, bh;
function gb() {
  if (bh) return lo;
  bh = 1;
  var e = pb(), r = er(), t = Wr(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, s = /^0b[01]+$/i, i = /^0o[0-7]+$/i, o = parseInt;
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
  return lo = u, lo;
}
var co, _h;
function Pg() {
  if (_h) return co;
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
  return co = n, co;
}
var fo, wh;
function vb() {
  if (wh) return fo;
  wh = 1;
  var e = Pg();
  function r(t) {
    var n = e(t), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return fo = r, fo;
}
var ho, Ih;
function yb() {
  if (Ih) return ho;
  Ih = 1;
  var e = Cg(), r = _r(), t = vb(), n = Math.max;
  function a(s, i, o) {
    var u = s == null ? 0 : s.length;
    if (!u)
      return -1;
    var c = o == null ? 0 : t(o);
    return c < 0 && (c = n(u + c, 0)), e(s, r(i, 3), c);
  }
  return ho = a, ho;
}
var po, Ch;
function mb() {
  if (Ch) return po;
  Ch = 1;
  var e = fb(), r = yb(), t = e(r);
  return po = t, po;
}
var go, qh;
function Ag() {
  if (qh) return go;
  qh = 1;
  var e = Tu();
  function r(t) {
    var n = t == null ? 0 : t.length;
    return n ? e(t, 1) : [];
  }
  return go = r, go;
}
var vo, Eh;
function bb() {
  if (Eh) return vo;
  Eh = 1;
  var e = Eu(), r = tg(), t = Dr();
  function n(a, s) {
    return a == null ? a : e(a, r(s), t);
  }
  return vo = n, vo;
}
var yo, Sh;
function _b() {
  if (Sh) return yo;
  Sh = 1;
  function e(r) {
    var t = r == null ? 0 : r.length;
    return t ? r[t - 1] : void 0;
  }
  return yo = e, yo;
}
var mo, xh;
function wb() {
  if (xh) return mo;
  xh = 1;
  var e = Dt(), r = Su(), t = _r();
  function n(a, s) {
    var i = {};
    return s = t(s, 3), r(a, function(o, u, c) {
      e(i, u, s(o, u, c));
    }), i;
  }
  return mo = n, mo;
}
var bo, Rh;
function Pu() {
  if (Rh) return bo;
  Rh = 1;
  var e = Wr();
  function r(t, n, a) {
    for (var s = -1, i = t.length; ++s < i; ) {
      var o = t[s], u = n(o);
      if (u != null && (c === void 0 ? u === u && !e(u) : a(u, c)))
        var c = u, l = o;
    }
    return l;
  }
  return bo = r, bo;
}
var _o, Th;
function Ib() {
  if (Th) return _o;
  Th = 1;
  function e(r, t) {
    return r > t;
  }
  return _o = e, _o;
}
var wo, kh;
function Cb() {
  if (kh) return wo;
  kh = 1;
  var e = Pu(), r = Ib(), t = Mr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return wo = n, wo;
}
var Io, Ph;
function Og() {
  if (Ph) return Io;
  Ph = 1;
  var e = Dt(), r = Ur();
  function t(n, a, s) {
    (s !== void 0 && !r(n[a], s) || s === void 0 && !(a in n)) && e(n, a, s);
  }
  return Io = t, Io;
}
var Co, Ah;
function qb() {
  if (Ah) return Co;
  Ah = 1;
  var e = Or(), r = Ft(), t = fr(), n = "[object Object]", a = Function.prototype, s = Object.prototype, i = a.toString, o = s.hasOwnProperty, u = i.call(Object);
  function c(l) {
    if (!t(l) || e(l) != n)
      return !1;
    var d = r(l);
    if (d === null)
      return !0;
    var p = o.call(d, "constructor") && d.constructor;
    return typeof p == "function" && p instanceof p && i.call(p) == u;
  }
  return Co = c, Co;
}
var qo, Oh;
function Ng() {
  if (Oh) return qo;
  Oh = 1;
  function e(r, t) {
    if (!(t === "constructor" && typeof r[t] == "function") && t != "__proto__")
      return r[t];
  }
  return qo = e, qo;
}
var Eo, Nh;
function Eb() {
  if (Nh) return Eo;
  Nh = 1;
  var e = ct(), r = Dr();
  function t(n) {
    return e(n, r(n));
  }
  return Eo = t, Eo;
}
var So, Dh;
function Sb() {
  if (Dh) return So;
  Dh = 1;
  var e = Og(), r = Gp(), t = Xp(), n = Up(), a = eg(), s = dt(), i = Oe(), o = qg(), u = Vr(), c = lt(), l = er(), d = qb(), p = ft(), g = Ng(), y = Eb();
  function v(m, A, k, w, $, B, b) {
    var R = g(m, k), N = g(A, k), Y = b.get(N);
    if (Y) {
      e(m, k, Y);
      return;
    }
    var U = B ? B(R, N, k + "", m, A, b) : void 0, F = U === void 0;
    if (F) {
      var Z = i(N), te = !Z && u(N), oe = !Z && !te && p(N);
      U = N, Z || te || oe ? i(R) ? U = R : o(R) ? U = n(R) : te ? (F = !1, U = r(N, !0)) : oe ? (F = !1, U = t(N, !0)) : U = [] : d(N) || s(N) ? (U = R, s(R) ? U = y(R) : (!l(R) || c(R)) && (U = a(N))) : F = !1;
    }
    F && (b.set(N, U), $(U, N, w, B, b), b.delete(N)), e(m, k, U);
  }
  return So = v, So;
}
var xo, Mh;
function xb() {
  if (Mh) return xo;
  Mh = 1;
  var e = Nt(), r = Og(), t = Eu(), n = Sb(), a = er(), s = Dr(), i = Ng();
  function o(u, c, l, d, p) {
    u !== c && t(c, function(g, y) {
      if (p || (p = new e()), a(g))
        n(u, c, y, l, o, d, p);
      else {
        var v = d ? d(i(u, y), g, y + "", u, c, p) : void 0;
        v === void 0 && (v = g), r(u, y, v);
      }
    }, s);
  }
  return xo = o, xo;
}
var Ro, $h;
function Rb() {
  if ($h) return Ro;
  $h = 1;
  var e = Kt(), r = Vt();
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
  return Ro = t, Ro;
}
var To, Lh;
function Tb() {
  if (Lh) return To;
  Lh = 1;
  var e = xb(), r = Rb(), t = r(function(n, a, s) {
    e(n, a, s);
  });
  return To = t, To;
}
var ko, jh;
function Dg() {
  if (jh) return ko;
  jh = 1;
  function e(r, t) {
    return r < t;
  }
  return ko = e, ko;
}
var Po, Fh;
function kb() {
  if (Fh) return Po;
  Fh = 1;
  var e = Pu(), r = Dg(), t = Mr();
  function n(a) {
    return a && a.length ? e(a, t, r) : void 0;
  }
  return Po = n, Po;
}
var Ao, zh;
function Pb() {
  if (zh) return Ao;
  zh = 1;
  var e = Pu(), r = _r(), t = Dg();
  function n(a, s) {
    return a && a.length ? e(a, r(s, 2), t) : void 0;
  }
  return Ao = n, Ao;
}
var Oo, Bh;
function Ab() {
  if (Bh) return Oo;
  Bh = 1;
  var e = ir(), r = function() {
    return e.Date.now();
  };
  return Oo = r, Oo;
}
var No, Gh;
function Ob() {
  if (Gh) return No;
  Gh = 1;
  var e = Mt(), r = Gt(), t = $t(), n = er(), a = ht();
  function s(i, o, u, c) {
    if (!n(i))
      return i;
    o = r(o, i);
    for (var l = -1, d = o.length, p = d - 1, g = i; g != null && ++l < d; ) {
      var y = a(o[l]), v = u;
      if (y === "__proto__" || y === "constructor" || y === "prototype")
        return i;
      if (l != p) {
        var m = g[y];
        v = c ? c(m, y, g) : void 0, v === void 0 && (v = n(m) ? m : t(o[l + 1]) ? [] : {});
      }
      e(g, y, v), g = g[y];
    }
    return i;
  }
  return No = s, No;
}
var Do, Uh;
function Nb() {
  if (Uh) return Do;
  Uh = 1;
  var e = Ut(), r = Ob(), t = Gt();
  function n(a, s, i) {
    for (var o = -1, u = s.length, c = {}; ++o < u; ) {
      var l = s[o], d = e(a, l);
      i(d, l) && r(c, t(l, a), d);
    }
    return c;
  }
  return Do = n, Do;
}
var Mo, Kh;
function Db() {
  if (Kh) return Mo;
  Kh = 1;
  var e = Nb(), r = hg();
  function t(n, a) {
    return e(n, a, function(s, i) {
      return r(n, i);
    });
  }
  return Mo = t, Mo;
}
var $o, Vh;
function Mb() {
  if (Vh) return $o;
  Vh = 1;
  var e = Ag(), r = wg(), t = Ig();
  function n(a) {
    return t(r(a, void 0, e), a + "");
  }
  return $o = n, $o;
}
var Lo, Hh;
function $b() {
  if (Hh) return Lo;
  Hh = 1;
  var e = Db(), r = Mb(), t = r(function(n, a) {
    return n == null ? {} : e(n, a);
  });
  return Lo = t, Lo;
}
var jo, Wh;
function Lb() {
  if (Wh) return jo;
  Wh = 1;
  var e = Math.ceil, r = Math.max;
  function t(n, a, s, i) {
    for (var o = -1, u = r(e((a - n) / (s || 1)), 0), c = Array(u); u--; )
      c[i ? u : ++o] = n, n += s;
    return c;
  }
  return jo = t, jo;
}
var Fo, Qh;
function jb() {
  if (Qh) return Fo;
  Qh = 1;
  var e = Lb(), r = Vt(), t = Pg();
  function n(a) {
    return function(s, i, o) {
      return o && typeof o != "number" && r(s, i, o) && (i = o = void 0), s = t(s), i === void 0 ? (i = s, s = 0) : i = t(i), o = o === void 0 ? s < i ? 1 : -1 : t(o), e(s, i, o, a);
    };
  }
  return Fo = n, Fo;
}
var zo, Yh;
function Fb() {
  if (Yh) return zo;
  Yh = 1;
  var e = jb(), r = e();
  return zo = r, zo;
}
var Bo, Jh;
function zb() {
  if (Jh) return Bo;
  Jh = 1;
  function e(r, t) {
    var n = r.length;
    for (r.sort(t); n--; )
      r[n] = r[n].value;
    return r;
  }
  return Bo = e, Bo;
}
var Go, Xh;
function Bb() {
  if (Xh) return Go;
  Xh = 1;
  var e = Wr();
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
  return Go = r, Go;
}
var Uo, Zh;
function Gb() {
  if (Zh) return Uo;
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
  return Uo = r, Uo;
}
var Ko, ep;
function Ub() {
  if (ep) return Ko;
  ep = 1;
  var e = Bt(), r = Ut(), t = _r(), n = mg(), a = zb(), s = Lt(), i = Gb(), o = Mr(), u = Oe();
  function c(l, d, p) {
    d.length ? d = e(d, function(v) {
      return u(v) ? function(m) {
        return r(m, v.length === 1 ? v[0] : v);
      } : v;
    }) : d = [o];
    var g = -1;
    d = e(d, s(t));
    var y = n(l, function(v, m, A) {
      var k = e(d, function(w) {
        return w(v);
      });
      return { criteria: k, index: ++g, value: v };
    });
    return a(y, function(v, m) {
      return i(v, m, p);
    });
  }
  return Ko = c, Ko;
}
var Vo, rp;
function Kb() {
  if (rp) return Vo;
  rp = 1;
  var e = Tu(), r = Ub(), t = Kt(), n = Vt(), a = t(function(s, i) {
    if (s == null)
      return [];
    var o = i.length;
    return o > 1 && n(s, i[0], i[1]) ? i = [] : o > 2 && n(i[0], i[1], i[2]) && (i = [i[0]]), r(s, e(i, 1), []);
  });
  return Vo = a, Vo;
}
var Ho, tp;
function Vb() {
  if (tp) return Ho;
  tp = 1;
  var e = dg(), r = 0;
  function t(n) {
    var a = ++r;
    return e(n) + a;
  }
  return Ho = t, Ho;
}
var Wo, np;
function Hb() {
  if (np) return Wo;
  np = 1;
  function e(r, t, n) {
    for (var a = -1, s = r.length, i = t.length, o = {}; ++a < s; ) {
      var u = a < i ? t[a] : void 0;
      n(o, r[a], u);
    }
    return o;
  }
  return Wo = e, Wo;
}
var Qo, ap;
function Wb() {
  if (ap) return Qo;
  ap = 1;
  var e = Mt(), r = Hb();
  function t(n, a) {
    return r(n || [], a || [], e);
  }
  return Qo = t, Qo;
}
var xt;
if (typeof pu == "function")
  try {
    xt = {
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
xt || (xt = window._);
var Te = xt, Qb = Ht;
function Ht() {
  var e = {};
  e._next = e._prev = e, this._sentinel = e;
}
Ht.prototype.dequeue = function() {
  var e = this._sentinel, r = e._prev;
  if (r !== e)
    return Mg(r), r;
};
Ht.prototype.enqueue = function(e) {
  var r = this._sentinel;
  e._prev && e._next && Mg(e), e._next = r._next, r._next._prev = e, r._next = e, e._prev = r;
};
Ht.prototype.toString = function() {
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
var gr = Te, Jb = sr.Graph, Xb = Qb, Zb = r_, e_ = gr.constant(1);
function r_(e, r) {
  if (e.nodeCount() <= 1)
    return [];
  var t = n_(e, r || e_), n = t_(t.graph, t.buckets, t.zeroIdx);
  return gr.flatten(gr.map(n, function(a) {
    return e.outEdges(a.v, a.w);
  }), !0);
}
function t_(e, r, t) {
  for (var n = [], a = r[r.length - 1], s = r[0], i; e.nodeCount(); ) {
    for (; i = s.dequeue(); )
      Yo(e, r, t, i);
    for (; i = a.dequeue(); )
      Yo(e, r, t, i);
    if (e.nodeCount()) {
      for (var o = r.length - 2; o > 0; --o)
        if (i = r[o].dequeue(), i) {
          n = n.concat(Yo(e, r, t, i, !0));
          break;
        }
    }
  }
  return n;
}
function Yo(e, r, t, n, a) {
  var s = a ? [] : void 0;
  return gr.forEach(e.inEdges(n.v), function(i) {
    var o = e.edge(i), u = e.node(i.v);
    a && s.push({ v: i.v, w: i.w }), u.out -= o, cu(r, t, u);
  }), gr.forEach(e.outEdges(n.v), function(i) {
    var o = e.edge(i), u = i.w, c = e.node(u);
    c.in -= o, cu(r, t, c);
  }), e.removeNode(n.v), s;
}
function n_(e, r) {
  var t = new Jb(), n = 0, a = 0;
  gr.forEach(e.nodes(), function(o) {
    t.setNode(o, { v: o, in: 0, out: 0 });
  }), gr.forEach(e.edges(), function(o) {
    var u = t.edge(o.v, o.w) || 0, c = r(o), l = u + c;
    t.setEdge(o.v, o.w, l), a = Math.max(a, t.node(o.v).out += c), n = Math.max(n, t.node(o.w).in += c);
  });
  var s = gr.range(a + n + 3).map(function() {
    return new Xb();
  }), i = n + 1;
  return gr.forEach(t.nodes(), function(o) {
    cu(s, i, t.node(o));
  }), { graph: t, buckets: s, zeroIdx: i };
}
function cu(e, r, t) {
  t.out ? t.in ? e[t.out - t.in + r].enqueue(t) : e[e.length - 1].enqueue(t) : e[0].enqueue(t);
}
var Ar = Te, a_ = Zb, i_ = {
  run: s_,
  undo: u_
};
function s_(e) {
  var r = e.graph().acyclicer === "greedy" ? a_(e, t(e)) : o_(e);
  Ar.forEach(r, function(n) {
    var a = e.edge(n);
    e.removeEdge(n), a.forwardName = n.name, a.reversed = !0, e.setEdge(n.w, n.v, a, Ar.uniqueId("rev"));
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
    Ar.has(n, s) || (n[s] = !0, t[s] = !0, Ar.forEach(e.outEdges(s), function(i) {
      Ar.has(t, i.w) ? r.push(i) : a(i.w);
    }), delete t[s]);
  }
  return Ar.forEach(e.nodes(), a), r;
}
function u_(e) {
  Ar.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    if (t.reversed) {
      e.removeEdge(r);
      var n = t.forwardName;
      delete t.reversed, delete t.forwardName, e.setEdge(r.w, r.v, t, n);
    }
  });
}
var be = Te, $g = sr.Graph, We = {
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
var Fg = Te, w_ = We, I_ = {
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
var _t = Te, Wt = {
  longestPath: S_,
  slack: x_
};
function S_(e) {
  var r = {};
  function t(n) {
    var a = e.node(n);
    if (_t.has(r, n))
      return a.rank;
    r[n] = !0;
    var s = _t.min(_t.map(e.outEdges(n), function(i) {
      return t(i.w) - e.edge(i).minlen;
    }));
    return (s === Number.POSITIVE_INFINITY || // return value of _.map([]) for Lodash 3
    s === void 0 || // return value of _.map([]) for Lodash 4
    s === null) && (s = 0), a.rank = s;
  }
  _t.forEach(e.sources(), t);
}
function x_(e, r) {
  return e.node(r.w).rank - e.node(r.v).rank - e.edge(r).minlen;
}
var Rt = Te, R_ = sr.Graph, Tt = Wt.slack, zg = T_;
function T_(e) {
  var r = new R_({ directed: !1 }), t = e.nodes()[0], n = e.nodeCount();
  r.setNode(t, {});
  for (var a, s; k_(r, e) < n; )
    a = P_(r, e), s = r.hasNode(a.v) ? Tt(e, a) : -Tt(e, a), A_(r, e, s);
  return r;
}
function k_(e, r) {
  function t(n) {
    Rt.forEach(r.nodeEdges(n), function(a) {
      var s = a.v, i = n === s ? a.w : s;
      !e.hasNode(i) && !Tt(r, a) && (e.setNode(i, {}), e.setEdge(n, i, {}), t(i));
    });
  }
  return Rt.forEach(e.nodes(), t), e.nodeCount();
}
function P_(e, r) {
  return Rt.minBy(r.edges(), function(t) {
    if (e.hasNode(t.v) !== e.hasNode(t.w))
      return Tt(r, t);
  });
}
function A_(e, r, t) {
  Rt.forEach(e.nodes(), function(n) {
    r.node(n).rank += t;
  });
}
var mr = Te, O_ = zg, N_ = Wt.slack, D_ = Wt.longestPath, M_ = sr.alg.preorder, $_ = sr.alg.postorder, L_ = We.simplify, j_ = $r;
$r.initLowLimValues = Ou;
$r.initCutValues = Au;
$r.calcCutValue = Bg;
$r.leaveEdge = Ug;
$r.enterEdge = Kg;
$r.exchangeEdges = Vg;
function $r(e) {
  e = L_(e), D_(e);
  var r = O_(e);
  Ou(r), Au(r, e);
  for (var t, n; t = Ug(r); )
    n = Kg(r, e, t), Vg(r, e, t, n);
}
function Au(e, r) {
  var t = $_(e, e.nodes());
  t = t.slice(0, t.length - 1), mr.forEach(t, function(n) {
    F_(e, r, n);
  });
}
function F_(e, r, t) {
  var n = e.node(t), a = n.parent;
  e.edge(t, a).cutvalue = Bg(e, r, t);
}
function Bg(e, r, t) {
  var n = e.node(t), a = n.parent, s = !0, i = r.edge(t, a), o = 0;
  return i || (s = !1, i = r.edge(a, t)), o = i.weight, mr.forEach(r.nodeEdges(t), function(u) {
    var c = u.v === t, l = c ? u.w : u.v;
    if (l !== a) {
      var d = c === s, p = r.edge(u).weight;
      if (o += d ? p : -p, B_(e, t, l)) {
        var g = e.edge(t, l).cutvalue;
        o += d ? -g : g;
      }
    }
  }), o;
}
function Ou(e, r) {
  arguments.length < 2 && (r = e.nodes()[0]), Gg(e, {}, 1, r);
}
function Gg(e, r, t, n, a) {
  var s = t, i = e.node(n);
  return r[n] = !0, mr.forEach(e.neighbors(n), function(o) {
    mr.has(r, o) || (t = Gg(e, r, t, o, n));
  }), i.low = s, i.lim = t++, a ? i.parent = a : delete i.parent, t;
}
function Ug(e) {
  return mr.find(e.edges(), function(r) {
    return e.edge(r).cutvalue < 0;
  });
}
function Kg(e, r, t) {
  var n = t.v, a = t.w;
  r.hasEdge(n, a) || (n = t.w, a = t.v);
  var s = e.node(n), i = e.node(a), o = s, u = !1;
  s.lim > i.lim && (o = i, u = !0);
  var c = mr.filter(r.edges(), function(l) {
    return u === ip(e, e.node(l.v), o) && u !== ip(e, e.node(l.w), o);
  });
  return mr.minBy(c, function(l) {
    return N_(r, l);
  });
}
function Vg(e, r, t, n) {
  var a = t.v, s = t.w;
  e.removeEdge(a, s), e.setEdge(n.v, n.w, {}), Ou(e), Au(e, r), z_(e, r);
}
function z_(e, r) {
  var t = mr.find(e.nodes(), function(a) {
    return !r.node(a).parent;
  }), n = M_(e, t);
  n = n.slice(1), mr.forEach(n, function(a) {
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
var G_ = Wt, Hg = G_.longestPath, U_ = zg, K_ = j_, V_ = H_;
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
var du = Te, Y_ = J_;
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
var vr = Te, fu = We, ew = {
  run: rw,
  cleanup: aw
};
function rw(e) {
  var r = fu.addDummyNode(e, "root", {}, "_root"), t = tw(e), n = vr.max(vr.values(t)) - 1, a = 2 * n + 1;
  e.graph().nestingRoot = r, vr.forEach(e.edges(), function(i) {
    e.edge(i).minlen *= a;
  });
  var s = nw(e) + 1;
  vr.forEach(e.children(), function(i) {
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
  e.setParent(u, i), l.borderTop = u, e.setParent(c, i), l.borderBottom = c, vr.forEach(o, function(d) {
    Wg(e, r, t, n, a, s, d);
    var p = e.node(d), g = p.borderTop ? p.borderTop : d, y = p.borderBottom ? p.borderBottom : d, v = p.borderTop ? n : 2 * n, m = g !== y ? 1 : a - s[i] + 1;
    e.setEdge(u, g, {
      weight: v,
      minlen: m,
      nestingEdge: !0
    }), e.setEdge(y, c, {
      weight: v,
      minlen: m,
      nestingEdge: !0
    });
  }), e.parent(i) || e.setEdge(r, u, { weight: 0, minlen: a + s[i] });
}
function tw(e) {
  var r = {};
  function t(n, a) {
    var s = e.children(n);
    s && s.length && vr.forEach(s, function(i) {
      t(i, a + 1);
    }), r[n] = a;
  }
  return vr.forEach(e.children(), function(n) {
    t(n, 1);
  }), r;
}
function nw(e) {
  return vr.reduce(e.edges(), function(r, t) {
    return r + e.edge(t).weight;
  }, 0);
}
function aw(e) {
  var r = e.graph();
  e.removeNode(r.nestingRoot), delete r.nestingRoot, vr.forEach(e.edges(), function(t) {
    var n = e.edge(t);
    n.nestingEdge && e.removeEdge(t);
  });
}
var Jo = Te, iw = We, sw = ow;
function ow(e) {
  function r(t) {
    var n = e.children(t), a = e.node(t);
    if (n.length && Jo.forEach(n, r), Jo.has(a, "minRank")) {
      a.borderLeft = [], a.borderRight = [];
      for (var s = a.minRank, i = a.maxRank + 1; s < i; ++s)
        op(e, "borderLeft", "_bl", t, a, s), op(e, "borderRight", "_br", t, a, s);
    }
  }
  Jo.forEach(e.children(), r);
}
function op(e, r, t, n, a, s) {
  var i = { width: 0, height: 0, rank: s, borderType: r }, o = a[r][s - 1], u = iw.addDummyNode(e, "border", i, t);
  a[r][s] = u, e.setParent(u, n), o && e.setEdge(o, u, { weight: 1 });
}
var dr = Te, uw = {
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
  dr.forEach(e.nodes(), function(r) {
    up(e.node(r));
  }), dr.forEach(e.edges(), function(r) {
    up(e.edge(r));
  });
}
function up(e) {
  var r = e.width;
  e.width = e.height, e.height = r;
}
function dw(e) {
  dr.forEach(e.nodes(), function(r) {
    Xo(e.node(r));
  }), dr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    dr.forEach(t.points, Xo), dr.has(t, "y") && Xo(t);
  });
}
function Xo(e) {
  e.y = -e.y;
}
function fw(e) {
  dr.forEach(e.nodes(), function(r) {
    Zo(e.node(r));
  }), dr.forEach(e.edges(), function(r) {
    var t = e.edge(r);
    dr.forEach(t.points, Zo), dr.has(t, "x") && Zo(t);
  });
}
function Zo(e) {
  var r = e.x;
  e.x = e.y, e.y = r;
}
var pr = Te, hw = pw;
function pw(e) {
  var r = {}, t = pr.filter(e.nodes(), function(o) {
    return !e.children(o).length;
  }), n = pr.max(pr.map(t, function(o) {
    return e.node(o).rank;
  })), a = pr.map(pr.range(n + 1), function() {
    return [];
  });
  function s(o) {
    if (!pr.has(r, o)) {
      r[o] = !0;
      var u = e.node(o);
      a[u.rank].push(o), pr.forEach(e.successors(o), s);
    }
  }
  var i = pr.sortBy(t, function(o) {
    return e.node(o).rank;
  });
  return pr.forEach(i, s), a;
}
var qr = Te, gw = vw;
function vw(e, r) {
  for (var t = 0, n = 1; n < r.length; ++n)
    t += yw(e, r[n - 1], r[n]);
  return t;
}
function yw(e, r, t) {
  for (var n = qr.zipObject(
    t,
    qr.map(t, function(c, l) {
      return l;
    })
  ), a = qr.flatten(qr.map(r, function(c) {
    return qr.sortBy(qr.map(e.outEdges(c), function(l) {
      return { pos: n[l.w], weight: e.edge(l).weight };
    }), "pos");
  }), !0), s = 1; s < t.length; ) s <<= 1;
  var i = 2 * s - 1;
  s -= 1;
  var o = qr.map(new Array(i), function() {
    return 0;
  }), u = 0;
  return qr.forEach(a.forEach(function(c) {
    var l = c.pos + s;
    o[l] += c.weight;
    for (var d = 0; l > 0; )
      l % 2 && (d += o[l + 1]), l = l - 1 >> 1, o[l] += c.weight;
    u += c.weight * d;
  })), u;
}
var lp = Te, mw = bw;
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
var Je = Te, _w = ww;
function ww(e, r) {
  var t = {};
  Je.forEach(e, function(a, s) {
    var i = t[a.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [a.v],
      i: s
    };
    Je.isUndefined(a.barycenter) || (i.barycenter = a.barycenter, i.weight = a.weight);
  }), Je.forEach(r.edges(), function(a) {
    var s = t[a.v], i = t[a.w];
    !Je.isUndefined(s) && !Je.isUndefined(i) && (i.indegree++, s.out.push(t[a.w]));
  });
  var n = Je.filter(t, function(a) {
    return !a.indegree;
  });
  return Iw(n);
}
function Iw(e) {
  var r = [];
  function t(s) {
    return function(i) {
      i.merged || (Je.isUndefined(i.barycenter) || Je.isUndefined(s.barycenter) || i.barycenter >= s.barycenter) && Cw(s, i);
    };
  }
  function n(s) {
    return function(i) {
      i.in.push(s), --i.indegree === 0 && e.push(i);
    };
  }
  for (; e.length; ) {
    var a = e.pop();
    r.push(a), Je.forEach(a.in.reverse(), t(a)), Je.forEach(a.out, n(a));
  }
  return Je.map(
    Je.filter(r, function(s) {
      return !s.merged;
    }),
    function(s) {
      return Je.pick(s, ["vs", "i", "barycenter", "weight"]);
    }
  );
}
function Cw(e, r) {
  var t = 0, n = 0;
  e.weight && (t += e.barycenter * e.weight, n += e.weight), r.weight && (t += r.barycenter * r.weight, n += r.weight), e.vs = r.vs.concat(e.vs), e.barycenter = t / n, e.weight = n, e.i = Math.min(r.i, e.i), r.merged = !0;
}
var nt = Te, qw = We, Ew = Sw;
function Sw(e, r) {
  var t = qw.partition(e, function(l) {
    return nt.has(l, "barycenter");
  }), n = t.lhs, a = nt.sortBy(t.rhs, function(l) {
    return -l.i;
  }), s = [], i = 0, o = 0, u = 0;
  n.sort(xw(!!r)), u = cp(s, a, u), nt.forEach(n, function(l) {
    u += l.vs.length, s.push(l.vs), i += l.barycenter * l.weight, o += l.weight, u = cp(s, a, u);
  });
  var c = { vs: nt.flatten(s, !0) };
  return o && (c.barycenter = i / o, c.weight = o), c;
}
function cp(e, r, t) {
  for (var n; r.length && (n = nt.last(r)).i <= t; )
    r.pop(), e.push(n.vs), t++;
  return t;
}
function xw(e) {
  return function(r, t) {
    return r.barycenter < t.barycenter ? -1 : r.barycenter > t.barycenter ? 1 : e ? t.i - r.i : r.i - t.i;
  };
}
var Sr = Te, Rw = mw, Tw = _w, kw = Ew, Pw = Yg;
function Yg(e, r, t, n) {
  var a = e.children(r), s = e.node(r), i = s ? s.borderLeft : void 0, o = s ? s.borderRight : void 0, u = {};
  i && (a = Sr.filter(a, function(y) {
    return y !== i && y !== o;
  }));
  var c = Rw(e, a);
  Sr.forEach(c, function(y) {
    if (e.children(y.v).length) {
      var v = Yg(e, y.v, t, n);
      u[y.v] = v, Sr.has(v, "barycenter") && Ow(y, v);
    }
  });
  var l = Tw(c, t);
  Aw(l, u);
  var d = kw(l, n);
  if (i && (d.vs = Sr.flatten([i, d.vs, o], !0), e.predecessors(i).length)) {
    var p = e.node(e.predecessors(i)[0]), g = e.node(e.predecessors(o)[0]);
    Sr.has(d, "barycenter") || (d.barycenter = 0, d.weight = 0), d.barycenter = (d.barycenter * d.weight + p.order + g.order) / (d.weight + 2), d.weight += 2;
  }
  return d;
}
function Aw(e, r) {
  Sr.forEach(e, function(t) {
    t.vs = Sr.flatten(t.vs.map(function(n) {
      return r[n] ? r[n].vs : n;
    }), !0);
  });
}
function Ow(e, r) {
  Sr.isUndefined(e.barycenter) ? (e.barycenter = r.barycenter, e.weight = r.weight) : (e.barycenter = (e.barycenter * e.weight + r.barycenter * r.weight) / (e.weight + r.weight), e.weight += r.weight);
}
var at = Te, Nw = sr.Graph, Dw = Mw;
function Mw(e, r, t) {
  var n = $w(e), a = new Nw({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(s) {
    return e.node(s);
  });
  return at.forEach(e.nodes(), function(s) {
    var i = e.node(s), o = e.parent(s);
    (i.rank === r || i.minRank <= r && r <= i.maxRank) && (a.setNode(s), a.setParent(s, o || n), at.forEach(e[t](s), function(u) {
      var c = u.v === s ? u.w : u.v, l = a.edge(c, s), d = at.isUndefined(l) ? 0 : l.weight;
      a.setEdge(c, s, { weight: e.edge(u).weight + d });
    }), at.has(i, "minRank") && a.setNode(s, {
      borderLeft: i.borderLeft[r],
      borderRight: i.borderRight[r]
    }));
  }), a;
}
function $w(e) {
  for (var r; e.hasNode(r = at.uniqueId("_root")); ) ;
  return r;
}
var Lw = Te, jw = Fw;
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
var Rr = Te, zw = hw, Bw = gw, Gw = Pw, Uw = Dw, Kw = jw, Vw = sr.Graph, dp = We, Hw = Ww;
function Ww(e) {
  var r = dp.maxRank(e), t = fp(e, Rr.range(1, r + 1), "inEdges"), n = fp(e, Rr.range(r - 1, -1, -1), "outEdges"), a = zw(e);
  hp(e, a);
  for (var s = Number.POSITIVE_INFINITY, i, o = 0, u = 0; u < 4; ++o, ++u) {
    Qw(o % 2 ? t : n, o % 4 >= 2), a = dp.buildLayerMatrix(e);
    var c = Bw(e, a);
    c < s && (u = 0, i = Rr.cloneDeep(a), s = c);
  }
  hp(e, i);
}
function fp(e, r, t) {
  return Rr.map(r, function(n) {
    return Uw(e, n, t);
  });
}
function Qw(e, r) {
  var t = new Vw();
  Rr.forEach(e, function(n) {
    var a = n.graph().root, s = Gw(n, a, t, r);
    Rr.forEach(s.vs, function(i, o) {
      n.node(i).order = o;
    }), Kw(n, t, s.vs);
  });
}
function hp(e, r) {
  Rr.forEach(r, function(t) {
    Rr.forEach(t, function(n, a) {
      e.node(n).order = a;
    });
  });
}
var ie = Te, Yw = sr.Graph, Jw = We, Xw = {
  positionX: l1
};
function Zw(e, r) {
  var t = {};
  function n(a, s) {
    var i = 0, o = 0, u = a.length, c = ie.last(s);
    return ie.forEach(s, function(l, d) {
      var p = r1(e, l), g = p ? e.node(p).order : u;
      (p || l === c) && (ie.forEach(s.slice(o, d + 1), function(y) {
        ie.forEach(e.predecessors(y), function(v) {
          var m = e.node(v), A = m.order;
          (A < i || g < A) && !(m.dummy && e.node(y).dummy) && Jg(t, v, y);
        });
      }), o = d + 1, i = g);
    }), s;
  }
  return ie.reduce(r, n), t;
}
function e1(e, r) {
  var t = {};
  function n(s, i, o, u, c) {
    var l;
    ie.forEach(ie.range(i, o), function(d) {
      l = s[d], e.node(l).dummy && ie.forEach(e.predecessors(l), function(p) {
        var g = e.node(p);
        g.dummy && (g.order < u || g.order > c) && Jg(t, p, l);
      });
    });
  }
  function a(s, i) {
    var o = -1, u, c = 0;
    return ie.forEach(i, function(l, d) {
      if (e.node(l).dummy === "border") {
        var p = e.predecessors(l);
        p.length && (u = e.node(p[0]).order, n(i, c, d, o, u), c = d, o = u);
      }
      n(i, c, i.length, u, s.length);
    }), i;
  }
  return ie.reduce(r, a), t;
}
function r1(e, r) {
  if (e.node(r).dummy)
    return ie.find(e.predecessors(r), function(t) {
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
  return ie.has(e[r], t);
}
function n1(e, r, t, n) {
  var a = {}, s = {}, i = {};
  return ie.forEach(r, function(o) {
    ie.forEach(o, function(u, c) {
      a[u] = u, s[u] = u, i[u] = c;
    });
  }), ie.forEach(r, function(o) {
    var u = -1;
    ie.forEach(o, function(c) {
      var l = n(c);
      if (l.length) {
        l = ie.sortBy(l, function(v) {
          return i[v];
        });
        for (var d = (l.length - 1) / 2, p = Math.floor(d), g = Math.ceil(d); p <= g; ++p) {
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
    for (var g = i.nodes(), y = g.pop(), v = {}; y; )
      v[y] ? d(y) : (v[y] = !0, g.push(y), g = g.concat(p(y))), y = g.pop();
  }
  function c(d) {
    s[d] = i.inEdges(d).reduce(function(p, g) {
      return Math.max(p, s[g.v] + i.edge(g));
    }, 0);
  }
  function l(d) {
    var p = i.outEdges(d).reduce(function(y, v) {
      return Math.min(y, s[v.w] - i.edge(v));
    }, Number.POSITIVE_INFINITY), g = e.node(d);
    p !== Number.POSITIVE_INFINITY && g.borderType !== o && (s[d] = Math.max(s[d], p));
  }
  return u(c, i.predecessors.bind(i)), u(l, i.successors.bind(i)), ie.forEach(n, function(d) {
    s[d] = s[t[d]];
  }), s;
}
function i1(e, r, t, n) {
  var a = new Yw(), s = e.graph(), i = c1(s.nodesep, s.edgesep, n);
  return ie.forEach(r, function(o) {
    var u;
    ie.forEach(o, function(c) {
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
  return ie.minBy(ie.values(r), function(t) {
    var n = Number.NEGATIVE_INFINITY, a = Number.POSITIVE_INFINITY;
    return ie.forIn(t, function(s, i) {
      var o = d1(e, i) / 2;
      n = Math.max(s + o, n), a = Math.min(s - o, a);
    }), n - a;
  });
}
function o1(e, r) {
  var t = ie.values(r), n = ie.min(t), a = ie.max(t);
  ie.forEach(["u", "d"], function(s) {
    ie.forEach(["l", "r"], function(i) {
      var o = s + i, u = e[o], c;
      if (u !== r) {
        var l = ie.values(u);
        c = i === "l" ? n - ie.min(l) : a - ie.max(l), c && (e[o] = ie.mapValues(u, function(d) {
          return d + c;
        }));
      }
    });
  });
}
function u1(e, r) {
  return ie.mapValues(e.ul, function(t, n) {
    if (r)
      return e[r.toLowerCase()][n];
    var a = ie.sortBy(ie.map(e, n));
    return (a[1] + a[2]) / 2;
  });
}
function l1(e) {
  var r = Jw.buildLayerMatrix(e), t = ie.merge(
    Zw(e, r),
    e1(e, r)
  ), n = {}, a;
  ie.forEach(["u", "d"], function(i) {
    a = i === "u" ? r : ie.values(r).reverse(), ie.forEach(["l", "r"], function(o) {
      o === "r" && (a = ie.map(a, function(d) {
        return ie.values(d).reverse();
      }));
      var u = (i === "u" ? e.predecessors : e.successors).bind(e), c = n1(e, a, t, u), l = a1(
        e,
        a,
        c.root,
        c.align,
        o === "r"
      );
      o === "r" && (l = ie.mapValues(l, function(d) {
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
    if (u += i.width / 2, ie.has(i, "labelpos"))
      switch (i.labelpos.toLowerCase()) {
        case "l":
          c = -i.width / 2;
          break;
        case "r":
          c = i.width / 2;
          break;
      }
    if (c && (u += t ? c : -c), c = 0, u += (i.dummy ? r : e) / 2, u += (o.dummy ? r : e) / 2, u += o.width / 2, ie.has(o, "labelpos"))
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
var it = Te, Xg = We, f1 = Xw.positionX, h1 = p1;
function p1(e) {
  e = Xg.asNonCompoundGraph(e), g1(e), it.forEach(f1(e), function(r, t) {
    e.node(t).x = r;
  });
}
function g1(e) {
  var r = Xg.buildLayerMatrix(e), t = e.graph().ranksep, n = 0;
  it.forEach(r, function(a) {
    var s = it.max(it.map(a, function(i) {
      return e.node(i).height;
    }));
    it.forEach(a, function(i) {
      e.node(i).y = n + s / 2;
    }), n += s + t;
  });
}
var fe = Te, pp = i_, gp = I_, v1 = V_, y1 = We.normalizeRanks, m1 = Y_, b1 = We.removeEmptyRanks, vp = ew, _1 = sw, yp = uw, w1 = Hw, I1 = h1, Tr = We, C1 = sr.Graph, q1 = E1;
function E1(e, r) {
  var t = r && r.debugTiming ? Tr.time : Tr.notime;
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
    v1(Tr.asNonCompoundGraph(e));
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
  var r = new C1({ multigraph: !0, compound: !0 }), t = ru(e.graph());
  return r.setGraph(fe.merge(
    {},
    T1,
    eu(t, R1),
    fe.pick(t, k1)
  )), fe.forEach(e.nodes(), function(n) {
    var a = ru(e.node(n));
    r.setNode(n, fe.defaults(eu(a, P1), A1)), r.setParent(n, e.parent(n));
  }), fe.forEach(e.edges(), function(n) {
    var a = ru(e.edge(n));
    r.setEdge(n, fe.merge(
      {},
      N1,
      eu(a, O1),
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
      Tr.addDummyNode(e, "edge-proxy", s, "_ep");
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
    var l = c.x, d = c.y, p = c.width, g = c.height;
    r = Math.min(r, l - p / 2), t = Math.max(t, l + p / 2), n = Math.min(n, d - g / 2), a = Math.max(a, d + g / 2);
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
    t.points ? (s = t.points[0], i = t.points[t.points.length - 1]) : (t.points = [], s = a, i = n), t.points.unshift(Tr.intersectRect(n, s)), t.points.push(Tr.intersectRect(a, i));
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
  var r = Tr.buildLayerMatrix(e);
  fe.forEach(r, function(t) {
    var n = 0;
    fe.forEach(t, function(a, s) {
      var i = e.node(a);
      i.order = s + n, fe.forEach(i.selfEdges, function(o) {
        Tr.addDummyNode(e, "selfedge", {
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
function eu(e, r) {
  return fe.mapValues(fe.pick(e, r), Number);
}
function ru(e) {
  var r = {};
  return fe.forEach(e, function(t, n) {
    r[n.toLowerCase()] = t;
  }), r;
}
var wt = Te, Q1 = We, Y1 = sr.Graph, J1 = {
  debugOrdering: X1
};
function X1(e) {
  var r = Q1.buildLayerMatrix(e), t = new Y1({ compound: !0, multigraph: !0 }).setGraph({});
  return wt.forEach(e.nodes(), function(n) {
    t.setNode(n, { label: n }), t.setParent(n, "layer" + e.node(n).rank);
  }), wt.forEach(e.edges(), function(n) {
    t.setEdge(n.v, n.w, {}, n.name);
  }), wt.forEach(r, function(n, a) {
    var s = "layer" + a;
    t.setNode(s, { rank: "same" }), wt.reduce(n, function(i, o) {
      return t.setEdge(i, o, { style: "invis" }), o;
    });
  }), t;
}
var Z1 = "0.8.5", eI = {
  graphlib: sr,
  layout: q1,
  debug: J1,
  util: {
    time: We.time,
    notime: We.notime
  },
  version: Z1
};
const mp = /* @__PURE__ */ ay(eI), ot = 148, ut = 46, Nu = 80, Du = 44;
function rI(e) {
  if (e.nodes.length === 0) return e;
  const r = new mp.graphlib.Graph();
  r.setDefaultEdgeLabel(() => ({})), r.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120, marginx: 40, marginy: 40 });
  for (const n of e.nodes) r.setNode(n.id, { width: ot, height: ut });
  for (const n of e.edges) r.setEdge(n.source, n.target);
  mp.layout(r);
  const t = {};
  for (const n of e.nodes) {
    const a = r.node(n.id);
    t[n.id] = a ? { x: Math.round(a.x - ot / 2), y: Math.round(a.y - ut / 2) } : { x: n.x, y: n.y };
  }
  return {
    ...e,
    nodes: e.nodes.map((n) => ({ ...n, ...t[n.id] })),
    layout: { ...e.layout, positions: t }
  };
}
const Zg = (e, r) => Math.abs(e.x - r.x) < ot + Nu && Math.abs(e.y - r.y) < ut + Du;
function bp(e) {
  const r = [], t = e.nodes.map((a) => {
    let s = Number.isFinite(a.x) ? a.x : 0, i = Number.isFinite(a.y) ? a.y : 0, o = 0;
    for (; r.some((u) => Zg({ x: s, y: i }, u)) && o++ < 200; )
      s += ot + Nu, s > 2400 && (s = 80, i += ut + Du);
    return r.push({ x: s, y: i }), { ...a, x: s, y: i };
  });
  if (t.every((a, s) => a.x === e.nodes[s].x && a.y === e.nodes[s].y)) return e;
  const n = Object.fromEntries(t.map((a) => [a.id, { x: a.x, y: a.y }]));
  return { ...e, nodes: t, layout: { ...e.layout, positions: n } };
}
function tu(e, r, t) {
  let n = { x: Math.round(r), y: Math.round(t) }, a = 0;
  for (; e.nodes.some((s) => Zg(n, s)) && a++ < 200; )
    n = { x: n.x + ot + Nu, y: n.y }, n.x > 2400 && (n = { x: 80, y: n.y + ut + Du });
  return n;
}
const { Header: tI, Content: nI } = vv;
function aI({ ctx: e }) {
  var se, Be;
  const [r, t] = yv.useMessage(), [n, a] = C([]), [s, i] = C([]), [o, u] = C([]), [c, l] = C([]), [d, p] = C(""), [g, y] = C(1), [v, m] = C(!0), [A, k] = C([]), [w, $] = C(() => Ct()), [B, b] = C([]), R = B[0] ?? null, [N, Y] = C(null), [U, F] = C([]), [Z, te] = C(!1), [oe, j] = C(!0), [le, W] = C(!1), [P, X] = C(!1), [O, q] = C(0), T = Le([]), H = Le([]), Q = Le(null), _e = Le([]), qe = Le(null), [Ee, or] = C(null), [Lr, Pr] = C({}), [jr, ur] = C(!1), [wr, ze] = C(!1), ve = Le(1), Ue = Le(e);
  Ue.current = e;
  const he = Le(w.trigger);
  Re(() => {
    he.current = w.trigger;
  }, [w.trigger]), Re(() => {
    let _ = !0;
    const E = Ue.current.hubQuery;
    return Promise.allSettled([
      E("industrial/nodes"),
      E("industrial/workflows"),
      E("industrial/resources")
    ]).then(async ([J, ee, ae]) => {
      var De;
      if (!_) return;
      const re = [];
      if (J.status === "fulfilled" ? a(Ap(J.value)) : re.push(`节点描述: ${String(J.reason)}`), ee.status === "fulfilled") {
        const ye = Dp(ee.value);
        i(ye);
        const de = new URLSearchParams(window.location.search).get("workflowId"), Se = de && ye.some((Ze) => Ze.workflowId === de) ? de : (De = ye[0]) == null ? void 0 : De.workflowId;
        Se && Ke(Se);
      } else re.push(`工作流: ${String(ee.reason)}`);
      if (ae.status === "fulfilled") {
        const ye = Op(ae.value);
        l(ye);
        const de = ye.map((Se) => Se.id);
        u(de), p((Se) => Se || de[0] || "");
      } else re.push(`资源: ${String(ae.reason)}`);
      k(re);
      try {
        const ye = await Ue.current.hubQuery("industrial/file-samples");
        _ && Pr((ye == null ? void 0 : ye.data) ?? ye ?? {});
      } catch {
      }
    }).finally(() => {
      _ && m(!1);
    }), () => {
      _ = !1;
    };
  }, []);
  const pe = Er(
    () => new Map(n.map((_) => [_.nodeTypeId, _])),
    [n]
  ), je = w.nodes.find((_) => _.id === R) ?? null, we = L((_) => {
    const E = _.filter(Boolean);
    b(E), Y(null), E.length && W(!0);
  }, []), Qe = L(async (_, E, J) => {
    te(!0);
    try {
      return await He().api.hubCommand(_, E), r.success(J), !0;
    } catch (ee) {
      return r.error(`${_} failed: ${ee instanceof Error ? ee.message : String(ee)}`), !1;
    } finally {
      te(!1);
    }
  }, [r]), Ke = L(async (_) => {
    try {
      const E = await e.hubQuery("industrial/workflow-definitions"), ee = (Fe(E) ?? []).find((ye) => {
        const de = ye;
        return String((de == null ? void 0 : de.workflowId) ?? "") === _;
      }), ae = ee === void 0 ? { ...Ct(_), name: _ } : fl(ee), re = bp(ae);
      $(re), T.current = [], H.current = [], q((ye) => ye + 1), y(Number(re.layout.lookbackDays ?? 1) || 1);
      const De = ae.nodes.map((ye) => /^n(\d+)$/.exec(ye.id)).filter(Boolean).reduce((ye, de) => Math.max(ye, Number(de[1])), 0);
      ve.current = De + 1, b([]), Y(null), or(null), W(!1), F([]), X(!1);
    } catch (E) {
      r.error(`加载工作流失败: ${E instanceof Error ? E.message : String(E)}`);
    }
  }, [e, r]);
  Re(() => {
    w.workflowId && F(ll(w, pe, new Set(c.map((_) => _.id))));
  }, [pe, w, c]);
  const Pe = L(async () => {
    try {
      const _ = Xv(await e.hubQuery("industrial/execution"));
      if (_ === null) return;
      or(_);
    } catch {
    }
  }, [e]), lr = L(async () => {
    var J;
    const _ = new Set(w.resourceReferences ?? []);
    for (const ee of w.nodes)
      for (const ae of ["resourceId", "targetResourceId"]) {
        const re = (J = ee.config) == null ? void 0 : J[ae];
        typeof re == "string" && re.trim() && _.add(re.trim());
      }
    const E = {
      ...w,
      trigger: he.current,
      resourceReferences: [..._],
      layout: { ...w.layout, lookbackDays: g }
    };
    await Qe("industrial/save-workflow", E, "已保存") && ($(E), X(!1));
  }, [Qe, w, g]), Ir = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再发布");
      return;
    }
    await Qe("industrial/publish-workflow", { workflowId: w.workflowId }, "已发布") && await Pe();
  }, [Qe, w.workflowId, P, r, Pe]), ue = L(async () => {
    if (P) {
      r.warning("草稿尚未保存，请先保存再运行");
      return;
    }
    await Qe(
      "industrial/run-workflow",
      { workflowId: w.workflowId, resourceId: d },
      "采集已启动"
    ) && await Pe();
  }, [Qe, w.workflowId, P, r, Pe, d]), ne = L((_) => {
    _ !== w && (T.current.length >= 50 && T.current.shift(), T.current.push(w), H.current = [], q((E) => E + 1), $(_), X(!0));
  }, [w]), ke = L(() => {
    const _ = T.current.pop();
    _ && (H.current.push(w), $(_), X(!0), q((E) => E + 1));
  }, [w]), tr = L(() => {
    const _ = H.current.pop();
    _ && (T.current.push(w), $(_), X(!0), q((E) => E + 1));
  }, [w]), hr = L(() => {
    if (N) {
      const _ = w.edges.findIndex((E) => xp(E) === N);
      _ >= 0 && ne(sn(w, _)), Y(null);
      return;
    }
    B.length && (ne(B.reduce((_, E) => an(_, E), w)), we([]));
  }, [ne, w, we, N, B]), Cr = L((_) => {
    const E = _ === "duplicate" ? w.nodes.filter((ae) => B.includes(ae.id)) : _e.current;
    if (!E.length) return;
    let J = w;
    const ee = [];
    for (const ae of E) {
      const re = ar(pe, ae.type);
      if (!re) continue;
      const De = `n${ve.current++}`, ye = tu(J, ae.x + 40, ae.y + 40);
      J = { ...J, nodes: [
        ...J.nodes,
        { ...nn(re, De, ye.x, ye.y), config: { ...ae.config } }
      ] }, ee.push(De);
    }
    ee.length && (ne(J), we(ee));
  }, [pe, ne, w, we, B]);
  Re(() => {
    const _ = (E) => {
      const J = E.target;
      if (J && /INPUT|TEXTAREA|SELECT/.test(J.tagName)) return;
      const ee = E.key.toLowerCase(), ae = E.ctrlKey || E.metaKey;
      if (ae && ee === "z") {
        E.preventDefault(), E.shiftKey ? tr() : ke();
        return;
      }
      if (ae && ee === "y") {
        E.preventDefault(), tr();
        return;
      }
      if (E.key === "Escape") {
        we([]), Y(null);
        return;
      }
      if (E.key === "Delete" || E.key === "Backspace") {
        E.preventDefault(), hr();
        return;
      }
      if (ae && ee === "a") {
        E.preventDefault(), we(w.nodes.map((re) => re.id));
        return;
      }
      if (ae && ee === "c") {
        _e.current = w.nodes.filter((re) => B.includes(re.id));
        return;
      }
      if (ae && ee === "d") {
        E.preventDefault(), Cr("duplicate");
        return;
      }
      if (ae && ee === "v") {
        E.preventDefault(), Cr("paste");
        return;
      }
      if (B.length && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(E.key)) {
        E.preventDefault();
        const re = ae ? 10 : 1, De = E.key === "ArrowLeft" ? -re : E.key === "ArrowRight" ? re : 0, ye = E.key === "ArrowUp" ? -re : E.key === "ArrowDown" ? re : 0, de = Object.fromEntries(w.nodes.filter((Se) => B.includes(Se.id)).map((Se) => [Se.id, { x: Se.x + De, y: Se.y + ye }]));
        ne(on(w, de));
      }
    };
    return window.addEventListener("keydown", _), () => window.removeEventListener("keydown", _);
  }, [Cr, ne, w, hr, tr, we, B, ke]);
  const cr = L(() => {
    var E, J;
    const _ = Ee == null ? void 0 : Ee.nodes.find((ee) => !!ee.error || /fail|error|interrupted/i.test(ee.status ?? ""));
    if (!_) {
      r.info("最近运行没有失败节点");
      return;
    }
    if (!w.nodes.some((ee) => ee.id === _.nodeId)) {
      r.warning(`失败节点 ${_.nodeId} 不在当前工作流中`);
      return;
    }
    (J = (E = Q.current) == null ? void 0 : E.focusElement) == null || J.call(E, _.nodeId), we([_.nodeId]), r.warning(_.error || `节点 ${_.nodeId} 运行失败`);
  }, [w.nodes, Ee, r, we]), Ye = L(() => {
    ne(rI(w)), requestAnimationFrame(() => {
      var _, E;
      return (E = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : E.call(_, { when: "always" });
    });
  }, [ne, w]), Ne = L((_, E, J) => {
    const ee = ar(pe, _);
    if (!ee) return;
    const ae = `n${ve.current++}`, re = tu(w, E, J);
    ne({ ...w, nodes: [...w.nodes, nn(ee, ae, re.x, re.y)] }), we([ae]), F([]);
  }, [pe, ne, w, we]), Qt = L((_) => {
    const E = ve.current - 1;
    Ne(_, 80 + E % 3 * 190, 80 + Math.floor(E / 3) * 130);
  }, [Ne]), nr = L((_, E) => {
    const J = w.nodes.find((Ze) => Ze.id === _), ee = w.nodes.find((Ze) => Ze.id === E);
    if (!J || !ee)
      return r.warning("连线失败：端点不在画布上"), null;
    const ae = ar(pe, J.type), re = ar(pe, ee.type);
    if (!ae || !re) return null;
    let De = J, ye = ee, de = yt(ae, re);
    if (!de) {
      const Ze = yt(re, ae);
      if (!Ze)
        return r.warning(`端口类型不兼容：${ae.name} → ${re.name}`), null;
      De = ee, ye = J, de = Ze;
    }
    const Se = Sv(w, {
      source: De.id,
      sourcePort: de.sourcePort,
      target: ye.id,
      targetPort: de.targetPort
    }, pe);
    return Se.issue ? (r.warning(`${Se.issue.code}: ${Se.issue.message}`), F((Ze) => [...Ze, Se.issue]), null) : Se.definition === w ? (r.info("这条连线已经存在"), null) : (ne(Se.definition), de);
  }, [pe, ne, w, r]), Yt = L(() => {
    const _ = ll(w, pe, new Set(o));
    F(_), _.length === 0 ? r.success("本地校验通过（发布时服务端仍会复核）") : (r.warning(`发现 ${_.length} 个问题，见属性抽屉定位列表`), W(!0));
  }, [w, pe, o, r]), Fr = L((_) => {
    ne(an(w, _)), B.includes(_) && we(B.filter((E) => E !== _));
  }, [ne, w, we, B]), Jt = L((_) => {
    const E = w.nodes.find((re) => re.id === _);
    if (!E) return;
    const J = ar(pe, E.type);
    if (!J) return;
    const ee = `n${ve.current++}`, ae = tu(w, E.x + 40, E.y + 40);
    ne({ ...w, nodes: [
      ...w.nodes,
      { ...nn(J, ee, ae.x, ae.y), config: { ...E.config } }
    ] }), we([ee]);
  }, [pe, ne, w, we]), zr = L((_) => {
    const E = w.edges.findIndex((J) => `e:${J.source}:${J.sourcePort}>${J.target}:${J.targetPort}` === _);
    E >= 0 && ne(sn(w, E));
  }, [ne, w]), Xt = L((_, E) => {
    const J = w.nodes.find((de) => de.id === E.source), ee = w.nodes.find((de) => de.id === E.target), ae = J && ar(pe, J.type), re = ee && ar(pe, ee.type);
    if (!ae || !re) {
      r.warning("连线失败：端点不在画布上");
      return;
    }
    let De = E;
    const ye = yt(ae, re);
    if (ye)
      De = { ...E, sourcePort: ye.sourcePort, targetPort: ye.targetPort };
    else {
      const de = yt(re, ae);
      if (!de) {
        r.warning("端口类型不兼容，连线未修改");
        return;
      }
      De = {
        source: E.target,
        sourcePort: de.sourcePort,
        target: E.source,
        targetPort: de.targetPort
      };
    }
    if (w.edges.some((de, Se) => Se !== _ && kp(de, De))) {
      r.info("这条连线已经存在");
      return;
    }
    ne({
      ...w,
      edges: w.edges.map((de, Se) => Se === _ ? De : de)
    });
  }, [pe, ne, w, r]), Qr = L(() => {
    if (B.length < 2) return;
    const _ = w.nodes.find((E) => E.id === R);
    _ && ne(on(
      w,
      Object.fromEntries(B.map((E) => [E, { x: _.x, y: _.y }]))
    ));
  }, [ne, w, R, B]), Zt = L(() => {
    const _ = {
      ...w,
      trigger: he.current,
      resourceReferences: w.resourceReferences ?? [],
      layout: { ...w.layout, lookbackDays: g }
    }, E = URL.createObjectURL(new Blob(
      [JSON.stringify(_, null, 2)],
      { type: "application/json" }
    )), J = document.createElement("a");
    J.href = E, J.download = `${w.workflowId || "workflow"}.json`, J.click(), URL.revokeObjectURL(E), r.success("设计图 JSON 已导出");
  }, [g, w, r]), pt = L(async (_) => {
    if (_)
      try {
        const E = bp(fl(JSON.parse(await _.text())));
        he.current = E.trigger, $(E), T.current = [], H.current = [], q((J) => J + 1), y(Number(E.layout.lookbackDays ?? 1) || 1), we([]), Y(null), F([]), X(!0), r.success("设计图已导入，请检查后保存");
      } catch (E) {
        r.error(`图导入失败: ${E instanceof Error ? E.message : String(E)}`);
      }
  }, [r, we]);
  return v ? /* @__PURE__ */ f(qp, { tip: "加载节点描述与资源…" }) : /* @__PURE__ */ S("div", { className: "industrial-designer", children: [
    t,
    /* @__PURE__ */ S(tI, { className: "industrial-header", children: [
      /* @__PURE__ */ S("div", { className: "industrial-title", children: [
        /* @__PURE__ */ f(z.Text, { strong: !0, children: "Industrial Workflow" }),
        /* @__PURE__ */ f(z.Text, { type: "secondary", children: w.name || w.workflowId }),
        P && /* @__PURE__ */ f(Xe, { color: "orange", children: "未保存" }),
        Ee && /* @__PURE__ */ f(Xe, { color: Ee.error ? "error" : "success", children: Ee.status })
      ] }),
      /* @__PURE__ */ S("div", { className: "industrial-toolbar", children: [
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "toggle-library",
            "aria-expanded": oe,
            onClick: () => j((_) => !_),
            children: oe ? "收起节点库" : "节点库"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "toggle-properties",
            onClick: () => W((_) => !_),
            children: "属性"
          }
        ),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "open-trigger", onClick: () => ur(!0), children: "触发器" }),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "open-backfill-preview",
            onClick: () => ze(!0),
            children: "补采预览"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-undo",
            disabled: T.current.length === 0,
            onClick: ke,
            children: "撤销"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-redo",
            disabled: H.current.length === 0,
            onClick: tr,
            children: "重做"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-align",
            disabled: B.length < 2,
            title: "把选中节点的左边缘对齐到第一个选中节点",
            onClick: Qr,
            children: "左对齐"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-locate-failure",
            disabled: !(Ee != null && Ee.nodes.some((_) => !!_.error || /fail|error|interrupted/i.test(_.status ?? ""))),
            onClick: cr,
            children: "定位失败节点"
          }
        ),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-auto-layout", onClick: Ye, children: "自动布局" }),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-export", onClick: Zt, children: "导出图" }),
        /* @__PURE__ */ f(M, { size: "small", "data-testid": "designer-import", onClick: () => {
          var _;
          return (_ = qe.current) == null ? void 0 : _.click();
        }, children: "导入图" }),
        /* @__PURE__ */ f(
          "input",
          {
            ref: qe,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            "data-testid": "designer-import-file",
            onChange: (_) => {
              var E;
              pt((E = _.target.files) == null ? void 0 : E[0]), _.target.value = "";
            }
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-fit",
            title: "缩放并容纳所有节点",
            onClick: () => {
              var _, E;
              return (E = (_ = Q.current) == null ? void 0 : _.fitView) == null ? void 0 : E.call(_, { when: "always" });
            },
            children: "适应画布"
          }
        ),
        /* @__PURE__ */ f(
          M,
          {
            size: "small",
            "data-testid": "designer-center",
            title: "保持当前缩放并把画布居中",
            onClick: () => {
              var _, E;
              return (E = (_ = Q.current) == null ? void 0 : _.fitCenter) == null ? void 0 : E.call(_);
            },
            children: "居中"
          }
        ),
        /* @__PURE__ */ f("span", { className: "industrial-toolbar-divider" }),
        /* @__PURE__ */ S(V, { size: 4, children: [
          /* @__PURE__ */ f(M, { size: "small", loading: Z, onClick: () => void lr(), children: "保存" }),
          /* @__PURE__ */ f(M, { size: "small", onClick: Yt, children: "校验" }),
          /* @__PURE__ */ f(M, { size: "small", loading: Z, onClick: () => void Ir(), children: "发布" }),
          /* @__PURE__ */ f(M, { size: "small", type: "primary", loading: Z, onClick: () => void ue(), children: "运行" })
        ] }),
        /* @__PURE__ */ S(
          "select",
          {
            className: "industrial-resource-select",
            "aria-label": "运行资源",
            value: d,
            onChange: (_) => p(_.target.value),
            children: [
              /* @__PURE__ */ f("option", { value: "", children: "运行资源" }),
              o.map((_) => /* @__PURE__ */ f("option", { value: _, children: _ }, _))
            ]
          }
        ),
        /* @__PURE__ */ f(
          st,
          {
            className: "industrial-backfill-input",
            size: "small",
            min: 1,
            max: 365,
            value: g,
            onChange: (_) => {
              y(Number(_) || 1), X(!0);
            },
            addonBefore: "补采"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(nI, { className: `industrial-body${oe ? "" : " industrial-body--collapsed"}`, children: [
      oe ? /* @__PURE__ */ S("aside", { className: "industrial-palette", children: [
        s.length > 0 && /* @__PURE__ */ f(
          Ie,
          {
            className: "industrial-workflow-select",
            size: "small",
            value: w.workflowId,
            placeholder: "选择工作流",
            onChange: (_) => void Ke(_),
            options: s.map((_) => ({ value: _.workflowId, label: _.name }))
          }
        ),
        /* @__PURE__ */ f(qv, { descriptors: n, loading: !1, onAdd: Qt })
      ] }) : /* @__PURE__ */ f("div", { className: "industrial-palette-rail", children: /* @__PURE__ */ f(M, { type: "text", size: "small", onClick: () => j(!0), children: "节点库" }) }),
      /* @__PURE__ */ S("section", { className: "industrial-center", children: [
        A.length > 0 && /* @__PURE__ */ f(
          Me,
          {
            type: "warning",
            showIcon: !0,
            style: { marginBottom: 8 },
            message: "部分设计器数据未加载",
            description: A.join("；")
          }
        ),
        /* @__PURE__ */ f(
          Cv,
          {
            definition: w,
            catalog: pe,
            selectedId: R,
            selectedIds: B,
            execution: Ee,
            onSelect: (_) => we(_ ? [_] : []),
            onDropNode: Ne,
            onCreateEdge: nr,
            onPositions: (_) => ne(on(w, _)),
            onSelectIds: (_) => we(_),
            onGraphReady: (_) => {
              Q.current = _;
            },
            onSelectEdge: (_) => Y(_),
            onDeleteNodeById: Fr,
            onDuplicateNode: Jt,
            onDeleteEdgeById: zr
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ S(
      gv,
      {
        className: "industrial-properties-drawer",
        title: "节点属性",
        placement: "right",
        width: 420,
        open: le,
        mask: !1,
        getContainer: !1,
        onClose: () => W(!1),
        children: [
          Ee && /* @__PURE__ */ f(
            Me,
            {
              style: { marginBottom: 12 },
              type: Ee.error ? "error" : "success",
              showIcon: !0,
              message: `执行状态: ${Ee.status}`,
              description: /* @__PURE__ */ S(V, { direction: "vertical", size: 8, style: { width: "100%" }, children: [
                Ee.error && /* @__PURE__ */ f("span", { children: Ee.error }),
                Ee.executed.length > 0 && /* @__PURE__ */ S("span", { children: [
                  "已执行节点: ",
                  Ee.executed.join(", ")
                ] }),
                Ee.nodes.length > 0 && /* @__PURE__ */ f(
                  $e,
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
                        render: (_, E) => E.error ?? (E.samples.length > 0 ? E.samples.join(", ") : "—")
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
              node: je,
              descriptor: je ? ar(pe, je.type) ?? null : null,
              nodes: w.nodes,
              edges: w.edges,
              catalog: pe,
              resources: c,
              issues: U,
              onApplyConfig: (_) => {
                R && ne(Rv(w, R, _));
              },
              onDeleteNode: () => {
                R && ne(an(w, R)), we([]);
              },
              onDeleteEdge: (_) => ne(sn(w, _)),
              onCreateEdge: (_, E) => void nr(_, E),
              onUpdateEdge: Xt,
              onCreateResource: () => {
                var _;
                return (_ = e.navigate) == null ? void 0 : _.call(e, "/industrial/resources");
              },
              selectedEdgeId: N,
              sampleLines: je ? Lr[String(((se = je.config) == null ? void 0 : se.resourceId) ?? ((Be = je.config) == null ? void 0 : Be.targetResourceId) ?? "")] ?? [] : [],
              onSelectNode: (_) => we([_])
            }
          )
        ]
      }
    ),
    jr && /* @__PURE__ */ f(
      ry,
      {
        open: jr,
        onClose: () => ur(!1),
        trigger: w.trigger,
        resourceIds: o,
        workflowId: w.workflowId,
        ctx: e,
        onSave: (_) => {
          he.current = _, ne({ ...w, trigger: _ });
        }
      }
    ),
    wr && /* @__PURE__ */ f(
      ny,
      {
        open: wr,
        onClose: () => ze(!1),
        ctx: e,
        workflowId: w.workflowId,
        resourceId: d,
        lookbackDays: g
      }
    )
  ] });
}
function iI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(!1), [i, o] = C(""), [u, c] = C(null), [l, d] = C(!1), p = L(async () => {
    try {
      n(Dp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/workflows")));
    } catch (v) {
      c(v instanceof Error ? v.message : String(v));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    p();
  }, [p]);
  const g = L(async () => {
    var m;
    const v = i.trim();
    if (!v) {
      c("请输入工作流名称");
      return;
    }
    d(!0), c(null);
    try {
      const k = `workflow-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`;
      await r.hubCommand("industrial/save-workflow", {
        ...Ct(k),
        name: v,
        layout: { lookbackDays: 1 }
      }), s(!1), o(""), await p(), (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(k)}`);
    } catch (A) {
      c(A instanceof Error ? A.message : String(A));
    } finally {
      d(!1);
    }
  }, [r, p, i]), y = L((v) => {
    var m;
    (m = r.navigate) == null || m.call(r, `/industrial/designer?workflowId=${encodeURIComponent(v)}`);
  }, [r]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集工作流" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: () => s(!0), children: "新建工作流" })
    ] }),
    u && /* @__PURE__ */ f(z.Text, { type: "danger", children: u }),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "workflowId",
        dataSource: t,
        pagination: !1,
        columns: [
          {
            title: "ID",
            dataIndex: "workflowId",
            render: (v) => /* @__PURE__ */ f(M, { type: "link", style: { padding: 0 }, onClick: () => y(v), children: v })
          },
          { title: "名称", dataIndex: "name" },
          { title: "版本", dataIndex: "version" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: a,
        title: "新建采集工作流",
        okText: "创建",
        cancelText: "取消",
        confirmLoading: l,
        onCancel: () => s(!1),
        onOk: () => void g(),
        children: /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(z.Text, { children: "输入名称后会生成唯一 ID，并直接进入设计器。" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "工作流名称",
              placeholder: "例如：每日设备数据采集",
              value: i,
              onChange: (v) => o(v.target.value ?? "")
            }
          ),
          u && /* @__PURE__ */ f(z.Text, { type: "danger", children: u })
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
}, sI = [
  { value: "filesystem.local", label: "本地目录" },
  { value: "filesystem.unc", label: "Windows UNC 共享" },
  { value: "ftp", label: "FTP 服务器" },
  { value: "sqlserver", label: "SQL Server" },
  { value: "postgresql", label: "PostgreSQL" },
  { value: "mysql", label: "MySQL" },
  { value: "sqlite", label: "SQLite" }
], It = {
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
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(Yr), [l, d] = C(!1), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const [b, R, N] = await Promise.all([
        r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"),
        r.hubQuery("industrial/credentials"),
        r.hubQuery("industrial/resource-tests")
      ]);
      n(Vv(b)), s(Mp(R)), o(Hv(N));
    } catch (b) {
      g(b instanceof Error ? b.message : String(b));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    m();
  }, [m]);
  const A = L((b) => {
    const R = (...N) => {
      for (const Y of N) {
        const U = b.config[Y];
        if (U != null && String(U).trim()) return String(U);
      }
      return "";
    };
    c({
      id: b.id,
      name: b.name,
      type: b.type,
      provider: It[b.type] ?? b.provider,
      root: R("root", "path"),
      host: R("server", "host", "dataSource", "data_source"),
      database: R("database", "initialCatalog", "initial_catalog", "path"),
      port: R("port"),
      table: R("table"),
      credentialId: b.credentialId ?? "",
      enabled: b.enabled,
      config: b.config
    }), d(!0);
  }, []), k = L(async () => {
    const b = u.id.trim();
    if (!b) {
      g("请输入资源 ID");
      return;
    }
    v(!0), g(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: b,
        name: u.name || b,
        type: u.type,
        provider: It[u.type] ?? "manual",
        config: oI(u),
        // An empty Select is an explicit unbind: null is sent, not omitted.
        credentialId: u.credentialId || null,
        enabled: u.enabled
      }), o((R) => R.filter((N) => N.resourceId !== b)), d(!1), c(Yr), await m();
    } catch (R) {
      g(R instanceof Error ? R.message : String(R));
    } finally {
      v(!1);
    }
  }, [r, u, m]), w = L(async (b) => {
    g(null);
    try {
      await r.hubCommand("industrial/test-resource", { id: b });
    } catch (R) {
      g(R instanceof Error ? R.message : String(R));
    }
    await m();
  }, [r, m]), $ = L(async (b) => {
    g(null);
    try {
      await r.hubCommand("industrial/delete-resource", { id: b }), await m();
    } catch (R) {
      g(R instanceof Error ? R.message : String(R));
    }
  }, [r, m]), B = new Map(i.map((b) => [b.resourceId, b]));
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "数据源与目标" }),
      /* @__PURE__ */ S(V, { children: [
        /* @__PURE__ */ f(M, { onClick: () => {
          var b;
          return (b = r.navigate) == null ? void 0 : b.call(r, "/industrial/designer");
        }, children: "返回设计器" }),
        /* @__PURE__ */ f(M, { type: "primary", onClick: () => {
          const b = _p[Yr.type] ?? {};
          c({ ...Yr, ...b, provider: It[Yr.type] ?? "manual" }), d(!0);
        }, children: "新建资源" })
      ] })
    ] }),
    p && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: p }),
    /* @__PURE__ */ f(
      $e,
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
            render: (b, R) => {
              const N = B.get(R.id);
              return N ? /* @__PURE__ */ f(z.Text, { type: N.ok ? "success" : "danger", children: N.detail }) : "未测试";
            }
          },
          {
            title: "操作",
            key: "actions",
            render: (b, R) => /* @__PURE__ */ S(V, { size: 4, children: [
              /* @__PURE__ */ f(M, { size: "small", onClick: () => void w(R.id), children: "测试连接" }),
              /* @__PURE__ */ f(M, { size: "small", onClick: () => A(R), children: "编辑" }),
              /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void $(R.id), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: l,
        title: u.id ? "编辑资源" : "新建资源",
        okText: "保存资源",
        cancelText: "取消",
        confirmLoading: y,
        onCancel: () => d(!1),
        onOk: () => void k(),
        children: /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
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
          /* @__PURE__ */ f(z.Text, { children: "资源类型" }),
          /* @__PURE__ */ f(V, { wrap: !0, children: sI.map((b) => /* @__PURE__ */ f(
            M,
            {
              size: "small",
              type: u.type === b.value ? "primary" : "default",
              onClick: () => {
                const R = _p[b.value] ?? {};
                c({
                  ...u,
                  type: b.value,
                  provider: It[b.value] ?? "manual",
                  root: "",
                  host: "",
                  database: "",
                  port: "",
                  table: "",
                  ...R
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
          u.type === "ftp" && /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "FTP 主机",
                placeholder: "FTP 服务器地址",
                value: u.host,
                onChange: (b) => c({ ...u, host: b.target.value })
              }
            ),
            /* @__PURE__ */ S(V, { children: [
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
              Ie,
              {
                "aria-label": "FTP 加密方式",
                placeholder: "加密方式",
                value: u.config.encryption ?? "explicit",
                onChange: (b) => {
                  const R = b === "implicit" && (!u.port || u.port === "21") ? "990" : b !== "implicit" && u.port === "990" ? "21" : u.port;
                  c({
                    ...u,
                    port: R,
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
            /* @__PURE__ */ f(z.Text, { type: "secondary", children: "允许无效证书仅用于受控测试环境。" })
          ] }),
          (u.type === "sqlserver" || u.type === "postgresql" || u.type === "mysql") && /* @__PURE__ */ S(V, { children: [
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
            Ie,
            {
              "aria-label": "凭证",
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: u.credentialId || void 0,
              options: a.map((b) => ({ value: b.id, label: b.name })),
              onChange: (b) => c({ ...u, credentialId: b ?? "" })
            }
          ),
          /* @__PURE__ */ S(V, { children: [
            /* @__PURE__ */ f(
              Gr,
              {
                "aria-label": "启用资源",
                checked: u.enabled,
                onChange: (b) => c({ ...u, enabled: b })
              }
            ),
            /* @__PURE__ */ f(z.Text, { children: "启用" })
          ] })
        ] })
      }
    )
  ] });
}
const nu = ["username-password", "domain-account", "api-token"];
function lI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C(nu), [i, o] = C(!1), [u, c] = C(""), [l, d] = C(""), [p, g] = C(nu[0]), [y, v] = C(""), [m, A] = C(""), [k, w] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(!1), [U, F] = C(null), [Z, te] = C(!1), oe = L(async () => {
    try {
      n(Mp(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/credentials")));
      const q = await r.hubQuery("industrial/credential-types"), T = Array.isArray(q) ? q : Array.isArray(q == null ? void 0 : q.data) ? q.data : [];
      T.length && s(T.map((H) => H.kind));
    } catch (q) {
      F(q instanceof Error ? q.message : String(q));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    oe();
  }, [oe]);
  const j = L(() => {
    c(""), d(""), g(nu[0]), v(""), A(""), w(""), B(""), R(""), Y(!1), F(null);
  }, []), le = L(() => {
    j(), o(!0);
  }, [j]), W = L((q) => {
    j(), c(q.id), d(q.name), a.includes(q.kind) && g(q.kind), Y(!0), o(!0);
  }, [a, j]), P = L(() => b.trim() ? b.trim() : p === "api-token" ? $.trim() ? JSON.stringify({ token: $.trim() }) : null : !y.trim() || !m.trim() ? null : JSON.stringify(p === "domain-account" ? { username: y.trim(), password: m.trim(), domain: k.trim() } : { username: y.trim(), password: m.trim() }), [k, p, m, b, $, y]), X = L(async () => {
    if (!u.trim()) {
      F("请输入凭证 ID");
      return;
    }
    const q = P();
    if (!q) {
      F("请填写凭证字段，或在高级内容中提供凭证");
      return;
    }
    te(!0), F(null);
    try {
      N ? await r.hubCommand("industrial/rotate-credential", { id: u, secret: q }) : await r.hubCommand("industrial/save-credential", { id: u, name: l || u, kind: p, secret: q }), o(!1), await oe();
    } catch (T) {
      F(T instanceof Error ? T.message : String(T));
    } finally {
      te(!1);
    }
  }, [P, r, u, p, oe, l, N, b]), O = L(async (q) => {
    F(null);
    try {
      await r.hubCommand("industrial/delete-credential", { id: q.id }), await oe();
    } catch (T) {
      F(T instanceof Error ? T.message : String(T));
    }
  }, [r, oe]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "凭证" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: le, children: "新建凭证" })
    ] }),
    U && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: U }),
    /* @__PURE__ */ f(
      $e,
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
            render: (q, T) => /* @__PURE__ */ S(V, { children: [
              /* @__PURE__ */ f(M, { size: "small", onClick: () => W(T), children: "轮换" }),
              /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void O(T), children: "删除" })
            ] })
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: i,
        title: N ? "轮换凭证" : "新建凭证",
        okText: N ? "轮换" : "保存凭证",
        cancelText: "取消",
        confirmLoading: Z,
        onCancel: () => o(!1),
        onOk: () => void X(),
        children: /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证 ID",
              placeholder: "凭证 ID",
              value: u,
              disabled: N,
              onChange: (q) => c(q.target.value)
            }
          ),
          !N && /* @__PURE__ */ f(
            G,
            {
              "aria-label": "凭证名称",
              placeholder: "显示名称",
              value: l,
              onChange: (q) => d(q.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "凭证类型",
              style: { width: "100%" },
              value: p,
              onChange: (q) => g(q),
              options: a.map((q) => ({ value: q, label: q }))
            }
          ),
          p === "api-token" ? /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "令牌",
              placeholder: "令牌",
              value: $,
              onChange: (q) => B(q.target.value)
            }
          ) : /* @__PURE__ */ S(xr, { children: [
            /* @__PURE__ */ f(
              G,
              {
                "aria-label": "用户名",
                placeholder: "用户名",
                value: y,
                onChange: (q) => v(q.target.value)
              }
            ),
            /* @__PURE__ */ f(
              G.Password,
              {
                "aria-label": "密码",
                placeholder: "密码",
                value: m,
                onChange: (q) => A(q.target.value)
              }
            ),
            p === "domain-account" && /* @__PURE__ */ f(
              G,
              {
                "aria-label": "域",
                placeholder: "域（可选）",
                value: k,
                onChange: (q) => w(q.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ f(
            G.Password,
            {
              "aria-label": "凭证内容",
              placeholder: "高级：直接提供凭证内容（优先）",
              value: b,
              onChange: (q) => R(q.target.value)
            }
          ),
          U && /* @__PURE__ */ f(z.Text, { type: "danger", children: U })
        ] })
      }
    )
  ] });
}
const cI = 20;
function Mu({ page: e, hasNext: r, onPage: t }) {
  return /* @__PURE__ */ S(V, { size: 8, children: [
    /* @__PURE__ */ f(M, { size: "small", disabled: e === 0, onClick: () => t(e - 1), children: "上一页" }),
    /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
      "第 ",
      e + 1,
      " 页"
    ] }),
    /* @__PURE__ */ f(
      M,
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
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(() => new URLSearchParams(window.location.search).get("workflowId") ?? ""), [u, c] = C(0), [l, d] = C(null), [p, g] = C(null), [y, v] = C(!1), m = L(async () => {
    try {
      const k = $u((e == null ? void 0 : e.query) ?? "industrial/execution-center", u), w = Jv(await r.hubQuery(k));
      n(w.runs), s(w.deliveries);
    } catch (k) {
      d(k instanceof Error ? k.message : String(k));
    }
  }, [e == null ? void 0 : e.query, r, u]);
  Re(() => {
    m();
  }, [m]);
  const A = L(async (k) => {
    v(!0), d(null), g(null);
    try {
      await r.hubCommand("industrial/retry-failed", {
        deliveryId: k.id,
        targetId: k.targetId
      }), g(`已提交目标 ${k.targetId} 的重试`), await m();
    } catch (w) {
      d(w instanceof Error ? w.message : String(w));
    } finally {
      v(!1);
    }
  }, [r, m]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "执行记录" }),
    /* @__PURE__ */ f(
      Mu,
      {
        page: u,
        hasNext: t.length > 0 || a.length > 0,
        onPage: c
      }
    ),
    l && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: l }),
    p && /* @__PURE__ */ f(Me, { type: "success", showIcon: !0, message: p }),
    i && /* @__PURE__ */ S(V, { children: [
      /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
        "来自采集配置：仅显示工作流 ",
        i,
        " 的运行"
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => o(""), children: "显示全部运行" })
    ] }),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: i ? t.filter((k) => k.workflowId === i) : t,
        pagination: !1,
        title: () => "采集运行",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "工作流", dataIndex: "workflowId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(Xe, { color: wp(k), children: k }) },
          { title: "开始", dataIndex: "startedAt" },
          { title: "结束", dataIndex: "finishedAt", render: (k) => k ?? "—" },
          { title: "错误", dataIndex: "error", render: (k) => k ?? "—" }
        ]
      }
    ),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: a,
        pagination: !1,
        title: () => "交付目标",
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件 ID", dataIndex: "collectionFileId" },
          { title: "目标", dataIndex: "targetId" },
          { title: "状态", dataIndex: "status", render: (k) => /* @__PURE__ */ f(Xe, { color: wp(k), children: k }) },
          { title: "记录数", dataIndex: "records" },
          { title: "尝试次数", dataIndex: "attempts" },
          {
            title: "原因与下一步",
            key: "diagnosis",
            render: (k, w) => w.diagnosis ? /* @__PURE__ */ S(V, { direction: "vertical", size: 0, children: [
              /* @__PURE__ */ f(z.Text, { children: w.diagnosis.message }),
              /* @__PURE__ */ f(z.Text, { type: "secondary", children: w.diagnosis.action })
            ] }) : w.error ?? "—"
          },
          {
            title: "操作",
            key: "actions",
            render: (k, w) => /* @__PURE__ */ S(V, { size: 4, children: [
              /* @__PURE__ */ f(
                M,
                {
                  size: "small",
                  disabled: !w.runId || !w.collectionFileId,
                  onClick: () => {
                    const $ = new URLSearchParams({
                      runId: w.runId,
                      fileId: w.collectionFileId
                    });
                    window.location.href = `/industrial/files?${$.toString()}`;
                  },
                  children: "查看文件"
                }
              ),
              /* @__PURE__ */ f(
                M,
                {
                  size: "small",
                  disabled: y || w.status !== "Failed" && w.status !== "Interrupted",
                  onClick: () => void A(w),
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
  const [t, n] = C([]), [a, s] = C(0), [i, o] = C(() => {
    const y = new URLSearchParams(window.location.search);
    return { runId: y.get("runId") ?? "", fileId: y.get("fileId") ?? "" };
  }), [u, c] = C(null), l = L(async () => {
    try {
      n(Yv(await r.hubQuery(
        $u((e == null ? void 0 : e.query) ?? "industrial/file-details", a)
      )));
    } catch (y) {
      c(y instanceof Error ? y.message : String(y));
    }
  }, [e == null ? void 0 : e.query, r, a]);
  Re(() => {
    l();
  }, [l]);
  const d = t.filter((y) => (!i.runId || y.runId === i.runId) && (!i.fileId || y.id === i.fileId)), p = !!(i.runId || i.fileId), g = (y) => /* @__PURE__ */ f(
    $e,
    {
      rowKey: "id",
      dataSource: y.deliveries,
      pagination: !1,
      size: "small",
      columns: [
        { title: "目标", dataIndex: "targetId" },
        { title: "状态", dataIndex: "status", render: (v) => /* @__PURE__ */ f(Xe, { children: v }) },
        { title: "记录", dataIndex: "records" },
        {
          title: "接受/拒绝/警告",
          key: "counts",
          render: (v, m) => `${m.accepted} / ${m.rejected} / ${m.warnings}`
        },
        {
          title: "原因与下一步",
          key: "diagnosis",
          render: (v, m) => m.diagnosis ? /* @__PURE__ */ S(V, { direction: "vertical", size: 0, children: [
            /* @__PURE__ */ f(z.Text, { children: m.diagnosis.message }),
            /* @__PURE__ */ f(z.Text, { type: "secondary", children: m.diagnosis.action }),
            m.error && /* @__PURE__ */ f(z.Text, { type: "secondary", children: m.error })
          ] }) : m.error ?? "—"
        }
      ]
    }
  );
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件处理详情" }),
    /* @__PURE__ */ f(Mu, { page: a, hasNext: t.length > 0, onPage: s }),
    u && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: u }),
    p && /* @__PURE__ */ S(V, { children: [
      /* @__PURE__ */ f(z.Text, { type: "secondary", children: "来自执行记录：仅显示当前页中的指定文件" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => o({ runId: "", fileId: "" }), children: "显示全部文件" })
    ] }),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: d,
        pagination: !1,
        expandable: { expandedRowRender: g },
        columns: [
          { title: "运行 ID", dataIndex: "runId" },
          { title: "文件", dataIndex: "path" },
          { title: "源日期", dataIndex: "sourceDate" },
          { title: "状态", dataIndex: "status" },
          { title: "大小", dataIndex: "length", render: (y) => `${y} B` },
          {
            title: "目标数",
            key: "targets",
            render: (y, v) => v.deliveries.length
          }
        ]
      }
    )
  ] });
}
const au = (e) => {
  const r = Fe(e);
  return Array.isArray(r) ? r : [];
}, hI = () => `machine-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 12) : Date.now().toString(36)}`;
function pI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C(null), [l, d] = C(""), [p, g] = C(""), [y, v] = C(), [m, A] = C(""), [k, w] = C(!0), [$, B] = C(() => new URLSearchParams(window.location.search).get("machineId") ?? ""), [b, R] = C(null), N = L(async () => {
    try {
      n(au(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/machines"))), s(au(await r.hubQuery("industrial/resources"))), o(au(await r.hubQuery("industrial/credentials")));
    } catch (j) {
      R(j instanceof Error ? j.message : String(j));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    N();
  }, [N]);
  const Y = L(() => {
    c({ id: hI(), name: "", endpoint: "", credentialId: null, enabled: !0, group: "" }), d(""), g(""), v(void 0), A(""), w(!0), R(null);
  }, []), U = L((j) => {
    c(j), d(j.name), g(j.endpoint), v(j.credentialId ?? void 0), A(j.group ?? ""), w(j.enabled), R(null);
  }, []), F = L(async () => {
    if (u) {
      if (!l.trim()) {
        R("请输入设备名称");
        return;
      }
      R(null);
      try {
        await r.hubCommand("industrial/save-machine", {
          id: u.id,
          name: l.trim(),
          endpoint: p.trim(),
          credentialId: y ?? null,
          enabled: k,
          group: m.trim() || null
        }), c(null), await N();
      } catch (j) {
        R(j instanceof Error ? j.message : String(j));
      }
    }
  }, [r, y, u, p, k, m, N, l]), Z = L(async (j) => {
    R(null);
    try {
      await r.hubCommand("industrial/delete-machine", { id: j.id }), await N();
    } catch (le) {
      R(le instanceof Error ? le.message : String(le));
    }
  }, [r, N]), te = L(async (j, le) => {
    R(null);
    try {
      await r.hubCommand("industrial/save-machine", {
        id: j.id,
        name: j.name,
        endpoint: j.endpoint,
        credentialId: j.credentialId,
        enabled: le
      }), await N();
    } catch (W) {
      R(W instanceof Error ? W.message : String(W));
    }
  }, [r, N]), oe = L(async (j, le) => {
    R(null);
    try {
      await r.hubCommand("industrial/save-resource", {
        id: j.id,
        machineId: le || null
      }), await N();
    } catch (W) {
      R(W instanceof Error ? W.message : String(W));
    }
  }, [r, N]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "设备与资源" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: Y, children: "新增设备" })
    ] }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "设备地址是台账属性；实际连接由数据源资源配置决定。绑定凭证供需要认证的数据源引用。" }),
    b && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: b }),
    $ && /* @__PURE__ */ S(V, { children: [
      /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
        "来自采集配置：定位设备 ",
        $
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => B(""), children: "显示全部设备" })
    ] }),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: $ ? t.filter((j) => j.id === $) : t,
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
              var le;
              return ((le = i.find((W) => W.id === j)) == null ? void 0 : le.name) ?? "—";
            }
          },
          {
            title: "启用",
            dataIndex: "enabled",
            render: (j, le) => /* @__PURE__ */ f(
              Gr,
              {
                "aria-label": `设备 ${le.name} 启用`,
                checked: j,
                onChange: (W) => void te(le, W)
              }
            )
          },
          { title: "操作", key: "actions", render: (j, le) => /* @__PURE__ */ S(V, { children: [
            /* @__PURE__ */ f(M, { size: "small", onClick: () => U(le), children: "编辑" }),
            /* @__PURE__ */ f(
              M,
              {
                size: "small",
                onClick: () => {
                  window.location.href = `/industrial/bindings?machineId=${encodeURIComponent(le.id)}`;
                },
                children: "采集配置"
              }
            ),
            /* @__PURE__ */ f(M, { size: "small", danger: !0, onClick: () => void Z(le), children: "删除" })
          ] }) }
        ]
      }
    ),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "资源归属" }),
    /* @__PURE__ */ f(
      $e,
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
            render: (j, le) => /* @__PURE__ */ f(
              Ie,
              {
                "aria-label": `资源 ${le.name} 的设备`,
                style: { width: 220 },
                value: le.machineId ?? void 0,
                allowClear: !0,
                onChange: (W) => void oe(le, W ?? ""),
                options: t.map((W) => ({ value: W.id, label: W.name }))
              }
            )
          }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: u !== null,
        title: u != null && u.name ? "编辑设备" : "新增设备",
        okText: "保存设备",
        cancelText: "取消",
        onCancel: () => c(null),
        onOk: () => void F(),
        children: /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备名称",
              placeholder: "设备名称",
              value: l,
              onChange: (j) => d(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备分组",
              placeholder: "分组，例如 A车间 / 生产线1",
              value: m,
              onChange: (j) => A(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "设备地址",
              placeholder: "台账地址 / IP",
              value: p,
              onChange: (j) => g(j.target.value)
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "设备凭证",
              style: { width: "100%" },
              allowClear: !0,
              placeholder: "凭证（可选）",
              value: y,
              onChange: (j) => v(j),
              options: i.map((j) => ({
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
const gI = ["filesystem.local", "filesystem.unc"], vI = ["sink.sqlite", "sink.sqlserver", "sink.postgresql", "sink.mysql"];
function yI({ block: e, ctx: r }) {
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C(""), [u, c] = C(""), [l, d] = C("csv"), [p, g] = C([]), [y, v] = C(null), [m, A] = C(!1);
  Re(() => {
    (async () => {
      try {
        n(Op(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/resources"))), s(Ap(await r.hubQuery((e == null ? void 0 : e.nodesQuery) ?? "industrial/nodes")));
      } catch (b) {
        v(b instanceof Error ? b.message : String(b));
      }
    })();
  }, [e == null ? void 0 : e.nodesQuery, e == null ? void 0 : e.query, r]);
  const k = t.filter((b) => gI.includes(b.type)), w = t.filter((b) => vI.some((R) => b.type === R.split(".")[1])), $ = Er(
    () => new Map(a.map((b) => [b.nodeTypeId, b])),
    [a]
  ), B = L(async () => {
    var b;
    if (!i.trim()) {
      v("请输入任务名称");
      return;
    }
    if (!u) {
      v("请选择数据来源");
      return;
    }
    if (p.length === 0) {
      v("请至少选择一个目标");
      return;
    }
    A(!0), v(null);
    try {
      const N = `quick-${typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID().replace(/-/g, "").slice(0, 10) : Date.now().toString(36)}`, U = `industrial.${t.find((P) => P.id === u).type}`, F = `industrial.reader.${l}`, Z = (P, X, O, q, T) => ({ id: P, type: X, config: T, x: O, y: q }), te = (P, X) => {
        var T, H;
        const O = $.get(j[P]), q = $.get(j[X]);
        return {
          source: P,
          sourcePort: ((T = O.outputs[0]) == null ? void 0 : T.name) ?? "output",
          target: X,
          targetPort: ((H = q.inputs[0]) == null ? void 0 : H.name) ?? "input"
        };
      }, oe = [
        Z("src", U, 80, 120, { resourceId: u }),
        Z("read", F, 280, 120, {}),
        ...p.map((P, X) => Z(
          `sink${X + 1}`,
          `industrial.sink.${t.find((O) => O.id === P).type}`,
          500,
          80 + X * 120,
          { targetResourceId: P }
        ))
      ], j = Object.fromEntries(oe.map((P) => [P.id, P.type])), le = [te("src", "read"), ...p.map((P, X) => te("read", `sink${X + 1}`))], W = {
        ...Ct(N),
        name: i.trim(),
        nodes: oe,
        edges: le,
        resourceReferences: [u, ...p],
        layout: { lookbackDays: 1 }
      };
      await r.hubCommand("industrial/save-workflow", W), await r.hubCommand("industrial/publish-workflow", { workflowId: N }), (b = r.navigate) == null || b.call(r, `/industrial/designer?workflowId=${encodeURIComponent(N)}`);
    } catch (R) {
      v(R instanceof Error ? R.message : String(R));
    } finally {
      A(!1);
    }
  }, [r, l, $, i, t, u, p]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "快速创建采集任务" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "生成标准工作流，可在设计器中继续修改。" }),
    y && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: y }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "任务名称",
        placeholder: "任务名称",
        value: i,
        onChange: (b) => o(b.target.value)
      }
    ),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "数据来源",
          style: { width: 260 },
          placeholder: "数据来源",
          value: u || void 0,
          onChange: (b) => c(b),
          options: k.map((b) => ({ value: b.id, label: `${b.name} (${b.type})` }))
        }
      ),
      /* @__PURE__ */ f(
        Ie,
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
        onChange: (b) => g(Array.from(b.target.selectedOptions).map((R) => R.value)),
        children: w.map((b) => /* @__PURE__ */ S("option", { value: b.id, children: [
          b.name,
          " (",
          b.type,
          ")"
        ] }, b.id))
      }
    ),
    /* @__PURE__ */ f(M, { type: "primary", loading: m, onClick: () => void B(), children: "创建并发布" })
  ] });
}
const mI = (e) => {
  const r = Fe(e);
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
  const [t, n] = C([]), [a, s] = C(null), [i, o] = C(""), [u, c] = C(""), [l, d] = C(""), [p, g] = C(""), [y, v] = C("0"), [m, A] = C(""), [k, w] = C(""), [$, B] = C(""), [b, R] = C(""), [N, Y] = C(null), [U, F] = C(() => new URLSearchParams(window.location.search).get("profileId") ?? ""), [Z, te] = C(null), oe = L(async () => {
    try {
      n(mI(await r.hubQuery((e == null ? void 0 : e.query) ?? "industrial/file-profiles")));
    } catch (P) {
      te(P instanceof Error ? P.message : String(P));
    }
  }, [e == null ? void 0 : e.query, r]);
  Re(() => {
    oe();
  }, [oe]);
  const j = L((P) => {
    const X = P ? { ...P } : bI();
    s(X), Y(null), o(Object.entries(X.mapping ?? {}).map(([q, T]) => `${q}=${T}`).join(",")), c((X.requiredFields ?? []).join(",")), d((X.metadataRules ?? []).map((q) => `${q.from}|${q.pattern}|${q.key}|${q.required}`).join(`
`));
    const O = X.readerOptions;
    g(((O == null ? void 0 : O.extensions) ?? []).join(",")), v(String((O == null ? void 0 : O.skipLines) ?? 0)), A((O == null ? void 0 : O.commentPrefix) ?? ""), w(Object.entries((O == null ? void 0 : O.columnMap) ?? {}).map(([q, T]) => `${q}=${T}`).join(",")), B(((O == null ? void 0 : O.contentMetadataRules) ?? []).map((q) => `${q.pattern}|${q.key}|${q.required}`).join(`
`)), te(null);
  }, []), le = L(async () => {
    if (a) {
      if (!a.name.trim()) {
        te("请输入配置名称");
        return;
      }
      te(null);
      try {
        const P = {};
        for (const T of i.split(/[,;]/)) {
          const [H, Q] = T.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          H && Q && (P[H] = Q);
        }
        const X = l.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 3 && T[0].trim() && T[1].trim() && T[2].trim()).map((T, H) => {
          var _e;
          const Q = T[1].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (qe) {
            throw new Error(`元数据规则第 ${H + 1} 行正则无效：${qe instanceof Error ? qe.message : String(qe)}`);
          }
          return {
            from: T[0].trim(),
            pattern: Q,
            key: T[2].trim(),
            required: ((_e = T[3]) == null ? void 0 : _e.trim()) !== "false"
          };
        }), O = {};
        for (const T of k.split(/[,;]/)) {
          const [H, Q] = T.split("=").map((_e) => _e == null ? void 0 : _e.trim());
          H && Q && (O[H] = Q);
        }
        const q = $.split(/\r?\n/).map((T) => T.split("|")).filter((T) => T.length >= 2 && T[0].trim() && T[1].trim()).map((T, H) => {
          var _e;
          const Q = T[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(Q);
          } catch (qe) {
            throw new Error(`内容元数据规则第 ${H + 1} 行正则无效：${qe instanceof Error ? qe.message : String(qe)}`);
          }
          return { pattern: Q, key: T[1].trim(), required: ((_e = T[2]) == null ? void 0 : _e.trim()) !== "false" };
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
          required: u.split(/[,;]/).map((T) => T.trim()).filter(Boolean),
          directoryPattern: a.directoryPattern,
          datePattern: a.datePattern,
          flat: a.flat,
          metadataRules: X,
          reader: {
            extensions: p.split(/[,;]/).map((T) => T.trim()).filter(Boolean),
            skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
            commentPrefix: m,
            columnMap: O,
            contentMetadataRules: q
          }
        }), s(null), await oe();
      } catch (P) {
        te(P instanceof Error ? P.message : String(P));
      }
    }
  }, [
    m,
    k,
    $,
    r,
    a,
    p,
    oe,
    i,
    l,
    u,
    y
  ]), W = L(async () => {
    if (a) {
      te(null), Y(null);
      try {
        const P = {};
        for (const q of k.split(/[,;]/)) {
          const [T, H] = q.split("=").map((Q) => Q == null ? void 0 : Q.trim());
          T && H && (P[T] = H);
        }
        const X = $.split(/\r?\n/).map((q) => q.split("|")).filter((q) => q.length >= 2 && q[0].trim() && q[1].trim()).map((q) => {
          var H;
          const T = q[0].trim().replace(/\(\?P</g, "(?<");
          try {
            new RegExp(T);
          } catch (Q) {
            throw new Error(`内容元数据规则正则无效：${Q instanceof Error ? Q.message : String(Q)}`);
          }
          return { pattern: T, key: q[1].trim(), required: ((H = q[2]) == null ? void 0 : H.trim()) !== "false" };
        }), O = typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `trial-${Date.now()}`;
        await r.hubCommand("industrial/preview-file-profile", {
          requestId: O,
          sample: b,
          delimiter: a.delimiter,
          hasHeader: a.hasHeader,
          encoding: a.encoding,
          skipLines: Math.max(0, Number.parseInt(y, 10) || 0),
          commentPrefix: m,
          columnMap: P,
          contentMetadataRules: X
        }), Y(await r.hubQuery(`industrial/preview-result/${O}`));
      } catch (P) {
        te(P instanceof Error ? P.message : String(P));
      }
    }
  }, [k, m, $, r, a, b, y]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ S(V, { style: { width: "100%", justifyContent: "space-between" }, children: [
      /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "文件格式配置" }),
      /* @__PURE__ */ f(M, { type: "primary", onClick: () => j(), children: "新建文件配置" })
    ] }),
    Z && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: Z }),
    U && /* @__PURE__ */ S(V, { children: [
      /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
        "来自采集配置：定位格式 ",
        U
      ] }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => F(""), children: "显示全部格式" })
    ] }),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: U ? t.filter((P) => P.id === U) : t,
        pagination: !1,
        columns: [
          { title: "名称", dataIndex: "name" },
          { title: "文件匹配", dataIndex: "fileNamePattern" },
          { title: "格式", dataIndex: "format" },
          { title: "版本", dataIndex: "version" },
          { title: "操作", key: "actions", render: (P, X) => /* @__PURE__ */ f(M, { size: "small", onClick: () => j(X), children: "编辑" }) }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: a !== null,
        title: a != null && a.version ? "编辑文件配置" : "新建文件配置",
        okText: "保存配置",
        cancelText: "取消",
        onCancel: () => s(null),
        onOk: () => void le(),
        children: a && /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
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
            Gr,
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
            Gr,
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
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "文件格式（可选）：.log/.txt 等扩展名、无表头列映射、工单元数据" }),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "扩展名",
              placeholder: ".log,.txt（逗号分隔）",
              value: p,
              onChange: (P) => g(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "跳过行数",
              placeholder: "跳过文件头部行数",
              value: y,
              onChange: (P) => v(P.target.value)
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
              value: k,
              onChange: (P) => w(P.target.value)
            }
          ),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "内容元数据规则",
              rows: 2,
              placeholder: "每行：正则(?P<value>...)|字段名|required，从原始数据行提取工单等字段",
              value: $,
              onChange: (P) => B(P.target.value)
            }
          ),
          /* @__PURE__ */ f(z.Text, { type: "secondary", children: "配置试运行：粘贴真实文件样本，使用生产解析器查看前 20 条结果" }),
          /* @__PURE__ */ f(
            G.TextArea,
            {
              "aria-label": "文件样本",
              rows: 3,
              placeholder: "粘贴 CSV / log / txt 样本",
              value: b,
              onChange: (P) => R(P.target.value)
            }
          ),
          /* @__PURE__ */ f(M, { size: "small", onClick: () => void W(), children: "试解析样本" }),
          N && /* @__PURE__ */ S("div", { "data-testid": "profile-trial-result", children: [
            /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
              "前 20 行中解析 ",
              N.count,
              " 行，告警 ",
              N.warnings
            ] }),
            /* @__PURE__ */ f(
              $e,
              {
                rowKey: "__index",
                size: "small",
                pagination: !1,
                dataSource: (N.records ?? []).map((P, X) => ({ ...P, __index: X })),
                columns: [...new Set((N.records ?? []).flatMap((P) => Object.keys(P)))].filter((P) => P !== "__index").map((P) => ({ title: P, dataIndex: P, key: P }))
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const Jr = (e) => {
  const r = Fe(e);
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
  const [t, n] = C([]), [a, s] = C([]), [i, o] = C([]), [u, c] = C([]), [l, d] = C([]), [p, g] = C([]), [y, v] = C([]), [m, A] = C(), [k, w] = C(1), [$, B] = C("resource-{machine}"), [b, R] = C([]), [N, Y] = C(""), [U, F] = C(""), [Z, te] = C(null), [oe, j] = C(""), [le, W] = C(""), [P, X] = C(null), [O, q] = C("manual"), [T, H] = C(""), [Q, _e] = C(""), [qe, Ee] = C(""), [or, Lr] = C(""), [Pr, jr] = C(""), [ur, wr] = C(""), [ze, ve] = C(null), [Ue, he] = C(null), [pe, je] = C(null), [we, Qe] = C(1), [Ke, Pe] = C(""), [lr, Ir] = C(0), [ue, ne] = C(null), [ke, tr] = C(null), [hr, Cr] = C(""), [cr, Ye] = C(""), [Ne, Qt] = C(), [nr, Yt] = C(), [Fr, Jt] = C(), [zr, Xt] = C(""), [Qr, Zt] = C("machine maintenance"), [pt, se] = C(null), [Be, _] = C(!1), E = L(async () => {
    try {
      n(Jr(await r.hubQuery(
        $u((e == null ? void 0 : e.query) ?? "industrial/bindings", lr)
      )));
      const h = Jr(await r.hubQuery("industrial/machines"));
      s(h), g((x) => x.filter((K) => h.some((me) => me.id === K))), o(Jr(await r.hubQuery("industrial/file-profiles"))), c(Jr(await r.hubQuery("industrial/workflows"))), d(Jr(await r.hubQuery("industrial/resources")));
      try {
        X(await r.hubQuery("industrial/binding-status"));
      } catch {
      }
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    }
  }, [e == null ? void 0 : e.query, lr, r]);
  Re(() => {
    E();
  }, [E]), Re(() => {
    const h = new URLSearchParams(window.location.search).get("machineId");
    h && g((x) => x.includes(h) ? x : [...x, h]);
  }, []);
  const J = (h, x) => `${h}:${x}`, ee = Er(
    () => p.flatMap((h) => y.map((x) => J(h, x))),
    [p, y]
  ), ae = Er(
    () => new Set(ur.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean)),
    [ur]
  ), re = Er(
    () => new Set(ee.filter((h) => !ae.has(h))),
    [ee, ae]
  ), De = Er(
    () => [...new Set(a.map((h) => h.group).filter(Boolean))].sort(),
    [a]
  ), ye = Er(
    () => a.filter((h) => p.includes(h.id) && (!cr || h.group === cr)),
    [cr, p, a]
  ), de = L((h) => {
    const x = [...ae].filter((me) => !ee.includes(me)), K = ee.filter((me) => !h.has(me));
    wr([.../* @__PURE__ */ new Set([...x, ...K])].join(","));
  }, [ee, ae]), Se = L((h, x) => {
    const K = new Set(re), me = J(h, x);
    K.has(me) ? K.delete(me) : K.add(me), de(K);
  }, [re, de]), Ze = L(() => {
    if (!Ne || !nr || Ne === nr) return;
    const h = new Set(re);
    for (const x of y)
      re.has(J(Ne, x)) ? h.add(J(nr, x)) : h.delete(J(nr, x));
    de(h);
  }, [Ne, nr, y, re, de]), en = () => typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`, ev = L((h) => {
    ne({ ...h }), Cr(Object.entries(h.parameters ?? {}).map(([x, K]) => `${x}=${K}`).join(";")), se(null);
  }, []), rv = L(async () => {
    var h, x, K, me, Ve;
    if (ue) {
      _(!0), se(null);
      try {
        await r.hubCommand("industrial/save-binding", {
          id: ue.id,
          name: ue.name,
          workflowId: ue.workflowId,
          workflowVersion: Number(ue.workflowVersion) || 1,
          machineId: ue.machineId,
          fileProfileId: ue.fileProfileId,
          sourceResourceId: ue.sourceResourceId,
          targetResourceIds: ue.targetResourceIds ?? [],
          triggerKind: ((h = ue.trigger) == null ? void 0 : h.kind) ?? "manual",
          cron: ((x = ue.trigger) == null ? void 0 : x.cron) ?? null,
          eventName: ((K = ue.trigger) == null ? void 0 : K.eventName) ?? null,
          timezone: ((Ve = (me = ue.trigger) == null ? void 0 : me.config) == null ? void 0 : Ve.timezone) ?? null,
          parameters: Object.fromEntries(hr.split(";").map((ce) => ce.split("=")).filter((ce) => ce.length === 2 && ce[0].trim() && ce[1].trim()).map((ce) => [ce[0].trim(), ce[1].trim()])),
          enabled: ue.enabled
        }), ne(null), await E();
      } catch (ce) {
        se(ce instanceof Error ? ce.message : String(ce));
      } finally {
        _(!1);
      }
    }
  }, [hr, r, ue, E]), Lu = L(async (h) => {
    if (!Fr || !/^\d{4}-\d{2}-\d{2}$/.test(zr)) {
      se("请选择绑定并输入 yyyy-MM-dd 日期");
      return;
    }
    _(!0), se(null);
    try {
      await r.hubCommand(h, {
        bindingId: Fr,
        date: zr,
        reason: Qr
      }), await E();
    } catch (x) {
      se(x instanceof Error ? x.message : String(x));
    } finally {
      _(!1);
    }
  }, [r, E, Fr, zr, Qr]), ju = () => {
    if (O !== "schedule") return null;
    const h = T.trim().split(/\s+/).filter(Boolean);
    if (h.length < 5 || h.length > 7)
      return "定时策略需要 5–7 段的有效 cron 表达式";
    try {
      Q.trim() && new Intl.DateTimeFormat("en-US", { timeZone: Q.trim() });
    } catch {
      return `无效的时区：${Q}`;
    }
    return null;
  }, gt = L(() => ({
    machineIds: p,
    fileProfileIds: y,
    workflowId: m,
    workflowVersion: k,
    sourceResourcePattern: $,
    targetResourceIds: b,
    triggerKind: O,
    cron: T || null,
    timezone: Q || null,
    parameters: Object.fromEntries(Pr.split(";").map((h) => h.split("=")).filter((h) => h.length === 2 && h[0].trim() && h[1].trim()).map((h) => [h[0].trim(), h[1].trim()])),
    exclusions: ur.split(/[,\n;]/).map((h) => h.trim()).filter(Boolean),
    // Explicit relation set: only checked matrix cells become bindings.
    combinations: [...re].map((h) => {
      const [x, K] = h.split(":");
      return { machineId: x, fileProfileId: K };
    })
  }), [
    T,
    ur,
    p,
    y,
    Pr,
    re,
    $,
    b,
    Q,
    O,
    k,
    m
  ]), vt = L(async (h) => {
    const x = en();
    await r.hubCommand("industrial/preview-combinations", { ...h, requestId: x });
    const K = await r.hubQuery(`industrial/preview-result/${x}`);
    return ve(K), K;
  }, [r]), tv = L(async () => {
    var K, me, Ve;
    if (!m || p.length === 0 || y.length === 0 || b.length === 0) {
      se("请选择工作流、机台、文件配置和目标资源");
      return;
    }
    const h = ju();
    if (h) {
      se(h);
      return;
    }
    const x = gt();
    _(!0), se(null);
    try {
      const ce = await vt(x);
      if ((((K = ce == null ? void 0 : ce.errors) == null ? void 0 : K.length) ?? 0) > 0 || (((me = ce == null ? void 0 : ce.missing) == null ? void 0 : me.length) ?? 0) > 0 || (((Ve = ce == null ? void 0 : ce.conflicts) == null ? void 0 : Ve.length) ?? 0) > 0) {
        se("服务端预览发现问题，请检查冲突、缺失资源或例外规则后再创建");
        return;
      }
      if (((ce == null ? void 0 : ce.create) ?? 0) === 0) {
        se("当前关系矩阵为空，请先勾选至少一个有效的设备/格式组合");
        return;
      }
      tr({ payload: x, report: ce });
    } catch (ce) {
      se(ce instanceof Error ? ce.message : String(ce));
    } finally {
      _(!1);
    }
  }, [gt, p, y, vt, b, m]), nv = L(async () => {
    if (ke) {
      _(!0), se(null);
      try {
        await r.hubCommand("industrial/create-combinations", ke.payload), tr(null), await E();
      } catch (h) {
        se(h instanceof Error ? h.message : String(h));
      } finally {
        _(!1);
      }
    }
  }, [r, E, ke]), av = L(async (h, x) => {
    _(!0), se(null);
    try {
      await r.hubCommand("industrial/set-binding-enabled", { id: h.id, enabled: x }), await E();
    } catch (K) {
      se(K instanceof Error ? K.message : String(K));
    } finally {
      _(!1);
    }
  }, [r, E]), Fu = L(async (h, x) => {
    _(!0), se(null);
    try {
      await r.hubCommand("industrial/run-binding", {
        bindingId: h.id,
        lookbackDays: x
      }), X(await r.hubQuery("industrial/binding-status"));
    } catch (K) {
      se(K instanceof Error ? K.message : String(K));
    } finally {
      _(!1);
    }
  }, [r]), iv = L(async () => {
    _(!0), se(null);
    try {
      await r.hubCommand("industrial/import-file-profiles", { csv: qe }), Ee(""), await E();
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [r, E, qe]), sv = L(async () => {
    _(!0), se(null);
    try {
      await r.hubCommand("industrial/import-bindings", { csv: or }), Lr(""), await E();
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [r, E, or]), rn = L(async (h, x) => {
    if (x) {
      _(!0), se(null);
      try {
        const K = h === "profiles" ? "industrial/import-file-profiles" : `industrial/import-${h}`;
        await r.hubCommand(K, { xlsx: await wI(x) }), await E();
      } catch (K) {
        se(K instanceof Error ? K.message : String(K));
      } finally {
        _(!1);
      }
    }
  }, [r, E]), ov = L(async () => {
    const h = ju();
    if (h) {
      se(h);
      return;
    }
    _(!0), se(null);
    try {
      await vt(gt());
    } catch (x) {
      se(x instanceof Error ? x.message : String(x));
    } finally {
      _(!1);
    }
  }, [gt, vt]), uv = L(async () => {
    _(!0), se(null);
    try {
      const h = en();
      await r.hubCommand("industrial/preview-import", { csv: or, requestId: h }), he(await r.hubQuery(`industrial/preview-result/${h}`));
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [r, or]), lv = L(async () => {
    _(!0), se(null);
    try {
      const h = t.filter((x) => x.workflowId === m).map((x) => x.id);
      await r.hubCommand("industrial/upgrade-binding-version", { ids: h, version: we }), await E();
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [t, r, E, we, m]), cv = L(async () => {
    _(!0), se(null);
    try {
      await r.hubCommand("industrial/import-machines", { csv: N }), Y(""), await E();
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [r, N, E]), dv = L(async () => {
    se(null);
    try {
      const h = await r.hubQuery("industrial/export-config"), x = (h == null ? void 0 : h.data) ?? h, K = JSON.stringify(x, null, 2);
      F(K), te(x);
      const me = new Blob([K], { type: "application/json" }), Ve = window.URL.createObjectURL(me), ce = document.createElement("a");
      ce.href = Ve, ce.download = `gocordis-industrial-config-v${(x == null ? void 0 : x.formatVersion) ?? 1}.json`, ce.click(), window.URL.revokeObjectURL(Ve);
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    }
  }, [r]), zu = (h) => {
    const x = {};
    for (const K of h.split(/[\n,;]/)) {
      const [me, Ve] = K.split("=").map((ce) => ce == null ? void 0 : ce.trim());
      me && Ve && (x[me] = Ve);
    }
    return x;
  }, fv = L(async (h) => {
    if (h) {
      se(null);
      try {
        const x = await h.text();
        F(x), te(JSON.parse(x));
      } catch (x) {
        se(x instanceof Error ? x.message : String(x));
      }
    }
  }, []), hv = L(async () => {
    _(!0), se(null), je(null);
    try {
      const h = JSON.parse(U), x = zu(oe), K = zu(le);
      Object.keys(x).length > 0 && (h.resourceMap = { ...h.resourceMap ?? {}, ...x }), Object.keys(K).length > 0 && (h.credentialMap = { ...h.credentialMap ?? {}, ...K });
      const me = en();
      await r.hubCommand("industrial/import-config", { ...h, requestId: me }), je(await r.hubQuery(`industrial/preview-result/${me}`)), await E();
    } catch (h) {
      se(h instanceof Error ? h.message : String(h));
    } finally {
      _(!1);
    }
  }, [r, le, E, U, oe]);
  return /* @__PURE__ */ S(V, { direction: "vertical", size: 12, style: { width: "100%" }, children: [
    /* @__PURE__ */ f(z.Title, { level: 4, style: { margin: 0 }, children: "采集任务绑定" }),
    pt && /* @__PURE__ */ f(Me, { type: "error", showIcon: !0, message: pt }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "1. 选择采集配置" }),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "选择工作流",
          placeholder: "选择已发布工作流",
          value: m || void 0,
          style: { minWidth: 240 },
          onChange: (h) => {
            A(h);
            const x = u.find((K) => K.workflowId === h);
            x && w(Number(x.version) || 1);
          },
          options: u.map((h) => ({
            value: h.workflowId,
            label: `${h.name} (v${h.version})`
          }))
        }
      ),
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "选择机台",
          mode: "multiple",
          allowClear: !0,
          placeholder: "选择机台",
          value: p,
          style: { minWidth: 260 },
          onChange: (h) => g(h),
          options: a.map((h) => ({ value: h.id, label: h.name }))
        }
      ),
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "选择文件格式",
          mode: "multiple",
          allowClear: !0,
          placeholder: "选择文件格式",
          value: y,
          style: { minWidth: 260 },
          onChange: (h) => v(h),
          options: i.map((h) => ({ value: h.id, label: h.name }))
        }
      )
    ] }),
    /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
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
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "维护绑定",
          allowClear: !0,
          placeholder: "选择绑定以管理业务日期",
          value: Fr,
          style: { minWidth: 220 },
          onChange: (h) => Jt(h ?? void 0),
          options: t.map((h) => ({ value: h.id, label: `${h.name} (${h.id})` }))
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "维护日期",
          placeholder: "yyyy-MM-dd",
          value: zr,
          onChange: (h) => Xt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "维护原因",
          value: Qr,
          onChange: (h) => Zt(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          loading: Be,
          onClick: () => void Lu("industrial/mark-date-maintenance"),
          children: "标记维护日"
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          loading: Be,
          onClick: () => void Lu("industrial/reopen-date"),
          children: "重开日期"
        }
      )
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "2. 设备 × 格式关系（显式组合）" }),
    /* @__PURE__ */ f(z.Text, { type: "secondary", children: "勾选表示“该设备使用该格式”并生成一条绑定；取消勾选等同于例外规则。关系会同步到下方例外字段，复用现有批量创建逻辑。" }),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "设备分组筛选",
          allowClear: !0,
          placeholder: "全部设备分组",
          value: cr || void 0,
          style: { width: 200 },
          onChange: (h) => Ye(h ?? ""),
          options: De.map((h) => ({ value: h, label: h }))
        }
      ),
      /* @__PURE__ */ f(M, { size: "small", disabled: !cr, onClick: () => Ye(""), children: "清除分组" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => de(new Set(ee)), children: "全选关系" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => de(/* @__PURE__ */ new Set()), children: "清空关系" }),
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "复制来源设备",
          allowClear: !0,
          placeholder: "复制来源设备",
          value: Ne,
          onChange: (h) => Qt(h),
          options: p.map((h) => {
            var x;
            return { value: h, label: ((x = a.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        Ie,
        {
          "aria-label": "复制目标设备",
          allowClear: !0,
          placeholder: "复制目标设备",
          value: nr,
          onChange: (h) => Yt(h),
          options: p.map((h) => {
            var x;
            return { value: h, label: ((x = a.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h };
          })
        }
      ),
      /* @__PURE__ */ f(
        M,
        {
          size: "small",
          disabled: !Ne || !nr || Ne === nr,
          onClick: Ze,
          children: "复制设备关系"
        }
      )
    ] }),
    /* @__PURE__ */ f("div", { "data-testid": "binding-relation-matrix", style: { overflowX: "auto" }, children: /* @__PURE__ */ S("table", { style: { borderCollapse: "collapse", width: "100%", fontSize: 12 }, children: [
      /* @__PURE__ */ f("thead", { children: /* @__PURE__ */ S("tr", { children: [
        /* @__PURE__ */ f("th", { style: { textAlign: "left", padding: 4 }, children: "设备 / 格式" }),
        y.map((h) => {
          var x;
          return /* @__PURE__ */ f("th", { style: { padding: 4 }, children: ((x = i.find((K) => K.id === h)) == null ? void 0 : x.name) ?? h }, h);
        })
      ] }) }),
      /* @__PURE__ */ f("tbody", { children: ye.map((h) => /* @__PURE__ */ S("tr", { "data-testid": `relation-row-${h.id}`, children: [
        /* @__PURE__ */ S("td", { style: { padding: 4, whiteSpace: "nowrap" }, children: [
          h.name,
          " ",
          /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
            "(",
            h.group || "未分组",
            ")"
          ] })
        ] }),
        y.map((x) => {
          var Ve;
          const K = J(h.id, x), me = re.has(K);
          return /* @__PURE__ */ f("td", { style: { textAlign: "center", padding: 4 }, children: /* @__PURE__ */ f(
            "input",
            {
              type: "checkbox",
              "aria-label": `${h.name} 使用 ${((Ve = i.find((ce) => ce.id === x)) == null ? void 0 : Ve.name) ?? x}`,
              checked: me,
              onChange: () => Se(h.id, x)
            }
          ) }, x);
        })
      ] }, h.id)) })
    ] }) }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "3. 采集流程与参数" }),
    /* @__PURE__ */ S("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "高级：直接编辑工作流 ID、模板版本、来源资源模板等字段" }),
      /* @__PURE__ */ S(V, { wrap: !0, children: [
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
          st,
          {
            "aria-label": "模板版本",
            min: 1,
            value: k,
            onChange: (h) => w(Number(h) || 1)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "机台 ID 列表",
            placeholder: "机台 ID，逗号分隔",
            value: p.join(","),
            onChange: (h) => g(h.target.value.split(",").map((x) => x.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "文件配置 ID 列表",
            placeholder: "文件配置 ID，逗号分隔",
            value: y.join(","),
            onChange: (h) => v(h.target.value.split(",").map((x) => x.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "目标资源 ID 列表",
            placeholder: "目标资源 ID，逗号分隔",
            value: b.join(","),
            onChange: (h) => R(h.target.value.split(",").map((x) => x.trim()).filter(Boolean))
          }
        ),
        /* @__PURE__ */ S(
          "select",
          {
            "aria-label": "绑定触发策略",
            value: O,
            onChange: (h) => q(h.target.value),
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
            value: T,
            onChange: (h) => H(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "绑定时区",
            placeholder: "时区（可选，如 Asia/Shanghai）",
            value: Q,
            onChange: (h) => _e(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "来源资源模板",
            placeholder: "来源资源模板，{machine} 占位符",
            value: $,
            onChange: (h) => B(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "运行参数",
            placeholder: "运行参数，如 lookbackDays=7;shift=day",
            value: Pr,
            onChange: (h) => jr(h.target.value)
          }
        ),
        /* @__PURE__ */ f(
          G,
          {
            "aria-label": "例外规则",
            placeholder: "例外规则：机台:文件配置，逗号或换行分隔",
            value: ur,
            onChange: (h) => wr(h.target.value)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "4. 预览并创建" }),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(M, { size: "small", onClick: () => g(a.map((h) => h.id)), children: "全选机台" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => v(i.map((h) => h.id)), children: "全选文件配置" }),
      /* @__PURE__ */ f(M, { size: "small", onClick: () => {
        wr([...ae].filter((h) => !ee.includes(h)).join(",")), g([]), v([]);
      }, children: "清空范围" })
    ] }),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(M, { type: "primary", loading: Be, onClick: () => void tv(), children: "生成绑定" }),
      /* @__PURE__ */ f(M, { loading: Be, onClick: () => void ov(), children: "预览绑定" }),
      /* @__PURE__ */ f(M, { loading: Be, onClick: () => void uv(), children: "预览导入" })
    ] }),
    ze && /* @__PURE__ */ f(
      Me,
      {
        type: "info",
        showIcon: !0,
        "data-testid": "binding-preview-report",
        message: `批量预览：${ze.total} 组合，创建 ${ze.create}`,
        description: `冲突 ${((Bu = ze.conflicts) == null ? void 0 : Bu.length) ?? 0}；缺失 ${((Gu = ze.missing) == null ? void 0 : Gu.length) ?? 0}；错误 ${((Uu = ze.errors) == null ? void 0 : Uu.length) ?? 0}`
      }
    ),
    ((Ku = ze == null ? void 0 : ze.items) == null ? void 0 : Ku.length) > 0 && /* @__PURE__ */ f(
      $e,
      {
        rowKey: "bindingId",
        size: "small",
        pagination: !1,
        "data-testid": "binding-preview-items",
        dataSource: ze.items,
        columns: Ip
      }
    ),
    Ue && /* @__PURE__ */ f(
      Me,
      {
        type: (Vu = Ue.errors) != null && Vu.length ? "warning" : "success",
        showIcon: !0,
        "data-testid": "import-preview-report",
        message: `导入预览：${Ue.valid ?? 0}/${Ue.total ?? 0} 行有效`,
        description: (Ue.errors ?? []).map((h, x) => /* @__PURE__ */ S("div", { "data-testid": `import-error-row-${h.row}`, children: [
          "第 ",
          h.row,
          " 行：",
          h.message
        ] }, x))
      }
    ),
    /* @__PURE__ */ S(V, { wrap: !0, children: [
      /* @__PURE__ */ f(
        st,
        {
          "aria-label": "升级到模板版本",
          min: 1,
          value: we,
          onChange: (h) => Qe(Number(h) || 1)
        }
      ),
      /* @__PURE__ */ f(M, { loading: Be, onClick: () => void lv(), children: "升级当前工作流绑定版本" })
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "批量导入机台（CSV）" }),
    /* @__PURE__ */ f(
      G.TextArea,
      {
        "aria-label": "机台 CSV",
        rows: 4,
        value: N,
        placeholder: "id,name,endpoint,credentialId,group",
        onChange: (h) => Y(h.target.value)
      }
    ),
    /* @__PURE__ */ f(M, { loading: Be, onClick: () => void cv(), children: "导入机台" }),
    /* @__PURE__ */ S("details", { open: !0, children: [
      /* @__PURE__ */ f("summary", { children: "更多批量导入：文件格式、采集绑定、Excel 与配置包" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "文件配置 CSV",
          rows: 3,
          value: qe,
          placeholder: "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required",
          onChange: (h) => Ee(h.target.value)
        }
      ),
      /* @__PURE__ */ f(M, { loading: Be, onClick: () => void iv(), children: "导入文件配置" }),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "绑定 CSV",
          rows: 3,
          value: or,
          placeholder: "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron",
          onChange: (h) => Lr(h.target.value)
        }
      ),
      /* @__PURE__ */ f(M, { loading: Be, onClick: () => void sv(), children: "导入采集绑定" }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "Excel 批量导入（.xlsx，选择即导入）" }),
      /* @__PURE__ */ S(V, { wrap: !0, children: [
        /* @__PURE__ */ S("label", { children: [
          "机台 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "机台 Excel 文件",
              onChange: (h) => {
                var x;
                return void rn("machines", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ S("label", { children: [
          "文件配置 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "文件配置 Excel 文件",
              onChange: (h) => {
                var x;
                return void rn("profiles", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] }),
        /* @__PURE__ */ S("label", { children: [
          "采集绑定 Excel",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".xlsx",
              "aria-label": "绑定 Excel 文件",
              onChange: (h) => {
                var x;
                return void rn("bindings", (x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "配置包（不含凭证）" }),
      /* @__PURE__ */ S(V, { wrap: !0, children: [
        /* @__PURE__ */ f(M, { onClick: () => void dv(), children: "导出配置" }),
        /* @__PURE__ */ f(M, { loading: Be, onClick: () => void hv(), children: "导入配置" }),
        /* @__PURE__ */ S("label", { children: [
          "上传配置文件",
          /* @__PURE__ */ f(
            "input",
            {
              type: "file",
              accept: ".json,application/json",
              "aria-label": "上传配置文件",
              onChange: (h) => {
                var x;
                return void fv((x = h.target.files) == null ? void 0 : x[0]);
              }
            }
          )
        ] })
      ] }),
      pe && /* @__PURE__ */ f(
        Me,
        {
          type: "warning",
          showIcon: !0,
          "data-testid": "config-import-report",
          message: `配置导入：工作流 ${pe.workflows ?? 0} · 机台 ${pe.machines ?? 0} · 资源 ${pe.resources ?? 0} · 绑定 ${pe.bindings ?? 0}`,
          description: pe.publishRequired ? "导入的工作流保存为草稿，必须在设计器中发布到声明版本后绑定才能运行。" : pe.message
        }
      ),
      (Z == null ? void 0 : Z.dependencies) && /* @__PURE__ */ f(
        Me,
        {
          type: "info",
          showIcon: !0,
          "data-testid": "package-dependencies",
          message: `配置包 v${Z.formatVersion ?? 1} · ${Z.dependencies.length} 项依赖`,
          description: Z.dependencies.map((h, x) => /* @__PURE__ */ S("div", { children: [
            h.kind,
            ": ",
            h.id,
            h.version ? ` @ ${h.version}` : ""
          ] }, x))
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "资源 ID 映射",
          placeholder: "旧资源ID=新资源ID，逗号或换行分隔",
          value: oe,
          onChange: (h) => j(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G,
        {
          "aria-label": "凭证别名映射",
          placeholder: "旧凭证ID=新凭证ID",
          value: le,
          onChange: (h) => W(h.target.value)
        }
      ),
      /* @__PURE__ */ f(
        G.TextArea,
        {
          "aria-label": "配置包",
          rows: 5,
          value: U,
          placeholder: "导出后可跨环境导入；资源 ID 需自行映射",
          onChange: (h) => F(h.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ f(z.Title, { level: 5, style: { margin: 0 }, children: "5. 已建立的采集配置" }),
    /* @__PURE__ */ S(z.Text, { type: "secondary", children: [
      "全局诊断：最近 ",
      ((Hu = P == null ? void 0 : P.runs) == null ? void 0 : Hu.length) ?? 0,
      " 次运行， 失败交付 ",
      ((P == null ? void 0 : P.deliveries) ?? []).filter((h) => h.status === "Failed").length,
      " 条（不按绑定归属拆分）"
    ] }),
    /* @__PURE__ */ f(Mu, { page: lr, hasNext: t.length > 0, onPage: Ir }),
    /* @__PURE__ */ f(
      G,
      {
        "aria-label": "绑定筛选",
        placeholder: "按绑定名称/ID筛选",
        value: Ke,
        onChange: (h) => Pe(h.target.value)
      }
    ),
    /* @__PURE__ */ f(
      $e,
      {
        rowKey: "id",
        dataSource: t.filter((h) => {
          const x = Ke.trim().toLocaleLowerCase();
          return x ? [
            h.id,
            h.name,
            h.machineId,
            h.fileProfileId,
            h.workflowId,
            h.workflowVersion,
            h.sourceResourceId,
            ...h.targetResourceIds ?? [],
            ...Object.entries(h.parameters ?? {}).flatMap(([K, me]) => [K, String(me)]),
            h.enabled ? "恢复" : "暂停"
          ].some((K) => String(K ?? "").toLocaleLowerCase().includes(x)) : !0;
        }),
        pagination: { pageSize: 20 },
        columns: [
          { title: "绑定", dataIndex: "name" },
          { title: "机台", dataIndex: "machineId" },
          { title: "文件配置", dataIndex: "fileProfileId" },
          { title: "模板版本", dataIndex: "workflowVersion" },
          { title: "运行参数", key: "parameters", render: (h, x) => /* @__PURE__ */ f("span", { "data-testid": `binding-parameters-${x.id}`, children: Object.entries(x.parameters ?? {}).map(([K, me]) => `${K}=${me}`).join(";") || "—" }) },
          { title: "状态", dataIndex: "enabled", render: (h, x) => /* @__PURE__ */ S(V, { children: [
            /* @__PURE__ */ f(M, { size: "small", onClick: () => ev(x), children: "编辑" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void av(x, !x.enabled), children: x.enabled ? "暂停" : "恢复" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void Fu(x, 7), children: "补采 7 天" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => void Fu(x, 1), children: "运行" })
          ] }) },
          { title: "关联对象", key: "links", render: (h, x) => /* @__PURE__ */ S(V, { size: 2, children: [
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/designer?workflowId=${encodeURIComponent(x.workflowId)}`;
            }, children: "流程" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/machines?machineId=${encodeURIComponent(x.machineId)}`;
            }, children: "设备" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/file-profiles?profileId=${encodeURIComponent(x.fileProfileId)}`;
            }, children: "格式" }),
            /* @__PURE__ */ f(M, { size: "small", onClick: () => {
              window.location.href = `/industrial/executions?workflowId=${encodeURIComponent(x.workflowId)}`;
            }, children: "诊断" })
          ] }) },
          { title: "排障", key: "diagnostics", render: (h, x) => {
            const K = ((P == null ? void 0 : P.runs) ?? []).filter((me) => me.workflowId === x.workflowId);
            return /* @__PURE__ */ f(z.Text, { style: { fontSize: 11 }, children: K.length ? `最近运行 ${K[0].status}` : "暂无运行" });
          } }
        ]
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: ke !== null,
        "data-testid": "binding-create-confirm",
        title: "确认创建采集绑定",
        okText: "确认创建",
        cancelText: "取消",
        onCancel: () => tr(null),
        onOk: () => void nv(),
        width: 880,
        confirmLoading: Be,
        children: ke && /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            Me,
            {
              type: "info",
              showIcon: !0,
              message: `即将创建 ${((Wu = ke.report) == null ? void 0 : Wu.create) ?? 0} 条绑定，共 ${((Qu = ke.report) == null ? void 0 : Qu.total) ?? 0} 个组合`,
              description: `冲突 ${((Ju = (Yu = ke.report) == null ? void 0 : Yu.conflicts) == null ? void 0 : Ju.length) ?? 0}；缺失 ${((Zu = (Xu = ke.report) == null ? void 0 : Xu.missing) == null ? void 0 : Zu.length) ?? 0}；错误 ${((rl = (el = ke.report) == null ? void 0 : el.errors) == null ? void 0 : rl.length) ?? 0}`
            }
          ),
          /* @__PURE__ */ f(
            $e,
            {
              rowKey: "bindingId",
              size: "small",
              pagination: !1,
              "data-testid": "binding-create-items",
              dataSource: ((tl = ke.report) == null ? void 0 : tl.items) ?? [],
              columns: Ip
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ f(
      yr,
      {
        open: ue !== null,
        title: "编辑采集绑定",
        okText: "保存绑定",
        cancelText: "取消",
        onCancel: () => ne(null),
        onOk: () => void rv(),
        width: 720,
        confirmLoading: Be,
        children: ue && /* @__PURE__ */ S(V, { direction: "vertical", style: { width: "100%" }, children: [
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "绑定名称",
              value: ue.name ?? "",
              onChange: (h) => ne({ ...ue, name: h.target.value })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑工作流",
              value: ue.workflowId || void 0,
              onChange: (h) => ne({ ...ue, workflowId: h }),
              options: u.map((h) => ({ value: h.workflowId, label: `${h.name} (v${h.version})` }))
            }
          ),
          /* @__PURE__ */ f(
            st,
            {
              "aria-label": "编辑工作流版本",
              min: 1,
              value: Number(ue.workflowVersion) || 1,
              onChange: (h) => ne({
                ...ue,
                workflowVersion: Number(h) || 1
              })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑机台",
              value: ue.machineId || void 0,
              options: a.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ue, machineId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑文件格式",
              value: ue.fileProfileId || void 0,
              options: i.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ue, fileProfileId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑来源资源",
              value: ue.sourceResourceId || void 0,
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ue, sourceResourceId: h })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑目标资源",
              mode: "multiple",
              value: ue.targetResourceIds ?? [],
              options: l.map((h) => ({ value: h.id, label: h.name })),
              onChange: (h) => ne({ ...ue, targetResourceIds: h })
            }
          ),
          /* @__PURE__ */ f(
            Ie,
            {
              "aria-label": "编辑触发策略",
              value: ((nl = ue.trigger) == null ? void 0 : nl.kind) ?? "manual",
              onChange: (h) => ne({
                ...ue,
                trigger: { ...ue.trigger, kind: h }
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
              value: ((al = ue.trigger) == null ? void 0 : al.cron) ?? "",
              placeholder: "定时策略的 cron",
              onChange: (h) => ne({
                ...ue,
                trigger: { ...ue.trigger, cron: h.target.value || null }
              })
            }
          ),
          /* @__PURE__ */ f(
            G,
            {
              "aria-label": "编辑运行参数",
              value: hr,
              placeholder: "key=value;key2=value2",
              onChange: (h) => Cr(h.target.value)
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
function qI(e) {
  pv(e);
  const r = typeof document > "u" ? null : document.createElement("style");
  r && (r.dataset.industrialDesigner = "true", r.textContent = CI, document.head.appendChild(r));
  const t = ({ ctx: s }) => iu(aI, { ctx: s });
  t.displayName = "IndustrialWorkflowCanvas";
  const n = (s, i) => {
    const o = ({ block: u, ctx: c }) => iu(i, { block: u, ctx: c });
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
